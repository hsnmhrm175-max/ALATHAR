/* الأثر | Service Worker (التشغيل بدون إنترنت)
   كل ما تعدّل ملفات الموقع غيّر رقم VERSION */
const VERSION = 'v4';
const PRECACHE = 'athar-precache-' + VERSION;
const RUNTIME = 'athar-runtime-' + VERSION;
const QURAN = 'quran-data-v1'; // صفحات المصحف وخطوطها، من غير حد أقصى
const AUDIO = 'quran-audio-v1'; // السور اللي المستخدم حفظها
const MAX_RUNTIME_ITEMS = 150;

const CORE = [
  '/', '/index.html', '/offline.html', '/manifest.json', '/favicon.png',
  '/css/all.min.css', '/css/bootstrap.min.css', '/css/index.css',
  '/js/java.js', '/js/bootstrap.bundle.min.js',
  '/webfonts/fa-solid-900.woff2', '/webfonts/fa-regular-400.woff2', '/webfonts/fa-brands-400.woff2',
  '/islamic-tools.html', '/minshawi.html', '/al-husary.html', '/mohamed-abdelkarim.html',
  '/tawbah.html', '/ahmed-al-tayeb.html', '/al-shaarawi.html', '/quran-mushaf.html',
  '/mushaf.html', '/prophet-biography.html', '/privacy.html'
];

const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const QURAN_HOSTS = ['api.quran.com', 'verses.quran.foundation', 'mp3quran.net', 'api.alquran.cloud'];
const MEDIA_RE = /\.(mp3|mp4|m4a|ogg|oga|wav|webm|aac|flac|mov)$/i;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(PRECACHE)
      .then(cache => Promise.all(CORE.map(url => precacheOne(cache, url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(k => k === 'mushaf-v1' || (k.startsWith('athar-') && k !== PRECACHE && k !== RUNTIME))
        .map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!url.protocol.startsWith('http')) return;
  if (MEDIA_RE.test(url.pathname)) {
    // الصوت: المحفوظ لو موجود، غير كده من النت (cache.add بيعدي من غير تدخل)
    if (req.destination === 'audio') e.respondWith(audioResponse(req));
    return;
  }
  if (req.headers.has('range')) return;

  if (QURAN_HOSTS.includes(url.hostname)) return e.respondWith(cacheFirst(req));
  if (url.origin !== self.location.origin && !FONT_HOSTS.includes(url.hostname)) return;

  e.respondWith(req.mode === 'navigate' ? networkFirstPage(req, url) : staleWhileRevalidate(req));
});

async function cacheFirst(req) {
  const cache = await caches.open(QURAN);
  const hit = await cache.match(req, { ignoreVary: true });
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone()).catch(() => {});
  return res;
}

// المشغل بيطلب أجزاء من الملف (Range) فلازم نقطعها من النسخة المحفوظة
async function audioResponse(req) {
  const cache = await caches.open(AUDIO);
  const saved = await cache.match(req.url);
  if (!saved) return fetch(req);
  const range = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '');
  if (!range) return saved;
  const file = await saved.blob();
  const start = Number(range[1]);
  const end = range[2] ? Math.min(Number(range[2]), file.size - 1) : file.size - 1;
  return new Response(file.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${file.size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes'
    }
  });
}

async function networkFirstPage(req, url) {
  try {
    const res = await fetch(req, { signal: AbortSignal.timeout(5000) });
    if (res.ok) putInCache(req, res.clone());
    return res;
  } catch {
    return (await caches.match(req, { ignoreSearch: true })) ||
      (url.pathname === '/' && await caches.match('/index.html')) ||
      (await caches.match('/offline.html')) || Response.error();
  }
}

async function staleWhileRevalidate(req) {
  const cached = await caches.match(req);
  const network = fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') putInCache(req, res.clone());
    return res;
  }).catch(() => cached || Response.error());
  return cached || network;
}

async function precacheOne(cache, url) {
  try {
    let res = await fetch(url, { cache: 'reload' });
    if (!res.ok) return;
    // الرد المتحوّل (redirect) لازم يتبني من جديد
    if (res.redirected) res = new Response(await res.blob(), { status: res.status, headers: res.headers });
    await cache.put(url, res);
  } catch {}
}

async function putInCache(req, res) {
  try {
    const cache = await caches.open(RUNTIME);
    await cache.put(req, res);
    const keys = await cache.keys();
    for (const k of keys.slice(0, Math.max(0, keys.length - MAX_RUNTIME_ITEMS))) await cache.delete(k);
  } catch {}
}