/* ===================== Match Madness in more modes (2.24) =====================
   Emmanuel: Match Madness was only in Vocab (and Custom vocab). It now also comes up in:
     - Practice / Level Select: the lesson's words ↔ their meanings (topped up with words from lessons
       already met at this level). Only for a lesson you have already answered once (a review or a lesson
       in progress), so the first meeting with a lesson is always its sentences.
     - Island Hopper: short phrases of the island ↔ their meanings, on review rounds.
     - Numbers: numbers written out ↔ digits (from the same number concept, like Number Match).
     - Conjugation Station: who ↔ the verb form, for one verb in one tense (persons whose form is shared,
       share one row, "I / you / we / they ↔ play"; under 3 rows it stays a normal round). Not Mandarin.
   Not in Survivor, Tricky Pairs, Grammar Gym (GYM_SKIP), Card Clash, Dialogues or boss rounds.
   The round is an ordinary Match Madness challenge (k:"p", pairs, acc ["✓"]): features2 plays it,
   1 slip allowed (2 on 6+ rows). If a mode can't build honest pairs, the plan falls back to its normal game. */
Object.assign(GMT.en, {mmPhr:n => `Match each phrase with its meaning. ${n >= 6 ? "Big board: you can slip twice." : "You can slip once."}`,
  mmNum:"Match each number with its digits. You can slip once.",
  mmConj:(v, ten, n) => `Match each person with their form of ${v} (${ten}). ${n >= 6 ? "Big board: you can slip twice." : "You can slip once."}`});
Object.assign(GMT.es, {mmPhr:n => `Une cada frase con su significado. ${n >= 6 ? "Tablero grande: puedes fallar dos veces." : "Puedes fallar una vez."}`,
  mmNum:"Une cada número con sus cifras. Puedes fallar una vez.",
  mmConj:(v, ten, n) => `Une cada persona con su forma de ${v} (${ten}). ${n >= 6 ? "Tablero grande: puedes fallar dos veces." : "Puedes fallar una vez."}`});
const MM_MODES = new Set([1, 2, 4, 6, 7]);
const mmLow = s => String(s || "").toLowerCase().replace(/[¿¡.,!?;:"«»]/g, "").replace(/\s+/g, " ").trim();
// keep pairs whose two sides are both new (no two rows may look alike on either side)
function mmUnique(pairs, max){
  const L = new Set(), R = new Set(), out = [];
  for(const [a, b] of pairs){
    const ka = mmLow(a), kb = mmLow(b);
    if(!ka || !kb || L.has(ka) || R.has(kb)) continue;
    L.add(ka); R.add(kb); out.push([a, b]);
    if(out.length >= max) break;
  }
  return out;
}
function mmChallenge(st, pairs, task, extra){
  pairs = shuffle(pairs);
  return Object.assign({game:"Match Madness", al:LANG_CODE[st.target], k:"p", pairs, acc:["✓"], hint:"", speak:"", cw:[],
    target:pairs.map(p => p[0]).join(" · "), answerKey:pairs.map(p => p[0] + " = " + p[1]).join(" · ")}, extra, {task});
}
const mmSeen = (st, c, review) => review || (st.srs || []).some(x => mmLow(x.k) === mmLow(c.t)) || (st.syllabus && st.done && st.syllabus.some((k, i) => st.done[i] && mmLow(k) === mmLow(c.t)));

gamesFor = wrap("gamesFor", "matchall", gamesFor, orig => function(st){
  const g = orig.apply(this, arguments);
  if(!st || !MM_MODES.has(st.mode) || g.includes("Match Madness")) return g;
  if(st.mode === 7 && st.target && LANG_CODE[st.target] === "zh") return g;   // Mandarin's mode 7 is measure words
  return g.concat("Match Madness");
});

/* Practice, Level Select, Island Hopper */
genSentence = wrap("genSentence", "matchall", genSentence, orig => function(st, plan, c, review, res){
  if(!plan || plan.game !== "Match Madness") return orig.apply(this, arguments);
  const args = [...arguments]; args[1] = Object.assign({}, plan, {game:undefined});
  const fallback = () => orig.apply(this, args);
  if(plan.boss || !c || ![1, 2, 6].includes(st.mode) || !mmSeen(st, c, review)) return fallback();
  try{
    const nat = LANG_CODE[st.native], L = GMT[nat], rows = matchRows(st);
    let pairs = [], task;
    if(c.island){
      const short = it => it && canon(it[1]).split(" ").length <= 5 && canon(it[0]).split(" ").length <= 6;
      const mine = c.it.filter(short).map(it => [canon(it[1]), canon(it[0])]);
      const others = [];
      for(let i = 0; i < (st.syllabus || []).length; i++){
        const o = conceptAt(st, i); if(!o || o === c || !o.it) continue;
        const it = o.it.find(short); if(it) others.push({p:[canon(it[1]), canon(it[0])], done:!!(st.done && st.done[i])});
      }
      pairs = mmUnique(mine.concat(shuffle(others.filter(x => x.done)).map(x => x.p), shuffle(others.filter(x => !x.done)).map(x => x.p)), Math.min(rows, 6));
      task = L.mmPhr(pairs.length);
    } else {
      const own = (c.w || []).map(w => [w[0], w[1]]);
      const more = [];
      for(let i = 0; i < (st.syllabus || []).length; i++){
        if(!(st.done && st.done[i])) continue;
        const o = conceptAt(st, i); if(o && o !== c) for(const w of o.w || []) more.push([w[0], w[1]]);
      }
      pairs = mmUnique(shuffle(own).concat(shuffle(more)), rows);
      task = L.vMatch;
    }
    if(pairs.length < 3 || !pairs.some(p => (c.island ? c.it.map(it => mmLow(canon(it[1]))) : (c.w || []).map(w => mmLow(w[0]))).includes(mmLow(p[0])))) return fallback();
    if(pairs.length >= 6 && !c.island) task = L.vMatch2;
    const ch = mmChallenge(st, pairs, task, {tests:c.t, why:c.island ? `**${pairs[0][0]}** = ${pairs[0][1]}` : c.b});
    const out = res || {};
    out.challenge = ch;
    out.lesson = {title:c.t, body:c.island ? L.islRev : c.b, words:[]};   // the words are the puzzle: not listed above it
    out.spotlight = null;
    out._k = "Match Madness|" + c.t;
    return out;
  }catch(e){ return fallback(); }
});

/* Numbers: the number written out ↔ its digits */
genNumber = wrap("genNumber", "matchall", genNumber, orig => function(st, plan, c){
  if(!plan || plan.game !== "Match Madness") return orig.apply(this, arguments);
  const args = [...arguments];
  args[1] = Object.assign({}, plan, {game:"Digit Dictation"});
  const res = orig.apply(this, args), ch = res && res.challenge;
  if(plan.boss || !ch || !c || !MG2_NUMW.has(ch.game)) return res;
  try{
    const tgt = LANG_CODE[st.target], L = GMT[LANG_CODE[st.native]], sam = [[first(ch.acc[0]), String(ch.target)]];
    for(let i = 0; i < 60 && sam.length < 8; i++){
      const q = numChallenge(c, tgt, "", true);
      if(q && q.target && q.acc && q.acc[0]) sam.push([first(q.acc[0]), String(q.target)]);
    }
    const pairs = mmUnique(sam, Math.min(matchRows(st), 5));
    if(pairs.length < 3) return res;
    res.challenge = Object.assign(mmChallenge(st, pairs, L.mmNum, {tests:ch.tests, why:`**${pairs[0][0]}** = ${pairs[0][1]}`}), {nn:false});
    if(res._k) res._k = res._k.replace(/^[^|]*/, "Match Madness");
  }catch(e){}
  return res;
});

/* Conjugation Station: who ↔ form, one verb, one tense */
genConj = wrap("genConj", "matchall", genConj, orig => function(st, plan, c){
  if(!plan || plan.game !== "Match Madness") return orig.apply(this, arguments);
  const tgt = LANG_CODE[st.target];
  const res = orig.call(this, st, Object.assign({}, plan, {game:"Verb Forge"}), ...[...arguments].slice(2));
  const ch = res && res.challenge, q = mcLastQ;
  if(plan.boss || !ch || !q || !q.forms || !q.forms[0] || /Q$|Neg$/.test(q.ten) || !mg2Persons(tgt)) return res;
  try{
    const L = GMT[LANG_CODE[st.native]], ps = [...Array(mg2Persons(tgt)).keys()];
    const formOf = p => {
      if(tgt === "ar"){ const f = xlForm(tgt, q.inf, q.ten, p); return f && f[0] ? (f[1] ? `⁨${f[0]}⁩ (${f[1]})` : f[0]) : ""; }
      return mg2Form(tgt, q.inf, q.ten, p);
    };
    const rows = ps.map(p => [mg2PLabel(tgt, p), formOf(p)]).filter(r => r[1]);
    // persons sharing a form become one row ("você / ele / ela ↔ fala", "I / you / we / they ↔ play")
    const by = new Map(); for(const [who, f] of rows){ const k = mmLow(f); if(!by.has(k)) by.set(k, [[], f]); by.get(k)[0].push(who); }
    const pairs = mmUnique([...by.values()].map(([who, f]) => [who.join(" / "), f]), 6);
    if(pairs.length < 3) return res;
    res.challenge = mmChallenge(st, pairs, L.mmConj(mg2Inf(tgt, q.inf), mg2TName(tgt, q.ten), pairs.length), {tests:ch.tests, al:tgt, why:pairs.map(p => `**${p[0]}** ${p[1]}`).join(" · ")});
    if(res._k) res._k = res._k.replace(/^[^|]*/, "Match Madness");
  }catch(e){}
  return res;
});
