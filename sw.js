// Service worker do PokéCanvas — deixa o site funcionar offline.
// IMPORTANTE: a cada atualização do site, aumente a versão abaixo para o celular
// descartar o cache antigo e pegar os arquivos novos.
// Padrão: [versão do site].[nº da mudança]
//   1.0.0 → site na versão 1.0, sem mudanças
//   1.0.1, 1.0.2, … → mudanças dentro da versão 1.0
//   1.1.0 → mudou de versão: o último número volta a zero e recomeça (1.1.1, 1.1.2, …)
const VERSION = '1.1.2';
const CACHE = 'pokecanvas-' + VERSION;

// Arquivos do próprio site, guardados na instalação.
const LOCAL = [
  './',
  'index.html',
  'site.webmanifest',
  'pokecanvas-favicon.png',
  'pokecanvas-icon-192.png',
  'pokecanvas-icon-512.png',
  'pokecanvas-logo.png',
  'pokebottons-logo.png',
  'pokebottons-logo-escuro.png',
  'pokebottons-foto.jpg',
  'pokebottons-foto-mascara.png',
  'pokebottons-foto-sombra.jpg',
  'pokebottons-foto-brilho.jpg'
];

// Recursos externos (jsPDF e fonte Baloo 2), guardados na instalação quando possível.
const EXTERNAL = [
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
  'https://fonts.googleapis.com/css2?family=Baloo+2:wght@400;600;700&display=swap'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Um arquivo que falhe não impede a instalação dos outros.
    await Promise.all(LOCAL.map(u => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await Promise.all(EXTERNAL.map(async u => {
      try { await cache.put(u, await fetch(new Request(u, { mode: 'no-cors' }))); } catch (e) {}
    }));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('pokecanvas-') && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

const guardavel = r => r && (r.ok || r.type === 'opaque');

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Página: tenta a internet primeiro (pega atualização); sem internet, usa o cache.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const r = await fetch(req);
        if (guardavel(r)) cache.put('index.html', r.clone());
        return r;
      } catch (e) {
        return (await cache.match(req, { ignoreSearch: true })) || (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }

  // Demais arquivos: usa o cache na hora e atualiza em segundo plano.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    const rede = fetch(req).then(r => { if (guardavel(r)) cache.put(req, r.clone()); return r; }).catch(() => null);
    if (cached) { event.waitUntil(rede); return cached; }
    return (await rede) || Response.error();
  })());
});
