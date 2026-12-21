/* Learn English from the four world languages, against the shipping bundle. */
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
  const room = $("epRoom"), act = name => {
    const b = room.querySelector('[data-ep="'+name+'"]');
    assert.ok(b, "missing "+name+" in "+room.textContent.slice(0,100));
    b.click();
  };
  const launch = c => {
    $("nativeSel").value="english:"+c;
    $("nativeSel").dispatchEvent(new w.Event("change",{bubbles:true}));
    assert.equal($("targetSel").value,"English");
    assert.equal($("nativeSel").value,"english:"+c);
    assert.ok(room.hasAttribute("open"));
  };
  return {w,d,$,room,act,launch,E:w.__english,P:w.__pgm};
}
const {w,d,$,room,act,launch,E,P}=boot();
let total=0, lessons=0;
w.localStorage.setItem(saveKey, "preserve");
for(const [code,n] of Object.entries({ar:540,zh:541,fr:542,pt:540})){
  launch(code);
  assert.equal(room.lang,code);
  assert.equal(room.dir,code==="ar"?"rtl":"ltr");
  const keys=new Set();
  for(const lv of ["A1","A2","B1","B2"]){
    act("lv:"+lv);
    const list=E.units(code,lv);
    assert.equal(room.querySelectorAll(".epUnit").length,list.length);
    for(const [i,l] of list.entries()){
      act("unit:"+i); lessons++;
      assert.equal(room.querySelectorAll(".epPair").length,l.rows.length);
      for(const r of l.rows){
        assert.ok(r.local && r.en && !/[|{}[\]]/.test(r.en+r.local));
        if(code==="zh") assert.doesNotMatch(r.local,/[㐀-鿿] [㐀-鿿]/);
        assert.ok(!keys.has(r.key),r.key);keys.add(r.key);
      }
      act("home");
    }
  }
  assert.equal(keys.size,n);total+=n;
  act("lv:A1");act("unit:0");act("mode:write");
  const first=E.row;
  $("epInput").value=first.en;
  $("epForm").dispatchEvent(new w.Event("submit",{bubbles:true,cancelable:true}));
  assert.equal(P.profile.englishPractice[code].answers[first.key],true,errors.join());
  act("next");const missed=E.row;act("skip");act("next");act("home");act("review");
  assert.equal(E.row.key,missed.key);
  const options=[...room.querySelectorAll('[data-ep^="pick:"]')];
  assert.equal(options.length,4);
  options.find(b=>b.textContent===missed.en).click();
  assert.equal(P.profile.englishPractice[code].answers[missed.key],true);
  act("next");act("home");act("unit:0");act("mode:listen");
  assert.equal(spoken.at(-1).text,E.row.en);
  assert.equal(spoken.at(-1).lang,"en-US");
  act("show");assert.equal($("epScript").textContent,E.row.en);
  act("exit");
}
assert.equal(lessons,200);
assert.equal(w.localStorage.getItem(saveKey),"preserve");
const saved=w.localStorage.getItem(profileKey);
const reload=boot("",saved,true);
reload.launch("ar");
assert.equal(Object.keys(reload.P.profile.englishPractice.ar.answers).length,2);
reload.act("exit");
$("targetSel").value="English";$("targetSel").dispatchEvent(new w.Event("change",{bubbles:true}));
$("nativeSel").value="english:fr";$("nativeSel").dispatchEvent(new w.Event("change",{bubbles:true}));
assert.equal(room.lang,"fr");assert.equal(P.setup.native,"Spanish");act("exit");
assert.equal(d.querySelector("#menu .epLaunch"),null);
for(const target of ["French","Spanish","English","Portuguese","Arabic","Mandarin Chinese"]){
  $("targetSel").value=target;
  $("targetSel").dispatchEvent(new w.Event("change",{bubbles:true}));
  const native=P.setup.native;
  assert.equal($("nativeSel").options.length,6);
  for(const c of ["ar","fr","zh","pt"]){
    launch(c);
    assert.equal(room.lang,c);
    assert.equal(P.setup.target,target);
    assert.equal(P.setup.native,native);
    act("exit");
    assert.equal($("targetSel").value,target);
    assert.equal($("nativeSel").value,native);
  }
}
assert.deepEqual(errors,[]);
console.log("English practice OK",lessons,"lessons",total,"prompts");
w.close();reload.w.close();
