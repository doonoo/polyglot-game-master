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
// Verify the built page against every authored rule, including rules supplied
// by the extra language packs. Check note rendering without altering the pair.
const notes=JSON.parse(fs.readFileSync(path.join(__dirname,"../src/ui/notes.json"),"utf8"));
const sources=new Set([...U.TIP_ES,...U.TIP_EN].map(r=>r.en));
for(const table of [U.COURSE,U.TRICKY,U.CONJ,U.NTIP,U.XNT]){
  for(const group of Object.values(table)){
    for(const row of Object.values(group).flat()){
      const s=typeof row==="string" ? row : row.b;
      if(typeof s==="string" && s.trim()) sources.add(s);
    }
  }
}
const pairs={es:"Spanish",en:"English",ar:"Arabic",zh:"Mandarin Chinese",fr:"French",pt:"Portuguese"};
const hello=U.COURSE.es.A1[0].b;
const review=U.GMT.en.cRev+" "+U.CONJ.es.A1[0].b;
for(const c of ["ar","zh","pt","fr"]){
  switchUI(c);
  for(const s of sources){
    const result=U.uiNote(s);
    assert.ok(notes[s]?.[c],c+" missing teaching note "+s);
    assert.equal(result,notes[s][c]);
    assert.doesNotMatch(result,/ZQ\d+Z|\{\w+\}|undefined|\*{3}/);
  }
  assert.equal(U.uiNote("Learner input"),"Learner input");
  assert.equal(U.uiFeedback("answer\n"+hello),"answer\n"+notes[hello][c]);
  assert.equal(U.uiLesson(review),U.GMT.en.cRev+" "+notes[U.CONJ.es.A1[0].b][c]);
  assert.ok(U.tipsFor("Estoy comiendo.", "", "es", [], new Set(),c)[0].includes("Estoy comiendo"));
  for(const [code,target] of Object.entries(pairs)){
    P.setup.target=target;P.setup.native=code==="en"?"Spanish":"English";
    w.__study.studyOpen("notes");
    for(const [level,lessons] of Object.entries(U.COURSE[code])){
      d.querySelector('[data-gnlv="'+level+'"]').click();
      const rows=Array.from(d.querySelectorAll("#stBody .gnl p"));
      const expected=lessons.filter(l=>l.b);
      assert.equal(rows.length,expected.length);
      // md() puts invisible marks (U+2060, U+200E) around the hyphen of an ending such as -imos
      rows.forEach((p,i)=>assert.equal(p.textContent.replace(/[\s\u2060\u200e]+/g,""),notes[expected[i].b][c].replace(/[\s*]/g,"")));
    }
    w.__study.studyClose();
  }
}
P.setup.target="Spanish";P.setup.native="English";
switchUI("fr");
w.__study.studyOpen("notes");
const query=$("gnSearch");
query.value="Vous pouvez dire";
query.dispatchEvent(new w.Event("input",{bubbles:true}));
assert.ok($("stBody").querySelector(".gnl p")?.textContent.includes("Hola"));
w.__study.studyClose();
switchUI("en");
assert.equal(U.uiNote(hello),hello);
assert.ok(U.tipsFor("She works.", "", "en", [], null, "zh")[0].includes("he/she/it"));
console.log("Localized teaching notes OK",sources.size*4);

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
