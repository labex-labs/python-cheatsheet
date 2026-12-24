// Retire the old registration without clearing caches owned by other LabEx apps.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event => event.waitUntil(self.registration.unregister()))
