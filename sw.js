// Минимальный Service Worker для прохождения проверки на устанавливаемость
self.addEventListener('install', (e) => {
  console.log('[Service Worker] Установлен');
});

self.addEventListener('fetch', (e) => {
  // Можно оставить пустым, но слушатель fetch нужен для некоторых проверок
});
