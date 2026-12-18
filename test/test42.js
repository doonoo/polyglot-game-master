/* Exercise the actual service worker with two games sharing one origin. */
const assert = require("node:assert/strict"), vm = require("node:vm");
const fs = require("node:fs"), path = require("node:path");
const scope = "https://example.test/polyglot-game-master/";
const handlers = {}, removed = [], writes = [];
let network, focused, claimed = false, installed = false;
const game = {
  addAll:async files => {
    for(const file of files) assert.ok(fs.existsSync(path.join(__dirname, "../www", file)), file);
    installed = true;
  },
  match:async key => key === scope ? new Response("old") : undefined,
  put:async (key, r) => writes.push([key, await r.text()])
};
const caches = {
  open:async () => game,
  keys:async () => ["exam-v1", "pgm-v1", "pgm-v2", "pgm-v3", "pgm-v4", "pgm-state", "other-app"],
  delete:async k => removed.push(k)
};
const self = {
  registration:{scope},
  addEventListener:(type, handler) => { handlers[type] = handler; },
  skipWaiting:async () => assert.ok(installed),
  clients:{
    claim:async () => { claimed = true; },
    matchAll:async () => ["https://example.test/other/", scope + "index.html"].map(url => ({url, focus(){ focused = url; }})),
    openWindow:async () => { focused = "new"; }
  }
};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../www/sw.js"), "utf8"), {
  URL, Response, self, caches, location:new URL(scope), fetch:() => network()
});
function dispatch(type, extra = {}){
  const pending = [];
  let response;
  handlers[type]({...extra, waitUntil:p => pending.push(p), respondWith:p => { response = p; }});
  return {response, done:Promise.all(pending)};
}
(async () => {
  await dispatch("install").done;
  await dispatch("activate").done;
  assert.ok(claimed);
  assert.deepEqual(removed.sort(), ["pgm-v1", "pgm-v2", "pgm-v3"]);
  await dispatch("notificationclick", {notification:{close(){}}}).done;
  assert.equal(focused, scope + "index.html");
  const request = new Request(scope + "?source=share");
  let release;
  network = () => new Promise(resolve => { release = resolve; });
  const online = dispatch("fetch", {request});
  assert.equal(await (await online.response).text(), "old");
  release(new Response("new"));
  await online.done;
  assert.deepEqual(writes, [[scope, "new"]]);
  network = async () => { throw new Error("offline"); };
  const offline = dispatch("fetch", {request});
  assert.equal(await (await offline.response).text(), "old");
  await offline.done;
  assert.equal(writes.length, 1);
  for(const req of [new Request("https://example.test/other/"), new Request(scope, {headers:{Range:"bytes=0-99"}})]){
    assert.equal(dispatch("fetch", {request:req}).response, undefined);
  }
  network = async () => new Response("online only");
  caches.open = async () => { throw new Error("cache unavailable"); };
  const fallback = dispatch("fetch", {request});
  assert.equal(await (await fallback.response).text(), "online only");
  await fallback.done;
  console.log("test42: isolated offline caches, background refresh and reminder navigation OK");
})().catch(e => { console.error(e); process.exit(1); });
