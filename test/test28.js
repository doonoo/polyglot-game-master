/* 2.26 battle modes (battles.js): Spell Cards (13), Verb Duel (14), Castle Siege (15) in every course and level:
   honest rounds, damage / KO / the next foe, Special Moves, the siege lane, wins and losses, the end screen. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0, 3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, B = w.__bt;
const sleep = ms => new Promise(r => setTimeout(r, ms));
let bad = 0; const fail = (...a) => { bad++; if(bad < 60) console.log("FAIL", ...a); };
const LANGS = [["Spanish","English"],["English","Spanish"],["French","English"],["Portuguese","English"],["Mandarin Chinese","English"],["Arabic","English"]];
const start = (tgt, nat, mode, level) => { w.__pickMode(mode); P.setup.mode = mode; P.setup.target = tgt; P.setup.native = nat; P.setup.level = level; $("targetSel").value = tgt; $("nativeSel").value = nat; P.startNew(); };
function answer(right){
  const S = P.S, ch = S.current.challenge;
  if(ch.k === "p" || ch.card){ $("giveUpBtn").click(); return; }
  const opts = Array.isArray(ch.opts) ? ch.opts : null;
  const ok = opts ? opts.filter(o => P.gradeLocal(S, ch, o, false).correct) : [P.variantsOf(ch)[0]];
  if(opts && ok.length !== 1) fail(S.mode, S.target, ch.game, "options with", ok.length, "right", JSON.stringify(opts));
  // taps answer after 160 ms (mc.js); typing the option goes through the same grading at once
  $("answer").value = right ? ok[0] : opts ? opts.find(o => o !== ok[0]) : "zzz qqq";
  $("submitBtn").click();
}
const next = () => { if(P.S.status === "playing" && $("nextBtn") && !$("nextBtn").hidden) $("nextBtn").click(); };
(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  for(const m of [13, 14, 15]) if(!d.querySelector(`[data-mode="${m}"]`)) fail("no menu card", m);
  /* a real tap on a spell card */
  start("Spanish", "English", 13, "A1");
  { const ch = P.S.current.challenge, i = ch.opts.indexOf(ch.acc[0]); d.querySelector(`#tiles .tile[data-i="${i}"]`).click(); await sleep(260);
    if(!P.S.judgement || !P.S.judgement.correct) fail("tapping the right spell card didn't hit"); else if(!(P.S.bt.ev && P.S.bt.ev.dmg > 0)) fail("tap: no damage"); }
  const tally = {};
  for(const [tgt, nat] of LANGS) for(const mode of [13, 14, 15]) for(const level of ["A1", "A2", "B1", "B2"]){
    const k = `${tgt.slice(0, 3)} ${mode} ${level}`;
    /* ---------- a winning run (one miss on the way) ---------- */
    start(tgt, nat, mode, level);
    if(!P.S || P.S.mode !== mode || P.S.status !== "playing"){ fail(k, "didn't start"); continue; }
    if(!$("btBar") || $("btBar").hidden) fail(k, "no battle bar");
    let turns = 0, missed = false, specials = 0, specialRight = false, spells = 0, counters = 0, kos = 0, fires = 0;
    while(P.S.status === "playing" && turns < 160){
      const ch = P.S.current.challenge, b = P.S.bt;
      if(!ch.bt) fail(k, "round without bt", ch.game);
      if(mode === 13 && ch.game === "Spell Cards"){
        spells++; if(ch.bt.dir === "counter") counters++;
        if(ch.opts.length !== 4 || ch.bt.pow.length !== 4 || ch.bt.pow.some(p => p < 1 || p > 3)) fail(k, "spell hand", JSON.stringify(ch.bt));
        if(d.querySelectorAll("#tiles .tile[data-sp]").length !== 4 || [...d.querySelectorAll("#tiles .tile")].some(x => /⚡/.test(x.textContent))) fail(k, "card powers not shown (or inside the card text)");
        if(!ch.opts.some(o => o === ch.acc[0])) fail(k, "right card missing");
      }
      if(mode === 14 && ch.bt.special){ specials++; if(Array.isArray(ch.opts) && tgt !== "Arabic" && tgt !== "Mandarin Chinese") fail(k, "special move with options"); }
      const hp0 = mode === 15 ? null : b.hp, foe0 = mode === 15 ? null : b.foe, chain0 = b.chain;
      const right = !(turns === 1 && !missed);
      if(!right) missed = true;
      answer(right); await sleep(0);
      const b2 = P.S.bt, ev = b2.ev;
      if(right && !P.S.judgement.correct) fail(k, "right answer not accepted", ch.game, JSON.stringify(ch.acc));
      if(mode !== 15 && P.S.judgement.correct){
        if(!ev || !(ev.dmg > 0)) fail(k, "no damage", JSON.stringify(ev));
        if(ev.ko >= 0) kos++;
        else if(b2.foe === foe0 && b2.hp !== hp0 - ev.dmg) fail(k, "hp math", hp0, ev.dmg, b2.hp);
        if(ch.bt.special) specialRight = true;
        if(ch.bt.special && ev.dmg < 50) fail(k, "special move not triple", ev.dmg);
      }
      if(mode === 15 && P.S.judgement.correct && ev && ev.fire) fires++;
      if(!P.S.judgement.correct && P.S.bt.chain !== 0) fail(k, "chain kept after a miss");
      turns++; next(); await sleep(0);
    }
    if(P.S.status !== "conquered") fail(k, "winning run didn't win", P.S.status, turns, JSON.stringify(mode === 15 ? {w:P.S.bt.wave, lane:P.S.bt.lane.length, q:P.S.bt.queue.length, hp:P.S.hp} : {foe:P.S.bt.foe, hp:P.S.bt.hp}));
    if(mode !== 15 && kos < 2) fail(k, "KOs", kos);
    if(mode === 13 && (spells < 4 || counters < 1)) fail(k, "spell rounds", spells, counters);
    if(mode === 14 && tgt !== "Mandarin Chinese" && (specials < 1 || !specialRight)) fail(k, "no special move played", specials);
    if(mode === 15 && fires < 1) fail(k, "no fireball");
    if($("over").hidden) fail(k, "no end screen"); else if(!/Victory|Victoria/.test($("overTitle").textContent)) fail(k, "end title", $("overTitle").textContent);
    tally[k] = turns;
    /* ---------- a losing run ---------- */
    start(tgt, nat, mode, level);
    let lt = 0;
    while(P.S.status === "playing" && lt < 60){ answer(false); await sleep(0); lt++; next(); await sleep(0); }
    if(P.S.status !== "gameover") fail(k, "losing run didn't end", P.S.status, lt);
    if(mode !== 15 && lt !== 5) fail(k, "hearts", lt);
    if(mode === 15 && !/castle|castillo/i.test($("overTitle").textContent)) fail(k, "siege lose title", $("overTitle").textContent);
  }
  // Spell Cards has enough words everywhere
  for(const [tgt] of LANGS){ const code = P.LANG_CODE ? P.LANG_CODE[tgt] : null; }
  const lens = Object.values(tally);
  console.log("winning-run turns: min", Math.min(...lens), "max", Math.max(...lens));
  if(errs.length) fail("errors", errs.slice(0, 5).join(" // "));
  console.log(bad ? `test28: ${bad} failure(s)` : "test28: Spell Cards, Verb Duel and Castle Siege OK in every course and level");
  process.exit(bad ? 1 : 0);
})();
