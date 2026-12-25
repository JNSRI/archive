// ARCHIVE PWA — network-first, no private data or stale app-shell cache.
self.addEventListener('install', event => { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', event => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  // Never intercept Firebase requests, sign-in, writes or other sites.
  if (request.method !== 'GET' || request.mode !== 'navigate' ||
      url.origin !== scope.origin || ![scope.pathname, scope.pathname + 'index.html'].includes(url.pathname)) return;
  event.respondWith(fetch(request, {cache:'no-cache'}).catch(() => new Response(`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#101214"><title>ARCHIVE</title><style>body{margin:0;background:#101214;color:#e9e6df;font:16px system-ui,sans-serif;min-height:100vh;display:grid;place-items:center;text-align:center}main{padding:24px}h1{letter-spacing:.12em}span{color:#e9bb73}p{color:#a0a4a8;line-height:1.6}button{font:inherit;background:#e9e6df;color:#101214;border:0;border-radius:10px;padding:12px 24px}</style><main><h1>ARCHIVE<span>.</span></h1><p>인터넷 연결이 필요해요.<br>연결 후 다시 시도해 주세요.</p><button onclick="location.reload()">다시 시도</button></main></html>`, {status:200,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
