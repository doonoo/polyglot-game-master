/* ===================== Fun (2.21): coins, Leo's closet, worlds, the daily chest, streak fire =====================
   Coins 🪙: 1 per right answer, 10 per chapter cleared, 25 per player level, 30–90 from the daily chest
   (+100 to start). Spend them in Leo's Den (tap the level card in the menu):
   - Closet: hats and face gear for Leo. lionSVG is wrapped, so every Leo in the app (menu, answer stamps,
     banners, end screen) wears them; a hat replaces the crown.
   - Worlds: animated backgrounds for the whole app (CSS only, still under the Animations switch /
     reduced motion); menu sections get a frosted panel so text stays readable on any world.
   The question card catches fire on a streak of 3 (blazing from 6). Nothing in two-player games.
   profile.fun = {coins, own:{id:1}, hat, face, theme, daily, init}; the run's coins are S.funC. */
Object.assign(I18N.en, {
  fnDen:"Leo's Den", fnCloset:"Closet", fnWorlds:"Worlds", fnStickers:"Stickers", fnBuy:"Buy", fnWear:"Wear", fnOn:"On ✓", fnOff:"Take off", fnUse:"Use", fnInUse:"In use ✓",
  fnNeed:"Need {n} more 🪙", fnGot:"New! {name}", fnCoins:"{n} coins", fnRun:"coins this run",
  fnChest:"Daily chest", fnChestGo:"Tap to open!", fnChestDone:"Next chest tomorrow", fnChestGot:"+{n} 🪙",
  fnDenNote:"Earn 🪙 with right answers, chapters, level-ups and the daily chest.",
  fnClassic:"Classic", fnSpace:"Space", fnOcean:"Ocean", fnJungle:"Jungle", fnCandy:"Candy Land", fnArcade:"Neon Arcade", fnSnow:"Snow Day",
  fnParty:"Party hat", fnCap:"Cap", fnTop:"Top hat", fnCowboy:"Cowboy hat", fnPirate:"Pirate hat", fnChef:"Chef hat", fnViking:"Viking helmet", fnFlowers:"Flower crown", fnPhones:"Headphones", fnAstro:"Space helmet", fnRoyal:"Royal crown",
  fnShades:"Cool shades", fnStars:"Star glasses", fnHearts:"Heart glasses", fnStache:"Mustache", fnBow:"Bow tie",
  fnFire:"ON FIRE!", fnBlaze:"BLAZING!"
});
Object.assign(I18N.es, {
  fnDen:"La guarida de Leo", fnCloset:"Armario", fnWorlds:"Mundos", fnStickers:"Pegatinas", fnBuy:"Comprar", fnWear:"Ponérselo", fnOn:"Puesto ✓", fnOff:"Quitar", fnUse:"Usar", fnInUse:"En uso ✓",
  fnNeed:"Faltan {n} 🪙", fnGot:"¡Nuevo! {name}", fnCoins:"{n} monedas", fnRun:"monedas en esta partida",
  fnChest:"Cofre diario", fnChestGo:"¡Toca para abrir!", fnChestDone:"Otro cofre mañana", fnChestGot:"+{n} 🪙",
  fnDenNote:"Gana 🪙 con aciertos, capítulos, subidas de nivel y el cofre diario.",
  fnClassic:"Clásico", fnSpace:"Espacio", fnOcean:"Océano", fnJungle:"Selva", fnCandy:"Mundo dulce", fnArcade:"Arcade neón", fnSnow:"Día de nieve",
  fnParty:"Gorro de fiesta", fnCap:"Gorra", fnTop:"Chistera", fnCowboy:"Sombrero vaquero", fnPirate:"Sombrero pirata", fnChef:"Gorro de chef", fnViking:"Casco vikingo", fnFlowers:"Corona de flores", fnPhones:"Auriculares", fnAstro:"Casco espacial", fnRoyal:"Corona real",
  fnShades:"Gafas de sol", fnStars:"Gafas de estrella", fnHearts:"Gafas de corazón", fnStache:"Bigote", fnBow:"Pajarita",
  fnFire:"¡EN LLAMAS!", fnBlaze:"¡IMPARABLE!"
});

/* ---------- Leo's gear: SVG drawn over lionSVG's 200×200 head ---------- */
const FN_HATS = {
  party:{p:60, n:"fnParty", svg:`<path d="M76 62 L102 4 L126 60Z" fill="#FF5C8A" stroke="#7A2E4E" stroke-width="3" stroke-linejoin="round"/><path d="M90 32 L114 34 M83 47 L120 48" stroke="#FFE07A" stroke-width="6"/><circle cx="102" cy="6" r="8" fill="#FFE07A" stroke="#7A2E4E" stroke-width="3"/>`},
  cap:{p:80, n:"fnCap", svg:`<path d="M60 64 Q62 22 100 20 Q138 22 140 64Z" fill="#E5384F" stroke="#7A1027" stroke-width="3"/><path d="M118 58 Q158 52 176 66 Q150 74 118 66Z" fill="#B3122E" stroke="#7A1027" stroke-width="3"/><circle cx="100" cy="20" r="6" fill="#B3122E"/><path d="M100 22 L100 60" stroke="#B3122E" stroke-width="3"/>`},
  top:{p:120, n:"fnTop", svg:`<ellipse cx="100" cy="60" rx="50" ry="9" fill="#1C1A33"/><rect x="70" y="6" width="60" height="54" rx="6" fill="#1C1A33"/><rect x="70" y="42" width="60" height="10" fill="#E5384F"/><rect x="76" y="10" width="8" height="30" rx="4" fill="#fff" opacity=".18"/>`},
  cowboy:{p:140, n:"fnCowboy", svg:`<path d="M30 56 Q100 80 170 56 Q160 74 100 76 Q40 74 30 56Z" fill="#8B5A2B" stroke="#5A3517" stroke-width="3"/><path d="M66 62 Q66 20 100 26 Q134 20 134 62Z" fill="#A86B35" stroke="#5A3517" stroke-width="3"/><path d="M68 52 Q100 60 132 52" stroke="#5A3517" stroke-width="6" fill="none"/><path d="M100 50 l3 5 5 1 -4 3 1 5 -5-3 -5 3 1-5 -4-3 5-1Z" fill="#FFE07A"/>`},
  pirate:{p:160, n:"fnPirate", svg:`<path d="M40 62 Q100 34 160 62 Q150 14 100 14 Q50 14 40 62Z" fill="#1C1A33" stroke="#000" stroke-width="2"/><path d="M40 62 Q100 44 160 62" stroke="#FFE07A" stroke-width="4" fill="none"/><circle cx="100" cy="34" r="9" fill="#fff"/><circle cx="96.5" cy="33" r="2.2"/><circle cx="103.5" cy="33" r="2.2"/><path d="M88 46 L112 40 M88 40 L112 46" stroke="#fff" stroke-width="3"/>`},
  chef:{p:100, n:"fnChef", svg:`<rect x="70" y="40" width="60" height="22" rx="4" fill="#fff" stroke="#C9C3E6" stroke-width="3"/><g fill="#fff" stroke="#C9C3E6" stroke-width="3"><circle cx="78" cy="30" r="16"/><circle cx="122" cy="30" r="16"/><circle cx="100" cy="20" r="20"/></g><rect x="72" y="38" width="56" height="8" fill="#fff"/>`},
  viking:{p:200, n:"fnViking", svg:`<path d="M62 62 Q62 52 44 30 Q38 52 54 66Z M138 62 Q138 52 156 30 Q162 52 146 66Z" fill="#FFF4D6" stroke="#B8A98A" stroke-width="3"/><path d="M58 64 Q60 18 100 16 Q140 18 142 64Z" fill="#A9B4C2" stroke="#5F6B7A" stroke-width="3"/><path d="M58 64 L142 64" stroke="#8B5A2B" stroke-width="8"/><path d="M100 18 L100 62" stroke="#5F6B7A" stroke-width="5"/>`},
  flowers:{p:90, n:"fnFlowers", svg:`<path d="M52 62 Q100 36 148 62" stroke="#3FA34D" stroke-width="5" fill="none"/>${[[56,58,"#FF5C8A"],[76,47,"#FFE07A"],[100,42,"#7C5CFF"],[124,47,"#FF8E6E"],[144,58,"#2BB7D4"]].map(([x,y,c]) => `<g transform="translate(${x} ${y})"><circle r="6" cx="0" cy="-7" fill="${c}"/><circle r="6" cx="7" cy="0" fill="${c}"/><circle r="6" cx="0" cy="7" fill="${c}"/><circle r="6" cx="-7" cy="0" fill="${c}"/><circle r="4.5" fill="#FFF4D6"/></g>`).join("")}`},
  phones:{p:180, n:"fnPhones", svg:`<path d="M38 104 Q38 22 100 22 Q162 22 162 104" stroke="#2D1B69" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="24" y="88" width="26" height="44" rx="12" fill="#2BB7D4" stroke="#2D1B69" stroke-width="4"/><rect x="150" y="88" width="26" height="44" rx="12" fill="#2BB7D4" stroke="#2D1B69" stroke-width="4"/>`},
  astro:{p:400, n:"fnAstro", svg:`<circle cx="100" cy="108" r="90" fill="#BFE6FF" fill-opacity=".22" stroke="#E8EEF7" stroke-width="9"/><path d="M38 64 Q60 32 96 26" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/><rect x="58" y="186" width="84" height="14" rx="6" fill="#E8EEF7"/>`},
  royal:{p:500, n:"fnRoyal", svg:`<path d="M58 62 L52 18 L76 40 L100 8 L124 40 L148 18 L142 62Z" fill="#FFD45C" stroke="#C98A00" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="54" width="84" height="12" rx="4" fill="#F2B01E" stroke="#C98A00" stroke-width="3"/><circle cx="100" cy="36" r="6" fill="#E5384F"/><circle cx="74" cy="46" r="4.5" fill="#2BB7D4"/><circle cx="126" cy="46" r="4.5" fill="#4FD195"/>`}
};
const FN_FACES = {
  shades:{p:80, n:"fnShades", svg:`<rect x="60" y="88" width="36" height="24" rx="9" fill="#1C1A33"/><rect x="104" y="88" width="36" height="24" rx="9" fill="#1C1A33"/><path d="M96 96 L104 96 M60 94 L46 90 M140 94 L154 90" stroke="#1C1A33" stroke-width="5"/><path d="M66 94 L76 94 M110 94 L120 94" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`},
  stars:{p:120, n:"fnStars", svg:`${[79,121].map(x => `<path d="M${x} 82 l6 11 12 2 -9 8 2 12 -11-6 -11 6 2-12 -9-8 12-2Z" fill="#FF5C8A" stroke="#7A2E4E" stroke-width="3" stroke-linejoin="round"/>`).join("")}<path d="M94 99 L106 99" stroke="#7A2E4E" stroke-width="4"/>`},
  hearts:{p:120, n:"fnHearts", svg:`${[79,121].map(x => `<path d="M${x} 114 C${x - 22} 100 ${x - 16} 82 ${x} 92 C${x + 16} 82 ${x + 22} 100 ${x} 114Z" fill="#E5384F" stroke="#7A1027" stroke-width="3"/>`).join("")}<path d="M94 98 L106 98" stroke="#7A1027" stroke-width="4"/>`},
  stache:{p:70, n:"fnStache", svg:`<path d="M100 128 Q86 120 74 130 Q66 138 58 132 Q66 146 84 138 Q94 134 100 132 Q106 134 116 138 Q134 146 142 132 Q134 138 126 130 Q114 120 100 128Z" fill="#5A3517"/>`},
  bow:{p:60, n:"fnBow", svg:`<path d="M100 178 L72 164 L72 192Z M100 178 L128 164 L128 192Z" fill="#E5384F" stroke="#7A1027" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="178" r="7" fill="#B3122E"/>`}
};
const FN_WORLDS = {
  space:{p:150, n:"fnSpace", ico:"🚀"}, ocean:{p:150, n:"fnOcean", ico:"🐠"}, jungle:{p:150, n:"fnJungle", ico:"🌴"},
  candy:{p:200, n:"fnCandy", ico:"🍭"}, snow:{p:200, n:"fnSnow", ico:"⛄"}, arcade:{p:300, n:"fnArcade", ico:"🕹️"}
};

profile.fun = {coins:0, own:{}, hat:"", face:"", theme:"", daily:"", init:false};
const fnTP = () => typeof TP !== "undefined" && TP.on;
function fnP(){
  const f = profile.fun;
  f.own = f.own && typeof f.own === "object" ? f.own : {};
  f.coins = Math.max(0, +f.coins || 0);
  if(!f.init){ f.init = true; f.coins += 100; saveProfile(); }
  if(f.own["hat:wizard"]){ delete f.own["hat:wizard"]; f.coins += 150; if(f.hat === "wizard") f.hat = ""; saveProfile(); }   // 2.22: the wizard hat was taken out; refunded
  if(f.hat && !FN_HATS[f.hat]) f.hat = "";   // enough for a first hat right away
  return f;
}
/* coins: called from levelup.js (right answers, chapters, level-ups) */
function funAdd(n, st){
  if(!(n > 0) || fnTP()) return;
  fnP().coins += n;
  if(st) st.funC = (st.funC || 0) + n;
  saveProfile();
}

/* every Leo wears the gear (the crown comes off under a hat) */
lionSVG = wrap("lionSVG", "fun", lionSVG, orig => function(mood, o){
  const f = profile.fun || {}, hat = FN_HATS[f.hat], face = FN_FACES[f.face];
  if(!hat && !face || (o && o.plain)) return orig(mood, o);
  const s = orig(mood, Object.assign({}, o || {}, hat ? {crown:false} : {}));
  const add = (face ? `<g class="fn-face">${face.svg}</g>` : "") + (hat ? `<g class="fn-hat">${hat.svg}</g>` : "");
  return s.replace(/<\/svg>\s*$/, add + "</svg>");
});

/* ---------- worlds: an animated layer behind everything ---------- */
const FN_PARTS = {
  space:{n:26, html:i => i % 7 ? `<i class="st" style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 100}%;--d:${2 + i % 4}s;--s:${2 + i % 3}px"></i>` : `<b style="--x:${(i * 29) % 90}%;--d:${30 + i}s;--dl:-${i * 3}s">${["🪐", "☄️", "🛸", "🌟"][i % 4]}</b>`},
  ocean:{n:20, html:i => i % 5 ? `<i class="bub" style="--x:${(i * 41) % 100}%;--d:${8 + i % 7}s;--dl:-${i * 1.3}s;--s:${8 + (i * 7) % 18}px"></i>` : `<b class="swim" style="--y:${15 + (i * 17) % 70}%;--d:${22 + i}s;--dl:-${i * 2}s">${["🐠", "🐟", "🐡", "🐢"][i % 4]}</b>`},
  jungle:{n:16, html:i => `<b class="fall" style="--x:${(i * 43) % 100}%;--d:${10 + i % 8}s;--dl:-${i * 1.7}s">${["🍃", "🌿", "🦋", "🍃"][i % 4]}</b>`},
  candy:{n:18, html:i => `<b class="fall" style="--x:${(i * 47) % 100}%;--d:${12 + i % 9}s;--dl:-${i * 1.5}s">${["🍬", "🍭", "🧁", "🍩", "⭐"][i % 5]}</b>`},
  snow:{n:30, html:i => `<i class="flake" style="--x:${(i * 31) % 100}%;--d:${7 + i % 8}s;--dl:-${i * 0.9}s;--s:${4 + i % 6}px"></i>`},
  arcade:{n:14, html:i => `<i class="px" style="--x:${(i * 53) % 100}%;--y:${(i * 37) % 60}%;--d:${1 + i % 3}s;--c:${["#FF2E7E", "#2BF0FF", "#FFE066", "#7CFF5B"][i % 4]}"></i>`}
};
function fnApplyWorld(){
  const th = (profile.fun && FN_WORLDS[profile.fun.theme]) ? profile.fun.theme : "";
  for(const k of Object.keys(FN_WORLDS)) document.body.classList.toggle("th-" + k, k === th);
  document.body.classList.toggle("fnworld", !!th);
  let bg = $("fnBg");
  if(!th){ if(bg) bg.remove(); return; }
  if(!bg){ bg = document.createElement("div"); bg.id = "fnBg"; bg.setAttribute("aria-hidden", "true"); document.body.prepend(bg); }
  if(bg.dataset.th !== th){ const P = FN_PARTS[th]; bg.dataset.th = th; bg.className = "fnbg " + th; bg.innerHTML = Array.from({length:P.n}, (_, i) => P.html(i)).join(""); }
}

/* ---------- the daily chest ---------- */
const fnToday = () => (typeof dayStr === "function" ? dayStr(new Date()) : new Date().toDateString());
const fnChestReady = () => !fnTP() && fnP().daily !== fnToday();
function fnOpenChest(){
  if(!fnChestReady()) return;
  const f = fnP(), r = Math.random(), n = r < 0.55 ? 30 + Math.floor(Math.random() * 21) : r < 0.9 ? 50 + Math.floor(Math.random() * 21) : 90;
  f.daily = fnToday(); f.coins += n;
  let stk = null;
  if(Math.random() < 0.35 && typeof luGive === "function"){ stk = luGive(Math.random() < 0.15 ? 2 : 0); }
  saveProfile();
  let ov = $("fnChestOv");
  if(!ov){ ov = document.createElement("div"); ov.id = "fnChestOv"; ov.className = "fnchestov"; document.body.appendChild(ov); ov.addEventListener("click", () => { ov.hidden = true; }); }
  ov.innerHTML = `<div class="fc-in"><div class="fc-box">🎁</div><b class="fc-got">${esc(t("fnChestGot", {n}))}</b>${stk ? `<span class="fc-stk">${stk.e}</span>` : ""}</div>`;
  ov.hidden = false; ov.classList.remove("go"); void ov.offsetWidth; ov.classList.add("go");
  try{ Sound.loot(); setTimeout(() => Sound.unlocked(), 600); }catch(e){}
  setTimeout(() => confetti(160), 650);
  setTimeout(() => { ov.hidden = true; }, window.__PGM_TEST ? 0 : 2600);
  fnMenu();
}

/* ---------- menu: coins on the level card, the chest button ---------- */
function fnMenu(){
  const card = $("luCard"); if(!card) return;
  fnApplyWorld();
  // the big Leo in the menu header was drawn at start-up: dress him again
  const hero = $("leoHero"), hs = hero && hero.querySelector("svg"), gear = (profile.fun.hat || "") + "|" + (profile.fun.face || "");
  if(hs && hero.dataset.gear !== gear){ hero.dataset.gear = gear; hs.outerHTML = lionSVG("happy"); }
  const f = fnP();
  let row = card.querySelector(".fn-coins");
  if(!row){ row = document.createElement("small"); row.className = "fn-coins"; card.querySelector(".lc-main").appendChild(row); }
  row.textContent = "🪙 " + f.coins.toLocaleString("en-US") + " · 🎩 " + t("fnDen") + " ›";
  let ch = $("fnChest");
  if(!ch){
    ch = document.createElement("button"); ch.id = "fnChest"; ch.type = "button"; ch.className = "fnchest";
    card.after(ch);
    ch.addEventListener("click", () => { try{ Sound.unlock(); }catch(e){} fnOpenChest(); });
  }
  const ready = fnChestReady();
  ch.classList.toggle("ready", ready); ch.disabled = !ready;
  ch.innerHTML = `<span class="fcb-ico" aria-hidden="true">${ready ? "🎁" : "✅"}</span><span><b>${esc(t("fnChest"))}</b><small>${esc(ready ? t("fnChestGo") : t("fnChestDone"))}</small></span>`;
}

/* ---------- Leo's Den: closet, worlds, stickers ---------- */
let fnTab = "closet";
function funShop(tab){
  if(tab) fnTab = tab;
  let ov = $("fnShop");
  if(!ov){
    ov = document.createElement("div"); ov.id = "fnShop"; ov.className = "lubook fnshop"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    document.body.appendChild(ov);
    ov.addEventListener("click", e => {
      if(e.target === ov || e.target.closest("[data-fnclose]")){ ov.hidden = true; try{ Sound.tap(); }catch(err){} fnMenu(); if(typeof luMenu === "function") luMenu(); return; }
      const tb = e.target.closest("[data-fntab]");
      if(tb){ if(tb.dataset.fntab === "stickers"){ ov.hidden = true; luBook(); return; } fnTab = tb.dataset.fntab; try{ Sound.tap(); }catch(err){} funShop(); return; }
      const it = e.target.closest("[data-fnitem]"); if(it) fnAct(it.dataset.fnkind, it.dataset.fnitem);
    });
  }
  const f = fnP(), leo = typeof lionSVG === "function" ? lionSVG("cheer") : "🦁";
  const card = (kind, id, it, label, ico) => {
    const own = !!f.own[kind + ":" + id] || it.p === 0, on = kind === "hat" ? f.hat === id : kind === "face" ? f.face === id : f.theme === id;
    const btn = on ? (kind === "world" ? t("fnInUse") : t("fnOn")) : own ? (kind === "world" ? t("fnUse") : t("fnWear")) : f.coins >= it.p ? `${t("fnBuy")} · 🪙${it.p}` : t("fnNeed", {n:it.p - f.coins});
    const pic = kind === "world" ? `<span class="fs-world th-prev-${id || "classic"}">${ico}</span>` : `<span class="fs-pic">${fnPreview(kind, id)}</span>`;
    return `<button type="button" class="fs-it${on ? " on" : ""}${!own && f.coins < it.p ? " poor" : ""}" data-fnkind="${kind}" data-fnitem="${id}">${pic}<b>${esc(label)}</b><small>${esc(btn)}</small></button>`;
  };
  let body;
  if(fnTab === "worlds") body = `<div class="fs-grid">${card("world", "", {p:0}, t("fnClassic"), "🦁")}${Object.entries(FN_WORLDS).map(([id, w]) => card("world", id, w, t(w.n), w.ico)).join("")}</div>`;
  else if(fnTab === "monsters"){
    const got = (profile.lu && profile.lu.mon) || {}, all = LU_MONS.map(m => [m, false]).concat(LU_BOSSES.map(m => [m, true]));
    const n = all.filter(([m]) => got[m[0]]).length;
    body = `<p class="note">${esc(t("luMonNote"))} <b>${n} / ${all.length}</b></p><div class="lb-grid fs-mons">` + all.map(([m, boss]) => { const c = got[m[0]] || 0; return `<span class="lb-s ${boss ? "r3" : "r0"}${c ? "" : " no"}" title="${c ? esc(m[1]) : "?"}">${c ? m[0] : "❔"}${c ? `<small>${c > 1 ? "×" + c : ""}</small><em>${esc(m[1])}</em>` : ""}</span>`; }).join("") + `</div>`;
  }
  else body = `<div class="fs-grid">${Object.entries(FN_HATS).map(([id, h]) => card("hat", id, h, t(h.n))).join("")}${Object.entries(FN_FACES).map(([id, h]) => card("face", id, h, t(h.n))).join("")}</div>`;
  ov.innerHTML = `<div class="lb-in"><div class="lb-head"><b>🎩 ${esc(t("fnDen"))}</b><span class="fs-coins">🪙 ${f.coins.toLocaleString("en-US")}</span><button class="ghost" data-fnclose>✕ <span>${esc(t("luClose"))}</span></button></div>` +
    `<div class="fs-hero">${leo}</div><p class="note">${esc(t("fnDenNote"))}</p>` +
    `<div class="fs-tabs" role="tablist">${[["closet", "🎩", t("fnCloset")], ["worlds", "🌍", t("fnWorlds")], ["monsters", "👾", t("luMonBook")], ["stickers", "🎴", t("fnStickers")]].map(([k, i, l]) => `<button type="button" role="tab" aria-selected="${fnTab === k}" data-fntab="${k}">${i} ${esc(l)}</button>`).join("")}</div>${body}</div>`;
  ov.hidden = false;
}
function fnPreview(kind, id){
  const f = profile.fun, keep = {hat:f.hat, face:f.face};
  if(kind === "hat"){ f.hat = id; f.face = ""; } else { f.face = id; f.hat = ""; }
  try{ return lionSVG("happy"); } finally { f.hat = keep.hat; f.face = keep.face; }
}
function fnAct(kind, id){
  const f = fnP(), list = kind === "hat" ? FN_HATS : kind === "face" ? FN_FACES : FN_WORLDS, it = id ? list[id] : {p:0, n:"fnClassic"};
  if(!it) return;
  const key = kind + ":" + id, slot = kind === "world" ? "theme" : kind;
  if(!f.own[key] && it.p > 0){
    if(f.coins < it.p){ try{ Sound.wrong(); }catch(e){} return; }
    f.coins -= it.p; f.own[key] = 1; f[slot] = id;
    try{ Sound.unlocked(); }catch(e){} confetti(120);
    toast("✨ " + t("fnGot", {name:t(it.n)}), "loot");
  } else {
    f[slot] = f[slot] === id && kind !== "world" ? "" : id;
    try{ Sound.select ? Sound.select() : Sound.tap(); }catch(e){}
  }
  saveProfile(); fnApplyWorld(); funShop();
  if(typeof luMenu === "function") luMenu();
}

/* ---------- streak fire on the question card ---------- */
let fnFireWas = 0;
renderExtras = wrap("renderExtras", "fun", renderExtras, orig => function(fresh){
  orig(fresh);
  try{
    fnApplyWorld();
    const c = $("challengeCard"), s = S && S.status === "playing" ? S.stats.streak : 0;
    const lvl = s >= 6 ? 2 : s >= 3 ? 1 : 0;
    c.classList.toggle("fn-fire", lvl === 1); c.classList.toggle("fn-blaze", lvl === 2);
    if(fresh && lvl > fnFireWas && typeof luBanner === "function") luBanner(`<span class="lb-big">🔥</span><span class="lb-t"><b>${esc(t(lvl === 2 ? "fnBlaze" : "fnFire"))}</b></span>`, "fire", 1100);
    fnFireWas = lvl;
  }catch(e){}
});

(() => {
  const css = document.createElement("style");
  css.textContent = `
/* main-game tap options pop in one after another (2.23, kept when Picture Party was removed in 2.26) */
@keyframes fnOptIn{from{transform:scale(.4);opacity:0}}
body:not(.noanim) #tiles.mc .tile{animation:fnOptIn .35s cubic-bezier(.3,1.6,.5,1) backwards}
body:not(.noanim) #tiles.mc .tile:nth-child(2){animation-delay:.06s}
body:not(.noanim) #tiles.mc .tile:nth-child(3){animation-delay:.12s}
body:not(.noanim) #tiles.mc .tile:nth-child(4){animation-delay:.18s}
#tiles.mc .tile:active{transform:scale(.96)}
.luban.fire{background:linear-gradient(135deg,#FF9F1C,#E5384F)}
.lucard .fn-coins{color:#FFE066;font-weight:800;opacity:1}
.fnchest{display:flex;align-items:center;gap:12px;width:100%;margin:-4px 0 14px;padding:8px 14px;border:3px dashed var(--line);border-radius:16px;background:var(--card);color:var(--muted);text-align:left;font:inherit}
.fnchest b{display:block;color:var(--ink)}
.fnchest small{font-weight:700}
.fnchest .fcb-ico{font-size:1.8rem;line-height:1}
.fnchest.ready{border:3px solid #F2B01E;background:linear-gradient(135deg,#FFF4D6,#FFE07A);color:#7A4A00;cursor:pointer;box-shadow:0 0 0 0 rgba(242,176,30,.6);animation:fnPulse 1.6s ease-out infinite}
.fnchest.ready b{color:#3B2200}
.fnchest.ready .fcb-ico{animation:fnWiggle 1.2s ease-in-out infinite}
@keyframes fnPulse{0%{box-shadow:0 0 0 0 rgba(242,176,30,.6)}100%{box-shadow:0 0 0 14px rgba(242,176,30,0)}}
@keyframes fnWiggle{0%,60%,100%{transform:none}70%{transform:rotate(-14deg) scale(1.1)}80%{transform:rotate(12deg) scale(1.1)}90%{transform:rotate(-6deg)}}
.fnchestov{position:fixed;inset:0;z-index:85;display:grid;place-items:center;background:rgba(20,18,42,.55)}
.fnchestov[hidden]{display:none}
.fnchestov .fc-in{display:flex;flex-direction:column;align-items:center;gap:8px}
.fnchestov .fc-box{font-size:6rem;line-height:1}
.fnchestov.go .fc-box{animation:fnChestOpen 1s ease-out forwards}
.fnchestov .fc-got{font-family:"Bricolage Grotesque",sans-serif;font-size:2.4rem;color:#FFE066;text-shadow:0 3px 0 #1C1A33;opacity:0}
.fnchestov .fc-stk{font-size:3rem;opacity:0}
.fnchestov.go .fc-got,.fnchestov.go .fc-stk{animation:fnRise .5s .7s ease-out forwards}
@keyframes fnChestOpen{0%{transform:scale(.6)}20%{transform:scale(1) rotate(-10deg)}35%{transform:rotate(10deg)}50%{transform:rotate(-8deg)}62%{transform:scale(1.35)}100%{transform:scale(1.15)}}
@keyframes fnRise{from{opacity:0;transform:translateY(20px) scale(.6)}to{opacity:1;transform:none}}
.fnshop .fs-hero{display:grid;place-items:center}
.fnshop .fs-hero svg{width:120px;height:120px}
.fnshop .fs-coins{font-weight:800;color:var(--gold-deep,#C98A00)}
.fnshop .fs-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 10px}
.fnshop .fs-mons .lb-s{aspect-ratio:auto;padding:6px 2px 4px;display:flex;flex-direction:column;align-items:center}
.fnshop .fs-mons .lb-s em{font-style:normal;font-size:.62rem;font-weight:800;color:var(--muted)}
.fnshop .fs-tabs button{flex:1 1 40%;border:2px solid var(--line);background:var(--bg2);border-radius:999px;padding:6px 8px;font:inherit;font-weight:800;color:var(--ink)}
.fnshop .fs-tabs button[aria-selected=true]{background:var(--violet,#5B4BD6);border-color:var(--violet,#5B4BD6);color:#fff}
.fnshop .fs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(7.2rem,1fr));gap:8px}
.fnshop .fs-it{display:flex;flex-direction:column;align-items:center;gap:2px;border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:8px 6px;font:inherit;text-align:center}
.fnshop .fs-it b{font-size:.85rem;line-height:1.15}
.fnshop .fs-it small{font-size:.75rem;font-weight:800;color:var(--violet,#5B4BD6)}
.fnshop .fs-it.on{border-color:#4FD195;box-shadow:0 0 0 3px rgba(79,209,149,.35)}
.fnshop .fs-it.on small{color:#1F8A5B}
.fnshop .fs-it.poor{opacity:.6}
.fnshop .fs-it.poor small{color:var(--muted)}
.fnshop .fs-pic svg{width:72px;height:72px}
.fnshop .fs-world{display:grid;place-items:center;width:72px;height:72px;border-radius:14px;font-size:2rem}
.th-prev-classic{background:#EEEBFA}.th-prev-space{background:radial-gradient(circle at 30% 30%,#3B2DA8,#0B0A26)}.th-prev-ocean{background:linear-gradient(#5FD3F3,#1565A8)}
.th-prev-jungle{background:linear-gradient(#B8F07A,#2E8B3E)}.th-prev-candy{background:linear-gradient(135deg,#FFC2E2,#C9B6FF)}.th-prev-snow{background:linear-gradient(#EAF6FF,#B9DDF7)}
.th-prev-arcade{background:linear-gradient(#2A0A4A,#FF2E7E)}
#challengeCard.fn-fire{box-shadow:0 0 0 3px #FF9F1C,0 0 22px 4px rgba(255,120,30,.55);animation:fnFire 1.1s ease-in-out infinite alternate}
#challengeCard.fn-blaze{box-shadow:0 0 0 4px #FF4D2E,0 0 34px 8px rgba(255,60,30,.7),0 0 60px 12px rgba(255,200,60,.35);animation:fnBlaze .6s ease-in-out infinite alternate}
@keyframes fnFire{to{box-shadow:0 0 0 3px #FFD23F,0 0 30px 8px rgba(255,170,30,.6)}}
@keyframes fnBlaze{to{box-shadow:0 0 0 4px #FFD23F,0 0 44px 12px rgba(255,90,30,.8),0 0 70px 18px rgba(255,220,80,.45)}}
.fnbg{position:fixed;inset:0;z-index:-2;overflow:hidden;pointer-events:none}
body.fnworld{background-image:none}
body.th-space{background:linear-gradient(180deg,#0B0A26,#2A1F6E 60%,#4B2C8F) fixed}
body.th-ocean{background:linear-gradient(180deg,#7FDBF5,#2B8BD4 55%,#14508E) fixed}
body.th-jungle{background:linear-gradient(180deg,#D7F7A8,#6CC76A 55%,#2E8B3E) fixed}
body.th-candy{background:linear-gradient(160deg,#FFD6EC,#E7D4FF 50%,#C2F0FF) fixed}
body.th-snow{background:linear-gradient(180deg,#F4FAFF,#CFE8FA 60%,#A9D2F2) fixed}
body.th-arcade{background:linear-gradient(180deg,#14002B,#3A0A5E 55%,#7A1260) fixed}
.fnbg.arcade::after{content:"";position:absolute;left:-50%;right:-50%;bottom:0;height:45%;background:repeating-linear-gradient(90deg,rgba(255,46,126,.5) 0 2px,transparent 2px 60px),repeating-linear-gradient(0deg,rgba(43,240,255,.45) 0 2px,transparent 2px 40px);transform:perspective(300px) rotateX(60deg);transform-origin:bottom;animation:fnGrid 2.5s linear infinite}
@keyframes fnGrid{to{background-position:0 0,0 40px}}
.fnbg i,.fnbg b{position:absolute;font-style:normal}
.fnbg .st{left:var(--x);top:var(--y);width:var(--s);height:var(--s);border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;animation:fnTw var(--d) ease-in-out infinite alternate}
@keyframes fnTw{from{opacity:.2}to{opacity:1}}
.fnbg.space b{left:var(--x);top:110%;font-size:2rem;animation:fnUp var(--d) linear infinite;animation-delay:var(--dl)}
.fnbg .bub{left:var(--x);bottom:-30px;width:var(--s);height:var(--s);border-radius:50%;border:2px solid rgba(255,255,255,.7);background:rgba(255,255,255,.15);animation:fnUp var(--d) linear infinite;animation-delay:var(--dl)}
.fnbg .swim{top:var(--y);left:-10%;font-size:1.8rem;animation:fnSwim var(--d) linear infinite;animation-delay:var(--dl)}
.fnbg .fall{left:var(--x);top:-10%;font-size:1.6rem;animation:fnFall var(--d) linear infinite;animation-delay:var(--dl)}
.fnbg .flake{left:var(--x);top:-10px;width:var(--s);height:var(--s);border-radius:50%;background:#fff;box-shadow:0 0 4px rgba(120,170,220,.8);animation:fnFall var(--d) linear infinite;animation-delay:var(--dl)}
.fnbg .px{left:var(--x);top:var(--y);width:6px;height:6px;background:var(--c);box-shadow:0 0 10px var(--c);animation:fnTw var(--d) steps(2) infinite}
@keyframes fnUp{to{transform:translateY(-125vh)}}
@keyframes fnSwim{to{transform:translateX(120vw)}}
@keyframes fnFall{from{transform:translate(0,0) rotate(0)}to{transform:translate(8vw,115vh) rotate(360deg)}}
body.fnworld #menu .group,body.fnworld #menu .topbar,body.fnworld .over,body.fnworld #game .note{background:color-mix(in srgb,var(--card) 90%,transparent);border-radius:18px;padding:10px 12px}
body.fnworld #menu .group{padding:12px 14px}
body.noanim .fnbg *,body.noanim .fnbg::after,body.noanim .fnchest *,body.noanim .fnchest,body.noanim #challengeCard.fn-fire,body.noanim #challengeCard.fn-blaze{animation:none!important}
@media (prefers-reduced-motion: reduce){.fnbg *,.fnbg::after,.fnchest,.fnchest *,.fnchestov *,#challengeCard.fn-fire,#challengeCard.fn-blaze{animation:none!important}}`;
  document.head.appendChild(css);
})();

if(window.__PGM_TEST) window.__fun = {lion:(m, o) => lionSVG(m, o), FN_HATS, FN_FACES, FN_WORLDS, funAdd, funShop, fnAct, fnOpenChest, fnChestReady, fnP};
