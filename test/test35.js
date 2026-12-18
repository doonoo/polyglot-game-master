/* 2.33 Input first: the 📖 Read & listen first card (3.2: Story Mode lesson stages only, never Practice) and 👂 Listen & Pick review rounds,
   in every course and level. The reading never contains the turn's answer, its meaning check works, and
   Listen & Pick hides the sentence until 👁 Show the text, while the round is still answered the normal way. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.__INPUT_FORCE = true; w.__LIS_FORCE = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, I = w.__input;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const key = s => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
function checkListening(target, lv, ch){
  const el = $("chTarget");
  if(key(el.textContent).includes(key(ch.target))) fail(target, lv, "Listen & Pick shows the sentence", ch.target);
  if(!/Listen/.test($("chGame").textContent)) fail(target, lv, "Listen & Pick label", $("chGame").textContent);
  if(!el.querySelector(".lisplay") || !el.querySelector(".lisshow")) return fail(target, lv, "missing listening controls");
  el.querySelector(".lisshow").click();
  const normalize = s => target === "Mandarin Chinese" ? key(s).replace(/ /g, "") : key(s);
  if(!normalize(el.textContent).includes(normalize(ch.target))) fail(target, lv, "Show the text should show the sentence");
}
// Each A1 example is a real course sentence that takes the listening branch of inHash.
// Random Practice runs can contain very few eligible reviews, so exercise one per course directly.
const listening = {
  Spanish:["¡Buenas tardes!", "Good afternoon!"], English:["Hello, how are you?", "Hola, ¿cómo estás?"],
  French:["Bonjour, monsieur", "Hello, sir."], Portuguese:["Muito obrigado", "Thank you very much."],
  "Mandarin Chinese":["老师 好", "Hello, teacher!"], Arabic:["صباح الخير يا أستاذ", "Good morning, teacher."]
};
function listeningReview(target){
  const s = P.S, original = s.current, [text, meaning] = listening[target];
  const ch = {game:"Meaning Match", target:text, answerKey:meaning, acc:[meaning], k:"s",
    al:target === "English" ? "es" : "en", opts:[meaning, target === "English" ? "Adiós" : "Goodbye"]};
  try{
    const plan = {kind:"srs", key:s.syllabus[0], game:ch.game};
    s.current = {plan, challenge:ch, lesson:{title:"", body:"", words:[]}};
    if(!I.liLive()) return fail(target, "eligible listening review was skipped");
    $("continueBtn").click();
    checkListening(target, "A1", ch);
    plan.boss = true;
    if(I.liLive()) fail(target, "listening should be off during a boss round");
    plan.boss = false;
    I.setOn(true, false);
    if(I.liLive()) fail(target, "listening switch did not disable listening");
  } finally { I.setOn(true, true); s.current = original; }
}
function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p"){ $("giveUpBtn").click(); return; }
  const ans = Array.isArray(ch.opts) ? ch.opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
  const wrong = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("answer").value = right ? (ans[0] || "x") : (wrong || "zzz qqq"); $("submitBtn").click();
}
(async () => {
  await sleep(300);
  if(!I) fail("input hooks missing");
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  if(!d.querySelector("#settingsPanel .inChk") || !d.querySelector("#optMore .inChk")) fail("Read first switch missing");
  let reads = 0, checks = 0, lis = 0;
  for(const [target, native] of [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]]){
    for(const lv of ["A1", "A2", "B1", "B2"]){
      P.setup.target = target; P.setup.native = native; $("targetSel").value = target; P.setup.level = lv;
      w.__pickMode(1); P.setup.level = lv;
      $("startBtn").click();
      if(!P.S || P.S.mode !== 1){ fail(target, lv, "did not start"); continue; }
      for(let turn = 0; turn < 30 && P.S.status === "playing"; turn++){
        const c = P.S.current, ch = c && c.challenge; if(!ch) break;
        if($("inRead")) fail(target, lv, "Practice should have no reading card (3.2)");
        if(!$("lessonCard").hidden && !(c.plan && c.plan.boss)) fail(target, lv, "Practice should have no lesson card (3.2)", c.plan && c.plan.kind);
        if(I.liLive()){ lis++; checkListening(target, lv, ch); }
        answer(turn % 4 !== 2);
        if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click();
      }
      if(lv === "A1") listeningReview(target);
      try{ $("menuBtn").click(); }catch(e){}
      // Story Mode: the reading comes before the first round of a lesson stage, and only then
      P.profile.path = {}; P.profile.sty = {};
      w.__pickMode(16); P.setup.level = lv; w.__story.setPick("");
      $("startBtn").click();
      if(!P.S || P.S.mode !== 16){ fail(target, lv, "Story did not start"); continue; }
      for(let turn = 0; turn < 8 && P.S.status === "playing"; turn++){
        const c = P.S.current, ch = c && c.challenge; if(!ch) break;
        const card = $("inRead");
        if(turn === 0){
          const lines = I.inLines();
          if(lines && !card) fail(target, lv, "Story lesson stage without the reading card");
          if(card){
            reads++;
            const ls = [...card.querySelectorAll(".inl")];
            if(ls.length < 3 || ls.length > 5) fail(target, lv, "reading should have 3-5 lines", ls.length);
            const bad = new Set([ch.mean, ch.target, ch.answerKey].concat(P.variantsOf(ch)).map(key).filter(Boolean));
            ls.forEach(b => { const tg = key(b.querySelector("b").textContent.replace(/\s+/g, "")), tg2 = key(b.querySelector("b").textContent), m = key(b.querySelector(".m").textContent);
              if(bad.has(tg2) || bad.has(m) || (target === "Mandarin Chinese" && [...bad].some(x => x.replace(/ /g, "") === tg))) fail(target, lv, "reading gives the answer away", tg2, "|", ch.target); });
            if(card.nextElementSibling !== $("lessonCard") && card.nextElementSibling !== $("challengeCard")) fail(target, lv, "reading should sit right above the lesson");
            if(ls[0].classList.contains("open")) fail("meanings should start hidden");
            ls[0].click(); if(!card.querySelector(".inl").classList.contains("open")) fail("tapping a line should show its meaning");
            const opts = [...card.querySelectorAll(".inq .opts button")];
            if(opts.length !== ls.length) fail("meaning check options");
            opts[lv.charCodeAt(1) % opts.length].click(); checks++;
            const v = $("inRead").querySelector(".inv");
            if(!v || !v.textContent) fail("meaning check should give a verdict");
            if(!$("inRead").querySelector(".inq .opts button.ok")) fail("meaning check should mark the right line");
            $("inRead").querySelector(".ingo").click();
            if(!$("inRead").classList.contains("inmini")) fail("Got it should fold the reading");
          }
        } else if(card) fail(target, lv, "reading card after the first round", turn);
        answer(true);
        if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click();
      }
      try{ $("menuBtn").click(); }catch(e){}
    }
  }
  if(reads < 20) fail("too few readings seen", reads);
  // switches
  I.setOn(false, false);
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish"; P.setup.level = "A1";
  P.profile.path = {}; w.__pickMode(16); w.__story.setPick(""); $("startBtn").click();
  if($("inRead")) fail("reading should be off when switched off");
  I.setOn(true, true);
  if(errs.length) fail("errors", errs.slice(0, 5).join(" // "));
  console.log(fails ? `test35: ${fails} failures` : `test35: input first OK (${reads} readings, ${checks} checks, 6 listening reviews plus ${lis} during Practice)`);
  process.exit(fails ? 1 : 0);
})();
