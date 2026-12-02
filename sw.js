// Service worker mínimo para que la página se pueda instalar como app.
// No guarda copias: todo se sigue cargando de internet como siempre.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
