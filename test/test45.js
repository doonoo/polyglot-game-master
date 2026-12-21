/* Exercise every mode in all interface languages without changing the learning pair. */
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
  return {w,d,$,P:w.__pgm,U:w.__uiTest};
}
const {w,d,$,P,U}=boot();
const placeholders = s => (s.match(/\{\w+\}/g)||[]).sort();
const switchUI = code => {
  $("uiSel").value=code;
  $("uiSel").dispatchEvent(new w.Event("change",{bubbles:true}));
  assert.equal(d.documentElement.lang,code);
  assert.equal(d.documentElement.dir,code==="ar"?"rtl":"ltr");
};
let count=0;
for(const c of ["ar","zh","pt","fr"]){
  const dict=U.I18N[c];
  for(const [k,v] of Object.entries(U.I18N.en)){
    assert.ok(dict[k],c+" missing "+k);
    assert.deepEqual(placeholders(dict[k]),placeholders(v),c+" "+k);
  }
  switchUI(c);
  assert.equal(P.setup.target,"Spanish");
  assert.equal(P.setup.native,"English");
  for(const scene of U.DLG){
    assert.ok(scene.t[c]);
    if(scene.note)assert.ok(scene.note[c]);
  }
  for(const m of U.MISSIONS){
    assert.ok(m.title[c] && m.goal[c] && m.ends.every(e=>e[c]));
    for(const turn of m.turns) assert.ok(turn.cue[c] && turn.clues.every(e=>e[c]));
  }
  assert.ok(U.GMT.en.tMine("ABC").includes("ABC"));
  assert.ok(U.GMT.es.mmConj("ABC","DEF",6).includes("DEF"));
  for(const mode of U.MODES){
    const id=mode.id;
    for(const suffix of ["n","d"]) assert.ok(dict["m"+id+suffix]);
    P.setup.mode=id; P.setup.level="A1";
    P.startNew();
    const s=P.S, ch=s.current?.challenge;
    assert.equal(s.mode,id,c+" "+id);
    assert.ok(ch,c+" "+id+" missing challenge "+errors.join());
    assert.ok(ch.task && !/undefined|\{\w+\}/.test(ch.task),c+" "+id+" "+ch.task);
    assert.ok(!/undefined|\{\w+\}/.test($("game").textContent),c+" "+id);
    if(process.env.SHOW) console.log(c,id,ch.game,ch.task);
    count++;
  }
}
switchUI("en");
assert.equal(U.GMT.en.tMine("French"),"Translate into French:");
switchUI("es");assert.equal($("uiSel").value,"es");
assert.deepEqual(errors,[]);
console.log("Localized modes OK",count);
w.close();
