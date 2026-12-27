/* ===================== Universal file sync (Google Drive, Syncthing, iCloud, Dropbox, local) =====================
   Works everywhere without accounts, OAuth, or proprietary SDKs:
   - Any browser / PWA / iOS: Save & Load a .polymaster.json (or raw PGM1:) backup file.
   - Desktop Chrome / Brave / Edge: File System Access API + IndexedDB handle -> auto-sync to a chosen file
     inside a Google Drive, Syncthing, Dropbox, OneDrive or local folder.
   - Android Capacitor app: native Storage Access Framework (SyncFilePlugin.java) -> Save, Load, and persistent
     auto-sync directly with Google Drive, Syncthing, Nextcloud or local storage (zero extra permissions).
   Safety: 3-way hash check (lastRemoteHash vs remoteHash, lastLocalHash vs localHash). An empty device never
   overwrites a non-empty file, and simultaneous edits on two devices prompt the player to pick a side. */
Object.assign(I18N.en, {
  sy_autoH:"Auto-sync file",
  sy_autoNote:"Pick a file in Google Drive, Syncthing, Dropbox or any folder. Progress saves automatically and loads when newer.",
  sy_new:"New sync file", sy_link:"Use existing file", sy_now:"Sync now", sy_off:"Disconnect",
  sy_fileH:"Backup file",
  sy_fileNote:"Save a file to Google Drive, iCloud, Dropbox or your device, then load it on another device.",
  sy_save:"Save file", sy_load:"Load file", sy_codeH:"Backup code",
  sy_saved:"Backup file saved.", sy_loaded:"Progress loaded from {name}.",
  sy_badFile:"That file is not a valid PolyMaster backup.", sy_err:"Could not access that file.",
  sy_synced:"Synced · {time}", sy_justNow:"just now",
  sy_pushed:"Saved to {name}.", sy_pulled:"Loaded newer progress from {name}.",
  sy_upToDate:"Already up to date.", sy_perm:"Tap Sync now to reconnect {name}.",
  sy_ro:"File is read-only. Pick a writable folder or use Save file.",
  sy_disconnected:"Auto-sync disconnected.",
  sy_pending:"Newer progress found in {name}. Tap Sync now when ready.",
  sy_confT:"Both this device and the file changed",
  sy_confD:"This device: {lxp} XP ({la} answers) · File: {rxp} XP ({ra} answers)",
  sy_useFile:"Use file", sy_keepLocal:"Keep this device",
  sy_confToast:"Sync conflict — open Move progress to choose.",
  sy_badgeOn:"Synced", sy_badgeWarn:"Sync"
});
Object.assign(I18N.es, {
  sy_autoH:"Sincronización automática por archivo",
  sy_autoNote:"Elige un archivo en Google Drive, Syncthing, Dropbox o cualquier carpeta. Tu progreso se guarda solo y se carga cuando hay uno más nuevo.",
  sy_new:"Nuevo archivo", sy_link:"Usar archivo existente", sy_now:"Sincronizar ahora", sy_off:"Desconectar",
  sy_fileH:"Archivo de copia",
  sy_fileNote:"Guarda un archivo en Google Drive, iCloud, Dropbox o tu dispositivo y cárgalo en otro dispositivo.",
  sy_save:"Guardar archivo", sy_load:"Cargar archivo", sy_codeH:"Código de respaldo",
  sy_saved:"Archivo de copia guardado.", sy_loaded:"Progreso cargado desde {name}.",
  sy_badFile:"Ese archivo no es una copia válida de PolyMaster.", sy_err:"No se pudo acceder a ese archivo.",
  sy_synced:"Sincronizado · {time}", sy_justNow:"ahora mismo",
  sy_pushed:"Guardado en {name}.", sy_pulled:"Progreso más reciente cargado desde {name}.",
  sy_upToDate:"Ya está al día.", sy_perm:"Toca Sincronizar ahora para reconectar {name}.",
  sy_ro:"El archivo es de solo lectura. Elige una carpeta con permiso de escritura o usa Guardar archivo.",
  sy_disconnected:"Sincronización desconectada.",
  sy_pending:"Hay progreso más reciente en {name}. Toca Sincronizar ahora cuando quieras.",
  sy_confT:"Hubo cambios en este dispositivo y en el archivo",
  sy_confD:"Este dispositivo: {lxp} XP ({la} respuestas) · Archivo: {rxp} XP ({ra} respuestas)",
  sy_useFile:"Usar archivo", sy_keepLocal:"Conservar este dispositivo",
  sy_confToast:"Conflicto de sincronización — abre Pasar tu progreso para elegir.",
  sy_badgeOn:"Al día", sy_badgeWarn:"Sync"
});

const SYNC_FILE_NAME = "polymaster-sync.json";
const SYNC_META_KEY = "pgm-sync-meta";
const SYNC_DEV_KEY = "pgm-sync-dev";
const SYNC_DB_NAME = "pgm-sync-db";
const SYNC_STORE = "handles";
const SYNC_HANDLE_KEY = "file";

let syncReady = false;
let syncMuted = false;
let syncBusy = false;
let syncPushQueued = false;
let syncPushTimer = null;
let syncLastCheckAt = 0;
let syncHandle = null;
let syncPermNeeded = false;
let syncPendingRemote = false;
let syncConflict = null; // { parsed, kind, uri, name, handle, linking }
let syncLastMsg = null;  // { key, vars, raw }
let syncMeta = null;

function syncHash(str){
  let h = 0x811c9dc5;
  for(let i = 0; i < str.length; i++){
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return "h1:" + (h >>> 0).toString(16) + ":" + str.length;
}

function syncDeviceId(){
  let id = "";
  try{ id = localStorage.getItem(SYNC_DEV_KEY) || ""; }catch(e){}
  if(!id){
    id = "d_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
    try{ localStorage.setItem(SYNC_DEV_KEY, id); }catch(e){}
  }
  return id;
}

function syncLoadMeta(){
  try{
    const m = JSON.parse(localStorage.getItem(SYNC_META_KEY) || "null");
    if(m && typeof m === "object" && (m.kind === "fsa" || m.kind === "saf")) return m;
  }catch(e){}
  return null;
}

function syncSaveMeta(m){
  syncMeta = m;
  try{
    if(m) localStorage.setItem(SYNC_META_KEY, JSON.stringify(m));
    else localStorage.removeItem(SYNC_META_KEY);
  }catch(e){}
}

const syncCap = () => {
  const C = window.Capacitor;
  return C && C.isNativePlatform && C.isNativePlatform() ? C : null;
};

const syncNative = () => {
  const C = syncCap();
  if(!C) return null;
  if(C.Plugins && C.Plugins.SyncFile) return C.Plugins.SyncFile;
  if(C.isPluginAvailable && C.isPluginAvailable("SyncFile") && C.registerPlugin){
    try{ return C.registerPlugin("SyncFile"); }catch(e){}
  }
  return null;
};

const syncHasFSA = () => {
  if(syncCap()) return false;
  try{ if(window.self !== window.top) return false; }catch(e){ return false; }
  return typeof window.showSaveFilePicker === "function" && typeof window.showOpenFilePicker === "function";
};
const syncAutoSupported = () => !!(syncNative() || syncHasFSA());

/* ---------- IndexedDB for FileSystemFileHandle (desktop Chromium) ---------- */
function syncIdbOpen(){
  return new Promise((resolve, reject) => {
    if(typeof indexedDB === "undefined") return reject(new Error("no-idb"));
    const req = indexedDB.open(SYNC_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if(!db.objectStoreNames.contains(SYNC_STORE)) db.createObjectStore(SYNC_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("idb-open"));
  });
}

async function syncIdbGet(){
  try{
    const db = await syncIdbOpen();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(SYNC_STORE, "readonly");
      const req = tx.objectStore(SYNC_STORE).get(SYNC_HANDLE_KEY);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
      tx.oncomplete = () => { try{ db.close(); }catch(e){} };
    });
  }catch(e){ return null; }
}

async function syncIdbSet(handle){
  try{
    const db = await syncIdbOpen();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(SYNC_STORE, "readwrite");
      tx.objectStore(SYNC_STORE).put(handle, SYNC_HANDLE_KEY);
      tx.oncomplete = () => { try{ db.close(); }catch(e){} resolve(); };
      tx.onerror = () => reject(tx.error);
    });
    return true;
  }catch(e){ return false; }
}

async function syncIdbDel(){
  try{
    const db = await syncIdbOpen();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(SYNC_STORE, "readwrite");
      tx.objectStore(SYNC_STORE).delete(SYNC_HANDLE_KEY);
      tx.oncomplete = () => { try{ db.close(); }catch(e){} resolve(); };
      tx.onerror = () => reject(tx.error);
    });
  }catch(e){}
}

/* ---------- Sync payload format & validation ---------- */
function syncInspectCode(code){
  const clean = String(code || "").replace(/\s+/g, "");
  if(!clean.startsWith("PGM1:")) return {ok:false};
  let d;
  try{ d = JSON.parse(b64d(clean.slice(5))); }catch(e){ return {ok:false}; }
  if(!d || !validBackupRun(d.s)) return {ok:false};
  const next = backupProfile(d.p);
  if(!next) return {ok:false};
  const bankN = Object.keys(next.bank || {}).length;
  const hasProgress = !!(d.s || next.answered > 0 || next.xp > 0 || bankN > 0);
  return {
    ok:true, code:clean, hash:syncHash(clean),
    xp:next.xp || 0, answered:next.answered || 0, streak:next.streak || 0,
    hasProgress
  };
}

function syncSerialize(ts){
  const code = exportCode();
  const updatedAt = ts || Date.now();
  const payload = {
    app:"PolyMaster",
    v:1,
    updatedAt,
    device:syncDeviceId(),
    stats:{
      xp:profile.xp || 0,
      answered:profile.answered || 0,
      streak:typeof liveStreak === "function" ? liveStreak() : (profile.streak || 0)
    },
    code
  };
  return { text:JSON.stringify(payload, null, 2), code, hash:syncHash(code), updatedAt };
}

function syncParse(raw){
  const text = String(raw || "").trim();
  if(!text) return {ok:true, empty:true};
  if(text.startsWith("PGM1:")){
    const info = syncInspectCode(text);
    if(!info.ok) return {ok:false};
    return Object.assign(info, {empty:false, updatedAt:0, device:""});
  }
  let obj;
  try{ obj = JSON.parse(text); }catch(e){ return {ok:false}; }
  if(!obj || typeof obj !== "object" || typeof obj.code !== "string") return {ok:false};
  const info = syncInspectCode(obj.code);
  if(!info.ok) return {ok:false};
  return Object.assign(info, {
    empty:false,
    updatedAt:Number.isFinite(obj.updatedAt) ? obj.updatedAt : 0,
    device:typeof obj.device === "string" ? obj.device : ""
  });
}

function syncIsEmptyLocal(){
  const hasRun = !!(S && !(typeof TP !== "undefined" && TP.on));
  return !hasRun && (profile.answered || 0) === 0 && (profile.xp || 0) === 0 && Object.keys(profile.bank || {}).length === 0;
}

function syncOnMenu(){
  const m = $("menu");
  return !!(m && !m.hidden);
}

/* ---------- Low-level read/write for linked file ---------- */
async function syncEnsureFsaPerm(handle, interactive){
  if(!handle || typeof handle.queryPermission !== "function") return true;
  const opts = {mode:"readwrite"};
  try{
    if(await handle.queryPermission(opts) === "granted") return true;
    if(!interactive) return false;
    return (await handle.requestPermission(opts)) === "granted";
  }catch(e){ return false; }
}

async function syncReadLinked(interactive){
  if(!syncMeta) return {ok:false, reason:"unlinked"};
  if(syncMeta.kind === "saf"){
    const plug = syncNative();
    if(!plug || !syncMeta.uri) return {ok:false, reason:"unavailable"};
    try{
      const res = await plug.readFile({uri:syncMeta.uri});
      return {ok:true, text:String(res && res.content || ""), name:(res && res.name) || syncMeta.name || SYNC_FILE_NAME};
    }catch(e){
      return {ok:false, reason:"err", err:e};
    }
  }
  if(syncMeta.kind === "fsa"){
    if(!syncHandle) syncHandle = await syncIdbGet();
    if(!syncHandle) return {ok:false, reason:"perm"};
    const ok = await syncEnsureFsaPerm(syncHandle, interactive);
    if(!ok) return {ok:false, reason:"perm"};
    try{
      const file = await syncHandle.getFile();
      const text = await file.text();
      return {ok:true, text, name:file.name || syncHandle.name || syncMeta.name || SYNC_FILE_NAME};
    }catch(e){
      return {ok:false, reason:"err", err:e};
    }
  }
  return {ok:false, reason:"unknown"};
}

async function syncWriteLinked(text, interactive){
  if(!syncMeta) return {ok:false, reason:"unlinked"};
  if(syncMeta.kind === "saf"){
    const plug = syncNative();
    if(!plug || !syncMeta.uri) return {ok:false, reason:"unavailable"};
    try{
      await plug.writeFile({uri:syncMeta.uri, content:text});
      return {ok:true};
    }catch(e){
      const msg = String(e && e.message || e || "");
      return {ok:false, reason:/read.?only|permission|security/i.test(msg) ? "ro" : "err", err:e};
    }
  }
  if(syncMeta.kind === "fsa"){
    if(!syncHandle) syncHandle = await syncIdbGet();
    if(!syncHandle) return {ok:false, reason:"perm"};
    const ok = await syncEnsureFsaPerm(syncHandle, interactive);
    if(!ok) return {ok:false, reason:"perm"};
    try{
      const w = await syncHandle.createWritable();
      await w.write(text);
      await w.close();
      return {ok:true};
    }catch(e){
      return {ok:false, reason:"err", err:e};
    }
  }
  return {ok:false, reason:"unknown"};
}

/* ---------- Apply remote code safely ---------- */
function syncApplyRemote(code){
  syncMuted = true;
  let ok = false;
  try{
    ok = importCode(code);
    if(ok){
      try{ if(typeof stoApply === "function") stoApply(); }catch(e){}
      try{ if(typeof jbSync === "function") jbSync(); }catch(e){}
    }
  }finally{
    syncMuted = false;
  }
  return ok;
}

/* ---------- UI status & rendering ---------- */
function syncFormatTime(ts){
  if(!ts) return "";
  if(Date.now() - ts < 60000) return t("sy_justNow");
  try{
    return new Date(ts).toLocaleTimeString(UI.code || undefined, {hour:"numeric", minute:"2-digit"});
  }catch(e){
    const d = new Date(ts);
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }
}

function syncSetMsg(key, vars){
  syncLastMsg = key ? {key, vars:vars || {}} : null;
  syncRenderUI();
}

function syncRenderUI(){
  const autoBox = $("syncAutoBox");
  if(!autoBox) return;
  const supported = syncAutoSupported();
  autoBox.hidden = !supported;
  const badge = $("syncBadge");
  const unlinked = $("syncUnlinked");
  const linked = $("syncLinked");
  const confBox = $("syncConflict");
  const dot = $("syncDot");
  const nameEl = $("syncFileName");
  const msgEl = $("syncAutoMsg");
  if(!supported){
    if(badge) badge.hidden = true;
    return;
  }
  const hasLink = !!syncMeta;
  if(unlinked) unlinked.hidden = hasLink || !!syncConflict;
  if(linked) linked.hidden = !hasLink;
  if(nameEl && hasLink) nameEl.textContent = syncMeta.name || SYNC_FILE_NAME;

  const warn = !!(syncConflict || syncPermNeeded || syncPendingRemote);
  if(dot){
    dot.className = "sy-dot" + (syncBusy ? " busy" : warn ? " warn" : "");
  }
  if(badge){
    if(!hasLink && !syncConflict){
      badge.hidden = true;
    } else {
      badge.hidden = false;
      badge.className = "sy-badge" + (warn ? " warn" : "");
      badge.textContent = t(warn ? "sy_badgeWarn" : "sy_badgeOn");
    }
  }

  if(confBox){
    confBox.hidden = !syncConflict;
    if(syncConflict){
      const r = syncConflict.parsed;
      const desc = $("syncConfDesc");
      if(desc){
        desc.textContent = t("sy_confD", {
          lxp:(profile.xp || 0).toLocaleString("en-US"),
          la:profile.answered || 0,
          rxp:(r.xp || 0).toLocaleString("en-US"),
          ra:r.answered || 0
        });
      }
    }
  }

  if(msgEl){
    if(syncLastMsg){
      msgEl.textContent = t(syncLastMsg.key, syncLastMsg.vars);
    } else if(syncPermNeeded && hasLink){
      msgEl.textContent = t("sy_perm", {name:syncMeta.name || SYNC_FILE_NAME});
    } else if(syncPendingRemote && hasLink){
      msgEl.textContent = t("sy_pending", {name:syncMeta.name || SYNC_FILE_NAME});
    } else if(hasLink && syncMeta.lastSyncAt){
      msgEl.textContent = t("sy_synced", {time:syncFormatTime(syncMeta.lastSyncAt)});
    } else {
      msgEl.textContent = "";
    }
  }
}

/* ---------- Core 3-way sync engine ---------- */
async function syncCheck(interactive){
  if(!syncMeta || syncBusy) return {status:"skip"};
  if(typeof TP !== "undefined" && TP.on) return {status:"skip"};
  if(syncConflict && !interactive) return {status:"conflict"};
  syncBusy = true;
  syncLastCheckAt = Date.now();
  syncRenderUI();
  try{
    const rd = await syncReadLinked(interactive);
    if(!rd.ok){
      if(rd.reason === "perm"){
        syncPermNeeded = true;
        syncSetMsg("sy_perm", {name:syncMeta.name || SYNC_FILE_NAME});
        return {status:"perm"};
      }
      if(interactive) syncSetMsg("sy_err");
      return {status:"err"};
    }
    syncPermNeeded = false;
    if(rd.name && rd.name !== syncMeta.name){
      syncMeta.name = rd.name;
      syncSaveMeta(syncMeta);
    }
    const parsed = syncParse(rd.text);
    if(!parsed.ok){
      if(interactive) syncSetMsg("sy_badFile");
      return {status:"bad"};
    }

    const localCode = exportCode();
    const localHash = syncHash(localCode);
    const localEmpty = syncIsEmptyLocal();
    const localDirty = !!(syncMeta.localDirtyAt || (syncMeta.lastLocalHash && localHash !== syncMeta.lastLocalHash));
    const remoteEmpty = !!parsed.empty;
    const remoteChanged = !remoteEmpty && parsed.hash !== syncMeta.lastRemoteHash;

    // 1. Remote matches current local state already
    if(!remoteEmpty && parsed.hash === localHash){
      syncMeta.lastRemoteHash = parsed.hash;
      syncMeta.lastLocalHash = localHash;
      syncMeta.lastSyncAt = Date.now();
      syncMeta.localDirtyAt = 0;
      syncPendingRemote = false;
      syncConflict = null;
      syncSaveMeta(syncMeta);
      syncSetMsg(interactive ? "sy_upToDate" : null);
      return {status:"same"};
    }

    // 2. Empty remote file -> write local state (unless local is empty AND we previously synced data)
    if(remoteEmpty){
      if(localEmpty && syncMeta.lastRemoteHash) return {status:"skip"};
      return await syncWriteCurrent(interactive, false);
    }

    // 3. Remote changed on another device
    if(remoteChanged){
      // Safe to auto-pull if local has no unsynced edits or local is empty
      if(!localDirty || localEmpty){
        if(!interactive && !syncOnMenu()){
          syncPendingRemote = true;
          syncSetMsg("sy_pending", {name:syncMeta.name || SYNC_FILE_NAME});
          return {status:"pending"};
        }
        if(!syncApplyRemote(parsed.code)){
          syncSetMsg(importError || "sy_badFile");
          return {status:"bad"};
        }
        syncMeta.lastRemoteHash = parsed.hash;
        syncMeta.lastLocalHash = syncHash(exportCode());
        syncMeta.lastSyncAt = Date.now();
        syncMeta.localDirtyAt = 0;
        syncPendingRemote = false;
        syncConflict = null;
        syncSaveMeta(syncMeta);
        const name = syncMeta.name || SYNC_FILE_NAME;
        syncSetMsg("sy_pulled", {name});
        try{ toast("☁️ " + t("sy_pulled", {name}), "badge"); }catch(e){}
        return {status:"pulled"};
      }
      // Both sides changed since last sync -> let the user pick
      syncConflict = {parsed, linking:false};
      syncPendingRemote = false;
      syncLastMsg = null;
      syncRenderUI();
      if(!interactive){
        try{ toast("☁️ " + t("sy_confToast"), "badge"); }catch(e){}
      }
      return {status:"conflict"};
    }

    // 4. Remote did NOT change since last sync; push if local is dirty
    if(localDirty){
      if(localEmpty && syncMeta.lastRemoteHash){
        // Guard: never overwrite a non-empty sync file with brand-new empty progress
        return {status:"skip"};
      }
      return await syncWriteCurrent(interactive, false);
    }

    // 5. Neither changed
    syncMeta.lastSyncAt = Date.now();
    syncPendingRemote = false;
    syncSaveMeta(syncMeta);
    syncSetMsg(interactive ? "sy_upToDate" : null);
    return {status:"same"};
  }finally{
    syncBusy = false;
    syncRenderUI();
    if(syncPushQueued && !syncConflict && !syncPermNeeded){
      syncPushQueued = false;
      syncSchedulePush(1200);
    }
  }
}

async function syncWriteCurrent(interactive, force){
  const ser = syncSerialize();
  const wr = await syncWriteLinked(ser.text, interactive);
  if(!wr.ok){
    if(wr.reason === "perm"){
      syncPermNeeded = true;
      syncSetMsg("sy_perm", {name:syncMeta.name || SYNC_FILE_NAME});
      return {status:"perm"};
    }
    if(wr.reason === "ro"){
      syncSetMsg("sy_ro");
      return {status:"ro"};
    }
    if(interactive || force) syncSetMsg("sy_err");
    return {status:"err"};
  }
  syncPermNeeded = false;
  syncPendingRemote = false;
  syncConflict = null;
  syncMeta.lastRemoteHash = ser.hash;
  syncMeta.lastLocalHash = ser.hash;
  syncMeta.lastSyncAt = ser.updatedAt;
  syncMeta.localDirtyAt = 0;
  syncSaveMeta(syncMeta);
  const name = syncMeta.name || SYNC_FILE_NAME;
  if(interactive || force) syncSetMsg("sy_pushed", {name});
  else syncLastMsg = null;
  return {status:"pushed"};
}

function syncSchedulePush(delay){
  if(!syncReady || syncMuted || !syncMeta) return;
  if(typeof TP !== "undefined" && TP.on) return;
  clearTimeout(syncPushTimer);
  syncPushTimer = setTimeout(() => {
    syncPushTimer = null;
    if(!syncMeta || syncConflict || syncPermNeeded) return;
    if(syncBusy){ syncPushQueued = true; return; }
    syncCheck(false);
  }, delay == null ? 2500 : delay);
}

function syncMarkDirty(){
  if(!syncReady || syncMuted || !syncMeta) return;
  if(typeof TP !== "undefined" && TP.on) return;
  const nowHash = syncHash(exportCode());
  if(nowHash === syncMeta.lastLocalHash) return;
  if(!syncMeta.localDirtyAt){
    syncMeta.localDirtyAt = Date.now();
    syncSaveMeta(syncMeta);
  }
  syncSchedulePush(2500);
}

/* ---------- Linking new / existing auto-sync file ---------- */
async function syncPickNew(){
  const plug = syncNative();
  const ser = syncSerialize();
  if(plug){
    try{
      const res = await plug.pickSyncFile({mode:"create", suggestedName:SYNC_FILE_NAME, content:ser.text});
      if(!res || res.cancelled) return;
      syncSaveMeta({
        kind:"saf", uri:res.uri, name:res.name || SYNC_FILE_NAME,
        lastRemoteHash:ser.hash, lastLocalHash:ser.hash,
        lastSyncAt:ser.updatedAt, localDirtyAt:0
      });
      syncPermNeeded = false; syncPendingRemote = false; syncConflict = null;
      syncSetMsg("sy_pushed", {name:syncMeta.name});
      try{ Sound.unlock(); Sound.tap(); }catch(e){}
      return;
    }catch(e){ syncSetMsg("sy_err"); return; }
  }
  if(syncHasFSA()){
    try{
      const handle = await window.showSaveFilePicker({
        suggestedName:SYNC_FILE_NAME,
        types:[{description:"PolyMaster backup", accept:{"application/json":[".json"]}}]
      });
      const w = await handle.createWritable();
      await w.write(ser.text);
      await w.close();
      syncHandle = handle;
      await syncIdbSet(handle);
      syncSaveMeta({
        kind:"fsa", name:handle.name || SYNC_FILE_NAME,
        lastRemoteHash:ser.hash, lastLocalHash:ser.hash,
        lastSyncAt:ser.updatedAt, localDirtyAt:0
      });
      syncPermNeeded = false; syncPendingRemote = false; syncConflict = null;
      syncSetMsg("sy_pushed", {name:syncMeta.name});
      try{ Sound.unlock(); Sound.tap(); }catch(e){}
    }catch(e){
      if(e && e.name === "AbortError") return;
      syncSetMsg("sy_err");
    }
  }
}

async function syncPickExisting(){
  const plug = syncNative();
  let picked = null;
  if(plug){
    try{
      const res = await plug.pickSyncFile({mode:"open"});
      if(!res || res.cancelled) return;
      picked = {kind:"saf", uri:res.uri, name:res.name || SYNC_FILE_NAME, text:String(res.content || ""), handle:null};
    }catch(e){ syncSetMsg("sy_err"); return; }
  } else if(syncHasFSA()){
    try{
      const handles = await window.showOpenFilePicker({
        multiple:false,
        types:[{description:"PolyMaster backup", accept:{"application/json":[".json"], "text/plain":[".txt"]}}]
      });
      const handle = handles && handles[0];
      if(!handle) return;
      const ok = await syncEnsureFsaPerm(handle, true);
      if(!ok){ syncSetMsg("sy_perm", {name:handle.name || SYNC_FILE_NAME}); return; }
      const file = await handle.getFile();
      picked = {kind:"fsa", uri:"", name:file.name || handle.name || SYNC_FILE_NAME, text:await file.text(), handle};
    }catch(e){
      if(e && e.name === "AbortError") return;
      syncSetMsg("sy_err");
      return;
    }
  }
  if(!picked) return;

  const parsed = syncParse(picked.text);
  if(!parsed.ok){
    syncSetMsg("sy_badFile");
    return;
  }

  const commitLink = async (lastRemoteHash, lastLocalHash, lastSyncAt) => {
    if(picked.kind === "fsa"){
      syncHandle = picked.handle;
      await syncIdbSet(picked.handle);
      syncSaveMeta({kind:"fsa", name:picked.name, lastRemoteHash, lastLocalHash, lastSyncAt, localDirtyAt:0});
    } else {
      syncSaveMeta({kind:"saf", uri:picked.uri, name:picked.name, lastRemoteHash, lastLocalHash, lastSyncAt, localDirtyAt:0});
    }
    syncPermNeeded = false; syncPendingRemote = false; syncConflict = null;
  };

  const localCode = exportCode();
  const localHash = syncHash(localCode);
  const localEmpty = syncIsEmptyLocal();

  // Case 1: Empty file -> push local into it and link
  if(parsed.empty){
    await commitLink("", localHash, Date.now());
    await syncWriteCurrent(true, true);
    return;
  }

  // Case 2: Already identical -> link immediately
  if(parsed.hash === localHash){
    await commitLink(parsed.hash, localHash, Date.now());
    syncSetMsg("sy_upToDate");
    return;
  }

  // Case 3: Local device is fresh/empty and file has progress -> pull immediately and link
  if(localEmpty && parsed.hasProgress){
    if(!syncApplyRemote(parsed.code)){ syncSetMsg(importError || "sy_badFile"); return; }
    await commitLink(parsed.hash, syncHash(exportCode()), Date.now());
    syncSetMsg("sy_pulled", {name:picked.name});
    try{ Sound.unlock(); Sound.levelUp(); toast("☁️ " + t("sy_pulled", {name:picked.name}), "badge"); }catch(e){}
    return;
  }

  // Case 4: File is empty progress and local has progress -> push local and link
  if(!parsed.hasProgress && !localEmpty){
    await commitLink(parsed.hash, localHash, Date.now());
    await syncWriteCurrent(true, true);
    return;
  }

  // Case 5: Both have different real progress -> show conflict chooser before overwriting either!
  syncConflict = {parsed, linking:true, picked};
  syncLastMsg = null;
  syncRenderUI();
}

async function syncResolveConflict(choice){
  if(!syncConflict) return;
  const conf = syncConflict;
  const commitPicked = async (remoteHash, localHash) => {
    if(!(conf.linking && conf.picked)) return;
    const p = conf.picked;
    if(p.kind === "fsa"){
      syncHandle = p.handle;
      await syncIdbSet(p.handle);
      syncSaveMeta({kind:"fsa", name:p.name, lastRemoteHash:remoteHash, lastLocalHash:localHash, lastSyncAt:Date.now(), localDirtyAt:0});
    } else {
      syncSaveMeta({kind:"saf", uri:p.uri, name:p.name, lastRemoteHash:remoteHash, lastLocalHash:localHash, lastSyncAt:Date.now(), localDirtyAt:0});
    }
  };
  if(choice === "file"){
    if(!syncApplyRemote(conf.parsed.code)){ syncSetMsg(importError || "sy_badFile"); return; }
    syncConflict = null;
    const nowLocalHash = syncHash(exportCode());
    await commitPicked(conf.parsed.hash, nowLocalHash);
    if(syncMeta){
      syncMeta.lastRemoteHash = conf.parsed.hash;
      syncMeta.lastLocalHash = nowLocalHash;
      syncMeta.lastSyncAt = Date.now();
      syncMeta.localDirtyAt = 0;
      syncSaveMeta(syncMeta);
    }
    const name = (syncMeta && syncMeta.name) || SYNC_FILE_NAME;
    syncSetMsg("sy_pulled", {name});
    try{ Sound.unlock(); Sound.levelUp(); toast("☁️ " + t("sy_pulled", {name}), "badge"); }catch(e){}
  } else {
    syncConflict = null;
    await commitPicked(conf.parsed.hash, syncHash(exportCode()));
    await syncWriteCurrent(true, true);
    syncRenderUI();
  }
}

async function syncDisconnect(){
  clearTimeout(syncPushTimer);
  const old = syncMeta;
  syncSaveMeta(null);
  syncHandle = null;
  syncPermNeeded = false;
  syncPendingRemote = false;
  syncConflict = null;
  await syncIdbDel();
  if(old && old.kind === "saf" && old.uri){
    const plug = syncNative();
    if(plug && plug.releaseFile){ try{ await plug.releaseFile({uri:old.uri}); }catch(e){} }
  }
  syncSetMsg("sy_disconnected");
}

/* ---------- One-time Save / Load backup file (works everywhere) ---------- */
function syncSetFileMsg(key, vars){
  const el = $("syncFileMsg");
  if(el) el.textContent = key ? t(key, vars) : "";
}

async function syncSaveOneTime(){
  const ser = syncSerialize();
  const plug = syncNative();
  if(plug){
    try{
      const res = await plug.saveOneTime({suggestedName:SYNC_FILE_NAME, content:ser.text});
      if(!res || res.cancelled) return;
      syncSetFileMsg("sy_saved");
      try{ Sound.unlock(); Sound.tap(); }catch(e){}
      return;
    }catch(e){ syncSetFileMsg("sy_err"); return; }
  }
  if(syncHasFSA()){
    try{
      const handle = await window.showSaveFilePicker({
        suggestedName:SYNC_FILE_NAME,
        types:[{description:"PolyMaster backup", accept:{"application/json":[".json"]}}]
      });
      const w = await handle.createWritable();
      await w.write(ser.text);
      await w.close();
      syncSetFileMsg("sy_saved");
      try{ Sound.unlock(); Sound.tap(); }catch(e){}
      return;
    }catch(e){
      if(e && e.name === "AbortError") return;
    }
  }
  // Universal browser fallback: Blob download
  try{
    const blob = new Blob([ser.text], {type:"application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = SYNC_FILE_NAME;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => { try{ URL.revokeObjectURL(url); }catch(e){} }, 5000);
    syncSetFileMsg("sy_saved");
    try{ Sound.unlock(); Sound.tap(); }catch(e){}
  }catch(e){
    syncSetFileMsg("sy_err");
  }
}

function syncImportFromText(text, name){
  const parsed = syncParse(text);
  if(!parsed.ok || parsed.empty){
    syncSetFileMsg("sy_badFile");
    return false;
  }
  if(!syncApplyRemote(parsed.code)){
    syncSetFileMsg(importError || "sy_badFile");
    return false;
  }
  const label = name || SYNC_FILE_NAME;
  syncSetFileMsg("sy_loaded", {name:label});
  try{ Sound.unlock(); Sound.levelUp(); toast("💾 " + t("sy_loaded", {name:label}), "badge"); }catch(e){}
  if(syncMeta) syncMarkDirty();
  return true;
}

async function syncLoadOneTime(){
  const plug = syncNative();
  if(plug){
    try{
      const res = await plug.openOneTime();
      if(!res || res.cancelled) return;
      syncImportFromText(String(res.content || ""), res.name || SYNC_FILE_NAME);
      return;
    }catch(e){ syncSetFileMsg("sy_err"); return; }
  }
  if(syncHasFSA()){
    try{
      const handles = await window.showOpenFilePicker({
        multiple:false,
        types:[{description:"PolyMaster backup", accept:{"application/json":[".json"], "text/plain":[".txt"]}}]
      });
      const handle = handles && handles[0];
      if(!handle) return;
      const file = await handle.getFile();
      syncImportFromText(await file.text(), file.name || SYNC_FILE_NAME);
      return;
    }catch(e){
      if(e && e.name === "AbortError") return;
    }
  }
  const inp = $("syncFileInput");
  if(inp){ inp.value = ""; inp.click(); }
}

/* ---------- Event wiring & wrappers ---------- */
if($("syncNewBtn")) $("syncNewBtn").addEventListener("click", () => { syncPickNew(); });
if($("syncLinkBtn")) $("syncLinkBtn").addEventListener("click", () => { syncPickExisting(); });
if($("syncNowBtn")) $("syncNowBtn").addEventListener("click", () => { syncCheck(true); });
if($("syncOffBtn")) $("syncOffBtn").addEventListener("click", () => { syncDisconnect(); });
if($("syncUseFileBtn")) $("syncUseFileBtn").addEventListener("click", () => { syncResolveConflict("file"); });
if($("syncKeepLocalBtn")) $("syncKeepLocalBtn").addEventListener("click", () => { syncResolveConflict("local"); });
if($("saveFileBtn")) $("saveFileBtn").addEventListener("click", () => { syncSaveOneTime(); });
if($("loadFileBtn")) $("loadFileBtn").addEventListener("click", () => { syncLoadOneTime(); });
if($("syncFileInput")) $("syncFileInput").addEventListener("change", e => {
  const file = e.target.files && e.target.files[0];
  if(!file) return;
  const done = text => syncImportFromText(text, file.name);
  if(typeof file.text === "function") file.text().then(done, () => syncSetFileMsg("sy_err"));
  else {
    const r = new FileReader();
    r.onload = () => done(String(r.result || ""));
    r.onerror = () => syncSetFileMsg("sy_err");
    r.readAsText(file);
  }
});

document.addEventListener("visibilitychange", () => {
  if(!syncReady || !syncMeta) return;
  if(document.visibilityState === "hidden"){
    if(syncMeta.localDirtyAt && !syncBusy && !syncConflict && !syncPermNeeded){
      clearTimeout(syncPushTimer);
      syncCheck(false);
    }
  } else if(document.visibilityState === "visible"){
    if(Date.now() - syncLastCheckAt > 15000 && !syncBusy){
      syncCheck(false);
    }
  }
});

save = wrap("save", "sync", save, orig => function(){
  const r = orig.apply(this, arguments);
  syncMarkDirty();
  return r;
});
saveProfile = wrap("saveProfile", "sync", saveProfile, orig => function(){
  const r = orig.apply(this, arguments);
  syncMarkDirty();
  return r;
});
applyI18n = wrap("applyI18n", "sync", applyI18n, orig => function(){
  const r = orig.apply(this, arguments);
  syncRenderUI();
  return r;
});
showMenu = wrap("showMenu", "sync", showMenu, orig => function(){
  const r = orig.apply(this, arguments);
  if(syncPendingRemote && !syncBusy) syncCheck(false);
  return r;
});

function syncBoot(){
  syncMeta = syncLoadMeta();
  syncReady = true;
  syncRenderUI();
  if(!syncMeta) return;
  if(window.__PGM_TEST && !window.__SYNC_BOOT) return;
  setTimeout(() => { if(syncMeta && !syncBusy) syncCheck(false); }, 800);
}

if(window.__PGM_TEST) window.__sync = {
  hash:syncHash, serialize:syncSerialize, parse:syncParse, inspect:syncInspectCode,
  isEmptyLocal:syncIsEmptyLocal, check:syncCheck, boot:syncBoot, render:syncRenderUI,
  pickNew:syncPickNew, pickExisting:syncPickExisting, resolve:syncResolveConflict,
  disconnect:syncDisconnect, saveOneTime:syncSaveOneTime, loadOneTime:syncLoadOneTime,
  importText:syncImportFromText, markDirty:syncMarkDirty,
  get meta(){ return syncMeta; }, set meta(v){ syncSaveMeta(v); },
  get handle(){ return syncHandle; }, set handle(v){ syncHandle = v; },
  get conflict(){ return syncConflict; }, get permNeeded(){ return syncPermNeeded; },
  get pending(){ return syncPendingRemote; }, get ready(){ return syncReady; }
};
