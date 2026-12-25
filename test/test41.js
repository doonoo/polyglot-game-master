/* Regression checks for state shared between runs, the menu, mistake review and backups. */
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const {JSDOM} = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "../www/index.html"), "utf8");
const errors = [], spoken = [];
const dom = new JSDOM(html, {
  runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/",
  beforeParse(w){
    w.__PGM_TEST = true;
    w.SpeechSynthesisUtterance = function(text){ this.text = text; };
    w.speechSynthesis = {cancel(){}, getVoices(){ return []; }, addEventListener(){},
      speak(u){ spoken.push(u.lang); if(u.onend) u.onend(); }};
    w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
    w.scrollTo = w.HTMLElement.prototype.scrollIntoView = () => {};
    w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})});
    w.addEventListener("error", e => errors.push(e.message));
  }
});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, G = w.__gym;
const start = (mode, target = "Spanish") => {
  Object.assign(P.setup, {mode, target, native:"English", level:"A1"});
  w.__pickMode(mode);
  $("startBtn").click();
};
function right(){
  const st = P.S, ch = st.current.challenge;
  return ch.k === "p" ? "✓" : ch.opts ? ch.opts.find(o => P.gradeLocal(st, ch, o, false).correct) : P.variantsOf(ch)[0];
}
function finish(){
  for(let i = 0; i < 20 && P.S.status === "playing"; i++) P.runTurn(right());
  assert.equal(P.S.status, "conquered");
}

function gym(){
  const L = G.gymLessons("Spanish", "A1"), key = p => G.gymKey(p.lv, p.t);
  const rec = h => ({r:h.split("1").length - 1, w:h.split("0").length - 1, h, at:1});
  const mine = P.profile.gym.es = {[key(L[6])]:rec("00111")};
  // A weak point can have three recent hits and still need attention. A different
  // level's higher-scoring misses must not crowd it off the list.
  for(const lv of ["A2","B1","B2"]) for(const p of G.gymLessons("Spanish", lv)) mine[key(p)] = rec("00000");
  const plan = G.gymPlan("Spanish", "A1");
  assert.equal(plan.picks[0].idx, L[6].idx);
  assert.equal(plan.picks[0].why, "gWhyWeak");
  mine[key(L[6])] = rec("11110");
  const picks = G.gymPlan("Spanish", "A1").picks;
  assert.equal(picks.length, 3, "the only solid point can't take both weak and review slots");
  assert.equal(new Set(picks.map(key)).size, 3);
  P.profile.gym = {};
  w.__pickMode(10);
  d.querySelector('#gymBody [data-glv="B1"]').click();
  assert.match($("goInfo").textContent, /B1/);
  d.querySelector('#gymBody [data-glv=""]').click();
  start(10);
  const k = key(P.S.current.plan);
  P.profile.gym.es = {[k]:rec("1011111111")};
  P.runTurn("zzz qqq");
  d.querySelector('[data-act="override"]').click();
  assert.equal(P.profile.gym.es[k].h, "0111111111");
  assert.equal(P.profile.gym.es[k].w, 1);
  assert.equal(P.profile.modes[10].a, 1);
  assert.equal(P.profile.modes[10].c, 1);
  finish();
  $("overMenuBtn").click();
  assert.match($("gymSum").textContent, /3 of /, "the workout preview should refresh after playing");
}

function story(){
  start(16, "French");
  finish();
  $("restartBtn").click();
  assert.equal(P.S.sty.n, 1, "Play again should replay the stage just cleared");
  finish();
  // This happens after resuming a run when the menu has a different course.
  P.setup.target = "Spanish";
  $("syNextBtn").click();
  assert.equal(P.S.target, "French");
  assert.equal(P.S.sty.n, 2);
  finish();
  $("overMenuBtn").click();
  // back in the menu, the chapter and the Start card have moved on with the two cleared stages
  assert.match(d.querySelector("#syBox .tl-chs li.now small").textContent, /^2 of /, "the chapter list did not refresh after playing");
  assert.match($("goNote").textContent, /^Stage 3: /, "the Start card should name the newly unlocked stage");
  $("startBtn").click();
  assert.equal(P.S.sty.n, 3);
}
function practice(){
  for(const mode of [1, 2]){
    P.profile.path = {};
    start(mode);
    const st = P.S, last = st.syllabus[0], total = st.syllabus.length;
    st.done.fill(true); st.done[0] = false;
    st.srs = [{k:last, c:1, type:"concept"}];
    st.current.plan = {kind:"srs", key:last};
    w.__path.paSync();
    P.runTurn(right());
    assert.equal(st.level, mode === 1 ? "A2" : "A1");
    assert.equal(st.cycles, mode === 1 ? 0 : 1);
    const saved = JSON.parse(w.localStorage.getItem("pgm-pb-profile"));
    assert.equal(saved.path["es|A1"].length, total);
    assert.ok(saved.path["es|A1"].includes(last));
  }
}
function reviews(){
  P.profile.mistakes = [];
  start(1);
  function spot(wrong, fix){
    P.S.current.challenge = {
      game:"Spot the Mistake", k:"s", al:"es", task:"Which one?", target:"Find the sentence with the mistake",
      answerKey:wrong, acc:[wrong, fix], opts:[wrong, "Tengo hambre.", "Tengo sed."], optm:["I am here.", "I am hungry.", "I am thirsty."]
    };
    P.runTurn("Tengo sed.");
  }
  spot("Estoy aquí está.", "Estoy aquí.");
  spot("Soy aquí.", "Estoy aquí.");
  assert.equal(P.profile.mistakes.length, 2);
  P.openMistakes();
  const item = P.Q.items[0], choice = d.querySelector("#quizOpts [data-qo]");
  assert.ok(choice && !$("quizOpts").hidden);
  assert.equal(choice.dataset.r, item.ch.optm[0]);
  choice.click();
  const before = P.profile.answered;
  $("quizSubmit").click(); $("quizSubmit").click();
  assert.equal(P.profile.answered, before + 1);
  assert.match($("quizFb").textContent, /Estoy aquí\./);
  assert.equal(P.profile.mistakes.length, 1);
  assert.notEqual(P.profile.mistakes[0].ch.answerKey, item.ch.answerKey);
  $("quizNext").click(); $("quizNext").click();
  assert.equal(P.Q.done, false);
  $("quizSkip").click();
  assert.match($("quizFb").textContent, /Estoy aquí\./);
  $("quizNext").click(); $("quizHome").click();
  // A strict round must still require accents during review.
  const strict = {game:"Classic Mine", k:"s", al:"es", acc:["sí"], answerKey:"sí", target:"yes", mode:3};
  P.profile.mistakes = ["Spanish","French"].map(target => ({ch:strict, native:"English", target}));
  P.openMistakes();
  $("quizAnswer").value = "si"; $("quizSubmit").click();
  assert.equal(P.Q.marks[0], false);
  $("quizNext").click();
  $("quizAnswer").value = "sí"; $("quizSubmit").click();
  assert.equal(P.profile.mistakes.length, 1, "reviewing one course cleared another");
  $("quizHome").click();
  const scramble = {...strict, game:"Syntax Scramble", target:"muy / bien", acc:["muy bien"], answerKey:"muy bien", opts:["muy bien","bien muy"]};
  P.openQuiz("mistakes", [{target:"Spanish", native:"English", ch:scramble}], "Review");
  assert.ok(!$("quizOpts").hidden && $("quizBuild").hidden, "two answer controls for one scramble");
  $("quizBack").click();
}

function phrasebook(){
  const bank = P.profile.bank;
  for(const [target, l, word] of [["English","en","hello"], ["Spanish","es","hola"], ["French","fr","bonjour"],
      ["Portuguese","pt","olá"], ["Mandarin Chinese","zh","你 好"], ["Arabic","ar","مرحبا"]]){
    const english = target === "English";
    Object.assign(P.setup, {target, native:english ? "Spanish" : "English"});
    P.profile.bank = {word:{l, w:word, m:english ? "hola" : "hello", x:0}};
    $("bookBtn").click();
    $("bookSearch").value = word.replace(/ /g, "");
    $("bookSearch").dispatchEvent(new w.Event("input"));
    const button = d.querySelector("#bookList [data-bw]");
    assert.ok(button, target + " phrasebook search");
    spoken.length = 0;
    button.click();
    assert.deepEqual(spoken, [l, english ? "es" : "en"], target + " speech languages");
    $("bookBack").click();
  }
  P.profile.bank = bank;
}

function backups(){
  const storage = w.localStorage, profileKey = "pgm-pb-profile", saveKey = "pgm-pb-save";
  const encode = o => "PGM1:" + Buffer.from(JSON.stringify(o)).toString("base64");
  const before = () => [storage.getItem(profileKey), storage.getItem(saveKey), storage.getItem("pgm-ui"), P.profile.xp, P.S];
  const original = before();
  const backup = JSON.parse(Buffer.from(P.exportCode().slice(5), "base64").toString());
  for(const invalid of [{p:{}}, {p:backup.p}, {...backup, s:{...backup.s, mode:13}},
      {...backup, s:{...backup.s, current:{...backup.s.current, lesson:null}}},
      {...backup, p:{...backup.p, mistakes:null}}, {...backup, p:{...backup.p, quests:{list:[null]}}},
      {...backup, p:{...backup.p, gym:{es:{topic:{}}}}}]){
    assert.equal(P.importCode(encode(invalid)), false);
    assert.deepEqual(before(), original);
  }
  backup.p.xp += 100;
  const write = w.Storage.prototype.setItem;
  w.Storage.prototype.setItem = function(k, v){
    if(k === saveKey) throw new w.DOMException("full", "QuotaExceededError");
    return write.call(this, k, v);
  };
  try{
    $("backupCode").value = encode(backup);
    $("importBtn").click();
    assert.match($("backupMsg").textContent, /storage/);
    assert.deepEqual(before(), original, "failed write left a partial import");
  } finally { w.Storage.prototype.setItem = write; }
  delete backup.p.gym;
  assert.equal(P.importCode(encode(backup)), true);
  assert.equal(P.profile.xp, backup.p.xp);
  assert.equal(Object.keys(P.profile.gym).length, 0, "old backup retained unrelated local history");
  assert.equal(JSON.parse(storage.getItem(profileKey)).xp, backup.p.xp);
  assert.equal(P.S.stats.answered, backup.s.stats.answered);
}

(async () => {
  await new Promise(r => setTimeout(r, 150));
  gym(); story(); practice(); reviews(); backups(); phrasebook();
  assert.deepEqual(errors, []);
  console.log("test41: workout, story, practice, review and backup regressions OK");
  dom.window.close();
  process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
