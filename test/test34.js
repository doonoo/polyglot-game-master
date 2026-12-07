/* 2.33 Focus: the Start / Continue card, Focus mode (no motion, music, coins or reward pop-ups),
   More options folding, the guided first exercise, and the coin note in Leo's Den. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const mk = (extra) => new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; Object.assign(w, extra || {}); w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); }});
const wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let dom = mk(), w = dom.window;
  await wait(400);
  let $ = id => w.document.getElementById(id), F = w.__focus, P = w.__pgm;
  if(!F) fail("focus hooks missing");

  /* ---------- Start card ---------- */
  const go = $("goCard");
  if(!go) fail("Start card missing");
  const kids = [...$("menu").children];
  if(kids.indexOf(go) !== kids.indexOf(w.document.querySelector("#menu .hero")) + 1) fail("Start card should sit right under the title");
  if(!/first lesson/i.test($("goLabel").textContent)) fail("a new player should see Start your first lesson", $("goLabel").textContent);
  if(!/Practice/.test($("goInfo").textContent) || !/A1/.test($("goInfo").textContent)) fail("Start card should name mode and level", $("goInfo").textContent);
  go.click(); await wait(200);
  if($("game").hidden || !P.S || P.S.mode !== 1) fail("Start card should start the selected game", P.S && P.S.mode);
  const cur = P.S.current && JSON.stringify(P.S.current.challenge);
  $("menuBtn").click(); await wait(100);
  if($("menu").hidden) fail("menu button should show the menu");
  if($("goLabel").textContent !== "Continue") fail("run in progress should read Continue", $("goLabel").textContent);
  if(!$("menu").classList.contains("go-on")) fail("old Continue button should be folded into the Start card");
  $("goCard").click(); await wait(100);
  if($("game").hidden || JSON.stringify(P.S.current && P.S.current.challenge) !== cur) fail("Continue should resume the same question");

  /* ---------- More options ---------- */
  $("menuBtn").click(); await wait(50);
  const om = $("optMore");
  for(const id of ["clockGroup", "mcBox", "tpBox"]) if(!om || !om.contains($(id))) fail(id + " should be inside More options");
  if(om.open) fail("More options should start folded");
  if(!/Type answers/.test($("omSum").textContent) || !/1 player/.test($("omSum").textContent)) fail("More options summary", $("omSum").textContent);
  w.document.querySelector('[data-mcs="1"]').click(); await wait(20);
  if(!/Multiple choice/.test($("omSum").textContent)) fail("summary should follow the answer mode", $("omSum").textContent);
  w.document.querySelector('[data-mcs="0"]').click();
  om.open = true; om.dispatchEvent(new w.Event("toggle")); await wait(20);
  if(w.localStorage.getItem("pgm-opts") !== "open") fail("More options open state not saved");

  /* ---------- Focus mode ---------- */
  if(F.isOn()) fail("Focus should start off");
  P.S.status = "playing";
  $("focusChip").click(); await wait(20);
  if(!F.isOn() || !w.document.documentElement.classList.contains("pgm-focus")) fail("Focus chip should turn Focus on");
  if(!w.document.body.classList.contains("noanim")) fail("Focus should stop motion");
  if(w.localStorage.getItem("pgm-focus") !== "on") fail("Focus not saved");
  if($("focusChip").getAttribute("aria-pressed") !== "true") fail("Focus chip should be pressed");
  if(!w.document.querySelector(".focusChk") || !w.document.querySelector(".focusChk").checked) fail("in-game panel switch should follow Focus");
  // reward pop-ups stay quiet during play, functional toasts still show
  $("goCard").click(); await wait(50);
  const before = $("toasts").children.length;
  for(const k of ["xp", "combo", "loot", "badge"]) F.toast(k, k);
  if($("toasts").children.length !== before) fail("XP / combo / loot / badge toasts should not show in Focus during play");
  F.toast("Time!");
  if($("toasts").children.length !== before + 1) fail("plain toasts should still show in Focus");
  F.luBanner("<b>x</b>", "ch", 1);
  const ban = $("luBan");
  if(ban && !ban.hidden && /x/.test(ban.textContent)) fail("chapter banners should not show in Focus");
  // off again: motion comes back
  $("menuBtn").click(); await wait(20);
  $("focusChip").click(); await wait(20);
  if(F.isOn() || w.document.documentElement.classList.contains("pgm-focus")) fail("Focus chip should turn Focus off");
  if(w.document.body.classList.contains("noanim")) fail("motion should come back after Focus");
  if(w.localStorage.getItem("pgm-focus") !== null) fail("Focus flag should be cleared");
  // a player who turned animations off keeps them off after Focus
  w.localStorage.setItem("pgm-anim", "off");
  F.setFocus(true); F.setFocus(false);
  if(!w.document.body.classList.contains("noanim")) fail("Animations off should survive leaving Focus");
  w.localStorage.removeItem("pgm-anim");

  /* ---------- Leo's Den note ---------- */
  F.funShop();
  const note = w.document.querySelector("#fnShop .fodnote");
  if(!note || !/never lock or unlock lessons/.test(note.textContent)) fail("Leo's Den should explain coins", note && note.textContent);
  F.funShop();
  if(w.document.querySelectorAll("#fnShop .fodnote").length !== 1) fail("coin note should appear once");

  /* ---------- Focus is remembered on reload ---------- */
  dom.window.close();
  dom = mk(); w = dom.window;
  w.localStorage.setItem("pgm-focus", "on");
  dom.window.close();
  dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(x){ x.localStorage.setItem("pgm-focus", "on"); x.__PGM_TEST = true; x.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); x.scrollTo = () => {}; x.HTMLElement.prototype.scrollIntoView = function(){}; x.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); }});
  w = dom.window; await wait(300); $ = id => w.document.getElementById(id);
  if(!w.__focus.isOn() || !w.document.documentElement.classList.contains("pgm-focus")) fail("Focus should be on after reload");

  /* ---------- first-run sheet offers Focus ---------- */
  dom.window.close();
  dom = mk({__FIRSTRUN_FORCE:true}); w = dom.window; $ = id => w.document.getElementById(id);
  await wait(400);
  if(!$("frFocusChk")) fail("first-run sheet should offer Focus mode");
  else {
    $("frFocusChk").checked = true; $("frFocusChk").dispatchEvent(new w.Event("change", {bubbles:true}));
    if(!w.__focus.isOn()) fail("first-run Focus switch should turn Focus on");
    w.document.querySelector('#frSheet [data-frcourse="Spanish"]').click();
    if(!$("frFocusChk") || !$("frFocusChk").checked) fail("Focus switch should stay on the second step");
  }

  /* ---------- guided first exercise ---------- */
  for(const course of ["Spanish", "English", "French", "Mandarin Chinese"]){
    dom.window.close();
    dom = mk({__GUIDE_FORCE:true}); w = dom.window; $ = id => w.document.getElementById(id); P = w.__pgm;
    await wait(300);
    const s = $("targetSel"); s.value = course; s.dispatchEvent(new w.Event("change", {bubbles:true}));
    w.__pickMode && w.__pickMode(1);
    $("goCard").click(); await wait(200);
    const seen = [];
    for(let i = 0; i < 3; i++){
      const ch = P.S.current && P.S.current.challenge;
      seen.push(ch && ch.game);
      const c = $("gdCoach");
      if(!c || !c.textContent.includes((i + 1) + " of 3")) fail(course, "coach step", i + 1, c && c.textContent);
      if(i === 0 && (!$("gdTop") || !$("gdTop").querySelector("button"))) fail(course, "first turn should say where the question is, with a jump button");
      if(i === 0) $("gdTop").querySelector("button").click();
      $("giveUpBtn").click(); await wait(150);
    }
    if(seen[0] !== "Meaning Match" || seen[1] !== "Quick Pick") fail(course, "guided games", seen);
    const end = $("gdCoach");
    if(!end || !/every lesson works/.test(end.textContent)) fail(course, "guide should end with how lessons work", end && end.textContent);
    if(w.localStorage.getItem("pgm-guided") !== "done") fail(course, "guide flag not saved");
    if(w.__focus.gdLive(P.S)) fail(course, "guide should be over");
  }
  // two players never get the guide
  dom.window.close();
  dom = mk({__GUIDE_FORCE:true}); w = dom.window;
  await wait(300);
  w.__focus.setTP(true);
  if(w.__focus.gdLive({mode:1, stats:{answered:0}})) fail("no guide in two-player games");

  dom.window.close();
  console.log(fails ? `test34: ${fails} failure(s)` : "test34: Focus, Start card, More options, guide, Den note OK");
  process.exit(fails ? 1 : 0);
})();
