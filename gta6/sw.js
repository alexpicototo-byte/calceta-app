const V='gta6-2cfe8ed258',F=["./", "app.js", "compendio.js", "datos.js", "figtree-latin-400-normal.woff2", "figtree-latin-500-normal.woff2", "figtree-latin-600-normal.woff2", "figtree-latin-700-normal.woff2", "icono-192.png", "icono-512.png", "index.html", "manifest.webmanifest", "preact.js", "shrikhand-latin-400-normal.woff2", "vista.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gta6-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
