/* Story Mode (mode 16), the engine (3.8): the mode card; five chapters of lesson stages and a finale in every course and
   level; what a stage asks (four sentences, each met in an easy round before it is used); a miss that comes back; stars,
   unlocking, Next, Try again and Play again; finales; progress and saves made before 3.8. The story itself, its pictures
   and its pages are in test50: here they are off, as in a two-player game. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:(o,k) => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0,3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, Y = w.__story;
const CODE = {Spanish:"es", English:"en", French:"fr", Portuguese:"pt", "Mandarin Chinese":"zh", Arabic:"ar"};
const COURSES = [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]];
const EASY = ["Meaning Match", "Quick Pick", "Meaning Check"];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const lessons = (code, lv) => P.COURSE[code][lv];

function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p"){ fail("pairs round in Story Mode"); $("giveUpBtn").click(); return; }
  const ans = Array.isArray(ch.opts) ? ch.opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
  const wrong = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("answer").value = right ? (ans[0] || "x") : (wrong || "zzz qqq"); $("submitBtn").click();
}
/* play the stage on screen; right(n) says whether turn n is answered right. Returns the plans it was dealt. */
function play(where, right, max){
  const dealt = [];
  while(P.S.status === "playing" && dealt.length < (max || 30)){
    const S = P.S, pl = S.current && S.current.plan, ch = S.current && S.current.challenge, q = S.sty.q;
    if(!pl || pl.kind !== "sty"){ fail(where, "plan kind", pl && pl.kind); break; }
    if(pl.idx !== q[0].i || pl.only !== q[0].n) fail(where, "the round is not the first step of the queue");
    if(!pl.back && !S.sty.idxs.includes(pl.idx)) fail(where, "round outside the stage", pl.idx, S.sty.idxs.join(","));
    if(pl.back && !(P.profile.path[CODE[S.target] + "|" + S.sty.lv] || []).includes(lessons(CODE[S.target], S.sty.lv)[pl.idx].t)) fail(where, "callback from a lesson not cleared", pl.idx);
    if(/undefined|NaN/.test(String(ch.target) + ch.answerKey)) fail(where, "undefined in challenge", ch.game);
    if($("lessonCard").hidden || !$("lessonCard").textContent.trim()) fail(where, "a round without its lesson card", ch.game);
    if(ch.game !== pl.game && !(pl.game === "Gap Fill" && ch.game === "Cloze Combat")) fail(where, "planned", pl.game, "but dealt", ch.game);
    dealt.push({i:pl.idx, n:pl.only, g:ch.game, redo:pl.redo, back:pl.back});
    const ok = right(dealt.length - 1), a0 = S.stats.answered;
    answer(ok);
    if(P.S.stats.answered !== a0 + 1){ fail(where, "turn did not advance", ch.game); break; }
    if(ok && !P.S.judgement.correct) fail(where, "right answer rejected", ch.game, ch.target, ch.answerKey);
    if(errs.length){ fail(where, "script error", errs.splice(0).join(" // ")); break; }
    if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click();
  }
  return dealt;
}
const pick = m => d.querySelector(`#modes [data-mode="${m}"]`).click();
function course(target, native){ P.setup.target = target; P.setup.native = native; $("targetSel").value = target; P.profile.path = {}; P.profile.sty = {}; }
function start(lv, key){ pick(16); P.setup.level = lv; Y.setPick(key || ""); $("startBtn").click(); return P.S.sty; }

/* the queue of a lesson stage: four sentences, each met once and easy before it is used */
function checkQueue(where, st, back){
  const s = st.sty, own = s.q.filter(x => !x.b), met = new Set();
  if(own.length !== 8 || s.q.length !== (back ? 9 : 8)) fail(where, "queue length", s.q.length);
  if(new Set(own.map(x => x.n)).size !== Y.SY_NEW) fail(where, "a stage should teach four sentences", own.map(x => x.n).join());
  own.forEach((x, k) => {
    if(!met.has(x.n)){ met.add(x.n); if(x.p !== 1 || !EASY.includes(x.g)) fail(where, "first meeting is not an easy tap round", x.g); }
    else if(x.p !== 2) fail(where, "second time should use the sentence", x.g);
    if(k && own[k - 1].n === x.n) fail(where, "the same sentence twice in a row");
  });
  s.q.forEach((x, k) => { if(k && s.q[k - 1].g === x.g) fail(where, "the same game twice in a row", x.g); });
}

(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  if(!Y) fail("no __story");
  const cards = [...d.querySelectorAll("#modes [data-mode]")].map(b => +b.dataset.mode);
  if(cards.indexOf(16) !== cards.indexOf(1) + 1) fail("Story Mode not right after Practice", cards.join(","));
  if($("pathCard") && !$("pathCard").hidden) fail("path card still on the menu");
  // chapters: at most five, together all the lessons, the long courses in sixes
  for(let n = 2; n <= 32; n++){ const x = Y.sySplit(n); if(x.length > 5 || x.reduce((a, b) => a + b, 0) !== n || Math.min(...x) < 1) fail("sySplit", n, x.join("+")); }

  let backs = 0;
  for(const [target, native] of COURSES){
    course(target, native);
    const code = CODE[target];
    for(const lv of Object.keys(P.COURSE[code])){
      const all = Y.syStages(code, lv), where = target + " " + lv, chs = [...new Set(all.map(s => s.ch))];
      if(!same(chs, [0, 1, 2, 3, 4])) fail(where, "five chapters expected", chs.join());
      chs.forEach(c => { const x = all.filter(s => s.ch === c); if(x.length < 3 || x.filter(s => s.kind === "c").length !== 1 || x[x.length - 1].kind !== "c") fail(where, "chapter " + c + " should be lessons and then one finale"); if(!same([...x[x.length - 1].idxs].sort(), x.slice(0, -1).map(s => s.idxs[0]).sort())) fail(where, "a finale should cover its chapter"); });
      if(all.filter(s => s.kind === "l").length !== lessons(code, lv).length) fail(where, "stages ≠ lessons");
      if(all.filter(s => s.open).length !== 1 || !all[0].cur) fail(where, "a fresh level should open only stage 1");
      if(!all.every((s, k) => s.n === k + 1)) fail(where, "stage numbers");
      start(lv);
      if(P.S.sty.lv !== lv || P.S.sty.n !== 1) fail(where, "did not start at stage 1");
      checkQueue(where, P.S, false);
    }

    // stage 1 with one miss: the sentence comes back after three or more other questions, two hearts are left
    let s = start("A1");
    const own = s.own.slice(), first = s.t;
    let got = play(target, n => n !== 3);
    if(got.length !== 9) fail(target, "eight right answers and a miss should be nine turns", got.length);
    const re = got.findIndex(x => x.redo);
    if(re < 7 || got[re].n !== got[3].n) fail(target, "the missed sentence should come back later", JSON.stringify(got));
    if(got.some((x, k) => k && got[k - 1].n === x.n)) fail(target, "the same sentence twice in a row after a miss", JSON.stringify(got));
    if(P.S.status !== "conquered" || P.S.hp !== 2 || P.S.sty.stars !== 2) fail(target, "stage 1 result", P.S.status, P.S.hp, P.S.sty.stars);
    await sleep(20);
    if($("over").hidden || !/⭐⭐☆/.test($("overText").textContent)) fail(target, "stars on the end screen", $("overText").textContent);
    if(!(P.profile.path[code + "|A1"] || []).includes(first)) fail(target, "cleared lesson not in the path record");
    let all = Y.syStages(code, "A1");
    if(!all[0].done || all[0].stars !== 2 || !all[1].open || all[2].open) fail(target, "unlock after stage 1");
    // Play again after a win: the same stage with the lesson's next sentences
    $("restartBtn").click();
    if(P.S.sty.n !== 1) fail(target, "Play again did not replay stage 1");
    if(lessons(code, "A1")[P.S.sty.idxs[0]].it.length >= 8 && P.S.sty.own.some(n => own.includes(n))) fail(target, "Play again asked the same sentences");
    play(target, () => true);
    if(Y.syStages(code, "A1")[0].stars !== 3) fail(target, "a better run should keep its stars");
    await sleep(20);
    // Next: stage 2, with one sentence from stage 1 in it
    if(!$("syNextBtn")){ fail(target, "no Next button"); continue; }
    $("syNextBtn").click();
    if(P.S.sty.n !== 2) fail(target, "Next did not start stage 2", P.S.sty.n);
    checkQueue(target + " stage 2", P.S, true);
    const two = P.S.sty.own.slice();
    got = play(target, n => n < 2);
    if(P.S.status !== "gameover" || got.length !== 5) fail(target, "three misses should end the stage", P.S.status, got.length);
    await sleep(20);
    if($("syNextBtn")) fail(target, "Next button after a loss");
    $("restartBtn").click();
    if(P.S.sty.n !== 2 || P.S.status !== "playing" || !same(P.S.sty.own, two)) fail(target, "Try again should bring back stage 2 and its sentences");
    got = play(target, () => true);
    backs += got.filter(x => x.back).length;
    if(got.filter(x => x.back).length !== 1) fail(target, "stage 2 should have one callback round");

    // the finale: ten rounds over the whole chapter
    const ch1 = all.filter(x => x.ch === 0), fin = ch1[ch1.length - 1];
    P.profile.path[code + "|A1"] = ch1.filter(x => x.kind === "l").map(x => x.t);
    all = Y.syStages(code, "A1");
    if(!all[fin.n - 1].cur || all[fin.n].open) fail(target, "the finale is not next after the chapter's lessons");
    s = start("A1");
    if(s.kind !== "c" || s.q.length !== Y.SY_FINAL) fail(target, "the finale did not start", s.kind, s.q.length);
    if(!P.S.sty.q.slice(0, 2).every(x => EASY.includes(x.g))) fail(target, "a finale should open with two easy rounds");
    got = play(target + " finale", () => true);
    if(got.length !== Y.SY_FINAL) fail(target, "finale length", got.length);
    if(new Set(got.map(x => x.i)).size !== fin.idxs.length) fail(target, "the finale skipped a lesson of its chapter");
    if(new Set(got.map(x => x.i + "." + x.n)).size !== got.length) fail(target, "the finale repeated a sentence");
    all = Y.syStages(code, "A1");
    if(!all[fin.n - 1].done || all[fin.n - 1].stars !== 3 || !all[fin.n].cur) fail(target, "finale not recorded, or chapter 2 not open");
    if(errs.length) fail(target, "errors", errs.splice(0).join(" // "));
  }

  // progress from 3.1-3.7: lessons cleared in the path record, unit reviews as "#u1", "#u2"…
  course("Spanish", "English");
  let es = Y.syStages("es", "A1"); const names = c => es.filter(x => x.ch === c && x.kind === "l").map(x => x.t);
  P.profile.path["es|A1"] = names(0).concat(names(1)); P.profile.sty["es|A1"] = {"#u1":2};
  es = Y.syStages("es", "A1");
  const f1 = es.find(x => x.ch === 0 && x.kind === "c"), f2 = es.find(x => x.ch === 1 && x.kind === "c");
  if(!f1.done || f1.stars !== 2) fail("a unit review won before 3.8 should count as its finale", f1.stars);
  if(f2.done || !f2.cur) fail("a chapter whose review was not won should wait at its finale");
  // a level cleared from end to end before 3.8 stays cleared
  P.profile.path["es|A1"] = es.filter(x => x.kind === "l").map(x => x.t); for(let u = 1; u <= 6; u++) P.profile.sty["es|A1"]["#u" + u] = 3;
  if(!Y.syStages("es", "A1").every(x => x.done && x.open)) fail("an old finished level is not finished any more");
  if(Y.syFindStage("es", "A1", "").kind !== "l") fail("with everything cleared, a stage that can still earn a star comes next");

  // a run saved by 3.7 has no queue: it goes on for the rounds it had left, from the question on screen
  course("Spanish", "English"); start("A1");
  const old = (o, right) => { P.S.sty = Object.assign({lv:"A1", asked:right + 1, right, per:{}, redo:[]}, o); P.S.current.plan = {kind:"sty", idx:P.S.current.plan.idx, game:P.S.current.challenge.game, redo:false}; P.S.judgement = null; };
  old({key:P.S.sty.key, kind:"l", idxs:P.S.sty.idxs, t:P.S.sty.t, n:1, rounds:8}, 3);
  const shown = P.S.current.challenge;
  $("menuBtn").click(); $("continueBtn").click();
  if(!P.S.sty.q || P.S.sty.q.length !== 5 || P.S.current.challenge !== shown) fail("an old save should have five rounds left", JSON.stringify(P.S.sty.q));
  if(P.S.sty.q[0].g !== shown.game) fail("the question on screen should be the first step of an old save", JSON.stringify(P.S.sty.q[0]), shown.game);
  P.S.current.plan.only = P.S.sty.q[0].n;
  play("old save", () => true);
  if(P.S.status !== "conquered" || P.S.sty.right !== 8) fail("old save did not finish", P.S.status, P.S.sty.right);
  // an old unit review counts for the finale of its chapter
  course("Spanish", "English"); es = Y.syStages("es", "A1");
  P.profile.path["es|A1"] = names(0); start("A1");
  old({key:"A1|#u1", kind:"u", idxs:es.filter(x => x.ch === 0 && x.kind === "l").map(x => x.idxs[0]), t:"Unit 1 review", n:7, rounds:10}, 8);
  $("menuBtn").click(); $("continueBtn").click();
  if(P.S.sty.q.length !== 2 || P.S.sty.ch !== 0) fail("old unit review", JSON.stringify(P.S.sty));
  P.S.current.plan.only = P.S.sty.q[0].n; P.S.sty.q[0].i = P.S.current.plan.idx;
  play("old review", () => true);
  if(P.S.status !== "conquered" || !Y.syStages("es", "A1").find(x => x.ch === 0 && x.kind === "c").done) fail("an old unit review did not count as the finale", P.S.status);

  // Sandbox may start a locked stage, once
  course("Spanish", "English"); es = Y.syStages("es", "B1");
  Y.syStart({key:es[9].key, lv:"B1", free:true});
  if(P.S.sty.key !== es[9].key || P.S.level !== "B1") fail("a stage picked in Sandbox did not start", P.S.sty.key);
  start("B1", es[9].key);
  if(P.S.sty.n !== 1) fail("a locked stage started without Sandbox", P.S.sty.n);

  // Multiple choice: every round of a stage can be tapped
  course("Spanish", "English");
  try{ w.localStorage.setItem("pgm-mc", "1"); }catch(e){}
  start("A1"); P.S.mc = true;
  play("mc", () => true);
  if(P.S.status !== "conquered") fail("mc stage", P.S.status);
  if(errs.length) fail("errors", errs.splice(0).join(" // "));
  console.log(fails ? `test38: ${fails} failures` : `test38: Story Mode OK (${backs} callback rounds)`);
  process.exit(fails ? 1 : 0);
})();
