// This address has moved. Stop keeping a saved copy here, so phones follow the link to the new one.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
