// установка на экран «Домой» и работа без интернета
window.KUP={cur:'__VER__',async check(){const r=await navigator.serviceWorker.getRegistration();if(!r)throw 0;await r.update();return!!(r.installing||r.waiting)}};
(()=>{
 const own=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{}};
 const bar=document.createElement('div');bar.id='pwa';bar.hidden=true;bar.setAttribute('role','status');document.body.append(bar);
 const show=(html,hide)=>{bar.innerHTML=html;bar.hidden=false;if(hide)setTimeout(()=>bar.hidden=true,hide)};
 let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;if(!own&&!ls('pwa-no')&&!document.getElementById('jn'))offer()});
 const share='<svg width="19" height="22" viewBox="0 0 19 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 14V1.5M5.5 5l4-3.5 4 3.5M5 9H2v11.5h15V9h-3"/></svg>';
 function offer(){show(ask?'<b>Установи как приложение</b><div><button id="pwa-go">Установить</button><button id="pwa-x" class="pq">Позже</button></div>'
  :`<b>Установи как приложение</b><p>Нажми ${share} «Поделиться», потом «На экран „Домой“».</p><div><button id="pwa-x" class="pq">Понятно</button></div>`)}
 bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='pwa-x'){ls('pwa-no','1');bar.hidden=true}if(b.id==='pwa-go'&&ask){ask.prompt();ask=null;bar.hidden=true}if(b.id==='pwa-r')load()});
 let on=false;
 async function load(){ // все файлы сразу, чтобы дальше работать без сети
  if(on)return;on=true;
  try{
   navigator.storage?.persist?.().catch(()=>{});
   const reg=await navigator.serviceWorker.ready,ch=new MessageChannel(),r=await new Promise((ok,no)=>{let t;const alive=()=>{clearTimeout(t);t=setTimeout(()=>no(new Error('нет ответа')),40000)};alive();
    ch.port1.onmessage=({data:d})=>{alive();if(d.end){clearTimeout(t);return ok(d)}if(d.need)show(`<b>Скачиваю для работы без интернета</b><progress max="${d.need}" value="${d.n}"></progress>`)};reg.active.postMessage('all',[ch.port2])});
   if(r.bad)throw 0;if(r.need)show('<b>Готово: теперь работает без интернета</b>',4000);else bar.hidden=true;
  }catch{show('<b>Скачалось не всё</b><p>Проверь интернет. Скачанное сохранено.</p><div><button id="pwa-r">Продолжить</button><button id="pwa-x" class="pq">Позже</button></div>')}
  on=false}
 // новая версия скачалась: показываем её сразу, а посреди урока ждём его конца
 if('serviceWorker'in navigator&&navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{const go=()=>{if(document.body.classList.contains('on')||[...document.body.children].some(e=>e.shadowRoot)||!document.getElementById('sheet').hidden||/INPUT|TEXTAREA/.test(document.activeElement?.tagName)||document.getElementById('seq')?.textContent==='Остановить'||window.Reader&&JSON.parse(Reader.audState()).load)return setTimeout(go,3000);location.reload()};go()},{once:true});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)navigator.serviceWorker?.getRegistration().then(r=>r?.update()).catch(()=>{})});
 if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').then(()=>{if(own)load();else if(ios&&!ls('pwa-no'))setTimeout(()=>document.getElementById('jn')||offer(),1500)}).catch(()=>{});
})();
