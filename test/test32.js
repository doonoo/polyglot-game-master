/* 2.31 Arcade leaderboard: Survivor runs go on the board at the end screen with initials,
   ranks sort by XP, top 10 only, renaming, endless Practice runs enter when going back to the menu
   (one row per run, raised as the run grows), Time Attack has its own board, the menu sheet,
   two-player results add both names, the board survives a reload. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
function mk(store){
  return new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){
    w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){};
    w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})});
    if(store) for(const k in store) w.localStorage.setItem(k, store[k]);
    w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let dom = mk(), w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, L = w.__lb;
  await sleep(300);
  if(!L) { console.log("FAIL no leaderboard hooks"); process.exit(1); }
  function answer(right){
    const S = P.S, ch = S.current.challenge;
    if(ch.k === "p"){ $("giveUpBtn").click(); return; }
    const ok = Array.isArray(ch.opts) ? ch.opts.find(o => P.gradeLocal(S, ch, o, false).correct) : P.variantsOf(ch)[0];
    const bad = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
    $("answer").value = right ? (ok || "x") : (bad || "zzz qqq"); $("submitBtn").click();
  }
  const next = () => { if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); };
  const start = (mode, clock) => {
    P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish";
    w.__pickMode(mode); P.setup.mode = mode; P.setup.level = "A1";
    if(clock){ const b = d.querySelector(`#clockChips [data-ck="${clock}"]`) || [...d.querySelectorAll("#clockChips button")].find(x => /attack/i.test(x.outerHTML)); if(b) b.click(); }
    $("startBtn").click();
  };
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  if(!$("menuLbBtn")) fail("no 🏆 chip in the menu");
  /* ---------- a Survivor run ends on the board ---------- */
  start(3);
  for(let i = 0; i < 6 && P.S.status === "playing"; i++){ answer(true); next(); }
  for(let i = 0; i < 20 && P.S.status === "playing"; i++){ answer(false); next(); }
  if(P.S.status !== "gameover") fail("survivor didn't end", P.S.status);
  if($("over").hidden) fail("no end screen");
  const xp1 = P.S.xp;
  if(!(xp1 > 0)) fail("no xp", xp1);
  const box = $("lbOver");
  if(!box) fail("no high score box on the end screen");
  else {
    if(!/#1|N\.º 1/.test(box.textContent)) fail("rank", box.textContent.slice(0, 120));
    $("lbInit").value = "ann!z"; $("lbInitOk").click();
    if(L.lbBoard("3")[0].n !== "ANN") fail("initials", L.lbBoard("3")[0].n);
    if(!box.querySelector(".lbtab li.hi")) fail("own row not highlighted");
  }
  if(L.LB.last !== "ANN") fail("last initials", L.LB.last);
  // showing the end screen again (language change) doesn't add a second row
  w.__fr.over();
  if(L.lbBoard("3").length !== 1) fail("re-showing the end screen added a row", L.lbBoard("3").length);
  /* ---------- sorting and the top 10 ---------- */
  const fake = (xp, n) => ({mode:3, target:"French", level:"A2", xp, stats:{answered:10, correct:7, best:4}, clock:"off"});
  for(let i = 1; i <= 12; i++) L.lbEnter(fake(i * 7), "P" + i);
  const b3 = L.lbBoard("3");
  if(b3.length !== 10) fail("board should keep 10", b3.length);
  if(b3.some((r, i) => i && r.s > b3[i - 1].s)) fail("board not sorted", b3.map(r => r.s));
  if(L.lbEnter(fake(1), "LOW") !== 0) fail("a tiny score should not place");
  if(L.lbEnter(fake(0), "ZER") !== 0 || L.lbBoard("3").some(r => r.n === "ZER")) fail("zero scores go on the board");
  if(L.lbClean("é-ñ 1x") !== "ÉÑ1") fail("lbClean", L.lbClean("é-ñ 1x"));
  /* ---------- Practice: entered on the way to the menu, one row per run ---------- */
  $("restartBtn") && 0;
  start(1);
  for(let i = 0; i < 4; i++){ answer(true); next(); }
  $("menuBtn").click();
  const pr = L.lbBoard("1");
  if(pr.length !== 1 || pr[0].n !== "ANN") fail("practice run not entered on menu", JSON.stringify(pr));
  const s1 = pr[0] && pr[0].s;
  $("continueBtn").click();
  for(let i = 0; i < 4; i++){ answer(true); next(); }
  $("menuBtn").click();
  if(L.lbBoard("1").length !== 1) fail("same run made two rows", L.lbBoard("1").length);
  if(!(L.lbBoard("1")[0].s > s1)) fail("row not raised", s1, L.lbBoard("1")[0].s);
  // a Level Select run shares the Practice board
  if(L.lbKey({mode:2, clock:"off"}) !== "1") fail("level select board");
  /* ---------- Time Attack has its own board ranked by right answers ---------- */
  if(L.lbKey({mode:5, clock:"attack"}) !== "atk") fail("time attack board key");
  L.lbEnter({mode:5, target:"Spanish", level:"A1", xp:500, stats:{answered:12, correct:9, best:5}, clock:"attack"}, "TAX");
  if(L.lbBoard("atk")[0].s !== 9) fail("time attack score should be right answers", JSON.stringify(L.lbBoard("atk")[0]));
  /* ---------- the menu sheet ---------- */
  $("menuLbBtn").click();
  if($("lbSheet").hidden) fail("sheet didn't open");
  const tabs = [...d.querySelectorAll("#lbTabs [data-lbk]")].map(b => b.dataset.lbk);
  if(!tabs.includes("3") || !tabs.includes("atk") || tabs.includes("2")) fail("tabs", tabs);
  d.querySelector('#lbTabs [data-lbk="3"]').click();
  if(d.querySelectorAll("#lbBody .lbtab li").length !== 10) fail("survivor board rows in the sheet");
  d.querySelector('#lbTabs [data-lbk="12"]').click();
  if(!d.querySelector("#lbBody .lbempty")) fail("empty board message");
  d.querySelector('#lbTabs [data-lbk="atk"]').click();
  $("lbClear").click(); $("lbClear").click();
  if(L.lbBoard("atk").length) fail("clear board (two taps)");
  $("lbDone").click();
  if(!$("lbSheet").hidden) fail("sheet didn't close");
  /* ---------- two players: both names ---------- */
  d.querySelector('[data-tpn="2"]').click();
  $("tpName0").value = "Zed"; $("tpName0").dispatchEvent(new w.Event("input", {bubbles:true}));
  $("tpName1").value = "Yolanda"; $("tpName1").dispatchEvent(new w.Event("input", {bubbles:true}));
  w.__pickMode(12); P.setup.mode = 12; P.setup.level = "A1";
  $("startBtn").click();
  const T = w.__tp;
  for(let g = 0; g < 300 && $("tpRes").hidden; g++){
    if(!$("tpOv").hidden){ $("tpReady").click(); continue; }
    if(T.TP.phase === "wait" || T.TP.phase === "done"){ const nb = $("tpNext"); if(nb && !nb.hidden) nb.click(); else T.tpGo(); continue; }
    if(P.S.current) answer(true);
  }
  if($("tpRes").hidden) fail("2-player game never finished", T.TP.on, T.TP.phase, JSON.stringify(T.TP.turns), P.S && P.S.current && P.S.current.challenge.game);
  const dl = L.lbBoard("12").map(r => r.n);
  if(!dl.includes("ZED") || !dl.includes("YOL")) fail("2-player names on the board", dl);
  if(!/ZED|Zed/.test(($("tpRes").querySelector(".lbtp") || {}).textContent || "")) fail("results don't mention the board");
  if(errs.length) fail("errors", errs.splice(0).join(" // "));
  /* ---------- survives a reload ---------- */
  const saved = w.localStorage.getItem("pgm-lb");
  dom.window.close();
  dom = mk({"pgm-lb":saved}); w = dom.window;
  await sleep(300);
  if(w.__lb.lbBoard("3").length !== 10 || w.__lb.LB.last !== "ANN") fail("board lost on reload");
  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test32: ${fails} failures` : "test32: all good");
  process.exit(fails ? 1 : 0);
})();
