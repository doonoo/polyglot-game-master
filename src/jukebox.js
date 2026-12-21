/* ===================== 3.7: choose your songs =====================
   Emmanuel: "Help me choose the songs I have in the game". One sheet (#jbSheet) lists every song by genre:
   ▶ previews it (Chip.preview, no setting changes, works with the music off) and a switch keeps it in or out.
   Three ways to play:
   - mode: each game mode plays its own playlist (CHIP_POOLS) minus the songs switched off;
   - mine: every song left on, shuffled, everywhere;
   - one:  the old fixed track (pgm-track), picked from the same list.
   Songs from Leo's Shop (CHIP_SHOP) count once bought. A playlist left empty falls back to all songs that are on;
   the last song can't be switched off. Stored per device in localStorage pgm-mix = {style:"mode"|"mine", off:[ids]}.
   Opened from the menu's 🎧 chip and the in-game 🎛️ panel; the Clock waits while the sheet is open. */
Object.assign(I18N.en, {trk_reggae:"Palm Tree Shade (reggae)", trk_disco:"Mirror Ball (disco)", trk_hiphop:"Block Party (hip-hop)", trk_afrobeat:"Lagos Sunrise (afrobeat)", trk_surf:"Big Wave (surf rock)", trk_musicbox:"Starlight Music Box (lullaby)", jb_chip:"Songs", jb_title:"Choose your songs", jb_mode:"Fit each mode", jb_mine:"Shuffle my songs", jb_one:"One song", jb_hMode:"Each game mode plays the songs that suit it, except the ones you switch off.", jb_hMine:"Every song you leave on plays in every mode, in a mixed order.", jb_hOne:"The song you pick repeats in every mode.", jb_count:"{n} of {d} songs on.", jb_g_chill:"Chill", jb_g_up:"Upbeat", jb_g_world:"Around the world", jb_g_bit:"8-bit", jb_allOn:"All on", jb_allOff:"All off", jb_last:"Keep at least one song on.", jb_play:"Preview {name}", jb_musicOff:"Music is off.", jb_turnOn:"Turn on", jb_more:"More songs in Leo's Shop"});
Object.assign(I18N.es, {trk_reggae:"A la sombra de la palmera (reggae)", trk_disco:"Bola de espejos (disco)", trk_hiphop:"Fiesta del barrio (hip-hop)", trk_afrobeat:"Amanecer en Lagos (afrobeat)", trk_surf:"La gran ola (surf rock)", trk_musicbox:"Cajita de estrellas (nana)", jb_chip:"Canciones", jb_title:"Elige tus canciones", jb_mode:"Según el modo", jb_mine:"Mezclar las mías", jb_one:"Una canción", jb_hMode:"Cada modo pone las canciones que le van bien, menos las que apagues.", jb_hMine:"Las canciones encendidas suenan en todos los modos, mezcladas.", jb_hOne:"La canción que elijas se repite en todos los modos.", jb_count:"{n} de {d} encendidas.", jb_g_chill:"Tranquilas", jb_g_up:"Con energía", jb_g_world:"Del mundo", jb_g_bit:"8 bits", jb_allOn:"Encender todas", jb_allOff:"Apagar todas", jb_last:"Deja al menos una canción encendida.", jb_play:"Escuchar {name}", jb_musicOff:"La música está apagada.", jb_turnOn:"Encender", jb_more:"Más canciones en la tienda de Leo"});
const JB_GROUPS = [
  ["chill", "🌙", ["lofi", "jazz", "bossa", "noir", "story", "musicbox"]],
  ["up", "⚡", ["funk", "synthpop", "synthwave", "house", "heroes", "disco", "hiphop", "surf"]],
  ["world", "🌍", ["latin", "cafe", "samba", "lantern", "oasis", "island", "reggae", "afrobeat"]],
  ["bit", "👾", ["title", "quest", "brawl", "boss", "rush", "dungeon", "arcade"]]
];
const JB_KEY = "pgm-mix";
let JB = {style:"mode", off:[]};
try{
  const x = JSON.parse(localStorage.getItem(JB_KEY) || "null");
  if(x && typeof x === "object") JB = {style:x.style === "mine" ? "mine" : "mode", off:Array.isArray(x.off) ? x.off.filter(id => CHIP_TRACKS[id]) : []};
}catch(e){}
const jbSave = () => { try{ localStorage.setItem(JB_KEY, JSON.stringify(JB)); }catch(e){} };
const jbHas = id => !CHIP_SHOP[id] || !!(profile.fun && profile.fun.own && profile.fun.own["song:" + id]);
const jbSongs = () => JB_GROUPS.flatMap(g => g[2]).filter(jbHas);
const jbOn = id => jbHas(id) && !JB.off.includes(id);
const jbStyle = () => Chip.fixed() !== "auto" ? "one" : JB.style;
/* one shuffled order per visit, so "Shuffle my songs" doesn't start with the same song every day */
const JB_ORDER = Object.keys(CHIP_TRACKS).map(id => [Math.random(), id]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const jbMine = () => JB_ORDER.filter(id => jbOn(id) && jbSongs().includes(id));
Chip.setPicker((mood, pool) => {
  if(JB.style === "mine") return jbMine();
  const p = pool.filter(jbOn);
  return p.length ? p : jbMine();
});
/* bought songs also appear in the 🎛️ panel's soundtrack menu */
function jbSync(){
  for(const id of Object.keys(CHIP_SHOP)){
    const i = CHIP_JUKEBOX.indexOf(id);
    if(jbHas(id) && i < 0) CHIP_JUKEBOX.push(id);
    else if(!jbHas(id) && i >= 0) CHIP_JUKEBOX.splice(i, 1);
  }
  if(Chip.fixed() !== "auto" && !jbHas(Chip.fixed())) Chip.setFixed("auto");
  window.dispatchEvent(new Event("pgm-songs"));
}

function jbSet(id, v){
  const off = JB.off.filter(x => x !== id);
  if(!v) off.push(id);
  if(!jbSongs().some(x => !off.includes(x))){ toast(t("jb_last")); return; }
  JB.off = off; jbSave(); Chip.refresh();
}
function jbSetGroup(ids, v){
  const off = JB.off.filter(x => !ids.includes(x)).concat(v ? [] : ids);
  if(!jbSongs().some(x => !off.includes(x))){ toast(t("jb_last")); return; }
  JB.off = off; jbSave(); Chip.refresh();
}
function jbSetStyle(s){
  if(s === "one"){
    const c = Chip.previewing() || Chip.current();
    Chip.setFixed(jbSongs().includes(c) ? c : jbMine()[0]);
  }
  else { JB.style = s; jbSave(); if(Chip.fixed() !== "auto") Chip.setFixed("auto"); else Chip.refresh(); }
  window.dispatchEvent(new Event("pgm-songs"));
}

(() => {
  const css = document.createElement("style");
  css.textContent = `
.jbstyle{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0 0 6px}
.jbstyle button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:8px 4px;font:inherit;font-weight:700;font-size:.9rem;line-height:1.2;min-height:56px;cursor:pointer;overflow-wrap:anywhere}
.jbstyle button span{display:block;font-size:1.2rem}
.jbstyle button[aria-checked="true"]{border-color:var(--violet);background:var(--violet-soft)}
.jbhead{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin:16px 0 2px}
.jbhead h3{margin:0;font-size:1.05rem;flex:1 1 auto}
.jbhead button{border:0;background:none;color:var(--violet);font:inherit;font-weight:700;font-size:.9rem;padding:8px 4px;min-height:44px;cursor:pointer}
.jbrow{display:flex;align-items:center;gap:10px;padding:4px 0;border-top:1px solid var(--line);min-height:52px}
.jbrow .jbplay{flex:none;width:44px;height:44px;border-radius:50%;border:2px solid var(--line);background:var(--field);color:var(--violet);font-size:1rem;line-height:1;cursor:pointer;display:grid;place-items:center;padding:0}
.jbrow .jbplay.on{background:var(--violet-deep);border-color:var(--violet-deep);color:#fff}
.jbrow label{flex:1;min-width:0;display:flex;align-items:center;gap:10px;cursor:pointer;min-height:44px}
.jbrow label span{flex:1;min-width:0;overflow-wrap:anywhere;line-height:1.25}
.jbrow.off label span{color:var(--muted)}
.jbrow input{width:24px;height:24px;flex:none;accent-color:var(--violet-deep)}
.jbmore{display:block;width:100%;margin:16px 0 0}
.jbmus{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;background:var(--gold-soft);border-radius:12px;padding:8px 12px;margin:0 0 10px}
.jbmus button{margin-left:auto}
`;
  document.head.appendChild(css);
  const back = document.createElement("div");
  back.className = "vaback"; back.id = "jbSheet"; back.hidden = true;
  back.innerHTML = `<div class="vasheet stsheet" role="dialog" aria-modal="true" aria-labelledby="jbTitle"><div class="sthead"><h2 class="display" id="jbTitle"></h2><button class="ghost" id="jbClose"></button></div><div id="jbBody"></div></div>`;
  document.body.appendChild(back);
  const chip = document.createElement("button");
  chip.type = "button"; chip.className = "chip mus"; chip.id = "menuSongsBtn";
  $("menuMusicBtn").after(chip);
  const row = document.createElement("button");
  row.type = "button"; row.className = "ghost"; row.id = "setSongsBtn";
  $("trackSel").closest(".srow").after(row);
  chip.addEventListener("click", jbOpen);
  row.addEventListener("click", () => { setPanel(false); jbOpen(); });
  back.addEventListener("click", e => {
    if(e.target === back || e.target.closest("#jbClose")){ jbClose(); return; }
    const b = e.target.closest("button"); if(!b) return;
    if(b.dataset.jbs) jbSetStyle(b.dataset.jbs);
    else if(b.dataset.jbp){ if(Chip.previewing() === b.dataset.jbp) Chip.previewEnd(); else Chip.preview(b.dataset.jbp); }
    else if(b.dataset.jbg){ const ids = JB_GROUPS.find(g => g[0] === b.dataset.jbg)[2].filter(jbHas); jbSetGroup(ids, !ids.every(jbOn)); }
    else if(b.id === "jbMusOn"){ if(!Music.isOn()) Music.toggle(); renderSoundBtn(); }
    else if(b.id === "jbShop"){ jbClose(); stoOpen("song"); return; }
    jbRender();
  });
  back.addEventListener("change", e => {
    const id = e.target.dataset.jbi; if(!id) return;
    if(jbStyle() === "one"){ Chip.setFixed(id); window.dispatchEvent(new Event("pgm-songs")); }
    else jbSet(id, e.target.checked);
    jbRender();
  });
})();

function jbRender(){
  const body = $("jbBody"), act = document.activeElement, st = jbStyle(), songs = jbSongs(), pv = Chip.previewing();
  // rebuilt after every tap: put the keyboard focus back where it was
  const back = act && body.contains(act) ? ["jbs", "jbp", "jbg", "jbi"].filter(k => act.dataset[k]).map(k => `[data-${k}="${act.dataset[k]}"]`)[0] : "";
  $("jbTitle").textContent = t("jb_title");
  $("jbClose").textContent = "✕ " + t("lg_close");
  const styles = [["mode", "🎮", "jb_mode"], ["mine", "🔀", "jb_mine"], ["one", "🔂", "jb_one"]];
  let h = Music.isOn() ? "" : `<div class="jbmus"><span>🔇 ${esc(t("jb_musicOff"))}</span><button type="button" class="ghost" id="jbMusOn">${esc(t("jb_turnOn"))}</button></div>`;
  h += `<div class="jbstyle" role="radiogroup" aria-label="${esc(t("jb_title"))}">` + styles.map(([k, i, n]) =>
    `<button type="button" role="radio" aria-checked="${st === k}" data-jbs="${k}"><span aria-hidden="true">${i}</span>${esc(t(n))}</button>`).join("") + `</div>`;
  h += `<p class="note">${esc(t({mode:"jb_hMode", mine:"jb_hMine", one:"jb_hOne"}[st]))}${st === "one" ? "" : ` <b>${esc(t("jb_count", {n:songs.filter(jbOn).length, d:songs.length}))}</b>`}</p>`;
  for(const [g, ico, all] of JB_GROUPS){
    const ids = all.filter(jbHas); if(!ids.length) continue;
    h += `<div class="jbhead"><h3>${ico} ${esc(t("jb_g_" + g))}</h3>${st === "one" ? "" : `<button type="button" data-jbg="${g}">${esc(t(ids.every(jbOn) ? "jb_allOff" : "jb_allOn"))}</button>`}</div>`;
    h += ids.map(id => {
      const name = t("trk_" + id), on = st === "one" ? Chip.fixed() === id : jbOn(id), p = pv === id;
      return `<div class="jbrow${on ? "" : " off"}"><button type="button" class="jbplay${p ? " on" : ""}" data-jbp="${id}" aria-pressed="${p}" aria-label="${esc(t("jb_play", {name}))}">${p ? "⏹" : "▶"}</button>` +
        `<label><span>${esc(name)}</span><input type="${st === "one" ? "radio" : "checkbox"}" name="jbsong" data-jbi="${id}"${on ? " checked" : ""}></label></div>`;
    }).join("");
  }
  if(Object.keys(CHIP_SHOP).some(id => !jbHas(id)) && !focusOn) h += `<button type="button" class="ghost jbmore" id="jbShop">🛍️ ${esc(t("jb_more"))}</button>`;
  body.innerHTML = h;
  if(back){ const el = body.querySelector(back); if(el) try{ el.focus({preventScroll:true}); }catch(e){} }
}
function jbOpen(){ try{ Sound.unlock(); Sound.tap(); }catch(e){} jbRender(); $("jbSheet").hidden = false; try{ $("jbClose").focus({preventScroll:true}); }catch(e){} }
function jbClose(){ Chip.previewEnd(); $("jbSheet").hidden = true; }

/* The song list and the shop can lie over a running question: hold the Clock and keep the answer keys away from it */
const jbShopOpen = () => ["jbSheet", "stoSheet"].find(id => $(id) && !$(id).hidden);
ckPaused = wrap("ckPaused", "jukebox", ckPaused, orig => function(){ return !!jbShopOpen() || orig.apply(this, arguments); });
window.addEventListener("keydown", e => {
  const id = jbShopOpen(); if(!id) return;
  e.stopPropagation();
  if(e.key === "Escape"){ e.preventDefault(); if(id === "jbSheet") jbClose(); else stoClose(); }
  else if(e.key !== "Tab" && !$(id).contains(e.target)) e.preventDefault();
}, true);

function jbLabels(){
  $("menuSongsBtn").textContent = "🎧 " + t("jb_chip"); $("menuSongsBtn").setAttribute("aria-label", t("jb_title"));
  $("setSongsBtn").textContent = "🎧 " + t("jb_title");
  if(!$("jbSheet").hidden) jbRender();
}
applyI18n = wrap("applyI18n", "jukebox", applyI18n, orig => function(){ const r = orig.apply(this, arguments); jbLabels(); return r; });
jbLabels();
if(window.__PGM_TEST) window.__jb = {JB_GROUPS, get JB(){ return JB; }, jbOn, jbHas, jbSongs, jbMine, jbStyle, jbSet, jbSetGroup, jbSetStyle, jbOpen, jbClose, ckPaused:() => ckPaused()};
