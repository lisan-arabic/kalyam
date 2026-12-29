(()=>{
/* Комнаты «Побега»: у каждой свои предметы, загадки и слова. Движок в escape.js.
   Координаты: x вправо, y от двери к окну, z вверх. */
const DG=['','وَاحِد','اِثْنَان','ثَلَاثَة','أَرْبَعَة','خَمْسَة','سِتَّة','سَبْعَة','ثَمَانِيَة','تِسْعَة'],DR=['','один','два','три','четыре','пять','шесть','семь','восемь','девять'],OD={3:['الثَّالِثَةَ','третью'],4:['الرَّابِعَةَ','четвёртую'],5:['الْخَامِسَةَ','пятую'],6:['السَّادِسَةَ','шестую'],7:['السَّابِعَةَ','седьмую'],8:['الثَّامِنَةَ','восьмую'],9:['التَّاسِعَةَ','девятую'],10:['الْعَاشِرَةَ','десятую']};
// где лежит первый ключ и где второй
const H1={pillow:['اِبْحَثْ تَحْتَ الْوِسَادَةِ','Ищи под подушкой','bed'],rug:['اِبْحَثْ تَحْتَ السَّجَّادَةِ','Ищи под ковром','rug'],picture:['اِبْحَثْ خَلْفَ الصُّورَةِ','Ищи за картиной','pic']},
 H2={curR:['الْمِفْتَاحُ خَلْفَ السِّتَارَةِ','Ключ за занавеской','win'],clock:['الْمِفْتَاحُ خَلْفَ السَّاعَةِ','Ключ за часами','clk'],picture:['الْمِفْتَاحُ خَلْفَ الصُّورَةِ','Ключ за картиной','pic']};
const ORD=['','الْأَوَّلِ','الثَّانِي','الثَّالِثِ','الرَّابِعِ','الْخَامِسِ','السَّادِسِ'],OR=['','первую','вторую','третью','четвёртую'];
const pickN=(r,L,n)=>{L=[...L];return Array.from({length:n},()=>L.splice(Math.floor(r()*L.length),1)[0])};
window.EscRooms=[];
window.EscU={DG,DR,pickN,kx:o=>o.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0,0,1),new THREE.Vector3(1,0,0),new THREE.Vector3(0,1,0)))};

/* ========== 1. Спальня: записки, ключ, страница книги, код сейфа ========== */
EscRooms.push(X=>{const $=X.$,h=X.h,c=()=>X.c;
const NAME={pillow:['وِسَادَة','подушка'],rug:['سَجَّادَة','ковёр'],picture:['صُورَة','картина'],curR:['سِتَارَة','занавеска'],curL:['سِتَارَة','занавеска'],clock:['سَاعَة','часы'],drawerL:['دُرْج','ящик'],drawerR:['دُرْج','ящик'],safeDoor:['خِزَانَة','сейф'],door:['بَاب','дверь'],bed:['سَرِير','кровать'],table:['طَاوِلَة','стол'],chair:['كُرْسِيّ','стул'],lamp:['مِصْبَاح','лампа'],lampc:['مِصْبَاح','лампа'],window:['نَافِذَة','окно'],plant:['نَبَات','растение'],plant2:['نَبَات','растение'],books:['كُتُب','книги'],alarm:['مُنَبِّه','будильник'],keyS:['مِفْتَاح','ключ'],keyG:['مِفْتَاح','ключ'],book:['كِتَاب','книга'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],note3:['وَرَقَة','лист бумаги'],wall:['جِدَار','стена'],floor:['أَرْض','пол']};
const pages=(v,s)=>{const r=X.c.rnd(s^77),L=[null,['بَيْت','نَافِذَة','بَاب'],['سَرِير','طَاوِلَة','كُرْسِيّ']];for(let i=3;i<11;i++){let q;do q=[0,0,0].map(()=>1+Math.floor(r()*9));while(q.join()===v.code.join());L[i]=(i===v.page?v.code:q).map(n=>DG[n])}return L};
const PH=v=>({n1:H1[v.h1],n2:[v.side==='R'?'اِفْتَحِ الدُّرْجَ الْأَيْمَنَ':'اِفْتَحِ الدُّرْجَ الْأَيْسَرَ',v.side==='R'?'Открой правый ящик':'Открой левый ящик'],bk:['اِفْتَحِ الصَّفْحَةَ '+OD[v.page][0],'Открой '+OD[v.page][1]+' страницу'],pg:[v.code.map(n=>DG[n]).join(' — '),v.code.map(n=>DR[n]).join(', ')],n3:H2[v.h2]});
let bp=1;function openBook(){X.note='book';bp=1;book()}
function book(){const L=pages(X.V,X.P.g.s)[bp],q=PH(X.V).bk;X.panel(`<div class="ntc bk"><p class="bt1" lang="ar">${h(q[0])}</p>${X.P.o.tr?`<p class="tlt">${h(q[1])}</p>`:''}<div class="pgx"><p lang="ar">${L.map(h).join(' — ')}</p><b>${X.AN(bp)}</b></div><div class="row"><button data-x="bp" data-v="1" ${bp>9?'disabled':''}>Вперёд</button><button data-x="bp" data-v="-1" ${bp<2?'disabled':''}>Назад</button><button class="go" data-x="cls">Закрыть</button></div></div>`);if(bp===X.V.page)X.flag('pg')}
let cd='';function pad(){X.note='pad';cd='';X.panel(`<div class="ntc kpd"><p class="lcd" lang="ar"></p><div class="kys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-x="kd" data-v="${n}"><span lang="ar">${X.AN(n)}</span><small>${n}</small></button>`).join('')}</div><button data-x="cls">Отойти</button></div>`)}
function key(n){if(cd.length>=3)return;cd+=n;c().buzz(8);const e=$('.lcd');if(e)e.textContent=[...cd].map(X.AN).join(' ');if(cd.length<3)return;const ok=cd===X.V.code.join('');e?.classList.add(ok?'y':'n');setTimeout(()=>{if(ok){X.shut();c().buzz([15,40,30]);X.toast('Открыто','مَفْتُوح');X.flag('sf')}else{cd='';if(e){e.textContent='';e.classList.remove('n')}c().buzz(60)}},ok?450:600)}
return{id:'room1',t:'Спальня',ar:'غُرْفَةُ النَّوْمِ',pic:'esc',first:{h1:'pillow',side:'R',page:7,code:[3,7,5],h2:'curR'},
plan(r,p){const h1=p(Object.keys(H1)),code=pickN(r,[1,2,3,4,5,6,7,8,9],3);return{h1,side:p(['L','R']),page:3+Math.floor(r()*8),code,h2:p(Object.keys(H2).filter(k=>k!==h1))}},
HOME:[[.35,-.7,1.52],[-.5,1.3,.95]],
Z:{bed:[[-.66,.58,1.86],[-1.5,1.42,.55]],tbl:[[.86,.5,1.5],[1.85,.56,.72]],drw:[[-.02,-1.12,1.72],[-1.86,-1.12,.5]],saf:[[-1.12,-1.44,1.12],[-2,-1.44,.84]],rug:[[.1,.75,1.6],[.05,-.6,0]],pic:[[-.95,-.62,1.5],[-.95,-2,1.52]],clk:[[1.12,.35,1.7],[2.2,.35,1.74]],win:[[.9,.72,1.5],[1.12,2,1.42]],door:[[.72,-.35,1.45],[.76,-2,1.08]],shf:[[1.0,-1.1,1.55],[2.2,-1.1,1.48]]},
PR:[['bed',[-2.15,-.95,-.2,1.95,0,.62],'bed'],['table',[1.42,2.2,.02,1.22,.55,.83],'tbl'],['chair',[.9,1.42,.7,1.35,0,.98],'tbl'],['lamp',[1.62,2.1,.85,1.2,.8,1.4],'tbl'],['lampc',[-.1,.2,-.25,.05,2.05,2.66],null],['alarm',[1.9,2.05,.22,.38,.8,.98],'tbl'],['window',[-.1,1.1,1.95,2.12,.92,2.14],'win'],['curL',[-.56,-.04,1.8,1.98,.05,2.36],'win'],['plant',[-2.06,-1.84,-.84,-.6,.66,1.02],'drw'],['plant2',[.92,1.12,1.8,1.99,.92,1.2],'win'],['books',[1.96,2.2,-1.62,-.62,1.36,1.66],'shf'],['safeB',[-2.14,-1.8,-1.66,-1.22,.66,1.04],'saf']],
DYN:{pillow:'bed',rug:'rug',picture:'pic',curR:'win',clock:'clk',drawerL:'drw',drawerR:'drw',safeDoor:'saf',door:'door',keyS:'',keyG:'',book:'drw',note1:'tbl',note2:'',note3:'saf'},NAME,piv:[['clock',[2.2,.52,1.78]]],exit:[.76,-2],deep:/bed|safeB|drawer/,alias:{safeB:'safeDoor'},soft:['bk'],pads:{sf:'pad'},sideX:/drawer|safe/,locks:/drawer|safe/,
order:['n1','o1','ks','dr','bk','pg','sf','n3','o2','kg','ex'],NEED:{ks:['o1'],dr:['ks'],bk:['dr'],pg:['bk'],n3:['sf'],kg:['o2'],ex:['kg']},
task(s){const q=PH(X.V);return s==='n1'||s==='n3'?null:({o1:q.n1,ks:q.n1,dr:q.n2,bk:q.n2,pg:q.bk,sf:q.pg,o2:q.n3,kg:q.n3})[s]||['اِفْتَحِ الْبَابَ','Открой дверь']},
idle2:s=>X.F.has('sf')?'Сейф открыт. Прочитай записку':'',
trg:s=>({n1:'note1',o1:X.V.h1,ks:'keyS',dr:'drawer'+X.V.side,bk:'book',pg:'',sf:'safeDoor',n3:'note3',o2:X.V.h2,kg:'keyG',ex:'door'})[s],
hz:s=>({n1:'tbl',o1:H1[X.V.h1][2],ks:H1[X.V.h1][2],dr:'drw',bk:'drw',sf:'saf',n3:'saf',o2:H2[X.V.h2][2],kg:H2[X.V.h2][2]})[s],
how:s=>({n1:'Подойди к столу и нажми на записку.',o1:H1[X.V.h1][1]+'. Нажми на этот предмет, а вблизи нажми ещё раз.',ks:'Возьми ключ: нажми на него.',dr:PH(X.V).n2[1]+' в комоде. Сначала нажми на ключ внизу экрана, потом на ящик.',bk:'Возьми книгу из ящика.',pg:'Нажми на книгу внизу экрана и пролистай до страницы '+X.V.page+'.',sf:'Набери на сейфе '+X.V.code.join('')+'.',n3:'Прочитай записку в сейфе.',o2:H2[X.V.h2][1]+'. Нажми на этот предмет, а вблизи нажми ещё раз.',kg:'Возьми золотой ключ.'})[s],
MSG:{o1:'место найдено',ks:'ключ найден',dr:'ящик открыт',bk:'книга найдена',pg:'страница найдена',sf:'сейф открыт',n3:'записка прочитана',o2:'место найдено'},
inv:()=>[X.F.has('ks')&&!X.F.has('dr')&&'ks',X.F.has('bk')&&'bk',X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{ks:['مِفْتَاح','серебряный ключ','key'],bk:['كِتَاب','книга','book'],kg:['مِفْتَاح','золотой ключ','key']},
item(k){if(k==='bk'){openBook();return true}},note:k=>PH(X.V)[k],
zn:n=>({keyS:H1[X.V.h1][2],note2:H1[X.V.h1][2],keyG:H2[X.V.h2][2]})[n],
// открытый ящик смотрим сверху, чтобы была видна книга
at:z=>z==='drw'&&X.F.has('dr')&&!X.F.has('bk')?(y=>[[-.86,y,1.62],[-1.6,y,.42]])(X.V.side==='R'?-.81:-1.43):null,
vis:n=>(n!=='book'||X.F.has('dr'))&&(n!=='note3'||X.F.has('sf'))&&(n!=='keyG'||X.F.has('o2')),
box(n,b){if(n==='rug')b.max.y=.02},
  place(W){const O=W.O,v=X.V,at=(o,p,r=[0,0,0])=>{o.position.copy(W.v(p));o.rotation.set(...r)};const wall=[Math.PI/2,0,-Math.PI/2],K={pillow:[[-1.6,1.55,.548],[0,.5,0]],rug:[[.22,-.08,.006],[0,.3,0]],picture:[[-.74,-1.988,1.60],[0,0,0]],curR:[[1.42,1.985,1.52],[0,0,0]],clock:[[2.186,.35,1.86],[0,0,0]]};
    const put=(o,k)=>{at(o,K[k][0]);o.quaternion.identity();const q=new THREE.Quaternion();if(k==='pillow'||k==='rug')q.setFromEuler(new THREE.Euler(0,K[k][1][1],0));else{// ключ висит на гвозде бородкой вниз, плоскостью к стене
        const X=new THREE.Vector3(0,-1,0),n=k==='picture'?W.v([0,1,0]):k==='curR'?W.v([0,-1,0]):W.v([-1,0,0]),z=new THREE.Vector3().crossVectors(X,n);q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X,n,z))}o.quaternion.copy(q)};
    put(O.keyS,v.h1);put(O.keyG,v.h2);at(O.note1,[1.62,.42,.802],[0,.16,0]);W.paper(O.note1,PH(v).n1[0]);
    // вторая записка рядом с ключом, если он лежит; у висящего ключа её дают вместе с ним
    O.note2.visible=v.h1==='pillow'||v.h1==='rug';if(O.note2.visible){const q=K[v.h1][0];at(O.note2,[q[0]+(v.h1==='pillow'?-.15:-.15),q[1]+(v.h1==='pillow'?-.06:.02),q[2]-.004],[0,v.h1==='pillow'?-1.5:1.4,0])}W.paper(O.note2,PH(v).n2[0]);
    at(O.note3,[-1.93,-1.44,.697],[0,-Math.PI/2+.1,0]);O.note3.rotation.y=Math.PI;W.paper(O.note3,PH(v).n3[0]);
    const d=O['drawer'+v.side];d.attach(O.book);O.book.position.set(-.2,-.135,0);O.book.rotation.set(0,Math.PI,0);
    for(const o of['keyS','note2'])O[o].userData.hid=1},
apply(W,f,ms,mv){const O=W.O,J=W.J,v=X.V,open=n=>{const o=O[n],j=J[n];
      if(n==='pillow')mv(o,k=>{o.position.y=j.p.y+.03*k;o.position.z=j.p.z-.05*k;o.rotation.x=j.r.x-1.05*k});if(n==='rug')mv(o,k=>{o.position.x=j.p.x+.0*k;o.position.z=j.p.z+.62*k});if(n==='picture')mv(o,k=>{o.rotation.z=j.r.z-1.35*k});if(n==='curR')mv(o,k=>{o.scale.x=1-.62*k});if(n==='clock')mv(o,k=>{o.rotation.y=j.r.y-1.25*k})};
    if(f==='o1'){O.keyS.userData.hid=O.note2.userData.hid=0;open(v.h1)}if(f==='o2')open(v.h2);
    if(f==='ks'){const p=O.keyS.position.clone();mv(O.keyS,k=>{O.keyS.position.y=p.y+.25*k;O.keyS.scale.setScalar(1-k*.9)},()=>{O.keyS.visible=O.note2.visible=false})}if(f==='kg'){const p=O.keyG.position.clone();mv(O.keyG,k=>{O.keyG.position.y=p.y+.2*k;O.keyG.scale.setScalar(1-k*.9)},()=>{O.keyG.visible=false})}
    if(f==='dr'){const o=O['drawer'+v.side],j=J['drawer'+v.side];mv(o,k=>{o.position.x=j.p.x+.33*k})}if(f==='bk'){const y=O.book.position.y;mv(O.book,k=>{O.book.position.y=y+.3*k;O.book.scale.setScalar(1-k*.9)},()=>{O.book.visible=false})}
    if(f==='sf'){const o=O.safeDoor,j=J.safeDoor;mv(o,k=>{o.rotation.y=j.r.y+1.95*k})}},
touch(n){const F=X.F,v=X.V;
  if(n===v.h1&&!F.has('o1')||n===v.h2&&!F.has('o2')){c().buzz(15);X.label(n);X.flag(n===v.h1?'o1':'o2');return true}
  if(n==='keyS'||n==='note2'){if(F.has('o1')){X.flag('ks');c().buzz([12,30,18]);X.read('n2')}return true}
  if(n==='note3'){X.read('n3');X.flag('n3');return true}if(n==='book'){X.flag('bk');c().buzz(15);X.W.look(X.at('drw'));openBook();return true}
  if(/drawer/.test(n)){if(F.has('dr')&&n==='drawer'+v.side)return false;X.shut2(n,F.has('ks')&&!F.has('dr'));return true}
  if(n==='safeDoor'){if(F.has('sf'))return false;pad();return true}
  if(['rug','picture','clock','curR','pillow'].includes(n)&&!(n===v.h1||n===v.h2)){X.empty(n);return true}},
use(n,k){if(k==='bk'){if(n){X.sel=null;return false}openBook();return true}
  if(k==='ks'&&/drawer/.test(n)){if(X.zone!=='drw')return false;if(n==='drawer'+X.V.side){X.sel=null;c().buzz([15,40,25]);X.toast('Открыто','مَفْتُوح');X.flag('dr');X.W.look(X.at('drw'))}else{X.shake(n);X.toast('Ключ не подошёл. Перечитай записку')}return true}},
act(f,d){if(f==='bp'){bp=Math.max(1,Math.min(10,bp+ +d.v));book()}else if(f==='kd')key(d.v)},
words(){const v=X.V;return[['مِفْتَاح','ключ'],NAME[v.h1],['دُرْج','ящик'],v.side==='R'?['يَمِين','право']:['يَسَار','лево'],['كِتَاب','книга'],['صَفْحَة','страница'],...v.code.map(n=>[DG[n],DR[n]]),['خِزَانَة','сейф, шкаф'],NAME[v.h2],['بَاب','дверь'],[v.h1==='picture'?'خَلْفَ':'تَحْتَ',v.h1==='picture'?'за, позади':'под'],['خَلْفَ','за, позади']]},
T:{pages,PH,H1,H2,DG}}});

/* ========== 2. Кухня: собрать продукты, цвет кружки, растопить лёд ========== */
EscRooms.push(X=>{const c=()=>X.c;
const FD={apple:['تُفَّاحَة','яблоко','تُفَّاحَةً'],pome:['رُمَّانَة','гранат','رُمَّانَةً'],lemon:['لَيْمُونَة','лимон','لَيْمُونَةً'],onion:['بَصَلَة','луковица','بَصَلَةً','луковицу'],pear:['كُمَّثْرَى','груша','كُمَّثْرَى','грушу'],banana:['مَوْزَة','банан','مَوْزَةً'],bread:['خُبْز','хлеб','خُبْزًا'],cake:['كَعْكَة','кекс','كَعْكَةً']},FK=Object.keys(FD);
const CL={r:['أَحْمَر','красный','الْأَحْمَرَ','красную'],b:['أَزْرَق','синий','الْأَزْرَقَ','синюю'],g:['أَخْضَر','зелёный','الْأَخْضَرَ','зелёную'],w:['أَبْيَض','белый','الْأَبْيَضَ','белую']};
const ph=v=>({n1:['ضَعْ فِي السَّلَّةِ '+v.fd.map(k=>FD[k][2]).join(' وَ'),'Положи в корзину: '+v.fd.map(k=>FD[k][3]||FD[k][1]).join(', ')],n2:['اِرْفَعِ الْكُوبَ '+CL[v.cup][2],'Подними '+CL[v.cup][3]+' кружку'],n3:['ضَعِ الثَّلْجَ فِي الْمِقْلَاةِ','Положи лёд в сковороду'],n4:['اِضْغَطْ عَلَى الزِّرِّ '+ORD[v.zn],'Нажми '+['','первую','вторую','третью','четвёртую'][v.zn]+' кнопку']});
// места: конфорки, кружки, корзина, продукты
const ZN=[0,[1.86,.27],[2.11,.27],[1.86,.54],[2.11,.54]],CX=i=>1.11+i*.18,CYy=1.81,FP=[[-1.13,-1.02],[-1.42,-.20],[-1.12,-.77],[-1.14,-.21],[-1.42,-1.03],[-1.13,-.48],[-1.71,-1.01],[-1.70,-.20]],BK=[[-1.70,-.66],[-1.58,-.60],[-1.66,-.50]],cupN=k=>'cup_'+k;let bas=[],home={};
const lcd=(W,t,ok)=>W.sign(W.O.lcd,t,{w:360,h:80,fs:58,bg:ok?'#0d5a44':'#04120f',fg:'#7dead0',nb:1,c:0xffffff});
return{id:'room2',t:'Кухня',ar:'الْمَطْبَخُ',pic:'esc2',first:{fd:['apple','bread','lemon'],cup:'b',cups:['r','g','b','w'],zn:3},
plan(r,p){return{fd:pickN(r,FK,3),cup:p(Object.keys(CL)),cups:pickN(r,Object.keys(CL),4),zn:1+Math.floor(r()*4)}},
HOME:[[.55,-1.45,1.56],[-.75,1.6,1.0]],exit:[.76,-2],
Z:{frd:[[-1.62,.46,1.46],[-1.88,1.40,1.26]],tbl:[[-.02,-.61,1.74],[-1.40,-.61,.70]],cup:[[1.30,.62,1.60],[1.38,1.9,1.60]],stv:[[.93,.40,1.27],[1.90,.40,.86]],win:[[.1,.55,1.5],[.1,2,1.35]],door:[[.72,-.35,1.45],[.76,-2,1.08]]},
PR:[['table',[-2.1,-1.12,-1.34,.10,.5,.77],'tbl'],['basket',[-1.80,-1.46,-.80,-.40,.76,.92],'tbl'],['chair',[-1.85,-1.35,.12,.62,0,.97],'tbl'],['chair',[-1.85,-1.35,-1.9,-1.36,0,.97],'tbl'],['oven',[1.66,1.72,.1,.7,.1,.74],'stv'],['hob',[1.70,2.25,.1,.7,.895,.92],'stv'],['sink',[-.2,.44,1.4,1.95,.7,1.2],'win'],['window',[-.55,.75,1.95,2.12,1.12,2.14],'win'],['plant',[.5,.7,1.86,2.04,1.12,1.4],'win'],['kettle',[-1.3,-.94,1.54,1.86,.9,1.2],'win'],['jug',[1.16,1.48,1.62,1.86,.9,1.12],'cup'],['board',[1.84,2.12,.76,1.24,.9,.95],'stv'],['clock',[-2.3,-2.2,-.8,-.44,1.68,2.04],null],['lampc',[-1.75,-1.35,-.82,-.42,1.9,2.66],null],['fridgeB',[-2.24,-1.5,1.4,1.98,.03,1.88],'frd']],
DYN:{f_apple:'tbl',f_pome:'tbl',f_lemon:'tbl',f_onion:'tbl',f_pear:'tbl',f_banana:'tbl',f_bread:'tbl',f_cake:'tbl',lcd:'tbl',cabL:'cup',cabR:'cup',cup_r:'cup',cup_b:'cup',cup_g:'cup',cup_w:'cup',note2:'cup',btn1:'stv',btn2:'stv',btn3:'stv',btn4:'stv',lab1:'stv',lab2:'stv',lab3:'stv',lab4:'stv',ring1:'stv',ring2:'stv',ring3:'stv',ring4:'stv',pan:'stv',note4:'stv',fridgeD:'frd',magnet:'frd',note1:'frd',note3:'frd',ice:'frd',keyS:'cup',keyG:'stv',door:'door'},
NAME:{table:['طَاوِلَة','стол'],basket:['سَلَّة','корзина'],chair:['كُرْسِيّ','стул'],oven:['فُرْن','духовка'],hob:['مَوْقِد','плита'],sink:['حَوْض','раковина'],window:['نَافِذَة','окно'],plant:['نَبَات','растение'],kettle:['غَلَّايَة','чайник'],jug:['إِبْرِيق','кувшин'],board:['لَوْح','доска'],clock:['سَاعَة','часы'],lampc:['مِصْبَاح','лампа'],fridgeD:['ثَلَّاجَة','холодильник'],magnet:['ثَلَّاجَة','холодильник'],cabL:['خِزَانَة','шкаф'],cabR:['خِزَانَة','шкаф'],pan:['مِقْلَاة','сковорода'],ice:['ثَلْج','лёд'],lcd:['مِيزَان','весы'],door:['بَاب','дверь'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],note3:['وَرَقَة','лист бумаги'],note4:['وَرَقَة','лист бумаги'],keyS:['مِفْتَاح','ключ'],keyG:['مِفْتَاح','ключ'],btn1:['زِرّ','кнопка'],btn2:['زِرّ','кнопка'],btn3:['زِرّ','кнопка'],btn4:['زِرّ','кнопка'],...Object.fromEntries(FK.map(k=>['f_'+k,FD[k]])),...Object.fromEntries(Object.keys(CL).map(k=>['cup_'+k,['كُوب '+CL[k][0],CL[k][1]+' кружка'.replace('кружка','стакан')]]))},
deep:/table|fridge|cab|oven|hob/,alias:{fridgeB:'fridgeD',magnet:'fridgeD'},locks:/fridge|cab/,
order:['n1','sh','n2','cu','ks','fr','n3','ic','po','n4','bt','kg','ex'],NEED:{n2:['sh'],cu:['sh'],ks:['cu'],fr:['ks'],n3:['fr'],ic:['fr'],po:['ic'],bt:['po'],kg:['bt'],ex:['kg']},gates:['sh','ks','ic','bt','kg'],
task(s){const q=ph(X.V);return({sh:q.n1,cu:q.n2,ks:q.n2,fr:['اِفْتَحِ الثَّلَّاجَةَ','Открой холодильник'],ic:q.n3,po:q.n3,bt:q.n4,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри кухню. Записка на холодильнике',idle2:s=>s==='n2'?'Шкаф открылся. Что внутри?':s==='n3'?'Холодильник открыт. Прочитай записку':s==='n4'?'Записка у плиты подскажет кнопку':'',
trg:s=>({n1:'note1',sh:'f_'+(X.V.fd.find(k=>!bas.includes(k))||X.V.fd[0]),n2:'note2',cu:cupN(X.V.cup),ks:'keyS',fr:'fridgeD',n3:'note3',ic:'ice',po:'pan',n4:'note4',bt:'btn'+X.V.zn,kg:'keyG',ex:'door'})[s],
hz:s=>({n1:'frd',sh:'tbl',n2:'cup',cu:'cup',ks:'cup',fr:'frd',n3:'frd',ic:'frd',po:'stv',n4:'stv',bt:'stv',kg:'stv'})[s],
how:s=>({n1:'Прочитай записку на холодильнике.',sh:ph(X.V).n1[1]+'. Нажимай на продукты на столе.',n2:'Прочитай записку в верхнем шкафу.',cu:ph(X.V).n2[1]+' в верхнем шкафу.',ks:'Возьми ключ, который лежал под кружкой.',fr:'Нажми на ключ внизу экрана, потом на холодильник.',n3:'Прочитай записку в холодильнике.',ic:'Возьми лёд: в нём ключ.',po:'Нажми на лёд внизу экрана, потом на сковороду.',n4:'Прочитай записку у плиты.',bt:ph(X.V).n4[1]+' на плите.',kg:'Лёд растаял. Возьми ключ из сковороды.'})[s],
MSG:{sh:'продукты собраны',cu:'кружка поднята',ks:'ключ найден',fr:'холодильник открыт',n2:'записка прочитана',n3:'записка прочитана',n4:'записка прочитана',ic:'лёд найден',po:'лёд в сковороде',bt:'лёд растаял'},
inv:()=>[X.F.has('ks')&&!X.F.has('fr')&&'ks',X.F.has('ic')&&!X.F.has('po')&&'ic',X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{ks:['مِفْتَاح','серебряный ключ','key'],ic:['ثَلْج','лёд','ice','Лёд с ключом. Куда его положить?'],kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],
vis(n){const F=X.F;return!/^lab|^ring/.test(n)&&(!/^cup_|note2/.test(n)||F.has('sh'))&&(n!=='keyS'||F.has('cu')&&!F.has('ks'))&&(!/ice|note3/.test(n)||F.has('fr')&&!(n==='ice'&&F.has('ic')))&&(n!=='keyG'||F.has('bt'))},
box(n,b){if(/btn/.test(n))b.expandByScalar(.022)},
init(){bas=[]},
place(W){const O=W.O,v=X.V,q=ph(v);FK.forEach((k,i)=>{const p=O['f_'+k].position,w=W.v([FP[i][0],FP[i][1],0]);p.x=w.x;p.z=w.z;home[k]=p.clone()});
  v.cups.forEach((k,i)=>{O[cupN(k)].position.copy(W.v([CX(i),CYy,1.4385]))});const i=v.cups.indexOf(v.cup);O.keyS.position.copy(W.v([CX(i)-.022,CYy-.01,1.4405]));O.keyS.position.y+=.022;O.keyS.position.x-=.02;O.keyS.rotation.x=.95;O.keyS.scale.setScalar(1.35);O.note4.position.copy(W.v([0,.40,1.24])).setX(W.J.note4.p.x);O.keyS.visible=false;
  O.pan.position.copy(W.v([...ZN[v.zn],.9095]));for(let n=1;n<5;n++){O['ring'+n].visible=false;O['lab'+n].scale.multiplyScalar(1.35);const m=O['ring'+n].material=new THREE.MeshBasicMaterial({color:0xff3a14,transparent:true,opacity:0});m.name='hot';W.sign(O['lab'+n],X.AN(n),{w:120,h:100,fs:78,nb:1,bg:'#c9ced0',fg:'#0b1a1e',c:0xb8b8b8})}
  W.sign(O.note1,q.n1[0],{h:366,fs:56});W.sign(O.note2,q.n2[0]);W.sign(O.note3,q.n3[0]);W.sign(O.note4,q.n4[0],{h:370});lcd(W,'٠ / ٣');for(const n of['note1','magnet'])O.fridgeD.attach(O[n]);
  // ключ виден внутри льда
  const m=O.ice.material=O.ice.material.clone();m.transparent=true;m.opacity=.66;m.depthWrite=false;m.metalness=0;m.roughness=.06;O.ice.renderOrder=3;O.keyG.position.copy(O.ice.position);O.keyG.rotation.set(.35,.5,.2);O.keyG.scale.setScalar(.95);O.keyG.position.x-=.024;O.ice.attach(O.keyG);O.ice.userData.s=O.ice.scale.x;O.ice.visible=O.keyG.visible=true},
apply(W,f,ms,mv){const O=W.O,J=W.J,v=X.V;
  if(f==='sh'){for(const k of FK)O['f_'+k].position.copy(home[k]);bas=[...v.fd];v.fd.forEach((k,i)=>{const o=O['f_'+k];o.position.copy(W.v([...BK[i],.80]))});lcd(W,'٣ / ٣',1);mv(O.cabL,k=>{O.cabL.rotation.y=J.cabL.r.y-1.9*k});mv(O.cabR,k=>{O.cabR.rotation.y=J.cabR.r.y+1.9*k})}
  if(f==='cu'){const o=O[cupN(v.cup)],p=o.position.clone();O.keyS.visible=true;mv(o,k=>{o.position.y=p.y+.115*Math.sin(Math.min(1,k*1.3)*Math.PI/2);o.position.z=p.z+.10*k;o.rotation.x=.5*k})}
  if(f==='ks')W.take(O.keyS,ms);
  if(f==='fr'){const o=O.fridgeD;mv(o,k=>{o.rotation.y=J.fridgeD.r.y-1.75*k})}
  if(f==='ic')W.take(O.ice,ms);
  if(f==='po'){const put=()=>{const s=O.ice.userData.s*.86;O.ice.visible=true;O.ice.scale.setScalar(s);O.ice.rotation.y=.4;const e=W.v([...ZN[v.zn],.945]);mv(O.ice,k=>{O.ice.position.set(e.x,e.y+.25*(1-k),e.z)})};ms?setTimeout(()=>W.on&&put(),60):W.go(0,()=>{},put)}
  if(f==='bt'){const m=()=>{const o=O['ring'+v.zn],i=O.ice,s=i.scale.x,y=i.position.y;o.visible=true;W.sc.attach(O.keyG);const g=O.keyG,a=g.position.clone(),b=W.v([ZN[v.zn][0]-.022,ZN[v.zn][1],.9265]),q=g.quaternion.clone(),z=new THREE.Quaternion();z.setFromEuler(new THREE.Euler(0,.5,0));b.y+=.012;const gs=g.scale.x;W.go(ms?2600:0,k=>{o.material.opacity=Math.min(.85,k*2);const u=Math.max(0,(k-.2)/.8);i.scale.set(s*(1-.25*u),s*Math.max(.02,1-u),s*(1-.25*u));i.position.y=y-.03*u;g.position.lerpVectors(a,b,u);g.quaternion.copy(q).slerp(z,u);g.scale.setScalar(gs*(1+.35*u))},()=>{i.visible=false})};ms?m():W.go(0,()=>{},()=>W.go(0,()=>{},m))}
  if(f==='kg')ms?W.take(O.keyG,ms):W.go(0,()=>{},()=>W.go(0,()=>{},()=>W.go(0,()=>{},()=>{O.keyG.visible=false})))},
touch(n){const F=X.F,v=X.V,W=X.W;
  if(/^f_/.test(n)){const k=n.slice(2);if(F.has('sh'))return false;const o=W.O[n],p=o.position.clone(),out=bas.includes(k);if(!out&&bas.length>2)return true;X.label(n);c().buzz(10);
    if(out)bas=bas.filter(x=>x!==k);else bas.push(k);const e=out?home[k]:W.v([...BK[bas.length-1],.80]);W.go(420,t=>{o.position.lerpVectors(p,e,t);o.position.y+=.22*Math.sin(Math.PI*t)});lcd(W,`${X.AN(bas.length)} / ٣`);
    if(bas.length===3)setTimeout(()=>{if(X.W!==W||F.has('sh'))return;if(bas.every(x=>v.fd.includes(x))){c().buzz([15,40,30]);X.toast('Верно. Шкаф наверху открылся','صَحِيح');X.flag('sh');setTimeout(()=>X.W===W&&X.zone==='tbl'&&X.zoomTo('cup'),900)}
      else{c().buzz(60);X.toast('В записке другие продукты','خَطَأ');for(const x of bas){const a=W.O['f_'+x],b=a.position.clone();W.go(420,t=>{a.position.lerpVectors(b,home[x],t);a.position.y+=.18*Math.sin(Math.PI*t)})}bas=[];lcd(W,'٠ / ٣')}},620);return true}
  if(n==='pan'&&F.has('bt')&&!F.has('kg')){X.flag('kg');c().buzz([12,30,18]);X.toast('Золотой ключ у тебя','مِفْتَاح');return true}
  if(/^note[234]$/.test(n)){const k='n'+n[4];X.read(k);X.flag(k);return true}
  if(/^cab/.test(n)){if(F.has('sh'))return false;X.shake(n);X.toast('Закрыто. Его открывают весы на столе','مُغْلَق');return true}
  if(/^cup_/.test(n)){if(F.has('cu')&&n===cupN(v.cup))return false;if(n===cupN(v.cup)){c().buzz(15);X.label(n);X.flag('cu');return true}const o=W.O[n],y=o.position.y;W.go(620,k=>{o.position.y=y+.07*Math.sin(Math.PI*k)});X.toast('здесь пусто',X.W&&CL[n[4]][0]);return true}
  if(n==='keyS'){X.flag('ks');c().buzz([12,30,18]);X.toast('Ключ у тебя. Что он откроет?','مِفْتَاح');return true}
  if(n==='fridgeD'){if(F.has('fr'))return false;X.shut2(n,F.has('ks'));return true}
  if(n==='ice'){if(F.has('po'))return false;X.flag('ic');c().buzz([12,30,18]);X.label('ice');return true}
  if(/^btn/.test(n)){const i=+n[3],b=W.O[n],x=b.position.x,rg=W.O['ring'+i];W.go(220,k=>{b.position.x=x+.010*Math.sin(Math.PI*k)});c().buzz(12);if(F.has('bt'))return true;
    if(i===v.zn&&F.has('po')){X.toast('Плита греет. Лёд тает','مَوْقِد');X.flag('bt');return true}
    rg.visible=true;W.go(1500,k=>{rg.material.opacity=.8*Math.sin(Math.PI*k)},()=>{rg.visible=false});X.toast(i===v.zn?'Сковорода пустая':'Греет другая конфорка',X.AN(i));return true}},
use(n,k){const W=X.W;
  if(k==='ks'&&n==='fridgeD'){if(X.zone!=='frd')return false;X.sel=null;c().buzz([15,40,25]);X.toast('Открыто','مَفْتُوح');X.flag('fr');return true}
  if(k==='ic'&&(n==='pan'||n==='hob')){if(X.zone!=='stv')return false;X.sel=null;c().buzz(20);X.toast('Лёд в сковороде. Теперь включи плиту','ثَلْج');X.flag('po');return true}
  if(k==='ic'&&!/^btn|note/.test(n)&&X.zone){X.toast('Здесь лёд не растает');return true}},
words(){const v=X.V;return[['مَطْبَخ','кухня'],...v.fd.map(k=>FD[k].slice(0,2)),['سَلَّة','корзина'],['كُوب','стакан, кружка'],CL[v.cup].slice(0,2),['ثَلَّاجَة','холодильник'],['ثَلْج','лёд'],['مِقْلَاة','сковорода'],['زِرّ','кнопка']]},
T:{ph,FD,CL}}});

/* ========== 3. Библиотека: полка и цвет, лупа, время на часах, порядок слов ========== */
EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const CL={r:['أَحْمَر','красный','الْأَحْمَرَ','красную'],b:['أَزْرَق','синий','الْأَزْرَقَ','синюю'],g:['أَخْضَر','зелёный','الْأَخْضَرَ','зелёную'],w:['أَبْيَض','белый','الْأَبْيَضَ','белую']};
const HR=['','الْوَاحِدَةِ','الثَّانِيَةِ','الثَّالِثَةِ','الرَّابِعَةِ','الْخَامِسَةِ','السَّادِسَةِ','السَّابِعَةِ','الثَّامِنَةِ','التَّاسِعَةِ','الْعَاشِرَةِ'],HRR=['','час','два','три','четыре','пять','шесть','семь','восемь','девять','десять'],MN={0:['',''],15:[' وَالرُّبْعِ','15'],30:[' وَالنِّصْفِ','30']};
// предложение и допустимые порядки: можно начать с глагола или с того, кто делает
const ST=[[['يَقْرَأُ','الطَّالِبُ','كِتَابًا','جَدِيدًا'],'Ученик читает новую книгу'],[['يَكْتُبُ','الْوَلَدُ','رِسَالَةً','طَوِيلَةً'],'Мальчик пишет длинное письмо'],[['تَشْرَبُ','الْبِنْتُ','مَاءً','بَارِدًا'],'Девочка пьёт холодную воду'],[['يَبْنِي','الرَّجُلُ','بَيْتًا','كَبِيرًا'],'Мужчина строит большой дом'],[['تَفْتَحُ','الْمُعَلِّمَةُ','نَافِذَةً','صَغِيرَةً'],'Учительница открывает маленькое окно'],[['يَأْكُلُ','الطِّفْلُ','تُفَّاحَةً','حَمْرَاءَ'],'Ребёнок ест красное яблоко']];
const right=o=>['0123','1023'].includes(o.join(''));
const tm=v=>['اِضْبِطِ السَّاعَةَ عَلَى '+HR[v.h]+MN[v.m][0],`Поставь часы на ${v.h}:${String(v.m).padStart(2,'0')}`];
const ph=v=>({n1:['خُذِ الْكِتَابَ '+CL[v.col][2]+' مِنَ الرَّفِّ '+ORD[v.sh],`Возьми ${CL[v.col][3]} книгу с ${['','первой','второй','третьей','четвёртой'][v.sh]} полки`],lt:tm(v),n3:['رَتِّبِ الْكَلِمَاتِ','Расставь книги справа налево: '+ST[v.st][1].toLowerCase()]});
const VX=2.30,VY=s=>-.245+s*.23;let ar=[0,1,2,3],pk=-1,hh=0,mi=0;
const bk=v=>'b'+v.sh+v.col;
const setH=(W,H,M)=>{W.O.hourH.rotation.z=(H%12+M/60)*Math.PI/6;W.O.minH.rotation.z=M*Math.PI/30;W.dirty=2};
const lay=(W,ms)=>ar.forEach((w,s)=>{for(const n of['vol','vt']){const o=W.O[n+(w+1)],z=-VY(s),a=o.position.z;W.go(ms,k=>{o.position.z=a+(z-a)*k})}});
const face=()=>{const P=(a,r)=>[100+r*Math.sin(a),100-r*Math.cos(a)],a=(hh%12+mi/60)*Math.PI/6,b=mi*Math.PI/30,L=(x,r,w,cl)=>{const[p,q]=P(x,r);return`<line x1="100" y1="100" x2="${p}" y2="${q}" stroke="${cl}" stroke-width="${w}" stroke-linecap="round"/>`};return`<circle cx="100" cy="100" r="96" fill="#fdfaf1" stroke="#6b3f25" stroke-width="7"/>${Array.from({length:60},(_,i)=>{const[p,q]=P(i*Math.PI/30,88),[u,w]=P(i*Math.PI/30,i%5?84:80);return`<line x1="${p}" y1="${q}" x2="${u}" y2="${w}" stroke="#17323a" stroke-width="${i%5?.8:2}"/>`}).join('')}${Array.from({length:12},(_,i)=>{const[p,q]=P((i+1)*Math.PI/6,67);return`<text x="${p}" y="${q+7}" text-anchor="middle" font-size="19" font-weight="700" fill="#17323a">${X.AN(i+1)}</text>`}).join('')}${L(a,42,7,'#17323a')}${L(b,66,4.5,'#0b7a76')}<circle cx="100" cy="100" r="6" fill="#17323a"/>`};
const redraw=()=>{const e=$(".ckf");e.innerHTML=face();e.dataset.h=hh};
let gr=0;function clock(){X.note='clk';X.panel(`<div class="ntc clkp">${X.F.has('sm')?`<p lang="ar">${X.h(tm(X.V)[0])}</p>${X.P.o.tr?`<p class="tlt">${X.h(tm(X.V)[1])}</p>`:''}`:'<p class="tlt">На какое время их поставить? Поищи подсказку</p>'}<svg class="ckf" data-h="${hh}" viewBox="0 0 200 200" aria-label="Часы">${face()}</svg><div class="row"><button data-x="ch">Час +1</button><button data-x="cm">Минуты +5</button></div><button data-x="cls">Отойти</button></div>`);
  const e=$('.ckf'),mv=v=>{const r=e.getBoundingClientRect(),x=v.clientX-r.left-r.width/2,y=r.top+r.height/2-v.clientY;let a=Math.atan2(x,y);if(a<0)a+=2*Math.PI;if(!gr){const d=(p,q)=>Math.abs(Math.atan2(Math.sin(p-q),Math.cos(p-q))),R=Math.hypot(x,y)/r.width*200;gr=R<48&&d(a,(hh%12+mi/60)*Math.PI/6)<.6?1:2;if(R>=48&&d(a,mi*Math.PI/30)>.7&&d(a,(hh%12+mi/60)*Math.PI/6)<.35)gr=1}if(gr===1)hh=Math.floor(a/(Math.PI/6)+.001)%12;else mi=Math.round(a/(Math.PI/30)/5)*5%60;e.innerHTML=face();e.dataset.h=hh};
  e.onpointerdown=v=>{v.preventDefault();e.setPointerCapture(v.pointerId);gr=0;mv(v)};e.onpointermove=v=>{if(gr)mv(v)};e.onpointerup=e.onpointercancel=()=>{if(gr){gr=0;chk()}}}
function chk(){if(X.W)setH(X.W,hh,mi);const v=X.V;if(X.F.has('ck')||hh%12!==v.h%12||mi!==v.m)return;c().buzz([15,40,30]);setTimeout(()=>{if(X.note!=='clk')return;X.shut();X.toast('Верно. Из часов выпала записка','صَحِيح');X.flag('ck')},450)}
function letter(){const F=X.F,t=tm(X.V);X.note='let';const big=F.has('sm');X.panel(`<div class="ntc ltr">${big?`<p lang="ar">${X.h(t[0])}</p>${X.P.o.tr?`<p class="tlt">${X.h(t[1])}</p>`:''}`:`<div class="tny"><span lang="ar">${X.h(t[0])}</span>${F.has('mg')?`<i class="lns"><span lang="ar">${X.h(t[0])}</span></i>`:''}</div><p class="tlt">${F.has('mg')?'Веди лупу по строке':'Буквы слишком мелкие. Нужна лупа'}</p>`}<div class="row">${big&&c().voice()?'<button data-x="lsn">Прослушать</button>':''}<button class="go" data-x="cls">${big?'Понятно':'Закрыть'}</button></div></div>`);
  const b=$('.tny'),l=$('.lns');if(!l)return;const s=l.firstElementChild,q=b.firstElementChild;let seen=new Set();const mv=v=>{const r=b.getBoundingClientRect(),x=v.clientX-r.left,y=v.clientY-r.top-34;l.style.transform=`translate(${x-62}px,${y-62}px)`;l.classList.add('on');const w=q.getBoundingClientRect(),K=5.2,fx=(x+r.left-w.left)/w.width,fy=(y+r.top-w.top-w.height/2);s.style.transform=`translate(${62-fx*w.width*K}px,${62-w.height*K/2-fy*K}px) scale(${K})`;if(fx>0&&fx<1&&Math.abs(fy)<26){seen.add(Math.floor(fx*8));if(seen.size>=6&&!X.F.has('sm')){X.flag('sm');c().buzz(20);setTimeout(()=>X.note==='let'&&letter(),700);if(X.P.o.au)c().say(t[0])}}};b.onpointerdown=v=>{v.preventDefault();b.setPointerCapture(v.pointerId);mv(v)};b.onpointermove=v=>{if(v.buttons||v.pointerType!=='mouse')mv(v)}}
const DYN={};for(let i=1;i<5;i++){for(const k of'rbgw')DYN['b'+i+k]='shl';DYN['sh'+i]='shl';DYN['vol'+i]='vol';DYN['vt'+i]='vol'}Object.assign(DYN,{note1:'dsk',note3:'clk',loupe:'sid',hourH:'clk',minH:'clk',drawerB:'vol',keyG:'vol',door:'door'});
return{id:'room3',t:'Библиотека',ar:'الْمَكْتَبَةُ',pic:'esc3',first:{sh:3,col:'g',h:3,m:30,st:0,o0:[2,0,3,1],t0:[10,10]},
plan(r,p){let o;do o=pickN(r,[0,1,2,3],4);while(right(o)||o.every((x,i)=>x===i));const h=1+Math.floor(r()*10);return{sh:1+Math.floor(r()*4),col:p(Object.keys(CL)),h,m:p([0,15,30]),st:Math.floor(r()*ST.length),o0:o,t0:[(h+3+Math.floor(r()*6))%12||12,p([5,20,40,50])]}},
HOME:[[.62,-1.55,1.6],[-.75,1.7,1.1]],exit:[.76,-2.2],
Z:{dsk:[[.72,.30,1.62],[.78,1.0,.74]],shl:[[.05,.05,1.42],[-2.3,.05,1.24]],clk:[[-1.05,-.60,1.52],[-1.05,-2.0,1.45]],sid:[[1.30,-.62,1.42],[2.10,-.86,.70]],vol:[[.92,.10,1.42],[2.3,.10,.95]],win:[[0,.6,1.5],[0,2.2,1.5]],pic:[[1.0,.10,1.6],[2.5,.10,1.75]],door:[[.72,-.55,1.45],[.76,-2.2,1.08]]},
PR:[['table',[.23,1.67,.62,1.42,.6,.775],'dsk'],['stack',[-.02+1,1.2,1.08,1.28,.77,.88],'dsk'],['lamp',[1.2,1.55,1.0,1.42,.78,1.45],'dsk'],['alarm',[.34,.52,1.16,1.32,.77,.95],'dsk'],['arm',[.45,1.25,-.22,.5,0,.95],'dsk'],['shelf',[-2.5,-2.17,-1.42,1.52,0,2.26],'shl'],['side',[1.92,2.28,-1.04,-.68,0,.70],'sid'],['cabinet',[2.0,2.5,-.42,.62,0,.6],'vol'],['vase',[2.16,2.4,.9,1.14,0,.45],null],['tree',[1.75,2.45,1.45,2.15,0,1.55],null],['window',[-.85,.85,2.15,2.32,.86,2.34],'win'],['curt',[-1.42,-.8,2.0,2.2,.05,2.5],'win'],['curt',[.8,1.42,2.0,2.2,.05,2.5],'win'],['picture',[2.44,2.5,-.44,.64,1.4,2.14],'pic'],['gclock',[-1.37,-.73,-2.2,-1.76,0,2.19],'clk'],['rug',[-1.25,1.05,-1.25,.28,0,.015],null],['lampc',[-.5,.3,-.75,.05,2.1,2.9],null]],
DYN,deep:/shelf|table|gclock|cabinet|drawer|arm|side/,alias:{hourH:'gclock',minH:'gclock',vt1:'vol1',vt2:'vol2',vt3:'vol3',vt4:'vol4',cabinet:'drawerB'},sideX:/drawer|^b\d/,locks:/drawer|gclock/,
NAME:{table:['مَكْتَب','письменный стол'],stack:['كُتُب','книги'],lamp:['مِصْبَاح','лампа'],lampc:['ثُرَيَّا','люстра'],alarm:['مُنَبِّه','будильник'],arm:['كُرْسِيّ','кресло'],shelf:['رَفّ','полка'],side:['طَاوِلَة','столик'],vase:['زُهْرِيَّة','ваза'],tree:['شَجَرَة','дерево'],window:['نَافِذَة','окно'],curt:['سِتَارَة','занавеска'],picture:['صُورَة','картина'],gclock:['سَاعَة','часы'],rug:['سَجَّادَة','ковёр'],loupe:['عَدَسَة','лупа'],drawerB:['دُرْج','ящик'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],note1:['وَرَقَة','лист бумаги'],note3:['وَرَقَة','лист бумаги'],vol1:['كِتَاب','книга'],vol2:['كِتَاب','книга'],vol3:['كِتَاب','книга'],vol4:['كِتَاب','книга'],...Object.fromEntries([1,2,3,4].flatMap(i=>Object.keys(CL).map(k=>['b'+i+k,['كِتَاب '+CL[k][0],{r:'красная',b:'синяя',g:'зелёная',w:'белая'}[k]+' книга']])))},
order:['n1','bk','mg','sm','ck','n3','or','kg','ex'],NEED:{sm:['bk','mg'],n3:['ck'],kg:['or'],ex:['kg']},gates:['sm','ck','or','kg'],
task(s){const q=ph(X.V);return({bk:q.n1,mg:['اِبْحَثْ عَنِ الْعَدَسَةِ','Найди лупу'],sm:['اِقْرَأِ الرِّسَالَةَ','Прочитай письмо'],ck:q.lt,or:q.n3,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри библиотеку. Записка на столе',idle2:s=>s==='n3'?'Из часов выпала записка':'',
trg:s=>({n1:'note1',bk:bk(X.V),mg:'loupe',ck:'minH',n3:'note3',or:'vt1',kg:'keyG',ex:'door'})[s],hz:s=>({n1:'dsk',bk:'shl',mg:'sid',ck:'clk',n3:'clk',or:'vol',kg:'vol'})[s],
how:s=>({n1:'Подойди к столу и нажми на записку.',bk:ph(X.V).n1[1]+'. Номера стоят на полках, счёт снизу.',mg:'Возьми лупу с круглого столика.',sm:'Нажми на письмо внизу экрана и проведи лупой по строке.',ck:tm(X.V)[1]+'. Нажми на часы и поверни стрелки.',n3:'Прочитай записку на часах.',or:'Поставь справа налево: '+ST[X.V.st][0].join(' ')+'. Нажми на одну книгу, потом на другую.',kg:'Возьми ключ из ящика.'})[s],
MSG:{bk:'книга найдена',mg:'лупа найдена',sm:'письмо прочитано',ck:'часы поставлены',n3:'записка прочитана',or:'слова расставлены'},pads:{ck:'clk'},
inv:()=>[X.F.has('bk')&&!X.F.has('ck')&&'lt',X.F.has('mg')&&!X.F.has('sm')&&'mg',X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{lt:['رِسَالَة','письмо','letter'],mg:['عَدَسَة','лупа','lens'],kg:['مِفْتَاح','золотой ключ','key']},
item(k){if(k==='lt'){letter();return true}if(k==='mg'){if(X.F.has('bk'))letter();else X.toast('Лупа увеличивает мелкие буквы','عَدَسَة');return true}},
note:k=>ph(X.V)[k],at:z=>z==='vol'&&X.F.has('or')?[[1.22,.10,1.62],[2.08,.10,.60]]:null,
vis:n=>!/^sh/.test(n)&&(n!=='note3'||X.F.has('ck'))&&(n!=='keyG'||X.F.has('or')),box(n,b){if(/^b\d/.test(n))b.expandByScalar(.012);if(n==='loupe')b.expandByScalar(.03)},
init(){ar=[...X.V.o0];pk=-1;[hh,mi]=X.V.t0;hh%=12},
place(W){const O=W.O,v=X.V;for(let i=1;i<5;i++){O['sh'+i].scale.multiplyScalar(1.7);W.sign(O['sh'+i],X.AN(i),{w:180,h:80,fs:66,nb:1,bg:'#d9c39a',fg:'#2a1a10',c:0xc0c0c0});W.sign(O['vt'+i],ST[v.st][0][i-1],{w:512,h:256,fs:150,nb:1})}
  W.sign(O.note1,ph(v).n1[0],{h:358});W.sign(O.note3,ph(v).n3[0]);O.note3.visible=false;O.note3.position.y+=.1;setH(W,...v.t0);lay(W,0);
  O.keyG.position.copy(W.v([2.23,.10,.652]));O.keyG.rotation.set(0,.6,0);O.keyG.scale.multiplyScalar(1.5);O.drawerB.attach(O.keyG);O.keyG.visible=false},
apply(W,f,ms,mv){const O=W.O,v=X.V;
  if(f==='bk'){const o=O[bk(v)],x=o.position.x;W.go(ms,k=>{o.position.x=x+.26*Math.min(1,k*1.6);if(k>.7)o.scale.setScalar(1-(k-.7)*3)},()=>{o.visible=false})}
  if(f==='mg')W.take(O.loupe,ms);
  if(f==='ck'){[hh,mi]=[v.h%12,v.m];setH(W,hh,mi);O.note3.visible=true;const y=O.note3.position.y;mv(O.note3,k=>{O.note3.position.y=y+.22*(1-k)})}
  if(f==='or'){ar=ar.join('')==='1023'?ar:[0,1,2,3];lay(W,ms);O.keyG.visible=true;const o=O.drawerB,x=W.J.drawerB.p.x;mv(o,k=>{o.position.x=x-.27*k})}
  if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V,W=X.W;
  if(/^b\d/.test(n)){if(F.has('bk'))return false;if(n===bk(v)){c().buzz(15);X.label(n);X.flag('bk');setTimeout(()=>X.W===W&&!X.note&&letter(),900)}else{X.shake(n);const a=n[2]===v.col;X.toast(a?'Цвет верный, полка другая':+n[1]===v.sh?'Полка верная, цвет другой':'Это другая книга',CL[n[2]][0])}return true}
  if(n==='loupe'){X.flag('mg');c().buzz([12,30,18]);X.label('loupe');return true}
  if(n==='gclock'){if(F.has('ck'))return false;clock();return true}if(n==='note3'){X.read('n3');X.flag('n3');return true}
  if(/^vol/.test(n)){const i=+n[3]-1,w=ST[v.st][0][i];if(X.P.o.au)c().say(w);if(F.has('or')){X.toast('',w);return true}const up=(j,d)=>{for(const q of['vol','vt']){const o=W.O[q+(j+1)],a=o.position.y,b=W.J[q+(j+1)].p.y+d;W.go(180,k=>{o.position.y=a+(b-a)*k})}};
    if(pk<0){pk=i;up(i,.035);X.toast('Нажми, с какой книгой поменять',w);return true}const a=ar.indexOf(pk),b=ar.indexOf(i);up(pk,0);pk=-1;if(a!==b){[ar[a],ar[b]]=[ar[b],ar[a]];lay(W,420);c().buzz(12);if(right(ar)){c().buzz([15,40,30]);X.toast('Верно. Ящик открылся','صَحِيح');setTimeout(()=>{if(X.W===W){X.flag('or');W.look(X.at('vol'))}},450);if(X.P.o.au)setTimeout(()=>c().say(ar.map(k=>ST[v.st][0][k]).join(' ')),700)}}return true}
  if(n==='drawerB'){if(F.has('or'))return false;X.shake(n);X.toast('Закрыто. Его держат книги сверху','مُغْلَق');return true}},
use(){},
act(f){if(f==='ch'){hh=(hh+1)%12;redraw();chk()}if(f==='cm'){mi=(mi+5)%60;redraw();chk()}if(f==='lsn')c().say(tm(X.V)[0])},
words(){const v=X.V;return[['مَكْتَبَة','библиотека'],['كِتَاب','книга'],CL[v.col].slice(0,2),['رَفّ','полка'],['عَدَسَة','лупа'],['رِسَالَة','письмо'],['سَاعَة','часы'],v.m===30?['نِصْف','половина']:v.m===15?['رُبْع','четверть']:['سَاعَة','часы'],...ST[v.st][0].map((w,i)=>[w,({0:'читает,ученик,книгу,новую',1:'пишет,мальчик,письмо,длинное',2:'пьёт,девочка,воду,холодную',3:'строит,мужчина,дом,большой',4:'открывает,учительница,окно,маленькое',5:'ест,ребёнок,яблоко,красное'})[v.st].split(',')[i]])]},
T:{ph,ST,CL,right,tm,bk}}});

/* ========== 4. Класс: стереть с доски, посчитать парту, род слов, буквенный замок ========== */
EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const DG=['','وَاحِد','اِثْنَان','ثَلَاثَة','أَرْبَعَة','خَمْسَة','سِتَّة','سَبْعَة','ثَمَانِيَة','تِسْعَة'],DR=['','один','два','три','четыре','пять','шесть','семь','восемь','девять'];
const GW={m:[['كِتَاب','книга'],['قَلَم','ручка'],['بَاب','дверь'],['بَيْت','дом'],['كُرْسِيّ','стул'],['دَفْتَر','тетрадь'],['دَرْس','урок'],['طَالِب','ученик'],['وَلَد','мальчик'],['مِفْتَاح','ключ']],f:[['مَدْرَسَة','школа'],['سَيَّارَة','машина'],['سَاعَة','часы'],['نَافِذَة','окно'],['حَقِيبَة','сумка'],['صُورَة','картина'],['وَرَقَة','лист бумаги'],['طَالِبَة','ученица'],['بِنْت','девочка'],['شَمْس','солнце']]};
const PW=[['قَلَم','ручка','قلم'],['بَيْت','дом','بيت'],['قَمَر','луна','قمر'],['بَحْر','море','بحر'],['شَمْس','солнце','شمس',1],['نَهْر','река','نهر'],['جَبَل','гора','جبل']],AB='ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
const ph=v=>({n1:['اِمْسَحِ السَّبُّورَةَ','Вытри доску'],bd:['رَقْمُ الطَّاوِلَةِ: '+DG[v.a]+(v.op==='-'?' − ':' + ')+DG[v.b],`Номер парты: ${DR[v.a]} ${v.op==='-'?'минус':'плюс'} ${DR[v.b]}`],pw:[(PW[v.pw][3]?'مَا هَذِهِ؟':'مَا هَذَا؟')+' اُكْتُبِ الْكَلِمَةَ عَلَى الْقُفْلِ','Что это? Набери слово на замке']});
const num=v=>v.op==='-'?v.a-v.b:v.a+v.b,DK=n=>[[-1.35,0,1.35][(n-1)%3],n<4?.02:-1.22];
let top,mix,hid,wp=0,down=0,L6=[],gi=0,wh=[0,0,0];const CW=1024,CH=448;
const chalk=(x,t,a,b,s,al=.9)=>{x.save();x.globalAlpha=al;x.fillStyle='#eef1ea';x.textAlign='center';x.direction='rtl';x.font=`600 ${s}px "Noto Naskh Arabic",serif`;x.fillText(t,a,b);x.restore()};
// следы мела: широкие мягкие мазки
const dust=(x,r,k)=>{x.save();x.lineCap='round';for(let i=0;i<60;i++){const a=r()*CW,b=r()*CH,w=120+r()*260,h=(r()-.5)*120;for(let j=6;j;j--){x.strokeStyle=`rgba(236,242,236,${k*(.5+r()*.5)/2})`;x.lineWidth=j*11;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+w/2,b+h,a+w,b+h/3);x.stroke()}}x.restore()};
/** Доска: снизу ответ, сверху старый урок, который стирают губкой. */
function board(W){const mk=()=>{const k=document.createElement('canvas');k.width=CW;k.height=CH;return k};hid=mk();top=mk();mix=mk();const r=c().rnd(77),b=hid.getContext('2d');b.fillStyle='#17433a';b.fillRect(0,0,CW,CH);dust(b,r,.009)
  chalk(b,'رَقْمُ الطَّاوِلَةِ',CW/2,150,84);chalk(b,DG[X.V.a]+(X.V.op==='-'?'  −  ':'  +  ')+DG[X.V.b],CW/2,320,104);
  const t=top.getContext('2d');t.fillStyle='#1b4a40';t.fillRect(0,0,CW,CH);dust(t,r,.02)
  chalk(t,'أ ب ت ث ج ح خ',CW/2,96,64,.85);chalk(t,'هَذَا كِتَاب   هَذِهِ حَقِيبَة',CW/2,214,66,.85);chalk(t,'١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩',CW/2,322,58,.8);chalk(t,'اَلدَّرْسُ الْأَوَّلُ',CW/2,414,54,.8);
  show(W,1)}
function show(W,al){const x=mix.getContext('2d');x.globalAlpha=1;x.drawImage(hid,0,0);if(al>0){x.globalAlpha=al;x.drawImage(top,0,0)}const o=W.O.board;if(!W.bt){W.bt=new THREE.CanvasTexture(mix);W.bt.encoding=THREE.sRGBEncoding;W.bt.anisotropy=8;W.bt.generateMipmaps=false;W.bt.minFilter=THREE.LinearFilter;const m=o.material;m.map=W.bt;m.color.set(0xffffff);m.normalMap=null;m.needsUpdate=true}W.bt.needsUpdate=true;W.dirty=2}
function wipe(W,u,v){const x=top.getContext('2d'),px=u.x*CW,py=(1-u.y)*CH;x.save();x.globalCompositeOperation='destination-out';x.lineWidth=92;x.lineCap='round';x.beginPath();x.moveTo(...(down===1?[px,py]:down));x.lineTo(px+.1,py);x.stroke();x.restore();down=[px,py];show(W,1);if(++wp%8===0)seen(W)}
function seen(W){if(X.F.has('wi'))return;const s=document.createElement('canvas');s.width=40;s.height=18;const x=s.getContext('2d');x.drawImage(top,0,0,40,18);const d=x.getImageData(8,2,24,13).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]<90)n++;if(n/(d.length/4)>.62){X.flag('wi');c().buzz([15,30,15]);const q=ph(X.V).bd;X.toast(X.P.o.tr?q[1]:'',q[0].split(': ')[1]);if(X.P.o.au)c().say(q[0].replace(/[−]/g,'نَاقِص').replace('+','زَائِد').replace(':','،'))}}
function sort(){X.note='srt';const v=X.V;if(!L6.length){L6=[...v.gm.map(i=>[...GW.m[i],'m']),...v.gf.map(i=>[...GW.f[i],'f'])];const r=c().rnd(v.k);L6=pickN(r,L6,6);gi=0}
  const w=L6[0];X.panel(`<div class="ntc gnd"><p class="tlt">${X.P.o.tr?'Какого рода слово?':''}</p><p lang="ar" class="gwd">${X.h(w[0])}</p>${X.P.o.tr?`<p class="tlt">${X.h(w[1])}</p>`:''}<div class="row"><button data-x="gd" data-v="m"><span lang="ar">مُذَكَّر</span><small>мужской</small></button><button data-x="gd" data-v="f"><span lang="ar">مُؤَنَّث</span><small>женский</small></button></div><p class="dts">${[0,1,2,3,4,5].map(i=>`<i class="${i<gi?'y':''}"></i>`).join('')}</p><button data-x="cls">Закрыть</button></div>`);if(X.P.o.au)c().say(w[0])}
function pick(g){const w=L6.shift(),e=$('.gwd');if(w[2]===g){gi++;e?.classList.add('y');c().buzz(10)}else{L6.push(w);e?.classList.add('n');c().buzz(60);const s=$('.gnd .tlt');if(s)s.textContent=w[2]==='f'?(/ة$/.test(X.c.bare(w[0]))?'Окончание ة: женский род':'Это слово женского рода, хоть и без ة'):'Без ة на конце: мужской род'}setTimeout(()=>{if(X.note!=='srt')return;if(gi>5){X.flag('so');pic()}else sort()},w[2]===g?420:1500)}
function pic(){const v=X.V,q=ph(v).pw,w=PW[v.pw];X.note='pic';X.panel(`<div class="ntc pcq"><img src="${X.c.img(w[0])||''}" alt="${X.P.o.tr?X.h(w[1]):''}"><p lang="ar">${X.h(q[0])}</p>${X.P.o.tr?`<p class="tlt">${X.h(q[1])}</p>`:''}<button class="go" data-x="cls">Понятно</button></div>`);if(X.P.o.au)c().say(q[0])}
const opt=(v,i)=>v.wl[i];
function lock(){X.note='lck';const v=X.V;X.panel(`<div class="ntc lkp">${X.F.has('so')?`<img src="${X.c.img(PW[v.pw][0])||''}" alt="">`:'<p class="tlt">Нужно слово из трёх букв</p>'}<div class="whs">${[0,1,2].map(i=>`<div><button data-x="wu" data-v="${i}" aria-label="Следующая буква">▲</button><b lang="ar">${opt(v,i)[wh[i]]}</b><button data-x="wd" data-v="${i}" aria-label="Предыдущая буква">▼</button></div>`).join('')}</div><p class="wrd" lang="ar">${[0,1,2].map(i=>opt(v,i)[wh[i]]).join('')}</p><button data-x="cls">Отойти</button></div>`)}
function turn(i,d){const v=X.V,n=opt(v,i).length;wh[i]=(wh[i]+d+n)%n;c().buzz(6);const W=X.W;letters(W);lock();if([0,1,2].every(k=>opt(v,k)[wh[k]]===PW[v.pw][2][k])&&!X.F.has('lk')){c().buzz([15,40,30]);const e=$('.wrd');e?.classList.add('y');setTimeout(()=>{if(X.note!=='lck')return;X.shut();X.toast('Открыто','مَفْتُوح');X.flag('lk')},550)}}
const letters=W=>{for(let i=0;i<3;i++)W.sign(W.O['let'+(i+1)],opt(X.V,i)[wh[i]],{w:130,h:200,fs:112,nb:1,bg:'#10181c',fg:'#f2f4ee',c:0xe0e0e0})};
const DYN={board:'brd',note1:'tdk',sponge:'tdk',env:'',poster:'pst',lockD:'lok',let1:'lok',let2:'lok',let3:'lok',keyG:'lok',door:'door'};for(let i=1;i<7;i++)DYN['num'+i]='d'+i;
return{id:'room4',t:'Класс',ar:'الْفَصْلُ',pic:'esc4',first:{a:9,b:5,op:'-',gm:[0,1,2],gf:[0,1,2],k:5,pw:0,wl:[['ك','ف','ق','ع','ب','س'],['ت','ل','ا','م','ن','ي'],['ب','ر','ن','م','د','ح']]},
plan(r,p){const n=1+Math.floor(r()*6),op=n>2&&r()<.4?'+':'-',b=op==='+'?1+Math.floor(r()*(n-1)):1+Math.floor(r()*(9-n)),a=op==='+'?n-b:n+b,pw=Math.floor(r()*PW.length);return{a,b,op,gm:pickN(r,[...GW.m.keys()],3),gf:pickN(r,[...GW.f.keys()],3),k:1+Math.floor(r()*1e6),pw,wl:[0,1,2].map(i=>{const t=PW[pw][2][i],L=pickN(r,[...AB].filter(x=>x!==t),5);L.splice(1+Math.floor(r()*5),0,t);return L})}},
HOME:[[.95,-2.1,1.62],[-.55,1.8,1.05]],exit:[1.89,-2.5],
Z:{tdk:[[-1.42,.28,1.62],[-1.58,1.22,.76]],brd:[[0,-.85,1.62],[0,2.5,1.56]],lok:[[1.52,-.34,1.35],[2.7,-.40,1.10]],pst:[[-.95,-1.05,1.6],[-.95,-2.5,1.5]],wn:[[-1.3,.2,1.5],[-2.75,.2,1.5]],door:[[1.85,-.85,1.45],[1.89,-2.5,1.08]],...Object.fromEntries([1,2,3,4,5,6].map(n=>['d'+n,[[DK(n)[0],DK(n)[1]-.74,1.46],[DK(n)[0],DK(n)[1]-.03,.70]]]))},
PR:[['tdesk',[-2.4,-.85,.95,1.65,.2,.75],'tdk'],['tch',[-1.95,-1.25,1.75,2.45,0,1.0],'tdk'],['cup',[-2.0,-1.88,1.25,1.4,.74,.93],'tdk'],['fold',[-2.38,-2.1,1.1,1.45,.74,.83],'tdk'],...[1,2,3,4,5,6].map(n=>['desk'+n,[DK(n)[0]-.32,DK(n)[0]+.32,DK(n)[1]-.25,DK(n)[1]+.25,.55,.80],'d'+n]),...[1,2,3,4,5,6].map(n=>['chair',[DK(n)[0]-.24,DK(n)[0]+.24,DK(n)[1]-.80,DK(n)[1]-.30,0,.86],'d'+n]),['lockers',[2.33,2.75,-1.0,.6,0,1.8],'lok'],['clock',[1.58,1.92,2.4,2.5,1.88,2.22],null],['plant',[-.45,-.25,-2.45,-2.2,.8,1.15],'pst'],['tree',[2.1,2.75,1.8,2.5,0,1.5],null],['shelf',[-1.75,-.15,-2.5,-2.16,0,.8],'pst'],['window',[-2.85,-2.7,-1.75,-.30,.98,2.25],'wn'],['window',[-2.85,-2.7,.20,1.65,.98,2.25],'wn'],['lampc',[-1.3,-1.1,-1.45,1.25,2.7,2.85],null],['lampc',[1.1,1.3,-1.45,1.25,2.7,2.85],null]],
DYN,deep:/desk|lockers|shelf/,alias:{let1:'lockD',let2:'lockD',let3:'lockD',num1:'desk1',num2:'desk2',num3:'desk3',num4:'desk4',num5:'desk5',num6:'desk6'},soft:[],locks:/lock/,
NAME:{tdesk:['مَكْتَب','стол учителя'],tch:['كُرْسِيّ','кресло'],cup:['أَقْلَام','ручки'],fold:['دَفَاتِر','тетради'],chair:['كُرْسِيّ','стул'],lockers:['خِزَانَة','шкафчик'],lockD:['قُفْل','замок'],clock:['سَاعَة','часы'],plant:['نَبَات','растение'],tree:['شَجَرَة','дерево'],shelf:['رَفّ','полка'],window:['نَافِذَة','окно'],lampc:['مِصْبَاح','лампа'],board:['سَبُّورَة','доска'],sponge:['إِسْفَنْجَة','губка'],poster:['حُرُوف','буквы'],env:['ظَرْف','конверт'],note1:['وَرَقَة','лист бумаги'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries([1,2,3,4,5,6].map(n=>['desk'+n,['طَاوِلَة','парта '+n]]))},
order:['n1','sp','wi','dk','so','lk','kg','ex'],NEED:{wi:['sp'],so:['dk'],kg:['lk'],ex:['kg']},gates:['wi','dk','so','lk','kg'],
task(s){const q=ph(X.V);return({sp:q.n1,wi:q.n1,dk:q.bd,so:['مُذَكَّر أَمْ مُؤَنَّث؟','Мужской или женский род?'],lk:q.pw,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри класс. Записка на столе учителя',idle2:()=>'',
trg:s=>({n1:'note1',sp:'sponge',wi:'board',dk:'num'+num(X.V),lk:'lockD',kg:'keyG',ex:'door'})[s],hz:s=>({n1:'tdk',sp:'tdk',wi:'brd',dk:'d'+num(X.V),lk:'lok',kg:'lok'})[s],
how:s=>({n1:'Подойди к столу учителя и нажми на записку.',sp:'Возьми губку со стола учителя.',wi:'Нажми на губку внизу экрана и води пальцем по доске.',dk:`Ответ ${num(X.V)}. Подойди к парте номер ${num(X.V)} и нажми на неё.`,so:'Нажми на конверт внизу экрана и разбери слова по роду.',lk:'Набери на замке шкафчика: '+[...PW[X.V.pw][2]].join(' ')+'. Первая буква справа.',kg:'Возьми ключ из шкафчика.'})[s],
MSG:{sp:'губка найдена',wi:'доска вытерта',dk:'конверт найден',so:'слова разобраны',lk:'замок открыт'},pads:{so:'srt',lk:'lck'},
inv:()=>[X.F.has('sp')&&!X.F.has('wi')&&'sp',X.F.has('dk')&&!X.F.has('lk')&&'en',X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{sp:['إِسْفَنْجَة','губка','sponge','Теперь води пальцем по доске'],en:['ظَرْف','конверт','letter'],kg:['مِفْتَاح','золотой ключ','key']},
item(k){if(k==='en'){X.F.has('so')?pic():sort();return true}if(k==='sp'&&X.zone!=='brd'){X.zoomTo('brd');X.sel='sp';X.toast('Теперь води пальцем по доске','إِسْفَنْجَة');return true}},
note:k=>ph(X.V)[k],vis:n=>n!=='env'&&(n!=='keyG'||X.F.has('lk')),box(){},
drag(W,v,k){if(X.sel!=='sp'||X.zone!=='brd'||X.F.has('wi'))return false;if(k==='u'){if(!down)return false;down=0;seen(W);return true}if(k==='d'){const u=W.uv('board',v.clientX,v.clientY);if(!u)return false;v.preventDefault();down=1;wipe(W,u);return true}if(!down)return false;const u=W.uv('board',v.clientX,v.clientY);if(u)wipe(W,u);return true},
init(){L6=[];gi=0;wh=[0,0,0];down=wp=0},
place(W){const O=W.O,v=X.V,n=num(v),q=DK(n);W.bt=null;for(let i=1;i<7;i++)W.sign(O['num'+i],X.AN(i),{w:230,h:160,fs:128});W.sign(O.note1,ph(v).n1[0],{h:358});board(W);letters(W);for(let i=1;i<4;i++)O.lockD.attach(O['let'+i]);
  O.env.position.copy(W.v([q[0],q[1]-.12,.690]));O.env.visible=false;O.env.material=new THREE.MeshBasicMaterial({color:0xcdb48c,side:THREE.DoubleSide});
  O.keyG.position.copy(W.v([2.725,-.40,1.30]));const a=new THREE.Vector3(0,-1,0),b=W.v([-1,0,0]),z=new THREE.Vector3().crossVectors(a,b);O.keyG.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(a,b,z));O.keyG.scale.setScalar(1.25);
  // плакат с буквами
  const k=document.createElement('canvas');k.width=1100;k.height=780;const x=k.getContext('2d');x.fillStyle='#f6f3e9';x.fillRect(0,0,1100,780);x.textAlign='center';x.direction='rtl';[...AB].forEach((l,i)=>{const c0=i%7,r0=i/7|0,px=1100-(c0+.5)*1100/7,py=40+(r0+.5)*175;x.fillStyle=['#0b626a','#16405e','#8c2f35','#2c5b3a'][r0];x.beginPath();x.roundRect?.(px-66,py-74,132,148,18);x.fill();x.fillStyle='#fff';x.font='700 92px "Noto Naskh Arabic",serif';x.fillText(l,px,py+28)});W.canv(O.poster,k,0xd8d8d8)},
apply(W,f,ms,mv){const O=W.O,v=X.V;
  if(f==='sp')W.take(O.sponge,ms);if(f==='wi'){if(ms)W.go(900,k=>show(W,1-k));else W.go(0,()=>{},()=>show(W,0))}
  if(f==='dk'){O.env.visible=true;const z=O.env.position.z;W.go(ms,k=>{O.env.position.z=z+.30*Math.min(1,k*1.5)},()=>W.take(O.env,ms))}
  if(f==='lk'){const o=O.lockD,y=W.J.lockD.r.y;mv(o,k=>{o.rotation.y=y-1.95*k})}if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V,W=X.W;
  if(n==='sponge'){X.flag('sp');c().buzz([12,30,18]);X.label(n);return true}
  if(n==='board'){if(F.has('wi')){const q=ph(v).bd;X.toast(X.P.o.tr?q[1]:'',q[0].split(': ')[1]);return true}X.toast(F.has('sp')?'Нажми на губку внизу':'Старый урок. Нужна губка','سَبُّورَة');return true}
  if(/^desk\d/.test(n)){const i=+n[4];if(F.has('dk')){X.label(n);return true}if(i===num(v)){c().buzz([12,30,18]);X.toast('Конверт с карточками','ظَرْف');X.flag('dk');setTimeout(()=>X.W===W&&!X.note&&!F.has('so')&&sort(),1700)}else{c().buzz(30);X.toast('парта '+i+', здесь пусто',X.AN(i))}return true}
  if(n==='lockD'||n==='lockers'){if(F.has('lk'))return false;lock();return true}},
use(n,k){if(k==='sp'){if(n==='board')return true;X.sel=null;return false}},
act(f,d){if(f==='gd'){if(!$('.gwd.y,.gwd.n'))pick(d.v)}if(f==='wu')turn(+d.v,1);if(f==='wd')turn(+d.v,-1)},
words(){const v=X.V;return[['فَصْل','класс'],['سَبُّورَة','доска'],['إِسْفَنْجَة','губка'],[DG[v.a],DR[v.a]],[DG[v.b],DR[v.b]],['طَاوِلَة','стол'],...v.gm.map(i=>GW.m[i]),...v.gf.map(i=>GW.f[i]),PW[v.pw].slice(0,2),['حَرْف','буква'],['قُفْل','замок']]},
T:{ph,PW,GW,num,AB}}});
})();
