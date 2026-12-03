/* The answer card always says what the answer means (in the player's own language):
   every course × the main modes, right and wrong answers, plus spot checks of numbers and verbs. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:(o,k) => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0,3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p"){ $("giveUpBtn").click(); return; }
  const ans = Array.isArray(ch.opts) ? ch.opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
  const wrong = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("answer").value = right ? (ans[0] || "x") : (wrong || "zzz qqq"); $("submitBtn").click();
}

(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  const seen = [];
  for(const [target, native] of [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]]){
    for(const mode of [1, 4, 5, 6, 7, 8, 12]){
      P.setup.target = target; P.setup.native = native; $("targetSel").value = target;
      const card = d.querySelector(`#modes [data-mode="${mode}"]`);
      if(!card || card.disabled) continue;
      w.__pickMode(mode);
      $("startBtn").click();
      if(!P.S || P.S.mode !== mode) { fail(target, mode, "did not start"); continue; }
      let n = 0, with_ = 0;
      for(let turn = 0; turn < 14 && P.S.status === "playing"; turn++){
        const ch = P.S.current && P.S.current.challenge; if(!ch) break;
        const skip = ch.k === "p" || /^[✓✗]/.test(String(ch.acc && ch.acc[0]));
        answer(turn % 3 !== 1);
        const j = P.S.judgement; if(!j) continue;
        const m = d.querySelector("#judgeCard .fbmean");
        if(skip) continue;
        n++;
        if(m){ with_++; if(seen.length < 400) seen.push(`${target}|${mode}|${j.qgame}|${j.answer} => ${m.textContent}`); }
        else if(process.env.SHOW && mode === 4) console.log("NOMEAN", target, j.qgame, j.question, "|", j.answer);
        else if(fbNeed(j)) fail(target, mode, j.qgame, "no meaning for", JSON.stringify(j.answer), "mean:", JSON.stringify(j.mean));
        if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click();
      }
      if(n >= 4 && with_ < n * 0.8) fail(target, mode, "meaning shown on too few cards", with_, n);
      try{ $("menuBtn") && $("menuBtn").click(); }catch(e){}
    }
  }
  // a meaning that only repeats the answer is not needed (e.g. answer already in your language)
  function fbNeed(j){ const norm = s => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""); return !!j.mean && norm(j.mean) !== norm(j.answer); }

  // spot checks: Spanish ordinals and English meaning, verbs carry the verb's meaning
  const sp = seen.filter(x => x.startsWith("Spanish|4|"));
  if(!sp.length) fail("no Spanish number meanings seen");
  if(sp.some(x => /=> 💬 Meaning:\s*$/.test(x))) fail("empty number meaning");
  const verbs = seen.filter(x => x.startsWith("Spanish|7|"));
  if(verbs.length && !verbs.some(x => / = to /.test(x))) fail("Spanish verb meanings lack the English verb", verbs.slice(0, 3).join(" // "));
  const en = seen.filter(x => x.startsWith("English|1|"));
  if(process.env.SHOW) console.log(seen.filter((x, i) => i % 9 === 0).join("\n"));
  if(errs.length) fail("errors", errs.slice(0, 5).join(" // "));
  console.log(fails ? `test31: ${fails} failures` : `test31: meaning shown on answer cards (${seen.length} checked)`);
  process.exit(fails ? 1 : 0);
})();
