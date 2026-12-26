self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const names = await caches.keys();
  await Promise.all(names.filter(n => n.startsWith('financial-analytics-v')).map(n => caches.delete(n)));
  await self.registration.unregister();
})()));
