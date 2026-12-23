/* 3.7.1: Word Duel never offers the same word twice, and a new game uses its own player's language. */
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), {JSDOM} = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "../www/index.html"), "utf8");
const errs = [];
const w = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){
  w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
  w.scrollTo = w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})});
  w.addEventListener("error", e => errs.push(e.message)); }}).window;
setTimeout(() => {
  const P = w.__pgm, E = w.__enx, ev = w.__sto.ev, j = s => JSON.parse(ev(`JSON.stringify(${s})`));
  // every Tricky Pairs sentence in every course: distinct choices, exactly the right one among them
  const duels = j(`Object.values(TRICKY).flatMap(T => Object.values(T).flat()).flatMap(c => c.it.filter(it => it[2]).map(it => [it[1], it[2], duelOpts(c, it)]))`).filter(x => x[2]);
  assert.ok(duels.length > 200, "duels " + duels.length);
  for(const [s, gap, o] of duels){
    assert.equal(new Set(o.map(x => x.toLowerCase())).size, o.length, s + " " + o);
    assert.ok(o.includes(gap) && o.length >= 2, s + " " + o);
  }
  assert.deepEqual(duels.find(x => /^Here you are/.test(x[0]))[2].sort(), ["Here", "There"]);
  // the same through the real generator, graded normally and strictly
  P.setup.target = "English"; P.setup.native = "Arabic"; P.setup.mode = 8; P.setup.level = "A1"; P.startNew();
  let n = 0;
  // the opening question may be this very sentence: recent ones are skipped, and so are the ones seen in earlier turns
  ev("S.recentK = []; for(const k in IT_SEEN) delete IT_SEEN[k];");
  for(let i = 0; i < 400; i++){
    const ch = ev(`(() => { const c = TRICKY.en.A1.find(c => c.it.some(i => /^Here you/.test(i[1]))); return genSentence(S, {kind:"syllabus", idx:0, game:"Word Duel"}, c, false, {}); })()`).challenge;
    if(ch.game !== "Word Duel" || !/^Here/.test(ch.answerKey)) continue;
    n++;
    for(const strict of [false, true]) assert.deepEqual(ch.opts.filter(o => P.gradeLocal(P.S, Object.assign({}, ch, {strict}), o, false).correct).join(), "Here");
  }
  assert.ok(n, "the sentence came up");
  // a new game while another language's game is still on screen
  const names = {fr:"French", pt:"Portuguese", zh:"Mandarin Chinese", ar:"Arabic"};
  const lang = id => j(`ISLANDS.find(i => i.id === ${JSON.stringify(id)}).lang || ""`);
  for(let r = 0; r < 6; r++) for(const [c, name] of Object.entries(names)){
    P.setup.target = "English"; P.setup.native = name; P.setup.mode = 6; P.startNew();
    assert.equal(E.enxOf(P.S), c); assert.equal(lang(P.S.islandId), c, name + " got island " + P.S.islandId);
  }
  // an island picked before the language changed is dropped too
  P.setup.island = "zh-trip"; P.setup.native = "Arabic"; P.startNew(); assert.equal(lang(P.S.islandId), "ar"); P.setup.island = "";
  // two players with different languages: each state is built from its own
  P.setup.native = "Arabic";
  for(const [c, name] of Object.entries(names)){
    const st = ev(`freshState({mode:6, target:"English", native:${JSON.stringify(name)}, level:"A1", islandId:""})`);
    assert.equal(lang(st.islandId), c, "second player " + name);
  }
  assert.equal(E.enxNow(), "ar", "back to the running game afterwards");
  // a tap game that can't find fair choices turns back into the typing round it came from, name included
  for(const [t, nat] of [["English", "Arabic"], ["Arabic", "English"], ["Spanish", "English"]]){
    P.setup.target = t; P.setup.native = nat; P.setup.mode = 6; P.setup.island = ""; P.startNew();
    for(let i = 0; i < 120; i++) for(const game of ["Quick Pick", "Meaning Match"]){
      const ch = ev(`(() => { const keep = mcBuild; mcBuild = () => {}; try{ return genSentence(S, {kind:"syllabus", idx:${i % 10}, game:"${game}"}, conceptAt(S, ${i % 10}), false, {}); } finally{ mcBuild = keep; } })()`).challenge;
      assert.ok(!ch.opts && ["Classic Mine", "Reverse Mine", "Syntax Scramble", "Cloze Combat", "Error Hunter"].includes(ch.game), ch.game);
      const back = ch.al !== ev(`LANG_CODE[${JSON.stringify(t)}]`); assert.equal(ch.game === "Reverse Mine", back, t + " " + ch.game + " " + ch.target);
    }
  }
  assert.deepEqual(errs, []);
  console.log("test47: Word Duel choices (" + duels.length + ") and island languages OK");
  process.exit(0);
}, 400);
process.on("uncaughtException", e => { console.log("test47 FAIL", e.message); process.exit(1); });
