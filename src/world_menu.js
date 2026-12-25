/* ===================== The menu: a picture for every mode (3.9) =====================
   The modes used to be a list of thirteen texts far down the page, with the level, the lists to choose from and the Start
   button below it. Now they are thirteen pictures right under the Start card. A tap opens one in place: what it is, how far
   you are, the level and Play. Play goes on where you left off; what comes next is the game's business. Lists to choose
   from (an island, a conversation, a story stage, a pattern) are in Sandbox only.

     #wmBox      the grid. A tile is .wm with a button .wm-t (picture and name); the open one is .wm.on and also has .wm-b
     #wmPark     where the panels of the modes (#levelGroup, #gymGroup, #customGroup) wait while no card shows them
     .wm-fold    Sandbox's settings, folded: the summary says what is set
     profile.wd.set   the course, the mode and the level of each course, so the menu opens the way it was left

   The old list (#modes, #modesMore) stays in the page, hidden: other files put their badges and new names on it, and the
   tests pick their modes there. Without this layer (tests, unless __WD_FORCE) the menu is the old one. */
Object.assign(I18N.en, {
  wm_h:"Modes", wm_play:"Play", wm_cont:"Continue", wm_over:"Start over", wm_sure:"Tap again to start over", wm_close:"Close",
  wm1:"Mixed questions from the whole level. Every right answer waters Leo's garden.",
  wm16:"A town lost its words, and you bring them back. New lessons start here.",
  wm3:"Three hearts, no hints, from A1 to the top. How high can you climb?",
  wm4:"Prices, dates, times and sums at Rosa's market stall.",
  wm5:"Fifty words for every level, each with its photo.",
  wm6:"Fifteen phrases about one part of your life. The island fills up as you learn them by heart.",
  wm7:"Verb forms, tense by tense. Every right answer is one stop closer to the station.",
  wm7z:"个, 本, 张 and the other little words Chinese needs. Every right answer is one stop closer to the station.",
  wm8:"Words that look or sound alike. Light the lanterns to find the right way.",
  wm10:"Three grammar points picked for you. Every right answer puts more weight on the bar.",
  wm11:"Build sentences out of word cards and beat three foes. Long sentences and right answers in a row hit harder.",
  wm12:"Talk to the people in town, one reply at a time.",
  wm9:"Decide everything yourself: what you drill, how you answer, how long it lasts.",
  wmpd:"One sentence at a time: type it until it sticks, then say it from memory.",
  wm_best:"Best so far: {n} kg", wm_pd:"{n} of {d} patterns learned", wm_rounds:"Questions",
  wm_one:"Choose one thing", wm_oneN:"Play exactly this, whatever comes next.", wm_isl:"An island", wm_talk:"A conversation", wm_stage:"A stage of the story", wm_pat:"A pattern drill",
  wm_islT:"Choose an island", wm_talkT:"Choose a conversation", wm_on:"{n} on", wm_allon:"All on", wm_exact:"{n} picked", wm_nothing:"Nothing picked", wm_noend:"No end", wm_q:"{n} questions", wm_heart:"{n} hearts", wm_ends:"{n} of 2 endings"
});
Object.assign(I18N.es, {
  wm_h:"Modos", wm_play:"Jugar", wm_cont:"Continuar", wm_over:"Empezar de nuevo", wm_sure:"Toca otra vez para empezar de nuevo", wm_close:"Cerrar",
  wm1:"Preguntas variadas de todo el nivel. Cada acierto riega el jardín de Leo.",
  wm16:"Un pueblo perdió sus palabras y tú se las devuelves. Las lecciones nuevas empiezan aquí.",
  wm3:"Tres corazones, sin pistas, desde A1 hasta la cima. ¿Hasta dónde subes?",
  wm4:"Precios, fechas, horas y sumas en el puesto de Rosa.",
  wm5:"Cincuenta palabras por nivel, cada una con su foto.",
  wm6:"Quince frases sobre una parte de tu vida. La isla se llena a medida que las aprendes de memoria.",
  wm7:"Formas verbales, tiempo por tiempo. Cada acierto te acerca una parada a la estación.",
  wm7z:"个, 本, 张 y las demás palabritas que el chino necesita. Cada acierto te acerca una parada a la estación.",
  wm8:"Palabras que se parecen o suenan igual. Enciende los faroles para encontrar el camino.",
  wm10:"Tres puntos de gramática elegidos para ti. Cada acierto pone más peso en la barra.",
  wm11:"Forma frases con cartas de palabras y vence a tres rivales. Las frases largas y los aciertos seguidos pegan más fuerte.",
  wm12:"Habla con la gente del pueblo, una respuesta a la vez.",
  wm9:"Decide todo tú: qué practicas, cómo respondes y cuánto dura.",
  wmpd:"Una frase a la vez: escríbela hasta que se te quede y luego dila de memoria.",
  wm_best:"Tu mejor marca: {n} kg", wm_pd:"{n} de {d} patrones aprendidos", wm_rounds:"Preguntas",
  wm_one:"Elegir una sola cosa", wm_oneN:"Juega justo esto, toque lo que toque.", wm_isl:"Una isla", wm_talk:"Una conversación", wm_stage:"Una etapa de la historia", wm_pat:"Un patrón",
  wm_islT:"Elige una isla", wm_talkT:"Elige una conversación", wm_on:"{n} activos", wm_allon:"Todo activado", wm_exact:"{n} elegidos", wm_nothing:"Nada elegido", wm_noend:"Sin final", wm_q:"{n} preguntas", wm_heart:"{n} corazones", wm_ends:"{n} de 2 finales"
});
const WM_IDS = [16, 1, 12, 11, 5, 6, 4, 7, 8, 10, 3, "pd", 9], WM_PD = {ico:"🔁", color:"#FFCF70"};
const wmColor = id => id === "pd" ? WM_PD.color : (MODES.find(m => m.id === id) || {}).color || "#B9AEFF";
/* names come from the old list: other files rename a card there (Mandarin's measure words) */
const wmName = id => { const b = id === "pd" ? $("pdOpen") : document.querySelector(`#menu .mode[data-mode="${id}"]`), n = b && b.querySelector("b"); return n && n.textContent || modeName(id); };
const wmText = id => t(id === 7 && LANG_CODE[setup.target] === "zh" ? "wm7z" : "wm" + id);
const wmTwo = () => !!TPS.on;

/* ---------- the pictures ----------
   A tile is a piece of the strip its mode has during a game, with things already growing in it. */
const wmTen = got => Object.assign(wdRound(1), {n:got.length, r:got.length, got});
function wmDemo(id){
  const st = {mode:id, target:setup.target, native:setup.native, level:"A1", status:"playing", clock:"off", stats:{answered:9, correct:8, streak:3, best:3}, hp:3, srs:[], syllabus:[], done:[], met:[], cycles:0, current:null, rd:wmTen(Array(5).fill(1))};
  if(id === 4) st.rd = wmTen(["7", "$12", "8:30", "50", "3"]);
  if(id === 5) st.rd = wmTen(["☕", "🐶", "🌧️", "🍎", "🚲", "🏠", "🐟", "🎸"]);
  if(id === 6){ st.islandId = islandsFor(setup.target)[0].id; st.syllabus = Array.from({length:15}, (_, i) => "p" + i); st.done = st.syllabus.map((_, i) => i < 12); }
  if(id === 9){ st.custom = {rounds:0, hearts:0}; st.rd = wmTen(Array(10).fill(1)); }
  if(id === 10){ st.gym = {rounds:15, picks:[]}; st.level = "A1"; }
  if(id === 11) st.card = {foe:0, hp:100, max:170, chain:2, best:2, dealt:70};
  if(id === 12) st.dlg = {order:["cafe"], si:0, ti:0, right:0, asked:0};
  return st;
}
/* which part of the strip a tile shows: x, y, width, height */
const WM_BOX = {1:[78, 158, 236, 153], 3:[84, 96, 268, 174], 4:[-92, 140, 270, 175], 5:[176, 134, 264, 172], 6:[-116, 136, 270, 175], 7:[60, 150, 250, 162], 8:[74, 142, 262, 170], 9:[-60, 126, 500, 188], 10:[58, 92, 336, 218], 11:[36, 122, 290, 188], 12:[52, 112, 322, 209], 16:[60, 126, 286, 186], pd:[-76, 112, 262, 170]};
function wmLayers(d, st, mood){
  const at = (x, y, k, svg) => svg ? `<g transform="translate(${x} ${y}) scale(${k} ${Math.abs(k)})">${svg}</g>` : "", who = d.who(st, mood || "happy"), put = near => who.filter(x => (x[0][0] === "+") === near).map(x => at(...x.slice(1))).join("");
  return d.back(st) + (d.slots ? d.slots(st).map(x => at(...x)).join("") : "") + put(false) + (d.front ? d.front(st) : "") + put(true);
}
function wmArt(id){
  const code = LANG_CODE[setup.target];
  if(id === 16) return talePlace("village", {plain:1, word:wdSign("village", code)}) + TA.g("translate(150 304) scale(.66)", TA.actor("leo", "happy")) + TA.g("translate(256 304) scale(-.66 .66)", TA.actor("nia", "happy"));
  if(id === "pd") return WA.place.wire() + WA.place.wires() + TA.g(`translate(-40 ${WA.wireY(-40) + 2}) scale(.62)`, TA.actor("pico", "cheer")) + [2, 2, 1, 1, 0].map((s, i) => { const x = 34 + i * 54; return TA.g(`translate(${x} ${WA.wireY(x)}) scale(1.35)`, WA.bird(i, s)); }).join("");
  const st = wmDemo(id);
  if(id === 8){ const it = ((TRICKY[code] || {}).A1 || []).find(x => x && x.o && x.o.length > 1 && x.o.every(w => String(w).length < 8)), o = it ? it.o : ["?", "?"];
    return WA.place.wood() + Array.from({length:10}, (_, i) => TA.g(`translate(${-46 + i * 44} 290)`, WA.lantern(i < 5))).join("") + TA.g("translate(236 300) scale(1.1)", WA.signpost(o[0], o[1])) + TA.g("translate(134 304) scale(.66)", TA.actor("leo", "think")); }
  // the two who fight stand closer together than in a game
  if(id === 11) return WA.place.arena({k:0}) + TA.g("translate(112 306) scale(.7)", TA.actor("leo", "happy")) + TA.g("translate(256 306) scale(.9)", WA.foe(0, "angry"));
  return wmLayers(WD[id], st, id === 10 ? "cheer" : "happy");
}
const wmSvg = (box, body, how) => `<svg viewBox="${box}" preserveAspectRatio="xMidYMax ${how || "slice"}" aria-hidden="true" focusable="false">${body}</svg>`;
/* drawn once and kept: the menu is rendered again with every tap. Drawing waits until the page is up. */
const wmKept = new Map();
let wmQueue = [], wmTimer = 0;
function wmPic(id){
  const key = [id, id === 8 || id === 12 || id === 16 || id === 6 ? setup.target : ""].join("|");
  let el = wmKept.get(key);
  if(!el){
    el = document.createElement("span"); el.className = "wm-p"; el.dir = "ltr"; wmKept.set(key, el);
    const draw = () => { if(el.firstChild) return; try{ el.innerHTML = wmSvg(WM_BOX[id].join(" "), wmArt(id)); }catch(e){} };
    el.wmDraw = draw;
    if(window.__PGM_TEST) draw(); else { wmQueue.push(draw); clearTimeout(wmTimer); wmTimer = setTimeout(wmPump, 60); }
  }
  return el;
}
function wmPump(){ const f = wmQueue.shift(); if(!f) return; f(); wmTimer = setTimeout(wmPump, 0); }

/* ---------- how far you are ---------- */
/* what Play would go on with, or null */
function wmGot(id){
  if(id === "pd" || wmTwo() || profile.clock === "attack") return null;
  const m = id === 1 ? setup.mode === 2 ? 2 : 1 : id;
  if(id === 9 || id === 16) return S && S.status === "playing" && S.mode === id && S.target === setup.target && S.native === setup.native && (id === 9 || S.level === setup.level) ? {now:true} : null;
  return wdSaved(m, setup.target, setup.native, setup.level, id === 6 ? wdIsland(setup.target, setup.native) : "");
}
/* the state it was left in, good enough for a picture and a line of text */
function wmState(id, got){
  if(!got) return null;
  if(got.now) return S;
  const st = {mode:id, target:setup.target, native:setup.native, level:setup.level, status:"playing", clock:"off", stats:{answered:0, correct:0, streak:0, best:0}, hp:3, srs:[], done:[], met:[], cycles:0, current:null};
  if(id === 6){ st.islandId = wdIsland(setup.target, setup.native); st.island = (ISLANDS.find(i => i.id === st.islandId) || {})[LANG_CODE[setup.native]] || ""; }
  try{ return wdWake(st, got.o); }catch(e){ return null; }
}
/* [how many, of how many, in words] or just a line of text */
function wmFar(id, st){
  const code = LANG_CODE[setup.target];
  if(id === "pd"){ const n = (typeof DRILLS === "undefined" ? [] : DRILLS).filter(d => { const x = (profile.drills || {})[code + "|" + d.id]; return x && x.done > 0; }).length; return n ? [n, DRILLS.length, t("wm_pd", {n, d:DRILLS.length})] : null; }
  if(id === 3){ const b = +wdP().best[code] || 0; return b ? t("wd3_old", {n:b}) : null; }
  if(id === 10){ const lv = gymPlan(setup.target, gymPref(setup.target)).lv, all = lv ? gymLessons(setup.target, lv) : [], n = all.filter(x => gymSolid(setup.target, lv, x)).length; return all.length ? [n, all.length, t("gLvSolid", {lv, s:n, n:all.length})] : null; }
  if(!st) return null;
  if(id === 1){ const g = wdStages(st), n = g.filter(x => x === 3).length, up = g.filter(x => x && x < 3).length; return [n, g.length, t("wd1_all", {lv:st.level, n, d:g.length}) + (up ? " · " + t("wd1_grow", {n:up}) : "")]; }
  if(id === 4) return wdBar(st, "wd4_all"); if(id === 7) return wdBar(st, "wd7_all"); if(id === 8) return wdBar(st, "wd8_all");
  if(id === 5) return [st.vocabCleared || 0, 50, t("wd5_all", {lv:st.level, n:st.vocabCleared || 0, d:50})];
  if(id === 6){ const g = wdIsle(st), n = g.filter(x => x === 3).length; return [n, g.length, t("wd6_all", {n, d:g.length, name:uiLabel(st.island)})]; }
  if(id === 11) return [st.card.foe, CARD_FOES.length, t("wd11_foes", {n:st.card.foe, d:CARD_FOES.length})];
  return null;
}

/* ---------- the grid ---------- */
let wmOpen = 0, wmLast = null, wmLevel = "";      // wmLevel: the level chosen before Island Hopper, which has only one
const WM_PARK = ["levelGroup", "gymGroup", "customGroup", "islandGroup"];
(() => {
  if(!wdHere()) return;
  const box = document.createElement("section"); box.id = "wmBox"; box.className = "group"; box.setAttribute("aria-labelledby", "wmH");
  box.innerHTML = `<h2 id="wmH"></h2><div id="wmGrid"></div>`;
  const park = document.createElement("div"); park.id = "wmPark"; park.hidden = true;
  $("goChange").after(box); box.after(park);
  $("menu").classList.add("wm-menu");
  const lang = $("targetSel").closest("section"); lang.id = "wmLang"; box.before(lang);      // the course stands right above the modes: everything below depends on it
  box.addEventListener("click", wmClick);
})();
function wmPark(){ if(!$("wmPark")) return; if($("syBox")) $("levelGroup").append($("syBox")); $("wmPark").append(...WM_PARK.map($).filter(Boolean), $("startNote")); }
function wmDraw(){
  const grid = $("wmGrid"), cur = wdM(setup.mode);
  if(!grid) return;
  // somebody else chose a mode (the welcome sheet, a link to Sandbox): show its card
  if(wmLast !== null && wmLast !== cur && wmOpen !== "pd") wmOpen = cur;
  if(wmOpen && wmOpen !== "pd" && wmOpen !== cur) wmOpen = cur;
  wmLast = cur;
  $("wmH").textContent = t("wm_h");
  $("menu").classList.toggle("wm-known", (profile.answered || 0) > 0);
  if(!grid.children.length) grid.innerHTML = WM_IDS.map(id => `<div class="wm" data-id="${id}" style="--c:${wmColor(id)}"><button type="button" class="wm-t" data-wm="${id}"><span class="wm-n"><b></b></span></button></div>`).join("");
  for(const el of grid.children){
    const id = el.dataset.id === "pd" ? "pd" : +el.dataset.id, on = wmOpen === id, b = el.firstChild, was = el.classList.contains("on");
    el.classList.toggle("on", on); b.setAttribute("aria-expanded", String(on));
    b.querySelector("b").textContent = wmName(id);
    const old = b.querySelector(".wm-p");
    if(on) wmCard(el, id, !was);
    else {
      if(el.children[1]) el.children[1].remove();
      const pic = wmPic(id); if(old !== pic){ if(old) old.remove(); b.prepend(pic); }
    }
    wmBadge(b, id);
  }
  if(!wmOpen) $("wmPark").before($("startNote"));
}
/* "Start here", until the first game is over (firstrun.js decides) */
function wmBadge(b, id){
  const src = document.querySelector(`#modes .mode[data-mode="${id}"] .frbadge:not([hidden])`); let x = b.querySelector(".wm-new");
  if(!src){ if(x) x.remove(); return; }
  if(!x){ x = document.createElement("i"); x.className = "wm-new"; b.append(x); }
  x.textContent = src.textContent;
}
/* the open one */
function wmCard(el, id, fresh){
  const b = el.firstChild, got = wmGot(id), st = wmState(id, got), far = wmFar(id, st), d = id === "pd" ? null : WD[id];
  const pic = document.createElement("span"); pic.className = "wm-p big"; pic.dir = "ltr";
  let body = "";
  try{ if(st && d) body = wmLayers(d, st); }catch(e){}
  if(id === 16) pic.innerHTML = wmStory() || wmSvg("-20 96 440 216", wmArt(id));
  else pic.innerHTML = wmSvg(id === "pd" ? "-110 113 480 197" : body ? d.box || WA_BAND : id === 6 ? "-130 122 560 190" : id === 11 ? "-60 112 500 196" : "-40 112 480 196", body || wmArt(id), body ? "meet" : "");
  const old = b.querySelector(".wm-p"); if(old) old.replaceWith(pic); else b.prepend(pic);
  let box = el.children[1];
  if(!box){ box = document.createElement("div"); box.className = "wm-b"; el.append(box); }
  const ms = id === "pd" ? 0 : luP().mstar[luModeKey(id)] || 0, rk = ms ? luRank(ms) : null;
  box.innerHTML = `<p class="wm-d">${esc(wmText(id))}</p>` +
    (Array.isArray(far) ? `<div class="wd-all"><div class="bar"><i style="width:${Math.round(100 * far[0] / Math.max(1, far[1]))}%"></i></div><small>${esc(far[2])}</small></div>` : far ? `<p class="wm-far">${esc(far)}</p>` : "") +
    `<div class="wm-slot"></div>
    <button type="button" class="primary" data-wmgo="${id}">${esc(t(got ? "wm_cont" : "wm_play"))}${got && st && d && st.status === "playing" ? ` <small>${esc(wmProg(d, st))}</small>` : ""}</button>
    ${got && id !== 16 ? `<button type="button" class="wm-over" data-wmover="${id}">${esc(t("wm_over"))}</button>` : ""}` +
    (rk ? `<p class="wm-rank">${rk.ico ? rk.ico + " " : ""}${ms} ⭐${rk.next ? ` · ${esc(t("luNextRank", {n:rk.next.need, rank:rk.next.name}))}` : ""}</p>` : "");
  box.querySelector(".primary").after($("startNote"));
  if(id === 16 && $("syBox")) box.append($("syBox"));      // the chapters to read again come after Play
  const slot = box.querySelector(".wm-slot");
  if(id === 9) box.querySelector(".wm-rank")?.remove();
  if(id === 10) slot.append($("gymGroup"));
  else if(id === 9) slot.append($("customGroup"));
  else if(id !== "pd" && id !== 3 && id !== 6) slot.append($("levelGroup"));
  if(!slot.children.length) slot.remove();
  slot.classList.toggle("wm-going", !!got);
  // the levels finished in this mode
  const code = LANG_CODE[setup.target]; for(const x of $("levels").children) x.classList.toggle("wm-ok", !!wdP().lv[[id, code, x.dataset.lv].join("|")]);
  if(fresh){ el.classList.add("new"); setTimeout(() => el.classList.remove("new"), 700); }
}
const wmProg = (d, st) => { try{ return st.rd && st.rd.n || st.mode > 8 || st.mode === 3 ? d.prog(st) : ""; }catch(e){ return ""; } };
/* the chapter that comes next, as on the Start card */
function wmStory(){
  try{
    const code = LANG_CODE[setup.target], all = syStages(code, setup.level), sg = all.find(x => x.cur) || all.find(x => x.stars < 3) || all[0], ch = sg && tlChapter(sg.lv, sg.ch);
    if(!ch) return "";
    const mine = all.filter(x => x.ch === sg.ch), n = mine.filter(x => x.done).length;
    return `<span class="wm-scene" style="--p:${n / Math.max(1, mine.length)}">${tlScene(ch, code, n === mine.length, "-20 96 440 216")}<span class="tl-leo">${tlActor("leo", "happy")}</span></span>`;
  }catch(e){ return ""; }
}
function wmClick(e){
  const b = e.target.closest("[data-wm],[data-wmgo],[data-wmover]"); if(!b) return;
  if(b.dataset.wm){
    const id = b.dataset.wm === "pd" ? "pd" : +b.dataset.wm, el = b.parentNode;
    try{ Sound.unlock(); Sound.tap(); }catch(err){}
    if(wmOpen === id) wmOpen = 0;
    else { wmOpen = id; if(id !== "pd"){ if(!(id === 1 && setup.mode === 2)) setup.mode = id; wmLast = wdM(setup.mode); } }
    wmKeep = [b.dataset.wm]; renderMenu();
    if(wmOpen === id) wmShow(el);
    return;
  }
  const id = (b.dataset.wmgo || b.dataset.wmover) === "pd" ? "pd" : +(b.dataset.wmgo || b.dataset.wmover);
  if(b.dataset.wmgo) return wmGo(id);
  if(!b.classList.contains("sure")){ b.classList.add("sure"); b.textContent = t("wm_sure"); setTimeout(() => { if(b.isConnected){ b.classList.remove("sure"); b.textContent = t("wm_over"); } }, 4000); return; }
  try{ Sound.start(); }catch(err){}
  wdStartOver();
}
let wmKeep = null;
/* the whole card in view, its Play button first of all */
function wmShow(el){
  const go = () => {
    const r = el.getBoundingClientRect(), h = window.innerHeight, y = r.height + 24 > h || r.top < 0 ? r.top - 12 : r.bottom > h - 12 ? r.bottom - h + 12 : 0;
    if(y) window.scrollBy({top:y, behavior:animOn && !matchMedia("(prefers-reduced-motion:reduce)").matches ? "smooth" : "auto"});
  };
  requestAnimationFrame(go);
}
function wmGo(id){
  try{ Sound.unlock(); }catch(e){}
  if(id === "pd") return $("pdOpen").click();
  if((id === 9 || id === 16) && wmGot(id)) return $("continueBtn").click();
  $("startBtn").click();
}

/* ---------- Dialogues: after two talks one that can end in two ways (missions.js) ---------- */
const wmEnds = (code, m) => { const v = (profile.missions || {})[code + "|" + m.id]; return v && Array.isArray(v.best) ? v.best.filter(x => x >= 0).length : 0; };
window.addEventListener("click", e => {      // on the window: missions.js looks at the pick on the document
  if(!e.target.closest || !e.target.closest("#startBtn") || !wdHere() || setup.mode !== 12 || wmTwo() || dlgPick || profile.clock === "attack") return;
  if(wdSaved(12, setup.target, setup.native, setup.level, "")) return;
  const p = wdP(), code = LANG_CODE[setup.target], two = msScenes().find(m => wmEnds(code, m) < 2);
  if(two && (p.talks || 0) >= 2){ p.talks = 0; dlgSetPick(MS_PRE + two.id); setTimeout(() => dlgSetPick(""), 0); }
  else p.talks = (p.talks || 0) + 1;
  try{ saveProfile(); }catch(e){}
}, true);

/* ---------- Sandbox ---------- */
/* its panel in folds: every head says what is set, so nothing has to be opened to know */
const wmFolds = new Set();
function wmSand(){
  const el = $("customBody"); if(!el || !wdHere() || el.querySelector(".wm-fold")) return;
  const cfg = curCfg(), pts = ptSel(cfg, LANG_CODE[setup.target]).filter(k => ptFind(setup.target, k)).length, heads = [...el.querySelectorAll(":scope > h3")], next = (h, n) => { const a = []; let x = h.nextElementSibling; while(x && a.length < n && x.tagName !== "H3"){ a.push(x); x = x.nextElementSibling; } return a; };
  const [pre, what, lvs, games, rules, ans, help] = heads; if(!help) return;
  const fold = (id, title, sum, nodes) => {
    const d = document.createElement("details"); d.className = "wm-fold"; d.open = wmFolds.has(id);
    d.innerHTML = `<summary><b>${esc(title)}</b><small>${esc(sum)}</small></summary>`; d.append(...nodes);
    d.addEventListener("toggle", () => { d.open ? wmFolds.add(id) : wmFolds.delete(id); });
    return d;
  };
  const text = h => (h.firstChild.textContent || "").trim(), n = sel => el.querySelectorAll(sel).length, val = k => { const s = el.querySelector(k); return s ? s.options[s.selectedIndex].textContent.trim() : ""; };
  const chips = next(what, 1), lvc = next(lvs, 1), exact = $("cPts"), g = next(games, 1), src = CSRC.filter(s => cfg.sources[s.id]), on = n("[data-cg].on"), off = n('.ctog input:not([data-cb="strict"]):not(:checked)');
  const out = [];
  out.push(fold("what", text(what), pts ? t("wm_exact", {n:pts}) : (src.length === CSRC.length ? t("wm_allon") : src.map(s => t("cs_" + s.id)).join(", ")) + " · " + cfg.levels.join(", "), [chips[0], lvc[0], exact].filter(Boolean)));
  const all = games.querySelector("small"); if(all) g[0].before(all);
  out.push(fold("games", text(games), t("wm_on", {n:on}), [all, g[0]].filter(Boolean)));
  const box = rules.nextElementSibling, timed = val('[data-ctime]');
  out.push(fold("rules", text(rules), [cfg.rounds ? t("wm_q", {n:cfg.rounds}) : t("wm_noend"), cfg.hearts ? t("wm_heart", {n:cfg.hearts}) : "", /^t:0$/.test((el.querySelector("[data-ctime]") || {}).value) ? "" : timed].filter(Boolean).join(", "), [box]));
  out.push(fold("ans", text(ans), val('[data-cs="answer"]'), [ans.nextElementSibling]));
  const hb = help.nextElementSibling, ho = hb.querySelectorAll("input:not(:checked)").length;
  out.push(fold("help", text(help), ho ? t("wm_on", {n:hb.querySelectorAll("input:checked").length}) : t("wm_allon"), [hb]));
  const one = document.createElement("div"); one.className = "wm-one";
  one.innerHTML = `<p class="note">${esc(t("wm_oneN"))}</p><div class="chips"><button type="button" class="chip" data-wmsand="talk">💬 ${esc(t("wm_talk"))}</button><button type="button" class="chip" data-wmsand="isl">🏝️ ${esc(t("wm_isl"))}</button><button type="button" class="chip" data-tlsand="1">🗺️ ${esc(t("wm_stage"))}</button><button type="button" class="chip" data-pdsand="1">🔁 ${esc(t("wm_pat"))}</button></div>`;
  out.push(fold("one", t("wm_one"), "", [one]));
  const presets = next(pre, 1), save = el.querySelector(".csave"), warn = el.querySelector("p.note.warn");
  el.replaceChildren(...[presets[0], ...out, warn, save].filter(Boolean));
}
renderCustom = wrap("renderCustom", "worldmenu", renderCustom, orig => function(){ const r = orig.apply(this, arguments); try{ wmSand(); }catch(e){} return r; });
/* the lists: an island, a conversation */
function wmIslands(){
  const nat = LANG_CODE[setup.native], code = LANG_CODE[setup.target], won = wdP().isl[code] || [];
  PracticeRoom.show(t("wm_islT"), langLabel(setup.target), `<div class="msStack">${islandsFor(setup.target).map(i => `<button type="button" class="ghost msCard" data-ms="go" data-id="${esc(i.id)}"><span><b>${esc(uiLabel(i[nat] || i.en))}</b><small>${won.includes(i.id) ? "✓" : ""}</small></span></button>`).join("")}</div>`,
    {go:b => { PracticeRoom.close(); setup.mode = 6; setup.island = b.dataset.id; $("startBtn").click(); }}, null, {ico:"🏝️", name:modeName(6), color:wmColor(6), lv:setup.level});
}
let wmTalkLv = "";
function wmTalks(lv){
  const lvs = levelsFor(12, setup.target), ui = dlgUi(), code = LANG_CODE[setup.target];
  wmTalkLv = lvs.includes(lv || wmTalkLv) ? lv || wmTalkLv : lvs.includes(setup.level) ? setup.level : lvs[0];
  const keep = setup.level; setup.level = wmTalkLv; const two = msScenes(); setup.level = keep;
  const row = (id, ico, name, note) => `<button type="button" class="ghost msCard" data-ms="go" data-id="${esc(id)}"><span><i aria-hidden="true">${ico}</i><b>${esc(name)}</b>${note ? `<small>${esc(note)}</small>` : ""}</span></button>`;
  PracticeRoom.show(t("wm_talkT"), langLabel(setup.target), `<div class="chips tl-lvs">${lvs.map(x => `<button type="button" class="chip${x === wmTalkLv ? " on" : ""}" data-ms="lv" data-lv="${x}" aria-pressed="${x === wmTalkLv}">${x}</button>`).join("")}</div>
    <div class="msStack wm-picks">${DLG.filter(d => d.lv === wmTalkLv).map(d => row(d.id, d.ico, d.t[ui] || d.t.en)).join("")}${two.map(m => row(MS_PRE + m.id, m.icon, m.title[ui] || m.title.en, t("wm_ends", {n:wmEnds(code, m)}))).join("")}</div>`, {
    lv:b => wmTalks(b.dataset.lv),
    go:b => {
      const id = b.dataset.id, lv = wmTalkLv; PracticeRoom.close();
      setup.mode = 12; setup.level = lv; dlgSetPick(id);
      try{ if(id.startsWith(MS_PRE)) $("startBtn").click(); else wdStartOver(); } finally { dlgSetPick(""); }
    }
  }, null, {ico:"💬", name:modeName(12), color:wmColor(12), lv:wmTalkLv});
}
$("customBody").addEventListener("click", e => { const b = e.target.closest("[data-wmsand]"); if(b) b.dataset.wmsand === "isl" ? wmIslands() : wmTalks(); });

/* ---------- the menu opens the way it was left ---------- */
function wmRemember(){
  const p = wdP(), code = LANG_CODE[setup.target], old = p.set || {}, now = {m:setup.mode, t:setup.target, n:setup.native, lv:Object.assign({}, old.lv, {[code]:wmLevel || setup.level})};
  if(JSON.stringify(old) === JSON.stringify(now)) return;
  p.set = now; try{ saveProfile(); }catch(e){}
}
function wmRecall(){
  const set = wdP().set, o = S && S.status === "playing" ? {m:S.mode, t:S.target, n:S.native, lv:Object.assign({}, (set || {}).lv, /^(3|6|10)$/.test(S.mode) ? {} : {[LANG_CODE[S.target]]:S.level})} : set;
  if(!o || !LANG_CODE[o.t] || !LANG_CODE[o.n]) return;
  setup.target = o.t; setup.native = o.n;
  if(MODES.some(m => m.id === o.m)) setup.mode = o.m;
  const lv = (o.lv || {})[LANG_CODE[o.t]]; if(LEVELS.includes(lv)) setup.level = lv;
  fillLangSelects();
}
/* another course: the level this player has there */
for(const id of ["targetSel", "nativeSel"]) $(id).addEventListener("change", () => {
  if(!wdHere()) return;
  const lv = ((wdP().set || {}).lv || {})[LANG_CODE[setup.target]]; if(lv && lv !== setup.level && hasLevel(wdM(setup.mode), setup.target, lv)){ setup.level = lv; renderMenu(); }
});

/* ---------- layers ---------- */
let wmBusy = false, wmReady = false;      // ready once the saved game and the remembered course are known (wmBoot)
renderMenu = wrap("renderMenu", "worldmenu", renderMenu, orig => function(){
  if(!wmReady || wmBusy) return orig.apply(this, arguments);      // busy: a layer below starts over (langs.js)
  const a = document.activeElement, at = wmKeep ? `[data-wm="${wmKeep[0]}"]` : a && a.closest && a.closest("#wmBox") ? ["lv", "glv", "wm", "wmgo"].filter(k => k in a.dataset).map(k => `[data-${k}="${a.dataset[k]}"]`)[0] : "";
  wmKeep = null; wmPark(); wmBusy = true;
  if(wmLevel && setup.mode !== 6){ setup.level = wmLevel; wmLevel = ""; } else if(!wmLevel && setup.mode === 6) wmLevel = setup.level;
  let r; try{ r = orig.apply(this, arguments); } finally { wmBusy = false; }
  try{ wmDraw(); wmRemember(); }catch(e){ console.warn("menu", e); }
  if(at){ const b = document.querySelector("#wmBox " + at); if(b && document.activeElement !== b) wdFocus(b); }
  return r;
});
/* the Start card: the place of the run it goes on with */
goRender = wrap("goRender", "worldmenu", goRender, orig => function(){
  const r = orig.apply(this, arguments), go = $("goCard"); if(!go || !wmReady) return r;
  const run = S && S.status === "playing", m = wdM(run ? S.mode : setup.mode); if(m === 16) return r;
  const d = WD[m]; let pic = $("goScene"); if(!d) return r;
  const got = run ? {now:true} : wmGot(m), st = run ? S : wmState(m, got); let body = "";
  try{ if(st && !(run && luTP())) body = wmLayers(d, st); }catch(e){}
  if(!pic){ pic = document.createElement("span"); pic.id = "goScene"; pic.dir = "ltr"; go.prepend(pic); }
  pic.innerHTML = wmSvg(body ? d.box || WA_BAND : "-40 112 480 196", body || wmArt(m));
  go.classList.add("tl");
  if(got && !run) $("goLabel").textContent = t("go_cont");
  const note = st && !(run && luTP()) ? wmProg(d, st) : "";
  $("goNote").textContent = note; $("goNote").hidden = !note;
  go.setAttribute("aria-label", $("goLabel").textContent + ": " + $("goInfo").textContent + (note ? ". " + note : ""));
  return r;
});
showMenu = wrap("showMenu", "worldmenu", showMenu, orig => function(){
  if(wmReady){ wmOpen = 0; if(S && MODES.some(m => m.id === S.mode)){ Object.assign(setup, {mode:S.mode, target:S.target, native:S.native}); if(S.mode !== 3 && S.mode !== 10 && S.mode !== 6 && hasLevel(wdM(S.mode), S.target, S.level)) setup.level = S.level; setup.island = ""; wmLast = wdM(S.mode); fillLangSelects(); } }
  const r = orig.apply(this, arguments);
  if(wmReady) renderMenu();
  return r;
});
/* once everything is loaded (boot.js calls this) */
function wmBoot(){
  if(!wdHere()) return;
  $("wmLang").before($("dailyCard"));      // the streak and the goal of the day above the modes, the rest below them
  $("wmPark").after(...["luCard", "stoCard"].map($).filter(Boolean));
  wmRecall();
  if(!profile.answered && !wdP().set && !S && setup.mode === 1) setup.mode = FR_MODE();      // nobody has played here yet: the big button starts where "Start here" points
  wmLast = wdM(setup.mode); wmReady = true; renderMenu();
}
/* the trophies used to sit under the question, for one run only: they are kept now, so they live with the other numbers */
renderStats = wrap("renderStats", "worldmenu", renderStats, orig => function(){
  orig();
  if(!wdHere()) return;
  let el = $("stTro");
  if(!el){ el = document.createElement("section"); el.id = "stTro"; el.className = "stcard"; $("stModes").parentNode.after(el); }
  const got = profile.bdg || [], all = BADGES.filter(b => b.id !== "echo10" || got.includes(b.id));      // there are no listening rounds to win any more
  el.innerHTML = `<h2>${esc(t("trophies"))} <small>${got.length}/${all.length}</small></h2><ul class="trophies">${all.map(b => { const has = got.includes(b.id);
    return `<li class="${has ? "got" : ""}"><span class="ti" aria-hidden="true">${has ? b.ico : "🔒"}</span><span><b>${esc(t("b_" + b.id))}</b><small>${esc(t("b_" + b.id + "_d"))}</small></span></li>`; }).join("")}</ul>`;
});
if(window.__PGM_TEST) window.__wm = {wmGot, wmState, wmFar, wmBoot, wmRecall, wmIslands, wmTalks, wmEnds, WM_IDS, get open(){ return wmOpen; }, set open(v){ wmOpen = v; renderMenu(); }};
