// 立山黑部雪之大谷之旅：離線也能打開（行程、地圖、小遊戲）
// 網頁：先拿網路上的新版，網路太慢（3.5 秒）或沒網路就用手機裡存的；字型、圖片、地圖、狗窩（font.css、core.js、dogimg.js、dogfont.js、dog.js）檔名後面帶版本號，存起來之後就不用再下載，有新版時舊的那份會刪掉；/api 一律走網路
const CACHE = 'tydog-v1';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && !k.startsWith('dogtrip-bgm')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.pathname.startsWith('/api/') || url.pathname.includes('/bgm/')) return; // 背景音樂由網頁自己存一次就好
  if (req.mode === 'navigate' || (url.origin === location.origin && (url.pathname === '/' || url.pathname.endsWith('.html')))) {
    // 網路很慢時不要一直等：3.5 秒還沒拿到新版，就先用手機裡存的（新版下載好會存起來，下次打開就是新的）
    const net = fetch(req).then(r => { if (r && r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put('./', cp)); } return r; });
    const saved = () => caches.match('./').then(r => r || caches.match('./index.html'));
    e.respondWith(new Promise(done => { let over = false; const fin = r => { if (!over && r) { over = true; done(r); } };
      const t = setTimeout(() => saved().then(r => r ? fin(r) : null), 3500);
      net.then(r => { clearTimeout(t); fin(r); }).catch(() => { clearTimeout(t); saved().then(r => fin(r || Response.error())); }); }));
    return;
  }
  if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    // 檔名帶 ?v= 的：內容不會變，有存就直接用、不用再問網路；存新版時順便把同一個檔案的舊版刪掉
    const ver = url.origin === location.origin && url.searchParams.has('v');
    e.respondWith(caches.match(req).then(hit => { if (hit && ver) return hit;
      const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) { const cp = r.clone(); caches.open(CACHE).then(async c => { await c.put(req, cp);
        if (ver) (await c.keys()).forEach(k => { const u = new URL(k.url); if (u.pathname === url.pathname && u.search !== url.search) c.delete(k); }); }); } return r; }).catch(() => hit); return hit || net; }));
  }
});
