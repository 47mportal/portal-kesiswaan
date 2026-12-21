// Minimal PWA Service Worker — Strict Network-Only for APIs & Google Media
const SW_VERSION = 'pk-pwa-v1';

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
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

  // ATURAN KERAS: JANGAN pernah cache API GAS, Google Drive, Googleusercontent, atau media eksternal
  const host = url.hostname.toLowerCase();
  if (
    host.includes('script.google.com') ||
    host.includes('script.googleusercontent.com') ||
    host.includes('googleusercontent.com') ||
    host.includes('drive.google.com') ||
    host.includes('docs.google.com')
  ) {
    return;
  }

  // Tetap biarkan browser mengambil ke jaringan (network-only) agar tidak pernah menyajikan data basi
  return;
});
