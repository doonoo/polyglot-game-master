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
  // ---------- sandbox rules ----------
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish";
  P.profile.custom = null; w.__pickMode(9);
  for(const sel of ['[data-cs="answer"]', '[data-cs="order"]', '[data-cs="len"]', '[data-credo]', '[data-ctime]', '[data-cb="typo"]', '[data-cb="alts"]', '[data-cb="lessons"]', '[data-cb="tips"]'])
    if(!d.querySelector("#customBody " + sel)) fail("sandbox control missing", sel);
  const setSel = (sel, v) => { const e = d.querySelector("#customBody " + sel); if(!e) return; if(e.type === "checkbox") e.checked = v; else e.value = v; e.dispatchEvent(new w.Event("change", {bubbles:true})); };
  setSel('[data-ctime]', "c:blitz");
  if(C.curCfg().clock !== "blitz" || C.curCfg().timer) fail("timer select did not set clock style");
  setSel('[data-ctime]', "t:20");
  if(C.curCfg().clock !== "off" || C.curCfg().timer !== 20) fail("timer select did not set seconds");
  setSel('[data-credo]', "0");
  if(C.curCfg().review) fail("misses never come back not applied");
  setSel('[data-credo]', "0.6");
  if(!C.curCfg().review || C.curCfg().redo !== 0.6) fail("misses often not applied");

  const MCG = new Set(["Quick Pick", "Meaning Match", "Right or Wrong", "Spot the Mistake", "Gap Fill", "Order Up", "Meaning Check", "Number Pick", "Number Match", "Who's Doing It?", "Tense Detective"]);
  const run = (patch, each, turns = 30) => {
    const c = C.curCfg(); Object.assign(c, {rounds:turns, hearts:0, timer:0, clock:"off", pts:{}, levels:["A1", "A2"]}, patch); P.profile.custom = c;
    $("startBtn").click();
    for(let turn = 0; turn < turns + 10 && P.S.status === "playing"; turn++){ each(P.S.current.challenge, P.S.current.plan, turn); answer(turn % 3 !== 2); }
  };
  // Match, Odd One Out and Word Duel use their own tap controls in both styles.
  // Counting them as failed conversions made the result depend on the random mix.
  const switchable = ch => ch.k !== "p" && !ch.parts && !MCG.has(ch.game) && !["Odd One Out", "Word Duel"].includes(ch.game);
  let tapped = 0, typed = 0;
  run({answer:"type"}, ch => { if(switchable(ch) && Array.isArray(ch.opts) && d.querySelector("#tiles.mc")) tapped++; });
  if(tapped) fail("answer style type still showed options", tapped);
  tapped = 0; let tot = 0;
  run({answer:"mc"}, ch => { if(!switchable(ch)) return; tot++; if(Array.isArray(ch.opts) && d.querySelector("#tiles.mc")) tapped++; });
  if(!tot || tapped < tot * 0.6) fail("answer style mc: few option rounds", tapped, tot);
  tapped = 0; typed = 0;
  // a game has few rounds that can be either, so one game can deal them all the same way: play on until both came up
  for(let g = 0; g < 8 && !(tapped && typed); g++) run({answer:"mix"}, ch => { if(!switchable(ch)) return; if(Array.isArray(ch.opts) && d.querySelector("#tiles.mc")) tapped++; else typed++; }, 40);
  if(!tapped || !typed) fail("answer style mixed not mixed", tapped, typed);
  // course order: grammar lessons of A1 in order
  const order = [];
  run({order:"course", sources:{g:true, t:false, f:false, verbs:false, tricky:false, numbers:false, vocab:false}, review:false, levels:["A1"]}, (ch, pl) => order.push(pl.idx), 8);
  if(order.some((x, i) => i && x <= order[i - 1])) fail("course order not ascending", order.join(","));
  // sentence length
  let shortOk = 0, shortN = 0;
  run({len:"short", sources:{g:true, t:true, f:true, verbs:false, tricky:false, numbers:false, vocab:false}, games:{"Classic Mine":true}}, ch => { if(ch.k === "p") return; shortN++; if(C.cWords(ch) <= 6) shortOk++; if(ch.game === "Classic Mine" && String(P.variantsOf(ch)[0]).split(/\s+/).length > 7) fail("short run gave a long Classic Mine", P.variantsOf(ch)[0]); });
  if(shortOk < shortN * 0.85) fail("short sentences", shortOk, shortN);
  // long ones stay long, game after game: until 3.8.1 only 18 of 30 rounds or so were still long after a few games,
  // because the sentences seen least recently come first and a lesson has few long ones
  const LS = {g:true, t:true, f:true, verbs:false, tricky:false, numbers:false, vocab:false};
  const said = ch => ch.game === "Reverse Mine" || !ch.mean ? P.canon((ch.acc || [])[0] || "") : ch.mean;
  const longs = [], tooShort = []; let kinds = 0;
  for(let g = 0; g < 8; g++){
    let ok = 0, n = 0; const diff = new Set();
    run({len:"long", order:"shuffle", review:true, sources:LS, levels:["B1"]}, ch => { if(ch.k === "p") return; n++; diff.add(said(ch)); if(C.cWords(ch) >= 7) ok++; else tooShort.push(ch.game + ": " + ch.target); });
    longs.push(ok + "/" + n); kinds = diff.size;
  }
  if(tooShort.length) fail("long sentences", longs.join(" "), JSON.stringify(tooShort.slice(0, 3)));
  if(kinds < 20) fail("long sentences repeat themselves", kinds, "different in 30 rounds");
  // course order: lesson after lesson, passing over those without a long sentence
  const walk = [];
  run({len:"long", order:"course", review:false, sources:Object.assign({}, LS, {t:false, f:false}), levels:["B1"]}, (ch, pl) => { if(C.cWords(ch) >= 7) walk.push(pl.idx); }, 10);
  if(walk.length !== 10 || walk.some((x, i) => i && x < walk[i - 1])) fail("long sentences in course order", walk.join(","));
  // Arabic has hardly any sentence with 7 words: the longest there are, and not the same few again and again
  const arab = P.COURSE.ar.A1.flatMap(c => c.it).map(it => P.canon(it[1]).split(" ").length).sort((a, b) => b - a), few = new Set(), under = [];
  P.setup.target = "Arabic"; $("targetSel").value = "Arabic"; P.profile.custom = null; w.__pickMode(9);
  run({len:"long", order:"shuffle", review:false, sources:LS, levels:["A1"], games:{"Classic Mine":true}}, ch => { if(ch.k === "p") return; few.add(said(ch)); if(ch.game === "Classic Mine" && P.canon(ch.acc[0]).split(" ").length < arab[19]) under.push(ch.acc[0]); });
  if(under.length) fail("Arabic long sentences: not the longest ones", under.length, under[0], "shortest allowed", arab[19]);
  if(few.size < 12) fail("Arabic long sentences repeat themselves", few.size);
  // the checks below play sentences, typed, without misses coming back (with four of them open, the Sandbox asks nothing else)
  P.setup.target = "Spanish"; $("targetSel").value = "Spanish"; P.profile.custom = null; w.__pickMode(9);
  P.profile.custom = Object.assign(C.curCfg(), {sources:LS, answer:"type", order:"course", review:false});
  // lessons off, hint button off, grammar tips off
  let lessonShown = 0, hint = 0, tips = 0;
  run({lessons:false, hints:false, tips:false}, ch => { if(ch.hint) hint++; const lc = $("lessonCard"); if(lc && !lc.hidden && lc.querySelector(".lw, .words li")) lessonShown++; });
  if(hint) fail("hint button off but hints present", hint);
  run({tips:false}, () => { if(d.querySelector(".fbtips")) tips++; });
  if(tips) fail("grammar tips off but shown", tips);
  let tipsOn = 0;
  run({tips:true}, () => { if(d.querySelector(".fbtips")) tipsOn++; }, 40);
  if(!tipsOn) fail("grammar tips never shown with tips on");
  // typo allowance and also-right answers switches reach grading
  P.profile.custom = Object.assign(C.curCfg(), {pts:{}, rounds:5}); $("startBtn").click();
  const S = P.S, base = Object.assign({}, S, {custom:Object.assign({}, S.custom, {typo:true, strict:false})}), off = Object.assign({}, S, {custom:Object.assign({}, S.custom, {typo:false, strict:false})});
  let tried = 0, gotTypo = 0;
  for(let k = 0; k < 400 && gotTypo < 3; k++){
    if(!P.S.current){ P.profile.custom = Object.assign(C.curCfg(), {rounds:0}); $("startBtn").click(); }
    const ch = P.S.current.challenge;
    if(!ch.opts && ch.k !== "p"){
      const v = String(P.variantsOf(ch)[0] || ""), words = v.split(" "), wi = words.findIndex(x => x.length >= 8 && /^[a-záéíóúñ]+$/i.test(x));
      if(wi >= 0){
        const wd = words[wi], i = 2, sw = wd.slice(0, i) + (wd[i] === "x" ? "z" : "x") + wd.slice(i + 1);
        const typo = words.map((x, j) => j === wi ? sw : x).join(" ");
        const a = P.gradeLocal(base, ch, typo, false), b = P.gradeLocal(off, ch, typo, false);
        tried++;
        if(a.correct && a.typo){ gotTypo++; if(b.correct) fail("typo allowance off still accepted", typo); }
      }
    }
    $("giveUpBtn").click(); if(P.S.status !== "playing" || !P.S.current){ P.profile.custom = Object.assign(C.curCfg(), {rounds:0}); $("startBtn").click(); }
  }
  if(!gotTypo) fail("could not exercise the typo switch", tried);
  // clock style starts with the run
  P.profile.custom = Object.assign(C.curCfg(), {clock:"brisk", timer:0, rounds:5}); $("startBtn").click();
  if(P.S.clock !== "brisk") fail("clock style not used", P.S.clock);
  P.profile.custom = Object.assign(C.curCfg(), {clock:"off", timer:0});

  // picks are per course
  P.profile.custom = {pts:{es:["A1|nope"]}};
  if(C.customCombos(C.curCfg(), "English").some(c => c.src === "pt")) fail("picks leaked to another course");

  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test30: ${fails} failures` : "test30: all custom syllabus-point checks passed");
  process.exit(fails ? 1 : 0);
})();
