/* ===================== 3.0: daily XP goal, streak freezes and the weekly league =====================
   Duolingo-style motivation, kept light (Emmanuel: "a fusion of Duolingo and Airlearn, gamification but not
   to the extreme").
   - Daily goal in XP (Casual 20 / Regular 50 / Serious 100 / Intense 150), shown as a ring on the menu card.
     It replaces the old "20 right answers" goal (profile.goal is parked very high so its toast never fires).
   - Streak freezes: start with one, earn one at every 7-day streak (hold at most 2). If a whole day is missed,
     one freeze is used up and the streak carries on.
   - Weekly league: 20 players (you + 19 offline rivals with names), six tiers from Bronze to Diamond. Rivals'
     XP grows through the week from a seeded pace that follows your own recent daily XP, so it stays close.
     Monday: top 5 move up, bottom 5 move down (no move if you earned nothing that week).
   State: profile.lg = {goal, day, dxp, hit, freeze, used:[days], ms, wk, wxp, base, seed, tier, res, hist:{day:xp}}.
   Nothing is recorded in two-player games. */
Object.assign(I18N.en, {lg_goal:"Daily goal", lg_goalXp:"{x}/{g} XP", lg_goalHit:"🎯 Daily goal reached!", lg_pick:"Daily goal",
  lg_pickSub:"How much do you want to practise each day?", lg_g20:"Casual", lg_g50:"Regular", lg_g100:"Serious", lg_g150:"Intense",
  lg_perDay:"{x} XP a day", lg_streak:"day streak", lg_freeze:"Streak freezes: {n}", lg_freezeGot:"❄️ You earned a streak freeze!",
  lg_freezeUsed:"❄️ A streak freeze saved your {n}-day streak.", lg_league:"{t} League", lg_rank:"#{n}", lg_title:"{t} League",
  lg_left:"{d} days left", lg_left1:"Last day!", lg_up:"Top 5 move up", lg_down:"Bottom 5 move down", lg_top:"Top tier: stay in the top 5",
  lg_you:"You", lg_xp:"{x} XP", lg_close:"Close", lg_resUp:"You finished #{n} and moved up to the {t} League!",
  lg_resDown:"You finished #{n} and moved down to the {t} League.", lg_resStay:"You finished #{n} and stay in the {t} League.",
  lg_resTitle:"Last week's league", lg_ok:"Nice!", lg_how:"Earn XP in any mode to climb. Rivals practise through the week too.",
  lg_total:"total XP",
  lgt_0:"Bronze", lgt_1:"Silver", lgt_2:"Gold", lgt_3:"Sapphire", lgt_4:"Ruby", lgt_5:"Diamond"});
Object.assign(I18N.es, {lg_goal:"Meta diaria", lg_goalXp:"{x}/{g} XP", lg_goalHit:"🎯 ¡Meta diaria cumplida!", lg_pick:"Meta diaria",
  lg_pickSub:"¿Cuánto quieres practicar cada día?", lg_g20:"Relajada", lg_g50:"Normal", lg_g100:"Seria", lg_g150:"Intensa",
  lg_perDay:"{x} XP al día", lg_streak:"días de racha", lg_freeze:"Protectores de racha: {n}", lg_freezeGot:"❄️ ¡Ganaste un protector de racha!",
  lg_freezeUsed:"❄️ Un protector salvó tu racha de {n} días.", lg_league:"Liga {t}", lg_rank:"#{n}", lg_title:"Liga {t}",
  lg_left:"Quedan {d} días", lg_left1:"¡Último día!", lg_up:"Los 5 primeros suben", lg_down:"Los 5 últimos bajan", lg_top:"Liga más alta: quédate entre los 5 primeros",
  lg_you:"Tú", lg_xp:"{x} XP", lg_close:"Cerrar", lg_resUp:"Terminaste #{n} y subes a la Liga {t}.",
  lg_resDown:"Terminaste #{n} y bajas a la Liga {t}.", lg_resStay:"Terminaste #{n} y sigues en la Liga {t}.",
  lg_resTitle:"La liga de la semana pasada", lg_ok:"¡Genial!", lg_how:"Gana XP en cualquier modo para subir. Los rivales también practican durante la semana.",
  lg_total:"XP total",
  lgt_0:"Bronce", lgt_1:"Plata", lgt_2:"Oro", lgt_3:"Zafiro", lgt_4:"Rubí", lgt_5:"Diamante"});

profile.lg = {};
const LG_GOALS = [20, 50, 100, 150];
const LG_ICO = ["🥉", "🥈", "🥇", "🔷", "♦️", "💎"];
const LG_COL = ["#B87333", "#8A94A6", "#E0A500", "#2F6FDE", "#D2334A", "#21B5C9"];
const LG_SIZE = 20, LG_MOVE = 5;
const LG_NAMES = ["Sofía", "Mateo", "Lucía", "Diego", "Camille", "Hugo", "Léa", "João", "Ana", "Mei", "Wei", "Yusuf", "Layla", "Omar",
  "Aiko", "Liam", "Emma", "Noah", "Priya", "Carlos", "Valentina", "Kofi", "Amara", "Ivan", "Zara", "Ethan", "Chloé", "Rafael", "Hana", "Samir",
  "Inés", "Tomás", "Nadia", "Bruno", "Elena", "Malik", "Yara", "Lucas", "Mariam", "Chen"];
const LG_AV = ["🦊", "🐼", "🐯", "🐨", "🐸", "🦉", "🐙", "🦄", "🐧", "🐻", "🐰", "🐶", "🐱", "🐵", "🐳", "🦋", "🐢", "🦜", "🐝", "🦔"];

const lgTP = () => typeof TP !== "undefined" && TP.on;
const lgDay = (off) => { const d = new Date(); d.setDate(d.getDate() + (off || 0)); return dayStr(d); };
function lgWeek(d){ const x = d ? new Date(d) : new Date(); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return dayStr(x); }
function lgProg(){   // how far through the week we are, 0..1
  const now = new Date(), m = new Date(now); m.setHours(0, 0, 0, 0); m.setDate(m.getDate() - (m.getDay() + 6) % 7);
  return Math.min(1, Math.max(0, (now - m) / (7 * 864e5)));
}
function lgHash(s){ let h = 2166136261; for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function lgRng(seed){ let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function lgP(){
  const p = profile.lg && typeof profile.lg === "object" ? profile.lg : (profile.lg = {});
  if(!LG_GOALS.includes(p.goal)) p.goal = 50;
  if(typeof p.dxp !== "number") p.dxp = 0;
  if(typeof p.freeze !== "number") p.freeze = 1;
  if(!Array.isArray(p.used)) p.used = [];
  if(typeof p.tier !== "number") p.tier = 0;
  if(typeof p.wxp !== "number") p.wxp = 0;
  if(!p.hist || typeof p.hist !== "object") p.hist = {};
  profile.goal = 1e9;    // the old "right answers" goal is replaced by the XP goal
  return p;
}
/* your average XP on the days you practised in the last two weeks (the rivals' pace follows it) */
function lgAvg(p){
  const v = []; for(let i = 1; i <= 14; i++){ const x = p.hist[lgDay(-i)]; if(x > 0) v.push(x); }
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : Math.max(30, p.goal);
}
function lgRivals(p, prog){
  const r = lgRng(lgHash(p.wk + "|" + p.tier + "|" + p.seed));
  const names = LG_NAMES.slice(), out = [];
  for(let i = 0; i < LG_SIZE - 1; i++){
    const n = names.splice(Math.floor(r() * names.length), 1)[0], av = LG_AV[Math.floor(r() * LG_AV.length)];
    const u = r(), mult = u < .15 ? 0.05 + r() * 0.25 : u < .85 ? 0.45 + r() * 0.9 : 1.35 + r() * 0.8;
    const style = Math.floor(r() * 3), target = Math.round(p.base * mult * 6.2);
    const sh = style === 0 ? prog : style === 1 ? Math.sqrt(prog) : Math.pow(prog, 1.7);
    out.push({n, av, xp:Math.round(target * sh / 5) * 5});
  }
  return out;
}
function lgTable(p, prog){
  const all = lgRivals(p, prog).concat([{n:t("lg_you"), av:"🦁", xp:p.wxp, me:true}]);
  all.sort((a, b) => b.xp - a.xp || (a.me ? -1 : b.me ? 1 : 0));
  return all;
}
const lgRank = (p, prog) => lgTable(p, prog == null ? lgProg() : prog).findIndex(x => x.me) + 1;
function lgNewWeek(p, wk){
  p.wk = wk; p.wxp = 0; p.seed = Math.floor(Math.random() * 1e9);
  p.base = Math.round(Math.min(320, Math.max(25, lgAvg(p))) * (1 + 0.12 * p.tier));
}
/* day and week roll-over: freezes, last week's result */
function lgRoll(){
  const p = lgP(), today = lgDay(0), wk = lgWeek();
  if(p.day !== today){
    p.day = today; p.dxp = 0;
    // a whole day missed with a live streak: a freeze keeps it going
    if(profile.streak > 0 && profile.last && profile.last === lgDay(-2) && p.freeze > 0){
      p.freeze--; p.used.push(lgDay(-1)); p.used = p.used.slice(-20);
      profile.last = yesterdayStr();
      p.note = "freeze";
    }
    const keys = Object.keys(p.hist).sort(); while(keys.length > 30) delete p.hist[keys.shift()];
  }
  if(!p.wk) lgNewWeek(p, wk);
  else if(p.wk !== wk){
    if(p.wxp > 0){
      const rank = lgRank(p, 1), old = p.tier;
      if(rank <= LG_MOVE && p.tier < 5) p.tier++;
      else if(rank > LG_SIZE - LG_MOVE && p.tier > 0) p.tier--;
      p.res = {rank, from:old, to:p.tier};
    }
    lgNewWeek(p, wk);
  }
  return p;
}

recordAnswer = wrap("recordAnswer", "league", recordAnswer, orig => function(correct, xp, forced){
  if(lgTP()) return orig.apply(this, arguments);
  let p; try{ p = lgRoll(); }catch(e){}
  const r = orig.apply(this, arguments);
  try{
    if(correct && xp > 0){
      const before = p.dxp;
      p.dxp += xp; p.wxp += xp; p.hist[p.day] = (p.hist[p.day] || 0) + xp;
      if(before < p.goal && p.dxp >= p.goal && p.hit !== p.day){
        p.hit = p.day;
        setTimeout(() => { try{ Sound.levelUp(); confetti(130); toast(t("lg_goalHit") + " +20 🪙", "badge"); }catch(e){} }, 1200);
      }
    }
    if(profile.streak > 0 && profile.streak % 7 === 0 && p.ms !== profile.streak && profile.last === profile.today){
      p.ms = profile.streak;
      if(p.freeze < 2){ p.freeze++; setTimeout(() => { try{ toast(t("lg_freezeGot"), "badge"); }catch(e){} }, 2200); }
    }
    saveProfile();
  }catch(e){}
  return r;
});

/* ---------- the menu card: goal ring, streak, league, total XP ---------- */
(() => {
  const css = document.createElement("style");
  css.textContent = `
#dailyCard.lgcard{padding:12px 12px 10px}
.lgrow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;align-items:stretch}
.lgcell{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 2px;border:0;border-radius:14px;background:none;color:var(--ink);font:inherit;text-align:center;min-width:0;cursor:default}
button.lgcell{cursor:pointer}
button.lgcell:hover,button.lgcell:focus-visible{background:var(--field,#F1EEFB)}
.lgcell b{font-size:1.15rem;line-height:1.1;font-weight:800;white-space:nowrap}
.lgcell small{font-size:.72rem;color:var(--muted);line-height:1.2;overflow-wrap:anywhere}
.lgring{position:relative;width:3.4rem;height:3.4rem}
.lgring svg{width:100%;height:100%;transform:rotate(-90deg)}
.lgring circle{fill:none;stroke-width:5}
.lgring .bg{stroke:var(--line)}
.lgring .fg{stroke:var(--gold-deep,#E0A500);stroke-linecap:round;transition:stroke-dashoffset .6s ease}
.lgring.done .fg{stroke:#2BB673}
.lgring span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.78rem}
.lgfire{font-size:1.6rem;line-height:1}
.lgfire.off{filter:grayscale(1);opacity:.5}
.lgfrz{font-size:.72rem;color:#2F6FDE;font-weight:700}
.lgtier{font-size:1.6rem;line-height:1}
.lgtable{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:4px}
.lgtable li{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;background:var(--card);border:1px solid var(--line)}
.lgtable li.me{border:2px solid var(--violet,#5B3FD9);background:var(--field,#F1EEFB);font-weight:800}
.lgtable .rk{width:1.8rem;text-align:right;font-weight:800;color:var(--muted)}
.lgtable li.up .rk{color:#2BB673}.lgtable li.dn .rk{color:#D2334A}
.lgtable .av{font-size:1.3rem}
.lgtable .nm{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lgtable .xp{font-weight:700;white-space:nowrap}
.lgzone{font-size:.78rem;font-weight:800;letter-spacing:.03em;text-transform:uppercase;margin:6px 4px 0;color:#2BB673}
.lgzone.dn{color:#D2334A}
.lghead{display:flex;align-items:center;gap:12px;margin:2px 0 6px}
.lghead .lgtier{font-size:2.6rem}
.lghead small{display:block;color:var(--muted);font-weight:600}
.lggoals{display:grid;gap:8px;margin-top:8px}
.lggoals button{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border:2px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);font:inherit;font-weight:700;cursor:pointer;min-height:48px;gap:8px}
.lggoals button[aria-pressed="true"]{border-color:var(--violet,#5B3FD9);background:var(--field,#F1EEFB)}
.lggoals small{color:var(--muted);font-weight:600}
.lgres{text-align:center;padding:6px 0 4px}
.lgres .lgtier{font-size:3.4rem;display:block;margin-bottom:6px}
.lgres p{font-size:1.1rem;font-weight:700;line-height:1.4;margin:0 0 12px}
`;
  document.head.appendChild(css);
  const back = document.createElement("div");
  back.className = "vaback"; back.id = "lgSheet"; back.hidden = true;
  back.innerHTML = `<div class="vasheet stsheet" role="dialog" aria-modal="true" aria-labelledby="lgTitle"><div class="sthead"><h2 class="display" id="lgTitle"></h2><button class="ghost" id="lgClose"></button></div><div id="lgBody"></div></div>`;
  document.body.appendChild(back);
  back.addEventListener("click", e => { if(e.target === back || e.target.id === "lgClose" || e.target.closest("[data-lgok]")) back.hidden = true; });
  back.addEventListener("click", e => {
    const g = e.target.closest("[data-goal]"); if(!g) return;
    const p = lgP(); p.goal = +g.dataset.goal; saveProfile(); back.hidden = true; renderDaily();
    try{ Sound.select(); }catch(e){}
  });
})();

function lgCard(){
  const el = $("dailyCard"); if(!el) return;
  const p = lgRoll(), st = liveStreak(), pct = Math.min(1, p.dxp / p.goal), C = 2 * Math.PI * 22;
  const today = profile.last === profile.today;
  el.classList.add("lgcard");
  el.innerHTML = `<div class="lgrow">
    <button class="lgcell" id="lgGoalBtn" type="button" aria-label="${esc(t("lg_goal"))}: ${esc(t("lg_goalXp", {x:p.dxp, g:p.goal}))}">
      <span class="lgring${pct >= 1 ? " done" : ""}"><svg viewBox="0 0 50 50" aria-hidden="true"><circle class="bg" cx="25" cy="25" r="22"/><circle class="fg" cx="25" cy="25" r="22" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct)).toFixed(1)}"/></svg><span>${pct >= 1 ? "✓" : Math.min(p.dxp, 999)}</span></span>
      <small>${esc(t("lg_goalXp", {x:Math.min(p.dxp, 9999), g:p.goal}))}</small></button>
    <div class="lgcell" title="${esc(t("lg_freeze", {n:p.freeze}))}"><span class="lgfire${today ? "" : " off"}" aria-hidden="true">🔥</span> <b>${st}</b><small>${esc(t("lg_streak"))}</small>${p.freeze ? `<span class="lgfrz">❄️×${p.freeze}</span>` : ""}</div>
    <button class="lgcell" id="lgBtn" type="button"><span class="lgtier" aria-hidden="true">${LG_ICO[p.tier]}</span><b>${esc(t("lg_rank", {n:lgRank(p)}))}</b><small>${esc(t("lg_league", {t:t("lgt_" + p.tier)}))}</small></button>
    <div class="lgcell"><span class="lgtier" aria-hidden="true">⭐</span><b>${profile.xp >= 1e4 ? Math.round(profile.xp / 1000) + "k" : profile.xp.toLocaleString("en-US")}</b><small>${esc(t("lg_total"))}</small></div>
  </div>`;
  $("lgGoalBtn").onclick = () => lgOpen("goal");
  $("lgBtn").onclick = () => lgOpen("league");
  // things to say once: a freeze was used, or last week's result
  if(p.note === "freeze"){ p.note = ""; saveProfile(); setTimeout(() => { try{ toast(t("lg_freezeUsed", {n:liveStreak()}), "badge"); }catch(e){} }, 600); }
  if(p.res && !lgTP() && $("lgSheet").hidden && !window.__PGM_TEST) setTimeout(() => { if(p.res && $("menu") && !$("menu").hidden) lgOpen("result"); }, 900);
}
renderDaily = wrap("renderDaily", "league", renderDaily, orig => function(){ orig(); try{ lgCard(); }catch(e){} });

function lgOpen(view){
  const p = lgRoll(), sh = $("lgSheet"), body = $("lgBody");
  $("lgClose").textContent = "✕ " + t("lg_close");
  if(view === "goal"){
    $("lgTitle").textContent = t("lg_pick");
    body.innerHTML = `<p class="note">${esc(t("lg_pickSub"))}</p><div class="lggoals">` + LG_GOALS.map(g =>
      `<button type="button" data-goal="${g}" aria-pressed="${p.goal === g}"><span>${esc(t("lg_g" + g))}</span><small>${esc(t("lg_perDay", {x:g}))}</small></button>`).join("") + `</div>`;
  }
  else if(view === "result" && p.res){
    const r = p.res, key = r.to > r.from ? "lg_resUp" : r.to < r.from ? "lg_resDown" : "lg_resStay";
    $("lgTitle").textContent = t("lg_resTitle");
    body.innerHTML = `<div class="lgres"><span class="lgtier" aria-hidden="true">${LG_ICO[r.to]}</span><p>${esc(t(key, {n:r.rank, t:t("lgt_" + r.to)}))}</p><button class="primary" data-lgok="1">${esc(t("lg_ok"))}</button></div>`;
    if(r.to > r.from) setTimeout(() => { try{ Sound.stageClear(); confetti(160); }catch(e){} }, 200);
    p.res = null; saveProfile();
  }
  else {
    const prog = lgProg(), rows = lgTable(p, prog), left = Math.max(1, 7 - Math.floor(prog * 7));
    $("lgTitle").textContent = t("lg_title", {t:t("lgt_" + p.tier)});
    let html = `<div class="lghead"><span class="lgtier" aria-hidden="true">${LG_ICO[p.tier]}</span><div><b>${esc(left === 1 ? t("lg_left1") : t("lg_left", {d:left}))}</b><small>${esc(p.tier < 5 ? t("lg_up") : t("lg_top"))}${p.tier > 0 ? " · " + esc(t("lg_down")) : ""}</small></div></div><p class="note">${esc(t("lg_how"))}</p><ol class="lgtable">`;
    rows.forEach((x, i) => {
      const n = i + 1, up = n <= LG_MOVE && p.tier < 5, dn = n > LG_SIZE - LG_MOVE && p.tier > 0;
      if(n === LG_SIZE - LG_MOVE + 1 && p.tier > 0) html += `</ol><p class="lgzone dn">▼ ${esc(t("lg_down"))}</p><ol class="lgtable" start="${n}">`;
      html += `<li class="${x.me ? "me" : ""}${up ? " up" : ""}${dn ? " dn" : ""}"><span class="rk">${n}</span><span class="av" aria-hidden="true">${x.av}</span><span class="nm">${esc(x.n)}</span><span class="xp">${esc(t("lg_xp", {x:x.xp}))}</span></li>`;
      if(n === LG_MOVE && p.tier < 5) html += `</ol><p class="lgzone">▲ ${esc(t("lg_up"))}</p><ol class="lgtable" start="${n + 1}">`;
    });
    body.innerHTML = html + `</ol>`;
  }
  sh.hidden = false;
  try{ Sound.unlock(); Sound.tap(); }catch(e){}
  const me = body.querySelector("li.me"); if(me && me.scrollIntoView) setTimeout(() => me.scrollIntoView({block:"center"}), 30);
}
if(window.__PGM_TEST) window.__league = {lgP, lgRoll, lgRank, lgTable, lgOpen, lgWeek, lgProg, LG_GOALS, ev:s => eval(s)};
