// UI_PACKS is embedded by build.py. Translation never needs network access at run time.
// The UI locale must not replace the language pair used to grade answers.
const uiPack = () => UI_PACKS[UI.code];
const uiTense = name => uiPack()?.tenses[name] || name;
const uiSpeech = fallback => uiPack() ? UI.code : fallback;
function uiLabel(s){
  const map = uiPack()?.labels;
  if(!map || typeof s !== "string") return s;
  if(Object.hasOwn(map,s)) return map[s];
  return s.split(" · ").map(x => Object.hasOwn(map,x) ? map[x] : x).join(" · ");
}
const uiNames = {fr:"Français",pt:"Português",zh:"中文（简体）",ar:"العربية"};
for(const [code,label] of Object.entries(uiNames)){
  UI_LANGS.push({code,name:XL_NAME[code],label});
  I18N[code]=UI_PACKS[code].strings;
}
// Game instructions historically follow the course's source language. Switch the
// presentation tables together, keeping the original pair-specific defaults intact.
const uiTables = [
  [GMT,"gm"],[MCT,"mc1"],[MG2T,"mc2"],[ALT_TXT,"alt"],[LN,"languages"]
].map(([table,prefix])=>({table,prefix,en:table.en,es:table.es}));
function useUiTables(){
  document.querySelector(".jx-np")?.remove();
  for(const {table,prefix,en,es} of uiTables){
    if(!uiPack()){ table.en=en; table.es=es; continue; }
    const result={};
    for(const [k,value] of Object.entries(en)){
      const id=prefix+"."+k;
      if(table===LN){ result[k]=langLabel(k); continue; }
      if(Array.isArray(value)){ result[k]=value.map((_,i)=>t(id+"."+i)); continue; }
      if(typeof value !== "function"){ result[k]=t(id); continue; }
      result[k]=(...args)=>{
        const big=(k==="mmPhr" && args[0]>=6) || (k==="mmConj" && args[2]>=6);
        if(k==="hTopic" || k==="hOdd") args[0]=uiLabel(args[0]);
        return t(id+(big?"Long":""),args);
      };
    }
    table.en=table.es=result;
  }
}
function uiCourseDefault(name){
  // Preserve a selected pair on a language switch. Only English and Spanish
  // historically also act as the course default at startup.
  if(name==="English" || name==="Spanish"){
    setup.native=name; setup.target=otherLang(name);
  }
}
function localizeScenes(){
  const add = o => {
    if(!o || typeof o.en!=="string") return;
    for(const [code,pack] of Object.entries(UI_PACKS)) o[code]=pack.labels[o.en] || o.en;
  };
  for(const s of DLG){ add(s.t); add(s.note); }
  for(const m of MISSIONS){
    add(m.title); add(m.goal); m.ends.forEach(add);
    for(const turn of m.turns){ add(turn.cue); turn.clues.forEach(add); }
  }
}
localizeScenes();
if(window.__PGM_TEST) window.__uiTest={I18N,UI_PACKS,MODES,GMT,MCT,MG2T,LN,DLG,MISSIONS,uiLabel};
