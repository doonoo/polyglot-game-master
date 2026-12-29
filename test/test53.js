/* Odd One Out (odd_groups.js): the three words share a group, the fourth is in a group that can't be confused with
   it, in every course and in both directions. Found by "el agua, el pan, el arroz, el chocolate". */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.addEventListener("error", e => errs.push(String(e.message))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, O = w.__odd;
let bad = 0; const fail = (...a) => { bad++; if(bad < 40) console.log("FAIL", ...a); };
const start = (tgt, nat, level) => { w.__pickMode(5); P.setup.mode = 5; P.setup.target = tgt; P.setup.native = nat; P.setup.level = level; $("targetSel").value = tgt; $("nativeSel").value = nat; P.startNew(); };
const COURSES = [["Spanish", "English", "es"], ["English", "Spanish", "en"], ["French", "English", "fr"], ["Portuguese", "English", "pt"], ["Mandarin Chinese", "English", "zh"], ["Arabic", "English", "ar"],
  ["English", "French", "en"], ["English", "Portuguese", "en"], ["English", "Mandarin Chinese", "en"], ["English", "Arabic", "en"]];
setTimeout(() => {
  /* ---------- the groups ---------- */
  const ids = Object.keys(O.ODD_GROUPS), all = [];
  for(const id of ids){ const [en, es, list] = O.ODD_GROUPS[id]; if(!en || !es) fail("no name", id); all.push(...list.split("|").map(x => x.toLowerCase())); }
  if(new Set(all).size !== all.length) fail("a word in two groups", all.filter((x, i) => all.indexOf(x) !== i));
  for(const p of O.ODD_NEAR) for(const id of p.split(" ")) if(!ids.includes(id)) fail("ODD_NEAR names no group", p);
  for(const f of ["fr", "pt", "zh", "ar"]){
    const L = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "src", "ui", f + ".json"), "utf8")).labels;
    for(const id of ids) if(!L[O.ODD_GROUPS[id][0]]) fail(f, "group name not translated", O.ODD_GROUPS[id][0]);
  }
  /* ---------- the rounds from the screenshots can't be dealt ---------- */
  start("Spanish", "English", "A1");
  const es = k => { const e = O.VMAP.es[k]; if(!e) fail("no word", k); return e; };
  for(const k of ["el chocolate", "el helado", "la galleta", "las papas fritas", "la fruta"]) if(Object.keys(O.oddSets(es(k), ["el agua", "el pan", "el arroz", "la leche", "el queso"].map(es))).length) fail(k, "against water, bread and rice");
  if(!O.oddSets(es("el perro"), ["el chocolate", "el pan", "el arroz"].map(es)).food && !O.oddSets(es("rojo"), ["el chocolate", "el pan", "el arroz"].map(es)).food) fail("food can't be dealt at all");
  /* ---------- forced rounds everywhere ---------- */
  const made = {};
  for(const [tgt, nat, code] of COURSES) for(const level of ["A1", "A2", "B1", "B2"]){
    start(tgt, nat, level);
    const at = `${tgt}/${nat} ${level}`, S = P.S; made[at] = 0;
    const words = w.__custom.customVocab(code, level).map(e => String(e[code]).split("|")[0]);
    for(let i = 0; i < words.length; i++){
      const st = JSON.parse(JSON.stringify(S)); st.seenW = words; st.srs = []; st.mc = false;
      const ch = O.genVocab(st, {kind:"vocab", key:words[i % words.length], game:"Odd One Out"}).challenge;
      if(ch.game !== "Odd One Out") continue;
      made[at]++;
      const four = ch.target.split("  ·  "), e = x => O.VMAP[code][x.toLowerCase()], rest = four.filter(x => x !== ch.wk);
      if(four.length !== 4 || new Set(four).size !== 4 || rest.length !== 3) { fail(at, "not four words", ch.target); continue; }
      const g = rest.map(x => O.oddGroup(e(x))), own = O.oddGroup(e(ch.wk));
      if(!g[0] || g.some(x => x !== g[0])) fail(at, "the three share no group", ch.target, g);
      if(!own || own === g[0] || O.ODD_NEAR.has(own + " " + g[0])) fail(at, "the odd one could belong", ch.target, ch.wk, own, g[0]);
      if(new Set(four.map(x => O.oddMeaning(e(x)))).size !== 4) fail(at, "two words mean the same", ch.target);
      if(!ch.why || /undefined/.test(ch.why + ch.hint)) fail(at, "explanation", ch.why);
      if(process.env.SHOW && i % 25 === 0) console.log(at, "|", ch.target, "|", ch.wk, "|", ch.why);
    }
    made[at] = Math.round(made[at] * 100 / words.length);
    if(made[at] < 25) fail(at, "too few words for the game", made[at]);
  }
  /* ---------- the B1 / B2 words of more_vocab.js are in every course, with a name and a group ---------- */
  for(const [tgt, nat, code] of COURSES){
    start(tgt, nat, "B1");
    for(const lv of ["B1", "B2"]){
      const more = w.__custom.customVocab(code, lv).filter(e => /^mv_/.test(e.cat));
      if(more.length < 36) fail(tgt, nat, lv, "only", more.length, "of the 40 new words");
      for(const e of more) if(!O.oddGroup(e)) fail("no group for", e.en);
      const items = w.__custom.ptItems("vocab", code, lv).filter(x => /^mv_/.test(x.t));
      if(items.length !== 5 || items.some(x => /^mv_|undefined/.test(x.label))) fail(tgt, nat, lv, "topics", items.map(x => x.label));
    }
  }
  /* ---------- Sandbox with only this game and only vocab gets it at every level ---------- */
  for(const [tgt, nat] of COURSES) for(const level of ["A1", "A2", "B1", "B2"]){
    start(tgt, nat, level); w.__pickMode(9);
    const cfg = P.curCfg(); for(const k in cfg.sources) cfg.sources[k] = k === "vocab"; for(const g in cfg.games) cfg.games[g] = g === "Odd One Out";
    cfg.levels = [level]; cfg.hearts = 0; cfg.rounds = 0; cfg.timer = 0; P.profile.custom = cfg;
    P.setup.mode = 9; P.setup.target = tgt; P.setup.native = nat; P.startNew();
    for(let i = 0; i < 12 && P.S.status === "playing"; i++){
      const ch = P.S.current.challenge;
      if(ch.game !== "Odd One Out") { fail("sandbox", tgt, nat, level, "dealt", ch.game); break; }
      $("answer").value = ch.wk; $("submitBtn").click();
      if(!P.S.judgement || !P.S.judgement.correct) { fail("sandbox", tgt, nat, level, "the right word was refused", ch.target, ch.wk); break; }
    }
  }
  console.log("words that can be the odd one out, %:", JSON.stringify(made));
  for(const [tgt, nat] of COURSES) for(const lv of ["A1", "A2"]) if(!made[`${tgt}/${nat} ${lv}`]) fail("never dealt", tgt, nat, lv);
  if(errs.length) fail("page errors", errs.slice(0, 3));
  console.log(bad ? `FAILED: ${bad}` : "test53 OK");
  process.exit(bad ? 1 : 0);
}, 500);
