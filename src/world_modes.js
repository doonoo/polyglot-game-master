/* ===================== What each mode is about (3.9) =====================
   One entry of WD per mode; the parts are explained at the top of world.js, the drawings are in world_art.js.
   1 Practice        Leo's garden: every lesson of the level is a plant (sprout, bud, in bloom = learned)
   3 Survivor        the mountain: ten ledges to a camp, a night's rest gives a heart back
   4 Number Cruncher the market stall · 5 Lexicon the photo wall · 6 Island Hopper the island that fills up
   7 Conjugation Station the train line · 8 Tricky Pairs the wood at dusk · 10 Grammar Gym the bar with its plates
   11 Card Clash the arena · 12 Dialogues where the talk takes place · 9 Sandbox a castle on the beach */
Object.assign(I18N.en, {
  wd1_l:"Leo's garden: {n} of {d} planted in this round", wd1_all:"{lv} garden: {n} of {d} lessons in bloom", wd1_grow:"{n} more growing",
  wd3_l:"The mountain: ledge {n} of {d}, {hp} hearts", wd3_m:"{n} m", wd3_camp:"Camp {n} reached!", wd3_rest:"A night by the fire: one heart back.", wd3_full:"All three hearts, on to the next stretch.", wd3_end:"You climbed {n} m!", wd3_best:"Your highest climb so far!", wd3_old:"Your highest climb: {n} m", wd3_next:"Climb on", wd3_lv:"From here on: {lv}", wd3_again:"Climb again",
  wd4_l:"The market stall: {n} of {d} price tags on the line", wd4_all:"{lv} numbers: {n} of {d} learned",
  wd5_l:"The photo wall: {n} of {d} photos in this round", wd5_all:"{lv} words: {n} of {d} learned",
  wd6_l:"The island: {n} of {d} phrases known by heart", wd6_all:"{name}: {n} of {d} phrases known by heart", wd6_go:"Hide it, I'll try", wd6_look:"Phrase", wd6_hint:"Say it a few times. The question comes without it.", wd6_end:"{name}: done!", wd6_endN:"All its phrases are yours now.", wd6_next:"Sail on: {name}",
  wd7_l:"The train: stop {n} of {d}", wd7_all:"{lv} verbs: {n} of {d} learned",
  wd8_l:"The path through the wood: {n} of {d} lanterns lit", wd8_all:"{lv} pairs: {n} of {d} told apart"
});
Object.assign(I18N.es, {
  wd1_l:"El jardín de Leo: {n} de {d} plantadas en esta ronda", wd1_all:"Jardín {lv}: {n} de {d} lecciones en flor", wd1_grow:"{n} más creciendo",
  wd3_l:"La montaña: saliente {n} de {d}, {hp} corazones", wd3_m:"{n} m", wd3_camp:"¡Campamento {n}!", wd3_rest:"Una noche junto al fuego: recuperas un corazón.", wd3_full:"Con los tres corazones, a por el siguiente tramo.", wd3_end:"¡Subiste {n} m!", wd3_best:"¡Tu subida más alta hasta ahora!", wd3_old:"Tu subida más alta: {n} m", wd3_next:"Seguir subiendo", wd3_lv:"A partir de aquí: {lv}", wd3_again:"Subir otra vez",
  wd4_l:"El puesto del mercado: {n} de {d} etiquetas en la cuerda", wd4_all:"Números {lv}: {n} de {d} aprendidos",
  wd5_l:"La pared de fotos: {n} de {d} fotos en esta ronda", wd5_all:"Palabras {lv}: {n} de {d} aprendidas",
  wd6_l:"La isla: {n} de {d} frases de memoria", wd6_all:"{name}: {n} de {d} frases de memoria", wd6_go:"Ocúltala, voy a probar", wd6_look:"Frase", wd6_hint:"Dila unas cuantas veces. La pregunta viene sin ella.", wd6_end:"{name}: ¡completa!", wd6_endN:"Todas sus frases ya son tuyas.", wd6_next:"Seguir navegando: {name}",
  wd7_l:"El tren: parada {n} de {d}", wd7_all:"Verbos {lv}: {n} de {d} aprendidos",
  wd8_l:"El camino del bosque: {n} de {d} faroles encendidos", wd8_all:"Parejas {lv}: {n} de {d} distinguidas"
});
const wdLow = k => String(k || "").toLowerCase();
const wdOf = st => t("wd_of", {n:Math.min(wdTen(st).length, WD_LEN), d:WD_LEN});

/* ---------- 1 Practice ---------- */
/* how far each lesson of the level is: 0 not met, 1 sprout, 2 bud, 3 in bloom (the same steps as the dots in the level map) */
const wdStages = st => (st.syllabus || []).map((k, i) => { if(st.done[i]) return 3; const x = st.srs.find(y => wdLow(y.k) === wdLow(k)); return x ? Math.min(2, 1 + (x.c || 0)) : 0; });
const wdKind = (st, i) => (wdRd(st).no * 7 + i * 5) % 16;      // which flower stands where: another bed every round
WD[1] = {
  len:WD_LEN,
  back:() => WA.place.garden(),
  // every right answer waters the whole bed: a sprout, a bud with the next one, a flower with the one after
  slots:st => { const n = wdTen(st).length; return Array.from({length:WD_LEN}, (_, i) => [36 + i * 46, 292, .96, WA.plant(wdKind(st, i), Math.max(0, Math.min(3, n - i)))]); },
  who:(st, m) => [["leo", Math.min(476, 36 + wdTen(st).length * 46), 303, .6, wdLeo(m)]],
  label:st => t("wd1_l", {n:wdTen(st).length, d:WD_LEN}),
  prog:wdOf,
  over(st){
    const rd = st.rd, up = rd.up, stages = up ? null : wdStages(st), lv = up || st.level, k = stages ? stages.length : 28, n = stages ? stages.filter(x => x === 3).length : k, grow = stages ? stages.filter(x => x && x < 3).length : 0;
    const per = Math.ceil(k / 2), row = r => Array.from({length:Math.min(per, k - r * per)}, (_, i) => TA.g(`translate(${22 + (r ? 13 : 0) + i * (356 / per)} ${r ? 304 : 281}) scale(${r ? .6 : .5})`, WA.plant(r * per + i, stages ? stages[r * per + i] : 3))).join("");
    return {
      title:up ? t("wd_lv", {lv}) : "", cast:["leo:cheer", up ? "nia:cheer" : "olga:happy"],
      pic:WA.place.garden() + row(0) + row(1), front:Array.from({length:WD_LEN}, (_, i) => TA.g(`translate(${20 + i * 40} ${436 - (i % 2) * 7}) scale(.92)`, i < rd.r ? WA.plant(wdKind(st, i), 3) : "")).join(""), sub:up && st.event ? esc(t(st.event.x, st.event.v)) : "",
      all:[n, k, t("wd1_all", {lv, n, d:k}) + (grow ? " · " + t("wd1_grow", {n:grow}) : "")]
    };
  }
};

/* ---------- 3 Survivor ---------- */
const wdHeight = st => st.stats.correct * 10;
WD[3] = {
  len:WD_LEN, ends:false,      // a new level doesn't cut the climb short: the camp tells it
  key:st => "z" + (wdRd(st).no - 1) % 4,
  back:st => { const z = (wdRd(st).no - 1) % 4; return WA.place.peak({zone:z}) + TA.g("translate(486 172) scale(.72)", WA.camp(z, false)); },
  slots:st => { const z = (wdRd(st).no - 1) % 4, n = wdTen(st).length; return Array.from({length:WD_LEN}, (_, i) => { const [x, y] = WA.ledge(i + 1); return [x + 9, y, .8, i < n ? WA.flag(z) : ""]; }).concat([0, 1, 2].map(i => [-88 + i * 27, 150, 1, i < st.hp ? WA.heart(0, 0, 1.25) : WA.heart(0, 0, 1.25, "rgba(28,26,51,.28)")])); },
  who:(st, m) => { const [x, y] = WA.ledge(wdTen(st).length); return [["leo", x - 8, y, .5, wdLeo(m)]]; },
  label:st => t("wd3_l", {n:wdTen(st).length, d:WD_LEN, hp:st.hp}),
  prog:st => t("wd3_m", {n:wdHeight(st)}),
  after(st, correct, plan, rd){ if(rd.r === WD_LEN && st.hp < 3 && st.clock !== "attack"){ st.hp++; rd.rest = 1; } },
  over(st, end){
    const rd = st.rd, z = (rd.no - 1) % 4, m = wdHeight(st), code = LANG_CODE[st.target], best = wdP().best, old = +best[code] || 0;
    if(end && m > old){ best[code] = m; rd.top = 1; try{ saveProfile(); }catch(e){} }
    return {
      title:end ? t("wd3_end", {n:m}) : t("wd3_camp", {n:rd.no}), cast:end ? ["leo:sad"] : ["leo:cheer"],
      pic:WA.place.peak({zone:z}) + TA.g("translate(292 418) scale(1.7)", WA.camp(z, !end)) + (end ? "" : [0, 1, 2].map(i => TA.g(`translate(${40 + i * 34} 126)`, WA.heart(0, 0, 1.6, i < st.hp ? "" : "rgba(28,26,51,.28)"))).join("")),
      sub:esc(end ? (rd.top || m > old ? t("wd3_best") : t("wd3_old", {n:Math.max(old, m)})) : [t(rd.rest ? "wd3_rest" : "wd3_full"), rd.up && rd.up !== st.level ? t("wd3_lv", {lv:st.level}) : ""].filter(Boolean).join(" ")),
      gain:end ? "" : t("wd3_m", {n:m}), next:t(end ? "wd3_again" : "wd3_next")
    };
  }
};

/* ---------- 4, 7 and 8: the points of a level, each learned after three right answers (practice.js) ---------- */
function wdBar(st, key){
  const up = st.rd.up, d = up ? syllabusFor(Object.assign({}, st, {level:up})).length : (st.syllabus || []).length, n = up ? d : st.done.filter(Boolean).length;
  return [n, d, t(key, {lv:up || st.level, n, d})];
}
const wdUp = st => st.rd.up ? {title:t("wd_lv", {lv:st.rd.up}), sub:st.event ? esc(t(st.event.x, st.event.v)) : ""} : {};
/* the lesson behind the question that is up */
const wdPoint = st => { const p = st.current && st.current.plan; if(!p) return null; try{ return p.kind === "syllabus" && st.syllabus ? conceptAt(st, p.idx) : findConcept(st, p.key); }catch(e){ return null; } };
const wdSay = (text, code) => `data-tlsay="${esc(text)}" data-tlang="${code}"`;

/* ---------- 4 Number Cruncher ---------- */
/* what goes on the tag: the number of the question, whichever side of it was written in digits */
function wdDigits(ch){
  const dig = s => /\d/.test(s) && String(s).length <= 13 && !/[a-z\u0600-\u06ff\u4e00-\u9fff]{3}/i.test(s), a = [ch.target].concat(ch.acc || []).map(x => String(x).trim()).find(dig);
  if(a) return a;
  const m = String(ch.mean || ""), sum = m.split("="), s = (sum.length > 1 && /[-+×÷*/−]/.test(sum[0]) ? sum[1] : sum[0]).trim();
  return dig(s) ? s : (m.match(/[$€]?\d[\d.,:/%]*/) || ["★"])[0];
}
const WD_BUY = ["nia", "tomas", "mimi", "greta", "paco", "duck", "bruno", "fay", "owlet", "mayor"];
const wdSvg = (w, h, body, label) => `<svg class="wd-draw" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" focusable="false">${body}</svg>`;
/* the number as something to look at: a clock, a price tag, a pizza, a rosette, a calendar page, fruit to count */
function wdNumPic(ch, ty){
  const s = String(ch.target).trim(), {r, c, p, l, e, g} = TA, INK = "#1C1A33", mid = 150;
  let m;
  if((m = /^(\d{1,2}):(\d{2})/.exec(s))){
    const H = (+m[1] % 12 + m[2] / 60) * 30, M = m[2] * 6, hand = (a, len, w, f) => `<path d="M60 66 L60 ${60 - len}" transform="rotate(${a} 60 60)" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
    return [wdSvg(300, 120, g("translate(46 0)", c(60, 60, 57, "#C9603A"), c(60, 60, 50, "#FFFDF6"), WA.rep(12, i => `<path d="M60 14 V${i % 3 ? 18 : 23}" transform="rotate(${i * 30} 60 60)" stroke="${INK}" stroke-width="${i % 3 ? 2 : 3.6}" stroke-linecap="round"/>`), hand(H, 26, 7, INK), hand(M, 39, 4.6, "#5B4BD6"), c(60, 60, 4.6, "#F2B01E")) + WA.txt(232, 72, s, WA.fitText(s, 36, 120), "var(--ink)"), s), true];
  }
  if((m = /^(\d+)\/(\d+)$/.exec(s)) && +m[2] <= 12){
    const a = +m[1], b = +m[2], at = k => [60 + 48 * Math.sin(k / b * 2 * Math.PI), 60 - 48 * Math.cos(k / b * 2 * Math.PI)], cut = k => { const [x1, y1] = at(k), [x2, y2] = at(k + 1); return `M60 60 L${x1.toFixed(1)} ${y1.toFixed(1)} A48 48 0 ${b === 1 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}Z`; };
    return [wdSvg(300, 120, g("translate(46 0)", c(60, 60, 57, "#E9E4F6"), c(60, 60, 51, "#fff"), WA.rep(b, k => p(cut(k), k < a ? "#FFC938" : "none", ` stroke="${k < a ? "#fff" : "#D9D4EE"}" stroke-width="3" stroke-linejoin="round"`) + (k < a ? (() => { const q = (k + .5) / b * 2 * Math.PI; return c(60 + 29 * Math.sin(q), 60 - 29 * Math.cos(q), b > 6 ? 4.5 : 7, "#E5484D"); })() : ""))) + WA.txt(232, 74, s, 40, "var(--ink)"), s), true];
  }
  if((m = /^([\d.,]+)\s?%$/.exec(s))){
    const v = Math.min(1, parseFloat(m[1].replace(",", ".")) / 100), C = 2 * Math.PI * 46;
    return [wdSvg(300, 120, `<circle cx="${mid}" cy="60" r="46" fill="none" stroke="#D9D4EE" stroke-width="15"/><circle cx="${mid}" cy="60" r="46" fill="none" stroke="#F2B01E" stroke-width="15" stroke-linecap="round" stroke-dasharray="${(C * v).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 ${mid} 60)"/>` + WA.txt(mid, 69, s, WA.fitText(s, 26, 70), "var(--ink)"), s), true];
  }
  if(/^\d+\s?(\.?[ºªo°]|st|nd|rd|th|er|e|ème|\.)$/i.test(s))
    return [wdSvg(300, 120, p("M128 74 L112 118 L132 108 L142 120 L150 82Z", "#3E86E0") + p("M172 74 L188 118 L168 108 L158 120 L150 82Z", "#2F6FBE") + WA.rep(12, i => `<circle cx="${mid}" cy="16" r="10" fill="#EF4452" transform="rotate(${i * 30} ${mid} 48)"/>`) + c(mid, 48, 33, "#FFC938") + c(mid, 48, 27, "#FFF6D8") + WA.txt(mid, 58, s, WA.fitText(s, 28, 46), INK), s), true];
  if(ty === "year" && /^\d{3,4}$/.test(s))
    return [wdSvg(300, 120, r(92, 14, 116, 100, 10, "#fff") + p("M92 24 Q92 14 102 14 H198 Q208 14 208 24 V40 H92Z", "#EF4452") + r(114, 4, 8, 22, 4, "#5F5A80") + r(178, 4, 8, 22, 4, "#5F5A80") + WA.txt(mid, 90, s, 42, INK), s), true];
  if(/^[$€¥]|^\S{0,3}\s?[\d.,]+\s?(€|\$|元|¥|R\$|ريال)$/.test(s))
    return [wdSvg(300, 120, `<path d="M58 60 C30 46 20 24 4 18" fill="none" stroke="#8A5226" stroke-width="3"/>` + p("M46 60 L82 16 H276 Q288 16 288 28 V92 Q288 104 276 104 H82Z", "#FFC938") + p("M46 60 L82 16 H276 Q288 16 288 28 V34 H67Z", "#FFD974") + c(76, 60, 8, "#8A5226") + c(76, 60, 5, "var(--card)") + WA.txt(186, 78, s, WA.fitText(s, 50, 170), INK), s), true];
  if(/^\d{1,2}$/.test(s) && +s <= 20 && +s > 0){
    const n = +s, f = [["#EF4452", "#C9303D"], ["#FFA02E", "#E07C14"], ["#8BC34A", "#699A2F"]][n % 3], per = 10, rows = Math.ceil(n / per);
    return [wdSvg(300, 120, WA.txt(52, 82, s, 62, "var(--ink)") + WA.rep(n, i => { const x = 110 + (i % per) * 19, y = (rows === 1 ? 62 : 42) + Math.floor(i / per) * 40; return c(x, y, 8.6, f[0]) + p(`M${x - 8.2} ${y + 2.6} A8.6 8.6 0 0 0 ${x + 8.2} ${y + 2.6} A10 7 0 0 1 ${x - 8.2} ${y + 2.6}Z`, f[1]) + l(`M${x} ${y - 7} q1 -5 4 -6`, "#6B4228", 1.8); }), s), true];
  }
  if(/^[\d.,\s−-]+$/.test(s)) return [wdSvg(300, 104, `<path d="M96 0 V20 M204 0 V20" stroke="#8A5226" stroke-width="4"/>` + r(20, 18, 260, 80, 10, "#C98A4E") + r(26, 24, 248, 68, 7, "#FFF3D9") + WA.txt(mid, 74, s, WA.fitText(s, 48, 226), INK), s), true];
  return null;
}
WD[4] = {
  len:WD_LEN, teach:true, host:"rosa", hang:true,
  back:() => WA.place.stall() + WA.place.line(150, 9),
  front:() => WA.place.stallFront(),
  got:(st, plan, ch) => wdDigits(ch),
  slots:st => { const g = wdTen(st); return Array.from({length:WD_LEN}, (_, i) => { const x = -12 + i * 47; return [x, WA.lineY(x, 150, 9), 1, WA.tag(g[i] || "", i)]; }); },
  // every right answer brings the next customer
  who:(st, m) => { const id = WD_BUY[(wdRd(st).no * 3 + wdRd(st).r) % WD_BUY.length]; return [["leo", 40, 292, .54, wdLeo(m)], ["+mate" + id, 440, 306, -.62, TA.actor(id, m === "sad" ? "think" : "happy")]]; },
  label:st => t("wd4_l", {n:wdTen(st).length, d:WD_LEN}), prog:wdOf,
  ask(st, ch){
    if(ch.game === "Match Madness") return null;
    const c = wdPoint(st); let x = null; try{ x = wdNumPic(ch, c && c.ty); }catch(e){}
    return x;
  },
  // a price list: the number, and how it is said
  page(st, c){
    const code = LANG_CODE[st.target], w = c.lesson.words.filter(x => /\d/.test(x.m));
    if(w.length < 3 || w.length !== c.lesson.words.length) return {};
    return {words:`<div class="wd-tags">${w.map(x => { const say = first(String(x.w)), rom = wdRom(x.w, code); return `<button type="button" ${wdSay(say, code)}><b dir="ltr">${esc(x.m)}</b><span dir="auto">${esc(code === "zh" ? xlSpace(say) : say)}${rom ? `<small dir="ltr">${esc(rom)}</small>` : ""}</span></button>`; }).join("")}</div>`};
  },
  over(st){
    const g = st.rd.got.slice(-WD_LEN);
    return Object.assign({cast:["leo:cheer", "rosa:cheer"], pic:WA.place.stall() + WA.place.line(150, 9) + WA.place.stallFront() + g.map((s, i) => { const x = 6 + i * 43; return TA.g(`translate(${x} ${WA.lineY(x, 150, 9)}) scale(1.02)`, WA.tag(s, i)); }).join(""), all:wdBar(st, "wd4_all")}, wdUp(st));
  }
};

/* ---------- 5 Lexicon Onslaught ---------- */
const wdWord = (st, k) => { const e = VMAP[LANG_CODE[st.target]] && VMAP[LANG_CODE[st.target]][wdLow(k)]; if(!e) return "📷"; const m = /^xl_(\w+)_(\d+)$/.exec(e.cat || ""); return wordPic(e, m && WL[m[1]].units[+m[2]].ico); };
WD[5] = {
  len:WD_LEN, host:"mimi", hang:true, look:"wd_words",
  teach:(st, c) => !!(c.plan.swarm && c.lesson.words.length),
  back:() => WA.place.wall() + WA.place.line(144, 8),
  got:(st, plan, ch) => wdWord(st, ch.wk),
  slots:st => { const g = wdTen(st); return Array.from({length:WD_LEN}, (_, i) => { const x = -12 + i * 47; return [x, WA.lineY(x, 144, 8), 1, WA.photo(g[i] || "", i)]; }); },
  who:(st, m) => [["leo", 340, 302, .6, wdLeo(m)], ["mate", 420, 300, .9, WA.camera(m === "cheer")]],
  label:st => t("wd5_l", {n:wdTen(st).length, d:WD_LEN}), prog:wdOf,
  // asked for the word: here is its photo (the other way round the photo would tell the answer)
  ask(st, ch){
    if(ch.al !== LANG_CODE[st.target] || !ch.wk || !/^(Classic Mine|Quick Pick|Syntax Scramble)$/.test(ch.game)) return null;
    const own = ch.game !== "Syntax Scramble", cap = own ? ch.target : ch.mean || "";
    return [`<div class="wd-print"><i aria-hidden="true">${esc(wdWord(st, ch.wk))}</i><b dir="auto">${esc(cap)}</b></div>`, own];
  },
  // three new words, each with its photo
  page(st, c){
    const code = LANG_CODE[st.target], nat = LANG_CODE[st.native];
    return {body:"", words:`<div class="wd-shots">${c.lesson.words.map((x, i) => { const say = first(String(x.w)), rom = wdRom(x.w, code); return `<button type="button" style="--i:${i}" ${wdSay(say, code)}><i aria-hidden="true">${esc(wdWord(st, first(x.w)))}</i><span><b lang="${TL_TAG(code)}" dir="${TL_DIR(code)}">${esc(code === "zh" ? xlSpace(say) : say)}</b>${rom ? `<small dir="ltr">${esc(rom)}</small>` : ""}<em lang="${TL_TAG(nat)}" dir="${TL_DIR(nat)}">${esc(first(String(x.m)))}</em></span><u aria-hidden="true">🔊</u></button>`; }).join("")}</div>`};
  },
  over(st){
    const g = st.rd.got.slice(-WD_LEN), up = st.rd.up, n = up ? 50 : st.vocabCleared;
    return Object.assign({cast:["leo:cheer", "mimi:cheer"], pic:WA.place.wall() + WA.place.line(116, 8) + g.map((s, i) => { const x = 6 + i * 43; return TA.g(`translate(${x} ${WA.lineY(x, 116, 8)}) scale(1.12)`, WA.photo(s, i)); }).join(""), all:[n, 50, t("wd5_all", {lv:up || st.level, n, d:50})]}, wdUp(st));
  }
};

/* ---------- 6 Island Hopper ---------- */
const WD_ISL = [14].concat(Array.from({length:14}, (_, i) => i).sort((a, b) => WA.ISLE[a][1] - WA.ISLE[b][1]));
/* how well each phrase is known: 0 not met, 1 met (a faint outline), 2 recalled once, 3 known by heart */
const wdIsle = st => wdStages(st);
const wdThing = (i, s) => s ? `<g class="wd-thing${s === 1 ? " ghost" : ""}" data-s="${s}">${WA.ISLE[i][2]()}</g>` : "";
const wdIslK = st => Math.max(0, islandsFor(st.target).findIndex(x => x.id === st.islandId)) % 4;
WD[6] = {
  len:WD_LEN, host:"pico", look:"wd6_look", hide:(st, c) => c.plan.kind !== "syllabus",      // when it is recalled later there is nothing to look at
  key:st => st.islandId,
  teach:(st, c) => c.plan.kind === "syllabus" && !c.studied && c.lesson.words.length > 0,
  back:st => WA.place.isle({k:wdIslK(st)}),
  slots:st => { const g = wdIsle(st); return WD_ISL.map(i => [WA.ISLE[i][0], WA.ISLE[i][1], 1, wdThing(i, g[i] || 0)]); },
  who:(st, m) => [["leo", -66, 298, .62, WA.boat(TA.g("translate(-14 -4) scale(.62)", wdLeo(m)))]],
  label:st => t("wd6_l", {n:st.done.filter(Boolean).length, d:(st.syllabus || []).length || 15}),
  prog:wdOf,
  page(st, c){
    const code = LANG_CODE[st.target], nat = LANG_CODE[st.native], w = c.lesson.words[0], x = canon(String(w.w)), rom = TL_ROM[code] ? XL_ROM[xlKey(x)] || "" : "";
    return {title:" ", body:"", go:t("wd6_go"), words:`<div class="wd-phrase"><p lang="${TL_TAG(code)}" dir="${TL_DIR(code)}">${esc(code === "zh" ? xlSpace(x) : x)}</p>${rom ? `<small dir="ltr">${esc(rom)}</small>` : ""}<em lang="${TL_TAG(nat)}" dir="${TL_DIR(nat)}">${esc(canon(String(w.m)))}</em>${tlTts() ? `<button type="button" class="ghost" ${wdSay(x, code)}>🔊 ${esc(t("hear"))}</button>` : ""}</div><p class="wd-hint">${esc(t("wd6_hint"))}</p>`};
  },
  over(st, end){
    const g = wdIsle(st), n = end ? g.length : g.filter(x => x === 3).length, d = g.length || 15, v = {
      cast:end ? ["leo:cheer", "pico:cheer"] : ["leo:cheer"], pic:TA.g("translate(0 24)", WA.place.isle({k:wdIslK(st)}) + WD_ISL.map(i => TA.g(`translate(${WA.ISLE[i][0]} ${WA.ISLE[i][1]})`, wdThing(i, end ? 3 : g[i] || 0))).join("")),
      all:[n, d, t("wd6_all", {n, d, name:uiLabel(st.island)})]
    };
    if(end){ v.title = t("wd6_end", {name:uiLabel(st.island)}); v.sub = esc(t("wd6_endN")); v.btn = wdSail(st); }
    return v;
  }
};
/* a finished island: on to the next one, without a list to choose from (Sandbox has the lists) */
function wdSail(st){
  const code = LANG_CODE[st.target], p = wdP(), won = (Array.isArray(p.isl[code]) ? p.isl[code] : []).filter(x => x !== st.islandId).concat(st.islandId);
  p.isl[code] = won; delete p.run[wdKeyOf(st)]; try{ saveProfile(); }catch(e){}
  const all = islandsFor(st.target).map(x => x.id), next = all.find(x => !won.includes(x)) || won.find(x => all.includes(x) && x !== st.islandId) || all[0];
  const b = document.createElement("button"); b.type = "button"; b.className = "primary"; b.id = "wdSailBtn"; b.textContent = t("wd6_next", {name:uiLabel(ISLANDS.find(i => i.id === next)[LANG_CODE[st.native]] || "")});
  b.addEventListener("click", () => { try{ Sound.start(); }catch(e){} setup.island = next; sail(next); });
  return b;
}

/* ---------- 7 Conjugation Station ---------- */
WD[7] = {
  len:WD_LEN, teach:true, host:"bruno",
  back:() => WA.place.rails(),
  slots:st => { const n = wdTen(st).length; return [[490, 284, 1, WA.station(n >= WD_LEN)]].concat(Array.from({length:WD_LEN}, (_, i) => [24 + i * 47, 284, 1, WA.stop(i < n, i === WD_LEN - 1)])); },
  who:(st, m) => [["train", 24 + (wdTen(st).length - 1) * 47 + 8, 300, 1, WA.train(lionSVG(m).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, ""))]],
  label:st => t("wd7_l", {n:wdTen(st).length, d:WD_LEN}), prog:wdOf,
  // the departure board: who, which verb, when
  ask(st, ch){
    const s = String(ch.target).split(/\s·\s/); if(s.length < 3 || ch.game === "Match Madness") return null;
    return [`<div class="wd-board" role="text" aria-label="${esc(ch.target)}">${s.slice(0, 3).map((x, i) => `<span class="f${i}" dir="auto">${esc(x)}</span>`).join("")}</div>`, true];
  },
  // the table of the verb, with what changes marked
  page(st, c){
    const code = LANG_CODE[st.target], w = c.lesson.words; if(w.length < 2 || code === "zh") return {};
    const rows = w.map(x => { const s = first(String(x.w)), i = s.indexOf(" "); return i > 0 ? [s.slice(0, i), s.slice(i + 1), s] : ["", s, s]; }), form = rows.map(x => x[1]);
    let k = 0; if(code !== "ar" && form.length > 2) while(form.every(f => f[k] && f[k] === form[0][k])) k++;
    const same = new Set(w.map(x => String(x.m))).size === 1;
    return {words:`<div class="wd-table">${same ? `<h3 dir="auto">${esc(w[0].m)}</h3>` : ""}${rows.map((x, i) => `<button type="button" ${wdSay(x[2], code)}><span lang="${TL_TAG(code)}" dir="${TL_DIR(code)}">${esc(x[0])}</span><b lang="${TL_TAG(code)}" dir="${TL_DIR(code)}">${k > 1 ? esc(x[1].slice(0, k)) + `<mark>${esc(x[1].slice(k))}</mark>` : esc(x[1])}</b>${same ? "" : `<small dir="auto">${esc(w[i].m)}</small>`}<u aria-hidden="true">🔊</u></button>`).join("")}</div>`};
  },
  over(st){
    return Object.assign({cast:["leo:cheer", "bruno:cheer"], pic:WA.place.rails() + TA.g("translate(258 284) scale(1.24)", WA.station(true)) + TA.g("translate(236 300) scale(1.12)", WA.train("")), all:wdBar(st, "wd7_all")}, wdUp(st));
  }
};

/* ---------- 8 Tricky Pairs ---------- */
/* the two look-alikes of the question, for the signpost */
function wdPair(st, c){
  c = c || wdPoint(st);
  const ch = st.current && st.current.challenge, o = ch && ch.game === "Word Duel" && Array.isArray(ch.opts) && ch.opts.length > 1 ? ch.opts : c && c.o && c.o.length > 1 ? c.o : [...String(c && c.b || "").matchAll(/\*\*([^*]+)\*\*/g)].map(m => m[1]);
  return o.length > 1 ? [o[0], o[1]] : ["?", "?"];
}
WD[8] = {
  len:WD_LEN, teach:true, host:"olga",
  back:() => WA.place.wood(),
  slots:st => { const n = wdTen(st).length, [a, b] = wdPair(st); return [[452, 300, .92, WA.signpost(a, b)]].concat(Array.from({length:WD_LEN}, (_, i) => [-46 + i * 44, 290, 1, WA.lantern(i < n)])); },
  who:(st, m) => [["leo", -72 + wdTen(st).length * 44, 303, .6, wdLeo(m)]],
  label:st => t("wd8_l", {n:wdTen(st).length, d:WD_LEN}), prog:wdOf,
  page(st, c){ const [a, b] = wdPair(st); return {extra:`<svg class="wd-sign" viewBox="-66 -134 132 136" aria-hidden="true" focusable="false">${WA.signpost(a, b)}</svg>`}; },
  over(st){
    return Object.assign({cast:["leo:cheer", "olga:cheer"], pic:WA.place.wood() + Array.from({length:WD_LEN}, (_, i) => TA.g(`translate(${20 + i * 40} ${i % 2 ? 312 : 290}) scale(${i % 2 ? 1.15 : 1})`, WA.lantern(true))).join(""), all:wdBar(st, "wd8_all")}, wdUp(st));
  }
};
