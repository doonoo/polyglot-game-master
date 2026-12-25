/* ===================== The story of Story Mode: the screens (3.8) =====================
   Emmanuel, about the first version: "I went to do story mode, and its just too much on one page. You just need to make
   it its own mode like the rest, and then actually put content into it."
   story.js runs the stages, tale_data*.js is the script, tale_art.js / tale_places*.js are the pictures. This file shows
   them, one thing at a time:
     #tale     the story page: a picture and one line at a time. The others speak in balloons in the sky (.tl-sky), the
               player from the near side of the picture (.tl-mine). One line per scene has a word missing and the player
               gives it back (three tiles, no heart lost). Then a page of Olga's book: the rule and the stage's sentences.
     #tlStrip  the picture during the rounds, in the game's top bar. The Silence took the colour; every right answer paints
               some of it back, with Leo walking at the edge of the paint.
     #tlGate   "See what happens": a scene in the middle of a stage waits behind this button, after the answer card.
     #tlOver   the end of a stage, on #over.
     #syBox    the chapters of the level in the menu. Finished ones can be read again. Not a picker: the game decides what
               comes next; choosing a stage by hand is in Sandbox (tlPicker).
   Which scenes a stage plays: a chapter has 7 beats and a course 3 to 9 stages per chapter, so each stage gets its share
   (tlPrepare). A beat opens before the rounds and closes after them; when a stage holds several beats they are played
   between its rounds. profile.sty["<code>|<lv>"]["@"] = halves of beats seen in this level (opening and closing count 1 each).
   All of it is off in two-player games, and in tests unless __TALE_FORCE. Switch: pgm-tale = "off". */
Object.assign(I18N.en, {
  tl_cont:"Continue", tl_skip:"Skip", tl_prev:"Previous line", tl_say:"Read the lines aloud", tl_mean:"Show the meaning", tl_meanAll:"Always show the meaning", tl_tip:"Tap a sentence to see what it means.", tl_you:"You",
  tl_pick:"One word is missing. Give it back!", tl_no:"Not that one. Try another word.",
  tl_gate:"Something is happening…", tl_gateBtn:"See what happens", tl_rule:"Rule", tl_book:"Olga's Big Book", tl_four:"The sentences of this stage",
  tl_words:"Words", tl_go:"Start", tl_backQ:"Back to the question", tl_strip:"{n} of {d} right: the color is coming back",
  tl_chWin:"Chapter {n} complete!", tl_lost:"The gray is back", tl_lostSub:"The Silence won this time. Try again: it is not so strong.", tl_retry:"Try again",
  tl_sent:"Sentences you won back", tl_wordsBack:"Words you won back", tl_score:"{r} of {a} right", tl_read:"Read again", tl_read1:"Read", tl_ago:"The story so far", tl_chOf:"{n} of {d}", tl_now:"You are here",
  tl_set:"Show the story scenes", tl_sand:"Choose a story stage", tl_sandN:"Start any stage of the story, locked or not.", tl_stage:"Stage {n}: {t}", tl_end:"The end", tl_lvEnd:"{lv} complete!"
});
Object.assign(I18N.es, {
  tl_cont:"Continuar", tl_skip:"Saltar", tl_prev:"Línea anterior", tl_say:"Leer las líneas en voz alta", tl_mean:"Ver el significado", tl_meanAll:"Ver siempre el significado", tl_tip:"Toca una frase para ver qué significa.", tl_you:"Tú",
  tl_pick:"Falta una palabra. ¡Devuélvela!", tl_no:"Esa no es. Prueba con otra palabra.",
  tl_gate:"Está pasando algo…", tl_gateBtn:"Mira qué pasa", tl_rule:"Regla", tl_book:"El gran libro de Olga", tl_four:"Las frases de esta etapa",
  tl_words:"Palabras", tl_go:"Empezar", tl_backQ:"Volver a la pregunta", tl_strip:"{n} de {d} bien: el color está volviendo",
  tl_chWin:"¡Capítulo {n} completo!", tl_lost:"Ha vuelto el gris", tl_lostSub:"Esta vez ganó el Silencio. Inténtalo otra vez: no es tan fuerte.", tl_retry:"Intentar otra vez",
  tl_sent:"Frases que has recuperado", tl_wordsBack:"Palabras que has recuperado", tl_score:"{r} de {a} bien", tl_read:"Leer otra vez", tl_read1:"Leer", tl_ago:"La historia hasta ahora", tl_chOf:"{n} de {d}", tl_now:"Estás aquí",
  tl_set:"Mostrar las escenas de la historia", tl_sand:"Elegir una etapa de la historia", tl_sandN:"Empieza cualquier etapa de la historia, bloqueada o no.", tl_stage:"Etapa {n}: {t}", tl_end:"Fin", tl_lvEnd:"¡{lv} completo!"
});
const TL_KEY = "pgm-tale", TL_SAY = "pgm-tale-say", TL_MEAN = "pgm-tale-mean";
const tlGet = k => { try{ return localStorage.getItem(k); }catch(e){ return null; } };
const tlPut = (k, v) => { try{ if(v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); }catch(e){} };
let tlOn = tlGet(TL_KEY) !== "off", tlSay = tlGet(TL_SAY) !== "off";
/* Nothing in the story is translated until the player asks (3.8.1, Emmanuel: "i want the english translation optional for
   it, so people can actually try to learn"), at any level: "Show the meaning" is for one line, a tap on a sentence of the
   book for that sentence, and the switch in the top bar (EN, the language the course is taught in) for all of them from now
   on. 3.8.0 stored "on" after one tap on Show the meaning; that was nobody's choice to see every line, so it doesn't count. */
let tlMean = false;
const tlReadMean = () => { tlMean = tlGet(TL_MEAN) === "all"; };
tlReadMean();
const TL_TAGS = {en:"EN", es:"ES", fr:"FR", pt:"PT", zh:"中", ar:"ع"};
const tlLive = st => !!(st && st.mode === 16 && st.sty && !(typeof TP !== "undefined" && TP.on) && !(window.__PGM_TEST && !window.__TALE_FORCE));

/* ---------- the script ---------- */
const TL_LANG = ["en", "es", "fr", "pt", "zh", "ar"], TL_COL = {en:2, es:3, fr:4, pt:5, zh:6, ar:8}, TL_ROM = {zh:7, ar:9};
const tlBare = s => String(s || "").replace(/[\[\]]/g, "");
const tlWord = s => (/\[([^\]]+)\]/.exec(String(s || "")) || ["", ""])[1];
const tlIn = (list, code) => (list && list[TL_LANG.indexOf(code)]) || (list && list[0]) || "";
const tlChapter = (lv, c) => (TALE[lv] || [])[c] || null;
const tlBeat = (lv, b) => { const c = tlChapter(lv, Math.floor(b / 7)); return c ? c.beats[b % 7] : null; };
/* a language's name for a character: the one the player reads the interface or the meanings in */
const tlName = (who, code) => who === "you" ? t("tl_you") : tlIn(TALE_WHO[who], code);
/* "nia*" → {id:"nia", mute:true}; "+pico" → comes in later; "-silence" → leaves when that one comes in; "silence:angry" → its mood */
const tlCast = s => String(s || "").trim().split(/\s+/).filter(Boolean).map(x => { const m = /^([+-]?)([a-z]+)(\*?)(?::([a-z]+))?$/.exec(x); return {id:m[2], late:m[1] === "+", gone:m[1] === "-", mute:!!m[3], mood:m[4] || ""}; });
/* French puts a space before ! ? : ; and inside « »; a line must never break there */
const tlNb = s => String(s).replace(/ ([!?:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");
Object.values(TALE).forEach(list => list.forEach(ch => { ch.t[2] = tlNb(ch.t[2]); ch.beats.forEach(b => b.o.concat(b.c).forEach(l => { if(l[4]) l[4] = tlNb(l[4]); })); }));
for(const lv in TALE_AGO) TALE_AGO[lv][2] = tlNb(TALE_AGO[lv][2]);
/* the seven words a chapter gives back, in one language */
const tlWords = (lv, c, code) => { const ch = tlChapter(lv, c); return ch ? ch.beats.map(b => { const l = b.o.find(x => tlWord(x[2])); return l ? tlWord(l[TL_COL[code]]) : ""; }).filter(Boolean) : []; };

/* the chapter's words that would fit into beat b's gap as well in this language, as places in tlWords (TALE_ALSO) */
const tlAlso = (lv, c, b, code) => {
  const [all, ...own] = (((TALE_ALSO[lv] || [])[c] || "").split(" ")[b] || "0").split("/");
  return [...all + own.filter(x => x.startsWith(code)).map(x => x.slice(2)).join("")].filter(x => x !== "0").map(x => x - 1);
};

/* ---------- which scenes a stage plays ---------- */
/* beats [from, to) of stage k of m in chapter c */
const tlShare = (c, k, m) => [c * 7 + Math.floor(k * 7 / m), c * 7 + Math.floor((k + 1) * 7 / m)];
/* halves a..b (even = an opening, odd = a closing) cut where rounds belong between them: at most four scenes */
function tlCut(a, b, need){
  const segs = [[]];
  for(let h = a; h < b; h++){ if(h % 2) segs.push([]); segs[segs.length - 1].push(h); }
  const n = Math.min(4, segs.length), out = [];
  for(let j = 0, i = 0; j < n; j++){ const k = Math.floor(segs.length / n) + (j < segs.length % n ? 1 : 0); out.push([].concat(...segs.slice(i, i + k))); i += k; }
  return out.map((h, j) => ({at:j === n - 1 && n > 1 ? -1 : Math.round(need * j / Math.max(1, n - 1)), h})).filter(x => x.h.length);
}
/* called by story.js when a stage starts. replay = Play again / Try again: scenes already seen don't come back. */
function tlPrepare(st, sg, replay, free){
  if(!tlLive(st) || !tlChapter(sg.lv, sg.ch)) return;
  const s = st.sty, rec = syRec(LANG_CODE[st.target], sg.lv), at = rec["@"] || 0, own = tlShare(sg.ch, sg.pos, sg.of).map(b => b * 2);
  const was = replay && S && S.sty && S.sty.key === sg.key ? S.sty.seen || 0 : 0;
  s.free = sg.open ? 0 : 1;
  s.to = own[1];
  // the next stage of the story also plays what is still unseen of its chapter; a stage from Sandbox or a finished one, its own part
  const from = replay ? Math.max(at, own[0], was) : free || sg.done ? own[0] : Math.max(at, sg.ch * 14);
  s.sc = tlCut(from, s.to, s.need);
  s.card = sg.kind === "l" ? 1 : 0;
}
/* the scene waiting now, if any */
function tlDue(st){
  const x = tlOn && st.sty.sc && st.sty.sc[0];
  return x && (x.at < 0 ? st.status === "conquered" : st.status === "playing" && (st.sty.right || 0) >= x.at) ? x : null;
}
/* scenes up to half h have been seen (or skipped) */
function tlMark(st, h){
  const s = st.sty;
  s.seen = Math.max(s.seen || 0, h);
  if(!s.free){ const rec = syRec(LANG_CODE[st.target], s.lv); rec["@"] = Math.max(rec["@"] || 0, h); try{ saveProfile(); }catch(e){} }
}
/* story.js, when a stage is won: its part of the story is over even if the player closes the last scene */
function tlSeen(st, rec){ if(st.sty.to && !st.sty.free) rec["@"] = Math.max(rec["@"] || 0, st.sty.to); }

/* ---------- pictures ---------- */
const tlActor = (id, mood, o) => { o = o || {}; const h = TA.H[id], w = Math.max(TA.W[id], 60) + 30; return `<svg class="${o.cls || ""}" viewBox="${-w / 2} ${-h - 14} ${w} ${h + 24}" aria-hidden="true" focusable="false"><g${o.flip ? ' transform="scale(-1 1)"' : ""}>${TA.actor(id, mood)}</g></svg>`; };
/* the sign over the café stays empty until its chapter is won: finding the name is the story */
const tlSign = (ch, code, won) => ch.place === "cafe" && !won ? "" : tlIn(ch.sign, code);
/* two copies of a place, the colour one behind a wavy edge that --p (0…1) moves */
const tlScene = (ch, code, won, box, fit) => { const at = `viewBox="${box}" preserveAspectRatio="${fit || "xMidYMax meet"}" aria-hidden="true" focusable="false"`; return `<svg class="tl-bg gray" ${at}>${talePlace(ch.place, {g:true})}</svg><svg class="tl-bg color" ${at}>${talePlace(ch.place, {word:tlSign(ch, code, won)})}</svg>`; };
const TL_FULL = "0 -90 400 530", TL_BAND = "-110 128 620 178";

/* ---------- the voices: one phone voice, sixteen characters ---------- */
const TL_VOICE = {leo:[.75, .98], nia:[1.3, 1.05], pico:[1.8, 1.1], olga:[.95, .86], tomas:[.55, .82], bruno:[.45, .92], mimi:[1.95, 1], duck:[1.25, 1], greta:[1.1, 1], rosa:[1.05, .86], paco:[1.45, 1.06], frog:[.6, .95], fay:[1.4, 1.1], mayor:[.6, .9], owlet:[1.7, 1.02], silence:[.9, .8]};
function tlSpeak(text, code, who, lv){
  const v = TL_VOICE[who] || [1, 1], slow = lv === "A1" ? .88 : lv === "A2" ? .94 : 1;
  try{ Narrator.say([{text, lang:code, pitch:v[0], rate:Math.round(v[1] * slow * 100) / 100}]); }catch(e){}
}
const tlTts = () => { try{ return Narrator.available(); }catch(e){ return false; } };
const TL_DIR = code => code === "ar" ? "rtl" : "ltr";
const TL_TAG = code => code === "zh" ? "zh-CN" : code;

/* ---------- the story page ---------- */
/* TLP = what is on the page: {ctx:{code, nat, lv, c, won}, steps, i, p (colour), done, kind} */
let TLP = null;
const tlEl = $("tale");
function tlSteps(ctx, halves, o){
  const out = [];
  halves.forEach(h => {
    const b = Math.floor(h / 2), beat = tlBeat(ctx.lv, b), close = h % 2 === 1; if(!beat) return;
    if(b % 7 === 0 && !close && (o || {}).title !== false) out.push({title:1, b, h, close, c:Math.floor(b / 7), ago:tlMissed(ctx.code, ctx.lv, Math.floor(b / 7))});
    beat[close ? "c" : "o"].forEach((l, n) => out.push({b, h, close, l, n, c:Math.floor(b / 7), ask:!close && !!tlWord(l[2])}));
  });
  return out;
}
/* the title page tells the story so far when a season begins, and when the chapters before this one were never seen:
   a higher level to begin with, progress from before 3.8, a stage from Sandbox */
const tlMissed = (code, lv, c) => c ? tlRead(code, lv, c - 1) < 14 : lv !== "A1";
/* open the page on a list of scene halves; done() runs after the last line or Skip */
function tlOpen(ctx, halves, o){
  o = o || {};
  const steps = tlSteps(ctx, halves, o);
  if(!steps.length){ if(o.mark) o.mark(); return o.done && o.done(); }
  TLP = {ctx, steps, i:0, p:o.p == null ? 1 : o.p, to:o.to == null ? null : o.to, done:o.done, mark:o.mark, kind:"scene", cast:"", place:""};
  tlPage();
  tlEl.innerHTML = tlTop(true) + `<div class="tl-pic"><div class="tl-art" dir="ltr"></div><div class="tl-sky" aria-live="polite"></div></div><div class="tl-mine" aria-live="polite"><div></div></div>
    <div class="tl-dock"><button type="button" class="tl-prev" aria-label="${esc(t("tl_prev"))}">‹</button><button type="button" class="primary tl-next">${esc(t("tl_cont"))}</button></div>`;
  tlDraw();
}
function tlTop(bar){
  const say = tlTts() && bar, nat = TLP.ctx.nat;
  return `<header class="tl-top"><button type="button" class="tl-x" aria-label="${esc(t("backMenu"))}">✕</button><div class="tl-prog"${bar ? "" : " hidden"}><i></i></div>
    <button type="button" class="tl-en" aria-pressed="${tlMean}" aria-label="${esc(t("tl_meanAll"))}" title="${esc(t("tl_meanAll"))}"><span lang="${TL_TAG(nat)}">${TL_TAGS[nat]}</span></button>
    ${say ? `<button type="button" class="tl-snd" aria-pressed="${tlSay}" aria-label="${esc(t("tl_say"))}" title="${esc(t("tl_say"))}">${tlSay ? "🔊" : "🔇"}</button>` : ""}
    ${bar ? `<button type="button" class="tl-skip">${esc(t("tl_skip"))}</button>` : ""}</header>`;
}
function tlPage(){
  try{ Narrator.stop(); }catch(e){}
  tlEl.classList.toggle("fresh", tlEl.hidden);
  if(tlEl.hidden){ tlSince = Date.now(); try{ fxStop(); }catch(e){} showOnly("tale"); } else syncMood();
  window.scrollTo(0, 0);
}
/* where everybody stands: 1 to 4 characters, [x, size] each; when a wide one (the Silence) would touch
   its neighbours or the edge, the free room is shared out evenly instead */
const TL_AT = {1:[[200, 1]], 2:[[106, 1], [292, 1]], 3:[[76, .88], [202, .88], [326, .88]], 4:[[58, .78], [152, .78], [250, .78], [344, .78]]};
function tlPlaces(cast){
  const at = TL_AT[Math.min(4, cast.length)] || TL_AT[4], k = at[0][1], half = cast.map(a => TA.W[a.id] * k / 2), x = cast.map((a, i) => (at[i] || at[3])[0]);
  if(cast.length > 1 && x.some((v, i) => v - half[i] < 0 || v + half[i] > 400 || (i && v - half[i] < x[i - 1] + half[i - 1] - 6))){
    const gap = (400 - 2 * half.reduce((a, b) => a + b, 0)) / (cast.length + 1);
    let edge = 0; half.forEach((h, i) => { x[i] = Math.round(edge + gap + h); edge = x[i] + h; });
  }
  return x.map(v => [v, k]);
}
function tlStage(st){
  const c = TLP.ctx, beat = tlBeat(c.lv, st.b), on = st.close && beat.onc ? beat.onc : beat.on, key = st.b + (st.close ? "c" : "o"), pic = tlEl.querySelector(".tl-art"), ch = tlChapter(c.lv, st.c);
  if(TLP.place !== st.c + ch.place){
    TLP.place = st.c + ch.place;
    pic.innerHTML = tlScene(ch, c.code, c.won || (st.b % 7 === 6 && st.close), TL_FULL) + (TP_NIGHT[ch.place] ? `<div class="tl-glass"></div><svg class="tl-bg tl-moon" viewBox="${TL_FULL}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${TP_NIGHT[ch.place](tlSign(ch, c.code, true))}</svg>` : "") + `<svg class="tl-cast" viewBox="${TL_FULL}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"></svg>`;
    pic.style.setProperty("--p", TLP.p);
  } else if(st.b % 7 === 6 && st.close && ch.place === "cafe") pic.querySelector(".color").innerHTML = talePlace(ch.place, {word:tlIn(ch.sign, c.code)});
  pic.classList.toggle("lightsout", !!beat.dark);
  pic.classList.toggle("night", beat.night === 2 || (!!beat.night && !st.close));
  const cast = tlCast(on), svg = pic.querySelector(".tl-cast");
  if(TLP.cast !== key){
    const before = TLP.cast; TLP.cast = key;
    const at = tlPlaces(cast);
    // the closing brings back what the opening lost: the voice, and then the colour
    TLP.people = cast.map((a, i) => ({...a, x:at[i][0], k:at[i][1], in:!a.late || (st.close && !beat.onc), mute:a.mute && !st.close, back:a.mute && st.close && before === st.b + "o"}));
    if(st.close && !beat.onc) tlCast(beat.on).forEach((a, i) => { if(a.mute && TLP.people[i]) TLP.people[i].back = before === st.b + "o" ? 1 : 0; });
    svg.innerHTML = TLP.people.map((a, i) => `<g class="tl-act${a.mute || a.back ? " mute" : ""}${a.in ? "" : " out"}${a.id === "silence" ? " sil" : ""}${a.x > 210 && cast.length > 1 ? " flip" : ""}" data-who="${a.id}" style="--i:${i}" transform="translate(${a.x} 418) scale(${a.x > 210 && cast.length > 1 ? -a.k : a.k} ${a.k})"><g class="in"></g></g>`).join("");
  }
  // moods: the one who speaks shows the line's mood, the others listen. The Silence has only its looks to
  // talk with, so its last one stays until the next, or until the scene changes cast. A sleeper who woke up stays awake.
  const look = id => { for(let j = TLP.i; j >= 0; j--){ const x = TLP.steps[j]; if(x.b !== st.b || (beat.onc && x.close !== st.close)) break; if(x.l && x.l[0] === id && x.l[1]) return x.l[1]; } return ""; };
  // a narrator's line can say how the company looks while it is read: "leo:sad nia:wow"
  const told = st.l && !st.l[0] ? tlCast(st.l[1]) : [];
  const listens = a => { const x = told.find(y => y.id === a.id), m = look(a.id); return x ? x.mood : a.id === "silence" && m ? m : a.mood === "sleep" && m && m !== "sleep" ? "happy" : a.mood || "happy"; };
  TLP.people.forEach((a, i) => {
    const g = svg.children[i], me = st.l && st.l[0] === a.id;
    if(me && !a.in){ a.in = true; g.classList.remove("out"); g.classList.add("enter"); }
    const mood = a.mute ? "mute" : me ? st.l[1] || "happy" : listens(a);
    if(a.show !== mood){ a.show = mood; g.firstElementChild.innerHTML = TA.actor(a.id, mood); }
    g.classList.toggle("talk", !!me);
    if(a.back){ a.back = 0; setTimeout(() => g.classList.remove("mute"), animOn ? 60 : 0); }
  });
  if(TLP.people.some(a => a.late && a.in)) TLP.people.forEach((a, i) => { if(a.gone) svg.children[i].classList.add("out"); });
}
/* what the title or the line means, or the button that asks for it */
function tlMeaning(st, c){
  if(!tlMean && !st.m) return `<button type="button" class="tl-see">${esc(t("tl_mean"))}</button>`;
  return `<p class="tl-m" lang="${TL_TAG(c.nat)}" dir="${TL_DIR(c.nat)}">${esc(st.title ? tlIn(tlChapter(c.lv, st.c).t, c.nat) : tlBare(st.l[TL_COL[c.nat]]))}</p>`;
}
/* one line, or every line from now on. Only that part of the balloon changes, and nobody says the line again. */
function tlShowMean(every){
  const P = TLP, st = P.steps && P.steps[P.i];
  if(every){
    tlMean = !tlMean; tlPut(TL_MEAN, tlMean ? "all" : null);
    tlEl.querySelector(".tl-en").setAttribute("aria-pressed", String(tlMean));
    if(P.steps) P.steps.forEach(x => { x.m = false; });
    tlEl.querySelectorAll(".tl-flip").forEach(b => tlFlip(b, tlMean));
    const tip = tlEl.querySelector(".tl-tip"); if(tip) tip.hidden = tlMean;
  } else st.m = true;
  const box = tlEl.querySelector(".tl-mean"); if(!st || !box) return;
  box.innerHTML = tlMeaning(st, P.ctx);
  st.z = 1; tlRoom(st); tlTail();
  P.still = Date.now() + 400;   // the second tap of a double tap lands on the balloon, which would go on to the next line
  if(!every) tlFocus();
}
function tlFlip(b, on){ b.setAttribute("aria-expanded", String(on)); b.querySelector(".tl-m").hidden = !on; }
function tlDraw(){
  const P = TLP, st = P.steps[P.i], c = P.ctx, code = c.code, last = P.i === P.steps.length - 1;
  tlStage(st);
  tlEl.querySelector(".tl-prog i").style.width = Math.round((P.i + 1) / P.steps.length * 100) + "%";
  // the colour of the last answers flows in when the scene opens
  if(P.to != null && P.p !== P.to){ P.p = P.to; const pic = tlEl.querySelector(".tl-art"); if(animOn) setTimeout(() => pic.style.setProperty("--p", P.to), 250); else pic.style.setProperty("--p", P.to); }
  const sky = tlEl.querySelector(".tl-sky"), mine = tlEl.querySelector(".tl-mine"), dir = TL_DIR(code), next = tlEl.querySelector(".tl-next"), you = !st.title && st.l[0] === "you";
  let html = "", waits = false;
  if(st.title){
    const ch = tlChapter(c.lv, st.c), rom = code === "zh" ? ch.t[6] : code === "ar" ? ch.t[7] : "";
    html = `<div class="tl-title"><small>${esc(c.lv)} · ${esc(t("sy_chapter", {n:st.c + 1}))}</small><h2 lang="${TL_TAG(code)}" dir="${dir}">${esc(tlIn(ch.t, code))}</h2>${rom ? `<p class="tl-rom" dir="ltr">${esc(rom)}</p>` : ""}<div class="tl-mean">${tlMeaning(st, c)}</div></div>${st.ago ? `<div class="tl-ago"><b>${esc(t("tl_ago"))}</b><p dir="auto">${esc(tlIn(TALE_AGO[c.lv], uiLangFor(c)))}</p></div>` : ""}`;
  } else {
    const l = st.l, who = l[0], raw = l[TL_COL[code]] || "", w = tlWord(raw), got = !st.ask || st.got, dots = !!who && !raw;
    const rom = l[TL_ROM[code]] || "";
    const show = s => {
      const m = /^(.*?)\[([^\]]+)\](.*)$/s.exec(s); if(!m || !st.ask) return esc(tlBare(s));
      if(got) return esc(m[1]) + `<mark>${esc(m[2])}</mark>` + esc(m[3]);
      // what touches the gap (l'___, ___ ?) stays on its line
      const a = (code === "zh" ? /[“‘（《]$/ : /\S{0,6}$/).exec(m[1]), b = /^\u00a0?[.,!?:;…»”’)。，！？；：、؟،؛]+/.exec(m[3]), pre = a ? a[0] : "", post = b ? b[0] : "";
      return esc(m[1].slice(0, m[1].length - pre.length)) + `<span class="tl-nb">${esc(pre)}<span class="tl-gap" role="img" aria-label="…">${esc(m[2].slice(0, 10))}</span>${esc(post)}</span>` + esc(m[3].slice(post.length));
    };
    html = `<div class="tl-say ${who === "you" ? "you" : who ? "npc" : "nar"}" data-who="${who}">
      ${who ? `<div class="tl-who"><b>${esc(tlName(who, uiLangFor(c)))}</b></div>` : ""}
      ${dots ? `<p class="tl-dots" aria-label="…"><i></i><i></i><i></i></p>` : `<p class="tl-t" lang="${TL_TAG(code)}" dir="${dir}">${show(raw)}</p>${tlTts() && got ? `<button type="button" class="tl-hear"${who ? "" : ` dir="${dir}"`} aria-label="${esc(t("hear"))}">🔊</button>` : ""}
      ${rom ? `<p class="tl-rom" dir="ltr">${show(rom)}</p>` : ""}
      <div class="tl-mean">${tlMeaning(st, c)}</div>`}</div>`;
    if(!got){
      waits = true;
      if(!st.tiles){
        const also = tlAlso(c.lv, st.c, st.b % 7, code), rest = tlWords(c.lv, st.c, code).filter((x, i) => x !== w && !also.includes(i)), roms = TL_ROM[code] ? tlChapter(c.lv, st.c).beats.map(b => { const q = b.o.find(x => tlWord(x[2])); return [tlWord(q[TL_COL[code]]), tlWord(q[TL_ROM[code]])]; }) : [];
        st.tiles = shuffle([w].concat(shuffle(rest).slice(0, 2))).map(x => ({w:x, r:(roms.find(y => y[0] === x) || [])[1] || "", no:false}));
      }
      html += `<div class="tl-ask"><p class="tl-hint">${esc(t(st.miss ? "tl_no" : "tl_pick"))}</p><div class="tl-tiles" dir="${dir}">${st.tiles.map((x, i) => `<button type="button" class="tile" data-tl="${i}" lang="${TL_TAG(code)}"${x.no ? " disabled" : ""}><span>${esc(x.w)}</span>${x.r ? `<small dir="ltr">${esc(x.r)}</small>` : ""}</button>`).join("")}</div></div>`;
    }
  }
  html = `<div class="tl-fit">${html}</div>`;
  sky.innerHTML = you ? "" : html;
  if(you) mine.firstElementChild.innerHTML = html;
  mine.classList.toggle("on", you);
  mine.setAttribute("aria-hidden", String(!you)); mine.inert = !you;
  sky.scrollTop = mine.scrollTop = 0;
  tlRoom(st); tlTail();
  tlEl.querySelector(".tl-dock").hidden = waits;
  tlEl.querySelector(".tl-prev").disabled = P.i === 0;
  next.textContent = last && P.last ? P.last : t("tl_cont");
  tlFocus();
  if(!waits) tlVoice(false);
}
/* the keyboard is on Continue, or on the first word to pick */
function tlFocus(){
  const waits = tlEl.querySelector(".tl-dock").hidden, b = tlEl.querySelector(waits ? ".tl-mine [data-tl]:not([disabled])" : ".tl-next");
  if(b && (!waits || TLP.kb)) try{ b.focus({preventScroll:true}); }catch(e){}
}
/* the interface language decides whose spelling of the names the tag shows; English courses in Spanish say Tomás */
const uiLangFor = c => TL_LANG.includes(UI && UI.code) ? UI.code : c.nat;
/* With very large text a long line can outgrow its place. It is drawn a little smaller, as little as it takes,
   so nothing is cut off and the words to pick from stay on the screen. */
function tlRoom(st){
  const sky = tlEl.querySelector(".tl-sky"), mine = tlEl.querySelector(".tl-mine"), you = mine.classList.contains("on"), box = you ? mine.firstElementChild : sky, fit = box.firstElementChild, mh = getComputedStyle(mine).maxHeight;
  const room = !you ? sky.clientHeight : /px$/.test(mh) ? parseFloat(mh) : tlEl.clientHeight - tlEl.querySelector(".tl-top").offsetHeight;
  for(const z of [1, .92, .85, .78, .72, .66, .6]){ if(z > (st.z || 1)) continue; st.z = z; fit.style.zoom = z === 1 ? "" : z; if(box.scrollHeight <= room + 1) break; }
}
/* the balloon's tail points at whoever is speaking */
function tlTail(){
  const say = tlEl.querySelector(".tl-say.npc"); if(!say) return;
  const g = tlEl.querySelector(`.tl-act[data-who="${say.dataset.who}"] .in`), sky = tlEl.querySelector(".tl-sky"), r = sky.getBoundingClientRect(), a = g && g.getBoundingClientRect(), z = +say.parentNode.style.zoom || 1, pad = parseFloat(getComputedStyle(sky).paddingLeft) || 14;
  if(!a || !r.width) return;
  say.style.setProperty("--tail", Math.max(26, Math.min((r.width - 2 * pad) / z - 26, (a.left + a.width / 2 - r.left - pad) / z)) + "px");
}
function tlVoice(force){
  const P = TLP, st = P && P.steps && P.steps[P.i]; if(!st || !tlTts() || (!tlSay && !force) || (window.__PGM_TEST && !force)) return;
  const c = P.ctx, text = st.title ? tlIn(tlChapter(c.lv, st.c).t, c.code) : tlBare(st.l[TL_COL[c.code]]);
  if(text) tlSpeak(text, c.code, st.title ? "" : st.l[0], c.lv);
}
function tlNext(){
  const P = TLP; if(!P) return;
  if(P.kind !== "scene") return tlFinish();
  const st = P.steps[P.i];
  if(st.ask && !st.got) return;
  try{ Sound.tap(); }catch(e){}
  if(P.i >= P.steps.length - 1) return tlFinish();
  P.i++; tlDraw();
}
function tlPrev(){ const P = TLP; if(P && P.kind === "scene" && P.i > 0){ P.i--; tlDraw(); } }
function tlTile(i){
  const P = TLP, st = P && P.kind === "scene" && P.steps[P.i], x = st && st.tiles && st.tiles[i];
  if(!x || st.got || x.no) return;
  if(x.w === tlWord(st.l[TL_COL[P.ctx.code]])){ st.got = true; try{ Sound.correct(); }catch(e){} tlDraw(); tlEl.querySelector(".tl-mine .tl-say").classList.add("won"); }
  else { x.no = st.miss = true; try{ Sound.wrong(); }catch(e){} tlDraw(); const b = tlEl.querySelector(`[data-tl="${i}"]`); if(b) b.classList.add("shake"); }
}
/* the scene is over (last line or Skip) */
function tlFinish(){
  const P = TLP; if(!P) return;
  TLP = null;
  try{ Narrator.stop(); }catch(e){}
  if(P.mark) P.mark();
  if(P.done) P.done();
}

/* ---------- the page of Olga's book: the stage's rule and its sentences ---------- */
/* look = opened again during a round: the rule and the words only, the sentences are what the rounds ask */
function tlCard(look){
  const s = S.sty, code = LANG_CODE[S.target], nat = LANG_CODE[S.native], list = COURSE[code][s.lv], i = look && S.current && S.current.plan ? S.current.plan.idx : s.idxs[0], l = list[i];
  TLP = {ctx:{code, nat, lv:s.lv, c:s.ch}, kind:"card", done:look ? () => tlBackToGame(false) : () => { S.sty.card = 0; save(); tlBackToGame(true); }};
  tlPage();
  const own = look ? [] : (s.own || []).map(n => l.it[n]).filter(Boolean), dir = TL_DIR(code);
  const line = it => { const x = canon(String(it[1])), show = code === "zh" ? xlSpace(x) : x, rom = TL_ROM[code] ? XL_ROM[xlKey(x)] || "" : ""; return tlLine(show, rom, canon(String(it[0])), code, nat); };
  const words = (l.w || []).map(w => { const x = canon(String(w[0])), rom = TL_ROM[code] ? XL_ROM[xlKey(x)] || "" : ""; return tlLine(code === "zh" ? xlSpace(x) : x, rom, canon(String(w[1])), code, nat, true); }).join("");
  tlEl.innerHTML = tlTop(false) + `<div class="tl-bookwrap"><section class="tl-book" aria-labelledby="tlBookT">
      <div class="tl-perch" dir="ltr">${tlActor("olga", "happy")}</div>
      <p class="tl-from">${esc(t("tl_book"))}</p>
      <h2 id="tlBookT" tabindex="-1">${esc(uiLabel(l.t))}</h2>
      <div class="tl-ruletext">${md(uiLesson(l.b || ""))}</div>
      ${own.length ? `<h3>${esc(t("tl_four"))}</h3><p class="tl-tip"${tlMean ? " hidden" : ""}>${esc(t("tl_tip"))}</p><div class="tl-lines">${own.map(line).join("")}</div>` : ""}
      ${words ? (look ? `<h3>${esc(t("tl_words"))}</h3><div class="tl-lines">${words}</div>` : `<details class="tl-fold"><summary>${esc(t("tl_words"))}</summary><div class="tl-lines">${words}</div></details>`) : ""}
    </section></div>
    <div class="tl-dock"><button type="button" class="primary tl-next">${esc(t(look ? "tl_backQ" : "tl_go"))}</button></div>`;
  try{ tlEl.querySelector(".tl-next").focus({preventScroll:true}); }catch(e){}
}
/* One sentence with its reading: a tap on it shows what it means, 🔊 reads it aloud. A word of a word list (open) always
   has its meaning, because the list is there to look words up; a tap reads it aloud. */
function tlLine(text, rom, mean, code, nat, open){
  const tts = tlTts(), say = `data-tlsay="${esc(text)}" data-tlang="${code}"`, on = open || tlMean;
  const inner = `<b lang="${TL_TAG(code)}" dir="${TL_DIR(code)}">${esc(text)}</b>${rom ? `<span class="tl-rom" dir="ltr">${esc(rom)}</span>` : ""}<span class="tl-m" lang="${TL_TAG(nat)}" dir="${TL_DIR(nat)}"${on ? "" : " hidden"}>${esc(mean)}</span>`;
  if(open) return tts ? `<button type="button" class="tl-line" ${say}><span class="tl-txt">${inner}</span><span class="tl-ic" aria-hidden="true">🔊</span></button>` : `<div class="tl-line"><div class="tl-txt">${inner}</div></div>`;
  return `<div class="tl-line"><button type="button" class="tl-txt tl-flip" aria-expanded="${on}">${inner}</button>${tts ? `<button type="button" class="tl-ic" ${say} aria-label="${esc(t("hear") + ": " + text)}">🔊</button>` : ""}</div>`;
}

/* ---------- in and out of the rounds ---------- */
function tlBackToGame(fresh){
  TLP = null;
  try{ Narrator.stop(); }catch(e){}
  showOnly("game");
  if(!S.current) return;
  renderGame(!!fresh);
  try{ if(fresh && autoRead) Narrator.say(turnLines()); }catch(e){}
}
const tlCtx = st => ({code:LANG_CODE[st.target], nat:LANG_CODE[st.native], lv:st.sty.lv, c:st.sty.ch, won:false});
const tlP = s => Math.min(1, (s.right || 0) / Math.max(1, s.need || 1));
/* play the waiting scene, then go on with whatever comes next */
function tlPlay(x){
  const s = S.sty, end = x.at < 0, p = tlP(s);
  // Continue after a reload starts the scene again, so the answer card before it is done with
  if(S.judgement && !end){ S.judgement = null; save(); }
  tlOpen(tlCtx(S), x.h, {p:end ? Math.max(0, p - 1 / Math.max(1, s.need)) : s.shown == null ? 0 : s.shown, to:p,
    mark:() => { s.sc.shift(); tlMark(S, x.h[x.h.length - 1] + 1); save(); },
    done:() => { if(end){ showOnly("over"); tlOver(true); } else if(s.card && !s.asked) tlCard(false); else tlBackToGame(true); }});
}
/* after every render of the game: the strip, then the scene, the gate or the book page that comes before the question */
function tlGame(fresh){
  const g = $("game"), live = tlLive(S) && S.status === "playing";
  g.classList.toggle("tl-on", live);
  const gate = $("tlGate");
  if(!live){ const x = $("tlStrip"); if(x) x.remove(); if(gate) gate.remove(); return; }
  tlStrip();
  if(!tlEl.hidden || g.hidden) return;
  const x = tlDue(S), s = S.sty;
  if(x && S.judgement){ tlGate(x); return; }
  if(gate) gate.remove();
  if(x) tlPlay(x);
  else if(s.card && !s.asked) tlCard(false);
}
function tlGate(x){
  $("challengeCard").hidden = true;
  mobDock();
  let g = $("tlGate");
  if(!g){
    g = document.createElement("section"); g.id = "tlGate"; g.className = "card";
    g.innerHTML = `<p></p><button type="button" class="primary"></button>`;
    $("challengeCard").before(g);
    g.querySelector("button").addEventListener("click", () => { const y = S && S.sty && tlDue(S); g.remove(); if(y) tlPlay(y); });
  }
  g.querySelector("p").textContent = t("tl_gate"); g.querySelector("button").textContent = t("tl_gateBtn");
  try{ g.querySelector("button").focus({preventScroll:true}); }catch(e){}
}

/* ---------- the strip ---------- */
function tlStrip(){
  const s = S.sty, code = LANG_CODE[S.target], ch = tlChapter(s.lv, s.ch); if(!ch) return;
  let el = $("tlStrip"); const key = code + "|" + s.key + "|" + UI.code, p = tlP(s);
  // who waits at the far end: the friend this part of the story is about; in a finale the Silence is pushed out of the picture
  const beat = tlBeat(s.lv, Math.min(s.ch * 7 + 6, Math.floor(Math.max(0, (s.sc && s.sc[0] ? s.sc[0].h[0] : (s.to || 2) - 1)) / 2))) || ch.beats[0];
  const mates = tlCast(beat.on).filter(a => a.id !== "leo"), mate = s.kind === "c" ? {id:"silence"} : mates.find(a => a.mute) || mates.find(a => a.id !== "silence") || mates[0] || {id:"nia"};
  if(!el){
    el = document.createElement("div"); el.id = "tlStrip"; el.dir = "ltr";
    document.querySelector("#game .hud-in").after(el);
  }
  if(el.dataset.key !== key){
    el.dataset.key = key; delete el.dataset.mate;
    el.innerHTML = tlScene(ch, code, false, TL_BAND) + `<div class="tl-mate"></div><div class="tl-leo"></div>`;
    el.style.setProperty("--p", s.shown || 0);
    void el.offsetWidth;
  }
  if(el.dataset.mate !== mate.id + !!mate.mute){ el.dataset.mate = mate.id + !!mate.mute; const m = el.querySelector(".tl-mate"); m.className = "tl-mate" + (mate.mute ? " mute" : "") + (mate.id === "silence" ? " sil" : ""); m.innerHTML = tlActor(mate.id, mate.mute ? "mute" : mate.id === "silence" ? "angry" : "happy", {flip:true}); }
  const j = S.judgement, mood = !j ? "happy" : j.correct ? "cheer" : "sad";
  const lk = mood + (profile.fun ? (profile.fun.hat || "") + (profile.fun.face || "") : "");
  if(el.dataset.leo !== lk){ el.dataset.leo = lk; el.querySelector(".tl-leo").innerHTML = tlActor("leo", mood); }
  el.style.setProperty("--p", p);
  el.classList.toggle("walk", s.shown != null && s.shown !== p);
  s.shown = p;
  el.setAttribute("role", "img"); el.setAttribute("aria-label", t("tl_strip", {n:s.right || 0, d:s.need || 1}));
  let rule = $("tlRule");
  if(!rule){ rule = document.createElement("button"); rule.id = "tlRule"; rule.type = "button"; rule.addEventListener("click", () => { try{ Sound.tap(); }catch(e){} tlCard(true); }); document.querySelector("#challengeCard .ch-head").append(rule); }
  rule.textContent = "📖 " + t("tl_rule");
  tlFit();
}
/* a keyboard or a small screen needs the room more than the picture does */
function tlFit(){
  const el = $("tlStrip"); if(!el || $("game").hidden) return;
  const hud = document.querySelector("#game .hud-in"), dock = $("ansDock"), h = window.innerHeight || 800;
  const used = (hud ? hud.offsetHeight : 60) + (dock && !dock.hidden && dock.parentNode === $("game") ? dock.offsetHeight : 0), room = h - used;
  el.classList.toggle("low", room < 560 && room >= 400);
  el.classList.toggle("none", room < 400);
  if(typeof mobHud === "function") mobHud();
}
window.addEventListener("resize", () => { try{ tlFit(); const st = !tlEl.hidden && TLP && TLP.steps && TLP.steps[TLP.i]; if(st && tlEl.querySelector(".tl-fit")){ st.z = 1; tlRoom(st); tlTail(); } }catch(e){} });

/* ---------- the end of a stage ---------- */
function tlOver(again){
  const old = $("tlOver");
  if(old){ if(old.contains($("restartBtn"))) $("overRestart").append($("restartBtn")); if($("syNextBtn") && old.contains($("syNextBtn"))) $("overRestart").prepend($("syNextBtn")); old.remove(); }
  const live = tlLive(S) && S.status !== "playing" && tlChapter(S.sty.lv, S.sty.ch), ov = $("over");
  ov.classList.toggle("tl", !!live);
  if(!live) return;
  const s = S.sty, code = LANG_CODE[S.target], nat = LANG_CODE[S.native], ch = tlChapter(s.lv, s.ch), won = S.status === "conquered", fin = s.kind === "c";
  const all = syStages(code, s.lv), mine = all.filter(x => x.ch === s.ch), lvEnd = won && all.every(x => x.done);
  const box = document.createElement("div"); box.id = "tlOver";
  const last = fin && won, cast = !won ? ["leo:sad", "silence"] : last ? ["leo:cheer", ...(s.lv === "B2" && s.ch === TALE.B2.length - 1 ? ["silence:smile", "nia:cheer"] : ["nia:cheer", "pico:cheer"])] : ["leo:cheer"].concat(tlCast((tlBeat(s.lv, Math.max(0, (s.to || 2) / 2 - 1)) || {}).on).filter(a => a.id !== "leo" && a.id !== "silence").slice(0, 2).map(a => a.id + ":cheer"));
  const at = tlPlaces(cast.map(a => ({id:a.split(":")[0]}))), stars = s.stars || 1;
  const title = !won ? t("tl_lost") : lvEnd ? t("tl_lvEnd", {lv:s.lv}) : last ? t("tl_chWin", {n:s.ch + 1}) : t("sy_winT");
  const lines = () => fin ? `<h3>${esc(t("tl_wordsBack"))}</h3><div class="tl-chips" dir="${TL_DIR(code)}">${tlWords(s.lv, s.ch, code).map(w => `<span lang="${TL_TAG(code)}">${esc(w)}</span>`).join("")}</div>`
    : `<h3>${esc(t("tl_sent"))}</h3><div class="tl-lines">${(s.own || []).map(n => COURSE[code][s.lv][s.idxs[0]].it[n]).filter(Boolean).map(it => { const x = canon(String(it[1])); return tlLine(code === "zh" ? xlSpace(x) : x, TL_ROM[code] ? XL_ROM[xlKey(x)] || "" : "", canon(String(it[0])), code, nat); }).join("")}</div>`;
  const j = S.judgement;
  box.innerHTML = `<div class="tl-pic" dir="ltr" style="--p:${won ? 1 : 0}">${tlScene(ch, code, last || mine.every(x => x.done), "0 90 400 350")}<svg class="tl-cast" viewBox="0 90 400 350" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${cast.map((a, i) => { const [id, mood] = a.split(":"); return `<g class="tl-act${id === "silence" ? " sil" : ""}" style="--i:${i}" transform="translate(${at[i][0]} 418) scale(${i && at[i][0] > 210 ? -at[i][1] : at[i][1]} ${at[i][1]})"><g class="in">${TA.actor(id, mood)}</g></g>`; }).join("")}</svg></div>
    <h2 class="display${won ? " win" : ""}">${esc(title)}</h2>
    ${won ? `<p class="tl-stars" aria-label="${stars} / 3">${[1, 2, 3].map(n => `<i class="${n <= stars ? "on" : ""}" style="--i:${n}">★</i>`).join("")}</p>` : `<p class="tl-lostsub">${esc(t("tl_lostSub"))}</p>`}
    <p class="tl-score">${esc(t("tl_stage", {n:s.n, t:uiLabel(s.t)}))} · ${esc(t("tl_score", {r:s.right, a:s.asked}))}</p>
    <div class="tl-dots2" dir="ltr" aria-hidden="true">${mine.map(x => `<i class="${x.done ? "on" : ""}${x.key === s.key ? " me" : ""}${x.kind === "c" ? " fin" : ""}">${x.kind === "c" ? "★" : ""}</i>`).join("")}</div>
    <div class="tl-cta"></div>
    ${won ? lines() : j && j.answer ? `<div class="tl-lines"><div class="tl-line"><div class="tl-txt"><span class="tl-m">${esc(t("answerWas"))}</span><b dir="auto">${esc(j.answer)}</b></div></div></div>` : ""}`;
  ov.prepend(box);
  $("restartBtn").textContent = t(won ? "playAgain" : "tl_retry");
  const go = $("syNextBtn"), slot = box.querySelector(".tl-cta");
  $("restartBtn").className = go ? "ghost" : "primary";
  slot.append(go || $("restartBtn"));
  if(!again && tlDue(S)) return tlPlay(tlDue(S));
  if(tlOwed && won) tlCheer(box, again ? 0 : 250);
  tlOwed = false;
}
/* the reward for a stage: the fanfare, and stars that spark as they land */
function tlCheer(box, wait){
  setTimeout(() => { try{ if(!tlBusy()) Sound.stageClear(); }catch(e){} }, wait);
  box.querySelectorAll(".tl-stars .on").forEach((s, i) => setTimeout(() => { const c = juCenter(s); juBurst(c.x, c.y, 9, ["#F2B01E", "#FFD45C", "#FFFFFF"], 56); }, 380 + i * 160));
}

/* ---------- the menu ---------- */
/* how far a chapter's story has been read, in halves (0…14) */
const tlRead = (code, lv, c) => Math.max(0, Math.min(14, (((profile.sty || {})[code + "|" + lv] || {})["@"] || 0) - c * 14));
function tlMenu(){
  let box = $("syBox");
  if(setup.mode !== 16){ if(box) box.hidden = true; return; }
  if($("clockGroup")) $("clockGroup").hidden = true;
  $("levelNote").textContent = "";
  if(!box){
    box = document.createElement("div"); box.id = "syBox";
    $("levelGroup").appendChild(box);
    box.addEventListener("click", e => { const b = e.target.closest("[data-tlread]"); if(b) tlReadAgain(+b.dataset.tlread); });
  }
  box.hidden = false;
  const code = LANG_CODE[setup.target], lv = setup.level, all = syStages(code, lv), cur = all.find(s => s.cur);
  if(!all.length || !TALE[lv]) return tlDraw1(box, "");
  tlDraw1(box, `<h3 class="tl-season">${esc(tlIn(TALE_SEASON[lv], UI.code))}</h3><ol class="tl-chs">` + TALE[lv].map((ch, c) => {
    const st = all.filter(s => s.ch === c), n = st.filter(s => s.done).length, done = n === st.length, now = cur && cur.ch === c, seen = tlRead(code, lv, c), read = done ? 14 : seen, again = t(seen < read ? "tl_read1" : "tl_read");
    const body = `<span class="tl-thumb${done ? "" : now ? " part" : " gray"}" dir="ltr" style="--p:${st.length ? n / st.length : 0}">${tlScene(ch, code, done, "20 60 360 300", "xMidYMid slice")}</span>
      <span class="tl-cht"><b>${esc(tlIn(ch.t, UI.code))}</b><small>${esc(done ? "★ " + st.reduce((a, s) => a + (s.stars || 1), 0) + " / " + st.length * 3 : t("tl_chOf", {n, d:st.length}))}${now ? ` · ${esc(t("tl_now"))}` : ""}</small></span>`;
    return `<li class="${done ? "done" : now ? "now" : ""}">${read > 1 ? `<button type="button" data-tlread="${c}" aria-label="${esc(tlIn(ch.t, UI.code) + ": " + again)}">${body}<span class="tl-again">${esc(again)}</span></button>` : `<div>${body}</div>`}</li>`;
  }).join("") + `</ol>`);
}
/* the menu is drawn again with every tap: its pictures only when they have changed */
function tlDraw1(el, html){ if(el.tlHtml === html) return; el.tlHtml = html; el.innerHTML = html; }
/* read the scenes of a chapter again, as far as they have been seen; a finished chapter to the end, also when it was
   finished before it had a story. The first time through moves the bookmark, chapter after chapter. */
function tlReadAgain(c){
  const code = LANG_CODE[setup.target], lv = setup.level, done = syStages(code, lv).filter(s => s.ch === c).every(s => s.done), n = done ? 14 : tlRead(code, lv, c), top = window.scrollY || 0;
  try{ Sound.tap(); }catch(e){}
  tlOpen({code, nat:LANG_CODE[setup.native], lv, c, won:false}, Array.from({length:n}, (_, i) => c * 14 + i), {p:1,
    mark:() => { const rec = syRec(code, lv), at = rec["@"] || 0; if(done && at >= c * 14 && at < c * 14 + 14){ rec["@"] = c * 14 + 14; saveProfile(); } },
    done:() => { showMenu(); window.scrollTo(0, top); }});
  TLP.last = t("tl_end");
}
/* the Start card shows where the story is */
goRender = wrap("goRender", "tale", goRender, orig => function(){
  const r = orig.apply(this, arguments), go = $("goCard"); if(!go) return r;
  let pic = $("goScene");
  const run = S && S.status === "playing", on = (run ? S.mode : setup.mode) === 16;
  go.classList.toggle("tl", on);
  if(!on){ if(pic) pic.remove(); return r; }
  const target = run ? S.target : setup.target, code = LANG_CODE[target], sty = run ? S.sty : null, all = syStages(code, run ? S.level : setup.level);
  const sg = sty ? all.find(x => x.key === sty.key) || sty : all.find(x => x.cur) || all.find(x => x.stars < 3) || all[0], ch = sg && tlChapter(sg.lv, sg.ch);
  if(!ch){ if(pic) pic.remove(); return r; }
  if(!pic){ pic = document.createElement("span"); pic.id = "goScene"; pic.dir = "ltr"; go.prepend(pic); }
  const mine = all.filter(x => x.ch === sg.ch), n = mine.filter(x => x.done).length;
  tlDraw1(pic, tlScene(ch, code, n === mine.length, TL_BAND) + `<span class="tl-leo">${tlActor("leo", "happy")}</span>`);
  pic.style.setProperty("--p", Math.min(1, (n + (sty ? tlP(sty) : 0)) / Math.max(1, mine.length)));
  $("goInfo").textContent = `${langLabel(target)} · ${sg.lv} · ${t("sy_chapter", {n:sg.ch + 1})}: ${tlIn(ch.t, UI.code)}`;
  $("goNote").textContent = t("tl_stage", {n:sg.n, t:uiLabel(sg.t)});
  $("goNote").hidden = false;
  go.setAttribute("aria-label", $("goLabel").textContent + ": " + $("goInfo").textContent + ". " + $("goNote").textContent);
  return r;
});

/* ---------- Sandbox: the one place to choose a stage by hand ---------- */
let tlPickLv = "";
function tlPicker(lv){
  const target = setup.target, code = LANG_CODE[target], lvs = levelsFor(16, target);
  tlPickLv = lvs.includes(lv || tlPickLv) ? lv || tlPickLv : lvs.includes(setup.level) ? setup.level : lvs[0];
  const all = syStages(code, tlPickLv);
  const content = `<div class="chips tl-lvs">${lvs.map(x => `<button type="button" class="chip${x === tlPickLv ? " on" : ""}" data-ms="lv" data-lv="${x}" aria-pressed="${x === tlPickLv}">${x}</button>`).join("")}</div>` + (TALE[tlPickLv] || []).map((ch, c) =>
    `<h3 class="tl-pickch">${esc(t("sy_chapter", {n:c + 1}))}: ${esc(tlIn(ch.t, UI.code))}</h3><div class="msStack">${all.filter(s => s.ch === c).map(s => `<button type="button" class="ghost msCard" data-ms="go" data-key="${esc(s.key)}"><span><b>${esc(t("tl_stage", {n:s.n, t:uiLabel(s.t)}))}</b><small>${s.done ? "★".repeat(s.stars || 1) : ""}</small></span></button>`).join("")}</div>`).join("");
  PracticeRoom.show(t("tl_sand"), t("tl_sandN"), content, {
    lv:b => tlPicker(b.dataset.lv),
    go:b => { try{ Sound.tap(); }catch(e){} const key = b.dataset.key, l = tlPickLv; PracticeRoom.close(); syStart({key, lv:l, free:true}); }
  }, null, {ico:"🗺️", name:t("m16n"), color:"#C9B8FF", lv:tlPickLv});
}
document.addEventListener("click", e => { if(e.target.closest && e.target.closest("[data-tlsand]")) tlPicker(); });

/* ---------- taps and keys on the page ---------- */
tlEl.addEventListener("click", e => {
  const b = e.target.closest("button"), P = TLP;
  if(b){
    if(b.classList.contains("tl-x")){ TLP = null; try{ Narrator.stop(); }catch(err){} return showMenu(); }
    if(b.classList.contains("tl-skip")){ try{ Sound.tap(); }catch(err){} return tlFinish(); }
    if(b.classList.contains("tl-next")) return P && P.kind === "scene" ? tlNext() : tlFinish();
    if(b.classList.contains("tl-prev")) return tlPrev();
    if(b.classList.contains("tl-hear")) return tlVoice(true);
    if(b.classList.contains("tl-see") || b.classList.contains("tl-en")){ try{ Sound.tap(); }catch(err){} return tlShowMean(b.classList.contains("tl-en")); }
    if(b.classList.contains("tl-flip")){ try{ Sound.tap(); }catch(err){} return tlFlip(b, b.getAttribute("aria-expanded") !== "true"); }
    if(b.classList.contains("tl-snd")){ tlSay = !tlSay; tlPut(TL_SAY, tlSay ? null : "off"); b.textContent = tlSay ? "🔊" : "🔇"; b.setAttribute("aria-pressed", String(tlSay)); if(tlSay) tlVoice(true); else Narrator.stop(); return; }
    if(b.dataset.tl) return tlTile(+b.dataset.tl);
    if(b.dataset.tlsay) return tlSpeak(b.dataset.tlsay, b.dataset.tlang, "", "A1");
    return;
  }
  if(e.target.closest(".tl-pic,.tl-say") && P && P.kind === "scene" && !(P.still > Date.now())) tlNext();
});
$("over").addEventListener("click", e => {
  const b = e.target.closest("[data-tlsay],.tl-flip"); if(!b) return;
  if(b.dataset.tlsay) return tlSpeak(b.dataset.tlsay, b.dataset.tlang, "", "A1");
  try{ Sound.tap(); }catch(err){} tlFlip(b, b.getAttribute("aria-expanded") !== "true");
});
/* ahead of keyboard.js: Enter / space / → go on, ← back, 1-3 pick a word, Esc leaves */
document.addEventListener("keydown", e => {
  if(e.altKey || e.ctrlKey || e.metaKey || e.isComposing || $("kbHelp")) return;
  if(tlEl.hidden){
    const g = $("tlGate"); if(e.key === "Enter" && g && !$("game").hidden && document.activeElement !== g.lastElementChild && !kbClickable(document.activeElement)){ e.preventDefault(); e.stopImmediatePropagation(); g.lastElementChild.click(); }
    return;
  }
  const act = document.activeElement, own = act && tlEl.contains(act) && act.tagName !== "DIV" && !act.classList.contains("tl-next") && (act.tagName === "BUTTON" || act.tagName === "SUMMARY");
  const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); if(TLP) TLP.kb = true; };
  if(e.key === "Escape"){ stop(); const x = tlEl.querySelector(".tl-x"); if(!x.hidden) x.click(); }
  else if(e.key === "ArrowRight" || ((e.key === "Enter" || e.key === " ") && !own)){ stop(); if(!e.repeat){ if(TLP && TLP.kind === "scene") tlNext(); else if(e.key !== "ArrowRight") tlFinish(); } }
  else if(e.key === "ArrowLeft"){ stop(); tlPrev(); }
  else if(/^[1-3]$/.test(e.key)){ stop(); tlTile(+e.key - 1); }
}, true);

/* ---------- music: one playlist per chapter, in the scenes and in the rounds ---------- */
const TL_MUSIC = {cafe:["cafe", "jazz"], rain:["lofi", "bossa"], market:["latin", "funk"], cross:["bossa", "story"], clock:["noir", "lofi"], train:["jazz", "house"], dining:["noir", "jazz"], village:["story", "bossa"], hotel:["island", "samba"], garden:["lantern", "story"],
  house:["funk", "lofi"], river:["bossa", "lofi"], studio:["synthpop", "lofi"], school:["story", "quest"], theatre:["jazz", "heroes"], news:["noir", "funk"], city:["synthwave", "funk"], hall:["heroes", "synthpop"], museum:["noir", "lantern"], fest:["latin", "samba"]};
for(const k in TL_MUSIC) CHIP_POOLS["tale_" + k] = TL_MUSIC[k];
syncMood = wrap("syncMood", "tale", syncMood, orig => function(){
  const page = !tlEl.hidden, c = page && TLP ? TLP.ctx : tlLive(S) && !$("game").hidden ? {lv:S.sty.lv, c:S.sty.ch} : null, ch = c && tlChapter(c.lv, c.c);
  if(!ch) return orig.apply(this, arguments);
  Music.setMood(!page && S.sty.kind === "c" ? "boss" : "tale_" + ch.place);
});

/* ---------- layers ---------- */
/* The reward comes after the scene, never on top of it. The game sends its sounds, notes and confetti with an answer or
   a second or two later, when somebody may be talking already. They wait, and come with the next page, as far apart as
   they were meant to be; they go through the same door again, so one more scene makes them wait once more. */
const tlLater = [];
let tlSince = 0;         // when the scene came up
const tlBusy = () => !tlEl.hidden && !!TLP, tlHold = f => { tlLater.push([Date.now() - tlSince, f]); };
const tlFlush = () => { if(tlEl.hidden) for(const [ms, f] of tlLater.splice(0)) setTimeout(() => { try{ f(); }catch(e){} }, Math.min(2000, ms)); };
toast = wrap("toast", "tale", toast, orig => function(...a){ if(!tlBusy()) return orig(...a); if(!/^(xp|combo)$/.test(a[1] || "")) tlHold(() => toast(...a)); });
luBanner = wrap("luBanner", "tale", luBanner, orig => function(...a){ if(!tlBusy()) return orig(...a); tlHold(() => luBanner(...a)); });
confetti = wrap("confetti", "tale", confetti, orig => function(...a){ if(!tlBusy()) return orig(...a); tlHold(() => confetti(...a)); });
for(const k of ["levelUp", "badge", "loot"]) Sound[k] = (orig => function(...a){ if(!tlBusy()) return orig(...a); tlHold(() => Sound[k](...a)); })(Sound[k]);
/* the answer that wins a stage only rings: the fanfare belongs to the results page, which may have to wait for a last scene */
let tlOwed = false;
playOutcome = wrap("playOutcome", "tale", playOutcome, orig => function(prevPlan){
  tlOwed = !!(prevPlan && S && S.judgement && S.status === "conquered" && tlLive(S));
  if(!tlOwed) return orig.apply(this, arguments);
  try{ Sound.correct(); }catch(e){}
});
showOnly = wrap("showOnly", "tale", showOnly, orig => function(){ const r = orig.apply(this, arguments); if(tlEl.hidden) setTimeout(tlFlush, 0); return r; });
renderGame = wrap("renderGame", "tale", renderGame, orig => function(fresh){ const r = orig.apply(this, arguments); if(S) tlGame(fresh); return r; });
showOver = wrap("showOver", "tale", showOver, orig => function(){ const r = orig.apply(this, arguments); tlOver(false); return r; });
renderMenu = wrap("renderMenu", "tale", renderMenu, orig => function(){ const r = orig.apply(this, arguments); tlMenu(); tlPaint(); return r; });

/* the switch, in the 🎛️ panel and in More options */
(() => {
  const row = `<label class="srow"><span>📖 <span class="tlSetLbl"></span></span><input type="checkbox" class="tlChk"></label>`;
  $("settingsPanel").insertAdjacentHTML("beforeend", row);
  const om = $("optMore"); if(om){ const d = document.createElement("div"); d.className = "group"; d.innerHTML = row; om.appendChild(d); }
  document.addEventListener("change", e => { if(e.target.classList && e.target.classList.contains("tlChk")){ tlOn = e.target.checked; tlPut(TL_KEY, tlOn ? null : "off"); tlPaint(); if(S && !$("game").hidden) renderGame(false); } });
})();
function tlPaint(){
  document.querySelectorAll(".tlSetLbl").forEach(x => { x.textContent = t("tl_set"); });
  document.querySelectorAll(".tlChk").forEach(x => { x.checked = tlOn; });
}
tlPaint();
if(window.__PGM_TEST) window.__tale = {TALE, TALE_ALSO, TALE_WHO, TALE_SEASON, TALE_AGO, TL_MUSIC, TA, places:Object.keys(TP_ART.PL), talePlace, TP_NIGHT, get P(){ return TLP; }, get later(){ return tlLater.length; }, get mean(){ return tlMean; }, readMean:tlReadMean, tlAlso, tlCut, tlShare, tlDue, tlWords, tlWord, tlBare, tlCast, tlNext, tlPrev, tlTile, tlFinish, tlPicker, tlReadAgain, tlRead, tlOpen, setOn:v => { tlOn = v; tlPaint(); }};
