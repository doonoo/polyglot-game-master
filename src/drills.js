/* Pattern drills, after "This Boring Exercise Will Make You Speak Fluently FAST":
   1 repeat each sentence aloud several times, one part changing at a time; 2 hide it and say it from its
   meaning, and every miss is repeated aloud and comes back until it is right; 3 only then, the same
   sentences against the clock. The mic is never required: self-check and typing always work.
   The game picks the pattern, the stage to start at and the speed (pickNext). Choosing by hand (the gallery
   and the overview) is only reachable from Sandbox.
   Plays on the full-screen #practiceRoom page (missions.js) without touching solo game state S or saves. */
Object.assign(I18N.en, {
  pdTitle:"Pattern drills", pdDesc:"Learn one sentence at a time: type or say it until it sticks, then give it from memory. Then practise them all mixed up and against the clock.",
  pdInvite:"Learn one sentence at a time: type or say it until it sticks, then give it from memory. Then practise them all mixed up and against the clock.",
  pdBrowse:"All patterns",
  pdCourse:"Course",
  pdSpeed:"Speed pressure",
  pdSpdOff:"Off",
  pdSpdSteady:"Steady (8s)",
  pdSpdFast:"Fast (5s)",
  pdSpdBrutal:"Brutal (3.5s)",
  pdDoneBadge:"{n}× drilled",
  pdBestBadge:"Best {s}s",
  pdFastBadge:"⚡ Speed cleared",
  pdSlotBase:"Base pattern",
  pdSlotPlace:"Change place",
  pdSlotTime:"Change time",
  pdSlotPerson:"Change person",
  pdSlotAction:"Change action",
  pdSlotThing:"Change object",
  pdSlotNeg:"Make it negative",
  pdSlotAsk:"Turn into a question",
  pdSlotReason:"Add a reason",
  pdSlotClause:"Full clause",
  pdPrevBest:"Previous best: {n}× · avg {s}s",
  pdStartFull:"Start full drill",
  pdStartRecall:"Active recall only",
  pdStartSpeed:"Speed drill ({s}s)",
  pdStageRepeat:"Stage 1 · Listen & repeat",
  pdStageRecall:"Stage 2 · Your queue",
  pdStageSpeed:"Stage 3 · Speed round",
  pdRepeatTip:"Listen, notice the highlighted slot, and repeat out loud until it feels automatic.",
  pdRecallTip:"Target hidden. Say the sentence from memory in {lang}, then check.",
  pdStepCount:"Step {n} of {d}",
  pdRetryTag:"🔁 Retry",
  pdListen:"Listen",
  pdPracticeAloud:"Practice aloud",
  pdListening:"Listening… tap to stop",
  pdSaidIt:"I said it aloud →",
  pdHideStart:"Hide it & try from memory →",
  pdSkipRecall:"I know these, go to the queue",
  pdSpeak:"Speak",
  pdReveal:"Reveal & check",
  pdType:"Type",
  pdTypePh:"Type the sentence from memory…",
  pdCheck:"Check",
  pdRespTime:"⚡ {s}s",
  pdTimeOut:"Time's up! Repeat it out loud and it will return later.",
  pdMatchOk:"Nice! Verified match (+5 XP)",
  pdMatchRepeat:"Verified match!",
  pdMatchMiss:"Not quite. Repeat the right sentence aloud.",
  pdHeard:"You said: {text}",
  pdTyped:"You typed: {text}",
  pdWasRight:"My answer was right",
  pdHesitated:"I hesitated — repeat later",
  pdMissed:"Missed / hesitated",
  pdClean:"Said it cleanly",
  pdRep:"Say it aloud · {n} of {d}",
  pdEasy:"Easy already, hide it",
  pdSpeedFirst:"Finish this pattern once to unlock the speed round. Speed is for sentences you already know.",
  pdSlow:"Right, but slow. It will come back.",
  pdFixTip:"Say the right sentence aloud. It will come back until you get it.",
  pdNext:"Next →",
  pdContinueLater:"Continue (returns later)",
  pdSeeSummary:"See summary →",
  pdDone:"Drill complete",
  pdStatFirst:"First-try recall",
  pdStatAvg:"Avg speed",
  pdStatReps:"Total reps",
  pdKept:"All {n} sentences are saved in your Phrasebook.",
  pdTryFaster:"Try {spd}",
  pdNextPattern:"Next pattern →",
  pdAgain:"Drill again",
  pdNoSpeech:"Didn't catch that. Tap to try again or reveal to self-check.",
  pdMicDenied:"Microphone access is blocked. You can type or self-check instead.",
  pdMicNet:"Speech recognition needs internet right now. Use type or self-check.",
  pdMicErr:"Speech recognition didn't work. Use type or self-check.",
  pdEmptySpeed:"—",
  pdProgressSummary:"{n} of {d} patterns drilled",
  pdWhyNew:"New pattern", pdWhyDue:"Time to review", pdWhyWeak:"Let's fix this one", pdWhyMore:"Extra practice", pdSand:"Choose a pattern drill", pdSandN:"Pick the pattern, the stage and the speed yourself.",
  pdHow:"How to answer", pdStageType:"Stage 1 · Type & repeat", pdTypeTip:"Look at the highlighted part and type the whole sentence, again and again, until it feels automatic.", pdTypeRep:"Type it · {n} of {d}", pdTypeHere:"Type the sentence…", pdTypeAgain:"Not quite. Look closely and type it again.", pdRecallType:"Target hidden. Type the sentence from memory in {lang}.", pdFixType:"Type the right sentence once. It will come back until you get it.", pdMissType:"Not quite. Type the right sentence once. It will come back later.", pdTimeType:"Time's up! Type the right sentence once. It will come back later.",
  pdStageOne:"Stage 1 · From memory", pdQueueTip:"All the sentences of this pattern, mixed up. Give each one from memory in {lang}.", pdQueued:"Right! It's in your queue now: {n} of {d}", pdQueueN:"In your queue: {n} of {d}", pdMissNow:"Not quite. Type it once, then try it from memory again."
});
Object.assign(I18N.es, {
  pdTitle:"Práctica de patrones", pdDesc:"Aprende una frase cada vez: escríbela o dila hasta que se te quede y luego hazla de memoria. Después practícalas todas mezcladas y contra el reloj.",
  pdInvite:"Aprende una frase cada vez: escríbela o dila hasta que se te quede y luego hazla de memoria. Después practícalas todas mezcladas y contra el reloj.",
  pdBrowse:"Todos los patrones",
  pdCourse:"Curso",
  pdSpeed:"Presión de tiempo",
  pdSpdOff:"Sin límite",
  pdSpdSteady:"Tranquilo (8 s)",
  pdSpdFast:"Rápido (5 s)",
  pdSpdBrutal:"Brutal (3,5 s)",
  pdDoneBadge:"{n}× practicado",
  pdBestBadge:"Mejor {s} s",
  pdFastBadge:"⚡ Con velocidad",
  pdSlotBase:"Patrón base",
  pdSlotPlace:"Cambia el lugar",
  pdSlotTime:"Cambia el momento",
  pdSlotPerson:"Cambia la persona",
  pdSlotAction:"Cambia la acción",
  pdSlotThing:"Cambia el objeto",
  pdSlotNeg:"Pásalo a negativo",
  pdSlotAsk:"Conviértelo en pregunta",
  pdSlotReason:"Añade una razón",
  pdSlotClause:"Frase completa",
  pdPrevBest:"Mejor marca: {n}× · media {s} s",
  pdStartFull:"Empezar práctica completa",
  pdStartRecall:"Solo recuerdo activo",
  pdStartSpeed:"Práctica rápida ({s} s)",
  pdStageRepeat:"Fase 1 · Escucha y repite",
  pdStageRecall:"Fase 2 · Tu cola",
  pdStageSpeed:"Fase 3 · Ronda rápida",
  pdRepeatTip:"Escucha, fíjate en la parte resaltada y repítelo en voz alta hasta que salga solo.",
  pdRecallTip:"Frase oculta. Di la oración de memoria en {lang} y luego comprueba.",
  pdStepCount:"Paso {n} de {d}",
  pdRetryTag:"🔁 Repetición",
  pdListen:"Escuchar",
  pdPracticeAloud:"Practicar en voz alta",
  pdListening:"Escuchando… toca para parar",
  pdSaidIt:"Lo dije en voz alta →",
  pdHideStart:"Ocultarla y probar de memoria →",
  pdSkipRecall:"Ya me las sé, ir a la cola",
  pdSpeak:"Hablar",
  pdReveal:"Mostrar y comprobar",
  pdType:"Escribir",
  pdTypePh:"Escribe la frase de memoria…",
  pdCheck:"Comprobar",
  pdRespTime:"⚡ {s} s",
  pdTimeOut:"¡Se acabó el tiempo! Repítela en voz alta y volverá más tarde.",
  pdMatchOk:"¡Bien! Respuesta verificada (+5 XP)",
  pdMatchRepeat:"¡Respuesta verificada!",
  pdMatchMiss:"No exactamente. Repite la frase correcta en voz alta.",
  pdHeard:"Dijiste: {text}",
  pdTyped:"Escribiste: {text}",
  pdWasRight:"Mi respuesta era correcta",
  pdHesitated:"Dudé — repetir después",
  pdMissed:"Fallé / dudé",
  pdClean:"La dije sin dudar",
  pdRep:"Dila en voz alta · {n} de {d}",
  pdEasy:"Ya me sale, ocúltala",
  pdSpeedFirst:"Termina este patrón una vez para abrir la ronda rápida. La velocidad es para frases que ya sabes.",
  pdSlow:"Bien, pero lento. Volverá a salir.",
  pdFixTip:"Di la frase correcta en voz alta. Volverá hasta que te salga.",
  pdNext:"Siguiente →",
  pdContinueLater:"Continuar (volverá después)",
  pdSeeSummary:"Ver resumen →",
  pdDone:"Práctica completada",
  pdStatFirst:"Al primer intento",
  pdStatAvg:"Velocidad media",
  pdStatReps:"Repeticiones",
  pdKept:"Las {n} frases quedaron guardadas en tu libro de frases.",
  pdTryFaster:"Probar {spd}",
  pdNextPattern:"Siguiente patrón →",
  pdAgain:"Repetir patrón",
  pdNoSpeech:"No te entendí. Toca para reintentar o muestra la respuesta.",
  pdMicDenied:"El micrófono está bloqueado. Puedes escribir o autocomprobar.",
  pdMicNet:"El reconocimiento de voz necesita internet ahora. Usa escribir o mostrar.",
  pdMicErr:"El reconocimiento de voz falló. Puedes escribir o autocomprobar.",
  pdEmptySpeed:"—",
  pdProgressSummary:"{n} de {d} patrones practicados",
  pdWhyNew:"Patrón nuevo", pdWhyDue:"Toca repasar", pdWhyWeak:"Vamos a reforzar este", pdWhyMore:"Práctica extra", pdSand:"Elegir una práctica de patrones", pdSandN:"Elige tú el patrón, la fase y la velocidad.",
  pdHow:"Cómo responder", pdStageType:"Fase 1 · Escribe y repite", pdTypeTip:"Fíjate en la parte resaltada y escribe la frase completa, una y otra vez, hasta que salga sola.", pdTypeRep:"Escríbela · {n} de {d}", pdTypeHere:"Escribe la frase…", pdTypeAgain:"No exactamente. Fíjate bien y escríbela otra vez.", pdRecallType:"Frase oculta. Escribe la frase de memoria en {lang}.", pdFixType:"Escribe la frase correcta una vez. Volverá hasta que te salga.", pdMissType:"No exactamente. Escribe la frase correcta una vez. Volverá más tarde.", pdTimeType:"¡Se acabó el tiempo! Escribe la frase correcta una vez. Volverá más tarde.",
  pdStageOne:"Fase 1 · De memoria", pdQueueTip:"Todas las frases de este patrón, mezcladas. Haz cada una de memoria en {lang}.", pdQueued:"¡Bien! Ya está en tu cola: {n} de {d}", pdQueueN:"En tu cola: {n} de {d}", pdMissNow:"No exactamente. Escríbela una vez y prueba de nuevo de memoria."
});

profile.drills = {};
(() => {
  const {btn, audio, language, onCleanup} = PracticeRoom;
  // n = the step shown in the top bar; screens without one (Sandbox's list and overview) leave it out
  // birds = the state of the wire and Pico's mood (world_modes.js)
  const show = (title, context, content, actions, back, n, birds) => PracticeRoom.show(title, context, content, actions, back,
    {ico:"🔁", name:t("pdTitle"), color:"#FFCF70", lv:drill && drill.lv, n, d:n ? drill.steps.length : 0, pic:n && wdHere() ? wdWire(...(birds || [wire(qPos)])) : ""});
  // One bird for every sentence: it lands when the sentence joins the queue and sings once it is said from memory in a round.
  const wire = at => {
    if(stage === "repeat" || stage === "one") return drill.steps.map((_, i) => i < repIdx || (i === repIdx && at > qPos) ? 1 : 0);
    const left = new Set(queue.slice(at).map(x => x.idx));
    return drill.steps.map((_, i) => left.has(i) ? 1 : 2);
  };
  const COURSES = ["es","en","fr","pt","zh","ar"];
  const SPD_KEY = "pgm-pd-speed";
  const SPEEDS = [
    {id:"off", ms:0, label:"pdSpdOff"},
    {id:"steady", ms:8000, label:"pdSpdSteady"},
    {id:"fast", ms:5000, label:"pdSpdFast"},
    {id:"brutal", ms:3500, label:"pdSpdBrutal"}
  ];

  let speedId = "off";
  try{
    const saved = localStorage.getItem(SPD_KEY);
    if(SPEEDS.some(s => s.id === saved)) speedId = saved;
  }catch(e){}

  // Typing is the default (Emmanuel); anyone who prefers to say the sentences switches on the card, and it is remembered.
  const HOW_KEY = "pgm-pd-how";
  let how = "type";
  try{ if(localStorage.getItem(HOW_KEY) === "speak") how = "speak"; }catch(e){}

  const REPS = 3;         // times each sentence is typed or said before it is hidden
  const TYPE_MS = 300;    // typing time per letter, on top of the clock's thinking time
  const SPEAK_MS = 3000;  // the clock is for thinking: time to say the sentence and have it recognized is on top
  const speedObj = id => SPEEDS.find(s => s.id === id) || SPEEDS[0];
  const setSpeed = id => {
    if(!SPEEDS.some(s => s.id === id)) return;
    speedId = id;
    try{ localStorage.setItem(SPD_KEY, id); }catch(e){}
  };

  let code = "es", drill = null, stage = "repeat", repIdx = 0, repN = 0, pickedMs = 0;
  let queue = [], qPos = 0, totalReps = 0, cleanMs = new Map();
  let activeSpeedMs = 0, cardStart = 0, timerIv = null, timerPaused = false, remainingMs = 0, cardMs = 0;   // cardMs: this card's clock
  let manual = false, why = "", lastId = "", recallMiss = 0;   // manual: opened from Sandbox
  let micListening = false, micRunId = 0;

  const uiCode = () => COURSES.includes(UI.code) ? UI.code : "en";
  const nativeCode = target => {
    const nat = typeof setup !== "undefined" && setup.native ? LANG_CODE[setup.native] : "";
    if(COURSES.includes(nat) && nat !== target) return nat;
    const ui = uiCode();
    if(ui !== target) return ui;
    return target === "en" ? "es" : "en";
  };
  const primaryRaw = s => String(s || "").split("|")[0];
  const plain = s => primaryRaw(s).replace(/\[\[|\]\]/g, "").trim();
  const highlightHtml = s => {
    const raw = primaryRaw(s);
    const re = /\[\[([^\]]+)\]\]/g;
    let out = "", last = 0, m;
    while((m = re.exec(raw))){
      out += esc(raw.slice(last, m.index));
      out += `<mark class="pdSlot">${esc(m[1])}</mark>`;
      last = m.index + m[0].length;
    }
    return out + esc(raw.slice(last));
  };
  const reading = (st, c) => c === "zh" ? st.zr : c === "ar" ? st.an : "";
  const acceptedReadings = (st, c) => {
    const out = String(st[c] || "").split("|").map(x => x.replace(/\[\[|\]\]/g, "").trim()).filter(Boolean);
    const rom = reading(st, c);
    if(rom && rom.trim()) out.push(rom.trim());
    return out;
  };
  /* Exact after norm(), typed or spoken: in a pattern drill one letter is often the whole point
     (Quiero / Quiere, He / She, 公园 / 公司), so there is no "close enough". Speech only gets
     the characters nobody can hear apart. A real mishearing has the "My answer was right" button. */
  const heardAs = (s, c) => c === "zh" ? s.replace(/[她它]/g, "他").replace(/[地得]/g, "的") : s;
  function matchesAnswer(input, st, c, spoken){
    const key = x => spoken ? heardAs(norm(x, c, false), c) : norm(x, c, false);
    const a = key(String(input || "").trim());
    return !!a && acceptedReadings(st, c).some(cand => key(cand) === a);
  }

  function ensureStore(){
    if(!profile.drills || typeof profile.drills !== "object" || Array.isArray(profile.drills)) profile.drills = {};
  }
  function progress(d, c = code){
    ensureStore();
    const raw = profile.drills[c + "|" + d.id];
    if(!raw || typeof raw !== "object") return {done:0, bestMs:0, fast:false, last:"", miss:0, pace:0};
    return {
      done:Number.isInteger(raw.done) && raw.done >= 0 ? raw.done : 0,
      bestMs:Number.isFinite(raw.bestMs) && raw.bestMs > 0 ? raw.bestMs : 0,
      fast:!!raw.fast,
      last:typeof raw.last === "string" ? raw.last : "",
      miss:Number.isInteger(raw.miss) && raw.miss > 0 ? raw.miss : 0,                              // sentences missed in the last recall round
      pace:[1, 2, 3].includes(raw.pace) ? raw.pace : raw.pace === undefined && raw.fast ? 2 : 0    // fastest speed cleared (index in SPEEDS)
    };
  }
  const fmtSec = ms => (Math.max(0, ms) / 1000).toFixed(1).replace(/\.0$/, "");
  const BROWSE = {label:"pdBrowse", go:gallery};
  const backGallery = () => manual ? BROWSE : null;
  const subtitle = (d, part) => [language(code), d.lv, part].filter(Boolean).join(" · ");
  const hasVoice = () => typeof canSpeak === "function" && canSpeak();
  const speechLang = () => typeof Narrator !== "undefined" && Narrator.available() ? code : "";

  function stopTimer(){
    if(timerIv){ clearInterval(timerIv); timerIv = null; }
  }
  function stopMic(){
    micRunId++;
    micListening = false;
    try{ if(typeof VOICE !== "undefined" && VOICE.busy && VOICE.busy()) VOICE.stop(); }catch(e){}
  }
  function clearActive(){
    stopTimer();
    stopMic();
  }
  function sayStep(st){
    try{ Narrator.say([{lang:code, text:plain(st[code])}]); }catch(e){}
  }
  function autoSay(st){
    try{ if(typeof autoRead !== "undefined" && autoRead && Narrator.available()) sayStep(st); }catch(e){}
  }
  function speedPills(activeId, actName){
    return `<div class="pdSpeedWrap"><span class="pdSpeedLabel">${esc(t("pdSpeed"))}</span>
      <div class="pdSpeedRow" role="group" aria-label="${esc(t("pdSpeed"))}">${SPEEDS.map(s =>
        `<button type="button" class="pdSpeed ${s.id === activeId ? "on" : ""}" data-ms="${actName}" data-spd="${s.id}" aria-pressed="${s.id === activeId}">${esc(t(s.label))}</button>`
      ).join("")}</div></div>`;
  }
  function targetBlock(st, showGloss){
    const rom = reading(st, code), nat = nativeCode(code);
    return `<span class="msText" dir="auto" lang="${esc(code)}">${highlightHtml(st[code])}</span>` +
      (rom ? `<small dir="ltr">${esc(rom)}</small>` : "") +
      (showGloss ? `<small class="msGloss" dir="auto" lang="${esc(nat)}">${esc(plain(st[nat]))}</small>` : "");
  }
  // The switch between typing and speaking sits on every card you answer; redraw = the card to show again.
  const howHtml = () => `<div class="pdHow" role="group" aria-label="${esc(t("pdHow"))}">${[["type", "⌨️", "pdType"], ["speak", "🎤", "pdSpeak"]].map(([id, ico, label]) =>
    `<button type="button" class="pdSpeed ${how === id ? "on" : ""}" data-ms="how" data-how="${id}" aria-pressed="${how === id}">${ico} ${esc(t(label))}</button>`).join("")}</div>`;
  function setHow(id, redraw){
    if(id === how) return;
    how = id === "speak" ? "speak" : "type";
    try{ localStorage.setItem(HOW_KEY, how); }catch(e){}
    redraw();
    const on = PracticeRoom.el.querySelector('.pdHow .on');
    if(how === "speak" && on) on.focus({preventScroll:true});
  }
  const typeHtml = ph => `<div class="pdTypeRow"><input type="text" id="pdTypeInput" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="${esc(t(ph))}" aria-label="${esc(t(ph))}" dir="auto" lang="${esc(code)}"></div>
    ${code === "es" ? `<div class="keys pdKeys">${[..."áéíóúñ¿¡"].map(c => `<button class="key" type="button" data-ms="key" data-k="${c}">${c}</button>`).join("")}</div>` : ""}`;
  function typeKey(b){
    const inp = $("pdTypeInput"), at = inp.selectionStart ?? inp.value.length;
    inp.setRangeText(b.dataset.k, at, inp.selectionEnd ?? at, "end");
    inp.focus({preventScroll:true});
  }
  // With the phone's keyboard open, the sentence has to stay in view above the box.
  function keepInView(){
    const inp = $("pdTypeInput"), card = PracticeRoom.el.querySelector(".pdCard :is(.msText,.pdPrompt)");
    if(!inp || !card || document.activeElement !== inp) return;
    const vv = window.visualViewport, bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
    const top = PracticeRoom.el.querySelector(".hud").getBoundingClientRect().bottom + 8;
    const y = card.getBoundingClientRect().top;
    if(y < top || inp.getBoundingClientRect().bottom + 8 > bottom) window.scrollBy(0, y - top);
  }
  (window.visualViewport || window).addEventListener("resize", keepInView);
  function onTyped(submit){
    const inp = $("pdTypeInput");
    inp.addEventListener("keydown", e => {
      if(e.key === "Enter" && !e.isComposing){ e.preventDefault(); if(!e.repeat) submit(); }
    });
    inp.focus({preventScroll:true});
    keepInView();
  }
  // Copying the sentence in view: right = done(), wrong = a nudge, and the box keeps what was typed so it can be fixed.
  function copyTyped(st, done){
    const inp = $("pdTypeInput"), fb = $("pdRepFb");
    if(!inp.value.trim()) return;
    if(matchesAnswer(inp.value, st, code, false)) return done();
    fb.innerHTML = `<div class="pdCheckFb miss" role="status">${esc(t("pdTypeAgain"))}</div>`;
    inp.focus();
  }
  function micMsg(errCode){
    if(errCode === "denied") return t("pdMicDenied");
    if(errCode === "network") return t("pdMicNet");
    if(errCode === "nospeech") return t("pdNoSpeech");
    return t("pdMicErr");
  }

  /* What to drill now: weak or due patterns first, then the next new one from the menu's level up (then the
     lower levels), then whatever was drilled longest ago. Never the pattern just finished. */
  const GAPS = [1, 3, 7, 14, 30], WEAK = 3;
  const today = () => typeof lgDay === "function" ? lgDay() : dayStr(new Date());
  const daysSince = day => { const n = (Date.parse(today()) - Date.parse(day)) / 864e5; return Number.isFinite(n) ? Math.round(n) : 999; };
  function pickNext(c = code){
    const all = DRILLS.filter(d => d.id !== lastId).map(d => {
      const p = progress(d, c), weak = p.miss >= WEAK, ago = daysSince(p.last);
      return {d, p, weak, ago, over:ago - (weak ? 1 : GAPS[Math.min(p.done, GAPS.length) - 1])};
    });
    const seen = all.filter(x => x.p.done > 0), fresh = all.filter(x => !x.p.done);
    const due = seen.filter(x => x.over >= 0).sort((a, b) => b.weak - a.weak || b.over - a.over)[0];
    const from = LEVELS.indexOf(setup.level);
    const next = due || fresh.find(x => LEVELS.indexOf(x.d.lv) >= from) || fresh[0] || seen.sort((a, b) => b.ago - a.ago || a.p.done - b.p.done)[0];
    const {d, p, weak} = next;
    return {d, why:!p.done ? "pdWhyNew" : weak ? "pdWhyWeak" : due ? "pdWhyDue" : "pdWhyMore",
      stage:!p.done || weak ? "repeat" : "recall", ms:SPEEDS[Math.min(SPEEDS.length - 1, p.pace + 1)].ms};
  }
  function auto(course){
    ensureStore();
    manual = false;
    if(COURSES.includes(course) && course !== code){ code = course; lastId = ""; }
    const x = pickNext();
    why = x.why;
    startDrill(x.d, x.stage, x.ms);
  }
  // The first card of a drill the game picked says which pattern it is and why.
  const whyHtml = () => manual ? "" : `<div class="pdPrev"><b>${drill.icon} ${esc(drill.title[uiCode()] || drill.title.en)}</b>${why ? " · " + esc(t(why)) : ""}</div>`;

  function open(course, id){
    ensureStore();
    manual = true;
    code = COURSES.includes(course) ? course : "es";
    const found = DRILLS.find(d => d.id === id);
    if(found) overview(found); else gallery();
  }

  function gallery(){
    clearActive();
    drill = null;
    const ui = uiCode();
    const drilledCount = DRILLS.filter(d => progress(d, code).done > 0).length;
    const cards = DRILLS.map(d => {
      const p = progress(d, code);
      const badges = [];
      if(p.done > 0) badges.push(t("pdDoneBadge",{n:p.done}));
      if(p.bestMs > 0) badges.push(t("pdBestBadge",{s:fmtSec(p.bestMs)}));
      if(p.fast) badges.push(t("pdFastBadge"));
      return `<button type="button" class="ghost msCard" data-ms="pick" data-id="${esc(d.id)}">
        <span class="msIcon" aria-hidden="true">${d.icon}</span>
        <span><small>${esc(d.lv)}${badges.length ? " · " + esc(badges.join(" · ")) : ""}</small>
        <b>${esc(d.title[ui] || d.title.en)}</b>
        <small dir="auto" lang="${esc(code)}">${esc(plain(d.steps[0][code]))}</small></span></button>`;
    }).join("");
    show(t("pdTitle"), t("pdProgressSummary",{n:drilledCount, d:DRILLS.length}),
      `<div class="msBar"><label for="pdCourse">${esc(t("pdCourse"))}</label><select id="pdCourse">${COURSES.map(c =>
        `<option value="${c}" ${c === code ? "selected" : ""}>${esc(language(c))}</option>`).join("")}</select></div>
      ${speedPills(speedId, "spd")}
      <p>${esc(t("pdInvite"))}</p>
      <div class="msGrid">${cards}</div>`,
      {
        spd:b => { setSpeed(b.dataset.spd); gallery(); },
        pick:b => { const d = DRILLS.find(x => x.id === b.dataset.id); if(d) overview(d); }
      });
    const sel = $("pdCourse");
    if(sel) sel.onchange = e => { open(e.target.value); const next = $("pdCourse"); if(next) next.focus(); };
  }

  function overview(d){
    clearActive();
    drill = d;
    const ui = uiCode(), p = progress(d, code);
    const fastMs = speedObj(speedId).ms > 0 ? speedObj(speedId).ms : 5000;
    const prevHtml = p.done > 0 ? `<div class="pdPrev">✓ ${esc(t("pdPrevBest",{n:p.done, s:p.bestMs > 0 ? fmtSec(p.bestMs) : t("pdEmptySpeed")}))}${p.fast ? " · " + esc(t("pdFastBadge")) : ""}</div>` : "";
    show(d.title[ui] || d.title.en, subtitle(d, t("pdTitle")),
      `<p>${esc(d.desc[ui] || d.desc.en)}</p>
      ${prevHtml}
      ${speedPills(speedId, "spd")}
      <div class="pdCard"><span class="pdSlotTag">${esc(t(d.steps[0].slot))}</span>${targetBlock(d.steps[0], true)}${speechLang() ? audio(code, plain(d.steps[0][code])) : ""}</div>
      <div class="pdControls">
        <button type="button" class="primary" data-ms="full">${esc(t("pdStartFull"))}</button>
        <button type="button" class="ghost" data-ms="recall">${esc(t("pdStartRecall"))}</button>
        <button type="button" class="ghost" data-ms="speed" ${p.done > 0 ? "" : "disabled"}>${esc(t("pdStartSpeed",{s:fmtSec(fastMs)}))}</button>
        ${p.done > 0 ? "" : `<small class="pdNote">${esc(t("pdSpeedFirst"))}</small>`}
      </div>`,
      {
        spd:b => { setSpeed(b.dataset.spd); overview(d); },
        full:() => startDrill(d, "repeat", speedObj(speedId).ms),
        recall:() => startDrill(d, "recall", speedObj(speedId).ms),
        speed:() => startDrill(d, "speed", fastMs)
      }, backGallery());
  }

  /* Stages. "repeat": one sentence at a time (Emmanuel: not everything at once): repeat it, then give that same
     sentence from memory (stage "one", again and again until it is right), and only then it joins the queue and the
     next sentence comes. "recall": the whole queue, mixed up. "speed": the queue against the clock.
     startStage: "repeat" (everything), "recall" (the queue, then the speed round) or "speed".
     spdMs is the clock of the speed round; 0 = no speed round. */
  function startDrill(d, startStage, spdMs){
    drill = d;
    stage = startStage;
    repIdx = 0;
    repN = 0;
    pickedMs = spdMs || 0;
    totalReps = 0;
    recallMiss = progress(d).miss;
    if(stage === "repeat") showRepeat();
    else startRound(stage);
  }

  // The sentence just repeated, hidden, on its own: a queue of one, so a miss comes straight back.
  function recallOne(){
    stage = "one";
    activeSpeedMs = 0;
    queue = [{st:drill.steps[repIdx], idx:repIdx, retry:false, xpGiven:false}];
    qPos = 0;
    cleanMs = new Map();
    showRecall();
  }
  function startRound(name){
    const justSeen = stage === "one" ? repIdx : -1;
    stage = name;
    activeSpeedMs = name === "speed" ? pickedMs : 0;
    queue = stShuffle(drill.steps.map((st, idx) => ({st, idx, retry:false, xpGiven:false})));
    if(queue[0].idx === justSeen) queue.push(queue.shift());
    qPos = 0;
    cleanMs = new Map();
    showRecall();
  }

  function showRepeat(){
    clearActive();
    const st = drill.steps[repIdx], lastRep = repN >= REPS - 1;
    const micBtn = hasVoice() ? `<button type="button" class="ghost pdMic" id="pdRepMic" data-ms="mic">🎤 ${esc(t("pdPracticeAloud"))}</button>` : "";
    const typing = how === "type", repText = () => t(typing ? "pdTypeRep" : "pdRep",{n:repN+1, d:REPS});
    // Typed repetitions stay on the same card, so the phone's keyboard doesn't close between them.
    const copy = () => copyTyped(st, () => {
      totalReps++;
      if(++repN >= REPS) return recallOne();
      PracticeRoom.el.querySelector(".pdRep").textContent = "✓ " + repText();
      $("pdRepFb").innerHTML = "";
      $("pdTypeInput").value = "";
      $("pdTypeInput").focus();
    });
    show(t(typing ? "pdStageType" : "pdStageRepeat"), subtitle(drill, t("pdStepCount",{n:repIdx+1, d:drill.steps.length})),
      `${repIdx + repN ? "" : whyHtml()}
      ${howHtml()}
      ${repIdx ? "" : `<p>${esc(t(typing ? "pdTypeTip" : "pdRepeatTip"))}</p>`}
      <div class="pdCard">
        <div class="pdMeta"><span class="pdSlotTag">🔄 ${esc(t(st.slot))}</span></div>
        ${targetBlock(st, true)}
        ${speechLang() ? audio(code, plain(st[code])) : ""}
        <div class="pdRep" role="status">${esc(repText())}</div>
        <div id="pdRepFb"></div>
      </div>
      ${typing ? typeHtml("pdTypeHere") : ""}
      <div class="pdControls">
        ${typing ? `<button type="button" class="primary" data-ms="copy">${esc(t("pdCheck"))}</button>` : `${micBtn}
        <button type="button" class="primary" data-ms="next">${esc(t(lastRep ? "pdHideStart" : "pdSaidIt"))}</button>`}
        ${lastRep && !typing ? "" : `<button type="button" class="ghost" data-ms="easy">${esc(t("pdEasy"))}</button>`}
        <button type="button" class="msLink" data-ms="skip">${esc(t("pdSkipRecall"))}</button>
        ${repIdx ? `<small class="pdNote">📚 ${esc(t("pdQueueN",{n:repIdx, d:drill.steps.length}))}</small>` : ""}
      </div>`,
      {
        how:b => setHow(b.dataset.how, showRepeat),
        key:typeKey,
        copy,
        mic:() => runRepeatMic(st),
        next:() => {
          totalReps++;
          if(lastRep) recallOne();
          else { repN++; showRepeat(); }
        },
        easy:() => { totalReps++; recallOne(); },
        skip:() => startRound("recall")
      }, backGallery(), repIdx + 1);
    onCleanup(clearActive);
    if(typing) onTyped(copy);
    autoSay(st);
  }

  async function runRepeatMic(st){
    const btnEl = $("pdRepMic"), fb = $("pdRepFb");
    if(micListening){ stopMic(); if(btnEl){ btnEl.classList.remove("on"); btnEl.textContent = "🎤 " + t("pdPracticeAloud"); } return; }
    const myRun = ++micRunId;
    micListening = true;
    try{ Narrator.stop(); }catch(e){}
    if(btnEl){ btnEl.classList.add("on"); btnEl.textContent = "🎤 " + t("pdListening"); }
    let alts;
    try{ alts = await VOICE.listen(code); }
    catch(e){
      if(myRun !== micRunId) return;
      micListening = false;
      if(btnEl){ btnEl.classList.remove("on"); btnEl.textContent = "🎤 " + t("pdPracticeAloud"); }
      if(fb) fb.innerHTML = `<div class="pdCheckFb miss">${esc(micMsg(e && e.code))}</div>`;
      return;
    }
    if(myRun !== micRunId) return;
    micListening = false;
    if(btnEl){ btnEl.classList.remove("on"); btnEl.textContent = "🎤 " + t("pdPracticeAloud"); }
    const ok = alts.some(a => matchesAnswer(a, st, code, true));
    const heard = String(alts[0] || "").trim();
    if(fb){
      fb.innerHTML = `<div class="pdCheckFb ${ok ? "ok" : "miss"}">${esc(t(ok ? "pdMatchRepeat" : "pdMatchMiss"))}${heard ? `<div class="pdHeard">${esc(t("pdHeard",{text:heard}))}</div>` : ""}</div>`;
    }
  }

  function updateTimerUi(){
    const bar = $("pdTimerBar"), sec = $("pdTimerSec");
    if(!bar || !sec || activeSpeedMs <= 0) return;
    const pct = Math.max(0, Math.min(100, (remainingMs / cardMs) * 100));
    const fill = bar.firstElementChild;
    if(fill) fill.style.width = pct.toFixed(1) + "%";
    bar.classList.toggle("warn", pct < 40 && pct >= 20);
    bar.classList.toggle("low", pct < 20);
    sec.textContent = fmtSec(remainingMs) + "s";
  }

  function startTimer(item){
    stopTimer();
    if(activeSpeedMs <= 0) return;
    remainingMs = cardMs;
    timerPaused = false;
    let lastTick = Date.now();
    updateTimerUi();
    timerIv = setInterval(() => {
      const now = Date.now();
      const dt = Math.max(0, now - lastTick);
      lastTick = now;
      if(timerPaused) return;
      remainingMs -= dt;
      if(remainingMs <= 0){
        remainingMs = 0;
        updateTimerUi();
        stopTimer();
        stopMic();
        showRecallResult(item, "timeout", "", Date.now() - cardStart);
      } else {
        updateTimerUi();
      }
    }, 100);
  }

  // A missed sentence comes back a few cards later, as often as it takes to get it right.
  function requeueItem(item){
    item.retry = true;
    queue.splice(Math.min(queue.length, qPos + 3), 0, item);
  }
  const leftFrom = pos => new Set(queue.slice(pos)).size;

  // The step for the top bar: the sentence being learned, or how much of the queue is done.
  const stepNow = () => stage === "one" ? repIdx + 1 : drill.steps.length - leftFrom(qPos) + 1;
  const stageTitle = () => t(activeSpeedMs > 0 ? "pdStageSpeed" : stage === "one" ? "pdStageOne" : "pdStageRecall");

  function advanceRecall(){
    qPos++;
    if(qPos < queue.length) return showRecall();
    if(stage === "one"){
      if(repIdx === drill.steps.length - 1) return startRound("recall");
      repIdx++;
      repN = 0;
      stage = "repeat";
      return showRepeat();
    }
    if(stage === "recall") recallMiss = drill.steps.length - cleanMs.size;
    if(stage === "recall" && pickedMs > 0) startRound("speed");
    else showSummary();
  }

  function showRecall(){
    clearActive();
    const item = queue[qPos], st = item.st, nat = nativeCode(code);
    const title = stageTitle(), total = drill.steps.length, now = stepNow();
    const typing = how === "type";
    cardMs = activeSpeedMs > 0 && typing ? activeSpeedMs + TYPE_MS * (reading(st, code) || plain(st[code])).length : activeSpeedMs;
    const timerHtml = activeSpeedMs > 0 ? `<div class="pdTimerWrap"><div class="pdTimerBar" id="pdTimerBar"><i style="width:100%"></i></div><span class="pdTimerSec" id="pdTimerSec">${esc(fmtSec(cardMs))}s</span></div>` : "";
    const micBtn = hasVoice() ? `<button type="button" class="primary pdMic" id="pdSpeakBtn" data-ms="speak">🎤 ${esc(t("pdSpeak"))}</button>` : "";
    show(title, subtitle(drill, t("pdStepCount",{n:now, d:total})),
      `${totalReps ? "" : whyHtml()}
      ${timerHtml}
      ${howHtml()}
      ${qPos || (stage === "one" && repIdx) ? "" : `<p>${esc(t(stage !== "one" ? "pdQueueTip" : typing ? "pdRecallType" : "pdRecallTip",{lang:language(code)}))}</p>`}
      <div class="pdCard">
        <div class="pdMeta">
          <span class="pdSlotTag">🔄 ${esc(t(st.slot))}</span>
          ${item.retry ? `<span class="pdRetryTag">${esc(t("pdRetryTag"))}</span>` : ""}
        </div>
        <div class="pdPrompt" dir="auto" lang="${esc(nat)}">${esc(plain(st[nat]))}</div>
        <div id="pdMicFb"></div>
      </div>
      ${typing ? typeHtml("pdTypePh") : ""}
      <div class="pdControls">
        ${typing ? `<button type="button" class="primary" data-ms="checkType">${esc(t("pdCheck"))}</button>
        <button type="button" class="ghost" data-ms="reveal">${esc(t("idk"))}</button>` : `${micBtn}
        <button type="button" class="${hasVoice() ? "ghost" : "primary"}" data-ms="reveal">👁️ ${esc(t("pdReveal"))}</button>`}
      </div>`,
      {
        how:b => setHow(b.dataset.how, showRecall),
        key:typeKey,
        speak:() => runRecallMic(item),
        reveal:() => {
          const el = Date.now() - cardStart;
          clearActive();
          showRecallResult(item, typing ? "gaveup" : "self", "", el);
        },
        checkType:() => submitTyped(item)
      }, backGallery(), now);
    if(typing) onTyped(() => submitTyped(item));
    cardStart = Date.now();
    onCleanup(clearActive);
    startTimer(item);
  }

  function submitTyped(item){
    const inp = $("pdTypeInput");
    if(!inp) return;
    const val = inp.value.trim();
    if(!val) return;
    const elapsed = Date.now() - cardStart;
    clearActive();
    const ok = matchesAnswer(val, item.st, code, false);
    showRecallResult(item, ok ? "typed-ok" : "typed-miss", val, elapsed);
  }

  async function runRecallMic(item){
    const btnEl = $("pdSpeakBtn"), fb = $("pdMicFb");
    if(micListening){
      stopMic();
      timerPaused = false;
      if(btnEl){ btnEl.classList.remove("on"); btnEl.textContent = "🎤 " + t("pdSpeak"); }
      return;
    }
    const myRun = ++micRunId;
    micListening = true;
    timerPaused = true;
    try{ Narrator.stop(); }catch(e){}
    if(btnEl){ btnEl.classList.add("on"); btnEl.textContent = "🎤 " + t("pdListening"); }
    let alts;
    try{ alts = await VOICE.listen(code); }
    catch(e){
      if(myRun !== micRunId) return;
      micListening = false;
      timerPaused = false;
      if(btnEl){ btnEl.classList.remove("on"); btnEl.textContent = "🎤 " + t("pdSpeak"); }
      if(fb) fb.innerHTML = `<div class="pdCheckFb miss">${esc(micMsg(e && e.code))}</div>`;
      return;
    }
    if(myRun !== micRunId) return;
    const elapsed = Date.now() - cardStart;
    clearActive();
    const ok = alts.some(a => matchesAnswer(a, item.st, code, true));
    const heard = String(alts[0] || "").trim();
    showRecallResult(item, ok ? "mic-ok" : "mic-miss", heard, elapsed);
  }

  function showRecallResult(item, outcome, text, elapsedMs){
    clearActive();
    const st = item.st;
    const verifiedOk = outcome === "mic-ok" || outcome === "typed-ok";
    const verifiedMiss = outcome === "mic-miss" || outcome === "typed-miss";
    const isTimeout = outcome === "timeout", typing = how === "type";
    if(outcome !== "fix") totalReps++;
    // Speed only counts sentences recalled on the first try: a quick miss is not a fast answer.
    const markClean = () => { if(!item.retry) cleanMs.set(item.idx, Math.max(100, elapsedMs || 0)); };

    const wasRetry = item.retry, isMiss = isTimeout || verifiedMiss || outcome === "gaveup";
    const slow = outcome === "mic-ok" && activeSpeedMs > 0 && elapsedMs > activeSpeedMs + SPEAK_MS;
    const now = stepNow(), learning = stage === "one";   // learning: no XP and no mistakes, the queue is what counts
    if(verifiedOk && !slow) markClean();
    if(verifiedOk && !learning && !item.xpGiven){
      item.xpGiven = true;
      if(typeof recordAnswer === "function") recordAnswer(true, 5, false);
    }
    if(verifiedMiss && !learning && !wasRetry && typeof recordAnswer === "function") recordAnswer(false, 0, false);
    if(isMiss || slow) requeueItem(item);

    const said = text ? `<div class="pdHeard">${esc(t(outcome.startsWith("mic") ? "pdHeard" : "pdTyped",{text}))}</div>` : "";
    let banner = "";
    if(isTimeout) banner = `<div class="msFeedback msMiss"><b>${esc(t(typing ? "pdTimeType" : "pdTimeOut"))}</b></div>`;
    else if(slow) banner = `<div class="msFeedback"><b>✓ ${esc(t("pdSlow"))}</b>${said}</div>`;
    else if(verifiedOk) banner = `<div class="msFeedback"><b>✓ ${esc(learning ? t("pdQueued",{n:repIdx + 1, d:drill.steps.length}) : t("pdMatchOk"))}</b>${said}</div>`;
    else if(verifiedMiss) banner = `<div class="msFeedback msMiss"><b>${esc(t(typing ? learning ? "pdMissNow" : "pdMissType" : "pdMatchMiss"))}</b>${said}</div>`;
    else if(outcome === "fix" || outcome === "gaveup") banner = `<div class="msFeedback msMiss"><b>${esc(t(typing ? "pdFixType" : "pdFixTip"))}</b></div>`;

    const lastCard = qPos >= queue.length - 1;
    const nextLbl = !lastCard || learning || (stage === "recall" && pickedMs > 0) ? "pdNext" : "pdSeeSummary";
    let actionsHtml = "";
    if(outcome === "self"){
      actionsHtml = `<div class="msActions">${btn("miss","pdMissed")}${btn("clean","pdClean","primary")}</div>`;
    } else if(verifiedOk){
      actionsHtml = `<div class="pdControls">
        <button type="button" class="primary" data-ms="next">${esc(t(nextLbl))}</button>
        ${slow || learning ? "" : `<button type="button" class="ghost" data-ms="hesitate">${esc(t("pdHesitated"))}</button>`}
      </div>`;
    } else {
      actionsHtml = `${typing ? typeHtml("pdTypeHere") : ""}<div class="pdControls">
        ${typing ? `<button type="button" class="primary" data-ms="copy">${esc(t("pdCheck"))}</button>
        <button type="button" class="ghost" data-ms="next">${esc(t("pdNext"))}</button>` :
        `<button type="button" class="primary" data-ms="next">${esc(t("pdSaidIt"))}</button>`}
        ${verifiedMiss ? `<button type="button" class="ghost" data-ms="wasRight">${esc(t("pdWasRight"))}</button>` : ""}
      </div>`;
    }

    const title = stageTitle();
    const copy = () => copyTyped(st, advanceRecall);
    show(title, subtitle(drill, t("pdStepCount",{n:now, d:drill.steps.length})),
      `${banner}
      <div class="pdCard">
        <div class="pdMeta">
          <span class="pdSlotTag">🔄 ${esc(t(st.slot))}</span>
          <span class="pdTimeTag">${esc(t("pdRespTime",{s:fmtSec(elapsedMs)}))}</span>
        </div>
        ${targetBlock(st, true)}
        ${speechLang() ? audio(code, plain(st[code])) : ""}
        <div id="pdRepFb"></div>
      </div>
      ${actionsHtml}`,
      {
        key:typeKey,
        copy,
        next:() => advanceRecall(),
        wasRight:() => {
          queue.splice(queue.indexOf(item, qPos + 1), 1);
          item.retry = wasRetry;
          markClean();
          advanceRecall();
        },
        hesitate:() => { if(!wasRetry) cleanMs.delete(item.idx); requeueItem(item); advanceRecall(); },
        miss:() => { requeueItem(item); showRecallResult(item, "fix", "", elapsedMs); },
        clean:() => { markClean(); advanceRecall(); }
      }, backGallery(), now, [wire(verifiedOk && !slow ? qPos + 1 : qPos), verifiedOk && !slow ? "cheer" : outcome === "self" ? "happy" : "sad"]);
    onCleanup(clearActive);
    if($("pdTypeInput")) onTyped(copy);
    if(isMiss || outcome === "fix") autoSay(st);
  }

  function showSummary(){
    clearActive();
    const nat = nativeCode(code), ui = uiCode();
    const times = [...cleanMs.values()], firstClean = times.length;
    const avgMs = firstClean ? Math.round(times.reduce((a, b) => a + b, 0) / firstClean) : 0;
    const cleared = firstClean === drill.steps.length;

    // Save every sentence to Phrasebook
    for(const st of drill.steps){
      const w = plain(st[code]), m = plain(st[nat]);
      if(typeof bankAdd === "function"){
        bankAdd(code, w, m);
        const entry = profile.bank && profile.bank[code + "|" + w.toLowerCase()];
        if(entry){
          if(!entry.m) entry.m = m;
          const rom = reading(st, code);
          if(rom) entry.reading = rom;
        }
      }
    }

    ensureStore();
    const prev = progress(drill, code);
    const key = code + "|" + drill.id;
    // A best time and the speed badge need every sentence right on the first try.
    const spd = SPEEDS.findIndex(x => x.ms === activeSpeedMs);
    const bestMs = !cleared ? prev.bestMs : prev.bestMs > 0 ? Math.min(prev.bestMs, avgMs) : avgMs;
    profile.drills[key] = {
      done:prev.done + 1,
      bestMs,
      fast:prev.fast || (cleared && activeSpeedMs > 0 && activeSpeedMs <= 5000),
      last:today(),
      miss:recallMiss,
      // clear a speed round and the next one is faster; miss half of it and the next one is slower
      pace:cleared ? Math.max(prev.pace, spd) : spd > 0 && firstClean <= drill.steps.length / 2 ? Math.max(0, prev.pace - 1) : prev.pace
    };
    saveProfile();
    lastId = drill.id;
    try{ if(typeof Sound !== "undefined" && Sound.stageClear) Sound.stageClear(); }catch(e){}

    const curIdx = DRILLS.findIndex(x => x.id === drill.id);
    const nextDrill = DRILLS[(curIdx + 1) % DRILLS.length];
    const faster = !manual ? null : activeSpeedMs === 0 ? SPEEDS[2] : activeSpeedMs > 3500 ? SPEEDS[3] : null;
    const rows = drill.steps.map(st => {
      const rom = reading(st, code);
      return `<div class="pdSumRow"><div><span class="msText pdSumLine" dir="auto" lang="${esc(code)}">${highlightHtml(st[code])}</span>${rom ? `<small dir="ltr">${esc(rom)}</small>` : ""}<small dir="auto" lang="${esc(nat)}">${esc(plain(st[nat]))}</small></div>${speechLang() ? audio(code, plain(st[code])) : ""}</div>`;
    }).join("");

    show("✓ " + t("pdDone"), subtitle(drill, drill.title[ui] || drill.title.en),
      `<div class="pdStats">
        <div class="pdStat"><b>${firstClean}/${drill.steps.length}</b><small>${esc(t("pdStatFirst"))}</small></div>
        <div class="pdStat"><b>${avgMs > 0 ? esc(fmtSec(avgMs) + "s") : esc(t("pdEmptySpeed"))}</b><small>${esc(t("pdStatAvg"))}</small></div>
        <div class="pdStat"><b>${totalReps}</b><small>${esc(t("pdStatReps"))}</small></div>
      </div>
      <p>${esc(t("pdKept",{n:drill.steps.length}))}</p>
      <div class="msStack">${rows}</div>
      <div class="msActions">
        ${faster ? `<button type="button" class="primary" data-ms="faster">${esc(t("pdTryFaster",{spd:t(faster.label)}))}</button>` : ""}
        <button type="button" class="${faster ? "ghost" : "primary"}" data-ms="nextPattern">${esc(t("pdNextPattern"))}</button>
        <button type="button" class="ghost" data-ms="again">${esc(t("pdAgain"))}</button>
      </div>`,
      {
        faster:() => startDrill(drill, "speed", faster.ms),
        nextPattern:() => manual ? overview(nextDrill) : auto(code),
        again:() => { why = "pdWhyMore"; startDrill(drill, "repeat", manual ? speedObj(speedId).ms : pickedMs); }
      }, backGallery(), drill.steps.length, [drill.steps.map(() => 2), "cheer"]);
  }

  const openBtn = $("pdOpen");
  if(openBtn) openBtn.addEventListener("click", () => auto(stCode()));
  $("customBody").addEventListener("click", e => { if(e.target.closest("[data-pdsand]")) open(stCode()); });
  document.addEventListener("DOMContentLoaded", () => {
    const match = location.hash.match(/^#drills(?:\/(es|en|fr|pt|zh|ar)(?:\/([a-z0-9-]+))?)?$/);
    if(match && !$("menu").hidden){
      const d = DRILLS.find(x => x.id === match[2]);   // a link to one pattern starts that pattern
      if(!d) return auto(match[1] || stCode());
      code = match[1]; manual = false; why = "";
      startDrill(d, "repeat", SPEEDS[Math.min(SPEEDS.length - 1, progress(d).pace + 1)].ms);
    }
  });

  if(window.__PGM_TEST) window.__drills = {DRILLS, open, auto, how:id => setHow(id, () => {}), pickNext, progress, matchesAnswer, acceptedReadings, plain, highlightHtml, SPEEDS};
})();
