/* ===================== Story Mode (mode 16): the engine =====================
   3.1 made the lesson path its own mode; 3.8 gave it an actual story (tale.js, tale_data*.js, tale_*art).
   This file is what a stage is, what it asks and how it is scored. tale.js draws it.

   Structure: a level is a season of SY_CH = 5 chapters. A chapter is a handful of lesson stages (six in the long
   Spanish and English courses, two or three in the others) and a finale. Clearing a stage unlocks the next.

   A lesson stage (kind "l") teaches four sentences of one lesson (syBuild): each is met in an easy tap round and
   comes back later to be built, completed, fixed or written. One sentence of an earlier lesson joins in.
   A finale (kind "c") asks ten sentences from the whole chapter and a little from before it.
   The rounds are decided once, when the stage starts, as a queue of steps in S.sty.q:
     {i: lesson index, n: item index, p: 1 meet | 2 use, g: game, h: the game to ask it with after a miss, b?: callback, r?: asked again}
   The first step is the question on screen. Right: it leaves the queue. Wrong: a heart, and it comes back after three
   more questions (syBack). The stage is won when the queue is empty, lost at three misses; stars = hearts left.
   Nothing random happens after the start, so makePlan's two passes per turn always agree.

   Progress: a cleared lesson goes into profile.path["<code>|<lv>"] (Practice adds its mastered lessons there too);
   stars live in profile.sty["<code>|<lv>"] = {"<lesson title>": 1-3, "#c1".."#c5": 1-3, "@": story beats seen}.
   "#u<n>" keys are the unit reviews of 3.1-3.7: read (syOldReview), never written.
   Id 16, not 13: 13-15 were the battle modes removed in 2.27, and an old save could still say 13. */
MODES.splice(Math.max(0, MODES.findIndex(m => m.id === 1)) + 1, 0, {id:16, name:"Story Mode", ico:"🗺️", color:"#C9B8FF", desc:"Play through the course as one long story."});
if(typeof XL_MODES !== "undefined" && !XL_MODES.includes(16)) XL_MODES.push(16);
Object.assign(I18N.en, {
  m16n:"Story Mode", m16d:"One long illustrated story, from your first hello to a whole festival. Each stage is a short scene and one lesson, and your answers bring the colour back.",
  sy_finale:"Finale", sy_stage:"Stage {n}", sy_chapter:"Chapter {n}",
  sy_round:"{n} of {d}", sy_winT:"Stage clear!", sy_loseT:"Out of hearts", sy_over:"{t} · {r} of {a} right", sy_nextBtn:"Next: {t} ▶", sy_lvDone:"{lv} complete! On to {n}.",
  sy_back:"Callback"
});
Object.assign(I18N.es, {
  m16n:"Modo historia", m16d:"Una larga historia ilustrada, desde tu primer saludo hasta un festival entero. Cada etapa es una escena corta y una lección, y tus respuestas devuelven el color.",
  sy_finale:"Final", sy_stage:"Etapa {n}", sy_chapter:"Capítulo {n}",
  sy_round:"{n} de {d}", sy_winT:"¡Etapa superada!", sy_loseT:"Sin corazones", sy_over:"{t} · {r} de {a} bien", sy_nextBtn:"Siguiente: {t} ▶", sy_lvDone:"¡{lv} completado! Ahora {n}.",
  sy_back:"Repaso rápido"
});
const SY_HEARTS = 3, SY_CH = 5, SY_NEW = 4, SY_FINAL = 10;
/* the old review units were six lessons each; the long courses still split their chapters that way */
const SY_UNIT = 6;
profile.sty = {};
let syPick = "";        // the stage the next start should play ("" = the next one to clear); set by Next and Sandbox, used once
let syFree = false;     // Sandbox may start any stage, locked or not; used once

const syRec = (code, lv) => { if(!profile.sty || typeof profile.sty !== "object") profile.sty = {}; return profile.sty[code + "|" + lv] || (profile.sty[code + "|" + lv] = {}); };
const syPathDone = (code, lv) => new Set(Array.isArray((profile.path || {})[code + "|" + lv]) ? profile.path[code + "|" + lv] : []);
/* how many lessons each of the five chapters gets */
function sySplit(n){
  const out = [];
  if(n > SY_UNIT * (SY_CH - 1)){ const k = Math.max(SY_UNIT, Math.ceil(n / SY_CH)); for(let i = 0; i < n; i += k) out.push(Math.min(k, n - i)); }
  else for(let c = 0; c < SY_CH && c < n; c++) out.push(Math.floor(n / SY_CH) + (c < n % SY_CH ? 1 : 0));
  return out;
}
/* was this chapter's review already won before 3.8? True when every lesson is done and sat in a unit whose review was cleared. */
function syOldReview(rec, from, len, total){
  for(let p = from; p < from + len; p++){
    const u = Math.floor(p / SY_UNIT), size = Math.min(SY_UNIT, total - u * SY_UNIT);
    if(size >= 2 && !rec["#u" + (u + 1)]) return 0;
  }
  return rec["#u" + (Math.floor(from / SY_UNIT) + 1)] || 1;
}
/* the stages of a course level, in order */
function syStages(code, lv){
  const list = (COURSE[code] || {})[lv]; if(!list || !list.length) return [];
  const order = typeof cefrOrder === "function" ? cefrOrder(code, lv) : list.map((_, i) => i);
  const done = syPathDone(code, lv), rec = (profile.sty || {})[code + "|" + lv] || {};
  const out = []; let at = 0;
  sySplit(order.length).forEach((len, ch) => {
    const idxs = order.slice(at, at + len), k = "#c" + (ch + 1);
    idxs.forEach((i, pos) => { const l = list[i]; out.push({key:lv + "|" + l.t, kind:"l", lv, idxs:[i], t:l.t, k:l.k || "g", b:l.b || "", ch, pos, of:len + 1, done:done.has(l.t), stars:rec[l.t] || 0}); });
    const stars = rec[k] || (idxs.every(i => done.has(list[i].t)) ? syOldReview(rec, at, len, order.length) : 0);
    out.push({key:lv + "|" + k, kind:"c", lv, idxs, t:t("sy_finale"), k:"c", b:"", ch, pos:len, of:len + 1, done:stars > 0, stars});
    at += len;
  });
  out.forEach((s, n) => { s.n = n + 1; });
  const cur = out.findIndex(s => !s.done);
  out.forEach((s, n) => { s.cur = n === cur; s.open = cur < 0 || n <= cur || s.done; });
  return out;
}
/* the stage to play: the one asked for, else the next to clear, else (all done) one that can still earn a star */
function syFindStage(code, lv, key, free){
  const all = syStages(code, lv);
  return all.find(s => s.key === key && (s.open || free)) || all.find(s => s.cur) || all.find(s => s.stars < 3) || all[0] || null;
}
const syGames = st => gamesFor({mode:2, target:st.target, native:st.native, level:st.level});

/* ---------- the queue of a stage ---------- */
const SY_MEET = ["Meaning Match", "Quick Pick", "Meaning Check"];
/* what a sentence is asked to do when it comes back; a stage takes one of each */
const SY_USE = {build:["Syntax Scramble", "Order Up"], gap:["Gap Fill", "Cloze Combat"], fix:["Spot the Mistake", "Error Hunter", "Right or Wrong"], write:["Classic Mine"]};
/* A1 B1 A2 …: a sentence never comes twice in a row, and always once easy before it is used */
const SY_ORDERS = ["ABACBDCD", "ABCABDCD", "ABACDBCD", "ABCADBCD"];
function syCan(it, g){
  const T = canon(it[1]), k = T.split(" ").length;
  if(g === "Syntax Scramble" || g === "Order Up") return k >= 3 && k <= 10;
  if(g === "Gap Fill" || g === "Cloze Combat") return !!(it[2] && blank(T, it[2]));
  if(g === "Error Hunter") return !!it[3];
  if(g === "Spot the Mistake" || g === "Right or Wrong") return !!it[3] && !(typeof XL_AUTO_WRONG !== "undefined" && XL_AUTO_WRONG.has(it[3]));
  return true;
}
/* the k items of a lesson met longest ago (or never), the short ones first. met = only sentences the player knows, topped up with new ones when there are too few. */
function syItems(l, k, met){
  const len = it => canon(it[1]).length, first = list => list.sort((a, b) => a.at - b.at || (len(a.it) + a.r * 14) - (len(b.it) + b.r * 14)).slice(0, k);
  const all = l.it.map((it, n) => ({n, it, at:itSeen(it[1]), r:Math.random()})), seen = met ? first(all.filter(x => x.at)) : [];
  return seen.concat(first(all.filter(x => !seen.includes(x)))).slice(0, k).sort((a, b) => len(a.it) - len(b.it));
}
/* own = the four sentences of a lesson stage, as item indexes */
function syBuild(st, sg, games, own){
  const code = LANG_CODE[st.target], list = COURSE[code][sg.lv], has = g => games.includes(g);
  const used = {}; let last = "";
  const take = (it, names) => {
    const ok = shuffle(names.filter(g => has(g) && syCan(it, g)));
    const g = ok.filter(x => x !== last).sort((a, b) => (used[a] || 0) - (used[b] || 0))[0] || "";
    return g;
  };
  const other = (it, g, p) => take(it, p === 1 ? SY_MEET.filter(x => x !== g) : ["Syntax Scramble", "Gap Fill", "Quick Pick", "Meaning Match", "Classic Mine"].filter(x => x !== g)) || g;
  const step = (i, n, p, kinds) => {
    const it = list[i].it[n];
    let g = p === 1 ? take(it, SY_MEET) : "";
    if(p === 2){ for(const k of kinds){ g = take(it, SY_USE[k]); if(g){ kinds.splice(kinds.indexOf(k), 1); break; } } g = g || take(it, [].concat(...Object.values(SY_USE))); }
    g = g || (last === "Quick Pick" ? "Meaning Match" : "Quick Pick");
    const h = other(it, g, p);
    used[g] = (used[g] || 0) + 1; last = g;
    return {i, n, p, g, h};
  };
  const uses = () => shuffle(["build", "gap", "fix"]).concat("write");
  const done = syPathDone(code, sg.lv), earlier = list.map((l, i) => i).filter(i => done.has(list[i].t) && !sg.idxs.includes(i));
  const q = [];
  if(sg.kind === "l"){
    const i = sg.idxs[0], met = {}, kinds = uses();
    const back = earlier.length ? pick(earlier) : -1;
    for(const ch of pick(SY_ORDERS)){
      const n = own["ABCD".indexOf(ch) % own.length], p = met[n] ? 2 : 1;
      met[n] = 1;
      if(q.length === 5 && back >= 0){ const o = syItems(list[back], 3, true); q.push(Object.assign(step(back, pick(o).n, 2, uses()), {b:1})); }
      q.push(step(i, n, p, kinds));
    }
  } else {
    // finale: the chapter's own sentences, two from before it when there is a before
    const picks = [], per = {};
    const old = shuffle(earlier).slice(0, 2);
    const from = Array.from({length:SY_FINAL - old.length}, (_, k) => sg.idxs[k % sg.idxs.length]);
    for(const i of from) per[i] = (per[i] || 0) + 1;
    for(const i of Object.keys(per).map(Number)) for(const x of shuffle(syItems(list[i], per[i] + 1, true)).slice(0, per[i])) picks.push({i, n:x.n});
    for(const i of old) picks.push({i, n:pick(syItems(list[i], 3, true)).n, b:1});
    let kinds = uses();
    shuffle(picks).forEach((x, k) => {
      if(!kinds.length) kinds = uses();
      const s = step(x.i, x.n, k < 2 || k % 4 === 3 ? 1 : 2, kinds);
      if(x.b) s.b = 1;
      q.push(s);
    });
  }
  return q;
}
/* the queue of a run. A save from before 3.8 has none: it gets one for the rounds it had left, beginning with the
   question on screen, and its place in the chapters (an old unit review stands where its first lesson is). */
function syQ(st){
  const s = st.sty, code = LANG_CODE[st.target], list = (COURSE[code] || {})[s.lv] || [];
  if(!Array.isArray(s.q) || !s.q.every(x => x && list[x.i] && list[x.i].it[x.n])){
    const left = Math.max(1, (s.need || s.rounds || 8) - (s.right || 0)), kind = s.kind === "l" ? "l" : "c";
    s.idxs = (s.idxs || []).filter(i => list[i]); if(!s.idxs.length) s.idxs = [0];
    s.own = kind === "l" ? syItems(list[s.idxs[0]], SY_NEW).map(x => x.n) : [];
    s.q = syBuild(st, {kind, lv:s.lv, idxs:s.idxs}, syGames(st), s.own).slice(-left);
    s.need = (s.right || 0) + s.q.length;
    const all = syStages(code, s.lv), sg = all.find(x => x.key === s.key) || all.find(x => x.kind === "c" && x.idxs.includes(s.idxs[0]));
    if(sg) Object.assign(s, {n:sg.n, ch:sg.ch, pos:sg.pos, of:sg.of});
    const pl = st.current && st.current.plan, c = st.current && st.current.challenge, on = c && [c.target, c.answerKey, c.mean];
    const n = pl && on && list[pl.idx] ? list[pl.idx].it.findIndex(it => on.includes(canon(it[0])) || on.includes(canon(it[1]))) : -1;
    if(n >= 0) s.q[0] = {i:pl.idx, n, p:2, g:c.game, h:"Quick Pick"};
  }
  return s.q;
}

/* ---------- engine hooks ---------- */
freshState = wrap("freshState", "story", freshState, orig => function(o){
  const st = orig(o);
  if(o.mode === 16){
    const code = LANG_CODE[st.target], was = o.replayStage && S && S.sty && S.sty.key === o.replayStage ? S.sty : null;
    const free = syFree || !!(was && was.free), sg = syFindStage(code, st.level, o.replayStage || syPick, free);
    syPick = ""; syFree = false;
    if(sg){
      st.level = sg.lv;
      // Try again brings back the same sentences; Play again after a win takes the lesson's next ones
      const keep = was && was.key === sg.key && S.status === "gameover" && was.own;
      const own = sg.kind !== "l" ? [] : keep && keep.length ? keep.slice() : syItems(COURSE[code][sg.lv][sg.idxs[0]], SY_NEW).map(x => x.n);
      st.sty = {key:sg.key, kind:sg.kind, lv:sg.lv, idxs:sg.idxs, t:sg.t, n:sg.n, ch:sg.ch, pos:sg.pos, of:sg.of, asked:0, right:0, own, q:syBuild(st, sg, syGames(st), own)};
      st.sty.need = st.sty.q.length;
      tlPrepare(st, sg, !!o.replayStage, free);
    }
    st.hp = st.maxHp = SY_HEARTS; st.clock = "off";
    st.syllabus = [sg ? sg.t : t("m16n")]; st.done = [false];
  }
  return st;
});
makePlanCore = wrap("makePlanCore", "story", makePlanCore, orig => function(st, rolls, exclude){
  if(st.mode !== 16) return orig(st, rolls, exclude);
  if(st.status !== "playing" || !st.sty) return null;
  const x = syQ(st)[0];
  if(!x) return null;
  return {kind:"sty", idx:x.i, only:x.n, game:x.g === st.lastGame && x.h ? x.h : x.g, redo:!!x.r, back:!!x.b};
});
generate = wrap("generate", "story", generate, orig => function(st, plan){
  if(st.mode !== 16 || !plan || plan.kind !== "sty") return orig(st, plan);
  const m = Object.assign({}, st, {mode:2, level:st.sty.lv, cefr:0});
  m.syllabus = syllabusFor(m); m.done = m.syllabus.map(() => false);
  const res = orig(m, {kind:"syllabus", idx:Math.min(plan.idx, m.syllabus.length - 1), only:plan.only, game:plan.game, boss:false});
  if(res && res.lesson) res.lesson = Object.assign({}, res.lesson, {title:(plan.back ? "🔁 " + t("sy_back") : "🗺️ " + t("sy_stage", {n:st.sty.n})) + " · " + (res.lesson.title || "")});
  return res;
});
applyResult = wrap("applyResult", "story", applyResult, orig => function(st, correct, plan){
  if(st.mode !== 16) return orig(st, correct, plan);
  orig(st, correct, plan && plan.kind === "sty" ? {kind:"sty"} : plan);
  const s = st.sty;
  if(!s || st.status !== "playing") return;
  const q = syQ(st), x = q.shift();
  s.asked++;
  const live = st === S && !(typeof TP !== "undefined" && TP.on);
  // grammar lessons feed Grammar Gym's mastery marks like Practice does
  if(live && x) try{ const c = COURSE[LANG_CODE[st.target]][s.lv][x.i]; if((c.k || "g") === "g") gymRecord(st.target, s.lv, c.t, correct); }catch(e){}
  if(correct) s.right++;
  else {
    if(x) syBack(q, x);
    st.hp--;
    if(st.hp <= 0){ st.status = "gameover"; return; }
  }
  if(!q.length){ st.status = "conquered"; if(live) syClear(st); }
});
/* a missed step comes back after three more questions in its other game, but not right beside another round of the same sentence */
function syBack(q, x){
  const same = k => q[k] && q[k].i === x.i && q[k].n === x.n, spots = [3, 4, 5, 6, 7, 8, 9, 10, 2, 1].filter(k => k <= q.length);
  const at = spots.find(k => !same(k - 1) && !same(k));
  q.splice(at == null ? Math.min(3, q.length) : at, 0, Object.assign({}, x, {g:x.h || x.g, h:x.g, r:1}));
}
/* a cleared stage: the lesson joins the path record, stars = hearts left (best kept) */
function syClear(st){
  const s = st.sty, code = LANG_CODE[st.target], rec = syRec(code, s.lv), stars = Math.max(1, Math.min(3, st.hp)), k = s.key.split("|").slice(1).join("|");
  if(s.kind === "l"){ const p = code + "|" + s.lv, have = syPathDone(code, s.lv); have.add(s.t); profile.path[p] = [...have]; }
  s.first = !rec[k];
  rec[k] = Math.max(rec[k] || 0, stars);
  s.stars = stars;
  tlSeen(st, rec);
  try{ luAward(st, stars); saveProfile(); }catch(e){}
}
progress = wrap("progress", "story", progress, orig => function(){
  if(!S || S.mode !== 16 || !S.sty) return orig();
  const s = S.sty, d = s.need || s.rounds || 1, n = Math.min(s.right || 0, d);
  return {n, d, label:t("sy_round", {n, d})};
});
renderHud = wrap("renderHud", "story", renderHud, orig => function(){
  // an old save gets its queue here, before a turn: runTurn's preview and the real state must find the same one
  if(S && S.mode === 16 && S.sty && S.status === "playing") syQ(S);
  orig();
  if(!S || S.mode !== 16) return;
  const h = $("hudHearts");
  h.hidden = false;
  h.textContent = "❤️".repeat(Math.max(0, S.hp)) + "🖤".repeat(Math.max(0, SY_HEARTS - S.hp));
  h.setAttribute("aria-label", t("hearts", {hp:S.hp}));
  $("hudBadge").textContent = S.level + (S.sty ? " · " + S.sty.n : "");
  if(S.sty) $("hudMode").textContent = uiLabel(S.sty.t);
});
/* the next stage after the one just played, for the end screen (this level, then the next level) */
function syAfter(st){
  const code = LANG_CODE[st.target], all = syStages(code, st.sty.lv), i = all.findIndex(x => x.key === st.sty.key);
  const nx = all.slice(i + 1).find(x => x.open && !x.done) || all.find(x => x.cur && x.key !== st.sty.key) || all.slice(i + 1).find(x => x.open && !all.every(y => y.done));
  if(nx) return {lv:nx.lv, sg:nx};
  if(all.every(x => x.done)){
    const lvs = levelsFor(16, st.target), n = lvs[lvs.indexOf(st.sty.lv) + 1];
    if(n){ const a2 = syStages(code, n); const c = a2.find(x => x.cur) || a2[0]; if(c) return {lv:n, sg:c, newLv:true}; }
  }
  return null;
}
/* start a stage of the course on screen (Next, Sandbox) */
function syStart(o){
  syPick = o.key || ""; syFree = !!o.free;
  Object.assign(setup, {mode:16, level:o.lv, target:o.target || setup.target, native:o.native || setup.native});
  fillLangSelects();
  startNew();
}
showOver = wrap("showOver", "story", showOver, orig => function(){
  orig();
  const old = $("syNextBtn"); if(old) old.remove();
  if(!S || S.mode !== 16 || !S.sty) return;
  const s = S.sty, won = S.status === "conquered";
  $("overTitle").textContent = won ? t("sy_winT") : t("sy_loseT");
  $("overTitle").classList.toggle("win", won);
  $("overEmoji").textContent = won ? "🗺️" : "💀";
  $("overText").innerHTML = `<b>${esc(t("sy_stage", {n:s.n}))}</b> · ${esc(t("sy_over", {t:uiLabel(s.t), r:s.right, a:s.asked}))}` +
    (won ? `<br><span class="sy-stars" aria-label="${s.stars || 1} / 3">${"⭐".repeat(s.stars || 1)}${"☆".repeat(3 - (s.stars || 1))}</span>` : "");
  $("overIsland").hidden = true;
  $("overRestart").hidden = false;
  const nx = won && !(typeof TP !== "undefined" && TP.on) ? syAfter(S) : null;
  if(nx){
    const b = document.createElement("button");
    b.className = "primary"; b.id = "syNextBtn"; b.type = "button";
    b.textContent = nx.newLv ? t("sy_lvDone", {lv:s.lv, n:nx.lv}) : t("sy_nextBtn", {t:uiLabel(nx.sg.t)});
    // a resumed run can belong to a different course than the one the menu has selected
    b.addEventListener("click", () => { try{ Sound.tap(); }catch(e){} syStart({key:nx.sg.key, lv:nx.lv, target:S.target, native:S.native}); });
    $("overRestart").prepend(b);
  }
});
if(window.__PGM_TEST) window.__story = {syStages, syFindStage, syAfter, sySplit, syBuild, syCan, syStart, SY_NEW, SY_FINAL, setPick:(k, free) => { syPick = k; syFree = !!free; }};
