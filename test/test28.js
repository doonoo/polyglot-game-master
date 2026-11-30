/* 2.23 Picture Party: the word list in six courses, the tune, and a full visit (every step) in every course. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), X = w.__pp, F = w.__fun;
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  /* ---------- content ---------- */
  const W = X.PP_WORLDS, pics = new Set();
  if(W.length < 9) fail("worlds", W.length);
  for(const wd of W){
    if(!wd.id || !wd.ico || !wd.n.en || !wd.n.es) fail("world head", wd.id);
    if(wd.w.length < 9) fail("world too small", wd.id, wd.w.length);
    for(const r of wd.w){
      if(r.length !== 9 || r.some(x => typeof x !== "string" || !x.trim())) fail("row", JSON.stringify(r));
      if(pics.has(r[0])) fail("picture used twice", r[0]); pics.add(r[0]);
      if(!/^[一-鿿]+$/.test(r[5])) fail("zh not Chinese", r[5]);
      if(!/^[؀-ۿ ]+$/.test(r[7])) fail("ar not Arabic", r[7]);
      if(/[一-鿿؀-ۿ]/.test(r[6] + r[8])) fail("reading not in Latin letters", r[6], r[8]);
      if(r[7].split(" ").length !== r[8].split(" ").length) fail("ar transliteration per word", r[7], r[8]);
    }
  }
  for(const [code, col] of Object.entries({en:1, es:2, fr:3, pt:4, zh:5, ar:7})){
    const seen = new Set();
    for(const wd of W) for(const r of wd.w){ const k = r[col].toLowerCase(); if(seen.has(k)) fail("word twice in", code, r[col]); seen.add(k); }
  }
  const tr = X.tune;
  for(const [sn, sec] of Object.entries(tr.sec)){
    for(const b of sec.lead) if(b.split(" ").length !== 16) fail("party tune bar", sn, b);
    for(const b of sec.drum) if(b.split(" ").length !== 16) fail("party drum bar", sn, b);
    if(sec.arp.split(" ").length !== 16 || sec.bass.split(" ").length !== 16) fail("party arp/bass", sn);
    if(sec.ch.length !== sec.lead.length) fail("party chords", sn);
  }
  /* ---------- the menu door ---------- */
  if(!$("ppEntry") || $("ppEntry").hidden) fail("no Picture Party button in the menu");
  $("ppEntry").click(); await sleep(5);
  if($("ppPage").hidden || !$("menu").hidden) fail("page didn't open");
  const cards = d.querySelectorAll("#ppPage .pp-world");
  if(cards.length !== W.length) fail("world cards", cards.length);
  if(cards[0].disabled || cards[1].disabled || !cards[2].disabled) fail("unlocks at start", [...cards].map(c => c.disabled));
  const coin0 = F.fnP().coins;
  /* ---------- a visit per course ---------- */
  for(const code of ["es", "en", "fr", "pt", "zh", "ar"]){
    d.querySelector(`[data-ppc="${code}"]`).click(); await sleep(5);
    if(X.ppCourse() !== code) fail("course switch", code, X.ppCourse());
    const wi = code === "es" ? 0 : ["en", "fr", "pt", "zh", "ar"].indexOf(code) % 2;   // world 0 or 1 (both open)
    d.querySelector(`[data-ppw="${wi}"]`).click(); await sleep(5);
    let guard = 0, wrongOnce = false;
    const kinds = new Set();
    while(X.PP && !X.PP.done && guard++ < 200){
      const P = X.PP, kind = $("ppPage").dataset.step; kinds.add(kind);
      if(kind === "meet"){
        const m = d.querySelector("[data-ppm]"); if(!m) { fail(code, "meet cards"); break; }
        if(d.querySelectorAll("[data-ppm]").length !== 6) fail(code, "meet count");
        m.click(); d.querySelector('[data-pp="next"]').click();
      } else if(kind === "flip"){
        const byE = {};
        for(const c of d.querySelectorAll("[data-ppf]")) (byE[c.dataset.ppf] = byE[c.dataset.ppf] || []).push(c);
        if(Object.keys(byE).length !== 4) fail(code, "flip pairs", Object.keys(byE).length);
        const es = Object.keys(byE);
        // one mismatch first, then all the pairs
        byE[es[0]][0].click(); byE[es[1]][0].click(); await sleep(5);
        if(d.querySelectorAll(".pp-card.up:not(.got)").length) fail(code, "mismatch didn't flip back");
        for(const e of es){ byE[e][0].click(); byE[e][1].click(); await sleep(2); }
      } else {
        const want = P.cur;
        if(!want) { fail(code, "no current word", kind); break; }
        const ks = [...d.querySelectorAll("#ppPage [data-ppk]")];
        const need = kind === "pop" ? 4 : 3;
        if(ks.length !== need) fail(code, kind, "options", ks.length);
        if(ks.filter(k => k.dataset.ppk === want.e).length !== 1) fail(code, kind, "right option count");
        const txt = $("ppPage").textContent;
        if(kind !== "name" && !txt.includes(want.t)) fail(code, kind, "word not shown", want.t);
        if(!wrongOnce){ const bad = ks.find(k => k.dataset.ppk !== want.e); bad.click(); wrongOnce = true; if(!X.PP.miss) fail(code, "miss not counted"); if(!bad.disabled) fail(code, "wrong option still live"); }
        ks.find(k => k.dataset.ppk === want.e).click();
      }
      await sleep(5);
    }
    if(!X.PP || !X.PP.done) fail(code, "visit didn't finish", X.PP && X.PP.step);
    for(const k of ["meet", "pop", "feed", "flip", "name"]) if(!kinds.has(k)) fail(code, "never played", k);
    const P = X.PP;
    if(P.tot !== 9) fail(code, "scored steps", P.tot);
    if(P.stars !== 3 && P.stars !== 2) fail(code, "stars after one miss", P.stars, P.ok, P.tot);
    const st = X.ppP().s[code + "|" + W[wi].id];
    if(st !== P.stars) fail(code, "stars not saved", st);
    if(!d.querySelector(".pp-done .pp-stars")) fail(code, "no end screen");
    if(code === "zh" && !d.querySelector(".pp-chips .pp-r")) fail("no pinyin on the end screen");
    if(code === "ar" && !d.querySelector('.pp-chips [dir="rtl"]')) fail("Arabic not marked rtl");
    d.querySelector('[data-pp="map"]').click(); await sleep(5);
  }
  if(F.fnP().coins <= coin0 + 60) fail("coins", coin0, F.fnP().coins);
  // es cleared world 0 → world 2 open for es only
  // unlocks are per course: French cleared world 1 (index 1) → world 2 opens; Spanish only cleared world 0
  d.querySelector('[data-ppc="fr"]').click(); await sleep(5);
  if(d.querySelector('[data-ppw="2"]').disabled) fail("fr: world 2 still locked after clearing world 1");
  d.querySelector('[data-ppc="es"]').click(); await sleep(5);
  if(!d.querySelector('[data-ppw="2"]').disabled) fail("es: world 2 open without clearing world 1");
  /* ---------- leaving ---------- */
  X.show("statsPage");
  if(!$("ppPage").hidden || d.body.classList.contains("pp-on")) fail("another screen didn't hide the party page");
  $("ppEntry").click(); await sleep(5);
  d.querySelector('[data-pp="close"]').click(); await sleep(5);
  if(!$("ppPage").hidden || $("menu").hidden) fail("close didn't go back to the menu");
  if(errs.length) fail("errors", errs.join(" // "));
  console.log(fails ? `test28: ${fails} failure(s)` : "test28: Picture Party content, unlocks and a visit in every course OK");
  process.exit(fails ? 1 : 0);
})();
