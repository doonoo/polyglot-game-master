/* 3.6: English for French, Portuguese, Mandarin and Arabic speakers inside the main game (ennative.js).
   I speak lists the four languages for the English course; picking one switches the interface to it and every
   course mode plays English through that language. Numbers, Conjugation Station, Tricky Pairs and Grammar Gym
   stay off for these pairs, and the Spanish speakers' English course is untouched. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, E = w.__enx;
const NAME = {fr:"French", pt:"Portuguese", zh:"Mandarin Chinese", ar:"Arabic"};
const SCRIPT = {zh:/[㐀-鿿]/, ar:/[\u0600-\u06FF]/};
const change = (id, v) => { $(id).value = v; $(id).dispatchEvent(new w.Event("change", {bubbles:true})); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  if($("epRoom")) fail("the old Learn English pop-up is still there");
  /* ---------- I speak ---------- */
  change("targetSel", "English");
  const opts = [...$("nativeSel").options].map(o => o.value);
  for(const n of Object.values(NAME)) if(!opts.includes(n)) fail("I speak is missing", n);
  if(opts.some(v => /^english:/.test(v))) fail("old english: options still listed");
  for(const c of Object.keys(NAME)){
    change("nativeSel", NAME[c]);
    if(P.setup.target !== "English" || P.setup.native !== NAME[c]) fail(c, "pick did not set the pair", P.setup.target, P.setup.native);
    if($("uiSel").value !== c) fail(c, "interface did not follow I speak", $("uiSel").value);
    if($("nativeSel").value !== NAME[c]) fail(c, "select shows", $("nativeSel").value);
    if(E.enxNow() !== c) fail(c, "pair not active on the menu");
    if(!/🌍/.test($("xlNote").textContent) || $("xlNote").hidden) fail(c, "menu note");
    for(const m of [4, 7, 8, 10]) if(!(d.querySelector(`[data-mode="${m}"]`) || {disabled:true}).disabled) fail(c, "mode", m, "should be off");
    for(const m of [1, 16, 3, 5, 6, 9, 11, 12]) if((d.querySelector(`[data-mode="${m}"]`) || {}).disabled) fail(c, "mode", m, "should be on");
  }
  // back to Spanish: the Spanish speakers' English course and a Spanish interface
  change("nativeSel", "Spanish");
  if(P.setup.native !== "Spanish" || $("uiSel").value !== "es") fail("back to Spanish", P.setup.native, $("uiSel").value);
  if(P.COURSE.en !== E.EN_BASE) fail("COURSE.en should be the Spanish speakers' course");
  if(d.querySelector('#modes [data-mode="7"]').disabled) fail("Conjugation should be back for Spanish speakers");
  /* ---------- the courses ---------- */
  for(const [c, name] of Object.entries(NAME)){
    P.setup.target = "English"; P.setup.native = name;
    const C = P.COURSE.en, src = P.COURSE[c];
    if(C === E.EN_BASE) fail(c, "course not switched");
    if(Object.keys(C).join() !== Object.keys(src).join()) fail(c, "levels", Object.keys(C));
    let n = 0;
    for(const lv of Object.keys(C)){
      if(C[lv].length !== src[lv].length) fail(c, lv, "lesson count");
      const titles = new Set();
      for(const L of C[lv]){
        if(titles.has(L.t)) fail(c, lv, "duplicate title", L.t); titles.add(L.t);
        if(!/\*\*/.test(L.b)) fail(c, L.t, "tip without a bold term");
        if(L.k === "g") fail(c, L.t, "grammar lesson about the other language");
        for(const it of L.it){
          n++;
          const N = P.canon(it[0]), T = P.canon(it[1]);
          if(SCRIPT[c] && !SCRIPT[c].test(N)) fail(c, "prompt not in", c, N);
          if(c === "zh" && /[㐀-鿿] [㐀-鿿]/.test(N)) fail(c, "spaces in Chinese prompt", N);
          if(/[㐀-鿿\u0600-\u06FF]/.test(T)) fail(c, "answer not English", T);
          if(it[2] && !P.blank(T, it[2])) fail(c, "cloze", it[2], T);
          const ch = {game:"Classic Mine", al:"en", k:"s", acc:[it[1]], answerKey:T, target:N, cw:[], why:""};
          if(!P.gradeLocal({mode:1, target:"English", native:name}, ch, T, false).correct) fail(c, "right answer rejected", T);
        }
      }
    }
    if(n < 500) fail(c, "too few sentences", n);
  }
  /* ---------- every mode it offers, every level ---------- */
  const seen = {};
  const play = (tag, turns) => {
    for(let i = 0; i < turns; i++){
      const S = P.S; if(!S || S.status !== "playing") break;
      if($("islHide") && !$("islHide").hidden) $("islHide").click();
      const ch = S.current.challenge; seen[tag.split(" ")[0] + " " + ch.game] = 1;
      if(S.native !== P.setup.native && !/continue/.test(tag)) fail(tag, "pair changed", S.native);
      if(/undefined|NaN/.test(ch.target + ch.answerKey + (ch.task || ""))) fail(tag, "undefined in challenge", ch.game, ch.target, ch.answerKey);
      const c = E.enxOf(S);
      if(c === "zh" && /[㐀-鿿] [㐀-鿿]/.test(ch.target)) fail(tag, "spaced Chinese on screen", ch.target);
      if(ch.game === "Classic Mine" && SCRIPT[c] && !SCRIPT[c].test(ch.target)) fail(tag, "Classic Mine prompt not in the player's language", ch.target);
      if(ch.k === "p"){ $("giveUpBtn").click(); continue; }
      const ans = Array.isArray(ch.opts) ? ch.opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
      if(Array.isArray(ch.opts) && ans.length !== 1) fail(tag, ch.game, "options need exactly one right answer", JSON.stringify(ch.opts));
      const a0 = S.stats.answered;
      $("answer").value = ans[0] || "x"; $("submitBtn").click();
      if(P.S.stats.answered !== a0 + 1){ fail(tag, ch.game, "turn did not advance"); break; }
      if(ans[0] && !P.S.judgement.correct) fail(tag, "right answer rejected", ch.game, ch.target, "|", ans[0]);
      if(errs.length){ fail(tag, "script error", errs.splice(0).join(" // ")); break; }
    }
  };
  const levels = (m, c) => m === 3 || m === 6 || m === 9 || m === 11 ? ["A1"] : Object.keys(m === 5 ? E.ENXV[c] : E.ENXC[c]);
  for(const [c, name] of Object.entries(NAME)) for(const mode of [1, 2, 16, 3, 5, 6, 9, 11, 12]){
    w.__pickMode(mode === 2 ? 1 : mode);
    P.setup.target = "English"; P.setup.native = name; P.setup.mode = mode;
    for(const lv of levels(mode, c)){
      P.setup.level = lv;
      try{ P.startNew(); }catch(e){ fail(c, mode, lv, "start", e.message); continue; }
      if(P.S.native !== name || P.S.mode !== mode) fail(c, mode, "wrong game", P.S.native, P.S.mode);
      play(c + mode + " " + lv, 12);
    }
  }
  for(const c of Object.keys(NAME)) for(const g of ["1 Classic Mine", "5 Classic Mine", "6 Classic Mine", "12 Dialogue"]) if(!seen[c + g.replace(" ", " ").replace(/^(\d+)/, "$1") ] && !seen[c + g]) fail("never played", c, g);
  // multiple choice
  w.__mc.setMC(true);
  for(const [c, name] of Object.entries(NAME)) for(const mode of [1, 5, 12]){
    w.__pickMode(mode); P.setup.target = "English"; P.setup.native = name; P.setup.mode = mode; P.setup.level = "A2";
    P.startNew(); play(c + mode + " mc", 10);
  }
  w.__mc.setMC(false);
  /* ---------- a saved game keeps its pair even when the menu is set to another ---------- */
  w.__pickMode(1); P.setup.target = "English"; P.setup.native = "Arabic"; P.setup.mode = 1; P.setup.level = "A1";
  P.startNew(); play("ar1 before", 3);
  $("menuBtn").click();
  change("nativeSel", "Spanish");
  if(E.enxNow()) fail("menu should be on the Spanish speakers' course now");
  const cont = $("continueBtn"); if(!cont) fail("no Continue button"); else cont.click();
  if(P.S.native !== "Arabic") fail("Continue lost the pair", P.S.native);
  if(E.enxNow() !== "ar") fail("Continue: course not switched to Arabic speakers");
  play("ar1 continue", 4);
  $("menuBtn").click();
  /* ---------- first-run sheet ---------- */
  w.__fr.frOpen();
  const fb = [...d.querySelectorAll("#frCourses [data-frnat]")];
  if(fb.length !== 4) fail("first-run English buttons", fb.length);
  const pt = fb.find(b => b.dataset.frnat === "Portuguese"); if(pt) pt.click();
  if(P.setup.target !== "English" || P.setup.native !== "Portuguese") fail("first-run pick", P.setup.target, P.setup.native);
  w.__fr.frClose();
  console.log(fails ? fails + " failures" : "English for fr/pt/zh/ar speakers ok: " + Object.keys(seen).length + " mode/game pairs played");
  process.exit(fails ? 1 : 0);
})();
