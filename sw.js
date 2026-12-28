// Odświeżony tytuł strony offline.
const base=self.registration.scope,cacheName='astra-movies-offline-'+base+'v1'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.add(new Request(new URL('offline.html',base),{cache:'reload'})))))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.mode!=='navigate'||![base,base+'index.html'].includes(u.origin+u.pathname)||u.search)return
 e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match(base+'offline.html'))))
})