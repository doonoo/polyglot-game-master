/* 2.21 Fun: coins from right answers / chapters, Leo's closet (gear shows on every Leo, a hat replaces the crown),
   worlds, the once-a-day chest, streak fire on the question card. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, F = w.__fun;
const sleep = ms => new Promise(r => setTimeout(r, ms));
function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p"){ $("giveUpBtn").click(); return; }
  const ok = Array.isArray(ch.opts) ? ch.opts.find(o => P.gradeLocal(S, ch, o, false).correct) : P.variantsOf(ch)[0];
  const bad = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("answer").value = right ? (ok || "x") : (bad || "zzz qqq"); $("submitBtn").click();
}
const next = () => { if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); };
(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  const f = F.fnP();
  if(f.coins !== 100) fail("starting coins", f.coins);
  if(!$("luCard") || !$("fnChest")) fail("no level card / chest button in the menu");
  // the chest: once a day
  if(!F.fnChestReady()) fail("chest not ready on day one");
  $("fnChest").click();
  if(F.fnChestReady() || f.coins < 130 || f.coins > 190) fail("chest", f.coins, F.fnChestReady());
  if(!$("fnChest").disabled) fail("chest button still live after opening");
  // coins from play
  const c0 = f.coins;
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish";
  w.__pickMode(1); P.setup.level = "A1"; P.setup.mode = 1; $("startBtn").click();
  let rights = 0, fire = false, blaze = false;
  for(let i = 0; i < 40 && P.S.status === "playing"; i++){
    answer(true); if(P.S.judgement.correct) rights++;
    if($("challengeCard").classList.contains("fn-fire")) fire = true;
    if($("challengeCard").classList.contains("fn-blaze")) blaze = true;
    if(P.S.stats.streak >= 3 && P.S.stats.streak < 6 && !$("challengeCard").classList.contains("fn-fire")) fail("no fire at streak", P.S.stats.streak);
    next();
  }
  answer(false);
  if($("challengeCard").classList.contains("fn-fire") || $("challengeCard").classList.contains("fn-blaze")) fail("fire still on after a miss");
  const want = rights + 10 * P.S.lu.stars;
  if(f.coins - c0 !== want) fail("coins earned", f.coins - c0, "expected", want);
  if(P.S.funC !== want) fail("run coins", P.S.funC, want);
  if(!fire || !blaze) fail("streak fire never showed", fire, blaze);
  // Leo's Den: buy and wear
  $("luCard").click();
  const shop = $("fnShop");
  if(!shop || shop.hidden) fail("den did not open");
  w.__lu.luCheckLevel();
  const plain = F.lion("happy");
  f.coins = 1000;
  F.fnAct("hat", "party");
  if(!f.own["hat:party"] || f.hat !== "party" || f.coins !== 940) fail("buying a hat", JSON.stringify(f));
  const worn = F.lion("happy");
  if(!/fn-hat/.test(worn) || worn === plain) fail("Leo isn't wearing the hat");
  if(/rotate\(14 132 34\)/.test(worn)) fail("crown still on under the hat");
  F.fnAct("hat", "party");
  if(f.hat !== "") fail("taking the hat off");
  if(f.coins !== 940) fail("charged twice");
  F.fnAct("face", "shades");
  if(f.face !== "shades" || !/fn-face/.test(F.lion("cheer"))) fail("face gear");
  // the wizard hat was taken out: owners get their coins back
  { const c = f.coins; f.own["hat:wizard"] = 1; f.hat = "wizard"; F.fnP(); if(f.own["hat:wizard"] || f.hat || f.coins !== c + 150) fail("wizard refund", JSON.stringify(f)); }
  if(F.FN_HATS.wizard) fail("wizard hat still in the closet");
  shop.querySelector('[data-fntab="monsters"]') ? shop.querySelector('[data-fntab="monsters"]').click() : fail("no monster tab");
  if(!shop.querySelector(".fs-mons")) fail("monster book did not render");
  // too poor
  f.coins = 10; F.fnAct("hat", "royal");
  if(f.own["hat:royal"] || f.coins !== 10) fail("bought without enough coins");
  // worlds
  f.coins = 1000;
  shop.querySelector('[data-fntab="worlds"]').click();
  if(shop.querySelectorAll('[data-fnkind="world"]').length !== Object.keys(F.FN_WORLDS).length + 1) fail("world cards");
  shop.querySelector('[data-fnkind="world"][data-fnitem="space"]').click();
  if(f.theme !== "space" || !d.body.classList.contains("th-space") || !$("fnBg") || !$("fnBg").children.length) fail("space world not applied");
  shop.querySelector('[data-fnkind="world"][data-fnitem=""]').click();
  if(f.theme !== "" || d.body.classList.contains("th-space") || $("fnBg")) fail("back to classic");
  // every item draws
  for(const id of Object.keys(F.FN_HATS)){ f.hat = id; f.face = ""; const s = F.lion("happy"); if(!/fn-hat/.test(s) || (s.match(/<svg/g) || []).length !== 1) fail("hat svg", id); }
  for(const id of Object.keys(F.FN_FACES)){ f.face = id; f.hat = ""; const s = F.lion("happy"); if(!/fn-face/.test(s)) fail("face svg", id); }
  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test27: ${fails} failure(s)` : "test27: coins, chest, closet, worlds and streak fire OK");
  process.exit(fails ? 1 : 0);
})();
