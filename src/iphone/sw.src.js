const F=__LIST__,C='arabic-quran-files',B=new URL('./',location).href;
const key=p=>B+p+'?h='+F[p];
async function take(p,c){const r=await fetch(B+p+'?h='+F[p],{cache:'no-store'});if(!r.ok||r.redirected)throw new Error(p);
 const b=await r.arrayBuffer(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
 if(h!==F[p])throw new Error('другой файл: '+p); // повреждённый или чужой файл не сохраняем
 await c.put(key(p),new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||'application/octet-stream'}}))}
const CORE=Object.keys(F).filter(p=>/^(index\.html|manifest\.webmanifest)$|\.(js|css|json)$/.test(p));
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);for(let i=0;i<CORE.length;i+=4)await Promise.all(CORE.slice(i,i+4).map(async p=>{if(!await c.match(key(p)))await take(p,c)}));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(C),ok=new Set(Object.keys(F).map(key));for(const r of await c.keys())if(!ok.has(r.url))await c.delete(r);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(B))return;
 let p=decodeURIComponent(u.pathname.slice(new URL(B).pathname.length));if(e.request.mode==='navigate'){if(p&&p!=='index.html')return;p='index.html'} // соседние сайты в подпапках не наши
 if(!Object.hasOwn(F,p))return;
 e.respondWith((async()=>{const c=await caches.open(C),k=await c.match(key(p));if(k)return k;try{await take(p,c);return await c.match(key(p))}catch{return fetch(e.request)}})())});
self.addEventListener('message',e=>{if(e.data!=='all')return;const port=e.ports[0];e.waitUntil((async()=>{const c=await caches.open(C),have=new Set((await c.keys()).map(r=>r.url)),L=Object.keys(F).filter(p=>!have.has(key(p)));let n=0,bad=0;
 for(let i=0;i<L.length;i+=4){await Promise.all(L.slice(i,i+4).map(p=>take(p,c).then(()=>n++,()=>bad++)));port.postMessage({n,need:L.length});if(bad>8)break}
 port.postMessage({end:1,bad,need:L.length})})())});
