/* Pattern drills, after "This Boring Exercise Will Make You Speak Fluently FAST":
   1 repeat each sentence aloud several times, one part changing at a time; 2 hide it and say it from its
   meaning, and every miss is repeated aloud and comes back until it is right; 3 only then, the same
   sentences against the clock. The mic is never required: self-check and typing always work.
   The game picks the pattern, the stage to start at and the speed (pickNext). Choosing by hand (the gallery
   and the overview) is only reachable from Sandbox.
   Uses the shared #practiceRoom dialog without touching solo game state S or saves. */
Object.assign(I18N.en, {
  pdTitle:"Pattern drills", pdDesc:"Repeat a sentence pattern, swap one part at a time, then say it from memory and against the clock.",
  pdInvite:"Repeat a sentence pattern aloud, swap one slot at a time, then recall it from memory under time pressure.",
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
  pdStageRecall:"Stage 2 · Active recall",
  pdStageSpeed:"Stage 3 · Speed round",
  pdRepeatTip:"Listen, notice the highlighted slot, and repeat out loud until it feels automatic.",
  pdRecallTip:"Target hidden. Say the sentence from memory in {lang}, then check.",
  pdStepCount:"Step {n} of {d}",
  pdRetryTag:"🔁 Retry",
  pdListen:"Listen",
  pdPracticeAloud:"Practice aloud",
  pdListening:"Listening… tap to stop",
  pdSaidIt:"I said it aloud →",
  pdHideStart:"Hide & start Active Recall →",
  pdSkipRecall:"Skip to Active Recall",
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
  pdEasy:"Easy already, next sentence",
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
  pdWhyNew:"New pattern", pdWhyDue:"Time to review", pdWhyWeak:"Let's fix this one", pdWhyMore:"Extra practice", pdSand:"Choose a pattern drill", pdSandN:"Pick the pattern, the stage and the speed yourself."
});
Object.assign(I18N.es, {
  pdTitle:"Práctica de patrones", pdDesc:"Repite una estructura, cambia una parte cada vez y luego dila de memoria y contrarreloj.",
  pdInvite:"Repite un patrón en voz alta, cambia una parte cada vez y luego recuérdalo de memoria con límite de tiempo.",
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
  pdStageRecall:"Fase 2 · Recuerdo activo",
  pdStageSpeed:"Fase 3 · Ronda rápida",
  pdRepeatTip:"Escucha, fíjate en la parte resaltada y repítelo en voz alta hasta que salga solo.",
  pdRecallTip:"Frase oculta. Di la oración de memoria en {lang} y luego comprueba.",
  pdStepCount:"Paso {n} de {d}",
  pdRetryTag:"🔁 Repetición",
  pdListen:"Escuchar",
  pdPracticeAloud:"Practicar en voz alta",
  pdListening:"Escuchando… toca para parar",
  pdSaidIt:"Lo dije en voz alta →",
  pdHideStart:"Ocultar y empezar recuerdo →",
  pdSkipRecall:"Saltar al recuerdo activo",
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
  pdEasy:"Ya me sale, siguiente frase",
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
  pdWhyNew:"Patrón nuevo", pdWhyDue:"Toca repasar", pdWhyWeak:"Vamos a reforzar este", pdWhyMore:"Práctica extra", pdSand:"Elegir una práctica de patrones", pdSandN:"Elige tú el patrón, la fase y la velocidad."
});

profile.drills = {};
(() => {
  const {btn, show, audio, language, onCleanup} = PracticeRoom;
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

  const REPS = 3;         // times each sentence is said aloud before it is hidden
  const SPEAK_MS = 3000;  // the clock is for thinking: time to say the sentence and have it recognized is on top
  const speedObj = id => SPEEDS.find(s => s.id === id) || SPEEDS[0];
  const setSpeed = id => {
    if(!SPEEDS.some(s => s.id === id)) return;
    speedId = id;
    try{ localStorage.setItem(SPD_KEY, id); }catch(e){}
  };

  let code = "es", drill = null, stage = "repeat", repIdx = 0, repN = 0, pickedMs = 0;
  let queue = [], qPos = 0, totalReps = 0, cleanMs = new Map();
  let activeSpeedMs = 0, cardStart = 0, timerIv = null, timerPaused = false, remainingMs = 0;
  let manual = false, why = "", lastId = "", recallMiss = 0;   // manual: opened from Sandbox
  let typeOpen = false, micListening = false, micRunId = 0;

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
    show(d.icon + " " + (d.title[ui] || d.title.en), subtitle(d, t("pdTitle")),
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

  /* startStage: "repeat" (all three stages), "recall" (from memory, then the speed round) or "speed".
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

  function startRound(name){
    stage = name;
    activeSpeedMs = name === "speed" ? pickedMs : 0;
    queue = stShuffle(drill.steps.map((st, idx) => ({st, idx, retry:false, xpGiven:false})));
    qPos = 0;
    cleanMs = new Map();
    typeOpen = false;
    showRecall();
  }

  function showRepeat(){
    clearActive();
    const st = drill.steps[repIdx], lastRep = repN >= REPS - 1, isLast = lastRep && repIdx === drill.steps.length - 1;
    const track = drill.steps.map((_, i) => `<i class="${i <= repIdx ? "on" : ""}"></i>`).join("");
    const micBtn = hasVoice() ? `<button type="button" class="ghost pdMic" id="pdRepMic" data-ms="mic">🎤 ${esc(t("pdPracticeAloud"))}</button>` : "";
    const nextSentence = () => {
      repN = 0;
      if(repIdx === drill.steps.length - 1) startRound("recall");
      else { repIdx++; showRepeat(); }
    };
    show(t("pdStageRepeat"), subtitle(drill, t("pdStepCount",{n:repIdx+1, d:drill.steps.length})),
      `${repIdx + repN ? "" : whyHtml()}<div class="msTrack" aria-hidden="true">${track}</div>
      <p>${esc(t("pdRepeatTip"))}</p>
      <div class="pdCard">
        <div class="pdMeta"><span class="pdSlotTag">🔄 ${esc(t(st.slot))}</span></div>
        ${targetBlock(st, true)}
        ${speechLang() ? audio(code, plain(st[code])) : ""}
        <div class="pdRep">${esc(t("pdRep",{n:repN+1, d:REPS}))}</div>
        <div id="pdRepFb"></div>
      </div>
      <div class="pdControls">
        ${micBtn}
        <button type="button" class="primary" data-ms="next">${esc(t(isLast ? "pdHideStart" : "pdSaidIt"))}</button>
        ${lastRep ? "" : `<button type="button" class="ghost" data-ms="easy">${esc(t("pdEasy"))}</button>`}
        <button type="button" class="msLink" data-ms="skip">${esc(t("pdSkipRecall"))}</button>
      </div>`,
      {
        mic:() => runRepeatMic(st),
        next:() => {
          totalReps++;
          if(lastRep) nextSentence();
          else { repN++; showRepeat(); }
        },
        easy:() => { totalReps++; nextSentence(); },
        skip:() => startRound("recall")
      }, backGallery());
    onCleanup(clearActive);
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
    const pct = Math.max(0, Math.min(100, (remainingMs / activeSpeedMs) * 100));
    const fill = bar.firstElementChild;
    if(fill) fill.style.width = pct.toFixed(1) + "%";
    bar.classList.toggle("warn", pct < 40 && pct >= 20);
    bar.classList.toggle("low", pct < 20);
    sec.textContent = fmtSec(remainingMs) + "s";
  }

  function startTimer(item){
    stopTimer();
    if(activeSpeedMs <= 0) return;
    remainingMs = activeSpeedMs;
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

  function advanceRecall(){
    qPos++;
    typeOpen = false;
    if(qPos < queue.length) return showRecall();
    if(stage === "recall") recallMiss = drill.steps.length - cleanMs.size;
    if(stage === "recall" && pickedMs > 0) startRound("speed");
    else showSummary();
  }

  function showRecall(){
    clearActive();
    const item = queue[qPos], st = item.st, nat = nativeCode(code);
    const title = activeSpeedMs > 0 ? t("pdStageSpeed") : t("pdStageRecall");
    const total = drill.steps.length, now = total - leftFrom(qPos) + 1;
    const track = drill.steps.map((_, i) => `<i class="${i < now ? "on" : ""}"></i>`).join("");
    const timerHtml = activeSpeedMs > 0 ? `<div class="pdTimerWrap"><div class="pdTimerBar" id="pdTimerBar"><i style="width:100%"></i></div><span class="pdTimerSec" id="pdTimerSec">${esc(fmtSec(activeSpeedMs))}s</span></div>` : "";
    const micBtn = hasVoice() ? `<button type="button" class="primary pdMic" id="pdSpeakBtn" data-ms="speak">🎤 ${esc(t("pdSpeak"))}</button>` : "";
    const revealCls = hasVoice() ? "ghost" : "primary";
    show(title, subtitle(drill, t("pdStepCount",{n:now, d:total})),
      `${totalReps ? "" : whyHtml()}<div class="msTrack" aria-hidden="true">${track}</div>
      ${timerHtml}
      <p>${esc(t("pdRecallTip",{lang:language(code)}))}</p>
      <div class="pdCard">
        <div class="pdMeta">
          <span class="pdSlotTag">🔄 ${esc(t(st.slot))}</span>
          ${item.retry ? `<span class="pdRetryTag">${esc(t("pdRetryTag"))}</span>` : ""}
        </div>
        <div class="pdPrompt" dir="auto" lang="${esc(nat)}">${esc(plain(st[nat]))}</div>
        <div id="pdMicFb"></div>
      </div>
      <div class="pdControls">
        ${micBtn}
        <button type="button" class="${revealCls}" data-ms="reveal">👁️ ${esc(t("pdReveal"))}</button>
        <button type="button" class="ghost" data-ms="toggleType">⌨️ ${esc(t("pdType"))}</button>
      </div>
      <div id="pdTypeBox" class="pdTypeRow" ${typeOpen ? "" : "hidden"}>
        <input type="text" id="pdTypeInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t("pdTypePh"))}" dir="auto">
        <button type="button" class="primary" id="pdTypeCheck" data-ms="checkType">${esc(t("pdCheck"))}</button>
      </div>`,
      {
        speak:() => runRecallMic(item),
        reveal:() => {
          const el = Date.now() - cardStart;
          clearActive();
          showRecallResult(item, "self", "", el);
        },
        toggleType:() => {
          typeOpen = !typeOpen;
          const box = $("pdTypeBox"); if(box) box.hidden = !typeOpen;
          if(typeOpen){ const inp = $("pdTypeInput"); if(inp) inp.focus({preventScroll:true}); }
        },
        checkType:() => submitTyped(item)
      }, backGallery());
    const inp = $("pdTypeInput");
    if(inp){
      inp.addEventListener("keydown", e => {
        if(e.key === "Enter" && !e.isComposing){ e.preventDefault(); submitTyped(item); }
      });
    }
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
    const isTimeout = outcome === "timeout";
    if(outcome !== "fix") totalReps++;
    // Speed only counts sentences recalled on the first try: a quick miss is not a fast answer.
    const markClean = () => { if(!item.retry) cleanMs.set(item.idx, Math.max(100, elapsedMs || 0)); };

    const wasRetry = item.retry, isMiss = isTimeout || verifiedMiss;
    const slow = outcome === "mic-ok" && activeSpeedMs > 0 && elapsedMs > activeSpeedMs + SPEAK_MS;
    const now = drill.steps.length - leftFrom(qPos) + 1;
    if(verifiedOk && !slow) markClean();
    if(verifiedOk && !item.xpGiven){
      item.xpGiven = true;
      if(typeof recordAnswer === "function") recordAnswer(true, 5, false);
    }
    if(verifiedMiss && !wasRetry && typeof recordAnswer === "function") recordAnswer(false, 0, false);
    if(isMiss || slow) requeueItem(item);

    const said = text ? `<div class="pdHeard">${esc(t(outcome.startsWith("mic") ? "pdHeard" : "pdTyped",{text}))}</div>` : "";
    let banner = "";
    if(isTimeout) banner = `<div class="msFeedback msMiss"><b>${esc(t("pdTimeOut"))}</b></div>`;
    else if(slow) banner = `<div class="msFeedback"><b>✓ ${esc(t("pdSlow"))}</b>${said}</div>`;
    else if(verifiedOk) banner = `<div class="msFeedback"><b>✓ ${esc(t("pdMatchOk"))}</b>${said}</div>`;
    else if(verifiedMiss) banner = `<div class="msFeedback msMiss"><b>${esc(t("pdMatchMiss"))}</b>${said}</div>`;
    else if(outcome === "fix") banner = `<div class="msFeedback msMiss"><b>${esc(t("pdFixTip"))}</b></div>`;

    const lastCard = qPos >= queue.length - 1;
    const nextLbl = !lastCard || (stage === "recall" && pickedMs > 0) ? "pdNext" : "pdSeeSummary";
    let actionsHtml = "";
    if(outcome === "self"){
      actionsHtml = `<div class="msActions">${btn("miss","pdMissed")}${btn("clean","pdClean","primary")}</div>`;
    } else if(verifiedOk){
      actionsHtml = `<div class="pdControls">
        <button type="button" class="primary" data-ms="next">${esc(t(nextLbl))}</button>
        ${slow ? "" : `<button type="button" class="ghost" data-ms="hesitate">${esc(t("pdHesitated"))}</button>`}
      </div>`;
    } else {
      actionsHtml = `<div class="pdControls">
        <button type="button" class="primary" data-ms="next">${esc(t("pdSaidIt"))}</button>
        ${verifiedMiss ? `<button type="button" class="ghost" data-ms="wasRight">${esc(t("pdWasRight"))}</button>` : ""}
      </div>`;
    }

    const title = activeSpeedMs > 0 ? t("pdStageSpeed") : t("pdStageRecall");
    show(title, subtitle(drill, t("pdStepCount",{n:now, d:drill.steps.length})),
      `${banner}
      <div class="pdCard">
        <div class="pdMeta">
          <span class="pdSlotTag">🔄 ${esc(t(st.slot))}</span>
          <span class="pdTimeTag">${esc(t("pdRespTime",{s:fmtSec(elapsedMs)}))}</span>
        </div>
        ${targetBlock(st, true)}
        ${speechLang() ? audio(code, plain(st[code])) : ""}
      </div>
      ${actionsHtml}`,
      {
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
      }, backGallery());
    onCleanup(clearActive);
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
      }, backGallery());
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

  if(window.__PGM_TEST) window.__drills = {DRILLS, open, auto, pickNext, progress, matchesAnswer, acceptedReadings, plain, highlightHtml, SPEEDS};
})();
