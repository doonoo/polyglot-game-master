/* ===================== Battle modes (2.26): Spell Cards, Verb Duel, Castle Siege =====================
   Emmanuel: "just make more modes like the card mode." Three more battles built like Card Clash
   (cards.js): a foe or a wave with health, hearts, a chain that hits harder, a KO and the next foe.
     13 Spell Cards 🔮  vocabulary card duel. You hold 4 word cards, each with power ⚡–⚡⚡⚡; the foe casts a
                        meaning, you play the card with that word (every 3rd turn it's reversed: the foe casts a
                        word, you play its meaning). Damage = 12 × power × chain bonus. Words: the level's lesson words.
     14 Verb Duel ⚔️    conjugation battle from Conjugation Station's rounds (Quick Pick cards). Every 3 hits in a
                        row unlock a Special Move: a Verb Forge round (typed; Arabic keeps its taps) for triple damage.
                        (Mandarin plays its measure-word rounds.)
     15 Castle Siege 🏰  tower defense. Monsters walk a 6-step lane to your castle, one step each turn; a right
                        answer fires the cannon at the front one (a 3+ streak shoots a fireball: 2 damage + 1 splash).
                        A monster that reaches the gate breaks a wall (5 walls = hearts). 3 waves, a dragon at the end.
                        Rounds are the level's mixed mini-games (Practice's rotation, taps or typing).
   Plans {kind:"bt"}; the outer generate layer builds the round from a mode 2 / mode 7 sub-state like
   Card Clash does; ch.bt (in the build.py copy list) carries the card powers / special flag. */
const BT_MODES = [13, 14, 15];
MODES.push({id:13, name:"Spell Cards", ico:"🔮", color:"#CDB4FF", desc:"Play word cards with the right meaning and out-spell three foes."});
MODES.push({id:14, name:"Verb Duel", ico:"⚔️", color:"#FFB4A2", desc:"Strike with the right verb form; chain three hits for a Special Move."});
MODES.push({id:15, name:"Castle Siege", ico:"🏰", color:"#B5E3A5", desc:"Fire your cannon with right answers before the monsters reach the gate."});
if(typeof XL_MODES !== "undefined") for(const m of BT_MODES) if(!XL_MODES.includes(m)) XL_MODES.push(m);

Object.assign(I18N.en, {
  m13n:"Spell Cards", m13d:"Play word cards with the right meaning and out-spell three foes.",
  m14n:"Verb Duel", m14d:"Strike with the right verb form; chain three hits for a Special Move.",
  m15n:"Castle Siege", m15d:"Fire your cannon with right answers before the monsters reach the gate.",
  btFoe:"Foe {n}/{d}", btWave:"Wave {n}/{d}", btKO:"{name} is down!", btWinT:"Victory!", btLoseT:"Knocked out", sgLoseT:"The castle fell",
  btOver:"Foes beaten: {f} of {d} · damage dealt: {dmg} · best chain: ×{c}", sgOver:"Waves held: {w} of {d} · monsters beaten: {k} · walls left: {h}",
  btSpecial:"Special Move!", btSpecialHow:"Special Move: type it for triple damage!", sgFire:"Fireball!", sgBreach:"The gate is hit!", sgWaveUp:"Wave {n}!", sgLeft:"{n} monsters left",
  btHow13:"Each turn the foe casts a spell: play the word card that matches it (every 3rd turn it's reversed). Cards with more ⚡ hit harder, and right answers in a row add a chain bonus. 5 hearts.",
  btHow14:"Pick the right verb form to strike. Three hits in a row unlock a Special Move: type the form yourself for triple damage. 5 hearts.",
  btHow15:"Monsters march toward your castle one step every turn. Each right answer fires the cannon at the front monster; 3 in a row shoots a fireball. A monster at the gate breaks a wall: 5 walls, 3 waves, a dragon at the end.",
  btHp:"{name}: {hp} of {max} HP"
});
Object.assign(I18N.es, {
  m13n:"Cartas hechizo", m13d:"Juega la carta con el significado correcto y vence a tres rivales.",
  m14n:"Duelo de verbos", m14d:"Ataca con la forma verbal correcta; tres aciertos seguidos dan un Golpe especial.",
  m15n:"Asedio al castillo", m15d:"Dispara el cañón con respuestas correctas antes de que los monstruos lleguen a la puerta.",
  btFoe:"Rival {n}/{d}", btWave:"Oleada {n}/{d}", btKO:"¡{name} cae!", btWinT:"¡Victoria!", btLoseT:"Derrotado", sgLoseT:"El castillo cayó",
  btOver:"Rivales vencidos: {f} de {d} · daño causado: {dmg} · mejor cadena: ×{c}", sgOver:"Oleadas resistidas: {w} de {d} · monstruos vencidos: {k} · murallas en pie: {h}",
  btSpecial:"¡Golpe especial!", btSpecialHow:"Golpe especial: ¡escríbelo para el triple de daño!", sgFire:"¡Bola de fuego!", sgBreach:"¡Golpe en la puerta!", sgWaveUp:"¡Oleada {n}!", sgLeft:"Quedan {n} monstruos",
  btHow13:"En cada turno el rival lanza un hechizo: juega la carta de palabra que le corresponde (cada 3 turnos es al revés). Las cartas con más ⚡ pegan más fuerte y los aciertos seguidos suman cadena. 5 corazones.",
  btHow14:"Elige la forma verbal correcta para atacar. Tres aciertos seguidos desbloquean un Golpe especial: escribe tú la forma para el triple de daño. 5 corazones.",
  btHow15:"Los monstruos avanzan hacia tu castillo un paso por turno. Cada acierto dispara el cañón al monstruo de delante; 3 seguidos lanzan una bola de fuego. Un monstruo en la puerta rompe una muralla: 5 murallas, 3 oleadas y un dragón al final.",
  btHp:"{name}: {hp} de {max} PV"
});
const BT_TASK = {
  en:{cast:m => `The foe casts “${m}”. Play the card with that word:`, counter:w => `The foe casts “${w}”. Play the card with its meaning:`},
  es:{cast:m => `El rival lanza «${m}». Juega la carta con esa palabra:`, counter:w => `El rival lanza «${w}». Juega la carta con su significado:`}
};
const BT_FOES = {
  13:[{ico:"🦇", en:"Bat Hexer", es:"Murciélago hechicero", hp:110}, {ico:"🧙", en:"Hex Witch", es:"Bruja del maleficio", hp:170}, {ico:"🐙", en:"Ink Kraken", es:"Kraken de tinta", hp:240}],
  14:[{ico:"🤖", en:"Rusty Knight", es:"Caballero oxidado", hp:130}, {ico:"🥷", en:"Shadow Duelist", es:"Duelista sombrío", hp:190}, {ico:"🗿", en:"Stone Golem", es:"Gólem de piedra", hp:260}]
};
const SG_LANE = 6, BT_HEARTS = 5;
const SG_MON = {g:{ico:"👺", hp:1, en:"Goblin", es:"Duende"}, s:{ico:"💀", hp:1, en:"Skeleton", es:"Esqueleto"}, z:{ico:"🧟", hp:2, en:"Zombie", es:"Zombi"},
  o:{ico:"👹", hp:2, en:"Ogre", es:"Ogro"}, d:{ico:"🐉", hp:5, en:"Dragon", es:"Dragón", slow:true}};
const SG_WAVES = ["ggggg", "ggszgz", "osogsd"];
const btNat = st => LANG_CODE[st.native] === "es" ? "es" : "en";
const btName = (f, st) => f[btNat(st || S || setup)] || f.en;
const btScale = lv => 1 + 0.2 * Math.max(0, ["A1", "A2", "B1", "B2"].indexOf(lv));
const btLow = s => String(s || "").toLowerCase().replace(/[¿¡.,!?;:"«»]/g, "").replace(/\s+/g, " ").trim();
const isBt = st => !!st && BT_MODES.includes(st.mode);
if(typeof MCG !== "undefined") MCG.add("Spell Cards");

/* ---------- state ---------- */
freshState = wrap("freshState", "battles", freshState, orig => function(o){
  const st = orig(o);
  if(!BT_MODES.includes(o.mode)) return st;
  st.hp = st.maxHp = BT_HEARTS;
  st.syllabus = [t("m" + o.mode + "n")]; st.done = [false];
  if(o.mode === 15){
    st.bt = {wave:0, lane:[], queue:SG_WAVES[0].split(""), spawnIn:2, kills:0, chain:0, best:0, uid:0, ev:null};
    sgSpawn(st.bt);
  } else {
    const f = BT_FOES[o.mode][0], max = Math.round(f.hp * btScale(st.level));
    st.bt = {foe:0, hp:max, max, chain:0, best:0, dealt:0, special:false, turn:0, ev:null};
  }
  return st;
});
function sgSpawn(b){
  if(!b.queue.length) return;
  const k = b.queue.shift(), m = SG_MON[k];
  b.lane.push({k, hp:m.hp, max:m.hp, pos:SG_LANE, id:++b.uid, fresh:true});
}
makePlanCore = wrap("makePlanCore", "battles", makePlanCore, orig => function(st, rolls, exclude){
  if(!isBt(st)) return orig(st, rolls, exclude);
  if(st.status !== "playing") return null;
  return {kind:"bt", mode:st.mode, lv:st.level, r:rolls.s, g:rolls.g, rr:rolls.r};
});

/* ---------- Spell Cards: the level's words ---------- */
const SP_WORDS = {};
function spWords(tgt, nat, lv){
  const key = tgt + "|" + nat + "|" + lv;
  if(SP_WORDS[key]) return SP_WORDS[key];
  const lvs = ["A1", "A2", "B1", "B2"], out = [], seenT = new Set(), seenM = new Set();
  const add = L => {
    for(const w of (L.w || [])){
      const tw = spClean(w[0], tgt), m = spClean(w[1], nat);
      if(!tw || !m || tw.length > 26 || m.length > 30) continue;
      const kt = btLow(tw), km = btLow(m);
      if(seenT.has(kt) || seenM.has(km) || kt === km) continue;
      seenT.add(kt); seenM.add(km);
      out.push({t:tw, m, r:w[2] || (typeof XL_ROM !== "undefined" && XL_ROM[tw]) || ""});
    }
  };
  for(const L of (COURSE[tgt] || {})[lv] || []) add(L);
  // a thin level borrows from the levels below it
  for(let i = lvs.indexOf(lv) - 1; i >= 0 && out.length < 12; i--) for(const L of (COURSE[tgt] || {})[lvs[i]] || []) add(L);
  return (SP_WORDS[key] = out);
}
function spClean(x, code){
  let v = canon(String(x || "")).split(" / ")[0].trim();
  // lessons write words capitalized; Spanish / French / Portuguese cards are lower-cased (English keeps Monday, Spanish, I)
  if(v && ["es", "fr", "pt"].includes(code) && !/^[A-ZÀ-Þ]{2,}\b/.test(v)) v = v.charAt(0).toLowerCase() + v.slice(1);
  return v;
}
const spPow = w => 1 + (w.t.replace(/\s/g, "").length >= 6 ? 1 : 0) + (/\s/.test(w.t) || w.t.length >= 10 ? 1 : 0);
function spGen(st, plan){
  const tgt = LANG_CODE[st.target], nat = LANG_CODE[st.native], T = BT_TASK[btNat(st)];
  const W = spWords(tgt, nat, st.level);
  if(W.length < 4) return null;
  const b = st.bt, counter = (b.turn % 3) === 2;
  // the word: misses come back first, else a random one (not the last)
  let w = (b.redo || []).length && plan.rr < 0.6 ? W.find(x => x.t === b.redo[0]) : null;
  if(!w){ const pool = W.filter(x => x.t !== b.lastW); w = pool[Math.floor(plan.r * pool.length) % pool.length]; }
  const dec = shuffle(W.filter(x => x !== w && btLow(x.t) !== btLow(w.t) && btLow(x.m) !== btLow(w.m))).slice(0, 3);
  const hand = shuffle([w].concat(dec));
  const opts = hand.map(x => counter ? x.m : x.t);
  if(new Set(opts.map(btLow)).size !== opts.length) return null;
  const ch = {game:"Spell Cards", k:"s", al:counter ? nat : tgt, acc:[counter ? w.m : w.t], opts, answerKey:counter ? w.m : w.t,
    target:counter ? w.t : w.m, task:counter ? T.counter(w.t) : T.cast(w.m), hint:"", speak:counter ? w.t : "", cw:[], tests:w.t,
    why:`**${w.t}**${w.r ? " (" + w.r + ")" : ""} = ${w.m}`, bt:{mode:13, pow:hand.map(spPow), rom:hand.map(x => x.r || ""), dir:counter ? "counter" : "cast", w:w.t}};
  return {challenge:ch, lesson:null};
}

/* ---------- generate: the battle's round ---------- */
const SG_GAMES = ["Quick Pick", "Gap Fill", "Order Up", "Right or Wrong", "Meaning Match", "Classic Mine", "Syntax Scramble", "Cloze Combat", "Spot the Mistake", "Meaning Check", "Error Hunter", "Reverse Mine", "Slip Fixer"];
function btSub(st, mode){
  const m = Object.assign({}, st, {mode, cefr:0, mc:mode === 2 ? st.mc : false});
  delete m.bt; delete m.card;
  m.syllabus = syllabusFor(m);
  if(mode === 7 && !(m.syllabus || []).length){ m.level = "B1"; m.syllabus = syllabusFor(m); }
  m.done = (m.syllabus || []).map(() => false);
  return m;
}
generate = wrap("generate", "battles", generate, orig => function(st, plan){
  if(!isBt(st) || !plan || plan.kind !== "bt") return orig(st, plan);
  if(st.mode === 13){
    const r = spGen(st, plan);
    if(r) return r;
    // a course with too few words: fall back to a Meaning Match round
  }
  const mode = st.mode === 14 ? 7 : 2, m = btSub(st, mode), n = Math.max(1, m.syllabus.length);
  const special = st.mode === 14 && st.bt.special;
  const games = st.mode === 15 ? SG_GAMES.filter(g => gamesFor(m).includes(g)) : [special ? "Verb Forge" : "Quick Pick"];
  let res = null;
  for(let k = 0; k < 8 && !res; k++){
    const idx = Math.floor(((plan.r || 0) * n + k * 5)) % n;
    const game = games.length ? games[Math.floor(((plan.g || 0) * 997 + k * 3)) % games.length] : undefined;
    const r = orig(m, {kind:"syllabus", idx, game, boss:false});
    const ch = r && r.challenge;
    if(!ch || ch.k === "p" || ch.double) continue;
    if(st.mode === 14 && !special && !Array.isArray(ch.opts) && k < 6) continue;   // Verb Duel wants its cards
    res = r;
  }
  if(!res) res = orig(m, {kind:"syllabus", idx:0, boss:false});
  const ch = res.challenge;
  ch.bt = {mode:st.mode, special:!!(special && ch.game !== "Quick Pick")};   // Arabic verb rounds keep their own tap options
  if(ch.bt.special) ch.task = t("btSpecialHow") + " " + (ch.task || "");
  res.lesson = null;
  res.plan = plan;
  return res;
});

/* ---------- results ---------- */
applyResult = wrap("applyResult", "battles", applyResult, orig => function(st, correct, plan){
  if(!isBt(st)) return orig(st, correct, plan);
  orig(st, correct, plan && plan.kind === "bt" ? {kind:"bt"} : plan);
  const b = st.bt, ch = st.current && st.current.challenge;
  if(!b || st.status !== "playing") return;
  const id = st.stats.answered;
  if(st.mode === 15) return sgResult(st, b, correct, id);
  b.turn++;
  if(correct){
    const mult = 1 + 0.25 * Math.min(b.chain, 6);
    let dmg;
    if(st.mode === 13){ const bt = ch && ch.bt, i = bt && ch.opts ? ch.opts.findIndex(o => btLow(o) === btLow(ch.acc[0])) : -1; dmg = Math.round(12 * (bt && i >= 0 ? bt.pow[i] : 1) * mult); }
    else dmg = Math.round(18 * mult * (ch && ch.bt && ch.bt.special ? 3 : 1));
    const special = !!(ch && ch.bt && ch.bt.special);
    b.chain++; b.best = Math.max(b.best, b.chain); b.dealt += dmg; b.hp -= dmg;
    if(st.mode === 13 && ch && ch.bt){ b.lastW = ch.bt.w; b.redo = (b.redo || []).filter(x => x !== ch.bt.w); }
    b.special = st.mode === 14 && !special && b.chain % 3 === 0;
    let ko = -1;
    if(b.hp <= 0){
      ko = b.foe; b.foe++;
      const F = BT_FOES[st.mode];
      if(b.foe >= F.length){ b.hp = 0; st.status = "conquered"; }
      else { b.max = Math.round(F[b.foe].hp * btScale(st.level)); b.hp = b.max; }
    }
    b.ev = {id, dmg, special, chain:b.chain, ko, unlock:b.special};
  } else {
    b.chain = 0; b.special = false;
    if(st.mode === 13 && ch && ch.bt) b.redo = (b.redo || []).filter(x => x !== ch.bt.w).concat([ch.bt.w]).slice(-5);
    st.hp--;
    b.ev = {id, hit:true};
    if(st.hp <= 0) st.status = "gameover";
  }
});
function sgResult(st, b, correct, id){
  const ev = {id, shots:[], kills:[], breach:0, wave:-1};
  const front = () => b.lane.slice().sort((x, y) => x.pos - y.pos);
  if(correct){
    b.chain++; b.best = Math.max(b.best, b.chain);
    const L = front(), fire = b.chain >= 3;
    ev.fire = fire;
    const hit = (m, d) => { if(!m) return; m.hp -= d; ev.shots.push(m.id); if(m.hp <= 0){ ev.kills.push(SG_MON[m.k].ico); b.kills++; } };
    hit(L[0], fire ? 2 : 1);
    if(fire) hit(L.find(m => m !== L[0] && m.hp > 0), 1);
    b.lane = b.lane.filter(m => m.hp > 0);
  } else b.chain = 0;
  // the monsters step forward (the dragon every other turn; a monster that just arrived waits a turn)
  b.step = (b.step || 0) + 1;
  for(const m of b.lane){
    if(m.fresh){ m.fresh = false; continue; }
    if(SG_MON[m.k].slow && b.step % 2) continue;
    m.pos--;
  }
  for(const m of b.lane.filter(m => m.pos <= 0)){ st.hp--; ev.breach++; }
  b.lane = b.lane.filter(m => m.pos > 0);
  if(st.hp <= 0){ st.hp = 0; st.status = "gameover"; b.ev = ev; return; }
  if(--b.spawnIn <= 0 && b.queue.length){ sgSpawn(b); b.spawnIn = 2; }
  if(!b.queue.length && !b.lane.length){
    b.wave++;
    if(b.wave >= SG_WAVES.length){ st.status = "conquered"; b.ev = ev; return; }
    b.queue = SG_WAVES[b.wave].split(""); sgSpawn(b); b.spawnIn = 2; ev.wave = b.wave;
  }
  b.ev = ev;
}

progress = wrap("progress", "battles", progress, orig => function(){
  if(!isBt(S)) return orig();
  const b = S.bt;
  if(S.mode === 15) return {n:Math.min(b.wave, SG_WAVES.length), d:SG_WAVES.length, label:t("btWave", {n:Math.min(b.wave + 1, SG_WAVES.length), d:SG_WAVES.length})};
  const F = BT_FOES[S.mode];
  return {n:b.foe, d:F.length, label:t("btFoe", {n:Math.min(b.foe + 1, F.length), d:F.length})};
});
renderHud = wrap("renderHud", "battles", renderHud, orig => function(){
  orig();
  if(!isBt(S)) return;
  const h = $("hudHearts");
  h.hidden = false;
  const full = S.mode === 15 ? "🧱" : "❤️";
  h.textContent = full.repeat(Math.max(0, S.hp)) + "🖤".repeat(Math.max(0, BT_HEARTS - S.hp));
  h.setAttribute("aria-label", t("hearts", {hp:S.hp}));
  $("hudBadge").textContent = MODES.find(m => m.id === S.mode).ico + " " + S.level;
});

/* ---------- the battle bar above the question ---------- */
let btShown = -1;
const btSnd = n => { try{ if(!window.__PGM_TEST) Sound[n](); }catch(e){} };
function renderBtBar(){
  let bar = $("btBar");
  const b = isBt(S) && S.bt;
  if(!b || S.status !== "playing"){ if(bar) bar.hidden = true; return; }
  if(!bar){ bar = document.createElement("div"); bar.id = "btBar"; bar.setAttribute("aria-live", "polite"); $("challengeCard").querySelector(".ch-head").after(bar); }
  bar.hidden = false;
  bar.className = "cardbar btbar bt" + S.mode;
  const ev = b.ev, fresh = ev && ev.id !== btShown;
  if(S.mode === 15){
    const cells = [];
    for(let p = 1; p <= SG_LANE; p++){
      const ms = b.lane.filter(m => m.pos === p);
      cells.push(`<span class="sg-cell">${ms.map(m => `<span class="sg-m${fresh && ev.shots.includes(m.id) ? " hit" : ""}${SG_MON[m.k].slow ? " boss" : ""}" title="${esc(btName(SG_MON[m.k]))}">${SG_MON[m.k].ico}${m.max > 1 ? `<i class="sg-hp">${"●".repeat(m.hp)}${"○".repeat(m.max - m.hp)}</i>` : ""}</span>`).join("")}</span>`);
    }
    const left = b.lane.length + b.queue.length;
    bar.innerHTML = `<span class="sg-castle${fresh && ev.breach ? " hurt" : ""}" aria-hidden="true">🏰</span><span class="sg-lane">${cells.join("")}</span><span class="sg-info"><b>${esc(t("btWave", {n:Math.min(b.wave + 1, SG_WAVES.length), d:SG_WAVES.length}))}</b><small>${esc(t("sgLeft", {n:left}))}</small></span>` +
      (b.chain >= 3 ? `<span class="kf-chain">🔥 ×${b.chain}</span>` : "");
  } else {
    const F = BT_FOES[S.mode], f = F[Math.min(b.foe, F.length - 1)], name = btName(f), pct = Math.max(0, Math.round(100 * b.hp / b.max));
    bar.innerHTML = `<span class="kf-ico" aria-hidden="true">${f.ico}</span><span class="kf-main"><b>${esc(name)}</b><span class="kf-bar" role="img" aria-label="${esc(t("btHp", {name, hp:Math.max(0, b.hp), max:b.max}))}"><i style="width:${pct}%"></i></span><small>${Math.max(0, b.hp)} / ${b.max}</small></span>` +
      (b.special ? `<span class="kf-chain bt-sp">✨ ${esc(t("btSpecial"))}</span>` : b.chain > 1 ? `<span class="kf-chain">⛓️ ×${b.chain}</span>` : "");
  }
  if(fresh){
    btShown = ev.id;
    const pop = document.createElement("span");
    let txt = "", hurt = false;
    if(S.mode === 15){
      if(ev.breach){ txt = "🧱 " + t("sgBreach"); hurt = true; }
      else if(ev.wave > 0) txt = "🚩 " + t("sgWaveUp", {n:ev.wave + 1});
      else if(ev.kills.length) txt = (ev.fire ? "🔥 " + t("sgFire") + " " : "💥 ") + ev.kills.join(" ");
      else if(ev.shots.length) txt = ev.fire ? "🔥 " + t("sgFire") : "💥";
      btSnd(ev.breach ? "bossAttack" : ev.wave > 0 ? "stageClear" : ev.kills.length ? "bossDefeat" : ev.shots.length ? "bossHit" : "tick");
    } else if(ev.hit){ txt = "💥 −❤️"; hurt = true; btSnd("bossAttack"); }
    else {
      const F = BT_FOES[S.mode];
      txt = (ev.special ? "✨ " : "") + `−${ev.dmg}` + (ev.ko >= 0 ? " · " + t("btKO", {name:btName(F[ev.ko])}) : ev.unlock ? " · ✨ " + t("btSpecial") : "");
      btSnd(ev.ko >= 0 ? "bossDefeat" : ev.special ? "finalBlow" : "bossHit");
    }
    if(txt){ pop.className = "kf-pop" + (hurt ? " hurt" : ""); pop.textContent = txt; bar.appendChild(pop); setTimeout(() => pop.remove(), 1600); }
  }
}
renderExtras = wrap("renderExtras", "battles", renderExtras, orig => function(fresh){
  orig(fresh);
  renderBtBar();
  const ch = isBt(S) && S.current && S.current.challenge;
  if(!ch || !ch.bt) return;
  const M = MODES.find(m => m.id === S.mode);
  $("chIco").textContent = ch.bt.special ? "✨" : M.ico;
  $("chGame").textContent = t("m" + S.mode + "n") + (ch.bt.special ? " · " + t("btSpecial") : S.mode === 15 && ch.game ? " · " + t("game." + ch.game) : "");
  if(S.mode === 13){
    // the cards show their power (and the reading for Chinese / Arabic words)
    $("tiles").classList.add("spcards");
    // (drawn by CSS from data-sp, never inside the card's text: a tap answers with the card's text)
    $("tiles").querySelectorAll(".tile[data-i]").forEach(el => {
      const i = +el.dataset.i, p = ch.bt.pow[i] || 1, r = el.dataset.r || (ch.bt.dir === "cast" && ch.bt.rom[i]) || "";
      el.dataset.sp = "⚡".repeat(p) + (r ? "  " + r : ""); el.dataset.pow = p;
      delete el.dataset.r;
    });
  } else $("tiles").classList.remove("spcards");
});
showOver = wrap("showOver", "battles", showOver, orig => function(){
  orig();
  if(!isBt(S)) return;
  const b = S.bt, won = S.status === "conquered";
  if($("btBar")) $("btBar").hidden = true;
  const line = S.mode === 15 ? t("sgOver", {w:Math.min(b.wave, SG_WAVES.length), d:SG_WAVES.length, k:b.kills, h:Math.max(0, S.hp)})
    : t("btOver", {f:Math.min(b.foe, BT_FOES[S.mode].length), d:BT_FOES[S.mode].length, dmg:b.dealt, c:b.best});
  if(S.timeUp){ $("overText").insertAdjacentHTML("beforeend", "<br>" + esc(line)); return; }
  $("overTitle").textContent = won ? t("btWinT") : S.mode === 15 ? t("sgLoseT") : t("btLoseT");
  $("overEmoji").textContent = won ? MODES.find(m => m.id === S.mode).ico : "💀";
  $("overText").textContent = line;
  $("overIsland").hidden = true;
  if(won) $("overRestart").hidden = false;
});
syncMood = wrap("syncMood", "battles", syncMood, orig => function(){
  orig();
  try{ if(isBt(S) && S.status === "playing" && $("game") && !$("game").hidden) Music.setMood("boss"); }catch(e){}
});
renderMenu = wrap("renderMenu", "battles", renderMenu, orig => function(){
  orig();
  let how = $("btHow");
  if(BT_MODES.includes(setup.mode)){
    if(!how){ how = document.createElement("p"); how.id = "btHow"; how.className = "note"; $("levelGroup").appendChild(how); }
    how.hidden = false; how.textContent = t("btHow" + setup.mode);
  } else if(how) how.hidden = true;
});

(() => {
  const css = document.createElement("style");
  css.textContent = `
.btbar.bt13{background:linear-gradient(90deg,#2B1650,#5A2E9A)}
.btbar.bt14{background:linear-gradient(90deg,#4A1414,#8E2E1E)}
.btbar .bt-sp{background:#FFD45C;color:#4A1414;animation:btGlow 1s ease-in-out infinite alternate}
@keyframes btGlow{from{box-shadow:0 0 0 0 rgba(255,212,92,.7)}to{box-shadow:0 0 12px 3px rgba(255,212,92,.9)}}
.btbar.bt15{background:linear-gradient(180deg,#5FA8E8,#9ED37E);color:#13311A;gap:6px;padding:8px 10px}
.btbar .sg-castle{font-size:1.9rem;line-height:1;flex:none}
.btbar .sg-castle.hurt{animation:btShake .45s ease}
.btbar .sg-lane{flex:1;display:grid;grid-template-columns:repeat(${SG_LANE},minmax(0,1fr));gap:3px;min-height:2.6rem;background:repeating-linear-gradient(90deg,rgba(120,80,40,.35) 0 2px,transparent 2px 100%);border-radius:10px;padding:2px}
.btbar .sg-cell{display:flex;align-items:center;justify-content:center;gap:1px;flex-wrap:wrap;min-width:0}
.btbar .sg-m{position:relative;font-size:1.45rem;line-height:1;display:inline-flex;flex-direction:column;align-items:center;transition:transform .3s}
.btbar .sg-m.boss{font-size:1.9rem}
.btbar .sg-m.hit{animation:btShake .45s ease}
.btbar .sg-hp{font-style:normal;font-size:.5rem;letter-spacing:-1px;color:#B3001B}
.btbar .sg-info{flex:none;display:flex;flex-direction:column;align-items:flex-end;font-size:.8rem;line-height:1.15}
.btbar .sg-info small{opacity:.8;font-weight:700}
.btbar.bt15 .kf-chain{background:#FF7A1A;color:#fff}
@keyframes btShake{20%,60%{transform:translateX(-4px) rotate(-6deg)}40%,80%{transform:translateX(4px) rotate(6deg)}}
#tiles.spcards .tile{flex-wrap:wrap;background:linear-gradient(180deg,#FFFDF6,#F2E9FF);border:2px solid #9D86FF;color:#2B1650}
#tiles.spcards .tile::after{content:attr(data-sp);display:block;width:100%;padding-left:2.9em;font-size:.72em;font-weight:600;color:#7C5CFF;letter-spacing:.5px}
#tiles.spcards .tile[data-pow="3"]{border-color:#E8B100;box-shadow:0 0 0 2px rgba(255,212,92,.55)}
@media (max-width:420px){.btbar .sg-info{display:none}.btbar .sg-m{font-size:1.2rem}}
@media (prefers-reduced-motion: reduce){.btbar *{animation:none!important}}
#btHow{margin-top:8px}`;
  document.head.appendChild(css);
})();

if(window.__PGM_TEST) window.__bt = {BT_FOES, SG_WAVES, SG_MON, spWords, spPow, SG_LANE};
