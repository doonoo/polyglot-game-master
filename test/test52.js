/* Universal file sync (Google Drive, Syncthing, iCloud, Dropbox, local + Android SAF). */
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path");
const { JSDOM } = require("jsdom");
const html = fs.readFileSync(path.join(__dirname, "..", "www", "index.html"), "utf8");

function boot(extra, ls){
  const errs = [];
  const dom = new JSDOM(html, {
    runScripts:"dangerously", pretendToBeVisual:true, url:"https://example.test/",
    beforeParse(w){
      w.__PGM_TEST = true;
      w.matchMedia = () => ({matches:false, addEventListener(){}, removeEventListener(){}});
      w.scrollTo = w.HTMLElement.prototype.scrollIntoView = () => {};
      w.HTMLCanvasElement.prototype.getContext = () => new Proxy({}, {get:() => () => ({addColorStop(){}})});
      for(const k in ls || {}) w.localStorage.setItem(k, ls[k]);
      Object.assign(w, extra || {});
      w.addEventListener("error", e => errs.push(e.message));
    }
  });
  const w = dom.window, d = w.document, $ = id => d.getElementById(id);
  return {w, d, $, P:w.__pgm, SY:w.__sync, errs};
}

function makeMockHandle(name, initialText, permState){
  const box = {text:initialText || "", perm:permState || "granted", writes:0, reqs:0};
  const handle = {
    name,
    async queryPermission(){ return box.perm; },
    async requestPermission(){ box.reqs++; box.perm = "granted"; return "granted"; },
    async getFile(){ return {name, async text(){ return box.text; }}; },
    async createWritable(){
      let pending = "";
      return {
        async write(s){ pending = String(s); },
        async close(){ box.text = pending; box.writes++; }
      };
    }
  };
  return {handle, box};
}

function playSome(g, count){
  const {$, P} = g;
  $("startBtn").click();
  for(let i = 0; i < count; i++){
    const ch = P.S.current.challenge;
    $("answer").value = P.variantsOf(ch)[0];
    $("submitBtn").click();
  }
  $("menuBtn").click();
}

(async () => {
  /* ---------- 1. Fallback browser (no FSA, no Capacitor): serialize, parse, one-time load ---------- */
  {
    const g1 = boot();
    assert.equal(g1.$("syncAutoBox").hidden, true, "auto-sync hidden without FSA or Capacitor");
    assert.equal(g1.$("syncFileBox").hidden, false, "backup file box always visible");
    playSome(g1, 4);
    const xp1 = g1.P.profile.xp, ans1 = g1.P.profile.answered;
    assert.ok(xp1 > 0 && ans1 >= 4, "player earned progress");

    const ser = g1.SY.serialize();
    const parsedJson = g1.SY.parse(ser.text);
    assert.equal(parsedJson.ok, true);
    assert.equal(parsedJson.empty, false);
    assert.equal(parsedJson.xp, xp1);
    assert.equal(parsedJson.answered, ans1);

    const rawCode = g1.P.exportCode();
    const parsedRaw = g1.SY.parse(rawCode);
    assert.equal(parsedRaw.ok, true);
    assert.equal(parsedRaw.xp, xp1);
    assert.equal(parsedRaw.hash, parsedJson.hash);

    assert.equal(g1.SY.parse("not a backup").ok, false);
    assert.equal(g1.SY.parse('{"app":"PolyMaster","code":"PGM1:bad"}').ok, false);
    assert.equal(g1.SY.parse("   ").empty, true);

    // Load JSON file on a second clean device
    const g2 = boot();
    assert.equal(g2.SY.isEmptyLocal(), true);
    assert.equal(g2.SY.importText("garbage", "bad.json"), false);
    assert.match(g2.$("syncFileMsg").textContent, /not a valid/i);
    assert.equal(g2.P.profile.xp, 0);

    assert.equal(g2.SY.importText(ser.text, "drive-backup.json"), true);
    assert.equal(g2.P.profile.xp, xp1);
    assert.equal(g2.P.profile.answered, ans1);
    assert.match(g2.$("syncFileMsg").textContent, /drive-backup\.json/);

    // Load raw PGM1: file on a third clean device
    const g3 = boot();
    assert.equal(g3.SY.importText(rawCode, "code.txt"), true);
    assert.equal(g3.P.profile.xp, xp1);
    assert.deepEqual(g1.errs, []);
    assert.deepEqual(g2.errs, []);
    assert.deepEqual(g3.errs, []);
    g1.w.close(); g2.w.close(); g3.w.close();
  }

  /* ---------- 2. Desktop FSA backend: new file, auto-push, auto-pull, pending in-game, conflict, perm, disconnect ---------- */
  {
    const shared = makeMockHandle("polymaster-sync.json", "", "granted");
    const devA = boot({
      showSaveFilePicker: async () => shared.handle,
      showOpenFilePicker: async () => [shared.handle]
    });
    assert.equal(devA.$("syncAutoBox").hidden, false, "auto-sync visible with FSA");
    playSome(devA, 3);
    const xpA1 = devA.P.profile.xp;

    // Create new sync file
    await devA.SY.pickNew();
    assert.equal(shared.box.writes, 1);
    assert.equal(devA.$("syncLinked").hidden, false);
    assert.equal(devA.$("syncFileName").textContent, "polymaster-sync.json");
    assert.equal(devA.$("syncBadge").hidden, false);
    assert.equal(devA.SY.parse(shared.box.text).xp, xpA1);

    // Device B (brand-new empty) links existing file -> auto-pulls without conflict!
    const devB = boot({
      showSaveFilePicker: async () => shared.handle,
      showOpenFilePicker: async () => [shared.handle]
    });
    assert.equal(devB.SY.isEmptyLocal(), true);
    await devB.SY.pickExisting();
    assert.equal(devB.P.profile.xp, xpA1, "empty device B auto-pulled from existing file");
    assert.equal(devB.SY.conflict, null);
    assert.equal(shared.box.writes, 1, "empty device B did not overwrite file");

    // Device B plays more -> check(false) pushes newer state to shared file
    playSome(devB, 2);
    const xpB2 = devB.P.profile.xp;
    assert.ok(xpB2 > xpA1);
    const pushRes = await devB.SY.check(false);
    assert.equal(pushRes.status, "pushed");
    assert.equal(devB.SY.parse(shared.box.text).xp, xpB2);

    // Device A is currently mid-game (#menu hidden) -> remote change queues pending instead of interrupting!
    devA.$("startBtn").click();
    assert.equal(devA.$("menu").hidden, true);
    // Reset local dirty so A looks clean before checking remote
    devA.SY.meta = Object.assign({}, devA.SY.meta, {localDirtyAt:0, lastLocalHash:devA.SY.hash(devA.P.exportCode())});
    const pendRes = await devA.SY.check(false);
    assert.equal(pendRes.status, "pending", "in-game pull should defer until menu");
    assert.equal(devA.SY.pending, true);
    assert.equal(devA.P.profile.xp, xpA1, "XP unchanged mid-game");

    // Returning to menu triggers automatic pull!
    devA.$("menuBtn").click();
    await new Promise(r => setTimeout(r, 30));
    assert.equal(devA.P.profile.xp, xpB2, "returning to menu pulled newer progress");
    assert.equal(devA.SY.pending, false);

    // Conflict: both Device A and Device B make independent edits offline
    playSome(devB, 2);
    const xpB3 = devB.P.profile.xp;
    await devB.SY.check(false);
    assert.equal(devB.SY.parse(shared.box.text).xp, xpB3);

    playSome(devA, 4);
    const xpA3 = devA.P.profile.xp;
    const confRes = await devA.SY.check(false);
    assert.equal(confRes.status, "conflict", "diverged edits trigger conflict instead of overwrite");
    assert.equal(devA.$("syncConflict").hidden, false);
    assert.equal(devA.SY.parse(shared.box.text).xp, xpB3, "remote file preserved during conflict");

    // Resolve by keeping local device -> pushes A's progress
    await devA.SY.resolve("local");
    assert.equal(devA.SY.conflict, null);
    assert.equal(devA.$("syncConflict").hidden, true);
    assert.equal(devA.SY.parse(shared.box.text).xp, xpA3);

    // Permission prompt after browser restart
    shared.box.perm = "prompt";
    const permRes = await devB.SY.check(false);
    assert.equal(permRes.status, "perm");
    assert.equal(devB.SY.permNeeded, true);
    assert.equal(shared.box.reqs, 0, "background check must not prompt");

    // Manual Sync now requests permission and pulls A's update!
    const okRes = await devB.SY.check(true);
    assert.equal(shared.box.reqs, 1);
    assert.equal(okRes.status, "pulled");
    assert.equal(devB.P.profile.xp, xpA3);

    // Disconnect clears link cleanly
    await devB.SY.disconnect();
    assert.equal(devB.SY.meta, null);
    assert.equal(devB.$("syncLinked").hidden, true);
    assert.equal(devB.$("syncUnlinked").hidden, false);

    assert.deepEqual(devA.errs, []);
    assert.deepEqual(devB.errs, []);
    devA.w.close(); devB.w.close();
  }

  /* ---------- 3. Linking two non-empty devices prompts conflict, "Use file" resolves cleanly ---------- */
  {
    const g1 = boot();
    playSome(g1, 5);
    const fileText = g1.SY.serialize().text;
    const xp1 = g1.P.profile.xp;
    g1.w.close();

    const shared = makeMockHandle("drive-sync.json", fileText, "granted");
    const g2 = boot({
      showSaveFilePicker: async () => shared.handle,
      showOpenFilePicker: async () => [shared.handle]
    });
    playSome(g2, 2);
    const xp2 = g2.P.profile.xp;
    assert.notEqual(xp1, xp2);

    await g2.SY.pickExisting();
    assert.ok(g2.SY.conflict, "linking two non-empty devices asks which to keep");
    assert.equal(g2.$("syncConflict").hidden, false);
    assert.equal(g2.SY.meta, null, "not committed until user picks");

    await g2.SY.resolve("file");
    assert.equal(g2.P.profile.xp, xp1, "Use file loaded remote progress");
    assert.ok(g2.SY.meta && g2.SY.meta.name === "drive-sync.json");
    assert.deepEqual(g2.errs, []);
    g2.w.close();
  }

  /* ---------- 4. Android native SAF bridge (Capacitor.Plugins.SyncFile) ---------- */
  {
    const safStore = {uri:"content://com.google.android.apps.docs.storage/document/abc123", name:"polymaster-sync.json", content:"", released:false, readOnly:false};
    const mockSaf = {
      async saveOneTime({suggestedName, content}){ safStore.name = suggestedName; safStore.content = content; return {cancelled:false, uri:safStore.uri, name:safStore.name}; },
      async openOneTime(){ return {cancelled:false, uri:safStore.uri, name:safStore.name, content:safStore.content}; },
      async pickSyncFile({mode, suggestedName, content}){
        if(mode === "create"){ safStore.name = suggestedName; safStore.content = content; return {cancelled:false, uri:safStore.uri, name:safStore.name}; }
        return {cancelled:false, uri:safStore.uri, name:safStore.name, content:safStore.content};
      },
      async readFile({uri}){ assert.equal(uri, safStore.uri); return {content:safStore.content, name:safStore.name}; },
      async writeFile({uri, content}){
        assert.equal(uri, safStore.uri);
        if(safStore.readOnly) throw new Error("SecurityException: read-only provider");
        safStore.content = content; return {ok:true};
      },
      async releaseFile(){ safStore.released = true; return {ok:true}; }
    };

    const g = boot({Capacitor:{isNativePlatform:() => true, Plugins:{SyncFile:mockSaf}}});
    assert.equal(g.$("syncAutoBox").hidden, false, "auto-sync visible on Android Capacitor");
    playSome(g, 3);
    const xp1 = g.P.profile.xp;

    await g.SY.pickNew();
    assert.equal(g.SY.meta.kind, "saf");
    assert.equal(g.SY.meta.uri, safStore.uri);
    assert.equal(g.SY.parse(safStore.content).xp, xp1);

    // Read-only error handled cleanly
    playSome(g, 1);
    safStore.readOnly = true;
    const roRes = await g.SY.check(true);
    assert.equal(roRes.status, "ro");
    assert.match(g.$("syncAutoMsg").textContent, /read-only/i);

    // Writable again -> pushes cleanly
    safStore.readOnly = false;
    const okRes = await g.SY.check(true);
    assert.equal(okRes.status, "pushed");
    assert.equal(g.SY.parse(safStore.content).xp, g.P.profile.xp);

    // One-time save & load
    await g.SY.saveOneTime();
    assert.match(g.$("syncFileMsg").textContent, /saved/i);
    await g.SY.loadOneTime();
    assert.match(g.$("syncFileMsg").textContent, /polymaster-sync\.json/);

    // Release on disconnect
    await g.SY.disconnect();
    assert.equal(safStore.released, true);

    // All 6 UI languages render sync panel without unresolved placeholders
    for(const code of ["en", "es", "fr", "pt", "zh", "ar"]){
      const sel = g.$("uiSel");
      sel.value = code;
      sel.dispatchEvent(new g.w.Event("change", {bubbles:true}));
      const txt = g.$("backupPanel").textContent;
      assert.doesNotMatch(txt, /undefined|\{\w+\}/, "clean i18n in " + code);
    }
    assert.deepEqual(g.errs, []);
    g.w.close();
  }

  console.log("test52: universal file sync (fallback, FSA, conflicts, Android SAF, 6 locales) OK");
})();
