/* Grammar Gym (mode 10): the curated workout in every language, a full workout that only uses the
   chosen points, misses coming back, the end screen, weak spots (also fed by Practice),
   multiple choice, two players and the Start guard. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:(o,k) => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0,3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SKIP = ["Reverse Mine", "Meaning Match", "Meaning Check", "Odd One Out", "Match Madness", "Word Duel"];

function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p"){ $("giveUpBtn").click(); return false; }
  const ans = Array.isArray(ch.opts) ? ch.opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
  const wrong = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("answer").value = right ? (ans[0] || "x") : (wrong || "zzz qqq"); $("submitBtn").click();
  return right;
}
function pickMode(target, native){
  P.setup.target = target; P.setup.native = native; $("targetSel").value = target;
  d.querySelector(`#modes [data-mode="10"]`).click();
}

(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  const G = w.__gym;
  if(!d.querySelector(`#modes [data-mode="10"]`)) fail("no Grammar Gym mode card");

  for(const [target, native] of [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]]){
    pickMode(target, native);
    const card = d.querySelector(`#modes [data-mode="10"]`);
    if(card.disabled) fail(target, "mode card disabled");
    if($("gymGroup").hidden) fail(target, "gym panel hidden");
    const levels = G.gymLevels(target);
    if(levels.length < 2) fail(target, "too few levels with grammar points", levels.join(","));
    for(const lv of levels){ const L = G.gymLessons(target, lv); if(L.length < 2) fail(target, lv, "too few grammar points", L.length); }
    // 3.4: no manual picking: the panel shows the curated workout (no point buttons) and Start always works
    if(d.querySelector("#gymBody button.gl")) fail(target, "grammar points can still be picked by hand");
    if(!d.querySelector('#gymBody [data-gsand]')) fail(target, "no link to Sandbox");
    d.querySelector('#gymBody [data-glv=""]').click();
    const plan = G.gymPlan(target, "");
    if(plan.lv !== levels[0]) fail(target, "Auto on a fresh course is not the first level", plan.lv);
    if(plan.picks.length !== 3) fail(target, "workout size", plan.picks.length);
    const L0 = G.gymLessons(target, levels[0]);
    if(plan.picks.map(p => p.idx).join() !== L0.slice(0, 3).map(x => x.idx).join()) fail(target, "fresh workout is not the first points in course order");
    if(d.querySelectorAll("#gymBody .gl").length !== 3) fail(target, "panel workout rows", d.querySelectorAll("#gymBody .gl").length);
    d.querySelector(`#gymBody [data-grounds]`).value = "15"; d.querySelector(`#gymBody [data-grounds]`).dispatchEvent(new w.Event("change", {bubbles:true}));
    $("startBtn").click();
    const S0 = P.S;
    if(!S0 || S0.mode !== 10){ fail(target, "did not start"); continue; }
    if(S0.gym.picks.length !== 3) fail(target, "picks", S0.gym.picks.length);
    const keys = new Set(S0.gym.picks.map(p => p.lv + "|" + p.idx));
    let turns = 0, missed = null, missBack = false;
    while(P.S.status === "playing" && turns < 40){
      const S = P.S, pl = S.current.plan, ch = S.current.challenge;
      if(!pl || pl.kind !== "gym") { fail(target, "plan kind", pl && pl.kind); break; }
      if(!keys.has(pl.lv + "|" + pl.idx)) fail(target, "round outside the picked points", pl.lv, pl.idx);
      if(SKIP.includes(ch.game)) fail(target, "meaning-only game in the gym", ch.game);
      if(/undefined|NaN/.test(ch.target + ch.answerKey)) fail(target, "undefined in challenge", ch.game, ch.target);
      if(!S.current.lesson || !S.current.lesson.body) fail(target, "no rule shown", ch.game);
      if(missed && pl.lv + "|" + pl.idx === missed) missBack = true;
      const right = turns !== 2;
      const a0 = S.stats.answered;
      const ok = answer(right);
      if(P.S.stats.answered !== a0 + 1){ fail(target, "turn did not advance", ch.game); break; }
      if(ok && !P.S.judgement.correct) fail(target, "right answer rejected", ch.game, ch.target);
      if(!right) missed = pl.lv + "|" + pl.idx;
      if(errs.length){ fail(target, "script error", errs.splice(0).join(" // ")); break; }
      turns++;
      if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click();
    }
    if(turns !== 15) fail(target, "workout length", turns);
    if(!missBack) fail(target, "the missed point never came back");
    if(P.S.status !== "conquered") fail(target, "did not finish", P.S.status);
    await sleep(20);
    if($("over").hidden) fail(target, "end screen not shown");
    const rows = d.querySelectorAll("#overText .gover li");
    if(rows.length !== 3) fail(target, "end screen rows", rows.length);
    // the next workout moves on: the missed point leads as a weak spot, then the next points of the course
    const nx = G.gymPlan(target, "");
    const hist = p => (G.gymRec(target, G.gymKey(p.lv, p.t)) || {h:""}).h, prev = new Set(S0.gym.picks.map(p => p.lv + "|" + p.idx));
    const shaky = S0.gym.picks.filter(p => G.gymMastery(G.gymRec(target, G.gymKey(p.lv, p.t))).id !== "gSolid" || hist(p).slice(-3).includes("0"));
    if(shaky.length){ if(nx.picks[0].why !== "gWhyWeak" || !shaky.some(p => p.idx === nx.picks[0].idx)) fail(target, "shaky point does not lead the next workout", JSON.stringify(nx.picks[0])); }
    else {
      if(nx.picks.some(p => p.why === "gWhyNext" && prev.has(p.lv + "|" + p.idx))) fail(target, "next workout did not move on", JSON.stringify(nx.picks));
      if(!nx.picks.some(p => p.why === "gWhyRev")) fail(target, "no review point after a good workout");
    }
    // a point missed in its last 3 results leads the workout
    const mk = S0.gym.picks[1], r = G.gymRec(target, G.gymKey(mk.lv, mk.t)); r.h = r.h.slice(0, -1) + "0"; r.w++;
    const nx2 = G.gymPlan(target, "");
    if(nx2.picks[0].why !== "gWhyWeak" || nx2.picks[0].idx !== mk.idx) fail(target, "recent miss does not lead", JSON.stringify(nx2.picks[0]), mk.idx);
    // a chosen level is kept
    d.querySelector(`#gymBody [data-glv="${levels[1]}"]`).click();
    if(G.gymPref(target) !== levels[1] || G.gymPlan(target, G.gymPref(target)).lv !== levels[1]) fail(target, "chosen level not used");
    d.querySelector('#gymBody [data-glv=""]').click();
    if(!/Workout done|Entrenamiento terminado/.test($("overTitle").textContent)) fail(target, "good workout title", $("overTitle").textContent);
    // weak spots: the miss is on record
    const weak = G.gymWeak(target, 3);
    if(!weak.length) fail(target, "no weak spot after a miss");
  }

  // no greetings in the grammar list, and every course has real grammar points at each level
  for(const T of ["Spanish","English","French","Portuguese","Mandarin Chinese","Arabic"])
    for(const lv of G.gymLevels(T)){
      const L = G.gymLessons(T, lv);
      if(L.some(x => /greeting|saludo/i.test(x.t))) fail(T, lv, "greetings listed as grammar");
      if(L.length < 4) fail(T, lv, "too few grammar points", L.length);
    }
  // a bad workout ends calmly: no victory title
  pickMode("Spanish", "English");
  d.querySelector('#gymBody [data-grounds]').value = "10"; d.querySelector('#gymBody [data-grounds]').dispatchEvent(new w.Event("change", {bubbles:true}));
  $("startBtn").click();
  for(let i = 0; i < 12 && P.S.status === "playing"; i++){ answer(i < 3); if($("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); }
  await sleep(20);
  if(P.S.status !== "conquered") fail("bad workout did not finish", P.S.status);
  if(!/Keep training|Sigue entrenando/.test($("overTitle").textContent)) fail("bad workout title", $("overTitle").textContent);
  if($("overTitle").classList.contains("win")) fail("bad workout marked as a win");

  // Practice results feed the weak-spot list
  w.localStorage.clear();
  for(const k in w.__pgm.profile) if(k === "gym") w.__pgm.profile.gym = {};
  P.profile.gym = {};
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish"; P.setup.mode = 1; P.setup.level = "A1";
  d.querySelector(`#modes [data-mode="1"]`).click();
  P.startNew();
  // 3.4: Practice picks lessons at random since 3.3, so 25 turns sometimes put every miss on a topic lesson or a
  // mixed drill (not gym points), or leave the missed point solid again (its miss more than three answers old, so it
  // no longer counts as weak); keep playing (up to 80 turns) until a grammar point is weak
  const weakNow = () => G.gymWeak("Spanish", 50).filter(k => { const r = P.profile.gym.es[k]; return G.gymMastery(r).id !== "gSolid" || r.h.slice(-3).includes("0"); });
  for(let i = 0; i < 80 && P.S.status === "playing" && (i < 25 || !weakNow().length); i++){ answer(i % 3 !== 0); if($("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); }
  const rec = (P.profile.gym || {}).es || {};
  if(!Object.keys(rec).length) fail("Practice rounds were not recorded for the gym");
  pickMode("Spanish", "English");
  const weak = weakNow();
  if(!weak.length) fail("weak spots empty after practice misses");
  else {
    // the weakest point leads its level's workout; of two equally weak ones, the first in the course
    const lv = G.gymFind("Spanish", weak[0]).lv, lead = G.gymPlan("Spanish", lv).picks[0];
    const first = G.gymWeak("Spanish", 1, G.gymLessons("Spanish", lv).filter(x => weak.includes(G.gymKey(lv, x.t))))[0];
    if(lead.why !== "gWhyWeak" || G.gymKey(lead.lv, lead.t) !== first) fail("Practice weak spot does not lead the workout", JSON.stringify(lead), first);
  }
  // the Sandbox link opens Sandbox
  d.querySelector('#gymBody [data-gsand]').click();
  if(P.setup.mode !== 9) fail("Sandbox link did not pick Sandbox", P.setup.mode);

  // multiple choice
  d.querySelector('[data-mcs="1"]').click();
  pickMode("French", "English"); $("startBtn").click();
  if(!P.S.mc) fail("mc: run did not keep multiple choice");
  let opt = 0;
  for(let i = 0; i < 12 && P.S.status === "playing"; i++){
    const ch = P.S.current.challenge;
    if(SKIP.includes(ch.game)) fail("mc", "meaning-only game", ch.game);
    if(Array.isArray(ch.opts)) opt++;
    answer(true);
    if(errs.length){ fail("mc script error", errs.splice(0).join(" // ")); break; }
  }
  if(opt < 6) fail("mc: too few option rounds", opt);
  d.querySelector('[data-mcs="0"]') && d.querySelector('[data-mcs="0"]').click();

  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test20: ${fails} failure(s)` : "test20: Grammar Gym OK");
  process.exit(fails ? 1 : 0);
})();
