// GoDaddy's old "Launching Soon" page registered a service worker at this same
// address, and it keeps showing that page to people who visited before launch.
// Browsers replace it with this one, which clears the saved page and removes itself.
self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key)
      await self.registration.unregister()
      for (const client of await self.clients.matchAll({ type: 'window' })) {
        client.navigate(client.url)
      }
    })(),
  )
})
