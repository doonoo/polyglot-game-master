/* 3.3: variety. Emmanuel: "the syllabus is kinda rigid, you already know what to expect" and "the game modes need
   variation in everything happening".
   - Practice: a run's first lesson is picked (Story-cleared lessons first, else one of the level's first third),
     never always lesson 1; the saved plan matches the challenge; a lesson not met in Story Mode opens with an
     easy tap game; mixed drills never come within two turns of each other and never more than seven apart.
   - Survivor: lessons in a random order. Numbers / Conjugation / Tricky Pairs: the first concept is one of the
     first two, then points that were begun and the next three take turns (3.9: three right answers each).
   - Dialogues: four scenes per level (dialog_data2.js), two per run.
   - Content: Spanish / English A1–A2 have the new deep_*_more.js sentences; the Arabic إذا…فـ fix. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const EASY = new Set(["Meaning Match", "Meaning Check", "Quick Pick", "Right or Wrong"]);

function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p"){ $("giveUpBtn").click(); return; }
  const ans = Array.isArray(ch.opts) ? ch.opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
  const wrong = Array.isArray(ch.opts) ? ch.opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("answer").value = right ? (ans[0] || "x") : (wrong || "zzz qqq"); $("submitBtn").click();
}
const next = () => { if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); };
const toMenu = () => { try{ $("menuBtn").click(); }catch(e){} };
function start(mode, level, target, native){
  P.setup.target = target || "Spanish"; P.setup.native = native || "English"; $("targetSel").value = P.setup.target;
  w.__pickMode(mode); P.setup.level = level || "A1"; P.setup.mode = mode;
  $("startBtn").click();
}

(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));

  /* ---------- Practice: the first lesson ---------- */
  P.profile.path = {};
  const firsts = new Map(), syl = P.cefrOrder("es", "A1"), win = Math.max(3, Math.ceil(syl.length / 3));
  for(let r = 0; r < 24; r++){
    start(1, "A1");
    const S = P.S, c = S.current, pl = c && c.plan;
    if(!pl || pl.kind !== "syllabus"){ fail("practice first plan", pl && pl.kind); toMenu(); continue; }
    if(S.syllabus[pl.idx] !== c.lesson.title) fail("saved plan does not match the challenge", pl.idx, S.syllabus[pl.idx], "vs", c.lesson.title);
    if(pl.idx >= win) fail("a new player's first lesson should be in the level's first third", pl.idx, win);
    if(!EASY.has(pl.game)) fail("a lesson not met in Story Mode should open with an easy tap game", pl.game);
    firsts.set(pl.idx, (firsts.get(pl.idx) || 0) + 1);
    toMenu();
  }
  if(firsts.size < 4) fail("Practice runs should start on different lessons", JSON.stringify([...firsts]));
  // lessons cleared in Story Mode come first
  const cleared = [P.COURSE.es.A1[syl[12]].t, P.COURSE.es.A1[syl[20]].t];
  P.profile.path = {"es|A1":cleared.slice()};
  const seenKnown = new Set();
  for(let r = 0; r < 10; r++){
    start(1, "A1");
    const t = P.S.syllabus[P.S.current.plan.idx];
    if(!cleared.includes(t)) fail("first lesson should be a Story-cleared one", t);
    seenKnown.add(t);
    toMenu();
  }
  if(seenKnown.size < 2) fail("Story-cleared lessons should take turns", [...seenKnown].join(" | "));
  P.profile.path = {};

  /* ---------- Practice: mixed drills spread out, harder games on recall ---------- */
  for(let r = 0; r < 3; r++){
    start(1, "A1");
    // real turn numbers: a mixed drill needs two other turns after the last one, and comes at most seven turns later;
    // a boss fight takes over the rounds while it lasts, so each boss turn may push the next drill one turn later
    const mixAt = [], bossAt = [];
    for(let n = 0; n < 60 && P.S.status === "playing"; n++){
      const pl = P.S.current.plan;
      if(pl.boss) bossAt.push(n); else if(pl.kind === "mix") mixAt.push(n);
      answer(true); next();
      if(errs.length){ fail("script error", errs.splice(0).join(" // ")); break; }
    }
    const bossIn = (a, b) => bossAt.filter(x => x > a && x < b).length;
    for(let i = 1; i < mixAt.length; i++){
      const gap = mixAt[i] - mixAt[i - 1];
      if(gap < 3) fail("two mixed drills too close", mixAt.join(","));
      if(gap - bossIn(mixAt[i - 1], mixAt[i]) > 7) fail("mixed drills too far apart", mixAt.join(","), "boss turns", bossAt.join(","));
    }
    if(!mixAt.length || mixAt[0] < 3 || mixAt[0] - bossIn(-1, mixAt[0]) > 7) fail("first mixed drill", mixAt.join(","), "boss turns", bossAt.join(","));
    toMenu();
  }

  /* ---------- Survivor: random lesson order ---------- */
  {
    const firstS = new Set(); let unsorted = 0;
    for(let r = 0; r < 10; r++){
      start(3, "A1");
      const seq = [];
      for(let n = 0; n < 8 && P.S.status === "playing"; n++){
        const pl = P.S.current.plan;
        if(pl.kind === "syllabus" && !pl.boss) seq.push(pl.idx);
        answer(true); next();
      }
      if(seq.length) firstS.add(seq[0]);
      if(seq.some((x, i) => i && x < seq[i - 1])) unsorted++;
      toMenu();
    }
    if(firstS.size < 3) fail("Survivor should start on different lessons", [...firstS].join(","));
    if(unsorted < 5) fail("Survivor lessons should come in a random order", unsorted);
  }

  /* ---------- Numbers, Conjugation Station, Tricky Pairs: a window, not a fixed order ---------- */
  for(const m of [4, 7, 8]){
    const f = new Set();
    for(let r = 0; r < 14; r++){
      start(m, "A1");
      const S = P.S, pl = S.current.plan;
      if(pl.kind === "syllabus"){
        if(pl.idx > 1) fail("mode", m, "first concept should be one of the first two", pl.idx);
        f.add(pl.idx);
      }
      // 3.9: a point is learned after three right answers. The next question is about a point that was begun (three at a
      // time at most) or one of the next three that weren't, and not about the same one twice while there is another.
      let prev = pl; const rights = {};
      for(let n = 0; n < 24 && P.S.status === "playing"; n++){
        const st = P.S, p2 = st.current.plan, hit = i => (st.hit || [])[i], all = st.syllabus.map((_, i) => i);
        const begun = all.filter(i => !st.done[i] && hit(i) != null), fresh = all.filter(i => !st.done[i] && hit(i) == null);
        if(begun.length > 3) fail("mode", m, "too many points at a time", begun.join(","));
        if(n && p2.kind === "syllabus" && !p2.boss){
          if(!begun.includes(p2.idx) && fresh.indexOf(p2.idx) > 2 || st.done[p2.idx]) fail("mode", m, "next point should be a begun one or one of the next three", p2.idx, "begun", begun.join(","), "next", fresh.slice(0, 4).join(","));
          if(prev.kind === "syllabus" && prev.idx === p2.idx && begun.some(i => i !== p2.idx)) fail("mode", m, "the same point twice in a row", p2.idx);
        }
        for(const i of all) if(st.done[i] && (rights[i] || 0) < 3 && !st.cycles) fail("mode", m, "learned after", rights[i] || 0, "right answers");
        if(p2.kind === "syllabus") rights[p2.idx] = (rights[p2.idx] || 0) + 1;
        prev = p2;
        answer(true); next();
      }
      if(!P.S.done.some(Boolean) && !P.S.cycles) fail("mode", m, "nothing learned after 24 right answers");
      toMenu();
    }
    if(f.size < 2) fail("mode", m, "runs should not always start on the same concept", [...f].join(","));
  }

  /* ---------- Dialogues: four scenes per level, two per run ---------- */
  const D = w.__dlg;
  for(const lv of ["A1", "A2", "B1", "B2"]) if(D.DLG.filter(s => s.lv === lv).length < 4) fail(lv, "should have 4 dialogue scenes");
  if(D.DLG_RUN !== 2) fail("a run should play two scenes", D.DLG_RUN);

  /* ---------- content ---------- */
  // a prompt shows its first reading without (…) parts, so a hint like "Su casa (de ella)" or "(over there)" was never
  // seen and "His house is blue" got marked wrong (3.3 fix): a hidden part of a prompt may only be one optional word
  for(const c of ["es", "en"]){
    const items = [];
    for(const lv in P.COURSE[c]) for(const l of P.COURSE[c][lv]) for(const it of l.it) items.push([lv, l.t, it]);
    for(const lv in P.TRICKY[c]) for(const k of P.TRICKY[c][lv]) for(const it of k.it) items.push([lv, k.t, it]);
    for(const [lv, t, it] of items) for(const m of String(it[0]).split("|")[0].match(/\(([^)]*)\)/g) || [])
      if(/\s/.test(m.slice(1, -1).trim())) fail(c, lv, t, "prompt hides a note the player never sees:", it[0]);
  }
  const count = (c, lv) => P.COURSE[c][lv].reduce((a, l) => a + l.it.length, 0);
  for(const [c, lv, min] of [["es","A1",641],["es","A2",598],["en","A1",601],["en","A2",585]]) if(count(c, lv) < min) fail(c, lv, "should have the 3.3 sentences", count(c, lv), min);
  for(const c of ["es", "en"]) for(const lv of ["A1", "A2"]) for(const l of P.COURSE[c][lv]) if(l.it.length < 19) fail(c, lv, l.t, "thin lesson", l.it.length);
  {
    const L = P.COURSE.ar.B2.find(l => /إذا/.test(l.t));
    if(!L) fail("Arabic if-lesson missing");
    else {
      if(!/فسنبقى/.test(L.b)) fail("the tip should show فـ before a future result");
      const idha = L.it.filter(it => /^إذا/.test(it[1]));
      if(idha.length < 4) fail("إذا items", idha.length);
      const st = {mode:1, target:"Arabic", native:"English"};
      for(const it of idha){
        if(!/^إذا \S+ (\S+ )?ف/.test(P.first(it[1]))) fail("إذا + future result should be shown with فـ", it[1]);
        const ch = {game:"Classic Mine", k:"s", al:"ar", acc:[it[1]], answerKey:P.canon(it[1]), target:it[0], cw:[], why:""};
        for(const v of P.expand(it[1])) if(!P.gradeLocal(st, ch, v, false).correct) fail("reading rejected", v);
        if(P.gradeLocal(st, ch, it[3], false).correct) fail("planted mistake accepted", it[3]);
      }
      if(L.it.some(it => it[3] === "لو درست نجحت")) fail("لو درست نجحت is correct Arabic, not a mistake");
    }
  }

  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test40: ${fails} failures` : `test40: variety OK (${firsts.size} different first lessons in 24 Practice runs)`);
  process.exit(fails ? 1 : 0);
})();
