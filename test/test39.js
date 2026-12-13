const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, LU = w.__lu;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.card){
    const tiles = [...d.querySelectorAll("#tiles .tile[data-i]")], used = new Set();
    for(const word of (right ? ch.card.words : ch.card.words.slice().reverse())){
      const t = tiles.find((x, i) => !used.has(i) && x.textContent === word);
      if(t){ used.add(tiles.indexOf(t)); t.click(); }
    }
    $("submitBtn").click(); return;
  }
  if(ch.k === "p"){ $("giveUpBtn").click(); return; }
  const ans = Array.isArray(ch.opts) ? ch.opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
  const wrong = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("answer").value = right ? (ans[0] || "x") : (wrong || "zzz qqq"); $("submitBtn").click();
}
const next = () => { if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); };
function start(mode, level){
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish";
  w.__pickMode ? w.__pickMode(mode) : d.querySelector(`#modes [data-mode="${mode}"]`).click();
  P.setup.level = level || "A1"; P.setup.mode = mode;
  $("startBtn").click();
}

/* 3.1.1: partial credit in the Practice top bar. A lesson counts only once mastered (taught + recalled
   twice), so the bar now shows lessons being learned as part-filled cells and "N learning". */
(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  P.profile.clock = "off";
  start(1, "A1");
  await sleep(50);
  const seg0 = $("luSeg");
  if(!seg0 || seg0.hidden) fail("no chapter bar in Practice");
  let sawPart = false, sawLabel = false;
  for(let i = 0; i < 4; i++){ answer(true); await sleep(5); next(); await sleep(5);
    if(d.querySelector("#luSeg i.p1, #luSeg i.p2")) sawPart = true;
    if(/learning/.test($("hudProg").textContent)) sawLabel = true; }
  if(P.S.done.filter(Boolean).length === 0 && !sawPart) fail("no partial cells after 4 right answers", $("luSeg").innerHTML);
  if(!sawLabel) fail("no 'learning' count in the label", $("hudProg").textContent);
  // a lot more answers: mastered lessons still fill whole cells and partial ones never sit on them
  for(let i = 0; i < 60 && P.S.status === "playing"; i++){ answer(true); await sleep(2); next(); await sleep(2);
    const cells = [...d.querySelectorAll("#luSeg i")];
    if(cells.some(c => c.classList.contains("on") && /\bp[12]\b/.test(c.className))) { fail("partial class on a full cell"); break; } }
  if(!(P.S.done.filter(Boolean).length > 0)) fail("nothing mastered after 64 right answers");
  // Survivor: no srs, so no partial credit
  P.S = null; start(3, "A1"); await sleep(30);
  if(d.querySelector("#luSeg i.p1, #luSeg i.p2")) fail("partial cells in Survivor");
  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test39: ${fails} failures` : "test39: partial progress ok", "| label:", $("hudProg").textContent);
  process.exit(fails ? 1 : 0);
})();
