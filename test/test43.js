/* Dialogues' branching scenes (once Real-life missions), resumable routes, and spaced Phrasebook recall on the shipped bundle. */
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const {JSDOM} = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "../www/index.html"), "utf8");
const errors = [], spoken = [];
const profileKey = "pgm-pb-profile", saveKey = "pgm-pb-save";
function boot(hash = "", profile, spanish = false){
  const dom = new JSDOM(html, {
    runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/" + hash,
    beforeParse(w){
      w.__PGM_TEST = true;
      if(profile) w.localStorage.setItem(profileKey,profile);
      if(spanish) w.localStorage.setItem("pgm-ui",JSON.stringify({code:"es",name:"Spanish"}));
      w.SpeechSynthesisUtterance = function(text){ this.text = text; };
      w.speechSynthesis = {cancel(){}, getVoices(){ return []; }, addEventListener(){},
        speak(u){ spoken.push(u); if(u.onend) u.onend(); }};
      w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
      w.scrollTo = w.HTMLElement.prototype.scrollIntoView = () => {};
      w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})});
      w.addEventListener("error", e => errors.push(e.message));
    }
  });
  const w = dom.window, d = w.document, $ = id => d.getElementById(id);
  const q = s => $("practiceRoom").querySelector(s);
  const click = s => {
    const b = q(s);
    assert.ok(b && !b.disabled, "expected active " + s + " on " + $("practiceRoom").textContent.slice(0,110));
    b.click();
  };
  const act = name => click('[data-ms="' + name + '"]'), pick = i => click('[data-i="' + i + '"]');
  return {w, d, $, q, click, act, pick, P:w.__pgm, M:w.__missions, p:w.__pgm.profile};
}

function routes(){
  const {w,d,$,q,act,pick,click,P,M,p} = boot();
  const courses = ["es","en","fr","pt","zh","ar"];
  assert.equal(M.MISSIONS.length,8);
  assert.equal(new Set(M.MISSIONS.map(m => m.id)).size,8);
  for(const level of ["A1","A2","B1","B2"]) assert.equal(M.MISSIONS.filter(m => m.lv === level).length,2);
  for(const m of M.MISSIONS){
    const rows = [m.open,...m.paths,...m.turns.flatMap(t => [...t.ask,...t.replies])];
    assert.equal(rows.length,13);
    for(const row of rows){
      for(const k of [...courses,"zr","an"]) assert.ok(row[k]?.trim(),m.id + " " + k);
      assert.match(row.ar,/\p{Script=Arabic}/u);
      assert.match(row.zh,/\p{Script=Han}/u);
    }
    for(const t of m.turns){
      for(const c of courses){
        assert.equal(new Set(t.replies.map(r => r[c])).size,3);
        assert.notEqual(t.ask[0][c],t.ask[1][c]);
      }
    }
  }
  // They are scenes of Dialogues, not a mode or a menu button of their own: chips next to the level's other scenes
  assert.equal($("msOpen"),null);
  assert.equal($("msDialogues"),null);
  assert.equal([...d.querySelectorAll("#modes > .mode")].pop().id,"pdOpen");
  const chips = () => [...d.querySelectorAll('#dlgPickRow [data-dsc^="ms:"]')];
  const plain = w.__dlg.DLG;
  for(const lv of ["A1","A2","B1","B2"]){
    P.setup.level = lv; w.__pickMode(12);
    assert.deepEqual(chips().map(b => b.dataset.dsc),[...M.MISSIONS].filter(m => m.lv === lv).map(m => "ms:"+m.id));
    assert.equal(d.querySelectorAll("#dlgPickRow [data-dsc]").length,1 + plain.filter(x => x.lv === lv).length + 2);
  }
  assert.match($("dlgHow").textContent,/🔀/);
  // Pick one, Start opens it without starting a run, and Back returns to its level in Dialogues
  chips()[0].click();
  assert.deepEqual([...d.querySelectorAll('#dlgPickRow [aria-pressed="true"]')].map(b => b.dataset.dsc),["ms:bill"]);
  $("startBtn").click();
  assert.match($("msHeading").textContent,/🧾|bill/i);
  assert.ok(!P.S || P.S.status !== "playing");
  P.setup.level = "A1";
  act("back");
  assert.equal($("practiceRoom").hasAttribute("open"),false);
  assert.equal(P.setup.mode,12);
  assert.equal(P.setup.level,"B2");
  // An ordinary pick still starts a run, and so does a leftover pick from another level
  P.setup.level = "A1"; w.__pickMode(12);
  $("startBtn").click();
  assert.equal($("practiceRoom").hasAttribute("open"),false);
  assert.equal(P.S.mode,12);
  assert.equal(P.S.dlg.order.length,w.__dlg.DLG_RUN);
  $("menuBtn").click();
  w.__pickMode(1);
  P.S.status = "conquered";
  // Model a game already in progress, including its own independent save.
  $("startBtn").click();
  const solo = JSON.stringify(P.S), stored = w.localStorage.getItem(saveKey);
  assert.ok(stored && solo);
  const before = p.answered;
  for(const c of courses){
    for(const m of M.MISSIONS){
      for(const i of [0,1]){
        M.open(c,m.id);
        assert.equal(q(".msBubble .msText").textContent,m.open[c]);
        assert.equal(q(".msText").getAttribute("dir"),"auto");
        if(c === "zh" || c === "ar") assert.equal(q(".msBubble small").textContent,c === "zh" ? m.open.zr : m.open.an);
        act("gloss");
        assert.equal(d.querySelectorAll(".msGloss:not([hidden])").length,3);
        assert.equal(q(".msGloss").textContent,m.open[c === "en" ? "es" : "en"]);
        const xp = p.xp, n = p.answered;
        pick(i);
        assert.equal(p.xp,xp);
        assert.equal(p.answered,n);
        for(const turn of m.turns){
          assert.equal(q(".msBubble .msText").textContent,turn.ask[i][c]);
          act("gloss");
          assert.equal(d.querySelectorAll(".msGloss:not([hidden])").length,1);
          const answer = q('[data-i="' + i + '"]');
          assert.equal(answer.querySelector(".msText").textContent,turn.replies[i][c]);
          answer.click();
          answer.click(); // detached button cannot award twice
          assert.ok($("msHeading").textContent.includes("+10 XP"));
          act("next");
        }
        assert.equal(p.answered,n+2);
        assert.equal(p.missions[c+"|"+m.id].run,null);
        assert.equal(p.missions[c+"|"+m.id].best[i],2);
        assert.equal(q(".msFeedback b").textContent,m.ends[i].en);
        for(const row of [m.paths[i], ...m.turns.map(t => t.replies[i])]){
          const entry = p.bank[c+"|"+row[c].toLowerCase()];
          assert.equal(entry.m,row[c === "en" ? "es" : "en"]);
          if(c === "zh" || c === "ar") assert.equal(entry.reading,c === "zh" ? row.zr : row.an);
        }
        act("close");
      }
      assert.equal(M.progress(m,c).best.join(),"2,2");
    }
  }
  assert.equal(p.answered,before+192);
  assert.equal(JSON.stringify(P.S),solo);
  assert.equal(w.localStorage.getItem(saveKey),stored);
  w.close();
}

async function resume(){
  const a = boot();
  a.M.open("es","rain");
  a.act("audio");
  assert.ok(spoken.some(u => u.lang.startsWith("es") && u.text === a.M.MISSIONS[3].open.es));
  a.pick(1);
  a.pick(2);
  assert.ok(a.q(".msMiss"));
  assert.equal(a.p.answered,1);
  assert.equal(a.p.xp,0);
  const saved = a.w.localStorage.getItem(profileKey);
  a.w.close();
  const {w,d,$,q,act,pick,P,p} = boot("#missions/es/rain",saved,true);
  await new Promise(r => w.addEventListener("load",r,{once:true}));
  assert.ok($("practiceRoom").hasAttribute("open"));
  assert.match($("msHeading").textContent,/Cambio de planes/);
  assert.equal(P.setup.target,"English");
  assert.equal(q('[data-i="2"]').disabled,true);
  assert.ok(q(".msMiss"));
  act("change");
  pick(1);
  pick(0);
  pick(1);
  assert.equal(p.xp,0);
  assert.equal(p.answered,1);
  act("close");
  const backup = P.exportCode();
  p.missions = {};
  assert.equal(P.importCode(backup),true);
  assert.equal(p.missions["es|rain"].run.step,1);
  // The unfinished scene is marked on its Dialogues chip, and Start resumes it
  $("targetSel").value = "Spanish";
  $("targetSel").dispatchEvent(new w.Event("change"));
  P.setup.level = "A2"; w.__pickMode(12);
  assert.match(d.querySelector('[data-dsc="ms:rain"]').textContent,/▶/);
  d.querySelector('[data-dsc="ms:rain"]').click();
  $("startBtn").click();
  const number = q('[data-i="1"]').dataset.number;
  $("msHeading").dispatchEvent(new w.KeyboardEvent("keydown",{key:number,bubbles:true,cancelable:true}));
  assert.equal(p.answered,2);
  assert.equal(p.xp,10);
  assert.equal(p.missions["es|rain"].best[1],1);
  act("next");
  assert.equal(Object.keys(p.bank).length,3);
  act("review");
  for(let i=0; i<4; i++){
    assert.ok(!q(".msAnswer"));
    act("reveal");
    assert.ok(q(".msAnswer"));
    act(i === 0 || i === 3 ? "miss" : "got");
  }
  assert.equal(p.answered,2);
  assert.equal(p.xp,10);
  assert.equal(Object.values(p.bank).filter(e => e.box === 0).length,1);
  assert.equal(Object.values(p.bank).filter(e => e.box === 1).length,2);
  act("back");
  assert.ok(q('[data-ms="again"]'));
  $("msHeading").dispatchEvent(new w.KeyboardEvent("keydown",{key:"Escape",bubbles:true,cancelable:true}));
  assert.equal($("practiceRoom").hasAttribute("open"),false);
  const old = JSON.parse(Buffer.from(P.exportCode().slice(5),"base64").toString());
  delete old.p.missions;
  assert.equal(P.importCode("PGM1:" + Buffer.from(JSON.stringify(old)).toString("base64")),true);
  assert.equal(Object.keys(p.missions).length,0);
  assert.equal(d.querySelectorAll("#practiceRoom").length,1);
  w.close();
}

function review(){
  const {w,$,q,act,p,P} = boot();
  $("bookBtn").click();
  assert.equal($("reviewBtn").hidden,true);
  $("bookBack").click();
  const day = n => {
    const d = new Date(); d.setDate(d.getDate()+n);
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
  };
  const put = (word,props) => p.bank["es|"+word] = {l:"es",w:word,m:"Meaning",x:0,s:10,...props};
  const overdue = put("uno",{due:day(-1),box:1,x:1});
  const future = put("dos",{due:day(3),box:2});
  put("sin",{m:""});
  put("same",{m:"same"});
  for(let i=0;i<6;i++) put("otro"+i);
  p.bank["en|tea"] = {w:"tea",m:"té",l:"en",x:0,s:1};
  $("bookBtn").click();
  assert.match($("reviewBtn").textContent,/5 · 7 due/);
  $("reviewBtn").click();
  for(let i=0;i<5;i++){ act("reveal"); act("got"); }
  assert.equal(overdue.due,day(3));
  assert.equal(overdue.box,2);
  act("more");
  for(let i=0;i<2;i++){ act("reveal"); act("got"); }
  assert.equal(q('[data-ms="more"]'),null);
  act("back");
  assert.match($("reviewBtn").textContent,/Extra practice/);
  const search = str => { $("bookSearch").value = str; $("bookSearch").dispatchEvent(new w.Event("input")); };
  search("dos");
  $("reviewBtn").click();
  assert.equal(q(".msText").textContent,"dos");
  act("reveal"); act("got"); act("back");
  assert.equal(future.box,2);
  assert.equal(future.due,day(3));
  search("sin");
  assert.equal($("reviewBtn").hidden,true);
  search("");
  $("bookChips").querySelector('[data-bf="tricky"]').click();
  $("reviewBtn").click();
  assert.equal(q(".msText").textContent,"uno");
  act("reveal"); act("miss");
  assert.equal(overdue.due,day(0));
  act("reveal"); act("got");
  assert.equal(overdue.due,day(1));
  assert.equal(overdue.box,1);
  assert.equal(p.xp,0);
  assert.equal(p.answered,0);
  assert.equal(P.importCode(P.exportCode()),true);
  assert.equal(p.bank["es|uno"].due,day(1));
  assert.equal(p.bank["en|tea"].due,undefined);
  w.close();
}
async function link(){
  const {w,$,P} = boot("#missions/fr");
  await new Promise(r => w.addEventListener("load",r,{once:true}));
  assert.equal(P.setup.mode,12);
  assert.equal(P.setup.target,"French");
  assert.equal($("practiceRoom").hasAttribute("open"),false);
  w.close();
}
(async () => {
  await resume();
  await link();
  review();
  routes();
  assert.deepEqual(errors,[]);
  console.log("test43: 96 mission paths, saved games, retries, backups, audio, keyboard and spaced recall OK");
})().catch(err => { console.error(err); process.exit(1); });
