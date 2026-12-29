(()=>{
/* Комнаты «Побега» с пятой по седьмую: магазин, больница, арабский дом. Приложение скачивает их по одной. */
const{DG,DR,pickN}=window.EscU;
const fam='"Noto Naskh Arabic",serif';
const cap=s=>s[0].toUpperCase()+s.slice(1);

/* ========== 5. Магазин: цены, весы, три сундука, счёт ========== */
window.EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const GD=[['سُكَّر','сахар'],['أَرُزّ','рис'],['مِلْح','соль'],['قَهْوَة','кофе'],['دَقِيق','мука'],['شَاي','чай'],['تَمْر','финики'],['عَدَس','чечевица']];
const KG=[,'كِيلُو وَاحِد','كِيلُوَانِ',...DG.slice(3).map(x=>x+' كِيلُو')],KR=n=>DR[n]+(n===1?' килограмм':n<5?' килограмма':' килограммов');
const AC={6:'سِتَّةَ',7:'سَبْعَةَ',8:'ثَمَانِيَةَ',9:'تِسْعَةَ'};
const BX=[,['الْكَبِيرُ','الْكَبِيرِ','большого'],['الْمُتَوَسِّطُ','الْمُتَوَسِّطِ','среднего'],['الصَّغِيرُ','الصَّغِيرِ','маленького']];
const ON=[,'وَاحِدٌ','اِثْنَانِ','ثَلَاثَةٌ','أَرْبَعَةٌ','خَمْسَةٌ','سِتَّةٌ','سَبْعَةٌ','ثَمَانِيَةٌ','تِسْعَةٌ'],TN=[,,'عِشْرُونَ','ثَلَاثُونَ','أَرْبَعُونَ','خَمْسُونَ','سِتُّونَ','سَبْعُونَ'],TR=[,,'двадцать','тридцать','сорок','пятьдесят','шестьдесят','семьдесят'];
const sumT=n=>[`${ON[n%10]} وَ${TN[n/10|0]} دِرْهَمًا`,`${TR[n/10|0]} ${DR[n%10]} дирхам${n%10===1?'':n%10<5?'а':'ов'}`];
const best=v=>v.pr.indexOf((v.mx?Math.max:Math.min)(...v.pr))+1;
const ph=v=>({n1:v.mx?['اِفْتَحْ أَغْلَى عُلْبَةٍ','Открой самую дорогую коробку']:['اِفْتَحْ أَرْخَصَ عُلْبَةٍ','Открой самую дешёвую коробку'],n2:[`ضَعْ ${AC[v.tg]} كِيلُوغْرَامَاتٍ عَلَى الْمِيزَانِ`,`Положи на весы ${KR(v.tg)}`],bx:['الْمِفْتَاحُ لِلصُّنْدُوقِ '+BX[v.ch][1],`Ключ от ${BX[v.ch][2]} сундука`],py:['الْحِسَابُ: '+sumT(v.sm)[0],'Счёт: '+sumT(v.sm)[1]]});
const CX=[,[-1.95,-2.155],[-1.02,-2.202],[-.33,-2.243]],GY=i=>[-.92,-.58,-.24,.10][i-1],SL=[[-2.27,.565,.913],[-2.27,.76,.913],[-2.27,.66,1.135]];
let on=[],paid=[];
const wsum=()=>on.reduce((a,i)=>a+X.V.w[i-1],0);
const disp=(W,t)=>W.sign(W.O.disp,t,{w:600,h:136,fs:96,nb:1,bg:'#0c1f1d',fg:'#8df0cf',c:0xffffff});
function weigh(i){const W=X.W,o=W.O['sk'+i],k=on.indexOf(i),v=X.V,g=GD[v.gd[i-1]];X.toast(`${g[1]}, ${KR(v.w[i-1])}`,g[0]);if(X.P.o.au)c().say(g[0]+'، '+KG[v.w[i-1]]);
  if(k>=0){on.splice(k,1);fly(W,o,W.J['sk'+i].p);on.forEach((q,j)=>fly(W,W.O['sk'+q],W.v(SL[j])))}else{if(on.length>2)return X.toast('На весах больше нет места','مِيزَان');on.push(i);fly(W,o,W.v(SL[on.length-1]))}
  c().buzz(10);disp(W,X.AN(wsum()));if(wsum()===v.tg)setTimeout(()=>{if(X.W!==W||wsum()!==v.tg)return;c().buzz([15,40,30]);X.flag('wg');setTimeout(()=>{if(X.W!==W)return;const q=ph(v).bx;X.toast(X.P.o.tr?q[1]:'',q[0]);if(X.P.o.au)c().say(q[0])},700)},900)}
function fly(W,o,to){const a=o.position.clone();W.go(420,k=>{o.position.lerpVectors(a,to,k);o.position.y+=Math.sin(k*Math.PI)*.16})}
function pay(){X.note='pay';const s=paid.reduce((a,b)=>a+b,0),q=ph(X.V).py;X.panel(`<div class="ntc pay"><p lang="ar">${X.h(q[0])}</p><p class="tlt" ${X.P.o.tr?'':'hidden'}>${X.h(q[1])}</p><p class="psm"><b>${X.AN(s)}</b></p><div class="mny">${[10,5,1].map(n=>`<button data-x="mn" data-v="${n}" class="m${n}"><b>${X.AN(n)}</b><span lang="ar">${n===10?'عَشَرَة':DG[n]}</span></button>`).join('')}</div><div class="row"><button data-x="mz">Убрать всё</button><button class="go" data-x="mp">Заплатить</button></div><button data-x="cls">Отойти</button></div>`)}
const DYN={note1:'reg',regD:'reg',keyG:'reg',note2:'scl',disp:'scl',keyS:'shf',purse:'c1',door:'door',sgn:''};for(let i=1;i<6;i++){DYN['sk'+i]='scl';DYN['sl'+i]='scl'}for(let i=1;i<5;i++){DYN['gb'+i]='shf';DYN['gl'+i]='shf';DYN['pr'+i]='shf'}for(let i=1;i<4;i++)DYN['lid'+i]='c'+i;
const alias={disp:'scale'};for(let i=1;i<6;i++)alias['sl'+i]='sk'+i;for(let i=1;i<5;i++)alias['gl'+i]=alias['pr'+i]='gb'+i;for(let i=1;i<4;i++)alias['wc'+i]='lid'+i;
return{id:'room5',rv:2,t:'Магазин',ar:'الْمَتْجَرُ',pic:'esc5',first:{w:[2,4,1,5,3],gd:[0,1,2,3,5],tg:7,pr:[45,18,72,30],mx:0,ch:2,sm:26},
plan(r,p){const pr=[];while(pr.length<4){const n=11+Math.floor(r()*88);if(n%10&&!pr.some(x=>Math.abs(x-n)<4))pr.push(n)}return{w:pickN(r,[1,2,3,4,5],5),gd:pickN(r,[...GD.keys()],5),tg:6+Math.floor(r()*4),pr,mx:r()<.5?1:0,ch:1+Math.floor(r()*3),sm:(2+Math.floor(r()*6))*10+1+Math.floor(r()*9)}},
HOME:[[.55,-1.95,1.62],[-.75,1.5,1.0]],exit:[1.99,-2.4],
Z:{reg:[[-.05,.74,1.6],[1.32,.74,1.04]],shf:[[.45,-.41,1.62],[2.55,-.41,1.66]],scl:[[-.10,0,1.55],[-2.4,0,.92]],frt:[[-1.06,.5,1.62],[-1.06,1.9,.62]],door:[[1.95,-.95,1.45],[1.99,-2.4,1.08]],pan:[[.7,.1,1.5],[1.28,.1,.95]],crt:[[1.0,-1.0,1.45],[.95,-2.1,.65]],bak:[[1.25,1.2,1.5],[2.3,2.05,.45]],...Object.fromEntries([1,2,3].map(n=>['c'+n,[[CX[n][0],CX[n][1]+1.05,1.15],[CX[n][0],CX[n][1]+.05,.16]]]))},
PR:[['reg',[1.0,1.54,.62,1.22,.92,1.55],'reg'],['bread',[1.1,1.48,-.12,.32,.92,1.1],'pan'],['counter',[1.0,1.55,-.62,1.62,0,.92],'reg'],['shelfE',[2.38,2.7,-1.18,1.78,1.15,2.32],'shf'],['jars',[2.42,2.7,.3,1.72,1.58,1.75],'shf'],['cans',[2.42,2.7,-1.12,.2,1.2,1.34],'shf'],['scale',[-2.42,-2.12,.45,.87,.80,.93],'scl'],['ttable',[-2.68,-1.94,-.96,.96,.0,.80],'scl'],['apple',[-2.08,-1.42,1.6,2.14,.45,.90],'frt'],['lemon',[-1.39,-.73,1.6,2.14,.45,.90],'frt'],['avocado',[-.70,-.04,1.6,2.14,.45,.90],'frt'],['window',[-2.2,.4,2.36,2.5,.95,2.35],'frt'],['wshelf',[-2.7,-2.42,-1.26,1.26,1.60,1.95],'scl'],['cart',[.62,1.28,-2.36,-1.75,0,1.25],'crt'],['cbox',[2.0,2.55,1.7,2.35,0,.65],'bak'],['plant',[.35,1.05,1.7,2.4,0,.85],'frt'],['sshelf',[-2.35,.55,-2.4,-2.1,1.5,1.95],null],['lampc',[1.05,1.5,-.6,-.1,1.9,2.7],null],['lampc',[1.05,1.5,.7,1.2,1.9,2.7],null],...[1,2,3].map(n=>['wc'+n,[CX[n][0]-[,.41,.31,.23][n],CX[n][0]+[,.41,.31,.23][n],-2.36,[,-1.95,-2.04,-2.13][n],0,[,.34,.26,.19][n]],'c'+n])],
DYN,deep:/counter|shelfE|ttable|^wc/,alias,soft:[],locks:/^lid/,sideX:/^(gl|regD)/,
NAME:{reg:['صُنْدُوقُ النُّقُودِ','касса'],regD:['صُنْدُوقُ النُّقُودِ','касса'],bread:['خُبْز','хлеб'],counter:['طَاوِلَة','прилавок'],shelfE:['رَفّ','полка'],wshelf:['رَفّ','полка'],sshelf:['رَفّ','полка'],jars:['مُرَبَّى','варенье'],cans:['عُلَب','банки'],scale:['مِيزَان','весы'],ttable:['طَاوِلَة','стол'],apple:['تُفَّاح','яблоки'],lemon:['لَيْمُون','лимоны'],avocado:['أَفُوكَادُو','авокадо'],window:['نَافِذَة','окно'],cart:['عَرَبَة','тележка'],cbox:['صُنْدُوق','коробка'],plant:['نَبَات','растение'],lampc:['مِصْبَاح','лампа'],sgn:['أَهْلًا وَسَهْلًا','добро пожаловать'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],keyS:['مِفْتَاح','ключ'],keyG:['مِفْتَاح','ключ'],purse:['مَحْفَظَة','кошелёк'],door:['بَاب','дверь'],...Object.fromEntries([1,2,3,4,5].map(i=>['sk'+i,['كِيس','мешок']])),...Object.fromEntries([1,2,3,4].map(i=>['gb'+i,['عُلْبَة','коробка']])),...Object.fromEntries([1,2,3].map(i=>['lid'+i,['صُنْدُوق','сундук']]))},
order:['n1','bx','ks','n2','wg','ch','pu','py','kg','ex'],NEED:{bx:['n1'],ks:['bx'],wg:['n2'],ch:['ks','wg'],pu:['ch'],py:['pu'],kg:['py'],ex:['kg']},gates:['bx','wg','ch','py','kg'],
task(s){const q=ph(X.V);return({bx:q.n1,ks:['خُذِ الْمِفْتَاحَ','Возьми ключ'],n2:['اِقْرَأِ الْوَرَقَةَ','Прочитай листок у весов'],wg:q.n2,ch:q.bx,pu:['خُذِ الْمَحْفَظَةَ','Возьми кошелёк'],py:q.py,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри магазин. Записка у кассы',idle2:()=>'',
trg:s=>({n1:'note1',bx:'gb'+best(X.V),ks:'keyS',n2:'note2',wg:'disp',ch:'lid'+X.V.ch,pu:'purse',py:'regD',kg:'keyG',ex:'door'})[s],hz:s=>({n1:'reg',bx:'shf',ks:'shf',n2:'scl',wg:'scl',ch:'c'+X.V.ch,pu:'c'+X.V.ch,py:'reg',kg:'reg'})[s],
how:s=>({n1:'Подойди к кассе и нажми на записку.',bx:`Нажми на коробку с ценой ${X.V.pr[best(X.V)-1]}.`,ks:'Возьми серебряный ключ из коробки.',n2:'Подойди к столу с весами и нажми на листок.',wg:'Подойдут мешки: '+combo(X.V).map(i=>GD[X.V.gd[i-1]][1]).join(', ')+'. Лишние сними.',ch:`Нажми на серебряный ключ внизу экрана, потом на ${['','большой','средний','маленький'][X.V.ch]} сундук.`,pu:'Возьми кошелёк из сундука.',py:`Нажми на кассу и набери ${X.V.sm}.`,kg:'Возьми золотой ключ из кассы.'})[s],
MSG:{bx:'коробка открыта',ks:'серебряный ключ найден',n2:'листок прочитан',wg:'вес верный',ch:'сундук открыт',pu:'кошелёк найден',py:'счёт оплачен'},pads:{py:'pay'},
inv:()=>[X.F.has('ks')&&!X.F.has('ch')&&'ks',X.F.has('pu')&&!X.F.has('py')&&'pu',X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{ks:['مِفْتَاح','серебряный ключ','key'],pu:['مَحْفَظَة','кошелёк','purse','Теперь нажми на кассу'],kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],zn:n=>n==='purse'?'c'+X.V.ch:null,vis:n=>n==='keyS'?X.F.has('bx'):n==='purse'?X.F.has('ch'):n==='keyG'?X.F.has('py'):n!=='sgn'||1,box(){},
init(){on=[];paid=[]},
place(W){const O=W.O,v=X.V;W.sign(O.note1,ph(v).n1[0],{w:360,h:498,fs:60});W.sign(O.note2,ph(v).n2[0],{w:560,h:364,fs:56});W.sign(O.sgn,'أَهْلًا وَسَهْلًا',{w:1200,h:336,fs:170,nb:1,bg:'#0f4a42',fg:'#f1ebdc',c:0xd8d8d8});disp(W,X.AN(0));
  for(let i=1;i<6;i++){const k=document.createElement('canvas');k.width=330;k.height=220;const x=k.getContext('2d');x.fillStyle='#f4efe2';x.fillRect(0,0,330,220);x.fillStyle='#17323a';x.textAlign='center';x.direction='rtl';x.font=`700 118px ${fam}`;x.fillText(X.AN(v.w[i-1]),165,104);x.font=`600 62px ${fam}`;x.fillText(GD[v.gd[i-1]][0],165,184);W.canv(O['sl'+i],k,0xcfcabd);O['sk'+i].attach(O['sl'+i])}
  for(let i=1;i<5;i++){W.sign(O['pr'+i],X.AN(v.pr[i-1]),{w:340,h:170,fs:120})}
  O.keyS.position.copy(W.v([2.52,GY(best(v)),1.772]));O.keyS.rotation.y=Math.PI/2;O.keyS.scale.setScalar(2);
  const q=CX[v.ch];O.purse.position.copy(W.v([q[0],q[1],.035]));O.purse.scale.setScalar(v.ch===3?.95:1.15);O.keyG.position.copy(W.v([1.215,.967,1.012]));O.keyG.rotation.y=Math.PI/2;O.keyG.scale.setScalar(1.7);O.regD.attach(O.keyG);for(const n of['keyS','purse','keyG'])O[n].visible=false},
apply(W,f,ms,mv){const O=W.O,v=X.V,J=W.J;
  if(f==='bx'){O.keyS.visible=true;const o=O['gl'+best(v)],z=o.rotation.z;mv(o,k=>{o.rotation.z=z-1.05*k})}
  if(f==='ks')W.take(O.keyS,ms);if(f==='wg')disp(W,'الصُّنْدُوقُ '+BX[v.ch][0]);
  if(f==='ch'){O.purse.visible=true;const o=O['lid'+v.ch],a=o.rotation.x;mv(o,k=>{o.rotation.x=a+1.32*k})}
  if(f==='pu')W.take(O.purse,ms);if(f==='py'){O.keyG.visible=true;const o=O.regD,x=J.regD.p.x;mv(o,k=>{o.position.x=x-.155*k})}if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V,W=X.W;
  if(n==='gb'+best(v)&&F.has('bx')&&!F.has('ks'))n='keyS';if((n==='reg'||n==='regD')&&F.has('py')&&!F.has('kg')){X.flag('kg');c().buzz([12,30,18]);X.toast('Золотой ключ у тебя','مِفْتَاح');return true}
  if(n==='note2'){X.read('n2');X.flag('n2');return true}
  if(/^gb/.test(n)){const i=+n[2],p=v.pr[i-1];if(!F.has('n1')){X.toast('цена '+p+'. Сначала прочитай записку у кассы',X.AN(p));return true}if(F.has('bx')){X.toast('цена '+p,X.AN(p));return true}if(i===best(v)){c().buzz([12,30,18]);X.flag('bx');X.toast('Внутри ключ','مِفْتَاح')}else{X.shake('gl'+i);X.toast('цена '+p+'. Не эта коробка',X.AN(p))}return true}
  if(n==='keyS'){X.flag('ks');c().buzz([12,30,18]);X.toast('Серебряный ключ у тебя','مِفْتَاح');return true}
  if(/^sk/.test(n)){if(F.has('wg')){const g=GD[v.gd[+n[2]-1]];X.toast(g[1],g[0]);return true}if(!F.has('n2')){X.toast('Сначала прочитай листок на столе','وَرَقَة');return true}weigh(+n[2]);return true}
  if(n==='scale'){if(F.has('wg')){const q=ph(v).bx;X.toast(X.P.o.tr?q[1]:'',q[0]);return true}return false}
  if(/^lid/.test(n)){if(F.has('ch')&&+n[3]===v.ch)return false;const q=BX[+n[3]];X.shake(n);X.toast(['','большой','средний','маленький'][+n[3]]+' сундук, закрыто','الصُّنْدُوقُ '+q[0]);return true}
  if(n==='purse'){X.flag('pu');c().buzz([12,30,18]);const q=ph(v).py;X.toast(X.P.o.tr?q[1]:'В кошельке деньги и счёт',q[0]);if(X.P.o.au)c().say(q[0]);return true}
  if(n==='reg'||n==='regD'){if(F.has('py'))return false;if(!F.has('pu')){X.label('reg');return true}pay();return true}},
use(n,k){if(k==='ks'&&/^lid/.test(n)){const i=+n[3];if(!X.F.has('wg')){X.shake(n);X.toast('Какой сундук нужен? Подскажут весы','مِيزَان');X.sel=null;return true}if(i!==X.V.ch){X.shake(n);X.toast('Не этот сундук','لَا');return true}X.sel=null;c().buzz([20,40,20]);X.flag('ch');return true}
  if(k==='pu'){X.sel=null;if(n==='reg'||n==='regD'){pay();return true}return false}},
act(f,d){if(f==='mn'){const s=paid.reduce((a,b)=>a+b,0)+ +d.v;if(s>99)return;paid.push(+d.v);c().buzz(8);pay()}if(f==='mz'){paid=[];pay()}
  if(f==='mp'){const s=paid.reduce((a,b)=>a+b,0),t=X.V.sm;if(s===t){X.shut();c().buzz([15,40,30]);X.flag('py');X.toast('Спасибо! Касса открыта','شُكْرًا')}else{c().buzz(50);const e=$('.pay .tlt');if(e){e.hidden=false;e.textContent=s<t?'أَقَلُّ. Здесь меньше, чем нужно':'أَكْثَرُ. Здесь больше, чем нужно'}}}},
words(){const v=X.V;return[['مِيزَان','весы'],['مَحْفَظَة','кошелёк'],['عُلْبَة','коробка'],['صُنْدُوق','сундук'],['كَبِير','большой'],['صَغِير','маленький'],v.mx?['غَالٍ','дорогой']:['رَخِيص','дешёвый'],...v.gd.map(i=>GD[i]),[DG[v.tg],DR[v.tg]],[DG[v.sm%10],DR[v.sm%10]],['حِسَاب','счёт']]},
T:{ph,GD,best,combo:v=>combo(v)}};
/** Мешки, которые вместе дают нужный вес: не больше трёх. */
function combo(v){for(let m=1;m<32;m++){const L=[1,2,3,4,5].filter(i=>m>>i-1&1);if(L.length<4&&L.reduce((a,i)=>a+v.w[i-1],0)===v.tg)return L}return[]}});

/* ========== 6. Больница: снимок, таблетки, таблица для зрения ========== */
window.EscRooms.push(X=>{const c=()=>X.c;
const BP=[['يَد','рука','يَدِي تُؤْلِمُنِي','У меня болит рука'],['قَدَم','стопа','قَدَمِي تُؤْلِمُنِي','У меня болит стопа'],['رُكْبَة','колено','رُكْبَتِي تُؤْلِمُنِي','У меня болит колено'],['مِرْفَق','локоть','مِرْفَقِي يُؤْلِمُنِي','У меня болит локоть']];
const PL={w:['الْبَيْضَاءُ','белая','أَبْيَض','белый'],r:['الْحَمْرَاءُ','красная','أَحْمَر','красный'],b:['الزَّرْقَاءُ','синяя','أَزْرَق','синий'],g:['الْخَضْرَاءُ','зелёная','أَخْضَر','зелёный']};
const TM=[['صَبَاحًا','утром'],['ظُهْرًا','днём'],['مَسَاءً','вечером']];
const DT={0:'احدرسصطعكلمو',1:'بجخذزضظغفن',2:'تقي',3:'ثش'},DQ={0:['بِلَا نُقَطٍ','без точек'],1:['بِنُقْطَةٍ وَاحِدَةٍ','с одной точкой'],2:['بِنُقْطَتَيْنِ','с двумя точками'],3:['بِثَلَاثِ نُقَطٍ','с тремя точками']},DN={0:'без точек',1:'одна точка',2:'две точки',3:'три точки'},dots=l=>+Object.keys(DT).find(k=>DT[k].includes(l));
const need=v=>v.lt.filter(l=>dots(l)===v.dq);
const ph=v=>({n1:[BP[v.p][2]+'. أَيْنَ الصُّورَةُ؟',BP[v.p][3]+'. Где снимок?'],n2:[`الْحَبَّةُ ${PL[v.pl[0]][0]} ${TM[0][0]}، وَ${PL[v.pl[1]][0]} ${TM[1][0]}، وَ${PL[v.pl[2]][0]} ${TM[2][0]}`,`${cap(PL[v.pl[0]][1])} таблетка утром, ${PL[v.pl[1]][1]} днём, ${PL[v.pl[2]][1]} вечером`],n3:['اِضْغَطْ عَلَى الْحُرُوفِ '+DQ[v.dq][0],'Нажми на буквы '+DQ[v.dq][1]]});
const CH=.90,CY=i=>[,-.57,-.42,-.27][i],RW=[1,2,3,4],BD=[[185,150,150],[330,120],[480,96],[620,74]];
let cur=null,put={},got=new Set(),miss=null,kc=null;
// снимок берём из общего листа: четыре в ряд
const film=(W,i,w=320,h=440)=>{const m=W.I['xr.jpg'],k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(m,i*m.width/4,0,m.width/4,m.height,0,0,w,h);return k};
function pickF(){X.note='flm';X.panel(`<div class="ntc flm"><p lang="ar">${X.h(BP[X.V.p][2])}</p><p class="tlt" ${X.P.o.tr?'':'hidden'}>${X.h(BP[X.V.p][3])}</p><div class="fg">${X.V.fo.map(i=>`<button data-x="fl" data-v="${i}" aria-label="Снимок"></button>`).join('')}</div><button data-x="cls">Отойти</button></div>`);for(const b of document.querySelectorAll('.flm [data-x=fl]'))b.append(film(X.W,+b.dataset.v,240,330))}
const LP=(()=>{const L=[];let i=0;RW.forEach((n,r)=>{for(let k=0;k<n;k++)L.push({i:i++,r,x:320+((n-1)/2-k)*[0,210,170,140][r],y:[205,400,560,700][r],s:[190,150,118,92][r]})});return L})();
function chart(W){const k=kc||(kc=document.createElement('canvas'));k.width=640;k.height=865;const x=k.getContext('2d');x.fillStyle='#f7f8f5';x.fillRect(0,0,640,865);x.textAlign='center';for(const p of LP){const l=X.V.lt[p.i];if(got.has(l)||miss===l){x.fillStyle=miss===l?'#f3c9c4':'#bfe6d6';x.beginPath();x.arc(p.x,p.y-p.s*.24,p.s*.62,0,7);x.fill()}x.fillStyle='#16262b';x.font=`700 ${p.s}px ${fam}`;x.fillText(l,p.x,p.y)}
  x.strokeStyle='#0b7a76';x.lineWidth=5;x.beginPath();x.moveTo(60,790);x.lineTo(580,790);x.stroke();if(!W.ct){W.ct=W.canv(W.O.chart,k,0xe6e6e6)}W.ct.needsUpdate=true;W.dirty=2}
function eye(u){const px=u.x*640,py=(1-u.y)*865,p=LP.map(p=>({p,d:Math.hypot(px-p.x,py-(p.y-p.s*.24))/p.s})).sort((a,b)=>a.d-b.d)[0];if(!p||p.d>.85)return;const l=X.V.lt[p.p.i],W=X.W;if(got.has(l))return;const n=dots(l);X.toast(DN[n],l);if(X.P.o.au)c().say(l);
  if(n===X.V.dq){got.add(l);c().buzz(10);chart(W);if(need(X.V).every(q=>got.has(q))){c().buzz([15,40,30]);setTimeout(()=>X.W===W&&X.flag('ey'),700)}}else{miss=l;c().buzz(50);chart(W);setTimeout(()=>{if(X.W!==W)return;miss=null;chart(W)},700)}}
const DP={w:[2.53,-.915],r:[2.53,-.985],b:[2.53,-.915],g:[2.53,-.985]};
const slot=(W,i)=>W.v([2.53,CY(i),CH+.007]);
function mvp(W,k,to){const o=W.O['pil_'+k],a=o.position.clone();W.go(380,q=>{o.position.lerpVectors(a,to,q);o.position.y+=Math.sin(q*Math.PI)*.08})}
function pill(k){const W=X.W,o=W.O['pil_'+k];if(cur&&cur!==k&&!Object.values(put).includes(cur))drop();for(const i in put)if(put[i]===k)delete put[i];cur=k;const a=o.position.clone(),b=W.J['pil_'+k].p.clone();b.y+=.05;W.go(220,q=>o.position.lerpVectors(a,b,q));X.toast(PL[k][1]+' таблетка. Теперь нажми на ящичек','الْحَبَّةُ '+PL[k][0]);if(X.P.o.au)c().say('الْحَبَّةُ '+PL[k][0]);c().buzz(8)}
function drop(){if(!cur)return;mvp(X.W,cur,X.W.J['pil_'+cur].p);cur=null}
function cell(i){const W=X.W;X.toast(TM[i-1][1],TM[i-1][0]);if(!cur){if(X.P.o.au)c().say(TM[i-1][0]);return}if(put[i]){mvp(W,put[i],W.J['pil_'+put[i]].p);delete put[i]}put[i]=cur;mvp(W,cur,slot(W,i));cur=null;c().buzz(10);
  if([1,2,3].every(j=>put[j]))setTimeout(()=>{if(X.W!==W||X.F.has('pl')||![1,2,3].every(j=>put[j]))return;if([1,2,3].every(j=>put[j]===X.V.pl[j-1])){c().buzz([15,40,30]);X.flag('pl');X.toast('Верно. Аптечка открыта','صَحِيح')}else{c().buzz(60);X.toast('Не так, как в рецепте. Попробуй снова','خَطَأ');for(const j in put)mvp(W,put[j],W.J['pil_'+put[j]].p);put={}}},650)}
const DYN={note1:'dsk',fold:'dsk',note2:'dsk',film:'lgt',film0:'lgt',boxL:'cnt',note3:'cnt',pil_w:'pls',pil_r:'pls',pil_b:'pls',pil_g:'pls',pl1:'pls',pl2:'pls',pl3:'pls',chart:'eye',cabD:'cab',keyG:'cab',door:'door'};
return{id:'room6',rv:2,t:'Больница',ar:'الْمُسْتَشْفَى',pic:'esc6',img:['xr.jpg'],first:{p:0,fo:[2,0,3,1],pl:['r','w','b'],dq:2,lt:['م','ت','ب','ش','ي','د','ن','ق','س','ف']},
plan(r,p){const dq=Math.floor(r()*4),t=pickN(r,[...DT[dq]],Math.min(3,DT[dq].length)),o=pickN(r,Object.keys(DT).filter(k=>+k!==dq).flatMap(k=>[...DT[k]]),10-t.length);return{p:Math.floor(r()*4),fo:pickN(r,[0,1,2,3],4),pl:pickN(r,['w','r','b','g'],3),dq,lt:pickN(r,[...t,...o],10)}},
HOME:[[1.75,-1.95,1.62],[-.8,1.5,.95]],exit:[2.06,-2.4],
Z:{dsk:[[-.22,.85,1.55],[-.22,1.92,.76]],lgt:[[-1.25,-.95,1.55],[-2.75,-.95,1.55]],cnt:[[.50,-.35,1.62],[2.55,-.35,.92]],pls:[[1.50,-.62,1.68],[2.55,-.62,.86]],eye:[[-.75,-.75,1.52],[-.75,-2.4,1.5]],cab:[[1.0,1.11,1.45],[2.6,1.11,1.15]],door:[[2.0,-.95,1.45],[2.06,-2.4,1.08]],bed:[[-1.1,.55,1.6],[-2.4,1.25,.7]],wh:[[-1.2,-.6,1.45],[-2.2,-1.65,.55]],med:[[1.35,-.45,1.75],[2.75,-.45,1.85]]},
PR:[['desk',[-1.15,.75,1.6,2.33,0,.76],'dsk'],['laptop',[-.3,.2,1.85,2.2,.75,1.15],'dsk'],['micro',[.35,.7,1.75,2.2,.75,1.15],'dsk'],['pens',[-1.06,-.94,1.72,1.84,.75,.92],'dsk'],['dlamp',[-1.15,-.65,1.9,2.33,.92,1.3],'dsk'],['bed',[-2.76,-2.03,.22,2.15,0,.72],'bed'],['pillow',[-2.7,-2.1,1.62,2.08,.68,.86],'bed'],['screen',[-2.75,-1.15,-.2,.25,0,1.65],'bed'],['lightb',[-2.8,-2.7,-1.6,-.3,1.17,1.93],'lgt'],['wheel',[-2.72,-1.7,-2.2,-1.1,0,1.05],'wh'],['crut',[.3,.85,-2.4,-2.1,0,1.42],null],['stool',[-1.9,-1.35,.58,1.12,0,.5],'bed'],['stool',[-.25,.29,1.0,1.55,0,.5],'dsk'],['cabt',[2.2,2.8,-1.58,.65,0,.9],'cnt'],['org',[2.45,2.62,-.66,-.18,.90,.95],'pls'],['dish',[2.42,2.64,-1.06,-.84,.90,.925],'pls'],['mbox',[2.36,2.72,0,.5,.90,.98],'cnt'],['meds',[2.58,2.8,-1.46,.53,1.62,2.22],'med'],['kcab',[2.34,2.8,.78,1.44,0,1.93],'cab'],['plant',[2.0,2.75,1.6,2.35,0,.85],null],['window',[-1.4,1.1,2.36,2.5,.98,2.3],'dsk'],['lampc',[-1.25,-.95,-1.0,1.2,2.6,2.85],null],['lampc',[.95,1.25,-1.0,1.2,2.6,2.85],null]],
DYN,deep:/^desk|cabt|kcab|lightb/,alias:{film:'lightb',film0:'lightb',cabD:'kcab',boxL:'mbox'},soft:[],locks:/kcab|mbox/,sideX:/^cabD/,
NAME:{desk:['مَكْتَب','стол'],laptop:['حَاسُوب','компьютер'],micro:['مِجْهَر','микроскоп'],pens:['أَقْلَام','ручки'],dlamp:['مِصْبَاح','лампа'],bed:['سَرِير','кровать'],pillow:['وِسَادَة','подушка'],screen:['سِتَار','ширма'],lightb:['صُورَةُ أَشِعَّةٍ','рентген'],wheel:['كُرْسِيٌّ مُتَحَرِّك','инвалидное кресло'],crut:['عُكَّاز','костыль'],stool:['كُرْسِيّ','стул'],cabt:['خِزَانَة','шкаф'],org:['دَوَاء','лекарство'],dish:['حُبُوب','таблетки'],mbox:['صُنْدُوقُ الْإِسْعَافِ','аптечка'],meds:['أَدْوِيَة','лекарства'],kcab:['خِزَانَة','шкаф'],plant:['نَبَات','растение'],window:['نَافِذَة','окно'],lampc:['مِصْبَاح','лампа'],chart:['حُرُوف','буквы'],fold:['مِلَفّ','папка'],note1:['وَرَقَة','лист бумаги'],note2:['وَصْفَة','рецепт'],note3:['وَرَقَة','лист бумаги'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries([1,2,3].map(i=>['pl'+i,TM[i-1]])),...Object.fromEntries(Object.keys(PL).map(k=>['pil_'+k,['حَبَّة','таблетка']]))},
order:['n1','xr','n2','pl','n3','ey','kg','ex'],NEED:{xr:['n1'],n2:['xr'],pl:['n2'],n3:['pl'],ey:['n3'],kg:['ey'],ex:['kg']},gates:['xr','pl','ey','kg'],
task(s){const q=ph(X.V);return({xr:q.n1,n2:['اِقْرَأِ الْوَصْفَةَ','Прочитай рецепт на столе'],pl:q.n2,n3:['اِقْرَأِ الْوَرَقَةَ','Прочитай листок в аптечке'],ey:q.n3,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри кабинет. Карточка на столе врача',idle2:()=>'',
trg:s=>({n1:'note1',xr:'fold',n2:'note2',pl:'pil_'+X.V.pl[0],n3:'note3',ey:'chart',kg:'keyG',ex:'door'})[s],hz:s=>({n1:'dsk',xr:'dsk',n2:'dsk',pl:'pls',n3:'cnt',ey:'eye',kg:'cab'})[s],
how:s=>({n1:'Подойди к столу врача и нажми на карточку.',xr:`Нажми на зелёную папку на столе и выбери снимок: ${BP[X.V.p][1]}.`,n2:'Нажми на рецепт на столе врача.',pl:`Нажми на таблетку, потом на ящичек. ${ph(X.V).n2[1]}. Утро справа.`,n3:'Нажми на листок в открытой аптечке.',ey:'Нажми на буквы: '+need(X.V).join(' ')+'.',kg:'Возьми ключ из открытого шкафа.'})[s],
MSG:{xr:'снимок найден',n2:'рецепт прочитан',pl:'таблетки разложены',n3:'листок прочитан',ey:'буквы найдены'},pads:{xr:'flm'},
inv:()=>[X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],vis:n=>n==='note2'?X.F.has('xr'):n==='note3'?X.F.has('pl'):n==='keyG'?X.F.has('ey'):n!=='film',box(n,b){if(/^pl\d/.test(n)){b.min.x-=.0;b.max.x+=.14;b.max.y+=.02;b.expandByScalar(.004)}if(/^pil/.test(n))b.expandByScalar(.013)},
init(){cur=null;put={};got=new Set;miss=null},
place(W){const O=W.O,v=X.V;W.ct=null;for(const k of'wrbg')O['pil_'+k].scale.setScalar(1.55);W.sign(O.note1,ph(v).n1[0],{w:400,h:541,fs:58});W.sign(O.note2,ph(v).n2[0],{w:420,h:551,fs:50});W.sign(O.note3,ph(v).n3[0],{w:560,h:383,fs:60});
  for(let i=1;i<4;i++){const o=O['pl'+(4-i)];W.sign(o,TM[3-i][0],{w:480,h:154,fs:88,nb:1})}
  // подписи: утро справа
  const a=O.pl1.position.clone();O.pl1.position.copy(O.pl3.position);O.pl3.position.copy(a);
  O.note3.position.copy(W.v([2.54,.25,CH+.078]));O.note3.rotation.y=-Math.PI/2;
  const e=document.createElement('canvas');e.width=320;e.height=440;const x=e.getContext('2d');x.fillStyle='#dfeaf0';x.fillRect(0,0,320,440);W.canv(O.film,e,0xffffff);W.canv(O.film0,film(W,(v.p+1)%4),0xffffff);O.film.visible=false;
  O.keyG.position.copy(W.v([2.60,1.11,1.27]));const p=new THREE.Vector3(0,-1,0),q=W.v([-1,0,0]),z=new THREE.Vector3().crossVectors(p,q);O.keyG.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(p,q,z));O.keyG.scale.setScalar(1.4);
  for(const n of['note2','note3','keyG'])O[n].visible=false;chart(W)},
apply(W,f,ms,mv){const O=W.O,v=X.V;
  if(f==='xr'){W.canv(O.film,film(W,v.p),0xffffff);O.film.visible=true;O.note2.visible=true}
  if(f==='pl'){v.pl.forEach((k,i)=>{cur=null;put[i+1]=k;if(ms)mvp(W,k,slot(W,i+1));else O['pil_'+k].position.copy(slot(W,i+1))});O.note3.visible=true;const o=O.boxL,a=o.rotation.z;mv(o,k=>{o.rotation.z=a-1.7*k})}
  if(f==='ey'){need(v).forEach(l=>got.add(l));chart(W);O.keyG.visible=true;const o=O.cabD,a=o.rotation.y;mv(o,k=>{o.rotation.y=a-1.85*k})}if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V;
  if(n==='note2'||n==='note3'){const k='n'+n[4];X.read(k);X.flag(k);return true}
  if(n==='fold'||n==='lightb'){if(F.has('xr')){X.toast(BP[v.p][1],BP[v.p][0]);return true}if(!F.has('n1')){X.label(n);return true}pickF();return true}
  if(/^pil_/.test(n)){if(F.has('pl')||!F.has('n2')){const k=PL[n[4]];X.toast(k[1]+' таблетка'+(F.has('n2')?'':'. Нужен рецепт врача'),'الْحَبَّةُ '+k[0]);return true}pill(n[4]);return true}
  if(/^pl\d/.test(n)){if(F.has('pl')||!F.has('n2')){X.label(n);return true}cell(+n[2]);return true}
  if(n==='mbox'&&!F.has('pl')){X.shut2('boxL');return true}if(n==='kcab'&&!F.has('ey')){X.shut2('cabD');return true}
  if(n==='chart'){if(!F.has('n3')||F.has('ey')){X.label(n);return true}return true}},
tap(W,x,y,q){if(q?.n==='chart'&&X.zone==='eye'&&X.F.has('n3')&&!X.F.has('ey')&&!X.note){const u=W.uv('chart',x,y);if(u){eye(u);return true}}return false},
use(){},
act(f,d){if(f==='fl'){const i=+d.v,W=X.W;if(i===X.V.p){c().buzz([15,40,30]);X.shut();X.zoomTo('lgt');X.flag('xr');X.toast(BP[i][1]+'. Рецепт ждёт на столе',BP[i][0]);if(X.P.o.au)c().say(BP[i][0])}else{c().buzz(50);const e=X.$('.flm .tlt');if(e){e.hidden=false;e.innerHTML=`<span lang="ar">${X.h(BP[i][0])}</span>, это ${BP[i][1]}`}if(X.P.o.au)c().say(BP[i][0])}}},
words(){const v=X.V;return[['طَبِيب','врач'],['مُسْتَشْفًى','больница'],['دَوَاء','лекарство'],...BP.map(x=>x.slice(0,2)),['صَبَاح','утро'],['مَسَاء','вечер'],...v.pl.map(k=>PL[k].slice(2)),['حَرْف','буква'],['نُقْطَة','точка']]},
T:{ph,BP,PL,TM,need,dots,LP}}});

/* ========== 7. Арабский дом: фонари, кофе, мозаика ========== */
window.EscRooms.push(X=>{const c=()=>X.c;
const O1=[,['الْأَوَّلُ','الْأَوَّلِ','первый','первого'],['الثَّانِي','الثَّانِي','второй','второго'],['الثَّالِثُ','الثَّالِثِ','третий','третьего'],['الرَّابِعُ','الرَّابِعِ','четвёртый','четвёртого']];
const IN={C:['الْقَهْوَةَ','кофе','قَهْوَة'],H:['الْهَيْلَ','кардамон','هَيْل'],Z:['الزَّعْفَرَانَ','шафран','زَعْفَرَان']};
const GR=[['مَرْحَبًا','привет'],['أَهْلًا','добро пожаловать'],['تَفَضَّلْ','пожалуйста, проходи'],['شُكْرًا','спасибо'],['سَلَام','мир']];
const ph=v=>{const[a,b,d,e]=v.ln;return{n1:[`اِبْدَأْ بِالْمِصْبَاحِ ${O1[a][1]}. ${v.bf?`${O1[b][0]} قَبْلَ ${O1[d][1]}`:`${O1[d][0]} بَعْدَ ${O1[b][1]}`}. ${O1[e][0]} فِي النِّهَايَةِ`,`Начни с фонаря номер ${a}. ${v.bf?`${cap(O1[b][2])} раньше ${O1[d][3]}`:`${cap(O1[d][2])} после ${O1[b][3]}`}. ${cap(O1[e][2])} в конце`],n2:[`ضَعِ الْمَاءَ، ثُمَّ ${IN[v.cf[0]][0]}، ثُمَّ ${IN[v.cf[1]][0]}، ثُمَّ ${IN[v.cf[2]][0]}، ثُمَّ صُبَّ فِي الْفِنْجَانِ`,`Налей воду, потом ${IN[v.cf[0]][1]}, потом ${IN[v.cf[1]][1]}, потом ${IN[v.cf[2]][1]}, потом налей в чашку`],n3:['أَدِرِ الْبَلَاطَ وَاقْرَأِ الْكَلِمَةَ','Поверни плитки и прочитай слово']}};
const LY=n=>[,.96,.32,-.32,-.96][n],FN=n=>'fl'+(5-n); // первый фонарь справа
let lit=[],mix=[],rot=[],halo=null;
const seq=v=>['jugW',...v.cf.map(k=>'bw'+k),'cup'];
function glow(W,n,on,ms=300){const o=W.O[FN(n)],h=o.userData.h;o.visible=h.visible=on;if(!on){W.dirty=2;return}W.go(ms,k=>{o.scale.setScalar(.3+1.25*k);h.scale.setScalar(.62*k+.001)})}
function lamp(n){const v=X.V,W=X.W;if(lit.includes(n))return X.toast(O1[n][2]+' фонарь уже горит','الْمِصْبَاحُ '+O1[n][0]);X.toast(O1[n][2]+' фонарь','الْمِصْبَاحُ '+O1[n][0]);if(X.P.o.au)c().say('الْمِصْبَاحُ '+O1[n][0]);lit.push(n);glow(W,n,true);c().buzz(10);
  if(v.ln[lit.length-1]!==n)setTimeout(()=>{if(X.W!==W||X.F.has('la'))return;c().buzz(60);for(const i of lit)glow(W,i,false);lit=[];X.toast('Порядок другой. Фонари погасли','خَطَأ')},800);else if(lit.length>3)setTimeout(()=>{if(X.W!==W||X.F.has('la'))return;c().buzz([15,40,30]);X.flag('la');X.toast('Сундук открылся','صُنْدُوق')},700)}
function brew(n){const v=X.V,W=X.W,S=seq(v),o=W.O[n],p=W.J[n].p.clone(),t=W.v([2.60,.0,1.24]);if(W.tw.length)return;const good=S[mix.length]===n,q=n==='jugW'?['مَاء','вода']:n==='cup'?['فِنْجَان','чашка']:[IN[n[2]][2],IN[n[2]][1]];X.toast(q[1],q[0]);if(X.P.o.au)c().say(q[0]);
  if(n==='cup'){if(!good){c().buzz(50);X.toast(mix.length?'Ещё не всё положено. Смотри рецепт':'Сначала вода. Смотри рецепт','فِنْجَان');return}c().buzz([15,40,30]);X.flag('cf');X.toast('Кофе готов','الْقَهْوَةُ جَاهِزَة');return}
  if(mix.includes(n)){X.toast(q[1]+' уже в кофейнике',q[0]);return}
  t.z+=n==='jugW'?.20:.0;W.go(520,k=>{o.position.lerpVectors(p,t,k)},()=>{W.go(420,k=>{o.rotation[n==='jugW'?'x':'z']=(n==='jugW'?-1:1)*Math.sin(k*Math.PI)*.9},()=>{W.go(520,k=>{o.position.lerpVectors(t,p,k)},()=>{if(X.W!==W)return;if(good){mix.push(n);c().buzz(12)}else{mix=[];c().buzz(60);X.toast('Порядок другой. Начни с воды','خَطَأ')}})})})}
// узор плиток: звёзды по краям и слово в середине
function art(w){const S=960,k=document.createElement('canvas');k.width=k.height=S;const x=k.getContext('2d');x.fillStyle='#e9e2d2';x.fillRect(0,0,S,S);const st=(cx,cy,r,c)=>{x.fillStyle=c;for(const a of[0,Math.PI/4]){x.save();x.translate(cx,cy);x.rotate(a);x.fillRect(-r,-r,2*r,2*r);x.restore()}};
  for(let i=0;i<=6;i++)for(let j=0;j<=6;j++){if(j>1&&j<5&&i>0&&i<6)continue;const a=i*160,b=j*160;st(a,b,62,'#12484e');st(a,b,53,'#e9e2d2');st(a,b,46,(i+j)%2?'#8c2f35':'#1c6b63');st(a,b,24,'#e9e2d2');st(a,b,14,'#16405e')}
  x.strokeStyle='#12484e';x.lineWidth=12;x.beginPath();x.roundRect?.(96,250,768,460,60);x.fillStyle='#f3eddf';x.fill();x.stroke();x.strokeStyle='#8c2f35';x.lineWidth=5;x.beginPath();x.roundRect?.(116,270,728,420,46);x.stroke();
  x.fillStyle='#12333a';x.textAlign='center';x.direction='rtl';let f=300;x.font=`700 ${f}px ${fam}`;while(x.measureText(w).width>640){f-=10;x.font=`700 ${f}px ${fam}`}x.fillText(w,S/2,S/2+f*.24);
  x.strokeStyle='#cbbfa6';x.lineWidth=3;for(const q of[320,640]){x.beginPath();x.moveTo(q,0);x.lineTo(q,S);x.moveTo(0,q);x.lineTo(S,q);x.stroke()}return k}
function tile(i){const W=X.W,o=W.O['mz'+i];if(X.F.has('mz'))return;rot[i-1]=(rot[i-1]+1)%4;const a=o.userData.a||0,b=a-Math.PI/2;o.userData.a=b;c().buzz(8);W.go(240,k=>{o.rotation.z=o.userData.z+a+(b-a)*k});if(rot.every(r=>!r))setTimeout(()=>{if(X.W!==W||X.F.has('mz')||!rot.every(r=>!r))return;const g=GR[X.V.gr];c().buzz([15,40,30]);X.toast(g[1],g[0]);if(X.P.o.au)c().say(g[0]);setTimeout(()=>X.W===W&&X.flag('mz'),900)},420)}
const DYN={note1:'tbl',chL:'chs',note2:'chs',jugW:'cof',bwC:'cof',bwH:'cof',bwZ:'cof',cup:'cof',kof:'cof',dal:'cof',note3:'cof',tjugW:'cof',tbwC:'cof',tbwH:'cof',tbwZ:'cof',mzD:'mos',keyG:'mos',door:'door'};for(let i=1;i<5;i++){DYN['fl'+i]='lan';DYN['lb'+i]='lan'}for(let i=1;i<10;i++)DYN['mz'+i]='mos';
const alias={tjugW:'jugW',tbwC:'bwC',tbwH:'bwH',tbwZ:'bwZ',kof:'cup',chL:'chest',mzD:'mosaic'};for(let i=1;i<5;i++)alias['lb'+i]=alias['fl'+i]='lan'+(5-i);
return{id:'room7',rv:2,t:'Арабский дом',ar:'الْبَيْتُ الْعَرَبِيُّ',pic:'esc7',first:{ln:[2,1,3,4],bf:1,cf:['C','H','Z'],gr:0,rt:[1,0,2,3,0,1,0,2,3]},
plan(r,p){const rt=[];while(rt.length<9||rt.filter(Boolean).length<6){if(rt.length>8)rt.length=0;rt.push(Math.floor(r()*4))}return{ln:pickN(r,[1,2,3,4],4),bf:r()<.5?1:0,cf:pickN(r,['C','H','Z'],3),gr:Math.floor(r()*GR.length),rt}},
HOME:[[1.35,-2.05,1.62],[-.9,1.3,.85]],exit:[2.06,-2.6],
Z:{tbl:[[.42,-.42,1.42],[-.30,.22,.42]],lan:[[1.15,0,1.6],[-2.7,0,1.68]],chs:[[-1.95,-.95,1.45],[-2.12,-2.2,.35]],cof:[[.42,.08,1.6],[2.6,.08,.92]],mos:[[-.62,-1.05,1.52],[-.62,-2.5,1.5]],win:[[-.1,.7,1.6],[0,2.6,1.6]],sea:[[-.7,.9,1.6],[-2.5,1.5,.55]],pot:[[1.35,.9,1.5],[2.4,2.1,.55]],door:[[2.0,-1.1,1.45],[2.06,-2.6,1.08]]},
PR:[['table',[-.92,.02,-.12,.82,0,.42],'tbl'],['cups',[-.75,-.45,.28,.52,.40,.47],'tbl'],['dates',[-.63,-.43,.41,.61,.40,.50],'tbl'],['rug',[-1.8,.9,-.63,1.33,0,.02],'tbl'],['sofa',[-2.88,-2.1,-1.36,2.58,0,.42],'sea'],['sofa',[-2.1,1.76,1.8,2.58,0,.42],'sea'],['cush',[-2.86,-2.62,-1.3,1.95,.42,.86],'sea'],['cush',[-1.9,1.4,2.32,2.58,.42,.86],'sea'],['window',[-1.0,1.0,2.5,2.7,1.0,2.35],'win'],['brazier',[2.45,2.75,-.17,.13,.8,.95],'cof'],['cabt',[2.32,2.9,-.96,1.26,0,.80],'cof'],['wshelf',[2.64,2.9,-.86,1.16,1.6,2.1],'cof'],['plate',[2.8,2.9,-.1,.4,1.92,2.4],'cof'],['chest',[-2.57,-1.67,-2.5,-1.99,0,.58],'chs'],['mosaic',[-1.0,-.24,-2.6,-2.41,1.13,1.87],'mos'],['plant',[2.0,2.75,1.7,2.45,0,.9],'pot'],['vase',[1.0,1.36,-2.5,-2.14,0,.58],null],['vase',[.68,.92,-2.5,-2.26,0,.33],null],['chand',[-.95,.05,-.15,.85,2.0,3.0],null],...[1,2,3,4].map(n=>['lan'+n,[-2.78,-2.55,LY(n)-.14,LY(n)+.14,1.66,2.12],'lan'])],
DYN,deep:/cabt|sofa|^table|chest/,alias,soft:[],locks:/chest|mosaic/,
NAME:{table:['طَاوِلَة','столик'],cups:['فَنَاجِين','чашки'],dates:['تَمْر','финики'],rug:['سَجَّادَة','ковёр'],sofa:['أَرِيكَة','диван'],cush:['وِسَادَة','подушка'],window:['نَافِذَة','окно'],brazier:['نَار','огонь'],cabt:['خِزَانَة','шкаф'],wshelf:['رَفّ','полка'],plate:['طَبَق','блюдо'],chest:['صُنْدُوق','сундук'],mosaic:['بَلَاط','плитка'],plant:['نَبَات','растение'],vase:['إِنَاء','сосуд'],chand:['مِصْبَاح','лампа'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],note3:['وَرَقَة','лист бумаги'],jugW:['مَاء','вода'],bwC:['قَهْوَة','кофе'],bwH:['هَيْل','кардамон'],bwZ:['زَعْفَرَان','шафран'],cup:['فِنْجَان','чашка'],dal:['دَلَّة','кофейник'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries([1,2,3,4].map(n=>['lan'+n,['الْمِصْبَاحُ '+O1[n][0],O1[n][2]+' фонарь']])),...Object.fromEntries([1,2,3,4,5,6,7,8,9].map(n=>['mz'+n,['بَلَاط','плитка']]))},
order:['n1','la','n2','cf','n3','mz','kg','ex'],NEED:{la:['n1'],n2:['la'],cf:['n2'],n3:['cf'],mz:['n3'],kg:['mz'],ex:['kg']},gates:['la','cf','mz','kg'],
task(s){const q=ph(X.V);return({la:q.n1,n2:['اِقْرَأِ الْوَصْفَةَ','Прочитай рецепт в сундуке'],cf:q.n2,n3:['اِقْرَأِ الْوَرَقَةَ','Прочитай листок у чашки'],mz:q.n3,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри дом. Записка на столике',idle2:()=>'',
trg:s=>({n1:'note1',la:'lb'+(5-X.V.ln[Math.min(3,lit.length)]),n2:'note2',cf:seq(X.V)[Math.min(4,mix.length)],n3:'note3',mz:'mz'+(rot.findIndex(Boolean)+1||1),kg:'keyG',ex:'door'})[s],hz:s=>({n1:'tbl',la:'lan',n2:'chs',cf:'cof',n3:'cof',mz:'mos',kg:'mos'})[s],
how:s=>({n1:'Подойди к столику и нажми на записку.',la:'Зажги фонари по номерам: '+X.V.ln.join(', ')+'. Первый справа.',n2:'Нажми на листок в открытом сундуке.',cf:'Нажимай по порядку: вода, '+X.V.cf.map(k=>IN[k][1]).join(', ')+', чашка.',n3:'Нажми на листок рядом с чашкой.',mz:`Нажимай на плитки, пока не сложится слово: ${GR[X.V.gr][1]}.`,kg:'Возьми ключ за мозаикой.'})[s],
MSG:{la:'фонари горят',n2:'рецепт прочитан',cf:'кофе готов',n3:'листок прочитан',mz:'мозаика собрана'},pads:{},
inv:()=>[X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],vis:n=>/^fl/.test(n)?false:n==='note2'?X.F.has('la'):n==='note3'?X.F.has('cf'):n==='kof'?false:n==='keyG'?X.F.has('mz'):true,box(n,b){if(n==='cup')b.expandByScalar(.03)},
init(){lit=[];mix=[];rot=[...X.V.rt]},
place(W){const O=W.O,v=X.V;W.sign(O.note1,ph(v).n1[0],{w:620,h:457,fs:56});W.sign(O.note2,ph(v).n2[0],{w:480,h:606,fs:56});W.sign(O.note3,ph(v).n3[0],{w:560,h:354,fs:60});for(const[n,k]of[['tjugW','مَاء'],['tbwC','قَهْوَة'],['tbwH','هَيْل'],['tbwZ','زَعْفَرَان']])W.sign(O[n],k,{w:480,h:176,fs:100,nb:1});
  const hc=document.createElement('canvas');hc.width=hc.height=128;const x=hc.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,206,140,.9)');g.addColorStop(.25,'rgba(255,170,90,.38)');g.addColorStop(1,'rgba(255,150,70,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const ht=new THREE.CanvasTexture(hc);
  for(let n=1;n<5;n++){W.sign(O['lb'+(5-n)],X.AN(n),{w:256,h:256,fs:190});const o=O[FN(n)],h=new THREE.Sprite(new THREE.SpriteMaterial({map:ht,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));h.position.copy(o.position);h.position.y+=.04;h.position.x+=.10;o.parent.add(h);o.userData.h=h;o.visible=h.visible=false}
  O.note2.position.copy(W.v([-2.12,-2.24,.345]));O.note2.rotation.y=Math.PI;O.note2.scale.setScalar(1.25);O.note3.position.copy(W.v([2.44,-.46,.8015]));O.note3.rotation.y=-Math.PI/2;O.note3.scale.setScalar(.8);O.kof.visible=O.note2.visible=O.note3.visible=O.keyG.visible=false;
  // плитки: картинка режется на девять частей и повёрнута
  const a=art(GR[v.gr][0]);W.mt=[];for(let i=1;i<10;i++){const k=document.createElement('canvas');k.width=k.height=320;const y=k.getContext('2d'),q=(i-1)%3,r=(i-1)/3|0;y.drawImage(a,(2-q)*320,r*320,320,320,0,0,320,320);const o=O['mz'+i];W.canv(o,k,0xd6d6d6);O.mzD.attach(o);o.userData.z=o.rotation.z;o.userData.a=-rot[i-1]*Math.PI/2;o.rotation.z=o.userData.z+o.userData.a}
  O.keyG.position.copy(W.v([-.62,-2.50,1.62]));const p=new THREE.Vector3(0,-1,0),q=W.v([0,1,0]),z=new THREE.Vector3().crossVectors(p,q);O.keyG.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(p,q,z));O.keyG.scale.setScalar(1.6)},
apply(W,f,ms,mv){const O=W.O,v=X.V;
  if(f==='la'){lit=[1,2,3,4];for(const n of lit)if(!O[FN(n)].visible)glow(W,n,true,ms);O.note2.visible=true;const o=O.chL,a=o.rotation.x;mv(o,k=>{o.rotation.x=a+1.25*k})}
  if(f==='cf'){mix=seq(v);const o=O.dal,p=o.position.clone(),t=W.v([2.545,-.12,1.03]);if(ms){W.go(500,k=>o.position.lerpVectors(p,t,k),()=>W.go(700,k=>{o.rotation.x=.62*Math.sin(k*Math.PI);if(k>.4)O.kof.visible=true},()=>W.go(500,k=>o.position.lerpVectors(t,p,k),()=>{O.note3.visible=true;W.dirty=2})))}else{O.kof.visible=O.note3.visible=true}}
  if(f==='mz'){rot=rot.map(()=>0);for(let i=1;i<10;i++){const o=O['mz'+i],a=o.rotation.z,b=o.userData.z;if(Math.abs(Math.sin((a-b)/2))>.01)W.go(ms,k=>{o.rotation.z=a+(b-a)*k})}O.keyG.visible=true;const o=O.mzD,a=o.rotation.y;mv(o,k=>{o.rotation.y=a-1.9*k})}
  if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F;
  if(n==='note2'||n==='note3'){const k='n'+n[4];X.read(k);X.flag(k);return true}
  if(/^lan/.test(n)){if(!F.has('n1')||F.has('la')){X.label(n);return true}lamp(+n[3]);return true}
  if(n==='chest'&&!F.has('la')){X.shut2('chL');return true}
  if(/^(jugW|bw.|cup)$/.test(n)){if(!F.has('n2')||F.has('cf')){X.label(n);return true}brew(n);return true}
  if(/^mz\d/.test(n)){if(!F.has('n3')){X.toast('Плитки перепутаны. Пока их не повернуть','بَلَاط');return true}if(F.has('mz'))return false;tile(+n[2]);return true}},
use(){},act(){},
words(){const v=X.V;return[['بَيْت','дом'],['مِصْبَاح','лампа'],['قَبْلَ','до'],['بَعْدَ','после'],['مَاء','вода'],['قَهْوَة','кофе'],['هَيْل','кардамон'],['زَعْفَرَان','шафран'],['فِنْجَان','чашка'],['ضَيْف','гость'],['صُنْدُوق','сундук'],GR[v.gr]]},
T:{ph,GR,IN,seq,O1}}});
})();
