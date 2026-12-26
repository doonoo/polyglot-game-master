/* ===================== 3.7: coins and Leo's Shop =====================
   Emmanuel asked for "a in game store for fun to make the game more interactive". Rebuilt from 2.21's Leo's Den
   (fun.js, gone since 2.34) without the daily chest, stickers or streak fire. Play money only: nothing is sold for real,
   nothing here changes grading or lessons, and there are no random boxes.
   Coins 🪙: +1 right answer, +10 for every ⭐ of a round, +20 daily goal, +25 player level; welcome gift 100 + half the lifetime right
   answers (at most 600). None in two-player games. stoSettle() pays stars / goal / levels by comparing with the last
   values it has seen (f.wm), so levelup.js and league.js don't need to know about coins.
   For sale: outfits for Leo (lionSVG is wrapped, so he wears them everywhere), animated worlds, songs (CHIP_SHOP, played
   through jukebox.js), confetti shapes and streak freezes. Tapping an item tries it on at the top of the shop; the button
   there buys, wears or takes it off. One item a day is 30% off (stoDeal, seeded by the date).
   profile.fun = {coins, own:{"hat:cap":1}, hat, face, theme, fx, wm:{s, l, g}, init}. Nothing is kept in the run itself: missions and quizzes record
   answers while a game is paused (test43), so the end screen works its coins out from the run's answers and stars. */
Object.assign(I18N.en, {sto_title:"Leo's Shop", sto_sub:"Spend coins on outfits, worlds and songs", sto_coins:"{n} coins", sto_run:"coins this run", sto_t_wear:"Outfits", sto_t_world:"Worlds", sto_t_song:"Songs", sto_t_extra:"Extras", sto_hi:"Welcome!", sto_try:"Tap anything to try it before you buy.", sto_trying:"Trying it on", sto_songSub:"Playing a preview", sto_deal:"Deal of the day: 30% off", sto_buy:"Buy", sto_need:"{n} more 🪙 needed", sto_got:"✨ New: {name}", sto_owned:"Yours", sto_inUse:"In use", sto_use:"Use", sto_off:"Take off", sto_full:"You hold 2, the most you can keep.", sto_freezeSub:"Saves your streak if you miss a day.", sto_how:"Earn 🪙: right answer +1, every ⭐ +10, daily goal +20, new level +25.", sto_freeze:"Streak freeze", sto_fxStars:"Star confetti", sto_fxHearts:"Heart confetti", sto_fxFlowers:"Flower confetti", sto_fxPaws:"Paw confetti", sto_Space:"Space", sto_Ocean:"Ocean", sto_Jungle:"Jungle", sto_Candy:"Candy Land", sto_Snow:"Snow Day", sto_Arcade:"Neon Arcade", sto_Party:"Party hat", sto_Cap:"Cap", sto_Top:"Top hat", sto_Cowboy:"Cowboy hat", sto_Pirate:"Pirate hat", sto_Chef:"Chef hat", sto_Viking:"Viking helmet", sto_Flowers:"Flower crown", sto_Phones:"Headphones", sto_Astro:"Space helmet", sto_Royal:"Royal crown", sto_Shades:"Cool shades", sto_Stars:"Star glasses", sto_Hearts:"Heart glasses", sto_Stache:"Mustache", sto_Bow:"Bow tie"});
Object.assign(I18N.es, {sto_title:"La tienda de Leo", sto_sub:"Gasta monedas en ropa, mundos y canciones", sto_coins:"{n} monedas", sto_run:"monedas en esta partida", sto_t_wear:"Ropa", sto_t_world:"Mundos", sto_t_song:"Canciones", sto_t_extra:"Extras", sto_hi:"¡Hola!", sto_try:"Toca algo para probarlo antes de comprar.", sto_trying:"Probando", sto_songSub:"Sonando una muestra", sto_deal:"Oferta del día: 30 % menos", sto_buy:"Comprar", sto_need:"Te faltan {n} 🪙", sto_got:"✨ Nuevo: {name}", sto_owned:"Ya es tuyo", sto_inUse:"En uso", sto_use:"Usar", sto_off:"Quitar", sto_full:"Ya tienes 2, el máximo.", sto_freezeSub:"Salva tu racha si fallas un día.", sto_how:"Gana 🪙: acierto +1, cada ⭐ +10, meta diaria +20, nivel nuevo +25.", sto_freeze:"Protector de racha", sto_fxStars:"Confeti de estrellas", sto_fxHearts:"Confeti de corazones", sto_fxFlowers:"Confeti de flores", sto_fxPaws:"Confeti de huellas", sto_Space:"Espacio", sto_Ocean:"Océano", sto_Jungle:"Selva", sto_Candy:"Mundo dulce", sto_Snow:"Día de nieve", sto_Arcade:"Arcade neón", sto_Party:"Gorro de fiesta", sto_Cap:"Gorra", sto_Top:"Chistera", sto_Cowboy:"Sombrero vaquero", sto_Pirate:"Sombrero pirata", sto_Chef:"Gorro de chef", sto_Viking:"Casco vikingo", sto_Flowers:"Corona de flores", sto_Phones:"Auriculares", sto_Astro:"Casco espacial", sto_Royal:"Corona real", sto_Shades:"Gafas de sol", sto_Stars:"Gafas de estrella", sto_Hearts:"Gafas de corazón", sto_Stache:"Bigote", sto_Bow:"Pajarita"});
const STO_HATS = {
  party:{p:60, n:"sto_Party", svg:`<path d="M76 62 L102 4 L126 60Z" fill="#FF5C8A" stroke="#7A2E4E" stroke-width="3" stroke-linejoin="round"/><path d="M90 32 L114 34 M83 47 L120 48" stroke="#FFE07A" stroke-width="6"/><circle cx="102" cy="6" r="8" fill="#FFE07A" stroke="#7A2E4E" stroke-width="3"/>`},
  cap:{p:80, n:"sto_Cap", svg:`<path d="M60 64 Q62 22 100 20 Q138 22 140 64Z" fill="#E5384F" stroke="#7A1027" stroke-width="3"/><path d="M118 58 Q158 52 176 66 Q150 74 118 66Z" fill="#B3122E" stroke="#7A1027" stroke-width="3"/><circle cx="100" cy="20" r="6" fill="#B3122E"/><path d="M100 22 L100 60" stroke="#B3122E" stroke-width="3"/>`},
  top:{p:120, n:"sto_Top", svg:`<ellipse cx="100" cy="60" rx="50" ry="9" fill="#1C1A33"/><rect x="70" y="6" width="60" height="54" rx="6" fill="#1C1A33"/><rect x="70" y="42" width="60" height="10" fill="#E5384F"/><rect x="76" y="10" width="8" height="30" rx="4" fill="#fff" opacity=".18"/>`},
  cowboy:{p:140, n:"sto_Cowboy", svg:`<path d="M30 56 Q100 80 170 56 Q160 74 100 76 Q40 74 30 56Z" fill="#8B5A2B" stroke="#5A3517" stroke-width="3"/><path d="M66 62 Q66 20 100 26 Q134 20 134 62Z" fill="#A86B35" stroke="#5A3517" stroke-width="3"/><path d="M68 52 Q100 60 132 52" stroke="#5A3517" stroke-width="6" fill="none"/><path d="M100 50 l3 5 5 1 -4 3 1 5 -5-3 -5 3 1-5 -4-3 5-1Z" fill="#FFE07A"/>`},
  pirate:{p:160, n:"sto_Pirate", svg:`<path d="M40 62 Q100 34 160 62 Q150 14 100 14 Q50 14 40 62Z" fill="#1C1A33" stroke="#000" stroke-width="2"/><path d="M40 62 Q100 44 160 62" stroke="#FFE07A" stroke-width="4" fill="none"/><circle cx="100" cy="34" r="9" fill="#fff"/><circle cx="96.5" cy="33" r="2.2"/><circle cx="103.5" cy="33" r="2.2"/><path d="M88 46 L112 40 M88 40 L112 46" stroke="#fff" stroke-width="3"/>`},
  chef:{p:100, n:"sto_Chef", svg:`<rect x="70" y="40" width="60" height="22" rx="4" fill="#fff" stroke="#C9C3E6" stroke-width="3"/><g fill="#fff" stroke="#C9C3E6" stroke-width="3"><circle cx="78" cy="30" r="16"/><circle cx="122" cy="30" r="16"/><circle cx="100" cy="20" r="20"/></g><rect x="72" y="38" width="56" height="8" fill="#fff"/>`},
  viking:{p:200, n:"sto_Viking", svg:`<path d="M62 62 Q62 52 44 30 Q38 52 54 66Z M138 62 Q138 52 156 30 Q162 52 146 66Z" fill="#FFF4D6" stroke="#B8A98A" stroke-width="3"/><path d="M58 64 Q60 18 100 16 Q140 18 142 64Z" fill="#A9B4C2" stroke="#5F6B7A" stroke-width="3"/><path d="M58 64 L142 64" stroke="#8B5A2B" stroke-width="8"/><path d="M100 18 L100 62" stroke="#5F6B7A" stroke-width="5"/>`},
  flowers:{p:90, n:"sto_Flowers", svg:`<path d="M52 62 Q100 36 148 62" stroke="#3FA34D" stroke-width="5" fill="none"/>${[[56,58,"#FF5C8A"],[76,47,"#FFE07A"],[100,42,"#7C5CFF"],[124,47,"#FF8E6E"],[144,58,"#2BB7D4"]].map(([x,y,c]) => `<g transform="translate(${x} ${y})"><circle r="6" cx="0" cy="-7" fill="${c}"/><circle r="6" cx="7" cy="0" fill="${c}"/><circle r="6" cx="0" cy="7" fill="${c}"/><circle r="6" cx="-7" cy="0" fill="${c}"/><circle r="4.5" fill="#FFF4D6"/></g>`).join("")}`},
  phones:{p:180, n:"sto_Phones", svg:`<path d="M38 104 Q38 22 100 22 Q162 22 162 104" stroke="#2D1B69" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="24" y="88" width="26" height="44" rx="12" fill="#2BB7D4" stroke="#2D1B69" stroke-width="4"/><rect x="150" y="88" width="26" height="44" rx="12" fill="#2BB7D4" stroke="#2D1B69" stroke-width="4"/>`},
  astro:{p:400, n:"sto_Astro", svg:`<circle cx="100" cy="108" r="90" fill="#BFE6FF" fill-opacity=".22" stroke="#E8EEF7" stroke-width="9"/><path d="M38 64 Q60 32 96 26" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".8"/><rect x="58" y="186" width="84" height="14" rx="6" fill="#E8EEF7"/>`},
  royal:{p:500, n:"sto_Royal", svg:`<path d="M58 62 L52 18 L76 40 L100 8 L124 40 L148 18 L142 62Z" fill="#FFD45C" stroke="#C98A00" stroke-width="4" stroke-linejoin="round"/><rect x="58" y="54" width="84" height="12" rx="4" fill="#F2B01E" stroke="#C98A00" stroke-width="3"/><circle cx="100" cy="36" r="6" fill="#E5384F"/><circle cx="74" cy="46" r="4.5" fill="#2BB7D4"/><circle cx="126" cy="46" r="4.5" fill="#4FD195"/>`}
};
const STO_FACES = {
  shades:{p:80, n:"sto_Shades", svg:`<rect x="60" y="88" width="36" height="24" rx="9" fill="#1C1A33"/><rect x="104" y="88" width="36" height="24" rx="9" fill="#1C1A33"/><path d="M96 96 L104 96 M60 94 L46 90 M140 94 L154 90" stroke="#1C1A33" stroke-width="5"/><path d="M66 94 L76 94 M110 94 L120 94" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`},
  stars:{p:120, n:"sto_Stars", svg:`${[79,121].map(x => `<path d="M${x} 82 l6 11 12 2 -9 8 2 12 -11-6 -11 6 2-12 -9-8 12-2Z" fill="#FF5C8A" stroke="#7A2E4E" stroke-width="3" stroke-linejoin="round"/>`).join("")}<path d="M94 99 L106 99" stroke="#7A2E4E" stroke-width="4"/>`},
  hearts:{p:120, n:"sto_Hearts", svg:`${[79,121].map(x => `<path d="M${x} 114 C${x - 22} 100 ${x - 16} 82 ${x} 92 C${x + 16} 82 ${x + 22} 100 ${x} 114Z" fill="#E5384F" stroke="#7A1027" stroke-width="3"/>`).join("")}<path d="M94 98 L106 98" stroke="#7A1027" stroke-width="4"/>`},
  stache:{p:70, n:"sto_Stache", svg:`<path d="M100 128 Q86 120 74 130 Q66 138 58 132 Q66 146 84 138 Q94 134 100 132 Q106 134 116 138 Q134 146 142 132 Q134 138 126 130 Q114 120 100 128Z" fill="#5A3517"/>`},
  bow:{p:60, n:"sto_Bow", svg:`<path d="M100 178 L72 164 L72 192Z M100 178 L128 164 L128 192Z" fill="#E5384F" stroke="#7A1027" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="178" r="7" fill="#B3122E"/>`}
};
const STO_WORLDS = {
  space:{p:150, n:"sto_Space", ico:"🚀"}, ocean:{p:150, n:"sto_Ocean", ico:"🐠"}, jungle:{p:150, n:"sto_Jungle", ico:"🌴"},
  candy:{p:200, n:"sto_Candy", ico:"🍭"}, snow:{p:200, n:"sto_Snow", ico:"⛄"}, arcade:{p:300, n:"sto_Arcade", ico:"🕹️"}
};
const STO_SONGS = {
  reggae:{p:120, n:"trk_reggae", ico:"🌴"}, hiphop:{p:120, n:"trk_hiphop", ico:"🎤"}, musicbox:{p:120, n:"trk_musicbox", ico:"✨"},
  disco:{p:150, n:"trk_disco", ico:"🪩"}, afrobeat:{p:150, n:"trk_afrobeat", ico:"🪘"}, surf:{p:150, n:"trk_surf", ico:"🏄"}
};
const STO_FX = {
  stars:{p:60, n:"sto_fxStars", ico:"⭐"}, hearts:{p:60, n:"sto_fxHearts", ico:"❤️"}, flowers:{p:80, n:"sto_fxFlowers", ico:"🌸"}, paws:{p:80, n:"sto_fxPaws", ico:"🐾"}
};
const STO_ITEMS = {freeze:{p:150, n:"sto_freeze", ico:"❄️"}};
/* kind → its list and, for things that are worn or used, the profile.fun slot */
const STO_KINDS = {hat:[STO_HATS, "hat"], face:[STO_FACES, "face"], world:[STO_WORLDS, "theme"], song:[STO_SONGS, ""], fx:[STO_FX, "fx"], item:[STO_ITEMS, ""]};
const STO_TABS = [["wear", "🎩", ["hat", "face"]], ["world", "🌍", ["world"]], ["song", "🎵", ["song"]], ["extra", "🎉", ["fx", "item"]]];
const stoItem = (kind, id) => STO_KINDS[kind] && Object.hasOwn(STO_KINDS[kind][0], id) ? STO_KINDS[kind][0][id] : null;

profile.fun = {};
const stoTP = () => typeof TP !== "undefined" && TP.on;
function stoP(){
  const f = profile.fun, was = f.init;
  if(!f.own || typeof f.own !== "object") f.own = {};
  if(!was){ f.init = true; f.coins = 100 + Math.min(500, Math.floor((profile.correct || 0) / 2)); }
  f.coins = Math.max(0, Math.floor(+f.coins) || 0);
  for(const k of ["hat", "face", "theme", "fx"]){
    const kind = k === "theme" ? "world" : k;
    if(f[k] && !(stoItem(kind, f[k]) && f.own[kind + ":" + f[k]])) f[k] = "";
    f[k] = f[k] || "";
  }
  if(!f.wm || typeof f.wm !== "object") f.wm = {s:luP().stars, l:luP().lvl, g:lgP().hit || ""};
  if(!was) saveProfile();
  return f;
}
function stoAdd(n){
  if(!(n > 0) || stoTP()) return;
  stoP().coins += n;
  saveProfile();
}
/* pay for stars, levels and the daily goal reached since the last look */
function stoSettle(){
  if(stoTP()) return;
  const f = stoP(), stars = luP().stars, lvl = luP().lvl, hit = lgP().hit || "";
  let n = Math.max(0, stars - (+f.wm.s || 0)) * 10 + Math.max(0, lvl - (+f.wm.l || 0)) * 25;
  if(hit && hit !== f.wm.g) n += 20;
  if(stars === f.wm.s && lvl === f.wm.l && hit === f.wm.g) return;
  f.wm = {s:stars, l:lvl, g:hit};
  if(n) stoAdd(n); else saveProfile();
}
recordAnswer = wrap("recordAnswer", "store", recordAnswer, orig => function(correct){
  if(!stoTP()) try{ stoSettle(); }catch(e){}      // first look: the welcome gift must not count this answer
  const r = orig.apply(this, arguments);
  if(correct && !stoTP()) stoAdd(1);
  return r;
});

/* ---------- today's deal ---------- */
const STO_ALL = Object.entries(STO_KINDS).flatMap(([kind, [list]]) => Object.keys(list).map(id => [kind, id])).filter(x => x[0] !== "item");
const stoOwn = (kind, id) => !id || !!stoP().own[kind + ":" + id];
/* the day picks a place in a shuffled list; the first item from there that isn't owned is the deal. It stays the deal after it's bought. */
function stoDeal(){
  const f = stoP(), day = lgDay();
  if(f.deal && f.deal.d === day && stoItem(...String(f.deal.k).split(":"))) return f.deal.k;
  const r = lgRng(lgHash("deal|" + day)), list = STO_ALL.filter(([k, id]) => !stoOwn(k, id));
  if(!list.length) return "";
  f.deal = {d:day, k:list[Math.floor(r() * list.length)].join(":")};
  saveProfile();
  return f.deal.k;
}
function stoPrice(kind, id){
  const p = stoItem(kind, id).p;
  return stoDeal() === kind + ":" + id ? Math.round(p * .7) : p;
}

/* ---------- Leo wears it (the crown comes off under a hat) ---------- */
let stoTry = null;    // {hat, face} while the shop draws him in something else
lionSVG = wrap("lionSVG", "store", lionSVG, orig => function(mood, o){
  const f = stoTry || profile.fun || {}, hat = STO_HATS[f.hat], face = STO_FACES[f.face];
  if(!hat && !face || (o && o.plain)) return orig(mood, o);
  const s = orig(mood, Object.assign({}, o || {}, hat ? {crown:false} : {}));
  return s.replace(/<\/svg>\s*$/, (face ? `<g>${face.svg}</g>` : "") + (hat ? `<g>${hat.svg}</g>` : "") + "</svg>");
});
function stoLeo(mood, hat, face){ stoTry = {hat, face}; try{ return lionSVG(mood); } finally { stoTry = null; } }
/* fx.js asks what each piece of confetti looks like: "" = the paper strips */
function stoPiece(){ const x = profile.fun && STO_FX[profile.fun.fx]; return x ? x.ico : ""; }

/* ---------- worlds: an animated layer behind everything ---------- */
const STO_PARTS = {
  space:{n:26, html:i => i % 7 ? `<i class="st" style="--x:${(i * 37) % 100}%;--y:${(i * 53) % 100}%;--d:${2 + i % 4}s;--s:${2 + i % 3}px"></i>` : `<b style="--x:${(i * 29) % 90}%;--d:${30 + i}s;--dl:-${i * 3}s">${["🪐", "☄️", "🛸", "🌟"][i % 4]}</b>`},
  ocean:{n:20, html:i => i % 5 ? `<i class="bub" style="--x:${(i * 41) % 100}%;--d:${8 + i % 7}s;--dl:-${i * 1.3}s;--s:${8 + (i * 7) % 18}px"></i>` : `<b class="swim" style="--y:${15 + (i * 17) % 70}%;--d:${22 + i}s;--dl:-${i * 2}s">${["🐠", "🐟", "🐡", "🐢"][i % 4]}</b>`},
  jungle:{n:16, html:i => `<b class="fall" style="--x:${(i * 43) % 100}%;--d:${10 + i % 8}s;--dl:-${i * 1.7}s">${["🍃", "🌿", "🦋", "🍃"][i % 4]}</b>`},
  candy:{n:18, html:i => `<b class="fall" style="--x:${(i * 47) % 100}%;--d:${12 + i % 9}s;--dl:-${i * 1.5}s">${["🍬", "🍭", "🧁", "🍩", "⭐"][i % 5]}</b>`},
  snow:{n:30, html:i => `<i class="flake" style="--x:${(i * 31) % 100}%;--d:${7 + i % 8}s;--dl:-${i * 0.9}s;--s:${4 + i % 6}px"></i>`},
  arcade:{n:14, html:i => `<i class="px" style="--x:${(i * 53) % 100}%;--y:${(i * 37) % 60}%;--d:${1 + i % 3}s;--c:${["#FF2E7E", "#2BF0FF", "#FFE066", "#7CFF5B"][i % 4]}"></i>`}
};
function stoApply(){
  const f = stoP(), th = f.theme;
  for(const k of Object.keys(STO_WORLDS)) document.body.classList.toggle("th-" + k, k === th);
  document.body.classList.toggle("fnworld", !!th);
  let bg = $("fnBg");
  if(!th){ if(bg) bg.remove(); }
  else {
    if(!bg){ bg = document.createElement("div"); bg.id = "fnBg"; bg.setAttribute("aria-hidden", "true"); document.body.prepend(bg); }
    if(bg.dataset.th !== th){ const P = STO_PARTS[th]; bg.dataset.th = th; bg.className = "fnbg " + th; bg.innerHTML = Array.from({length:P.n}, (_, i) => P.html(i)).join(""); }
  }
  // the big Leo in the menu header was drawn at start-up: dress him again
  const hero = $("leoHero"), svg = hero && hero.querySelector("svg"), gear = f.hat + "|" + f.face;
  if(svg && (hero.dataset.gear || "|") !== gear){ hero.dataset.gear = gear; svg.outerHTML = lionSVG("happy"); }
}

/* ---------- menu card ---------- */
function stoMenu(){
  stoSettle(); jbSync(); stoApply();
  let card = $("stoCard");
  if(!card){
    card = document.createElement("button"); card.id = "stoCard"; card.type = "button"; card.className = "stocard";
    $("dailyCard").after(card);
    card.addEventListener("click", () => stoOpen());
  }
  const f = stoP();
  card.innerHTML = `<span class="sc-ico" aria-hidden="true">🛍️</span><span class="sc-t"><b>${esc(t("sto_title"))}</b><small>${esc(t("sto_sub"))}</small></span><b class="sc-c">🪙 ${f.coins.toLocaleString("en-US")}</b>`;
}
renderMenu = wrap("renderMenu", "store", renderMenu, orig => function(){ const r = orig.apply(this, arguments); try{ stoMenu(); }catch(e){ if(window.__PGM_TEST) throw e; } return r; });
showMenu = wrap("showMenu", "store", showMenu, orig => function(){ const r = orig.apply(this, arguments); try{ stoMenu(); }catch(e){ if(window.__PGM_TEST) throw e; } return r; });
showOver = wrap("showOver", "store", showOver, orig => function(){
  const r = orig.apply(this, arguments);
  if(!S || stoTP()) return r;
  stoSettle();
  const old = $("stoOver"); if(old) old.remove();
  const n = (S.stats ? +S.stats.correct || 0 : 0) + 10 * (S.lu ? +S.lu.stars || 0 : 0);
  if(n) $("overStats").insertAdjacentHTML("beforeend", `<div class="wide" id="stoOver"><b>+${n} 🪙</b><small>${esc(t("sto_run"))}</small></div>`);
  return r;
});

/* ---------- the shop ---------- */
let stoTab = "wear", stoSel = null;    // stoSel = [kind, id] being tried on
(() => {
  const css = document.createElement("style");
  css.textContent = `
.stocard{display:flex;align-items:center;gap:12px;width:100%;margin:0 0 16px;padding:12px 14px;border:2px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);font:inherit;text-align:left;cursor:pointer}
.stocard:hover{border-color:var(--violet)}
.stocard .sc-ico{font-size:1.8rem;line-height:1}
.stocard .sc-t{flex:1;min-width:0}
.stocard .sc-t b,.stocard .sc-t small{display:block;line-height:1.3}
.stocard small{color:var(--muted)}
.stocard .sc-c{white-space:nowrap}
html.pgm-focus #stoCard,html.pgm-focus #fnBg{display:none!important}
.stocoins{font-weight:800;white-space:nowrap;margin-left:auto}
#stoSheet .sthead{flex-wrap:wrap}
.stostage{position:sticky;top:-18px;z-index:2;display:flex;align-items:center;gap:12px;padding:10px 12px;margin:0 0 10px;border-radius:18px;background:var(--violet-soft);border:2px solid var(--line)}
.stostage .pic{flex:none;width:104px;height:104px;border-radius:16px;display:grid;place-items:center;overflow:hidden}
.stostage .pic svg{width:100px;height:100px}
.stostage .tx{flex:1;min-width:0}
.stostage .tx b{display:block;line-height:1.25;overflow-wrap:anywhere}
.stostage .tx small{display:block;color:var(--muted);line-height:1.3}
.stostage .tx button{margin-top:8px;width:100%;padding:8px 10px;min-height:44px}
.stostage .tx button:disabled{opacity:1;background:var(--bg2);color:var(--muted);box-shadow:none;border-color:var(--line)}
body:not(.noanim) .stostage .pic.pop{animation:stoPop .4s cubic-bezier(.3,1.6,.5,1)}
@keyframes stoPop{from{transform:scale(.7)}}
.stotabs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.stotabs button{flex:1 1 40%;border:2px solid var(--line);background:var(--card);border-radius:999px;padding:6px 8px;min-height:44px;font:inherit;font-weight:700;color:var(--ink);cursor:pointer}
.stotabs button[aria-selected="true"]{background:var(--violet-deep);border-color:var(--violet-deep);color:#fff}
.stogrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(7.4rem,46%),1fr));gap:8px}
.stoit{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:10px 6px 8px;font:inherit;text-align:center;cursor:pointer;min-width:0}
.stoit .p{display:grid;place-items:center;width:72px;height:72px;border-radius:14px;font-size:2.2rem;line-height:1}
.stoit .p svg{width:72px;height:72px}
.stoit b{font-size:.88rem;line-height:1.2;max-width:100%;overflow-wrap:anywhere}
.stoit small{font-size:.82rem;font-weight:700;color:var(--muted)}
.stoit small s{font-weight:400;opacity:.8}
.stoit.own small{color:var(--green)}
.stoit[aria-pressed="true"]{border-color:var(--violet);background:var(--violet-soft)}
.stoit .deal{position:absolute;top:-2px;right:-2px;background:var(--red);color:#fff;font-size:.78rem;font-weight:800;border-radius:0 12px 0 10px;padding:2px 7px}
@media (prefers-color-scheme:dark){.stoit .deal{color:#1C1A33}}
.th-prev-classic{background:#EEEBFA}.th-prev-space{background:radial-gradient(circle at 30% 30%,#3B2DA8,#0B0A26)}.th-prev-ocean{background:linear-gradient(#5FD3F3,#1565A8)}
.th-prev-jungle{background:linear-gradient(#B8F07A,#2E8B3E)}.th-prev-candy{background:linear-gradient(135deg,#FFC2E2,#C9B6FF)}.th-prev-snow{background:linear-gradient(#EAF6FF,#B9DDF7)}
.th-prev-arcade{background:linear-gradient(#2A0A4A,#FF2E7E)}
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
body.fnworld #goChange,body.fnworld #stReview{background:var(--card);color:var(--ink);border-radius:999px;padding:6px 14px}
body.noanim .fnbg *,body.noanim .fnbg::after{animation:none!important}
@media (prefers-reduced-motion:reduce){.fnbg *,.fnbg::after,.stostage .pic{animation:none!important}}`;
  document.head.appendChild(css);
  const back = document.createElement("div");
  back.className = "vaback"; back.id = "stoSheet"; back.hidden = true;
  back.innerHTML = `<div class="vasheet stsheet" role="dialog" aria-modal="true" aria-labelledby="stoTitle"><div class="sthead"><h2 class="display" id="stoTitle"></h2><span class="stocoins" id="stoCoins"></span><button class="ghost" id="stoX"></button></div><div class="stostage" id="stoStage"></div><div class="stotabs" id="stoTabs" role="tablist"></div><div class="stogrid" id="stoGrid"></div><p class="note" id="stoHow" style="margin:14px 0 0"></p></div>`;
  document.body.appendChild(back);
  back.addEventListener("click", e => {
    if(e.target === back || e.target.closest("#stoX")){ stoClose(); return; }
    const tb = e.target.closest("[data-stotab]"), it = e.target.closest("[data-stoit]");
    if(tb){ stoTab = tb.dataset.stotab; stoSel = null; Chip.previewEnd(); try{ Sound.tap(); }catch(err){} stoRender(); }
    else if(it){ stoPick(...it.dataset.stoit.split(":")); }
    else if(e.target.closest("#stoAct")) stoAct();
  });
})();
function stoPick(kind, id){
  stoSel = [kind, id];
  if(kind === "song") Chip.preview(id); else { Chip.previewEnd(); try{ Sound.tap(); }catch(e){} }
  if(kind === "fx"){ const f = stoP(), keep = f.fx; f.fx = id; try{ confetti(40); } finally { f.fx = keep; } }
  stoRender(true);
}
/* the stage button: buy, wear / use, or take off */
function stoAct(){
  if(!stoSel) return;
  const [kind, id] = stoSel, f = stoP(), it = stoItem(kind, id), slot = STO_KINDS[kind][1];
  if(kind === "item" || !stoOwn(kind, id)){
    const p = stoPrice(kind, id);
    if(f.coins < p || (kind === "item" && lgP().freeze >= 2)) return;
    f.coins -= p;
    if(kind === "item") lgP().freeze++;
    else { f.own[kind + ":" + id] = 1; if(slot) f[slot] = id; }
    try{ Sound.unlocked(); }catch(e){}
    confetti(110);
    toast(t("sto_got", {name:t(it.n)}));
    if(kind === "song"){ const off = JB.off.indexOf(id); if(off >= 0){ JB.off.splice(off, 1); jbSave(); } }
  }
  else if(slot){ f[slot] = f[slot] === id ? "" : id; try{ Sound.select(); }catch(e){} }
  saveProfile(); jbSync(); stoApply(); stoRender(true);
}
function stoRender(pop){
  const f = stoP(), deal = stoDeal(), act = document.activeElement;
  const keep = act && $("stoSheet").contains(act) ? (act.id === "stoAct" ? "#stoAct" : act.dataset.stoit ? `[data-stoit="${act.dataset.stoit}"]` : act.dataset.stotab ? `[data-stotab="${act.dataset.stotab}"]` : "") : "";
  $("stoTitle").textContent = "🛍️ " + t("sto_title");
  $("stoCoins").textContent = "🪙 " + f.coins.toLocaleString("en-US"); $("stoCoins").setAttribute("aria-label", t("sto_coins", {n:f.coins}));
  $("stoX").textContent = "✕ " + t("lg_close");
  $("stoHow").textContent = t("sto_how");
  $("stoTabs").innerHTML = STO_TABS.map(([k, i]) => `<button type="button" role="tab" aria-selected="${stoTab === k}" data-stotab="${k}"><span aria-hidden="true">${i}</span> ${esc(t("sto_t_" + k))}</button>`).join("");
  // the stage: Leo in what is being tried on
  const [kind, id] = stoSel || [], it = kind && stoItem(kind, id), own = it && kind !== "item" && stoOwn(kind, id), slot = it && STO_KINDS[kind][1];
  const leo = stoLeo(it ? "cheer" : "happy", kind === "hat" ? id : f.hat, kind === "face" ? id : f.face);
  const world = kind === "world" ? id : f.theme;
  let label = "", can = false, sub = t("sto_try"), name = t("sto_hi");
  if(it){
    const p = stoPrice(kind, id), full = kind === "item" && lgP().freeze >= 2;
    name = t(it.n);
    sub = kind === "item" ? t(full ? "sto_full" : "sto_freezeSub") : deal === kind + ":" + id && !own ? t("sto_deal") : own ? t(slot && f[slot] === id ? "sto_inUse" : "sto_owned") : kind === "song" ? t("sto_songSub") : t("sto_trying");
    if(own){ can = !!slot; label = !slot ? t("sto_owned") : f[slot] === id ? t("sto_off") : t("sto_use"); }
    else { can = !full && f.coins >= p; label = can || full ? t("sto_buy") + " · 🪙 " + p : t("sto_need", {n:p - f.coins}); }
  }
  $("stoStage").innerHTML = `<div class="pic${pop ? " pop" : ""} th-prev-${world || "classic"}">${leo}</div><div class="tx" aria-live="polite"><b>${esc(name)}</b><small>${esc(sub)}</small>${it ? `<button type="button" class="primary" id="stoAct"${can ? "" : " disabled"}>${esc(label)}</button>` : ""}</div>`;
  $("stoGrid").innerHTML = STO_TABS.find(x => x[0] === stoTab)[2].flatMap(k => Object.entries(STO_KINDS[k][0]).map(([i, x]) => {
    const key = k + ":" + i, has = k !== "item" && stoOwn(k, i), p = stoPrice(k, i), sl = STO_KINDS[k][1];
    const pic = k === "hat" ? stoLeo("happy", i, "") : k === "face" ? stoLeo("happy", "", i) : x.ico;
    return `<button type="button" class="stoit${has ? " own" : ""}" data-stoit="${key}" aria-pressed="${!!stoSel && stoSel.join(":") === key}"><span class="p${k === "world" ? " th-prev-" + i : ""}" aria-hidden="true">${pic}</span><b>${esc(t(x.n))}</b>` +
      `<small>${has ? (sl && f[sl] === i ? "✓ " + esc(t("sto_inUse")) : esc(t("sto_owned"))) : (p < x.p ? `<s>${x.p}</s> ` : "") + "🪙 " + p}</small>${!has && deal === key ? `<span class="deal">−30%</span>` : ""}</button>`;
  })).join("");
  if(keep){ const el = $("stoSheet").querySelector(keep); if(el) try{ el.focus({preventScroll:true}); }catch(e){} }
}
function stoOpen(tab){
  if(tab) stoTab = tab;
  stoSel = null;
  try{ Sound.unlock(); Sound.tap(); }catch(e){}
  stoRender(); $("stoSheet").hidden = false;
  try{ $("stoX").focus({preventScroll:true}); }catch(e){}
}
function stoClose(){ Chip.previewEnd(); $("stoSheet").hidden = true; stoMenu(); }
if(window.__PGM_TEST) window.__sto = {stoP, stoAdd, stoSettle, stoDeal, stoPrice, stoOpen, stoClose, stoPick, stoAct, stoPiece, STO_KINDS, STO_ALL, lion:(m, o) => lionSVG(m, o), ev:s => eval(s)};
