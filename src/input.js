/* ===================== Listening rounds (2.33) =====================
   From a Reddit reader: drills teach you *about* a language, but a language is acquired mostly through lots
   of input you can understand.
   👂 Listen & Pick: on review turns (srs / mix plans, so the material was met before) about half of the
   Meaning Match rounds hide the sentence and play it aloud instead; the player picks what it means.
   👁 Show the text is always there. Only where text-to-speech works.
   Switch (on by default): pgm-listen ("off"), in the 🎛️ panel and in More options.
   Off under __PGM_TEST unless __LIS_FORCE.
   (Read & listen first, the other half of 2.33, became the page of Olga's book before a Story lesson in 3.8: tale.js.) */
Object.assign(I18N.en, {
  li_set:"Listening rounds in review",
  "game.Listen & Pick":"Listen & Pick", li_task:"Listen, then pick what it means.", li_play:"Play again", li_show:"Show the text"
});
Object.assign(I18N.es, {
  li_set:"Rondas de escucha en el repaso",
  "game.Listen & Pick":"Escucha y elige", li_task:"Escucha y elige lo que significa.", li_play:"Otra vez", li_show:"Ver el texto"
});
GAME_ICO["Listen & Pick"] = "👂";
const LI_KEY = "pgm-listen";
let liOn = true; try{ liOn = localStorage.getItem(LI_KEY) !== "off"; }catch(e){}
(() => {
  const css = document.createElement("style");
  css.textContent = `
#chTarget .lisbox{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
#chTarget .lisbox button{min-height:48px;padding:8px 16px;border-radius:14px;border:2px solid var(--sea);background:var(--card);color:inherit;font:inherit;font-weight:700;cursor:pointer}
#chTarget .lisbox .lisplay{background:var(--sea);color:#fff;font-size:1.1rem}
`;
  document.head.appendChild(css);
  // the switch: the in-game 🎛️ panel and More options
  const row = `<label class="srow lisRow"><span>👂 <span class="liSetLbl"></span></span><input type="checkbox" class="liChk"></label>`;
  $("settingsPanel").insertAdjacentHTML("beforeend", row);
  const om = $("optMore");
  if(om){ const d = document.createElement("div"); d.className = "group lisRow"; d.innerHTML = row; om.appendChild(d); }
  document.addEventListener("change", e => {
    if(!e.target.classList || !e.target.classList.contains("liChk")) return;
    liOn = e.target.checked;
    try{ if(liOn) localStorage.removeItem(LI_KEY); else localStorage.setItem(LI_KEY, "off"); }catch(err){}
    liPaint();
  });
})();
function liPaint(){
  document.querySelectorAll(".liSetLbl").forEach(x => x.textContent = t("li_set"));
  document.querySelectorAll(".liChk").forEach(x => x.checked = liOn);
  const tts = liCan();
  document.querySelectorAll(".lisRow").forEach(x => x.hidden = !tts);
}
const liCan = () => !!(window.__LIS_FORCE || (typeof Narrator !== "undefined" && Narrator.available()));
// a small stable hash, so a re-render of the same turn makes the same choice
const liHash = s => { let h = 7; for(const ch of String(s)) h = (h * 31 + ch.codePointAt(0)) % 1000003; return h; };

/* ---------- 👂 Listen & Pick ---------- */
function liLive(){
  if(window.__PGM_TEST && !window.__LIS_FORCE) return false;
  if(!liOn || !liCan() || !S || S.status !== "playing") return false;
  const c = S.current, ch = c && c.challenge;
  if(!ch || ch.game !== "Meaning Match" || !Array.isArray(ch.opts) || !ch.opts.length) return false;
  if(!c.plan || !(c.plan.kind === "srs" || c.plan.kind === "mix" || c.plan.kind === "review") || c.plan.boss) return false;
  if(typeof TP !== "undefined" && TP.on) return false;
  return liHash(ch.target) % 2 === 0;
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
  try{ liRender(arguments[0]); }catch(e){}
  return r;
});
renderMenu = wrap("renderMenu", "input", renderMenu, orig => function(){ orig.apply(this, arguments); liPaint(); });
liPaint();
if(window.__PGM_TEST) window.__input = {liLive, liRender, setOn:v => { liOn = v; liPaint(); }};
