// Service Worker para PWA - 60 Anos João Gonzaga Neto
const CACHE_NAME = 'joao60-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/login.html',
  '/dashboard.html',
  '/lista.html',
  '/install.html',
  '/manifest.json',
  '/Primeira.jpeg',
  '/CARROSEL 1.jpeg',
  '/CARROSEL 2.jpeg',
  '/CARROSSEL 3.jpeg',
  '/CARROSEL 4.jpeg',
  '/locofc.jpeg',
  '/CONVITE.jpeg'
];

// Instalação do Service Worker
self.addEventListener('install', event => {
  console.log('🔄 Service Worker instalando...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('✅ Cache aberto');
        return cache.addAll(urlsToCache);
      })
      .catch(err => {
        console.log('❌ Erro ao adicionar ao cache:', err);
      })
  );
  self.skipWaiting();
});

// Busca em cache primeiro (offline-first)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request)
          .then(response => {
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            const responseToCache = response.clone();
            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });
            return response;
          });
      })
      .catch(() => {
        return caches.match('/index.html');
      })
  );
});

// Atualização do cache
self.addEventListener('activate', event => {
  console.log('🔄 Service Worker ativado');
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('🗑️ Removendo cache antigo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  event.waitUntil(clients.claim());
});

// Mensagem para o cliente
self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
  }
});