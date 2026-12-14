/* ===================== Practice as a full CEFR level =====================
   Practice (mode 1) and Level Select (mode 2) now cover everything a level asks for:
   grammar, everyday topics and communication, in an interleaved order. A lesson is
   mastered only after it is taught and then recalled correctly twice in later rounds,
   and every fifth round mixes in the level's verb forms, tricky pairs or numbers.
   Games started before this change keep their old order (no `cefr` flag). */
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
    try{ if(typeof bankAdd === "function") for(const w of res.lesson.words || []) if(w && w.w) bankAdd(LANG_CODE[st.target], w.w, w.m); }catch(e){}
    res.lesson = Object.assign({}, res.lesson, {body:"", words:[]});
  }
  return res;
});

makePlanCore = wrap("makePlanCore", "practice", makePlanCore, orig => function(st, rolls, exclude){
  const p = orig(st, rolls, exclude);
  if(!p || !isCefr(st) || !st.syllabus || p.newSyllabus) return p;
  const n = st.stats.answered;
  // 3.2: mixed-in rounds come at random (about 1 in 5), not on every fifth turn
  const mixRoll = (rolls.y * 97) % 1;
  if(n >= 3 && mixRoll < 0.2){
    const srcs = mixSources(st);
    if(srcs.length){
      const src = srcs[Math.floor(rolls.s * srcs.length)], m = mixState(st, src);
      const games = gamesFor(m).filter(g => g !== "Match Madness" && !(st.mode === 3 && (g === "Cloze Combat" || g === "Word Duel")));
      return {kind:"mix", src, idx:Math.floor(rolls.c * m.syllabus.length), game:games[Math.floor(rolls.g * games.length)]};
    }
  }
  if(!isMastery(st)) return p;
  const low = k => String(k || "").toLowerCase(), inSrs = k => st.srs.some(x => low(x.k) === low(k));
  const exKey = exclude ? low(exclude.kind === "syllabus" ? st.syllabus[exclude.idx] : exclude.key) : "";
  const exIdx = exclude && exclude.kind === "syllabus" ? exclude.idx : -1;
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
      if(hard.length) g2 = hard[Math.floor(((rolls.g * 31) % 1) * hard.length)];
    }
    return {kind:"srs", key:sr.k, game:g2};
  }
  // 3.2: no fixed order. Lessons already cleared in Story Mode come first, in a different order every run.
  if(fresh.length){
    const met = new Set(Array.isArray((profile.path || {})[LANG_CODE[st.target] + "|" + st.level]) ? profile.path[LANG_CODE[st.target] + "|" + st.level].map(low) : []);
    const known = fresh.filter(i => met.has(low(st.syllabus[i])));
    const pool = known.length ? known : fresh;
    return {kind:"syllabus", idx:pool[Math.floor(((rolls.c * 53) % 1) * pool.length)], game};
  }
  if(st.srs.length) return {kind:"srs", key:st.srs[0].k, game};
  return p;
});

applyResult = wrap("applyResult", "practice", applyResult, orig => function(st, correct, plan){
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
        if(typeof S !== "undefined" && st === S){ profile.mastered = (profile.mastered || 0) + 1; try{ saveProfile(); questAdd("master"); }catch(e){} }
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
  if(!isCefr(S)) return `<ol class="syl">${S.syllabus.map((s, i) => `<li class="${S.done[i] ? "done" : ""}"><span class="n">${S.done[i] ? "✓" : i + 1}</span><span>${esc(s)}</span></li>`).join("")}</ol>`;
  const groups = {g:[], t:[], f:[]};
  S.syllabus.forEach((s, i) => {
    const c = conceptAt(S, i), k = STRAND(c || {});
    const sr = S.srs.find(x => x.k.toLowerCase() === s.toLowerCase());
    const st = S.done[i] ? 3 : sr && isMastery(S) ? 1 + sr.c : 0;
    (groups[k] || groups.g).push({s, st});
  });
  const done = S.done.filter(Boolean).length, pct = Math.round(100 * done / S.syllabus.length);
  const dots = n => "●".repeat(n) + "○".repeat(3 - n);
  const sec = (k, ico) => groups[k].length ? `<h4 class="sylh">${ico} ${esc(t("strand_" + k))} <small>${groups[k].filter(x => x.st === 3).length}/${groups[k].length}</small></h4><ol class="syl">${groups[k].map(x => `<li class="${x.st === 3 ? "done" : ""}"><span class="n">${x.st === 3 ? "✓" : ""}</span><span>${esc(x.s)}</span>${isMastery(S) ? `<em class="dots" title="${esc(t("dotsTip"))}">${dots(x.st)}</em>` : ""}</li>`).join("")}</ol>` : "";
  const mix = mixSources(S).map(m => t("mix_" + m)).join(" · ");
  return `<p class="note"><b>${esc(t(isMastery(S) ? "cefrMastery" : "cefrCleared", {lvl:S.level, p:pct, d:done, n:S.syllabus.length}))}</b><br>${esc(t(isMastery(S) ? "cefrHow" : "cefrSurv"))}</p>` + sec("g", "📐") + sec("t", "🏷️") + sec("f", "💬") + (mix ? `<p class="note">🔀 ${esc(t("mixIn", {x:mix}))}</p>` : "");
}
