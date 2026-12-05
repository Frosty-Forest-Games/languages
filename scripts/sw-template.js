// Service worker: makes the app work offline and installable.
// This is a template: `npm run build` fills in VERSION and FILES (see scripts/vite-sw-plugin.ts)
// and writes the result to dist/sw.js.

const VERSION = '__VERSION__';
const FILES = __FILES__;
const APP_CACHE = `cards-app-${VERSION}`;
const AUDIO_CACHE = 'cards-audio';
const AUDIO = /\.(mp3|m4a|ogg|opus|wav)$/i;

// Install: download the whole app (code, styles, fonts, card data) so it works offline.
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(APP_CACHE).then((cache) => cache.addAll(FILES)));
});

// Activate: remove the files of older versions (audio is kept: its file names change when the audio does).
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key !== APP_CACHE && key !== AUDIO_CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

// The page asks for this when the user taps "Update".
self.addEventListener('message', (event) => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Opening the app: the cached page (it always matches the cached code), the network only as a fallback.
  if (req.mode === 'navigate') {
    event.respondWith(caches.match('./index.html', { cacheName: APP_CACHE }).then((hit) => hit || fetch(req)));
    return;
  }

  // Audio: kept after the first play, so it works offline from then on.
  if (AUDIO.test(url.pathname)) {
    event.respondWith(audio(req));
    return;
  }

  // Everything else: from the app cache, otherwise the network.
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});

async function audio(req) {
  const cache = await caches.open(AUDIO_CACHE);
  const key = req.url;
  let res = await cache.match(key);
  if (!res) {
    const fresh = await fetch(key); // the whole file, without the Range header
    if (!fresh.ok) return fresh;
    await cache.put(key, fresh.clone());
    res = fresh;
  }
  // Phones (Safari especially) ask for audio in pieces ("Range" requests) and need a piece back.
  const range = req.headers.get('range');
  if (!range) return res;
  const body = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  const start = m && m[1] ? Number(m[1]) : 0;
  const end = m && m[2] ? Math.min(Number(m[2]), body.byteLength - 1) : body.byteLength - 1;
  return new Response(body.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': `bytes ${start}-${end}/${body.byteLength}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}
