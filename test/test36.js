/* 2.34 Study tools + the arcade layer gone: Find my level in every course (honest questions, the right stop
   rules, Start goes to Practice at the suggested level), Grammar notes in every course and level, the Study tools
   sheet and its links, the first-run offer, the mistakes link under Start, and no coins / chest / Den / confetti. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const mk = extra => new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; Object.assign(w, extra || {}); w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message)); }});
const sleep = ms => new Promise(r => setTimeout(r, ms));
const key = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
(async () => {
  let dom = mk(), w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, ST;
  await sleep(300);
  ST = w.__study;
  if(!ST){ console.log("FAIL study hooks missing"); process.exit(1); }
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));

  /* ---------- 2.21's chest, stickers and Den stay gone (the shop came back in 3.7, test46) ---------- */
  for(const id of ["fnChest", "fnShop", "luBook"]) if($(id)) fail("still in the page:", id);
  for(const g of ["funAdd", "funShop", "fnMenu", "luGive"]) if(ST.ev(`typeof ${g}`) !== "undefined") fail("still defined:", g);
  if(w.localStorage.getItem("pgm-music") === null && !ST.ev("Music.isOn()")) fail("music should be on by default (2.35)");
  if(!d.querySelector("#luCard") || /sticker|🪙|Den/i.test($("luCard").textContent)) fail("level card still mentions stickers or coins", $("luCard") && $("luCard").textContent);

  /* ---------- Study tools sheet ---------- */
  $("luCard").click();
  if($("stSheet").hidden) fail("level card should open Study tools");
  const rows = [...d.querySelectorAll("#stBody [data-st]")].map(b => b.dataset.st).join(",");
  if(rows !== "place,notes,mist,book,stats,backup") fail("Study tools rows", rows);
  d.querySelector('[data-st="backup"]').click();
  if(!$("stSheet").hidden || !$("backupPanel").open) fail("Move progress should open the backup panel");
  $("luCard").click(); d.querySelector('[data-st="book"]').click();
  if(!$("stSheet").hidden) fail("Phrasebook should close the sheet");

  /* ---------- Grammar notes in every course and level ---------- */
  const courses = [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]];
  for(const [target, native] of courses){
    P.setup.target = target; P.setup.native = native; $("targetSel").value = target;
    const code = ST.ev(`LANG_CODE[${JSON.stringify(target)}]`);
    const levels = Object.keys(P.COURSE[code]);
    ST.studyOpen("notes");
    for(const lv of levels){
      const tab = d.querySelector(`[data-gnlv="${lv}"]`);
      if(!tab){ fail(target, "no tab", lv); continue; }
      tab.click();
      const n = d.querySelectorAll("#stBody .gnl").length, want = P.COURSE[code][lv].filter(l => l.b).length;
      if(n !== want) fail(target, lv, "grammar notes", n, "of", want);
      if(code === "zh" && /[一-鿿] [一-鿿]/.test(d.querySelector("#stBody .gnl li b").textContent)) fail("Chinese examples keep their spaces");
    }
    ST.setQ("zzqqxx"); ST.gnRender();
    if(!d.querySelector("#stBody .note")) fail(target, "empty search message");
    ST.setQ(""); ST.studyClose();
  }

  /* ---------- Find my level: honest questions in every course ---------- */
  let qn = 0;
  for(const [target, native] of courses){
    P.setup.target = target; P.setup.native = native; $("targetSel").value = target;
    const code = ST.ev(`LANG_CODE[${JSON.stringify(target)}]`);
    for(const lv of Object.keys(P.COURSE[code])){
      for(let rep = 0; rep < 15; rep++){
        const qs = ST.plQuestions(code, lv);
        if(!qs){ fail(target, lv, "no placement questions"); break; }
        if(qs.length !== 4) fail(target, lv, "question count", qs.length);
        for(const q of qs){
          qn++;
          const ok = q.opts.filter(o => o.ok);
          if(ok.length !== 1) fail(target, lv, "right options", ok.length);
          if(new Set(q.opts.map(o => key(o.s))).size !== q.opts.length) fail(target, lv, "options look alike", JSON.stringify(q.opts));
          if(q.k === "fix"){
            // the wrong sentence must never be an accepted answer for that item
            const item = P.COURSE[code][lv].flatMap(l => l.it || []).find(it => Array.isArray(it) && ST.ev("canon")(String(it[1])) === ok[0].s);
            const bad = q.opts.find(o => !o.ok);
            if(item && ST.ev("expand")(String(item[1])).some(v => key(v) === key(bad.s))) fail(target, lv, "planted mistake is a right answer", bad.s);
          }
        }
      }
    }
  }
  if(qn < 1000) fail("too few placement questions checked", qn);

  /* ---------- stop rules: all right → B2 with top note; unsure from A2 → A2 ---------- */
  const run = (pattern) => {
    ST.studyOpen("place"); d.querySelector('[data-pl="go"]').click();
    let guard = 0;
    while(!ST.PL.result && guard++ < 40){
      const lv = ST.PL.levels[ST.PL.li], q = ST.PL.qs[ST.PL.qi];
      const right = pattern(lv);
      if(right) d.querySelector(`[data-plo="${q.opts.findIndex(o => o.ok)}"]`).click();
      else d.querySelector('[data-plo="-1"]').click();
    }
    return ST.PL;
  };
  P.setup.target = "Spanish"; P.setup.native = "English"; $("targetSel").value = "Spanish";
  let R = run(() => true);
  if(R.result !== "B2" || !R.top) fail("all right should suggest B2", R.result);
  if(R.asked !== 12) fail("3 right per level should end each level early", R.asked);
  R = run(lv => lv === "A1");
  if(R.result !== "A2") fail("unsure from A2 should suggest A2", R.result);
  if(JSON.parse(w.localStorage.getItem("pgm-place") || "{}").es !== "A2") fail("placement not remembered");
  d.querySelector('[data-pl="start"]').click();
  if(!P.S || P.S.mode !== 16 || P.S.level !== "A2") fail("Start should begin Story Mode at A2", P.S && P.S.mode, P.S && P.S.level);
  if(!$("stSheet").hidden) fail("sheet should close on Start");

  /* ---------- mistakes link under Start ---------- */
  $("menuBtn") && $("menuBtn").click(); await sleep(20);
  P.profile.mistakes = [1, 2, 3, 4].map(i => ({ch:{game:"Classic Mine", target:"x" + i, acc:["y"]}, native:"English", target:"Spanish", at:Date.now()}));
  ST.ev("renderMenu()");
  if(!$("stReview") || $("stReview").hidden || !/4/.test($("stReview").textContent)) fail("Review mistakes link", $("stReview") && $("stReview").textContent);
  P.profile.mistakes = []; ST.ev("renderMenu()");
  if($("stReview") && !$("stReview").hidden) fail("Review link should hide with no mistakes");
  if(errs.length) fail("errors", errs.splice(0).join(" // "));
  dom.window.close();

  /* ---------- first-run sheet offers Find my level ---------- */
  dom = mk({__FIRSTRUN_FORCE:true}); w = dom.window; ST = w.__study; d = w.document; $ = id => d.getElementById(id); P = w.__pgm;
  await sleep(400);
  if($("frSheet").hidden) fail("first-run sheet should open");
  const c = d.querySelector('[data-frcourse="Spanish"]'); if(c) c.click();
  const fp = $("frPlace");
  if(!fp) fail("first-run sheet should offer Find my level");
  else {
    fp.click();
    if($("stSheet").hidden || !d.querySelector('[data-pl="go"]')) fail("Find my level should open from the first-run sheet");
    d.querySelector('[data-pl="go"]').click();
    let guard = 0;
    while(!w.__study.PL.result && guard++ < 40) d.querySelector('[data-plo="-1"]').click();
    if(w.__study.PL.result !== "A1") fail("all unsure should suggest A1", w.__study.PL.result);
    d.querySelector('[data-pl="menu"]').click();
    if(!$("frSheet").hidden || !$("stSheet").hidden) fail("Back to the menu should close both sheets");
    if(w.localStorage.getItem("pgm-firstrun") !== "done") fail("first-run flag not set");
  }
  if(errs.length) fail("errors", errs.splice(0).join(" // "));
  console.log(fails ? `test36: ${fails} failure(s)` : `test36: study tools, find my level (${qn} questions), grammar notes, no arcade layer OK`);
  process.exit(fails ? 1 : 0);
})();
