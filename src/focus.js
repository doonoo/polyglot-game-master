/* ===================== Focus: a clear start, calm play, fewer knobs up front (2.33) =====================
   From two Reddit readers: the menu was distracting (animations, chests, coins) and it wasn't clear where to begin.
   - #goCard: one Start / Continue button right under the title. It starts what the menu is set to, or resumes the run.
   - Focus mode (localStorage pgm-focus = "on", html.pgm-focus): no motion, no music, no coins / chest / quests /
     now-playing tag / confetti, and no reward pop-ups (XP, combo, loot, badge toasts and the chapter / level-up
     banners). Coins, stars and stickers are still counted quietly, so turning it off later loses nothing.
     Toggles: 🧘 chip in the menu top bar, a switch in the first-run sheet, a row in the in-game 🎛️ panel.
   - #optMore: Clock, Answer mode and Players fold into "More options" with a one-line summary of the current values.
   - Guided first exercise: a brand-new player's first three Practice turns go Meaning Match → Quick Pick →
     Classic Mine (understand, recognise, then write), each with a one-line coach (#gdCoach). Flag pgm-guided.
   - Leo's Den says what coins are for (looks only; they never lock lessons) and points to Focus mode.
   Off under __PGM_TEST unless __FOCUS_FORCE (guide: __GUIDE_FORCE). */
Object.assign(I18N.en, {
  fo_chip:"Focus", fo_on:"Focus mode on", fo_title:"Focus mode", fo_sub:"No music, motion, coins or pop-ups",
  fo_fr:"🧘 Focus mode: no music, motion, coins or pop-ups. Change it any time with 🧘 in the menu.",
  go_start:"Start", go_first:"Start your first lesson", go_cont:"Continue", go_change:"Change mode or level ↓",
  go_new:"About 5 minutes · a short rule, then quick practice",
  om_title:"More options", om_tp1:"1 player", om_tp2:"2 players", om_type:"Type answers", om_mc:"Multiple choice",
  gd_1:"Step 1 of 3 · Read the short rule, then pick what the sentence means.",
  gd_2:"Step 2 of 3 · Now the other way round: pick the sentence that says this.",
  gd_3:"Step 3 of 3 · Now write it yourself. Mistakes are fine: you'll see the fix and why.",
  gd_4:"That's how every lesson works: a short rule, then practice. Anything you miss comes back later.",
  gd_x:"Step {n} of 3 · Answer the question below. Mistakes are fine: you'll see the fix and why.",
  gd_top:"👋 Read the short rule and words first. Your question comes after them.", gd_jump:"Go to my question ↓",
  fo_den:"Coins and stickers are only for fun: they dress up Leo and change the background. They never lock or unlock lessons. Prefer a quiet screen? Turn on 🧘 Focus mode in the menu."
});
Object.assign(I18N.es, {
  fo_chip:"Concentración", fo_on:"Modo concentración activado", fo_title:"Modo concentración", fo_sub:"Sin música, animaciones, monedas ni avisos",
  fo_fr:"🧘 Modo concentración: sin música, animaciones, monedas ni avisos. Cámbialo cuando quieras con 🧘 en el menú.",
  go_start:"Empezar", go_first:"Empieza tu primera lección", go_cont:"Continuar", go_change:"Cambiar modo o nivel ↓",
  go_new:"Unos 5 minutos · una regla breve y luego práctica rápida",
  om_title:"Más opciones", om_tp1:"1 jugador", om_tp2:"2 jugadores", om_type:"Escribir", om_mc:"Opción múltiple",
  gd_1:"Paso 1 de 3 · Lee la regla breve y elige lo que significa la frase.",
  gd_2:"Paso 2 de 3 · Ahora al revés: elige la frase que dice esto.",
  gd_3:"Paso 3 de 3 · Ahora escríbela tú. Equivocarse está bien: verás la corrección y el porqué.",
  gd_4:"Así funciona cada lección: una regla breve y luego práctica. Lo que falles volverá más tarde.",
  gd_x:"Paso {n} de 3 · Responde la pregunta de abajo. Equivocarse está bien: verás la corrección y el porqué.",
  gd_top:"👋 Lee primero la regla breve y las palabras. Tu pregunta viene después.", gd_jump:"Ir a mi pregunta ↓",
  fo_den:"Las monedas y pegatinas son solo para divertirse: visten a Leo y cambian el fondo. Nunca bloquean ni desbloquean lecciones. ¿Prefieres una pantalla tranquila? Activa 🧘 Modo concentración en el menú."
});
const FO_KEY = "pgm-focus", FO_MUS = "pgm-focus-music", GD_KEY = "pgm-guided", OM_KEY = "pgm-opts";
const foGet = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } };
const foPut = (k, v) => { try{ if(v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); }catch(e){} };
let focusOn = foGet(FO_KEY) === "on";
(() => {
  const css = document.createElement("style");
  css.textContent = `
#goCard{margin:0 0 18px}
#goCard .go-sub{display:block;font-weight:500}
#goChange{display:block;margin:-10px 0 18px auto;background:none;border:0;color:var(--muted);font:inherit;font-size:.9rem;text-decoration:underline;cursor:pointer;padding:6px 2px;min-height:40px}
#menu.go-on #continueBtn{display:none!important}
#focusChip[aria-pressed="true"]{background:var(--sea-soft);border-color:var(--sea);font-weight:700}
#optMore{margin:0 0 16px;border:1px solid var(--line);border-radius:16px;background:var(--card);padding:0 14px}
#optMore>summary{position:relative;cursor:pointer;padding:14px 28px 14px 0;font-weight:700;list-style:none;display:flex;gap:8px;align-items:baseline;flex-wrap:wrap;min-height:48px;box-sizing:border-box}
#optMore>summary::-webkit-details-marker{display:none}
#optMore>summary::after{content:"▾";position:absolute;right:2px;top:14px}
#optMore[open]>summary::after{content:"▴"}
#optMore>summary small{font-weight:500;color:var(--muted);flex-basis:100%}
#optMore[open]{padding-bottom:6px}
#optMore .group{margin-top:4px}
.gdcoach{border:2px solid var(--violet,#5B3FD9);border-left-width:6px;border-radius:14px;background:var(--card);padding:10px 14px;margin:0 0 12px;font-weight:700;line-height:1.4}
#gdTop button{display:block;margin:8px 0 0;min-height:44px;padding:8px 14px;border-radius:12px;border:2px solid var(--violet,#5B3FD9);background:var(--violet,#5B3FD9);color:#fff;font:inherit;font-weight:700;cursor:pointer}
.gdcoach.done{border-color:var(--sea,#2BB7D4)}
.fodnote{margin:8px 0 12px;padding:10px 12px;border-radius:12px;background:var(--field,#F1EEFB);font-size:.92rem;line-height:1.45}
.frfocus{display:flex;gap:10px;align-items:flex-start;margin:12px 0 4px;font-size:.95rem;line-height:1.4;cursor:pointer}
.frfocus input{width:22px;height:22px;flex:none;margin-top:1px}
html.pgm-focus #fnChest,html.pgm-focus .fn-coins,html.pgm-focus #fnBg,html.pgm-focus .jx-np,html.pgm-focus #fx,
html.pgm-focus #luBan,html.pgm-focus #questCard,html.pgm-focus .hero .glyphs,html.pgm-focus .lu-rank{display:none!important}
html.pgm-focus body{background:var(--bg)!important}
html.pgm-focus #challengeCard.fn-fire,html.pgm-focus #challengeCard.fn-blaze{box-shadow:none!important;outline:none!important}
html.pgm-focus .mode .frbadge{animation:none}
`;
  document.head.appendChild(css);
  // Start / Continue, right under the title
  const go = document.createElement("button");
  go.id = "goCard"; go.type = "button"; go.className = "continue";
  go.innerHTML = `<div><b id="goLabel"></b><small class="go-sub" id="goInfo"></small><small class="go-sub" id="goNote"></small></div><span class="go" aria-hidden="true">▶</span>`;
  const hero = document.querySelector("#menu .hero");
  if(hero) hero.after(go); else $("menu").prepend(go);
  const ch = document.createElement("button");
  ch.id = "goChange"; ch.type = "button";
  go.after(ch);
  $("menu").classList.add("go-on");
  go.addEventListener("click", () => {
    try{ Sound.unlock(); }catch(e){}
    if(S && S.status === "playing") $("continueBtn").click(); else $("startBtn").click();
  });
  ch.addEventListener("click", () => { const m = $("modes"); if(m && m.scrollIntoView) m.scrollIntoView({behavior:"smooth", block:"start"}); });
  // Focus chip, first in the top bar
  const chip = document.createElement("button");
  chip.id = "focusChip"; chip.type = "button"; chip.className = "chip";
  const tb = document.querySelector("#menu .topbar");
  if(tb) tb.prepend(chip);
  chip.addEventListener("click", () => { setFocus(!focusOn); if(focusOn) toast("🧘 " + t("fo_on")); });
  // In-game 🎛️ panel row
  const row = document.createElement("label");
  row.className = "srow";
  row.innerHTML = `<span>🧘 <span id="foRowLbl"></span></span><input type="checkbox" class="focusChk">`;
  $("settingsPanel").appendChild(row);
  document.addEventListener("change", e => { if(e.target.classList && e.target.classList.contains("focusChk")) setFocus(e.target.checked); });
  // Clock, answer mode and players fold into More options
  const det = document.createElement("details");
  det.id = "optMore";
  det.innerHTML = `<summary><span>⚙️ <span id="omTitle"></span></span><small id="omSum"></small></summary>`;
  $("startBtn").before(det);
  for(const id of ["clockGroup", "mcBox", "tpBox"]){ const el = $(id); if(el) det.appendChild(el); }
  det.open = foGet(OM_KEY) === "open";
  det.addEventListener("toggle", () => foPut(OM_KEY, det.open ? "open" : null));
})();

/* ---------- Focus mode ---------- */
function setFocus(v, quiet){
  focusOn = !!v;
  if(!quiet) foPut(FO_KEY, focusOn ? "on" : null);
  document.documentElement.classList.toggle("pgm-focus", focusOn);
  // motion: focus forces it off; leaving focus brings back the player's own Animations choice
  const own = foGet("pgm-anim") !== "off";
  animOn = focusOn ? false : own;
  document.body.classList.toggle("noanim", !animOn);
  document.querySelectorAll(".animChk").forEach(x => x.checked = animOn);
  // music: off in focus; turned back on afterwards only if focus was what turned it off
  try{
    if(focusOn && Music.isOn()){ Music.toggle(); foPut(FO_MUS, "1"); }
    else if(!focusOn && foGet(FO_MUS)){ foPut(FO_MUS, null); if(!Music.isOn()) Music.toggle(); }
    renderSoundBtn();
  }catch(e){}
  foPaint();
}
function foPaint(){
  const chip = $("focusChip");
  if(chip){ chip.textContent = "🧘 " + t("fo_chip"); chip.setAttribute("aria-pressed", String(focusOn)); chip.title = t("fo_title") + ": " + t("fo_sub"); }
  const l = $("foRowLbl"); if(l) l.textContent = t("fo_title");
  document.querySelectorAll(".focusChk").forEach(x => x.checked = focusOn);
  const ff = $("frFocusChk"); if(ff) ff.checked = focusOn;
}
// rewards still count, they just don't interrupt
toast = wrap("toast", "focus", toast, orig => function(text, kind){
  if(focusOn && /^(xp|combo|loot|badge)$/.test(kind || "") && $("game") && !$("game").hidden) return;
  return orig.apply(this, arguments);
});
luBanner = wrap("luBanner", "focus", luBanner, orig => function(){
  if(focusOn) return;
  return orig.apply(this, arguments);
});
funShop = wrap("funShop", "focus", funShop, orig => function(){
  const r = orig.apply(this, arguments);
  const sh = $("fnShop");
  if(sh && !sh.querySelector(".fodnote")){
    const n = document.createElement("p"); n.className = "fodnote"; n.textContent = t("fo_den");
    const after = sh.querySelector(".lb-in > .note") || sh.querySelector(".lb-head");
    if(after) after.after(n); else sh.prepend(n);
  }
  return r;
});

/* ---------- Start / Continue ---------- */
function goRender(){
  const go = $("goCard"); if(!go) return;
  const playing = S && S.status === "playing";
  const fresh = !playing && !profile.answered;
  $("goLabel").textContent = playing ? t("go_cont") : fresh ? t("go_first") : t("go_start");
  const lv = m => m === 3 ? "A1" : setup.level;
  $("goInfo").textContent = playing
    ? `${modeName(S.mode)} · ${langLabel(S.target)} · ${S.mode === 6 ? (S.island || t("newIsland")) : S.level}`
    : `${modeName(setup.mode === 2 ? 1 : setup.mode)} · ${langLabel(setup.target)} · ${lv(setup.mode)}`;
  $("goNote").textContent = fresh && setup.mode <= 2 ? t("go_new") : "";
  $("goNote").hidden = !$("goNote").textContent;
  go.setAttribute("aria-label", $("goLabel").textContent + ": " + $("goInfo").textContent);
  $("goChange").textContent = t("go_change");
  omRender();
}
function omRender(){
  if(!$("omTitle")) return;
  $("omTitle").textContent = t("om_title");
  const bits = [];
  try{ if(!$("clockGroup").hidden){ const c = CLOCKS.includes(profile.clock) ? profile.clock : "off"; bits.push(CK_ICO[c] + " " + t("ck_" + c)); } }catch(e){}
  try{ bits.push(MCS ? "🔘 " + t("om_mc") : "⌨️ " + t("om_type")); }catch(e){}
  try{ bits.push(TPS.on ? "👥 " + t("om_tp2") : "👤 " + t("om_tp1")); }catch(e){}
  $("omSum").textContent = bits.join(" · ");
}
renderMenu = wrap("renderMenu", "focus", renderMenu, orig => function(){ orig.apply(this, arguments); goRender(); foPaint(); });
refreshContinue = wrap("refreshContinue", "focus", refreshContinue, orig => function(){ orig.apply(this, arguments); goRender(); });

/* ---------- First run: offer Focus mode on the welcome sheet ---------- */
frRender = wrap("frRender", "focus", frRender, orig => function(){
  orig.apply(this, arguments);
  const sh = document.querySelector("#frSheet .frsheet"); if(!sh || $("frFocus")) return;
  const l = document.createElement("label");
  l.className = "frfocus"; l.id = "frFocus";
  l.innerHTML = `<input type="checkbox" id="frFocusChk"><span></span>`;
  l.querySelector("span").textContent = t("fo_fr");
  $("frBtns").before(l);
  $("frFocusChk").checked = focusOn;
  $("frFocusChk").addEventListener("change", e => setFocus(e.target.checked));
});
$("uiSel").addEventListener("change", () => { const l = $("frFocus"); if(l) l.querySelector("span").textContent = t("fo_fr"); });

/* ---------- Guided first exercise ---------- */
const GD_GAMES = ["Meaning Match", "Quick Pick", "Classic Mine"];
// players who already answered before this version never get the guide
if(!foGet(GD_KEY) && (profile.answered || 0) >= 3 && !(window.__PGM_TEST && !window.__GUIDE_FORCE)) foPut(GD_KEY, "done");
let gdRan = false, gdEnd = -1;
function gdLive(st){
  if(window.__PGM_TEST && !window.__GUIDE_FORCE) return false;
  if(foGet(GD_KEY)) return false;
  if(typeof TP !== "undefined" && TP.on) return false;
  return !!st && (st.mode === 1 || st.mode === 2) && (profile.answered || 0) < 3;
}
makePlan = wrap("makePlan", "focus", makePlan, orig => function(st){
  const p = orig.apply(this, arguments);
  if(p && gdLive(st)){
    const n = (st.stats && st.stats.answered) || 0, g = GD_GAMES[n];
    if(g && (gamesFor(st) || []).includes(g)){ p.game = g; p.boss = false; gdRan = true; }
  }
  return p;
});
function gdRender(fresh){
  const card = $("challengeCard"); if(!card) return;
  let c = $("gdCoach"), top = $("gdTop");
  const live = !(window.__PGM_TEST && !window.__GUIDE_FORCE) && !foGet(GD_KEY) && !(typeof TP !== "undefined" && TP.on);
  const at = S && S.stats ? S.stats.answered : -1;
  // the step is the turn number; the coach line matches the game actually dealt (a round that couldn't be made
  // as the planned tap game falls back to another game, so it gets the plain line)
  const g = S && S.current && S.current.challenge && S.current.challenge.game;
  const step = live && gdLive(S) && at >= 0 && at < 3 && S.current ? at + 1 : 0;
  let msg = "";
  if(step) msg = g === GD_GAMES[at] ? t("gd_" + step) : t("gd_x", {n:step});
  else if(gdRan && live && at >= 3){ msg = t("gd_4"); gdEnd = at; foPut(GD_KEY, "done"); }
  else if(gdEnd >= 0 && at === gdEnd) msg = t("gd_4");
  if(!msg){ if(c) c.remove(); if(top) top.remove(); return; }
  if(!c){ c = document.createElement("div"); c.id = "gdCoach"; c.className = "gdcoach"; c.setAttribute("role", "status"); }
  c.className = "gdcoach" + (step ? "" : " done"); c.textContent = msg;
  if(!card.hidden) card.before(c);
  else if(c.parentNode) c.remove();
  // on the very first turn, the rule fills a phone screen: say where the question is
  const lc = $("lessonCard");
  if(step === 1 && lc && !lc.hidden){
    if(!top){ top = document.createElement("div"); top.id = "gdTop"; top.className = "gdcoach"; }
    top.textContent = t("gd_top");
    const jb = document.createElement("button"); jb.type = "button"; jb.textContent = t("gd_jump");
    jb.addEventListener("click", () => {
      const q = $("gdCoach") || card;
      try{ const h = document.querySelector("#game .hud"), y = q.getBoundingClientRect().top + window.scrollY - (h ? h.offsetHeight : 0) - 8; window.scrollTo({top:Math.max(0, y), behavior:animOn ? "smooth" : "auto"}); }catch(e){}
      const f = card.querySelector("#tiles button, #answer"); if(f) try{ f.focus({preventScroll:true}); }catch(e){}
    });
    top.appendChild(jb); lc.before(top);
    // the turn scrolls to the lesson card; bring the hint into view too, below the fixed top bar
    if(fresh) try{ const h = document.querySelector("#game .hud"), y = top.getBoundingClientRect().top + window.scrollY - (h ? h.offsetHeight : 0) - 8; window.scrollTo(0, Math.max(0, y)); }catch(e){}
  } else if(top) top.remove();
}
renderGame = wrap("renderGame", "focus", renderGame, orig => function(){ const r = orig.apply(this, arguments); gdRender(arguments[0]); return r; });

setFocus(focusOn, true);
goRender();
if(window.__PGM_TEST) window.__focus = {toast:(...a) => toast(...a), luBanner:(...a) => luBanner(...a), funShop:() => funShop(), setTP:v => { TP.on = v; }, setFocus, isOn:() => focusOn, goRender, omRender, gdLive, gdRender, GD_GAMES};
