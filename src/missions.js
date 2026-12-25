/* The 🔀 branching scenes of Dialogues (they used to be a separate thing called Real-life missions). Your first
   reply picks the path, there are no hearts, and your replies go to the Phrasebook for spaced review. They are
   chips next to the level's other scenes and play in their own sheet, so the solo game and its save stay untouched. */
Object.assign(I18N.en, {
  msBrowse:"Back to Dialogues", msHow:"🔀 scenes branch: your first reply changes the conversation. There are no hearts, and your replies are saved to your Phrasebook.",
  msChoose:"Choose either reply. Both work.",
  msListen:"Listen", msShow:"Show meaning", msHide:"Hide meaning", msChange:"Change path", msStep:"Reply {n} of 3",
  msRight:"That fits!", msRetry:"Try another reply", msNext:"Continue", msEnd:"See how it ends",
  msScore:"{n} of 2 right on the first try", msKept:"Your three replies are in your Phrasebook.",
  msAgain:"Play again", msOther:"Try the other path", msPractice:"Review my replies", msBest:"Best first tries · {n}/2",
  msFocus:"Pick a reply", msClose:"Close"
});
Object.assign(I18N.es, {
  msBrowse:"Volver a Diálogos", msHow:"Las escenas con 🔀 se ramifican: tu primera respuesta cambia la conversación. No hay corazones y tus respuestas se guardan en tu libro de frases.",
  msChoose:"Elige una respuesta. Las dos son válidas.",
  msListen:"Escuchar", msShow:"Ver significado", msHide:"Ocultar significado", msChange:"Cambiar de camino", msStep:"Respuesta {n} de 3",
  msRight:"¡Eso encaja!", msRetry:"Prueba con otra respuesta", msNext:"Continuar", msEnd:"Ver el final",
  msScore:"{n} de 2 aciertos al primer intento", msKept:"Tus tres respuestas están en tu libro de frases.",
  msAgain:"Jugar de nuevo", msOther:"Probar el otro camino", msPractice:"Repasar mis respuestas", msBest:"Mejor resultado al primer intento · {n}/2",
  msFocus:"Elige una respuesta", msClose:"Cerrar"
});

// Pattern drills, the branching scenes and Phrasebook review play on this page: a full screen of its own that looks
// like the game (top bar, mode-coloured card) but never touches the solo game S.
const PracticeRoom = (() => {
  const el = $("practiceRoom");
  let from = "menu", scroll = 0, returnTo, cleanup = null;
  function runCleanup(){
    if(cleanup){ const fn = cleanup; cleanup = null; try{ fn(); }catch(e){} }
  }
  const btn = (act, label, style = "ghost") =>
    `<button type="button" data-ms="${act}" class="${style}">${esc(t(label))}</button>`;
  function close(){
    runCleanup();
    Narrator.stop();
    el.onclick = null;
    el.replaceChildren();
    if(el.hidden) return;
    showOnly(from);
    if(from === "book") renderBook();
    else { renderMenu(); refreshContinue(); }
    window.scrollTo(0, scroll);
    if(returnTo && returnTo.isConnected) returnTo.focus({preventScroll:true});
  }
  /* look = {ico, name, color, lv, n, d}: the mode's icon, name and colour, the level badge, and step n of d for the top bar. */
  function show(title, context, content, actions, back, look){
    runCleanup();
    Narrator.stop();
    el.classList.toggle("fresh", el.hidden);
    if(el.hidden){
      from = $("book").hidden ? "menu" : "book";
      scroll = window.scrollY || 0;
      returnTo = document.activeElement;
      showOnly("practiceRoom");
    }
    const {ico, name, color, lv, n, d, pic} = look;      // pic: a strip like the one the modes have (world_modes.js)
    el.style.setProperty("--gmc", color);
    el.innerHTML = `<header class="hud"><div class="hud-in">
        <div class="badge">${esc(lv || ico)}</div>
        <div class="hud-mid"><div class="lbl"><span>${esc(name)}</span><span>${d ? n + "/" + d : ""}</span></div>
          ${d ? `<div class="msTrack" aria-hidden="true">${Array.from({length:d}, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</div>` : ""}</div>
        <div class="hud-r"><button type="button" data-ms="close" class="iconbtn msClose" aria-label="${esc(t(from === "book" ? "rvBook" : "backMenu"))}">${from === "book" ? "✕" : "☰"}</button></div>
      </div>${pic && wdHere() ? pic : ""}</header>
      <main class="wrap"><section class="card challenge">
        <div class="ch-head"><span class="gico" aria-hidden="true">${ico}</span><h2 class="game" id="msHeading" tabindex="-1">${esc(title)}</h2></div>
        <div class="ch-body"><small class="msCtx">${esc(context)}</small>
        ${content}${back ? `<div class="msFoot">${btn("back",back.label,"msLink")}</div>` : ""}</div>
      </section></main>`;
    el.onclick = e => {
      const b = e.target.closest("button[data-ms]");
      if(!b || !el.contains(b) || b.disabled) return;
      const key = b.dataset.ms;
      if(key === "close") return close();
      if(key === "back") return back.go();
      if(key === "audio") return Narrator.say([{lang:b.dataset.lang, text:b.dataset.text}]);
      if(actions[key]) actions[key](b);
    };
    window.scrollTo(0, 0);
    $("msHeading").focus({preventScroll:true});
  }
  function onKey(e){
    if(e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
    if(e.key === "Escape"){ e.preventDefault(); close(); return; }
    const tag = e.target && e.target.tagName;
    if(tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const b = /^[1-3]$/.test(e.key) ? el.querySelector('[data-number="' + e.key + '"]') :
      e.key === "Enter" && !(e.target.closest && e.target.closest("button")) ? el.querySelector(".primary") : null;
    if(b){ e.preventDefault(); if(!e.repeat) b.click(); }
  }
  el.addEventListener("keydown", e => { e.stopPropagation(); onKey(e); });
  // A click on the background moves the focus to the body: the keys must keep working there.
  document.addEventListener("keydown", e => { if(!el.hidden && e.target === document.body) onKey(e); });
  const audio = (lang, text) => Narrator.available() ?
    `<button class="ghost msAudio" data-ms="audio" data-lang="${esc(lang)}" data-text="${esc(text)}" aria-label="${esc(t("msListen"))}">🔊</button>` : "";
  const phrase = (lang, text, reading) =>
    `<span class="msText" dir="auto" lang="${esc(lang)}">${esc(text)}</span>` +
    (reading ? `<small dir="ltr">${esc(reading)}</small>` : "");
  const language = code => langLabel(Object.keys(LANG_CODE).find(l => LANG_CODE[l] === code));
  return {el, btn, show, close, audio, phrase, language, onCleanup(fn){ cleanup = typeof fn === "function" ? fn : null; }};
})();

profile.missions = {};
// Branching scenes share dlgPick with the ordinary ones, as "ms:<id>". They are for one player.
const MS_PRE = "ms:";
let msChips;
const msScenes = () => TPS.on ? [] : MISSIONS.filter(m => m.lv === setup.level);
const msPicked = () => msScenes().find(m => MS_PRE + m.id === dlgPick);
(() => {
  const {el, btn, close, audio, phrase, language} = PracticeRoom;
  const DLG_MODE = MODES.find(m => m.id === 12);
  const show = (title, context, content, actions, n, mood) => PracticeRoom.show(title, context, content, actions, back,
    {ico:scene.icon, name:modeName(12), color:DLG_MODE.color, lv:scene.lv, n, d:3, pic:wdHere() ? wdMeet(scene.id, code, mood) : ""});
  const courses = ["es","en","fr","pt","zh","ar"];
  let code, scene, run;
  const note = obj => obj[dlgUi()];
  const meaning = row => row[uiPack() && UI.code !== code ? UI.code : code === "en" ? "es" : "en"];
  const reading = row => code === "zh" ? row.zr : code === "ar" ? row.an : "";
  const text = row => phrase(code, row[code], reading(row));
  const key = (m, c = code) => c + "|" + m.id;
  const back = {label:"msBrowse", go:toDialogues};
  const label = () => note(scene.title);
  const subtitle = step => [language(code), scene.lv, step].join(" · ");
  const turns = () => [scene.paths[run.route], ...scene.turns.map(t => t.replies[run.route])];
  function bubble(row, translate){
    return `<div class="msBubble"><div>${text(row)}<small class="msGloss" dir="auto" ${translate ? "" : "hidden"}>${esc(meaning(row))}</small></div>${audio(code,row[code])}</div>`;
  }
  // Backups can come from older builds. Never index content using unchecked save data.
  function progress(m, c = code){
    const value = profile.missions?.[key(m, c)] || {};
    const best = [0,1].map(i => [0,1,2].includes(value.best?.[i]) ? value.best[i] : -1);
    const r = value.run;
    const valid = r && [0,1].includes(r.route) && [0,1].includes(r.step) &&
      Number.isInteger(r.first) && r.first >= 0 && r.first <= r.step &&
      Array.isArray(r.bad) && r.bad.length <= 2 && r.bad.every(i => [0,1,2].includes(i) && i !== r.route);
    return {best, run:valid ? r : null};
  }
  function open(course, id){
    if(!profile.missions || Array.isArray(profile.missions)) profile.missions = {};
    code = courses.includes(course) ? course : "es";
    const m = MISSIONS.find(x => x.id === id);
    if(m) start(m);
  }
  function toDialogues(){
    setup.mode = 12;
    if(scene && levelsFor(12, setup.target).includes(scene.lv)) setup.level = scene.lv;
    close();
    renderMenu();
    $("levelGroup").scrollIntoView({block:"center"});
  }
  // Scene chips under the Dialogues level picker (dialog.js draws the row). Progress shows as ▶ (unfinished) or endings seen.
  msChips = picked => msScenes().map(m => {
    const p = progress(m, stCode()), n = p.best.filter(b => b >= 0).length, on = picked === m;
    return `<button type="button" class="chip ${on ? "on" : ""}" data-dsc="${MS_PRE + m.id}" aria-pressed="${on}">🔀 ${m.icon} ${esc(note(m.title))}${p.run ? " ▶" : n ? ` · ${n}/2` : ""}</button>`;
  }).join("");
  function start(m){
    scene = m;
    run = progress(m).run;
    ask();
  }
  function ask(){
    const turn = run && scene.turns[run.step], prompt = turn ? turn.ask[run.route] : scene.open;
    const options = turn ? turn.replies : scene.paths;
    const {best} = progress(scene);
    const order = stShuffle(options.map((_,i) => i));
    const choices = order.map((i,j) => {
      const gloss = turn ? "" : `<small class="msGloss" dir="auto" hidden>${esc(meaning(options[i]))}</small>`;
      const prior = !run && best[i] >= 0 ? `<small>✓ ${esc(t("msBest",{n:best[i]}))}</small>` : "";
      return `<button class="ghost msOption" type="button" data-ms="pick" data-number="${j+1}" data-i="${i}" ${run?.bad.includes(i) ? "disabled" : ""}>
        <span class="msNum" aria-hidden="true">${j+1}</span><span>${text(options[i])}${gloss}${prior}</span></button>`;
    }).join("");
    show(label(), subtitle(t("msStep",{n:run ? run.step+2 : 1})),
      `<p>${esc(note(turn ? turn.cue : scene.goal))}</p>${bubble(prompt,false)}
      <div class="msBar"><b>${esc(t(turn ? "msFocus" : "msChoose"))}</b>
      <button class="msLink" data-ms="gloss" aria-expanded="false">${esc(t("msShow"))}</button></div>
      <div class="msChoices">${choices}</div><div id="msHint" role="status"></div>
      ${turn ? btn("change","msChange","msLink") : ""}`,
      {gloss:b => {
        const reveal = b.getAttribute("aria-expanded") === "false";
        el.querySelectorAll(".msGloss").forEach(g => { g.hidden = !reveal; });
        b.setAttribute("aria-expanded", String(reveal));
        b.textContent = t(reveal ? "msHide" : "msShow");
      }, pick:b => choose(+b.dataset.i,b), change:() => { run = null; ask(); }}, run ? run.step+2 : 1);
    if(run?.bad.length) hint(turn,run.bad[run.bad.length-1]);
  }
  function hint(turn, i){
    $("msHint").innerHTML = `<div class="msFeedback msMiss"><b>${esc(t("msRetry"))}</b>
      <small>${esc(meaning(turn.replies[i]))}</small>${esc(note(turn.clues[run.route]))}</div>`;
  }
  function choose(i,b){
    const p = progress(scene);
    if(!run){
      // Changing your mind and selecting the same path should resume it.
      run = p.run?.route === i ? p.run : {route:i, step:0, first:0, bad:[]};
      profile.missions[key(scene)] = {best:p.best, run};
      saveProfile();
      return ask();
    }
    const turn = scene.turns[run.step], first = !run.bad.length;
    if(i !== run.route){
      if(run.bad.includes(i)) return;
      run.bad.push(i);
      b.disabled = true;
      hint(turn,i);
      // Keep number keys and screen reader focus on the scene after disabling a choice.
      el.querySelector(".msOption:not(:disabled)").focus({preventScroll:true});
      $("msHint").scrollIntoView({block:"nearest"});
      if(first) recordAnswer(false,0,false);
      saveProfile();
      return;
    }
    if(first) run.first++;
    run.step++;
    run.bad = [];
    const finished = run.step === scene.turns.length;
    if(finished){
      p.best[i] = Math.max(p.best[i],run.first);
      for(const row of turns()){
        bankAdd(code,row[code],meaning(row));
        const entry = profile.bank[code + "|" + row[code].toLowerCase()];
        if(!entry.m) entry.m = meaning(row);
        if(reading(row)) entry.reading = reading(row);
      }
    }
    // Commit the new position before awarding XP, including on the final turn.
    profile.missions[key(scene)] = {best:p.best, run:finished ? null : run};
    if(first) recordAnswer(true,10,false);
    saveProfile();
    show(t("msRight") + (first ? " +10 XP" : ""), subtitle(note(scene.title)),
      `<div class="msStack">${bubble(turn.ask[i],true)}${bubble(turn.replies[i],true)}</div>
      <p>${esc(note(turn.clues[i]))}</p>${btn("next",finished ? "msEnd" : "msNext","primary")}`,
      {next:finished ? finish : ask}, run.step+1, "cheer");
  }
  function finish(){
    const rows = turns(), other = progress(scene).best[1-run.route] < 0;
    show("✓ " + t("dWinT"), subtitle(note(scene.title)),
      `<div class="msFeedback"><b>${esc(note(scene.ends[run.route]))}</b><small>${esc(t("msScore",{n:run.first}))}</small></div>
      <p>${esc(t("msKept"))}</p><div class="msStack">${rows.map(r => bubble(r,true)).join("")}</div>
      <div class="msActions">${btn("review","msPractice","primary")}${btn("again", other ? "msOther" : "msAgain")}</div>`,
      {again:() => start(scene), review:() => PhraseReview.open(rows.map(r => profile.bank[code + "|" + r[code].toLowerCase()]),finish)}, 3, "cheer");
  }
  // Start plays the picked branching scene instead of a run. Capture on document: before the two-player and solo starts.
  document.addEventListener("click", e => {
    if(!e.target.closest || !e.target.closest("#startBtn") || setup.mode !== 12) return;
    const m = msPicked();
    if(!m) return;
    e.stopImmediatePropagation(); e.preventDefault();
    open(stCode(), m.id);
  }, true);
  // Shared links: #missions/es/lost opens a scene without changing the saved game or menu, #missions opens Dialogues.
  document.addEventListener("DOMContentLoaded", () => {
    const match = location.hash.match(/^#missions(?:\/(es|en|fr|pt|zh|ar)(?:\/([a-z-]+))?)?$/);
    if(!match || $("menu").hidden) return;
    if(MISSIONS.some(m => m.id === match[2])) return open(match[1],match[2]);
    if(match[1] && match[1] !== stCode()){
      $("targetSel").value = Object.keys(LANG_CODE).find(l => LANG_CODE[l] === match[1]);
      $("targetSel").dispatchEvent(new Event("change"));
    }
    toDialogues();
  });
  if(window.__PGM_TEST) window.__missions = {MISSIONS, open, progress};
})();
