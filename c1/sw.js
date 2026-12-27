/* يفتح المنصة من ذاكرة المتصفح، ويوجّه إلى صفحة التحميل عند صدور نسخة أحدث */
const ID='manassat-c1',C=ID+'-app';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(['./','../logo.webp'].map(u=>c.add(new Request(u,{cache:'no-cache'}))))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const home=async()=>{const c=await caches.open(C),ac=new AbortController(),t=setTimeout(()=>ac.abort(),4000);
 try{const r=await fetch('./',{cache:'no-cache',signal:ac.signal});if(!r.ok)throw 0;const b=await r.text();const mk=()=>new Response(b,{headers:{'content-type':'text/html; charset=utf-8'}});await c.put('./',mk());return mk()}catch(x){return(await c.match('./'))||fetch('./')}finally{clearTimeout(t)}};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),s=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==s.origin||u.searchParams.has('direct'))return;
 if(u.pathname===s.pathname||u.pathname===s.pathname+'index.html')return e.respondWith(home());
 if(u.pathname===s.pathname+'app.html')return e.respondWith((async()=>{const a=await(await caches.open(C)).match('app.html');if(!a)return Response.redirect('./',302);
  const m=/const V='([0-9a-f]+)'/.exec(await(await home()).text());return m&&m[1]!==a.headers.get('x-v')?Response.redirect('./',302):a})());
 if(u.pathname.startsWith(s.pathname)&&u.pathname.endsWith('.pdf'))return e.respondWith(Response.redirect('book.html',302)); // رابط «في الكتاب»
 if(u.pathname===s.pathname+'book.html')return e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch('book.html',{cache:'no-cache'});if(!r.ok)throw 0;await c.put('book.html',r.clone());return r}catch(x){return(await c.match('book.html'))||Response.error()}})());
 if(u.pathname.endsWith('/logo.webp'))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
