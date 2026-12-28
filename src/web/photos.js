// Версия по ссылке: фотографии лежат листами по 16 штук, нужный лист загружается при первом показе
const webPhotos=(PIC,list)=>{
  const blank='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#',at=new Map(),sheets=new Map(),ready=new Map();
  list.forEach((s,n)=>s.forEach(([f,x,y,w,h])=>at.set(f,{n,x,y,w,h})));
  for(const p of Object.values(PIC))if(at.has(p.f))p.f=blank+p.f;
  const sheet=n=>{if(!sheets.has(n))sheets.set(n,fetch(`s/${n}.jpg`).then(r=>{if(!r.ok)throw Error(n);return r.blob()}).then(createImageBitmap).catch(e=>{sheets.delete(n);throw e}));return sheets.get(n)};
  const cut=f=>{if(!ready.has(f))ready.set(f,(async()=>{const c=at.get(f),b=await sheet(c.n),k=document.createElement('canvas');k.width=c.w;k.height=c.h;k.getContext('2d').drawImage(b,c.x,c.y,c.w,c.h,0,0,c.w,c.h);
    const u=URL.createObjectURL(await new Promise(z=>k.toBlob(z,'image/jpeg',.9)));for(const p of Object.values(PIC))if(p.f===blank+f)p.f=u;return u})().catch(e=>{ready.delete(f);throw e}));return ready.get(f)};
  const show=i=>{const s=i.getAttribute('src')||'';if(s.startsWith(blank))cut(s.slice(blank.length)).then(u=>{if(i.getAttribute('src')===s)i.src=u}).catch(()=>{})};
  new MutationObserver(L=>{for(const m of L){if(m.type==='attributes')show(m.target);for(const n of m.addedNodes)if(n.nodeType===1){if(n.tagName==='IMG')show(n);else n.querySelectorAll('img').forEach(show)}}}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']})};
