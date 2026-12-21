/* 3.7: choosing songs (jukebox.js) and Leo's Shop (store.js). */
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), {JSDOM} = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "../www/index.html"), "utf8");
const errs = [], sleep = ms => new Promise(r => setTimeout(r, ms));
const mk = (store = {}) => new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){
  w.__PGM_TEST = true; for(const k in store) w.localStorage.setItem(k, store[k]);
  w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
  w.scrollTo = w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})});
  w.addEventListener("error", e => errs.push(e.message)); }});
(async () => {
  let w = mk().window, d = w.document, $ = id => d.getElementById(id), J = w.__jb, T = w.__sto, C = w.__chip, ev = T.ev;
  await sleep(300);
  assert.deepEqual(errs, []);

  /* ---------- songs ---------- */
  const shop = Object.keys(C.CHIP_SHOP), listed = J.JB_GROUPS.flatMap(g => g[2]);
  assert.equal(new Set(listed).size, listed.length);
  assert.deepEqual([...listed].sort(), Object.keys(C.CHIP_TRACKS).filter(x => !["victory", "gameover"].includes(x)).sort(), "every song is in the list once");
  assert.deepEqual(Object.keys(T.STO_KINDS.song[0]).sort(), [...shop].sort(), "every shop song is for sale");
  for(const m of Object.keys(C.CHIP_POOLS)) assert.ok(C.Chip.poolFor(m).length && C.Chip.poolFor(m).every(id => !shop.includes(id)), m + " plays no unbought song");
  $("menuSongsBtn").click();
  assert.ok(!$("jbSheet").hidden && J.ckPaused(), "the sheet opens and holds the Clock");
  assert.equal(d.querySelectorAll("#jbBody [data-jbi]").length, J.jbSongs().length);
  const flip = id => { const x = d.querySelector(`[data-jbi="${id}"]`); x.checked = !x.checked; x.dispatchEvent(new w.Event("change", {bubbles:true})); };
  flip("lofi");
  assert.ok(!J.jbOn("lofi") && !C.Chip.poolFor("title").includes("lofi") && !C.Chip.poolFor("quest").includes("lofi"));
  assert.ok(JSON.parse(w.localStorage.getItem("pgm-mix")).off.includes("lofi"));
  flip("boss"); flip("heroes");
  assert.ok(C.Chip.poolFor("boss").length > 1, "an emptied playlist falls back to the songs left on");
  assert.deepEqual([...C.Chip.poolFor("victory")], ["victory"], "jingles are not songs");
  d.querySelector('[data-jbs="mine"]').click();
  assert.deepEqual([...C.Chip.poolFor("dungeon")].sort(), [...J.jbSongs()].filter(J.jbOn).sort());
  for(const [g] of J.JB_GROUPS){ const b = () => d.querySelector(`[data-jbg="${g}"]`); if(J.JB_GROUPS.find(x => x[0] === g)[2].some(x => J.jbHas(x) && !J.jbOn(x))) b().click(); b().click(); }
  assert.ok(J.jbMine().length >= 1, "the last songs can't all go off");
  d.querySelector('[data-jbs="one"]').click();
  const r = d.querySelector('[data-jbi="jazz"]'); r.checked = true; r.dispatchEvent(new w.Event("change", {bubbles:true}));
  assert.equal(C.Chip.fixed(), "jazz"); assert.equal($("trackSel").value, "jazz");
  d.querySelector('[data-jbs="mode"]').click();
  assert.equal(C.Chip.fixed(), "auto"); assert.equal($("trackSel").value, "auto");
  w.dispatchEvent(new w.KeyboardEvent("keydown", {key:"Escape", bubbles:true, cancelable:true}));
  assert.ok($("jbSheet").hidden);

  /* ---------- coins ---------- */
  const coins = () => T.stoP().coins;
  assert.equal(coins(), 100, "welcome coins");
  ev("recordAnswer(true, 10, false)"); assert.equal(coins(), 101);
  ev("recordAnswer(false, 0, false)"); assert.equal(coins(), 101);
  ev("profile.lu.stars += 2"); T.stoSettle(); T.stoSettle(); assert.equal(coins(), 121, "chapters pay once");
  ev("profile.lu.lvl += 1"); T.stoSettle(); assert.equal(coins(), 146);
  ev("recordAnswer(true, 45, false)"); T.stoSettle(); T.stoSettle(); assert.equal(coins(), 167, "daily goal pays once");
  ev("TP.on = true"); ev("stoAdd(50)"); ev("profile.lu.stars += 1"); T.stoSettle(); ev("TP.on = false; profile.lu.stars -= 1");
  assert.equal(coins(), 167, "nothing in two-player games");

  // the end screen counts the run's own coins; the run itself is never touched
  $("startBtn").click(); const run = ev("JSON.stringify(S)"); ev("recordAnswer(true, 0, false)"); assert.equal(ev("JSON.stringify(S)"), run);
  ev("S.stats.correct = 7; S.lu = {stars:2}; showOver()"); assert.ok(/\+27 🪙/.test($("stoOver").textContent)); ev("showMenu(); profile.fun.coins = 167");

  /* ---------- shop ---------- */
  $("stoCard").click(); assert.ok(!$("stoSheet").hidden);
  const deal = T.stoDeal(); assert.equal(T.stoDeal(), deal);
  { const [k, i] = deal.split(":"); assert.equal(T.stoPrice(k, i), Math.round(T.STO_KINDS[k][0][i].p * .7)); }
  ev("profile.fun.deal.k = 'hat:royal'");
  T.stoPick("hat", "astro"); assert.ok($("stoAct").disabled); T.stoAct(); assert.equal(coins(), 167, "can't buy what you can't afford");
  assert.ok(!T.lion("happy").includes("#E8EEF7"), "trying on is only for the shop");
  const plain = T.lion("happy");
  T.stoPick("hat", "cap"); T.stoAct(); assert.equal(coins(), 87); assert.equal(T.stoP().hat, "cap");
  assert.ok(T.lion("happy") !== plain && $("leoHero").innerHTML.includes("#E5384F"), "Leo wears it in the menu");
  T.stoAct(); assert.equal(T.stoP().hat, ""); assert.equal(coins(), 87, "taking off costs nothing"); T.stoAct(); assert.equal(coins(), 87);
  T.stoAdd(1000);
  T.stoPick("song", "disco"); T.stoAct();
  assert.ok(J.jbOn("disco") && C.Chip.poolFor("quest").includes("disco") && $("trackSel").innerHTML.includes('value="disco"'), "a bought song joins the music");
  T.stoPick("world", "ocean"); T.stoAct(); assert.ok(d.body.classList.contains("th-ocean") && $("fnBg").children.length);
  T.stoPick("fx", "hearts"); assert.equal(T.stoPiece(), ""); T.stoAct(); assert.equal(T.stoPiece(), "❤️");
  const fz = ev("lgP().freeze"); T.stoPick("item", "freeze"); T.stoAct(); assert.equal(ev("lgP().freeze"), fz + 1);
  const c = coins(); T.stoAct(); assert.equal(ev("lgP().freeze"), 2); assert.equal(coins(), c, "two freezes at most");
  for(const [tab] of [["wear"], ["world"], ["song"], ["extra"]]){ d.querySelector(`[data-stotab="${tab}"]`).click(); assert.ok(d.querySelectorAll("#stoGrid .stoit").length >= 5); }
  assert.ok(!/sto_|trk_|undefined/.test($("stoSheet").textContent));
  T.stoClose();
  // it all survives a reload and a backup code; broken values are repaired
  const saved = w.localStorage.getItem("pgm-pb-profile"), code = ev("exportCode()");
  w = mk({"pgm-pb-profile":saved}).window; await sleep(300);
  assert.equal(w.__sto.stoP().coins, c); assert.ok(w.document.body.classList.contains("th-ocean") && w.__jb.jbHas("disco"));
  w = mk().window; await sleep(300);
  assert.ok(w.__sto.ev(`importCode(${JSON.stringify(code)})`)); assert.equal(w.__sto.stoP().coins, c);
  w = mk({"pgm-pb-profile":JSON.stringify({correct:400, fun:{init:true, coins:"x", own:null, hat:"cap", theme:"nope"}}), "pgm-track":"surf"}).window; await sleep(300);
  assert.equal(w.__sto.stoP().coins, 0); assert.equal(w.__sto.stoP().hat, ""); assert.equal(w.__sto.stoP().theme, "");
  assert.equal(w.__chip.Chip.fixed(), "auto", "a song that isn't owned can't be the fixed one");
  w = mk({"pgm-pb-profile":JSON.stringify({xp:9000, correct:400})}).window; await sleep(300);
  assert.equal(w.__sto.stoP().coins, 300, "players from before get coins for past answers, not for past levels");
  assert.deepEqual(errs, []);
  console.log("test46: songs and Leo's Shop OK");
  process.exit(0);
})().catch(e => { console.log("test46 FAIL", e.message, e.stack.split("\n")[1]); process.exit(1); });
