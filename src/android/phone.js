// версия для телефона: голос, копирование и кнопка «Назад» через Android
(()=>{const P=window.Phone;
 const voice=async()=>{for(let i=0;i<40;i++){if(P?.voice())return{speak:async t=>P.say(t)};await new Promise(r=>setTimeout(r,250))}throw 0};
 window.claude={use:n=>n==='tts'?voice():Promise.reject(new Error('нет в этой версии'))};
 if(P)try{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>P.copy(t)}})}catch{}
 for(const k of['SpeechRecognition','webkitSpeechRecognition'])try{Object.defineProperty(window,k,{value:undefined})}catch{}
 const vis=e=>e&&e.getClientRects().length;
 window.__back=()=>{
  const sh=document.getElementById('sheet');if(sh&&!sh.hidden){sh.hidden=true;return true}
  for(const e of[...document.body.children].reverse()){const r=e.shadowRoot;if(r){const b=['.alt','#x','#out','#q'].map(s=>[...r.querySelectorAll(s)].find(vis)).find(Boolean)||[...r.querySelectorAll('button')].find(x=>vis(x)&&/Выйти|Назад/.test(x.textContent));if(b){b.click();return true}}}
  for(const s of['.pt [data-x=shut]','.enp [data-x=cls]','.hd2 [data-x=bck]','.pt [data-x=ub]','.pt [data-x=out]','.pt [data-x=quit]','[data-a=chx]','[data-a=quit]','[data-a=gsb]','[data-a=rmback]','[data-a=stx]','[data-a=kx]','[data-a=kout]','[data-a=back]','[data-a=closeall]','[data-a=unforms]','[data-a=totopic]','.play [data-a=home]']){const b=document.querySelector(s);if(vis(b)){b.click();return true}}
  const t=document.querySelector('#nav [data-t=lesson]');if(t&&!t.hasAttribute('aria-current')){t.click();return true}
  return false}
})();
