/* 3.6: English for French, Portuguese, Mandarin and Arabic speakers inside the main game (ennative.js).
   I speak lists the four languages for the English course; picking one switches the interface to it and every
   mode plays English through that language (3.6.1: Numbers, Conjugation Station, Tricky Pairs, Grammar Gym and
   Stories too, with planted mistakes). The Spanish speakers' English course is untouched. */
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
    for(const m of [1, 16, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) if((d.querySelector(`[data-mode="${m}"]`) || {}).disabled) fail(c, "mode", m, "should be on");
  }
  // back to Spanish: the Spanish speakers' English course and a Spanish interface
  change("nativeSel", "Spanish");
  if(P.setup.native !== "Spanish" || $("uiSel").value !== "es") fail("back to Spanish", P.setup.native, $("uiSel").value);
  if(P.COURSE.en !== E.EN_BASE) fail("COURSE.en should be the Spanish speakers' course");
  if(P.CONJ.en !== E.CONJ_EN || P.TRICKY.en !== E.TRICKY_EN) fail("Spanish speakers should get their own verb drills and tricky pairs");
  /* ---------- the courses ---------- */
  for(const [c, name] of Object.entries(NAME)){
    P.setup.target = "English"; P.setup.native = name;
    const C = P.COURSE.en, src = P.COURSE[c];
    if(C === E.EN_BASE) fail(c, "course not switched");
    if(Object.keys(C).join() !== Object.keys(src).join()) fail(c, "levels", Object.keys(C));
    let n = 0;
    for(const lv of Object.keys(C)){
      if(C[lv].filter(L => L.k !== "g").length !== src[lv].length) fail(c, lv, "lesson count");
      const titles = new Set();
      for(const L of C[lv]){
        if(titles.has(L.t)) fail(c, lv, "duplicate title", L.t); titles.add(L.t);
        if(!/\*\*/.test(L.b)) fail(c, L.t, "tip without a bold term");
        if(L.k === "g" && !L.gid) fail(c, L.t, "grammar lesson about the other language");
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
    // planted mistakes: most sentences have one, and each is rejected
    let wrongs = 0, gram = 0;
    for(const lv of Object.keys(C)) for(const L of C[lv]){
      if(L.k === "g"){ gram++; if(L.it.length < 4 || /[¿¡]/.test(L.t + L.b) || !/\*\*/.test(L.b)) fail(c, "grammar lesson", L.t); }
      for(const it of L.it) if(it[3]){
        wrongs++;
        const ch = {game:"Classic Mine", al:"en", k:"s", acc:[it[1]], answerKey:P.canon(it[1]), target:"", cw:[], why:""};
        if(P.gradeLocal({mode:1, target:"English", native:name}, ch, it[3], false).correct) fail(c, "planted mistake accepted", it[3]);
      }
    }
    if(wrongs < n * 0.6) fail(c, "too few planted mistakes", wrongs, n);
    if(gram < 12) fail(c, "too few grammar lessons", gram);
    // verb drills, tricky pairs and number skills in the player's language, not Spanish
    const conj = P.CONJ.en, tr = P.TRICKY.en;
    if(conj === E.CONJ_EN || tr === E.TRICKY_EN) fail(c, "drills not switched");
    let k = 0;
    for(const lv in tr) for(const x of tr[lv]){
      if(/[¿¡]/.test(x.t + x.b)) fail(c, "Spanish tricky-pair text", x.t);
      for(const it of x.it){ k++; if(/[¿¡ñ]/.test(it[0]) || (SCRIPT[c] && !SCRIPT[c].test(it[0]))) fail(c, "tricky prompt", it[0]); }
    }
    if(k !== E.ENXD[c].tricky.length) fail(c, "tricky prompt count", k, E.ENXD[c].tricky.length);
    if(Object.values(E.CONJ_EN).flat().length !== E.ENX_CONJ_T.length) fail("verb drill titles", E.ENX_CONJ_T.length);
    for(const lv in conj) for(const x of conj[lv]) if(/presente|pasado|futuro|repaso| y /i.test(x.t)) fail(c, "Spanish verb drill title", x.t);
    if(E.ENXD[c].verbs.length !== 62) fail(c, "verb meanings", E.ENXD[c].verbs.length);
    for(const lv in P.NUMSYL) for(const x of P.NUMSYL[lv]) if(!x[c]) fail(c, "number skill title", x.en);
  }
  /* ---------- every mode it offers, every level ---------- */
  const seen = {};
  const play = (tag, turns) => {
    for(let i = 0; i < turns; i++){
      const S = P.S; if(!S || S.status !== "playing") break;
      if($("islHide") && !$("islHide").hidden) $("islHide").click();
      const ch = S.current.challenge; seen[tag.split(" ")[0] + " " + ch.game] = 1;
      if(S.native !== P.setup.native && !/continue/.test(tag)) fail(tag, "pair changed", S.native);
      if(/undefined|NaN/.test(ch.target + ch.answerKey + (ch.task || "") + (ch.mean || ""))) fail(tag, "undefined in challenge", ch.game, ch.target, ch.answerKey);
      if(/[¿¡ñ]|\b(trabajar|cuesta|el cambio|cuarenta|veinte|cien|mil|pasado|repaso)\b/.test((ch.target || "") + " " + (ch.mean || "") + " " + (ch.why || ""))) fail(tag, "Spanish on screen", ch.game, ch.target, ch.mean);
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
  const levels = (m, c) => m === 3 || m === 6 || m === 9 || m === 11 || m === 10 ? ["A1"] : m === 4 ? Object.keys(P.NUMSYL) : m === 7 ? Object.keys(E.CONJ_EN) : m === 8 ? Object.keys(E.TRICKY_EN) : Object.keys(m === 5 ? E.ENXV[c] : E.ENXC[c]);
  for(const [c, name] of Object.entries(NAME)) for(const mode of [1, 2, 16, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]){
    w.__pickMode(mode === 2 ? 1 : mode);
    P.setup.target = "English"; P.setup.native = name; P.setup.mode = mode;
    for(const lv of levels(mode, c)){
      P.setup.level = lv;
      try{ P.startNew(); }catch(e){ fail(c, mode, lv, "start", e.message); continue; }
      if(P.S.native !== name || P.S.mode !== mode) fail(c, mode, "wrong game", P.S.native, P.S.mode);
      play(c + mode + " " + lv, 12);
    }
  }
  for(const c of Object.keys(NAME)) for(const g of ["1 Classic Mine", "5 Classic Mine", "6 Classic Mine", "12 Dialogue", "8 Classic Mine", "4 Digit Dictation"]) if(!seen[c + g]) fail("never played", c, g);
  for(const c of Object.keys(NAME)) if(!Object.keys(seen).some(k => k.startsWith(c + "7 "))) fail("no verb drill played", c);
  if(!Object.keys(seen).some(k => /Error Hunter|Right or Wrong|Spot the Mistake/.test(k))) fail("no mistake game ever came up");
  /* ---------- stories ---------- */
  for(const [c, name] of Object.entries(NAME)){
    P.setup.target = "English"; P.setup.native = name;
    const list = P.STORIES.filter(s => s.lang === c);
    for(const s of list) for(const p of s.p) if(p.q && !p.q[c]) fail(c, s.id, "story question not translated");
    if($("storiesBtn") && $("storiesBtn").disabled) fail(c, "Stories button disabled");
  }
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
