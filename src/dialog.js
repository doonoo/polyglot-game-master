/* ===================== Dialogues (mode 12, 2.18) =====================
   Short conversations from dialog_data.js: the other person speaks, you answer. Each of your replies
   is a round: the conversation so far shows as chat bubbles, the prompt says what to answer in your own
   language, and you type it (or tap it in multiple choice; Mandarin / Arabic typing gets word tiles).
   A wrong reply costs a heart, the right version joins the chat and the talk goes on.
   A run plays two of the level's scenes (3.3: picked by dlgRunOrder, least recently played first; it used to be
   all of them in order); finish them to win. 5 hearts. Two players works as usual.
   3.4 (Emmanuel: "make it robust"): scenes are checked when the app loads (a broken one is dropped with a console
   warning instead of breaking a run), saved runs that name a scene that no longer exists are repaired, and a
   reply you miss comes back for a second try at the end of its scene (🔁, it can still cost a heart). */
MODES.push({id:12, name:"Dialogues", ico:"💬", color:"#B9E8A0", desc:"Real conversations: answer each line to keep the talk going."});
if(typeof XL_MODES !== "undefined" && !XL_MODES.includes(12)) XL_MODES.push(12);
GAME_ICO["Dialogue"] = "💬";
Object.assign(I18N.en, {
  m12n:"Dialogues", m12d:"Real conversations: a café, a hotel, a job interview… Answer each line to keep the talk going.",
  "game.Dialogue":"Dialogue", dTask:"Your turn. Say it in {l}:", dScene:"Scene {n}/{d}", dLv:"Level",
  dWinT:"Conversation complete!", dLoseT:"Out of hearts", dOver:"Scenes finished: {n} of {d} · replies right: {r} of {a}",
  dHow:"Each scene is a short conversation. Read what the other person says, then answer in the language you're learning: the line under the chat tells you what to say. Tap a bubble to hear it. A reply you miss comes back for a second try at the end of the scene. 5 hearts.",
  dAgain:"Second try",
  dMeaning:"Show meaning", dYou:"You", dAll:"Mixed scenes",
  dBuild:"Build It", dTaskT:"Your turn. Build your reply in {l} from the tiles (watch out for traps):", dTaskG:"Your turn. Fill the gap in your reply. You mean: “{m}”"
});
Object.assign(I18N.es, {
  m12n:"Diálogos", m12d:"Conversaciones reales: una cafetería, un hotel, una entrevista… Responde cada frase para seguir la charla.",
  "game.Dialogue":"Diálogo", dTask:"Te toca. Dilo en {l}:", dScene:"Escena {n}/{d}", dLv:"Nivel",
  dWinT:"¡Conversación completa!", dLoseT:"Sin corazones", dOver:"Escenas terminadas: {n} de {d} · respuestas correctas: {r} de {a}",
  dHow:"Cada escena es una conversación corta. Lee lo que dice la otra persona y responde en el idioma que aprendes: la línea bajo el chat te dice qué decir. Toca una burbuja para oírla. Una respuesta que falles vuelve como segundo intento al final de la escena. 5 corazones.",
  dAgain:"Segundo intento",
  dMeaning:"Ver significado", dYou:"Tú", dAll:"Escenas variadas"
,
  dBuild:"Constrúyelo", dTaskT:"Te toca. Arma tu respuesta en {l} con las fichas (¡cuidado con las trampas!):", dTaskG:"Te toca. Rellena el hueco de tu respuesta. Quieres decir: “{m}”"
});
const DLG_HEARTS = 5;
/* 3.4: check every scene once at load. A scene with a missing language, lines that don't alternate them / you,
   a reply without a planted mistake or a duplicate id is dropped (console warning) so it can never break a run;
   a reading (zr / an) whose word count doesn't match its Chinese / Arabic reply is cleared rather than shown wrong. */
const DLG_CODES = ["en", "es", "fr", "pt", "zh", "ar"], DLG_LVS = ["A1", "A2", "B1", "B2"];
function dlgProblems(sc){
  const p = [];
  if(!sc || typeof sc !== "object") return ["not a scene"];
  if(!sc.id || typeof sc.id !== "string") p.push("no id");
  if(!DLG_LVS.includes(sc.lv)) p.push("bad level " + sc.lv);
  if(!sc.t || !sc.t.en) p.push("no title");
  if(!Array.isArray(sc.lines) || sc.lines.length < 2) return p.concat("no lines");
  sc.lines.forEach((l, i) => {
    if(!l || l.w !== (i % 2 ? "y" : "n")) p.push("line " + i + " should be " + (i % 2 ? "y" : "n"));
    else for(const c of DLG_CODES){
      if(typeof l[c] !== "string" || !l[c].trim()) p.push("line " + i + " no " + c);
      if(l.w === "y" && (!l.x || typeof l.x[c] !== "string" || !l.x[c].trim())) p.push("line " + i + " no mistake " + c);
    }
  });
  if(sc.lines[sc.lines.length - 1]?.w !== "y") p.push("should end on a reply");
  return p;
}
(() => {
  const ids = new Set();
  for(let i = DLG.length - 1; i >= 0; i--){
    const sc = DLG[i], p = dlgProblems(sc);
    if(!p.length && ids.has(sc.id)) p.push("duplicate id");
    if(p.length){ try{ console.warn("Dialogues: dropped scene", sc && sc.id, p.join("; ")); }catch(e){} DLG.splice(i, 1); continue; }
    ids.add(sc.id);
  }
  for(const sc of DLG) for(const l of sc.lines) if(l.w === "y") for(const [c, k] of [["zh", "zr"], ["ar", "an"]]){
    if(!l[k]) continue;
    const n = canon(l[c]).split(" ").filter(Boolean).length, r = String(l[k]).split(" ").filter(Boolean).length;
    if(n !== r){ try{ console.warn("Dialogues:", sc.id, c, "reading has", r, "entries for", n, "words"); }catch(e){} l[k] = ""; }
  }
})();
/* 2.32: play one scene on its own (menu chips under the level picker; "" = every scene of the level) */
let dlgPick = "";
try{ dlgPick = localStorage.getItem("pgm-dlgsc") || ""; }catch(e){}
function dlgSetPick(id){ dlgPick = id || ""; try{ localStorage.setItem("pgm-dlgsc", dlgPick); }catch(e){} }
const dlgYs = sc => sc.lines.map((l, i) => l.w === "y" ? i : -1).filter(i => i >= 0);
const dlgTx = (l, code) => canon(String(l[code] || ""));
const dlgRom = (l, code) => (code === "zh" ? l.zr : code === "ar" ? l.an : "") || "";
const dlgUi = () => UI.code;
function dlgScenes(lv){
  const s = DLG.filter(d => d.lv === lv); if(s.length) return s;
  const a1 = DLG.filter(d => d.lv === "A1"); return a1.length ? a1 : DLG.slice();
}
const dlgFind = id => DLG.find(d => d.id === id);
/* 3.3: a run plays DLG_RUN of the level's scenes, the least recently played first (ties at random), in a random
   order, so runs differ (Emmanuel: "the game modes need variation in everything happening"; a run used to be
   the same two scenes in the same order). Played scenes are stamped in localStorage pgm-dlgseen = {id: tick}. */
const DLG_RUN = 2, DLG_SEEN = "pgm-dlgseen";
function dlgSeen(){ try{ const o = JSON.parse(localStorage.getItem(DLG_SEEN) || "{}"); if(o && typeof o === "object") return o; }catch(e){} return {}; }
function dlgStamp(ids){
  const seen = dlgSeen();
  let top = Object.values(seen).reduce((a, b) => Math.max(a, +b || 0), 0);
  for(const id of ids) seen[id] = ++top;
  try{ localStorage.setItem(DLG_SEEN, JSON.stringify(seen)); }catch(e){}
  return ids;
}
function dlgRunOrder(lv){
  const seen = dlgSeen(), tick = id => +seen[id] || 0;
  const ids = shuffle(dlgScenes(lv).map(d => d.id)).sort((a, b) => tick(a) - tick(b));   // stable sort: the shuffle breaks ties
  return dlgStamp(shuffle(ids.slice(0, Math.min(DLG_RUN, ids.length))));
}
/* readings for Mandarin / Arabic: the answer card's reading line and the tiles' romanization (langs.js maps) */
(() => {
  for(const sc of DLG) for(const l of sc.lines) for(const code of ["zh", "ar"]){
    const r = dlgRom(l, code); if(!r || l.w !== "y") continue;
    const tk = dlgTx(l, code).split(" "), rk = r.split(" ");
    try{ XL_ROM[xlKey(dlgTx(l, code))] = r; tk.forEach((x, i) => { if(rk[i] && !XL_TOKROM[code][x]) XL_TOKROM[code][x] = rk[i]; }); }catch(e){}
  }
})();

/* ---------- engine hooks ---------- */
freshState = wrap("freshState", "dialog", freshState, orig => function(o){
  const st = orig(o);
  if(o.mode === 12){
    st.hp = st.maxHp = DLG_HEARTS; st.clock = "off";
    const pk = dlgPick && dlgFind(dlgPick);
    // two players on the same level talk through the same scenes (tpStart builds player 2's state first; TP is reset
    // when a two-player game ends, so a solo run never copies an old duel)
    const mate = typeof TP !== "undefined" && TP && TP.on && Array.isArray(TP.states) ?
      TP.states.find(x => x && x.mode === 12 && x.level === st.level && x.dlg && Array.isArray(x.dlg.order) && x.dlg.order.length) : null;
    st.dlg = {order:pk && pk.lv === st.level ? dlgStamp([pk.id]) : mate ? mate.dlg.order.slice() : Array.isArray(o.order) && o.order.length ? o.order.slice() : dlgRunOrder(st.level), si:0, ti:0, right:0, asked:0, miss:[], rq:[]};
    st.syllabus = [t("m12n")]; st.done = [false];
  }
  return st;
});
makePlanCore = wrap("makePlanCore", "dialog", makePlanCore, orig => function(st, rolls, exclude){
  if(st.mode !== 12) return orig(st, rolls, exclude);
  if(st.status !== "playing" || !st.dlg) return null;
  const d = dlgRepair(st);
  if(d.rq.length) return {kind:"dlg", sid:d.order[d.si], ti:d.rq[0], again:true};
  return {kind:"dlg", sid:d.order[d.si], ti:d.ti};
});
/* 3.4: a run saved by an older version (no miss / rq lists) or one that names a scene that's gone (renamed or
   dropped by the load check) is put right before it's played. Deterministic (no dice), because makePlan runs
   twice a turn, on a preview copy and on S, and both must agree. */
function dlgRepair(st){
  const d = st.dlg, num = (v, hi) => Math.max(0, Math.min(hi, Number.isFinite(+v) ? Math.floor(+v) : 0));
  const known = (Array.isArray(d.order) ? d.order : []).filter(id => dlgFind(id));
  if(!known.length){
    d.order = dlgScenes(st.level).slice(0, DLG_RUN).map(s => s.id);
    d.si = 0; d.ti = 0; d.miss = []; d.rq = [];
  } else if(known.length !== d.order.length){
    const cur = d.order[num(d.si, d.order.length - 1)];
    d.order = known; d.si = Math.max(0, known.indexOf(cur));
    if(!dlgFind(cur)){ d.ti = 0; d.miss = []; d.rq = []; }
  }
  d.si = num(d.si, d.order.length - 1);
  const n = dlgYs(dlgFind(d.order[d.si])).length;
  d.ti = num(d.ti, n - 1);
  d.miss = (Array.isArray(d.miss) ? d.miss : []).filter(i => Number.isInteger(i) && i >= 0 && i < n);
  d.rq = (Array.isArray(d.rq) ? d.rq : []).filter(i => Number.isInteger(i) && i >= 0 && i < n);
  d.right = num(d.right, 1e6); d.asked = num(d.asked, 1e6);
  return d;
}
generate = wrap("generate", "dialog", generate, orig => function(st, plan){
  if(st.mode !== 12 || !plan || plan.kind !== "dlg") return orig(st, plan);
  const code = LANG_CODE[st.target], nat = uiPack() && UI.code !== code ? UI.code : LANG_CODE[st.native] || "en", ui = dlgUi();
  const sc = dlgFind(plan.sid) || dlgScenes(st.level)[0], ys = dlgYs(sc), ti = Math.max(0, Math.min(+plan.ti || 0, ys.length - 1)), y = sc.lines[ys[ti]];
  const rom = dlgRom(y, code), ans = dlgTx(y, code);
  const hist = sc.lines.slice(0, ys[ti]).map(l => ({w:l.w, tx:dlgTx(l, code), tr:dlgTx(l, nat), r:dlgRom(l, code)}));
  const L = GMT[nat] || GMT.en, first = ans.split(" ")[0].replace(/^[¿¡]/, "");
  const ch = {game:"Dialogue", mean:dlgTx(y, nat), al:code, k:"s", acc:[String(y[code]) + (rom ? "|" + rom : "")], answerKey:ans, target:dlgTx(y, nat),
    task:t("dTask", {l:langLabel(st.target)}), hint:code === "zh" || code === "ar" ? "" : L.hStart(first, ans.split(" ").length),
    cw:[], why:"", speak:"",
    dlg:{sid:sc.id, ti, n:ys.length, hist, ico:sc.ico, t:sc.t[ui] || sc.t.en, lv:sc.lv, again:!!plan.again}};
  // wrong options for multiple choice: the planted mistake, then this scene's and the level's other replies
  const others = [];
  for(const s2 of [sc].concat(dlgScenes(sc.lv).filter(s => s !== sc))) for(const i of dlgYs(s2)) if(!(s2 === sc && i === ys[ti])) others.push(dlgTx(s2.lines[i], code));
  ch.mcx = {s:[y.x && y.x[code] ? canon(y.x[code]) : ""].filter(Boolean).concat(others), w:[]};
  // 2.24.1: not every reply is typed. Build It 🧱 = word tiles with one trap word (from the planted mistake),
  // Gap Fill 🧩 = the reply with its key word blanked, pick the word (the planted mistake's word is a choice).
  const roll = plan.dv != null ? plan.dv : Math.random();
  if(roll >= .45 && roll < .72){ ch.dvar = "tiles"; ch.task = t("dTaskT", {l:langLabel(st.target)}); ch.hint = ""; delete ch.mcx; }
  else if(roll >= .72 && dlgGap(st, ch, y, code, others)) delete ch.mcx;
  else if(st.mc) try{ mcBuild(st, ch); }catch(e){} else delete ch.mcx;
  ch.dlg.dvar = ch.dvar || "";
  if(plan.again) ch.task = "🔁 " + t("dAgain") + ". " + ch.task;
  const lesson = ti === 0 && !plan.again ? {title:sc.ico + " " + (sc.t[ui] || sc.t.en), body:(sc.note && (sc.note[ui] || sc.note.en)) || "", words:[]} : null;
  return {challenge:ch, lesson, spotlight:null, _k:"dlg|" + sc.id + "|" + ti, plan};
});
/* Gap Fill: blank the word the planted mistake gets wrong (else the longest word); the mistake's word and
   words from the level's other replies are the wrong choices, each checked so exactly one choice is right */
function dlgGap(st, ch, y, code, others){
  const R = canon(String(y[code])).split(" ").filter(Boolean), X = y.x && y.x[code] ? canon(y.x[code]).split(" ").filter(Boolean) : [];
  const bare = w => w.replace(/^[¿¡«"(]+|[.,!?;:»")]+$/g, "");
  let k = -1, trap = "";
  if(X.length === R.length) for(let i = 0; i < R.length; i++) if(norm(bare(R[i]), code, true) !== norm(bare(X[i]), code, true)){ k = i; trap = bare(X[i]); break; }
  if(k < 0){ let best = 0; R.forEach((w, i) => { const b = bare(w); if(b.length > best && b.length >= 3){ best = b.length; k = i; } }); }
  if(k < 0) return false;
  const word = bare(R[k]); if(!word) return false;
  const pre = R[k].slice(0, R[k].indexOf(word)), post = R[k].slice(R[k].indexOf(word) + word.length);
  const shown = R.map((w, i) => i === k ? pre + "___" + post : w).join(" ");
  const full = ch.acc[0];
  const fits = w => { const s2 = R.map((x, i) => i === k ? pre + w + post : x).join(" "); return variantsOf({acc:[full], k:"s", al:code}).some(v => norm(v, code, true) === norm(s2, code, true)); };
  const pool = [trap].concat(shuffle(others.join(" ").split(" ").map(bare))).filter(w => w && w.length >= 2);
  const wrong = [];
  for(const w of pool){
    if(wrong.length >= 3) break;
    if(norm(w, code, true) === norm(word, code, true) || wrong.some(x => norm(x, code, true) === norm(w, code, true)) || fits(w)) continue;
    wrong.push(w);
  }
  if(wrong.length < 2) return false;
  const m = Object.assign({}, ch, {dvar:"gap", target:shown, acc:[word, full], answerKey:ans0(full), opts:shuffle([word].concat(wrong)), hint:"",
    task:t("dTaskG", {m:ch.target})});
  if(m.opts.filter(o => gradeLocal(st, m, o, false).correct).length !== 1) return false;
  Object.assign(ch, m);
  return true;
}
const ans0 = full => canon(String(full).split("|")[0]);
/* Mandarin / Arabic typing: word tiles (the reply's words plus a couple of decoys) */
tileItems = wrap("tileItems", "dialog", tileItems, orig => function(ch){
  if(S && S.mode === 12 && ch && ch.dlg && (ch.al === "zh" || ch.al === "ar" || ch.dvar === "tiles") && !Array.isArray(ch.opts)){
    const words = canon(ch.acc[0]).split(" ").filter(Boolean), have = new Set(words), dec = [];
    const sc = dlgFind(ch.dlg.sid), y = sc && sc.lines[dlgYs(sc)[ch.dlg.ti]];
    if(y && y.x && y.x[ch.al]) for(const w of canon(y.x[ch.al]).split(" ")) if(!have.has(w) && !dec.includes(w)){ dec.push(w); break; }
    for(const s2 of dlgScenes(ch.dlg.lv)) for(const i of dlgYs(s2)) for(const w of dlgTx(s2.lines[i], ch.al).split(" "))
      if(dec.length < (ch.dvar === "tiles" && ch.al !== "zh" && ch.al !== "ar" ? 1 : 3) && w && !have.has(w) && !dec.includes(w) && Math.random() < 0.3) dec.push(w);
    return {mode:"words", items:shuffle(words.concat(dec)), keepScreen:true};
  }
  return orig.apply(this, arguments);
});
applyResult = wrap("applyResult", "dialog", applyResult, orig => function(st, correct, plan){
  if(st.mode !== 12) return orig(st, correct, plan);
  orig(st, correct, plan && plan.kind === "dlg" ? {kind:"dlg"} : plan);
  if(!st.dlg || st.status !== "playing") return;
  const d = dlgRepair(st), retry = d.rq.length > 0;
  d.asked++;
  if(correct) d.right++;
  else { st.hp--; if(st.hp <= 0){ st.status = "gameover"; return; } }
  const next = () => { d.si++; d.ti = 0; d.miss = []; d.rq = []; if(d.si >= d.order.length) st.status = "conquered"; };
  // 3.4: a second try comes once; after it (right or wrong) the talk moves on
  if(retry){ d.rq.shift(); if(!d.rq.length) next(); return; }
  if(!correct && !d.miss.includes(d.ti)) d.miss.push(d.ti);
  d.ti++;
  if(d.ti >= dlgYs(dlgFind(d.order[d.si])).length){
    if(d.miss.length){ d.rq = d.miss.slice(); d.miss = []; d.ti = 0; }
    else next();
  }
});
progress = wrap("progress", "dialog", progress, orig => function(){
  if(!S || S.mode !== 12 || !S.dlg) return orig();
  const d = S.dlg, n = d.order.length;
  return {n:d.si, d:n, label:t("dScene", {n:Math.min(d.si + 1, n), d:n})};
});
renderHud = wrap("renderHud", "dialog", renderHud, orig => function(){
  orig();
  if(!S || S.mode !== 12) return;
  const h = $("hudHearts");
  h.hidden = false;
  h.textContent = "❤️".repeat(Math.max(0, S.hp)) + "🖤".repeat(Math.max(0, DLG_HEARTS - S.hp));
  h.setAttribute("aria-label", t("hearts", {hp:S.hp}));
  $("hudBadge").textContent = "💬 " + S.level;
});

/* ---------- the chat ---------- */
function renderDlg(){
  let box = $("dlgBox");
  const ch = S && S.mode === 12 && S.current && S.current.challenge, d = ch && ch.dlg;
  if(!d){ if(box) box.hidden = true; return; }
  if(!box){ box = document.createElement("div"); box.id = "dlgBox"; box.className = "dlgbox"; box.setAttribute("aria-live", "polite"); $("chTarget").parentElement.before(box); }
  const zh = ch.al === "zh", show = d.lv === "A1" || d.lv === "A2";
  const tx = s => zh && typeof xlSpace === "function" ? xlSpace(s) : s;
  box.hidden = false;
  box.innerHTML = `<div class="dlg-head"><span aria-hidden="true">${d.ico}</span> <b>${esc(d.t)}</b> <small>${d.again ? "🔁 " + esc(t("dAgain")) : (d.ti + 1) + "/" + d.n}</small></div>` +
    d.hist.map((l, i) => `<button class="db ${l.w}" data-dlgsay="${i}" dir="auto"><span class="dt">${esc(tx(l.tx))}</span>` +
      (l.r ? `<small class="dr" dir="ltr">${esc(l.r)}</small>` : "") +
      (l.w === "n" ? `<small class="dm${show ? "" : " hide"}" dir="auto">${esc(l.tr)}</small>` : "") + `</button>`).join("");
  $("chIco").textContent = ch.dvar === "tiles" ? "🧱" : ch.dvar === "gap" ? "🧩" : "💬";
  $("chGame").textContent = ch.dvar === "tiles" ? t("m12n") + " · " + t("dBuild") : ch.dvar === "gap" ? t("m12n") + " · " + t("game.Gap Fill") : t("m12n");
  $("chTarget").parentElement.hidden = false;
}
renderExtras = wrap("renderExtras", "dialog", renderExtras, orig => function(fresh){
  orig(fresh);
  renderDlg();
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-dlgsay]");
  if(!b) return;
  const ch = S && S.current && S.current.challenge, l = ch && ch.dlg && ch.dlg.hist[+b.dataset.dlgsay];
  if(!l) return;
  const m = b.querySelector(".dm.hide"); if(m) m.classList.remove("hide");
  try{ Sound.unlock(); Narrator.say([{text:l.tx.replace(/ (?=[㐀-鿿])|(?<=[㐀-鿿]) /g, ""), lang:ch.al}]); }catch(err){}
});
showOver = wrap("showOver", "dialog", showOver, orig => function(){
  orig();
  if(!S || S.mode !== 12 || !S.dlg) return;
  const d = S.dlg, won = S.status === "conquered";
  $("overTitle").textContent = won ? t("dWinT") : t("dLoseT");
  $("overEmoji").textContent = won ? "💬" : "💀";
  $("overText").textContent = t("dOver", {n:Math.min(d.si, d.order.length), d:d.order.length, r:d.right, a:d.asked});
  $("overIsland").hidden = true;
  if(won) $("overRestart").hidden = false;
  if($("dlgBox")) $("dlgBox").hidden = true;
});
(() => {
  const css = document.createElement("style");
  css.textContent = `
.dlgbox{display:flex;flex-direction:column;gap:8px;padding:10px 14px 4px}
.dlgbox[hidden]{display:none}
.dlg-head{font-size:.9rem;color:var(--muted)}
.dlg-head b{color:var(--ink)}
.db{max-width:86%;text-align:start;font:inherit;border:0;padding:9px 13px;border-radius:18px;cursor:pointer;display:flex;flex-direction:column;gap:2px;line-height:1.35}
.db.n{align-self:flex-start;background:var(--line);color:var(--ink);border-bottom-left-radius:6px}
.db.y{align-self:flex-end;background:#D7F5C4;color:#163A10;border-bottom-right-radius:6px}
.db .dt{font-weight:700;font-size:1.05rem}
.db small{font-size:.8rem;opacity:.75}
.db .dm.hide{display:none}
#dlgHow{margin-top:8px}`;
  document.head.appendChild(css);
})();
renderMenu = wrap("renderMenu", "dialog", renderMenu, orig => function(){
  orig();
  let how = $("dlgHow");
  if(setup.mode === 12){
    if($("clockGroup")) $("clockGroup").hidden = true;
    $("levelTitle").textContent = t("dLv"); $("levelNote").textContent = "";
    if(!how){ how = document.createElement("p"); how.id = "dlgHow"; how.className = "note"; $("levelGroup").appendChild(how); }
    how.hidden = false; how.textContent = t("dHow") + (msScenes().length ? " " + t("msHow") : "");
    let row = $("dlgPickRow");
    if(!row){ row = document.createElement("div"); row.id = "dlgPickRow"; row.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 4px"; row.setAttribute("role", "radiogroup"); how.before(row);
      row.addEventListener("click", e => { const b = e.target.closest("[data-dsc]"); if(!b) return; try{ Sound.tap(); }catch(err){} dlgSetPick(b.dataset.dsc); renderMenu(); }); }
    const ui = dlgUi(), scs = DLG.filter(d => d.lv === setup.level), ms = msPicked(), cur = ms || scs.some(d => d.id === dlgPick) ? dlgPick : "";
    row.hidden = false;
    row.innerHTML = `<button type="button" class="chip ${cur ? "" : "on"}" data-dsc="" aria-pressed="${!cur}">🎬 ${esc(t("dAll"))}</button>` +
      scs.map(d => `<button type="button" class="chip ${cur === d.id ? "on" : ""}" data-dsc="${esc(d.id)}" aria-pressed="${cur === d.id}">${d.ico} ${esc(d.t[ui] || d.t.en)}</button>`).join("") + msChips(ms);
  } else { if(how) how.hidden = true; if($("dlgPickRow")) $("dlgPickRow").hidden = true; }
});
if(window.__PGM_TEST) window.__dlg = {DLG, dlgYs, dlgTx, dlgScenes, dlgSetPick, dlgRunOrder, DLG_RUN, dlgProblems, dlgRepair};
