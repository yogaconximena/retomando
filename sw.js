/* RETOmando: actualización en línea; no se almacenan páginas, sesiones ni datos personales. */
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.mode !== 'navigate') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  event.respondWith(fetch(request).catch(() => new Response(
    '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RETOmando · Sin conexión</title><body style="font:16px system-ui;background:#fcf9f3;color:#45513d;padding:2rem;max-width:32rem;margin:auto"><h1>RETOmando</h1><p>Necesitas conexión a internet para acceder a tu cuenta y al contenido actualizado.</p><p>Cuando recuperes la conexión, vuelve a abrir la app.</p><button onclick="location.reload()">Reintentar</button></body></html>',
    {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}}
  )));
});
