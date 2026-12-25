/* The story in Story Mode (3.8): the script (tale_data1-4.js) in all its languages, and the screens that play it
   (tale.js): scenes one line at a time, the missing word, Olga's book, the picture that gets its colour back, scenes in
   the middle and at the end of a stage, results, reading again, Sandbox, the switch, old saves and two players.
   The stages themselves (what is asked, hearts, unlocking) are in test38. */
const fs = require("fs"), path = require("path"); const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");
let fails = 0; const fail = (...a) => { fails++; if(fails < 60) console.log("FAIL", ...a); };
const errs = [];
const dom = new JSDOM(html, {runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/", beforeParse(w){ w.__PGM_TEST = true; w.__TALE_FORCE = true; w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}}); w.scrollTo = () => {}; w.HTMLElement.prototype.scrollIntoView = function(){}; w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:(o,k) => () => ({addColorStop(){}})}); w.addEventListener("error", e => errs.push(e.message + " " + (e.error && e.error.stack || "").split("\n").slice(0,3).join(" | "))); }});
const w = dom.window, d = w.document, $ = id => d.getElementById(id), P = w.__pgm, Y = w.__story, T = w.__tale;
const LV = ["A1", "A2", "B1", "B2"], LANGS = ["en", "es", "fr", "pt", "zh", "ar"], COL = {en:2, es:3, fr:4, pt:5, zh:6, zr:7, ar:8, an:9};
const COURSES = [["es", "Spanish","English"],["en", "English","Spanish"],["fr", "French","English"],["pt", "Portuguese","English"],["zh", "Mandarin Chinese","English"],["ar", "Arabic","English"]];
const MOODS = ["", "happy", "cheer", "sad", "think", "wow", "wink", "sleep", "angry", "smile"];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const q = s => d.querySelector(s), all = s => [...d.querySelectorAll(s)];
const count = (s, re) => (String(s).match(re) || []).length;

/* ---------- the script ---------- */
function script(){
  if(LV.join() !== Object.keys(T.TALE).join()) fail("levels", Object.keys(T.TALE).join());
  for(const lv of LV) if((T.TALE_SEASON[lv] || []).filter(Boolean).length !== 6) fail(lv, "season needs a name in six languages");
  for(const lv of LV){
    const ago = T.TALE_AGO[lv] || [];
    if(ago.filter(Boolean).length !== 6 || ago.some(x => x.length > 260)) fail(lv, "the story so far: six languages, a few short sentences");
    else if(/[^\s\u00a0!?…][!?;:»]|«[^\u00a0]| [!?;:»]/.test(ago[2]) || /[A-Za-z ]/.test(ago[4]) || /[A-Za-z]/.test(ago[5])) fail(lv, "the story so far: spaces or letters", ago[2]);
  }
  for(const id in T.TALE_WHO){ if(T.TALE_WHO[id].filter(Boolean).length !== 6) fail(id, "needs a name in six languages"); if(!T.TA.H[id]) fail(id, "has no picture"); }
  const faces = new Set();
  for(const lv of LV){
    if(T.TALE[lv].length !== 5) fail(lv, "five chapters expected");
    T.TALE[lv].forEach((ch, c) => {
      const at = `${lv}-${c + 1}`;
      if(ch.t.filter(Boolean).length !== 8) fail(at, "title needs eight columns");
      if(!T.places.includes(ch.place) || !T.TL_MUSIC[ch.place]) fail(at, "place without a picture or music", ch.place);
      if((ch.sign || []).filter(Boolean).length !== (/>§</.test(T.talePlace(ch.place, {word:"§"})) ? 6 : 0)) fail(at, "a sign in the picture needs a word in six languages");
      if(ch.beats.length !== 7) fail(at, "seven beats expected", ch.beats.length);
      const words = {};
      ch.beats.forEach((b, i) => {
        const cast = s => T.tlCast(s).map(a => { if(!T.TALE_WHO[a.id] || !MOODS.includes(a.mood)) fail(at, i + 1, "cast", s); faces.add(a.id + "|" + a.mood); return a.id; });
        const on = cast(b.on), onc = b.onc ? cast(b.onc) : on;
        for(const x of [on, onc]) if(!x.length || x.length > 4 || new Set(x).size !== x.length) fail(at, i + 1, "one to four different characters", x.join());
        if(!b.o.length || !b.c.length) fail(at, i + 1, "needs an opening and a closing");
        if(b.night && (![1, 2].includes(b.night) || !T.TP_NIGHT[ch.place])) fail(at, i + 1, "no night picture of", ch.place);
        const ask = b.o.filter(l => l.slice(2).some(x => T.tlWord(x)));
        if(ask.length !== 1 || ask[0] !== b.o[b.o.length - 1] || ask[0][0] !== "you") fail(at, i + 1, "the opening should end with one line of yours with a [word]");
        b.o.concat(b.c).forEach((l, n) => {
          const wh = `${at} beat ${i + 1} line ${n + 1}`, close = n >= b.o.length, who = l[0];
          if(who && who !== "you" && !(close ? onc : on).includes(who)) fail(wh, who, "speaks but is not there");
          if(who ? !MOODS.includes(l[1]) : T.tlCast(l[1]).some(a => { faces.add(a.id + "|" + a.mood); return !a.mood || !MOODS.includes(a.mood) || !(close ? onc : on).includes(a.id); })) fail(wh, "mood", l[1]);
          if(who && who !== "you") faces.add(who + "|" + l[1]);
          if(l.length === 2){ if(!who || who === "you") fail(wh, "only a character can say nothing"); return; }
          if(l.length !== 10 || l.some((x, k) => k > 1 && !String(x).trim())) return fail(wh, "needs all ten columns", l.length);
          const br = l.slice(2).map(x => count(x, /\[/g));
          if(br.some(x => x !== (l === ask[0] ? 1 : 0))) fail(wh, "brackets", br.join());
          if(l === ask[0]) for(const k in COL) (words[k] = words[k] || []).push(T.tlWord(l[COL[k]]).toLowerCase());
          const [en, es, fr, pt, zh, zr, ar, an] = l.slice(2).map(T.tlBare);
          if(en.length > 130) fail(wh, "too long for a balloon", en.length);
          if(count(es, /¿/g) !== count(es, /\?/g) || count(es, /¡/g) !== count(es, /!/g)) fail(wh, "Spanish marks", es);
          if(/[^\s\u00a0!?…][!?;:»]|«[^\u00a0]| [!?;:»]/.test(fr)) fail(wh, "French spaces", fr);
          if(/[A-Za-z ,.!?;:]/.test(zh.replace(/♪ | ♪/g, ""))) fail(wh, "Chinese with Latin letters, marks or spaces", zh);
          if(/[A-Za-z?,;]/.test(ar)) fail(wh, "Arabic with Latin letters or marks", ar);
          // pinyin: one syllable per character (儿 may just be an r)
          const syl = count(zr.normalize("NFD").replace(/[\u0300\u0301\u0304\u030c]/g, "").normalize("NFC").toLowerCase(), /[aeiouü]+|\bng\b/g), han = count(zh, /[\u4e00-\u9fff]/g);
          if(syl > han || syl < han - count(zh, /儿/g)) fail(wh, "pinyin", syl, "syllables for", han, "characters:", zh, "|", zr);
          const aw = ar.split(/\s+/).filter(x => /[\u0621-\u064a]/.test(x)), tw = an.split(/\s+/).filter(x => /[a-zʿʾāīūḥṣḍṭẓ]/i.test(x));
          if(aw.length !== tw.length) fail(wh, "transliteration", tw.length, "words for", aw.length, ar, "|", an);
        });
      });
      for(const k in words) if(words[k].length !== 7 || new Set(words[k]).size !== 7) fail(at, k, "seven different words expected", words[k].join());
    });
  }
  // a mood the script asks for shows on the face: no two moods of a character look the same
  const drawn = {};
  for(const x of faces){ const [id, m] = x.split("|"), k = id + T.TA.actor(id, m); if(m && m !== "happy") (drawn[k] = drawn[k] || []).push(x); }
  for(const id in T.TALE_WHO) drawn[id + T.TA.actor(id, "happy")] = (drawn[id + T.TA.actor(id, "happy")] || []).concat(id + "|happy");
  for(const k in drawn) if(drawn[k].length > 1) fail("moods that look the same", drawn[k].join(" = "));
  // the words a gap must not offer, because they would make sense there too (the translation may be hidden)
  for(const lv of LV) for(let c = 0; c < 5; c++){
    const row = T.TALE_ALSO[lv][c].split(" ");
    if(row.length !== 7 || row.some(x => !/^[0-7]+(\/(en|es|fr|pt|zh|ar)[1-7]+)*$/.test(x))) fail(`${lv}-${c + 1}`, "TALE_ALSO: seven entries, written like the note says", row.join(" "));
    for(let b = 0; b < 7; b++) for(const code of LANGS){
      const also = T.tlAlso(lv, c, b, code), at = `${lv}-${c + 1} beat ${b + 1} ${code}`;
      if(also.some(x => !(x >= 0 && x < 7) || x === b) || new Set(also).size !== also.length) fail(at, "TALE_ALSO", JSON.stringify(also));
      else if(6 - also.length < 2) fail(at, "needs two wrong words", also.length);
    }
  }
  const twin = (lv, c, b, code, x) => T.tlAlso(lv, c - 1, b - 1, code).includes(x - 1);
  if(!LANGS.every(x => twin("A1", 3, 2, x, 4) && twin("A1", 4, 3, x, 5) && twin("A1", 4, 5, x, 3))) fail("four oranges or four tomatoes, left or right: only one of them may be offered");
  if(!twin("A2", 3, 7, "ar", 5) || twin("A2", 3, 7, "en", 5) || !twin("B1", 1, 3, "pt", 1) || twin("B1", 1, 3, "fr", 1)) fail("a word that fits in one language only is out in that one");
  // every split of a chapter: each stage has its share, scenes never overlap, the last one comes after the rounds
  for(let m = 2; m <= 9; m++){
    let next = 0;
    for(let k = 0; k < m; k++){
      const [a, b] = T.tlShare(0, k, m); if(a !== next) fail("tlShare", m, k); next = b;
      for(const need of [8, 9, 10]){
        const sc = T.tlCut(a * 2, b * 2, need), h = [].concat(...sc.map(x => x.h));
        if(h.length !== (b - a) * 2 || h.some((x, i) => x !== a * 2 + i)) fail("tlCut loses a scene", m, k, need, JSON.stringify(sc));
        if(sc.length > 4 || (sc.length && (sc[0].at !== 0 || sc[sc.length - 1].at !== -1)) || sc.slice(0, -1).some((x, i) => i && x.at <= sc[i - 1].at)) fail("tlCut places", m, k, need, JSON.stringify(sc));
      }
    }
    if(next !== 7) fail("tlShare does not reach the end", m);
  }
}

/* ---------- the screens ---------- */
const clean = (where, s) => { if(/undefined|NaN|\[object|\[|\]/.test(s)) fail(where, "bad text on the page", /.{0,40}(?:undefined|NaN|\[object|\[|\]).{0,40}/.exec(s)[0]); };
/* a line as it reads once the word is back: the gap keeps its place with at most ten letters of it */
const shown = (p, word) => { const c = p.cloneNode(true), g = c.querySelector(".tl-gap"); if(g && g.textContent === word.slice(0, 10)) g.textContent = word; return c.textContent; };
const seen_ = s => all(s).filter(x => !x.closest("[hidden]"));
/* reads the scene on the page to its end; returns the halves it showed */
function read(where, o){
  const seen = new Set(), X = T.P; let drawn = -1; o = o || {};
  for(let k = 0; k < 400 && T.P === X; k++){
    const st = X.steps[X.i], tl = $("tale"); seen.add(st.h);
    clean(where, tl.textContent);
    if(seen_("#tale .tl-m").length !== (T.mean || st.m ? 1 : 0) && !(st.l && !st.l[2])) fail(where, "a translation nobody asked for, or none", T.mean, JSON.stringify(st.l || st.c));
    if(drawn !== st.h){ drawn = st.h; if(/undefined|NaN/.test(tl.querySelector(".tl-art").innerHTML)) fail(where, "bad picture", st.b, st.close); }
    if(!$("game").hidden || !$("menu").hidden) fail(where, "a scene shares the screen with something else");
    if(st.title){ if(!tl.querySelector(".tl-title h2").textContent) fail(where, "no chapter title"); }
    else {
      const say = tl.querySelector(st.l[0] === "you" ? ".tl-mine .tl-say" : ".tl-sky .tl-say"), txt = T.tlBare(st.l[COL[X.ctx.code]]);
      if(!say) fail(where, "no balloon", st.l[0]);
      else if(txt && shown(say.querySelector(".tl-t"), T.tlWord(st.l[COL[X.ctx.code]])) !== txt) fail(where, "wrong text", say.querySelector(".tl-t").textContent, "|", txt);
      else if(!txt && !say.querySelector(".tl-dots")) fail(where, "a line without words should be …");
      if(all("#tale .tl-act.talk").length !== (T.TALE_WHO[st.l[0]] ? 1 : 0)) fail(where, "one character talks at a time", st.l[0]);
    }
    if(st.ask && !st.got){
      if(!tl.querySelector(".tl-dock").hidden) fail(where, "Continue should wait for the word");
      T.tlNext(); if(T.P.steps[T.P.i] !== st) fail(where, "went on without the word");
      const w0 = T.tlWord(st.l[COL[X.ctx.code]]), tiles = all("#tale [data-tl]");
      if(tiles.length !== 3 || tiles.filter(b => b.querySelector("span").textContent === w0).length !== 1) fail(where, "three tiles, one right", tiles.map(b => b.textContent).join());
      const twins = T.tlAlso(X.ctx.lv, Math.floor(st.b / 7), st.b % 7, X.ctx.code).map(x => T.tlWords(X.ctx.lv, Math.floor(st.b / 7), X.ctx.code)[x]);
      if(tiles.some(b => twins.includes(b.querySelector("span").textContent))) fail(where, "a wrong word that would fit too", tiles.map(b => b.textContent).join());
      if((X.ctx.code === "zh" || X.ctx.code === "ar") && tiles.some(b => !b.querySelector("small"))) fail(where, "tile without its reading");
      if(o.wrong !== false){
        const hp = P.S && P.S.hp; tiles.find(b => b.querySelector("span").textContent !== w0).click();
        if(st.got || all("#tale [data-tl]:disabled").length !== 1) fail(where, "a wrong word should be crossed out");
        if(P.S && P.S.hp !== hp) fail(where, "a wrong word in a scene should not cost a heart");
      }
      all("#tale [data-tl]").find(b => b.querySelector("span").textContent === w0).click();
      if(!st.got || tl.querySelector(".tl-dock").hidden || !q("#tale .tl-mine mark")) fail(where, "the right word was not taken");
      continue;
    }
    q("#tale .tl-next").click();
  }
  if(T.P === X) fail(where, "the scene does not end");
  return [...seen];
}
function answer(right){
  const S = P.S, ch = S.current.challenge, opts = Array.isArray(ch.opts) ? ch.opts : null;
  $("answer").value = right ? (opts ? opts.find(o => P.gradeLocal(S, ch, o, false).correct) : P.variantsOf(ch)[0]) : opts ? opts.find(o => !P.gradeLocal(S, ch, o, false).correct) : "zzz qqq";
  $("submitBtn").click();
}
/* plays the stage that is starting, pages and rounds, until the results. right(n) = answer round n well? */
function stage(where, right){
  const log = {seen:[], cards:0, gates:0, turns:0, end:0};
  for(let k = 0; k < 120; k++){
    if(errs.length){ fail(where, "script error", errs.splice(0).join(" // ")); break; }
    if(!$("tale").hidden){
      if(T.P.kind === "card"){
        log.cards++; clean(where, $("tale").textContent);
        if(seen_("#tale .tl-book > .tl-lines .tl-m").length !== (T.mean ? P.S.sty.own.length : 0)) fail(where, "Olga's page: translations only when asked for");
        const own = P.S.sty.own.length;
        if(log.turns || !own || all("#tale .tl-book > .tl-lines .tl-line").length !== own || !q("#tale .tl-ruletext").textContent.trim()) fail(where, "Olga's page: the rule and the stage's sentences, before the rounds");
        q("#tale .tl-next").click(); continue;
      }
      if(P.S.status !== "playing") log.end++;
      log.seen.push(...read(where, {wrong:k % 3 === 0})); continue;
    }
    if(P.S.status !== "playing") break;
    if($("game").hidden){ fail(where, "nothing on the screen"); break; }
    const g = $("tlGate");
    if(g){ log.gates++; if(!$("challengeCard").hidden || !P.S.judgement) fail(where, "the gate should stand between an answer and the next question"); g.querySelector("button").click(); if($("tlGate")) fail(where, "the gate stayed"); continue; }
    const s = P.S.sty, strip = $("tlStrip");
    if(!strip || Math.abs(+strip.style.getPropertyValue("--p") - s.right / s.need) > .001) fail(where, "the picture should show how much is won", strip && strip.style.getPropertyValue("--p"), s.right, s.need);
    if($("challengeCard").hidden) fail(where, "no question");
    answer(right(log.turns)); log.turns++;
  }
  if($("over").hidden || !$("tlOver")) fail(where, "no results page");
  else clean(where, $("tlOver").textContent);
  return log;
}
function course(target, native, lv){ Object.assign(P.setup, {target, native, level:lv || "A1"}); $("targetSel").value = target; P.profile.path = {}; P.profile.sty = {}; w.__pickMode(16); P.setup.level = lv || "A1"; Y.setPick(""); }
const key = k => d.dispatchEvent(new w.KeyboardEvent("keydown", {key:k, bubbles:true, cancelable:true}));

(async () => {
  await sleep(300);
  if(errs.length) fail("load errors", errs.splice(0).join(" // "));
  if(!T) return fail("no __tale");
  script();

  // chapter 1 from end to end in every course: each scene once, in order
  for(const [code, target, native] of COURSES){
    course(target, native);
    $("startBtn").click();
    const n = Y.syStages(code, "A1").filter(s => s.ch === 0).length; let seen = [];
    for(let k = 1; k <= n; k++){
      const where = `${target} stage ${k}`, s = P.S.sty;
      if(s.n !== k){ fail(where, "expected this stage", s.n); break; }
      const log = stage(where, i => i !== 4);
      seen = seen.concat(log.seen);
      if(P.S.status !== "conquered") fail(where, "not cleared", P.S.status);
      if(log.cards !== (s.kind === "l" ? 1 : 0)) fail(where, "pages of Olga's book", log.cards);
      if(!log.end) fail(where, "a stage should end with a scene");
      if(all("#tlOver .tl-dots2 i").length !== n || all("#tlOver .tl-dots2 i.on").length !== k) fail(where, "results: progress in the chapter");
      if(s.kind === "c" ? all("#tlOver .tl-chips span").length !== 7 : all("#tlOver .tl-lines .tl-line").length !== s.own.length) fail(where, "results: what was won back");
      if(!$("syNextBtn") || !$("tlOver").contains($("syNextBtn"))) fail(where, "results: no Next button");
      else if(k < n) $("syNextBtn").click();
    }
    if(seen.join() !== Array.from({length:14}, (_, i) => i).join()) fail(target, "every scene of the chapter once, in order", seen.join());
    // the menu knows it, and the chapter can be read again
    $("overMenuBtn").click();
    const li = all("#syBox .tl-chs li");
    if(li.length !== 5 || !li[0].classList.contains("done") || !li[1].classList.contains("now") || all("#syBox [data-tlread]").length !== 1) fail(target, "chapters in the menu", li.map(x => x.className).join());
    if(!$("goScene") || !/2/.test($("goInfo").textContent)) fail(target, "the Start card should show the story", $("goInfo").textContent);
    q("#syBox [data-tlread]").click();
    if(read(target + " again").length !== 14 || $("menu").hidden) fail(target, "reading a chapter again");
  }

  // the translation is the player's choice (3.8.1): hidden at every level until asked for, for one line or for all of them
  const means = () => seen_("#tale .tl-m").map(x => x.textContent), en = () => q("#tale .tl-en"), stored = () => w.localStorage.getItem("pgm-tale-mean");
  course("Spanish", "English"); $("startBtn").click();
  if(!T.P.steps[0].title || means().length || !q("#tale .tl-title .tl-see")) fail("a chapter title is not translated before you ask", means().join());
  q("#tale .tl-title .tl-see").click();
  if(means().join() !== T.TALE.A1[0].t[0] || q("#tale .tl-see")) fail("Show the meaning on a title", means().join());
  key("ArrowRight"); if(means().length) fail("Show the meaning is for one line only", means().join());
  const l1 = T.P.steps[1].l; q("#tale .tl-see").click();
  if(means().join() !== l1[COL.en] || T.P.i !== 1) fail("Show the meaning on a line", means().join());
  q("#tale .tl-say").click(); if(T.P.i !== 1) fail("the second tap of a double tap takes away the line whose meaning just came");
  T.P.still = 0; q("#tale .tl-say").click(); if(T.P.i !== 2) fail("a tap on the balloon goes on"); key("ArrowLeft");
  key("ArrowRight"); key("ArrowLeft"); if(means().join() !== l1[COL.en]) fail("a meaning that was shown stays with its line");
  if(stored()) fail("Show the meaning should not switch all of them on", stored());
  while(!T.P.steps[T.P.i].ask) T.tlNext();
  if(means().length || !q("#tale .tl-mine .tl-see")) fail("your own line is not translated before you ask", means().join());
  all("#tale [data-tl]").find(b => b.querySelector("span").textContent === T.tlWord(T.P.steps[T.P.i].l[COL.es])).click();
  if(means().length) fail("nor when the word is back", means().join());
  // EN in the top bar: every line from now on, on every page, until it is switched off
  if(!en() || en().getAttribute("aria-pressed") !== "false" || en().textContent.trim() !== "EN") fail("the switch says which language it shows", en() && en().textContent);
  const step = T.P.i; en().click();
  if(means().join() !== T.tlBare(T.P.steps[step].l[COL.en]) || T.P.i !== step || en().getAttribute("aria-pressed") !== "true" || stored() !== "all") fail("EN shows the meaning at once and stays on", means().join(), stored());
  T.tlFinish();
  if(!T.P || T.P.kind !== "card" || means().length < P.S.sty.own.length || !en() || en().getAttribute("aria-pressed") !== "true" || seen_("#tale .tl-tip").length) fail("EN counts on Olga's page too", means().length);
  en().click();
  if(seen_("#tale .tl-book > .tl-lines .tl-m").length || stored() || !seen_("#tale .tl-tip").length) fail("EN off hides them again", means().length, stored());
  const flips = all("#tale .tl-book > .tl-lines .tl-flip");
  flips[1].click();
  if(flips.map(b => b.getAttribute("aria-expanded")).join() !== flips.map((b, i) => String(i === 1)).join() || seen_("#tale .tl-book > .tl-lines .tl-m").length !== 1 || !flips[1].contains(seen_("#tale .tl-book > .tl-lines .tl-m")[0])) fail("a tap on a sentence shows what that one means");
  flips[1].click(); if(seen_("#tale .tl-book > .tl-lines .tl-m").length) fail("and a second tap hides it");
  if(seen_("#tale .tl-fold .tl-m").length !== all("#tale .tl-fold .tl-line").length) fail("the list of words is there to look them up");
  stage("meanings", () => true);
  if(all("#tlOver .tl-line").length !== P.S.sty.own.length || seen_("#tlOver .tl-m").length) fail("results: translations only when asked for", seen_("#tlOver .tl-m").length);
  all("#tlOver .tl-flip")[0].click(); if(seen_("#tlOver .tl-m").length !== 1) fail("results: a tap shows one");
  $("overMenuBtn").click();
  // 3.8.0 stored "on" after one tap on Show the meaning: that was never a choice to see all of them
  w.localStorage.setItem("pgm-tale-mean", "on"); T.readMean(); if(T.mean) fail("an old \"on\" should not count");
  w.localStorage.removeItem("pgm-tale-mean");
  // the switch carries the language the course is taught in
  for(const [target, native, tag] of [["English", "Spanish", "ES"], ["English", "French", "FR"], ["English", "Mandarin Chinese", "中"], ["English", "Arabic", "ع"], ["Arabic", "English", "EN"]]){
    course(target, native); $("startBtn").click();
    if(!en() || en().textContent.trim() !== tag) fail("the switch in", target, "from", native, en() && en().textContent);
    key("Escape");
  }

  // every chapter draws and reads well, the languages taking turns
  let k = 0;
  for(const lv of LV) for(let c = 0; c < 5; c++){
    const code = LANGS[k++ % 6];
    let done = 0; T.tlOpen({code, nat:code === "en" ? "es" : "en", lv, c, won:false}, Array.from({length:14}, (_, i) => c * 14 + i), {p:1, done:() => { done = 1; $("tale").hidden = true; }});
    $("menu").hidden = $("game").hidden = true;
    read(`${code} ${lv}-${c + 1}`, {wrong:false}); if(!done) fail(code, lv, c + 1, "did not finish");
  }
  w.__pickMode(16); if($("menu").hidden) $("menu").hidden = false;

  // losing: the gray is back, Try again plays no scene twice; Skip and the keys work
  course("Spanish", "English"); $("startBtn").click();
  if(T.P.kind !== "scene") fail("a new player should start with the story");
  key("ArrowRight"); key("ArrowRight"); if(T.P.i !== 2) fail("→ should go on", T.P.i);
  key("ArrowLeft"); if(T.P.i !== 1) fail("← should go back", T.P.i);
  q("#tale .tl-skip").click(); if(!T.P || T.P.kind !== "card") fail("Skip should lead to the book page");
  key("Enter"); if($("game").hidden) fail("Enter should close the book page");
  const cur = P.S.current; $("tlRule").click();
  if(!T.P || T.P.kind !== "card" || q("#tale .tl-book > .tl-lines .tl-line b") && P.S.sty.own.map(n => P.COURSE.es.A1[P.S.sty.idxs[0]].it[n][1]).includes(q("#tale .tl-book > .tl-lines .tl-line b").textContent)) fail("the rule should open without the stage's sentences");
  q("#tale .tl-next").click(); if($("game").hidden || P.S.current !== cur) fail("back to the same question");
  let log = stage("loss", () => false);
  if(P.S.status !== "gameover" || log.end || $("restartBtn").className !== "primary" || !$("tlOver").contains($("restartBtn"))) fail("the results of a lost stage");
  $("restartBtn").click();
  if(!T.P || T.P.kind !== "card") fail("Try again should not repeat a scene that was seen");
  log = stage("retry", () => true);
  if(log.seen.includes(0) || P.S.status !== "conquered") fail("retry", log.seen.join());
  $("restartBtn").click(); log = stage("again", () => true);
  if(log.seen.length) fail("Play again should not repeat the story", log.seen.join());
  // leaving in a scene and coming back starts that scene again
  $("syNextBtn").click(); if(!T.P) fail("stage 2 should open with a scene");
  key("ArrowRight"); key("Escape");
  if($("menu").hidden || !$("tale").hidden) fail("Esc should go to the menu");
  $("continueBtn").click(); if(!T.P || T.P.i !== 0) fail("Continue should start the scene again");
  T.tlFinish(); if(T.P) T.tlFinish(); $("menuBtn").click();

  // the reward waits for the end of the last scene: nothing rings, pops up or rains while somebody is talking
  const Snd = w.__sfx.Sound, keep = {}, rang = [];
  const toLast = () => { for(let k = 0; k < 120 && P.S.status === "playing"; k++){ if(T.P) T.tlFinish(); else if($("tlGate")) $("tlGate").querySelector("button").click(); else answer(true); } };
  await sleep(300);                                   // the fanfares of the stages won above
  for(const k of ["correct", "stageClear"]){ keep[k] = Snd[k]; Snd[k] = () => rang.push(k + (T.P ? " in the scene" : "")); }
  course("Spanish", "English"); $("startBtn").click(); toLast();
  if(!T.P || P.S.status !== "conquered") fail("the last scene should be open");
  if(rang[rang.length - 1] !== "correct") fail("the last answer should ring", rang.slice(-2).join());
  const held = T.later; Snd.levelUp(); Snd.badge(); w.__league.ev('toast("late prize", "badge")');
  if(T.later !== held + 3) fail("sounds and notes that come during a scene should wait", held, T.later);
  await sleep(450);
  if(rang.some(x => /stageClear/.test(x))) fail("no fanfare over the last scene", rang.slice(-2).join());
  T.tlFinish(); await sleep(900);
  if(rang[rang.length - 1] !== "stageClear" || rang.filter(x => /stageClear/.test(x)).length !== 1) fail("one fanfare, on the results page", rang.slice(-3).join());
  if(T.later || !/late prize/.test(q(".toasts").textContent)) fail("what waited should come with the results", T.later, q(".toasts").textContent);
  $("restartBtn").click(); toLast(); await sleep(400);
  if(T.P || rang.filter(x => /stageClear/.test(x)).length !== 2) fail("a stage without a last scene has its fanfare at once", rang.slice(-3).join());
  $("syNextBtn").click(); toLast(); key("Escape"); await sleep(400);
  if($("menu").hidden || rang.filter(x => /stageClear/.test(x)).length !== 2) fail("no fanfare in the menu", rang.slice(-3).join());
  $("startBtn").click(); stage("lost after leaving the last scene", () => false); await sleep(400);
  if(P.S.status !== "gameover" || rang.filter(x => /stageClear/.test(x)).length !== 2) fail("no fanfare for a lost stage", P.S.status, rang.slice(-3).join());
  Object.assign(Snd, keep); $("overMenuBtn").click();

  // the story so far: for whoever missed the part before, and only for them
  const ago = () => (q("#tale .tl-ago") || {}).textContent || "", again = () => all("#syBox [data-tlread] .tl-again").map(x => x.textContent).join();
  course("Spanish", "English"); $("startBtn").click();
  if(ago()) fail("a new player starts at the beginning", ago());
  key("Escape"); course("Spanish", "English", "B1"); $("startBtn").click();
  if(!ago().includes(T.TALE_AGO.B1[0])) fail("a season should begin with the story so far", ago());
  key("Escape"); course("Spanish", "English");
  // two chapters cleared before 3.8: lessons in the path, unit reviews won, no bookmark
  P.profile.path["es|A1"] = Y.syStages("es", "A1").filter(s => s.ch < 2 && s.kind === "l").map(s => s.t);
  P.profile.sty["es|A1"] = {"#u1":3, "#u2":2};
  w.__pickMode(5); w.__pickMode(16);
  if(Y.syStages("es", "A1").find(s => s.cur).ch !== 2) fail("two chapters should count as cleared");
  if(again() !== "Read,Read") fail("finished chapters can be read, also when they were finished before the story", again());
  $("startBtn").click();
  if(!T.P.steps[0].title || T.P.steps[0].c !== 2 || !ago().includes(T.TALE_AGO.A1[0])) fail("chapter 3 should begin with the story so far", ago());
  key("Escape"); q('#syBox [data-tlread="0"]').click();
  if(ago()) fail("chapter 1 is the beginning");
  if(read("chapter 1, late").length !== 14 || again() !== "Read again,Read") fail("reading a finished chapter to the end", again());
  q('#syBox [data-tlread="1"]').click(); if(ago()) fail("no story so far after reading chapter 1");
  T.tlFinish(); if(again() !== "Read again,Read again") fail("the bookmark should follow", again(), JSON.stringify(P.profile.sty["es|A1"]));
  $("startBtn").click(); if(ago() || T.P.steps[0].c !== 2) fail("chapter 3 after reading the chapters before", ago());
  key("Escape");

  // the switch turns the scenes off, not the stage
  T.setOn(false); course("Spanish", "English"); $("startBtn").click();
  if(!T.P || T.P.kind !== "card") fail("without scenes a stage starts with the book page");
  log = stage("no scenes", () => true); if(log.seen.length || log.gates) fail("scenes with the switch off");
  T.setOn(true);

  // Sandbox: any stage, locked or not, and the story keeps its place
  course("Spanish", "English"); T.tlPicker();
  if($("practiceRoom").hidden || all('#practiceRoom [data-ms="go"]').length !== Y.syStages("es", "A1").length) fail("the picker should list every stage of the level");
  q('#practiceRoom [data-ms="lv"][data-lv="B2"]').click();
  const goal = Y.syStages("es", "B2"), last = goal[goal.length - 1];
  q(`#practiceRoom [data-key="${last.key}"]`).click();
  if(!P.S || P.S.sty.key !== last.key || P.S.level !== "B2") fail("the stage picked in Sandbox did not start");
  log = stage("sandbox", () => true);
  if(!log.seen.length || (P.profile.sty["es|B2"] || {})["@"]) fail("a stage from Sandbox should not move the bookmark", JSON.stringify(P.profile.sty["es|B2"]));
  if(!/B2-5|./.test($("tlOver").textContent)) fail("results of the last stage");

  // a run saved before 3.8 goes on and ends without scenes
  course("Spanish", "English"); $("startBtn").click(); T.tlFinish(); if(T.P) T.tlFinish();
  const sg = P.S.sty; P.S.sty = {key:sg.key, kind:"l", lv:"A1", idxs:sg.idxs, t:sg.t, n:1, rounds:8, asked:2, right:2, per:{}, redo:[]};
  P.S.current.plan = {kind:"sty", idx:sg.idxs[0], game:P.S.current.challenge.game}; P.S.judgement = null;
  $("menuBtn").click(); $("continueBtn").click();
  log = stage("old save", () => true); if(P.S.status !== "conquered" || log.seen.length) fail("old save", P.S.status, log.seen.join());

  // two players: the plain stage, no pages
  $("overMenuBtn").click(); course("Spanish", "English");
  q('[data-tpn="2"]').click(); $("startBtn").click();
  if(!w.__tp.TP.on || !$("tale").hidden || $("tlStrip") || $("game").classList.contains("tl-on")) fail("no story pages in a two-player game");
  if($("lessonCard").hidden) fail("two players should still see the lesson card");
  w.__tp.tpEnd(true);

  if(errs.length) fail("errors", errs.splice(0).join(" // "));
  console.log(fails ? `test50: ${fails} failures` : "test50: the story OK (20 chapters, 6 languages)");
  process.exit(fails ? 1 : 0);
})();
