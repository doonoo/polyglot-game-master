/* ===================== Level Up (2.19): quick wins in every run, progress that lasts =====================
   Fast:  every run has a stage bar. 5 right answers clear a stage (a streak of 3+ fills it twice as fast);
          each stage = 1 ⭐ with a pop, a sound and sometimes a sticker. Misses never take progress away.
          Card Clash gives a ⭐ per foe beaten, Dialogues up to 3 ⭐ for a finished talk, islands 2 ⭐ when conquered.
   Long:  a player level from lifetime XP (titles every few levels, Leo gets a crown at 20), a rank per mode
          from the stars earned in it (Bronze → Crown), and a 96-sticker book with rarities.
   Profile: profile.lu = {lvl, stars, mstar:{mode:stars}, stk:{emoji:count}, stc, init}. Nothing is recorded in
   two-player games. applyResult runs twice per turn (preview clone, then S), so profile writes check st === S. */
Object.assign(I18N.en, {
  luLv:"Lv {n}", luStage:"Stage {n}", luBoost:"⚡×2", luClear:"Stage {n} clear! +1 ⭐", luFoeStar:"+1 ⭐",
  luUp:"LEVEL UP!", luLevel:"Level {n}", luToNext:"{x} / {y} XP to level {n}", luStarsTot:"{n} stars", luStk:"{n} / {d} stickers",
  luBook:"Sticker book", luNewStk:"New sticker!", luDupStk:"Sticker ×{n}", luClose:"Close",
  luRunStars:"stars this run", luRank:"{rank} rank", luNextRank:"{n} ⭐ to {rank}", luTopRank:"Top rank!",
  luBookNote:"Clear stages, level up and win battles to fill your book. Shiny ones are rare!",
  luRare0:"Common", luRare1:"Rare", luRare2:"Epic", luRare3:"Legendary",
  luP0:"Animals", luP1:"Snacks", luP2:"Nature", luP3:"Sports", luP4:"Travel", luP5:"Ocean", luP6:"Magic", luP7:"Legends",
  luT0:"Cub", luT1:"Explorer", luT2:"Adventurer", luT3:"Word Knight", luT4:"Hero", luT5:"Champion", luT6:"Star Speaker", luT7:"Legend", luT8:"Polyglot Master",
  luR1:"Bronze", luR2:"Silver", luR3:"Gold", luR4:"Diamond", luR5:"Crown"
});
Object.assign(I18N.es, {
  luLv:"Nv {n}", luStage:"Fase {n}", luBoost:"⚡×2", luClear:"¡Fase {n} superada! +1 ⭐", luFoeStar:"+1 ⭐",
  luUp:"¡SUBES DE NIVEL!", luLevel:"Nivel {n}", luToNext:"{x} / {y} XP para el nivel {n}", luStarsTot:"{n} estrellas", luStk:"{n} / {d} pegatinas",
  luBook:"Álbum de pegatinas", luNewStk:"¡Pegatina nueva!", luDupStk:"Pegatina ×{n}", luClose:"Cerrar",
  luRunStars:"estrellas en esta partida", luRank:"Rango {rank}", luNextRank:"{n} ⭐ para {rank}", luTopRank:"¡Rango máximo!",
  luBookNote:"Supera fases, sube de nivel y gana batallas para llenar tu álbum. ¡Las brillantes son raras!",
  luRare0:"Común", luRare1:"Rara", luRare2:"Épica", luRare3:"Legendaria",
  luP0:"Animales", luP1:"Comida", luP2:"Naturaleza", luP3:"Deportes", luP4:"Viajes", luP5:"Océano", luP6:"Magia", luP7:"Leyendas",
  luT0:"Cachorro", luT1:"Explorador", luT2:"Aventurero", luT3:"Caballero de palabras", luT4:"Héroe", luT5:"Campeón", luT6:"Estrella", luT7:"Leyenda", luT8:"Maestro políglota",
  luR1:"Bronce", luR2:"Plata", luR3:"Oro", luR4:"Diamante", luR5:"Corona"
});

/* ---------- data ---------- */
const LU_STAGE = 5;
const LU_PAGES = [
  {r:0, s:["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🐮","🐷"]},
  {r:0, s:["🍎","🍌","🍉","🍇","🍓","🍒","🍕","🍔","🌮","🍩","🍪","🧁"]},
  {r:0, s:["🌻","🌵","🌴","🍄","🌈","⛄","🌊","🔥","⭐","🌙","☀️","❄️"]},
  {r:0, s:["⚽","🏀","🏈","⚾","🎾","🏐","🛹","🪁","🎳","🏓","🥊","🎯"]},
  {r:1, s:["🚀","🚁","🚂","⛵","🚲","🏎️","🚒","🛸","🎡","🏰","🗽","🗼"]},
  {r:1, s:["🐙","🦑","🦀","🐠","🐬","🐳","🦈","🐢","🦭","🪼","🐚","🦞"]},
  {r:2, s:["🦄","🐉","🧙","🧚","🧜","🔮","🪄","💎","🎩","👻","🤖","👽"]},
  {r:3, s:["🦁","👑","🏆","🐲","🦅","🌋","🪐","☄️","🗿","🦖","🦕","🐋"]}
];
const LU_ALL = LU_PAGES.flatMap(p => p.s.map(e => ({e, r:p.r})));
const LU_TITLES = [[1, "🐾"], [5, "🧭"], [10, "🎒"], [15, "🛡️"], [20, "🦸"], [25, "🏆"], [30, "🌟"], [40, "🐉"], [50, "👑"]];
const LU_RANKS = [[3, "🥉"], [10, "🥈"], [25, "🥇"], [50, "💎"], [100, "👑"]];
/* total XP needed to reach level L: quick at first (level 2 after 4 right answers), slower later */
const luNeed = L => L <= 1 ? 0 : 40 * (L - 1) + 15 * (L - 1) * (L - 2);
function luLevelOf(xp){ let L = 1; while(L < 99 && xp >= luNeed(L + 1)) L++; return L; }
function luTitle(L){ let i = 0; LU_TITLES.forEach((x, k) => { if(L >= x[0]) i = k; }); return {ico:LU_TITLES[i][1], name:t("luT" + i)}; }
const luModeKey = m => m === 2 ? 1 : m;
function luRank(stars){
  let i = -1; LU_RANKS.forEach((x, k) => { if(stars >= x[0]) i = k; });
  const nx = LU_RANKS[i + 1];
  return {i, ico:i >= 0 ? LU_RANKS[i][1] : "", name:i >= 0 ? t("luR" + (i + 1)) : "", next:nx ? {need:nx[0] - stars, name:t("luR" + (i + 2)), ico:nx[1]} : null};
}

profile.lu = {lvl:0, stars:0, mstar:{}, stk:{}, stc:0, init:false};
const luTP = () => typeof TP !== "undefined" && TP.on;
function luP(){
  const p = profile.lu;
  p.mstar = p.mstar && typeof p.mstar === "object" ? p.mstar : {};
  p.stk = p.stk && typeof p.stk === "object" ? p.stk : {};
  p.stars = +p.stars || 0; p.stc = +p.stc || 0;
  if(!p.init){
    // players who were here before 2.19 start at the level their XP earns, with a few stickers to begin the book
    p.init = true; p.lvl = luLevelOf(profile.xp || 0);
    for(let i = 0; i < Math.min(24, Math.floor(p.lvl / 2)); i++) luGive(0);
    saveProfile();
  }
  return p;
}
const luOwned = () => Object.keys(profile.lu.stk || {}).filter(e => profile.lu.stk[e] > 0).length;
/* a sticker: rarity rolled (minR raises the floor), an unowned one first */
function luGive(minR){
  const p = profile.lu, x = Math.random();
  let r = x < 0.7 ? 0 : x < 0.92 ? 1 : 2;
  r = Math.max(r, minR || 0);
  const pool = LU_ALL.filter(s => s.r === r), fresh = pool.filter(s => !p.stk[s.e]);
  const pick = (fresh.length ? fresh : pool)[Math.floor(Math.random() * (fresh.length ? fresh : pool).length)];
  p.stk[pick.e] = (p.stk[pick.e] || 0) + 1;
  return {e:pick.e, r:pick.r, n:p.stk[pick.e]};
}

/* ---------- the run: stages and stars ---------- */
function luAward(st, n, sticker){
  st.lu.stars += n;
  if(st !== S || luTP()) return null;
  const p = luP(), k = luModeKey(st.mode);
  p.stars += n; p.mstar[k] = (p.mstar[k] || 0) + n;
  let got = null;
  if(sticker != null){ got = luGive(sticker); st.lu.got.push(got.e); }
  saveProfile();
  return got;
}
applyResult = wrap("applyResult", "levelup", applyResult, orig => function(st, correct, plan){
  const foe0 = st && st.card ? st.card.foe : 0, was = st && st.status;
  orig(st, correct, plan);
  if(!st || !plan) return;
  const L = st.lu = st.lu || {pts:0, stage:0, stars:0, got:[], ev:null, n:0};
  L.got = L.got || []; L.n++; L.ev = null;
  if(st.mode === 11){
    const ko = st.card ? st.card.foe - foe0 : 0;
    if(ko > 0){
      const won = st.status === "conquered";
      if(st === S && !luTP()) profile.lu.stc = (+profile.lu.stc || 0) + 1;
      const got = luAward(st, ko, won ? 1 : (profile.lu.stc % 2 ? null : 0));
      L.ev = {id:L.n, foe:true, got:got && got.e};
    }
    return;
  }
  if(st.mode === 12){
    if(was === "playing" && st.status === "conquered"){
      const s = st.hp >= 5 ? 3 : st.hp >= 3 ? 2 : 1;
      luAward(st, s, s === 3 ? 1 : 0);
    }
    return;
  }
  if(correct){
    const gain = st.stats.streak >= 3 ? 2 : 1;
    L.pts += gain;
    if(L.pts >= LU_STAGE){
      L.pts -= LU_STAGE; L.stage++;
      if(st === S && !luTP()) profile.lu.stc = (+profile.lu.stc || 0) + 1;
      // a sticker on every second stage you clear (all runs counted), so one is never far away
      const got = luAward(st, 1, (profile.lu.stc % 2 === 0) ? 0 : null);
      L.ev = {id:L.n, stage:L.stage, got:got && got.e};
    }
  }
  if(st.mode === 6 && was === "playing" && st.status === "conquered") luAward(st, 2, 1);
});

/* ---------- player level ---------- */
let luQueue = [];
function luCheckLevel(){
  if(luTP()) return;
  const p = luP(), now = luLevelOf(profile.xp || 0);
  if(now <= p.lvl) return;
  for(let L = p.lvl + 1; L <= now; L++){
    const got = luGive(L % 5 === 0 ? 3 : L % 3 === 0 ? 1 : 0);
    luQueue.push({L, got});
  }
  p.lvl = now; saveProfile();
  luShowNext();
}
function luShowNext(){
  if(luShowNext.busy || !luQueue.length) return;
  const q = luQueue.shift(); luShowNext.busy = true;
  let pop = $("luPop");
  if(!pop){ pop = document.createElement("div"); pop.id = "luPop"; pop.className = "lupop"; pop.setAttribute("role", "status"); document.body.appendChild(pop); }
  const ti = luTitle(q.L), crown = q.L >= 20;
  pop.innerHTML = `<div class="lp-in"><div class="lp-leo">${typeof lionSVG === "function" ? lionSVG("cheer", {crown}) : "🦁"}</div><b class="lp-big">${esc(t("luUp"))}</b><span class="lp-lv">${esc(t("luLevel", {n:q.L}))} · ${ti.ico} ${esc(ti.name)}</span>` +
    (q.got ? `<span class="lp-stk r${q.got.r}"><i>${q.got.e}</i> ${esc(q.got.n > 1 ? t("luDupStk", {n:q.got.n}) : t("luNewStk"))}</span>` : "") + `</div>`;
  pop.hidden = false; pop.classList.remove("go"); void pop.offsetWidth; pop.classList.add("go");
  try{ Sound.levelUp(); setTimeout(() => Sound.unlocked(), 700); }catch(e){}
  confetti(140);
  setTimeout(() => { pop.hidden = true; luShowNext.busy = false; luShowNext(); }, window.__PGM_TEST ? 0 : 2600);
}
recordAnswer = wrap("recordAnswer", "levelup", recordAnswer, orig => function(){
  const r = orig.apply(this, arguments);
  setTimeout(luCheckLevel, 900);   // after the answer card and its toasts
  return r;
});

/* ---------- in game: the stage bar ---------- */
let luShown = -1;
function renderLuBar(){
  let bar = $("luBar");
  const on = S && S.status === "playing" && S.mode !== 11 && S.mode !== 12 && !$("game").hidden;
  if(!on){ if(bar) bar.hidden = true; return; }
  if(!bar){ bar = document.createElement("div"); bar.id = "luBar"; bar.className = "lubar"; bar.setAttribute("aria-live", "polite"); $("challengeCard").querySelector(".ch-head").after(bar); }
  const L = S.lu || {pts:0, stage:0, stars:0}, lv = luTP() ? 0 : luP().lvl;
  const boost = S.stats.streak >= 3;
  bar.hidden = false;
  bar.innerHTML = (lv ? `<span class="lu-lv">🦁 ${esc(t("luLv", {n:lv}))}</span>` : "") +
    `<span class="lu-st">🎁 ${esc(t("luStage", {n:L.stage + 1}))}</span>` +
    `<span class="lu-bar" role="img" aria-label="${L.pts} / ${LU_STAGE}">${Array.from({length:LU_STAGE}, (_, i) => `<i class="${i < L.pts ? "on" : ""}"></i>`).join("")}</span>` +
    (boost ? `<span class="lu-boost">${esc(t("luBoost"))}</span>` : "") +
    `<span class="lu-stars">⭐ ${L.stars}</span>`;
  const ev = L.ev;
  if(ev && ev.id !== luShown && S.judgement && S.judgement.correct){
    luShown = ev.id;
    const pop = document.createElement("span");
    pop.className = "lu-pop";
    pop.textContent = "🎉 " + t("luClear", {n:ev.stage}) + (ev.got ? " · " + ev.got : "");
    bar.appendChild(pop); setTimeout(() => pop.remove(), 1900);
    bar.classList.remove("flash"); void bar.offsetWidth; bar.classList.add("flash");
    try{ Sound.star(Math.min(2, (ev.stage - 1) % 3)); if(ev.got) setTimeout(() => Sound.loot(), 350); }catch(e){}
    confetti(50);
  }
}
/* Card Clash: a star pops with every foe beaten */
function luCardStar(){
  const L = S && S.mode === 11 && S.lu, ev = L && L.ev;
  if(!ev || !ev.foe || ev.id === luShown) return;
  luShown = ev.id;
  setTimeout(() => { try{ Sound.star(2); }catch(e){} toast("⭐ " + t("luFoeStar") + (ev.got ? " · " + ev.got + " " + t("luNewStk") : ""), "badge"); }, 900);
}
renderExtras = wrap("renderExtras", "levelup", renderExtras, orig => function(fresh){
  orig(fresh);
  renderLuBar(); luCardStar();
});

/* ---------- end of a run: stars, rank, stickers ---------- */
showOver = wrap("showOver", "levelup", showOver, orig => function(){
  orig();
  if(!S) return;
  if($("luBar")) $("luBar").hidden = true;
  const L = S.lu || {stars:0, got:[]};
  let html = `<div class="wide luover"><b>${"⭐".repeat(Math.min(L.stars, 5))}${L.stars > 5 ? " ×" + L.stars : ""}${L.stars ? "" : "☆"}</b><small>${L.stars} ${esc(t("luRunStars"))}`;
  if(!luTP()){
    const ms = luP().mstar[luModeKey(S.mode)] || 0, rk = luRank(ms);
    html += ` · ${rk.i >= 0 ? rk.ico + " " + esc(t("luRank", {rank:rk.name})) + " · " : ""}${esc(rk.next ? t("luNextRank", {n:rk.next.need, rank:rk.next.ico + " " + rk.next.name}) : t("luTopRank"))}`;
  }
  html += `</small>${(L.got || []).length ? `<span class="lu-got">${L.got.join(" ")}</span>` : ""}</div>`;
  $("overStats").insertAdjacentHTML("beforeend", html);
});

/* ---------- menu: player card, mode ranks, sticker book ---------- */
function luMenu(){
  if(!$("menu")) return;
  const p = luP();
  luCheckLevel();
  let card = $("luCard");
  if(!card){
    card = document.createElement("button"); card.id = "luCard"; card.className = "lucard"; card.type = "button";
    const anchor = $("dailyCard") || $("continueBtn");
    anchor.before(card);
    card.addEventListener("click", () => { try{ Sound.unlock(); Sound.tap(); }catch(e){} luBook(); });
  }
  const L = p.lvl, ti = luTitle(L), a = luNeed(L), b = luNeed(L + 1), x = profile.xp || 0;
  const pct = Math.max(0, Math.min(100, Math.round(100 * (x - a) / Math.max(1, b - a))));
  card.innerHTML = `<span class="lc-leo">${typeof lionSVG === "function" ? lionSVG("happy", {crown:L >= 20}) : "🦁"}</span>` +
    `<span class="lc-main"><b>${esc(t("luLevel", {n:L}))} · ${ti.ico} ${esc(ti.name)}</b>` +
    `<span class="lc-bar"><i style="width:${pct}%"></i></span>` +
    `<small>${esc(t("luToNext", {x:(x - a).toLocaleString("en-US"), y:(b - a).toLocaleString("en-US"), n:L + 1}))}</small>` +
    `<small class="lc-row">⭐ ${esc(t("luStarsTot", {n:p.stars}))} · 🎴 ${esc(t("luStk", {n:luOwned(), d:LU_ALL.length}))} ›</small></span>`;
  card.setAttribute("aria-label", t("luBook"));
  document.querySelectorAll("#menu [data-mode]").forEach(el => {
    const ms = p.mstar[luModeKey(+el.dataset.mode)] || 0, rk = luRank(ms);
    let chip = el.querySelector(".lu-rank");
    if(!ms){ if(chip) chip.remove(); return; }
    if(!chip){ chip = document.createElement("span"); chip.className = "lu-rank"; el.appendChild(chip); }
    chip.textContent = (rk.ico ? rk.ico + " " : "") + ms + "⭐";
    chip.title = rk.next ? t("luNextRank", {n:rk.next.need, rank:rk.next.name}) : t("luTopRank");
  });
}
renderMenu = wrap("renderMenu", "levelup", renderMenu, orig => function(){ orig(); luMenu(); });
showMenu = wrap("showMenu", "levelup", showMenu, orig => function(){ const r = orig.apply(this, arguments); luMenu(); return r; });

function luBook(){
  let ov = $("luBook");
  if(!ov){
    ov = document.createElement("div"); ov.id = "luBook"; ov.className = "lubook"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    document.body.appendChild(ov);
    ov.addEventListener("click", e => { if(e.target === ov || e.target.closest("[data-luclose]")){ ov.hidden = true; try{ Sound.tap(); }catch(err){} } });
  }
  const p = luP();
  ov.innerHTML = `<div class="lb-in"><div class="lb-head"><b>🎴 ${esc(t("luBook"))}</b><span>${esc(t("luStk", {n:luOwned(), d:LU_ALL.length}))}</span><button class="ghost" data-luclose>✕ <span>${esc(t("luClose"))}</span></button></div>` +
    `<p class="note">${esc(t("luBookNote"))}</p>` +
    LU_PAGES.map((pg, i) => `<h3>${esc(t("luP" + i))} <small class="r${pg.r}">${esc(t("luRare" + pg.r))}</small></h3><div class="lb-grid">` +
      pg.s.map(e => { const n = p.stk[e] || 0; return `<span class="lb-s r${pg.r}${n ? "" : " no"}">${n ? e : "❔"}${n > 1 ? `<small>×${n}</small>` : ""}</span>`; }).join("") + `</div>`).join("") + `</div>`;
  ov.hidden = false;
}

/* ---------- styles ---------- */
(() => {
  const css = document.createElement("style");
  css.textContent = `
.lubar{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;padding:6px 14px;background:linear-gradient(90deg,var(--violet-deep,#3B2DA8),var(--violet,#5B4BD6));color:#fff;font-weight:800;font-size:.85rem}
.lubar .lu-lv{background:rgba(255,255,255,.18);border-radius:999px;padding:1px 9px}
.lubar .lu-bar{order:5;flex:1 1 8rem;display:flex;gap:4px}
.lubar .lu-bar i{flex:1;height:12px;border-radius:4px;background:rgba(255,255,255,.22);transition:background .3s,transform .3s}
.lubar .lu-bar i.on{background:linear-gradient(180deg,#FFE066,#F2B01E);transform:scaleY(1.15);box-shadow:0 0 6px rgba(255,214,92,.8)}
.lubar .lu-boost{color:#FFE066;animation:luBlink 1s steps(2) infinite}
.lubar .lu-stars{background:#F2B01E;color:#1C1A33;border-radius:999px;padding:1px 9px}
.lubar.flash{animation:luFlash .7s ease-out}
.lubar .lu-pop{position:absolute;left:50%;top:-4px;transform:translateX(-50%);font-weight:900;color:#FFE066;text-shadow:0 2px 0 #000;white-space:nowrap;pointer-events:none;animation:luPopUp 1.8s ease-out forwards;font-size:1rem}
@keyframes luPopUp{0%{opacity:0;transform:translate(-50%,8px) scale(.7)}15%{opacity:1;transform:translate(-50%,-10px) scale(1.15)}100%{opacity:0;transform:translate(-50%,-34px)}}
@keyframes luFlash{0%{filter:brightness(1.8)}100%{filter:none}}
@keyframes luBlink{50%{opacity:.35}}
.lupop{position:fixed;inset:0;display:grid;place-items:center;z-index:90;pointer-events:none}
.lupop[hidden]{display:none}
.lupop .lp-in{display:flex;flex-direction:column;align-items:center;gap:6px;background:linear-gradient(160deg,#5B4BD6,#2D1B69);color:#fff;border:4px solid #FFD45C;border-radius:24px;padding:18px 26px;box-shadow:0 10px 0 rgba(0,0,0,.25),0 0 40px rgba(255,212,92,.6);max-width:90vw;text-align:center}
.lupop.go .lp-in{animation:luZoom 2.6s ease-out forwards}
.lupop .lp-leo svg{width:96px;height:96px}
.lupop .lp-big{font-family:"Bricolage Grotesque",sans-serif;font-size:2rem;color:#FFE066;text-shadow:0 3px 0 #000;letter-spacing:.04em}
.lupop .lp-lv{font-weight:800}
.lupop .lp-stk{display:flex;align-items:center;gap:8px;font-weight:800;background:rgba(255,255,255,.15);border-radius:999px;padding:4px 12px}
.lupop .lp-stk i{font-style:normal;font-size:1.8rem}
@keyframes luZoom{0%{opacity:0;transform:scale(.4) rotate(-6deg)}12%{opacity:1;transform:scale(1.08) rotate(2deg)}20%{transform:scale(1)}85%{opacity:1}100%{opacity:0;transform:scale(.95) translateY(-20px)}}
.lucard{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:linear-gradient(135deg,#5B4BD6,#2D1B69);color:#fff;border:0;border-radius:18px;padding:10px 14px;margin:0 0 12px;box-shadow:var(--shadow);cursor:pointer}
.lucard .lc-leo{flex:none}
.lucard .lc-leo svg{width:58px;height:58px}
.lucard .lc-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.lucard b{font-family:"Bricolage Grotesque",sans-serif;font-size:1.1rem;overflow-wrap:anywhere}
.lucard .lc-bar{display:block;height:10px;border-radius:6px;background:rgba(255,255,255,.2);overflow:hidden}
.lucard .lc-bar i{display:block;height:100%;background:linear-gradient(90deg,#FFE066,#F2B01E)}
.lucard small{opacity:.9;font-weight:700}
.lucard .lc-row{opacity:1;color:#FFE066}
.mode{position:relative}
.mode .lu-rank{position:absolute;top:6px;right:8px;font-size:.75rem;font-weight:800;background:var(--gold-soft,#FFF4D6);color:#1C1A33;border-radius:999px;padding:1px 8px}
.luover b{color:var(--gold-deep,#C98A00)}
.luover .lu-got{display:block;font-size:1.6rem;margin-top:4px}
.lubook{position:fixed;inset:0;z-index:80;background:rgba(20,18,42,.6);display:grid;place-items:center;padding:12px}
.lubook[hidden]{display:none}
.lubook .lb-in{background:var(--card);color:var(--ink);border-radius:20px;padding:14px 16px;width:min(560px,100%);max-height:90vh;overflow:auto;box-shadow:var(--shadow)}
.lubook .lb-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.lubook .lb-head b{font-family:"Bricolage Grotesque",sans-serif;font-size:1.2rem}
.lubook .lb-head span{color:var(--muted);font-weight:700}
.lubook .lb-head button{margin-left:auto}
.lubook h3{margin:12px 0 6px;font-size:1rem}
.lubook h3 small{font-size:.7rem;border-radius:999px;padding:1px 8px;margin-left:6px;vertical-align:middle}
.lubook .lb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(3.2rem,1fr));gap:6px}
.lubook .lb-s{position:relative;display:grid;place-items:center;aspect-ratio:1;font-size:1.7rem;border-radius:12px;background:var(--bg2);border:2px solid var(--line)}
.lubook .lb-s.no{opacity:.6;font-size:1.2rem;filter:grayscale(1)}
.lubook .lb-s small{position:absolute;right:3px;bottom:1px;font-size:.65rem;font-weight:800}
.r1{border-color:#2BB7D4 !important}.lubook h3 small.r1{background:#2BB7D4;color:#fff}
.r2{border-color:#B44BD6 !important}.lubook h3 small.r2{background:#B44BD6;color:#fff}
.r3{border-color:#F2B01E !important}.lubook h3 small.r3{background:#F2B01E;color:#1C1A33}
.lubook h3 small.r0{background:var(--line)}
.lubook .lb-s.r2:not(.no),.lubook .lb-s.r3:not(.no),.lupop .lp-stk.r3{box-shadow:0 0 10px rgba(242,176,30,.7);animation:luShine 2.4s ease-in-out infinite}
@keyframes luShine{50%{filter:brightness(1.25)}}
@media (prefers-reduced-motion: reduce){.lubar .lu-pop,.lupop.go .lp-in,.lubar .lu-boost,.lubook .lb-s{animation:none}}`;
  document.head.appendChild(css);
})();

if(window.__PGM_TEST) window.__lu = {luLevelOf, luNeed, luRank, luGive, luP, luBook, LU_ALL, LU_STAGE, luCheckLevel};
