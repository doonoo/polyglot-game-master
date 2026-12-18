// Offline support: serve from cache, refresh the cache in the background.
const CACHE = "pgm-v3", STATE = "pgm-state", STATE_URL = "./__reminders.json";
const FILES = ["./", "index.html", "manifest.webmanifest", "native-tts.js", "fonts/fonts.css",
  "fonts/bricolage-grotesque-latin-500-normal.woff2", "fonts/bricolage-grotesque-latin-700-normal.woff2", "fonts/bricolage-grotesque-latin-800-normal.woff2",
  "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-400-italic.woff2",
  "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-italic.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"];
const APP_FILES = new Set(FILES.map(path => new URL(path, self.registration.scope).href));
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  // CacheStorage is shared with other projects on the same GitHub Pages origin.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^pgm-v\d+$/.test(k) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET" || e.request.headers.has("range")) return;
  const url = new URL(e.request.url);
  url.search = ""; url.hash = "";
  if(!APP_FILES.has(url.href)) return;
  const cache = caches.open(CACHE), fresh = fetch(e.request);
  // Keep the worker alive until refresh finishes, even when the cached response wins.
  // A tracking query on a shared link must refresh the same entry the offline game reads.
  e.waitUntil(fresh.then(r => {
    if(!r.ok || r.status === 206) return;
    const copy = r.clone();
    return cache.then(c => c.put(url.href, copy));
  }).catch(() => {}));
  e.respondWith(cache.then(c => c.match(url.href)).catch(() => null).then(hit => hit || fresh));
});

// Reminders: the page stores its notification schedule in the "pgm-state" cache.
// Installed Chrome/Edge wake the worker now and then (Periodic Background Sync), so
// reminders can appear even while the app is closed.
async function showDue(){
  const c = await caches.open(STATE);
  const r = await c.match(STATE_URL); if(!r) return;
  const st = await r.json(), now = Date.now();
  const due = st.list.filter(n => n.at <= now && now - n.at < 6 * 3600e3 && !st.shown.includes(n.tag));
  if(!due.length) return;
  const n = due[due.length - 1];
  st.shown = st.shown.concat(due.map(x => x.tag)).slice(-60);
  await c.put(STATE_URL, new Response(JSON.stringify(st), {headers:{"Content-Type":"application/json"}}));
  await self.registration.showNotification(n.title, {body:n.body, tag:n.tag, icon:"icons/icon-192.png", badge:"icons/icon-192.png"});
}
self.addEventListener("periodicsync", e => { if(e.tag === "pgm-reminders") e.waitUntil(showDue().catch(() => {})); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:"window", includeUncontrolled:true}).then(cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope) && "focus" in x);
    return c ? c.focus() : self.clients.openWindow("./");
  }));
});
