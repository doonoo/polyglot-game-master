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
  wd8_l:"The path through the wood: {n} of {d} lanterns lit", wd8_all:"{lv} pairs: {n} of {d} told apart",
  wd9_l:"The beach: {n} of {d} parts of the castle stand", wd9_done:"The castle stands!", wd9_part:"{n} of 10 parts built",
  wd10_l:"The gym: {kg} kg on the bar, question {n} of {d}", wd10_kg:"{n} kg", wd10_best:"{n} kg lifted, your best so far!", wd10_old:"{n} kg lifted. Your best: {b} kg", wd10_next:"Next workout",
  wd11_l:"The arena: {h} hearts. {foe}: {hp} of {max}", wd11_go:"Attack · {n}", wd11_next:"Fight again", wd11_foes:"{n} of {d} foes beaten", wd11_dmg:"{n} damage, best chain ×{c}",
  wdpd_l:"Birds on a wire: {k} of {d} sentences learned, {n} said from memory",
  wd16_l:"On the way through the story, {h} hearts left",
  wd12_l:"Two people talking, {h} hearts left", wd12_past:"Earlier", wd12_say:"Your reply in {l}:", wd12_gap:"You want to say: “{m}”", wd12_next:"Another conversation"
});
Object.assign(I18N.es, {
  wd1_l:"El jardín de Leo: {n} de {d} plantadas en esta ronda", wd1_all:"Jardín {lv}: {n} de {d} lecciones en flor", wd1_grow:"{n} más creciendo",
  wd3_l:"La montaña: saliente {n} de {d}, {hp} corazones", wd3_m:"{n} m", wd3_camp:"¡Campamento {n}!", wd3_rest:"Una noche junto al fuego: recuperas un corazón.", wd3_full:"Con los tres corazones, a por el siguiente tramo.", wd3_end:"¡Subiste {n} m!", wd3_best:"¡Tu subida más alta hasta ahora!", wd3_old:"Tu subida más alta: {n} m", wd3_next:"Seguir subiendo", wd3_lv:"A partir de aquí: {lv}", wd3_again:"Subir otra vez",
  wd4_l:"El puesto del mercado: {n} de {d} etiquetas en la cuerda", wd4_all:"Números {lv}: {n} de {d} aprendidos",
  wd5_l:"La pared de fotos: {n} de {d} fotos en esta ronda", wd5_all:"Palabras {lv}: {n} de {d} aprendidas",
  wd6_l:"La isla: {n} de {d} frases de memoria", wd6_all:"{name}: {n} de {d} frases de memoria", wd6_go:"Ocúltala, voy a probar", wd6_look:"Frase", wd6_hint:"Dila unas cuantas veces. La pregunta viene sin ella.", wd6_end:"{name}: ¡completa!", wd6_endN:"Todas sus frases ya son tuyas.", wd6_next:"Seguir navegando: {name}",
  wd7_l:"El tren: parada {n} de {d}", wd7_all:"Verbos {lv}: {n} de {d} aprendidos",
  wd8_l:"El camino del bosque: {n} de {d} faroles encendidos", wd8_all:"Parejas {lv}: {n} de {d} distinguidas",
  wd9_l:"La playa: {n} de {d} partes del castillo en pie", wd9_done:"¡El castillo está en pie!", wd9_part:"{n} de 10 partes construidas",
  wd10_l:"El gimnasio: {kg} kg en la barra, pregunta {n} de {d}", wd10_kg:"{n} kg", wd10_best:"{n} kg levantados, ¡tu mejor marca!", wd10_old:"{n} kg levantados. Tu mejor marca: {b} kg", wd10_next:"Siguiente entrenamiento",
  wd11_l:"La arena: {h} corazones. {foe}: {hp} de {max}", wd11_go:"Atacar · {n}", wd11_next:"Otra pelea", wd11_foes:"{n} de {d} rivales vencidos", wd11_dmg:"{n} de daño, mejor cadena ×{c}",
  wdpd_l:"Pájaros en un cable: {k} de {d} frases aprendidas, {n} dichas de memoria",
  wd16_l:"De camino por la historia, quedan {h} corazones",
  wd12_l:"Dos personas hablando, quedan {h} corazones", wd12_past:"Antes", wd12_say:"Tu respuesta en {l}:", wd12_gap:"Quieres decir: “{m}”", wd12_next:"Otra conversación"
});
/* hearts in the sky on the left, for the modes that count them; pill = a pale ground for a picture that is full there */
const wdHearts = (n, d, y, pill) => (pill ? [[-90, y, 1, TA.r(-15, -14, d * 23 + 7, 28, 14, "#fff", ' opacity=".86"')]] : []).concat(Array.from({length:d}, (_, i) => [-90 + i * 23, y, 1, WA.heart(0, 0, 1.08, i < n ? "" : pill ? "#CFCBE2" : "rgba(28,26,51,.3)")]));
const wdLow = k => String(k || "").toLowerCase();
/* against the clock there are no rounds: how many so far is the score */
const wdOf = st => st.clock === "attack" ? t("wd_atk", {n:st.stats.correct}) : t("wd_of", {n:Math.min(wdTen(st).length, WD_LEN), d:WD_LEN});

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
  back:st => { const z = (wdRd(st).no - 1) % 4; return WA.place.peak({zone:z}) + TA.g("translate(486 208) scale(.72)", WA.camp(z, false)); },
  slots:st => { const z = (wdRd(st).no - 1) % 4, n = wdTen(st).length; return Array.from({length:WD_LEN}, (_, i) => { const [x, y] = WA.ledge(i + 1); return [x + 9, y, .8, i < n ? WA.flag(z) : ""]; }).concat([0, 1, 2].map(i => [-88 + i * 27, 150, 1, i < st.hp ? WA.heart(0, 0, 1.25) : WA.heart(0, 0, 1.25, "rgba(28,26,51,.28)")])); },
  who:(st, m) => { const [x, y] = WA.ledge(wdTen(st).length); return [["leo", x - 8, y, .47, wdLeo(m)]]; },
  label:st => t("wd3_l", {n:wdTen(st).length, d:WD_LEN, hp:st.hp}),
  prog:st => t("wd3_m", {n:wdHeight(st)}),
  after(st, correct, plan, rd){ if(rd.r === WD_LEN && st.hp < 3 && st.clock !== "attack" && !luTP()){ st.hp++; rd.rest = 1; } },
  over(st, end){
    const rd = st.rd, z = (rd.no - 1) % 4, m = wdHeight(st), code = LANG_CODE[st.target], best = wdP().best, old = +best[code] || 0;
    if(end && m > old){ best[code] = m; rd.top = 1; try{ saveProfile(); }catch(e){} }
    return {
      title:end ? t("wd3_end", {n:m}) : t("wd3_camp", {n:rd.no}), cast:end && !st.timeUp ? ["leo:sad"] : ["leo:cheer"],
      pic:WA.place.peak({zone:z}) + TA.g("translate(292 418) scale(1.7)", WA.camp(z, !end)) + (end ? "" : [0, 1, 2].map(i => TA.g(`translate(${40 + i * 34} 126)`, WA.heart(0, 0, 1.6, i < st.hp ? "" : "rgba(28,26,51,.28)"))).join("")),
      sub:esc(end ? (rd.top || m > old ? t("wd3_best") : t("wd3_old", {n:Math.max(old, m)})) : [t(rd.rest ? "wd3_rest" : "wd3_full"), rd.up && rd.up !== st.level ? t("wd3_lv", {lv:st.level}) : ""].filter(Boolean).join(" ")),
      gain:end && !st.timeUp ? "" : t("wd3_m", {n:m}), next:t(end ? "wd3_again" : "wd3_next")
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
  let s = String(ch.target).replace(/[\u2066-\u2069]/g, "").trim(), m;
  const {r, c, p, l, e, g} = TA, INK = "#1C1A33", mid = 150;
  // Arabic questions give the number in both kinds of digits: 165 (١٦٥)
  if((m = /^([\d.,]+)\s*\(([\u0660-\u0669\u066b\u066c.,]+)\)$/.exec(s))) return [wdSvg(300, 104, `<path d="M96 0 V20 M204 0 V20" stroke="#8A5226" stroke-width="4"/>` + r(12, 18, 276, 80, 10, "#C98A4E") + r(18, 24, 264, 68, 7, "#FFF3D9") + p("M149 34 h2 v48 h-2Z", "#C98A4E") + WA.txt(84, 73, m[1], WA.fitText(m[1], 42, 116), INK) + WA.txt(216, 73, m[2], WA.fitText(m[2], 42, 116), INK), m[1]), true];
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
    return [wdSvg(300, 120, r(92, 14, 116, 100, 10, "#CFC9E6") + r(95, 17, 110, 94, 7, "#FFFDF6") + p("M92 24 Q92 14 102 14 H198 Q208 14 208 24 V40 H92Z", "#EF4452") + r(114, 4, 8, 22, 4, "#5F5A80") + r(178, 4, 8, 22, 4, "#5F5A80") + WA.txt(mid, 90, s, 42, INK), s), true];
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
    return {words:`<div class="wd-tags${w.length > 8 && w.every(x => String(x.m).length < 4) ? " many" : ""}">${w.map(x => { const say = first(String(x.w)), rom = wdRom(x.w, code); return `<button type="button" ${wdSay(say, code)}><b dir="ltr">${esc(x.m)}</b><span dir="auto">${esc(code === "zh" ? xlSpace(say) : say)}${rom ? `<small dir="ltr">${esc(rom)}</small>` : ""}</span></button>`; }).join("")}</div>`};
  },
  over(st){
    const g = st.rd.got.slice(-WD_LEN);
    return Object.assign({cast:["leo:cheer", "rosa:cheer"], pic:WA.place.stall() + WA.place.line(150, 9) + WA.place.stallFront() + g.map((s, i) => { const x = 6 + i * 43; return TA.g(`translate(${x} ${WA.lineY(x, 150, 9)}) scale(1.02)`, WA.tag(s, i)); }).join(""), all:wdBar(st, "wd4_all")}, wdUp(st));
  }
};

/* ---------- 5 Lexicon Onslaught ---------- */
const wdWord = (st, k) => { const e = VMAP[LANG_CODE[st.target]] && VMAP[LANG_CODE[st.target]][wdLow(k)]; if(!e) return "📷"; const m = /^(?:xl|enx)_(\w+)_(\d+)$/.exec(e.cat || ""); return wordPic(e, m && WL[m[1]].units[+m[2]].ico); };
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
  len:WD_LEN, host:"pico", look:"wd6_look", has:(st, c) => c.plan.kind === "syllabus" && c.lesson.words.length > 0,      // when it is recalled later there is nothing to look at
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
    end = end && !st.timeUp;      // the time ran out: the island stays open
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
  who:(st, m) => [["train", 24 + (wdTen(st).length - 1) * 47 + 8, 300, 1, WA.train(wdMine(lionSVG(m).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "")))]],
  label:st => t("wd7_l", {n:wdTen(st).length, d:WD_LEN}), prog:wdOf,
  // the departure board: who, which verb, when
  ask(st, ch){
    const s = String(ch.target).split(/\s·\s/); if(s.length < 3 || ch.game === "Match Madness") return null;
    return [`<div class="wd-board" role="text" aria-label="${esc(ch.target)}">${s.slice(0, 3).map((x, i) => `<span class="f${i}" dir="auto">${esc(x)}</span>`).join("")}</div>`, true];
  },
  // the table of the verb, with what changes marked
  page(st, c){
    const code = LANG_CODE[st.target], w = c.lesson.words; if(w.length < 2 || code === "zh") return {};
    const rows = w.map(x => { const s = first(String(x.w)), i = /^j['’]/i.test(s) ? 2 : s.indexOf(" "); return (/\?$/.test(s) && i > 0 ? [s.split(" ")[1], s, s] : i > 0 ? [s.slice(0, i), s.slice(i).trim(), s] : ["", s, s]).concat(x.r || ""); }), form = rows.map(x => x[1]);
    // marked: the ending that changes with the person (com|o, com|es), a whole word where little of it stays (have / has)
    const parts = form.map(f => f.split(" ")), one = parts.every(p => p.length === 1), many = code !== "ar" && form.length > 2 && parts.every(p => p.length === parts[0].length);
    const keep = parts[0].map((_, i) => { const col = parts.map(p => p[i]); let k = 0; if(col.every(x => x === col[0]) || col.every((x, j) => x === rows[j][0])) return -1; while(col.every(x => x[k] && x[k] === col[0][k])) k++; return k > 2 || k === 2 && one && (code !== "en" || col.some(x => x.length === 2)) ? k : 0; });
    const show = p => many ? p.map((x, i) => keep[i] < 0 || one && !keep[i] ? esc(x) : esc(x.slice(0, keep[i])) + (x.length > keep[i] ? `<mark>${esc(x.slice(keep[i]))}</mark>` : "")).join(" ") : esc(p.join(" "));
    const same = new Set(w.map(x => String(x.m))).size === 1;
    return {words:`<div class="wd-table">${same ? `<h3 dir="auto">${esc(w[0].m)}</h3>` : ""}${rows.map((x, i) => `<button type="button" ${wdSay(x[2], code)}><span lang="${TL_TAG(code)}" dir="${TL_DIR(code)}">${esc(x[0])}</span><b lang="${TL_TAG(code)}" dir="${TL_DIR(code)}">${show(parts[i])}${x[3] ? `<em dir="ltr">${esc(x[3])}</em>` : ""}</b>${same ? "" : `<small dir="auto">${esc(w[i].m)}</small>`}<u aria-hidden="true">🔊</u></button>`).join("")}</div>`};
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
  // a board holds a word or two: of "few / a few" it shows the first
  const word = s => String(s).length > 9 ? String(s).split(/\s*[/,;·]\s*/)[0] : s;
  return o.length > 1 ? [word(o[0]), word(o[1])] : ["?", "?"];
}
WD[8] = {
  len:WD_LEN, teach:true, host:"olga",
  back:() => WA.place.wood(),
  slots:st => { const n = wdTen(st).length, [a, b] = wdPair(st); return [[452, 300, .92, WA.signpost(a, b)]].concat(Array.from({length:WD_LEN}, (_, i) => [-46 + i * 44, 290, 1, WA.lantern(i < n)])); },
  who:(st, m) => [["leo", -72 + wdTen(st).length * 44, 303, .6, wdLeo(m)]],
  label:st => t("wd8_l", {n:wdTen(st).length, d:WD_LEN}), prog:wdOf,
  page(st, c){ const [a, b] = wdPair(st); return {extra:`<svg class="wd-sign" viewBox="-66 -134 132 136" aria-hidden="true" focusable="false">${WA.signpost(a, b)}</svg>`}; },
  over(st){
    return Object.assign({cast:["leo:cheer", "olga:cheer"], pic:WA.place.wood() + Array.from({length:WD_LEN}, (_, i) => TA.g(`translate(${20 + i * 40} ${i % 2 ? 312 : 290}) scale(${i % 2 ? 1.15 : 1})`, WA.lantern(!st.timeUp || i < st.rd.r))).join(""), all:wdBar(st, "wd8_all")}, wdUp(st));
  }
};

/* ---------- 9 Sandbox ---------- */
/* a sandcastle in ten parts. With a set number of rounds it is spread over them, without an end every ten right answers build one. */
const wdSand = st => { const c = st.custom || {}; return c.rounds ? Math.floor(10 * st.stats.correct / c.rounds) : wdTen(st).length; };
const wdPart = st => { const p = st.stats.correct / Math.max(1, st.stats.answered); return p >= .9 ? 3 : p >= .75 ? 2 : p >= .5 ? 1 : 0; };
WD[9] = {
  len:st => st.custom && st.custom.rounds ? 0 : WD_LEN, boss:false, host:"pico",
  stars:st => st.custom && st.custom.rounds ? wdPart(st) : wdStars(st.rd),
  // picked by hand to drill just that: then the rule comes first. In a mix of everything 📖 has it.
  teach:(st, c) => { const p = st.custom ? ptSel(st.custom, LANG_CODE[st.target]) : []; return p.length > 0 && p.length < 7 && st.custom.lessons !== false && !(st.met || []).includes(c.lesson.title); },
  back:() => WA.place.beach(),
  slots:st => [[284, 294, .86, WA.castle(wdSand(st))]].concat(st.custom && st.custom.hearts ? wdHearts(st.hp, st.custom.hearts, 150) : []),
  who:(st, m) => [["leo", 88, 304, .62, wdLeo(m)]],
  label:st => t("wd9_l", {n:wdSand(st), d:10}),
  prog:st => st.custom && st.custom.rounds ? t("wd_of", {n:st.stats.answered, d:st.custom.rounds}) : wdOf(st),
  over(st, end){
    const k = st.timeUp ? Math.min(10, st.stats.correct) : end ? wdSand(st) : 10, won = st.status !== "gameover" || st.timeUp;
    return {title:end ? t(!won ? "gameOver" : k === 10 ? "wd9_done" : "cDoneT") : "", cast:[won ? "leo:cheer" : "leo:sad"], pic:WA.place.beach() + TA.g("translate(262 330) scale(1.28)", WA.castle(k)), sub:end && k < 10 ? esc(t("wd9_part", {n:k})) : ""};
  }
};

/* ---------- 10 Grammar Gym ---------- */
/* a plate for every right answer; after twelve the inner ones are swapped for heavier ones */
const wdPlates = n => Array.from({length:Math.min(12, n)}, (_, i) => i < n - 12 ? "#2B2A44" : WA.PLATE[(i >> 1) % 5]);
const wdKg = st => st.stats.correct * 5;
const wdGymPt = (st, p) => (gymLessons(st.target, p.lv).find(x => x.idx === p.idx) || {label:uiLabel(p.t)}).label;
WD[10] = {
  len:0, teach:true, host:"bruno", boss:false,
  stars:st => { const p = st.stats.correct / Math.max(1, st.stats.answered); return p >= .9 ? 3 : p >= .75 ? 2 : p >= .6 ? 1 : 0; },
  back:() => WA.place.gym(),
  slots:st => [[-62, 156, 1, TA.r(-40, -17, 80, 34, 6, "#2B2A44") + TA.r(-36, -13, 72, 26, 4, "#3B3960") + WA.txt(0, 7, t("wd10_kg", {n:wdKg(st)}), WA.fitText(t("wd10_kg", {n:wdKg(st)}), 20, 66), "#FFD45C")]],
  // up it goes with a right answer, and down again
  who(st, m){ const pl = wdPlates(st.stats.correct); return [["bruno", 424, 304, -.6, TA.actor("bruno", m === "sad" ? "think" : m)], ["leo", 200, 304, .6, m === "cheer" ? wdLeo("cheer") + wdMine(WA.lift(pl)) : wdLeo(m) + WA.hair(pl)]]; },
  label:st => t("wd10_l", {kg:wdKg(st), n:Math.min(st.stats.answered + 1, st.gym.rounds), d:st.gym.rounds}),
  prog:st => t("wd_of", {n:st.stats.answered, d:st.gym.rounds}),
  page:(st, c) => ({title:wdGymPt(st, c.plan)}),
  duel:() => WA.place.gym(),
  over(st){
    const kg = wdKg(st), best = wdP().best, k = "10|" + LANG_CODE[st.target], old = +best[k] || 0, poor = !WD[10].stars(st), g = $("overText").querySelector(".gover ul"), pl = wdPlates(st.stats.correct);
    if(kg > old){ best[k] = kg; st.rd.top = 1; try{ saveProfile(); }catch(e){} }
    return {
      title:t(poor ? "gKeepT" : "gDoneT"), cast:[], sub:esc(st.rd.top ? t("wd10_best", {n:kg}) : t("wd10_old", {n:kg, b:Math.max(old, kg)})), next:t("wd10_next"),
      pic:WA.place.gym() + TA.g("translate(322 418) scale(-.94 .94)", TA.actor("bruno", poor ? "think" : "cheer")) + TA.g("translate(142 418) scale(.94)", poor ? TA.actor("leo", "think") + WA.hair(pl) : TA.actor("leo", "cheer") + WA.lift(pl)),
      extra:g ? `<div class="gover">${g.outerHTML}</div>` : ""
    };
  }
};

/* ---------- 11 Card Clash ---------- */
const wdPow = st => 8 * (1 + .25 * Math.min(st.card.chain, 6));      // what one card is worth: it grows with the chain (cards.js)
let wdHold = -1, wdKo = "";      // a beaten foe stays for a moment, so everybody sees it fall
const wdFoe = st => wdHold >= 0 ? wdHold : Math.min(st.card.foe, CARD_FOES.length - 1);
const WD_FOE_K = [.86, .78, .74];
function wdFoeBar(el){
  const c = S.card, held = wdHold >= 0;
  let b = el.querySelector(".wd-foe");
  if(!b){ b = document.createElement("div"); b.className = "wd-foe"; b.innerHTML = `<b dir="auto"></b><span><i></i></span>`; el.append(b); }
  b.firstChild.textContent = cardFoeName(CARD_FOES[wdFoe(S)]);
  b.querySelector("i").style.width = held ? "0%" : Math.max(0, Math.min(100, 100 * c.hp / c.max)) + "%";
}
/* a number that flies up from whoever was hit */
function wdHit(el, text, side, big){
  const b = document.createElement("b"); b.className = "wd-hit " + side + (big ? " big" : ""); b.textContent = text; el.append(b);
  setTimeout(() => b.remove(), 1500);
}
function wdMoveOnce(el, id, cls, ms){
  const g = el.querySelector(`[data-id="${id}"]`); if(!g) return;
  g.classList.remove("walk", "enter", cls); void g.getBoundingClientRect(); g.classList.add(cls); setTimeout(() => g.classList.remove(cls), ms);
}
WD[11] = {
  len:0, boss:false, box:"-110 108 620 198",
  stars:st => st.hp >= 4 ? 3 : st.hp >= 2 ? 2 : 1,
  key:st => "f" + wdFoe(st),
  back:st => WA.place.arena({k:wdFoe(st)}),
  slots:st => wdHearts(st.hp, CARD_HEARTS, 126),
  who(st, m){
    const c = st.card, k = wdFoe(st), mood = wdHold >= 0 ? "sad" : m === "cheer" ? "wow" : m === "sad" ? "cheer" : c.hp < c.max * .34 ? "angry" : "happy";
    return [["leo", 34, 306, .68, wdLeo(m)], ["foe", 366, 306, WD_FOE_K[k], WA.foe(k, mood)]];
  },
  label:st => t("wd11_l", {h:st.hp, foe:cardFoeName(CARD_FOES[wdFoe(st)]), hp:Math.max(0, st.card.hp), max:st.card.max}),
  prog:st => t("kFoe", {n:Math.min(st.card.foe + 1, CARD_FOES.length), d:CARD_FOES.length}),
  before(fresh, j){
    const ev = S.card.ev, id = ev && (S.tp || 0) + "|" + ev.id; if(!fresh || !j || !ev || !(ev.ko >= 0) || id === wdKo) return;
    wdKo = id; wdHold = ev.ko;
    clearTimeout(this.t);
    this.t = setTimeout(() => { wdHold = -1; const el = $("wdStrip"); if(!el || !wdLive(S) || S.mode !== 11 || S.status !== "playing") return; wdStrip(); wdFoeBar(el); wdMoveOnce(el, "foe", "enter", 700); }, animOn ? 1500 : 60);
  },
  act(el, fresh, j){
    wdFoeBar(el);
    const ev = S.card.ev, id = ev && (S.tp || 0) + "|" + ev.id; if(!fresh || !j || !ev || id === el.wdEv) return;
    el.wdEv = id;
    if(ev.hit){ wdMoveOnce(el, "foe", "lunge", 700); wdHit(el, "−❤️", "leo"); return; }
    wdMoveOnce(el, "leo", "dash", 700); wdMoveOnce(el, "foe", ev.ko >= 0 ? "fall" : "hurt", ev.ko >= 0 ? 1600 : 700);
    wdHit(el, "−" + ev.dmg + (ev.linked ? " 🔗" : ""), "foe", ev.linked || ev.dmg >= 60);
  },
  duel:st => WA.place.arena({k:wdFoe(st)}),
  go(st, n){ return t("wd11_go", {n:Math.round(wdPow(st) * n)}); },
  pow:st => wdPow(st),
  over(st){
    const c = st.card, won = st.status === "conquered", k = won ? CARD_FOES.length - 1 : Math.min(c.foe, CARD_FOES.length - 1), n = Math.min(c.foe, CARD_FOES.length);
    return {
      title:t(won ? "kWinT" : "kLoseT"), cast:[], next:t("wd11_next"), score:t("wd11_dmg", {n:c.dealt, c:c.best}), all:[n, CARD_FOES.length, t("wd11_foes", {n, d:CARD_FOES.length})],
      pic:WA.place.arena({k}) + TA.g(`translate(292 412) scale(${WD_FOE_K[k] * 1.16})`, WA.foe(k, won ? "sad" : st.timeUp ? "angry" : "cheer")) + TA.g("translate(98 418)", TA.actor("leo", won ? "cheer" : st.timeUp ? "happy" : "sad"))
    };
  }
};

/* ---------- 12 Dialogues ---------- */
/* where each talk happens (one of the story's places), with whom, and what the sign there says when it isn't the story's
   word: English, Spanish, French, Portuguese, Chinese, Arabic */
const WD_TALK = {cafe:["cafe", "tomas"], meet:["village", "fay"], taxi:["city", "bruno", ["Taxi", "Taxi", "Taxi", "Táxi", "出租车", "تاكسي"]], family:["house", "nia"], market:["market", "rosa"], bus:["rain", "greta"], phone:["clock", "duck"],
  directions:["cross", "nia"], clothes:["market", "duck", ["Clothes", "Ropa", "Vêtements", "Roupas", "服装", "ملابس"]], plans:["garden", "frog"], restaurant:["dining", "paco"], train:["train", "greta"], hobbies:["river", "bruno"], party:["fest", "mimi", ["Party", "Fiesta", "Fête", "Festa", "派对", "حفلة"]],
  doctor:["hall", "olga"], hotel:["hotel", "paco"], flat:["house", "mayor"], luggage:["train", "greta"], repair:["city", "owlet", ["Repairs", "Reparaciones", "Réparations", "Consertos", "维修", "تصليح"]], carhire:["rain", "bruno"], course:["school", "tomas", ["Courses", "Cursos", "Cours", "Cursos", "课程", "دورات"]],
  interview:["news", "fay", ["Interviews", "Entrevistas", "Entretiens", "Entrevistas", "面试", "مقابلات"]], complaint:["city", "duck", ["Returns", "Devoluciones", "Retours", "Devoluções", "退货", "المرتجعات"]], neighbour:["house", "bruno"], remote:["cafe", "rosa"], meeting:["hall", "mayor"], advice:["garden", "nia"], film:["theatre", "frog"]};
const wdSc = st => dlgFind(wdStay || st.dlg.order[Math.min(st.dlg.si, st.dlg.order.length - 1)]) || dlgScenes(st.level)[0];
const wdTalk = sc => WD_TALK[sc.id] || ["cafe", "tomas"];
let wdStay = "";      // the last answer of a talk is still said where it took place
/* the sign in the picture, in the language of the course: the chapters of the story have them all */
const wdSign = (place, code) => { for(const lv in TALE) for(const c of TALE[lv]) if(c.place === place) return tlIn(c.sign, code); return ""; };
const wdPlaceOf = (sc, code) => { const [place, , sign] = wdTalk(sc); return talePlace(place, {plain:1, word:sign ? tlIn(sign, code) : wdSign(place, code)}); };
const wdFace = id => { const h = TA.H[id], k = h * .56; return `<svg class="wd-face" viewBox="${-k / 2} ${-h - 3} ${k} ${k}" aria-hidden="true" focusable="false">${TA.actor(id, "happy")}</svg>`; };
WD[12] = {
  len:0, boss:false, host:st => wdTalk(wdSc(st))[1],
  key:st => wdSc(st).id,
  back:st => wdPlaceOf(wdSc(st), LANG_CODE[st.target]),
  slots:st => wdHearts(st.hp, DLG_HEARTS, 150, true),
  before(fresh, j){ const d = S.dlg, c = S.current; wdStay = j && c && c.plan.ti === 0 && !c.plan.again && d.si > 0 ? d.order[d.si - 1] : ""; },
  who:(st, m) => { const id = wdTalk(wdSc(st))[1]; return [["leo", 96, 304, .64, wdLeo(m)], ["with", 330, 304, -.64, TA.actor(id, m === "sad" ? "think" : "happy")]]; },
  act(el, fresh){ if(fresh) setTimeout(() => wdMoveOnce(el, "with", "talk", 500), 350); },
  label:st => t("wd12_l", {h:st.hp}),
  prog:st => t("dScene", {n:Math.min(st.dlg.si + 1, st.dlg.order.length), d:st.dlg.order.length}),
  teach:(st, c) => !!(c.challenge.dlg && c.plan.ti === 0 && !c.plan.again),
  has:() => false,      // the way back to what was said stands above the line, like in any chat
  scene(st, c){
    const sc = dlgFind(c.challenge.dlg.sid) || wdSc(st);
    return {pic:wdPlaceOf(sc, LANG_CODE[st.target]), cast:["leo:happy", wdTalk(sc)[1] + ":happy"], title:sc.t[dlgUi()] || sc.t.en, note:(sc.note && (sc.note[dlgUi()] || sc.note.en)) || ""};
  },
  // the talk so far
  page(st, c){
    const d = c.challenge.dlg, code = c.challenge.al, nat = LANG_CODE[st.native];
    return {title:d.t, body:"", words:`<div class="tl-lines wd-past">${d.hist.map(l => `<div class="${l.w}">${tlLine(code === "zh" ? xlSpace(l.tx) : l.tx, l.r || "", l.tr, code, nat)}</div>`).join("")}</div>`};
  },
  // one line at a time, from the person who says it; what it means only when asked
  first:true,
  ask(st, ch){
    const d = ch.dlg; if(!d || !d.hist.length) return null;
    const id = wdTalk(dlgFind(d.sid) || wdSc(st))[1], code = ch.al, l = d.hist[d.hist.length - 1], tx = code === "zh" ? xlSpace(l.tx) : l.tx;
    $("chTask").textContent = t(ch.dvar === "gap" ? "wd12_gap" : "wd12_say", {l:wdLang(st.target), m:ch.mean || ""});
    return [(d.hist.length > 1 ? `<button type="button" class="wd-early" data-wdbook>${esc(t("wd12_past"))}</button>` : "") + `<div class="wd-line">${wdFace(id)}<div class="wd-bub"><p class="tl-t" lang="${TL_TAG(code)}" dir="${TL_DIR(code)}">${esc(tx)}</p>${l.r ? `<p class="tl-rom" dir="ltr">${esc(l.r)}</p>` : ""}${tlMean ? `<p class="tl-m" dir="auto">${esc(l.tr)}</p>` : `<button type="button" class="tl-see" data-wdsee="${esc(l.tr)}">${esc(t("tl_mean"))}</button>`}${tlTts() ? `<button type="button" class="tl-hear" data-wdsay="${esc(tx)}" data-who="${id}" data-lang="${code}" aria-label="${esc(t("hear"))}">🔊</button>` : ""}</div></div>`, false];
  },
  over(st){
    wdStay = "";
    const d = st.dlg, won = st.status === "conquered", sc = wdSc(st), who = wdTalk(sc)[1], n = Math.min(d.si, d.order.length);
    return {title:t(won ? "dWinT" : "dLoseT"), pic:wdPlaceOf(sc, LANG_CODE[st.target]), cast:[won ? "leo:cheer" : "leo:sad", who + (won ? ":cheer" : ":think")],
      sub:d.order.map((id, i) => { const s = dlgFind(id); return s ? `<span class="wd-done${i < n ? " on" : ""}">${i < n ? "✓ " : ""}${esc(s.t[dlgUi()] || s.t.en)}</span>` : ""; }).join(" "), next:t("wd12_next")};
  }
};
/* ---------- 16 Story Mode, when two play ---------- where the chapter takes place; everyone walks on with their right answers */
const wdChap = st => (st.sty && tlChapter(st.sty.lv, st.sty.ch)) || TALE.A1[0];
const wdChapPic = st => { const c = wdChap(st); return talePlace(c.place, {plain:1, word:tlIn(c.sign, LANG_CODE[st.target])}); };
const WD_TALE = {
  len:0, boss:false, teach:true, host:"olga",
  key:st => st.sty.lv + st.sty.ch, back:wdChapPic, duel:wdChapPic,
  page:(st, c) => ({title:uiLabel(c.lesson.title).replace(/^\u{1F5FA}\uFE0F?\s*/u, "")}),
  slots:st => wdHearts(st.hp, 3, 150, true),
  who:(st, m) => [["leo", Math.min(420, -40 + st.stats.correct * 46), 304, .62, wdLeo(m)]],
  label:st => t("wd16_l", {h:st.hp}), prog:wdOf
};
$("challengeCard").addEventListener("click", e => {
  const b = e.target.closest("[data-wdsee],[data-wdsay],[data-wdbook]"); if(!b) return;
  if("wdbook" in b.dataset){ try{ Sound.tap(); }catch(err){} return wdBook(true); }
  if(b.dataset.wdsay) return tlSpeak(b.dataset.wdsay, b.dataset.lang, b.dataset.who, S.level);
  try{ Sound.tap(); }catch(err){}
  const p = document.createElement("p"); p.className = "tl-m"; p.dir = "auto"; p.textContent = b.dataset.wdsee; b.replaceWith(p);
});

/* ---------- Pattern drills and the talks with two ways: the same strip on their page (missions.js) ---------- */
const wdBand = (svg, label) => `<div class="wd-band" dir="ltr" role="img" aria-label="${esc(label || "")}"><svg viewBox="${WA_BAND}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${svg}</svg></div>`;
/* a bird for every sentence of the pattern: 0 not there yet, 1 on the wire = in the queue, 2 singing = said from memory */
let wdBirds = [];
function wdWire(list, mood){
  const was = wdBirds.length === list.length ? wdBirds : list.map(() => 0); wdBirds = list.slice();
  return wdBand(WA.place.wire() + WA.place.wires() + TA.g(`translate(-40 ${WA.wireY(-40) + 2}) scale(.5)`, TA.actor("pico", mood || "happy")) +
    list.map((s, i) => { const x = 28 + i * 52; return TA.g(`translate(${x} ${WA.wireY(x)}) scale(1.25)`, `<g class="wd-bird${s > was[i] ? " new" + s : ""}">${WA.bird(i, s)}${s === 2 ? `<text class="wd-note" x="22" y="-34" font-size="17" fill="#5B4BD6">♪</text>` : ""}</g>`); }).join(""), t("wdpd_l", {n:list.filter(x => x === 2).length, k:list.filter(Boolean).length, d:list.length}));
}
/* who is met in a talk with two ways */
Object.assign(WD_TALK, {"ms:lost":["school", "olga"], "ms:picnic":["market", "rosa"], "ms:museum":["cross", "nia"], "ms:rain":["rain", "mimi"], "ms:delivery":["village", "paco"],
  "ms:jacket":["market", "duck", WD_TALK.clothes[2]], "ms:bill":["dining", "paco"], "ms:club":["school", "greta"]});
function wdMeet(id, code, mood){
  const sc = {id:"ms:" + id}, who = wdTalk(sc)[1];
  return wdBand(wdPlaceOf(sc, code) + TA.g("translate(96 304) scale(.64)", wdLeo(mood === "sad" ? "sad" : mood || "happy")) + TA.g("translate(330 304) scale(-.64 .64)", TA.actor(who, mood === "sad" ? "think" : mood === "cheer" ? "cheer" : "happy")));
}
if(window.__PGM_TEST) Object.assign(window.__wd, {wdNumPic, wdDigits, WD_TALK, wdPlaceOf, wdMeet, wdWire});
