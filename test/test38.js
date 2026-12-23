/* Story Mode (mode 16, 3.1): the mode card, stages for every course × level, the one-unit menu,
   a cleared stage unlocking the next (and joining the path record), Next stage on the end screen,
   running out of hearts, Play again replaying the same stage, unit reviews, and no path card on the menu. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:(o,k) => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0,3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm;
let backs = 0;
const CODE = {Spanish:"es", English:"en", French:"fr", Portuguese:"pt", "Mandarin Chinese":"zh", Arabic:"ar"};
const syDone = S => new Set(P.profile.path[CODE[S.target] + "|" + S.sty.lv] || []);
const sleep = ms => new Promise(r => setTimeout(r, ms));

function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p"){ fail("pairs round in Story Mode"); $("giveUpBtn").click(); return false; }
  const ans = Array.isArray(ch.opts) ? ch.opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
  const wrong = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("answer").value = right ? (ans[0] || "x") : (wrong || "zzz qqq"); $("submitBtn").click();
  return right;
}
function play(target, rightFn, max){
  let n = 0;
  while(P.S.status === "playing" && n < (max || 30)){
    const S = P.S, pl = S.current && S.current.plan, ch = S.current && S.current.challenge;
    if(!pl || pl.kind !== "sty"){ fail(target, "plan kind", pl && pl.kind); break; }
    if(!S.sty.idxs.includes(pl.idx) && !pl.back) fail(target, "round outside the stage", pl.idx, S.sty.idxs.join(","));
    if(pl.back){ backs++; if(S.sty.kind !== "l" || !syDone(S).has(P.COURSE[CODE[S.target]][S.sty.lv][pl.idx].t)) fail(target, "callback round from a lesson not cleared", pl.idx); }
    if(/undefined|NaN/.test(String(ch.target) + ch.answerKey)) fail(target, "undefined in challenge", ch.game);
    if($("lessonCard").hidden || !$("lessonCard").textContent.trim()) fail(target, "Story Mode round without its lesson card (it teaches; 3.2)", ch.game);
    const right = rightFn(n), a0 = S.stats.answered;
    const ok = answer(right);
    if(P.S.stats.answered !== a0 + 1){ fail(target, "turn did not advance", ch.game); break; }
    if(ok && !P.S.judgement.correct) fail(target, "right answer rejected", ch.game, ch.target, ch.answerKey);
    if(errs.length){ fail(target, "script error", errs.splice(0).join(" // ")); break; }
    n++;
    if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click();
  }
  return n;
}
const pick = m => d.querySelector(`#modes [data-mode="${m}"]`).click();

(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  const Y = w.__story;
  if(!Y) fail("no __story");
  const cards = [...d.querySelectorAll("#modes [data-mode]")].map(b => +b.dataset.mode);
  if(!cards.includes(16)) fail("no Story Mode card");
  if(cards.indexOf(16) !== cards.indexOf(1) + 1) fail("Story Mode not right after Practice", cards.join(","));
  if($("pathCard") && !$("pathCard").hidden) fail("path card still on the menu");

  for(const [target, native] of [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]]){
    P.setup.target = target; P.setup.native = native; $("targetSel").value = target;
    P.profile.path = {}; P.profile.sty = {};
    pick(16);
    if($("syBox").hidden) fail(target, "stage list hidden");
    const code = {Spanish:"es", English:"en", French:"fr", Portuguese:"pt", "Mandarin Chinese":"zh", Arabic:"ar"}[target];
    for(const lv of Object.keys(P.COURSE[code])){
      const st = Y.syStages(code, lv);
      if(st.length < 4) fail(target, lv, "too few stages", st.length);
      if(!st.some(s => s.kind === "u")) fail(target, lv, "no unit review");
      if(st.filter(s => s.open).length !== 1) fail(target, lv, "a fresh level should open only stage 1");
      // every lesson of the level is a stage
      if(st.filter(s => s.kind === "l").length !== P.COURSE[code][lv].length) fail(target, lv, "stages ≠ lessons");
    }
    // menu shows one unit, locked stages disabled
    const rows = d.querySelectorAll("#syBox .sy-st");
    if(rows.length < 2 || rows.length > 7) fail(target, "menu shows more than one unit", rows.length);
    if(!rows[1].disabled) fail(target, "stage 2 not locked");
    // stage 1: clear it
    P.setup.level = "A1"; Y.setPick("");
    $("startBtn").click();
    if(!P.S || P.S.mode !== 16 || !P.S.sty){ fail(target, "did not start"); continue; }
    const first = P.S.sty;
    if(first.n !== 1 || first.kind !== "l") fail(target, "did not start at stage 1", first.n);
    const g0 = P.S.current.challenge.game;
    if(!["Meaning Match", "Quick Pick", "Meaning Check", "Right or Wrong"].includes(g0)) fail(target, "stage did not open with an easy tap round", g0);
    const turns = play(target, n => n !== 3);
    if(turns !== 8) fail(target, "lesson stage length", turns);
    if(P.S.status !== "conquered") fail(target, "stage not cleared", P.S.status);
    if(P.S.hp !== 2) fail(target, "hearts after one miss", P.S.hp);
    await sleep(20);
    if($("over").hidden) fail(target, "end screen not shown");
    if(!/⭐⭐☆/.test($("overText").textContent)) fail(target, "stars on the end screen", $("overText").textContent);
    if(!(P.profile.path[code + "|A1"] || []).includes(first.t)) fail(target, "cleared lesson not in the path record");
    const st2 = Y.syStages(code, "A1");
    if(!st2[0].done || !st2[1].open || st2[2].open) fail(target, "unlock after stage 1");
    // Next stage
    const nb = $("syNextBtn");
    if(!nb){ fail(target, "no Next stage button"); continue; }
    nb.click();
    if(!P.S || P.S.sty.n !== 2) fail(target, "Next did not start stage 2", P.S && P.S.sty && P.S.sty.n);
    // lose it: miss everything from round 3
    play(target, n => n < 2);
    if(P.S.status !== "gameover") fail(target, "three misses should end the stage", P.S.status, P.S.hp);
    await sleep(20);
    if($("syNextBtn")) fail(target, "Next button after a loss");
    $("restartBtn").click();
    if(!P.S || P.S.sty.n !== 2 || P.S.status !== "playing") fail(target, "Play again did not replay stage 2");
    // unit review: mark the unit's lessons done, play the review
    const unit = Y.syStages(code, "A1").filter(s => s.unit === 0);
    P.profile.path[code + "|A1"] = unit.filter(s => s.kind === "l").map(s => s.t);
    const rv = Y.syStages(code, "A1").find(s => s.kind === "u");
    if(!rv.cur) fail(target, "review is not next after the unit's lessons");
    Y.setPick(rv.key); P.setup.mode = 16; P.setup.level = "A1"; $("startBtn").click();
    if(P.S.sty.kind !== "u") fail(target, "review did not start");
    const seen = new Set();
    const rt = (() => { let n = 0; while(P.S.status === "playing" && n < 30){ seen.add(P.S.current.plan.idx); answer(true); n++; if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); } return n; })();
    if(rt !== 10) fail(target, "review length", rt);
    if(seen.size < 4) fail(target, "review did not mix the unit", seen.size);
    if(!Y.syStages(code, "A1").find(s => s.kind === "u").done) fail(target, "review not recorded");
    if(errs.length) fail(target, "errors", errs.splice(0).join(" // "));
  }
  // Callback rounds are a 30% roll from round 4 on, so replay stage 2 until one comes (20 whole stages without one: about 1 in 10^12)
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish"; P.profile.sty = {};
  P.profile.path = {"es|A1":[Y.syStages("es", "A1")[0].t]};
  backs = 0;
  for(let i = 0; i < 20 && !backs; i++){
    P.profile.path = {"es|A1":P.profile.path["es|A1"].slice(0, 1)};
    pick(16); P.setup.level = "A1"; Y.setPick(Y.syStages("es", "A1")[1].key); $("startBtn").click();
    if(P.S.sty.n !== 2){ fail("callback stage did not start", P.S.sty.n); break; }
    play("callbacks", () => true);
  }
  // multiple choice works too
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish"; P.profile.path = {}; P.profile.sty = {};
  try{ w.localStorage.setItem("pgm-mc", "1"); }catch(e){}
  pick(16); Y.setPick(""); $("startBtn").click();
  if(P.S) P.S.mc = true;
  play("mc", () => true);
  if(P.S.status !== "conquered") fail("mc stage", P.S.status);
  if(errs.length) fail("errors", errs.splice(0).join(" // "));
  if(!backs) fail("no Callback rounds from earlier lessons in any lesson stage (3.2)");
  console.log(fails ? `test38: ${fails} failures` : "test38: Story Mode OK (" + backs + " callback rounds)");
  process.exit(fails ? 1 : 0);
})();
