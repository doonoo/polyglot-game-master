/* 2.24 Match Madness in Practice, Island Hopper, Numbers and Conjugation Station (matchall.js):
   forced rounds in every course and level are honest boards; real play by tapping pairs. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message)); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, M = w.__mg2;
const sleep = ms => new Promise(r => setTimeout(r, ms));
let bad = 0; const fail = (...a) => { bad++; if(bad < 50) console.log("FAIL", ...a); };
const low = s => String(s).toLowerCase().replace(/[¿¡.,!?;:"«»]/g, "").replace(/\s+/g, " ").trim();
const start = (tgt, nat, mode, level) => { w.__pickMode(mode); P.setup.mode = mode; P.setup.target = tgt; P.setup.native = nat; P.setup.level = level; $("targetSel").value = tgt; $("nativeSel").value = nat; P.startNew(); };
const LANGS = [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]];
(async () => {
  await sleep(300);
  /* ---------- 1. in the rotation where it belongs, not elsewhere ---------- */
  start("Spanish", "English", 1, "A1");
  const g = m => M.gamesFor(Object.assign({}, P.S, {mode:m}));
  for(const m of [1, 2, 4, 5, 6, 7]) if(!g(m).includes("Match Madness")) fail("not in rotation", m);
  for(const m of [3, 8]) if(g(m).includes("Match Madness")) fail("in rotation of mode", m);
  if(M.gamesFor(Object.assign({}, P.S, {mode:7, target:"Mandarin Chinese"})).includes("Match Madness")) fail("in Mandarin measure words");
  /* ---------- 2. forced boards ---------- */
  const made = {};
  for(const [tgt, nat] of LANGS) for(const mode of [1, 4, 6, 7]) for(const level of ["A1", "A2", "B1"]){
    if(mode === 7 && tgt === "Mandarin Chinese") continue;
    start(tgt, nat, mode, level);
    const S = P.S; if(!S || S.status !== "playing") continue;
    const k = `${tgt.slice(0, 3)} ${mode}`; made[k] = made[k] || [0, 0];
    for(let i = 0; i < 14; i++){
      const st = JSON.parse(JSON.stringify(S));
      const n = Array.isArray(st.syllabus) ? st.syllabus.length : 0;
      if(n){ st.done = st.syllabus.map((_, j) => j <= i % n); }
      const plan = Object.assign({}, S.current.plan || {kind:"syllabus", idx:0}, {kind:"syllabus", idx:n ? i % n : 0, game:"Match Madness", boss:false});
      let res; try{ res = M.gen(st, plan); }catch(e){ fail("crash", k, level, e.message); break; }
      const ch = res && res.challenge; made[k][1]++;
      if(!ch){ fail("no challenge", k); continue; }
      if(ch.game !== "Match Madness") continue;
      made[k][0]++;
      const pr = ch.pairs;
      if(!Array.isArray(pr) || pr.length < 3 || pr.length > 8) { fail("rows", k, level, pr && pr.length); continue; }
      if(ch.k !== "p" || ch.acc[0] !== "✓" || !ch.task) fail("shape", k, ch.k, ch.acc, ch.task);
      if(pr.some(p => !p[0] || !p[1] || /undefined|NaN|null/.test(p.join(" ")))) fail("empty / undefined side", k, level, JSON.stringify(pr));
      if(new Set(pr.map(p => low(p[0]))).size !== pr.length || new Set(pr.map(p => low(p[1]))).size !== pr.length) fail("look-alike rows", k, level, JSON.stringify(pr));
      if(/undefined|NaN/.test(ch.task)) fail("task", k, ch.task);
      if(mode === 4 && pr.some(p => !/\d/.test(p[1]))) fail("numbers: right side not digits", JSON.stringify(pr));
      if(mode !== 4 && mode !== 7 && res.lesson && res.lesson.words && res.lesson.words.length) fail("lesson lists the answers", k);
    }
    // the first meeting with a Practice lesson is never a board
    if(mode === 1){
      const st = JSON.parse(JSON.stringify(S)); st.done = st.syllabus.map(() => false); st.srs = [];
      const res = M.gen(st, {kind:"syllabus", idx:0, game:"Match Madness", boss:false});
      if(res.challenge.game === "Match Madness") fail("board on a brand-new lesson", tgt, level);
    }
    // bosses never get one
    const rb = M.gen(JSON.parse(JSON.stringify(S)), Object.assign({}, S.current.plan || {kind:"syllabus", idx:0}, {game:"Match Madness", boss:true}));
    if(rb.challenge.game === "Match Madness") fail("board on a boss round", k);
  }
  for(const [k, [a, n]] of Object.entries(made)){
    if(a === 0) fail("never made", k, n);
  }
  console.log("boards made:", JSON.stringify(made));
  /* ---------- 3. real play: tap the pairs ---------- */
  for(const [mode, level] of [[7, "A1"], [4, "A1"], [1, "A1"]]){
    start("Spanish", "English", mode, level);
    let played = 0, guard = 0;
    while(played < 2 && guard++ < 400 && P.S.status === "playing"){
      const ch = P.S.current.challenge;
      if(ch.game === "Match Madness"){
        if($("pairs").hidden) fail("pairs hidden", mode);
        const a0 = P.S.stats.answered, miss = played === 1 ? (ch.pairs.length >= 6 ? 3 : 2) : 0;   // one slip over the allowance (2 on big boards)
        const L = [...d.querySelectorAll('#pairs .pr[data-side="l"]')], R = [...d.querySelectorAll('#pairs .pr[data-side="r"]')];
        if(L.length !== ch.pairs.length) fail("buttons", mode, L.length);
        for(let i = 0; i < miss; i++){ L[0].click(); R.find(r => r.dataset.pi !== L[0].dataset.pi).click(); }
        for(const l of L){ l.click(); R.find(r => r.dataset.pi === l.dataset.pi).click(); }
        await sleep(5);
        if(P.S.stats.answered !== a0 + 1) fail("board didn't end the turn", mode);
        else if(P.S.judgement.correct !== (miss === 0)) fail("verdict", mode, "misses", miss, P.S.judgement.correct);
        played++;
      } else {
        const ans = Array.isArray(ch.opts) ? ch.opts.find(o => P.gradeLocal(P.S, ch, o, false).correct) : P.variantsOf(ch)[0];
        if(ch.k === "p" || ch.card) $("giveUpBtn").click(); else { $("answer").value = ans || "x"; $("submitBtn").click(); }
      }
      await sleep(0);
      if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click();
    }
    if(played < 2) fail("no board came up in real play", mode, played);
  }
  if(errs.length) fail("errors", errs.slice(0, 5).join(" // "));
  console.log(bad ? `test29: ${bad} failure(s)` : "test29: Match Madness in Practice, islands, Numbers and Conjugation OK");
  process.exit(bad ? 1 : 0);
})();
