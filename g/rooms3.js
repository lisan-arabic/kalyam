(()=>{
/* Комнаты «Побега» с восьмой: гостиница, аэропорт. Приложение скачивает их по одной. */
const{DG,DR,pickN}=window.EscU;
const fam='"Noto Naskh Arabic",serif';
const KEYS=X=>`<div class="kys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-x="kn" data-v="${n}"><span lang="ar">${X.AN(n)}</span><small>${n}</small></button>`).join('')}</div>`;

/* ========== 8. Гостиница: ключ номера, телефон на слух, лифт ========== */
window.EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const RO=[,['الْأُولَى','первая'],['الثَّانِيَةُ','вторая'],['الثَّالِثَةُ','третья'],['الرَّابِعَةُ','четвёртая']],FO=[,['الْأَوَّلِ','первом'],['الثَّانِي','втором'],['الثَّالِثِ','третьем']];
const FL=[,'طَابِقًا وَاحِدًا','طَابِقَيْنِ','ثَلَاثَةَ طَوَابِقَ','أَرْبَعَةَ طَوَابِقَ','خَمْسَةَ طَوَابِقَ'],FR=n=>DR[n]+(n===1?' этаж':n<5?' этажа':' этажей');
const go=v=>v.st+v.op.reduce((a,b)=>a+b,0),num=i=>(Math.floor((i-1)/4)+1)*100+(i-1)%4+1,want=v=>(v.rf-1)*4+v.rr;
const step=n=>[(n>0?'اِصْعَدْ ':'اِنْزِلْ ')+FL[Math.abs(n)],(n>0?'поднимись на ':'спустись на ')+FR(Math.abs(n))];
const ph=v=>({n1:[`غُرْفَتُكَ هِيَ الْغُرْفَةُ ${RO[v.rr][0]} فِي الطَّابِقِ ${FO[v.rf][0]}`,`Твоя комната ${RO[v.rr][1]} на ${FO[v.rf][1]} этаже`],cl:[`${step(v.op[0])[0]}، ثُمَّ ${step(v.op[1])[0]}`,`На лифте ${step(v.op[0])[1]}, потом ${step(v.op[1])[1]}`],nb:[v.nb.map(d=>DG[d]).join('، '),'']});
let cur=0,dl='',sh=0;
const lcd=(W,t,fg='#8df0cf')=>W.sign(W.O.lcd,t,{w:260,h:260,fs:t.length>2?64:190,nb:1,bg:'#0c1f1d',fg,c:0xffffff});
function phone(){X.note='tel';dl='';sh=X.P.o.au?0:1;X.panel(`<div class="ntc kpd tel"><p class="lcd" lang="ar"></p><p class="tlw" lang="ar"></p><div class="row"><button data-x="sy">Слушать</button><button data-x="sw">Словами</button></div>${KEYS(X)}<button data-x="cls">Отойти</button></div>`);tw();if(!sh)hear()}
const hear=()=>c().say(ph(X.V).nb[0]),tw=()=>{const e=$('.tlw');if(e)e.textContent=sh?ph(X.V).nb[0]:''};
const DYN={note1:'dsk',lcd:'lpn',btU:'lpn',btD:'lpn',btO:'lpn',btUt:'lpn',btDt:'lpn',btOt:'lpn',elL:'lft',elR:'lft',keyG:'lft',sgT:'tel',door:'door'};for(let i=1;i<13;i++)DYN['hk'+i]=DYN['hn'+i]='rck';
const alias={btUt:'btU',btDt:'btD',btOt:'btO',lcd:'lpan',sgT:'phone',elL:'lift',elR:'lift'};for(let i=1;i<13;i++)alias['hn'+i]='hk'+i;
return{id:'room8',rv:3,t:'Гостиница',ar:'الْفُنْدُقُ',pic:'esc8',first:{rf:2,rr:3,nb:[3,5,2,7],st:4,op:[3,-1]},
plan(r,p){const R=n=>Math.floor(r()*n);let st,op;do{st=2+R(6);const a=1+R(4),b=1+R(3);op=r()<.5?[a,-b]:[-a,b]}while(st+op[0]<1||st+op[0]>9||st+op[0]+op[1]<1||st+op[0]+op[1]>9||op[0]+op[1]===0);return{rf:1+R(3),rr:1+R(4),nb:pickN(r,[1,2,3,4,5,6,7,8,9],4),st,op}},
HOME:[[2.2,-2.0,1.62],[-1.0,1.6,1.05]],exit:[2.24,-2.6],
Z:{dsk:[[-.55,-.05,1.6],[-.55,1.35,1.02]],rck:[[-.62,.25,1.72],[-.62,2.6,1.76]],lpn:[[1.98,-.51,1.5],[3,-.51,1.41]],lft:[[.75,.40,1.55],[3.6,.40,1.15]],tel:[[-1.30,-1.28,1.55],[-1.30,-2.6,1.46]],sof:[[-.55,-.35,1.6],[-2.2,.2,.45]],bag:[[-1.35,-1.05,1.4],[-2.35,-2.25,.4]],mir:[[1.35,.85,1.5],[2.02,2.55,1.35]],win:[[-.9,.4,1.6],[-3,.4,1.5]],door:[[2.18,-1.1,1.45],[2.24,-2.6,1.08]]},
PR:[['rack',[-1.24,0,2.54,2.6,1.24,2.3],'rck'],['desk',[-1.95,.75,1.02,1.62,0,1.06],'dsk'],['bell',[-.30,-.20,1.17,1.27,1.06,1.13],'dsk'],['book',[-1.36,-1.06,1.2,1.45,1.06,1.15],'dsk'],['dlamp',[-1.95,-1.45,1.2,1.62,1.06,1.6],'dsk'],['plant',[.4,.64,1.24,1.48,1.06,1.4],'dsk'],['lift',[2.95,3.1,-.18,.98,0,2.2],'lft'],['lpan',[2.95,3.0,-.62,-.40,1.10,1.72],'lpn'],['phone',[-1.62,-.98,-2.6,-2.25,1.0,1.98],'tel'],['book',[-1.45,-1.12,-2.54,-2.36,.92,.96],'tel'],['sofa',[-2.95,-2.05,-.55,1.3,0,.75],'sof'],['ctab',[-1.95,-1.15,-.1,.7,0,.34],'sof'],['arm',[-2.2,-1.3,-1.65,-.72,0,.92],'sof'],['rug',[-2.7,-.75,-1.1,1.05,0,.02],'sof'],['case',[-2.8,-1.9,-2.45,-2.05,0,.6],'bag'],['plant',[-2.85,-2.15,1.7,2.4,0,.9],null],['plant',[2.1,2.8,1.7,2.4,0,.9],'mir'],['mirror',[1.66,2.4,2.5,2.6,1.35,2.47],'mir'],['cons',[1.33,2.56,2.06,2.54,0,.76],'mir'],['vase',[1.45,1.8,2.1,2.45,.76,1.2],'mir'],['window',[-3.05,-2.9,-.85,1.65,.7,2.7],'win'],['chand',[-.6,.2,-.7,.1,2.28,3.2],null]],
DYN,deep:/^desk|rack|^lift|lpan|phone|cons/,alias,soft:[],locks:/^lift/,sideX:/^(bt|lcd)/,
NAME:{rack:['مَفَاتِيح','ключи'],desk:['طَاوِلَة','стойка'],bell:['جَرَس','звонок'],book:['كِتَاب','книга'],dlamp:['مِصْبَاح','лампа'],plant:['نَبَات','растение'],lift:['مِصْعَد','лифт'],lpan:['مِصْعَد','лифт'],phone:['هَاتِف','телефон'],sofa:['أَرِيكَة','диван'],ctab:['طَاوِلَة','столик'],arm:['كُرْسِيّ','кресло'],rug:['سَجَّادَة','ковёр'],case:['حَقِيبَة','чемодан'],mirror:['مِرْآة','зеркало'],cons:['طَاوِلَة','столик'],vase:['زُهْرِيَّة','ваза'],window:['نَافِذَة','окно'],chand:['ثُرَيَّا','люстра'],note1:['وَرَقَة','лист бумаги'],btU:['اِصْعَدْ','вверх'],btD:['اِنْزِلْ','вниз'],btO:['اِفْتَحْ','открыть'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries([...Array(12).keys()].map(i=>['hk'+(i+1),['مِفْتَاح','ключ']]))},
order:['n1','rk','li','cl','el','kg','ex'],NEED:{rk:['n1'],li:['rk'],cl:['li'],el:['cl'],kg:['el'],ex:['kg']},gates:['rk','cl','el','kg'],
task(s){const q=ph(X.V);return({rk:q.n1,li:['ضَعِ الْمِفْتَاحَ عِنْدَ الْمِصْعَدِ','Приложи ключ к панели лифта'],cl:['اِتَّصِلْ بِالِاسْتِقْبَالِ','Позвони на ресепшен'],el:q.cl,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри гостиницу. Записка на стойке',idle2:()=>'',
trg:s=>({n1:'note1',rk:'hk'+want(X.V),li:'lcd',cl:'sgT',el:cur<go(X.V)?'btU':cur>go(X.V)?'btD':'btO',kg:'keyG',ex:'door'})[s],hz:s=>({n1:'dsk',rk:'rck',li:'lpn',cl:'tel',el:'lpn',kg:'lft'})[s],
how:s=>({n1:'Подойди к стойке и нажми на записку.',rk:`Возьми ключ номер ${num(want(X.V))}.`,li:'Подойди к панели лифта, нажми на ключ внизу экрана и потом на панель.',cl:`Нажми на телефон и набери ${X.V.nb.join('')}.`,el:`Нажимай на стрелки, пока не будет ${go(X.V)}, потом нажми на нижнюю кнопку.`,kg:'Подойди к лифту и возьми золотой ключ.'})[s],
MSG:{rk:'ключ от комнаты найден',li:'лифт включён',cl:'ресепшен ответил',el:'лифт открыт'},pads:{cl:'tel'},
inv:()=>[X.F.has('rk')&&!X.F.has('li')&&'rk',X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{rk:['مِفْتَاح','ключ от комнаты','key','Теперь нажми на панель лифта'],kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],vis:n=>n==='keyG'?X.F.has('el'):true,box(n,b){if(/^bt/.test(n))b.expandByScalar(.012)},
init(){cur=X.V.st;dl='';sh=0},
place(W){const O=W.O,v=X.V;W.sign(O.note1,ph(v).n1[0],{w:560,h:400,fs:56});W.sign(O.sgT,'الِاسْتِقْبَالُ',{w:600,h:132,fs:84,nb:1,bg:'#0f4a42',fg:'#f1ebdc',c:0xd8d8d8});
  for(let i=1;i<13;i++){W.sign(O['hn'+i],X.AN(num(i)),{w:300,h:160,fs:112,nb:1});O['hk'+i].attach(O['hn'+i])}
  W.sign(O.btUt,'▲',{w:120,h:120,fs:70,nb:1,bg:'#b89a6a',fg:'#2a2118',c:0xffffff});W.sign(O.btDt,'▼',{w:120,h:120,fs:70,nb:1,bg:'#b89a6a',fg:'#2a2118',c:0xffffff});W.sign(O.btOt,'اِفْتَحْ',{w:160,h:160,fs:56,nb:1,bg:'#0f4a42',fg:'#f1ebdc',c:0xffffff});lcd(W,'مُغْلَق','#ff9d8c');
  O.keyG.position.copy(W.v([4.23,.40,1.52]));O.keyG.rotation.y=Math.PI/2;O.keyG.scale.setScalar(2.1);O.keyG.visible=false},
apply(W,f,ms,mv){const O=W.O,v=X.V,J=W.J;
  if(f==='rk')W.take(O['hk'+want(v)],ms);if(f==='li')lcd(W,'هَاتِف');if(f==='cl'){cur=v.st;lcd(W,X.AN(cur))}
  if(f==='el'){cur=go(v);lcd(W,X.AN(cur));O.keyG.visible=true;for(const[n,q]of[['elL',-.52],['elR',.52]]){const o=O[n],z=J[n].p.z;mv(o,k=>{o.position.z=z+q*k})}}
  if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V,W=X.W;
  if(/^hk/.test(n)){const i=+n.slice(2),m=num(i);if(F.has('rk')){X.toast('ключ '+m,X.AN(m));return true}if(!F.has('n1')){X.toast('ключ '+m+'. Сначала прочитай записку на стойке',X.AN(m));return true}if(i===want(v)){c().buzz([12,30,18]);X.flag('rk');X.toast('Ключ '+m+' у тебя',X.AN(m))}else{X.shake(n);X.toast('ключ '+m+'. Не твоя комната',X.AN(m))}return true}
  if(n==='bell'){X.label(n);c().buzz(12);return true}
  if(n==='phone'){if(F.has('cl')){const q=ph(v).cl;X.toast(X.P.o.tr?q[1]:'',q[0]);if(X.P.o.au)c().say(q[0]);return true}if(!F.has('li')){X.toast('Сначала включи лифт ключом от комнаты','هَاتِف');return true}phone();return true}
  if(n==='lpan'){if(!F.has('li')){X.toast(F.has('rk')?'Нажми на ключ внизу экрана, потом сюда':'Лифт не работает без ключа от комнаты','مِصْعَد');return true}if(!F.has('cl')){X.toast('Позвони на ресепшен','هَاتِف');return true}X.toast(cur+' этаж','الطَّابِقُ '+X.AN(cur));return true}
  if(/^bt/.test(n)){if(!F.has('li')){X.toast('Лифт не работает без ключа от комнаты','مِصْعَد');return true}if(!F.has('cl')){X.toast('Сначала позвони на ресепшен','هَاتِف');return true}if(F.has('el'))return false;
    const o=W.O[n],x=W.J[n].p.x;W.go(180,k=>{o.position.x=x+.006*Math.sin(k*Math.PI)});c().buzz(10);
    if(n==='btO'){if(cur===go(v)){c().buzz([15,40,30]);X.flag('el');X.toast(cur+' этаж. Лифт открыт','الطَّابِقُ '+X.AN(cur))}else{c().buzz(60);X.toast(`Не тот этаж. Лифт вернулся на ${v.st}`,'لَا');cur=v.st;lcd(W,X.AN(cur))}return true}
    const q=cur+(n==='btU'?1:-1);if(q<1||q>9){c().buzz(40);return true}cur=q;lcd(W,X.AN(cur));if(X.P.o.au)c().say(n==='btU'?'اِصْعَدْ':'اِنْزِلْ');return true}
  if(n==='lift'&&!F.has('el')){X.toast('Лифт закрыт. Кнопки справа от него','مِصْعَد');return true}},
use(n,k){if(k==='rk'){if(n==='lpan'||/^bt/.test(n)||n==='lift'){X.sel=null;c().buzz([20,40,20]);X.flag('li');X.toast('Лифт включён. На экране: телефон','هَاتِف');return true}return false}},
act(f,d){if(f==='sy')hear();if(f==='sw'){sh=1;tw()}
  if(f==='kn'&&dl.length<4){dl+=d.v;c().buzz(8);const e=$('.kpd .lcd');e.textContent=X.AN(dl);if(dl.length===4){const ok=dl===X.V.nb.join('');e.classList.add(ok?'y':'n');c().buzz(ok?[15,40,30]:60);setTimeout(()=>{if(X.note!=='tel')return;if(!ok){dl='';e.textContent='';e.classList.remove('n');return}X.shut();X.flag('cl');const q=ph(X.V).cl;X.toast(X.P.o.tr?q[1]:'Ресепшен ответил',q[0]);if(X.P.o.au)c().say(q[0])},650)}}},
words(){const v=X.V;return[['فُنْدُق','гостиница'],['غُرْفَة','комната'],['مِصْعَد','лифт'],['طَابِق','этаж'],['هَاتِف','телефон'],['حَقِيبَة','чемодан'],['اِصْعَدْ','поднимись'],['اِنْزِلْ','спустись'],[RO[v.rr][0].replace(/ُ$/,''),RO[v.rr][1]],...v.nb.map(d=>[DG[d],DR[d]])]},
T:{ph,go,want,num,cur:()=>cur}}});

/* ========== 9. Аэропорт: табло, чемоданы, место, досмотр ========== */
window.EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const CT=[['الْقَاهِرَة','الْقَاهِرَةِ','Каир'],['بَغْدَاد','بَغْدَادَ','Багдад'],['دِمَشْق','دِمَشْقَ','Дамаск'],['الرِّيَاض','الرِّيَاضِ','Эр-Рияд'],['تُونُس','تُونُسَ','Тунис'],['الدَّوْحَة','الدَّوْحَةِ','Доху'],['بَيْرُوت','بَيْرُوتَ','Бейрут'],['عَمَّان','عَمَّانَ','Амман']];
const HR=[,['الْوَاحِدَةَ','час'],['الثَّانِيَةَ','два'],['الثَّالِثَةَ','три'],['الرَّابِعَةَ','четыре'],['الْخَامِسَةَ','пять'],['السَّادِسَةَ','шесть'],['السَّابِعَةَ','семь'],['الثَّامِنَةَ','восемь'],['التَّاسِعَةَ','девять'],['الْعَاشِرَةَ','десять']];
const ROW=[,['الْأَوَّلُ','первый'],['الثَّانِي','второй'],['الثَّالِثُ','третий']],LT=['أ','ب','ج'];
const BG=[,['حَمْرَاءُ','كَبِيرَةٌ','красный','большой'],['زَرْقَاءُ','صَغِيرَةٌ','синий','маленький'],['خَضْرَاءُ','كَبِيرَةٌ','зелёный','большой'],['حَمْرَاءُ','صَغِيرَةٌ','красный','маленький'],['زَرْقَاءُ','كَبِيرَةٌ','синий','большой'],['خَضْرَاءُ','صَغِيرَةٌ','зелёный','маленький']];
const OB=[,['مَاء','вода','مَا نَشْرَبُهُ','что мы пьём'],['مِقَصّ','ножницы','مَا نَقْطَعُ بِهِ','чем режем'],['كِتَاب','книга','مَا نَقْرَؤُهُ','что читаем'],['آلَةُ تَصْوِيرٍ','фотоаппарат','مَا نُصَوِّرُ بِهِ','чем снимаем'],['سَاعَة','часы','مَا نَعْرِفُ بِهِ الْوَقْتَ','по чему узнаём время'],['قُبَّعَة','шляпа','مَا نَلْبَسُهُ','что надеваем']];
const ph=v=>{const f=v.fl[v.q],b=BG[v.bg];return{n1:[`أُسَافِرُ إِلَى ${CT[f[0]][1]} السَّاعَةَ ${HR[f[1]][0]}`,`Я лечу в ${CT[f[0]][2]} в ${HR[f[1]][1]} ${f[1]===1?'дня':f[1]<5?'часа':'часов'}`.replace('в час дня','в час')],bg:[`حَقِيبَتُكَ ${b[0]} ${b[1]}`,`Твой чемодан ${b[2]}, ${b[3]}`],st:[`الصَّفُّ ${ROW[v.r][0]}، الْمَقْعَدُ ${LT[v.k]}`,`Ряд ${ROW[v.r][1]}, место ${LT[v.k]}`],n2:[`ضَعْ فِي الصُّنْدُوقِ الْأَحْمَرِ ${OB[v.ob[0]][2]} وَ${OB[v.ob[1]][2]}`,`Положи в красный ящик то, ${OB[v.ob[0]][3]}, и то, ${OB[v.ob[1]][3]}`]}};
const seat=v=>'st'+v.r+(3-v.k);
let out=[];
const board=()=>{X.note='brd';const v=X.V;X.panel(`<div class="ntc brd"><div class="fls" dir="rtl"><b lang="ar">الْمَدِينَة</b><b lang="ar">السَّاعَة</b><b lang="ar">الْبَوَّابَة</b>${v.fl.map(f=>`<span lang="ar">${CT[f[0]][0]}</span><span>${X.AN(f[1])}:${X.AN('00')}</span><span>${X.AN(f[2])}</span>`).join('')}</div><button class="go" data-x="cls">Понятно</button></div>`)};
function kiosk(){X.note='ksk';X.panel(`<div class="ntc kpd"><p class="lcd" lang="ar">رَقْمُ الْبَوَّابَةِ؟</p>${KEYS(X)}<button data-x="cls">Отойти</button></div>`)}
function drawB(W){const k=document.createElement('canvas');k.width=1360;k.height=600;const x=k.getContext('2d');x.fillStyle='#071419';x.fillRect(0,0,1360,600);x.textBaseline='middle';x.direction='rtl';const L=(t,px,y,al,s,cl)=>{x.fillStyle=cl;x.font=`700 ${s}px ${fam}`;x.textAlign=al;x.fillText(t,px,y)};x.fillStyle='#0f4a42';x.fillRect(0,0,1360,96);L('الْمَدِينَة',1310,46,'right',56,'#eaf6f2');L('السَّاعَة',620,46,'center',56,'#eaf6f2');L('الْبَوَّابَة',190,46,'center',56,'#eaf6f2');X.V.fl.forEach((f,i)=>{const y=150+i*100;if(i%2){x.fillStyle='#0d2229';x.fillRect(0,y-50,1360,100)}L(CT[f[0]][0],1310,y-4,'right',72,'#d8fff1');L(X.AN(f[1])+':'+X.AN('00'),620,y,'center',72,'#8df0cf');L(X.AN(f[2]),190,y,'center',76,'#8df0cf')});W.canv(W.O.brd,k,0xffffff)}
function fly(W,o,to,ms=420){const a=o.position.clone();W.go(ms,k=>{o.position.lerpVectors(a,to,k);o.position.y+=Math.sin(k*Math.PI)*.16})}
const bin=(W,j)=>W.v([1.055+j*.13,-2.23,.812]);
function drop(i){const W=X.W,n='ob'+i,o=W.O[n],k=out.indexOf(i),g=OB[i];X.toast(g[1],g[0]);if(X.P.o.au)c().say(g[0]);c().buzz(10);if(k>=0){out.splice(k,1);fly(W,o,W.J[n].p);return}if(out.length>1)return;out.push(i);const s=[0,1].find(j=>!out.some(q=>q!==i&&W.O['ob'+q].userData.s===j));o.userData.s=s;fly(W,o,bin(W,s));
  if(out.length===2)setTimeout(()=>{if(X.W!==W||out.length!==2||X.F.has('ob'))return;if(X.V.ob.every(q=>out.includes(q))){c().buzz([15,40,30]);X.flag('ob');X.toast('Верно. Ящик дежурного открыт','صَحِيح')}else{c().buzz(60);X.toast('Не это. Прочитай листок ещё раз','خَطَأ');for(const q of out)fly(W,W.O['ob'+q],W.J['ob'+q].p);out=[]}},900)}
const DYN={brd:'brd',note1:'dsk',sgA:'dsk',kscr:'ksk',pass:'ksk',sgB:'blt',pspt:'blt',note2:'scn',sgX:'scn',gdr:'gbx',keyG:'gbx',sgG:'door',door:'door',rw1:'sts',rw2:'sts',rw3:'sts'};for(let i=1;i<7;i++){DYN['bg'+i]='blt';DYN['ob'+i]='scn'}for(let r=1;r<4;r++)for(let k=1;k<4;k++)DYN['st'+r+k]='sts';
const alias={brd:'board',kscr:'kiosk',gdr:'gbox',sgX:'xray',sgA:'desk',sgB:'belt',sgG:'door'};
return{id:'room9',rv:3,t:'Аэропорт',ar:'الْمَطَارُ',pic:'esc9',first:{fl:[[0,5,4],[1,5,2],[2,3,7],[1,8,6],[4,9,1]],q:1,bg:3,r:2,k:0,ob:[1,2]},
plan(r,p){const R=n=>Math.floor(r()*n),t=pickN(r,[...CT.keys()],4),g=pickN(r,[1,2,3,4,5,6,7,8,9],5),h=pickN(r,[2,3,4,5,6,7,8,9,10],3);/* два рейса в один город в разное время, ещё один в то же время */const L=[[t[0],h[0],g[0]],[t[0],h[1],g[1]],[t[1],h[0],g[2]],[t[2],h[1],g[3]],[t[3],h[2],g[4]]],o=pickN(r,[0,1,2,3,4],5),fl=o.map(i=>L[i]);return{fl,q:o.indexOf(R(2)),bg:1+R(6),r:1+R(3),k:R(3),ob:pickN(r,[1,2,3,4,5,6],2)}},
HOME:[[2.65,-1.55,1.65],[-1.5,1.5,1.15]],exit:[2.46,-2.7],
Z:{brd:[[-.75,-1.35,1.8],[-.75,2.7,2.02]],dsk:[[1.50,.62,1.62],[1.50,1.95,1.06]],ksk:[[.35,1.15,1.62],[.35,2.3,1.28]],blt:[[.25,.24,1.72],[2.85,.24,.82]],sts:[[2.05,.05,2.15],[-1.15,.05,.62]],scn:[[.44,-.62,1.86],[.44,-2.25,.92]],gbx:[[1.58,-1.45,1.55],[1.62,-2.7,1.43]],win:[[-.6,.3,1.6],[-3.3,.3,1.55]],door:[[2.40,-1.2,1.45],[2.46,-2.7,1.08]]},
PR:[['board',[-2.17,.67,2.6,2.7,1.5,2.86],'brd'],['desk',[.95,1.98,1.74,2.42,0,1.04],'dsk'],['screen',[.95,1.48,2.05,2.3,1.04,1.5],'dsk'],['kiosk',[.05,.65,2.1,2.55,0,1.62],'ksk'],['belt',[2.4,3.2,-1.6,2.05,0,.49],'blt'],['seats',[-2.4,.12,-.98,.98,0,.95],'sts'],['xray',[-1.75,-.86,-2.64,-1.82,.6,1.55],'scn'],['ttable',[-1.98,1.38,-2.56,-1.90,0,.80],'scn'],['redb',[.98,1.27,-2.45,-2.01,.80,.93],'scn'],['gbox',[1.45,1.79,-2.7,-2.56,1.23,1.63],'gbx'],['window',[-3.4,-3.2,-1.9,1.9,.42,2.78],'win'],['plant',[-3.1,-2.4,1.9,2.6,0,.95],'win'],['plant',[-3.1,-2.4,-2.55,-1.85,0,.95],'win'],['ext',[2.9,3.25,-2.5,-2.2,0,.62],null],['clock',[3.2,3.3,.0,.44,2.3,2.72],null]],
DYN,deep:/^desk|board|belt|seats|ttable|kiosk|gbox/,alias,soft:[],locks:/gbox/,sideX:/^gdr/,
NAME:{board:['لَوْحَةُ الرِّحْلَاتِ','табло'],desk:['مَكْتَب','стойка'],screen:['حَاسُوب','компьютер'],kiosk:['جِهَاز','автомат'],belt:['حَقَائِب','чемоданы'],seats:['مَقَاعِد','кресла'],xray:['تَفْتِيش','досмотр'],ttable:['طَاوِلَة','стол'],redb:['الصُّنْدُوقُ الْأَحْمَرُ','красный ящик'],gbox:['صُنْدُوق','ящик'],window:['نَافِذَة','окно'],plant:['نَبَات','растение'],ext:['مِطْفَأَة','огнетушитель'],clock:['سَاعَة','часы'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],pass:['بِطَاقَة','посадочный талон'],pspt:['جَوَازُ السَّفَرِ','паспорт'],keyG:['مِفْتَاح','ключ'],door:['بَوَّابَة','выход'],...Object.fromEntries([1,2,3,4,5,6].flatMap(i=>[['bg'+i,['حَقِيبَة','чемодан']],['ob'+i,OB[i].slice(0,2)]])),...Object.fromEntries([1,2,3].flatMap(r=>[['rw'+r,['صَفّ','ряд']],...[1,2,3].map(k=>['st'+r+k,['مَقْعَد','место']])]))},
order:['n1','gt','bp','bg','pp','st','n2','ob','kg','ex'],NEED:{gt:['n1'],bp:['gt'],bg:['bp'],pp:['bg'],st:['pp'],n2:['st'],ob:['n2'],kg:['ob'],ex:['kg']},gates:['gt','bg','st','ob','kg'],
task(s){const q=ph(X.V);return({gt:q.n1,bp:['خُذِ الْبِطَاقَةَ','Возьми талон из автомата'],bg:q.bg,pp:['خُذْ جَوَازَ السَّفَرِ','Возьми паспорт'],st:q.st,n2:['اِذْهَبْ إِلَى التَّفْتِيشِ','Иди на досмотр'],ob:q.n2,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри аэропорт. Записка на стойке',idle2:()=>'',
trg:s=>({n1:'note1',gt:'kscr',bp:'pass',bg:'bg'+X.V.bg,pp:'pspt',st:seat(X.V),n2:'note2',ob:'ob'+(X.V.ob.find(i=>!out.includes(i))||X.V.ob[0]),kg:'keyG',ex:'door'})[s],hz:s=>({n1:'dsk',gt:'ksk',bp:'ksk',bg:'blt',pp:'blt',st:'sts',n2:'scn',ob:'scn',kg:'gbx'})[s],
how:s=>({n1:'Подойди к стойке и нажми на записку.',gt:`На табло найди город и время из записки. Номер ${X.V.fl[X.V.q][2]} набери в автомате.`,bp:'Нажми на талон в автомате.',bg:`Нужен ${BG[X.V.bg][3]} ${BG[X.V.bg][2]} чемодан.`,pp:'Нажми на паспорт на чемодане.',st:`Нажми на кресло: ряд ${X.V.r}, буква ${LT[X.V.k]}.`,n2:'Подойди к столу досмотра и нажми на листок.',ob:`Нажми на два предмета: ${X.V.ob.map(i=>OB[i][1]).join(' и ')}.`,kg:'Возьми ключ из ящика на стене.'})[s],
MSG:{gt:'талон готов',bp:'талон прочитан',bg:'чемодан найден',pp:'паспорт найден',st:'место найдено',n2:'листок прочитан',ob:'досмотр пройден'},pads:{gt:'ksk'},
inv:()=>[X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k==='bp'?'bg':k],vis:n=>n==='pass'?X.F.has('gt'):n==='pspt'?X.F.has('bg'):n==='keyG'?X.F.has('ob'):true,box(n,b){if(/^st/.test(n)){b.min.y-=.42;b.min.x-=.05;b.max.x+=.42;b.expandByVector(new THREE.Vector3(0,0,.17))}if(/^ob/.test(n))b.expandByScalar(.012)},
init(){out=[]},
place(W){const O=W.O,v=X.V;drawB(W);W.sign(O.note1,ph(v).n1[0],{w:540,h:392,fs:60});W.sign(O.note2,ph(v).n2[0],{w:680,h:480,fs:64});W.sign(O.kscr,'رَقْمُ الْبَوَّابَةِ؟',{w:640,h:500,fs:92,nb:1,bg:'#0b2a33',fg:'#d8fff1',c:0xffffff});
  const S=(n,t,w,h,fs)=>W.sign(O[n],t,{w,h,fs,nb:1,bg:'#0f2f45',fg:'#f1f6f8',c:0xe6e6e6});S('sgA','تَسْجِيلُ السَّفَرِ',860,290,130);S('sgB','الْحَقَائِبُ',1300,240,160);S('sgX','التَّفْتِيشُ',600,270,130);S('sgG','الْبَوَّابَةُ',920,260,160);
  for(let r=1;r<4;r++){W.sign(O['rw'+r],X.AN(r),{w:200,h:200,fs:150,nb:1,bg:'#0f2f45',fg:'#f1f6f8'});for(let k=1;k<4;k++)W.sign(O['st'+r+k],LT[3-k],{w:200,h:160,fs:120,nb:1})}
  O.pass.position.z-=.05;O.pass.visible=false;const b=W.J['bg'+v.bg].p;O.pspt.position.set(b.x-.17,b.y+.02,b.z);O.pspt.rotation.y=Math.PI/2;O.pspt.scale.setScalar(1.35);O.pspt.visible=false;O.keyG.position.copy(W.v([1.62,-2.64,1.50]));O.keyG.rotation.y=Math.PI;O.keyG.scale.setScalar(1.5);O.keyG.visible=false},
apply(W,f,ms,mv){const O=W.O,v=X.V,J=W.J;
  if(f==='gt'){O.pass.visible=true;const z=J.pass.p.z;mv(O.pass,k=>{O.pass.position.z=z-.05+.05*k})}if(f==='bp')W.take(O.pass,ms);
  if(f==='bg'){const o=O['bg'+v.bg],x=J['bg'+v.bg].p.x;mv(o,k=>{o.position.x=x-.17*k});const p=O.pspt;p.visible=true;p.position.set(x-.17-.32,J['bg'+v.bg].p.y+.005,J['bg'+v.bg].p.z)}
  if(f==='pp')W.take(O.pspt,ms);
  if(f==='ob'){v.ob.forEach((i,j)=>{if(!out.includes(i)){const o=O['ob'+i];o.position.copy(bin(W,j))}});out=[...v.ob];O.keyG.visible=true;const o=O.gdr,a=o.rotation.y;mv(o,k=>{o.rotation.y=a+1.9*k})}
  if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V;
  if(n==='board'){board();return true}
  if(n==='kiosk'){if(F.has('gt')){X.label(n);return true}if(!F.has('n1')){X.toast('Сначала прочитай записку на стойке','وَرَقَة');return true}kiosk();return true}
  if(n==='pass'){X.read('bp');X.flag('bp');return true}
  if(/^bg/.test(n)){const i=+n[2],b=BG[i];if(!F.has('bp')||F.has('bg')){X.toast(`${b[3]} ${b[2]} чемодан`,`حَقِيبَةٌ ${b[0]} ${b[1]}`);return true}if(i===v.bg){c().buzz([15,40,30]);X.flag('bg');X.toast('Твой чемодан. На нём паспорт','جَوَازُ السَّفَرِ')}else{X.shake(n);X.toast(`${b[3]} ${b[2]}. Не твой`,`${b[0]} ${b[1]}`)}return true}
  if(n==='pspt'){X.flag('pp');c().buzz([12,30,18]);const q=ph(v).st;X.toast(X.P.o.tr?q[1]:'В паспорте записано твоё место',q[0]);if(X.P.o.au)c().say(q[0]);return true}
  if(/^st\d/.test(n)){const r=+n[2],k=3-n[3];if(F.has('pp')&&!F.has('st')){if(n===seat(v)){c().buzz([15,40,30]);X.flag('st');X.toast('Твоё место. Объявление: иди на досмотр','اِذْهَبْ إِلَى التَّفْتِيشِ');if(X.P.o.au)c().say('اِذْهَبْ إِلَى التَّفْتِيشِ')}else{c().buzz(40);X.toast(`ряд ${r}, буква ${LT[k]}. Не твоё место`,`الصَّفُّ ${ROW[r][0]}، ${LT[k]}`)}return true}X.toast(`ряд ${r}, буква ${LT[k]}`,`الصَّفُّ ${ROW[r][0]}، ${LT[k]}`);return true}
  if(n==='note2'){X.read('n2');X.flag('n2');return true}
  if(/^ob/.test(n)){if(!F.has('n2')||F.has('ob')){X.label(n);return true}drop(+n[2]);return true}
  if(n==='gbox'&&!F.has('ob')){X.shut2('gdr');return true}},
use(){},act(f,d){if(f==='kn'){const e=$('.kpd .lcd'),ok=+d.v===X.V.fl[X.V.q][2];if(e.classList.contains('y'))return;e.textContent=X.AN(d.v);e.className='lcd '+(ok?'y':'n');c().buzz(ok?[15,40,30]:60);setTimeout(()=>{if(X.note!=='ksk')return;if(ok){X.shut();X.flag('gt');X.toast('Автомат напечатал талон','بِطَاقَة')}else{e.className='lcd';e.textContent='رَقْمُ الْبَوَّابَةِ؟'}},650)}},
words(){const v=X.V;return[['مَطَار','аэропорт'],['بَوَّابَة','выход на посадку'],['حَقِيبَة','чемодан'],['جَوَازُ السَّفَرِ','паспорт'],['صَفّ','ряд'],['مَقْعَد','место'],['أُسَافِرُ','я путешествую'],[BG[v.bg][0].replace(/ُ$/,''),BG[v.bg][2].replace(/ий$/,'яя').replace(/ый$/,'ая')],[BG[v.bg][1].replace(/ٌ$/,''),BG[v.bg][3].replace(/ий$|ой$/,'ая')],...v.ob.map(i=>OB[i].slice(0,2)),[CT[v.fl[v.q][0]][0],CT[v.fl[v.q][0]][2].replace('Доху','Доха')]]},
T:{ph,BG,OB,CT,HR,seat,LT}}});

/* ========== 10. Вокзал: часы и расписание, билетный автомат, стрелки ========== */
window.EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const CT=[['الْقَاهِرَة','الْقَاهِرَةِ','Каир'],['بَغْدَاد','بَغْدَادَ','Багдад'],['دِمَشْق','دِمَشْقَ','Дамаск'],['الرِّيَاض','الرِّيَاضِ','Эр-Рияд'],['طَنْطَا','طَنْطَا','Танту'],['حَلَب','حَلَبَ','Алеппо'],['الْبَصْرَة','الْبَصْرَةِ','Басру'],['تُونُس','تُونُسَ','Тунис']];
const DL={10:['عَشْرِ دَقَائِقَ','десять минут'],15:['رُبْعِ سَاعَةٍ','четверть часа'],20:['عِشْرِينَ دَقِيقَةً','двадцать минут'],30:['نِصْفِ سَاعَةٍ','полчаса'],60:['سَاعَةٍ','час']};
const NT=[,['تَذْكِرَةٌ وَاحِدَةٌ','один билет'],['تَذْكِرَتَانِ','два билета'],['ثَلَاثُ تَذَاكِرَ','три билета'],['أَرْبَعُ تَذَاكِرَ','четыре билета']],WY=[['ذَهَابٌ فَقَطْ','только туда'],['ذَهَابٌ وَإِيَابٌ','туда и обратно']],SD={'-1':['يَسَارًا','влево'],1:['يَمِينًا','вправо']};
const tm=m=>{m=(m+720)%720;return[Math.floor(m/60)||12,m%60]},tx=m=>{const[a,b]=tm(m);return X.AN(a+':'+String(b).padStart(2,'0'))};
const ph=v=>{const f=v.fl[v.q],g=CT[f[0]];return{n1:[`قِطَارِي إِلَى ${g[1]} بَعْدَ ${DL[v.d][0]}. رَقْمُ خِزَانَتِي مِثْلُ رَقْمِ الرَّصِيفِ`,`Мой поезд в ${g[2]} через ${DL[v.d][1]}. Номер моей камеры такой же, как номер платформы`],n2:[`${NT[v.n][0]} إِلَى ${g[1]}، ${WY[v.w][0]}`,`${NT[v.n][1][0].toUpperCase()+NT[v.n][1].slice(1)} в ${g[2]}, ${WY[v.w][1]}`],tp:[`الْقِطَارُ يَذْهَبُ ${SD[v.rt[0]][0]}، ثُمَّ ${SD[v.rt[1]][0]}، ثُمَّ ${SD[v.rt[2]][0]}`,`Поезд едет ${SD[v.rt[0]][1]}, потом ${SD[v.rt[1]][1]}, потом ${SD[v.rt[2]][1]}`]}};
let lv=[1,1,1],pk={},run=0;
const board=()=>{X.note='brd';const v=X.V;X.panel(`<div class="ntc brd"><div class="fls" dir="rtl"><b lang="ar">الْمَدِينَة</b><b lang="ar">السَّاعَة</b><b lang="ar">الرَّصِيف</b>${v.fl.map(f=>`<span lang="ar">${CT[f[0]][0]}</span><span>${tx(f[1])}</span><span>${X.AN(f[2])}</span>`).join('')}</div><p class="tlt">Сейчас на часах ${tx(v.t)}</p><button class="go" data-x="cls">Понятно</button></div>`)};
function drawB(W){const k=document.createElement('canvas');k.width=1104;k.height=648;const x=k.getContext('2d');x.fillStyle='#0a1512';x.fillRect(0,0,1104,648);x.textBaseline='middle';x.direction='rtl';const L=(t,px,y,al,s,cl)=>{x.fillStyle=cl;x.font=`700 ${s}px ${fam}`;x.textAlign=al;x.fillText(t,px,y)};x.fillStyle='#0f4a42';x.fillRect(0,0,1104,116);L('الْمَدِينَة',1064,56,'right',58,'#eaf6f2');L('السَّاعَة',500,56,'center',58,'#eaf6f2');L('الرَّصِيف',150,56,'center',58,'#eaf6f2');X.V.fl.forEach((f,i)=>{const y=186+i*130;if(i%2){x.fillStyle='#10231f';x.fillRect(0,y-65,1104,130)}L(CT[f[0]][0],1064,y-4,'right',82,'#f3efdf');L(tx(f[1]),500,y,'center',82,'#8df0cf');L(X.AN(f[2]),150,y,'center',88,'#8df0cf')});W.canv(W.O.brd,k,0xf0f0f0)}
function face(W){const k=document.createElement('canvas');k.width=k.height=640;const x=k.getContext('2d'),[h,m]=tm(X.V.t);x.fillStyle='#f6f4ea';x.fillRect(0,0,640,640);x.translate(320,320);x.fillStyle='#17323a';x.textAlign='center';x.textBaseline='middle';x.font=`700 62px ${fam}`;for(let i=1;i<=12;i++){const a=i*Math.PI/6;x.fillText(X.AN(i),Math.sin(a)*232,-Math.cos(a)*232+4)}for(let i=0;i<60;i++){x.save();x.rotate(i*Math.PI/30);x.fillRect(i%5?-2:-4,-300,i%5?4:8,i%5?12:20);x.restore()}const H=(a,l,w,cl)=>{x.save();x.rotate(a);x.strokeStyle=cl;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(0,34);x.lineTo(0,-l);x.stroke();x.restore()};H((h%12+m/60)*Math.PI/6,140,18,'#17323a');H(m*Math.PI/30,222,11,'#0b7a76');x.beginPath();x.arc(0,0,16,0,7);x.fill();W.canv(W.O.clkf,k,0xe8e8e8)}
const cts=v=>[...new Set(v.fl.map(f=>f[0]))];
function mach(){X.note='tkm';const v=X.V,b=(k,i,t,l='')=>`<button data-x="tk" data-k="${k}" data-v="${i}" aria-pressed="${pk[k]===i}"${l}>${t}</button>`;X.panel(`<div class="ntc tkm"><div class="tko" lang="ar">${cts(v).map(i=>b('c',i,CT[i][0])).join('')}</div><div class="tko n4">${[1,2,3,4].map(i=>b('n',i,X.AN(i))).join('')}</div><div class="tko">${b('w',0,'→',' aria-label="в одну сторону"')}${b('w',1,'⇄',' aria-label="две стрелки"')}</div><p class="tlt">Выбери по записке</p><button class="go" data-x="tkg">Напечатать</button><button data-x="cls">Отойти</button></div>`)}
// путь поезда: прямая и три развилки, как у модели
const TX=-.55,Y0=.10-.50,OF=[.40,.20,.10],ZL=.8175;
function pos(s,d){let x=TX,y=Y0+s;const u=(s-.10)/.25;for(let k=0;k<3;k++){const t=Math.max(0,Math.min(1,u-k));x+=d[k]*OF[k]*t*t*(3-2*t)}return[x,y]}
const S0=-.02,S1=.80;
function put(W,s,d){const o=W.O.loco,a=pos(s-.03,d),b=pos(s+.05,d),p=pos(s,d);o.position.copy(W.v([p[0],p[1],ZL]));o.rotation.y=-Math.atan2(b[0]-a[0],b[1]-a[1])}
function arrow(W,i){W.sign(W.O['la'+(i+1)],lv[i]>0?'→':'←',{w:240,h:120,fs:110,nb:1,bg:'#10181c',fg:'#8df0cf',c:0xffffff})}
function tilt(W,i,ms){const o=W.O['lv'+(i+1)],a=o.rotation.z,b=-lv[i]*.42;if(ms)W.go(ms,k=>{o.rotation.z=a+(b-a)*k});else o.rotation.z=b;arrow(W,i)}
function go(){const W=X.W,d=[...lv],ok=d.every((q,i)=>q===X.V.rt[i]);if(run)return;run=1;c().buzz(12);W.go(2600,k=>put(W,S0+(S1-S0)*k,d),()=>{if(X.W!==W)return;if(ok){run=0;c().buzz([15,40,30]);X.flag('rl');X.toast('Поезд приехал. Шкатулка открыта','وَصَلَ الْقِطَارُ')}else{c().buzz(60);X.toast('Не та платформа. Поезд возвращается','لَا');W.go(1300,k=>put(W,S1+(S0-S1)*k,d),()=>{run=0})}})}
const DYN={brd:'brd',clkf:'clk',note1:'dsk',tscr:'tkt',tick:'tkt',tickt:'tkt',sgT:'tkt',loco:'tbl',go:'tbl',got:'tbl',blid:'tbl',keyG:'tbl',sgS:null,sgG:'door',door:'door',purse:'lkr',note2:'lkr'};for(let i=1;i<6;i++)DYN['lk'+i]=DYN['ln'+i]='lkr';for(let i=1;i<4;i++)DYN['lv'+i]=DYN['la'+i]='tbl';
const alias={brd:'board',clkf:'clock',tscr:'tmach',sgT:'tmach',tickt:'tick',got:'go',blid:'kbox',sgG:'door',sgS:'sign'};for(let i=1;i<6;i++)alias['ln'+i]='lk'+i;for(let i=1;i<4;i++)alias['la'+i]='lv'+i;
const LK=n=>-1.55+.44*(n-.5),pl=()=>X.V.fl[X.V.q][2];
return{id:'room10',rv:3,t:'Вокзал',ar:'مَحَطَّةُ الْقِطَارِ',pic:'esc10',first:{t:250,d:20,fl:[[2,270,3],[1,270,5],[2,310,1],[0,300,4]],q:0,n:2,w:1,rt:[1,-1,1]},
plan(r,p){const R=n=>Math.floor(r()*n),D=[10,15,20,30,60],d=D[R(5)],o=pickN(r,D.filter(x=>x!==d),2),t=60+5*R(132),g=pickN(r,[...CT.keys()],3),b=pickN(r,[1,2,3,4,5],4),L=[[g[0],(t+d)%720,b[0]],[g[1],(t+d)%720,b[1]],[g[0],(t+o[0])%720,b[2]],[g[2],(t+o[1])%720,b[3]]],i=pickN(r,[0,1,2,3],4);return{t:t%720,d,fl:i.map(k=>L[k]),q:i.indexOf(0),n:1+R(4),w:R(2),rt:[0,1,2].map(()=>r()<.5?-1:1)}},
HOME:[[2.65,-1.95,1.62],[-1.2,1.5,1.1]],exit:[2.39,-2.7],
Z:{brd:[[-1.0,-.85,1.8],[-1.12,2.7,1.98]],clk:[[.62,.35,1.75],[.62,2.7,2.22]],dsk:[[.62,.75,1.6],[.62,2.26,1.05]],lkr:[[.15,-.45,1.62],[3.1,-.45,1.08]],tkt:[[1.30,1.72,1.55],[2.68,1.72,1.24]],tbl:[[-.55,-1.72,2.12],[-.55,.0,.80]],bnc:[[-1.2,-.9,1.5],[-1.2,-2.4,.6]],win:[[-.9,.9,1.6],[-3.2,0,1.6]],door:[[2.33,-1.2,1.45],[2.39,-2.7,1.08]]},
PR:[['board',[-2.15,-.15,2.6,2.7,1.4,2.64],'brd'],['clock',[.19,1.05,2.62,2.7,1.82,2.68],'clk'],['desk',[.05,1.2,1.98,2.6,0,1.02],'dsk'],['bell',[.86,.98,2.22,2.34,1.02,1.1],'dsk'],['lockb',[2.70,3.2,-1.58,.68,0,1.66],'lkr'],['tmach',[2.64,3.2,1.34,2.1,0,1.94],'tkt'],['ttable',[-1.48,.38,-.54,.74,0,.84],'tbl'],['panel',[-.98,-.12,-.74,-.53,.70,.815],'tbl'],['houses',[-1.42,-.98,-.35,.08,.80,.94],'tbl'],['kbox',[.09,.30,-.02,.12,.80,.9],'tbl'],['bench',[-1.85,-.55,-2.6,-1.95,0,.95],'bnc'],['case',[-3.1,-1.9,-2.6,-2.0,0,.6],'bnc'],['hat',[-1.7,-1.4,-2.45,-2.1,.45,.6],'bnc'],['plant',[-3.05,-2.35,1.9,2.6,0,.9],'win'],['ext',[1.45,1.8,-2.6,-2.25,0,.6],null],['window',[-3.3,-3.15,-1.75,1.75,.85,2.75],'win'],['sign',[-2.0,-.4,-2.7,-2.66,1.62,2.22],'bnc'],['lampc',[-1.85,-1.35,-.05,.45,2.7,3.0],null],['lampc',[.65,1.15,-.05,.45,2.7,3.0],null]],
DYN,deep:/^desk|board|^clock|lockb|ttable|tmach|bench|kbox/,alias,soft:[],locks:/^lk|kbox/,sideX:/^lk/,
NAME:{board:['جَدْوَلُ الْقِطَارَاتِ','расписание'],clock:['سَاعَة','часы'],desk:['طَاوِلَة','стойка'],bell:['جَرَس','звонок'],lockb:['خِزَانَة','камера хранения'],tmach:['آلَةُ التَّذَاكِرِ','билетный автомат'],ttable:['قِطَار','железная дорога'],panel:['لَوْحَة','пульт'],houses:['بَيْت','дом'],kbox:['صُنْدُوق','шкатулка'],bench:['مَقْعَد','скамья'],case:['حَقِيبَة','чемодан'],hat:['قُبَّعَة','шляпа'],plant:['نَبَات','растение'],ext:['مِطْفَأَة','огнетушитель'],window:['نَافِذَة','окно'],sign:['مَحَطَّةُ الْقِطَارِ','вокзал'],lampc:['مِصْبَاح','лампа'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],purse:['مَحْفَظَة','кошелёк'],tick:['تَذْكِرَة','билет'],loco:['قِطَار','поезд'],go:['زِرّ','кнопка'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries([1,2,3,4,5].map(i=>['lk'+i,['خِزَانَة','камера хранения']])),...Object.fromEntries([1,2,3].map(i=>['lv'+i,['ذِرَاع','рычаг']]))},
order:['n1','lk','pu','n2','tm','tp','rl','kg','ex'],NEED:{lk:['n1'],pu:['lk'],n2:['pu'],tm:['n2'],tp:['tm'],rl:['tp'],kg:['rl'],ex:['kg']},gates:['lk','tm','rl','kg'],
task(s){const q=ph(X.V);return({lk:q.n1,pu:['خُذِ الْمَحْفَظَةَ','Возьми кошелёк'],n2:['اِقْرَأِ الْوَرَقَةَ','Прочитай листок в камере'],tm:q.n2,tp:['خُذِ التَّذْكِرَةَ','Возьми билет'],rl:q.tp,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри вокзал. Записка на стойке',idle2:()=>'',
trg:s=>({n1:'note1',lk:'lk'+pl(),pu:'purse',n2:'note2',tm:'tscr',tp:'tick',rl:lv.findIndex((q,i)=>q!==X.V.rt[i])>=0?'lv'+(lv.findIndex((q,i)=>q!==X.V.rt[i])+1):'go',kg:'keyG',ex:'door'})[s],hz:s=>({n1:'dsk',lk:'lkr',pu:'lkr',n2:'lkr',tm:'tkt',tp:'tkt',rl:'tbl',kg:'tbl'})[s],
how:s=>({n1:'Подойди к стойке и нажми на записку.',lk:`На часах ${tx(X.V.t)}, поезд в ${tx(X.V.fl[X.V.q][1])}. Открой камеру номер ${pl()}.`,pu:'Возьми кошелёк из открытой камеры.',n2:'Нажми на листок в камере.',tm:`В автомате выбери: ${CT[X.V.fl[X.V.q][0]][0]}, ${X.V.n}, ${WY[X.V.w][1]}.`,tp:'Нажми на билет в автомате.',rl:`Поставь рычаги: ${X.V.rt.map(q=>SD[q][1]).join(', ')}. Потом нажми зелёную кнопку.`,kg:'Возьми ключ из шкатулки на столе.'})[s],
MSG:{lk:'камера открыта',pu:'кошелёк найден',n2:'листок прочитан',tm:'билет напечатан',tp:'билет прочитан',rl:'поезд приехал'},pads:{tm:'tkm'},
inv:()=>[X.F.has('pu')&&!X.F.has('tm')&&'pu',X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{pu:['مَحْفَظَة','кошелёк','purse','Теперь нажми на билетный автомат'],kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],vis:n=>n==='purse'||n==='note2'?X.F.has('lk'):n==='tick'?X.F.has('tm'):n==='keyG'?X.F.has('rl'):true,box(n,b){if(/^(lv|go)/.test(n))b.expandByScalar(.02)},
init(){lv=[1,1,1];lv=X.V.rt.map((q,i)=>i===1?q:-q);pk={};run=0},
place(W){const O=W.O,v=X.V,q=LK(pl());drawB(W);face(W);W.sign(O.note1,ph(v).n1[0],{w:640,h:457,fs:52});W.sign(O.note2,ph(v).n2[0],{w:500,h:400,fs:60});W.sign(O.tscr,'اِشْتَرِ تَذْكِرَةً',{w:640,h:520,fs:104,nb:1,bg:'#0b2a33',fg:'#d8fff1',c:0xffffff});W.sign(O.tickt,'تَذْكِرَة',{w:340,h:120,fs:80,nb:1});W.sign(O.got,'●',{w:90,h:90,fs:60,nb:1,bg:'#0f4a42',fg:'#8df0cf',c:0xffffff});
  const S=(n,t,w,h,fs)=>W.sign(O[n],t,{w,h,fs,nb:1,bg:'#0f2f45',fg:'#f1f6f8',c:0xe6e6e6});S('sgG','إِلَى الْقِطَارِ',920,260,150);S('sgS','مَحَطَّةُ الْقِطَارِ',1200,390,190);S('sgT','التَّذَاكِرُ',600,160,110);
  for(let i=1;i<6;i++){W.sign(O['ln'+i],X.AN(i),{w:200,h:200,fs:150,nb:1});O['lk'+i].attach(O['ln'+i])}
  O.purse.position.copy(W.v([2.92,q-.08,.968]));O.purse.scale.setScalar(1.15);O.note2.position.copy(W.v([3.17,q+.03,1.20]));O.note2.scale.setScalar(1.2);O.tick.attach(O.tickt);O.tick.scale.setScalar(1.3);
  O.keyG.position.copy(W.v([TX+.745,.05,.842]));O.keyG.rotation.set(-Math.PI/2,0,Math.PI/2);O.keyG.scale.setScalar(1.0);for(const n of['purse','note2','tick','keyG'])O[n].visible=false;put(W,S0,lv);for(let i=0;i<3;i++)tilt(W,i)},
apply(W,f,ms,mv){const O=W.O,v=X.V;
  if(f==='lk'){O.purse.visible=O.note2.visible=true;const o=O['lk'+pl()],a=o.rotation.y;mv(o,k=>{o.rotation.y=a+1.95*k})}if(f==='pu')W.take(O.purse,ms);
  if(f==='tm')O.tick.visible=true;if(f==='tp')W.take(O.tick,ms);
  if(f==='rl'){if(!ms||lv.some((q,i)=>q!==v.rt[i])){lv=[...v.rt];for(let i=0;i<3;i++)tilt(W,i);put(W,S1,lv)}O.keyG.visible=true;const o=O.blid,a=o.rotation.x;mv(o,k=>{o.rotation.x=a-1.75*k})}
  if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V,W=X.W;
  if(n==='board'){board();return true}
  if(n==='clock'){X.toast('на часах '+tx(v.t),'سَاعَة');return true}
  if(/^lk/.test(n)){const i=+n[2];if(F.has('lk')){X.toast('камера '+i,'خِزَانَة');return true}if(!F.has('n1')){X.toast('камера '+i+'. Сначала прочитай записку на стойке',X.AN(i));return true}if(i===pl()){c().buzz([15,40,30]);X.flag('lk');X.toast('Камера открыта','مَفْتُوح')}else{X.shake(n);X.toast('камера '+i+'. Закрыто, это не она',X.AN(i))}return true}
  if(n==='purse'){X.flag('pu');c().buzz([12,30,18]);X.toast('В кошельке деньги на билеты','نُقُود');return true}
  if(n==='note2'){if(!F.has('pu')){X.flag('pu')}X.read('n2');X.flag('n2');return true}
  if(n==='tmach'){if(F.has('tm')){X.label(n);return true}if(!F.has('n2')){X.toast('Нужны деньги и записка с заказом','نُقُود');return true}mach();return true}
  if(n==='tick'){X.read('tp');X.flag('tp');return true}
  if(/^lv/.test(n)){if(run||F.has('rl'))return true;const i=+n[2]-1;lv[i]=-lv[i];tilt(W,i,200);c().buzz(10);const q=SD[lv[i]];X.toast(q[1],q[0]);if(X.P.o.au)c().say(q[0]);return true}
  if(n==='go'){if(F.has('rl'))return true;if(!F.has('tp')){X.toast('Куда ехать, написано на билете','تَذْكِرَة');return true}go();return true}
  if(n==='kbox'&&!F.has('rl')){X.shut2('blid');return true}},
use(n,k){if(k==='pu'&&n==='tmach'){X.sel=null;if(X.F.has('n2'))mach();else X.toast('Прочитай листок в камере','وَرَقَة');return true}},
act(f,d){if(f==='tk'){pk[d.k]=+d.v;c().buzz(8);if(X.P.o.au&&d.k==='c')c().say(CT[+d.v][0]);mach()}
  if(f==='tkg'){const v=X.V,ok=pk.c===v.fl[v.q][0]&&pk.n===v.n&&pk.w===v.w,e=$('.tkm .tlt');if([pk.c,pk.n,pk.w].some(q=>q===undefined)){e.textContent='Выбери город, число билетов и стрелку';return}if(ok){X.shut();c().buzz([15,40,30]);X.flag('tm');X.toast('Билет напечатан','تَذْكِرَة')}else{c().buzz(60);e.textContent=pk.c!==v.fl[v.q][0]?'Не тот город':pk.n!==v.n?'Не то число билетов':'Проверь стрелку: туда или туда и обратно'}}},
words(){const v=X.V,g=CT[v.fl[v.q][0]];return[['مَحَطَّة','станция'],['قِطَار','поезд'],['رَصِيف','платформа'],['تَذْكِرَة','билет'],['خِزَانَة','камера хранения'],['دَقِيقَة','минута'],['سَاعَة','час'],['ذَهَاب','путь туда'],['إِيَاب','путь обратно'],['يَمِين','право'],['يَسَار','лево'],[DL[v.d][0].replace(/[ًٍ]$/,''),DL[v.d][1]]]},
T:{ph,CT,DL,NT,WY,SD,pos,lv:()=>lv,busy:()=>run,pl}}});

/* ========== 11. Офис: дни недели, алфавит, пароль под диктовку ========== */
window.EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const DY=[['السَّبْت','суббота','السَّبْتَ','السَّبْتُ'], ['الْأَحَد','воскресенье','الْأَحَدَ','الْأَحَدُ'], ['الِاثْنَيْن','понедельник','الِاثْنَيْنِ','الِاثْنَانِ'], ['الثُّلَاثَاء','вторник','الثُّلَاثَاءَ','الثُّلَاثَاءُ'], ['الْأَرْبِعَاء','среда','الْأَرْبِعَاءَ','الْأَرْبِعَاءُ'], ['الْخَمِيس','четверг','الْخَمِيسَ','الْخَمِيسُ'], ['الْجُمُعَة','пятница','الْجُمُعَةَ','الْجُمُعَةُ']];
const RL={1:['غَدًا','завтра'],2:['بَعْدَ غَدٍ','послезавтра'],3:['بَعْدَ ثَلَاثَةِ أَيَّامٍ','через три дня']},BS={0:['الْيَوْمُ هُوَ ','Сегодня '],1:['أَمْسِ كَانَ ','Вчера был день недели: '],2:['أَوَّلُ أَمْسِ كَانَ ','Позавчера был день недели: ']};
const NM=['أَحْمَد','بِلَال','تَمِيم','ثَابِت','جَابِر','حَسَن','خَالِد','رَاشِد','زَيْد','سَعِيد','شَرِيف','صَابِر','طَارِق','عُمَر','غَانِم','فَارِس','قَاسِم','كَرِيم','لُؤَيّ','مَاجِد','نَبِيل','هِشَام','وَلِيد','يَاسِر'];
const RN=['Ахмад','Биляль','Тамим','Сабит','Джабир','Хасан','Халид','Рашид','Зейд','Саид','Шариф','Сабир','Тарик','Умар','Ганим','Фарис','Касим','Карим','Луай','Маджид','Набиль','Хишам','Валид','Ясир'];
const WD=[['كِتَاب','книга','كتاب','قثط'],['قَلَم','ручка','قلم','كنب'],['بَاب','дверь','باب','نتد'],['مَكْتَب','письменный стол','مكتب','قطن'],['بَيْت','дом','بيت','نطي'],['شَمْس','солнце','شمس','صثن'],['قَمَر','луна','قمر','كزن'],['صُورَة','картина','صورة','سضز'],['حَاسُوب','компьютер','حاسوب','هصخ'],['سَاعَة','часы','ساعة','صأه'],['طَالِب','студент','طالب','تظن'],['هَاتِف','телефон','هاتف','حطق']];
const AB='ابتثجحخدذرزسشصضطظعغفقكلمنهويءأة';
const pic=v=>(v.dy+v.rl)%7,base=v=>(v.dy-v.bs+7)%7; // v.dy сегодня; встреча = сегодня + rl
const ph=v=>({n1:[`${BS[v.bs][0]}${DY[base(v)][v.bs?2:3]}. الِاجْتِمَاعُ ${RL[v.rl][0]}`,`${BS[v.bs][1]}${DY[base(v)][1]}. Встреча ${RL[v.rl][1]}`],n2:['رَتِّبِ الْمِلَفَّاتِ: أ، ب، ت','Расставь папки по арабскому алфавиту. Нажимай по порядку'],pw:['اُكْتُبْ كَلِمَةَ السِّرِّ فِي الْحَاسُوبِ','Напиши пароль на компьютере']});
const seq=v=>[1,2,3,4,5].sort((a,b)=>v.nm[a-1]-v.nm[b-1]);
let st=[],ty='',sh=0,bad=0;
// буквы: слово, похожие звуки и ещё случайные до двенадцати, порядок алфавита
const keys=v=>{const w=WD[v.pw],L=new Set([...w[2],...w[3]]);for(const l of v.ex)if(L.size<12)L.add(l);return[...L].sort((a,b)=>AB.indexOf(a)-AB.indexOf(b))};
const hear=()=>c().say(WD[X.V.pw][0]);
function screen(){const W=X.W;if(!W)return;const F=X.F;F.has('pc')?W.sign(W.O.mscr,'مَفْتُوح',{w:816,h:480,fs:150,nb:1,bg:'#0b2a33',fg:'#8df0cf',c:0xffffff}):W.sign(W.O.mscr,F.has('bd')?'كَلِمَةُ السِّرِّ':'مُغْلَق',{w:816,h:480,fs:F.has('bd')?120:140,nb:1,bg:'#0b2a33',fg:'#d8fff1',c:0xffffff})}
function comp(){X.note='cmp';const v=X.V;X.panel(`<div class="ntc kpd cmp"><p class="lcd${bad?' n':''}" lang="ar">${ty||'…'}</p><p class="tlw">${sh?X.h(WD[v.pw][1]):''}</p><div class="row"><button data-x="cs">Слушать</button><button data-x="ct">Перевод</button></div><div class="abk" dir="rtl">${keys(v).map(l=>`<button data-x="cl" data-v="${l}" lang="ar">${l}</button>`).join('')}</div><div class="row"><button data-x="cd">Стереть</button><button data-x="cls">Отойти</button></div></div>`)}
const spine=(W,i)=>{const k=document.createElement('canvas');k.width=250;k.height=368;const x=k.getContext('2d'),t=NM[X.V.nm[i-1]];x.fillStyle='#f4f1e6';x.fillRect(0,0,250,368);x.fillStyle='#17323a';x.textAlign='center';x.textBaseline='middle';x.direction='rtl';x.font=`700 150px ${fam}`;x.fillText(t[0],125,130);let s=76;do{x.font=`700 ${s}px ${fam}`;s-=2}while(x.measureText(t).width>228);x.fillText(t,125,290);W.canv(W.O['bl'+i],k,0xe0e0e0)};
function pull(i){const W=X.W,s=seq(X.V),o=W.O['bd'+i],x=W.J['bd'+i].p.x,nm=X.V.nm[i-1];X.toast(RN[nm],NM[nm]);if(X.P.o.au)c().say(NM[nm]);if(st.includes(i))return;
  if(s[st.length]===i){st.push(i);c().buzz(10);W.go(260,k=>{o.position.x=x-.13*k});if(st.length===5){c().buzz([15,40,30]);setTimeout(()=>{if(X.W===W){X.flag('bd');X.toast('Верно. Компьютер ждёт пароль','حَاسُوب')}},600)}}
  else{c().buzz(60);X.toast(`${RN[nm]}: рано. Начни сначала`,NM[nm]);for(const j of st){const q=W.O['bd'+j],a=q.position.x,b=W.J['bd'+j].p.x;W.go(260,k=>{q.position.x=a+(b-a)*k})}st=[]}}
const DYN={note1:'dsk',mscr:'dsk',cal:'cal',note2:'cal',sfd:'saf',keyG:'saf',door:'door'};for(let i=1;i<6;i++)DYN['bd'+i]=DYN['bl'+i]='shf';for(let i=1;i<8;i++)DYN['dy'+i]=DYN['dt'+i]='cal';
const alias={mscr:'comp',cal:'calb',sfd:'safe'};for(let i=1;i<6;i++)alias['bl'+i]='bd'+i;for(let i=1;i<8;i++)alias['dt'+i]='dy'+i;
return{id:'room11',rv:3,t:'Офис',ar:'الْمَكْتَبُ',pic:'esc11',first:{dy:2,bs:1,rl:2,nm:[12,1,15,4,17],pw:0,ex:['ر','و','ش','م','ن']},
plan(r,p){const R=n=>Math.floor(r()*n);return{dy:R(7),bs:R(3),rl:1+R(3),nm:pickN(r,[...NM.keys()],5),pw:R(WD.length),ex:pickN(r,[...'ابتجدرسعفكلمنهوي'],9)}},
HOME:[[2.35,-1.75,1.6],[-1.0,1.4,1.0]],exit:[2.24,-2.6],
Z:{dsk:[[-.62,.25,1.52],[-.62,1.5,.98]],cal:[[-.55,-.35,1.62],[-.55,-2.6,1.55]],shf:[[1.05,.15,1.5],[2.9,.15,1.28]],saf:[[1.02,-1.05,1.35],[1.02,-2.2,.78]],sof:[[-.9,.2,1.55],[-2.45,-.15,.45]],win:[[-.6,.3,1.6],[-3,.3,1.6]],door:[[2.18,-1.1,1.45],[2.24,-2.6,1.08]]},
PR:[['desk',[-1.5,.35,1.1,1.82,0,.76],'dsk'],['comp',[-.95,-.2,1.42,1.55,.76,1.36],'dsk'],['kbd',[-.82,-.34,1.2,1.36,.76,.79],'dsk'],['mug',[.07,.17,1.29,1.39,.76,.86],'dsk'],['pens',[-.05,.28,1.5,1.75,.76,.95],'dsk'],['dlamp',[-1.5,-1.05,1.45,1.82,.76,1.35],'dsk'],['arm',[-1.35,-.5,-.12,.85,0,.92],'dsk'],['rug',[-1.9,.9,-1.05,1.05,0,.02],null],['sofa',[-2.85,-2.05,-1.2,1.0,0,.9],'sof'],['ctab',[-2.0,-1.1,-.62,-.08,0,.35],'sof'],['shelfE',[2.68,3.0,-.80,1.10,1.10,1.65],'shf'],['lowb',[2.55,3.0,-.80,1.10,0,.72],'shf'],['encb',[2.65,2.95,-.75,-.1,.72,.98],'shf'],['plant',[2.65,2.95,.78,1.05,.72,1.05],'shf'],['mclock',[2.65,2.95,-.15,.35,1.65,1.9],'shf'],['vase',[2.7,2.95,.7,1.0,1.65,2.0],'shf'],['calb',[-1.27,.17,-2.6,-2.5,1.1,2.06],'cal'],['safe',[.74,1.30,-2.56,-2.05,.52,1.03],'saf'],['cabt',[.66,1.38,-2.58,-2.05,0,.52],'saf'],['plant',[-2.85,-2.1,1.7,2.4,0,.95],null],['plant',[2.1,2.8,1.6,2.4,0,.95],null],['window',[-3.1,-2.95,-1.6,1.5,.8,2.45],'win']],
DYN,deep:/^desk|calb|shelfE|lowb|safe|cabt|^sofa/,alias,soft:[],locks:/safe/,sideX:/^sfd/,
NAME:{desk:['مَكْتَب','письменный стол'],comp:['حَاسُوب','компьютер'],kbd:['لَوْحَةُ الْمَفَاتِيحِ','клавиатура'],mug:['كُوب','кружка'],pens:['أَقْلَام','ручки'],dlamp:['مِصْبَاح','лампа'],arm:['كُرْسِيّ','кресло'],rug:['سَجَّادَة','ковёр'],sofa:['أَرِيكَة','диван'],ctab:['طَاوِلَة','столик'],shelfE:['رَفّ','полка'],lowb:['خِزَانَة','шкаф'],encb:['كُتُب','книги'],plant:['نَبَات','растение'],mclock:['سَاعَة','часы'],vase:['زُهْرِيَّة','ваза'],calb:['تَقْوِيم','календарь'],safe:['خِزَانَة','сейф'],cabt:['خِزَانَة','тумба'],window:['نَافِذَة','окно'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries([1,2,3,4,5].map(i=>['bd'+i,['مِلَفّ','папка']])),...Object.fromEntries(DY.map((d,i)=>['dy'+(i+1),[d[0],d[1]]]))},
order:['n1','dy','n2','bd','pc','kg','ex'],NEED:{dy:['n1'],n2:['dy'],bd:['n2'],pc:['bd'],kg:['pc'],ex:['kg']},gates:['dy','bd','pc','kg'],
task(s){const q=ph(X.V);return({dy:q.n1,n2:['اِقْرَأِ الْوَرَقَةَ','Прочитай листок под календарём'],bd:q.n2,pc:q.pw,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри офис. Записка на столе',idle2:()=>'',
trg:s=>({n1:'note1',dy:'dy'+(pic(X.V)+1),n2:'note2',bd:'bd'+seq(X.V)[Math.min(4,st.length)],pc:'mscr',kg:'keyG',ex:'door'})[s],hz:s=>({n1:'dsk',dy:'cal',n2:'cal',bd:'shf',pc:'dsk',kg:'saf'})[s],
how:s=>({n1:'Подойди к столу и нажми на записку.',dy:`Сегодня ${DY[X.V.dy][1]}. Нажми на день: ${DY[pic(X.V)][1]}.`,n2:'Нажми на листок под календарём.',bd:'Нажимай на папки: '+seq(X.V).map(i=>RN[X.V.nm[i-1]]).join(', ')+'.',pc:`Нажми на компьютер. Пароль: ${WD[X.V.pw][1]}, ${[...WD[X.V.pw][2]].join(' ')}.`,kg:'Возьми ключ из сейфа.'})[s],
MSG:{dy:'день найден',n2:'листок прочитан',bd:'папки по порядку',pc:'пароль верный, сейф открыт'},pads:{pc:'cmp'},
inv:()=>[X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],vis:n=>n==='note2'?X.F.has('dy'):n==='keyG'?X.F.has('pc'):true,box(){},
init(){st=[];ty='';sh=X.P.o?.au===0?1:0;bad=0},
place(W){const O=W.O,v=X.V;W.sign(O.note1,ph(v).n1[0],{w:560,h:406,fs:58});W.sign(O.note2,ph(v).n2[0],{w:500,h:350,fs:60});W.sign(O.cal,'أَيَّامُ الْأُسْبُوعِ',{w:1200,h:170,fs:110,nb:1,bg:'#0f4a42',fg:'#f1ebdc',c:0xe0e0e0});screen();
  for(let i=1;i<6;i++){spine(W,i);O['bd'+i].attach(O['bl'+i])}for(let i=1;i<8;i++){W.sign(O['dt'+i],DY[i-1][0],{w:290,h:210,fs:62,nb:1});O['dy'+i].attach(O['dt'+i])}
  O.keyG.position.copy(W.v([1.02,-2.28,.80]));O.keyG.rotation.y=Math.PI;O.keyG.scale.setScalar(1.7);O.note2.visible=O.keyG.visible=false},
apply(W,f,ms,mv){const O=W.O,v=X.V;
  if(f==='dy'){W.sign(O['dt'+(pic(v)+1)],DY[pic(v)][0],{w:290,h:210,fs:62,nb:1,bg:'#bfe6d6'});O.note2.visible=true}
  if(f==='bd'){st=seq(v);for(const i of st)O['bd'+i].position.x=W.J['bd'+i].p.x-.13;screen()}
  if(f==='pc'){screen();O.keyG.visible=true;const o=O.sfd,a=o.rotation.y;mv(o,k=>{o.rotation.y=a+1.85*k})}
  if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V;
  if(/^dy/.test(n)){const i=+n[2]-1;if(!F.has('n1')||F.has('dy')){X.label(n);return true}if(i===pic(v)){c().buzz([15,40,30]);X.flag('dy');X.toast(DY[i][1]+'. Верно, внизу появился листок',DY[i][0])}else{X.shake(n);X.toast(DY[i][1]+'. Не этот день',DY[i][0])}return true}
  if(n==='note2'){X.read('n2');X.flag('n2');return true}
  if(/^bd/.test(n)){if(!F.has('n2')||F.has('bd')){const q=v.nm[n[2]-1];X.toast(RN[q],NM[q]);return true}pull(+n[2]);return true}
  if(n==='comp'||n==='kbd'){if(F.has('pc')){X.toast('Сейф открыт','مَفْتُوح');return true}if(!F.has('bd')){X.toast('Компьютер закрыт. Сначала папки','مُغْلَق');return true}comp();if(X.P.o.au&&!ty)hear();return true}
  if(n==='safe'&&!F.has('pc')){X.shut2('sfd');return true}},
use(){},act(f,d){const v=X.V,w=WD[v.pw][2];if(f==='cs')hear();if(f==='ct'){sh=1;comp()}if(f==='cd'){ty=[...ty].slice(0,-1).join('');bad=0;comp()}
  if(f==='cl'&&ty.length<w.length){ty+=d.v;bad=0;c().buzz(8);if(ty.length===w.length){if(ty===w){X.shut();c().buzz([15,40,30]);X.flag('pc');X.toast(X.P.o.tr?WD[v.pw][1]+'. Сейф открыт':'Сейф открыт',WD[v.pw][0]);return}bad=1;c().buzz(60);comp();setTimeout(()=>{if(X.note==='cmp'&&bad){bad=0;ty='';comp()}},900);return}comp()}},
words(){const v=X.V;return[['مَكْتَب','офис, письменный стол'],['اِجْتِمَاع','встреча'],['أَمْسِ','вчера'],['الْيَوْمَ','сегодня'],['غَدًا','завтра'],['بَعْدَ غَدٍ','послезавтра'],DY[pic(v)].slice(0,2),DY[v.dy].slice(0,2),['مِلَفّ','папка'],['حَاسُوب','компьютер'],['كَلِمَةُ السِّرِّ','пароль'],WD[v.pw].slice(0,2)]},
T:{ph,DY,NM,WD,AB,pic,base,seq,keys}}});
})();
