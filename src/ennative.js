/* ===================== English for French, Portuguese, Mandarin and Arabic speakers (3.6) =====================
   Emmanuel: "I want the languages integrated into the game smoothly". 3.5.x opened a separate "Learn English"
   pop-up (english.js) when Français / Português / 中文 / العربية was picked under I speak; that room is gone.
   Now those four are ordinary I speak choices for the English course and the whole game plays English through
   them: every mode and Stories, two players included (3.6.1: Numbers, Conjugation Station, Tricky Pairs, Grammar
   Gym and Stories joined, with their Spanish explanations in the player's language, plus planted mistakes).
   Content: each world-language course read the other way round (prompt in the player's language, answer in
   English), with the lesson titles translated (ENX_TITLES) and the lesson tip = its key words; each sentence
   gets a planted learner mistake by rule (ENX_SLIPS, checked against the grader) and each level gets English
   grammar lessons gathered from its own sentences (ENX_GRAM, tips in ennative_<code>.js).
   How: COURSE.en, VLIST[level] and VMAP.en are getters. They give this pair's data while the pair is in play
   (S on the game / end screen, else the menu's setup) and the Spanish speakers' English course otherwise, so
   every engine path that reads COURSE[LANG_CODE[target]] works unchanged. */
const ENX = ["fr", "pt", "zh", "ar"];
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
// 3.7.1: while a game is being built its own languages count, not those of the game still on screen (or player 1's)
let enxNew = null;
function enxNow(){ return enxOf(enxNew || (typeof S !== "undefined" && S && enxPlaying() ? S : setup)); }

/* ---------- planted mistakes: real learner slips, made by rule and checked against the grader ---------- */
// Each rule turns a right English sentence into a typical learner error (a dropped -s, a wrong article, a
// regularised irregular past…). The first rule that applies (starting at a rotating rule, so the lessons get a
// mix) and gives a sentence the grader rejects, normal and strict, becomes the item's planted mistake.
const ENX_IRR = {went:"goed", ate:"eated", bought:"buyed", took:"taked", came:"comed", gave:"gived", wrote:"writed", drank:"drinked",
  spoke:"speaked", made:"maked", saw:"seed", met:"meeted", left:"leaved", felt:"feeled", found:"finded", told:"telled", thought:"thinked",
  slept:"sleeped", ran:"runned", sat:"sitted", got:"getted", lost:"losed", won:"winned", broke:"breaked", chose:"choosed", knew:"knowed",
  sang:"singed", swam:"swimmed", flew:"flied", drove:"drived", built:"builded", began:"beginned", taught:"teached", brought:"bringed",
  said:"sayed", heard:"heared", paid:"payed", sold:"selled", understood:"understanded", wore:"weared", stood:"standed", fell:"falled",
  became:"becomed", forgot:"forgetted", sent:"sended", spent:"spended", kept:"keeped", read:null};
const ENX_NOT3 = new Set(["is", "was", "isn't", "wasn't", "has", "does", "doesn't", "always", "sometimes", "perhaps", "this", "his", "us", "yes", "less", "also", "says", "plus", "thus"]);
const enxCap = (a, b) => /^[A-Z]/.test(a) ? b.charAt(0).toUpperCase() + b.slice(1) : b;
const enxSing = w => /(ss|x|ch|sh|o)es$/.test(w) ? w.slice(0, -2) : /[^aeiou]ies$/.test(w) ? w.slice(0, -3) + "y" : /s$/.test(w) && !/ss$/.test(w) ? w.slice(0, -1) : null;
const ENX_SLIPS = [
  s => s.replace(/\b(he|she|it) is\b/i, (m, p) => p + " are"),
  s => s.replace(/\b(he|she|it) ([a-z']+)\b/i, (m, p, w) => {
    const l = w.toLowerCase();
    if(l === "has") return p + " have"; if(l === "does") return p + " do"; if(l === "doesn't") return p + " don't";
    if(ENX_NOT3.has(l) || !/s$/.test(l) || l.length < 3) return m;
    const b = enxSing(l); return b ? p + " " + b : m;
  }),
  s => s.replace(/\b(an?) (?!lot\b|few\b|little\b|bit\b|couple\b)([a-z]+)/i, (m, a, w) => enxCap(a, a.toLowerCase() === "a" ? "an" : "a") + " " + w),
  s => s.replace(/\b(is|am|are|was|were|be) (an?) /i, "$1 "),
  s => s.replace(/\bI am |\bI'm /, "I ").replace(/\b(you|we|they) are (?!not)/i, "$1 "),
  s => { const m = s.match(/\b(went|ate|bought|took|came|gave|wrote|drank|spoke|made|saw|met|left|felt|found|told|thought|slept|ran|sat|got|lost|won|broke|chose|knew|sang|swam|flew|drove|built|began|taught|brought|said|heard|paid|sold|understood|wore|stood|fell|became|forgot|sent|spent|kept)\b/i);
    return m ? s.replace(m[0], enxCap(m[0], ENX_IRR[m[0].toLowerCase()])) : s; },
  s => s.replace(/\b(did(?:n't| not)?) (I|you|he|she|it|we|they) ([a-z]+)\b/i, (m, d, p, v) => { const V = ENV[v.toLowerCase()]; return V ? `${d} ${p} ${first(V.p)}` : m; }),
  s => s.replace(/\b(two|three|four|five|six|seven|eight|nine|ten|\d+) ([a-z]+)\b/i, (m, n, w) => { const b = enxSing(w); return b && b.length > 1 ? n + " " + b : m; }),
  s => s.replace(/\b([a-z]{3,}er) than\b/i, (m, w) => /^(other|rather|whether|never|ever)$/i.test(w) ? m : "more " + w + " than"),
  s => s.replace(/^(Where|What|Who|How|When) (is|are) ([^?]+)\?$/, (m, q, v, rest) => rest.split(" ").length <= 4 && /^(the|my|your|his|her|our|their|this|that|these|those) /i.test(rest) ? `${q} ${rest} ${v}?` : m),
  s => s.replace(/\bon (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)/, "in $1").replace(/\bat night\b/, "in night").replace(/\bin the (morning|afternoon|evening)\b/, "on the $1"),
  s => s.replace(/(\b[A-Za-z']+ )(will|can|must|should) (?!not\b|be\b|you\b|i\b|we\b|they\b|he\b|she\b|it\b)([a-z]+)/, "$1$2 to $3"),
  s => s.replace(/\b(the|a|an|my|your|his|her|our|their|this|that) (big|small|red|blue|new|old|good|nice|beautiful|little|white|black|green|young|long|short|tall|cold|hot|expensive|cheap|delicious|interesting|important|favorite|favourite|best|large|happy|busy|quiet|clean|modern|famous|fresh|free|local|public|traditional) ([a-z]{3,})\b/i,
    (m, d, a, n) => /^(and|one|ones|for|to|of|in|at|with|enough|than|as)$/.test(n) ? m : `${d} ${n} ${a}`),
  s => s.replace(/^(Where|What|When|How|Why|Who) (do|does|did) /, "$1 "),
  s => s.replace(/\b(I|you|we|they) (don't|do not) /i, "$1 no ").replace(/\b(he|she|it) (doesn't|does not) /i, "$1 no "),
  s => s.replace(/^It is |^It's /, "Is "),
  s => s.replace(/\bmany ([a-z]+s)\b/i, "much $1"),
  s => s.replace(/\b(go|goes|going|went|come|comes|coming|came|get|got) home\b/i, "$1 to home"),
  s => /\b(yesterday|last|ago)\b/i.test(s) ? s.replace(/\b(I|you|he|she|we|they) ([a-z]{2,}?)(ed)\b/i, (m, p, b) => p + " " + (/(at|it|ot|ut)$/.test(b + "e") ? b : b)) : s,
  s => /\bif\b|\bwish\b/i.test(s) ? s : s.replace(/\b(they|we|you) were\b/i, "$1 was").replace(/\b(I|he|she|it) was\b/i, "$1 were"),
  s => s.replace(/\b(I|you|we|they) have\b/, "$1 has"),
  s => s.replace(/^(The|My|Your|His|Her|Our|Their|This|That) ([a-z]+[^s\W]) (is|was)\b/, (m, d, n, v) => `${d} ${n} ${v === "is" ? "are" : "were"}`),
  s => s.replace(/^(The|My|Your|His|Her|Our|This|That) ([a-z]+[^s\W]) ([a-z]+)\b/, (m, d, n, v) => {
    if(ENX_NOT3.has(v) || !/[^s]s$/.test(v) || v.length < 4) return m;
    const b = enxSing(v); return b ? `${d} ${n} ${b}` : m; }),
  s => s.replace(/^(This|That) is\b/, "$1 are"),
  s => s.replace(/\b(know|see|saw|call|called|love|like|help|ask|tell|meet|met|visit|miss|thank) (her|him|them|me|us)\b/i, (m, v, o) => `${v} ${{her:"she", him:"he", them:"they", me:"I", us:"we"}[o.toLowerCase()]}`),
  s => s.replace(/\b(have|has|had)( never| already| just)? (seen|eaten|gone|done|taken|written|spoken|given|known|forgotten|begun|broken|chosen|driven|flown|swum)\b/i,
    (m, h, a, p) => `${h}${a || ""} ${{seen:"saw", eaten:"ate", gone:"went", done:"did", taken:"took", written:"wrote", spoken:"spoke", given:"gave", known:"knew", forgotten:"forgot", begun:"began", broken:"broke", chosen:"chose", driven:"drove", flown:"flew", swum:"swam"}[p.toLowerCase()]}`),
  s => s.replace(/^There are (\w+)/, "There is $1"),
  s => s.replace(/^Don't /, "No "),
  s => s.replace(/(\w[ ,]+)it(?: is|'s)\b/, "$1is"),
  s => s.replace(/\bI agree\b/, "I am agree"),
  s => s.replace(/\b(want|wants|need|needs|wanted) to ([a-z]+)/i, "$1 $2"),
  s => s.replace(/\blisten to\b/i, "listen"),
  s => s.replace(/\b(am|is|are) ([a-z]+ing)\b/, "$2")
];
const ENX_ST = {mode:1, target:"English", native:"French"}, ENX_STRICT = {mode:3, target:"English", native:"French"};
function enxSlip(pattern, n){
  const T = canon(pattern), ch = {game:"Classic Mine", al:"en", k:"s", acc:[pattern], answerKey:T, target:"", cw:[], why:""};
  for(let i = 0; i < ENX_SLIPS.length; i++){
    let w; try{ w = ENX_SLIPS[(n + i) % ENX_SLIPS.length](T); }catch(e){ continue; }
    if(!w || w === T || norm(w, "en") === norm(T, "en")) continue;
    try{ if(!gradeLocal(ENX_ST, ch, w, false).correct && !gradeLocal(ENX_STRICT, ch, w, false).correct) return w; }catch(e){}
  }
  return null;
}

/* ---------- English grammar points: lessons gathered from each level's own sentences ---------- */
const ENX_GRAM = [
  {id:"be", lv:["A1"], re:/\b(am|is|are)\b/},
  {id:"art", lv:["A1"], re:/\b(a|an)\b/},
  {id:"s3", lv:["A1", "A2"], re:/\b(he|she|it) (?!is\b|was\b|can\b|will\b)[a-z]+s\b/},
  {id:"plur", lv:["A1"], re:/\b(two|three|four|five|six|seven|eight|nine|ten|\d+) [a-z]+s\b/},
  {id:"neg", lv:["A1", "A2"], re:/\b(don't|doesn't|do not|does not)\b/},
  {id:"q", lv:["A1"], re:/^(do|does|where|what|who|how|when|is|are)\b.*\?$/},
  {id:"prep", lv:["A1", "A2"], re:/\b(on (monday|tuesday|wednesday|thursday|friday|saturday|sunday)|at (night|noon|\d)|in the (morning|afternoon|evening))/},
  {id:"past", lv:["A2"], re:/\b(was|were|went|did|ate|bought|saw|took|came|made|[a-z]{3,}ed)\b/},
  {id:"prog", lv:["A2"], re:/\b(am|is|are) [a-z]+ing\b/},
  {id:"inf", lv:["A2"], re:/\b(want|wants|need|needs|like|likes|try|tries) to\b/},
  {id:"fut", lv:["A2", "B1"], re:/\b(will|going to)\b/},
  {id:"modal", lv:["A2", "B1"], re:/\b(can|must|should|could)\b/},
  {id:"comp", lv:["A2", "B1"], re:/\b([a-z]+er|more [a-z]+) than\b/},
  {id:"perf", lv:["B1", "B2"], re:/\b(have|has) (been|[a-z]+ed|seen|done|gone|eaten|taken|written|known|had|made)\b/},
  {id:"rel", lv:["B1", "B2"], re:/[a-z] (who|which) /},
  {id:"cond", lv:["B1", "B2"], re:/\bif\b/},
  {id:"pass", lv:["B2"], re:/\b(is|are|was|were|been|be) [a-z]+(ed|built|made|sold|held|found|known|written|spoken|taken|given)\b/}
];
const ENX_GRAM_N = 6;

/* ---------- courses: each world-language course read the other way round ---------- */
const enxWord = s => String(s || "").replace(/\s*\([^)]*\)/g, "").split(/[|/]/)[0].trim();
const ENXC = {};
for(const c of ENX){
  const src = COURSE[c]; if(!src) continue;
  const D = ENXD[c] || {}, course = {}, used = new Set();
  let n = 0;
  for(const lv of Object.keys(src)){
    course[lv] = src[lv].map(L => {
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
        const local = c === "zh" ? xlSpace(x[1]) : x[1], wrong = enxSlip(en, n++);
        return wrong ? [local, en, cz || null, wrong] : cz ? [local, en, cz] : [local, en];
      });
      const b = w.slice(0, 4).map(([e, l]) => `**${e}** = ${l}`).join(" · ");
      return {t:title, k:L.k === "f" ? "f" : "t", b, ico:L.ico, w:w.slice(0, 10), it, enx:c};
    });
    // grammar points: sentences of this level that show the point move into a lesson of their own
    for(const g of ENX_GRAM){
      if(!g.lv.includes(lv) || !D.gram || !D.gram[g.id]) continue;
      const take = [];
      for(const L of course[lv]){
        if(L.k === "g") continue;
        for(let i = L.it.length - 1; i >= 0 && take.length < ENX_GRAM_N && L.it.length > 6; i--)
          if(g.re.test(canon(L.it[i][1]).toLowerCase())) take.push(L.it.splice(i, 1)[0]);
        if(take.length >= ENX_GRAM_N) break;
      }
      if(take.length < 4){ for(const x of take) course[lv].find(L => L.k !== "g").it.push(x); continue; }
      let title = D.gram[g.id][0];
      if(used.has(title)) title += " · " + lv;
      used.add(title);
      course[lv].push({t:title, k:"g", b:D.gram[g.id][1], ico:"📐", w:[], it:take.reverse(), enx:c, gid:g.id});
    }
  }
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
  const shown = new Set([...seenLocal].map(x => first(x).toLowerCase()));
  for(const e of moreVocab(c, (t, en) => seenEn.has(en.toLowerCase()) || shown.has(t.toLowerCase()))){
    (ENXV[c][e.lv] = ENXV[c][e.lv] || []).push(e);
    ENXM[c][first(e.en).toLowerCase()] = e;
  }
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

/* ---------- the English drills explained to Spanish speakers, in the player's language ---------- */
// Titles and tips come from the interface packs (labels / UI_NOTES, keyed by the Spanish text); prompts, verb
// meanings, story questions and shop words from ENXD (ennative_<code>.js).
const enxLabel = (c, s) => (UI_PACKS[c] && UI_PACKS[c].labels && UI_PACKS[c].labels[s]) || s;
const enxNote = (c, s) => s ? String(s).split("\n").map(x => uiNote(x, c)).join("\n") : s;
const ENX_CACHE = {conj:{}, tricky:{}};
const CONJ_EN = CONJ.en, TRICKY_EN = TRICKY.en;
// verb drill titles and tense names in CONJ.en order: the usual English names of the tenses, instead of the Spanish
// ones. The interface packs translate both (labels / tenses), so a Portuguese interface shows "presente simples".
const ENX_CONJ_T = ["To be: present", "To be: negative", "Present simple: I, you, we, they", "Present simple: he / she + -s",
  "Present simple: -es", "Present simple: -ies", "Have and has", "Negative: don't and doesn't", "Questions: do and does", "Present review",
  "To be: past (was / were)", "Past simple: regular (-ed)", "Past simple: spelling changes", "Irregular past I", "Irregular past II",
  "Irregular past III", "Past negative: didn't", "Past questions: did", "Present continuous", "-ing: spelling", "Future with going to",
  "Future with will", "Past review", "Future review", "Present perfect: regular", "Irregular participles I", "Irregular participles II",
  "Irregular participles III", "Present perfect negative", "Past continuous", "Would", "Used to", "Past simple or present perfect",
  "Irregular verbs review", "B1 review", "Past perfect", "Present perfect continuous", "Past perfect continuous", "Future continuous",
  "Future perfect", "Conditional perfect", "Irregulars: past and participle", "Perfect tenses review", "Continuous tenses review",
  "Final boss: every tense"];
const ENX_TENSE = {bePres:"present", beNeg:"negative", bePast:"past", pres:"present simple", presNeg:"present simple negative",
  presQ:"present simple question", past:"past simple", pastNeg:"past simple negative", pastQ:"past simple question", prog:"present continuous",
  goingTo:"future with going to", will:"future with will", presPerf:"present perfect simple", presPerfNeg:"present perfect negative",
  pastProg:"past continuous", would:"conditional (would)", usedTo:"used to", pastPerf:"past perfect", presPerfProg:"present perfect continuous",
  futProg:"future continuous", futPerf:"future perfect", condPerf:"conditional perfect", pastPerfProg:"past perfect continuous"};
function enxConj(c){
  if(ENX_CACHE.conj[c]) return ENX_CACHE.conj[c];
  const out = {};
  let k = 0;
  for(const lv of Object.keys(CONJ_EN)) out[lv] = CONJ_EN[lv].map(x => Object.assign({}, x, {t:ENX_CONJ_T[k++] || x.t, b:enxNote(c, x.b)}));
  return ENX_CACHE.conj[c] = out;
}
function enxTricky(c){
  if(ENX_CACHE.tricky[c]) return ENX_CACHE.tricky[c];
  const D = ENXD[c] || {}, P = D.tricky || [], out = {};
  let k = 0;
  for(const lv of Object.keys(TRICKY_EN)) out[lv] = TRICKY_EN[lv].map(x => Object.assign({}, x, {
    t:x.t.replace(/ o /g, " / ").replace(/; /g, " · "), b:enxNote(c, x.b),
    w:x.w ? x.w.map((p, i) => [p[0], (D.here || [])[i] || p[1]]) : x.w,
    it:x.it.map(it => { const y = it.slice(); if(P[k]) y[0] = P[k]; k++; return y; })}));
  if(k !== P.length) try{ console.warn("ennative: Tricky Pairs prompts for", c, P.length, "≠", k); }catch(e){}
  return ENX_CACHE.tricky[c] = out;
}
Object.defineProperty(CONJ, "en", {configurable:true, enumerable:true, get(){ const c = enxNow(); return c ? enxConj(c) : CONJ_EN; }, set(v){}});
Object.defineProperty(TRICKY, "en", {configurable:true, enumerable:true, get(){ const c = enxNow(); return c ? enxTricky(c) : TRICKY_EN; }, set(v){}});
// number skills: titles in every language (Number Cruncher reads concept[native code])
for(const lv of Object.keys(NUMSYL)) for(const x of NUMSYL[lv]) for(const c of ENX) if(x[c] === undefined) x[c] = enxLabel(c, x.es || x.en) || x.en;
// story questions in the player's language (the world-language stories, read in English)
for(const s of STORIES) if(s.lang && ENXD[s.lang] && ENXD[s.lang].stories){
  const qs = ENXD[s.lang].stories[s.id] || [];
  let j = 0;
  for(const p of s.p) if(p.q){ if(qs[j]) p.q[s.lang] = qs[j]; j++; }
}
const ENV_KEYS = Object.keys(ENV);
const ENX_SHOP = {"cuesta":0, "en total":1, "el cambio":2};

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
freshState = wrap("freshState", "ennative", freshState, orig => function(o){
  const keep = enxNew; enxNew = o;
  try{ return orig.apply(this, arguments); } finally{ enxNew = keep; }
});
islandsFor = wrap("islandsFor", "ennative", islandsFor, orig => function(target){
  if(target === "English"){ const c = enxNow(); if(c) return ISLANDS.filter(i => i.lang === c); }
  return orig.apply(this, arguments);
});
storiesFor = wrap("storiesFor", "ennative", storiesFor, orig => function(tgt){
  const c = tgt === "en" && enxNow();
  return c ? STORIES.filter(s => s.lang === c && s.p.every(p => !p.q || p.q[c])) : orig.apply(this, arguments);
});
// verb meanings in the player's language (genConj reads ENV[verb].es)
genConj = wrap("genConj", "ennative", genConj, orig => function(st){
  const c = enxOf(st), V = c && ENXD[c] && ENXD[c].verbs;
  if(!V) return orig.apply(this, arguments);
  const saved = ENV_KEYS.map(k => ENV[k].es), tn = CT_NAME.en;
  ENV_KEYS.forEach((k, i) => { if(V[i]) ENV[k].es = V[i]; });
  CT_NAME.en = ENX_TENSE;
  try{ return orig.apply(this, arguments); }
  finally{ ENV_KEYS.forEach((k, i) => { ENV[k].es = saved[i]; }); CT_NAME.en = tn; }
});
generate = wrap("generate", "ennative", generate, orig => function(st, plan){
  const res = orig.apply(this, arguments), c = enxOf(st);
  if(!c || !res) return res;
  const ch = res.challenge;
  // tips written in Spanish for Spanish speakers (numbers, verbs, tricky pairs): the player's language
  if(res.lesson && res.lesson.body) res.lesson.body = enxNote(c, res.lesson.body);
  if(ch && ch.why) ch.why = enxNote(c, ch.why);
  // a number's meaning was written in Spanish words: show the digits instead (or nothing when the question has none)
  if(ch && (ch.k === "n" || ch.nn || st.mode === 4 || /^(Digit Dictation|Real-World Numbers|Clock Watcher|Price Check|Number Pick|Number Match)$/.test(ch.game)) && ch.mean && /\p{L}/u.test(ch.mean) && ch.game !== "Linguistic Math") ch.mean = /\d/.test(ch.target || "") ? String(ch.target) : "";
  if(res.lesson && Array.isArray(res.lesson.words)) res.lesson.words.forEach(x => {
    if(typeof x.m === "string" && ENX_SHOP[x.m] !== undefined && ENXD[c].shop) x.m = ENXD[c].shop[ENX_SHOP[x.m]];
    if(c === "zh" && typeof x.m === "string") x.m = xlSpace(x.m);
  });
  // Chinese is stored with spaces between words; on screen it is written without them
  if(c === "zh" && ch){
    for(const k of ["target", "mean", "hint"]) if(typeof ch[k] === "string") ch[k] = xlSpace(ch[k]);
    if(ch.dlg && Array.isArray(ch.dlg.hist)) ch.dlg.hist.forEach(h => { if(h.tr) h.tr = xlSpace(h.tr); });
  }
  return res;
});
renderMenu = wrap("renderMenu", "ennative", renderMenu, orig => function(){
  const r = orig.apply(this, arguments), c = enxOf(setup);
  const note = $("xlNote");
  if(note && c){ note.hidden = false; note.textContent = "🌍 " + ENX_LEARN[c] + " · " + WL[c].self; }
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
if(window.__PGM_TEST) window.__enx = {ENX_CONJ_T, ENXC, ENXV, ENXM, EN_BASE, enxNow, enxOf, enxSlip, enxConj, enxTricky, ENXD, CONJ_EN, TRICKY_EN};
