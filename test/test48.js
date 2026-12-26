/* 3.7.2: the answer card of a gap round compares your word inside the sentence, not one word with the whole sentence. */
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
  const P = w.__pgm, ev = w.__sto.ev, d = w.document, j = s => JSON.parse(ev(`JSON.stringify(${s})`));
  const fill = (question, yours, answer) => ev(`fbFill(${JSON.stringify({question, yours, answer})})`);
  assert.equal(fill("Una casa ___.", "nuevo", "Una casa blanca."), "Una casa nuevo.");
  assert.equal(fill("Una casa ___.", "Una casa nuevo.", "Una casa blanca."), "Una casa nuevo.", "a typed sentence stays");
  assert.equal(fill("___ más, gracias.", "Más", "Nada más, gracias."), "Más más, gracias.", "a word the sentence already has");
  assert.equal(fill("A white house.", "nuevo", "Una casa blanca."), "nuevo", "no gap, nothing to fill");
  assert.deepEqual(j(`(() => { const a = fbAlign("Una casa nuevo.", "Una casa blanca."); return fbNotes("es", a.segs, a.sameBag); })()`), ["You wrote “nuevo” where the answer has “blanca”."]);
  assert.deepEqual(j(`(() => { const a = fbAlign("Una", "Una casa blanca."); return fbNotes("es", a.segs, a.sameBag); })()`), ["Missing: casa blanca."]);
  // look-alike words when English is learned from each language (this crashed the card outside Spanish)
  for(const nat of ["Spanish", "French", "Portuguese", "Mandarin Chinese", "Arabic"]){
    P.setup.target = "English"; P.setup.native = nat; P.setup.mode = 1; P.setup.level = "A1"; P.startNew();
    const words = j(`Object.keys(VMAP.en).filter(k => /^[a-z]{4,}$/.test(k))`); assert.ok(words.length > 20, nat);
    for(const x of words){ const m = ev(`fbMeaning(${JSON.stringify(x)}, "en")`); assert.ok(typeof m === "string" && m, nat + " " + x); }
    const look = x => ev(`(() => { const a = fbAlign(${JSON.stringify(x.slice(0, -2) + x.slice(-1) + x.slice(-2, -1))}, ${JSON.stringify(x)}); return fbNotes("en", a.segs, a.sameBag).length; })()`);
    for(const x of words.filter(x => x.slice(-1) !== x.slice(-2, -1)).slice(0, 60)) assert.ok(look(x), nat + " " + x);
  }
  // played for real in every course: a wrong word in a gap differs from the answer only at the gap
  let n = 0;
  for(const [t, nat] of [["Spanish", "English"], ["English", "Spanish"], ["French", "English"], ["Portuguese", "English"], ["Mandarin Chinese", "English"], ["Arabic", "English"], ["English", "French"]]){
    let here = 0;
    for(const mode of [1, 12]) for(let r = 0; r < 3; r++){
      P.setup.target = t; P.setup.native = nat; P.setup.mode = mode; P.setup.level = "A1"; P.startNew();
      for(let i = 0; i < 40 && P.S.status === "playing"; i++){
        const ch = P.S.current.challenge, gap = /^[^_]*_{2,}[^_]*$/.test(ch.target) && Array.isArray(ch.opts) && ch.k !== "p";
        if(ch.k === "p"){ d.getElementById("giveUpBtn").click(); continue; }
        const o = Array.isArray(ch.opts) ? ch.opts.find(x => P.gradeLocal(P.S, ch, x, false).correct !== gap) : P.variantsOf(ch)[0];
        d.getElementById("answer").value = o || "x"; d.getElementById("submitBtn").click();
        if(gap && o && P.S.status === "playing" && !P.S.judgement.correct && P.S.judgement.question === ch.target){
          here++; n++;
          const card = d.querySelector("#judgeCard .ans"), add = card.querySelectorAll(".dx-add").length, all = ev(`fbToks(S.judgement.answer).length`);
          assert.ok(card.querySelector(".dx-del"), t + " no crossed-out word: " + ch.target + " / " + o);
          assert.ok(add >= 1 && add <= Math.max(1, Math.ceil(all / 2)), `${t}: ${ch.target} / ${o} → ${P.S.judgement.answer} marks ${add} of ${all}`);
        }
      }
    }
    assert.ok(here >= 3, t + " gap rounds: " + here);
  }
  // 3.9: the verb rounds with a sentence (Time Machine, Slip Fixer) show the whole sentence too, with the verb form marked
  const verb = (yours, full = "Anoche yo compré.") => ev(`fbFill(${JSON.stringify({question:"Anoche yo ___ (comprar).", full, yours, answer:"compré"})})`);
  assert.equal(verb("compro"), "Anoche yo compro.");
  assert.equal(verb("yo compro"), "Anoche yo compro.", "the pronoun is not said twice");
  assert.equal(verb("Anoche yo compro."), "Anoche yo compro.", "a typed sentence stays");
  assert.equal(ev(`fbRight({full:"Ella es alta.", answer:"es"})`), "Ella es alta.");
  assert.equal(ev(`fbRight({full:"Ella es alta.", answer:"el"})`), "el", "only whole words are a part of the sentence");
  let verbs = 0;
  for(const [t, nat] of [["Spanish", "English"], ["English", "Spanish"], ["French", "English"], ["Portuguese", "English"], ["Arabic", "English"], ["English", "Arabic"]]){
    const seen = {}; P.setup.target = t; P.setup.native = nat; P.setup.mode = 7; P.setup.level = "A2"; P.startNew();
    for(let i = 0; i < 400 && Object.keys(seen).length < 2; i++){
      if(P.S.status !== "playing"){ P.startNew(); continue; }
      const ch = P.S.current.challenge, mine = ch.game === "Time Machine" || ch.game === "Slip Fixer";
      if(ch.k === "p"){ d.getElementById("giveUpBtn").click(); continue; }
      if(mine) assert.ok(ch.full && P.gradeLocal(P.S, ch, ch.full, false).correct, `${t}: the whole sentence is a right answer: ${ch.full}`);
      const wrong = Array.isArray(ch.opts) ? ch.opts.find(x => !P.gradeLocal(P.S, ch, x, false).correct) : "zzz";
      d.getElementById("answer").value = mine ? wrong : Array.isArray(ch.opts) ? ch.opts.find(x => P.gradeLocal(P.S, ch, x, false).correct) : P.variantsOf(ch)[0]; d.getElementById("submitBtn").click();
      if(!mine || P.S.status !== "playing") continue;
      const card = d.querySelector("#judgeCard .ans"), plain = s => ev(`fbNorm(${JSON.stringify(s)})`);
      assert.ok(plain(card.textContent).includes(plain(ch.full)), `${t} ${ch.game}: ${ch.full} is not on the card: ${card.textContent}`);
      assert.ok(card.querySelector(".dx-del") && card.querySelector(".dx-add"), `${t} ${ch.game}: nothing marked`);
      seen[ch.game] = 1; verbs++;
    }
    assert.equal(Object.keys(seen).length, 2, t + " verb rounds: " + Object.keys(seen));
  }
  assert.deepEqual(errs, []);
  console.log("test48: gap and verb round answer cards OK (" + n + " gaps, " + verbs + " verbs played)");
  process.exit(0);
}, 400);
process.on("uncaughtException", e => { console.log("test48 FAIL", e.message); process.exit(1); });
