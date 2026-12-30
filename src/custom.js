/* ===================== Custom game (mode 9) =====================
   Build your own run: pick what to practise (grammar, topics, communication, verbs,
   tricky pairs, numbers, vocabulary), which levels, which mini-games, and the rules
   (hearts, rounds, timer, strict accents, hints, re-asking misses). Every round draws
   one allowed combination and generates it with the engine of the matching mode.
   2.28: a sandbox. Also answer style (type / multiple choice / mixed), typo allowance,
   also-right answers, lesson cards, hint button, grammar tips, the Clock styles, order
   (shuffled or course order), how often misses come back and sentence length. */
MODES.push({id:9, name:"Sandbox", ico:"🎛️", color:"#7AD3C0", desc:"Build your own run."});
GAME_ICO["Odd One Out"] = GAME_ICO["Odd One Out"] || "🧩";

const CSRC = [
  {id:"g", mode:2, strand:"g", ico:"📐"}, {id:"t", mode:2, strand:"t", ico:"🏷️"}, {id:"f", mode:2, strand:"f", ico:"💬"},
  {id:"verbs", mode:7, ico:"🔨"}, {id:"tricky", mode:8, ico:"⚖️"}, {id:"numbers", mode:4, ico:"🔢"}, {id:"vocab", mode:5, ico:"📚"}
];
const VOCAB_GAMES = ["Classic Mine","Reverse Mine","Syntax Scramble","Odd One Out","Match Madness"];
function srcGames(src){
  if(src.mode === 5) return VOCAB_GAMES.slice();
  return gamesFor({mode:src.mode});
}
const ALL_CGAMES = () => [...new Set(CSRC.flatMap(srcGames))];
const CDEF = () => ({sources:{g:true, t:true, f:true, verbs:true, tricky:true, numbers:true, vocab:true}, levels:["A1"], games:Object.fromEntries(ALL_CGAMES().map(g => [g, true])),
  hearts:0, rounds:0, timer:0, strict:false, hints:true, review:true,
  answer:"menu", typo:true, alts:true, lessons:true, tips:true, clock:"off", order:"shuffle", redo:0.35, len:"any"});
profile.custom = null; profile.customPresets = []; profile.customBest = 0;
const curCfg = () => { const d = CDEF(); const c = profile.custom || {}; return Object.assign(d, c, {sources:Object.assign(d.sources, c.sources || {}), games:Object.assign(d.games, c.games || {})}); };

// the word list for a level (the new languages have their own, built from the course)
function customVocab(tgt, lv){ return typeof XLV !== "undefined" && XLV[tgt] ? XLV[tgt][lv] : VLIST[lv]; }
/* ---------- syllabus points: jump back to chosen lessons ----------
   Stored per course in cfg.pts[code] as "lv|title" (titles survive content reshuffles). */
const PT_ICO = {g:"📐", t:"🏷️", f:"💬"};
// sentence length of a round: the longest of what is shown and what is accepted (judging games keep
// the sentence in acc / target; their verdict answers like "✓ Yes" are skipped)
const cCount = x => { let v = String(x || ""); try{ v = canon(v); }catch(e){} return /[✓✗]/.test(v) ? 0 : v.split(/\s+/).filter(w => /[\p{L}\p{N}_]/u.test(w)).length; };
function cWords(ch){ return Math.max(cCount(ch.target), ...(ch.acc || []).map(cCount), 0); }
/* Short / long sentences: which sentence comes next (3.8.1; it used to try lessons until a round had the length, and
   since the sentences seen least recently come first, a lesson's few long ones were soon out of reach).
   Of all sentences in the chosen lessons that have the length and can be played as the round's game, one of the third
   not seen for longest. Some courses have hardly any with 7 words (Arabic, the A1 levels): then the longest ones there.
   A miss that comes back keeps to its lesson, course order to the next lesson that has one.
   → {src, lv, idx, i} = where the sentence is, or null. */
const C_LEN_MIN = 20, cLens = new WeakMap();
function cLenPick(st, plan){
  const cfg = st.custom, long = cfg.len === "long", base = MCG_BASE[plan.game] || MG2_BASE[plan.game] || plan.game;
  const combos = customCombos(cfg, st.target).filter(c => c.mode === plan.mode && c.games.includes(plan.game)), all = [];
  for(const c of combos){
    const m = Object.assign({}, st, {mode:c.mode, level:c.lv, cefr:0});
    for(const idx of c.idxs){
      const con = conceptAt(m, idx);
      ((con && con.it) || []).forEach((it, i) => {
        if(!cLens.has(it)) cLens.set(it, [cCount(it[0]), cCount(it[1])]);
        const [a, b] = cLens.get(it), T = canon(it[1]);
        const plays = base === "Syntax Scramble" ? b >= 3 && T.split(" ").length <= 10 : base === "Error Hunter" ? !!it[3] : base === "Cloze Combat" ? !!(it[2] && blank(T, it[2])) : base === "Word Duel" ? !!(it[2] && fairDuel(con, it, LANG_CODE[st.target], LANG_CODE[st.native])) : true;
        all.push({src:c.src, lv:c.lv, idx, i, key:it[1], n:long ? -b : Math.max(a, b), plays, at:itSeen(it[1])});
      });
    }
  }
  let L = all.filter(x => x.plays); if(!L.length) L = all;
  if(!L.length) return null;
  const by = L.map(x => x.n).sort((a, b) => a - b), edge = Math.max(long ? -7 : 6, by[Math.min(C_LEN_MIN, by.length) - 1]);
  L = L.filter(x => x.n <= edge);
  const of = (src, lv, idx) => L.filter(x => x.src === src && x.lv === lv && x.idx === idx), own = of(plan.src, plan.lv, plan.idx);
  if(plan.redo && own.length) L = own;
  else {
    const last = new Set((st.recentK || []).map(k => String(k).split("|").slice(1).join("|")));
    const fresh = L.filter(x => !last.has(x.key)); if(fresh.length) L = fresh;
    if(cfg.order === "course"){
      const flat = cFlat(combos), from = Math.max(0, flat.findIndex(([c, i]) => c.src === plan.src && c.lv === plan.lv && i === plan.idx));
      for(let k = 0; k < flat.length; k++){ const [c, i] = flat[(from + k) % flat.length], here = of(c.src, c.lv, i); if(here.length){ L = here; break; } }
    }
  }
  const cut = L.map(x => x.at).sort((a, b) => a - b)[Math.floor((L.length - 1) / 3)];
  return pick(L.filter(x => x.at <= cut));
}
// the chosen content in course order: levels A1→B2, then lesson / item order
function cFlat(combos){
  const flat = [];
  for(const lv of LEVELS) for(const c of combos) if(c.lv === lv) for(const i of c.idxs.slice().sort((a, b) => a - b)) flat.push([c, i]);
  return flat;
}
function ptLessons(target, lv){
  const L = (COURSE[LANG_CODE[target]] || {})[lv] || [], xl = L.some(c => c.xl);
  return L.map((c, idx) => {
    let label = c.t;
    if(xl && (c.k || "g") === "g"){ const bold = [...(c.b || "").matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]).slice(0, 2); if(bold.length) label += " · " + bold.join(", "); }
    return {lv, idx, t:c.t, k:c.k || "g", label};
  });
}
const ptKey = (lv, title, kind) => (kind && kind !== "l" ? kind + ":" : "") + lv + "|" + title;
/* 2.32: besides course lessons ("l"), single verb drills, number skills, tricky pairs and vocab topics can be
   picked. Keys: lessons "lv|title" (as in 2.28), others "<kind>:lv|title" (numbers use the item number, vocab
   the topic id). Each item carries the idxs it stands for (one, or a vocab topic's words). */
const PT_KINDS = [{id:"l", ico:"📚", mode:2}, {id:"verbs", ico:"🔨", mode:7}, {id:"numbers", ico:"🔢", mode:4}, {id:"tricky", ico:"⚖️", mode:8}, {id:"vocab", ico:"🗂️", mode:5}];
function ptItems(kind, target, lv){
  if(kind === "l") return ptLessons(target, lv).map(x => Object.assign({kind, idxs:[x.idx]}, x));
  const tgt = LANG_CODE[target], nat = tgt === "en" ? "es" : "en";
  const one = (list, label, key) => (list || []).map((c, idx) => ({kind, lv, idx, idxs:[idx], t:key ? key(c, idx) : c.t, label:label(c, idx)}));
  if(kind === "verbs") return one((CONJ[tgt] || {})[lv], c => c.t);
  if(kind === "tricky") return one((TRICKY[tgt] || {})[lv], c => c.t);
  if(kind === "numbers"){
    const syl = typeof xlNumSyl === "function" && typeof XLM_CODES !== "undefined" && XLM_CODES.includes(tgt) ? (XLNUM[lv] ? xlNumSyl(tgt, lv) : []) : (NUMSYL[lv] || []);
    return one(syl, c => c[nat] || c.en || "", (c, i) => String(i));
  }
  if(kind === "vocab"){
    const list = customVocab(tgt, lv) || [], by = {};
    list.forEach((e, i) => { (by[e.cat] = by[e.cat] || []).push(i); });
    return Object.keys(by).map((cat, n) => { const nm = (typeof CATS !== "undefined" && CATS[cat] && (CATS[cat][nat] || CATS[cat].en)) || cat;
      return {kind, lv, idx:n, idxs:by[cat], t:cat, label:nm + " · " + by[cat].length}; });
  }
  return [];
}
function ptParse(key){ const m = /^(verbs|numbers|tricky|vocab):/.exec(key), kind = m ? m[1] : "l", rest = m ? key.slice(m[0].length) : key; const [lv, ...r] = rest.split("|"); return {kind, lv, title:r.join("|")}; }
const ptFind = (target, key) => { const p = ptParse(key); return LEVELS.includes(p.lv) ? (ptItems(p.kind, target, p.lv).find(x => x.t === p.title) || null) : null; };
const ptSel = (cfg, tgt) => ((cfg.pts || {})[tgt] || []).filter(k => typeof k === "string");
let ptLv = null, ptOpen = false, ptKind = "l";

// every (source, level) pair that has content and at least one chosen mini-game
function customCombos(cfg, target){
  const tgt = LANG_CODE[target], out = [];
  const pts = ptSel(cfg, tgt).filter(k => ptFind(target, k));
  if(pts.length){
    // jump back to chosen syllabus points: only those items, any level, each kind with its own games
    for(const K of PT_KINDS){
      const src = K.id === "l" ? CSRC[0] : CSRC.find(s => s.id === K.id);
      const games = srcGames(src).filter(g => cfg.games[g]);
      if(!games.length) continue;
      for(const lv of LEVELS){
        const idxs = pts.map(k => [ptParse(k), k]).filter(([p]) => p.kind === K.id && p.lv === lv).map(([, k]) => ptFind(target, k)).filter(Boolean).flatMap(x => x.idxs);
        if(idxs.length) out.push({src:K.id === "l" ? "pt" : K.id, mode:K.mode, lv, idxs:[...new Set(idxs)], games, pt:true});
      }
    }
    return out;
  }
  for(const s of CSRC){
    if(!cfg.sources[s.id]) continue;
    const games = srcGames(s).filter(g => cfg.games[g]);
    if(!games.length) continue;
    for(const lv of cfg.levels){
      let idxs = [];
      if(s.mode === 2) idxs = (COURSE[tgt][lv] || []).map((c, i) => (c.k || "g") === s.strand ? i : -1).filter(i => i >= 0);
      else if(s.mode === 7) idxs = ((CONJ[tgt] || {})[lv] || []).map((_, i) => i);
      else if(s.mode === 8) idxs = ((TRICKY[tgt] || {})[lv] || []).map((_, i) => i);
      else if(s.mode === 4) idxs = (typeof xlNumSyl === "function" && XLM_CODES.includes(tgt) ? (XLNUM[lv] ? xlNumSyl(tgt, lv) : []) : (NUMSYL[lv] || [])).map((_, i) => i);
      else if(s.mode === 5) idxs = (customVocab(tgt, lv) || []).map((_, i) => i);
      if(idxs.length) out.push({src:s.id, mode:s.mode, lv, idxs, games});
    }
  }
  return out;
}

/* ---------- engine hooks ---------- */
freshState = wrap("freshState", "custom", freshState, orig => function(o){
  const st = orig(o);
  if(o.mode === 9){
    const cfg = curCfg();
    st.custom = JSON.parse(JSON.stringify(cfg));
    st.level = cfg.levels[0] || "A1";
    st.hp = st.maxHp = cfg.hearts || 99;
    st.redo = [];
    st.syllabus = [t("m9n")]; st.done = [false];
    st.cpos = 0;
  }
  return st;
});

makePlanCore = wrap("makePlanCore", "custom", makePlanCore, orig => function(st, rolls, exclude){
  if(st.mode !== 9) return orig(st, rolls, exclude);
  const cfg = st.custom;
  const rate = typeof cfg.redo === "number" ? cfg.redo : 0.35;
  if(cfg.review && rate > 0 && st.redo && st.redo.length && (st.redo.length >= 4 || rolls.r < rate)){
    const p = st.redo[Math.floor(rolls.s * st.redo.length)];
    return Object.assign({}, p, {redo:true});
  }
  const combos = customCombos(cfg, st.target);
  if(!combos.length) return {kind:"mix", src:"g", mode:2, lv:"A1", idx:0, game:"Classic Mine"};
  let cb = combos[Math.floor(rolls.s * combos.length)], idx = cb.idxs[Math.floor(rolls.c * cb.idxs.length)];
  if(cfg.order === "course"){
    // walk the content in course order, then start over
    const flat = cFlat(combos);
    if(flat.length){ const f = flat[(st.cpos || 0) % flat.length]; cb = f[0]; idx = f[1]; }
  }
  const games = cb.games.filter(g => g !== st.lastGame).length > 1 ? cb.games.filter(g => g !== st.lastGame) : cb.games;
  return {kind:"mix", src:cb.src, mode:cb.mode, lv:cb.lv, idx, game:games[Math.floor(rolls.g * games.length)], amc:rolls.g * 7 % 1 < 0.5};
});

generate = wrap("generate", "custom", generate, orig => function(st, plan){
  if(st.mode !== 9 || !plan || plan.kind !== "mix") return orig(st, plan);
  // answer style: the outer multiple-choice layer reads st.mc after this returns
  const ans = st.custom.answer;
  if(ans === "type") st.mc = false; else if(ans === "mc") st.mc = true; else if(ans === "mix") st.mc = !!plan.amc;
  const m = Object.assign({}, st, {mode:plan.mode, level:plan.lv, cefr:0});
  let res;
  if(plan.mode === 5){
    // pretend a handful of the level's words were already taught so Odd One Out and
    // Match Madness have material, and retry until the chosen mini-game fits a word
    const tgt = LANG_CODE[st.target], list = customVocab(tgt, plan.lv) || customVocab(tgt, "A1") || VLIST.A1;
    // retry inside the picked words (a picked vocab topic), else anywhere in the level
    const cb = customCombos(st.custom, st.target).find(c => c.src === plan.src && c.lv === plan.lv);
    let vpool = cb && cb.pt ? cb.idxs.map(i => list[i]).filter(Boolean) : list;
    // only some words can be the odd one out (odd_groups.js): draw from those
    if(plan.game === "Odd One Out"){ const fit = vpool.filter(e => Object.keys(oddSets(e, list.filter(x => x.cat !== e.cat))).length); if(fit.length) vpool = fit; }
    m.seenW = list.slice(0, 240).map(e => first(e[tgt]));   // the whole level, so Odd One Out / Match Madness have other topics to mix in
    let e = list[plan.idx] || pick(vpool);
    for(let k = 0; k < 15; k++){
      res = orig(m, {kind:"vocab", key:first(e[tgt]), game:plan.game});
      if(res && res.challenge && res.challenge.game === plan.game) break;
      e = pick(vpool.length ? vpool : list);
    }
  } else {
    // sentence length: choose the sentence first, then make the round from it
    const len = st.custom.len, one = (plan.mode === 2 || plan.mode === 8) && len && len !== "any" ? cLenPick(st, plan) : null;
    if(one){ plan.src = one.src; plan.lv = m.level = one.lv; plan.idx = one.idx; }
    m.syllabus = syllabusFor(m); m.done = m.syllabus.map(() => false);
    res = orig(m, Object.assign({kind:"syllabus", idx:Math.min(plan.idx, m.syllabus.length - 1), game:plan.game, boss:false}, one ? {only:one.i} : {}));
  }
  const src = plan.src === "pt" ? {id:"g", ico:"📍"} : (CSRC.find(s => s.id === plan.src) || CSRC[0]);
  const ptOn = plan.src !== "pt" && ptSel(st.custom, LANG_CODE[st.target]).some(k => ptParse(k).kind === plan.src);
  if(res && res.lesson) res.lesson = Object.assign({}, res.lesson, {title:(ptOn ? "📍" : "") + src.ico + " " + plan.lv + " · " + (res.lesson.title || t("cs_" + src.id))});
  const lessonsOn = st.custom.lessons !== false;
  if(res && !lessonsOn){
    if(res.lesson) res.lesson = Object.assign({}, res.lesson, {words:[], body:t("cNoHints")});
    res.spotlight = null;
  }
  if(res && res.challenge && st.custom.hints === false) res.challenge.hint = "";
  if(res && res.challenge){ res.challenge.cplan = plan; res.challenge.mcon = !!st.mc; }
  return res;
});

applyResult = wrap("applyResult", "custom", applyResult, orig => function(st, correct, plan){
  if(st.mode !== 9) return orig(st, correct, plan);
  orig(st, correct, plan && plan.kind === "mix" ? {kind:"mix"} : plan);
  if(st.status !== "playing") return;
  const cfg = st.custom;
  st.level = plan && plan.lv ? plan.lv : st.level;
  if(plan && plan.kind === "mix" && !plan.redo) st.cpos = (st.cpos || 0) + 1;
  if(plan && plan.kind === "mix"){
    const same = x => x.src === plan.src && x.lv === plan.lv && x.idx === plan.idx;
    if(!correct && cfg.review){ st.redo = (st.redo || []).filter(x => !same(x)).concat([{kind:"mix", src:plan.src, mode:plan.mode, lv:plan.lv, idx:plan.idx, game:plan.game}]).slice(-20); }
    else if(correct && plan.redo) st.redo = (st.redo || []).filter(x => !same(x));
  }
  if(!correct && cfg.hearts){ st.hp--; if(st.hp <= 0){ st.status = "gameover"; return; } }
  if(cfg.rounds && st.stats.answered >= cfg.rounds) st.status = "conquered";
});

gradeLocal = wrap("gradeLocal", "custom", gradeLocal, orig => function(st, ch, answer, force){
  if(st && st.mode === 9 && st.custom && st.custom.strict) return orig(Object.assign({}, st, {mode:3}), ch, answer, force);
  return orig(st, ch, answer, force);
});

progress = wrap("progress", "custom", progress, orig => function(){
  if(!S || S.mode !== 9) return orig();
  const c = S.custom, n = S.stats.answered;
  if(c.rounds) return {n, d:c.rounds, label:t("cRound", {n:Math.min(n + 1, c.rounds), d:c.rounds})};
  return {n:S.stats.correct, d:Math.max(1, n), label:t("cScore", {c:S.stats.correct, n})};
});

showOver = wrap("showOver", "custom", showOver, orig => function(){
  orig();
  if(!S || S.mode !== 9) return;
  const done = S.status === "conquered";
  $("overTitle").textContent = done ? t("cDoneT") : t("gameOver");
  $("overEmoji").textContent = done ? "🏁" : "💀";
  const acc = S.stats.answered ? Math.round(100 * S.stats.correct / S.stats.answered) : 0;
  const j = S.judgement;
  $("overText").innerHTML = (j && j.headline && !done ? `<b>${esc(j.headline)}</b><br>` : "") + esc(t(done ? "cDoneB" : "cOverB", {c:S.stats.correct, n:S.stats.answered, p:acc})) +
    (!done && j && j.answer ? `<br>${esc(t("answerWas"))} <b>${esc(j.answer)}</b>` : "");
  $("overIsland").hidden = true;
  const best = profile.customBest || 0;
  if(done && S.stats.correct > best){ profile.customBest = S.stats.correct; saveProfile(); }
});

/* ---------- HUD: hearts and timer ---------- */
renderHud = wrap("renderHud", "custom", renderHud, orig => function(){
  orig();
  if(!S || S.mode !== 9) return;
  const max = S.custom.hearts;
  $("hudHearts").hidden = !max;
  if(max){ $("hudHearts").textContent = "❤️".repeat(Math.max(0, S.hp)) + "🖤".repeat(Math.max(0, max - S.hp)); $("hudHearts").setAttribute("aria-label", t("cHearts", {hp:S.hp, max})); }
  $("hudBadge").textContent = "🎛️ " + (S.custom.levels.length > 1 ? S.custom.levels[0] + "–" + S.custom.levels[S.custom.levels.length - 1] : S.custom.levels[0]);
});
let cTimer = {cur:null, end:0};
function timerTick(){
  let el = $("hudTimer");
  const on = S && S.mode === 9 && S.custom && S.custom.timer && (!S.custom.clock || S.custom.clock === "off") && S.status === "playing" && S.current && !$("game").hidden;
  if(!on){ if(el) el.hidden = true; cTimer.cur = null; return; }
  if(!el){ el = document.createElement("span"); el.id = "hudTimer"; el.className = "ctimer"; $("hudHearts").after(el); }
  if(cTimer.cur !== S.current){ cTimer.cur = S.current; cTimer.end = Date.now() + S.custom.timer * 1000; }
  if($("submitBtn").disabled){ cTimer.end += 250; }   // pause while a turn is being processed
  const left = Math.max(0, Math.ceil((cTimer.end - Date.now()) / 1000));
  el.hidden = false; el.textContent = "⏱️ " + left; el.classList.toggle("low", left <= 5);
  if(left <= 0 && !$("giveUpBtn").disabled){ cTimer.cur = null; $("giveUpBtn").click(); }
}
setInterval(timerTick, 250);

/* ---------- Setup panel in the menu ---------- */
const CPRESETS = [
  {id:"all", ico:"🔀", cfg:{}},
  {id:"verbs", ico:"🔨", cfg:{sources:{g:false, t:false, f:false, verbs:true, tricky:false, numbers:false, vocab:false}}},
  {id:"talk", ico:"💬", cfg:{sources:{g:false, t:true, f:true, verbs:false, tricky:false, numbers:false, vocab:false}}},
  {id:"tricky", ico:"⚖️", cfg:{sources:{g:false, t:false, f:false, verbs:false, tricky:true, numbers:false, vocab:false}, rounds:20, strict:true}},
  {id:"speed", ico:"⏱️", cfg:{timer:15, rounds:20}},
  {id:"hard", ico:"💀", cfg:{hearts:1, strict:true, hints:false, lessons:false, tips:false, typo:false, review:false}},
  {id:"pick", ico:"🔘", cfg:{answer:"mc", rounds:20}},
  {id:"course", ico:"🧭", cfg:{order:"course", rounds:0}},
  {id:"short", ico:"🐣", cfg:{len:"short", answer:"mix"}}
];
function applyPreset(p){
  const d = CDEF(), c = p.cfg;
  const cfg = Object.assign(d, JSON.parse(JSON.stringify(c)), {sources:Object.assign(d.sources, c.sources || {}), levels:(profile.custom && profile.custom.levels) || d.levels, pts:(profile.custom && profile.custom.pts) || {}});
  if(c.onlyGame){ for(const g in cfg.games) cfg.games[g] = g === c.onlyGame; delete cfg.onlyGame; }
  if(c.games) cfg.games = Object.assign(Object.fromEntries(ALL_CGAMES().map(g => [g, false])), c.games);
  profile.custom = cfg; saveProfile(); renderCustom();
}
const timeVal = cfg => cfg.clock && cfg.clock !== "off" ? "c:" + cfg.clock : "t:" + (cfg.timer || 0);
function renderCustom(){
  const el = $("customBody"); if(!el) return;
  const cfg = curCfg(), nat = LANG_CODE[setup.native] || "en";
  const chip = (on, attrs, label, dis) => `<button type="button" class="chip ${on ? "on" : ""}" ${attrs} ${dis ? "disabled" : ""} aria-pressed="${on}">${label}</button>`;
  const tgt = LANG_CODE[setup.target], pts = ptSel(cfg, tgt).filter(k => ptFind(setup.target, k)), ptSet = new Set(pts);
  const ptKinds = PT_KINDS.filter(K => LEVELS.some(l => ptItems(K.id, setup.target, l).length));
  if(!ptKinds.some(K => K.id === ptKind)) ptKind = "l";
  const kindOf = k => ptParse(k).kind;
  const usable = new Set(pts.length ? [...new Set(pts.map(kindOf))].flatMap(k => srcGames(k === "l" ? CSRC[0] : CSRC.find(s => s.id === k))) : CSRC.filter(s => cfg.sources[s.id]).flatMap(srcGames));
  const combos = customCombos(cfg, setup.target);
  const ptLevels = LEVELS.filter(l => ptItems(ptKind, setup.target, l).length);
  const inKind = pts.filter(k => kindOf(k) === ptKind), lvOf = k => ptParse(k).lv;
  if(!ptLevels.includes(ptLv)) ptLv = ptLevels.find(l => inKind.some(k => lvOf(k) === l)) || (ptLevels.includes(cfg.levels[0]) ? cfg.levels[0] : ptLevels[0]);
  const ptList = ptLv ? ptItems(ptKind, setup.target, ptLv) : [];
  const ptHtml = `<details class="cpts" id="cPts" ${ptOpen || pts.length ? "open" : ""}><summary><b>📍 ${esc(t("cPts"))}</b>${pts.length ? ` <span class="cptn">${pts.length}</span>` : ""}</summary>
      <p class="note">${esc(t("cPtsIntro"))}</p>
      <div class="chips ptkinds">${ptKinds.map(K => { const c = pts.filter(k => kindOf(k) === K.id).length; return chip(K.id === ptKind, `data-ptkind="${K.id}"`, K.ico + " " + esc(t(K.id === "l" ? "cPtLessons" : "cs_" + K.id)) + (c ? ` · ${c}` : "")); }).join("")}</div>
      <div class="chips">${ptLevels.map(l => { const c = inKind.filter(k => lvOf(k) === l).length; return chip(l === ptLv, `data-ptlv="${l}"`, l + (c ? ` · ${c}` : "")); }).join("")}
        ${pts.length ? chip(false, `data-ptclr="1"`, "✕ " + esc(t("cPtsClear"))) : ""}</div>
      <div class="ptbar">${chip(false, `data-ptall="1"`, "＋ " + esc(t("cPtsAll", {l:ptLv || ""})))}${chip(false, `data-ptnone="1"`, "－ " + esc(t("cPtsNone", {l:ptLv || ""})))}</div>
      <div class="glist">${ptList.map(x => { const k = ptKey(x.lv, x.t, ptKind), on = ptSet.has(k);
        return `<button type="button" class="gl ${on ? "on" : ""}" data-ptk="${esc(k)}" aria-pressed="${on}"><span class="gck" aria-hidden="true">${on ? "✓" : "+"}</span><span class="ptn">${x.idx + 1}</span><span class="gtx">${ptKind === "l" ? (PT_ICO[x.k] || "📐") + " " : ""}${esc(uiLabel(x.label))}</span></button>`; }).join("")}</div>
    </details>`;
  const opt = (k, vals, fmt) => `<select data-ck="${k}">${vals.map(v => `<option value="${v}" ${cfg[k] === v ? "selected" : ""}>${esc(fmt(v))}</option>`).join("")}</select>`;
  el.innerHTML = `
    <p class="note">${esc(t("cIntro"))}</p>
    <h3>${esc(t("cPresets"))}</h3>
    <div class="chips">${CPRESETS.map(p => chip(false, `data-cpre="${p.id}"`, p.ico + " " + esc(t("cp_" + p.id)))).join("")}
      ${(profile.customPresets || []).map((p, i) => `<span class="cpre">${chip(false, `data-cmine="${i}"`, "⭐ " + esc(p.name))}<button type="button" class="cdel" data-cdel="${i}" aria-label="${esc(t("cDelete"))}">✕</button></span>`).join("")}</div>
    <h3>${esc(t("cWhat"))}</h3>
    <div class="chips">${CSRC.map(s => chip(cfg.sources[s.id] && !pts.length, `data-csrc="${s.id}"`, s.ico + " " + esc(t("cs_" + s.id)), pts.length)).join("")}</div>
    <h3>${esc(t("cLevels"))}</h3>
    <div class="chips">${LEVELS.map(l => chip(cfg.levels.includes(l) && !pts.length, `data-clv="${l}"`, l, pts.length)).join("")}</div>
    ${ptHtml}
    <div class="chips">${chip(false, `data-pdsand="1"`, "🔁 " + esc(t("pdSand")))}</div>
    <p class="note">${esc(t("pdSandN"))}</p>
    <div class="chips">${chip(false, `data-tlsand="1"`, "🗺️ " + esc(t("tl_sand")))}</div>
    <p class="note">${esc(t("tl_sandN"))}</p>
    <h3>${esc(t("cGames"))} <small><button type="button" class="linkbtn" data-call="1">${esc(t("cAll"))}</button> · <button type="button" class="linkbtn" data-call="0">${esc(t("cNone"))}</button></small></h3>
    <div class="chips">${ALL_CGAMES().map(g => chip(cfg.games[g] && usable.has(g), `data-cg="${esc(g)}"`, (GAME_ICO[g] || "🎮") + " " + esc(gameLabel(g)), !usable.has(g))).join("")}</div>
    <h3>${esc(t("cRules"))}</h3>
    <div class="crules">
      <label>❤️ ${esc(t("cHeartsL"))} ${opt("hearts", [0, 10, 5, 3, 1], v => v ? String(v) : t("cUnlimited"))}</label>
      <label>🔁 ${esc(t("cRoundsL"))} ${opt("rounds", [0, 5, 10, 15, 20, 30, 50, 100], v => v ? String(v) : t("cEndless"))}</label>
      <label>⏱️ ${esc(t("cTimerL"))} <select data-ctime="1">${[["t:0", t("cOff")], ...[60, 30, 20, 15, 10, 5].map(v => ["t:" + v, t("cPerQ", {n:v})]), ...["relax", "brisk", "blitz", "attack"].map(c => ["c:" + c, CK_ICO[c] + " " + t("ck_" + c)])].map(([v, l]) => `<option value="${v}" ${timeVal(cfg) === v ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></label>
      <label>🧭 ${esc(t("cOrderL"))} <select data-cs="order">${["shuffle", "course"].map(v => `<option value="${v}" ${cfg.order === v ? "selected" : ""}>${esc(t("cOrd_" + v))}</option>`).join("")}</select></label>
      <label>📏 ${esc(t("cLenL"))} <select data-cs="len">${["any", "short", "long"].map(v => `<option value="${v}" ${cfg.len === v ? "selected" : ""}>${esc(t("cLen_" + v))}</option>`).join("")}</select></label>
      <label>♻️ ${esc(t("cRedoL"))} <select data-credo="1">${[0, 0.2, 0.35, 0.6].map(v => `<option value="${v}" ${(cfg.review ? cfg.redo : 0) === v ? "selected" : ""}>${esc(t("cRedo_" + String(v).replace(".", "")))}</option>`).join("")}</select></label>
    </div>
    <h3>${esc(t("cAnswersH"))}</h3>
    <div class="crules">
      <label>✍️ ${esc(t("cAnsL"))} <select data-cs="answer">${["menu", "type", "mc", "mix"].map(v => `<option value="${v}" ${cfg.answer === v ? "selected" : ""}>${esc(t("cAns_" + v))}</option>`).join("")}</select></label>
      <label class="ctog"><input type="checkbox" data-cb="strict" ${cfg.strict ? "checked" : ""}> ${esc(t("cStrict"))}</label>
      <label class="ctog"><input type="checkbox" data-cb="typo" ${cfg.typo !== false ? "checked" : ""} ${cfg.strict ? "disabled" : ""}> ${esc(t("cTypo"))}</label>
      <label class="ctog"><input type="checkbox" data-cb="alts" ${cfg.alts !== false ? "checked" : ""}> ${esc(t("cAlts"))}</label>
    </div>
    <h3>${esc(t("cHelpH"))}</h3>
    <div class="crules">
      <label class="ctog"><input type="checkbox" data-cb="lessons" ${cfg.lessons !== false ? "checked" : ""}> ${esc(t("cLessons"))}</label>
      <label class="ctog"><input type="checkbox" data-cb="hints" ${cfg.hints ? "checked" : ""}> ${esc(t("cHintBtn"))}</label>
      <label class="ctog"><input type="checkbox" data-cb="tips" ${cfg.tips !== false ? "checked" : ""}> ${esc(t("cTips"))}</label>
    </div>
    <p class="note ${combos.length ? "" : "warn"}">${esc(combos.length ? (pts.length ? t("cPtsSum", {g:ALL_CGAMES().filter(g => cfg.games[g] && usable.has(g)).length, n:pts.length}) : t("cSummary", {g:ALL_CGAMES().filter(g => cfg.games[g] && usable.has(g)).length, s:CSRC.filter(s => cfg.sources[s.id]).length, l:cfg.levels.join(", ")})) : t("cEmpty"))}</p>
    <div class="csave"><input type="text" id="cNameIn" maxlength="24" placeholder="${esc(t("cMine", {n:(profile.customPresets || []).length + 1}))}" aria-label="${esc(t("cName"))}"><button type="button" class="ghost" id="cSave">💾 ${esc(t("cSave"))}</button></div>
    ${profile.customBest ? `<p class="note">🏁 ${esc(t("cBest", {n:profile.customBest}))}</p>` : ""}`;
}

function customSet(fn){ const cfg = curCfg(); fn(cfg); profile.custom = cfg; saveProfile(); renderCustom(); }
$("customBody").addEventListener("click", e => {
  const b = e.target.closest("button"); if(!b || b.disabled) return;
  Sound.unlock(); Sound.tap();
  if(b.dataset.cpre){ applyPreset(CPRESETS.find(p => p.id === b.dataset.cpre)); toast("🎛️ " + t("cp_" + b.dataset.cpre)); return; }
  if(b.dataset.cmine){ const p = profile.customPresets[+b.dataset.cmine]; profile.custom = JSON.parse(JSON.stringify(p.cfg)); saveProfile(); renderCustom(); toast("⭐ " + p.name); return; }
  if(b.dataset.cdel){ profile.customPresets.splice(+b.dataset.cdel, 1); saveProfile(); renderCustom(); return; }
  if(b.dataset.ptlv){ ptLv = b.dataset.ptlv; ptOpen = true; renderCustom(); return; }
  if(b.dataset.ptkind){ ptKind = b.dataset.ptkind; ptLv = null; ptOpen = true; renderCustom(); return; }
  if(b.dataset.ptk || b.dataset.ptclr || b.dataset.ptall || b.dataset.ptnone){
    ptOpen = true;
    const tgt = LANG_CODE[setup.target];
    return customSet(c => {
      c.pts = c.pts || {}; let sel = ptSel(c, tgt);
      const lvKeys = () => ptItems(ptKind, setup.target, ptLv).map(x => ptKey(x.lv, x.t, ptKind));
      if(b.dataset.ptk) sel = sel.includes(b.dataset.ptk) ? sel.filter(k => k !== b.dataset.ptk) : sel.concat([b.dataset.ptk]);
      else if(b.dataset.ptclr) sel = [];
      else if(b.dataset.ptall) sel = [...new Set(sel.concat(lvKeys()))];
      else { const drop = new Set(lvKeys()); sel = sel.filter(k => !drop.has(k)); }
      c.pts[tgt] = sel;
    });
  }
  if(b.dataset.csrc) return customSet(c => { c.sources[b.dataset.csrc] = !c.sources[b.dataset.csrc]; });
  if(b.dataset.clv) return customSet(c => { const l = b.dataset.clv; c.levels = c.levels.includes(l) ? (c.levels.length > 1 ? c.levels.filter(x => x !== l) : c.levels) : LEVELS.filter(x => x === l || c.levels.includes(x)); });
  if(b.dataset.cg) return customSet(c => { c.games[b.dataset.cg] = !c.games[b.dataset.cg]; });
  if(b.dataset.call) return customSet(c => { for(const g of ALL_CGAMES()) c.games[g] = b.dataset.call === "1"; });
  if(b.id === "cSave"){
    const name = ($("cNameIn").value || "").trim() || t("cMine", {n:(profile.customPresets || []).length + 1});
    profile.customPresets = (profile.customPresets || []).concat([{name:name.slice(0, 24), cfg:curCfg()}]).slice(-8);
    saveProfile(); renderCustom(); toast("💾 " + t("cSaved"));
  }
});
$("customBody").addEventListener("toggle", e => { if(e.target.id === "cPts") ptOpen = e.target.open; }, true);
$("customBody").addEventListener("change", e => {
  const s = e.target;
  if(s.dataset.ck) customSet(c => { c[s.dataset.ck] = +s.value; });
  else if(s.dataset.cs) customSet(c => { c[s.dataset.cs] = s.value; });
  else if(s.dataset.credo) customSet(c => { const v = +s.value; c.review = v > 0; if(v > 0) c.redo = v; });
  else if(s.dataset.ctime) customSet(c => { const [k, v] = s.value.split(":"); if(k === "c"){ c.clock = v; c.timer = 0; } else { c.clock = "off"; c.timer = +v; } });
  else if(s.dataset.cb) customSet(c => { c[s.dataset.cb] = s.checked; });
});
// block Start when nothing can be generated
document.addEventListener("click", e => {
  if(!e.target.closest || !e.target.closest("#startBtn") || setup.mode !== 9) return;
  if(!customCombos(curCfg(), setup.target).length){ e.stopImmediatePropagation(); e.preventDefault(); $("startNote").textContent = t("cEmpty"); }
}, true);
renderMenu = wrap("renderMenu", "custom", renderMenu, orig => function(){
  orig();
  $("customGroup").hidden = setup.mode !== 9;
  if(setup.mode === 9){ $("levelGroup").hidden = true; renderCustom(); }
});

(() => {
  const css = document.createElement("style");
  css.textContent = `
#customBody .cpts{margin-top:12px;border:2px solid var(--line);border-radius:14px;padding:8px 10px;background:var(--card)}
#customBody .cpts summary{cursor:pointer;padding:4px 0}
#customBody .cptn{display:inline-block;min-width:1.6em;padding:0 6px;border-radius:999px;background:var(--violet);color:#fff;font-size:.85em;text-align:center}
#customBody .ptbar{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
#customBody .glist{display:flex;flex-direction:column;gap:6px;max-height:22rem;overflow-y:auto;padding-right:2px}
#customBody .gl{display:flex;align-items:center;gap:8px;text-align:left;width:100%;padding:8px 10px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}
#customBody .gl.on{border-color:var(--violet);background:var(--violet-soft)}
#customBody .gl .gck{flex:none;width:1.3em;text-align:center;font-weight:800;color:var(--violet)}
#customBody .gl .ptn{flex:none;min-width:1.8em;color:var(--muted);font-variant-numeric:tabular-nums}
#customBody .gl .gtx{flex:1;min-width:0;overflow-wrap:anywhere}
#customBody .chip:disabled{opacity:.45 !important;cursor:not-allowed}`;
  document.head.appendChild(css);
})();
if(window.__PGM_TEST) window.__custom = {cWords, customCombos, ptLessons, ptKey, ptFind, curCfg, ptItems, ptParse, PT_KINDS, customVocab};
