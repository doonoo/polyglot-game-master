/* ===================== Arcade leaderboard (2.31) =====================
   Emmanuel: "I want an arcade leaderboard for game modes." A top 10 per mode on this device,
   with 3-letter initials like an old cabinet. Score = the run's XP (S.xp); the ⏱️ Time Attack
   board (any mode on the Time Attack clock) ranks right answers, XP breaks ties.
   - A run that ends (end screen) is entered at once with the last initials used; if it made the
     board, the end screen shows NEW HIGH SCORE, the rank and a box to change the initials.
   - Endless modes (Practice, Vocab, Numbers…) never reach the end screen, so a run is also
     entered (or its entry raised) whenever the player goes back to the menu. Each run has its own
     id (S.lbId), so one run only ever holds one row.
   - Two players: both scores go on the board under the players' names (first 3 letters).
   - 🏆 chip in the menu top bar opens the boards. Stored in localStorage pgm-lb. */
Object.assign(I18N.en, {lb_title:"High scores", lb_chip:"Scores", lb_new:"NEW HIGH SCORE!", lb_rank:"#{n} on the {mode} board", lb_init:"Your initials", lb_ok:"OK",
  lb_empty:"No scores yet. Play a run to get on the board!", lb_close:"Close", lb_atk:"Time Attack", lb_toast:"🏆 #{n} on the {mode} high scores!", lb_tp:"🏆 High scores: {list}",
  lb_xp:"XP", lb_right:"right", lb_clear:"Clear this board", lb_sure:"Tap again to clear"});
Object.assign(I18N.es, {lb_title:"Récords", lb_chip:"Récords", lb_new:"¡NUEVO RÉCORD!", lb_rank:"N.º {n} en la tabla de {mode}", lb_init:"Tus iniciales", lb_ok:"OK",
  lb_empty:"Aún no hay récords. ¡Juega una partida para entrar en la tabla!", lb_close:"Cerrar", lb_atk:"Contrarreloj", lb_toast:"🏆 ¡N.º {n} en los récords de {mode}!", lb_tp:"🏆 Récords: {list}",
  lb_xp:"XP", lb_right:"aciertos", lb_clear:"Borrar esta tabla", lb_sure:"Toca otra vez para borrar"});

const LB_MAX = 10, LB_KEY = "pgm-lb";
let LB = {b:{}, last:"YOU"};
try{ const v = JSON.parse(localStorage.getItem(LB_KEY) || "null"); if(v && typeof v === "object") LB = Object.assign({b:{}, last:"YOU"}, v); }catch(e){}
if(!LB.b || typeof LB.b !== "object") LB.b = {};
function lbSave(){ try{ localStorage.setItem(LB_KEY, JSON.stringify(LB)); }catch(e){} }
// clean initials: up to 3 letters / digits (any alphabet), upper case
function lbClean(s){ return [...String(s || "").toLocaleUpperCase()].filter(ch => /[\p{L}\p{N}]/u.test(ch)).slice(0, 3).join(""); }
// which board a run belongs to: Practice and Level Select share one; Time Attack has its own
const lbKey = st => st.clock === "attack" ? "atk" : String(st.mode === 2 ? 1 : st.mode);
const lbName = k => k === "atk" ? t("lb_atk") : modeName(+k);
const lbIco = k => k === "atk" ? "⏱️" : ((MODES.find(m => m.id === +k) || {}).ico || "🎮");
const lbScore = (st, k) => k === "atk" ? (st.stats.correct || 0) : (st.xp || 0);
const lbCmp = (a, b) => b.s - a.s || (b.x || 0) - (a.x || 0) || a.d - b.d;
function lbBoard(k){ const b = LB.b[k]; return Array.isArray(b) ? b : (LB.b[k] = []); }
// enter (or raise) a run's row; returns its rank (1-based) or 0 if it isn't on the board
function lbEnter(st, name){
  if(!st || !st.stats || !st.mode) return 0;
  const k = lbKey(st), s = lbScore(st, k);
  if(s <= 0) return 0;
  if(!st.lbId) st.lbId = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const b = lbBoard(k), a = st.stats.answered;
  let row = b.find(r => r.id === st.lbId);
  const data = {s, x:st.xp || 0, c:LANG_CODE[st.target] || "", l:st.mode === 6 ? "" : (st.level || ""), a:a ? Math.round(100 * st.stats.correct / a) : 0, st:st.stats.best || 0, m:st.mode};
  if(row){ if(s < row.s) return b.indexOf(row) + 1; Object.assign(row, data); }
  else { row = Object.assign({id:st.lbId, n:lbClean(name) || LB.last || "YOU", d:Date.now()}, data); b.push(row); }
  b.sort(lbCmp);
  LB.b[k] = b.slice(0, LB_MAX);
  lbSave();
  const i = LB.b[k].indexOf(row);
  return i < 0 ? 0 : i + 1;
}
function lbRename(id, name){
  const n = lbClean(name); if(!n) return;
  for(const k in LB.b) for(const r of LB.b[k]) if(r.id === id) r.n = n;
  LB.last = n; lbSave();
}
const lbOrd = n => n === 1 ? "🥇" : n === 2 ? "🥈" : n === 3 ? "🥉" : n;
function lbTable(k, hi){
  const b = lbBoard(k);
  if(!b.length) return `<p class="note lbempty">${esc(t("lb_empty"))}</p>`;
  const unit = k === "atk" ? "✅" : "⭐";
  return `<ol class="lbtab">${b.map((r, i) => `<li class="${r.id === hi ? "hi" : ""}${i < 3 ? " top" : ""}"><span class="rk">${lbOrd(i + 1)}</span><span class="nm">${esc(r.n)}</span><span class="sc">${unit} ${r.s}</span>` +
    `<small>${esc([r.c.toUpperCase(), r.l, r.a + "%", "🔥" + r.st, k === "atk" ? lbIco(String(r.m === 2 ? 1 : r.m)) : ""].filter(Boolean).join(" · "))}</small></li>`).join("")}</ol>`;
}

(() => {
  const css = document.createElement("style");
  css.textContent = `
.lbtab{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:4px;font-variant-numeric:tabular-nums}
.lbtab li{display:grid;grid-template-columns:2.2em 1fr auto;align-items:center;gap:2px 10px;padding:7px 12px;border-radius:12px;background:var(--bg,rgba(0,0,0,.04));border:2px solid transparent}
.lbtab li.top{background:color-mix(in srgb,var(--sun,#FFC94A) 16%,transparent)}
.lbtab li.hi{border-color:var(--violet,#7C5CFF);animation:lbBlink 1s steps(2) 4}
.lbtab .rk{font-weight:900;text-align:center;font-size:1.05rem}
.lbtab .nm{font-family:ui-monospace,"Courier New",monospace;font-weight:900;font-size:1.2rem;letter-spacing:.18em}
.lbtab .sc{font-weight:900;font-size:1.1rem;text-align:right}
.lbtab small{grid-column:2 / 4;opacity:.7;font-size:.78rem;overflow-wrap:anywhere}
@keyframes lbBlink{50%{border-color:transparent}}
.lbsheet{max-height:86vh;overflow:auto}
.lbtabs{display:flex;gap:6px;margin:4px 0 8px;overflow-x:auto;padding-bottom:4px;scrollbar-width:thin}
.lbtabs .chip{padding:6px 10px;white-space:nowrap;flex:none}
.lbtabs .chip.on{background:var(--violet,#7C5CFF);color:#fff;border-color:transparent}
.lbover{margin:16px auto 0;max-width:520px;text-align:left}
.lbover h3{margin:0;text-align:center;font-size:1.05rem}
.lbnew{text-align:center;margin:0 0 8px}
.lbnew .big8{display:block;font-family:ui-monospace,"Courier New",monospace;font-weight:900;font-size:1.3rem;letter-spacing:.06em;color:var(--violet,#7C5CFF);animation:lbBlink 0.6s steps(2) 6}
.lbinit{display:flex;gap:8px;justify-content:center;align-items:center;margin:8px 0 4px;flex-wrap:wrap}
.lbinit input{width:5.2em;text-align:center;font-family:ui-monospace,"Courier New",monospace;font-weight:900;font-size:1.4rem;letter-spacing:.25em;text-transform:uppercase;padding:6px 4px}
.lbinit button{padding:8px 16px}
.lbtp{margin:10px 0 0;font-size:.9rem;opacity:.85}
@media (prefers-reduced-motion:reduce){.lbtab li.hi,.lbnew .big8{animation:none}}
`;
  document.head.appendChild(css);
  const chip = document.createElement("button");
  chip.type = "button"; chip.className = "chip"; chip.id = "menuLbBtn";
  const bar = document.querySelector(".topbar"), sz = $("menuSizeBtn");
  if(sz) sz.before(chip); else if(bar) bar.appendChild(chip);
  const back = document.createElement("div");
  back.className = "vaback"; back.id = "lbSheet"; back.hidden = true;
  back.innerHTML = `<div class="vasheet lbsheet" role="dialog" aria-modal="true" aria-labelledby="lbTitle"><h2 class="display" id="lbTitle"></h2>
    <div class="lbtabs" id="lbTabs" role="tablist"></div><div id="lbBody"></div>
    <div class="vabtns"><button class="ghost" id="lbClear"></button><button class="primary" id="lbDone"></button></div></div>`;
  document.body.appendChild(back);
})();
let lbCur = null, lbArm = false;
function lbKeys(){ return MODES.filter(m => m.id !== 2 && m.id !== 16).map(m => String(m.id)).concat("atk"); }
function lbChipText(){ const c = $("menuLbBtn"); if(c){ c.textContent = "🏆 " + t("lb_chip"); c.setAttribute("aria-label", t("lb_title")); } }
function lbRender(){
  const keys = lbKeys();
  if(!keys.includes(lbCur)) lbCur = keys.find(k => lbBoard(k).length) || keys[0];
  $("lbTitle").textContent = "🏆 " + t("lb_title");
  $("lbTabs").innerHTML = keys.map(k => `<button type="button" role="tab" class="chip ${k === lbCur ? "on" : ""}" data-lbk="${k}" aria-selected="${k === lbCur}">${lbIco(k)} ${esc(lbName(k))}</button>`).join("");
  $("lbBody").innerHTML = `<h3 style="margin:4px 0 0">${lbIco(lbCur)} ${esc(lbName(lbCur))}</h3>` + lbTable(lbCur);
  $("lbClear").textContent = lbArm ? "⚠️ " + t("lb_sure") : "🗑️ " + t("lb_clear");
  $("lbClear").hidden = !lbBoard(lbCur).length;
  $("lbDone").textContent = t("lb_close");
}
function lbOpen(k){ if(k) lbCur = k; else if(S && S.mode) lbCur = lbKey(S); lbArm = false; lbRender(); $("lbSheet").hidden = false; try{ $("lbDone").focus({preventScroll:true}); }catch(e){} }
function lbClose(){ $("lbSheet").hidden = true; try{ $("menuLbBtn").focus({preventScroll:true}); }catch(e){} }
document.addEventListener("click", e => {
  if(e.target.closest("#menuLbBtn")){ Sound.tap(); lbOpen(); return; }
  const tb = e.target.closest("[data-lbk]");
  if(tb){ Sound.tap(); lbCur = tb.dataset.lbk; lbArm = false; lbRender(); return; }
  if(e.target.closest("#lbClear")){ Sound.tap(); if(lbArm){ LB.b[lbCur] = []; lbSave(); lbArm = false; } else { lbArm = true; setTimeout(() => { if(lbArm){ lbArm = false; if(!$("lbSheet").hidden) lbRender(); } }, 2500); } lbRender(); return; }
  if(e.target.closest("#lbDone") || e.target.id === "lbSheet"){ Sound.tap(); lbClose(); return; }
  if(e.target.closest("#lbInitOk")){ lbInitSave(); }
});
document.addEventListener("keydown", e => {
  if(e.key === "Escape" && !$("lbSheet").hidden){ lbClose(); return; }
  if(e.key === "Enter" && e.target && e.target.id === "lbInit"){ e.preventDefault(); lbInitSave(); }
});
function lbInitSave(){
  const inp = $("lbInit"); if(!inp || !S || !S.lbId) return;
  const n = lbClean(inp.value); if(!n) return;
  lbRename(S.lbId, n); inp.value = n;
  try{ Sound.select(); }catch(e){}
  const box = $("lbOver"); if(box) box.querySelector(".lbwrap").innerHTML = lbTable(lbKey(S), S.lbId);
}

// every run gets its own id at the start, so it is in the save before the board ever sees it
freshState = wrap("freshState", "arcade", freshState, orig => function(){ const st = orig.apply(this, arguments); if(st) st.lbId = Date.now().toString(36) + Math.random().toString(36).slice(2, 7); return st; });
/* ---------- end screen: enter the run, show the board ---------- */
showOver = wrap("showOver", "arcade", showOver, orig => function(){
  const r = orig.apply(this, arguments);
  const old = $("lbOver"); if(old) old.remove();
  if(!S || S.mode === 16 || (typeof TP !== "undefined" && TP.on)) return r;   // a story stage is not an arcade run
  const k = lbKey(S), had = !!(S.lbId && lbBoard(k).some(x => x.id === S.lbId));
  const rank = lbEnter(S);
  if(!rank) return r;
  const row = lbBoard(k)[rank - 1];
  const box = document.createElement("section");
  box.id = "lbOver"; box.className = "lbover";
  box.innerHTML = `<div class="lbnew"><span class="big8">🏆 ${esc(t("lb_new"))}</span><b>${esc(t("lb_rank", {n:rank, mode:lbName(k)}))}</b></div>
    <div class="lbinit"><label for="lbInit" class="note" style="margin:0">${esc(t("lb_init"))}</label><input id="lbInit" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(row.n)}"><button type="button" class="ghost" id="lbInitOk">${esc(t("lb_ok"))}</button></div>
    <div class="lbwrap">${lbTable(k, S.lbId)}</div>`;
  const anchor = $("overRestart");
  anchor.parentNode.insertBefore(box, anchor);
  if(!had && !S.lbCheer){ S.lbCheer = true; setTimeout(() => { try{ Sound.badge(); }catch(e){} }, 900); }
  return r;
});
/* ---------- back to the menu: endless runs get on the board too ---------- */
showMenu = wrap("showMenu", "arcade", showMenu, orig => function(){
  const r = orig.apply(this, arguments);
  lbChipText();
  if(S && S.mode !== 16 && S.status === "playing" && S.stats && S.stats.answered && !(typeof TP !== "undefined" && TP.on)){
    const k = lbKey(S), before = S.lbId ? lbBoard(k).findIndex(x => x.id === S.lbId) + 1 : 0;
    const rank = lbEnter(S);
    if(rank && (!before || rank < before)){ toast(t("lb_toast", {n:rank, mode:lbName(k)}), "badge"); }
  }
  return r;
});
/* ---------- two players: both names go on the board ---------- */
tpResults = wrap("tpResults", "arcade", tpResults, orig => function(){
  const r = orig.apply(this, arguments);
  try{
    const got = TP.states.map((st, i) => { const rank = st.mode === 16 ? 0 : lbEnter(st, TP.names[i]); return rank ? `${TP.names[i]} #${rank}` : ""; }).filter(Boolean);
    const inn = $("tpRes") && $("tpRes").querySelector(".in");
    if(got.length && inn){ const p = document.createElement("p"); p.className = "lbtp"; p.textContent = t("lb_tp", {list:got.join(" · ")}); inn.querySelector(".btns").before(p); }
  }catch(e){}
  return r;
});
applyI18n = wrap("applyI18n", "arcade", applyI18n, orig => function(){ const r = orig.apply(this, arguments); try{ lbChipText(); if(!$("lbSheet").hidden) lbRender(); }catch(e){} return r; });
lbChipText();
if(window.__PGM_TEST) window.__lb = {lbEnter, lbRename, lbBoard, lbKey, lbOpen, lbClose, lbClean, get LB(){ return LB; }};
