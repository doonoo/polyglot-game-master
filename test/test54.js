/* A round that shows only words says what they should mean, and every word that fits is right (3.9.3).
   Found by "Está en la ___" with la esquina and la farmacia among the choices, and no meaning to tell them apart. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.addEventListener("error", e => errs.push(String(e.message))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, M = w.__mg2;
let bad = 0; const fail = (...a) => { bad++; if(bad < 40) console.log("FAIL", ...a); };
const start = (tgt, nat, mode, level) => { w.__pickMode(mode); P.setup.mode = mode; P.setup.target = tgt; P.setup.native = nat; P.setup.level = level; $("targetSel").value = tgt; $("nativeSel").value = nat; P.startNew(); };
const deal = (idx, only, game) => M.gen(JSON.parse(JSON.stringify(P.S)), {kind:"syllabus", idx, only, game}).challenge;
const COURSES = [["Spanish", "English", "es"], ["English", "Spanish", "en"], ["French", "English", "fr"], ["Portuguese", "English", "pt"], ["Mandarin Chinese", "English", "zh"], ["Arabic", "English", "ar"],
  ["English", "French", "en"], ["English", "Portuguese", "en"], ["English", "Mandarin Chinese", "en"], ["English", "Arabic", "en"]];
const GAPS = new Set(["Gap Fill", "Cloze Combat", "Word Duel"]);
setTimeout(() => {
  const n = {};
  const check = (at, ch, code, strict) => {
    n[ch.game] = (n[ch.game] || 0) + 1;
    if(!ch.mean || !ch.task.includes(ch.mean)) fail(at, ch.game, "doesn't say the meaning", ch.target, "|", ch.task);
    if(!GAPS.has(ch.game)) return;
    const key = x => P.norm(x, code, strict), all = P.variantsOf({acc:[ch.acc[1]], k:"s", al:code}).map(key), right = x => P.gradeLocal(P.S, ch, x, false).correct;
    if(!right(P.first(ch.acc[0]))) fail(at, ch.game, "the lesson's own word is wrong", ch.target, ch.acc[0]);
    for(const o of ch.opts || []) if(all.includes(key(ch.target.replace("___", o))) && !right(o)) fail(at, ch.game, "a choice that fits is marked wrong", ch.target, o);
    if(ch.game === "Gap Fill" && ch.opts.filter(right).length !== 1) fail(at, "not one right choice", ch.target, ch.opts);
  };
  for(const [tgt, nat, code] of COURSES) for(const level of ["A1", "A2", "B1", "B2"]){
    const at = `${tgt}/${nat} ${level}`;
    start(tgt, nat, 2, level);
    P.S.syllabus.forEach((_, i) => { for(let k = 0; k < 14; k++) for(const g of ["Gap Fill", "Cloze Combat", "Order Up", "Syntax Scramble"]){ const ch = deal(i, k, g); if(ch.game === g) check(at, ch, code, false); } });
    start(tgt, nat, 8, level);
    if(P.S.level === level) P.S.syllabus.forEach((_, i) => { for(let k = 0; k < 12; k++){ const ch = deal(i, k, "Word Duel"); if(ch.game === "Word Duel") check(at, ch, code, true); } });
    if(level === "A1"){ start(tgt, nat, 3, level); P.S.syllabus.forEach((_, i) => { for(const g of ["Gap Fill", "Order Up"]){ const ch = deal(i, i % 6, g); if(ch.game === g) check(at + " Survivor", ch, code, true); } }); }
  }
  for(const g of ["Gap Fill", "Cloze Combat", "Word Duel", "Order Up", "Syntax Scramble"]) if(!(n[g] > 500)) fail(g, "hardly ever dealt", n[g]);
  // the course says the same prompt in two ways: both words are right, but not one from another country's slang
  const seenBy = {};
  for(const level of ["A1", "A2", "B1", "B2"]){ start("Spanish", "English", 2, level); P.S.syllabus.forEach((_, i) => { for(let k = 0; k < 40; k++){ const ch = deal(i, k, "Cloze Combat"); if(ch.game === "Cloze Combat") (seenBy[ch.target + "|" + ch.mean] = seenBy[ch.target + "|" + ch.mean] || []).push(ch); } }); }
  for(const [q, yes, no] of [["___ la verdad.|Tell me the truth.", "Dígame", "Digo"], ["El trabajo está ___.|The work is finished.", "hecho", "hacido"]]){
    const l = seenBy[q] || []; if(!l.length) fail("not dealt", q);
    for(const ch of l){ if(!P.gradeLocal(P.S, ch, yes, false).correct) fail(q, yes, "marked wrong"); if(P.gradeLocal(P.S, ch, no, false).correct) fail(q, no, "accepted"); }
  }
  for(const q in seenBy) if(/Mexico/.test(q)) for(const ch of seenBy[q]) if(ch.acc[0].split("|").includes("guay")) fail("Spain's word for Mexico", q);
  // a word from the sentence's other reading is right when typed, a word that only fits the grammar is not
  start("Spanish", "English", 2, "B2");
  let two = false, one = false;
  P.S.syllabus.forEach((_, i) => { for(let k = 0; k < 40; k++){ const ch = deal(i, k, "Cloze Combat"); if(ch.target === "El trabajo está ___."){ two = true; for(const [x, ok] of [["hecho", true], ["terminado", true], ["enviado", false]]) if(P.gradeLocal(P.S, ch, x, false).correct !== ok) fail(x, "graded", !ok); } } });
  start("Spanish", "English", 2, "A1");
  P.S.syllabus.forEach((_, i) => { for(let k = 0; k < 40; k++){ const ch = deal(i, k, "Gap Fill"); if(ch.target === "Está en la ___." && ch.mean === "It's on the corner."){ one = true; if(!ch.task.includes("It's on the corner.")) fail("the round from the screenshot", ch.task); } } });
  if(!two || !one) fail("the known rounds were not dealt", two, one);
  if(errs.length) fail("page errors", errs.slice(0, 3));
  console.log(bad ? `test54: ${bad} problems` : "test54 ok " + JSON.stringify(n));
  process.exit(bad ? 1 : 0);
}, 300);
