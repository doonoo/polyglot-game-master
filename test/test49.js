/* Pattern Drills: substitution repetition, active recall, speed pressure, voice/type grading, and persistence. */
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const {JSDOM} = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "../www/index.html"), "utf8");
const profileKey = "pgm-pb-profile", saveKey = "pgm-pb-save";
const errors = [], spoken = [];

function boot({hash = "", profile, uiCode, mockVoice} = {}){
  const dom = new JSDOM(html, {
    runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/" + hash,
    beforeParse(w){
      w.__PGM_TEST = true;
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
      w.scrollTo = w.HTMLElement.prototype.scrollIntoView = () => {};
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
    assert.equal(d.steps.length, 6, d.id + " step count");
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
  assert.equal(D.matchesAnswer("Wo zuotian qu le jia", y, "zh", false), true);
  assert.equal(D.matchesAnswer("Dhahabtu ila al-bayt ams", y, "ar", false), true);
  assert.equal(D.matchesAnswer("completely wrong sentence", y, "es", false), false);
  const d1 = D.DRILLS.find(d => d.id === "day1").steps[1];
  assert.equal(D.matchesAnswer("I'm from Spain", d1, "en", false), true);
  assert.equal(D.matchesAnswer("I am from Spain", d1, "en", false), true);
  // Speech is graded on the exact words: one letter is often the point of the drill
  const at = (id, n) => D.DRILLS.find(d => d.id === id).steps[n];
  for(const [said, st, c] of [["He went to work this morning", at("yesterday", 5), "en"], ["Él fue al trabajo esta mañana", at("yesterday", 5), "es"],
    ["Quiere comer", at("wants", 3), "es"], ["Trabaja todos los días", at("routine", 0), "es"], ["I worked every day", at("routine", 0), "en"]])
    assert.equal(D.matchesAnswer(said, st, c, true), false, "wrong answer accepted: " + said);
  assert.equal(D.matchesAnswer("他今天早上去了公司", at("yesterday", 5), "zh", true), true, "他 / 她 sound the same");
  assert.equal(D.matchesAnswer("他今天早上去了公司", at("yesterday", 5), "zh", false), false);
  for(const d of D.DRILLS) for(const c of courses) for(const st of d.steps){
    assert.equal(D.matchesAnswer(D.plain(st[c]), st, c, true), true, d.id + " own answer " + c);
    for(const o of d.steps) if(o !== st) assert.equal(D.matchesAnswer(D.plain(o[c]), st, c, true), false, d.id + " " + c + ": another step's answer accepted");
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
  $("pdOpen").click();
  assert.ok($("practiceRoom").hasAttribute("open"));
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
  // Stage 1: Repeat (6 steps)
  const frDrill = D.DRILLS.find(x => x.id === "yesterday");
  for(let i = 0; i < 6; i++){
    assert.ok(q(".pdSlot"), "repeat step should show highlighted slot mark");
    assert.equal(q(".msText").textContent, D.plain(frDrill.steps[i].fr));
    if(i === 0){
      act("audio");
      assert.ok(spoken.some(u => u.lang === "fr" && u.text === D.plain(frDrill.steps[0].fr)));
    }
    act("next");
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
      act("toggleType");
      const inp = $("pdTypeInput");
      inp.value = "1";
      inp.dispatchEvent(new w.KeyboardEvent("keydown", {key:"1", bubbles:true, cancelable:true}));
      assert.ok($("pdTypeInput"), "typing digit inside input should not hijack view");
      inp.value = "";
      act("toggleType");
    }
    assert.ok(cardText.length > 0);
    act("reveal");
    assert.ok(q(".pdSlot"), "revealed answer should highlight slot");
    if(!missedOnce){
      missedOnce = true;
      act("miss");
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
  // All 6 sentences saved in Phrasebook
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
  const {w, $, q, act, D, p} = boot();
  D.open("es", "yesterday");
  act("recall");
  // Force miss twice on every card? Just miss card 0 twice to verify retry cap terminates cleanly
  const byPrompt = new Map(D.DRILLS.find(d => d.id === "yesterday").steps.map(s => [D.plain(s.en), s]));
  let guard = 0, xpBefore = p.xp, sawTypedOk = false, sawTypedMiss = false, sawHesitate = false;
  while(q('[data-ms="toggleType"]') && guard < 25){
    const prompt = q(".pdPrompt").textContent.trim();
    const step = byPrompt.get(prompt);
    assert.ok(step, "unknown prompt " + prompt);
    act("toggleType");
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
  D.open("zh", "day1");
  act("recall");
  let misses = 0;
  while(q('[data-ms="reveal"]') && misses < 30){
    act("reveal");
    act("miss");
    misses++;
  }
  assert.equal(misses, 12, "6 cards x max 2 tries = 12 reps");
  assert.ok(q(".pdStats"), "summary must appear after retry cap");
  assert.equal(p.drills["zh|day1"].bestMs, 0, "missing everything is not a best time");
  // Speed badge: not for a missed run, yes for six first-try answers
  const speedRun = rate => { D.open("es", "day1"); act("speed"); let k = 0; while(q('[data-ms="reveal"]') && k++ < 30){ act("reveal"); act(rate); } };
  speedRun("miss");
  assert.equal(p.drills["es|day1"].fast, false, "missing everything must not clear the speed drill");
  assert.equal(p.drills["es|day1"].bestMs, 0);
  speedRun("clean");
  assert.equal(p.drills["es|day1"].fast, true);
  assert.ok(p.drills["es|day1"].bestMs > 0);
  // "My answer was right": counts as recalled, doesn't come back, earns no XP
  D.open("es", "wants"); act("recall");
  const xpWas = p.xp;
  let asked = 0;
  while(q('[data-ms="toggleType"]') && asked < 20){
    act("toggleType"); $("pdTypeInput").value = "otra forma"; act("checkType"); act("wasRight"); asked++;
  }
  assert.equal(asked, 6, "overridden misses must not come back");
  assert.match(q(".pdStat b").textContent, /^6\/6$/);
  assert.equal(p.xp, xpWas);
  // Check Mandarin readings saved in Phrasebook
  const zhStep = D.DRILLS.find(d => d.id === "day1").steps[0];
  const entry = p.bank["zh|" + D.plain(zhStep.zh).toLowerCase()];
  assert.equal(entry.reading, zhStep.zr);
  w.close();
}

async function testVoiceMockAndLocales(){
  const mockVoice = {calls:[], queue:[
    {results:["Je suis allé au parc hier"]},
    {results:["wrong phrase"]},
    {results:["Je suis rentré à la maison hier"]}
  ]};
  const {w, q, act, D} = boot({mockVoice});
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
  w.close();
}

async function testSpeedTimerAndCleanup(){
  const {w, $, q, act, D} = boot();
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
  assert.ok($("practiceRoom").hasAttribute("open"), "deep link should open practiceRoom");
  assert.match(q(".msTop small").textContent, /French|Français/i);
  assert.match($("msHeading").textContent, /Hier et les lieux|Yesterday/i);
  assert.equal(w.localStorage.getItem(saveKey), null, "deep link must not touch solo save");
  act("close");
  w.close();

  for(const ui of ["en","es","fr","pt","zh","ar"]){
    const ctx = boot({uiCode:ui});
    ctx.$("pdOpen").click();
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

(async () => {
  testDataIntegrity();
  testGalleryAndRepeatRecall();
  testTypedVerificationAndCaps();
  await testVoiceMockAndLocales();
  await testSpeedTimerAndCleanup();
  await testDeepLinkAndAllUiLanguages();
  assert.deepEqual(errors, [], "runtime errors: " + errors.join("; "));
  console.log("test49: Pattern Drills OK (data, repeat/recall, retry cap, type/mic grading, speed timer, phrasebook, backup, deep link, 6 UI locales)");
  process.exit(0);
})();
