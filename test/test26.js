/* 2.19 Level Up: the Clock works in Card Clash (per-question and Time Attack); every run has a stage bar
   (5 right answers = a stage = 1 star, a 3+ streak fills it twice as fast, misses never take progress away);
   Card Clash gives a star per foe beaten; lifetime player level, mode ranks and the sticker book. */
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

(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  if(!LU) fail("no __lu");

  /* ---------- the Clock in Card Clash ---------- */
  w.__pickMode ? w.__pickMode(11) : d.querySelector('#modes [data-mode="11"]').click();
  if($("clockGroup").hidden) fail("clock picker hidden in Card Clash");
  P.profile.clock = "brisk";
  start(11);
  if(P.S.clock !== "brisk") fail("Card Clash clock", P.S.clock);
  await sleep(400);
  if(!$("hudClock") || $("hudClock").hidden) fail("clock chip not showing in Card Clash");
  if(!(P.S.current.ckLeft > 0)) fail("clock not ticking in Card Clash", P.S.current.ckLeft);
  // run the clock out: a timeout counts as a miss and costs a heart
  const hp0 = P.S.hp, a0 = P.S.stats.answered;
  P.S.current = Object.assign({}, P.S.current, {ckLeft:50});   // the ticker picks up the kept time left: 50 ms
  for(let i = 0; i < 40 && P.S.stats.answered === a0; i++) await sleep(100);
  if(P.S.stats.answered !== a0 + 1) fail("time-out did not end the turn in Card Clash");
  else if(P.S.hp !== hp0 - 1) fail("time-out did not cost a heart", hp0, P.S.hp);

  /* Time Attack in Card Clash ends with the clock's result plus the battle line */
  P.profile.clock = "attack";
  start(11);
  if(P.S.clock !== "attack") fail("Card Clash attack clock", P.S.clock);
  P.S.atk.left = 150;
  await sleep(500);
  if($("over").hidden) fail("Time Attack did not end the Card Clash run");
  else {
    if(!/Time!/.test($("overTitle").textContent)) fail("Time Attack title lost in Card Clash", $("overTitle").textContent);
    if(!/Foes beaten/.test($("overText").textContent)) fail("battle line missing after Time Attack", $("overText").textContent);
  }
  P.profile.clock = "off";

  /* ---------- chapters in Practice ---------- */
  const stars0 = P.profile.lu.stars, m0 = P.profile.lu.mstar[1] || 0;
  start(1);
  if(!$("luSeg") || $("luSeg").hidden) fail("no chapter steps in the top bar");
  if(!/Ch 1\//.test($("hudProg").textContent)) fail("chapter label", $("hudProg").textContent);
  const syl0 = P.S.syllabus.slice();
  let turns = 0;
  while(P.S.status === "playing" && (!P.S.lu || P.S.lu.stars < 2) && turns < 120){
    const n0 = P.S.done.filter(Boolean).length, s0 = P.S.lu ? P.S.lu.stars : 0;
    answer(turns % 7 !== 2);
    const n1 = P.S.done.filter(Boolean).length, cs = w.__lu.luChSize(P.S.syllabus.length);
    if(Math.floor(n1 / cs) > Math.floor(n0 / cs) && P.S.lu.stars !== s0 + 1) fail("chapter cleared without a star", n0, n1, s0, P.S.lu.stars);
    if(Math.floor(n1 / cs) === Math.floor(n0 / cs) && P.S.lu.stars !== s0) fail("star without a chapter", n0, n1);
    if(P.S.lu.stars > s0 && !$("luBan")) fail("no chapter banner");
    const fx = P.S.lu.fx;
    if(!fx) fail("no monster event");
    else if(!P.S.judgement.correct && fx.k !== "miss") fail("miss without a monster taunt", fx.k);
    else if(P.S.judgement.correct && n1 > n0 && Math.floor(n1 / cs) === Math.floor(n0 / cs) && fx.k !== "hit") fail("step cleared without a hit", fx.k);
    else if(P.S.lu.stars > s0 && fx.k !== "ko") fail("chapter cleared without a knock-out", fx.k);
    if(!$("luSeg").classList.contains("monbar") || !$("luSeg").querySelector(".mon")) fail("no monster in the top bar");
    turns++; next();
    if(errs.length){ fail("script error", errs.splice(0).join(" // ")); break; }
  }
  if(!P.S.lu || P.S.lu.stars < 2) fail("two chapters not cleared", JSON.stringify(P.S.lu), turns);
  else {
    if(JSON.stringify(P.S.syllabus) !== JSON.stringify(syl0)) fail("syllabus changed");
    if(P.profile.lu.stars !== stars0 + P.S.lu.stars) fail("profile stars", P.profile.lu.stars, stars0, P.S.lu.stars);
    if((P.profile.lu.mstar[1] || 0) !== m0 + P.S.lu.stars) fail("mode stars", JSON.stringify(P.profile.lu.mstar));
    if(!/Ch 3\//.test($("hudProg").textContent)) fail("bar does not show chapter 3", $("hudProg").textContent);
    if(!/^🦁\d+ · ⭐2 · /.test($("hudMode").textContent)) fail("mode line", $("hudMode").textContent);
    const beaten = Object.values(P.profile.lu.mon || {}).reduce((x, y) => x + y, 0);
    if(beaten < 2) fail("beaten monsters not recorded", JSON.stringify(P.profile.lu.mon));
    const Pq = {key:"1|A1|28|0|", chs:7}, LUx = w.__lu;
    if(!LUx.luMonFor(P.S, Pq, 6).boss || LUx.luMonFor(P.S, Pq, 5).boss) fail("the last chapter should be the boss");
    if(new Set(LUx.LU_MONS.concat(LUx.LU_BOSSES).map(m => m[0])).size !== LUx.LU_MONS.length + LUx.LU_BOSSES.length) fail("duplicate monsters");
  }
  // Vocab: 50 words in chapters of 5
  start(5);
  if(!/Ch 1\/10/.test($("hudProg").textContent)) fail("vocab chapters", $("hudProg").textContent);

  /* ---------- Card Clash: a star per foe beaten ---------- */
  start(11);
  for(let i = 0; i < 5 && !(P.S.current.challenge.card); i++){ answer(true); next(); }
  P.S.card.hp = 1;
  const ks = P.S.lu ? P.S.lu.stars : 0;
  answer(true);
  if(!P.S.judgement.correct) fail("Card Clash right cards rejected");
  else if(!P.S.lu || P.S.lu.stars !== ks + 1) fail("no star for beating a foe", JSON.stringify(P.S.lu));
  if(!/Foe/.test($("hudProg").textContent)) fail("Card Clash keeps its foe label", $("hudProg").textContent);

  /* ---------- player level, menu card, ranks, book ---------- */
  if(LU.luLevelOf(0) !== 1 || LU.luLevelOf(LU.luNeed(2)) !== 2 || LU.luLevelOf(LU.luNeed(2) - 1) !== 1) fail("level curve");
  for(let L = 2; L < 60; L++) if(LU.luNeed(L + 1) <= LU.luNeed(L)) fail("level curve not rising", L);
  const own0 = Object.keys(P.profile.lu.stk).length, lv0 = P.profile.lu.lvl;
  P.profile.xp = LU.luNeed(lv0 + 3) + 1;
  LU.luCheckLevel();
  if(P.profile.lu.lvl !== lv0 + 3) fail("level up", lv0, P.profile.lu.lvl);
  const own1 = Object.values(P.profile.lu.stk).reduce((a, b) => a + b, 0);
  if(own1 < own0 + 3) fail("no sticker per level", own0, own1);
  if(!$("luBan")) fail("no level-up banner");

  d.querySelector('#modes [data-mode="11"]').click();
  if(!$("luCard") || !/Level/.test($("luCard").textContent)) fail("no player card in the menu", $("luCard") && $("luCard").textContent);
  const chip = d.querySelector('#menu [data-mode="1"] .lu-rank');
  if(!chip || !/⭐/.test(chip.textContent)) fail("no rank chip on the Practice card");
  $("luCard").click();
  if(!$("fnShop") || $("fnShop").hidden) fail("Leo's Den did not open");
  else $("fnShop").querySelector('[data-fntab="stickers"]').click();
  if(!$("luBook") || $("luBook").hidden) fail("sticker book did not open");
  else if($("luBook").querySelectorAll(".lb-s").length !== LU.LU_ALL.length) fail("sticker slots", $("luBook").querySelectorAll(".lb-s").length);
  if(new Set(LU.LU_ALL.map(s => s.e)).size !== LU.LU_ALL.length) fail("duplicate stickers");
  const r = LU.luRank(12); if(r.i !== 1 || !r.next || r.next.need !== 13) fail("rank math", JSON.stringify(r));
  /* ---------- phone + any clock: a miss shows the right answer on the next question, no scrolling ---------- */
  {
    const dom2 = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w2){ w2.__PGM_TEST = true; w2.matchMedia = () => ({matches:true, addEventListener(){}, removeEventListener(){}}); w2.scrollTo = () => {}; w2.HTMLElement.prototype.scrollIntoView = function(){ w2.__scrolled = this.id; }; w2.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); }});
    const w2 = dom2.window, d2 = w2.document, P2 = w2.__pgm;
    await sleep(300);
    P2.profile.clock = "relax";
    P2.setup.target = "Spanish"; P2.setup.native = "English"; d2.getElementById("targetSel").value = "Spanish";
    w2.__pickMode(1); P2.setup.level = "A1"; P2.setup.mode = 1; d2.getElementById("startBtn").click();
    let tries = 0;
    while(tries++ < 10){
      const ch = P2.S.current.challenge;
      if(ch.k === "p"){ d2.getElementById("giveUpBtn").click(); }
      else { const wrong = Array.isArray(ch.opts) ? ch.opts.find(o => !P2.gradeLocal(P2.S, ch, o, false).correct) : "zzz qqq"; d2.getElementById("answer").value = wrong || "zzz qqq"; d2.getElementById("submitBtn").click(); }
      if(P2.S.judgement && !P2.S.judgement.correct && P2.S.judgement.answer) break;
    }
    const mm = d2.getElementById("mobMiss");
    if(!mm || mm.hidden || !mm.textContent.trim()) fail("no missed-answer strip on the phone with a clock");
    if(w2.__scrolled !== "challengeCard") fail("phone with a clock did not go to the next question after a miss", w2.__scrolled);
    dom2.window.close();
  }
  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test26: ${fails} failure(s)` : "test26: level up, chapters, monsters, stars, stickers and the Card Clash clock OK");
  process.exit(fails ? 1 : 0);
})();
