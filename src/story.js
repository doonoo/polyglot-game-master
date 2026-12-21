/* ===================== Story Mode (mode 16, 3.1) =====================
   The lesson path as its own mode (Emmanuel: the path card and its long sheet were "too much on one page",
   and its nodes had nothing of their own; they only sent you to Practice).
   A level's lessons, in path order (cefrOrder), are stages; every 6 lessons end with a Unit review stage.
   A lesson stage = 8 rounds on that lesson (3.2: a 📖 Read & listen first card from input.js before round 1;
   two easy tap rounds first, picked from SY_EASY; from round 4 up to 2 "Callback" rounds (plan.back) from
   lessons of the level cleared before; then the usual mini-games),
   a unit review = 10 rounds mixing the unit's lessons. 3 hearts; misses come back later in the stage.
   Clear a stage to unlock the next; stars = hearts left. The menu shows one unit at a time.
   Progress is shared with the old path record: a cleared lesson goes into profile.path["<code>|<lv>"]
   (Practice still adds its mastered lessons there too), unit reviews and stars live in profile.sty.
   Id 16, not 13: 13–15 were the battle modes removed in 2.27, and an old save could still say 13. */
// right after Practice in the list: it is the course's main road
MODES.splice(Math.max(0, MODES.findIndex(m => m.id === 1)) + 1, 0, {id:16, name:"Story Mode", ico:"🗺️", color:"#C9B8FF", desc:"Play through the course stage by stage."});
if(typeof XL_MODES !== "undefined" && !XL_MODES.includes(16)) XL_MODES.push(16);
Object.assign(I18N.en, {
  m16n:"Story Mode", m16d:"Play the course stage by stage: one lesson per stage, a review at the end of every unit. Clear a stage to unlock the next.",
  sy_unit:"Unit {n}", sy_review:"Unit {n} review", sy_reviewSub:"Mix of the unit's lessons", sy_stage:"Stage {n}",
  sy_round:"Round {n}/{d}", sy_locked:"Locked", sy_next:"Up next", sy_done:"Cleared",
  sy_count:"{d}/{n} stages cleared", sy_play:"Play stage {n}", sy_how:"Pick a stage, then press Start. 3 hearts per stage; a miss comes back later.",
  sy_winT:"Stage clear!", sy_loseT:"Out of hearts", sy_over:"{t} · {r} of {a} right", sy_nextBtn:"Next: {t} ▶", sy_lvDone:"{lv} complete! On to {n}.",
  sy_back:"Callback", sy_allDone:"Every stage of {lv} cleared. Replay any stage for more stars.", sy_retry:"Try again"
});
Object.assign(I18N.es, {
  m16n:"Modo historia", m16d:"Recorre el curso etapa por etapa: una lección por etapa y un repaso al final de cada unidad. Supera una etapa para desbloquear la siguiente.",
  sy_unit:"Unidad {n}", sy_review:"Repaso de la unidad {n}", sy_reviewSub:"Mezcla de las lecciones de la unidad", sy_stage:"Etapa {n}",
  sy_round:"Ronda {n}/{d}", sy_locked:"Bloqueada", sy_next:"La siguiente", sy_done:"Superada",
  sy_count:"{d}/{n} etapas superadas", sy_play:"Jugar etapa {n}", sy_how:"Elige una etapa y pulsa Empezar. 3 corazones por etapa; los fallos vuelven más tarde.",
  sy_winT:"¡Etapa superada!", sy_loseT:"Sin corazones", sy_over:"{t} · {r} de {a} bien", sy_nextBtn:"Siguiente: {t} ▶", sy_lvDone:"¡{lv} completado! Ahora {n}.",
  sy_back:"Repaso rápido", sy_allDone:"Todas las etapas de {lv} superadas. Repite cualquiera para ganar más estrellas.", sy_retry:"Reintentar"
});
const SY_HEARTS = 3, SY_UNIT = 6, SY_ROUNDS = {l:8, u:10};
const SY_SKIP = new Set(["Match Madness", "Odd One Out", "Word Duel"]);
const SY_ICO = {g:"📐", t:"🧭", f:"💬"};
profile.sty = {};
let syPick = "";        // the stage key picked in the menu ("" = the next one to clear)
let syUnitView = -1;    // the unit shown in the menu (-1 = the unit of the picked stage)

const syRec = (code, lv) => { if(!profile.sty || typeof profile.sty !== "object") profile.sty = {}; return profile.sty[code + "|" + lv] || (profile.sty[code + "|" + lv] = {}); };
const syPathDone = (code, lv) => new Set(Array.isArray((profile.path || {})[code + "|" + lv]) ? profile.path[code + "|" + lv] : []);
/* the stages of a course level: lessons in path order, a review after every SY_UNIT of them */
function syStages(code, lv){
  const list = (COURSE[code] || {})[lv]; if(!list || !list.length) return [];
  const order = typeof cefrOrder === "function" ? cefrOrder(code, lv) : list.map((_, i) => i);
  const done = syPathDone(code, lv), rec = (profile.sty || {})[code + "|" + lv] || {};
  const out = [];
  for(let u = 0; u * SY_UNIT < order.length; u++){
    const chunk = order.slice(u * SY_UNIT, u * SY_UNIT + SY_UNIT);
    for(const i of chunk){ const l = list[i]; out.push({key:lv + "|" + l.t, kind:"l", lv, idxs:[i], t:l.t, k:l.k || "g", b:l.b || "", unit:u, done:done.has(l.t), stars:rec[l.t] || 0}); }
    if(chunk.length >= 2){ const k = "#u" + (u + 1); out.push({key:lv + "|" + k, kind:"u", lv, idxs:chunk.slice(), t:t("sy_review", {n:u + 1}), k:"u", b:"", unit:u, done:!!rec[k], stars:rec[k] || 0}); }
  }
  out.forEach((s, n) => { s.n = n + 1; });
  const cur = out.findIndex(s => !s.done);
  out.forEach((s, n) => { s.cur = n === cur; s.open = cur < 0 || n <= cur; });
  return out;
}
function syFindStage(code, lv, key){
  const all = syStages(code, lv);
  return all.find(s => s.key === key && s.open) || all.find(s => s.cur) || all[all.length - 1] || null;
}
const SY_EASY = ["Meaning Match", "Quick Pick", "Meaning Check", "Right or Wrong"];
/* lessons of the stage's level cleared before (path record), other than this stage's own */
function syEarlier(st){
  const s = st.sty, code = LANG_CODE[st.target], list = (COURSE[code] || {})[s.lv] || [], done = syPathDone(code, s.lv);
  return list.map((l, i) => i).filter(i => done.has(list[i].t) && !s.idxs.includes(i));
}
const syGames = st => gamesFor({mode:2, target:st.target, native:st.native, level:st.level}).filter(g => !SY_SKIP.has(g));

/* ---------- engine hooks ---------- */
freshState = wrap("freshState", "story", freshState, orig => function(o){
  const st = orig(o);
  if(o.mode === 16){
    const code = LANG_CODE[st.target], sg = syFindStage(code, st.level, o.replayStage || syPick);
    if(sg){
      st.sty = {key:sg.key, kind:sg.kind, lv:sg.lv, idxs:sg.idxs, t:sg.t, n:sg.n, rounds:SY_ROUNDS[sg.kind], asked:0, right:0, redo:[], per:{}};
      st.level = sg.lv;
      syPick = sg.key;   // Play again replays this stage
    }
    st.hp = st.maxHp = SY_HEARTS; st.clock = "off";
    st.syllabus = [sg ? sg.t : t("m16n")]; st.done = [false];
  }
  return st;
});
makePlanCore = wrap("makePlanCore", "story", makePlanCore, orig => function(st, rolls, exclude){
  if(st.mode !== 16) return orig(st, rolls, exclude);
  if(st.status !== "playing" || !st.sty) return null;
  const s = st.sty, games = syGames(st), avoid = games.filter(x => x !== st.lastGame), pool = avoid.length ? avoid : games;
  let game = pool[Math.floor(rolls.g * pool.length)];
  // a new lesson starts gently with two of the easy tap games (3.2: which two, and in what order, varies)
  if(s.kind === "l" && s.asked < 2){
    const easy = SY_EASY.filter(g => games.includes(g) && g !== st.lastGame);
    if(easy.length) game = easy[Math.floor(((rolls.g * 17) % 1) * easy.length)];
  }
  const redo = (s.redo || []).filter(i => !(exclude && exclude.idx === i));
  if(redo.length && s.asked >= 2 && (rolls.r < 0.4 || s.rounds - s.asked <= redo.length)) return {kind:"sty", idx:redo[Math.floor(rolls.s * redo.length)], game, redo:true};
  // 3.2: a lesson stage now and then calls back an earlier lesson of the level (up to 2 per stage), so old
  // material keeps coming back in a new mix instead of each stage being the same closed set
  if(s.kind === "l" && s.asked >= 3 && (s.back || 0) < 2 && s.rounds - s.asked > 1 && ((rolls.r * 41) % 1) < 0.3){
    const prev = syEarlier(st);
    if(prev.length) return {kind:"sty", idx:prev[Math.floor(((rolls.s * 23) % 1) * prev.length)], game, back:true};
  }
  const n = i => s.per[i] || 0, low = Math.min(...s.idxs.map(n)), least = s.idxs.filter(i => n(i) === low);
  return {kind:"sty", idx:least[Math.floor(rolls.s * least.length)], game};
});
generate = wrap("generate", "story", generate, orig => function(st, plan){
  if(st.mode !== 16 || !plan || plan.kind !== "sty") return orig(st, plan);
  const m = Object.assign({}, st, {mode:2, level:st.sty.lv, cefr:0});
  m.syllabus = syllabusFor(m); m.done = m.syllabus.map(() => false);
  const idx = Math.min(plan.idx, m.syllabus.length - 1);
  let res = orig(m, {kind:"syllabus", idx, game:plan.game, boss:false});
  const others = shuffle(syGames(st).filter(g => g !== plan.game));
  for(let k = 0; k < others.length && res && res.challenge && SY_SKIP.has(res.challenge.game); k++) res = orig(m, {kind:"syllabus", idx, game:others[k], boss:false});
  if(res && res.lesson) res.lesson = Object.assign({}, res.lesson, {title:(plan.back ? "🔁 " + t("sy_back") : "🗺️ " + t("sy_stage", {n:st.sty.n})) + " · " + (res.lesson.title || "")});
  return res;
});
applyResult = wrap("applyResult", "story", applyResult, orig => function(st, correct, plan){
  if(st.mode !== 16) return orig(st, correct, plan);
  orig(st, correct, plan && plan.kind === "sty" ? {kind:"sty"} : plan);
  const s = st.sty;
  if(!s || st.status !== "playing") return;
  s.asked++;
  if(plan && plan.kind === "sty" && !plan.back) s.per[plan.idx] = (s.per[plan.idx] || 0) + 1;
  if(plan && plan.back) s.back = (s.back || 0) + 1;
  const live = st === S && !(typeof TP !== "undefined" && TP.on);
  // grammar lessons feed Grammar Gym's mastery marks like Practice does
  if(live && plan && plan.kind === "sty") try{ const L = COURSE[LANG_CODE[st.target]][s.lv] || [], c = L[plan.idx]; if(c && (c.k || "g") === "g") gymRecord(st.target, s.lv, c.t, correct); }catch(e){}
  if(correct){ s.right++; if(plan && plan.redo) s.redo = s.redo.filter(i => i !== plan.idx); }
  else {
    if(plan && plan.kind === "sty" && !plan.back && !s.redo.includes(plan.idx)) s.redo.push(plan.idx);
    st.hp--;
    if(st.hp <= 0){ st.status = "gameover"; return; }
  }
  if(s.asked >= s.rounds){ st.status = "conquered"; if(live) syClear(st); }
});
/* a cleared stage: the lesson joins the path record, stars = hearts left (best kept) */
function syClear(st){
  const s = st.sty, code = LANG_CODE[st.target], rec = syRec(code, s.lv), stars = Math.max(1, Math.min(3, st.hp));
  if(s.kind === "l"){
    const k = code + "|" + s.lv, have = new Set(Array.isArray(profile.path[k]) ? profile.path[k] : []);
    have.add(s.t); profile.path[k] = [...have];
    rec[s.t] = Math.max(rec[s.t] || 0, stars);
  } else { const uk = s.key.split("|").slice(1).join("|"); rec[uk] = Math.max(rec[uk] || 0, stars); }
  s.stars = stars;
  syPick = ""; syUnitView = -1;   // the menu moves on to the next stage
  try{ saveProfile(); }catch(e){}
}
progress = wrap("progress", "story", progress, orig => function(){
  if(!S || S.mode !== 16 || !S.sty) return orig();
  // stats.answered, not sty.asked: levelup's applyResult layer (inside this one) reads progress for its chapters
  const s = S.sty, n = Math.min(S.stats.answered, s.rounds);
  return {n, d:s.rounds, label:t("sy_round", {n:Math.min(n + 1, s.rounds), d:s.rounds})};
});
renderHud = wrap("renderHud", "story", renderHud, orig => function(){
  orig();
  if(!S || S.mode !== 16) return;
  const h = $("hudHearts");
  h.hidden = false;
  h.textContent = "❤️".repeat(Math.max(0, S.hp)) + "🖤".repeat(Math.max(0, SY_HEARTS - S.hp));
  h.setAttribute("aria-label", t("hearts", {hp:S.hp}));
  $("hudBadge").textContent = "🗺️ " + S.level + (S.sty ? " · " + S.sty.n : "");
});
/* the next stage after the one just played, for the end screen (this level, then the next level) */
function syAfter(st){
  const code = LANG_CODE[st.target], all = syStages(code, st.sty.lv), i = all.findIndex(x => x.key === st.sty.key);
  const nx = all.slice(i + 1).find(x => x.open) || all.find(x => x.cur && x.key !== st.sty.key);
  if(nx) return {lv:nx.lv, sg:nx};
  if(all.every(x => x.done)){
    const lvs = levelsFor(16, st.target), n = lvs[lvs.indexOf(st.sty.lv) + 1];
    if(n){ const a2 = syStages(code, n); const c = a2.find(x => x.cur) || a2[0]; if(c) return {lv:n, sg:c, newLv:true}; }
  }
  return null;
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
    b.className = "primary"; b.id = "syNextBtn"; b.style.marginTop = "8px"; b.style.width = "100%";
    b.textContent = nx.newLv ? t("sy_lvDone", {lv:s.lv, n:nx.lv}) : t("sy_nextBtn", {t:uiLabel(nx.sg.t)});
    b.addEventListener("click", () => {
      syPick = nx.sg.key; syUnitView = -1;
      // A resumed run can belong to a different course than the currently selected one.
      Object.assign(setup, {mode:16, level:nx.lv, target:S.target, native:S.native});
      fillLangSelects();
      try{ Sound.tap(); }catch(e){}
      startNew();
    });
    $("overRestart").prepend(b);
  }
});

/* ---------- the menu: one unit of stages at a time ---------- */
(() => {
  const css = document.createElement("style");
  css.textContent = `
#syBox{margin-top:10px}
#syBox[hidden]{display:none}
.sy-units{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 10px}
.sy-units .chip.dn{border-color:#F6C443}
.sy-list{display:flex;flex-direction:column;gap:8px}
.sy-st{display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;border-radius:16px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;text-align:left;cursor:pointer}
.sy-st[aria-pressed="true"]{border-color:var(--violet,#5B3FD9);box-shadow:0 0 0 3px rgba(91,63,217,.18)}
.sy-st:disabled{opacity:.55;cursor:not-allowed}
.sy-st .sy-i{flex:none;width:2.6rem;height:2.6rem;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.15rem;background:var(--line);color:var(--muted);box-shadow:inset 0 -4px 0 rgba(0,0,0,.12)}
.sy-st.d .sy-i{background:#F6C443;color:#5A3B00}
.sy-st.c .sy-i{background:var(--violet,#5B3FD9);color:#fff}
.sy-st.u .sy-i{border-radius:12px}
.sy-st .sy-t{flex:1;min-width:0}
.sy-st .sy-t b{display:block;overflow-wrap:anywhere;line-height:1.3}
.sy-st .sy-t small{display:block;color:var(--muted);font-weight:600}
.sy-st .sy-s{flex:none;font-size:.85rem;letter-spacing:-1px}
.sy-tip{margin:8px 0 0;padding:10px 12px;border-radius:12px;background:var(--field,#F1EEFB);line-height:1.45;overflow-wrap:anywhere}
.sy-stars{font-size:1.6rem;letter-spacing:2px}
`;
  document.head.appendChild(css);
})();
const syStarTxt = n => n ? "⭐".repeat(n) + "☆".repeat(3 - n) : "";
function syMenu(){
  let box = $("syBox");
  if(setup.mode !== 16){ if(box) box.hidden = true; return; }
  if($("clockGroup")) $("clockGroup").hidden = true;
  if(!box){
    box = document.createElement("div"); box.id = "syBox";
    $("levelGroup").appendChild(box);
    box.addEventListener("click", e => {
      const u = e.target.closest("[data-syu]"); if(u){ syUnitView = +u.dataset.syu; try{ Sound.tap(); }catch(err){} syMenu(); return; }
      const b = e.target.closest("[data-syk]"); if(b && !b.disabled){ syPick = b.dataset.syk; try{ Sound.tap(); }catch(err){} syMenu(); }
    });
  }
  box.hidden = false;
  $("levelNote").textContent = "";
  const code = LANG_CODE[setup.target], all = syStages(code, setup.level);
  if(!all.length){ box.innerHTML = ""; return; }
  const pick = all.find(s => s.key === syPick && s.open) || all.find(s => s.cur) || all[all.length - 1];
  const units = [...new Set(all.map(s => s.unit))];
  const uv = units.includes(syUnitView) ? syUnitView : pick.unit;
  const done = all.filter(s => s.done).length;
  let html = `<p class="note"><b>${esc(t("sy_count", {d:done, n:all.length}))}</b> · ${esc(done === all.length ? t("sy_allDone", {lv:setup.level}) : t("sy_how"))}</p>`;
  html += `<div class="sy-units" role="tablist">` + units.map(u => {
    const us = all.filter(s => s.unit === u), ud = us.every(s => s.done);
    return `<button type="button" class="chip ${u === uv ? "on" : ""} ${ud ? "dn" : ""}" data-syu="${u}" aria-pressed="${u === uv}">${ud ? "✓ " : ""}${esc(t("sy_unit", {n:u + 1}))}</button>`;
  }).join("") + `</div><div class="sy-list">`;
  for(const s of all.filter(x => x.unit === uv)){
    const cls = (s.done ? "d" : s.cur ? "c" : "") + (s.kind === "u" ? " u" : "");
    const ico = !s.open ? "🔒" : s.done ? "✓" : s.kind === "u" ? "🏁" : SY_ICO[s.k] || "📐";
    const sub = s.kind === "u" ? t("sy_reviewSub") : t("pa_strand_" + s.k);
    const st = !s.open ? t("sy_locked") : s.done ? t("sy_done") : s.cur ? t("sy_next") : "";
    html += `<button type="button" class="sy-st ${cls}" data-syk="${esc(s.key)}" aria-pressed="${s === pick}" ${s.open ? "" : "disabled"}>` +
      `<span class="sy-i" aria-hidden="true">${ico}</span><span class="sy-t"><b>${esc(uiLabel(s.t))}</b><small>${esc(t("sy_stage", {n:s.n}))} · ${esc(sub)}${st ? " · " + esc(st) : ""}</small></span>` +
      `<span class="sy-s">${syStarTxt(s.stars)}</span></button>`;
  }
  html += `</div>`;
  if(pick.unit === uv && pick.b) html += `<p class="sy-tip">${esc(String(pick.b).split(/\n/)[0]).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>`;
  box.innerHTML = html;
}
renderMenu = wrap("renderMenu", "story", renderMenu, orig => function(){ const r = orig.apply(this, arguments); try{ syMenu(); }catch(e){} return r; });
if(window.__PGM_TEST) window.__story = {syStages, syFindStage, syAfter, setPick:k => { syPick = k; syUnitView = -1; }, SY_ROUNDS};
