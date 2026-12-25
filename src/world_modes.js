/* ===================== What each mode is about (3.9) =====================
   One entry of WD per mode; the parts are explained at the top of world.js, the drawings are in world_art.js.
   1 Practice        Leo's garden: every lesson of the level is a plant (sprout, bud, in bloom = learned)
   3 Survivor        the mountain: ten ledges to a camp, a night's rest gives a heart back
   4 Number Cruncher the market stall · 5 Lexicon the photo wall · 6 Island Hopper the island that fills up
   7 Conjugation Station the train line · 8 Tricky Pairs the wood at dusk · 10 Grammar Gym the bar with its plates
   11 Card Clash the arena · 12 Dialogues where the talk takes place · 9 Sandbox a castle on the beach */
Object.assign(I18N.en, {
  wd1_l:"Leo's garden: {n} of {d} planted in this round", wd1_all:"{lv} garden: {n} of {d} lessons in bloom", wd1_grow:"{n} more growing",
  wd3_l:"The mountain: ledge {n} of {d}, {hp} hearts", wd3_m:"{n} m", wd3_camp:"Camp {n} reached!", wd3_rest:"A night by the fire: one heart back.", wd3_full:"All three hearts, on to the next stretch.", wd3_end:"You climbed {n} m!", wd3_best:"Your highest climb so far!", wd3_old:"Your highest climb: {n} m", wd3_next:"Climb on", wd3_lv:"From here on: {lv}", wd3_again:"Climb again"
});
Object.assign(I18N.es, {
  wd1_l:"El jardín de Leo: {n} de {d} plantadas en esta ronda", wd1_all:"Jardín {lv}: {n} de {d} lecciones en flor", wd1_grow:"{n} más creciendo",
  wd3_l:"La montaña: saliente {n} de {d}, {hp} corazones", wd3_m:"{n} m", wd3_camp:"¡Campamento {n}!", wd3_rest:"Una noche junto al fuego: recuperas un corazón.", wd3_full:"Con los tres corazones, a por el siguiente tramo.", wd3_end:"¡Subiste {n} m!", wd3_best:"¡Tu subida más alta hasta ahora!", wd3_old:"Tu subida más alta: {n} m", wd3_next:"Seguir subiendo", wd3_lv:"A partir de aquí: {lv}", wd3_again:"Subir otra vez"
});
const wdLow = k => String(k || "").toLowerCase();
const wdOf = st => t("wd_of", {n:Math.min(wdTen(st).length, WD_LEN), d:WD_LEN});

/* ---------- 1 Practice ---------- */
/* how far each lesson of the level is: 0 not met, 1 sprout, 2 bud, 3 in bloom (the same steps as the dots in the level map) */
const wdStages = st => (st.syllabus || []).map((k, i) => { if(st.done[i]) return 3; const x = st.srs.find(y => wdLow(y.k) === wdLow(k)); return x ? Math.min(2, 1 + (x.c || 0)) : 0; });
WD[1] = {
  len:WD_LEN,
  back:() => WA.place.garden(),
  pre:(st, plan) => ({syl:st.syllabus, i:!st.syllabus || plan.kind === "mix" ? -1 : plan.kind === "syllabus" ? plan.idx : st.syllabus.findIndex(k => wdLow(k) === wdLow(plan.key))}),
  // a drill from another part of the level is a plant of its own kind, already in bloom
  got:(st, plan, ch, pre) => pre.i < 0 ? [40 + (plan.src || 0), 3] : [pre.i, st.syllabus === pre.syl || (st.syllabus && st.syllabus.length === pre.syl.length) ? wdStages(st)[pre.i] || 1 : 3],
  // every right answer waters the whole bed: a sprout, a bud with the next one, a flower with the one after
  slots:st => { const g = wdTen(st), n = g.length; return Array.from({length:WD_LEN}, (_, i) => [36 + i * 46, 292, .96, g[i] ? WA.plant(g[i][0], Math.min(3, n - i)) : WA.plant(i, 0)]); },
  who:(st, m) => [["leo", Math.min(476, 36 + wdTen(st).length * 46), 303, .6, wdLeo(m)]],
  label:st => t("wd1_l", {n:wdTen(st).length, d:WD_LEN}),
  prog:wdOf,
  over(st){
    const rd = st.rd, up = rd.up, stages = up ? null : wdStages(st), lv = up || st.level, k = stages ? stages.length : 28, n = stages ? stages.filter(x => x === 3).length : k, grow = stages ? stages.filter(x => x && x < 3).length : 0;
    const per = Math.ceil(k / 2), row = r => Array.from({length:Math.min(per, k - r * per)}, (_, i) => TA.g(`translate(${22 + (r ? 13 : 0) + i * (356 / per)} ${r ? 304 : 281}) scale(${r ? .6 : .5})`, WA.plant(r * per + i, stages ? stages[r * per + i] : 3))).join("");
    return {
      title:up ? t("wd_lv", {lv}) : "", cast:["leo:cheer", up ? "nia:cheer" : "olga:happy"],
      pic:WA.place.garden() + row(0) + row(1), front:Array.from({length:WD_LEN}, (_, i) => TA.g(`translate(${20 + i * 40} ${436 - (i % 2) * 7}) scale(.92)`, rd.got[i] ? WA.plant(rd.got[i][0], 3) : "")).join(""), sub:up && st.event ? esc(t(st.event.x, st.event.v)) : "",
      all:[n, k, t("wd1_all", {lv, n, d:k}) + (grow ? " · " + t("wd1_grow", {n:grow}) : "")]
    };
  }
};

/* ---------- 3 Survivor ---------- */
const wdHeight = st => st.stats.correct * 10;
WD[3] = {
  len:WD_LEN, ends:false,      // a new level doesn't cut the climb short: the camp tells it
  key:st => "z" + (wdRd(st).no - 1) % 4,
  back:st => { const z = (wdRd(st).no - 1) % 4; return WA.place.peak({zone:z}) + TA.g("translate(500 176)", WA.camp(z, false)); },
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
