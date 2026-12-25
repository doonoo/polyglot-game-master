/* ===================== A place for every mode (3.9) =====================
   Emmanuel, right after the new Story Mode: "Okay but also revamp every game mode". What was wrong was the same in all of
   them: one long page (answer card, rule card, question, four folded lists), nothing to look at or to work towards, and
   runs without an end that were lost as soon as another mode started. What the modes share is in this file, what each one
   is about in world_modes.js, the pictures in world_art.js:
     #wdStrip   the mode's place, in the game's top bar. Every right answer adds something to it and Leo goes along.
     a round    ten right answers (S.rd), then the results page with up to three stars, and the next round.
     #wdOk      a right answer is one line, what was said and what it means, and the next question is already there.
     #wdStop    a wrong answer stops: the card that explains it, and Continue. With a clock nothing stops, as before.
     wdBook     something new gets a page of its own before its first question (the page of Olga's book in tale.js).
     #wdOver    the results page, on #over.
     runs       leaving a mode keeps its place: profile.wd.run["<mode>|<course>|<native>|<level>"], taken up by Play.
   Two players take turns in the same places, each with a picture and a lion of their own; what belongs to a run of one
   player (the end of a round, stars, kept runs, news, bosses) is left out there, twoplayer.js says when a game is over.
   Off in tests unless __WD_FORCE.

   WD[mode] = {
     len           right answers in a round (0 = the mode has an end of its own); may be a function of st
     host          who hands over the page of the book and stands on the results page
     teach         true when a new rule or word list gets a page
     box           the part of the picture the strip shows (WA_BAND unless said otherwise)
     key(st)       the strip is drawn anew when this changes
     back, front   (st) => svg: what stands still, behind and in front of Leo
     slots(st)     => [[x, y, k, svg]…]: what the answers fill; one that changed pops
     who(st, m)    => [[id, x, y, k, svg]…]: who moves (k < 0 = facing left); m = Leo's mood
     got(st, …)    what a right answer adds to st.rd.got
     prog(st)      the right end of the top bar; label(st) the strip in words
     over(st, end) => {title, pic, cast, gain, all:[n, d, label], next}: the results page
   } */
Object.assign(I18N.en, {
  wd_of:"{n} of {d}", wd_atk:"{n} right", wd_cont:"Continue", wd_next:"Next round", wd_round:"Round {n} done!", wd_perfect:"Perfect round!", wd_score:"{r} right, {w} missed", wd_score0:"{r} right, nothing missed", wd_look:"Worth another look", wd_words:"Words",
  wd_go:"Start", wd_rule:"Rule", wd_pairs:"All pairs matched", wd_more:"What the card says", wd_lv:"{lv} complete!", wd_again:"Play again", wd_type:"Type it instead", wd_tap:"Use the word tiles"
});
Object.assign(I18N.es, {
  wd_of:"{n} de {d}", wd_atk:"Aciertos: {n}", wd_cont:"Continuar", wd_next:"Siguiente ronda", wd_round:"¡Ronda {n} terminada!", wd_perfect:"¡Ronda perfecta!", wd_score:"{r} bien, {w} mal", wd_score0:"{r} bien, ningún fallo", wd_look:"Para repasar", wd_words:"Palabras",
  wd_go:"Empezar", wd_rule:"Regla", wd_pairs:"Todas las parejas", wd_more:"Qué dice la tarjeta", wd_lv:"¡{lv} completo!", wd_again:"Jugar otra vez", wd_type:"Prefiero escribirlo", wd_tap:"Usar las fichas"
});
const WD = {}, WD_LEN = 10, WD_NS = "http://www.w3.org/2000/svg";
const wdM = m => m === 2 ? 1 : m;
const wdLen = st => { const d = wdDef(st), n = d ? d.len : 0; return typeof n === "function" ? n(st) : n; };
const wdHere = () => !(window.__PGM_TEST && !window.__WD_FORCE);
/* a language named inside a sentence: "en inglés", "en espagnol" */
const wdLang = name => { const l = langLabel(name); return /^(es|fr|pt)$/.test(UI.code) ? l.charAt(0).toLocaleLowerCase(UI.code) + l.slice(1) : l; };
/* Story Mode has pages of its own (tale.js); only a game of two is played in one of these places */
function wdDef(st){ return st ? (st.mode === 16 ? luTP() && WD_TALE : WD[wdM(st.mode)]) || null : null; }
function wdLive(st){ return !!(wdDef(st) && wdHere()); }

/* ---------- what is kept for good ----------
   run   where each mode was left (a snapshot without the question)
   lv    levels finished: "<mode>|<course>|<level>" → how many times
   best  the highest Survivor climb per course
   isl   islands finished, per course */
profile.wd = {};
function wdP(){
  const p = profile.wd;
  for(const k of ["run", "lv", "best", "isl"]) if(!p[k] || typeof p[k] !== "object" || Array.isArray(p[k])) p[k] = {};
  return p;
}

/* ---------- rounds ---------- */
const wdRound = no => ({no, n:0, r:0, w:0, got:[], miss:[], end:null});
function wdRd(st){ return st.rd && Array.isArray(st.rd.got) ? st.rd : (st.rd = wdRound(1)); }
/* the up to ten right answers the picture shows: with Time Attack the round never ends and the picture starts anew */
const wdTen = st => { const rd = wdRd(st), n = rd.r && rd.r % WD_LEN === 0 ? WD_LEN : rd.r % WD_LEN; return n ? rd.got.slice(-n) : []; };
/* a boss is the end of every second round, and of the next one after a lost fight. It needs as many hits as the round
   still has questions (boss.js); st.bossRd = the round it came in last. */
const wdBossDue = st => { const rd = wdRd(st), n = wdLen(st) - rd.r; return !luTP() && !rd.end && n > 1 && n <= bossMax(st) && rd.no - (st.bossRd || 0) >= (st.bossRematch ? 1 : 2); };
const wdStars = rd => rd.w <= 1 ? 3 : rd.w <= 3 ? 2 : 1;
/* The outermost layer: it runs on the preview copy and then on S, with the same outcome both times, so nothing here may
   touch anything but st (the stars, which go to the profile, are for the pass on S only). st.current is still the
   question that was just answered. */
applyResult = wrap("applyResult", "world", applyResult, orig => function(st, correct, plan){
  const d = plan && st.current && wdLive(st) ? wdDef(st) : null;
  if(!d) return orig.apply(this, arguments);
  const rd = wdRd(st), ch = st.current.challenge, lv = st.level, pre = d.pre ? d.pre(st, plan) : null;
  orig.apply(this, arguments);
  rd.n++;
  if(correct){ rd.r++; rd.got.push(d.got ? d.got(st, plan, ch, pre) : 1); if(rd.got.length > 40) rd.got.shift(); } else rd.w++;
  rd.pairs = Array.isArray(ch.pairs) ? ch.pairs : null;
  if(d.after) d.after(st, correct, plan, rd);
  if(st.event) rd.up = lv;                    // the level that is finished now
  const len = wdLen(st);
  if(luTP()) return;
  if(st.status === "playing" && len && st.clock !== "attack" && (rd.r >= len || (st.event && d.ends !== false))){ rd.end = 1; st.bossFight = null; }
  if(st !== S) return;
  const p = wdP();
  if(st.event && len){ const k = [wdM(st.mode), LANG_CODE[st.target], lv].join("|"); p.lv[k] = (p.lv[k] || 0) + 1; }
  if(rd.end || st.status === "conquered") luAward(st, d.stars ? d.stars(st) : wdStars(rd));
});

/* ---------- the strip ---------- */
const wdAt = (x, y, k) => `translate(${x}px,${y}px) scale(${k},${Math.abs(k)})`;
/* player 2 is the same lion in other colours, as in the old arcade games; both wear a scarf in their colour */
const WD_TINT = [{"#5B3FD9":"#2B7FFF", "#4326B8":"#1A5FD0"}, {"#F59E1B":"#EF6079", "#DC7A12":"#CB3F5B", "#FFB938":"#FF8E9F", "#FFD45C":"#FFDF9A", "#F5B935":"#F2BE6A", "#5B3FD9":"#FF4D6D", "#4326B8":"#C92B4B"}];
const wdTint = (svg, i) => svg.replace(/#[0-9A-F]{6}\b/gi, c => WD_TINT[i][c.toUpperCase()] || c);
const wdMine = svg => luTP() ? wdTint(svg, TP.cur) : svg;
const wdLeo = m => wdMine(TA.actor("leo", m));
/* the look of a mode's strip; pop = the slot that the last answer filled */
function wdStrip(){
  const d = wdDef(S), key = [S.mode, LANG_CODE[S.target], d.key ? d.key(S) : "", luTP() ? TP.cur : ""].join("|");
  let el = $("wdStrip");
  if(!el){
    el = document.createElement("div"); el.id = "wdStrip"; el.dir = "ltr"; el.setAttribute("role", "img");
    document.querySelector("#game .hud-in").after(el);
  }
  const first = el.dataset.key !== key;
  if(first){
    el.dataset.key = key; el.className = "wd-m" + wdM(S.mode) + (d.box ? " tall" : "");
    el.innerHTML = `<svg viewBox="${d.box || WA_BAND}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false"><g class="wd-back">${d.back(S)}</g><g class="wd-slots${d.hang ? " hang" : ""}"></g><g class="wd-who"></g><g class="wd-front">${d.front ? d.front(S) : ""}</g><g class="wd-near"></g></svg>`;
  }
  const j = S.judgement, pop = wdSlots(el.querySelector(".wd-slots"), d.slots ? d.slots(S) : [], first);
  wdMove(el, wdCast(d, !j ? "happy" : j.correct ? "cheer" : "sad"), first);
  // nobody keeps their arms up for a whole question
  clearTimeout(wdStrip.calm);
  if(j && j.correct) wdStrip.calm = setTimeout(() => { try{ if(wdLive(S) && $("wdStrip") && S.status === "playing") wdMove($("wdStrip"), wdCast(wdDef(S), "happy")); }catch(e){} }, 2400);
  el.setAttribute("aria-label", d.label(S));
  return pop;
}
/* a boss takes the place of whoever stood at the far end */
function wdCast(d, m){
  const list = d.who(S, m), b = S.current && S.current.plan && S.current.plan.boss && d.boss !== false;
  if(!b) return list;
  const n = (S.bossFight && S.bossFight.n) || 0;
  return list.filter(x => !/mate/.test(x[0])).concat([["+boss" + n, 446, 304, .74, WA.foe(n % 3, S.judgement && S.judgement.correct ? "wow" : "angry")]]);
}
function wdSlots(box, list, first){
  let pop = null;
  while(box.children.length > list.length) box.lastChild.remove();
  while(box.children.length < list.length) box.appendChild(document.createElementNS(WD_NS, "g"));
  list.forEach(([x, y, k, svg], i) => {
    const g = box.children[i], at = `translate(${x} ${y}) scale(${k})`;
    if(g.getAttribute("transform") !== at) g.setAttribute("transform", at);
    if(g.wdSvg === svg) return;
    const had = g.wdSvg !== undefined;
    g.wdSvg = svg;
    g.innerHTML = `<g class="in${!first && had && svg ? " pop" : ""}">${svg}</g>`;
    if(!first && had && svg) pop = g.firstChild;
  });
  return pop;
}
/* who stands in front of the front part (a customer at the counter) has an id that begins with + */
function wdMove(el, list, first){
  wdWho(el.querySelector(".wd-who"), list.filter(x => x[0][0] !== "+"), first);
  wdWho(el.querySelector(".wd-near"), list.filter(x => x[0][0] === "+"), first);
}
function wdWho(box, list, first){
  const have = new Map([...box.children].map(g => [g.dataset.id, g]));
  list.forEach(([id, x, y, k, svg], i) => {
    let g = have.get(id);
    if(!g){
      g = document.createElementNS(WD_NS, "g"); g.dataset.id = id; g.setAttribute("class", "wd-mv" + (first ? "" : " enter")); g.innerHTML = `<g class="in"></g>`;
      g.style.transform = wdAt(x, y, k);
      box.insertBefore(g, box.children[i] || null);
    }
    have.delete(id);
    const at = wdAt(x, y, k);
    if(g.wdAt && g.wdAt !== at){ g.classList.remove("walk"); void g.getBoundingClientRect(); g.classList.add("walk"); }
    g.wdAt = at; g.style.transform = at;
    if(g.wdSvg !== svg){ g.wdSvg = svg; g.firstChild.innerHTML = svg; }
  });
  have.forEach(g => g.remove());
}
/* what has to be in sight to answer: the choices or tiles, and the question itself */
const wdParts = () => [$("tiles"), $("pairs"), $("wdAsk"), $("challengeCard").querySelector(".screen")].filter(e => e && e.offsetHeight);
/* where something starts on the page, whatever its entry animation is doing */
const wdY = e => { let y = 0; for(; e; e = e.offsetParent) y += e.offsetTop; return y; };
/* a keyboard or a small screen needs the room more than the picture does (tale.js does the same for its strip) */
function wdFit(){
  const el = $("wdStrip"), card = $("challengeCard"); if(!el || $("game").hidden) return;
  card.classList.remove("wd-tight"); $("game").classList.remove("wd-short");
  const hud = document.querySelector("#game .hud-in"), dock = $("ansDock"), h = window.innerHeight || 800;
  const head = (hud ? hud.offsetHeight : 60) + (luTP() && $("tpBar") ? $("tpBar").offsetHeight : 0), used = head + (dock && !dock.hidden && dock.parentNode === $("game") ? dock.offsetHeight : 0), room = h - used;
  el.classList.toggle("low", room < 560 && room >= 400);
  el.classList.toggle("none", room < 400);
  document.documentElement.style.setProperty("--wd-hud", head + "px");
  mobHud();
  // the last choice or tile still under the answer bar? First the card gets tighter, then the picture lower and the answer box one line high.
  if(!mobOn() || card.hidden) return;
  const parts = wdParts(), ok = $("wdOk"), top = ok ? ok.offsetHeight + 12 : 0;
  const over = () => Math.max(0, ...parts.map(e => wdY(e) + e.offsetHeight)) - top > h - (dock && !dock.hidden ? dock.offsetHeight : 0) - 4;
  if(over()){ card.classList.add("wd-tight"); if(over() && !el.classList.contains("none")){ el.classList.add("low"); mobHud(); } if(over()) $("game").classList.add("wd-short"); }
  mobRoom();
}
window.addEventListener("resize", () => { try{ wdFit(); }catch(e){} });

/* ---------- the game page ---------- */
/* with a clock only when a page comes next: it would cover the explanation */
const wdStops = () => !!(S.judgement && !S.judgement.correct && S.current && !luTP() && !(S.rd && S.rd.end) && (!mobTimed() || wdFresh()));
/* the rule or the words of this question have not been on a page yet in this run */
function wdFresh(){
  const d = wdDef(S), c = S.current;
  // no pages in Time Attack, only the phrase of an island: nobody can know it before (island.js hides the question until then), and the clock waits
  if(!d.teach || !c || !c.plan || c.plan.boss || c.read || (S.clock === "attack" && S.mode !== 6) || !(c.lesson.body || c.lesson.words.length)) return false;
  return d.teach === true ? !(S.met || []).includes(c.lesson.title) : d.teach(S, c);
}
/* what was missed goes on the results page */
function wdMissed(rd, j){
  if(!j || j.correct || rd.seen === rd.n) return;
  rd.seen = rd.n;
  if(j.answer && j.qgame !== "Match Madness") rd.miss.push({a:j.rw && j.rw.fix ? j.rw.fix : fbRight(j), m:j.mean || j.question || "", al:j.qal || ""});
}
function wdGame(fresh){
  const g = $("game"), two = luTP(), live = wdLive(S) && (S.status === "playing" || two), d = live && wdDef(S);      // of two, one can be out while the other plays on
  g.classList.toggle("wd-on", !!live);
  if(!live){
    if($("wdStrip")) $("submitBtn").textContent = t("submit");
    for(const id of ["wdStrip", "wdStop", "wdHand", "wdOk", "wdRule", "wdAsk", "wdPlay", "wdType"]) if($(id)) $(id).remove();
    $("judgeCard").classList.remove("wd-off"); $("challengeCard").classList.remove("wd-own", "wd-build"); delete $("challengeCard").dataset.wd;
    return;
  }
  const rd = wdRd(S), j = S.judgement;
  wdMissed(rd, j);
  if(d.before) d.before(fresh, j);
  const pop = wdStrip();
  if(d.act) d.act($("wdStrip"), fresh, j);
  if(fresh && j && j.correct && pop) wdSpark(pop);
  wdAsk(d);
  wdPlay();
  wdSwitch();
  if(!d.go || !wdBuilds()) $("submitBtn").textContent = t("submit");
  // how to answer a verb round is said three times, not every time
  if(S.current && (S.stats.answered > 2 || S.current.challenge.opts)) for(const k in GMT) if(GMT[k].cHow && $("chTask").textContent.includes(GMT[k].cHow)) $("chTask").textContent = $("chTask").textContent.replace(GMT[k].cHow, "").trim();
  // "type the correct form" when there are forms to pick from
  if(S.current && S.current.challenge.opts && S.current.challenge.game === "Slip Fixer") $("chTask").textContent = $("chTask").textContent.replace(/([.。؟!])\s*[^.。؟!]+[.。؟!]\s*$/, "$1");
  const wait = two && (TP.inTurn || TP.phase !== "play"), stop = wdStops();
  if(stop || wait) $("challengeCard").hidden = true;
  if(j) wdCard(j);
  wdOkLine(!!(j && j.correct && !rd.end && !two));
  wdStopBar(stop);
  if(two) wdTwo(wait);
  wdRuleBtn(d);
  mobDock();
  wdFit();
  if(!tlEl.hidden || g.hidden) return;
  if(wait) return window.scrollTo(0, 0);
  if(rd.end) return wdOver();
  if(stop){ if(fresh){ window.scrollTo(0, 0); wdFocus($("wdStop").firstChild); } return; }
  if(wdFresh()) return fresh && j && j.correct && !window.__PGM_TEST ? wdPause() : wdBook(false);
  if(fresh) wdTop();
}
/* two players: the score in one line under the top bar, and after an answer the button that hands over where Continue is */
function wdTwo(wait){
  const nb = $("tpNext"); let dock = $("wdHand");
  document.querySelector("#game .hud-in").after($("tpBar"));
  $("judgeCard").classList.remove("jmini");
  if(!wait || !nb){ if(dock) dock.remove(); return; }
  if(!dock){ dock = document.createElement("div"); dock.id = "wdHand"; $("feed").after(dock); }
  dock.append(nb);
}
/* a new page after a right answer: the picture first, then the page */
let wdPauseT = 0;
function wdPause(){
  const at = S.current;
  $("challengeCard").hidden = true; mobDock(); window.scrollTo(0, 0);
  clearTimeout(wdPauseT);
  wdPauseT = setTimeout(() => { if(S && S.current === at && !$("game").hidden && tlEl.hidden) wdBook(false); }, animOn && !matchMedia("(prefers-reduced-motion:reduce)").matches ? 1100 : 500);
}
/* a new question starts at the top of the page when it fits there, else right under the picture. With the keyboard open
   there may not be room for the whole card: then the sentence you answer sits just above the answer bar. */
function wdTop(){
  const card = $("challengeCard"), dock = $("ansDock"), parts = card.hidden ? [] : wdParts(); let y = 0;
  if(parts.length){
    const hud = document.querySelector("#game .hud").offsetHeight, bar = mobOn(), end = window.innerHeight - (bar && dock && !dock.hidden ? dock.offsetHeight : 0);
    const low = Math.max(...parts.concat(bar || !dock ? [] : dock).map(e => wdY(e) + e.offsetHeight)) - end;      // on a wide screen the buttons are part of the card
    if(low > 0) y = wdY(card) - hud - 10;
    if(bar && low > y && $("answer").offsetHeight) y = Math.min(low + 8, wdY(parts[parts.length - 1]) - hud - 6);
  }
  window.scrollTo(0, y);
}
function wdFocus(b){ try{ b.focus({preventScroll:true}); }catch(e){} }
/* sparks where the answer went */
function wdSpark(el){
  if(!juOn()) return;
  requestAnimationFrame(() => { const r = el.getBoundingClientRect(); if(r.width && !$("game").hidden) juBurst(r.left + r.width / 2, r.top + r.height / 2, 9, ["#F2B01E", "#FFD45C", "#FFFFFF", "#4FD195"], 42); });
}

/* the answer card at one look: the right answer with what was missing marked, what it means, what you said, and one reason.
   feedback.js has worked all of it out; it used to say the answer three times. */
function wdCard(j){
  const jc = $("judgeCard"), box = jc.querySelector(".ans"), code = j.qal || LANG_CODE[S.target]; if(!box || box.classList.contains("wd-card")) return;
  const mean = jc.querySelector(".fbmean"), btns = [...box.querySelectorAll("button")], fb = jc.querySelector(".fb"), text = s => code === "zh" ? xlSpace(String(s)) : String(s);
  box.classList.add("wd-card");
  if(j.rw && (j.rw.fix || Array.isArray(j.rw.rows))){      // the judging games have rows of their own
    if(mean && fbNorm(box.textContent).includes(fbNorm(mean.querySelector("span").textContent))) mean.remove();
    return;
  }
  const pairs = j.qgame === "Match Madness" && S.rd.pairs, yours = j.gaveUp || !j.yours || pairs ? "" : fbFill(j), al = yours && !j.correct ? fbAlign(yours, fbRight(j)) : null, meaning = mean ? mean.querySelector("span").textContent : "";
  const marks = list => text(list.map(x => x.c === "ok" ? esc(x.w) : `<span class="dx dx-${x.c}">${esc(x.w)}</span>`).join(" "));
  // the marks show what was swapped, missing or too much; a note is for what they can't show
  const plain = ["fbSwap", "fbMissing", "fbExtra"].map(k => t(k, {y:"\u0001", b:"\u0001", w:"\u0001"}).split("\u0001")[0]).filter(Boolean);
  const notes = [...box.querySelectorAll(".fbnotes:not(.fbtips) li")].map(x => x.textContent).filter(x => !plain.some(p => x.startsWith(p))), tips = [...box.querySelectorAll(".fbtips li")].map(x => x.textContent);
  // "compré · comprar · preterite" is in the meaning line of a verb round
  const heard = l => { const p = l.replace(/\*\*/g, "").split(" · "); return p.length > 1 && meaning && p.every(x => fbNorm(meaning + j.answer).includes(fbNorm(x))); };
  const rule = String(uiFeedback(j.feedback) || "").split("\n").slice(1).filter(l => !heard(l)).join("\n").trim(), note = j.correct && /\*\*/.test(j.feedback) ? md(uiFeedback(j.feedback)) : "";
  // "el azúcar = sugar" is what the two lines above it already say
  const said = [al ? al.ba.map(x => x.w).join(" ") : fbRight(j) || "", meaning].map(fbNorm), again = x => { const d = document.createElement("i"); d.innerHTML = x; const two = d.textContent.split(" = ").map(fbNorm); return two.length === 2 && said.every(s => two.includes(s)); };
  const why = [...notes.map(esc), rule ? md(rule) : tips.length ? esc(tips[0]) : "", note].filter(x => x && !again(x)), rom = TL_ROM[code] ? XL_ROM[xlKey(j.answer || "")] || "" : "";
  box.innerHTML = pairs ? `<ul class="wd-pairs">${pairs.map(p => `<li><b dir="auto">${esc(text(p[0]))}</b> <span dir="auto">${esc(text(p[1]))}</span></li>`).join("")}</ul>` :
    `<p class="wd-right" dir="auto">${al ? marks(al.ba) : esc(text(fbRight(j)))}</p>${rom ? `<p class="wd-rom" dir="ltr">${esc(rom)}</p>` : ""}${mean ? `<p class="wd-mean" dir="auto"><i aria-hidden="true">💬</i> ${mean.querySelector("span").innerHTML}</p>` : ""}
    ${yours && (!j.correct || fbNorm(yours) !== fbNorm(fbRight(j))) ? `<p class="wd-yours"><b>${esc(t("you"))}</b> <span dir="auto">${al ? marks(al.ya) : esc(text(yours))}</span></p>` : ""}
    ${why.map(x => `<div class="wd-why">${x}</div>`).join("")}`;
  if(btns.length){ const row = document.createElement("div"); row.className = "wd-btns"; row.append(...btns); box.append(row); }
  if(mean) mean.remove(); if(fb) fb.hidden = true;
}
/* what was said and what it means */
function wdSaid(j){
  const code = LANG_CODE[S.target], sp = s => code === "zh" ? xlSpace(String(s)) : String(s), fix = j.rw && (j.rw.fix || (Array.isArray(j.rw.rows) && (j.rw.rows.find(r => /^✏️/.test(r[0])) || [])[1]));
  const said = j.qgame === "Match Madness" ? t("wd_pairs") : sp(fix || fbRight(j)), mean = fbMeanText(j), note = /\*\*/.test(j.feedback) || j.alt ? md(uiFeedback(j.feedback)) : "";
  return `<i aria-hidden="true">✓</i><span><b><bdi>${esc(said)}</bdi></b>${mean && fbNorm(mean) !== fbNorm(said) ? `<small><bdi>${esc(mean)}</bdi></small>` : ""}${note ? `<small class="note">${note}</small>` : ""}</span>`;
}
/* a right answer: one line. A tap opens the whole card (tips, listen, the lesson's own way to say it). */
let wdOpen = false;
function wdOkLine(on){
  let b = $("wdOk"); const jc = $("judgeCard"), j = S.judgement;
  if(!on){ if(b) b.remove(); jc.classList.remove("wd-off"); wdOpen = false; return; }
  if(!b){
    b = document.createElement("button"); b.id = "wdOk"; b.type = "button"; b.className = "wd-ok"; b.title = t("wd_more");
    b.addEventListener("click", () => { wdOpen = !wdOpen; try{ Sound.tap(); }catch(e){} wdOkLine(true); });
    jc.before(b);
  }
  const id = String(S.stats.answered); if(b.dataset.id !== id){ b.dataset.id = id; wdOpen = false; }
  b.innerHTML = wdSaid(j) + `<em aria-hidden="true">${wdOpen ? "▴" : "▾"}</em>`;
  b.setAttribute("aria-expanded", String(wdOpen));
  jc.classList.toggle("wd-off", !wdOpen);
  jc.classList.remove("jmini");
}
/* a wrong answer: the explanation, and nothing else until Continue */
function wdStopBar(on){
  let bar = $("wdStop");
  if(!on){ if(bar) bar.remove(); return; }
  if(!bar){
    bar = document.createElement("div"); bar.id = "wdStop"; bar.innerHTML = `<button type="button" class="primary"></button>`;
    $("feed").after(bar);
    bar.dataset.at = Date.now();
    bar.firstChild.addEventListener("click", () => {
      if(Date.now() - bar.dataset.at < 350 && !window.__PGM_TEST) return;   // the second half of a double tap, or a held Enter
      try{ Sound.tap(); Narrator.stop(); }catch(e){}
      wdGoOn();
    });
  }
  bar.firstChild.textContent = t("wd_cont");
  $("judgeCard").classList.remove("jmini");
}
function wdGoOn(){
  S.judgement = null; save(); renderGame(true);
  try{ if(autoRead && tlEl.hidden && $("over").hidden) Narrator.say(turnLines()); }catch(e){}
}
/* 📖 in the question's head opens the page again */
function wdRuleBtn(d){
  let b = $("wdRule"); const c = S.current, on = !!(d.teach && c && c.plan && !c.plan.boss && (d.has ? d.has(S, c) : c.lesson.body || c.lesson.words.length));
  if(!on){ if(b) b.remove(); return; }
  if(!b){ b = document.createElement("button"); b.id = "wdRule"; b.type = "button"; b.addEventListener("click", () => { try{ Sound.tap(); }catch(e){} wdBook(true); }); document.querySelector("#challengeCard .ch-head").append(b); }
  b.textContent = "📖 " + t(d.look || "wd_rule");
}
/* the part of the question card that belongs to the mode: a clock face, a departure board, two signs… */
function wdAsk(d){
  const card = $("challengeCard"), ask = S.current && !$("lisBox") && d.ask ? d.ask(S, S.current.challenge) : null, [html, own] = ask || ["", false];   // own: it says what the plain question says, so that is hidden
  card.dataset.wd = wdM(S.mode); card.dataset.game = S.current ? S.current.challenge.game : "";
  let box = $("wdAsk");
  card.classList.toggle("wd-own", !!own);
  if(!html){ if(box) box.remove(); return; }
  if(!box){ box = document.createElement("div"); box.id = "wdAsk"; (d.first ? $("chTask") : card.querySelector(".screen")).before(box); }
  if(box.wdHtml !== html){ box.wdHtml = html; box.innerHTML = html; box.classList.remove("new"); void box.offsetWidth; box.classList.add("new"); }
}

/* tiles that make a sentence or a word go into a row of their own instead of the text box: one place for every tile, and
   a tap on a placed one takes it back. A Mandarin or Arabic sentence that could also be typed starts with its tiles too;
   whoever has the keyboard for it switches to the box, and that is remembered. */
let wdTypes = localStorage.getItem("pgm-wd-type") === "1";
const wdEither = ch => !!(ch && $("tiles").dataset.mode === "words" && !(ch.game === "Syntax Scramble" || ch.card || ch.dvar === "tiles") && (ch.al === "zh" || ch.al === "ar"));
function wdBuilds(){
  const ch = S && S.current && S.current.challenge, box = $("tiles");
  return !!(ch && wdLive(S) && !box.hidden && /^(words|letters)$/.test(box.dataset.mode) && (ch.game === "Syntax Scramble" || ch.card || ch.dvar === "tiles" || (wdEither(ch) && !wdTypes)));
}
function wdSwitch(){
  let b = $("wdType"); const on = wdLive(S) && !$("tiles").hidden && wdEither(S.current && S.current.challenge);
  if(!on){ if(b) b.remove(); return; }
  if(!b){
    b = document.createElement("button"); b.id = "wdType"; b.type = "button"; $("tiles").after(b);
    b.addEventListener("click", () => {
      try{ Sound.tap(); }catch(e){}
      wdTypes = !wdTypes; try{ localStorage.setItem("pgm-wd-type", wdTypes ? "1" : "0"); }catch(e){}
      picked = []; $("answer").value = ""; renderGame(false);
      if(wdTypes) $("answer").focus({preventScroll:true});
    });
  }
  b.textContent = t(wdTypes ? "wd_tap" : "wd_type");
}
function wdPlay(){
  let row = $("wdPlay"); const on = wdBuilds(), card = $("challengeCard");
  card.classList.toggle("wd-build", on);
  if(!on){ if(row) row.remove(); return; }
  if(!row){
    row = document.createElement("div"); row.id = "wdPlay"; row.setAttribute("aria-live", "polite"); $("tiles").before(row);
    row.addEventListener("click", e => { const b = e.target.closest("[data-wp]"); if(!b) return; try{ Sound.untile(); }catch(err){} picked.splice(+b.dataset.wp, 1); wdPut(); });
  }
  wdPut();
}
function wdPut(){
  const row = $("wdPlay"), ch = S.current.challenge, box = $("tiles"), all = [...box.querySelectorAll(".tile[data-i]")], letters = box.dataset.mode === "letters";
  const n = ch.card ? ch.card.n : ch.dvar === "tiles" || wdEither(ch) ? canon(ch.acc[0]).split(" ").filter(Boolean).length : all.length;
  row.dir = box.dir || "ltr"; row.className = letters ? "letters" : n > 5 ? "many" : ""; row.style.setProperty("--n", n);
  $("challengeCard").classList.toggle("wd-many", all.length > 8);
  row.innerHTML = picked.map((i, k) => `<button type="button" class="tile" data-wp="${k}"${all[i].dataset.r ? ` data-r="${esc(all[i].dataset.r)}"` : ""}>${esc(all[i].textContent)}</button>`).join("") + "<i></i>".repeat(Math.max(0, n - picked.length));
  all.forEach(x => x.classList.toggle("used", picked.includes(+x.dataset.i)));
  $("answer").value = picked.map(i => all[i].textContent).join(letters ? "" : " ");
  const d = wdDef(S), b = $("submitBtn");
  if(d.pow) for(const box of [row, $("tiles")]) box.style.setProperty("--pw", `"${Math.round(d.pow(S))}"`);
  if(d.go) b.textContent = picked.length ? d.go(S, picked.length) : t("submit");
  b.classList.toggle("wd-ready", picked.length >= n);
}
$("tiles").addEventListener("click", () => { if($("wdPlay") && wdBuilds()) wdPut(); });
document.addEventListener("keydown", e => {
  if(e.key !== "Backspace" || e.defaultPrevented || !$("wdPlay") || $("game").hidden || !picked.length || kbTyping(document.activeElement) && document.activeElement.offsetParent) return;
  e.preventDefault(); picked.pop(); wdPut();
});

/* ---------- a page for what is new ---------- */
const wdRom = (w, code) => TL_ROM[code] ? XL_ROM[xlKey(first(String(w)))] || XL_ROM[xlKey(canon(String(w)))] || "" : "";
function wdBook(look){
  const c = S.current, d = wdDef(S), code = LANG_CODE[S.target], nat = LANG_CODE[S.native], l = c.lesson, host = (typeof d.host === "function" ? d.host(S) : d.host) || "olga", rd = wdRd(S);
  TLP = {ctx:{code, nat, lv:S.level}, kind:"card", done:() => {
    if(!look){ c.read = true; c.studied = true; S.met = (S.met || []).filter(x => x !== l.title).concat(l.title).slice(-60); S.judgement = null; save(); }
    tlBackToGame(!look);
  }};
  tlPage();
  // of two players: whose page this is, and nobody leaves the game from here
  const two = luTP(), top = two ? tlTop(false).replace('class="tl-x"', 'class="tl-x" hidden').replace('<div class="tl-prog"', `<b class="wd-tpn">${esc(TP.names[TP.cur])}</b><div class="tl-prog"`) : tlTop(false);
  const sc = !look && d.scene && d.scene(S, c);
  if(sc){       // a place to go to: the picture, and what this is about
    tlEl.innerHTML = top + `<div class="tl-pic" dir="ltr">${wdPic(sc.pic, sc.cast, "", "0 -90 400 530")}</div>
      <div class="wd-scene">${S.judgement && S.judgement.correct ? `<p class="wd-ok">${wdSaid(S.judgement)}</p>` : ""}<h2 id="tlBookT" tabindex="-1">${esc(sc.title)}</h2>${sc.note ? `<p>${esc(sc.note)}</p>` : ""}</div>
      <div class="tl-dock"><button type="button" class="primary tl-next">${esc(t("wd_go"))}</button></div>`;
    tlEl.querySelector(".tl-en").hidden = true;
    return wdFocus(tlEl.querySelector(".tl-next"));
  }
  const words = l.words.map(w => { const x = first(String(w.w)); return tlLine(code === "zh" ? xlSpace(x) : x, wdRom(w.w, code), first(String(w.m)), code, nat, true); }).join("");
  const page = d.page ? d.page(S, c) || {} : {}, title = page.title || uiLabel(l.title), body = page.body == null ? md(uiLesson(l.body || "")) : page.body, j = S.judgement;
  const list = page.words == null ? words && `<div class="tl-lines">${words}</div>` : page.words;
  tlEl.innerHTML = top + `<div class="tl-bookwrap wd-book wd-m${wdM(S.mode)}${!look && j && j.correct ? " said" : ""}">${!look && j && j.correct ? `<div class="wd-said"><p class="wd-ok">${wdSaid(j)}</p></div>` : ""}<section class="tl-book"${title.trim() ? ' aria-labelledby="tlBookT"' : ""}>
      <div class="tl-perch" dir="ltr">${tlActor(host, "happy")}</div>
      ${title.trim() ? `<h2 id="tlBookT" tabindex="-1">${esc(title)}</h2>` : ""}${page.extra || ""}
      ${body ? `<div class="tl-ruletext">${body}</div>` : ""}
      ${list || ""}
    </section></div>
    <div class="tl-dock"><button type="button" class="primary tl-next">${esc(look ? t("tl_backQ") : page.go || t("wd_go"))}</button></div>`;
  // the round goes on behind the page: its bar is in the place of the story's
  const bar = tlEl.querySelector(".tl-prog"), en = tlEl.querySelector(".tl-en"); en.hidden = !tlEl.querySelector(".tl-flip");
  const [n, len] = two ? [TP.turns[TP.cur], TP.rounds] : [rd.r, wdLen(S)];
  if(len && len < Infinity){ bar.hidden = false; bar.firstChild.style.width = Math.round(n / len * 100) + "%"; }
  wdFocus(tlEl.querySelector(".tl-next"));
}

/* ---------- the results page ---------- */
const wdPic = (svg, cast, front, box) => {
  const at = tlPlaces(cast.map(a => ({id:a.split(":")[0]})));
  return `<svg class="tl-cast" viewBox="${box || WA_FULL}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${svg}${cast.map((a, i) => { const [id, mood] = a.split(":"); return `<g class="tl-act" style="--i:${i}" transform="translate(${at[i][0]} 418) scale(${i && at[i][0] > 210 ? -at[i][1] : at[i][1]} ${at[i][1]})"><g class="in">${id === "leo" ? wdLeo(mood || "happy") : TA.actor(id, mood || "happy")}</g></g>`; }).join("")}${front || ""}</svg>`;
};
function wdOver(again){
  const d = wdDef(S), rd = wdRd(S), end = S.status !== "playing", late = end && !!S.timeUp, ov = $("over");
  if(!end) showOnly("over");
  wdOverOff();
  ov.classList.add("wd"); ov.classList.toggle("wd-round", !end);
  const v = d.over(S, end), lost = end && S.status !== "conquered", stars = lost ? 0 : d.stars ? d.stars(S) : wdStars(rd);
  if(late) Object.assign(v, {title:t("atkOverT"), sub:esc(atkBestText())});      // the time ran out: nothing is finished and nobody lost
  wdMissed(rd, S.judgement);      // the miss that ended the run never came to the game page
  const code = LANG_CODE[S.target], nat = LANG_CODE[S.native], miss = [], seen = new Set();
  for(const m of rd.miss.slice().reverse()) if(!seen.has(m.a) && miss.length < 6){ seen.add(m.a); miss.push(m); }
  const line = m => { const own = m.al === nat && m.al !== code, a = own ? m.m : m.a, b = own ? m.a : m.m, x = code === "zh" ? xlSpace(a) : a; return tlLine(x, TL_ROM[code] ? XL_ROM[xlKey(a)] || "" : "", b, code, nat); };
  const box = document.createElement("div"); box.id = "wdOver";
  box.innerHTML = `<div class="tl-pic" dir="ltr">${wdPic(v.pic, v.cast, v.front)}</div>
    <h2 class="display${lost ? "" : " win"}" tabindex="-1">${esc(v.title || t(rd.w ? "wd_round" : "wd_perfect", {n:rd.no}))}</h2>
    ${stars ? `<p class="tl-stars" aria-label="${stars} / 3">${[1, 2, 3].map(n => `<i class="${n <= stars ? "on" : ""}" style="--i:${n}">★</i>`).join("")}</p>` : ""}
    ${v.sub ? `<p class="wd-sub">${v.sub}</p>` : ""}
    <p class="tl-score">${esc([v.gain, late || v.score === undefined ? t(rd.w ? "wd_score" : "wd_score0", {r:rd.r, w:rd.w}) : "", v.score].filter(Boolean).join(" · "))}</p>
    ${v.all ? `<div class="wd-all"><div class="bar"><i style="width:${Math.round(100 * v.all[0] / Math.max(1, v.all[1]))}%"></i></div><small>${esc(v.all[2])}</small></div>` : ""}
    <div class="tl-cta">${end ? "" : `<button type="button" class="primary" id="wdNext">${esc(v.next || t("wd_next"))}</button>`}</div>
    <ul id="wdNews" hidden></ul>
    ${v.extra || ""}
    ${miss.length ? `<h3>${esc(t("wd_look"))}</h3><p class="tl-tip"${tlMean ? " hidden" : ""}>${esc(t("tl_tip"))}</p><div class="tl-lines">${miss.map(line).join("")}</div>` : ""}`;
  ov.prepend(box);
  if(end){ $("restartBtn").textContent = v.next || t("wd_again"); box.querySelector(".tl-cta").append(...(v.btn ? [v.btn] : [$("restartBtn")])); }
  wdNewsDraw(0);
  window.scrollTo(0, 0);
  if(again) return;
  wdFocus(box.querySelector(".tl-cta button"));
  if(stars) tlCheer(box, 300);
  if(!lost && !end && (S.event || !rd.w)) try{ confetti(S.event ? 140 : 60); }catch(e){}
}
/* the old end page gets its button back before anybody else draws on it */
function wdOverOff(){
  const old = $("wdOver"), ov = $("over");
  if(old){ for(const id of ["restartBtn", "sailBtn"]) if(old.contains($(id))) (id === "sailBtn" ? $("overIsland") : $("overRestart")).prepend($(id)); old.remove(); }
  ov.classList.remove("wd", "wd-round");
}
/* on to the next round. quiet: the player went to the menu instead, so the round is ready when they come back */
function wdNext(quiet){
  const d = wdDef(S), rd = wdRd(S);
  if(d.next) d.next(S, rd);
  S.rd = wdRound(rd.no + 1); S.event = null; S.judgement = null; wdNews = [];
  save();
  if(quiet) return;
  showOnly("game"); renderGame(true);
  try{ if(autoRead && tlEl.hidden && $("over").hidden) Narrator.say(turnLines()); }catch(e){}
}
$("over").addEventListener("click", e => { if(e.target.closest && e.target.closest("#wdNext")){ try{ Sound.start(); }catch(err){} wdNext(); } });
/* Enter goes on from the answer card and from the results page, wherever the focus is */
document.addEventListener("keydown", e => {
  if(e.key !== "Enter" || e.altKey || e.ctrlKey || e.metaKey || e.isComposing || $("kbHelp") || kbClickable(document.activeElement) || kbTyping(document.activeElement)) return;
  const b = !$("game").hidden && $("wdStop") ? $("wdStop").firstChild : !$("over").hidden && $("wdOver") ? $("wdOver").querySelector(".tl-cta button") : null;
  if(b){ e.preventDefault(); e.stopImmediatePropagation(); if(!e.repeat) b.click(); }
}, true);

/* ---------- every mode keeps its place ----------
   A snapshot, not the whole run: the finished lessons by name (an update may add lessons), the review queue, the words, the
   round and the score. The question is not in it; coming back starts with a new one. In the profile, so a backup takes it along. */
const WD_KEEP = new Set([1, 3, 4, 5, 6, 7, 8, 10, 11, 12]), WD_SUB = {10:"gym", 11:"card", 12:"dlg"};      // the last three keep their state in a part of their own
const wdKey = (mode, target, native, level, isl) => [wdM(mode), LANG_CODE[target], LANG_CODE[native], mode === 6 ? isl : mode === 3 || mode === 10 ? "" : level].join("|");      // Survivor and the gym have one run for all levels
const wdKeyOf = st => wdKey(st.mode, st.target, st.native, st.level, st.islandId);
const wdKeeps = st => !!(st && WD_KEEP.has(wdM(st.mode)) && st.status === "playing" && st.clock !== "attack" && st.stats && st.stats.answered > 0);
let wdDrop = false;      // Start over: the run on screen is not worth keeping
function wdStash(st){
  if(!wdKeeps(st) || luTP() || !wdHere()) return;
  const o = {t:Date.now(), xp:st.xp || 0, stats:clone(st.stats), srs:st.srs.map(x => [x.k, x.type, x.m || "", x.c || 0]), cy:st.cycles || 0, no:st.rd ? st.rd.no : 1, met:(st.met || []).slice(-60), lu:st.lu ? st.lu.stars || 0 : 0, lb:st.lbId || ""};
  if(st.rd && !st.rd.end) o.rd = {no:st.rd.no, n:st.rd.n, r:st.rd.r, w:st.rd.w, got:st.rd.got.slice(-WD_LEN), miss:st.rd.miss.slice(-12), seen:st.rd.n};
  if(st.mode === 3){ o.lv = st.level; o.hp = st.hp; }
  if(st.syllabus) o.done = st.syllabus.filter((_, i) => st.done[i]);
  if(st.hit && st.syllabus) o.hit = st.syllabus.map((k, i) => [k, st.hit[i]]).filter((x, i) => x[1] != null && !st.done[i]);
  if(st.cefr) o.cefr = 1;
  if(st.bossRd){ o.boss = st.bossRd; o.back = st.bossRematch ? 1 : 0; }
  const sub = WD_SUB[st.mode]; if(sub){ o[sub] = clone(st[sub]); o.hp = st.hp; delete o.done; }
  if(st.mode === 5){ o.vc = st.vocabCleared; o.seen = (st.seenW || []).slice(-400); o.won = st.won || []; }
  const run = wdP().run, keys = Object.keys(run);
  run[wdKeyOf(st)] = o;
  if(keys.length > 60) keys.sort((a, b) => run[a].t - run[b].t).slice(0, keys.length - 60).forEach(k => { delete run[k]; });
  try{ saveProfile(); }catch(e){}
}
function wdWake(st, o){
  st.xp = +o.xp || 0; st.cycles = +o.cy || 0; st.met = Array.isArray(o.met) ? o.met : [];
  if(o.stats && typeof o.stats === "object") st.stats = Object.assign(st.stats, clone(o.stats), {streak:0});
  st.srs = (Array.isArray(o.srs) ? o.srs : []).map(([k, type, m, c]) => ({k:String(k), type, m, c:+c || 0}));
  st.lu = {stars:+o.lu || 0, got:[], ev:null, n:0};
  st.rd = wdRound(+o.no || 1);
  if(o.rd && Array.isArray(o.rd.got) && Array.isArray(o.rd.miss)) Object.assign(st.rd, clone(o.rd));
  if(o.lb) st.lbId = String(o.lb);      // one run, one row on the scoreboard
  if(st.mode === 3){ if(hasLevel(3, st.target, o.lv)) st.level = o.lv; if(+o.hp > 0) st.hp = +o.hp; }
  if(o.cefr) st.cefr = 1;
  if(+o.boss){ st.bossRd = +o.boss; st.bossRematch = o.back ? 1 : 0; }
  const sub = WD_SUB[st.mode];
  if(sub){ if(o[sub]) st[sub] = clone(o[sub]); if(+o.hp > 0) st.hp = +o.hp; if(st.gym && st.gym.picks.length) st.level = st.gym.picks[0].lv; return st; }
  if(st.mode === 5){ st.vocabCleared = +o.vc || 0; st.seenW = o.seen || []; st.won = o.won || []; }
  else {
    const keep = enxNew; enxNew = st;      // the lessons in the language this run is taught in, whatever the menu is set to
    try{ st.syllabus = syllabusFor(st).map(String); } finally { enxNew = keep; }
    const done = new Set(o.done || []), hit = new Map(o.hit || []);
    st.done = st.syllabus.map(k => done.has(k));
    if(PR_DRILL.has(st.mode)) st.hit = st.syllabus.map((k, i) => st.done[i] ? PR_HITS : hit.has(k) ? +hit.get(k) || 0 : null);
    if(st.done.every(Boolean)) st.done = st.done.map(() => false);
  }
  return st;
}
/* what Play goes on with: the run on screen, a kept one, or nothing (then it starts a new one) */
/* a workout at another level than the one chosen now is not the one to go on with */
const wdGymOther = (target, gym) => { const p = gymPref(target), x = gym && gym.picks && gym.picks[0]; return !!(p && x && x.lv !== p); };
function wdSaved(mode, target, native, level, isl){
  if(!WD_KEEP.has(wdM(mode))) return null;
  const key = wdKey(mode, target, native, level, isl);
  if(S && !(mode === 10 && wdGymOther(target, S.gym)) && S.status === "playing" && wdDef(S) && WD_KEEP.has(wdM(S.mode)) && S.clock !== "attack" && wdKeyOf(S) === key) return {key, now:true};
  const o = wdHere() && wdP().run[key];
  return o && !(mode === 10 && wdGymOther(target, o.gym)) ? {key, o} : null;
}
function wdResume(){
  const m = setup.mode, isl = m === 6 ? wdIsland(setup.target, setup.native) : "", got = profile.clock === "attack" ? null : wdSaved(m, setup.target, setup.native, setup.level, isl);
  if(m === 6) setup.island = isl;
  if(!got) return false;
  if(!got.now) S = wdWake(freshState({mode:m, target:setup.target, native:setup.native, level:setup.level, islandId:isl, order:got.o.dlg && got.o.dlg.order}), got.o);
  else {
    // the switches in the menu count for a run that goes on, too; another way to answer needs another question
    S.mode = m;
    if(S.mc !== MCS && !(S.rd && S.rd.end)){ S.mc = MCS; S.current = null; S.judgement = null; }
    S.clock = CLOCKS.includes(profile.clock) ? profile.clock : "off";
  }
  $("startNote").textContent = "";
  undo = null; save(); Sound.start(); showGame();
  if(!S.current) runTurn(null);
  return true;
}
startNew = wrap("startNew", "world", startNew, orig => function(){
  if(xlIs(setup.target)) setup.native = "English";   // as the layer in langs.js does
  if(wdHere() && !luTP() && !wdDrop && wdResume()) return;
  return orig.apply(this, arguments);
});
freshState = wrap("freshState", "world", freshState, orig => function(){
  wdNews = [];
  if(!wdDrop) try{ wdStash(S); }catch(e){}
  const st = orig.apply(this, arguments);
  // trophies are for life: a new run must not hand out the first one again
  if(wdHere() && Array.isArray(profile.bdg) && profile.bdg.length) st.badges = profile.bdg.slice();
  return st;
});
function wdStartOver(){
  const m = setup.mode, key = wdKey(m, setup.target, setup.native, setup.level, m === 6 ? wdIsland(setup.target, setup.native) : "");
  delete wdP().run[key]; try{ saveProfile(); }catch(e){}
  wdDrop = true; try{ startNew(); } finally { wdDrop = false; }
}
profile.bdg = [];
grantRewards = wrap("grantRewards", "world", grantRewards, orig => function(){
  const fx = orig.apply(this, arguments);
  if(fx && fx.badges.length && !luTP()) profile.bdg = [...new Set((profile.bdg || []).concat(S.badges || []))];
  return fx;
});

/* ---------- which island ---------- the one that was left, else the next one not finished, else the one finished longest ago */
function wdIsland(target, native){
  const all = islandsFor(target).map(i => i.id), code = LANG_CODE[target], p = wdP();
  if(all.includes(setup.island)) return setup.island;
  if(S && S.mode === 6 && S.status === "playing" && S.target === target && S.native === native && all.includes(S.islandId)) return S.islandId;
  const left = Object.keys(p.run).filter(k => k.startsWith("6|" + code + "|" + LANG_CODE[native] + "|")).sort((a, b) => p.run[b].t - p.run[a].t).map(k => k.split("|")[3]).find(id => all.includes(id));
  const won = Array.isArray(p.isl[code]) ? p.isl[code] : [];
  return left || all.find(id => !won.includes(id)) || won.find(id => all.includes(id)) || all[0];
}

/* ---------- who won, of two (twoplayer.js) ---------- the place of the mode with both lions, a crown for the winner */
function wdDuel(st, win){
  const d = wdDef(st), pic = d.duel ? d.duel(st) : d.over(st, false).pic;
  return `<div class="tl-pic" dir="ltr"><svg class="tl-cast" viewBox="${WA_FULL}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${pic}${[0, 1].map(i => {
    const up = win < 0 || win === i;
    return `<g class="tl-act" style="--i:${i}" transform="translate(${128 + i * 144} 418)"><g class="in">${wdTint(TA.actor("leo", up ? "cheer" : "wink"), i)}${win === i ? TA.p("M-30 -190 L-34 -226 L-16 -210 L0 -234 L16 -210 L34 -226 L30 -190Z", "#FFC938", ' stroke="#DC7A12" stroke-width="3" stroke-linejoin="round"') + TA.c(0, -201, 5, "#FF4D6D") : ""}</g></g>`; }).join("")}</svg></div>`;
}

/* ---------- layers ---------- */
renderHud = wrap("renderHud", "world", renderHud, orig => function(){
  orig.apply(this, arguments);
  $("hudBadge").hidden = false;
  if(!S || !wdLive(S) || (S.status !== "playing" && !luTP())) return;
  // an island is its own level: its name says more than the mode's, and there is room for one of them
  $("hudBadge").hidden = S.mode === 6;
  $("hudMode").textContent = luTP() ? t("tp_turnOf", {name:TP.names[TP.cur]}) : S.mode === 6 && S.island ? uiLabel(S.island) : modeName(S.mode);
  $("hudProg").textContent = luTP() ? tpTurnText() : wdDef(S).prog(S);
  const h = $("hudHearts"); if(!h.hidden) h.textContent = "❤️" + Math.max(0, S.hp);      // seen where there is no room for the picture, which has them all
  wdHead();
});
/* How far you are is never cut off in the top bar. Where a clock, hearts or very large letters leave no room for it, first
   the streak goes, then the level, then the letters get smaller. */
function wdHead(){
  const bar = document.querySelector("#game .hud-in"), mid = bar && bar.querySelector(".hud-mid"), n = $("hudProg"); if(!mid) return;
  const cut = () => { const a = n.getBoundingClientRect(), b = mid.getBoundingClientRect(); return n.scrollWidth > n.clientWidth + 1 || a.left < b.left - 1 || a.right > b.right + 1; };
  bar.classList.remove("b1", "b2", "b3");
  if(S && wdLive(S)) for(const c of ["b1", "b2", "b3"]){ if(!cut()) break; bar.classList.add(c); }
}
/* the clock appears, and its number gets longer, between two questions */
if(typeof ResizeObserver === "function") new ResizeObserver(() => requestAnimationFrame(() => { try{ wdHead(); }catch(e){} })).observe(document.querySelector("#game .hud-r"));
renderGame = wrap("renderGame", "world", renderGame, orig => function(fresh){ const r = orig.apply(this, arguments); if(S) wdGame(fresh); return r; });
showOver = wrap("showOver", "world", showOver, orig => function(){
  if($("wdOver")) wdOverOff();
  const r = orig.apply(this, arguments);
  if(S && wdLive(S) && !luTP()){ if(S.status !== "playing" || (S.rd && S.rd.end)) wdOver(S === wdOver.last && S.status === wdOver.st); wdOver.last = S; wdOver.st = S.status; }
  return r;
});
showMenu = wrap("showMenu", "world", showMenu, orig => function(){
  const told = $("wdNews") && !$("over").hidden, was = wdBusy();
  if(S && S.status === "playing" && wdLive(S)){ if(S.rd && S.rd.end) wdNext(true); wdStash(S); }
  const r = orig.apply(this, arguments);
  // left in the middle of a round: the menu tells the news
  if(was && !told) wdNews.slice(-2).forEach(x => toast(x, "badge"));
  if(was || told) wdNews = [];
  return r;
});
/* ---------- news ----------
   Loot, trophies, quests, the daily goal, a new level: while a question is up they are kept, with their sounds and their
   confetti, and the results page lists them. What comes while that page is open joins the list. */
let wdNews = [];
const wdBusy = () => !!(S && (S.status === "playing" || luTP()) && !$("game").hidden && wdLive(S) && $("tpRes").hidden);
const wdTells = () => !!$("wdNews") && !$("over").hidden;
/* the same thing twice is told once: two levels up are the last one, two finds one sum */
function wdTell(text){
  const bare = s => s.startsWith("🦁 ") ? "🦁" : s.replace(/\d+/g, ""), n = s => +((/\+(\d+)/.exec(s) || [])[1] || 0), i = wdNews.findIndex(x => bare(x) === bare(text));
  if(i >= 0){ const sum = n(wdNews[i]) + n(text); if(sum) text = text.replace(/\+\d+/, "+" + sum); wdNews.splice(i, 1); }
  wdNews.push(text);
  if(wdTells()) wdNewsDraw(wdNews.length - 1);
}
/* each with its picture in front: "🎁 Loot! +25 bonus XP" */
function wdNewsDraw(from){
  const box = $("wdNews"); if(!box) return;
  box.hidden = !wdNews.length;
  box.innerHTML = wdNews.map((x, i) => { const m = /^(\p{Extended_Pictographic}[\u{FE0F}\u{200D}\p{Extended_Pictographic}\p{Emoji_Modifier}]*)\s*(.*)$/su.exec(x) || ["", "⭐", x]; return `<li${i >= from ? ` class="new" style="--i:${i - from}"` : ""}><i aria-hidden="true">${esc(m[1])}</i><span>${esc(m[2])}</span></li>`; }).join("");
}
toast = wrap("toast", "world", toast, orig => function(text, kind){
  if(!kind || !(wdBusy() || wdTells())) return orig.apply(this, arguments);
  if(/^(badge|loot)$/.test(kind) && !luTP()) wdTell(String(text).replace(t("newBadge") + ": ", ""));   // XP, combos and a boss's hits show in the picture
});
luBanner = wrap("luBanner", "world", luBanner, orig => function(html){
  if(!wdBusy() && !wdTells()) return orig.apply(this, arguments);
  if(luTP()) return;
  const d = document.createElement("div"); d.innerHTML = html; const s = d.querySelector("small") || d;
  wdTell("🦁 " + s.textContent);
});
confetti = wrap("confetti", "world", confetti, orig => function(){ if(!wdBusy()) return orig.apply(this, arguments); });
for(const k of ["levelUp", "badge", "loot"]) Sound[k] = (orig => function(...a){ if(!wdBusy()) return orig(...a); })(Sound[k]);
/* read aloud: only the explanation while the answer card waits for Continue */
turnLines = wrap("turnLines", "world", turnLines, orig => function(){ return S && S.status === "playing" && wdLive(S) && wdStops() ? judgeLines() : orig.apply(this, arguments); });
if(window.__PGM_TEST) window.__wd = {WD, WA, wdLive, wdRd, wdStash, wdWake, wdSaved, wdResume, wdStartOver, wdIsland, wdKeyOf, wdNext, wdGoOn, wdStars, WD_LEN, WD_KEEP, get P(){ return wdP(); }, get news(){ return wdNews.slice(); }};
