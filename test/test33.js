/* 2.32 Pick exactly what to drill: Sandbox's picker covers single verb drills, number skills, tricky pairs and
   vocabulary topics as well as lessons, in every course. A run with one picked item only plays that item;
   mixed picks play only the picks. Dialogues can play one scene on its own. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 80) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm;
const sleep = ms => new Promise(r => setTimeout(r, ms));
function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p"){ $("giveUpBtn").click(); return; }
  const ok = Array.isArray(ch.opts) ? ch.opts.find(o => P.gradeLocal(S, ch, o, false).correct) : P.variantsOf(ch)[0];
  $("answer").value = right ? (ok || "x") : "zzz qqq"; $("submitBtn").click();
}
const next = () => { if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); };
const click = sel => { const b = d.querySelector(sel); if(!b) return false; b.click(); return true; };
(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  const C = w.__custom;
  const stats = {};
  for(const [target, native] of [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]]){
    P.setup.target = target; P.setup.native = native; $("targetSel").value = target;
    w.__pickMode(9);
    for(const K of C.PT_KINDS){
      if(K.id === "l") continue;
      P.profile.custom = null; w.__pickMode(9);
      const tab = d.querySelector(`#customBody [data-ptkind="${K.id}"]`);
      const levels = ["A1", "A2", "B1", "B2"].filter(l => C.ptItems(K.id, target, l).length);
      if(!levels.length){ if(tab) fail(target, K.id, "tab shown with nothing in it"); continue; }
      if(!tab){ fail(target, K.id, "no tab"); continue; }
      for(const lv of levels){
        P.profile.custom = null; w.__pickMode(9);
        click(`#customBody [data-ptkind="${K.id}"]`);
        click(`#customBody [data-ptlv="${lv}"]`);
        const items = [...d.querySelectorAll("#customBody [data-ptk]")];
        if(items.length !== C.ptItems(K.id, target, lv).length) fail(target, K.id, lv, "listed items", items.length);
        const it = items[Math.floor(items.length / 2)];
        if(!it) continue;
        it.click();
        const key = it.dataset.ptk, item = C.ptFind(target, key);
        if(!item){ fail(target, K.id, lv, "pick not found", key); continue; }
        if(!d.querySelector("#customBody [data-ptkind].on") || d.querySelector("#customBody [data-ptkind].on").dataset.ptkind !== K.id) fail(target, K.id, "kind tab not kept");
        const combos = C.customCombos(C.curCfg(), target);
        if(combos.length !== 1 || combos[0].src !== K.id || combos[0].lv !== lv) { fail(target, K.id, lv, "combos", JSON.stringify(combos.map(c => [c.src, c.lv, c.idxs.length]))); continue; }
        const ok = new Set(item.idxs);
        $("startBtn").click();
        if(P.S.mode !== 9){ fail(target, K.id, lv, "didn't start"); continue; }
        let n = 0;
        for(let i = 0; i < 8 && P.S.status === "playing"; i++){
          const pl = P.S.current && P.S.current.plan;
          if(!pl){ fail(target, K.id, lv, "no plan"); break; }
          if(pl.src !== K.id || pl.lv !== lv || (!ok.has(pl.idx) && !pl.redo)) fail(target, K.id, lv, "plan outside the pick", JSON.stringify(pl), [...ok].slice(0, 5));
          if(K.id === "vocab" && P.S.current.challenge.k !== "p" && P.S.current.challenge.wk){
            const tgt = {"Spanish":"es","English":"en","French":"fr","Portuguese":"pt","Mandarin Chinese":"zh","Arabic":"ar"}[target];
            const list = C.customVocab(tgt, lv), topic = new Set(item.idxs.map(i => P.first(list[i][tgt])));
            if(!topic.has(P.S.current.challenge.wk)) fail(target, "vocab word outside the topic", P.S.current.challenge.wk, item.label);
          }
          answer(i % 3 !== 2); next(); n++;
        }
        stats[target + " " + K.id] = (stats[target + " " + K.id] || 0) + n;
        $("menuBtn").click();
      }
    }
    // mixed picks: one lesson + one verb drill + one tricky pair → only those three
    P.profile.custom = null; w.__pickMode(9);
    click(`#customBody [data-ptkind="l"]`); click(`#customBody [data-ptlv="A1"]`); d.querySelectorAll("#customBody [data-ptk]")[2].click();
    let want = 1;
    for(const k of ["verbs", "tricky"]) if(click(`#customBody [data-ptkind="${k}"]`)){ click(`#customBody [data-ptlv="A1"]`); const b = d.querySelector("#customBody [data-ptk]"); if(b){ b.click(); want++; } }
    const picks = Object.values(C.curCfg().pts || {}).flat();
    if(picks.length !== want) fail(target, "mixed picks stored", picks);
    const allowed = new Set(picks.flatMap(k => { const p = C.ptParse(k), x = C.ptFind(target, k); return x ? x.idxs.map(i => (p.kind === "l" ? "pt" : p.kind) + "|" + p.lv + "|" + i) : []; }));
    if(!/· \d/.test(d.querySelector('#customBody [data-ptkind="l"]').textContent)) fail(target, "kind tab count missing");
    $("startBtn").click();
    const seen = new Set();
    for(let i = 0; i < 24 && P.S.status === "playing"; i++){
      const pl = P.S.current.plan, k = pl.src + "|" + pl.lv + "|" + pl.idx;
      if(!allowed.has(k)) fail(target, "mixed: plan outside picks", k);
      seen.add(pl.src);
      answer(true); next();
    }
    if(seen.size < Math.min(2, want)) fail(target, "mixed run only played", [...seen]);
    $("menuBtn").click();
    P.profile.custom = null;
  }
  /* ---------- Dialogues: one scene ---------- */
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish";
  w.__pickMode(12); P.setup.level = "A2"; w.__pickMode(12);
  const chips = [...d.querySelectorAll("#dlgPickRow [data-dsc]")];
  const A2 = w.__dlg.DLG.filter(s => s.lv === "A2");
  // "Mixed scenes", the ordinary scenes, then the level's two branching ones (missions.js)
  if(chips.length !== A2.length + 3 || chips.slice(-2).some(b => !b.dataset.dsc.startsWith("ms:"))) fail("dialogue scene chips", chips.length, A2.length);
  const two = chips[2]; two.click();
  if(!d.querySelector(`#dlgPickRow [data-dsc="${two.dataset.dsc}"]`).classList.contains("on")) fail("scene chip not selected");
  $("startBtn").click();
  if(JSON.stringify(P.S.dlg.order) !== JSON.stringify([two.dataset.dsc])) fail("scene order", JSON.stringify(P.S.dlg.order));
  for(let i = 0; i < 10 && P.S.status === "playing"; i++){ answer(true); next(); }
  if(P.S.status !== "conquered" || P.S.stats.answered !== 3) fail("one-scene run", P.S.status, P.S.stats.answered);
  $("menuBtn") && w.__fr && 0;
  // a scene from another level is ignored; "Mixed scenes" plays DLG_RUN of the level's scenes (3.3)
  const RUN = w.__dlg.DLG_RUN, B1 = new Set(w.__dlg.DLG.filter(s => s.lv === "B1").map(s => s.id));
  P.setup.level = "B1"; w.__pickMode(12); $("startBtn").click();
  if(P.S.dlg.order.length !== Math.min(RUN, B1.size) || P.S.dlg.order.some(id => !B1.has(id))) fail("pick from another level leaked", JSON.stringify(P.S.dlg.order));
  $("menuBtn").click();
  P.setup.level = "A2"; w.__pickMode(12); click('#dlgPickRow [data-dsc=""]'); $("startBtn").click();
  if(P.S.dlg.order.length !== Math.min(RUN, A2.length) || P.S.dlg.order.some(id => !A2.some(s => s.id === id))) fail("mixed scenes", JSON.stringify(P.S.dlg.order));
  // 3.3: the least recently played scenes come next, so back-to-back runs cover the whole level
  {
    const got = new Set(P.S.dlg.order);
    for(let r = 1; r < Math.ceil(A2.length / RUN); r++){ $("menuBtn").click(); w.__pickMode(12); $("startBtn").click(); P.S.dlg.order.forEach(id => got.add(id)); }
    if(got.size !== A2.length) fail("back-to-back mixed runs should cover every A2 scene", [...got].join(","), A2.length);
  }
  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test33: ${fails} failures` : `test33: pick-anything drills OK (${Object.keys(stats).length} course × kind combos, one-scene dialogues)`);
  process.exit(fails ? 1 : 0);
})();
