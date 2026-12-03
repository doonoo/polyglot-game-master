/* Custom game: jump to syllabus points. The picker in every course, runs that only use the
   picked lessons (any level), clearing, presets keeping the picks, multiple choice. */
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
  $("answer").value = right ? (ans[0] || "x") : "zzz qqq"; $("submitBtn").click();
}
const click = sel => { const b = d.querySelector(sel); if(!b) return false; b.click(); return true; };

(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  const C = w.__custom;
  if(!C) { fail("no __custom test hook"); process.exit(1); }

  for(const [target, native] of [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]]){
    P.setup.target = target; P.setup.native = native; $("targetSel").value = target;
    P.profile.custom = null;
    w.__pickMode(9);
    if($("customGroup").hidden){ fail(target, "custom panel hidden"); continue; }
    if(!$("cPts")) { fail(target, "no syllabus points picker"); continue; }
    const lvBtns = [...d.querySelectorAll("#customBody [data-ptlv]")];
    if(lvBtns.length < 3) fail(target, "too few levels in picker", lvBtns.length);

    // pick lesson 2 of A1 and the last lesson of the second level by tapping
    click(`#customBody [data-ptlv="A1"]`);
    const a1 = [...d.querySelectorAll("#customBody [data-ptk]")];
    if(a1.length < 5) fail(target, "few A1 lessons listed", a1.length);
    a1[1].click();
    const lv2 = lvBtns[1].dataset.ptlv;
    click(`#customBody [data-ptlv="${lv2}"]`);
    const l2 = [...d.querySelectorAll("#customBody [data-ptk]")];
    l2[l2.length - 1].click();
    const tgt = P.LANG_CODE ? P.LANG_CODE[target] : null;
    const cfg = C.curCfg(), picks = Object.values(cfg.pts || {}).flat();
    if(picks.length !== 2) { fail(target, "picks not stored", JSON.stringify(cfg.pts)); continue; }
    if(!d.querySelector("#customBody .cptn") || d.querySelector("#customBody .cptn").textContent !== "2") fail(target, "picked count badge");
    if(!d.querySelector("#customBody [data-csrc]").disabled) fail(target, "content chips not paused while points are picked");
    const allowed = new Set(picks.map(k => { const x = C.ptFind(target, k); return x ? x.lv + "|" + x.idx : null; }));
    if(allowed.has(null)) fail(target, "pick not found", picks.join(" / "));
    const combos = C.customCombos(cfg, target);
    if(!combos.length || combos.some(c => c.mode !== 2 || c.idxs.some(i => !allowed.has(c.lv + "|" + i)))) fail(target, "combos not limited to picks", JSON.stringify(combos));

    // play typed and multiple choice runs: every round must come from a picked lesson
    for(const mc of [false, true]){
      const c2 = C.curCfg(); c2.rounds = 16; c2.hearts = 0; c2.timer = 0; P.profile.custom = c2;
      click(`[data-mcs="${mc ? 1 : 0}"]`);
      $("startBtn").click();
      if(!P.S || P.S.mode !== 9){ fail(target, mc, "run did not start"); continue; }
      if(!!P.S.mc !== mc) fail(target, mc, "answer mode not applied");
      const seen = new Set();
      for(let turn = 0; turn < 40 && P.S.status === "playing"; turn++){
        const ch = P.S.current && P.S.current.challenge;
        if(!ch){ fail(target, mc, "no challenge"); break; }
        const pl = P.S.current.plan;
        if(!pl) fail(target, mc, "no plan on challenge", ch.game);
        else if(!allowed.has(pl.lv + "|" + pl.idx)) fail(target, mc, "round outside picks", pl.lv, pl.idx, pl.src);
        else seen.add(pl.lv + "|" + pl.idx);
        answer(turn % 4 !== 3);
        if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click();
      }
      if(P.S.status !== "conquered") fail(target, mc, "run did not finish", P.S.status, P.S.stats.answered);
      if(seen.size < 2) fail(target, mc, "only one picked lesson was played");
      w.__pickMode(9);
    }

    // presets keep the picks; Clear removes them and the normal sources come back
    click(`#customBody [data-cpre="speed"]`);
    if(Object.values(C.curCfg().pts || {}).flat().length !== 2) fail(target, "preset dropped picks");
    click(`#customBody [data-ptclr]`);
    if(Object.values(C.curCfg().pts || {}).flat().length) fail(target, "clear did not clear");
    if(d.querySelector("#customBody [data-csrc]").disabled) fail(target, "content chips still paused after clear");
    // All of level / none of level
    click(`#customBody [data-ptlv="A1"]`); click(`#customBody [data-ptall]`);
    const n = d.querySelectorAll("#customBody [data-ptk]").length;
    if(Object.values(C.curCfg().pts || {}).flat().length !== n) fail(target, "All of A1", n);
    click(`#customBody [data-ptnone]`);
    if(Object.values(C.curCfg().pts || {}).flat().length) fail(target, "None of A1");
  }
  // picks are per course
  P.profile.custom = {pts:{es:["A1|nope"]}};
  if(C.customCombos(C.curCfg(), "English").some(c => c.src === "pt")) fail("picks leaked to another course");

  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test30: ${fails} failures` : "test30: all custom syllabus-point checks passed");
  process.exit(fails ? 1 : 0);
})();
