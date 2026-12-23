/* Pattern Drills: substitution repetition, active recall, speed pressure, voice/type grading, and persistence. */
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const {JSDOM} = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "../www/index.html"), "utf8");
const profileKey = "pgm-pb-profile", saveKey = "pgm-pb-save";
const errors = [], spoken = [];

function boot({hash = "", profile, uiCode, mockVoice, how = "speak"} = {}){
  const dom = new JSDOM(html, {
    runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/" + hash,
    beforeParse(w){
      w.__PGM_TEST = true;
      if(how) w.localStorage.setItem("pgm-pd-how", how);
      if(profile) w.localStorage.setItem(profileKey, profile);
      if(uiCode) w.localStorage.setItem("pgm-ui", JSON.stringify({code:uiCode, name:uiCode}));
      w.SpeechSynthesisUtterance = function(text){ this.text = text; };
      w.speechSynthesis = {cancel(){}, getVoices(){ return []; }, addEventListener(){},
        speak(u){ spoken.push(u); if(u.onend) u.onend(); }};
      if(mockVoice){
        w.SpeechRecognition = w.webkitSpeechRecognition = function(){
          this.lang = "";
          this.start = () => {
            mockVoice.calls.push({lang:this.lang});
            const next = mockVoice.queue.shift();
            setTimeout(() => {
              if(next && next.error){
                if(this.onerror) this.onerror({error:next.error});
              } else {
                const list = (next && next.results) || [];
                const res = list.map(t => ({transcript:t}));
                if(this.onresult) this.onresult({results:[res]});
              }
              if(this.onend) this.onend();
            }, 5);
          };
          this.stop = () => {};
          this.abort = () => {};
        };
      }
      w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
      w.scrollBy = w.scrollTo = w.HTMLElement.prototype.scrollIntoView = () => {};
      w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})});
      w.addEventListener("error", e => errors.push(e.message));
    }
  });
  const w = dom.window, d = w.document, $ = id => d.getElementById(id);
  const q = s => $("practiceRoom").querySelector(s);
  const qa = s => [...$("practiceRoom").querySelectorAll(s)];
  const act = name => {
    const b = q('[data-ms="' + name + '"]');
    assert.ok(b && !b.disabled, "expected active " + name + " in: " + $("practiceRoom").textContent.slice(0, 140));
    b.click();
  };
  return {w, d, $, q, qa, act, P:w.__pgm, D:w.__drills, p:w.__pgm.profile};
}

function testDataIntegrity(){
  const {w, D} = boot();
  const courses = ["es","en","fr","pt","zh","ar"];
  const slots = new Set(["pdSlotBase","pdSlotPlace","pdSlotTime","pdSlotPerson","pdSlotAction","pdSlotThing","pdSlotNeg","pdSlotAsk","pdSlotReason","pdSlotClause"]);
  assert.equal(D.DRILLS.length, 10);
  assert.equal(new Set(D.DRILLS.map(d => d.id)).size, 10);
  for(const lv of ["A1","A2","B1","B2"]) assert.ok(D.DRILLS.some(d => d.lv === lv), "missing level " + lv);
  for(const d of D.DRILLS){
    assert.equal(d.steps.length, 8, d.id + " step count");
    // The method: change one part at a time. Outside a new base sentence, a step differs from the one before in one place.
    const words = s => D.plain(s).toLowerCase().replace(/[^\p{L}\p{N}' ]/gu, " ").split(/\s+/).filter(Boolean);
    assert.equal(d.steps[0].slot, "pdSlotBase");
    for(let i = 1; i < d.steps.length; i++) if(d.steps[i].slot !== "pdSlotBase") for(const c of ["en","es","fr","pt"]){
      const a = words(d.steps[i-1][c]), b = words(d.steps[i][c]), m = Math.min(a.length, b.length);
      let pre = 0, post = 0;
      while(pre < m && a[pre] === b[pre]) pre++;
      while(post < m - pre && a[a.length-1-post] === b[b.length-1-post]) post++;
      assert.ok(pre + post >= 1 && Math.max(a.length, b.length) - pre - post <= 6, d.id + " " + c + " changes more than one part: " + D.plain(d.steps[i][c]));
    }
    for(const c of courses){
      assert.ok(d.title[c]?.trim(), d.id + " title " + c);
      assert.ok(d.desc[c]?.trim(), d.id + " desc " + c);
    }
    for(const st of d.steps){
      assert.ok(slots.has(st.slot), d.id + " bad slot " + st.slot);
      for(const c of courses){
        assert.ok(st[c]?.trim(), d.id + " missing " + c);
        const primary = st[c].split("|")[0];
        const matches = [...primary.matchAll(/\[\[([^\]]+)\]\]/g)];
        assert.ok(matches.length >= 1, d.id + " missing [[slot]] in " + c + ": " + primary);
        assert.equal((primary.match(/\[\[/g) || []).length, (primary.match(/\]\]/g) || []).length, d.id + " unbalanced [[ ]] in " + primary);
        const clean = D.plain(st[c]);
        assert.ok(clean && !clean.includes("[[") && !clean.includes("]]"), d.id + " dirty plain " + clean);
      }
      assert.ok(st.zr?.trim(), d.id + " missing zr");
      assert.ok(st.an?.trim(), d.id + " missing an");
      assert.match(st.zh, /\p{Script=Han}/u, d.id + " zh not Han");
      assert.match(st.ar, /\p{Script=Arabic}/u, d.id + " ar not Arabic");
    }
  }
  // Helper matching checks
  const y = D.DRILLS.find(d => d.id === "yesterday").steps[0];
  assert.equal(D.matchesAnswer("fui a casa ayer", y, "es", false), true);
  assert.equal(D.matchesAnswer("Ayer fui a casa.", y, "es", false), true);
  assert.equal(D.matchesAnswer("I went home yesterday", y, "en", false), true);
  assert.equal(D.matchesAnswer("Wo zuotian hui jia le", y, "zh", false), true);
  assert.equal(D.matchesAnswer("Dhahabtu ila al-bayt ams", y, "ar", false), true);
  assert.equal(D.matchesAnswer("completely wrong sentence", y, "es", false), false);
  const d1 = D.DRILLS.find(d => d.id === "day1").steps[2];
  assert.equal(D.matchesAnswer("I'm from Spain", d1, "en", false), true);
  assert.equal(D.matchesAnswer("I am from Spain", d1, "en", false), true);
  // Speech is graded on the exact words: one letter is often the point of the drill
  const at = (id, n) => D.DRILLS.find(d => d.id === id).steps[n];
  for(const [said, st, c] of [["He was at the park this morning", at("yesterday", 6), "en"], ["Él estuvo en el parque esta mañana", at("yesterday", 6), "es"],
    ["Quiere comer", at("wants", 2), "es"], ["Trabaja todos los días", at("routine", 0), "es"], ["I worked every day", at("routine", 0), "en"]])
    assert.equal(D.matchesAnswer(said, st, c, true), false, "wrong answer accepted: " + said);
  assert.equal(D.matchesAnswer("他今天早上在公园", at("yesterday", 6), "zh", true), true, "他 / 她 sound the same");
  assert.equal(D.matchesAnswer("他今天早上在公园", at("yesterday", 6), "zh", false), false);
  for(const d of D.DRILLS) for(const c of courses) for(const st of d.steps){
    assert.equal(D.matchesAnswer(D.plain(st[c]), st, c, true), true, d.id + " own answer " + c);
    // (a question can use the same words as its statement: ¿Ella estuvo…? / Ella estuvo…)
    for(const o of d.steps) if(o !== st && o.slot !== "pdSlotAsk" && st.slot !== "pdSlotAsk") assert.equal(D.matchesAnswer(D.plain(o[c]), st, c, true), false, d.id + " " + c + ": another step's answer accepted");
  }
  assert.equal(D.matchesAnswer("I went hme yesterday", y, "en", false), false);
  w.close();
}

function testGalleryAndRepeatRecall(){
  spoken.length = 0;
  const {w, d, $, q, qa, act, P, D, p} = boot();
  assert.equal(d.querySelectorAll("#practiceRoom").length, 1);
  // Start a solo game to verify isolation
  $("startBtn").click();
  const soloBefore = JSON.stringify(P.S), saveBefore = w.localStorage.getItem(saveKey);
  // Choosing by hand lives in Sandbox
  P.setup.target = "Spanish"; w.__pickMode(9);
  d.querySelector("#customBody [data-pdsand]").click();
  assert.ok(!$("practiceRoom").hidden);
  assert.equal(qa(".msCard").length, 10);
  // Switch speed and persist
  q('[data-spd="fast"]').click();
  assert.equal(w.localStorage.getItem("pgm-pd-speed"), "fast");
  q('[data-spd="off"]').click();
  assert.equal(w.localStorage.getItem("pgm-pd-speed"), "off");
  // Switch course to French
  $("pdCourse").value = "fr";
  $("pdCourse").dispatchEvent(new w.Event("change"));
  assert.equal($("pdCourse").value, "fr");
  // Open "yesterday"
  q('[data-id="yesterday"]').click();
  assert.ok(q(".pdSlot"), "overview should highlight slot");
  act("full");
  // Stage 1: every sentence 3 times aloud, no mic needed
  const frDrill = D.DRILLS.find(x => x.id === "yesterday");
  for(let i = 0; i < 8; i++) for(let rep = 0; rep < 3; rep++){
    assert.ok(!q(".pdMic"), "no mic button when speech isn't supported");
    assert.match(q(".pdRep").textContent, new RegExp(String(rep + 1)));
    assert.ok(q(".pdSlot"), "repeat step should show highlighted slot mark");
    assert.equal(q(".msText").textContent, D.plain(frDrill.steps[i].fr));
    if(i === 0 && rep === 0){
      act("audio");
      assert.ok(spoken.some(u => u.lang === "fr" && u.text === D.plain(frDrill.steps[0].fr)));
    }
    act("next");
    if(rep === 2){   // the same sentence, hidden, before the next one; a miss comes straight back
      assert.equal(q(".pdPrompt").textContent, D.plain(frDrill.steps[i].en));
      assert.ok(!q(".msText"));
      if(i === 1){
        act("reveal"); act("miss"); act("next");
        assert.equal(q(".pdPrompt").textContent, D.plain(frDrill.steps[i].en), "missed: the same sentence again");
      }
      act("reveal"); act("clean");
    }
  }
  // Stage 2: Active recall (target hidden, self-check miss re-queues once with max 2 tries cap)
  let steps = 0, sawRetry = false, missedOnce = false;
  while(q('[data-ms="reveal"]') && steps < 20){
    const cardText = q(".pdCard").textContent;
    assert.ok(q(".pdPrompt"), "recall should show native prompt");
    assert.ok(!q(".msText"), "recall must hide target sentence until reveal");
    if(q(".pdRetryTag")) sawRetry = true;
    // Test typing form-input key safety (1-3 shouldn't click anything)
    if(steps === 0){
      q('[data-how="type"]').click();
      const inp = $("pdTypeInput");
      inp.value = "1";
      inp.dispatchEvent(new w.KeyboardEvent("keydown", {key:"1", bubbles:true, cancelable:true}));
      assert.ok($("pdTypeInput"), "typing digit inside input should not hijack view");
      inp.value = "";
      q('[data-how="speak"]').click();
      assert.ok(!$("pdTypeInput"));
    }
    assert.ok(cardText.length > 0);
    act("reveal");
    assert.ok(q(".pdSlot"), "revealed answer should highlight slot");
    if(!missedOnce){
      missedOnce = true;
      act("miss");
      assert.ok(q(".msMiss") && q(".pdSlot"), "a miss asks for the right sentence aloud");
      act("next");
    } else if(q(".pdRetryTag") || sawRetry){
      act("clean");
    } else {
      act("clean");
    }
    steps++;
  }
  assert.equal(sawRetry, true, "missed card should return later with retry tag");
  assert.ok(q(".pdStats"), "summary screen should render after queue drains");
  assert.equal(p.drills["fr|yesterday"].done, 1);
  assert.equal(p.drills["fr|yesterday"].bestMs, 0, "a run with a miss sets no best time");
  // All 8 sentences saved in Phrasebook
  for(const st of frDrill.steps){
    const key = "fr|" + D.plain(st.fr).toLowerCase();
    assert.ok(p.bank[key], "missing phrasebook entry " + key);
    assert.ok(p.bank[key].m, "missing meaning for " + key);
  }
  // Self-ratings award no XP and don't touch solo game
  assert.equal(p.xp, 0);
  assert.equal(JSON.stringify(P.S), soloBefore);
  assert.equal(w.localStorage.getItem(saveKey), saveBefore);
  // Backup & legacy import check
  const code = P.exportCode();
  p.drills = {};
  assert.equal(P.importCode(code), true);
  assert.equal(p.drills["fr|yesterday"].done, 1);
  const old = JSON.parse(Buffer.from(code.slice(5), "base64").toString());
  delete old.p.drills;
  assert.equal(P.importCode("PGM1:" + Buffer.from(JSON.stringify(old)).toString("base64")), true);
  assert.equal(Object.keys(p.drills).length, 0);
  act("close");
  w.close();
}

function testTypedVerificationAndCaps(){
  const {w, $, q, act, D, p} = boot({how:"type"});
  D.open("es", "yesterday");
  act("recall");
  // Force miss twice on every card? Just miss card 0 twice to verify retry cap terminates cleanly
  const byPrompt = new Map(D.DRILLS.find(d => d.id === "yesterday").steps.map(s => [D.plain(s.en), s]));
  let guard = 0, xpBefore = p.xp, sawTypedOk = false, sawTypedMiss = false, sawHesitate = false;
  while(q('[data-ms="checkType"]') && guard < 35){
    const prompt = q(".pdPrompt").textContent.trim();
    const step = byPrompt.get(prompt);
    assert.ok(step, "unknown prompt " + prompt);
    const inp = $("pdTypeInput");
    if(!sawTypedMiss){
      inp.value = "wrong answer";
      act("checkType");
      assert.ok(q(".msMiss"), "wrong typed answer should show miss");
      sawTypedMiss = true;
      act("next");
    } else if(!sawHesitate){
      inp.value = D.plain(step.es);
      act("checkType");
      assert.ok(q(".msFeedback"), "right typed answer should show match");
      sawHesitate = true;
      act("hesitate");
    } else {
      inp.value = D.plain(step.es);
      inp.dispatchEvent(new w.KeyboardEvent("keydown", {key:"Enter", bubbles:true, cancelable:true}));
      assert.ok(q(".msFeedback") && !q(".msMiss"), "Enter submit should accept exact match");
      sawTypedOk = true;
      act("next");
    }
    guard++;
  }
  assert.equal(sawTypedMiss, true);
  assert.equal(sawHesitate, true);
  assert.equal(sawTypedOk, true);
  assert.ok(p.xp > xpBefore, "verified typed matches should award +5 XP");
  assert.ok(p.drills["es|yesterday"].done === 1);
  // Also test max 2-try cap with self-check misses on every turn
  D.how("speak");
  D.open("zh", "day1");
  assert.ok(q('[data-ms="speed"]').disabled, "speed is for sentences already learned");
  act("recall");
  let misses = 0;
  while(q('[data-ms="reveal"]') && misses < 40){
    act("reveal");
    if(misses++ < 20){ act("miss"); act("next"); } else act("clean");
  }
  assert.equal(misses, 28, "misses keep coming back until each of the 8 is right");
  assert.ok(q(".pdStats"), "summary once everything has been recalled");
  D.open("zh", "day1");
  assert.ok(!q('[data-ms="speed"]').disabled, "a finished drill unlocks speed");
  assert.equal(p.drills["zh|day1"].bestMs, 0, "a run with misses is not a best time");
  // Speed badge: not for a run with a miss, yes for eight first-try answers
  p.drills["es|day1"] = {done:1, bestMs:0, fast:false, last:""};
  const speedRun = miss => {
    D.open("es", "day1"); act("speed");
    assert.ok($("pdTimerBar"));
    let k = 0;
    while(q('[data-ms="reveal"]') && k++ < 30){ act("reveal"); if(miss && k === 1){ act("miss"); act("next"); } else act("clean"); }
  };
  speedRun(true);
  assert.equal(p.drills["es|day1"].fast, false, "a miss must not clear the speed drill");
  assert.equal(p.drills["es|day1"].bestMs, 0);
  speedRun(false);
  assert.equal(p.drills["es|day1"].fast, true);
  assert.ok(p.drills["es|day1"].bestMs > 0);
  // With a speed chosen: recall runs without a clock, then the speed round follows
  D.open("es", "plans"); q('[data-spd="fast"]').click(); act("recall");
  assert.ok(!$("pdTimerBar"), "recall itself has no clock");
  for(let k = 0; k < 8; k++){ act("reveal"); act("clean"); }
  assert.ok($("pdTimerBar"), "speed round starts once all 8 are recalled");
  for(let k = 0; k < 8; k++){ act("reveal"); act("clean"); }
  assert.ok(q(".pdStats"));
  D.open("es", "plans"); q('[data-spd="off"]').click();
  // "My answer was right": counts as recalled, doesn't come back, earns no XP
  D.how("type");
  D.open("es", "wants"); act("recall");
  const xpWas = p.xp;
  let asked = 0;
  while(q('[data-ms="checkType"]') && asked < 20){
    $("pdTypeInput").value = "otra forma"; act("checkType"); act("wasRight"); asked++;
  }
  assert.equal(asked, 8, "overridden misses must not come back");
  assert.match(q(".pdStat b").textContent, /^8\/8$/);
  assert.equal(p.xp, xpWas);
  // Check Mandarin readings saved in Phrasebook
  const zhStep = D.DRILLS.find(d => d.id === "day1").steps[0];
  const entry = p.bank["zh|" + D.plain(zhStep.zh).toLowerCase()];
  assert.equal(entry.reading, zhStep.zr);
  w.close();
}

// Typing is the default: the sentence is typed three times, a miss is typed once, and the choice is remembered.
async function testTypingByDefault(){
  const {w, d, $, q, qa, act, D, p} = boot({how:null});
  const drill = D.DRILLS.find(x => x.id === "day1");
  const enter = val => { const i = $("pdTypeInput"); i.value = val; i.dispatchEvent(new w.KeyboardEvent("keydown", {key:"Enter", bubbles:true, cancelable:true})); };
  $("pdOpen").click();
  // its own page: the menu is gone, the game's top bar and card are there
  assert.equal($("menu").hidden, true);
  assert.ok(q(".hud .badge") && q(".challenge .ch-head") && qa(".msTrack i").length === 8);
  assert.equal(q('[data-how="type"]').getAttribute("aria-pressed"), "true");
  assert.ok(!q('[data-ms="next"]') && !q(".pdMic"));
  assert.equal(d.activeElement, $("pdTypeInput"));
  enter("");
  enter("algo mal");
  assert.ok(q(".pdCheckFb.miss"));
  assert.equal($("pdTypeInput").value, "algo mal", "the text stays so it can be fixed");
  assert.match(q(".pdRep").textContent, /1.*3/);
  // accent keys
  $("pdTypeInput").value = ""; q('[data-k="ñ"]').click();
  assert.equal($("pdTypeInput").value, "ñ");
  drill.steps.forEach((st, i) => {
    assert.equal(q(".msText").textContent, D.plain(st.es));
    for(let r = 1; r <= 3; r++){
      assert.match(q(".pdRep").textContent, new RegExp(r + ".*3"));
      const box = $("pdTypeInput");
      enter(D.plain(st.es));
      if(r < 3) assert.ok($("pdTypeInput") === box && box.value === "", "the box stays put between repetitions");
    }
    // that one sentence from memory; it has to be right before the next one comes
    const xp = p.xp;
    assert.equal(q(".pdPrompt").textContent, D.plain(st.en));
    assert.ok(!q(".msText"));
    if(i === 2){
      enter("nada"); assert.ok(q(".msMiss"));
      enter(D.plain(st.es));
      assert.equal(q(".pdPrompt").textContent, D.plain(st.en), "typed right, then from memory again");
    }
    enter(D.plain(st.es));
    assert.match(q(".msFeedback").textContent, new RegExp("queue.*" + (i + 1) + ".*8"));
    assert.ok(!q('[data-ms="hesitate"]'));
    assert.equal(p.xp, xp, "XP comes from the queue, not from copying");
    act("next");
    assert.equal(qa(".msTrack i.on").length, i < 7 ? i + 2 : 1);
    if(i < 7) assert.match(q(".pdNote").textContent, new RegExp((i + 1) + " of 8"));
  });
  assert.match($("msHeading").textContent, /queue/i);
  assert.notEqual(q(".pdPrompt").textContent, D.plain(drill.steps[7].en), "the queue doesn't open with the sentence just done");
  // from memory; giving up shows it, asks for it typed once, and brings it back
  assert.ok(q(".pdPrompt") && !q(".msText"));
  const by = new Map(drill.steps.map(s => [D.plain(s.en), s])), cur = () => by.get(q(".pdPrompt").textContent.trim());
  const first = cur();
  act("reveal");
  assert.ok(q(".msMiss") && !q('[data-ms="clean"]'), "no self-rating when typing");
  enter("nada"); assert.ok(q(".pdCheckFb.miss"));
  enter(D.plain(first.es));
  assert.ok(q(".pdPrompt"));
  let back = 0, n = 0;
  while(!$("pdTimerBar") && n++ < 20){ if(cur() === first) back++; enter(D.plain(cur().es)); act("next"); }
  assert.equal(back, 1);
  // the clock leaves time to type: 8 s to think plus 0.3 s a letter
  assert.equal(parseFloat($("pdTimerSec").textContent), Math.round((8000 + 300 * D.plain(cur().es).length) / 100) / 10);
  // switching to speaking keeps the place and is remembered
  const prompt = q(".pdPrompt").textContent;
  q('[data-how="speak"]').click();
  assert.equal(q(".pdPrompt").textContent, prompt);
  assert.ok(!$("pdTypeInput") && q('[data-ms="reveal"]'));
  assert.equal(w.localStorage.getItem("pgm-pd-how"), "speak");
  act("close");
  assert.equal($("menu").hidden, false);
  assert.equal($("practiceRoom").hidden, true);
  // pinyin and transliteration count, so nobody needs another keyboard
  D.how("type");
  for(const [c, r] of [["zh", "zr"], ["ar", "an"]]) for(const x of D.DRILLS) for(const st of x.steps) assert.ok(D.matchesAnswer(st[r], st, c, false), c + " " + st[r]);
  w.close();
}

async function testVoiceMockAndLocales(){
  const mockVoice = {calls:[], queue:[
    {results:["Je suis allé au parc hier"]},
    {results:["wrong phrase"]},
    {results:["Je suis rentré à la maison hier"]}
  ]};
  const {w, q, act, D, p} = boot({mockVoice});
  const byPrompt = new Map(D.DRILLS.find(d => d.id === "yesterday").steps.map(s => [D.plain(s.en), s]));
  const expectedLocales = {es:"es-MX", en:"en-US", fr:"fr-FR", pt:"pt-BR", zh:"zh-CN", ar:"ar-SA"};
  // Check VOICE.locale for all 6 courses via SpeechRecognition call
  for(const [c, exp] of Object.entries(expectedLocales)){
    mockVoice.queue.push({results:["test"]});
    D.open(c, "day1");
    act("full");
    act("mic");
    await new Promise(r => setTimeout(r, 25));
    const got = mockVoice.calls[mockVoice.calls.length - 1].lang;
    assert.ok(got.toLowerCase().startsWith(c + "-") || got === exp, c + " locale got " + got);
  }
  // Test matching and non-matching spoken transcript in recall
  mockVoice.queue = [];
  D.open("fr", "yesterday");
  act("recall");
  const firstPrompt = q(".pdPrompt").textContent.trim();
  const firstStep = byPrompt.get(firstPrompt);
  mockVoice.queue.push({results:[D.plain(firstStep.fr)]});
  act("speak");
  await new Promise(r => setTimeout(r, 30));
  assert.ok(q(".msFeedback") && !q(".msMiss"), "matching spoken answer should pass");
  act("next");
  mockVoice.queue.push({results:["bonjour tout le monde"]});
  act("speak");
  await new Promise(r => setTimeout(r, 30));
  assert.ok(q(".msMiss"), "non-matching spoken answer should miss and re-queue");
  act("next");
  assert.ok(q('[data-ms="reveal"]'), "should move to next recall card");
  act("close");
  // Speed round: right but far over the clock counts as slow and comes back
  p.drills["fr|yesterday"] = {done:1, bestMs:0, fast:false, last:""};
  D.open("fr", "yesterday");
  act("speed");
  const slowPrompt = q(".pdPrompt").textContent.trim(), realNow = w.Date.now;
  mockVoice.queue = [{results:[D.plain(byPrompt.get(slowPrompt).fr)]}];
  act("speak");
  w.Date.now = () => realNow.call(w.Date) + 20000;
  await new Promise(r => setTimeout(r, 30));
  w.Date.now = realNow;
  assert.ok(q(".msFeedback") && !q(".msMiss") && !q('[data-ms="hesitate"]'), "slow is not wrong, but it returns");
  act("next");
  const seen = [];
  while(q('[data-ms="reveal"]') && seen.length < 20){ seen.push(q(".pdPrompt").textContent.trim()); act("reveal"); act("clean"); }
  assert.ok(seen.includes(slowPrompt), "slow sentence came back");
  assert.equal(p.drills["fr|yesterday"].fast, false);
  w.close();
}

async function testSpeedTimerAndCleanup(){
  const {w, $, q, act, D, p} = boot();
  p.drills["es|day1"] = {done:1, bestMs:0, fast:false, last:""};
  D.open("es", "day1");
  // Set Brutal 3.5s speed pressure
  q('[data-spd="brutal"]').click();
  act("speed");
  assert.ok($("pdTimerBar") && $("pdTimerSec"), "speed drill should display countdown timer");
  // Close mid-timer and confirm no error fires after 3.8s
  act("close");
  // Re-open with short fake clock check by advancing Date.now temporarily
  D.open("es", "day1");
  act("speed");
  const realNow = w.Date.now;
  let fakeOffset = 0;
  w.Date.now = () => realNow.call(w.Date) + fakeOffset;
  await new Promise(r => setTimeout(r, 120));
  fakeOffset = 5000;
  await new Promise(r => setTimeout(r, 180));
  w.Date.now = realNow;
  assert.ok(q(".msMiss"), "timer expiry should show timeout banner and reveal answer");
  assert.ok(q(".pdSlot"), "timeout reveal should show highlighted sentence");
  act("close");
  w.close();
}

async function testDeepLinkAndAllUiLanguages(){
  const {w, $, q, act} = boot({hash:"#drills/fr/yesterday"});
  await new Promise(r => w.addEventListener("load", r, {once:true}));
  assert.ok(!$("practiceRoom").hidden, "deep link should open practiceRoom");
  assert.match(q(".msCtx").textContent, /French|Français/i);
  assert.match(q(".pdPrev").textContent, /Hier et les lieux|Yesterday/i);
  assert.ok(!q(".msCard") && !q("[data-spd]"), "the link starts the drill itself");
  assert.equal(w.localStorage.getItem(saveKey), null, "deep link must not touch solo save");
  act("close");
  w.close();

  for(const ui of ["en","es","fr","pt","zh","ar"]){
    const ctx = boot({uiCode:ui});
    ctx.$("pdOpen").click();
    assert.ok(ctx.q(".pdPrev") && ctx.q(".pdRep"), ui + " card starts a drill");
    assert.ok(!/undefined|\{\w+\}|pdWhy/.test(ctx.$("practiceRoom").textContent), ui + " auto drill unresolved token");
    ctx.D.open("es");
    const txt = ctx.$("practiceRoom").textContent;
    assert.ok(!/undefined|\{\w+\}/.test(txt), ui + " gallery unresolved token");
    assert.equal(ctx.qa(".msCard").length, 10, ui + " gallery card count");
    ctx.q('[data-id="day1"]').click();
    assert.ok(!/undefined|\{\w+\}/.test(ctx.$("practiceRoom").textContent), ui + " overview unresolved token");
    ctx.act("full");
    assert.ok(!/undefined|\{\w+\}/.test(ctx.$("practiceRoom").textContent), ui + " repeat unresolved token");
    ctx.act("skip");
    assert.ok(!/undefined|\{\w+\}/.test(ctx.$("practiceRoom").textContent), ui + " recall unresolved token");
    ctx.act("close");
    ctx.w.close();
  }
}

/* The card starts a drill the game has chosen: no pattern list, stage buttons or speed row. */
function testGamePicks(){
  const {w, $, q, act, D, p, P} = boot();
  const day = n => { const x = new Date(); x.setDate(x.getDate() - n); return x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"); };
  const set = o => { p.drills = Object.fromEntries(Object.entries(o).map(([k, v]) => ["es|" + k, Object.assign({done:1, bestMs:0, fast:false, last:day(0), miss:0, pace:0}, v)])); };
  const pick = () => { const x = D.pickNext("es"); return [x.d.id, x.why, x.stage, x.ms]; };
  const noChoice = () => assert.ok(!q(".msCard") && !q("[data-spd]") && !q('[data-ms="back"]') && !q('[data-ms="faster"]'), "nothing to pick outside Sandbox");
  P.setup.target = "Spanish"; P.setup.level = "A1";
  p.drills = {};
  assert.deepEqual(pick(), ["day1", "pdWhyNew", "repeat", 8000]);
  P.setup.level = "B1"; assert.equal(pick()[0], "reasons", "starts at the menu's level");
  set({reasons:{}, past:{}, hypo:{}}); assert.equal(pick()[0], "day1", "then the levels below");
  P.setup.level = "A1";
  set({day1:{}}); assert.equal(pick()[0], "yesterday", "drilled today: not due");
  set({day1:{last:day(1), pace:1}}); assert.deepEqual(pick(), ["day1", "pdWhyDue", "recall", 5000]);
  set({day1:{done:2, last:day(2)}}); assert.equal(pick()[0], "yesterday", "the second review waits 3 days");
  set({day1:{done:2, last:day(3), pace:3}}); assert.deepEqual(pick(), ["day1", "pdWhyDue", "recall", 3500]);
  set({day1:{last:day(9)}, wants:{done:4, last:day(1), miss:5}}); assert.deepEqual(pick().slice(0, 3), ["wants", "pdWhyWeak", "repeat"], "weak ones first");
  set(Object.fromEntries(D.DRILLS.map((x, i) => [x.id, {done:3, last:day(i === 4 ? 5 : 1)}])));
  assert.deepEqual(pick().slice(0, 2), [D.DRILLS[4].id, "pdWhyMore"], "nothing new or due: the oldest");
  p.drills = {"es|day1":{done:1, bestMs:2000, fast:true, last:day(1)}};   // saved by 3.7.3
  assert.deepEqual(pick(), ["day1", "pdWhyDue", "recall", 3500]);
  p.drills = {"es|day1":"x", "es|yesterday":{done:1, last:"never", pace:9, miss:-2}};
  assert.deepEqual(pick().slice(0, 1), ["yesterday"], "damaged records don't break it");

  // A whole drill from the card: three stages, then the next pattern
  p.drills = {};
  $("pdOpen").click(); noChoice();
  assert.match(q(".pdPrev").textContent, /New pattern/);
  for(let i = 0; i < 24; i++){ act("next"); noChoice(); if(i % 3 === 2){ act("reveal"); noChoice(); act("clean"); } }
  assert.ok(!$("pdTimerBar"), "recall has no clock");
  let k = 0;
  while(!$("pdTimerBar") && k++ < 30){ act("reveal"); noChoice(); if(k <= 3){ act("miss"); act("next"); } else act("clean"); }
  assert.ok($("pdTimerBar"), "the speed round follows by itself");
  while(q('[data-ms="reveal"]') && k++ < 60){ act("reveal"); act("clean"); }
  assert.ok(q(".pdStats")); noChoice();
  assert.equal(p.drills["es|day1"].miss, 3, "misses of the recall round, not of the speed round");
  assert.equal(p.drills["es|day1"].pace, 1, "Steady cleared");
  assert.equal(p.drills["es|day1"].fast, false);
  act("nextPattern"); noChoice();
  assert.ok(q(".pdRep"), "the next pattern starts by itself");
  assert.match(q(".pdPrev").textContent, new RegExp(D.DRILLS[1].title.en.split(" ")[0]));
  act("close");
  // Missing half a speed round slows the next one down
  set({day1:{done:2, last:day(5), pace:2}});
  D.auto("fr"); D.auto("es");
  assert.match(q(".pdPrev").textContent, /review/i);
  for(k = 0; k < 8; k++){ act("reveal"); act("clean"); }
  k = 0; let missed = 0;
  while(q('[data-ms="reveal"]') && k++ < 40){ const again = !!q(".pdRetryTag"); act("reveal"); if(!again && missed < 4){ missed++; act("miss"); act("next"); } else act("clean"); }
  assert.equal(p.drills["es|day1"].pace, 1);
  // From Sandbox everything can be chosen again
  D.open("es"); assert.ok(q("[data-spd]") && q(".msCard"));
  w.close();
}

(async () => {
  testDataIntegrity();
  testGamePicks();
  testGalleryAndRepeatRecall();
  testTypedVerificationAndCaps();
  await testTypingByDefault();
  await testVoiceMockAndLocales();
  await testSpeedTimerAndCleanup();
  await testDeepLinkAndAllUiLanguages();
  assert.deepEqual(errors, [], "runtime errors: " + errors.join("; "));
  console.log("test49: Pattern Drills OK (data, the game picks the drill, choosing only in Sandbox, repeat/recall, one change per step, misses return until right, speed last, type/mic grading, speed timer, phrasebook, backup, deep link, 6 UI locales)");
  process.exit(0);
})();
