/* ===================== Practice as a full CEFR level =====================
   Practice (mode 1) and Level Select (mode 2) now cover everything a level asks for:
   grammar, everyday topics and communication, in an interleaved order. A lesson is
   mastered only after it is taught and then recalled correctly twice in later rounds,
   and now and then a round mixes in the level's verb forms, tricky pairs or numbers.
   Games started before this change keep their old order (no `cefr` flag).
   Since 3.2 Practice teaches nothing (Story Mode does) and since 3.3 nothing here runs in a fixed order:
   see "variety in every course mode" below. */
const STRAND = l => l.k || "g";
const CEFR_ORDER = {};
function cefrOrder(tgt, lv){
  const key = tgt + lv;
  if(CEFR_ORDER[key]) return CEFR_ORDER[key];
  const all = (COURSE[tgt][lv] || []).map((c, i) => ({i, k:STRAND(c)}));
  const g = all.filter(x => x.k === "g").map(x => x.i), t = all.filter(x => x.k === "t").map(x => x.i), f = all.filter(x => x.k === "f").map(x => x.i);
  // topics and communication lessons are spread evenly through the grammar, alternating,
  // so practice feels like a real course rather than grammar first and the rest at the end
  const side = [];
  for(let n = 0; n < Math.max(t.length, f.length); n++){ if(f[n] !== undefined) side.push(f[n]); if(t[n] !== undefined) side.push(t[n]); }
  const out = [], step = g.length / (side.length + 1);
  let s = 0;
  g.forEach((gi, n) => { out.push(gi); while(s < side.length && n + 1 >= Math.round((s + 1) * step)) out.push(side[s++]); });
  while(s < side.length) out.push(side[s++]);
  return CEFR_ORDER[key] = out;
}
const PR_EASY = new Set(["Meaning Match", "Meaning Check", "Quick Pick", "Right or Wrong"]);
const isCefr = st => st && st.cefr && (st.mode === 1 || st.mode === 2 || st.mode === 3);
const isMastery = st => isCefr(st) && st.mode !== 3;   // Survivor is a gauntlet: one correct answer clears a lesson
syllabusFor = wrap("syllabusFor", "practice", syllabusFor, orig => function(st){
  if(!isCefr(st)) return orig(st);
  const tgt = LANG_CODE[st.target], lv = COURSE[tgt][st.level] ? st.level : "A1";
  return cefrOrder(tgt, lv).map(i => COURSE[tgt][lv][i].t);
});
conceptAt = wrap("conceptAt", "practice", conceptAt, orig => function(st, idx){
  if(!isCefr(st)) return orig(st, idx);
  const tgt = LANG_CODE[st.target], lv = COURSE[tgt][st.level] ? st.level : "A1", ord = cefrOrder(tgt, lv);
  return COURSE[tgt][lv][ord[idx] !== undefined ? ord[idx] : ord[0]];
});

// Other parts of the level that get mixed into practice
function mixSources(st){
  const tgt = LANG_CODE[st.target], out = [];
  if(CONJ[tgt] && CONJ[tgt][st.level]) out.push(7);
  if(TRICKY[tgt] && TRICKY[tgt][st.level]) out.push(8);
  if(NUMSYL[st.level]) out.push(4);
  return out;
}
const mixState = (st, src) => { const m = Object.assign({}, st, {mode:src, cefr:0}); m.syllabus = syllabusFor(m); m.done = m.syllabus.map(() => false); return m; };

generate = wrap("generate", "practice", generate, orig => function(st, plan){
  if((st.mode === 1 || st.mode === 2 || st.mode === 3) && !st.syllabus && typeof S !== "undefined" && S && S.mode === st.mode && !S.syllabus){ S.cefr = 1; st.cefr = 1; }
  if(plan && plan.kind === "mix"){
    const m = mixState(st, plan.src);
    const res = orig(m, {kind:"syllabus", idx:Math.min(plan.idx, m.syllabus.length - 1), game:plan.game, boss:false, scene:plan.scene, style:plan.style});
    if(res && res.lesson) res.lesson = Object.assign({}, res.lesson, {title:"🔀 " + t("mixT") + " · " + (res.lesson.title || ""), body:st.mode === 3 ? t("mixB") : "", words:st.mode === 3 ? res.lesson.words : []});
    if(res && st.mode === 3){   // keep Survivor rules: no hints, no word lists, no spotlight
      if(res.lesson) res.lesson.words = [];
      if(res.challenge) res.challenge.hint = "";
      res.spotlight = null;
    }
    return res;
  }
  const res = orig(st, plan);
  // 3.2: Practice is practice. Teaching (rule cards, word lists, Read & listen first) lives in Story Mode;
  // here the turn goes straight to the question and the answer card still explains it afterwards.
  // (S.mode, not st.mode: Story Mode, Grammar Gym, Card Clash and Sandbox build their rounds on mode-2 copies)
  if(res && res.lesson && typeof S !== "undefined" && S && (S.mode === 1 || S.mode === 2) && st.mode === S.mode && !(plan && plan.boss)){
    // the words still go into the phrasebook, as they did when the card showed them
    try{ if(!TP.on && typeof bankAdd === "function") for(const w of res.lesson.words || []) if(w && w.w) bankAdd(LANG_CODE[st.target], w.w, w.m); }catch(e){}
    res.lesson = Object.assign({}, res.lesson, {body:"", words:[]});
  }
  return res;
});

/* ---------- 3.3: variety in every course mode ----------
   Emmanuel: "the syllabus is kinda rigid, you already know what to expect" and "the game modes need variation
   in everything happening". 3.2 shuffled Practice's later lessons, but a run's first lesson (and a new level's)
   came from the newSyllabus path, which always meant lesson 1: Greetings and "mucho gusto", every single run.
   Now the dice pick the starting point and the next point everywhere (makePlan sees the same dice twice per
   turn, so every pick here must come from `rolls` and the state, never Math.random):
   - Practice / Stay on this level: the first lesson is a Story-cleared one if there are any, else one of the
     level's first third; later fresh lessons likewise (Story-cleared first, else one of the next few in course
     order, so it still climbs). A lesson not cleared in Story Mode opens with an easy tap game, since nothing
     teaches it here; once it has been recalled, the easy games give way to harder ones (3.2).
   - Survivor: lessons in a random order (a gauntlet: one right answer clears a lesson).
   - Numbers, Conjugation Station, Tricky Pairs: a new point is one of the next PR_WIN not begun yet, the first
     one of the first two. 3.9: a point is learned after PR_HITS right answers instead of one (st.hit[i]; a miss
     takes one back, null = not begun), so the rule on its page is used before the next one comes. At most PR_OPEN
     points are being learned at a time, and the one that was just asked waits for another to come between.
   - Mixed-in drills: about 1 in 5 at random, but never two within two turns and at least one every seven
     (st.mixGap, counted in applyResult). 3.2's plain 20% roll sometimes served six in a row. */
const PR_WIN = 3, PR_HITS = 3, PR_OPEN = 3, PR_DRILL = new Set([4, 7, 8]);
const prHits = st => Array.isArray(st.hit) && st.syllabus && st.hit.length === st.syllabus.length ? st.hit : (st.syllabus || []).map((_, i) => st.done[i] ? PR_HITS : null);
const prRand = (x, k) => (x * k) % 1;      // a second draw from one die, independent enough of the first
const prLow = k => String(k || "").toLowerCase();
// the rule generate uses above: a brand-new run switches to CEFR order; a level-up keeps the save's own order
// (an old save without `cefr` goes on in course order, so its first lesson must be picked from that order too)
const willCefr = st => !!st && (st.mode === 1 || st.mode === 2 || st.mode === 3) &&
  (!!st.cefr || (!st.syllabus && typeof S !== "undefined" && !!S && S.mode === st.mode && !S.syllabus));
function prMet(st){
  const p = (profile.path || {})[LANG_CODE[st.target] + "|" + st.level];
  return new Set(Array.isArray(p) ? p.map(prLow) : []);
}
/* where a new run or level starts: generate builds this same syllabus and starts at plan.pick (gm.js) */
function prFirst(st, rolls){
  let syl = null;
  try{ syl = syllabusFor(willCefr(st) ? Object.assign({}, st, {cefr:1}) : st); }catch(e){}
  if(!Array.isArray(syl) || syl.length < 2) return {idx:0, title:Array.isArray(syl) ? syl[0] : ""};
  const all = syl.map((_, i) => i);
  let pool = all.slice(0, 2);
  if(st.mode === 3) pool = all;
  else if(st.mode === 1 || st.mode === 2){
    const met = prMet(st), known = all.filter(i => met.has(prLow(syl[i])));
    pool = known.length ? known : all.slice(0, Math.max(PR_WIN, Math.ceil(all.length / 3)));
  }
  const idx = pool[Math.floor(prRand(rolls.c, 53) * pool.length)];
  return {idx, title:syl[idx]};
}
function prEasy(st, game, rolls){
  if(PR_EASY.has(game)) return game;
  const easy = gamesFor(st).filter(g => PR_EASY.has(g) && g !== st.lastGame);
  return easy.length ? easy[Math.floor(prRand(rolls.g, 37) * easy.length)] : game;
}

makePlanCore = wrap("makePlanCore", "practice", makePlanCore, orig => function(st, rolls, exclude){
  const p = orig(st, rolls, exclude);
  if(!p) return p;
  const low = prLow, exIdx = exclude && exclude.kind === "syllabus" ? exclude.idx : -1;
  if(p.newSyllabus){
    if(st.mode === 1 || st.mode === 2 || st.mode === 3 || PR_DRILL.has(st.mode)){
      const f = prFirst(st, rolls);
      p.pick = f.idx;
      if((st.mode === 1 || st.mode === 2) && !prMet(st).has(low(f.title))) p.game = prEasy(st, p.game, rolls);
    }
    return p;
  }
  if(PR_DRILL.has(st.mode) && st.syllabus && p.kind === "syllabus"){
    const h = prHits(st), undone = st.syllabus.map((_, i) => i).filter(i => !st.done[i]), begun = undone.filter(i => h[i] != null);
    const open = begun.filter(i => i !== exIdx), fresh = undone.filter(i => h[i] == null).slice(0, PR_WIN);
    const from = open.length && (!fresh.length || begun.length >= PR_OPEN || prRand(rolls.c, 41) < .55) ? open : fresh.length ? fresh : begun;
    if(from.length) p.idx = from[Math.floor(prRand(rolls.c, 59) * from.length)];
    return p;
  }
  if(!isCefr(st) || !st.syllabus) return p;
  const n = st.stats.answered, gap = st.mixGap == null ? 0 : st.mixGap;
  const mixP = gap < 2 ? 0 : gap >= 6 ? 1 : 0.25;
  if(n >= 3 && prRand(rolls.y, 97) < mixP){
    const srcs = mixSources(st);
    if(srcs.length){
      const src = srcs[Math.floor(rolls.s * srcs.length)], m = mixState(st, src);
      const games = gamesFor(m).filter(g => g !== "Match Madness" && !(st.mode === 3 && (g === "Cloze Combat" || g === "Word Duel")));
      return {kind:"mix", src, idx:Math.floor(rolls.c * m.syllabus.length), game:games[Math.floor(rolls.g * games.length)]};
    }
  }
  if(!isMastery(st)){
    // Survivor (3.3): the level's lessons in a random order instead of course order
    if(p.kind === "syllabus"){
      const undone = st.syllabus.map((_, i) => i).filter(i => !st.done[i] && i !== exIdx);
      if(undone.length) p.idx = undone[Math.floor(prRand(rolls.c, 61) * undone.length)];
    }
    return p;
  }
  const inSrs = k => st.srs.some(x => low(x.k) === low(k));
  const exKey = exclude ? low(exclude.kind === "syllabus" ? st.syllabus[exclude.idx] : exclude.key) : "";
  const fresh = st.syllabus.map((_, i) => i).filter(i => !st.done[i] && !inSrs(st.syllabus[i]) && i !== exIdx);
  const due = st.srs.filter(x => low(x.k) !== exKey);
  const game = p.game;
  if(due.length && (!fresh.length || st.srs.length >= 3 || rolls.r < 0.45)){
    due.sort((a, b) => a.c - b.c);
    const pool = due.slice(0, Math.max(1, Math.ceil(due.length / 2)));
    const sr = pool[Math.floor(rolls.s * pool.length)];
    // 3.2: once a lesson has been recalled, the quick "pick the meaning" rounds give way to harder ones
    let g2 = game;
    if(sr.c >= 1 && PR_EASY.has(game)){
      const hard = gamesFor(st).filter(x => !PR_EASY.has(x) && x !== st.lastGame);
      if(hard.length) g2 = hard[Math.floor(prRand(rolls.g, 31) * hard.length)];
    }
    return {kind:"srs", key:sr.k, game:g2};
  }
  // no fixed order: lessons cleared in Story Mode first, else one of the next few in course order (3.2, 3.3)
  if(fresh.length){
    const met = prMet(st), known = fresh.filter(i => met.has(low(st.syllabus[i])));
    const pool = known.length ? known : fresh.slice(0, Math.max(PR_WIN, Math.ceil(fresh.length / 3)));
    const idx = pool[Math.floor(prRand(rolls.c, 53) * pool.length)];
    // 3.3: nothing teaches in Practice, so a lesson not met in Story Mode starts with an easy tap round
    return {kind:"syllabus", idx, game:met.has(low(st.syllabus[idx])) ? game : prEasy(st, game, rolls)};
  }
  if(st.srs.length) return {kind:"srs", key:st.srs[0].k, game};
  return p;
});

applyResult = wrap("applyResult", "practice", applyResult, orig => function(st, correct, plan){
  // turns since the last mixed-in drill (3.3: keeps them spread out; see makePlanCore)
  if(plan && plan.kind === "syllabus" && st.syllabus && PR_DRILL.has(st.mode)){
    const h = prHits(st).slice(), i = plan.idx, n = h[i] || 0;
    h[i] = correct ? n + 1 : Math.max(0, n - 1); st.hit = h;
    orig(st, correct, correct && h[i] >= PR_HITS ? plan : Object.assign({}, plan, {kind:"teach"}));
    if(!st.syllabus || !st.done.some(Boolean) && h.every(x => x >= PR_HITS || x === null)) st.hit = null;   // a new level, or this one from the start
    return;
  }
  if(isCefr(st) && plan && st.syllabus) st.mixGap = plan.kind === "mix" ? 0 : (st.mixGap == null ? 0 : st.mixGap) + 1;
  if(!isCefr(st) || !plan || !st.syllabus) return orig(st, correct, plan);
  if(plan.kind === "mix") return orig(st, correct, {kind:"mix"});
  if(!isMastery(st)) return orig(st, correct, plan);
  if(plan.kind === "syllabus"){
    const key = st.syllabus[plan.idx];
    orig(st, correct, {kind:"teach"});
    if(st.status === "playing" && key) addSrs(st, key, "concept");
    return;
  }
  if(plan.kind === "srs"){
    const key = String(plan.key || "").toLowerCase();
    orig(st, correct, plan);
    if(correct && st.syllabus && !st.srs.some(x => x.k.toLowerCase() === key)){
      const i = st.syllabus.findIndex(x => x.toLowerCase() === key);
      if(i >= 0 && !st.done[i]){
        st.done[i] = true;
        if(st === S && !TP.on){
          // A completed level replaces or resets this syllabus before recordAnswer runs.
          if(st.done.every(Boolean)) paSync();
          profile.mastered = (profile.mastered || 0) + 1;
          saveProfile(); questAdd("master");
        }
        const keep = JSON.stringify(st.stats), ev = st.event;
        orig(st, true, {kind:"none"});   // runs the level-complete check only
        st.stats = JSON.parse(keep); if(!st.event) st.event = ev;
      }
    }
    return;
  }
  return orig(st, correct, plan);
});

// Level map in the side panel
function sylHtml(){
  if(!S.syllabus) return `<p class="empty">${esc(t("generating"))}</p>`;
  if(!isCefr(S)) return `<ol class="syl">${S.syllabus.map((s, i) => `<li class="${S.done[i] ? "done" : ""}"><span class="n">${S.done[i] ? "✓" : i + 1}</span><span>${esc(uiLabel(s))}</span></li>`).join("")}</ol>`;
  const groups = {g:[], t:[], f:[]};
  S.syllabus.forEach((s, i) => {
    const c = conceptAt(S, i), k = STRAND(c || {});
    const sr = S.srs.find(x => x.k.toLowerCase() === s.toLowerCase());
    const st = S.done[i] ? 3 : sr && isMastery(S) ? 1 + sr.c : 0;
    (groups[k] || groups.g).push({s, st});
  });
  const done = S.done.filter(Boolean).length, pct = Math.round(100 * done / S.syllabus.length);
  const dots = n => "●".repeat(n) + "○".repeat(3 - n);
  const sec = (k, ico) => groups[k].length ? `<h4 class="sylh">${ico} ${esc(t("strand_" + k))} <small>${groups[k].filter(x => x.st === 3).length}/${groups[k].length}</small></h4><ol class="syl">${groups[k].map(x => `<li class="${x.st === 3 ? "done" : ""}"><span class="n">${x.st === 3 ? "✓" : ""}</span><span>${esc(uiLabel(x.s))}</span>${isMastery(S) ? `<em class="dots" title="${esc(t("dotsTip"))}">${dots(x.st)}</em>` : ""}</li>`).join("")}</ol>` : "";
  const mix = mixSources(S).map(m => t("mix_" + m)).join(" · ");
  return `<p class="note"><b>${esc(t(isMastery(S) ? "cefrMastery" : "cefrCleared", {lvl:S.level, p:pct, d:done, n:S.syllabus.length}))}</b><br>${esc(t(isMastery(S) ? "cefrHow" : "cefrSurv"))}</p>` + sec("g", "📐") + sec("t", "🏷️") + sec("f", "💬") + (mix ? `<p class="note">🔀 ${esc(t("mixIn", {x:mix}))}</p>` : "");
}
