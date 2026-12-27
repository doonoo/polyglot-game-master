/* ===================== Study tools (2.34): find my level, grammar notes, one place for the study pages =====================
   - Find my level: a short placement check from the course's own sentences. Each level asks 4 questions (2 "what does
     this mean?", 2 "which sentence is correct?" built from real planted mistakes); 3 of 4 right moves on to the next
     level. The first level missed is the suggestion (B2 if every level passes). A "Not sure" button keeps guessing down.
     Offered on the first-run sheet once a course is picked, and in Study tools. Result in localStorage pgm-place.
   - Grammar notes: every lesson's rule (its tip) by level, with two example sentences each and a search box.
   - Study tools sheet (#stSheet): opened from the level card in the menu. Find my level, Grammar notes, and the pages
     that already existed but were easy to miss: Fix my mistakes, Phrasebook, Stats, Move progress to another device.
   - The daily quests card is hidden (2.34, less game clutter on the menu; quests still count in the background).
   - Under the Start card: a "Review N mistakes" link once there are 3 or more.
   No game rules change. Off nowhere: everything waits for a tap. window.__study in tests. */
Object.assign(I18N.en, {
  st_title:"Study tools", st_place:"Find my level", st_place_d:"A few quick questions to see where to start",
  st_notes:"Grammar notes", st_notes_d:"Every lesson's rule, with examples", st_mist_d:"Practise what you got wrong",
  st_book_d:"Every word and phrase you've met", st_stats_d:"Accuracy by day and by mode", st_backup_d:"Sync with a file or backup code",
  st_close:"Close", st_back:"← Back", st_review:"🩹 Review {n} mistakes",
  pl_title:"Find my level", pl_intro:"Up to {n} quick questions, starting easy. Tap Not sure instead of guessing: a good guess only puts you somewhere too hard.",
  pl_go:"Start", pl_q:"Question {n}", pl_mean:"What does this mean?", pl_right:"Which sentence is correct?", pl_unsure:"Not sure",
  pl_done:"Start at {lv}", pl_done_d:"You got {c} of {a} right. {lv} is where the course starts teaching things you don't know yet.",
  pl_done_top:"You passed every level. Start at {lv} to keep it sharp, or pick any level in the menu.",
  pl_start:"▶ Start {lv} in Story Mode", pl_menu:"Back to the menu", pl_fr:"Not a beginner? Find my level",
  pl_none:"This course doesn't have enough sentences for a level check yet.",
  gn_title:"Grammar notes", gn_search:"Search the rules", gn_empty:"No rule matches that search.",
  gn_k_g:"Grammar", gn_k_t:"Topic", gn_k_f:"Communication"
});
Object.assign(I18N.es, {
  st_title:"Herramientas de estudio", st_place:"Encontrar mi nivel", st_place_d:"Unas preguntas rápidas para saber por dónde empezar",
  st_notes:"Apuntes de gramática", st_notes_d:"La regla de cada lección, con ejemplos", st_mist_d:"Practica lo que fallaste",
  st_book_d:"Todas las palabras y frases que has visto", st_stats_d:"Aciertos por día y por modo", st_backup_d:"Sincroniza con un archivo o código",
  st_close:"Cerrar", st_back:"← Volver", st_review:"🩹 Repasar {n} errores",
  pl_title:"Encontrar mi nivel", pl_intro:"Hasta {n} preguntas rápidas, de fácil a difícil. Toca No estoy seguro en vez de adivinar: un acierto por suerte solo te manda a un nivel demasiado difícil.",
  pl_go:"Empezar", pl_q:"Pregunta {n}", pl_mean:"¿Qué significa esto?", pl_right:"¿Qué frase es correcta?", pl_unsure:"No estoy seguro",
  pl_done:"Empieza en {lv}", pl_done_d:"Acertaste {c} de {a}. En {lv} el curso empieza a enseñarte lo que aún no sabes.",
  pl_done_top:"Superaste todos los niveles. Empieza en {lv} para mantenerte en forma, o elige cualquier nivel en el menú.",
  pl_start:"▶ Empezar {lv} en el modo historia", pl_menu:"Volver al menú", pl_fr:"¿No eres principiante? Encuentra tu nivel",
  pl_none:"Este curso aún no tiene suficientes frases para comprobar el nivel.",
  gn_title:"Apuntes de gramática", gn_search:"Busca en las reglas", gn_empty:"Ninguna regla coincide con la búsqueda.",
  gn_k_g:"Gramática", gn_k_t:"Tema", gn_k_f:"Comunicación"
});
(() => {
  const css = document.createElement("style");
  css.textContent = `
.stsheet{max-height:92vh;overflow:auto}
.sthead{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.sthead h2{margin:0;font-size:1.25rem;flex:1;min-width:0}
.stlist{display:grid;gap:8px}
.stitem{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit;font-weight:700;cursor:pointer;min-height:56px}
.stitem:hover,.stitem:focus-visible{border-color:var(--violet,#5B3FD9)}
.stitem .ic{font-size:1.4rem;flex:none}
.stitem .tx{flex:1;min-width:0}
.stitem small{display:block;font-weight:500;color:var(--muted)}
.stitem .pill{flex:none}
.plq{font-size:1.15rem;font-weight:700;line-height:1.4;margin:6px 0 12px;overflow-wrap:anywhere}
.plq .r{display:block;font-size:.9rem;font-weight:500;color:var(--muted)}
.plopts{display:grid;gap:8px}
.plopts button{text-align:left;padding:12px 14px;border:2px solid var(--line);border-radius:12px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer;min-height:48px;overflow-wrap:anywhere}
.plopts button:hover,.plopts button:focus-visible{border-color:var(--violet,#5B3FD9)}
.plopts .plno{color:var(--muted);border-style:dashed}
.plbar{height:6px;border-radius:4px;background:var(--line);overflow:hidden;margin:4px 0 8px}
.plbar i{display:block;height:100%;background:var(--violet,#5B3FD9)}
.plres{font-size:1.6rem;font-weight:800;margin:8px 0 4px}
.gntabs{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 8px}
.gntabs button{padding:6px 14px;border-radius:999px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}
.gntabs button[aria-pressed="true"]{background:var(--violet,#5B3FD9);border-color:var(--violet,#5B3FD9);color:#fff}
#gnSearch{width:100%;margin:0 0 8px}
.gnl{border-top:1px solid var(--line);padding:10px 0}
.gnl h3{margin:0 0 4px;font-size:1rem}
.gnl h3 small{display:inline-block;max-width:100%;padding-inline-start:6px;box-sizing:border-box;font-weight:600;color:var(--muted)}
.gnl p{margin:0 0 6px;line-height:1.45}
.gnl ul{margin:0;padding-inline-start:18px;color:var(--muted)}
.gnl li b{color:var(--ink);font-weight:600}
/* 3.0: daily quests are shown again (2.34 hid them) */
.streview{display:block;margin:-4px 0 12px;font-weight:700;color:var(--violet,#5B3FD9);background:none;border:0;padding:4px 0;font:inherit;cursor:pointer;text-decoration:underline}
`;
  document.head.appendChild(css);
  const back = document.createElement("div");
  back.className = "vaback"; back.id = "stSheet"; back.hidden = true;
  back.innerHTML = `<div class="vasheet stsheet" role="dialog" aria-modal="true" aria-labelledby="stTitle"><div class="sthead"><h2 class="display" id="stTitle"></h2><button class="ghost" id="stClose"></button></div><div id="stBody"></div></div>`;
  document.body.appendChild(back);
})();

const stCode = () => LANG_CODE[setup.target];
const stDisp = s => stCode() === "zh" && typeof xlSpace === "function" ? xlSpace(s) : s;
const stKey = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const stShuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
let stView = "menu", stReturn = false;

function studyOpen(view){
  stView = view || "menu"; stReturn = !view;
  if(stView === "place") PL = null;
  $("stSheet").hidden = false; stRender();
  try{ Sound.unlock(); Sound.tap(); }catch(e){}
}
function studyClose(){ $("stSheet").hidden = true; }
function stRender(){
  $("stClose").textContent = "✕ " + t("st_close");
  if(stView === "place") return plRender();
  if(stView === "notes") return gnRender();
  $("stTitle").textContent = t("st_title");
  const n = (profile.mistakes || []).length;
  const row = (id, ic, name, d, extra) => `<button class="stitem" data-st="${id}"><span class="ic" aria-hidden="true">${ic}</span><span class="tx">${esc(name)}<small>${esc(d)}</small></span>${extra || ""}</button>`;
  $("stBody").innerHTML = `<div class="stlist">` +
    row("place", "🧭", t("st_place"), t("st_place_d")) +
    row("notes", "📘", t("st_notes"), t("st_notes_d")) +
    row("mist", "🩹", t("fixMistakes"), t("st_mist_d"), n ? `<small class="pill">${n}</small>` : "") +
    row("book", "📚", t("phrasebook"), t("st_book_d")) +
    row("stats", "📊", t("stats"), t("st_stats_d")) +
    row("backup", "💾", t("backup"), t("st_backup_d")) + `</div>`;
}
const stBackBtn = () => stReturn ? `<button class="ghost" data-st="menu">${esc(t("st_back"))}</button>` : "";

/* ---------- Find my level ---------- */
const PL_PER = 4, PL_PASS = 3;
let PL = null;
// questions for one level: 2 meaning picks + 2 "which is correct", from different lessons where possible
function plQuestions(code, lv){
  const lessons = (COURSE[code] || {})[lv] || [];
  const items = [];
  lessons.forEach(l => (l.it || []).forEach(it => {
    if(!Array.isArray(it) || !it[0] || !it[1]) return;
    const tgt = canon(String(it[1])), mean = canon(String(it[0]));
    if(!stKey(tgt) || !stKey(mean)) return;
    let wrong = it[3] ? String(it[3]) : "";
    if(wrong && (typeof XL_AUTO_WRONG !== "undefined" && XL_AUTO_WRONG.has(wrong))) wrong = "";
    if(wrong){ const ok = new Set(expand(String(it[1])).slice(0, 48).map(stKey)); if(ok.has(stKey(wrong))) wrong = ""; }
    items.push({tgt, mean, wrong, l:l.t, rom:(code === "zh" || code === "ar") && typeof XL_ROM !== "undefined" && typeof xlKey === "function" ? XL_ROM[xlKey(tgt)] || "" : ""});
  }));
  if(items.length < 8) return null;
  const qs = [], used = new Set(), usedL = new Set();
  const pick = f => {
    const pool = stShuffle(items.filter(x => !used.has(x.tgt) && f(x)));
    const x = pool.find(y => !usedL.has(y.l)) || pool[0];
    if(x){ used.add(x.tgt); usedL.add(x.l); }
    return x;
  };
  for(let i = 0; i < PL_PER; i++){
    const wantFix = i % 2 === 1;
    const x = wantFix ? (pick(y => y.wrong) || pick(() => true)) : pick(() => true);
    if(!x) break;
    if(wantFix && x.wrong){
      qs.push({k:"fix", opts:stShuffle([{s:x.tgt, ok:true}, {s:x.wrong, ok:false}])});
    } else {
      const others = stShuffle(items.filter(y => stKey(y.mean) !== stKey(x.mean))).reduce((a, y) => { if(a.length < 3 && !a.some(z => stKey(z) === stKey(y.mean))) a.push(y.mean); return a; }, []);
      if(others.length < 3) continue;
      qs.push({k:"mean", show:x.tgt, rom:x.rom, opts:stShuffle([{s:x.mean, ok:true}].concat(others.map(s => ({s, ok:false}))))});
    }
  }
  return qs.length >= PL_PER ? qs : null;
}
function plStart(){
  const code = stCode(), levels = Object.keys(COURSE[code] || {});
  PL = {code, levels, li:0, qi:0, qs:plQuestions(code, levels[0]), right:0, asked:0, lvRight:0, result:null, started:false};
  if(!PL.qs) PL.result = "none";
}
function plAnswer(ok){
  PL.asked++; if(ok){ PL.right++; PL.lvRight++; }
  PL.qi++;
  const left = PL_PER - PL.qi;
  // stop early as soon as the level is decided either way
  if(PL.lvRight >= PL_PASS || PL.lvRight + left < PL_PASS){
    if(PL.lvRight < PL_PASS){ PL.result = PL.levels[PL.li]; }
    else if(PL.li + 1 >= PL.levels.length){ PL.result = PL.levels[PL.li]; PL.top = true; }
    else {
      PL.li++; PL.qi = 0; PL.lvRight = 0; PL.qs = plQuestions(PL.code, PL.levels[PL.li]);
      if(!PL.qs) PL.result = PL.levels[PL.li];
    }
  }
  if(PL.result && PL.result !== "none"){
    try{ const all = JSON.parse(localStorage.getItem("pgm-place") || "{}"); all[PL.code] = PL.result; localStorage.setItem("pgm-place", JSON.stringify(all)); }catch(e){}
  }
  plRender();
}
function plRender(){
  $("stTitle").textContent = t("pl_title");
  if(!PL) plStart();
  const body = $("stBody");
  if(PL.result === "none"){ body.innerHTML = `<p class="note">${esc(t("pl_none"))}</p><div class="vabtns">${stBackBtn()}</div>`; return; }
  if(!PL.started){
    body.innerHTML = `<p class="note">${esc(t("pl_intro", {n:PL.levels.length * PL_PER}))}</p><div class="vabtns"><button class="primary" data-pl="go">${esc(t("pl_go"))}</button>${stBackBtn()}</div>`;
    return;
  }
  if(PL.result){
    const lv = PL.result;
    body.innerHTML = `<p class="plres">${esc(t("pl_done", {lv}))}</p><p class="note">${esc(PL.top ? t("pl_done_top", {lv}) : t("pl_done_d", {lv, c:PL.right, a:PL.asked}))}</p>` +
      `<div class="vabtns"><button class="primary" data-pl="start">${esc(t("pl_start", {lv}))}</button><button class="ghost" data-pl="menu">${esc(t("pl_menu"))}</button></div>`;
    return;
  }
  const q = PL.qs[PL.qi], dir = PL.code === "ar" ? ' dir="rtl"' : "";
  const pct = Math.round(100 * (PL.li * PL_PER + PL.qi) / (PL.levels.length * PL_PER));
  const optDir = o => q.k === "fix" ? dir : "";
  body.innerHTML = `<div class="plbar"><i style="width:${pct}%"></i></div>` +
    `<p class="note">${esc(t("pl_q", {n:PL.asked + 1}))} · ${esc(PL.levels[PL.li])} · ${esc(t(q.k === "fix" ? "pl_right" : "pl_mean"))}</p>` +
    (q.k === "mean" ? `<p class="plq"${dir}>${esc(stDisp(q.show))}${q.rom ? `<span class="r" dir="ltr">${esc(q.rom)}</span>` : ""}</p>` : "") +
    `<div class="plopts">${q.opts.map((o, i) => `<button data-plo="${i}"${optDir(o)}>${esc(q.k === "fix" ? stDisp(o.s) : o.s)}</button>`).join("")}<button class="plno" data-plo="-1">${esc(t("pl_unsure"))}</button></div>`;
}
function plFinish(){
  const lv = PL.result;
  studyClose();
  if(typeof frSet === "function"){ frSet(FR_KEY); const fs = $("frSheet"); if(fs) fs.hidden = true; }
  setup.mode = MODES.some(m => m.id === 16) ? 16 : 1; setup.level = lv; renderMenu();   // 3.2: Story Mode teaches the level
  $("startBtn").click();
}

/* ---------- Grammar notes ---------- */
let gnLv = "", gnQ = "";
function gnRender(){
  $("stTitle").textContent = t("gn_title");
  const code = stCode(), levels = Object.keys(COURSE[code] || {});
  if(!levels.includes(gnLv)) gnLv = levels.includes(setup.level) ? setup.level : levels[0];
  const q = stKey(gnQ), nat = LANG_CODE[setup.native];
  const lessons = gnQ ? levels.flatMap(lv => (COURSE[code][lv] || []).map(l => ({l, lv}))) : (COURSE[code][gnLv] || []).map(l => ({l, lv:gnLv}));
  const hits = lessons.filter(({l}) => l && l.b && (!q || stKey(l.t + " " + uiLabel(l.t) + " " + l.b + " " + uiNote(l.b)).includes(q)));
  const dir = code === "ar" ? ' dir="rtl"' : "";
  const ex = l => (l.it || []).filter(it => Array.isArray(it) && it[0] && it[1]).slice(0, 2)
    .map(it => `<li><b${dir}>${esc(stDisp(canon(String(it[1]))))}</b> · ${esc(canon(String(it[0])))}</li>`).join("");
  const kname = k => k === "g" || k === "f" || k === "t" ? t("gn_k_" + k) : "";
  $("stBody").innerHTML = `<input id="gnSearch" type="search" autocomplete="off" placeholder="${esc(t("gn_search"))}" value="${esc(gnQ)}">` +
    (gnQ ? "" : `<div class="gntabs">${levels.map(lv => `<button data-gnlv="${lv}" aria-pressed="${lv === gnLv}">${lv}</button>`).join("")}</div>`) +
    (hits.length ? hits.map(({l, lv}) => `<div class="gnl"><h3>${esc(uiLabel(l.t))}<small>${gnQ ? lv + " · " : ""}${esc(kname(l.k))}</small></h3><p>${md(uiNote(l.b))}</p><ul>${ex(l)}</ul></div>`).join("") : `<p class="note">${esc(t("gn_empty"))}</p>`) +
    `<div class="vabtns">${stBackBtn()}</div>`;
  const s = $("gnSearch");
  s.addEventListener("input", () => { gnQ = s.value; const pos = s.selectionStart; gnRender(); const n = $("gnSearch"); n.focus(); try{ n.setSelectionRange(pos, pos); }catch(e){} });
}

/* ---------- clicks ---------- */
document.addEventListener("click", e => {
  if($("stSheet").hidden){
    if(e.target.closest("#frPlace")){ e.preventDefault(); PL = null; studyOpen("place"); }
    else if(e.target.closest("#stReview")) $("mistakesBtn").click();
    return;
  }
  if(e.target.id === "stSheet" || e.target.closest("#stClose")) return studyClose();
  const st = e.target.closest("[data-st]");
  if(st){
    const v = st.dataset.st;
    if(v === "menu"){ stView = "menu"; return stRender(); }
    if(v === "place"){ PL = null; stView = "place"; return stRender(); }
    if(v === "notes"){ gnQ = ""; stView = "notes"; return stRender(); }
    studyClose();
    if(v === "mist") return $("mistakesBtn").click();
    if(v === "book") return $("bookBtn").click();
    if(v === "stats") return $("statsBtn").click();
    if(v === "backup"){ const p = $("backupPanel"); if(p){ p.open = true; try{ p.scrollIntoView({behavior:"smooth", block:"start"}); }catch(err){} } return; }
  }
  const pl = e.target.closest("[data-pl]");
  if(pl){
    const v = pl.dataset.pl;
    if(v === "go"){ PL.started = true; return plRender(); }
    if(v === "start") return plFinish();
    if(v === "menu"){ studyClose(); setup.level = PL.result; if($("frSheet") && !$("frSheet").hidden) frClose(); else renderMenu(); return; }
  }
  const po = e.target.closest("[data-plo]");
  if(po && PL && !PL.result){
    const i = +po.dataset.plo, q = PL.qs[PL.qi];
    return plAnswer(i >= 0 && q.opts[i].ok);
  }
  const lv = e.target.closest("[data-gnlv]");
  if(lv){ gnLv = lv.dataset.gnlv; return gnRender(); }
});
document.addEventListener("keydown", e => { if(e.key === "Escape" && !$("stSheet").hidden) studyClose(); });
$("uiSel").addEventListener("change", () => { if(!$("stSheet").hidden) setTimeout(stRender, 0); });

/* the first-run sheet offers the level check once a course is picked */
frRender = wrap("frRender", "study", frRender, orig => function(){
  orig.apply(this, arguments);
  const btns = $("frBtns");
  if(btns && $("frGo") && !$("frPlace")){
    const b = document.createElement("button"); b.className = "ghost"; b.id = "frPlace"; b.textContent = t("pl_fr");
    $("frGo").after(b);
  }
});
/* "Review N mistakes" under the Start card */
renderMenu = wrap("renderMenu", "study", renderMenu, orig => function(){
  orig.apply(this, arguments);
  const n = (profile.mistakes || []).length, anchor = $("goChange") || $("goCard");
  let r = $("stReview");
  if(n >= 3 && anchor){
    if(!r){ r = document.createElement("button"); r.id = "stReview"; r.type = "button"; r.className = "streview"; anchor.after(r); }
    r.textContent = t("st_review", {n}); r.hidden = false;
  } else if(r) r.hidden = true;
});

if(window.__PGM_TEST) window.__study = {studyOpen, studyClose, plQuestions, plStart, plAnswer, get PL(){ return PL; }, gnRender, setQ:v => { gnQ = v; }, ev:x => eval(x)};
