// English from the four world-language packs. Keep the active campaign and its
// source language untouched. Progress follows the English text, not row order.
profile.englishPractice = {};
const EnglishPractice = (() => {
  const copy = {
    ar:{title:"تعلّم الإنجليزية", lessons:"الدروس", study:"تصفّح الجمل", choose:"اختر الترجمة الإنجليزية", write:"اكتب بالإنجليزية", listen:"استمع واختر المعنى", play:"استمع", reveal:"إظهار النص", check:"تحقّق", skip:"لا أعرف", yes:"إجابة صحيحة", no:"الإجابة المقترحة", next:"التالي", review:"راجع أخطاءك", score:"النتيجة", again:"حاول مرة أخرى", exit:"إغلاق", level:"المستوى", done:"جمل أتقنتها", change:"تغيير اللغة"},
    zh:{title:"学英语", lessons:"课程", study:"预习例句", choose:"选择英语译文", write:"用英语写出译文", listen:"听英语，选择中文意思", play:"播放", reveal:"显示原文", check:"检查", skip:"不知道", yes:"回答正确", no:"参考答案", next:"下一题", review:"复习错题", score:"本次得分", again:"再练一次", exit:"关闭", level:"级别", done:"已答对的句子", change:"切换语言"},
    fr:{title:"Apprendre l’anglais", lessons:"Leçons", study:"Découvrir les phrases", choose:"Choisis la traduction anglaise", write:"Écris en anglais", listen:"Écoute et choisis le sens", play:"Écouter", reveal:"Afficher le texte", check:"Vérifier", skip:"Je ne sais pas", yes:"Bonne réponse", no:"Réponse proposée", next:"Suite", review:"Revoir mes erreurs", score:"Résultat", again:"Recommencer", exit:"Fermer", level:"Niveau", done:"Phrases réussies", change:"Changer de langue"},
    pt:{title:"Aprender inglês", lessons:"Lições", study:"Estudar as frases", choose:"Escolha a tradução em inglês", write:"Escreva em inglês", listen:"Ouça e escolha o significado", play:"Ouvir", reveal:"Mostrar texto", check:"Conferir", skip:"Não sei", yes:"Resposta correta", no:"Resposta sugerida", next:"Avançar", review:"Revisar meus erros", score:"Resultado", again:"Tentar de novo", exit:"Fechar", level:"Nível", done:"Frases acertadas", change:"Mudar de idioma"}
  };
  // Key by the original title so reordering a syllabus never shifts translations.
  const titles = {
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
  const codes = Object.keys(copy);
  const entry = () => '<div class="epLaunch">' + codes.map(c =>
    `<button type="button" class="chip" data-english="${c}" lang="${c}" dir="auto">${copy[c].title}</button>`).join("") + '</div>';
  $("uiStatus").after(document.createRange().createContextualFragment(entry()));
  $("nativeSel").addEventListener("change", e=>{
    const val = e.target.value;
    if(!val.startsWith("english:")) return;
    e.stopImmediatePropagation();
    e.target.value = setup.native;
    open(val.slice(8));
  }, true);
  const dialog = document.createElement("dialog");
  dialog.id = "epRoom";
  dialog.setAttribute("aria-labelledby","epTitle");
  document.body.appendChild(dialog);
  const cache = {};
  function units(c, lv){
    const key = c + lv;
    if(!cache[key]) cache[key] = COURSE[c][lv].map(l => ({
      title:titles[c][l.t] || l.t, icon:l.ico || "📘", rows:l.it.map(([pattern, target]) => {
        // The first reading is in the local script. Later ones may be romanizations.
        const local = canon(target);
        const en = canon(pattern);
        return {en, pattern, local:c === "zh" ? xlSpace(local) : local, key:lv + "|" + en};
      })
    }));
    return cache[key];
  }
  let code, lang, lv, state, lesson, mode, items, at, score, previous, choices, answered;
  const enText = str => `<bdi lang="en" dir="ltr">${esc(str)}</bdi>`;
  const btn = (action,label,css="ghost") => `<button type="button" class="${css}" data-ep="${action}">${label}</button>`;
  const audio = i => Narrator.available() ? btn("audio:"+i,"🔊 "+lang.play,"chip") : "";
  const fraction = (n,total) => `<bdi dir="ltr">${n} / ${total}</bdi>`;
  function paint(title, content){
    Narrator.stop();
    dialog.innerHTML = `<header><h2 tabindex="-1" id="epTitle">${title}</h2>${btn("exit",lang.exit,"chip")}</header>${content}`;
    dialog.scrollTop = 0;
    $("epTitle").focus({preventScroll:true});
  }
  function open(c){
    if(!codes.includes(c)) return;
    if(!$("frSheet").hidden) frClose();
    if(!dialog.hasAttribute("open")){
      previous = document.activeElement;
      if(dialog.showModal) dialog.showModal(); else dialog.setAttribute("open","");
      document.body.classList.add("epActive");
    }
    code=c; lang=copy[c]; dialog.lang=c; dialog.dir=c==="ar"?"rtl":"ltr";
    const book = profile.englishPractice ||= {};
    if(!book[c] || typeof book[c].answers !== "object" || !book[c].answers) book[c]={lv:"A1", answers:{}};
    state = book[c];
    lv = Object.hasOwn(COURSE[c],state.lv) ? state.lv : "A1";
    browse();
  }
  function close(){
    Narrator.stop();
    if(dialog.close) dialog.close(); else dialog.removeAttribute("open");
    document.body.classList.remove("epActive");
    renderMenu();
    if(previous && previous.isConnected && previous !== document.body && previous.getClientRects().length) previous.focus();
    else document.querySelector('#menu [data-english="'+code+'"]').focus();
  }
  const missed = () => units(code,lv).flatMap(l=>l.rows).filter(r=>state.answers[r.key]===false);
  function browse(){
    const list=units(code,lv), errors=missed(), rows=list.flatMap(l=>l.rows);
    const count = a => a.filter(r=>state.answers[r.key]===true).length;
    const levels = Object.keys(COURSE[code]).map(x =>
      `<button type="button" data-ep="lv:${x}" aria-pressed="${lv===x}" class="chip">${x}</button>`).join("");
    paint(lang.title, `<nav aria-label="${lang.change}">${codes.map(c=>`<button class="chip" lang="${c}" data-ep="lang:${c}" aria-pressed="${c===code}">${esc(WL[c].self)}</button>`).join("")}</nav>
      <nav dir="ltr" aria-label="${lang.level}">${levels}</nav>
      <p>${lang.done} · ${fraction(count(rows),rows.length)}</p>
      ${errors.length?btn("review",lang.review+" · "+errors.length,"primary"):""}
      <div class="epList">${list.map((l,i)=>btn("unit:"+i,
        `<span>${l.icon} ${esc(l.title)}<small>${enText(l.rows[0].en)}</small></span>${fraction(count(l.rows),l.rows.length)}`,"ghost epUnit")).join("")}</div>`);
  }
  function study(l){
    lesson=l; items=l.rows;
    paint(esc(l.title), btn("home","‹ "+lang.lessons,"chip")+
      `<div class="epList">${btn("mode:choose",lang.choose,"primary")}${btn("mode:write",lang.write)}
      ${Narrator.available()?btn("mode:listen","🎧 "+lang.listen):""}</div>
      <h3>${lang.study}</h3>`+items.map((r,i)=>`<div class="epPair"><span>${esc(r.local)}<br>${enText(r.en)}</span>${audio(i)}</div>`).join(""));
  }
  function start(m){
    mode=m; items=shuffle(lesson.rows); at=0; score=0; question();
  }
  function question(){
    answered=false;
    const row=items[at], listening=mode==="listen", field=listening?"local":"en";
    const pool=lesson.rows.length>=4?lesson.rows:units(code,lv).flatMap(l=>l.rows);
    const options=[...new Set(pool.filter(r=>r.local!==row.local && r.en!==row.en).map(r=>r[field]))];
    choices=shuffle([row[field], ...shuffle(options).slice(0,3)]);
    const promptText=listening ? audio(at)+btn("show",lang.reveal,"chip")+`<p hidden id="epScript">${enText(row.en)}</p>` : esc(row.local);
    const inputs=mode==="write" ? `<form id="epForm"><input dir="ltr" lang="en" aria-label="${lang.write}" id="epInput" autocomplete="off" required maxlength="500"><button class="primary" type="submit">${lang.check}</button></form>` :
      choices.map((s,i)=>btn("pick:"+i,listening?esc(s):enText(s))).join("");
    paint(lang[mode], `<div class="epLine">${btn("home","‹ "+lang.lessons,"chip")}${fraction(at+1,items.length)}</div>
      <progress value="${at}" max="${items.length}"></progress>
      <div class="epQuestion">${promptText}</div><div class="epList">${inputs}${btn("skip",lang.skip,"chip")}</div>`);
    if(mode==="write") $("epInput").focus();
    if(listening && Narrator.available()) speak(at);
  }
  function speak(i){ Narrator.say([{lang:"en-US",text:items[i].en}]); }
  function answer(value){
    if(answered) return;
    answered=true;
    const r=items[at];
    const ok = mode==="write" ? value!==null && gradeLocal({mode:1,target:"English",native:XL_NAME[code]},
      {k:"s",al:"en",acc:[r.pattern],answerKey:r.en,game:"Classic Mine",target:r.local,cw:[],why:""},value,false).correct :
      value===r[mode==="listen"?"local":"en"];
    if(ok) score++;
    const fresh=state.answers[r.key]!==true;
    state.answers[r.key]=ok;
    recordAnswer(ok,ok && fresh?5:0,false);
    const tip = !ok && mode !== "listen" ? tipsFor(r.en, value, "en", [], null, code)[0] : "";
    paint((ok?"✓ "+lang.yes:"↺ "+lang.no),`<div class="epQuestion">${esc(r.local)}<br>${enText(r.en)}</div>
      ${!ok && value?`<p>✗ <bdi>${esc(value)}</bdi></p>`:""}
      ${tip ? `<p class="epTip">💡 ${esc(tip)}</p>` : ""}
      <div class="epLine">${audio(at)}${btn("next",lang.next,"primary")}</div>`);
  }
  function next(){
    if(++at<items.length) return question();
    paint(lang.score,`<div class="epQuestion">${fraction(score,items.length)}</div>
      <div class="epList">${missed().length?btn("review",lang.review,"primary"):""}${btn("again",lang.again)}${btn("home",lang.lessons)}</div>`);
  }
  dialog.addEventListener("click", e=>{
    const b=e.target.closest("[data-ep]"); if(!b) return;
    const [action,x]=b.dataset.ep.split(":");
    switch(action){
      case "exit": return close();
      case "lang": return open(x);
      case "lv": state.lv=lv=x; saveProfile(); return browse();
      case "home": return browse();
      case "unit": return study(units(code,lv)[+x]);
      case "mode": return start(x);
      case "audio": return speak(+x);
      case "show": $("epScript").hidden=false; b.hidden=true; return;
      case "skip": return answer(null);
      case "pick": return answer(choices[+x]);
      case "next": return next();
      case "again": return start(mode);
      case "review": lesson={rows:missed()}; return start("choose");
    }
  });
  dialog.addEventListener("submit",e=>{ e.preventDefault(); if($("epInput").value.trim()) answer($("epInput").value.trim()); });
  dialog.addEventListener("cancel",e=>{e.preventDefault();close();});
  dialog.addEventListener("keydown",e=>{
    e.stopPropagation();
    if(e.isComposing || e.repeat) return;
    if(e.key==="Escape"){ e.preventDefault(); close(); }
    else if(e.key==="Enter" && e.target.id==="epTitle"){ e.preventDefault(); dialog.querySelector(".primary")?.click(); }
  });
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-english]");
    if(b) open(b.dataset.english);
  });
  if(window.__PGM_TEST) window.__english = {units, get row(){return items[at];}};
  return {entry,open,units};
})();
