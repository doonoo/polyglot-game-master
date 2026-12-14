/* ===================== Input first (2.33) =====================
   From a Reddit reader: drills teach you *about* a language, but a language is acquired mostly through lots
   of input you can understand. Two changes, both display layers (no new mode, no change to grading or saves):
   - 📖 Read & listen first (#inRead): since 3.2 only in Story Mode, before the first round of a lesson stage
     (Emmanuel: Practice is practice, Story Mode is where you learn). It was on Practice's new lessons. A short
     reading of the lesson's easiest sentences sits above the rule. Meanings are hidden: the player tries to
     understand first, taps a line to hear it and see what it means, then answers one quick meaning check.
     The sentence the turn's question is built from is left out, so the reading never gives the answer away.
     Skipped on any clock / boss turn, in two-player games and during the guided first three turns.
   - 👂 Listen & Pick: on review turns (srs / mix plans, so the material was met before) about half of the
     Meaning Match rounds hide the sentence and play it aloud instead; the player picks what it means.
     👁 Show the text is always there. Only where text-to-speech works.
   Switches (on by default): pgm-inread / pgm-listen ("off"), in the 🎛️ panel and in More options.
   Off under __PGM_TEST unless __INPUT_FORCE (reading) / __LIS_FORCE (listening). */
Object.assign(I18N.en, {
  in_title:"Read & listen first", in_sub:"Try to understand each line before the practice. Tap a line to hear it and see what it means.",
  in_all:"Show all meanings", in_hide:"Hide meanings", in_q:"Quick check: which line means “{m}”?",
  in_ok:"Yes! You understood it.", in_no:"Not quite: it's the highlighted line.", in_done:"Got it: on to the lesson ↓", in_again:"▾ Read again",
  in_set:"Read first before each Story lesson", li_set:"Listening rounds in review",
  "game.Listen & Pick":"Listen & Pick", li_task:"Listen, then pick what it means.", li_play:"Play again", li_show:"Show the text"
});
Object.assign(I18N.es, {
  in_title:"Primero lee y escucha", in_sub:"Intenta entender cada línea antes de practicar. Toca una línea para oírla y ver qué significa.",
  in_all:"Ver todos los significados", in_hide:"Ocultar significados", in_q:"Comprueba: ¿qué línea significa «{m}»?",
  in_ok:"¡Sí! Lo has entendido.", in_no:"Casi: es la línea marcada.", in_done:"Entendido: a la lección ↓", in_again:"▾ Volver a leer",
  in_set:"Lectura antes de cada lección del modo historia", li_set:"Rondas de escucha en el repaso",
  "game.Listen & Pick":"Escucha y elige", li_task:"Escucha y elige lo que significa.", li_play:"Otra vez", li_show:"Ver el texto"
});
GAME_ICO["Listen & Pick"] = "👂";
const IN_KEY = "pgm-inread", LI_KEY = "pgm-listen";
const inGet = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } };
const inPut = (k, v) => { try{ if(v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); }catch(e){} };
let inOn = inGet(IN_KEY) !== "off", liOn = inGet(LI_KEY) !== "off";
(() => {
  const css = document.createElement("style");
  css.textContent = `
#inRead{padding:0;overflow:hidden;scroll-margin-top:84px}
#inRead .strip{display:flex;align-items:center;gap:8px;padding:9px 18px;background:var(--sea-soft);color:var(--sea);font-weight:800;font-size:.92rem}
#inRead .in{padding:12px 18px 16px}
#inRead .insub{margin:0 0 10px;color:var(--muted);font-size:.92rem;line-height:1.4}
#inRead ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
#inRead .inl{display:block;width:100%;text-align:start;border:1px solid var(--line);border-left:4px solid var(--sea);border-radius:12px;background:var(--card);color:inherit;font:inherit;padding:9px 12px;cursor:pointer;min-height:44px}
#inRead .inl b{font-weight:700;font-size:1.05rem}
#inRead .inl .r{display:block;font-size:.85rem;color:var(--muted)}
#inRead .inl .m{display:block;margin-top:3px;color:var(--muted);font-style:italic}
#inRead .inl:not(.open) .m{display:none}
#inRead .inl.hit{border-color:var(--sea);background:var(--sea-soft)}
#inRead .inrow{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#inRead .inrow button,#inRead .inq button{min-height:44px;padding:8px 14px;border-radius:12px;border:2px solid var(--sea);background:var(--card);color:inherit;font:inherit;font-weight:700;cursor:pointer}
#inRead .inrow .ingo{background:var(--sea);color:#fff}
#inRead .inq{margin-top:14px;padding-top:12px;border-top:1px dashed var(--line)}
#inRead .inq p{margin:0 0 8px;font-weight:700}
#inRead .inq .opts{display:grid;gap:8px}
#inRead .inq .opts button{text-align:start;font-weight:600;border-width:1px;border-color:var(--line)}
#inRead .inq .opts button.ok{border-color:#2e9d5b;background:#e7f6ec}
#inRead .inq .opts button.no{border-color:#c94a4a;background:#fbeaea}
#inRead .inv{margin:8px 0 0;font-weight:700}
#inRead.inmini .in{display:none}
#inRead .inagain{margin-left:auto;background:none;border:0;color:inherit;font:inherit;font-weight:700;cursor:pointer;min-height:40px}
#chTarget .lisbox{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
#chTarget .lisbox button{min-height:48px;padding:8px 16px;border-radius:14px;border:2px solid var(--sea);background:var(--card);color:inherit;font:inherit;font-weight:700;cursor:pointer}
#chTarget .lisbox .lisplay{background:var(--sea);color:#fff;font-size:1.1rem}
`;
  document.head.appendChild(css);
  // switches: the in-game 🎛️ panel and More options
  const rows = `<label class="srow"><span>📖 <span class="inSetLbl"></span></span><input type="checkbox" class="inChk"></label><label class="srow lisRow"><span>👂 <span class="liSetLbl"></span></span><input type="checkbox" class="liChk"></label>`;
  $("settingsPanel").insertAdjacentHTML("beforeend", rows);
  const om = $("optMore");
  if(om){ const d = document.createElement("div"); d.className = "group inOpts"; d.innerHTML = rows; om.appendChild(d); }
  document.addEventListener("change", e => {
    const c = e.target.classList;
    if(!c) return;
    if(c.contains("inChk")){ inOn = e.target.checked; inPut(IN_KEY, inOn ? null : "off"); inPaint(); if(S && !$("game").hidden) renderGame(false); }
    if(c.contains("liChk")){ liOn = e.target.checked; inPut(LI_KEY, liOn ? null : "off"); inPaint(); }
  });
})();
function inPaint(){
  document.querySelectorAll(".inSetLbl").forEach(x => x.textContent = t("in_set"));
  document.querySelectorAll(".liSetLbl").forEach(x => x.textContent = t("li_set"));
  document.querySelectorAll(".inChk").forEach(x => x.checked = inOn);
  document.querySelectorAll(".liChk").forEach(x => x.checked = liOn);
  const tts = liCan();
  document.querySelectorAll(".lisRow").forEach(x => x.hidden = !tts);
}
const liCan = () => !!(window.__LIS_FORCE || (typeof Narrator !== "undefined" && Narrator.available()));
const inKey = s => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
// a small stable hash, so a re-render of the same turn makes the same choice
const inHash = s => { let h = 7; for(const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) % 1000003; return h; };

/* ---------- 📖 Read & listen first ---------- */
function inLive(){
  if(window.__PGM_TEST && !window.__INPUT_FORCE) return false;
  // 3.2: only in Story Mode, before the first round of a lesson stage (Practice is practice now)
  if(!inOn || !S || S.status !== "playing" || S.mode !== 16 || !S.sty || S.sty.kind !== "l" || S.sty.asked > 0) return false;
  if(typeof TP !== "undefined" && TP.on) return false;
  const c = S.current;
  if(!c || !c.plan || c.plan.kind !== "sty" || c.plan.boss) return false;
  if(S.clock && S.clock !== "off") return false;
  return true;
}
// the lesson's easiest sentences, minus the one the question is built from
function inLines(){
  const c = S.current, lesson = ((COURSE[LANG_CODE[S.target]] || {})[S.sty.lv] || [])[c.plan.idx];
  if(!lesson || !Array.isArray(lesson.it)) return null;
  const ch = c.challenge || {}, code = LANG_CODE[S.target];
  const avoid = new Set([ch.mean, ch.target, ch.answerKey].concat((ch.acc || []).flatMap(a => expand(String(a)).slice(0, 24))).map(inKey).filter(Boolean));
  const seen = new Set(), out = [];
  lesson.it.forEach((it, i) => {
    if(!Array.isArray(it) || !it[0] || !it[1]) return;
    const tgt = canon(String(it[1])), mean = canon(String(it[0]));
    const kt = inKey(tgt), km = inKey(mean);
    if(!kt || !km || avoid.has(kt) || avoid.has(km) || seen.has(kt) || seen.has(km)) return;
    seen.add(kt); seen.add(km);
    const rom = (code === "zh" || code === "ar") && typeof XL_ROM !== "undefined" ? XL_ROM[xlKey(tgt)] || "" : "";
    out.push({i, tgt, mean, rom, n:kt.split(" ").length});
  });
  if(out.length < 3) return null;
  // comprehensible input: the shortest lines, kept in the lesson's own order
  return out.slice().sort((a, b) => a.n - b.n || a.i - b.i).slice(0, 5).sort((a, b) => a.i - b.i);
}
let inState = {key:"", all:false, done:false, ans:-1, mini:false};
function inRender(fresh){
  let card = $("inRead");
  if(!inLive()){ if(card) card.remove(); return; }
  const c = S.current, lines = inLines();
  if(!lines){ if(card) card.remove(); return; }
  const key = S.target + "|" + S.level + "|" + c.plan.idx + "|" + (c.challenge && c.challenge.target);
  if(key !== inState.key) inState = {key, all:false, done:false, ans:-1, mini:false};
  const code = LANG_CODE[S.target], nat = LANG_CODE[S.native];
  const disp = s => code === "zh" && typeof xlSpace === "function" ? xlSpace(s) : s;
  const dir = code === "ar" ? ' dir="rtl"' : "";
  // the meaning check asks about the middle line; the options are the lines themselves
  const qi = Math.floor(lines.length / 2), q = lines[qi];
  if(!card){ card = document.createElement("section"); card.id = "inRead"; card.className = "card"; }
  card.classList.toggle("inmini", inState.mini);
  card.innerHTML = `<div class="strip"><span aria-hidden="true">📖</span>${esc(t("in_title"))}${inState.mini ? `<button class="inagain" type="button">${esc(t("in_again"))}</button>` : ""}</div>
    <div class="in"><p class="insub">${esc(t("in_sub"))}</p>
    <ol>${lines.map((l, n) => `<li><button type="button" class="inl${inState.all ? " open" : ""}" data-n="${n}"><b${dir}>${esc(disp(l.tgt))}</b>${l.rom ? `<span class="r">${esc(l.rom)}</span>` : ""}<span class="m">${esc(l.mean)}</span></button></li>`).join("")}</ol>
    <div class="inrow"><button type="button" class="inall">${esc(t(inState.all ? "in_hide" : "in_all"))}</button></div>
    <div class="inq"><p>${esc(t("in_q", {m:q.mean}))}</p><div class="opts">${lines.map((l, n) => `<button type="button" data-a="${n}"${dir}${inState.ans >= 0 ? " disabled" : ""} class="${inState.ans < 0 ? "" : n === qi ? "ok" : n === inState.ans ? "no" : ""}">${esc(disp(l.tgt))}</button>`).join("")}</div>
    ${inState.ans >= 0 ? `<p class="inv" role="status">${esc(t(inState.ans === qi ? "in_ok" : "in_no"))}</p>` : ""}
    <div class="inrow"><button type="button" class="ingo">${esc(t("in_done"))}</button></div></div></div>`;
  const say = l => { try{ Narrator.say([{text:l.tgt, lang:code}]); }catch(e){} };
  card.querySelectorAll(".inl").forEach(b => b.addEventListener("click", () => { b.classList.toggle("open"); say(lines[+b.dataset.n]); }));
  card.querySelector(".inall").addEventListener("click", () => { inState.all = !inState.all; inRender(false); });
  card.querySelectorAll(".inq .opts button").forEach(b => b.addEventListener("click", () => {
    if(inState.ans >= 0) return;
    inState.ans = +b.dataset.a;
    try{ if(inState.ans === qi) Sound.correct(); else Sound.wrong(); }catch(e){}
    inRender(false);
    const hit = card.querySelector(`.inl[data-n="${qi}"]`); if(hit){ hit.classList.add("hit", "open"); }
    say(q);
  }));
  card.querySelector(".ingo").addEventListener("click", () => {
    inState.mini = true; inRender(false);
    const next = $("lessonCard") && !$("lessonCard").hidden ? $("lessonCard") : $("challengeCard");
    inScroll(next);
  });
  const again = card.querySelector(".inagain");
  if(again) again.addEventListener("click", () => { inState.mini = false; inRender(false); });
  // above the rule: meaning first, then the rule, then the practice
  const lc = $("lessonCard"), anchor = lc && !lc.hidden ? lc : $("challengeCard");
  if(card.nextElementSibling !== anchor) anchor.before(card);
  // the turn starts here (after a miss, the answer card still comes first)
  const j = S.judgement;
  if(fresh && !S.event && (!j || j.correct)) inScroll(card);
}
function inScroll(el){
  // #feed sections carry a scroll margin for the fixed top bar (mobile.js), so plain scrollIntoView lands below it
  try{ el.scrollIntoView({block:"start", behavior:animOn ? "smooth" : "auto"}); }catch(e){}
}

/* ---------- 👂 Listen & Pick ---------- */
function liLive(){
  if(window.__PGM_TEST && !window.__LIS_FORCE) return false;
  if(!liOn || !liCan() || !S || S.status !== "playing") return false;
  const c = S.current, ch = c && c.challenge;
  if(!ch || ch.game !== "Meaning Match" || !Array.isArray(ch.opts) || !ch.opts.length) return false;
  if(!c.plan || !(c.plan.kind === "srs" || c.plan.kind === "mix" || c.plan.kind === "review") || c.plan.boss) return false;
  if(typeof TP !== "undefined" && TP.on) return false;
  return inHash(ch.target) % 2 === 0;
}
let liShown = "";
function liRender(fresh){
  if(!liLive()) return;
  const c = S.current, ch = c.challenge, code = LANG_CODE[S.target];
  const key = ch.target + "|" + S.stats.answered;
  if(fresh) liShown = "";
  $("chGame").textContent = gameLabel("Listen & Pick");
  $("chIco").textContent = "👂";
  $("chTask").textContent = t("li_task");
  const el = $("chTarget");
  if(liShown === key) return;   // the player asked to see the text
  el.innerHTML = `<div class="lisbox"><button type="button" class="lisplay" aria-label="${esc(t("hear"))}">🔊 ${esc(t("li_play"))}</button><button type="button" class="lisshow">👁 ${esc(t("li_show"))}</button></div>`;
  el.dir = "auto";
  const play = () => { try{ Narrator.say([{text:ch.target, lang:code}]); }catch(e){} };
  el.querySelector(".lisplay").addEventListener("click", play);
  el.querySelector(".lisshow").addEventListener("click", () => {
    liShown = key;
    const txt = code === "zh" && typeof xlSpace === "function" ? xlSpace(ch.target) : ch.target;
    el.innerHTML = esc(txt) + ` <button class="iconbtn speak" data-say="target" aria-label="${esc(t("hear"))}">🔊</button>`;
    const r = (code === "zh" || code === "ar") && typeof XL_ROM !== "undefined" ? XL_ROM[xlKey(ch.target)] : "";
    if(r){ const s = document.createElement("div"); s.className = "xlrom"; s.textContent = r; s.dir = "ltr"; el.appendChild(s); }
    el.dir = code === "ar" ? "rtl" : "auto";
  });
  if(fresh && !window.__PGM_TEST) setTimeout(play, 350);
}

renderGame = wrap("renderGame", "input", renderGame, orig => function(){
  const r = orig.apply(this, arguments);
  try{ inRender(arguments[0]); }catch(e){}
  try{ liRender(arguments[0]); }catch(e){}
  return r;
});
renderMenu = wrap("renderMenu", "input", renderMenu, orig => function(){ orig.apply(this, arguments); inPaint(); });
inPaint();
if(window.__PGM_TEST) window.__input = {inLive, inLines, inRender, liLive, liRender, setOn:(a, b) => { inOn = a; liOn = b; inPaint(); }};
