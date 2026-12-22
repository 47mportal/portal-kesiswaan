// Minimal PWA Service Worker v3 — Strict Network-Only for HTML, Manifest, APIs & Google Media
const SW_VERSION = 'v3';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      if (typeof caches !== 'undefined') {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (!req || req.method !== 'GET') {
    return;
  }

  let url;
  try {
    url = new URL(req.url);
  } catch {
    return;
  }

  const host = url.hostname.toLowerCase();
  const path = url.pathname.toLowerCase();

  // ATURAN KERAS: JANGAN pernah cache HTML, manifest, API GAS, Google Drive, Googleusercontent, atau media eksternal
  if (
    req.mode === 'navigate' ||
    path.endsWith('/') ||
    path.endsWith('index.html') ||
    path.endsWith('manifest.webmanifest') ||
    host.includes('script.google.com') ||
    host.includes('script.googleusercontent.com') ||
    host.includes('googleusercontent.com') ||
    host.includes('drive.google.com') ||
    host.includes('docs.google.com')
  ) {
    return;
  }

  // Biarkan seluruh request berjalan ke jaringan agar browser selalu memuat logo & versi terbaru
  return;
});
