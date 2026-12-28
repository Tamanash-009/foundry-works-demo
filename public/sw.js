const CACHE='foundry-works-concept-v1';
const FILES=['/','/index.html','/style.css','/app.js','/model.js','/manifest.webmanifest','/assets/mark.svg','/assets/logo.svg','/assets/icon-192.png','/assets/icon-512.png','/assets/industrial.svg','/assets/workplace.svg','/assets/infrastructure.svg','/assets/hero.svg','/fonts/barlow-condensed-bold.ttf','/fonts/dm-sans-regular.ttf','/fonts/dm-sans-bold.ttf'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;if(!FILES.includes(u.pathname)&&e.request.mode!=='navigate')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('/'):Response.error())));});
