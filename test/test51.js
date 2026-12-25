/* A place for every mode (3.9): world.js, world_modes.js, world_art.js, world_menu.js. The pictures, rounds of ten and their
   results page, the explanation that waits for Continue, pages for new rules, games that go on where they were left,
   the news on the results page, the menu of pictures, Sandbox's lists, trophies, talks with two ways. test14 plays the places with two players.
   The other tests play the modes themselves; there this layer is off (__WD_FORCE turns it on). */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const COURSES = [["es", "Spanish", "English"], ["en", "English", "Spanish"], ["fr", "French", "English"], ["pt", "Portuguese", "English"], ["zh", "Mandarin Chinese", "English"], ["ar", "Arabic", "English"]];
const sleep = ms => new Promise(r => setTimeout(r, ms));
/* a page of the game; ls = what the browser had kept */
function boot(ls, extra){
  const errs = [], dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){
    w.__PGM_TEST = true; w.__WD_FORCE = true; Object.assign(w, extra || {});
    w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.scrollBy = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){};
    w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:(o, k) => k in o ? o[k] : () => ({addColorStop(){}})});
    for(const k in ls || {}) w.localStorage.setItem(k, ls[k]);
    w.addEventListener("error", e => errs.push(e.message));
  }});
  const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm;
  const g = {w, d, $, P, D:w.__wd, M:w.__wm, errs, q:s => d.querySelector(s), all:s => [...d.querySelectorAll(s)],
    /* the page that is up, if any, is left the way a player leaves it */
    on(){ for(let k = 0; k < 6; k++){ const tl = $("tale"); if(tl && !tl.hidden) d.querySelector("#tale .tl-next").click(); else if($("wdStop") && !$("game").hidden) $("wdStop").firstChild.click(); else return; } },
    answer(right){
      g.on(); const S = P.S, ch = S.current.challenge, n = S.stats.answered;
      if(ch.k === "p"){ if(!right){ $("giveUpBtn").click(); return; }
        for(const l of [...d.querySelectorAll('#pairs .pr[data-side="l"]')]){ l.click(); d.querySelector(`#pairs .pr[data-side="r"][data-pi="${l.dataset.pi}"]`).click(); } return; }
      const ok = Array.isArray(ch.opts) ? ch.opts.find(o => P.gradeLocal(S, ch, o, false).correct) : P.variantsOf(ch)[0], bad = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
      $("answer").value = right ? ok : bad; $("submitBtn").click();
      if(P.S.stats.answered !== n + 1) fail("answer not counted", ch.game, S.mode, S.target);
    },
    start(mode, target, native, level){ P.setup.target = target || "Spanish"; P.setup.native = native || "English"; $("targetSel").value = P.setup.target; w.__pickMode(mode); P.setup.level = level || "A1"; P.setup.mode = mode; $("startBtn").click(); },
    menu(){ g.on(); $(!$("over").hidden ? "overMenuBtn" : "menuBtn").click(); },
    ui(code){ const s = $("uiSel"); s.value = code; s.dispatchEvent(new w.Event("change", {bubbles:true})); },
    keep(){ const o = {}; for(let i = 0; i < w.localStorage.length; i++){ const k = w.localStorage.key(i); o[k] = w.localStorage.getItem(k); } return o; }
  };
  return g;
}
const odd = s => /undefined|NaN|\[object|null/.test(s);

(async () => {
  let g = boot({"pgm-firstrun":"done"}); await sleep(400);
  let {w, d, $, P, D, M, q, all} = g;
  if(g.errs.length) fail("load errors", g.errs.splice(0).join(" // "));
  const T = w.__tale, LV = ["A1", "A2", "B1", "B2"], MODES = [1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  /* ---------- the pictures ---------- */
  for(const m of MODES) if(!D.WD[m]) fail("mode", m, "has no place");
  // a talk happens in a place the story has, with somebody who has a face there; a sign has a word in every course
  const talks = w.__dlg.DLG.map(s => s.id).concat(w.__missions.MISSIONS.map(m => "ms:" + m.id));
  for(const id of talks){
    const x = D.WD_TALK[id]; if(!x){ fail("no place for the talk", id); continue; }
    if(!T.places.includes(x[0]) || !T.TA.H[x[1]] || !T.TALE_WHO[x[1]]) fail("talk", id, x.slice(0, 2).join());
    if(x[2] && x[2].filter(Boolean).length !== 6) fail("talk", id, "sign needs six words");
    for(const [code] of COURSES){ const svg = D.wdPlaceOf({id}, code); if(odd(svg) || svg.length < 500) fail("talk", id, code, "picture"); }
  }
  // numbers as something to look at: whatever the course can ask
  const seenPic = {};
  for(const [code, target, native] of COURSES){
    for(let r = 0; r < 2; r++){
      g.start(4, target, native, r % 2 ? "A2" : "A1");
      for(let n = 0; n < 11 && P.S.status === "playing"; n++){
        g.on(); const ch = P.S.current.challenge, pic = D.wdNumPic(ch, ""), tag = D.wdDigits(ch);
        if(pic && (odd(pic[0]) || !/<svg/.test(pic[0]))) fail(code, "number picture", ch.target);
        if(pic) seenPic[pic[0].slice(0, 260)] = 1;
        if(!String(tag).trim() || String(tag).length > 13) fail(code, "price tag", tag, "for", ch.target, ch.acc[0]);
        g.answer(true);
        if(!$("over").hidden && $("wdNext")) $("wdNext").click();
      }
      g.menu();
    }
  }
  if(Object.keys(seenPic).length < 6) fail("few kinds of number pictures", Object.keys(seenPic).length);

  /* ---------- every mode in every course: the strip, one right and one wrong answer ---------- */
  P.profile.wd.run = {};
  for(const ui of ["en", "ar"]){
    g.ui(ui);
    for(const [code, target, native] of ui === "en" ? COURSES : COURSES.slice(1, 2)) for(const m of MODES){
      const at = `${ui} ${code} mode ${m}`;
      P.profile.wd.talks = 0; P.setup.island = ""; g.start(m, target, native);
      if(!P.S || P.S.mode !== m || $("game").hidden && $("tale").hidden){ fail(at, "did not start"); continue; }
      g.on();
      const look = when => {
        const el = $("wdStrip"); if(!el) return fail(at, when, "no picture");
        if(odd(el.innerHTML)) fail(at, when, "picture", (/.{40}(undefined|NaN|\[object|null).{40}/.exec(el.innerHTML) || [""])[0]);
        const l = el.getAttribute("aria-label"); if(!l || /[{}]/.test(l) || odd(l)) fail(at, when, "label", l);
        const h = $("hudProg").textContent; if(!h || /[{}]/.test(h) || odd(h)) fail(at, when, "top bar", h);
      };
      look("start");
      g.answer(true); if(P.S.status === "playing" && !P.S.rd.end){
        if(!$("wdOk") || !$("wdOk").textContent.trim()) fail(at, "a right answer should be one line");
        if(!$("judgeCard").classList.contains("wd-off")) fail(at, "the card of a right answer should stay closed");
      }
      look("right");
      g.answer(false);
      if(P.S.status === "playing"){
        if(!$("wdStop") || !$("challengeCard").hidden) fail(at, "a wrong answer should stop at the explanation");
        const c = q("#judgeCard .wd-card"); if(!c || !c.textContent.trim() || odd(c.textContent)) fail(at, "the explanation", c && c.textContent.slice(0, 90));
        look("wrong");
        g.on();
        if($("wdStop") || $("challengeCard").hidden) fail(at, "Continue should bring the next question");
      }
      if(g.errs.length){ fail(at, "script error", g.errs.splice(0).join(" // ")); }
      g.menu();
    }
  }
  g.ui("en");

  /* ---------- a round of ten ---------- */
  P.profile.wd.run = {}; P.S = null;
  g.start(1);
  let S = P.S; if(S.rd.no !== 1 || S.rd.r) fail("first round", JSON.stringify(S.rd));
  const missed = S.current.challenge.answerKey; g.answer(false); g.on();
  for(let n = 0; n < 40 && !P.S.rd.end; n++) g.answer(true);
  S = P.S;
  if(S.rd.r !== D.WD_LEN || S.rd.w !== 1) fail("a round is ten right answers", S.rd.r, S.rd.w);
  if($("over").hidden || !$("wdOver") || !$("over").classList.contains("wd-round")) fail("the round should end on its results page");
  if(all("#wdOver .tl-stars .on").length !== 3) fail("one miss is still three stars", all("#wdOver .tl-stars .on").length);
  if(all("#wdOver .tl-line, #wdOver .tl-flip").length < 1) fail("what was missed should be on the results page", missed);
  if(!/10/.test(q("#wdOver .tl-score").textContent)) fail("score line", q("#wdOver .tl-score").textContent);
  const xp = S.xp, stars = S.lu.stars; if(stars !== 3) fail("stars of a round", stars);
  $("wdNext").click(); g.on();
  if(P.S !== S || S.rd.no !== 2 || S.rd.r || S.xp !== xp || $("game").hidden) fail("the next round goes on in the same game", S.rd.no, S.rd.r, S.xp, xp);
  for(const [miss, want] of [[0, 3], [1, 3], [2, 2], [3, 2], [4, 1], [9, 1]]) if(D.wdStars({w:miss}) !== want) fail("stars for", miss, "misses", D.wdStars({w:miss}));

  /* ---------- pages for what is new ---------- */
  P.profile.wd.run = {}; g.menu(); g.start(8);
  S = P.S; const rule = S.current.lesson.title;
  if($("tale").hidden || !q("#tale .tl-book")) fail("a new rule should get a page before its first question");
  if(S.met && S.met.includes(rule)) fail("the rule counts as met too early");
  q("#tale .tl-next").click();
  if(!$("tale").hidden || $("game").hidden || !S.met.includes(rule)) fail("Start should bring the question", S.met);
  const ask = S.current; if(!$("wdRule")) fail("no way back to the rule"); else { $("wdRule").click(); if($("tale").hidden) fail("the rule button should open the page"); q("#tale .tl-next").click(); if(P.S.current !== ask || $("challengeCard").hidden) fail("looking at the rule should not change the question"); }
  let again = 0; for(let n = 0; n < 12 && !P.S.rd.end; n++){ if($("tale").hidden === false){ const t0 = P.S.current.lesson.title; if(P.S.met.includes(t0)) again++; } g.answer(true); }
  if(again) fail("a rule should get its page only once in a game", again);

  /* ---------- with a clock nothing stops ---------- */
  g.menu(); P.profile.wd.run = {}; P.profile.clock = "relaxed";
  { const c = [...d.querySelectorAll("[data-clock]")].map(b => b.dataset.clock).find(x => x && !/off|attack/.test(x)); if(c) P.profile.clock = c; }
  g.start(3); g.answer(false);
  if(P.S.clock !== "off" && P.S.status === "playing" && ($("wdStop") || $("challengeCard").hidden)) fail("the clock runs, so a miss must not stop the game", P.S.clock);
  P.profile.clock = "off"; g.menu();

  /* ---------- Time Attack has no rounds: the top bar counts on, and when the time runs out nothing is finished ---------- */
  P.S = null;
  for(const m of [1, 3, 4, 5, 6, 7, 8, 11]){
    const at = "Time Attack, mode " + m; P.profile.wd.run = {}; P.profile.wd.isl = {}; P.setup.island = "";
    if(m === 6){ g.start(6); g.answer(true); g.menu(); if(!Object.keys(D.P.run).length) fail(at, "no island to come back to"); }
    const runs = Object.keys(D.P.run).join();
    P.profile.clock = "attack"; g.start(m); const x = P.S; if(x.clock !== "attack") fail(at, "clock", x.clock);
    // a phrase nobody has seen gets its page here too: the question stays hidden until then
    if(m === 6 ? $("tale").hidden : !$("tale").hidden) fail(at, m === 6 ? "no page for a new phrase" : "a page stops the clock");
    for(let n = 0; n < (m === 11 ? 3 : 11) && x.status === "playing"; n++) g.answer(true);
    const n = x.stats.correct, text = s => (q(s) || {textContent:""}).textContent;
    if(x.rd.end || !$("over").hidden) fail(at, "a round ended", n);
    if(![3, 11].includes(m) && $("hudProg").textContent !== n + " right") fail(at, "top bar", $("hudProg").textContent, "after", n);
    for(let k = 0; k < 60 && x.status === "playing"; k++){ g.on(); if(x.status === "playing" && $("challengeCard").hidden && $("tale").hidden && k > 30) break; x.atk.left = Math.min(x.atk.left, 1); await sleep(50); }
    if(x.status !== "gameover" || text("#wdOver h2") !== "Time!") fail(at, "results page", x.status, text("#wdOver h2"));
    if(!/New best/.test(text("#wdOver .wd-sub")) || P.profile.attackBest[m] !== n) fail(at, "best", text("#wdOver .wd-sub"), P.profile.attackBest[m], n);
    if(!text("#wdOver .tl-score").includes(n + " right") || q("#wdOver .tl-stars")) fail(at, "score line", text("#wdOver .tl-score"));
    if($("wdSailBtn") || Object.keys(D.P.isl).length || Object.keys(D.P.run).join() !== runs) fail(at, "nothing is finished yet", JSON.stringify(D.P.isl), Object.keys(D.P.run).join(), runs);
    P.profile.clock = "off"; g.menu();
  }
  P.profile.wd.best = {};

  /* ---------- games go on where they were left ---------- */
  P.profile.wd.run = {}; P.S = null;
  const left = {};
  for(const m of [1, 3, 4, 5, 6, 7, 8, 10, 11, 12]){
    P.profile.wd.talks = 0; P.setup.island = ""; g.start(m); if(P.S.stats.answered) fail(m, "should start new");
    for(let n = 0; n < 3; n++) g.answer(true);
    if(m === 3 || m === 11 || m === 12) g.answer(false);
    g.on(); const x = P.S; left[m] = {n:x.stats.answered, r:x.stats.correct, xp:x.xp, rd:x.rd.r, hp:x.hp, lb:x.lbId, done:(x.done || []).filter(Boolean).length, srs:x.srs.length, isl:x.islandId, gym:x.gym && x.gym.picks.map(p => p.t).join(), foe:x.card && x.card.hp, talk:x.dlg && [x.dlg.order.join(), x.dlg.si, x.dlg.ti].join("|")};
    g.menu();
  }
  // through a reload, too: it is in the profile
  const kept = g.keep(); if(g.errs.length) fail("script error", g.errs.splice(0).join(" // ")); w.close();
  g = boot(kept); await sleep(300); ({w, d, $, P, D, M, q, all} = g);
  if(P.setup.mode !== 12 || P.setup.target !== "Spanish") fail("the menu should open the way it was left", P.setup.mode, P.setup.target);
  for(const m in left){
    P.profile.wd.talks = 0; P.setup.island = ""; const o = left[m]; P.setup.mode = +m; M.open = +m; if(!M.wmGot(+m)){ fail(m, "nothing kept"); continue; }
    g.start(+m); const x = P.S, now = {n:x.stats.answered, r:x.stats.correct, xp:x.xp, rd:x.rd.r, hp:x.hp, lb:x.lbId, done:(x.done || []).filter(Boolean).length, srs:x.srs.length, isl:x.islandId, gym:x.gym && x.gym.picks.map(p => p.t).join(), foe:x.card && x.card.hp, talk:x.dlg && [x.dlg.order.join(), x.dlg.si, x.dlg.ti].join("|")};
    for(const k in o) if(o[k] !== now[k] && !(k === "hp" && !o[k])) fail("mode", m, "came back with another", k, o[k], "→", now[k]);
    if(!x.current) fail("mode", m, "came back without a question");
    g.answer(true); g.menu();
  }
  // Start over: asked twice, then really new
  P.setup.mode = 4; M.open = 4; const over = q('[data-wmover="4"]');
  if(!over) fail("no Start over on a game in progress");
  else {
    over.click(); if(!$("game").hidden) fail("Start over should ask first");
    q('[data-wmover="4"]').click(); if($("game").hidden && $("tale").hidden || P.S.stats.answered || P.S.xp) fail("Start over should begin anew", P.S.stats.answered, P.S.xp);
    g.answer(true); g.menu();
    if(Object.keys(D.P.run).filter(k => k.startsWith("4|es")).length !== 1) fail("one game kept per mode, course and level", Object.keys(D.P.run).join(" "));
  }
  // another level is another game; Survivor has one for all levels
  g.start(4, "Spanish", "English", "A2"); if(P.S.level !== "A2" || P.S.stats.answered) fail("another level is another game", P.S.level, P.S.stats.answered); g.answer(true); g.menu();
  g.start(4, "Spanish", "English", "A1"); if(P.S.level !== "A1" || P.S.stats.answered !== 1) fail("the first level should still be there", P.S.level, P.S.stats.answered); g.menu();
  if(Object.keys(D.P.run).filter(k => k.startsWith("3|")).length !== 1) fail("Survivor keeps one climb");

  /* ---------- Survivor: a camp gives a heart back ---------- */
  D.P.run = {}; P.S = null; g.start(3); g.answer(false); if(P.S.hp !== 2) fail("a miss costs a heart", P.S.hp);
  for(let n = 0; n < 30 && !P.S.rd.end; n++){ if(P.S.rd.r === D.WD_LEN - 1) P.S.hp = 2; g.answer(true); }      // a lucky find may have healed Leo on the way
  if(P.S.hp !== 3 || !P.S.rd.rest) fail("a camp should give the heart back", P.S.hp);
  $("wdNext").click(); for(let n = 0; n < 5 && P.S.status === "playing"; n++) g.answer(false);
  if(P.S.status !== "gameover" || !$("wdOver") || D.P.best.es !== P.S.stats.correct * 10) fail("the highest climb should be kept", P.S.status, D.P.best.es);
  if(!q("#wdOver .tl-cta #restartBtn")) fail("Climb again should be on the results page");
  g.menu();

  /* ---------- an island: to its end, and on to the next ---------- */
  g.start(6, "French"); const isl = P.S.islandId;
  for(let n = 0; n < 200 && P.S.status === "playing"; n++){ if(!$("over").hidden && $("wdNext")) $("wdNext").click(); else g.answer(true); }
  if(P.S.status !== "conquered" || !(D.P.isl.fr || []).includes(isl)) fail("the island should be finished", P.S.status, JSON.stringify(D.P.isl));
  const sail = $("wdSailBtn"); if(!sail) fail("no way on to the next island"); else { sail.click(); if(P.S.mode !== 6 || P.S.islandId === isl || P.S.status !== "playing") fail("the next island", P.S.islandId, isl); }
  g.menu();

  /* ---------- news wait for the results page ---------- */
  D.P.run = {}; P.S = null; g.start(1); g.on();
  w.eval; const toasts = () => all(".toast").map(x => x.textContent).join(" | "), before = toasts();
  for(let n = 0; n < 60 && !P.S.rd.end; n++) g.answer(true);
  const news = all("#wdNews li").map(x => x.textContent), bare = news.map(x => x.replace(/\d+/g, ""));
  if(new Set(bare).size !== bare.length) fail("the same news twice", news.join(" | "));
  g.menu(); if(D.news.length) fail("told news should be gone", D.news.join());

  /* ---------- two readings or none: Mandarin and Arabic choices ---------- */
  const zh = ["我 是 学生", "你 好"], R = w.__mc.mcReads;
  { let some = 0, mixed = 0;
    for(const [code, target] of [["zh", "Mandarin Chinese"], ["ar", "Arabic"]]) for(let r = 0; r < 3; r++){
      D.P.run = {}; P.S = null; g.start(1, target, "English", r ? "A2" : "A1");
      for(let n = 0; n < 24 && P.S.status === "playing"; n++){
        if(!$("over").hidden && $("wdNext")) $("wdNext").click(); g.on();
        const ch = P.S.current.challenge;
        if(Array.isArray(ch.opts) && $("tiles").dataset.mode === "pick" && ch.al === code){
          const x = R(ch.opts, code), k = x.filter(Boolean).length; if(k) some++;
          if(k && k !== ch.opts.length){ mixed++; fail(code, "readings under some choices only", ch.game, ch.opts.join(" / "), x.join(" / ")); }
        }
        g.answer(true);
      }
      g.menu();
    }
    if(!some) fail("no choices with readings seen");
  }

  /* ---------- after two talks, one that can end in two ways ---------- */
  D.P.run = {}; P.S = null; D.P.talks = 0; P.profile.missions = {};
  g.start(12, "Spanish", "English", "A1"); if($("practiceRoom").hidden === false) fail("the first talk is an ordinary one");
  g.menu(); D.P.run = {}; P.S = null; g.start(12, "Spanish", "English", "A1"); if($("practiceRoom").hidden === false) fail("so is the second");
  g.menu(); D.P.run = {}; P.S = null; g.start(12, "Spanish", "English", "A1");
  if($("practiceRoom").hidden) fail("the third talk should have two ways"); else if(!q("#practiceRoom .wd-band svg")) fail("a talk with two ways needs its picture"); else w.__missions.close ? w.__missions.close() : q('#practiceRoom [data-ms="close"], #prClose, #practiceRoom .pr-close') && q('#practiceRoom [data-ms="close"], #prClose, #practiceRoom .pr-close').click();
  if(D.P.talks) fail("the count should start again", D.P.talks);
  if(g.errs.length) fail("script error", g.errs.splice(0).join(" // "));
  const kept2 = g.keep(); w.close();

  /* ---------- the menu ---------- */
  g = boot(kept2); await sleep(300); ({w, d, $, P, D, M, q, all} = g);
  if(all("#wmGrid .wm").length !== 13) fail("thirteen modes in the menu", all("#wmGrid .wm").length);
  for(const [code, target, native] of [COURSES[1], COURSES[4], COURSES[0]]){
    const sel = $("targetSel"); sel.value = target; sel.dispatchEvent(new w.Event("change", {bubbles:true}));
    if(P.setup.native !== native && code !== "es" && code !== "en"){ fail(code, "native", P.setup.native); }
    for(const el of all("#wmGrid .wm")){
      const id = el.dataset.id, b = el.querySelector(".wm-t"); if(!b.querySelector("svg") || odd(b.innerHTML)) fail(code, "tile", id, "has no picture"); if(!b.textContent.trim()) fail(code, "tile", id, "has no name");
      b.click();
      const box = q("#wmGrid .wm.on"), go = box && box.querySelector("[data-wmgo]"); if(!box || box.dataset.id !== id || !go){ fail(code, "tile", id, "did not open"); continue; }
      if(all("#wmGrid .wm.on").length !== 1) fail(code, "one open card at a time");
      if(id !== "pd" && P.setup.mode !== +id) fail(code, "tile", id, "should choose its mode", P.setup.mode);
      if(odd(box.innerHTML) || /\{\w+\}/.test(box.textContent)) fail(code, "card", id, box.textContent.slice(0, 120));
      const lv = !!box.querySelector("#levelGroup"); if(lv !== !["3", "6", "9", "10", "pd"].includes(id)) fail(code, "card", id, "level chips", lv);
      if(id === "9" !== !!box.querySelector("#customGroup") || id === "10" !== !!box.querySelector("#gymGroup")) fail(code, "card", id, "panel");
    }
    if(g.errs.length) fail(code, "menu error", g.errs.splice(0).join(" // "));
  }
  // the lists to choose from are in Sandbox, and what is picked there starts
  { const sel = $("targetSel"); sel.value = "Spanish"; sel.dispatchEvent(new w.Event("change", {bubbles:true})); }
  M.open = 9; if(all("#wmGrid .wm.on .wm-fold").length !== 6) fail("Sandbox should have six folds", all("#wmGrid .wm.on .wm-fold").length);
  for(const s of all(".wm-fold summary")) if(!s.querySelector("b").textContent.trim() || /[{}]/.test(s.textContent)) fail("fold", s.textContent);
  q('[data-wmsand="isl"]').click(); const isls = all('#practiceRoom [data-ms="go"]'); if(isls.length !== P.ISLANDS.filter(i => !i.lang || i.lang === "es").length && isls.length < 10) fail("the list of islands", isls.length);
  { const pick = isls[5].dataset.id; isls[5].click(); if(P.S.mode !== 6 || P.S.islandId !== pick || $("game").hidden && $("tale").hidden) fail("the island picked in Sandbox should start", P.S.islandId, pick); g.menu(); }
  M.open = 9; q('[data-wmsand="talk"]').click(); q('#practiceRoom [data-ms="lv"][data-lv="B1"]').click();
  { const list = all('#practiceRoom [data-ms="go"]'), b = list[2], id = b.dataset.id; if(list.length !== 9) fail("seven talks and two with two ways", list.length); b.click(); if(P.S.mode !== 12 || P.S.level !== "B1" || P.S.dlg.order.join() !== id) fail("the talk picked in Sandbox should start", P.S.level, P.S.dlg && P.S.dlg.order.join(), id); g.answer(true); g.menu(); }
  // course, mode and level come back
  { const sel = $("targetSel"); sel.value = "French"; sel.dispatchEvent(new w.Event("change", {bubbles:true})); P.S = null; q('#wmGrid [data-wm="7"]') && !q("#wmGrid .wm.on[data-id='7']") && q('#wmGrid [data-wm="7"]').click(); q('#wmGrid #levels [data-lv="A2"]').click();
    const k = g.keep(); delete k["pgm-pb-save"]; w.close(); g = boot(k); await sleep(300); ({w, d, $, P, D, M, q, all} = g);
    if(P.setup.target !== "French" || P.setup.mode !== 7 || P.setup.level !== "A2") fail("the menu should remember", P.setup.target, P.setup.mode, P.setup.level); }

  /* ---------- trophies: kept for good, with names that differ ---------- */
  P.profile.bdg = ["first"]; $("statsBtn") ? $("statsBtn").click() : 0;
  if(!$("stTro")) fail("no trophies on the stats page"); else { if(all("#stTro .got").length !== 1 && P.profile.bdg.length === 1 && all("#stTro li").length < 8) fail("trophies", all("#stTro li").length); if(/Echo|echo/.test($("stTro").textContent) && !P.profile.bdg.includes("echo10")) fail("a trophy nobody can win any more"); }
  for(const ui of ["en", "es", "fr", "pt", "zh", "ar"]){ g.ui(ui); $("statsBtn") && $("statsBtn").click(); const n = all("#stTro li b").map(x => x.textContent.trim()); if(new Set(n).size !== n.length || n.some(x => !x || /^b_/.test(x))) fail(ui, "two trophies with one name", n.join(" | ")); }
  g.ui("en");
  if(g.errs.length) fail("script error", g.errs.splice(0).join(" // "));
  w.close();

  /* ---------- a new player: Story Mode first, the welcome sheet's course ---------- */
  g = boot({"pgm-firstrun":"done"}); await sleep(300); ({w, d, $, P, D, M, q, all} = g);
  if(P.setup.mode !== 16) fail("a new player's Start button should begin the story", P.setup.mode);
  if(!q('#wmGrid .wm[data-id="16"] .wm-new')) fail("Start here should be on the story's tile");

  /* ---------- two players: the place of the mode, but no round, no results page of one and nothing kept ---------- */
  q('[data-tpn="2"]').click(); $("tpName0").value = "Ana"; $("tpName0").dispatchEvent(new w.Event("input", {bubbles:true}));
  w.__pickMode(1); P.setup.mode = 1; $("startBtn").click(); for(const b of all("#tpOv button")) if(!$("tpOv").hidden) b.click();
  if(!$("wdStrip")) fail("two players should play in the place of the mode");
  g.on(); $("answer").value = "zzz qqq"; g.answer(false);
  if($("wdStop") || !q("#wdHand #tpNext")) fail("after a miss the other player's button should be where Continue is", !!$("wdStop"));
  if($("wdOver") || Object.keys(D.P.run).length) fail("a game of two keeps nothing", !!$("wdOver"), Object.keys(D.P.run).length);
  if(g.errs.length) fail("script error", g.errs.splice(0).join(" // "));

  console.log(fails ? `test51: ${fails} failures` : "test51: a place for every mode OK");
  process.exit(fails ? 1 : 0);
})();
