/* ===================== Level Up (2.19–2.20): quick wins in every run, progress that lasts =====================
   Fast:  whatever a mode works through (syllabus concepts, words, rounds, foes, scenes; read through progress(),
          never changed) is cut into chapters of 3–5 steps. The top bar shows the chapter's steps; each chapter
          cleared = 1 ⭐ with a slim banner, a sound and every second time a sticker.
   Long:  a player level from lifetime XP (titles every few levels, Leo gets a crown at 20), a rank per mode
          from the stars earned in it (Bronze → Crown), and a 96-sticker book with rarities.
   Profile: profile.lu = {lvl, stars, mstar:{mode:stars}, stk:{emoji:count}, stc, init}. Nothing is recorded in
   two-player games. applyResult runs twice per turn (preview clone, then S); only the pass on S counts. */
Object.assign(I18N.en, {
  luCh:"Ch {n}/{d}", luLearn:"{n} learning", luLearnA:"{n} more lessons being learned", luBoss:"BOSS", luMonHp:"{name}: {hp} of {max} HP", luCrit:"CRIT!", luMonDown:"{name} defeated!", luBossDown:"BOSS {name} defeated!", luMonBook:"Monsters", luMonNote:"Every chapter is a monster. Beat them all to fill the book!", luMonsRun:"monsters beaten", luChClear:"Chapter {n} clear!", luChNext:"chapter {n} next", luAllClear:"All chapters clear!", luFoeClear:"Foe {n} down!",
  luUp:"LEVEL UP!", luLevel:"Level {n}", luToNext:"{x} / {y} XP to level {n}", luStarsTot:"{n} stars", luStk:"{n} / {d} stickers",
  luBook:"Sticker book", luNewStk:"New sticker!", luDupStk:"Sticker ×{n}", luClose:"Close",
  luRunStars:"stars this run", luRank:"{rank} rank", luNextRank:"{n} ⭐ to {rank}", luTopRank:"Top rank!",
  luBookNote:"Clear chapters, level up and win battles to fill your book. Shiny ones are rare!",
  luRare0:"Common", luRare1:"Rare", luRare2:"Epic", luRare3:"Legendary",
  luP0:"Animals", luP1:"Snacks", luP2:"Nature", luP3:"Sports", luP4:"Travel", luP5:"Ocean", luP6:"Magic", luP7:"Legends",
  luT0:"Newcomer", luT1:"Learner", luT2:"Regular", luT3:"Committed", luT4:"Dedicated", luT5:"Seasoned", luT6:"Advanced", luT7:"Expert", luT8:"Master", luMyProg:"Study tools",
  luR1:"Bronze", luR2:"Silver", luR3:"Gold", luR4:"Diamond", luR5:"Crown"
});
Object.assign(I18N.es, {
  luCh:"Cap. {n}/{d}", luLearn:"{n} en curso", luLearnA:"{n} lecciones más en aprendizaje", luBoss:"JEFE", luMonHp:"{name}: {hp} de {max} PV", luCrit:"¡CRÍTICO!", luMonDown:"¡{name} vencido!", luBossDown:"¡JEFE {name} vencido!", luMonBook:"Monstruos", luMonNote:"Cada capítulo es un monstruo. ¡Véncelos a todos para llenar el álbum!", luMonsRun:"monstruos vencidos", luChClear:"¡Capítulo {n} superado!", luChNext:"sigue el capítulo {n}", luAllClear:"¡Todos los capítulos superados!", luFoeClear:"¡Rival {n} vencido!",
  luUp:"¡SUBES DE NIVEL!", luLevel:"Nivel {n}", luToNext:"{x} / {y} XP para el nivel {n}", luStarsTot:"{n} estrellas", luStk:"{n} / {d} pegatinas",
  luBook:"Álbum de pegatinas", luNewStk:"¡Pegatina nueva!", luDupStk:"Pegatina ×{n}", luClose:"Cerrar",
  luRunStars:"estrellas en esta partida", luRank:"Rango {rank}", luNextRank:"{n} ⭐ para {rank}", luTopRank:"¡Rango máximo!",
  luBookNote:"Supera capítulos, sube de nivel y gana batallas para llenar tu álbum. ¡Las brillantes son raras!",
  luRare0:"Común", luRare1:"Rara", luRare2:"Épica", luRare3:"Legendaria",
  luP0:"Animales", luP1:"Comida", luP2:"Naturaleza", luP3:"Deportes", luP4:"Viajes", luP5:"Océano", luP6:"Magia", luP7:"Leyendas",
  luT0:"Principiante", luT1:"Aprendiz", luT2:"Constante", luT3:"Comprometido", luT4:"Dedicado", luT5:"Veterano", luT6:"Avanzado", luT7:"Experto", luT8:"Maestro", luMyProg:"Herramientas de estudio",
  luR1:"Bronce", luR2:"Plata", luR3:"Oro", luR4:"Diamante", luR5:"Corona"
});

/* ---------- data ---------- */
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
    saveProfile();
  }
  return p;
}
/* ---------- the run: chapters of whatever the mode is working through ----------
   The syllabus (or words, rounds, foes, scenes) is untouched; it is only read through progress()
   and cut into small chapters, so a clear comes every few concepts instead of once per level. */
const luChSize = d => d <= 4 ? 1 : d <= 12 ? 3 : d <= 40 ? 4 : 5;
function luProg(st){
  if(st !== S || wdLive(st)) return null;   // a mode with a place of its own is played in rounds (world.js)
  let p; try{ p = progress(); }catch(e){ return null; }
  if(!p || !(p.d > 0) || st.mode === 16 || (st.mode === 9 && !(st.custom && st.custom.rounds))) return null;   // a Custom game with no set length has no chapters; Story Mode has its own (story.js)
  const cs = luChSize(p.d), chs = Math.ceil(p.d / cs);
  return {n:Math.min(p.n, p.d), d:p.d, cs, chs, ch:Math.floor(Math.min(p.n, p.d) / cs), label:p.label, key:st.mode + "|" + st.level + "|" + p.d + "|" + (st.cycles || 0) + "|" + (st.island || "")};
}
function luAward(st, n){
  st.lu.stars += n;
  if(luTP()) return;
  const p = luP(), k = luModeKey(st.mode);
  p.stars += n; p.mstar[k] = (p.mstar[k] || 0) + n;
  saveProfile();
}
applyResult = wrap("applyResult", "levelup", applyResult, orig => function(st, correct, plan){
  const before = luProg(st);
  orig(st, correct, plan);
  if(!st || !plan || st !== S) return;   // the preview pass on a clone changes nothing here
  const L = st.lu = st.lu || {stars:0, got:[], ev:null, n:0};
  L.got = L.got || []; L.n++; L.ev = null;
  const now = luProg(st);
  let cleared = 0, chapter = 0, total = 0;
  if(before && now && before.key === now.key && now.n >= before.n){ cleared = now.ch - before.ch; chapter = now.ch; total = now.chs; }
  else if(before && st.event){ cleared = before.chs - before.ch; chapter = before.chs; total = before.chs; }   // the level / syllabus round was finished and reset in one go
  else if(before && now && st.status !== "playing" && now.n >= before.n){ cleared = now.ch - before.ch; chapter = now.ch; total = now.chs; }
  L.fx = null;
  if(cleared > 0){
    luAward(st, cleared);
    L.ev = {id:L.n, ch:chapter, of:total, all:chapter >= total};
  }
});

/* ---------- banners: slim, under the top bar, never over the question or the answer box ---------- */
let luQ = [], luBusy = false;
function luBanner(html, kind, ms){ luQ.push({html, kind, ms}); luNext(); }
function luNext(){
  if(luBusy || !luQ.length) return;
  const b = luQ.shift(); luBusy = true;
  let el = $("luBan");
  if(!el){ el = document.createElement("div"); el.id = "luBan"; el.className = "luban"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  el.className = "luban " + (b.kind || ""); el.innerHTML = b.html; el.hidden = false;
  el.classList.remove("go"); void el.offsetWidth; el.classList.add("go");
  setTimeout(() => { el.hidden = true; luBusy = false; luNext(); }, window.__PGM_TEST ? 0 : b.ms);
}

/* ---------- player level ---------- */
function luCheckLevel(){
  if(luTP()) return;
  const p = luP(), now = luLevelOf(profile.xp || 0);
  if(now <= p.lvl) return;
  for(let L = p.lvl + 1; L <= now; L++){
    const ti = luTitle(L);
    luBanner(`<span class="lb-t"><b>${esc(t("luUp"))}</b><small>${esc(t("luLevel", {n:L}))} · ${esc(ti.name)} · +25 🪙</small></span>`, "lvl", 1700);
    setTimeout(() => { try{ Sound.levelUp(); confetti(110); }catch(e){} }, 0);
  }
  p.lvl = now; saveProfile();
}
recordAnswer = wrap("recordAnswer", "levelup", recordAnswer, orig => function(){
  const r = orig.apply(this, arguments);
  setTimeout(luCheckLevel, 700);
  return r;
});

/* ---------- in game: the top bar shows the chapter's steps ---------- */
let luShown = -1;
/* 3.1.1: partial credit. In Practice / Level Select a lesson only counts once it is taught and then
   recalled twice, so a new player's bar sat at 0 for many answers. Lessons on their way (in the srs
   queue) fill the next cells by a third (taught) or two thirds (recalled once). Display only:
   progress(), chapters and stars are unchanged. */
function luPartials(st){
  try{
    if(!st || !st.syllabus || !st.srs || typeof isMastery !== "function" || !isMastery(st)) return [];
    const keys = new Set(st.syllabus.map((s, i) => st.done[i] ? null : String(s).toLowerCase()).filter(Boolean));
    return st.srs.filter(x => x && keys.has(String(x.k).toLowerCase())).map(x => Math.min(2, 1 + (x.c || 0))).sort((a, b) => b - a);
  }catch(e){ return []; }
}
function luHud(){
  if(!S || $("game").hidden) return;
  const bar = $("hudBar") && $("hudBar").parentElement; if(!bar) return;
  let seg = $("luSeg");
  if(!seg){ seg = document.createElement("div"); seg.id = "luSeg"; seg.className = "luseg"; bar.after(seg); }
  const P = luProg(S), L = S.lu || {stars:0};
  // the mode line: level and stars first (the run's XP still shows on the end screen)
  const lv = luTP() ? 0 : luP().lvl, m = $("hudMode");
  m.textContent = m.textContent.replace(/^⭐ [\d,]+ · /, "");
  m.textContent = (lv ? "🦁" + lv + " · " : "") + "⭐" + L.stars + " · " + m.textContent;
  if(!P){ seg.hidden = true; bar.hidden = false; return; }
  bar.hidden = true; seg.hidden = false;
  let cells, lab, first;
  const part = luPartials(S);
  if(P.cs === 1){ first = P.n; cells = Array.from({length:P.d}, (_, i) => i < P.n ? 2 : i === P.n ? 1 : 0); lab = P.label; }
  else {
    const start = Math.min(P.ch, P.chs - 1) * P.cs, size = Math.min(P.cs, P.d - start), inCh = P.n - start;
    first = inCh;
    cells = Array.from({length:size}, (_, i) => i < inCh ? 2 : i === inCh ? 1 : 0);
    lab = t("luCh", {n:Math.min(P.ch + 1, P.chs), d:P.chs}) + " · " + P.n + "/" + P.d;
  }
  if(part.length) lab += " · " + t("luLearn", {n:part.length});
  $("hudProg").textContent = lab;
  seg.innerHTML = cells.map((c, i) => {
    const p = i >= first ? part[i - first] : 0;
    const cls = [c === 2 ? "on" : c === 1 ? "cur" : "", p && c !== 2 ? "p" + p : ""].filter(Boolean).join(" ");
    return `<i class="${cls}" style="--i:${i}"></i>`;
  }).join("") + `<b aria-hidden="true">${P.cs === 1 ? "🏆" : "🎁"}</b>`;
  seg.setAttribute("role", "img"); seg.setAttribute("aria-label", P.label + (part.length ? ", " + t("luLearnA", {n:part.length}) : ""));
  luChBanner(P, L);
}
function luChBanner(P, L){
  const fresh = L.ev && L.ev.id !== luShown;
  const seg = $("luSeg");
  if(fresh){
    luShown = L.ev.id;
    const ev = L.ev;
    if(seg){ seg.classList.remove("burst"); void seg.offsetWidth; seg.classList.add("burst"); }
    const head = ev.all ? t("luAllClear") : t(P.cs === 1 && S.mode === 11 ? "luFoeClear" : "luChClear", {n:ev.ch});
    luBanner(`<span class="lb-big">${ev.all ? "🏆" : "✓"}</span><span class="lb-t"><b>${esc(head)}</b><small>+1 ⭐${luTP() ? "" : " +10 🪙"}${ev.all || ev.ch >= ev.of ? "" : " · " + esc(t("luChNext", {n:ev.ch + 1}))}</small></span>`, "", 1400);
    try{ Sound.star(Math.min(2, (ev.ch - 1) % 3)); }catch(e){}
    try{ confetti(ev.all ? 140 : 45); }catch(e){}          // 3.0: a little confetti for every chapter, a lot for a whole level
  }
}
renderHud = wrap("renderHud", "levelup", renderHud, orig => function(){ orig(); try{ luHud(); }catch(e){} });

/* ---------- the game screen takes the mode's colour ---------- */
function luTheme(){
  const m = S && !$("game").hidden ? MODES.find(x => x.id === (S.mode === 2 ? 1 : S.mode)) : null;
  document.body.style.setProperty("--gmc", m ? m.color : "transparent");
  document.body.classList.toggle("lugame", !!m);
}
renderExtras = wrap("renderExtras", "levelup", renderExtras, orig => function(fresh){ orig(fresh); try{ luTheme(); }catch(e){} });

/* ---------- end of a run: stars, rank, stickers ---------- */
showOver = wrap("showOver", "levelup", showOver, orig => function(){
  orig();
  if(!S) return;
    const L = S.lu || {stars:0, got:[]};
  let html = `<div class="wide luover"><b>${"⭐".repeat(Math.min(L.stars, 5))}${L.stars > 5 ? " ×" + L.stars : ""}${L.stars ? "" : "☆"}</b><small>${L.stars} ${esc(t("luRunStars"))}`;
  if(!luTP()){
    const ms = luP().mstar[luModeKey(S.mode)] || 0, rk = luRank(ms);
    html += ` · ${rk.i >= 0 ? rk.ico + " " + esc(t("luRank", {rank:rk.name})) + " · " : ""}${esc(rk.next ? t("luNextRank", {n:rk.next.need, rank:rk.next.ico + " " + rk.next.name}) : t("luTopRank"))}`;
  }
  html += `</small></div>`;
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
    card.addEventListener("click", () => { try{ Sound.unlock(); Sound.tap(); }catch(e){} if(typeof studyOpen === "function") studyOpen(); });
  }
  const L = p.lvl, ti = luTitle(L), a = luNeed(L), b = luNeed(L + 1), x = profile.xp || 0;
  const pct = Math.max(0, Math.min(100, Math.round(100 * (x - a) / Math.max(1, b - a))));
  card.innerHTML = `<span class="lc-main"><b>${esc(t("luLevel", {n:L}))} · ${esc(ti.name)}</b>` +
    `<span class="lc-bar"><i style="width:${pct}%"></i></span>` +
    `<small>${esc(t("luToNext", {x:(x - a).toLocaleString("en-US"), y:(b - a).toLocaleString("en-US"), n:L + 1}))}</small>` +
    `<small class="lc-row">⭐ ${esc(t("luStarsTot", {n:p.stars}))} · ${esc(t("luMyProg"))} ›</small></span>`;
  card.setAttribute("aria-label", t("luMyProg"));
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

/* ---------- styles ---------- */
(() => {
  const css = document.createElement("style");
  css.textContent = `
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
.lubook .lb-s.r2:not(.no),.lubook .lb-s.r3:not(.no),.luban .lb-stk.r3{box-shadow:0 0 10px rgba(242,176,30,.7);animation:luShine 2.4s ease-in-out infinite}
@keyframes luShine{50%{filter:brightness(1.25)}}
.luseg{display:flex;align-items:center;gap:4px;height:14px}
.luseg[hidden]{display:none}
@keyframes luBob{50%{transform:translateY(-3px) rotate(-4deg)}}
@keyframes luHit{0%{transform:none;filter:brightness(3)}20%{transform:translateX(-5px) rotate(-12deg)}45%{transform:translateX(5px) rotate(10deg)}70%{transform:translateX(-3px)}100%{transform:none;filter:none}}
@keyframes luFlinch{50%{transform:scale(.9)}}
@keyframes luLaugh{25%{transform:rotate(-14deg) scale(1.1)}50%{transform:rotate(12deg) scale(1.1)}75%{transform:rotate(-8deg)}}
@keyframes luKO{0%{transform:none}30%{transform:scale(1.3) rotate(-20deg);filter:brightness(2.5)}100%{transform:scale(0) rotate(540deg);opacity:0}}
@keyframes luEnter{from{transform:translateY(-22px) scale(.3);opacity:0}to{transform:none;opacity:1}}
@keyframes luDmg{0%{opacity:0;transform:translateY(6px) scale(.6)}20%{opacity:1;transform:translateY(-4px) scale(1.15)}100%{opacity:0;transform:translateY(-22px)}}
.luseg i{flex:1;height:10px;border-radius:5px;background:var(--line);transition:background .3s}
.luseg i.on{background:linear-gradient(180deg,#FFE066,#F2B01E);box-shadow:0 0 6px rgba(242,176,30,.6);animation:luPip .45s cubic-bezier(.2,1.6,.4,1) both;animation-delay:calc(var(--i) * 40ms)}
.luseg i.cur{background:var(--violet-soft,#ECE9FF);box-shadow:inset 0 0 0 2px var(--violet,#5B4BD6);animation:luCur 1.2s ease-in-out infinite}
.luseg i.p1{background:linear-gradient(90deg,#FFE066 0 33%,var(--line) 33%)}
.luseg i.p2{background:linear-gradient(90deg,#FFE066 0 66%,var(--line) 66%)}
.luseg b{font-size:.95rem;line-height:1}
.luseg.burst b{animation:luGift .6s cubic-bezier(.2,1.6,.4,1)}
@keyframes luPip{from{transform:scaleY(.2)}to{transform:none}}
@keyframes luCur{50%{opacity:.55}}
@keyframes luGift{0%{transform:scale(1)}40%{transform:scale(1.7) rotate(-12deg)}100%{transform:none}}
.luban{position:fixed;left:50%;top:calc(var(--mob-hud,64px) + env(safe-area-inset-top,0px) + 6px);z-index:14;transform:translateX(-50%);pointer-events:none;display:flex;align-items:center;gap:10px;max-width:calc(100vw - 20px);padding:6px 14px;border-radius:16px;background:linear-gradient(135deg,#5B4BD6,#2D1B69);color:#fff;border:3px solid #FFD45C;box-shadow:0 6px 0 rgba(0,0,0,.25)}
.luban[hidden]{display:none}
.luban.go{animation:luSlide var(--ms,1.4s) ease-out forwards}
.luban.lvl{--ms:1.7s;background:linear-gradient(135deg,#F2B01E,#E5384F)}
.luban .lb-t{display:flex;flex-direction:column;min-width:0}
.luban b{font-family:"Bricolage Grotesque",sans-serif;font-size:1.05rem;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.luban small{font-weight:700;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.luban .lb-big{font-size:1.6rem}
.luban .lb-leo svg{width:44px;height:44px;display:block}
.luban .lb-stk{font-size:1.6rem;background:rgba(255,255,255,.2);border-radius:10px;padding:0 6px}
@keyframes luSlide{0%{opacity:0;transform:translate(-50%,-30px) scale(.9)}12%{opacity:1;transform:translate(-50%,0) scale(1.04)}20%{transform:translate(-50%,0)}82%{opacity:1}100%{opacity:0;transform:translate(-50%,-16px)}}
body.lugame #game{background:radial-gradient(120% 60% at 50% 0%,color-mix(in srgb,var(--gmc) 45%,transparent),transparent 70%)}
body.lugame #challengeCard:not(.boss) .ch-head{background:linear-gradient(90deg,#1C1A33,color-mix(in srgb,var(--gmc) 60%,#1C1A33));color:#fff}
body.lugame #challengeCard{border-color:color-mix(in srgb,var(--gmc) 50%,#1C1A33)}
@media (max-width:760px){.ch-head .game{font-size:.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.ch-head .listen span{display:none}.ch-head{padding:8px 12px}}
@media (prefers-reduced-motion: reduce){.luban.go,.luseg i,.luseg b,.luseg .dmg,.lubook .lb-s{animation:none}}
.toasts .toast:nth-last-child(n+3){display:none}
.toast{max-width:92vw;text-align:center}
.toast.badge{max-width:92vw;min-width:0;white-space:normal;overflow:visible;text-overflow:clip;font-size:1.05rem;border-radius:999px;padding:7px 16px}
@media (max-width:760px){#game:not([hidden]) ~ .toasts,.toasts{padding-top:calc(env(safe-area-inset-top,0px) + var(--mob-hud,64px) + 4px)}.toast,.toast.badge{font-size:.9rem;padding:4px 12px}}
body.noanim .luseg i,body.noanim .luseg b,body.noanim .luseg .dmg,body.noanim .lubook .lb-s{animation:none}`;
  document.head.appendChild(css);
})();

if(window.__PGM_TEST) window.__lu = {luLevelOf, luNeed, luRank, luP, luCheckLevel, luChSize};
