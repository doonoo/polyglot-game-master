/* Short, independent conversations. Keep the solo game and its save slot untouched. */
Object.assign(I18N.en, {
  msTitle:"Real-life missions", msDesc:"Short everyday situations. Your first reply changes how the conversation goes.", msCourse:"Course", msBrowse:"All missions", msInvite:"Pick a situation. Your first reply changes the conversation.",
  msRoutes:"{n} of {d} endings", msResume:"Resume", msDone:"Completed", msChoose:"Choose either reply. Both work.",
  msListen:"Listen", msShow:"Show meaning", msHide:"Hide meaning", msChange:"Change path", msStep:"Reply {n} of 3",
  msRight:"That fits!", msRetry:"Try another reply", msNext:"Continue", msEnd:"See how it ends",
  msClear:"Mission complete", msScore:"{n} of 2 right on the first try", msKept:"Your three replies are in your Phrasebook.",
  msAgain:"Play again", msOther:"Try the other path", msPractice:"Review my replies", msBest:"Best first tries · {n}/2",
  msFocus:"Pick a reply", msClose:"Close"
});
Object.assign(I18N.es, {
  msTitle:"Misiones de la vida diaria", msDesc:"Situaciones cortas del día a día. Tu primera respuesta cambia la conversación.", msCourse:"Curso", msBrowse:"Todas las misiones", msInvite:"Elige una situación. Tu primera respuesta cambia la conversación.",
  msRoutes:"{n} de {d} finales", msResume:"Continuar", msDone:"Completada", msChoose:"Elige una respuesta. Las dos son válidas.",
  msListen:"Escuchar", msShow:"Ver significado", msHide:"Ocultar significado", msChange:"Cambiar de camino", msStep:"Respuesta {n} de 3",
  msRight:"¡Eso encaja!", msRetry:"Prueba con otra respuesta", msNext:"Continuar", msEnd:"Ver el final",
  msClear:"Misión completada", msScore:"{n} de 2 aciertos al primer intento", msKept:"Tus tres respuestas están en tu libro de frases.",
  msAgain:"Jugar de nuevo", msOther:"Probar el otro camino", msPractice:"Repasar mis respuestas", msBest:"Mejor resultado al primer intento · {n}/2",
  msFocus:"Elige una respuesta", msClose:"Cerrar"
});

// The Phrasebook and missions share one accessible, keyboard-friendly practice surface.
const PracticeRoom = (() => {
  const el = document.createElement("dialog");
  el.id = "practiceRoom";
  el.setAttribute("aria-labelledby", "msHeading");
  document.body.appendChild(el);
  let returnTo, cleanup = null;
  function runCleanup(){
    if(cleanup){ const fn = cleanup; cleanup = null; try{ fn(); }catch(e){} }
  }
  const btn = (act, label, style = "ghost") =>
    `<button type="button" data-ms="${act}" class="${style}">${esc(t(label))}</button>`;
  function close(){
    runCleanup();
    Narrator.stop();
    if(el.close) el.close(); else el.removeAttribute("open");
    el.onclick = null;
    el.replaceChildren();
    document.body.classList.remove("msActive");
    if(!$("book").hidden) renderBook();
    else if(!$("menu").hidden) renderMenu();
    if(returnTo && returnTo.isConnected) returnTo.focus({preventScroll:true});
  }
  function show(title, context, content, actions, back){
    runCleanup();
    Narrator.stop();
    const fresh = !el.hasAttribute("open");
    if(fresh) returnTo = document.activeElement;
    el.innerHTML = `<div class="msTop"><div><small>${esc(context)}</small>
      <h2 id="msHeading" tabindex="-1">${esc(title)}</h2></div>
      <button type="button" data-ms="close" class="ghost msClose" aria-label="${esc(t("msClose"))}">✕</button></div>
      ${content}${back ? `<div class="msFoot">${btn("back",back.label,"msLink")}</div>` : ""}`;
    el.onclick = e => {
      const b = e.target.closest("button[data-ms]");
      if(!b || !el.contains(b) || b.disabled) return;
      const key = b.dataset.ms;
      if(key === "close") return close();
      if(key === "back") return back.go();
      if(key === "audio") return Narrator.say([{lang:b.dataset.lang, text:b.dataset.text}]);
      if(actions[key]) actions[key](b);
    };
    if(fresh){
      document.body.classList.add("msActive");
      if(el.showModal) el.showModal(); else el.setAttribute("open", "");
    }
    el.scrollTop = 0;
    $("msHeading").focus({preventScroll:true});
  }
  el.addEventListener("cancel", e => { e.preventDefault(); close(); });
  el.addEventListener("keydown", e => {
    e.stopPropagation();
    if(e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
    if(e.key === "Escape"){ e.preventDefault(); close(); return; }
    const tag = e.target && e.target.tagName;
    if(tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    const b = /^[1-3]$/.test(e.key) ? el.querySelector('[data-number="' + e.key + '"]') :
      e.key === "Enter" && e.target.id === "msHeading" ? el.querySelector(".primary") : null;
    if(b){ e.preventDefault(); if(!e.repeat) b.click(); }
  });
  const audio = (lang, text) => Narrator.available() ?
    `<button class="ghost msAudio" data-ms="audio" data-lang="${esc(lang)}" data-text="${esc(text)}" aria-label="${esc(t("msListen"))}">🔊</button>` : "";
  const phrase = (lang, text, reading) =>
    `<span class="msText" dir="auto" lang="${esc(lang)}">${esc(text)}</span>` +
    (reading ? `<small dir="ltr">${esc(reading)}</small>` : "");
  const language = code => langLabel(Object.keys(LANG_CODE).find(l => LANG_CODE[l] === code));
  return {el, btn, show, close, audio, phrase, language, onCleanup(fn){ cleanup = typeof fn === "function" ? fn : null; }};
})();

profile.missions = {};
(() => {
  const {el, btn, show, audio, phrase, language} = PracticeRoom;
  const courses = ["es","en","fr","pt","zh","ar"];
  let code, scene, run;
  const note = obj => obj[dlgUi()];
  const meaning = row => row[uiPack() && UI.code !== code ? UI.code : code === "en" ? "es" : "en"];
  const reading = row => code === "zh" ? row.zr : code === "ar" ? row.an : "";
  const text = row => phrase(code, row[code], reading(row));
  const key = m => code + "|" + m.id;
  const back = {label:"msBrowse", go:gallery};
  const label = () => scene.icon + " " + note(scene.title);
  const subtitle = step => [language(code), scene.lv, step].join(" · ");
  const turns = () => [scene.paths[run.route], ...scene.turns.map(t => t.replies[run.route])];
  function bubble(row, translate){
    return `<div class="msBubble"><div>${text(row)}<small class="msGloss" dir="auto" ${translate ? "" : "hidden"}>${esc(meaning(row))}</small></div>${audio(code,row[code])}</div>`;
  }
  // Backups can come from older builds. Never index content using unchecked save data.
  function progress(m){
    const value = profile.missions[key(m)] || {};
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
    if(m) start(m); else gallery();
  }
  function gallery(){
    const count = best => best.filter(n => n >= 0).length;
    const total = MISSIONS.reduce((n,m) => n + count(progress(m).best), 0);
    const cards = MISSIONS.map(m => {
      const p = progress(m), n = count(p.best);
      return `<button class="ghost msCard" data-ms="start" data-id="${m.id}">
        <span class="msIcon" aria-hidden="true">${m.icon}</span><span><small>${m.lv} · ${esc(t("msRoutes",{n,d:2}))}</small>
        <b>${esc(note(m.title))}</b>${p.run ? `<em>▶ ${esc(t("msResume"))}</em>` : n === 2 ? `<em>✓ ${esc(t("msDone"))}</em>` : ""}</span></button>`;
    }).join("");
    show(t("msTitle"), t("msRoutes",{n:total,d:MISSIONS.length * 2}),
      `<div class="msBar"><label for="msCourse">${esc(t("msCourse"))}</label><select id="msCourse">${courses.map(c =>
        `<option value="${c}" ${code === c ? "selected" : ""}>${esc(language(c))}</option>`).join("")}</select></div>
      <p>${esc(t("msInvite"))}</p><div class="msGrid">${cards}</div>`,
      {start:b => start(MISSIONS.find(m => m.id === b.dataset.id))});
    $("msCourse").onchange = e => { open(e.target.value); $("msCourse").focus(); };
  }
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
      `<div class="msTrack" aria-hidden="true">${[0,1,2].map(i => `<i class="${i <= (run ? run.step+1 : 0) ? "on" : ""}"></i>`).join("")}</div>
      <p>${esc(note(turn ? turn.cue : scene.goal))}</p>${bubble(prompt,false)}
      <div class="msBar"><b>${esc(t(turn ? "msFocus" : "msChoose"))}</b>
      <button class="msLink" data-ms="gloss" aria-expanded="false">${esc(t("msShow"))}</button></div>
      <div class="msChoices">${choices}</div><div id="msHint" role="status"></div>
      ${turn ? btn("change","msChange","msLink") : ""}`,
      {gloss:b => {
        const reveal = b.getAttribute("aria-expanded") === "false";
        el.querySelectorAll(".msGloss").forEach(g => { g.hidden = !reveal; });
        b.setAttribute("aria-expanded", String(reveal));
        b.textContent = t(reveal ? "msHide" : "msShow");
      }, pick:b => choose(+b.dataset.i,b), change:() => { run = null; ask(); }}, back);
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
      // Keep number keys and screen reader focus inside the sheet after disabling a choice.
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
      {next:finished ? finish : ask}, back);
  }
  function finish(){
    const rows = turns(), other = progress(scene).best[1-run.route] < 0;
    show("✓ " + t("msClear"), subtitle(note(scene.title)),
      `<div class="msFeedback"><b>${esc(note(scene.ends[run.route]))}</b><small>${esc(t("msScore",{n:run.first}))}</small></div>
      <p>${esc(t("msKept"))}</p><div class="msStack">${rows.map(r => bubble(r,true)).join("")}</div>
      <div class="msActions">${btn("review","msPractice","primary")}${btn("again", other ? "msOther" : "msAgain")}</div>`,
      {again:() => start(scene), review:() => PhraseReview.open(rows.map(r => profile.bank[code + "|" + r[code].toLowerCase()]),finish)}, back);
  }
  for(const id of ["msOpen","msDialogues"]) $(id).addEventListener("click", () => open(stCode()));
  // A shared mission link previews a course without changing the saved game or menu selection.
  document.addEventListener("DOMContentLoaded", () => {
    const match = location.hash.match(/^#missions(?:\/(es|en|fr|pt|zh|ar)(?:\/([a-z-]+))?)?$/);
    if(match && !$("menu").hidden) open(match[1] || stCode(),match[2]);
  });
  if(window.__PGM_TEST) window.__missions = {MISSIONS, open, progress};
})();
