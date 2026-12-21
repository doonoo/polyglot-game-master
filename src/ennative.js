/* ===================== English for French, Portuguese, Mandarin and Arabic speakers (3.6) =====================
   Emmanuel: "I want the languages integrated into the game smoothly". 3.5.x opened a separate "Learn English"
   pop-up (english.js) when Français / Português / 中文 / العربية was picked under I speak; that room is gone.
   Now those four are ordinary I speak choices for the English course and the whole game plays English through
   them: Practice, Story Mode, Survivor, Vocab, Island Hopper, Sandbox, Card Clash and Dialogues, two players
   included. Numbers, Conjugation Station, Tricky Pairs and Grammar Gym explain English to Spanish speakers, so
   they are switched off for these pairs (ENX_OFF), and Stories are too.
   Content: each world-language course read the other way round (prompt in the player's language, answer in
   English), with the lesson titles translated (ENX_TITLES) and the lesson tip = its key words.
   How: COURSE.en, VLIST[level] and VMAP.en are getters. They give this pair's data while the pair is in play
   (S on the game / end screen, else the menu's setup) and the Spanish speakers' English course otherwise, so
   every engine path that reads COURSE[LANG_CODE[target]] works unchanged. */
const ENX = ["fr", "pt", "zh", "ar"];
const ENX_OFF = [4, 7, 8, 10];
const ENX_TITLES = {
  "ar": {
    "Greetings": "التحيات",
    "Me and you": "التعارف",
    "Numbers 1–10": "الأعداد من ١ إلى ١٠",
    "Family": "العائلة",
    "Food and drink": "الطعام والشراب",
    "Around town": "في المدينة",
    "Days and time": "الأيام والوقت",
    "Everyday verbs": "أفعال يومية",
    "Shopping": "التسوق",
    "Clothes and colors": "الملابس والألوان",
    "At home": "في المنزل",
    "Daily routine": "الروتين اليومي",
    "Weather and seasons": "الطقس والفصول",
    "Getting around": "التنقل",
    "Health and body": "الصحة والجسم",
    "Talking about the past": "الحديث عن الماضي",
    "Work and jobs": "العمل والمهن",
    "Free time": "وقت الفراغ",
    "Travel": "السفر",
    "At the restaurant": "في المطعم",
    "Feelings and opinions": "المشاعر والآراء",
    "Plans and the future": "الخطط والمستقبل",
    "Comparing things": "المقارنة",
    "Phones and the internet": "الهواتف والإنترنت",
    "News and society": "الأخبار والمجتمع",
    "The environment": "البيئة",
    "Careers and interviews": "المسار المهني ومقابلات العمل",
    "Health and lifestyle": "الصحة ونمط الحياة",
    "Science and technology": "العلوم والتكنولوجيا",
    "Money and banking": "المال والمصارف",
    "Culture and the arts": "الثقافة والفنون",
    "The article ال": "التعريف والتنكير",
    "Masculine and feminine": "وصف الأشخاص",
    "Possessive endings": "التعبير عن الملكية",
    "Question words": "أدوات الاستفهام",
    "Negation: لا, ليس, لم": "النفي",
    "The future: سـ and سوف": "التعبير عن المستقبل",
    "Noun and adjective": "الأسماء والصفات",
    "Plurals: ـون and ـات": "الجمع",
    "Borrowing library books": "استعارة الكتب",
    "كان: was": "الوصف في الماضي",
    "الذي and التي: who / which": "ربط الجمل",
    "The dual: two of something": "الحديث عن اثنين",
    "لن: will not": "نفي المستقبل",
    "يجب أن: must": "التعبير عن الضرورة",
    "لو and إذا: if": "الجمل الشرطية",
    "ما زال: still": "التعبير عن الاستمرار",
    "The passive with تم": "المبني للمجهول",
    "إن and its sisters": "التوكيد والاحتمال",
    "Protecting a historic neighborhood": "حماية حي تاريخي"
  },
  "zh": {
    "Greetings": "问候",
    "Me and you": "自我介绍",
    "Numbers 1–10": "数字 1–10",
    "Family": "家庭",
    "Food and drink": "饮食",
    "Around town": "在城里",
    "Days and time": "日期和时间",
    "Everyday verbs": "常用动词",
    "Shopping": "购物",
    "Clothes and colors": "衣服和颜色",
    "At home": "在家",
    "Daily routine": "日常生活",
    "Weather and seasons": "天气和季节",
    "Getting around": "出行",
    "Health and body": "健康与身体",
    "Talking about the past": "谈论过去",
    "Work and jobs": "工作与职业",
    "Free time": "休闲活动",
    "Travel": "旅行",
    "At the restaurant": "在餐厅",
    "Feelings and opinions": "感受与观点",
    "Plans and the future": "计划与未来",
    "Comparing things": "比较事物",
    "Phones and the internet": "手机与网络",
    "News and society": "新闻与社会",
    "The environment": "环境",
    "Careers and interviews": "职业与面试",
    "Health and lifestyle": "健康与生活方式",
    "Science and technology": "科学与技术",
    "Money and banking": "金钱与银行",
    "Culture and the arts": "文化艺术",
    "的: possession": "表达所属关系",
    "很 + adjectives": "用形容词描述",
    "Question words": "疑问词",
    "在: where things are": "描述位置",
    "In the music room": "在音乐教室",
    "想 and 要: wanting": "表达意愿",
    "能, 可以 and 会: can": "能力与许可",
    "正在: in the middle of": "正在进行的动作",
    "Word order: when and where": "时间和地点",
    "把: doing something to it": "说明动作的对象",
    "被: the passive": "被动语态",
    "Results: 完, 到, 懂": "动作的结果",
    "因为…所以…: because… so…": "表达因果关系",
    "虽然…但是…: although… but…": "表达让步",
    "Sorting out a parcel delivery": "快递问题",
    "连…都: even": "连……都……",
    "不但…而且…: not only… but also": "不但……而且……",
    "越…越…: the more… the more": "越……越……",
    "是…的: when, where, how": "强调时间、地点和方式"
  },
  "fr": {
    "Greetings": "Salutations",
    "Me and you": "Faire connaissance",
    "Numbers 1–10": "Les nombres de 1 à 10",
    "Family": "La famille",
    "Food and drink": "Boire et manger",
    "Around town": "En ville",
    "Days and time": "Les jours et l’heure",
    "Everyday verbs": "Les verbes du quotidien",
    "Shopping": "Faire les courses",
    "Clothes and colors": "Vêtements et couleurs",
    "At home": "À la maison",
    "Daily routine": "La routine quotidienne",
    "Weather and seasons": "Météo et saisons",
    "Getting around": "Se déplacer",
    "Health and body": "La santé et le corps",
    "Talking about the past": "Parler du passé",
    "Work and jobs": "Travail et métiers",
    "Free time": "Les loisirs",
    "Travel": "Voyager",
    "At the restaurant": "Au restaurant",
    "Feelings and opinions": "Émotions et opinions",
    "Plans and the future": "Projets et avenir",
    "Comparing things": "Faire des comparaisons",
    "Phones and the internet": "Téléphone et Internet",
    "News and society": "Actualité et société",
    "The environment": "L’environnement",
    "Careers and interviews": "Carrière et entretiens",
    "Health and lifestyle": "Santé et mode de vie",
    "Science and technology": "Sciences et technologie",
    "Money and banking": "Argent et banque",
    "Culture and the arts": "Culture et arts",
    "Avoir: to have": "Exprimer la possession et les sensations",
    "Aller and faire": "Aller et faire",
    "Asking questions": "Poser des questions",
    "Adjectives: agreement and place": "Les adjectifs",
    "At the art table": "À la table de dessin",
    "Passé composé with être": "Raconter un déplacement passé",
    "The imparfait": "Habitudes et descriptions au passé",
    "Near future: aller + infinitive": "Le futur proche",
    "Possessives: mon, ma, mes": "Les possessifs",
    "Object pronouns: le, la, lui, leur": "Les pronoms compléments",
    "Y and en": "Lieux et quantités",
    "The conditional": "Le conditionnel",
    "The subjunctive: il faut que": "Exprimer la nécessité",
    "Relative pronouns: qui, que, où": "Les pronoms relatifs",
    "A bicycle repair workshop": "À l’atelier de réparation de vélos",
    "The subjunctive: doubt and feelings": "Doutes et sentiments",
    "The plus-que-parfait": "Le plus-que-parfait",
    "The past conditional": "Le conditionnel passé",
    "The passive voice": "La voix passive"
  },
  "pt": {
    "Greetings": "Saudações",
    "Me and you": "Apresentações",
    "Numbers 1–10": "Números de 1 a 10",
    "Family": "Família",
    "Food and drink": "Comida e bebida",
    "Around town": "Na cidade",
    "Days and time": "Dias e horários",
    "Everyday verbs": "Verbos do dia a dia",
    "Shopping": "Compras",
    "Clothes and colors": "Roupas e cores",
    "At home": "Em casa",
    "Daily routine": "Rotina diária",
    "Weather and seasons": "Tempo e estações",
    "Getting around": "Como se locomover",
    "Health and body": "Saúde e corpo",
    "Talking about the past": "Falando do passado",
    "Work and jobs": "Trabalho e profissões",
    "Free time": "Tempo livre",
    "Travel": "Viagens",
    "At the restaurant": "No restaurante",
    "Feelings and opinions": "Sentimentos e opiniões",
    "Plans and the future": "Planos e futuro",
    "Comparing things": "Comparações",
    "Phones and the internet": "Celular e internet",
    "News and society": "Notícias e sociedade",
    "The environment": "Meio ambiente",
    "Careers and interviews": "Carreira e entrevistas",
    "Health and lifestyle": "Saúde e estilo de vida",
    "Science and technology": "Ciência e tecnologia",
    "Money and banking": "Dinheiro e bancos",
    "Culture and the arts": "Cultura e artes",
    "Ter: to have": "O verbo ter",
    "Contractions: no, na, do, da": "Preposições e artigos",
    "Asking questions": "Como fazer perguntas",
    "Adjectives: agreement": "Os adjetivos",
    "Ir + infinitive: the future": "Planos para o futuro",
    "The imperfect": "Hábitos no passado",
    "Possessives: meu, minha, seu": "Possessivos",
    "Estar + -ndo: right now": "Ações em andamento",
    "A day by the sea": "Um dia à beira-mar",
    "The conditional": "O condicional",
    "The present subjunctive": "Desejos e possibilidades",
    "Object pronouns": "Pronomes de objeto",
    "Por and para": "Causa e finalidade",
    "Relatives: que, quem, onde": "Pronomes relativos",
    "The future subjunctive": "Condições futuras",
    "The imperfect subjunctive: if I had…": "Hipóteses",
    "The personal infinitive": "Ações com sujeito próprio",
    "The passive voice": "Voz passiva",
    "On air at a community radio station": "Na rádio comunitária"
  }
};
// the first-run sheet's course buttons, in the player's own language
const ENX_LEARN = {fr:"Apprendre l’anglais", pt:"Aprender inglês", zh:"学英语", ar:"تعلّم الإنجليزية"};

/* ---------- which pair is in play ---------- */
const enxOf = st => st && st.target === "English" && XL_BY_NAME[st.native] || "";
const enxPlaying = () => { const g = $("game"), o = $("over"); return !!((g && !g.hidden) || (o && !o.hidden)); };
function enxNow(){ return enxOf(typeof S !== "undefined" && S && enxPlaying() ? S : setup); }

/* ---------- courses: each world-language course read the other way round ---------- */
const enxWord = s => String(s || "").replace(/\s*\([^)]*\)/g, "").split(/[|/]/)[0].trim();
const ENXC = {};
for(const c of ENX){
  const src = COURSE[c]; if(!src) continue;
  const course = {}, used = new Set();
  for(const lv of Object.keys(src)) course[lv] = src[lv].map(L => {
    let title = (ENX_TITLES[c] || {})[L.t] || L.t;
    if(used.has(title)) title += " · " + lv;
    used.add(title);
    // lesson words: English first (the course's language), the player's word as the meaning
    const w = (L.w || []).map(([tw, en]) => [enxWord(en), c === "zh" ? xlSpace(tw) : tw]).filter(p => p[0]);
    const keys = new Set(w.map(p => p[0].toLowerCase()));
    const it = L.it.map(x => {
      const en = String(x[0]).trim(), T = canon(en);
      const words = T.split(" ").map(s => s.replace(/[.,!?;:"]/g, "")).filter(Boolean);
      let cz = words.find(s => keys.has(s.toLowerCase())) || words.slice().sort((a, b) => b.length - a.length).find(s => s.length >= 3) || "";
      try{ if(cz && !blank(T, cz)) cz = ""; }catch(e){ cz = ""; }
      const local = c === "zh" ? xlSpace(x[1]) : x[1];
      return cz ? [local, en, cz] : [local, en];
    });
    const b = w.slice(0, 4).map(([e, l]) => `**${e}** = ${l}`).join(" · ");
    return {t:title, k:L.k === "f" ? "f" : "t", b, ico:L.ico, w:w.slice(0, 10), it, enx:c};
  });
  ENXC[c] = course;
}
const EN_BASE = COURSE.en;
Object.defineProperty(COURSE, "en", {configurable:true, enumerable:true,
  get(){ const c = enxNow(); return c && ENXC[c] || EN_BASE; }, set(v){ /* only load time content writes it */ }});

/* ---------- Vocab: the course words, English first ---------- */
const ENXV = {}, ENXM = {};
for(const c of ENX){
  const P = WL[c]; if(!P) continue;
  ENXV[c] = {}; ENXM[c] = {};
  const seenEn = new Set(), seenLocal = new Set();
  P.units.forEach((u, i) => {
    const cat = "enx_" + c + "_" + i, name = (u.ico ? u.ico + " " : "") + ((ENX_TITLES[c] || {})[u.t] || u.t);
    CATS[cat] = {en:name, es:name, fr:name, pt:name, zh:name, ar:name};
    const lv = u.lv || "A1";
    for(const [tw, en, r] of u.w){
      const e = {en:enxWord(en), cat, lv};
      const local = c === "zh" ? xlSpace(tw) : tw;
      e[c] = r ? `${local}|${r}` : local;
      const k = e.en.toLowerCase();
      if(!k || seenEn.has(k) || seenLocal.has(local)) continue;   // one meaning per word, so a round has one right answer
      seenEn.add(k); seenLocal.add(local);
      (ENXV[c][lv] = ENXV[c][lv] || []).push(e);
      ENXM[c][k] = e;
    }
  });
}
for(const lv of Object.keys(VLIST)){
  const base = {v:VLIST[lv]};
  Object.defineProperty(VLIST, lv, {configurable:true, enumerable:true,
    get(){ const c = enxNow(); return c && ENXV[c] ? ENXV[c][lv] || ENXV[c].A1 : base.v; }, set(v){ base.v = v; }});
}
{
  const base = {v:VMAP.en};
  Object.defineProperty(VMAP, "en", {configurable:true, enumerable:true,
    get(){ const c = enxNow(); return c && ENXM[c] || base.v; }, set(v){ base.v = v; }});
}

/* ---------- instruction tables: these players read the interface language's text (useUiTables) ---------- */
for(const T of [GMT, MCT, MG2T, ALT_TXT, LN]) for(const c of ENX)
  if(!Object.hasOwn(T, c)) Object.defineProperty(T, c, {configurable:true, enumerable:false, get(){ return T.en; }});
// islands of the world-language courses are named in English (uiLabel translates them)
for(const isl of ISLANDS) if(isl.lang) for(const c of ENX) if(isl[c] === undefined) isl[c] = isl.en;

/* ---------- engine hooks ---------- */
// the lesson order is cached per course code and level: keep these courses' orders apart from "en"
cefrOrder = wrap("cefrOrder", "ennative", cefrOrder, orig => function(tgt, lv){
  const c = tgt === "en" && enxNow(); if(!c) return orig.apply(this, arguments);
  const k = "en" + lv, own = "enx" + c + lv, keep = CEFR_ORDER[k];
  if(CEFR_ORDER[own]) return CEFR_ORDER[own];
  delete CEFR_ORDER[k];
  try{ return CEFR_ORDER[own] = orig(tgt, lv); }
  finally{ if(keep) CEFR_ORDER[k] = keep; else delete CEFR_ORDER[k]; }
});
islandsFor = wrap("islandsFor", "ennative", islandsFor, orig => function(target){
  if(target === "English"){ const c = enxOf(enxPlaying() && S ? S : setup); if(c) return ISLANDS.filter(i => i.lang === c); }
  return orig.apply(this, arguments);
});
storiesFor = wrap("storiesFor", "ennative", storiesFor, orig => function(tgt){
  return tgt === "en" && enxNow() ? [] : orig.apply(this, arguments);
});
mixSources = wrap("mixSources", "ennative", mixSources, orig => function(st){ return enxOf(st) ? [] : orig.apply(this, arguments); });
customCombos = wrap("customCombos", "ennative", customCombos, orig => function(cfg, target){
  const out = orig.apply(this, arguments);
  return enxNow() ? out.filter(x => !ENX_OFF.includes(x.mode)) : out;
});
ptItems = wrap("ptItems", "ennative", ptItems, orig => function(kind, target){
  return enxNow() && kind !== "l" && kind !== "vocab" ? [] : orig.apply(this, arguments);
});
startNew = wrap("startNew", "ennative", startNew, orig => function(){
  if(enxOf(setup) && ENX_OFF.includes(setup.mode)) setup.mode = 1;
  return orig.apply(this, arguments);
});
// Chinese is stored with spaces between words; on screen it is written without them
generate = wrap("generate", "ennative", generate, orig => function(st, plan){
  const res = orig.apply(this, arguments);
  if(enxOf(st) === "zh" && res){
    const ch = res.challenge;
    if(ch){
      for(const k of ["target", "mean", "hint"]) if(typeof ch[k] === "string") ch[k] = xlSpace(ch[k]);
      if(ch.dlg && Array.isArray(ch.dlg.hist)) ch.dlg.hist.forEach(h => { if(h.tr) h.tr = xlSpace(h.tr); });
    }
    if(res.lesson && Array.isArray(res.lesson.words)) res.lesson.words.forEach(x => { if(typeof x.m === "string") x.m = xlSpace(x.m); });
  }
  return res;
});
renderMenu = wrap("renderMenu", "ennative", renderMenu, orig => function(){
  const c = enxOf(setup);
  if(c && ENX_OFF.includes(setup.mode)){ setup.mode = 1; }
  const r = orig.apply(this, arguments);
  document.querySelectorAll("#modes [data-mode]").forEach(b => {
    const off = !!c && ENX_OFF.includes(+b.dataset.mode);
    if(off){ b.disabled = true; b.classList.add("xl-off"); b.title = t("xl_soon", {lang:langLabel(setup.native)}); }
  });
  const note = $("xlNote");
  if(note && c){ note.hidden = false; note.textContent = "🌍 " + ENX_LEARN[c] + " · " + WL[c].self; }
  const sb = $("storiesBtn"); if(sb && c){ sb.disabled = true; sb.title = t("xl_storiesNA"); }
  return r;
});

/* ---------- I speak: the interface follows the language picked ---------- */
$("nativeSel").addEventListener("change", () => {
  const v = $("nativeSel").value, c = XL_BY_NAME[v] || "";
  const want = c || (v === "Spanish" ? "es" : v === "English" ? "en" : "");
  if(!want || UI.code === want || (!c && !UI_PACKS[UI.code])) return;
  // this runs before the menu's own listener (initMenu adds that at boot) and the switch below rebuilds the
  // select, so the pick goes into setup first, the way the menu's listener would
  setup.native = v; setup.target = otherLang(v);
  if(![...$("uiSel").options].some(o => o.value === want)) return;
  $("uiSel").value = want;
  $("uiSel").dispatchEvent(new Event("change", {bubbles:true}));
});
if(window.__PGM_TEST) window.__enx = {ENXC, ENXV, ENXM, EN_BASE, enxNow, enxOf, ENX_OFF};
