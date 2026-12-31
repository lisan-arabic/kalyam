(()=>{
/* Комнаты «Побега» с двенадцатой: сад, лагерь, рынок, дворец. Приложение скачивает их по одной. */
const{DG,pickN}=window.EscU;
const fam='"Noto Naskh Arabic",serif',GR={bg:'#0f4a42',fg:'#f1ebdc',c:0xffffff,nb:1};
const cap=s=>s[0].toUpperCase()+s.slice(1),mix=(r,a)=>pickN(r,a,a.length);
/** Окно внизу экрана: комната остаётся видна. */
const low=(X,s,cl='low')=>{X.panel(s);const e=X.$('.enp');if(e)e.className='enp '+cl};
/** Предмет летит по дуге. */
function fly(W,o,to,ms=460,up=.18,end){const a=o.position.clone();W.go(ms,k=>{o.position.lerpVectors(a,to,k);o.position.y+=Math.sin(k*Math.PI)*up},end)}

/* ========== 12. Сад: таблички с именами, букет, горшок ========== */
window.EscRooms.push(X=>{const c=()=>X.c;
const TG=[,['شَجَرَة','дерево'],['حَجَر','камень'],['عُشْب','трава'],['نَافُورَة','фонтан'],['مِرَشَّة','лейка'],['مِصْبَاح','фонарь'],['سَلَّة','корзина'],['مَقْعَد','скамейка'],['خُرْطُوم','шланг']];
const CF={r:['حَمْرَاءَ','حَمْرَاوَيْنِ','حَمْرَاءَ','красн'],w:['بَيْضَاءَ','بَيْضَاوَيْنِ','بَيْضَاءَ','бел'],v:['بَنَفْسَجِيَّةً','بَنَفْسَجِيَّتَيْنِ','بَنَفْسَجِيَّةٍ','фиолетов']},C12='rwvwrvvrwrvw';
const cnt=(n,k)=>n===1?`زَهْرَةً ${CF[k][0]}`:n===2?`زَهْرَتَيْنِ ${CF[k][1]}`:`ثَلَاثَ زَهَرَاتٍ ${CF[k][2]}`,cntR=(n,k)=>n===1?`один ${CF[k][3]}ый цветок`:`${n===2?'два':'три'} ${CF[k][3]}ых цветка`.replace('красных','красных');
const PC=[,['الْأَحْمَر','красный','красным','красного'],['الْأَزْرَق','синий','синим','синего'],['الْأَخْضَر','зелёный','зелёным','зелёного'],['الْأَبْيَض','белый','белым','белого'],['الْبُنِّيّ','коричневый','коричневым','коричневого']];
/* Если смотреть на скамью, слева стоит пятый горшок, справа первый. */
const pot=v=>v.pk==='m'?v.pa+1:v.pk==='r'?v.pa-1:v.pa+1;
const ph=v=>({n1:['ضَعِ الْأَسْمَاءَ فِي أَمَاكِنِهَا','Поставь названия на свои места'],
  n2:[`ضَعْ فِي الْمَزْهَرِيَّةِ ${v.co.map(([k,n])=>cnt(n,k)).join(' وَ')}`,`Поставь в вазу ${v.co.map(([k,n])=>cntR(n,k)).join(' и ')}`],
  n3:v.pk==='m'?[`الْمِفْتَاحُ تَحْتَ الْأَصِيصِ بَيْنَ ${PC[v.pa][0]}ِ وَ${PC[v.pa+2][0]}ِ`,`Ключ под горшком между ${PC[v.pa][2]} и ${PC[v.pa+2][2]}`]:[`الْمِفْتَاحُ تَحْتَ أَوَّلِ أَصِيصٍ عَلَى ${v.pk==='r'?'يَمِينِ':'يَسَارِ'} ${PC[v.pa][0]}ِ`,`Ключ под первым горшком ${v.pk==='r'?'справа':'слева'} от ${PC[v.pa][3]}`]});
let pl={},vs=[];
const free=()=>X.V.tg.filter(i=>!Object.values(pl).includes(i));
const tag=(W,i,t,q)=>W.sign(W.O['tg'+i],t||' ',{w:300,h:162,fs:72,nb:1,bg:q?'#0f4a42':'#f4efe2',fg:q?'#f1ebdc':'#17323a',c:0xdedede});
let tn=0;function names(i){tn=i;X.note='tgs';const L=[...free(),...(pl[i]?[pl[i]]:[])].sort();low(X,`<div class="ntc wds"><div class="tko">${L.map(k=>`<button data-x="gp" data-v="${k}" lang="ar">${TG[k][0]}</button>`).join('')}</div><button data-x="cls">Отойти</button></div>`)}
function check(){const v=X.V,bad=v.tg.filter(i=>pl[i]&&pl[i]!==i);if(v.tg.some(i=>!pl[i]))return;if(!bad.length){c().buzz([15,40,30]);X.flag('tg');X.toast('Всё верно. Ящик у ограды открыт','صَحِيح');return}c().buzz(60);X.toast(bad.length+' '+(bad.length<5?'таблички':'табличек')+' не на месте','لَا');for(const i of bad){delete pl[i];tag(X.W,i,'')}}
const wf=()=>{const L=X.V.co,k=i=>C12[i-1],n=q=>vs.filter(i=>k(i)===q).length,bad=vs.find(i=>{const c=L.find(x=>x[0]===k(i));return !c||n(k(i))>c[1]});if(bad)return bad;const c=L.find(x=>n(x[0])<x[1])||L[0];return[2,3,4,5,6,1,7,8,9,10,11,12].find(i=>k(i)===c[0]&&!vs.includes(i))||1};
const base=j=>[-.05+[0,.05,-.05,.04,-.04,0,.02][j],2.44+[0,.02,.02,-.03,-.03,-.05,.05][j],.63+(j%3)*.02];
function bouquet(){const v=X.V,n={r:0,w:0,v:0};for(const i of vs)n[C12[i-1]]++;const w={r:0,w:0,v:0};for(const[k,q]of v.co)w[k]=q;return'rwv'.split('').every(k=>n[k]===w[k])}
const DYN={note1:'bnc',crL:'crt',note2:'crt',note3:'bed',keyG:'pts',door:'door'};for(let i=1;i<13;i++)DYN['fl'+i]='bed';for(let i=1;i<6;i++)DYN['pt'+i]='pts';
const TH=['','tree','rock','grass','fount','can','lamp','bask','bench','hose'];const TZ=[,'tre','rok','gra','fnt','can','lmp','bnc','bnc','hos'];for(let i=1;i<10;i++)DYN['tg'+i]=TZ[i];
return{id:'room12',rv:4,t:'Сад',ar:'الْحَدِيقَةُ',pic:'esc12',first:{tg:[1,2,4,5,8],co:[['r',2],['w',3]],pk:'m',pa:2},
plan(r){const R=n=>Math.floor(r()*n),tg=pickN(r,[1,2,3,4,5,6,7,8,9],5).sort((a,b)=>a-b),ks=pickN(r,['r','w','v'],2+R(2));let co;do co=ks.map(k=>[k,1+R(3)]);while(co.reduce((a,x)=>a+x[1],0)<4||co.reduce((a,x)=>a+x[1],0)>6);const pk='mrl'[R(3)],pa=pk==='m'?1+R(3):pk==='r'?2+R(4):1+R(4);return{tg,co,pk,pa}},
HOME:[[2.3,-1.9,1.65],[-1.2,1.5,.9]],exit:[2.39,-2.9],
Z:{tre:[[-1.35,.85,1.5],[-2.3,2.0,.75]],rok:[[1.35,.95,1.4],[2.4,1.95,.3]],gra:[[.75,-.35,1.3],[.98,.75,.2]],fnt:[[-.05,.1,1.5],[-1.9,.15,.55]],can:[[.15,-.55,1.35],[-.85,-1.0,.2]],lmp:[[-1.55,-.95,1.5],[-2.6,-2.1,.7]],bnc:[[-.72,-1.05,1.5],[-.74,-2.4,.42]],hos:[[-2.0,-1.0,1.45],[-3.25,-1.62,.9]],crt:[[-1.25,.75,1.4],[-1.45,1.45,.2]],bed:[[-.05,.05,1.65],[-.05,2.45,.62]],pts:[[1.55,.10,1.55],[3.0,.10,.82]],door:[[2.35,-1.35,1.45],[2.39,-2.95,1.05]]},
PR:[['tree',[-2.91,-2.19,1.76,2.6,0,2.05],'tre'],['rock',[2.15,3.09,1.58,2.56,0,.56],'rok'],['grass',[.6,1.3,.45,1.25,0,.03],'gra'],['fount',[-2.82,-1.22,-.9,.7,0,1.3],'fnt'],['can',[-1.08,-.75,-1.24,-.8,0,.24],'can'],['lamp',[-3.0,-2.5,-2.7,-2.1,0,1.9],'lmp'],['bask',[-1.48,-1.08,-2.59,-2.25,.48,.6],'bnc'],['bench',[-1.36,-.14,-2.68,-2.16,0,.65],'bnc'],['hose',[-3.3,-3.0,-1.89,-1.35,.8,1.44],'hos'],['crate',[-1.71,-1.19,1.26,1.59,0,.2],'crt'],['vase',[-.16,.06,2.33,2.55,.6,.86],'bed'],['bed',[-1.6,-.43,2.13,2.7,0,.46],'bed'],['bed',[.33,1.5,2.13,2.7,0,.46],'bed'],['ptb',[2.77,3.2,-1.0,1.2,0,.72],'pts']],
DYN,deep:/^ptb|bench|fount/,alias:{},soft:[],locks:/^crL/,sideX:/^x/,
NAME:{tree:TG[1],rock:TG[2],grass:TG[3],fount:TG[4],can:TG[5],lamp:TG[6],bask:TG[7],bench:TG[8],hose:TG[9],crate:['صُنْدُوق','ящик'],crL:['صُنْدُوق','ящик'],vase:['مَزْهَرِيَّة','ваза'],bed:['زُهُور','цветы'],ptb:['مَقْعَد','скамейка'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],note3:['وَرَقَة','лист бумаги'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries(Array.from({length:12},(_,i)=>['fl'+(i+1),{r:['زَهْرَةٌ حَمْرَاءُ','красный цветок'],w:['زَهْرَةٌ بَيْضَاءُ','белый цветок'],v:['زَهْرَةٌ بَنَفْسَجِيَّةٌ','фиолетовый цветок']}[C12[i]]])),...Object.fromEntries(Array.from({length:5},(_,i)=>['pt'+(i+1),['أَصِيص','цветочный горшок']])),...Object.fromEntries(Array.from({length:9},(_,i)=>['tg'+(i+1),['لَافِتَة','табличка']]))},
order:['n1','tg','n2','bq','n3','pt','kg','ex'],NEED:{tg:['n1'],n2:['tg'],bq:['n2'],n3:['bq'],pt:['n3'],kg:['pt'],ex:['kg']},gates:['tg','bq','pt','kg'],
task(s){const q=ph(X.V);return({tg:q.n1,n2:['اِقْرَأِ الْوَرَقَةَ فِي الصُّنْدُوقِ','Прочитай листок в ящике'],bq:q.n2,n3:['اِقْرَأِ الْوَرَقَةَ عِنْدَ الْمَزْهَرِيَّةِ','Прочитай листок у вазы'],pt:q.n3,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри сад. Записка на скамейке',idle2:()=>'',
wt:()=>X.V.tg.find(i=>!pl[i])||X.V.tg[0],
trg(s){return({n1:'note1',tg:'tg'+this.wt(),n2:'note2',bq:'fl'+wf(),n3:'note3',pt:'pt'+pot(X.V),kg:'keyG',ex:'door'})[s]},hz(s){return({n1:'bnc',tg:TZ[this.wt()],n2:'crt',bq:'bed',n3:'bed',pt:'pts',kg:'pts'})[s]},
how(s){const v=X.V,i=this.wt();return({n1:'Подойди к скамейке и нажми на записку.',tg:`Нажми на пустую табличку и выбери слово. Здесь ${TG[i][1]}: ${TG[i][0]}.`,n2:'Подойди к ящику у клумбы и нажми на листок.',bq:`Нажимай на цветы: ${v.co.map(([k,n])=>cntR(n,k)).join(', ')}. Лишний цветок убери нажатием.`,n3:'Нажми на листок рядом с вазой.',pt:`Нажми на ${PC[pot(v)][1]} горшок.`,kg:'Возьми золотой ключ там, где стоял горшок.'})[s]},
MSG:{tg:'названия расставлены',n2:'листок прочитан',bq:'букет собран',n3:'листок прочитан',pt:'ключ под горшком найден'},pads:{tg:'tgs'},
inv:()=>[X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],box(n,b){if(/^fl\d/.test(n)&&!vs.includes(+n.slice(2)))b.min.y=Math.max(b.min.y,b.max.y-.17)}, // нажимают на сам цветок, а не на стебель
  vis:n=>n==='keyG'?X.F.has('pt'):n==='note2'?X.F.has('tg'):n==='note3'?X.F.has('bq'):true,
init(){pl={};vs=[]},
place(W){const O=W.O,v=X.V,q=ph(v);W.sign(O.note1,q.n1[0],{w:560,h:432,fs:60});W.sign(O.note2,q.n2[0],{w:560,h:396,fs:52});W.sign(O.note3,q.n3[0],{w:560,h:428,fs:56});for(let i=1;i<10;i++)tag(W,i,v.tg.includes(i)?'':TG[i][0],!v.tg.includes(i));
  O.note2.visible=O.note3.visible=O.keyG.visible=false;const p=W.J['pt'+pot(v)].p;O.keyG.position.set(p.x+.0,p.y+.018,p.z);O.keyG.rotation.set(0,Math.PI/2,.0);O.keyG.scale.setScalar(2.2)},
apply(W,f,ms,mv){const O=W.O,v=X.V,J=W.J;
  if(f==='tg'){for(const i of v.tg){pl[i]=i;tag(W,i,TG[i][0],1)}O.note2.visible=true;mv(O.crL,k=>{O.crL.rotation.x=J.crL.r.x-1.75*k})}
  if(f==='bq'){O.note3.visible=true;const w=[];for(const[k,n]of v.co)w.push(...[...C12].map((x,i)=>x===k?i+1:0).filter(Boolean).slice(0,n));if(!bouquet()){for(const i of vs){O['fl'+i].position.copy(J['fl'+i].p)}vs=w;w.forEach((i,j)=>fly(W,O['fl'+i],W.v(base(j)),ms||1))}}
  if(f==='pt'){const n='pt'+pot(v),o=O[n],p=J[n].p;O.keyG.visible=true;fly(W,o,W.v([p.x-.62,-p.z,.002]),ms||1,.42)}
  if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V,W=X.W;
  // нажали на саму вещь, а не на табличку рядом: это одно и то же
  if(F.has('n1')&&!F.has('tg')){const t=TH.indexOf(n);if(v.tg.includes(t))n='tg'+t}
  if(/^tg/.test(n)){const i=+n[2];if(!v.tg.includes(i)||F.has('tg')){X.toast(X.P.o.tr?TG[i][1]:'',TG[i][0]);if(X.P.o.au)c().say(TG[i][0]);return true}if(!F.has('n1')){X.toast('Табличка пустая. Сначала прочитай записку на скамейке','لَافِتَة');return true}names(i);return true}
  if(n==='note2'||n==='note3'){const k=n==='note2'?'n2':'n3';X.read(k);X.flag(k);return true}
  if((n==='crL'||n==='crate')&&!F.has('tg')){X.shut2('crL');return true}
  if(n==='crL'||n==='crate'){X.read('n2');X.flag('n2');return true}
  if(n==='vase'&&vs.length&&F.has('n2')&&!F.has('bq'))n='fl'+vs[vs.length-1]; // нажали на вазу: последний цветок возвращается на грядку
  if(/^fl/.test(n)){const i=+n.slice(2),nm=this.NAME[n];if(!F.has('n2')||F.has('bq')){X.label(n);return true}
    if(vs.includes(i)){vs=vs.filter(x=>x!==i);fly(W,W.O[n],W.J[n].p);X.toast('убрать','لَا')}else{if(vs.length>6){X.toast('Ваза полная. Нажми на лишний цветок','مَزْهَرِيَّة');return true}const u=[0,1,2,3,4,5,6].find(j=>!vs.some(x=>W.O['fl'+x].userData.j===j));W.O[n].userData.j=u;vs.push(i);fly(W,W.O[n],W.v(base(u)));X.toast(X.P.o.tr?nm[1]:'',nm[0]);if(X.P.o.au)c().say(nm[0])}c().buzz(10);
    if(bouquet())setTimeout(()=>{if(X.W!==W||!bouquet()||X.F.has('bq'))return;c().buzz([15,40,30]);X.flag('bq');X.toast('Букет собран. Рядом с вазой появился листок','صَحِيح')},650);return true}
  if(/^pt\d/.test(n)){const i=+n[2];if(!F.has('n3')||F.has('pt')){X.toast(PC[i][1]+' горшок',PC[i][0]);return true}if(i===pot(v)){c().buzz([15,40,30]);X.flag('pt');X.toast('Под горшком ключ','مِفْتَاح')}else{X.shake(n);X.toast(PC[i][1]+' горшок. Здесь пусто',PC[i][0])}return true}},
use(){},act(f,d){if(f==='gp'){const k=+d.v;for(const i in pl)if(pl[i]===k)delete pl[i];pl[tn]=k;tag(X.W,tn,TG[k][0]);if(X.P.o.au)c().say(TG[k][0]);c().buzz(10);X.shut();check()}},
words(){const v=X.V;return[['حَدِيقَة','сад'],...v.tg.map(i=>TG[i]),['زَهْرَة','цветок'],['مَزْهَرِيَّة','ваза'],['أَصِيص','цветочный горшок'],['تَحْتَ','под'],v.pk==='m'?['بَيْنَ','между']:v.pk==='r'?['يَمِين','правая сторона']:['يَسَار','левая сторона'],...v.co.map(([k])=>({r:['أَحْمَر','красный'],w:['أَبْيَض','белый'],v:['بَنَفْسَجِيّ','фиолетовый']}[k]))]},
T:{ph,TG,pot,C12,base,vs:()=>vs}}});

/* ========== 13. Лагерь: стороны света, память, звёзды ========== */
window.EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const DI={n:['شَمَالًا','на север',0,-1],s:['جَنُوبًا','на юг',0,1],e:['شَرْقًا','на восток',1,0],w:['غَرْبًا','на запад',-1,0]};
const ST=[,'خُطْوَةً','خُطْوَتَيْنِ','ثَلَاثَ خُطُوَاتٍ'],SR=[,'один шаг','два шага','три шага'];
const IT=[,['فَانُوس','фонарь'],['قُبَّعَة','шляпа'],['إِبْرِيق','кувшин'],['مُنَبِّه','будильник'],['مِنْظَار','бинокль'],['كِتَاب','книга'],['آلَةُ تَصْوِيرٍ','фотоаппарат'],['فَأْس','топор']];
const NU=[,'وَاحِد','اِثْنَان','ثَلَاثَة','أَرْبَعَة','خَمْسَة','سِتَّة','سَبْعَة','ثَمَانِيَة','تِسْعَة','عَشَرَة'];
const cell=v=>v.go.reduce(([x,y],[d,n])=>[x+DI[d][2]*n,y+DI[d][3]*n],v.st);
const seq=v=>{const L=Array.from({length:10},(_,i)=>i+1).filter(n=>n%2===(v.ev?0:1));return v.up?L:L.reverse()};
const ph=v=>({n1:[`مِنَ الْخَيْمَةِ امْشِ ${v.go.map(([d,n])=>ST[n]+' '+DI[d][0]).join('، ثُمَّ ')}`,`От палатки пройди ${v.go.map(([d,n])=>SR[n]+' '+DI[d][1]).join(', потом ')}`],
  n2:['اُنْظُرْ إِلَى الْأَشْيَاءِ عَلَى السَّجَّادَةِ. مَاذَا يَنْقُصُ؟','Посмотри на вещи на ковре. Чего не хватает?'],
  sr:[`صِلِ الْأَعْدَادَ ${v.ev?'الزَّوْجِيَّةَ':'الْفَرْدِيَّةَ'} مِنَ ${v.up?'الصَّغِيرِ إِلَى الْكَبِيرِ':'الْكَبِيرِ إِلَى الصَّغِيرِ'}`,`Соедини ${v.ev?'чётные':'нечётные'} числа от ${v.up?'меньшего к большему':'большего к меньшему'}`]});
/* ---- карта ---- */
let pk=null,ms_=[];
function mapDraw(x,S,v,big){const N=5,g=S/N;x.fillStyle='#e6dcc0';x.fillRect(0,0,S,S);x.fillStyle='#9fc3c6';x.beginPath();x.moveTo(S*.0,S*.70);x.bezierCurveTo(S*.3,S*.6,S*.42,S*.95,S*.62,S*.86);x.bezierCurveTo(S*.8,S*.78,S*.9,S*.95,S,S*.88);x.lineTo(S,S*.96);x.bezierCurveTo(S*.86,S*1.02,S*.8,S*.86,S*.64,S*.94);x.bezierCurveTo(S*.4,S*1.03,S*.3,S*.68,0,S*.78);x.fill();
  x.strokeStyle='#8a7a55';x.lineWidth=S/240;for(let i=0;i<=N;i++){x.beginPath();x.moveTo(i*g,0);x.lineTo(i*g,S);x.moveTo(0,i*g);x.lineTo(S,i*g);x.stroke()}
  const hill=(a,b)=>{x.fillStyle='#a08a62';x.beginPath();x.moveTo((a+.12)*g,(b+.82)*g);x.lineTo((a+.42)*g,(b+.25)*g);x.lineTo((a+.6)*g,(b+.55)*g);x.lineTo((a+.7)*g,(b+.42)*g);x.lineTo((a+.9)*g,(b+.82)*g);x.fill()},tree=(a,b)=>{x.fillStyle='#4f7a4c';for(const[u,w]of[[.32,.4],[.62,.55]]){x.beginPath();x.moveTo((a+u)*g,(b+w-.24)*g);x.lineTo((a+u+.17)*g,(b+w+.2)*g);x.lineTo((a+u-.17)*g,(b+w+.2)*g);x.fill();x.fillRect((a+u-.02)*g,(b+w+.2)*g,.04*g,.1*g)}};
  for(const[a,b,t]of v.pic)if(a!==v.st[0]||b!==v.st[1])(t?hill:tree)(a,b);
  const[a,b]=v.st;x.fillStyle='#0f4a42';x.beginPath();x.moveTo((a+.5)*g,(b+.16)*g);x.lineTo((a+.88)*g,(b+.8)*g);x.lineTo((a+.12)*g,(b+.8)*g);x.fill();x.fillStyle='#e6dcc0';x.beginPath();x.moveTo((a+.5)*g,(b+.42)*g);x.lineTo((a+.62)*g,(b+.8)*g);x.lineTo((a+.38)*g,(b+.8)*g);x.fill();
  if(big&&pk){x.strokeStyle='#b3372c';x.lineWidth=S/60;const[p,q]=pk;x.beginPath();x.moveTo((p+.25)*g,(q+.25)*g);x.lineTo((p+.75)*g,(q+.75)*g);x.moveTo((p+.75)*g,(q+.25)*g);x.lineTo((p+.25)*g,(q+.75)*g);x.stroke()}}
const mapCv=(v,big)=>{const k=document.createElement('canvas');k.width=640;k.height=big?640:476;const x=k.getContext('2d');x.fillStyle='#d8cba8';x.fillRect(0,0,k.width,k.height);x.save();if(big)x.translate(60,60);else x.translate(122,40);mapDraw(x,big?520:396,v,big);x.restore();x.fillStyle='#17323a';x.textAlign='center';x.textBaseline='middle';x.font=`700 ${big?32:26}px ${fam}`;x.direction='rtl';const w=k.width,h=k.height,L=['شَمَال','جَنُوب','شَرْق','غَرْب'];if(big){x.fillText(L[0],w/2,24);x.fillText(L[1],w/2,h-34);for(const[t,px,an]of[[L[2],w-28,Math.PI/2],[L[3],28,-Math.PI/2]]){x.save();x.translate(px,h/2);x.rotate(an);x.fillText(t,0,0);x.restore()}}else{x.fillText(L[0],w/2,16);x.fillText(L[1],w/2,h-24);x.fillText(L[2],w-58,h/2);x.fillText(L[3],60,h/2)}return k};
function map(){X.note='map';X.panel(`<div class="ntc mpp"><canvas data-m="1"></canvas><p class="tlt">Отметь место и нажми «Здесь»</p><div class="row"><button data-x="cls">Отойти</button><button class="go" data-x="mo">Здесь</button></div></div>`);dm()}
function dm(){const e=$('.mpp canvas');if(!e)return;const k=mapCv(X.V,1);e.width=e.height=640;e.getContext('2d').drawImage(k,0,0);e.onclick=v=>{const r=e.getBoundingClientRect(),x=((v.clientX-r.left)/r.width*640-60)/104,y=((v.clientY-r.top)/r.height*640-60)/104;if(x<0||y<0||x>=5||y>=5)return;pk=[x|0,y|0];c().buzz(8);dm()}}
/* ---- память ---- */
let rd=0,mi=0,op=[],busy=0,slot=[];
const SL=W=>[1,2,3,4,5,6,7,8].map(i=>W.J['it'+i].p);
function deal(W,L){const P=SL(W);slot=L;L.forEach((s,i)=>{const o=W.O['it'+(i+1)],p=P[s];o.position.set(p.x,W.J['it'+(i+1)].p.y,p.z)});W.dirty=2}
const rnd=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.floor(Math.random()*i--);[a[i],a[j]]=[a[j],a[i]]}return a};
function round(){const W=X.W,v=X.V;if(!W||busy)return;busy=1;X.note='mem';for(let i=1;i<9;i++)W.O['it'+i].visible=true;mi=v.mi[rd%v.mi.length];if(op.bad===mi)mi=rnd(v.mi.filter(x=>x!==mi))[0];let s=6;const id=busy=Date.now(),on=()=>X.W===W&&W.on&&busy===id&&X.note==='mem';
  const tick=()=>{if(!on()){if(busy===id)stop(W);return}if(s){low(X,`<div class="ntc wds"><p lang="ar">اُنْظُرْ وَاحْفَظْ</p><p class="tlt">Запоминай: ${s--}</p><button data-x="mx">Отойти</button></div>`);return setTimeout(tick,1000)}
    low(X,'<div class="ntc eye"><p lang="ar">أَغْمِضْ عَيْنَيْكَ</p><p class="tlt">Закрой глаза</p></div>','drk');setTimeout(()=>{if(!on()){if(busy===id)stop(W);return}W.O['it'+mi].visible=false;deal(W,rnd([0,1,2,3,4,5,6,7]));setTimeout(()=>{if(!on()){if(busy===id)stop(W);return}op=rnd([mi,...rnd([1,2,3,4,5,6,7,8].filter(i=>i!==mi)).slice(0,3)]);low(X,`<div class="ntc wds"><p lang="ar">مَاذَا يَنْقُصُ؟</p><div class="tko">${op.map(i=>`<button data-x="mk" data-v="${i}" lang="ar">${IT[i][0]}</button>`).join('')}</div><button data-x="mx">Отойти</button></div>`);busy=1},700)},900)};tick()}
function stop(W){busy=0;if(W?.on)for(let i=1;i<9;i++)W.O['it'+i].visible=true;if(W)W.dirty=2}
/* ---- звёзды ---- */
let ln=[];
const sky=()=>{X.note='sky';const v=X.V,S=seq(v);X.panel(`<div class="ntc sky"><p lang="ar">${ph(v).sr[0]}</p><p class="tlt" ${X.P.o.tr?'':'hidden'}>${ph(v).sr[1]}</p><div class="stz"><svg viewBox="0 0 100 110" preserveAspectRatio="none"><polyline points="${ln.map(n=>v.sp[n-1].join(',')).join(' ')}"/></svg>${v.sp.map((p,i)=>`<button data-x="st" data-v="${i+1}" class="${ln.includes(i+1)?'on':''}" style="left:${p[0]}%;top:${p[1]/1.1}%"><i></i><span lang="ar">${NU[i+1]}</span></button>`).join('')}</div><button data-x="cls">Отойти</button></div>`)};
function board(W,on){const v=X.V,k=document.createElement('canvas');k.width=816;k.height=600;const x=k.getContext('2d');x.fillStyle='#0b1b34';x.fillRect(0,0,816,600);if(on){x.strokeStyle='#7fd8c0';x.lineWidth=5;x.beginPath();seq(v).forEach((n,i)=>{const p=v.sp[n-1];x[i?'lineTo':'moveTo'](p[0]*8.16,p[1]*5.45)});x.stroke()}x.textAlign='center';x.direction='rtl';v.sp.forEach((p,i)=>{const a=p[0]*8.16,b=p[1]*5.45;x.fillStyle='#eaf6ff';x.beginPath();for(let q=0;q<10;q++){const r=q%2?5:13,t=q*Math.PI/5-Math.PI/2;x.lineTo(a+Math.cos(t)*r,b+Math.sin(t)*r)}x.fill();x.font=`600 40px ${fam}`;x.fillText(NU[i+1],a,b+48)});W.canv(W.O.star,k,0xffffff)}
const DYN={note1:'stm',mapp:'map',star:'str',crL:'crt',note2:'crt',boxL:'box',keyG:'box',door:'door'};for(let i=1;i<9;i++)DYN['it'+i]='rug';
return{id:'room13',rv:4,t:'Лагерь',ar:'الْمُخَيَّمُ',pic:'esc13',first:{st:[1,3],go:[['n',2],['e',3]],pic:[[0,0,1],[3,0,1],[4,2,0],[0,1,0],[2,4,0]],mi:[6,2,5,1,8],ev:1,up:1,sp:[[14,14],[50,10],[84,18],[30,36],[68,38],[13,56],[48,60],[86,62],[30,84],[70,86]]},
plan(r){const R=n=>Math.floor(r()*n);let st,go,ok;do{st=[R(5),R(5)];const ax=r()<.5?['ns','ew']:['ew','ns'],n=2+R(2);go=[];for(let i=0;i<n;i++)go.push([ax[i%2][R(2)],1+R(3)]);let[x,y]=st;ok=1;for(const[d,k]of go){x+=DI[d][2]*k;y+=DI[d][3]*k;if(x<0||y<0||x>4||y>4)ok=0}if(x===st[0]&&y===st[1])ok=0}while(!ok);
  const cs=[];for(let i=0;i<25;i++)cs.push([i%5,i/5|0]);const pic=pickN(r,cs.filter(q=>q[0]!==st[0]||q[1]!==st[1]),7).map(q=>[...q,R(2)]),G=[[14,14],[50,10],[84,18],[30,36],[68,38],[13,56],[48,60],[86,62],[30,84],[70,86]],sp=mix(r,G).map(q=>[q[0]+R(5)-2,q[1]+R(5)-2]);return{st,go,pic,mi:pickN(r,[1,2,3,4,5,6,7,8],5),ev:R(2),up:R(2),sp}},
HOME:[[2.3,-2.1,1.65],[-1.0,1.3,.8]],exit:[2.39,-2.9],
Z:{stm:[[.95,-1.95,1.35],[1.02,-.98,.2]],map:[[1.62,.35,1.55],[2.65,.35,.78]],str:[[.75,.72,1.45],[.75,2.4,1.26]],crt:[[1.2,.95,1.35],[1.98,1.62,.18]],box:[[-1.0,.72,1.25],[-2.0,1.58,.28]],rug:[[-.95,-.55,1.75],[-.95,-1.98,.05]],door:[[2.35,-1.45,1.45],[2.39,-2.9,.95]]},
PR:[['tent',[-3.4,-1.0,.1,3.0,0,1.95],'box'],['fire',[-.37,.67,-.62,.42,0,.6],null],['table',[2.25,2.95,-.3,1.0,0,.76],'map'],['comp',[2.46,2.68,-.16,0,.76,.88],'map'],['olamp',[2.74,2.9,.75,.91,.76,1.03],'map'],['stool',[.99,1.63,.1,.75,0,.4],null],['stump',[.66,1.36,-1.3,-.66,0,.18],'stm'],['rug',[-2,.1,-2.47,-1.43,0,.012],'rug'],['crate',[1.74,2.23,1.4,1.85,0,.2],'crt'],['tbox',[-2.39,-1.66,1.2,2.02,0,.29],'box'],['board',[.19,1.31,2.27,2.42,.8,1.68],'str'],['rock',[2.3,3.1,1.9,2.71,0,.64],null],['rock',[-3.35,-2.59,-1.61,-1.02,0,.34],null],['sky',[-12,12,11,12.5,3.5,12],null]],
DYN,deep:/^tent|table|board|fire/,alias:{star:'board'},soft:[],locks:/^(crL|boxL)/,sideX:/^x/,
NAME:{tent:['خَيْمَة','палатка'],fire:['نَار','огонь'],table:['طَاوِلَة','стол'],comp:['بُوصَلَة','компас'],olamp:['مِصْبَاح','лампа'],stool:['كُرْسِيّ','табурет'],stump:['شَجَرَة','дерево'],rug:['سَجَّادَة','ковёр'],crate:['صُنْدُوق','ящик'],crL:['صُنْدُوق','ящик'],tbox:['صُنْدُوق','ящик'],boxL:['صُنْدُوق','ящик'],board:['نُجُوم','звёзды'],rock:['حَجَر','камень'],sky:['سَمَاء','небо'],mapp:['خَرِيطَة','карта'],note1:['وَرَقَة','лист бумаги'],note2:['وَرَقَة','лист бумаги'],keyG:['مِفْتَاح','ключ'],door:['بَوَّابَة','ворота'],...Object.fromEntries(IT.slice(1).map((x,i)=>['it'+(i+1),x]))},
order:['n1','mp','n2','mm','sr','kg','ex'],NEED:{mp:['n1'],n2:['mp'],mm:['n2'],sr:['mm'],kg:['sr'],ex:['kg']},gates:['mp','mm','sr','kg'],
task(s){const q=ph(X.V);return({mp:q.n1,n2:['اِقْرَأِ الْوَرَقَةَ فِي الصُّنْدُوقِ','Прочитай листок в ящике'],mm:q.n2,sr:q.sr,kg:['خُذِ الْمِفْتَاحَ مِنَ الْخَيْمَةِ','Возьми ключ в палатке'],ex:['اِفْتَحِ الْبَوَّابَةَ','Открой ворота']})[s]},
idle:'Осмотри лагерь. Записка на пне',idle2:()=>'',
trg:s=>({n1:'note1',mp:'mapp',n2:'note2',mm:'it'+(slot.length?1:4),sr:'star',kg:'keyG',ex:'door'})[s],hz:s=>({n1:'stm',mp:'map',n2:'crt',mm:'rug',sr:'str',kg:'box'})[s],
how(s){const v=X.V,[x,y]=cell(v);return({n1:'Подойди к пню у костра и нажми на записку.',mp:`Нажми на карту на столе. Нужна клетка: столбец ${x+1} слева, ряд ${y+1} сверху.`,n2:'Подойди к ящику у камня и нажми на листок.',mm:'Нажми на вещи на ковре. Запомни их, потом выбери слово той вещи, которая пропала.',sr:`Нажми на карту звёзд. Порядок: ${seq(v).map(n=>X.AN(n)).join('، ')} (${seq(v).join(', ')}).`,kg:'Зайди в палатку и возьми золотой ключ из ящика.'})[s]},
MSG:{mp:'место на карте найдено',n2:'листок прочитан',mm:'память проверена',sr:'звёзды соединены'},pads:{mp:'map',sr:'sky',mm:'mem'},
inv:()=>[X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],vis:n=>n==='keyG'?X.F.has('sr'):n==='note2'?X.F.has('mp'):true,
init(){pk=null;rd=0;mi=0;op=[];busy=0;slot=[];ln=[]},
place(W){const O=W.O,v=X.V,q=ph(v);W.sign(O.note1,q.n1[0],{w:560,h:426,fs:54});W.sign(O.note2,q.n2[0],{w:560,h:396,fs:52});W.canv(O.mapp,mapCv(v),0xe8e8e8);board(W);O.note2.visible=O.keyG.visible=false;O.keyG.position.copy(W.v([-1.99,1.56,.335]));O.keyG.rotation.set(0,.9,0);O.keyG.scale.setScalar(2.6)},
apply(W,f,ms,mv){const O=W.O,J=W.J;
  if(f==='mp'){O.note2.visible=true;mv(O.crL,k=>{O.crL.quaternion.setFromEuler(J.crL.r);O.crL.rotateOnWorldAxis(new THREE.Vector3(Math.cos(-.66),0,Math.sin(-.66)*-1),-1.75*k)})}
  if(f==='mm')stop(W);
  if(f==='sr'){board(W,1);O.keyG.visible=true;mv(O.boxL,k=>{O.boxL.quaternion.setFromEuler(J.boxL.r);O.boxL.rotateOnWorldAxis(new THREE.Vector3(Math.cos(.907),0,-Math.sin(.907)),-1.7*k)})}
  if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F;
  if(n==='mapp'){if(!F.has('n1')){X.toast('Карта. Сначала прочитай записку на пне','خَرِيطَة');return true}if(F.has('mp')){X.label('mapp');return true}map();return true}
  if(n==='note2'||((n==='crL'||n==='crate')&&F.has('mp'))){X.read('n2');X.flag('n2');return true}
  if(n==='crL'||n==='crate'){X.shut2('crL');return true}
  if((n==='boxL'||n==='tbox')&&!F.has('sr')){X.shut2('boxL');return true}
  if((n==='boxL'||n==='tbox')&&!F.has('kg')){X.flag('kg');c().buzz([12,30,18]);X.toast('Золотой ключ у тебя','مِفْتَاح');return true}
  if((/^it/.test(n)||n==='rug')&&F.has('n2')&&!F.has('mm')){round();return true}
  if(n==='board'){if(!F.has('mm')){X.toast('Карта звёзд. Она понадобится позже','نُجُوم');return true}if(F.has('sr')){X.label('board');return true}sky();return true}},
use(){},act(f,d){const v=X.V;
  if(f==='mo'){if(!pk){X.toast('Сначала отметь место на карте');return}const q=cell(v);if(q[0]===pk[0]&&q[1]===pk[1]){X.shut();c().buzz([15,40,30]);X.flag('mp');X.toast('Место верное. Ящик у камня открыт','صَحِيح')}else{pk=null;c().buzz(60);dm();X.toast('Не там. Посчитай шаги ещё раз','لَا')}}
  if(f==='mx'){X.shut();stop(X.W)}
  if(f==='mk'&&busy===1){const i=+d.v;busy=0;X.shut();stop(X.W);if(i===mi){op=[];rd++;c().buzz([15,40,30]);if(rd>=3){X.flag('mm');X.toast('Отлично! Теперь карта звёзд','نُجُوم')}else{X.toast(`Верно. Ещё ${3-rd}`,IT[mi][0]);setTimeout(()=>{if(X.zone==='rug'&&!X.note&&!X.F.has('mm'))round()},1500)}}else{c().buzz(60);X.toast('Пропало: '+IT[mi][1],IT[mi][0]);op=[];op.bad=mi;rd=Math.max(0,rd-1)}}
  if(f==='st'){const n=+d.v,S=seq(v);if(ln.includes(n))return;if(S[ln.length]===n){ln.push(n);c().buzz(10);if(X.P.o.au)c().say(NU[n]);if(ln.length===S.length){sky();setTimeout(()=>{if(X.note!=='sky')return;X.shut();c().buzz([15,40,30]);X.flag('sr');X.toast('Ящик в палатке открыт','خَيْمَة')},700);return}sky()}else{ln=[];c().buzz(60);sky();X.toast('Не по порядку. Начни сначала',NU[n])}}},
words(){const v=X.V;return[['مُخَيَّم','лагерь'],['خَيْمَة','палатка'],['خَرِيطَة','карта'],['شَمَال','север'],['جَنُوب','юг'],['شَرْق','восток'],['غَرْب','запад'],['خُطْوَة','шаг'],...v.mi.slice(0,3).map(i=>IT[i]),['نُجُوم','звёзды'],...seq(v).slice(0,3).map(n=>[NU[n],['','один','два','три','четыре','пять','шесть','семь','восемь','девять','десять'][n]])]},
T:{ph,cell,seq,IT,NU,rd:()=>rd,mi:()=>mi}}});

/* ========== 14. Рынок: обмен, доли, торг ========== */
window.EscRooms.push(X=>{const c=()=>X.c,$=X.$;
/* [вин. падеж, им., русский вин., русский им.] */
const GD={bk:['كِتَابًا','كِتَاب','книгу','книга'],jg:['إِبْرِيقًا','إِبْرِيق','кувшин','кувшин'],bn:['مَوْزًا','مَوْز','бананы','бананы'],cl:['قُمَاشًا','قُمَاش','ткань','ткань']},SG={E:'jg',W:'bn',S:'cl'},OBJ={bk:'gd0',jg:'gd1',bn:'gd2',cl:'gd3'},ZS={E:'est',W:'wst',S:'sth'};
const SP=[,['كَمُّون','الْكَمُّونِ','кумин','кумина'],['زَعْفَرَان','الزَّعْفَرَانِ','шафран','шафрана'],['فُلْفُل','الْفُلْفُلِ','перец','перца'],['نَعْنَاع','النَّعْنَاعِ','мята','мяты']];
const FR=[,['رُبْع','четверть'],['نِصْف','половина'],['ثَلَاثَةُ أَرْبَاعٍ','три четверти']],FA=[,'رُبْعٌ مِنَ ','نِصْفٌ مِنَ ','ثَلَاثَةُ أَرْبَاعٍ مِنَ '];
const DN=[,,,,,'خَمْسَة','سِتَّة','سَبْعَة','ثَمَانِيَة','تِسْعَة','عَشَرَة'],DM=n=>DN[n].replace(/ة$/,'ةِ')+' دَرَاهِمَ',DU=n=>DN[n].replace(/ة$/,'ةُ')+' دَرَاهِمَ',BP={20:['عِشْرِينَ','двадцать'],30:['ثَلَاثِينَ','тридцать'],40:['أَرْبَعِينَ','сорок']},RN=[,,,,,'пять','шесть','семь','восемь','девять','десять'];
/* Кто что просит: первый хочет книгу, каждый следующий товар прежнего, пряности ждут товар последнего. */
const want=(v,s)=>{const i=v.ch.indexOf(s);return i?SG[v.ch[i-1]]:'bk'},last=v=>SG[v.ch[2]];
const ph=v=>({n1:[`عِنْدَكَ كِتَابٌ. تَبَادَلْ مَعَ الْبَائِعِينَ`,'У тебя есть книга. Меняйся с продавцами'],
  E:[`أُرِيدُ ${GD[want(v,'E')][0]} وَأُعْطِيكَ إِبْرِيقًا`,`Хочу ${GD[want(v,'E')][2]}, дам кувшин`],W:[`أُرِيدُ ${GD[want(v,'W')][0]} وَأُعْطِيكَ مَوْزًا`,`Хочу ${GD[want(v,'W')][2]}, дам бананы`],S:[`أُرِيدُ ${GD[want(v,'S')][0]} وَأُعْطِيكَ قُمَاشًا`,`Хочу ${GD[want(v,'S')][2]}, дам ткань`],
  N:[`أُرِيدُ ${GD[last(v)][0]}، ثُمَّ نَعْمَلُ مَعًا`,`Хочу ${GD[last(v)][2]}, потом поработаем вместе`],
  mx:[`اِخْلِطْ: ${v.mx.map(([s,n])=>FA[n]+SP[s][1]).join('، وَ')}`,`Смешай: ${v.mx.map(([s,n])=>FR[n][1]+' '+SP[s][3]).join(', ')}`],
  bg:['اِشْتَرِ الصُّنْدُوقَ','Купи сундук']});
let tr_=[],bs=0,er='';
const need=v=>{const L=[];for(const[s,n]of v.mx)for(let i=0;i<n;i++)L.push(s);return L.sort().join('')};
const show=W=>{for(let q=1;q<5;q++)for(let s=1;s<5;s++)W.O['ml'+q+s].visible=tr_[q-1]===s;W.dirty=2};
const have=()=>{const F=X.F,v=X.V;return!F.has('b0')?null:!F.has('t1')?'bk':!F.has('t2')?SG[v.ch[0]]:!F.has('t3')?SG[v.ch[1]]:!F.has('t4')?SG[v.ch[2]]:null};
const nextS=()=>{const F=X.F,v=X.V;return!F.has('t1')?v.ch[0]:!F.has('t2')?v.ch[1]:!F.has('t3')?v.ch[2]:'N'};
/* ---- торг ---- */
const dlg=()=>{const v=X.V,p=BP[v.pr];return[{s:['أَهْلًا وَسَهْلًا!','Добро пожаловать!'],o:[['بِكَمْ هٰذَا الصُّنْدُوقُ؟','Сколько стоит этот сундук?',1],['أَيْنَ الْمَحَطَّةُ؟','Где вокзал?'],['مَا اسْمُكَ؟','Как тебя зовут?']],n:['هٰذَا سُوقٌ','Это рынок']},{s:[`بِ${p[0]} دِرْهَمًا`,`${cap(p[1])} дирхамов`],o:[['هٰذَا غَالٍ جِدًّا','Это очень дорого',1],['هٰذَا رَخِيصٌ','Это дёшево'],['هٰذَا بَعِيدٌ','Это далеко']],n:[`مَعَكَ ${DU(v.my)} فَقَطْ`,`У тебя только ${v.my}`]},{s:['كَمْ تَدْفَعُ؟','Сколько заплатишь?'],o:v.of.map(n=>[`أَدْفَعُ ${DM(n).replace(/ةِ /,'ةَ ')}`,`Заплачу ${RN[n]} дирхамов`,n===v.my?1:0,n]),n:0}]};
function deal(){X.note='dlg';const v=X.V,q=dlg()[bs],o=v.or.map(i=>q.o[i]).filter(Boolean);X.panel(`<div class="ntc bgn"><p class="mey">${X.P.o.tr?'В кошельке':''} <b lang="ar">${DU(v.my)}</b></p><p lang="ar">${er||q.s[0]}</p><p class="tlt" ${X.P.o.tr&&!er?'':'hidden'}>${q.s[1]}</p><div class="ans">${o.map(x=>`<button data-x="bo" data-v="${q.o.indexOf(x)}" lang="ar">${x[0]}</button>`).join('')}</div><button data-x="cls">Отойти</button></div>`)}
const DYN={note1:'ctr',gd0:'ctr',gd1:'est',gd2:'wst',gd3:'sth',sgN:'nth',sgE:'est',sgW:'wst',sgS:'sth',sgC:'chs',chL:'chs',keyG:'chs',purse:'nth',door:'door'};for(let i=1;i<5;i++)DYN['sp'+i]=DYN['sl'+i]='nth';for(let q=1;q<5;q++)for(let s=1;s<5;s++)DYN['ml'+q+s]='nth';
const alias={sgC:'chest'};for(let i=1;i<5;i++)alias['sl'+i]='sp'+i;for(let q=1;q<5;q++)for(let s=1;s<5;s++)alias['ml'+q+s]='tray';
const stall=n=>({sgE:'E',est:'E',gd1:'E',sgW:'W',wst:'W',gd2:'W',sgS:'S',sth:'S',gd3:'S',sgN:'N',nst:'N'})[n];
return{id:'room14',rv:4,t:'Рынок',ar:'السُّوقُ',pic:'esc14',first:{ch:['S','E','W'],mx:[[1,2],[2,1],[4,1]],my:8,pr:20,of:[8,10,5],or:[1,0,2]},
plan(r){const R=n=>Math.floor(r()*n),ch=mix(r,['E','W','S']),t=[[2,1,1],[3,1],[2,2],[2,1,1]][R(4)],s=pickN(r,[1,2,3,4],t.length),my=5+R(6),o=pickN(r,[5,6,7,8,9,10].filter(n=>n!==my),2);return{ch,mx:s.map((x,i)=>[x,t[i]]),my,pr:[20,30,40][R(3)],of:[my,...o],or:mix(r,[0,1,2])}},
HOME:[[2.3,-1.95,1.65],[-1.2,1.4,1.0]],exit:[2.39,-2.8],
Z:{ctr:[[-.15,-1.05,1.5],[-.15,-.05,.63]],nth:[[-.5,.75,1.6],[-.5,2.35,1.05]],est:[[1.45,.95,1.55],[3.05,.95,1.18]],wst:[[-1.35,.1,1.55],[-3.0,.1,1.15]],sth:[[-.4,-.95,1.55],[-.4,-2.6,1.15]],chs:[[1.35,-1.02,1.5],[2.7,-1.02,.55]],door:[[2.35,-1.25,1.45],[2.39,-2.86,1.08]]},
PR:[['rtab',[-.58,.28,-.48,.38,0,.62],'ctr'],['nst',[-1.65,.6,2.0,2.7,0,.8],'nth'],['est',[2.5,3.25,.05,1.85,0,.8],'est'],['wst',[-3.25,-2.5,-.9,1.1,0,.8],'wst'],['sth',[-1.5,.6,-2.75,-2.1,0,.8],'sth'],['tray',[.16,.58,2.07,2.49,.8,.86],'nth'],['fruit',[-2.97,-2.5,-.78,.65,.72,.92],'wst'],['brs',[2.63,3.0,.2,1.15,.8,1.22],'est'],['chest',[2.36,2.8,-1.4,-.64,0,.5],'chs'],['vase',[-3.14,-2.76,2.21,2.59,0,.66],null],['bags',[-3.17,-2.6,-2.62,-1.3,0,.58],null],['lamp',[-.93,-.68,-1.22,-.97,1.93,2.41],null],['lamp',[.67,.92,.78,1.03,1.93,2.41],null],['sky',[-12,12,11,12.5,5,12],null]],
DYN,deep:/^(nst|est|wst|sth|rtab|chest)/,alias,soft:['bk','jg','bn','cl'],locks:/^chL/,sideX:/^(sgE|sgW)/,
NAME:{rtab:['طَاوِلَة','столик'],nst:['تَوَابِل','пряности'],est:['نُحَاس','медь'],wst:['فَاكِهَة','фрукты'],sth:['قُمَاش','ткань'],tray:['طَبَق','блюдо'],fruit:['فَاكِهَة','фрукты'],brs:['نُحَاس','медь'],chest:['صُنْدُوق','сундук'],chL:['صُنْدُوق','сундук'],vase:['زُهْرِيَّة','ваза'],bags:['كِيس','мешок'],lamp:['مِصْبَاح','фонарь'],sky:['سَمَاء','небо'],gd0:['كِتَاب','книга'],gd1:['إِبْرِيق','кувшин'],gd2:['مَوْز','бананы'],gd3:['قُمَاش','ткань'],sgN:['تَوَابِل','пряности'],sgE:['نُحَاس','медь'],sgW:['فَاكِهَة','фрукты'],sgS:['قُمَاش','ткань'],purse:['مِحْفَظَة','кошелёк'],note1:['وَرَقَة','лист бумаги'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries([1,2,3,4].map(i=>['sp'+i,[SP[i][0],SP[i][2]]]))},
order:['n1','b0','t1','t2','t3','t4','mx','ps','bg','kg','ex'],NEED:{b0:['n1'],t1:['b0'],t2:['t1'],t3:['t2'],t4:['t3'],mx:['t4'],ps:['mx'],bg:['ps'],kg:['bg'],ex:['kg']},gates:['t2','t4','mx','bg','kg'],
task(s){const v=X.V,q=ph(v),h=have();return({b0:['خُذِ الْكِتَابَ','Возьми книгу'],mx:q.mx,ps:['خُذِ الْمِحْفَظَةَ','Возьми кошелёк'],bg:q.bg,kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]||(/^t\d/.test(s)?[`مَنْ يُرِيدُ ${GD[h||'bk'][0]}؟`,`Кто хочет ${GD[h||'bk'][2]}? Прочитай вывески`]:undefined)},
idle:'Осмотри рынок. Записка на столике',idle2:()=>'',
trg:s=>({n1:'note1',b0:'gd0',mx:tr_.length<4?'sp'+(X.V.mx.find(([q,n])=>tr_.filter(x=>x===q).length<n)||[1])[0]:'tray',ps:'purse',bg:'chL',kg:'keyG',ex:'door'})[s]||'sg'+nextS(),hz:s=>({n1:'ctr',b0:'ctr',mx:'nth',ps:'nth',bg:'chs',kg:'chs'})[s]||{...ZS,N:'nth'}[nextS()],
how(s){const v=X.V;return({n1:'Подойди к столику и нажми на записку.',b0:'Нажми на книгу на столике.',mx:`Нажимай на пряности: ${v.mx.map(([q,n])=>`${SP[q][2]} ${n} раз${n>1?'а':''}`).join(', ')}. Чтобы убрать, нажми на блюдо.`,ps:'Нажми на кошелёк на прилавке с пряностями.',bg:`Нажми на кошелёк внизу экрана, потом на сундук. Спроси цену, скажи, что дорого, и предложи ${v.my}.`,kg:'Возьми золотой ключ из сундука.'})[s]||`Нажми на вещь внизу экрана, потом на прилавок: ${{E:'медь',W:'фрукты',S:'ткани',N:'пряности'}[nextS()]}.`},
MSG:{b0:'книга взята',t1:'первый обмен готов',t2:'второй обмен готов',t3:'третий обмен готов',t4:'продавец пряностей ждёт',mx:'пряности смешаны',ps:'кошелёк взят',bg:'сундук куплен'},pads:{bg:'dlg'},
inv(){const h=have();return[h,X.F.has('ps')&&!X.F.has('bg')&&'ps',X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean)},
IT:{bk:['كِتَاب','книга','book','Кому нужна книга? Нажми на его прилавок'],jg:['إِبْرِيق','кувшин','jug','Кому нужен кувшин? Нажми на его прилавок'],bn:['مَوْز','бананы','ban','Кому нужны бананы? Нажми на его прилавок'],cl:['قُمَاش','ткань','roll','Кому нужна ткань? Нажми на его прилавок'],ps:['مِحْفَظَة','кошелёк','purse','Теперь нажми на сундук'],kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],vis:n=>n==='keyG'?X.F.has('bg'):n==='purse'?X.F.has('mx'):true,
init(){tr_=[];bs=0;er=''},
place(W){const O=W.O,v=X.V,q=ph(v);W.sign(O.note1,q.n1[0],{w:560,h:426,fs:56});W.sign(O.sgN,q.N[0],{...GR,w:1040,h:272,fs:92});for(const s of'EWS')W.sign(O['sg'+s],q[s][0],{...GR,w:880,h:272,fs:92});W.sign(O.sgC,'هٰذَا الصُّنْدُوقُ لِلْبَيْعِ',{...GR,w:620,h:260,fs:78});for(let i=1;i<5;i++)W.sign(O['sl'+i],SP[i][0],{w:324,h:120,fs:76,nb:1,c:0xe8e8e8});show(W);O.purse.visible=O.keyG.visible=false;O.purse.position.copy(W.v([.09,2.13,.80]));O.purse.scale.setScalar(1.25);O.keyG.position.copy(W.v([2.52,-1.02,.40]));O.keyG.rotation.set(0,Math.PI/2,0);O.keyG.scale.setScalar(2.6)},
apply(W,f,ms,mv){const O=W.O,v=X.V,J=W.J;if(f==='b0')W.take(O.gd0,ms);const i=['t1','t2','t3'].indexOf(f);if(i>=0)W.take(O[OBJ[SG[v.ch[i]]]],ms);
  if(f==='t4')W.sign(O.sgN,ph(v).mx[0],{...GR,w:1040,h:272,fs:84});
  if(f==='mx'){const L=need(v).split('').map(Number);tr_=L;show(W);O.purse.visible=true}if(f==='ps')W.take(O.purse,ms);
  if(f==='bg'){O.keyG.visible=true;mv(O.chL,k=>{O.chL.rotation.z=J.chL.r.z-1.35*k})}if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V,W=X.W;
  if(n==='gd0'){if(!F.has('n1')){X.label(n);return true}X.flag('b0');c().buzz(12);X.toast('Книга у тебя','كِتَاب');return true}
  if(/^sp\d/.test(n)&&F.has('t4')&&!F.has('mx')){const s=+n[2];if(tr_.length>3){X.toast('Блюдо полное. Нажми на него, чтобы убрать','طَبَق');return true}tr_.push(s);show(W);c().buzz(10);X.toast(X.P.o.tr?FR[1][1]+' '+SP[s][3]:'','رُبْع '+SP[s][0]);if(X.P.o.au)c().say(SP[s][0]);
    if(tr_.length===4)setTimeout(()=>{if(X.W!==W||tr_.length<4||X.F.has('mx'))return;if([...tr_].sort().join('')===need(v)){c().buzz([15,40,30]);X.flag('mx');X.toast('Смесь готова. Вот плата за работу','مِحْفَظَة')}else{c().buzz(60);tr_=[];show(W);X.toast('Доли другие. Прочитай вывеску ещё раз','لَا')}},650);return true}
  if(n==='tray'&&F.has('t4')&&!F.has('mx')&&tr_.length){tr_.pop();show(W);c().buzz(8);return true}
  if(n==='purse'){X.flag('ps');c().buzz(12);X.toast(`В кошельке ${v.my} дирхамов`,DU(v.my));if(X.P.o.au)c().say(DU(v.my));return true}
  const s=stall(n);if(s){const q=s==='N'&&F.has('t4')&&!F.has('mx')?ph(v).mx:F.has('mx')&&s==='N'?null:ph(v)[s];if(!q){X.label(n);return true}X.toast(X.P.o.tr?q[1]:'',q[0]);if(X.P.o.au)c().say(q[0]);return true}
  if(n==='chL'||n==='chest'){if(F.has('kg')){X.label('chest');return true}if(F.has('bg')){X.flag('kg');c().buzz([12,30,18]);X.toast('Золотой ключ у тебя','مِفْتَاح');return true}X.toast(F.has('ps')?'Сундук продаётся. Нажми на кошелёк внизу экрана, потом сюда':'Сундук продаётся, а денег пока нет','صُنْدُوق');return true}},
use(n,k){const v=X.V,s=stall(n)||(/^(fruit)$/.test(n)?'W':n==='brs'?'E':/^sp|tray/.test(n)?'N':0);
  if(k==='ps'){if(n==='chL'||n==='chest'){X.sel=null;bs=0;er='';deal();if(X.P.o.au)c().say(dlg()[0].s[0]);return true}return false}
  if(k in GD&&s){const w=s===nextS();if(w){X.sel=null;c().buzz([20,40,20]);const f=!X.F.has('t1')?'t1':!X.F.has('t2')?'t2':!X.F.has('t3')?'t3':'t4';X.flag(f);if(f==='t4')X.toast('Спасибо! Теперь смешай пряности: рецепт на вывеске','شُكْرًا');else{const g=GD[SG[s]];X.toast('У тебя '+g[3],g[1])}return true}
    X.shake(s==='N'?'sgN':'sg'+s);const q=ph(v)[s];X.toast(X.P.o.tr?q[1]:'Ему нужно другое',q[0]);if(X.P.o.au)c().say(q[0]);return true}},
act(f,d){if(f!=='bo'||X.note!=='dlg')return;const v=X.V,q=dlg()[bs],o=q.o[+d.v];if(X.P.o.au)c().say(o[0]);if(o[2]){c().buzz(12);er='';bs++;if(bs>2){bs=0;X.shut();c().buzz([15,40,30]);X.flag('bg');X.toast('Договорились! Сундук твой','مُوَافِق');return}deal();return}
  c().buzz(50);const n=o[3],t=n?(n>v.my?[`مَعَكَ ${DU(v.my)} فَقَطْ`,`У тебя только ${v.my}`]:['هٰذَا قَلِيلٌ','Этого мало']):q.n;er=t[0];deal();X.toast(X.P.o.tr?t[1]:'',t[0])},
words(){const v=X.V;return[['سُوق','рынок'],['بَائِع','продавец'],...v.ch.map(s=>[GD[SG[s]][1],GD[SG[s]][3]]),...v.mx.map(([s])=>[SP[s][0],SP[s][2]]),...[...new Set(v.mx.map(x=>x[1]))].filter(n=>n<3).map(n=>FR[n]),['دِرْهَم','дирхам'],['غَالٍ','дорогой'],['رَخِيص','дешёвый'],[DN[v.my],RN[v.my]]]},
T:{ph,want,need,SP,GD,SG,DN,tr:()=>tr_,dlg}}});

/* ========== 15. Дворец: свет и зеркала, путь по буквам, семья ========== */
window.EscRooms.push(X=>{const c=()=>X.c,$=X.$;
const OP=[['كَبِير','صَغِير','большой','маленький'],['طَوِيل','قَصِير','длинный','короткий'],['جَدِيد','قَدِيم','новый','старый'],['قَرِيب','بَعِيد','близкий','далёкий'],['سَرِيع','بَطِيء','быстрый','медленный'],['حَارّ','بَارِد','горячий','холодный'],['جَمِيل','قَبِيح','красивый','некрасивый'],['غَنِيّ','فَقِير','богатый','бедный'],['قَوِيّ','ضَعِيف','сильный','слабый'],['سَهْل','صَعْب','лёгкий','трудный'],['نَظِيف','وَسِخ','чистый','грязный'],['ثَقِيل','خَفِيف','тяжёлый','лёгкий по весу']];
const WD=[['مِفْتَاح','ключ','مفتاح','بِمَ نَفْتَحُ الْبَابَ؟','Чем открываем дверь?'],['مَدْرَسَة','школа','مدرسة','أَيْنَ نَدْرُسُ؟','Где мы учимся?'],['حَدِيقَة','сад','حديقة','أَيْنَ الْأَشْجَارُ وَالزُّهُورُ؟','Где деревья и цветы?'],['مَطْبَخ','кухня','مطبخ','أَيْنَ نَطْبُخُ الطَّعَامَ؟','Где готовим еду?'],['مَكْتَبَة','библиотека','مكتبة','أَيْنَ نَقْرَأُ الْكُتُبَ؟','Где читаем книги?'],['مَسْجِد','мечеть','مسجد','أَيْنَ نُصَلِّي؟','Где молимся?'],['مَلْعَب','площадка для игр','ملعب','أَيْنَ نَلْعَبُ؟','Где играем?'],['مَطَار','аэропорт','مطار','أَيْنَ تَنْزِلُ الطَّائِرَةُ؟','Где садится самолёт?'],['حَقِيبَة','сумка','حقيبة','مَاذَا نَحْمِلُ فِي السَّفَرِ؟','Что берём в дорогу?'],['مُسْتَشْفًى','больница','مستشفى','أَيْنَ يَعْمَلُ الطَّبِيبُ؟','Где работает врач?']];
/* [им., род., русский им., русский род.] Слева мужские имена, справа женские. */
const NM=[['أَحْمَدُ','أَحْمَدَ','Ахмад','Ахмада'],['خَالِدٌ','خَالِدٍ','Халид','Халида'],['عُمَرُ','عُمَرَ','Умар','Умара'],['يُوسُفُ','يُوسُفَ','Юсуф','Юсуфа'],['سَعِيدٌ','سَعِيدٍ','Саид','Саида'],['حَسَنٌ','حَسَنٍ','Хасан','Хасана']],NF=[['مَرْيَمُ','مَرْيَمَ','Марьям','Марьям'],['فَاطِمَةُ','فَاطِمَةَ','Фатима','Фатимы'],['زَيْنَبُ','زَيْنَبَ','Зайнаб','Зайнаб'],['لَيْلَى','لَيْلَى','Лейла','Лейлы']];
/* Места: 0 дед, 1 и 2 его сыновья, 3 дочь, 4 и 5 дети первого, 6 сын второго. */
const FEM=[3,5],MAL=[0,1,2,4,6];
const RL=[['وَالِدُ','отец',[[0,1],[0,2],[0,3],[1,4],[1,5],[2,6]]],['ابْنُ','сын',[[1,0],[2,0],[4,1],[6,2]]],['بِنْتُ','дочь',[[3,0],[5,1]]],['أَخُو','брат',[[1,2],[2,1],[1,3],[2,3],[4,5]]],['أُخْتُ','сестра',[[3,1],[3,2],[5,4]]],['جَدُّ','дедушка',[[0,4],[0,5],[0,6]]],['عَمُّ','дядя',[[2,4],[2,5],[1,6]]],['عَمَّةُ','тётя',[[3,4],[3,5],[3,6]]]];
const ALL=RL.flatMap((x,r)=>x[2].map(([a,b])=>[r,a,b])),HAS=new Set(ALL.map(x=>x.join()));
const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(q=>[x,...q])),PM=perm(MAL),PF=perm(FEM);
/* Все расстановки имён. Имя обозначено местом, где оно стоит на самом деле. */
const WAYS=PM.flatMap(m=>PF.map(f=>{const o=[];MAL.forEach((p,i)=>o[p]=m[i]);FEM.forEach((p,i)=>o[p]=f[i]);return o}));
/* o[имя]=место */
const fits=cl=>WAYS.filter(o=>cl.every(([r,a,b])=>HAS.has([r,o[a],o[b]].join())));
const who=(v,p)=>(FEM.includes(p)?NF:NM)[v.nm[p]],say_=(v,[r,a,b])=>[`${who(v,a)[0]} ${RL[r][0]} ${who(v,b)[1]}`,`${who(v,a)[2]} ${RL[r][1]} ${who(v,b)[3]}`];
const ph=v=>({n1:['أَدِرِ الْمَرَايَا وَأَرْسِلِ الضَّوْءَ إِلَى الْعَكْسِ','Поворачивай зеркала и направь свет на противоположное слово']});
let mr=[0,0,0],rn=0,hit=-1,tm=0,pt_=[],tl={},hp=null;
/* 0 вдоль луча, 1 к стене, 2 поперёк, 3 в комнату */
const beam=m=>{for(let i=0;i<3;i++)if(m[i])return{i,to:m[i]===1?i:-1,k:m[i]};return{i:3,to:3,k:0}};
const MX=[-1.45,0,1.45],MY=1.72,MZ=1.39;
function ray(W,on=1){if(W.bm){for(const o of W.bm){o.geometry.dispose();o.material.dispose();W.sc.remove(o)}}W.bm=[];if(!on)return;const b=beam(mr),P=[[-2.78,MY]];if(b.i<3){P.push([MX[b.i],MY]);if(b.k===1)P.push([MX[b.i],2.88]);if(b.k===3)P.push([MX[b.i],-2.88])}else P.push([3.38,MY]);
  const T=THREE,mt=(o,s)=>new T.MeshBasicMaterial({color:0xfff4e0,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending,side:s||T.FrontSide,toneMapped:false});
  for(let i=1;i<P.length;i++){const a=W.v([...P[i-1],MZ]),z=W.v([...P[i],MZ]),L=a.distanceTo(z);for(const[r,o]of[[.012,.75],[.035,.16]]){const m=new T.Mesh(new T.CylinderGeometry(r,r,L,12,1,true),mt(o));m.position.copy(a).add(z).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),z.clone().sub(a).normalize());W.sc.add(m);W.bm.push(m)}}
  if(b.to>=0){const e=P[P.length-1];for(const[r,o]of[[.10,.55],[.24,.2]]){const m=new T.Mesh(new T.CircleGeometry(r,36),mt(o,T.DoubleSide));m.position.copy(W.v(b.to<3?[e[0],2.875,MZ]:[3.37,e[1],MZ]));if(b.to===3)m.rotation.y=-Math.PI/2;W.sc.add(m);W.bm.push(m)}}W.dirty=2}
const plq=(W,i,q)=>W.sign(W.O['pq'+(i+1)],OP[X.V.op[i]][1],{...GR,bg:q===2?'#1d8f74':q?'#145c8a':'#0f2f4a',w:620,h:240,fs:128});
const rid=(W,t)=>W.sign(W.O.rdl,t,{...GR,w:1300,h:170,fs:98,bg:'#0f4a42'});
const ask=v=>rn<3?`مَا عَكْسُ «${OP[v.op[v.tg[rn]]][0]}»؟`:'';
function check(){clearTimeout(tm);const W=X.W,v=X.V,b=beam(mr);for(let i=0;i<4;i++)plq(W,i,b.to===i?1:0);if(X.F.has('mr')||!X.F.has('n1')||b.to!==v.tg[rn])return;tm=setTimeout(()=>{if(X.W!==W||X.F.has('mr')||beam(mr).to!==v.tg[rn])return;plq(W,v.tg[rn],2);const o=OP[v.op[v.tg[rn]]];rn++;c().buzz([15,40,30]);if(X.P.o.au)c().say(o[1]);if(rn>2){X.flag('mr');X.toast('Свет помог. Теперь плиты с буквами','حُرُوف')}else{X.toast(`${cap(o[2])}, ${o[3]}. Ещё ${3-rn}`,o[1]);rid(W,ask(v))}X.hud()},650)}
/* ---- буквы на полу ---- */
const tile=(W,i,q)=>W.sign(W.O['ft'+(i+1)],X.V.lt[i],{w:256,h:256,fs:150,nb:1,bg:q===2?'#b3372c':q?'#0f7a66':'#efe8d8',fg:q?'#ffffff':'#17323a',c:0xe0e0e0});
const near=(a,b)=>Math.abs((a%4)-(b%4))+Math.abs((a/4|0)-(b/4|0))===1;
/* ---- семья ---- */
const PX=[[50,9],[22,43],[52,43],[84,43],[10,80],[36,80],[66,80]];
function lines(x,S,H){x.beginPath();const L=(a,b)=>{const p=PX[a],q=PX[b],m=(p[1]+q[1])/200*H;x.moveTo(p[0]/100*S,p[1]/100*H);x.lineTo(p[0]/100*S,m);x.lineTo(q[0]/100*S,m);x.lineTo(q[0]/100*S,q[1]/100*H)};for(const[a,b]of[[0,1],[0,2],[0,3],[1,4],[1,5],[2,6]])L(a,b);x.stroke()}
function tree(W,full){const v=X.V,k=document.createElement('canvas');k.width=1232;k.height=504;const x=k.getContext('2d');x.fillStyle='#0f3a34';x.fillRect(0,0,1232,504);x.strokeStyle='#cbb27a';x.lineWidth=5;x.save();x.translate(60,20);lines(x,1112,440);x.textAlign='center';x.textBaseline='middle';x.direction='rtl';PX.forEach((p,i)=>{const a=p[0]*11.12,b=p[1]*4.4+20;x.fillStyle=FEM.includes(i)?'#7a2f45':'#145c4e';x.beginPath();x.rect(a-88,b-40,176,80);x.fill();x.lineWidth=3;x.stroke();if(full){x.fillStyle='#f6efdd';x.font=`700 46px ${fam}`;x.fillText(who(v,i)[0].replace(/[ٌُ]$/,''),a,b-4)}});x.restore();W.canv(W.O.tre,k,0xffffff)}
function fam_(){X.note='fam';const v=X.V,ok=Object.keys(tl).length===7,us=Object.values(tl);X.panel(`<div class="ntc fmy"><div class="fmt"><canvas width="600" height="380"></canvas>${PX.map((p,i)=>`<button data-x="fs" data-v="${i}" class="${FEM.includes(i)?'f':'m'}${hp===i?' on':''}" style="left:${p[0]}%;top:${p[1]+6}%" lang="ar">${tl[i]!==undefined?who(v,tl[i])[0].replace(/[ٌُ]$/,''):'؟'}</button>`).join('')}</div><ul lang="ar">${v.cl.map(q=>`<li>${say_(v,q)[0]}${X.P.o.tr?`<small>${say_(v,q)[1]}</small>`:''}</li>`).join('')}</ul><div class="nms">${v.no.filter(p=>!us.includes(p)).map(p=>`<button data-x="fn" data-v="${p}" class="${FEM.includes(p)?'f':'m'}" lang="ar">${who(v,p)[0].replace(/[ٌُ]$/,'')}</button>`).join('')}</div><div class="row"><button data-x="cls">Отойти</button>${ok?'<button class="go" data-x="fo">Проверить</button>':''}</div></div>`);const x=$('.fmt canvas').getContext('2d');x.strokeStyle='#8a7a55';x.lineWidth=3;x.translate(0,22);lines(x,600,380)}
const DYN={note1:'lec',mi1:'mrs',mi2:'mrs',mi3:'mrs',pq1:'mrs',pq2:'mrs',pq3:'mrs',pq4:'pqe',rdl:'mrs',tre:'fam',chL:'chs',keyG:'chs',door:'door'};for(let i=1;i<17;i++)DYN['ft'+i]='flr';
return{id:'room15',rv:4,t:'Дворец',ar:'الْقَصْرُ',pic:'esc15',first:{op:[0,1,2,4],tg:[1,3,0],m0:[1,0,2],wd:0,pa:[2,1,5,6,10],lt:[..."حفمرستابدلحنيوكش"],nm:[3,0,1,0,4,2,2],cl:[[0,0,1],[3,2,1],[4,3,2],[1,4,1],[4,5,4],[1,6,2]],no:[4,1,6,3,0,5,2]},
plan(r){const R=n=>Math.floor(r()*n),op=pickN(r,OP.map((_,i)=>i),4),tg=pickN(r,[0,1,2,3],3);let m0;do m0=[R(4),R(4),R(4)];while(beam(m0).to===tg[0]);const wd=R(WD.length),w=[...WD[wd][2]];
  let pa;do{pa=[R(16)];while(pa.length<w.length){const n=[...Array(16).keys()].filter(q=>near(q,pa[pa.length-1])&&!pa.includes(q));if(!n.length)break;pa.push(n[R(n.length)])}}while(pa.length<w.length);const AB=[...'بتجحدرزسشصطعفقكلمنهوي'].filter(l=>l!==w[0]),lt=Array.from({length:16},()=>AB[R(AB.length)]);pa.forEach((q,i)=>lt[q]=w[i]);
  const m=pickN(r,[0,1,2,3,4,5],5),f=pickN(r,[0,1,2,3],2),nm=[];MAL.forEach((p,i)=>nm[p]=m[i]);FEM.forEach((p,i)=>nm[p]=f[i]);return{op,tg,m0,wd,pa,lt,nm,cl:this.clues(r),no:mix(r,[0,1,2,3,4,5,6])}},
/* Берём подсказки, пока расстановка не станет единственной, потом выбрасываем лишние. */
clues(r){let cl=[];for(const q of mix(r,ALL)){if(fits(cl).length===1)break;const n=[...cl,q];if(fits(n).length<fits(cl).length)cl=n}for(const q of[...cl]){const n=cl.filter(x=>x!==q);if(fits(n).length===1)cl=n}return cl},
HOME:[[2.5,-2.05,1.65],[-1.3,1.6,1.15]],exit:[2.39,-2.9],
Z:{lec:[[-.95,-.95,1.6],[-1.75,-1.75,.95]],mrs:[[0,-1.05,1.6],[0,2.7,1.75]],pqe:[[1.5,1.0,1.6],[3.38,1.72,1.75]],flr:[[-.10,-2.25,2.85],[-.10,-.62,.0]],fam:[[-1.75,-.15,1.55],[-3.35,-.15,1.52]],chs:[[1.62,-.55,1.5],[2.85,-.55,.42]],door:[[2.35,-1.35,1.45],[2.39,-2.95,1.08]]},
PR:[['lect',[-2.05,-1.45,-2.05,-1.45,0,.92],'lec'],['lampS',[-3.12,-2.75,1.55,1.89,0,1.5],null],['fram',[-3.4,-3.33,-1.1,.8,1.1,1.96],'fam'],['floorL',[-1.13,.93,-1.58,.48,0,.012],'flr'],['chest',[2.62,3.1,-.98,-.12,.1,.5],'chs'],['sofa',[-1.55,.75,-2.85,-2.27,0,.75],null],['chand',[-.49,.3,-.7,.11,2.62,3.76],null],['plant',[-3.23,-2.44,.56,1.18,0,.9],null],['vase',[2.73,3.17,.33,.77,0,.76],null],['vase',[2.73,3.17,-1.87,-1.43,0,.76],null],['win',[-3.45,-3.3,-1.75,-.65,2.05,3.45],null],['win',[-3.45,-3.3,.35,1.45,2.05,3.45],null],['col',[-2.8,-2.44,2.24,2.6,0,3.9],null],['col',[2.44,2.8,2.24,2.6,0,3.9],null]],
DYN,deep:/^(chest|lect|fram|floorL)/,alias:{},soft:[],locks:/^chL/,sideX:/^(tre|pq4)/,
NAME:{lect:['وَرَقَة','лист бумаги'],lampS:['مِصْبَاح','лампа'],fram:['عَائِلَة','семья'],tre:['عَائِلَة','семья'],floorL:['أَرْض','пол'],chest:['صُنْدُوق','сундук'],chL:['صُنْدُوق','сундук'],sofa:['أَرِيكَة','диван'],chand:['ثُرَيَّا','люстра'],plant:['نَبَات','растение'],vase:['زُهْرِيَّة','ваза'],win:['نَافِذَة','окно'],col:['عَمُود','колонна'],mi1:['مِرْآة','зеркало'],mi2:['مِرْآة','зеркало'],mi3:['مِرْآة','зеркало'],rdl:['سُؤَال','вопрос'],note1:['وَرَقَة','лист бумаги'],keyG:['مِفْتَاح','ключ'],door:['بَاب','дверь'],...Object.fromEntries([1,2,3,4].map(i=>['pq'+i,['كَلِمَة','слово']])),...Object.fromEntries(Array.from({length:16},(_,i)=>['ft'+(i+1),['حَرْف','буква']]))},
order:['n1','mr','fl','fm','kg','ex'],NEED:{mr:['n1'],fl:['mr'],fm:['fl'],kg:['fm'],ex:['kg']},gates:['mr','fl','fm','kg'],
task(s){const v=X.V;return({mr:[ask(v)||ph(v).n1[0],`Что противоположно слову «${OP[v.op[v.tg[Math.min(2,rn)]]][2]}»? Направь туда свет`],fl:[WD[v.wd][3],WD[v.wd][4]+' Пройди по буквам'],fm:['رَتِّبِ الْعَائِلَةَ','Расставь имена в семье'],kg:['خُذِ الْمِفْتَاحَ','Возьми ключ'],ex:['اِفْتَحِ الْبَابَ','Открой дверь']})[s]},
idle:'Осмотри дворец. Записка на подставке у окна',idle2:()=>'',
wm(){const t=X.V.tg[Math.min(2,rn)],b=mr.findIndex((m,i)=>i<t&&m);return b>=0?b:t<3?t:0},
trg(s){return({n1:'note1',mr:'mi'+(this.wm()+1),fl:'ft'+((pt_.length?X.V.pa[pt_.length]??X.V.pa[0]:X.V.pa[0])+1),fm:'tre',kg:'keyG',ex:'door'})[s]},hz:s=>({n1:'lec',mr:'mrs',fl:'flr',fm:'fam',kg:'chs'})[s],
how(s){const v=X.V,t=v.tg[Math.min(2,rn)],o=OP[v.op[t]];return({n1:'Подойди к подставке у окна и нажми на записку.',mr:`Нужно слово ${o[1]} (${o[3]}). Нажимай на зеркала, пока луч не попадёт под него.${t===3?' Оно на правой стене: зеркала поставь вдоль луча.':''}`,fl:`Нажимай на буквы по порядку: ${[...WD[v.wd][2]].join(' ')}. Соседние буквы стоят рядом.`,fm:`Нажми на доску и расставь имена. Наверху ${who(v,0)[2]}, под ним ${[1,2,3].map(p=>who(v,p)[2]).join(', ')}.`,kg:'Возьми золотой ключ из сундука.'})[s]},
MSG:{mr:'свет попал на все слова',fl:'слово на полу собрано',fm:'семья собрана'},pads:{fm:'fam'},
inv:()=>[X.F.has('kg')&&!X.F.has('ex')&&'kg'].filter(Boolean),IT:{kg:['مِفْتَاح','золотой ключ','key']},
note:k=>ph(X.V)[k],vis:n=>n==='keyG'?X.F.has('fm'):true,
init(){const v=X.V;mr=[...v.m0];rn=0;hit=-1;clearTimeout(tm);pt_=[];tl={};hp=null},
place(W){const O=W.O,v=X.V;W.sign(O.note1,ph(v).n1[0],{w:560,h:420,fs:54});for(let i=0;i<16;i++)tile(W,i,0);for(let i=0;i<3;i++)O['mi'+(i+1)].rotation.y=W.J['mi'+(i+1)].r.y+mr[i]*Math.PI/4;for(let i=0;i<4;i++)plq(W,i,beam(mr).to===i?1:0);rid(W,ask(v));tree(W,0);ray(W);O.keyG.visible=false;O.keyG.position.copy(W.v([2.78,-.55,.505]));O.keyG.rotation.set(0,Math.PI/2,0);O.keyG.scale.setScalar(2.6)},
apply(W,f,ms,mv){const O=W.O,v=X.V,J=W.J;if(f==='mr'){rn=3;ray(W,0);for(let i=0;i<4;i++)plq(W,i,v.tg.includes(i)?2:0);rid(W,WD[v.wd][3])}
  if(f==='fl'){for(let i=0;i<16;i++)tile(W,i,v.pa.includes(i)?1:0);rid(W,'مَنْ فِي الْعَائِلَةِ؟')}
  if(f==='fm'){tree(W,1);O.keyG.visible=true;mv(O.chL,k=>{O.chL.rotation.z=J.chL.r.z-1.35*k})}if(f==='kg')W.take(O.keyG,ms)},
touch(n){const F=X.F,v=X.V,W=X.W;
  if(/^mi/.test(n)){const i=+n[2]-1;if(F.has('mr')){X.label(n);return true}if(!F.has('n1')){X.toast('Зеркало поворачивается. Сначала прочитай записку','مِرْآة');return true}const o=W.O[n],a=o.rotation.y;mr[i]=(mr[i]+1)%4;const b=W.J[n].r.y+mr[i]*Math.PI/4+(mr[i]?0:Math.PI);clearTimeout(tm);ray(W,0);W.go(300,k=>{o.rotation.y=a+(b-a)*k},()=>{o.rotation.y=W.J[n].r.y+mr[i]*Math.PI/4;if(X.F.has('mr'))return;ray(W);check()});c().buzz(10);return true}
  if(/^pq/.test(n)){const o=OP[v.op[n[2]-1]];X.toast(X.P.o.tr?o[3]:'',o[1]);if(X.P.o.au)c().say(o[1]);return true}
  if(n==='rdl'){const q=this.task(F.has('mr')?(F.has('fl')?'fm':'fl'):'mr');X.toast(X.P.o.tr?q[1]:'',q[0]);if(X.P.o.au)c().say(q[0]);return true}
  if(/^ft/.test(n)){const i=+n.slice(2)-1;if(!F.has('mr')||F.has('fl')){X.toast('',v.lt[i]);return true}if(pt_.includes(i))return true;const w=WD[v.wd][2];if(pt_.length&&!near(i,pt_[pt_.length-1])){X.toast('Ступай только на соседнюю плиту','لَا');c().buzz(40);return true}
    pt_.push(i);if(v.lt[i]===w[pt_.length-1]){tile(W,i,1);c().buzz(10);if(pt_.length===w.length){c().buzz([15,40,30]);X.flag('fl');X.toast(X.P.o.tr?cap(WD[v.wd][1])+'. Теперь доска семьи':'Теперь доска семьи',WD[v.wd][0]);if(X.P.o.au)c().say(WD[v.wd][0])}}
    else{const L=pt_;pt_=[];for(const q of L)tile(W,q,2);c().buzz(60);X.toast('Не та буква. Начни слово сначала','لَا');setTimeout(()=>{if(X.W===W&&W.on&&!X.F.has('fl'))for(const q of L)if(!pt_.includes(q))tile(W,q,0)},700)}return true}
  if(n==='tre'||n==='fram'){if(!F.has('fl')){X.toast('Доска семьи. Имён пока нет','عَائِلَة');return true}if(F.has('fm')){X.label('tre');return true}fam_();return true}
  if(n==='chL'||n==='chest'){if(!F.has('fm')){X.shut2('chL');return true}if(!F.has('kg')){X.flag('kg');c().buzz([12,30,18]);X.toast('Золотой ключ у тебя','مِفْتَاح');return true}}},
use(){},act(f,d){const v=X.V,i=+d.v;if(X.note!=='fam')return;
  if(f==='fs'){if(tl[i]!==undefined){delete tl[i];hp=i}else hp=hp===i?null:i;fam_()}
  if(f==='fn'){let s=hp;if(s===null||tl[s]!==undefined||FEM.includes(s)!==FEM.includes(i)){if(s===null)X.toast('Сначала нажми на место в семье');else X.toast(FEM.includes(s)?'Здесь женское имя':'Здесь мужское имя');return}tl[s]=i;hp=null;c().buzz(10);if(X.P.o.au)c().say(who(v,i)[0]);fam_()}
  if(f==='fo'){const bad=Object.keys(tl).filter(p=>tl[p]!==+p);if(!bad.length){X.shut();c().buzz([15,40,30]);X.flag('fm');X.toast('Семья собрана. Сундук открыт','عَائِلَة')}else{c().buzz(60);for(const p of bad)delete tl[p];hp=null;fam_();X.toast(`Не на месте: ${bad.length}. Верные остались`,'لَا')}}},
words(){const v=X.V;return[['قَصْر','дворец'],['مِرْآة','зеркало'],['ضَوْء','свет'],...v.tg.flatMap(i=>[[OP[v.op[i]][0],OP[v.op[i]][2]],[OP[v.op[i]][1],OP[v.op[i]][3]]]),WD[v.wd].slice(0,2),['عَائِلَة','семья'],...[...new Set(v.cl.map(x=>x[0]))].map(r=>[['وَالِد','отец'],['اِبْن','сын'],['بِنْت','дочь'],['أَخ','брат'],['أُخْت','сестра'],['جَدّ','дедушка'],['عَمّ','дядя'],['عَمَّة','тётя']][r])]},
T:{ph,OP,WD,NM,NF,beam,near,fits,say:say_,who,mr:()=>mr,rn:()=>rn,pt:()=>pt_,FEM}}});
})();
