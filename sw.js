/* Service worker — شات قروب العواطلية
   بيخزّن قشرة التطبيق عشان لو النت قطع تفتح الصفحة بدل خطأ المتصفح.
   كل حاجة لايف (الرسايل، Firebase، الميديا) بتيجي من الشبكة — مفيش كاش ليها خالص. */
const VERSION = 'v6';                 /* زوّد الرقم ده مع أي تغيير في القشرة */
const CACHE = 'awtly-shell-' + VERSION;
const SHELL = [
  "/",
  "/index.html",
  "/site.webmanifest",
  "/annbar.js?v=6",
  "/app.c9ae04aa.css?v=wall64",
  "/athkar.js?v=3",
  "/audio-solo.js?v=10",
  "/cardfix.js?v=2",
  "/composer.js?v=6",
  "/core.71ecc4d8.js?v=2",
  "/coverfix.js?v=80",
  "/dmfix.js?v=6",
  "/frames-media.js?v=18",
  "/games.js?v=23",
  "/iconssvg.js?v=8",
  "/listen.js?v=4",
  "/lock.js?v=9",
  "/micwave.js?v=1",
  "/nocopy.js?v=1",
  "/nostory.js?v=2",
  "/photo-live.js?v=1",
  "/proffix.js?v=1",
  "/radio.js?v=13",
  "/roomgear.js?v=6",
  "/sessiontime.js?v=3",
  "/support.js?v=1",
  "/themes.css?v=122",
  "/themes.js?v=8",
  "/voicebot13.js?v=28",
  "/xo.js?v=7",
  "/icon-192.png",
  "/icon-512.png",
  "/icon-maskable-512.png",
  "/apple-touch-icon.png",
  "/favicon-32.png",
  "/favicon.ico"
];

self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    const c = await caches.open(CACHE);
    await Promise.all(SHELL.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.filter(function (k) {
      return k.indexOf('awtly-') === 0 && k !== CACHE;
    }).map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
  })());
});

function liveOnly(url) {
  const h = url.hostname;
  if (url.origin !== self.location.origin) return true;           /* أي دومين تاني: شبكة بس */
  if (/firebaseio\.com$|firebasedatabase\.app$|firebaseapp\.com$|googleapis\.com$|gstatic\.com$|cloudfunctions\.net$/.test(h)) return true;
  if (url.pathname.indexOf('/api/') === 0) return true;
  return false;
}

self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (liveOnly(url)) return;                                      /* مفيش كاش لأي حاجة لايف */

  if (req.mode === 'navigate') {
    e.respondWith((async function () {
      try {
        const fresh = await fetch(req);
        const c = await caches.open(CACHE);
        if (fresh && fresh.ok) c.put('/index.html', fresh.clone()).catch(function () {});
        return fresh;
      } catch (err) {
        const c = await caches.open(CACHE);
        return (await c.match('/index.html')) || (await c.match('/')) || Response.error();
      }
    })());
    return;
  }

  e.respondWith((async function () {
    const c = await caches.open(CACHE);
    const cached = await c.match(req);
    const net = fetch(req).then(function (r) {
      if (r && r.ok) c.put(req, r.clone()).catch(function () {});
      return r;
    }).catch(function () { return null; });
    return cached || (await net) || Response.error();
  })());
});
