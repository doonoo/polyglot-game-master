/* ===================== 3.0: the lesson path =====================
   A Duolingo-style winding path of the Practice lessons for the course and level: done lessons are gold,
   the next one pulses, lessons being learned show how far along they are. Every 6 lessons a unit header.
   The menu shows a small card with the next few lessons; tapping it opens the whole path.
   Practice still picks and interleaves the lessons itself (practice.js), so a lesson node opens its rule and
   a button that starts or continues Practice at that level; it never takes the course apart.
   Progress: profile.path["<code>|<level>"] = titles mastered, merged from every Practice / Level Select save. */
Object.assign(I18N.en, {pa_title:"Your path", pa_card:"{lang} · {lv}", pa_count:"{d}/{n} lessons", pa_open:"Open path",
  pa_unit:"Unit {n}", pa_start:"Start", pa_cont:"Continue", pa_done:"Done", pa_learning:"Learning", pa_next:"Up next", pa_later:"Later",
  pa_play:"Practise {lv}", pa_close:"Close", pa_end:"{lv} complete", pa_endSub:"Every lesson of the level mastered.",
  pa_strand_g:"Grammar", pa_strand_t:"Topic", pa_strand_f:"Conversation"});
Object.assign(I18N.es, {pa_title:"Tu camino", pa_card:"{lang} · {lv}", pa_count:"{d}/{n} lecciones", pa_open:"Abrir camino",
  pa_unit:"Unidad {n}", pa_start:"Empezar", pa_cont:"Continuar", pa_done:"Hecha", pa_learning:"Aprendiendo", pa_next:"La siguiente", pa_later:"Más tarde",
  pa_play:"Practicar {lv}", pa_close:"Cerrar", pa_end:"{lv} completado", pa_endSub:"Todas las lecciones del nivel dominadas.",
  pa_strand_g:"Gramática", pa_strand_t:"Tema", pa_strand_f:"Conversación"});

profile.path = {};
const PA_ICO = {g:"📐", t:"🧭", f:"💬"};
let paLv = null, paSel = -1;

const paCode = () => LANG_CODE[setup.target];
function paLevels(){ try{ return levelsFor(1, setup.target).filter(l => COURSE[paCode()] && COURSE[paCode()][l]); }catch(e){ return Object.keys(COURSE[paCode()] || {}); } }
function paKey(code, lv){ return code + "|" + lv; }
/* copy what the current Practice / Level Select save has mastered into the lifetime record */
function paSync(){
  if(typeof S === "undefined" || !S || !S.syllabus || !(S.mode === 1 || S.mode === 2) || !S.cefr) return;
  if(typeof TP !== "undefined" && TP.on) return;
  const code = LANG_CODE[S.target], k = paKey(code, S.level);
  const have = new Set(Array.isArray(profile.path[k]) ? profile.path[k] : []);
  let grew = false;
  S.syllabus.forEach((s, i) => { if(S.done[i] && !have.has(s)){ have.add(s); grew = true; } });
  if(grew){ profile.path[k] = [...have]; try{ saveProfile(); }catch(e){} }
}
/* the path for a course level: lessons in Practice order with their state */
function paNodes(lv){
  const code = paCode(), list = COURSE[code] && COURSE[code][lv]; if(!list) return [];
  if(!profile.path || typeof profile.path !== "object") profile.path = {};
  const done = new Set(Array.isArray(profile.path[paKey(code, lv)]) ? profile.path[paKey(code, lv)] : []);
  const live = typeof S !== "undefined" && S && S.syllabus && S.cefr && (S.mode === 1 || S.mode === 2) && S.target === setup.target && S.level === lv ? S : null;
  const order = typeof cefrOrder === "function" ? cefrOrder(code, lv) : list.map((_, i) => i);
  const out = order.map(i => {
    const l = list[i], n = {t:l.t, k:l.k || "g", b:l.b || "", st:done.has(l.t) ? 3 : 0};
    if(live && n.st < 3){
      const j = live.syllabus.findIndex(s => s === l.t);
      if(j >= 0 && live.done[j]) n.st = 3;
      else { const sr = (live.srs || []).find(x => String(x.k).toLowerCase() === l.t.toLowerCase()); if(sr) n.st = Math.min(2, 1 + (sr.c || 0)); }
    }
    return n;
  });
  const cur = out.findIndex(n => n.st < 3);
  out.forEach((n, i) => { n.cur = i === cur; });
  return out;
}
const paTip = b => esc(String(b || "").split(/\n/)[0]).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const paLang = () => { try{ return langLabel(setup.target); }catch(e){ return setup.target; } };

(() => {
  const css = document.createElement("style");
  css.textContent = `
#pathCard{display:block;width:100%;margin:0 0 16px;padding:12px 14px;border:2px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);font:inherit;text-align:left;cursor:pointer}
#pathCard:hover,#pathCard:focus-visible{border-color:var(--violet,#5B3FD9)}
.pchead{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.pchead b{font-size:1.05rem}
.pchead small{color:var(--muted);font-weight:600}
.pchead .go{margin-left:auto;color:var(--violet,#5B3FD9);font-weight:800;font-size:.9rem;white-space:nowrap}
.pcrow{display:flex;align-items:center;gap:6px;margin-top:10px;overflow:hidden}
.pcrow i{flex:none;width:2.3rem;height:2.3rem;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:1rem;background:var(--line);color:var(--muted);box-shadow:inset 0 -3px 0 rgba(0,0,0,.12)}
.pcrow i.d{background:#F6C443;color:#5A3B00}
.pcrow i.c{background:var(--violet,#5B3FD9);color:#fff;transform:scale(1.12)}
.pcrow i.l{background:#CFC6FA;color:#3B2A99}
.pcrow em{flex:1;height:4px;border-radius:2px;background:var(--line);min-width:6px}
.pcbar{height:6px;border-radius:4px;background:var(--line);overflow:hidden;margin-top:10px}
.pcbar i{display:block;height:100%;background:#F6C443}
.patabs{display:flex;gap:6px;flex-wrap:wrap;margin:2px 0 10px}
.patabs button{padding:6px 14px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}
.patabs button[aria-pressed="true"]{background:var(--violet,#5B3FD9);border-color:var(--violet,#5B3FD9);color:#fff}
.pamap{position:relative;padding:4px 0 16px}
.paunit{margin:14px 0 8px;padding:10px 14px;border-radius:14px;background:var(--violet,#5B3FD9);color:#fff;font-weight:800}
.paunit small{display:block;font-weight:600;opacity:.85}
.parow{position:relative;height:6.6rem}
.panode{position:absolute;top:1.9rem;transform:translateX(-50%);width:4rem;height:4rem;border-radius:50%;border:0;font:inherit;font-size:1.5rem;cursor:pointer;
  background:var(--line);color:var(--muted);box-shadow:inset 0 -6px 0 rgba(0,0,0,.14)}
.panode.d{background:#F6C443;color:#5A3B00}
.panode.l{background:#CFC6FA;color:#3B2A99}
.panode.c{background:var(--violet,#5B3FD9);color:#fff;animation:paPulse 1.6s ease-in-out infinite}
.panode .ring{position:absolute;inset:-6px;border-radius:50%;border:3px solid transparent}
.panode.c .ring{border-color:rgba(91,63,217,.35)}
@keyframes paPulse{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.07)}}
body.noanim .panode.c{animation:none}
.pabub{position:absolute;top:.1rem;transform:translateX(-50%);background:var(--card);border:2px solid var(--violet,#5B3FD9);color:var(--violet,#5B3FD9);font-weight:800;font-size:.8rem;padding:3px 10px;border-radius:10px;white-space:nowrap;pointer-events:none;text-transform:uppercase;letter-spacing:.04em}
.papop{margin:4px 0 10px;padding:12px 14px;border-radius:14px;border:2px solid var(--line);background:var(--field,#F1EEFB)}
.papop h3{margin:0 0 4px;font-size:1.05rem;overflow-wrap:anywhere}
.papop h3 small{font-weight:600;color:var(--muted);margin-left:6px}
.papop p{margin:0 0 10px;line-height:1.45;overflow-wrap:anywhere}
.paend{text-align:center;padding:10px 0;font-weight:800}
.paend .big{font-size:2.4rem;display:block}
.paend small{display:block;color:var(--muted);font-weight:600}
`;
  document.head.appendChild(css);
  const back = document.createElement("div");
  back.className = "vaback"; back.id = "paSheet"; back.hidden = true;
  back.innerHTML = `<div class="vasheet stsheet" role="dialog" aria-modal="true" aria-labelledby="paTitle"><div class="sthead"><h2 class="display" id="paTitle"></h2><button class="ghost" id="paClose"></button></div><div id="paBody"></div></div>`;
  document.body.appendChild(back);
  back.addEventListener("click", e => {
    if(e.target === back || e.target.id === "paClose"){ back.hidden = true; return; }
    const tab = e.target.closest("[data-palv]"); if(tab){ paLv = tab.dataset.palv; paSel = -1; paRender(); return; }
    const nd = e.target.closest("[data-pan]"); if(nd){ const i = +nd.dataset.pan; paSel = paSel === i ? -1 : i; paRender(i); try{ Sound.tap(); }catch(e){} return; }
    const go = e.target.closest("[data-pago]"); if(go){ back.hidden = true; paPlay(go.dataset.pago); }
  });
})();

function paOpen(){
  paSync();
  const lvs = paLevels();
  paLv = lvs.includes(setup.level) ? setup.level : lvs[0];
  paSel = -1;
  $("paSheet").hidden = false; paRender();
  const c = $("paBody").querySelector(".panode.c"); if(c && c.scrollIntoView) setTimeout(() => c.scrollIntoView({block:"center"}), 30);
  try{ Sound.unlock(); Sound.tap(); }catch(e){}
}
function paRender(focusI){
  $("paTitle").textContent = t("pa_title");
  $("paClose").textContent = "✕ " + t("pa_close");
  const lvs = paLevels(), nodes = paNodes(paLv);
  const done = nodes.filter(n => n.st === 3).length;
  let html = `<div class="patabs">` + lvs.map(l => `<button type="button" data-palv="${esc(l)}" aria-pressed="${l === paLv}">${esc(l)}</button>`).join("") + `</div>`;
  html += `<p class="note"><b>${esc(t("pa_card", {lang:paLang(), lv:paLv}))}</b> · ${esc(t("pa_count", {d:done, n:nodes.length}))}</p><div class="pamap">`;
  nodes.forEach((n, i) => {
    if(i % 6 === 0){
      const u = nodes.slice(i, i + 6);
      html += `<div class="paunit">${esc(t("pa_unit", {n:i / 6 + 1}))}<small>${esc(u.map(x => uiLabel(x.t)).slice(0, 3).join(" · "))}${u.length > 3 ? " …" : ""}</small></div>`;
    }
    const x = 50 + Math.sin(i * 0.95) * 26, cls = n.st === 3 ? "d" : n.cur ? "c" : n.st > 0 ? "l" : "";
    const ico = n.st === 3 ? "✓" : PA_ICO[n.k] || "📐";
    const lbl = n.st === 3 ? t("pa_done") : n.cur ? t("pa_next") : n.st > 0 ? t("pa_learning") : t("pa_later");
    html += `<div class="parow"><button type="button" class="panode ${cls}" data-pan="${i}" style="left:${x.toFixed(1)}%" aria-label="${esc(uiLabel(n.t))}: ${esc(lbl)}"><span class="ring"></span>${ico}</button>${n.cur ? `<span class="pabub" style="left:${x.toFixed(1)}%">${esc(typeof S !== "undefined" && S && S.status === "playing" && S.level === paLv && S.target === setup.target && (S.mode === 1 || S.mode === 2) ? t("pa_cont") : t("pa_start"))}</span>` : ""}</div>`;
    if(paSel === i){
      html += `<div class="papop" id="paPop"><h3>${esc(uiLabel(n.t))}<small>${esc(t("pa_strand_" + n.k))} · ${esc(lbl)}</small></h3>${n.b ? `<p>${paTip(n.b)}</p>` : ""}<button class="primary" data-pago="${esc(paLv)}">▶ ${esc(t("pa_play", {lv:paLv}))}</button></div>`;
    }
  });
  if(nodes.length && done === nodes.length) html += `<div class="paend"><span class="big">🏆</span>${esc(t("pa_end", {lv:paLv}))}<small>${esc(t("pa_endSub"))}</small></div>`;
  $("paBody").innerHTML = html + `</div>`;
  if(focusI != null){ const pop = $("paPop"); if(pop && pop.scrollIntoView) pop.scrollIntoView({block:"nearest"}); }
}
/* start or continue Practice at a level */
function paPlay(lv){
  const live = typeof S !== "undefined" && S && S.status === "playing" && S.target === setup.target && S.level === lv && (S.mode === 1 || S.mode === 2);
  if(live && $("continueBtn")){ $("continueBtn").click(); return; }
  setup.mode = 1; setup.level = lv;
  startNew();
}
function paCard(){
  // 3.1: the path is Story Mode now (story.js), a mode card like the rest; no card on the menu
  const old = $("pathCard"); if(old) old.remove();
  return;
  const menu = $("menu"); if(!menu) return;
  let card = $("pathCard");
  if(!card){
    card = document.createElement("button"); card.id = "pathCard"; card.type = "button";
    card.addEventListener("click", paOpen);
  }
  const anchor = $("stReview") && !$("stReview").hidden ? $("stReview") : $("goCard");
  if(anchor && card.previousElementSibling !== anchor) anchor.after(card);
  else if(!anchor && !card.parentNode) return;
  paSync();
  const lvs = paLevels(), lv = lvs.includes(setup.level) ? setup.level : lvs[0];
  const nodes = paNodes(lv); if(!nodes.length){ card.hidden = true; return; }
  card.hidden = false;
  const done = nodes.filter(n => n.st === 3).length, cur = Math.max(0, nodes.findIndex(n => n.cur));
  const from = Math.max(0, Math.min(cur - 1, nodes.length - 5)), shown = nodes.slice(from, from + 5);
  const dots = shown.map((n, j) => `${j ? "<em></em>" : ""}<i class="${n.st === 3 ? "d" : n.cur ? "c" : n.st ? "l" : ""}" aria-hidden="true">${n.st === 3 ? "✓" : PA_ICO[n.k] || "📐"}</i>`).join("");
  card.innerHTML = `<span class="pchead"><b>📍 ${esc(t("pa_title"))}</b><small>${esc(t("pa_card", {lang:paLang(), lv}))} · ${esc(t("pa_count", {d:done, n:nodes.length}))}</small><span class="go">${esc(t("pa_open"))} ›</span></span><span class="pcrow">${dots}</span><span class="pcbar"><i style="width:${Math.round(100 * done / nodes.length)}%"></i></span>`;
  card.setAttribute("aria-label", `${t("pa_title")}: ${t("pa_count", {d:done, n:nodes.length})}`);
}
renderMenu = wrap("renderMenu", "path", renderMenu, orig => function(){ const r = orig.apply(this, arguments); try{ paCard(); }catch(e){} return r; });
recordAnswer = wrap("recordAnswer", "path", recordAnswer, orig => function(){ const r = orig.apply(this, arguments); try{ paSync(); }catch(e){} return r; });
if(window.__PGM_TEST) window.__path = {paNodes, paSync, paOpen, paRender, paCard, paPlay, setLv:v => { paLv = v; }};
