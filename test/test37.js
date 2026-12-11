/* 3.0: daily XP goal, streak freezes, the weekly league, the lesson path, the multi-genre soundtrack
   (every track compiles, every playlist points at real tracks), music on by default, confetti and pop-ups back. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const mk = (pre) => new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; if(pre) pre(w); w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message)); }});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const day = off => { const d = new Date(); d.setDate(d.getDate() + off); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
(async () => {
  let dom = mk(), w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm;
  await sleep(300);
  const L = w.__league, PA = w.__path, CH = w.__chip;
  if(!L || !PA || !CH){ console.log("FAIL hooks missing", !!L, !!PA, !!CH); process.exit(1); }
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  const ev = s => L.ev(s);

  /* ---------- soundtrack ---------- */
  let tracks = 0;
  for(const id of Object.keys(CH.CHIP_TRACKS)){
    try{ const c = CH.Chip.compile(id); if(!c.L || c.L % 16) fail("track length", id, c.L); tracks++; }catch(e){ fail("track does not compile", id, e.message); }
  }
  for(const [m, list] of Object.entries(CH.CHIP_POOLS)) for(const id of list) if(!CH.CHIP_TRACKS[id]) fail("playlist", m, "names a missing track", id);
  for(const id of CH.CHIP_JUKEBOX){ if(!CH.CHIP_TRACKS[id]) fail("jukebox track missing", id); if(ev(`t("trk_${id}")`) === "trk_" + id) fail("track has no name", id); }
  const genres = new Set(Object.values(CH.CHIP_TRACKS).map(tr => tr.inst ? tr.inst.lead : "pulse"));
  if(genres.size < 5) fail("expected several instrument sounds, got", [...genres].join(","));
  for(const m of ["title", "quest", "brawl", "arcade"]) if(CH.CHIP_POOLS[m].length < 3) fail("playlist too short to vary", m);
  if(!CH.Chip.isOn()) fail("music should be on by default (3.0)");
  if(d.querySelectorAll("#trackSel option").length !== CH.CHIP_JUKEBOX.length + 1) fail("soundtrack picker options");

  /* ---------- confetti and pop-ups are back ---------- */
  for(const g of ["juBurst", "juBanner", "juFloat"]) if(ev(`typeof ${g}`) !== "function") fail("pop-up helper missing:", g);
  if(!$("questCard") || w.getComputedStyle($("questCard")).display === "none") fail("daily quests card should show again");

  /* ---------- daily goal ---------- */
  ev("renderDaily()");
  const p = L.lgP();
  if(p.goal !== 50) fail("default goal should be 50 XP", p.goal);
  if(!$("lgGoalBtn") || !$("lgBtn")) fail("menu card buttons missing");
  ev("recordAnswer(true, 30, false)");
  if(L.lgP().dxp !== 30 || L.lgP().wxp !== 30) fail("XP not counted", L.lgP().dxp, L.lgP().wxp);
  ev("recordAnswer(false, 0, false)");
  if(L.lgP().dxp !== 30) fail("a miss should not add XP");
  ev("recordAnswer(true, 25, false)");
  if(L.lgP().hit !== day(0)) fail("goal should be marked reached at 55/50");
  $("lgGoalBtn").click();
  if($("lgSheet").hidden || d.querySelectorAll("[data-goal]").length !== 4) fail("goal picker");
  d.querySelector('[data-goal="100"]').click();
  if(L.lgP().goal !== 100 || !$("lgSheet").hidden) fail("picking a goal");
  if(ev("profile.goal") < 1e6) fail("old right-answer goal should be parked");

  /* ---------- streak freeze ---------- */
  ev(`profile.streak = 5; profile.last = "${day(-2)}"; profile.lg.day = "${day(-1)}"; profile.lg.freeze = 1;`);
  L.lgRoll();
  if(ev("profile.last") !== day(-1) || L.lgP().freeze !== 0) fail("freeze should cover the missed day", ev("profile.last"), L.lgP().freeze);
  if(ev("liveStreak()") !== 5) fail("streak should survive with a freeze", ev("liveStreak()"));
  ev(`profile.streak = 5; profile.last = "${day(-3)}"; profile.lg.day = "${day(-1)}"; profile.lg.freeze = 1;`);
  L.lgRoll();
  if(ev("liveStreak()") !== 0) fail("two missed days should end the streak");
  ev(`profile.streak = 6; profile.last = "${day(-1)}"; profile.lg.freeze = 0; profile.lg.ms = 0;`);
  ev("recordAnswer(true, 10, false)");
  if(ev("profile.streak") !== 7 || L.lgP().freeze !== 1) fail("a 7-day streak should earn a freeze", ev("profile.streak"), L.lgP().freeze);

  /* ---------- league ---------- */
  const tb = L.lgTable(L.lgP(), 0.5);
  if(tb.length !== 20 || tb.filter(x => x.me).length !== 1) fail("league table size", tb.length);
  if(new Set(tb.map(x => x.n)).size !== 20) fail("rival names repeat");
  for(let i = 1; i < tb.length; i++) if(tb[i].xp > tb[i - 1].xp) fail("table not sorted");
  const a = L.lgTable(L.lgP(), 0.3).filter(x => !x.me), b2 = L.lgTable(L.lgP(), 0.8).filter(x => !x.me);
  const by = Object.fromEntries(a.map(x => [x.n, x.xp]));
  for(const x of b2) if(x.xp < by[x.n]) fail("a rival's XP went down during the week", x.n);
  $("lgBtn").click();
  if($("lgSheet").hidden || d.querySelectorAll("#lgBody .lgtable li").length !== 20 || !d.querySelector("#lgBody li.me")) fail("league sheet");
  $("lgClose").click();
  // week end: a big week moves you up, nothing earned keeps you where you are
  ev(`profile.lg.tier = 1; profile.lg.wxp = 99999; profile.lg.wk = "2020-01-06";`);
  L.lgRoll();
  if(L.lgP().tier !== 2 || !L.lgP().res || L.lgP().res.rank !== 1 || L.lgP().wxp !== 0) fail("promotion", JSON.stringify(L.lgP().res), L.lgP().tier);
  L.lgOpen("result");
  if(!/Gold/.test($("lgBody").textContent) || L.lgP().res) fail("result sheet", $("lgBody").textContent);
  $("lgClose").click();
  ev(`profile.lg.tier = 2; profile.lg.wxp = 0; profile.lg.wk = "2020-01-06";`);
  L.lgRoll();
  if(L.lgP().tier !== 2 || L.lgP().res) fail("no XP: no move");
  ev(`profile.lg.tier = 3; profile.lg.wxp = 1; profile.lg.base = 300; profile.lg.wk = "2020-01-06";`);
  L.lgRoll();
  if(L.lgP().tier !== 2) fail("bottom five should move down", L.lgP().tier);
  // two players: nothing counted
  const before = L.lgP().wxp;
  ev("TP.on = true"); ev("recordAnswer(true, 40, false)"); ev("TP.on = false");
  if(L.lgP().wxp !== before) fail("two-player answers should not count for the league");

  /* ---------- the path ---------- */
  ev("renderMenu()");
  // 3.1: the path is Story Mode (test38); the menu card is gone, the sheet and the record stay
  if($("pathCard") && !$("pathCard").hidden) fail("path card should be gone from the menu");
  let courses = 0;
  for(const tgt of ["Spanish", "English", "French", "Portuguese", "Mandarin Chinese", "Arabic"]){
    ev(`setup.target = ${JSON.stringify(tgt)}`);
    const code = ev(`LANG_CODE[setup.target]`);
    for(const lv of Object.keys(ev(`COURSE[${JSON.stringify(code)}]`))){
      const n = PA.paNodes(lv), all = ev(`COURSE[${JSON.stringify(code)}][${JSON.stringify(lv)}].length`);
      if(n.length !== all) fail("path length", tgt, lv, n.length, all);
      if(n.filter(x => x.cur).length !== 1) fail("path should have one current lesson", tgt, lv);
      courses++;
    }
  }
  ev(`setup.target = "Spanish"; setup.level = "A1"`);
  PA.paOpen();
  if($("paSheet").hidden || !d.querySelector("#paBody .panode.c")) fail("path sheet");
  d.querySelector("#paBody .panode.c").click();
  if(!$("paPop") || !d.querySelector("[data-pago]")) fail("lesson pop-up");
  // mastering lessons in a Practice save shows on the path, and is kept after the save is gone
  d.querySelector("[data-pago]").click();
  await sleep(50);
  if(!P.S || P.S.mode !== 1 || P.S.level !== "A1") fail("path should start Practice at A1", P.S && P.S.mode, P.S && P.S.level);
  if(P.S && P.S.syllabus){
    P.S.done[0] = true; P.S.done[1] = true;
    PA.paSync();
    const n = PA.paNodes("A1");
    if(n.filter(x => x.st === 3).length !== 2) fail("path should show 2 done", n.filter(x => x.st === 3).length);
    if(!n[2].cur) fail("third lesson should be next");
  }
  dom.window.close();

  if(errs.length) fail("errors", errs.splice(0).join(" // "));
  console.log(fails ? `test37: ${fails} failure(s)` : `test37: ${tracks} tracks, playlists, goal, freezes, league, path (${courses} course levels) OK`);
  process.exit(fails ? 1 : 0);
})();
