// Offline support. Bump CACHE when you change any file so phones get the update.
const CACHE = 'outlast-v31';
const ASSETS = ['./', './index.html', './manifest.json', './fonts/bigshoulders-800.woff2', './fonts/bigshoulders-900.woff2', './fonts/barlow-400.woff2', './fonts/barlow-600.woff2', './fonts/barlow-700.woff2', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './images/brand/logo-mark.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'outlast-voice').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Leaderboard calls always go to the network.
  if (new URL(e.request.url).origin !== location.origin) return;
  // The app keeps the recorded voice in its own cache.
  if (new URL(e.request.url).pathname.includes('/voice/')) return;
  // Move videos stream straight from the network (cached videos break playback on some phones).
  if (e.request.destination === 'video' || e.request.headers.has('range') || /\.mp4(\?|#|$)/.test(e.request.url)) return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => e.request.mode === 'navigate' ? caches.match('./index.html') : undefined))
  );
});

// Phone reminders. The message says what to show; a tap opens the app.
self.addEventListener('push', e => {
  let n = {};
  try { n = (e.data && e.data.json().notification) || {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(n.title || 'Outlast', { body: n.body || '', icon: 'icon-192.png', tag: 'outlast-reminder', renotify: true }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => l.length ? l[0].focus() : self.clients.openWindow('./')));
});
