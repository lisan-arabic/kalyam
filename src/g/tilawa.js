/* Проверка чтения Корана: сравнение услышанных звуков с образцом чтения Хафса.
   Текст аятов здесь не хранится и не меняется: в data/tajwid.json только звуки слов и номера букв. */
(()=>{
const AB=[0,0,...'ءبتثجحخدذرزسشصضطظعغفقكلمنهوياۦۥَُِ۪ـٲڇں۾ۜ\u0619'],ID={};AB.forEach((c,i)=>{if(c)ID[c]=i});
const VW='\u064e\u064f\u0650',MD='اۥۦ',NN='نںم۾',isV=c=>VW.includes(c),isM=c=>MD.includes(c);
/* ---------- образец ---------- */
const unit=(s,b0)=>{const L=[];let p=b0;for(const m of s.matchAll(/(-*)([^\d-])(\d?)([6aft]?)/gu)){p+=m[1].length;L.push({c:m[2],n:+m[3]||1,t:m[4],b:p})}return L};
const ISTI=['ءَعُۥ2ذُ','بِل2َا2هِ','مِنَ','ش2َيطَا2نِ','ر2َجِۦ2مِ|||ءَررَجِۦ2م'].map((s,i)=>i===4?{k:'ر2َجِۦ2مِ|ءَر2َجِۦ2مِ|ر2َجِۦ4am|x'}:{k:s});ISTI[4].k='ر2َجِۦ2مِ|ءَر2َجِۦ2مِ|ر2َجِۦ4aم|ءَر2َجِۦ4aم';
class Ref{ // data — tajwid.json, first(i) — номер первого слова аята считать не нужно: слова берутся по аятам
  constructor(d){this.w=d.w.split('\n').map(x=>{const i=x.indexOf(' ');return[+x.slice(0,i),x.slice(i+1)]});this.a=d.a.split('\n')}
  ayah(i){let b=0;return this.a[i].split(' ').map((x,n)=>{const[d,k]=this.w[parseInt(x,36)];b+=d;return{i,n,b,k}})}
}
const vars=(w)=>{if(w.v)return w.v;const[J,F='',S='',O='']=w.k.split('|'),s=S||J;return w.v=[J,F||J,s,O||s].map(x=>unit(x,w.b||0))}; // слитно, с начала, с остановкой, отдельно
/* ---------- звуки из ответа модели ---------- */
class Ear{
  constructor(){this.P=[];this.runs=[];this.o=null;this.last=0}
  push(L,n,w=44){for(let t=0;t<n;t++){const p=new Float32Array(w);let m=-1e9,k=0;for(let i=0;i<w;i++){const v=L[t*w+i];if(v>m){m=v;k=i}p[i]=v}let s=0;for(let i=0;i<w;i++)s+=Math.exp(p[i]-m);s=Math.log(s)+m;for(let i=0;i<w;i++)p[i]-=s;const T=this.P.push(p)-1;
    if(k>1&&k!==this.last){const c=AB[k];if(this.o&&this.o.c===c&&T-this.o.e<this.g(c)){this.o.n++;this.o.e=T}else{this.shut();this.o={c,n:1,s:T,e:T}}}else if(k>1&&this.o)this.o.e=T;this.last=k;
    if(this.o&&T-this.o.e>=this.g(this.o.c))this.shut()}}
  g(c){return isM(c)?40:'ينوم'.includes(c)?26:14} // долгий звук модель отмечает реже
  shut(){if(this.o){this.runs.push(this.o);this.o=null}}
  quiet(){const r=this.o||this.runs.at(-1);return this.P.length-(r?r.e:0)} // сколько кадров тишины (кадр 40 мс)
}
const add=(a,b)=>a>b?a+Math.log1p(Math.exp(b-a)):b>-1e8?b+Math.log1p(Math.exp(a-b)):a;
function like(P,s,e,q){const n=q.length,S=2*n+1,X=new Uint8Array(S);for(let i=0;i<n;i++)X[2*i+1]=q[i];let a=new Float64Array(S).fill(-1e9);a[0]=P[s][0];if(n)a[1]=P[s][X[1]];
  for(let t=s+1;t<e;t++){const b=new Float64Array(S),p=P[t];for(let i=0;i<S;i++){let v=a[i];if(i)v=add(v,a[i-1]);if(i>1&&X[i]&&X[i]!==X[i-2])v=add(v,a[i-2]);b[i]=v+p[X[i]]}a=b}
  return n?add(a[S-1],a[S-2]):a[0]}
/* ---------- где читает человек ---------- */
const NEAR=['حه','عء','صس','سث','طت','ضد','ضظ','ذز','ظز','ذظ','قك','غخ','تد','ثت'];
const sub=(c,n,u)=>{if(c===u.c){const d=Math.abs(n-u.n);return d?isM(c)?Math.min(.3,.08*d):.3:0}
  if(NN.includes(c)&&NN.includes(u.c))return c+u.c==='من'||c+u.c==='نم'?.8:.25;if(isV(c)&&isV(u.c))return.8;if(isM(c)&&isM(u.c))return.9;if(isV(c)||isV(u.c)||isM(c)||isM(u.c))return 1.9;if(NEAR.includes(c+u.c)||NEAR.includes(u.c+c))return.7;return 1};
const gap=c=>c==='ڇ'?.2:c==='ۜ'||c==='۪'||c==='ـ'||c==='ٲ'?.4:1,JUMP=2.4;
class Path{
  constructor(words,start){this.W=words;this.off=[];let n=0;for(const w of words){const v=vars(w);w.o=v.map(x=>{const o=n;n+=x.length+1;return o});this.off.push(w.o[0])}this.N=n;this.st=new Uint32Array(n);words.forEach((w,k)=>vars(w).forEach((x,v)=>{for(let p=0;p<=x.length;p++)this.st[w.o[v]+p]=k*4+v}));
    this.k=0;this.pr=[];this.lo=[];this.cur=0;this.c=new Float32Array(n).fill(1e9);const first=new Int32Array(n).fill(-1);
    words.forEach((w,k)=>{const z=start(w,k);if(z<1e8)for(const v of[1,3])this.drop(this.c,first,0,w,v,z,-1)});this.pr.push(first);this.lo.push(0);this.set()}
  drop(c,b,lo,w,v,z,from){const o=w.o[v],x=w.v[v];if(z>=c[o])return;c[o]=z;b[o-lo]=from;for(let p=1;p<=x.length;p++){z+=gap(x[p-1].c);if(z>=c[o+p])break;c[o+p]=z;b[o+p-lo]=-2}}
  set(){let m=1e9,i=0;for(let j=0;j<this.N;j++)if(this.c[j]<m){m=this.c[j];i=j}this.best=i;this.cur=this.st[i]>>2}
  // один услышанный звук; r.q — была ли перед ним пауза
  step(r){const W=this.W,all=this.k<20,a=all?0:Math.max(0,this.cur-120),z=all?W.length:Math.min(W.length,this.cur+50),lo=W[a].o[0],hi=z<W.length?W[z].o[0]:this.N,old=this.c,c=new Float32Array(this.N).fill(1e9),b=new Int32Array(hi-lo).fill(-1),ins=gap(r.c);
    // код перехода: -2 пропущен звук образца, иначе 2*откуда+1 звук услышан, 2*откуда переход без звука
    let m=1e9,mi=0,e=1e9,ei=0;
    for(let k=a;k<z;k++){const w=W[k];
      for(let v=0;v<4;v++){const o=w.o[v],x=w.v[v];if(!x.length)continue;c[o]=old[o]+ins+(w.pre?0:.05);b[o-lo]=2*o+1;
        if(k>a){const p=W[k-1],t=v===0||v===2?[0,1]:[2,3];for(const g of t){const f=p.o[g]+p.v[g].length,s=c[f]+(g>1&&!r.q?.25:0)+(w.pre!==p.pre&&!w.pre?.0:0);if(s<c[o]){c[o]=s;b[o-lo]=2*f}}
          if(w.sk&&k-1-w.sk>=a){const p2=W[k-1-w.sk];for(const g of[2,3]){const f=p2.o[g]+p2.v[g].length,s=c[f]+.3;if((v===1||v===3)&&s<c[o]){c[o]=s;b[o-lo]=2*f}}}}
        for(let p=1;p<=x.length;p++){const i=o+p,u=x[p-1];let y=old[i]+ins,q=2*i+1,s=old[i-1]+sub(r.c,r.n,u);if(s<=y){y=s;q=2*(i-1)+1}s=c[i-1]+gap(u.c);if(s<y){y=s;q=-2}c[i]=y;b[i-lo]=q;if(y<m){m=y;mi=i}}
        if(v>1&&c[o+x.length]<e){e=c[o+x.length];ei=o+x.length}}}
    // вернулся назад, начал заново или пропустил
    const at=this.st[mi]>>2,ea=this.st[ei]>>2;
    for(let k=a;k<z;k++){const w=W[k];if(w.pre)continue;let s=m+JUMP+(k>at+1?1.2+.05*(k-at):.02*(at-k)),f=mi;const s2=e+(W[ea].pre?w.n?1.5:0:k<=ea?.7+.02*(ea-k):k===ea+1?0:2.2+.05*(k-ea));if(s2<s){s=s2;f=ei}for(const v of[1,3])this.drop(c,b,lo,w,v,s,2*f)}
    this.c=c;this.pr.push(b);this.lo.push(lo);this.k++;this.set()}
  // путь назад от лучшего места: посещения слов по порядку
  back(end){let i=this.best,k=this.k;
    if(end){let m=this.c[i]+1.7; // человек остановился: ближе всего конец какого слова
      for(let w=Math.max(0,this.cur-1);w<Math.min(this.W.length,this.cur+2);w++)for(let v=3;v>=0;v--){const j=this.W[w].o[v]+this.W[w].v[v].length,z=this.c[j]+(v>1?0:.02);if(this.W[w].v[v].length&&z<m){m=z;i=j}}}
const L=[];let cur=null;
    const go=()=>{const s=this.st[i];if(!cur||cur.s!==s||cur.x){cur={s,w:s>>2,v:s&3,it:[],k1:k,k0:k,x:0};L.push(cur)}cur.k0=k;return i-this.W[s>>2].o[s&3]};
    while(k>=0&&i>=0){const b=this.pr[k]?.[i-this.lo[k]];if(b===undefined)break;const p=go();if(b===-1)break;
      if(b===-2){cur.it.push([p-1,-1]);i--}
      else if(b&1){const f=(b-1)/2;cur.it.push(f===i?[p,k-1,1]:[p-1,k-1]);i=f;k--;if(!(f===i))0}
      else{cur.x=1;i=b/2}}
    L.reverse();for(const v of L)v.it.reverse();return L}
}
/* ---------- ошибки ---------- */
const VN={'\u064e':'фатха (а)','\u064f':'дамма (у)','\u0650':'касра (и)'},VA={'\u064e':'фатху (а)','\u064f':'дамму (у)','\u0650':'касру (и)'},MV={'ا':'аа','ۥ':'уу','ۦ':'ии'};
const cn=c=>c==='۾'?'م':c==='ں'?'ن':c,T2='\u0640'; // названия букв показываются самой буквой
// одна группа расхождений: u — звуки образца, d — услышанные; возвращает [номер буквы, текст, вид]
function tell(u,d,ctx){const out=[],say=(b,t,k)=>out.push({b,t,k});u=u.slice();d=d.slice();
  const cu=u.filter(x=>!isV(x.c)&&!isM(x.c)&&x.c!=='ڇ'),cd=d.filter(x=>!isV(x.c)&&!isM(x.c)&&x.c!=='ڇ'),vu=u.filter(x=>isV(x.c)),vd=d.filter(x=>isV(x.c)),mu=u.filter(x=>isM(x.c)),md=d.filter(x=>isM(x.c)),b0=u[0]?.b??ctx;
  cu.forEach((x,i)=>{const y=cd[i];if(!y)say(x.b,`Не слышно буквы ${cn(x.c)}.`,'c');else if(cn(y.c)!==cn(x.c))say(x.b,`Нужно ${cn(x.c)}, а прозвучало ${cn(y.c)}.`,'c')});
  cd.slice(cu.length).forEach(y=>say(b0,`Лишний звук ${cn(y.c)}.`,'c'));
  if(mu.length&&md.length&&mu[0].c!==md[0].c)say(mu[0].b,`Нужно тянуть «${MV[mu[0].c]}», а прозвучало «${MV[md[0].c]}».`,'v');
  else{vu.forEach((x,i)=>{const y=vd[i];if(!y)say(x.b,`Не слышно гласной: нужна ${VN[x.c]}.`,'v');else if(y.c!==x.c)say(x.b,`Нужно сказать ${VA[x.c]}, а прозвучала ${VN[y.c]}.`,'v')});
    vd.slice(vu.length).forEach(y=>say(b0,vu.length?`Лишняя гласная: ${VN[y.c]}.`:`Здесь нет гласной, а прозвучала ${VN[y.c]}.`,'v'));
    mu.slice(md.length).forEach(x=>say(x.b,x.n>2?`Мадд: нужно тянуть ${cnt(x)}, а звук вышел коротким.`:'Мадд: нужно тянуть 2 счёта, а звук вышел коротким.','m'));
    md.slice(mu.length).forEach(()=>say(b0,'Здесь тянуть не нужно, а звук вышел долгим.','m'))}
  return out}
const cnt=u=>u.t==='6'?'6 счётов':u.t==='t'?'4–5 счётов':u.t==='f'?'4–5 счётов (можно 2)':u.t==='a'?'от 2 до 6 счётов':'2 счёта';
// длина правильно услышанного звука
function size(u,n,got){const c=u.c;
  if(isM(c)){const lo=u.t==='6'?4:u.t==='t'?3:u.n<2?1:2,hi=u.t||u.n>2?9:3;if(n<lo)return{b:u.b,k:'m',t:`Мадд короче, чем нужно: тянуть ${cnt(u)}.`};if(n>hi)return{b:u.b,k:'m',t:'Мадд длиннее, чем нужно: здесь только 2 счёта.'};return null}
  if((c==='و'||c==='ي')&&u.t)return null;
  if((c==='ں'||c==='۾')&&n<2&&got!==c)return{b:u.b,k:'g',t:c==='ں'?'Звук ن здесь скрывается: протяни его в нос 2 счёта (ихфа).':'Звук здесь переходит в م и тянется в нос 2 счёта.'};
  if(u.n>2)return n<2?{b:u.b,k:'g',t:`Нужна гунна: звук ${cn(c)} в нос, 2 счёта.`}:null;
  if(u.n===2&&n<2)return{b:u.b,k:'s',t:`Шадда: букву ${c} нужно удвоить.`};
  if(u.n===1&&n===2&&!NN.includes(c))return{b:u.b,k:'s',t:`Букву ${c} удваивать не нужно.`};return null}
class Reader{ // words — слова по порядку, out(w,verdict) — решение по слову
  constructor(words,start,out,o={}){this.ear=new Ear;this.path=new Path(words,start);this.W=words;this.out=out;this.n=0;this.done=new Map;this.lim=o.lim??2;this.D=[]}
  feed(L,n,end,sil){this.ear.push(L,n);const q=this.ear.quiet(),hush=sil===undefined?q>32:sil>15&&q>14; // sil — сколько кадров подряд тихо
    if(end||hush)this.ear.shut();
    const R=this.ear.runs;let k=0;for(;this.n<R.length;this.n++,k++){const r=R[this.n],p=R[this.n-1];r.q=!p||r.s-p.e>9;this.path.step(r)}
    if(k||end||hush&&!this.idle){this.idle=hush;this.judge(end||hush)}if(k&&!hush)this.idle=false}
  judge(all){const V=this.path.back(all),W=this.W,P=this.path;if(P.k-(P.z||0)>900){const v=V.findLast(x=>x.k1<P.k-400&&!x.x0);if(v){for(let i=P.z||0;i<v.k0;i++)P.pr[i]=null;P.z=v.k0}}
    this.V=V;let last=V.length-1;
    for(let j=0;j<V.length;j++){const v=V[j],w=W[v.w];if(P.z&&v.k0<=P.z)continue;if(!v.it.some(x=>x[1]>=0&&!x[2]))continue;const key=v.w+':'+v.k0;if(w.pre)continue;
      const full=j<last-1||j<last&&W[V[last].w]!==w&&V[last].it.length>3,x=w.v[v.v],reach=v.it.reduce((a,z)=>z[2]?a:Math.max(a,z[0]+1),0);
      if(!full&&!(all&&reach>=x.length))continue;
      const sg=reach+'.'+v.v+'.'+v.it.length;if(this.done.get(key)===sg)continue;const again=this.done.has(key);if(again&&!all)continue; // решение меняется, если после паузы дослышали конец слова
      const e=this.check(V,j);this.done.set(key,sg);
      const p=V[j-1];if(p&&!W[p.w].pre&&v.w>p.w+1)for(let g=p.w+1;g<v.w;g++)if(!(W[g].bas&&!w.bas)&&!W[g].seen)this.out(W[g],{skip:1,e:[]});
      w.seen=1;this.out(w,e)}}
  // сверка одного прочитанного слова
  check(V,j){const v=V[j],w=this.W[v.w],x=w.v[v.v],R=this.ear.runs,E=[];let bad=0;
    // слово оборвано посередине и начато заново
    const reach=v.it.reduce((a,z)=>z[2]||z[1]<0?a:Math.max(a,z[0]+1),0),nx=V[j+1],cut=nx&&nx.w<=v.w&&reach<x.length;
    const IT=v.it.filter(z=>!cut||z[2]||z[0]<reach);let g=null;const G=[];
    for(const[p,k,ins]of IT){const u=x[p],r=k>=0?R[k]:null,ok=!ins&&r&&(r.c===u.c||NN.includes(r.c)&&NN.includes(u.c)&&cn(r.c)===cn(u.c)||r.c==='ں'&&NN.includes(u.c)||u.c==='ں'&&NN.includes(r.c)||(r.c==='و'&&u.c==='ۥ'||r.c==='ۥ'&&u.c==='و'||r.c==='ي'&&u.c==='ۦ'||r.c==='ۦ'&&u.c==='ي'));
      if(ins&&(isM(r.c)&&(x[p-1]?.c===r.c||x[p]?.c===r.c)||x[p-1]?.c===r.c&&x[p-1].n>2))continue; // тот же долгий звук с перерывом
      if(ok){g=null;let s=r.c===u.c||NN.includes(u.c)&&u.n>2?size(u,r.n,r.c):null;if(s&&p===0&&r.n>u.n&&V[j-1]&&W0(this,V[j-1])===u.c)s=null;if(s&&this.sure([u],[k],[k],s))E.push(s);continue}
      if(!g)G.push(g={u:[],d:[],k:[],at:ins?Math.max(0,p-1):p});if(!ins)g.u.push(u);if(r){g.d.push(r);g.k.push(k)}g.near=k>=0?k:g.near}
    // ближайшие услышанные звуки вокруг пропуска
    for(const g of G){const uu=g.u.filter(u=>!soft(u.c)),dd=g.d.filter(r=>!soft(r.c));if(!uu.length&&!dd.length)continue;
      let a=g.k[0],b=g.k.at(-1);if(a===undefined){const i=IT.findIndex(z=>x[z[0]]===g.u[0]&&z[1]<0);let p=i-1;while(p>=0&&IT[p][1]<0)p--;a=p>=0?IT[p][1]+1:v.k0;b=a-1}
      const l=x.at(-1),nr=R[b+1];if(!g.d.length&&uu.length===1&&(uu[0]===l&&nr?.c===l.c||uu[0]===x[0]&&R[a-1]?.c===x[0].c))continue; // одинаковые буквы на стыке слов слились
      const m=this.margin(g.u,a,b);if(m<(v.v>1&&uu.length&&!g.u.some(u=>isV(u.c)||isM(u.c))&&g.u.includes(x.filter(u=>!soft(u.c)).at(-1))?this.lim*4:this.lim))continue; // конец слова при остановке звучит тише
      const t=tell(uu,dd,x[g.at]?.b??x[0].b);bad+=Math.max(uu.length,dd.length);E.push(...t.map(z=>({...z,m})))}
    return{e:E,ratio:bad/x.length,v:v.v,cut,m:v}}
  // насколько услышанное вероятнее правильного: a…b — номера услышанных звуков, вместо них ставим образец
  margin(us,a,b,raw){const R=this.ear.runs,l=Math.max(0,a-3),r=Math.min(R.length-1,b+3),ids=z=>z.flatMap(x=>Array(Math.min(x.n,9)).fill(ID[x.c])),L=R.slice(l,a),M=R.slice(a,b+1),Z=R.slice(b+1,r+1);
    const s=l?R[l-1].e+1:Math.max(0,(R[l]?.s??0)-6),e=r+1<R.length?R[r+1].s:Math.min(this.ear.P.length,(R[r]?.e??0)+8);if(e-s<2)return 9;
    const same=!raw&&M.length===us.length?us.map((u,i)=>isM(u.c)||u.n>1?{c:u.c,n:Math.max(1,isM(u.c)&&isM(M[i].c)?M[i].n:u.n)}:u):us;
    return like(this.ear.P,s,e,ids([...L,...M,...Z]))-like(this.ear.P,s,e,ids([...L,...same,...Z]))}
  sure(us,a,b,s){const R=this.ear.runs,u=us[0],k=a[0];const lo=isM(u.c)?(u.t==='6'?4:u.t==='t'?3:2):u.n>2?2:u.n,n=R[k].n>lo?(isM(u.c)?3:u.n):lo;return this.margin([{c:u.c,n}],k,k,1)>=this.lim}
}
const W0=(R,v)=>R.W[v.w].v[v.v].at(-1)?.c; // последний звук слова
const soft=c=>c==='ڇ'||c==='ۜ'||c==='۪'||c==='ـ'||c==='ٲ';
/* ---------- файлы: распознавание скачивается один раз и остаётся в телефоне ---------- */
const FILES={'litert.js':['cffb7bebb9411e21',279036],'litert.bin':['8d93740ccce5a15e',3055522],'proc.bin':['65ba6f5d767288f5',23364],'ref.bin':['c7c16a60ee5edc2b',447459],'ear.js':['770e28b14f1bacbf',47551],'m0.bin':['919054a7941fff30',15022100],'m1.bin':['fc58d193d7b85822',15022100],'m2.bin':['59207face78ed010',15022098]};
const NEED=['ref.bin','proc.bin','litert.js','litert.bin','m0.bin','m1.bin','m2.bin'],FROM=['https://lisan-arabic.github.io/kalyam/t/','https://raw.githubusercontent.com/lisan-arabic/kalyam/main/src/t/'],BOX='kalyam-tilawa',key=f=>`https://tilawa.kalyam/${f}?h=${FILES[f][0]}`;
const box=()=>window.caches?caches.open(BOX).catch(()=>null):Promise.resolve(null),sum=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);
const have=async()=>{const c=await box();if(!c)return[];const r=[];for(const f of NEED)if(await c.match(key(f)).catch(()=>0))r.push(f);return r};
const MB=n=>Math.ceil(n/1048576),SIZE=()=>MB(NEED.reduce((a,f)=>a+FILES[f][1],0));
async function file(f,tick,on){const[s,n]=FILES[f],c=await box(),old=await c?.match(key(f)).catch(()=>null);if(old){const b=await old.arrayBuffer().catch(()=>null);if(b?.byteLength===n){tick(n);return b}}
  let er;for(const u of['t/',...FROM]){if(u==='t/'&&window.Phone&&f[0]==='m')continue;let g=0,t=0;const ab=new AbortController(),live=()=>{clearTimeout(t);t=setTimeout(()=>ab.abort(),25000)};
    try{live();const r=await fetch(u+f+'?h='+s,{cache:'no-store',signal:ab.signal});if(!r.ok)throw Error(u);const rd=r.body.getReader(),b=new Uint8Array(n);for(;;){const{done,value}=await rd.read();if(done)break;if(!on()){ab.abort();throw Object.assign(Error('ушли'),{gone:1})}live();if(g+value.length>n)throw Error('размер');b.set(value,g);g+=value.length;tick(value.length)}
      clearTimeout(t);if(g!==n||await sum(b)!==s)throw Error('файл повреждён');await c?.put(key(f),new Response(b)).catch(()=>{});return b.buffer}catch(e){clearTimeout(t);tick(-g);er=e;if(e.gone)throw e}}
  throw Object.assign(er||Error(f),{net:1})}
const unzip=async L=>new Uint8Array(await new Response(new Blob(L).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
/* ---------- микрофон: 16 кГц, один канал ---------- */
const WL=`class K extends AudioWorkletProcessor{constructor(){super();this.b=new Float32Array(2048);this.n=0}process(i){const c=i[0]&&i[0][0];if(c)for(let k=0;k<c.length;k++){this.b[this.n++]=c[k];if(this.n===2048){this.port.postMessage(this.b);this.b=new Float32Array(2048);this.n=0}}return true}}registerProcessor('kalyam-mic',K)`;
class Slow{ // приводит частоту микрофона к 16 кГц
  constructor(r){this.k=r/16000;this.x=new Float32Array(24);this.p=12}
  go(a){if(this.k===1)return a;const z=new Float32Array(this.x.length+a.length);z.set(this.x);z.set(a,this.x.length);const o=[],k=Math.max(1,this.k),R=Math.ceil(4*k);let p=this.p;for(;p+R+1<z.length;p+=this.k){const c=Math.floor(p);let s=0,w=0;for(let i=c-R+1;i<=c+R;i++){if(i<0)continue;const d=(i-p)/k;if(Math.abs(d)>=4)continue;const y=d?Math.sin(Math.PI*d)/(Math.PI*d)*Math.sin(Math.PI*d/4)/(Math.PI*d/4):1;s+=z[i]*y;w+=y}o.push(w?s/w:0)}
    const cut=Math.max(0,Math.floor(p)-2*R);this.x=z.slice(cut);this.p=p-cut;return Float32Array.from(o)}}
/* ---------- раздел «Коран»: кнопка, цвет букв, объяснения ---------- */
const LET=/[\u0621-\u063a\u0641-\u064a\u0671]|\u0640(?=[\u064b-\u0652]*[\u0654\u0655])/g;
const RUA='Это модель искусственного интеллекта, она может ошибаться. Она только помогает, полагаться на неё нельзя. Она не заменяет знающего учителя с иджазой, потому что Коран передаётся только из уст в уста.',ARA='هذا المعلّم القرآني نموذج ذكاء اصطناعي قد يخطئ؛ فهو للإعانة فقط ولا يُعتمد عليه، وليس بديلاً عن معلّمٍ مُتقِنٍ مُجاز؛ لأنّ القرآن لا يُؤخذ إلا بالمشافهة.';
const MIC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3.500 3.500 0 0 0 3.500-3.500v-5a3.500 3.500 0 0 0-7 0v5A3.500 3.500 0 0 0 12 15z"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',SQ='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
window.Tilawa=c=>{
const h=c.h,$=s=>document.querySelector(s),HL=window.CSS?.highlights&&window.Highlight;let W=null,ref=null,on='',msg='',ST=new Map,ER=new Map,cx=null,ms=null,lock=null,R=null,job=0,pg=0,seen=0,lvl=0,cnt={n:0,bad:new Set},busy=0,warm=0,lastR=0,odd=0;
const can=()=>c.AUD&&!!(window.isSecureContext&&navigator.mediaDevices?.getUserMedia&&window.Worker&&window.WebAssembly&&window.DecompressionStream&&window.crypto?.subtle&&(window.AudioContext||window.webkitAudioContext));
const S=()=>c.S().kt||={};
/* цвет: сам текст и разметка страницы не меняются, красятся только участки поверх */
const pos=new Map,letters=i=>{if(!pos.has(i)){const t=c.A()[i].x,L=[...t.matchAll(LET)].map(m=>m.index);pos.set(i,L.map((p,k)=>{const z=t.indexOf(' ',p),e=L[k+1]??t.length;return[p,z>=0&&z<e?z:e]}))}return pos.get(i)};
const el=k=>typeof k==='string'?document.querySelector(`.kx .kb[data-bas="${k.slice(1)}"]`):document.querySelector(`.kx .ay[data-i="${k}"]`);
function range(e,a,b){const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.kan')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),r=new Range;let p=0,n,s=0;while(n=w.nextNode()){const q=p+n.length;if(!s&&a<q){r.setStart(n,a-p);s=1}if(s&&b<=q){r.setEnd(n,b-p);return r}p=q}return null}
let ink=0;function paint(){ink=0;const G=[[],[],[]];for(const[k,s]of ST){const e=el(k);if(!e)continue;const L=letters(typeof k==='string'?0:k);let a=-1,v=0;const put=(x,y,v)=>{const r=range(e,L[x][0],L[y][1]);if(r)G[v-1].push(r)};
    for(let j=0;j<=L.length;j++){const z=s[j]||0,gap=j&&j<L.length&&L[j-1][1]!==L[j][0];if(a>=0&&(z!==v||gap||j===L.length)){put(a,j-1,v);a=-1}if(z&&a<0&&j<L.length){a=j;v=z}}}
  if(HL){['kc-ok','kc-bad','kc-may'].forEach((n,i)=>G[i].length?CSS.highlights.set(n,new Highlight(...G[i])):CSS.highlights.delete(n));return}
  // старый системный просмотрщик: черта под буквами вместо цвета
  document.querySelector('.kco')?.remove();const p=$('#kp');if(!p||!ST.size)return;const o=document.createElement('div'),b=p.getBoundingClientRect();o.className='kco';o.setAttribute('aria-hidden','true');G.forEach((L,i)=>L.forEach(r=>{for(const q of r.getClientRects())if(q.width>1){const d=document.createElement('i');d.className='t'+i;d.style.cssText=`left:${q.left-b.left}px;top:${q.bottom-b.top-q.height*.2}px;width:${q.width}px`;o.append(d)}}));p.append(o)}
const soon=()=>{if(!ink){ink=1;requestAnimationFrame(paint)}};
/* решения по словам */
const kOf=w=>w.bas?'b'+w.bas:w.i,span=w=>{const L=letters(w.bas?0:w.i),t=c.A()[w.bas?0:w.i].x,s=t.lastIndexOf(' ',L[Math.min(w.b,L.length-1)][0])+1;let a=w.b,b=w.b;const e=t.indexOf(' ',L[a][0]);while(b+1<L.length&&(e<0||L[b+1][0]<e))b++;return[a,b,t.slice(s,e<0?t.length:e)]};
let wait=[],fine=0;
function verdict(w,e,sure){const k=kOf(w),[a,b]=span(w);let s=ST.get(k);if(!s)ST.set(k,s=new Uint8Array(letters(w.bas?0:w.i).length));const m=ER.get(k)||new Map;ER.set(k,m);
  // непохожее слово ждёт соседей: если и они не похожи, читается другое место, и судить нельзя
  if(!sure&&(e.skip||e.ratio>.5)){wait.push([w,e]);if(!e.skip&&++odd>1){wait=[];odd=9;if(cnt.n<6)clear();say('Не узнаю это место. Читай с начала аята на этой странице.')}return}
  if(!sure){const L=odd>1?[]:wait;wait=[];if(odd>1)odd=e.ratio<.2&&++fine>2?0:odd;else odd=0;if(odd>1)return;fine=0;for(const[x,y]of L)verdict(x,y,1)}
  s.fill(e.skip?2:1,a,b+1);const bad=[];if(e.skip)bad.push({b:a,t:'Это слово пропущено.',all:1});for(const x of e.e){const j=Math.min(b,Math.max(a,x.b));s[j]=x.m!==undefined&&x.m<4&&s[j]!==2?3:2;bad.push({...x,b:j,may:s[j]===3})}
  cnt.n++;if(bad.length){m.set(w.n,{w,e:bad});cnt.bad.add(k+':'+w.n)}else{m.delete(w.n);cnt.bad.delete(k+':'+w.n)}
  if(!w.bas)turn(w);if(msg!==HI)say(HI);soon()}
const HI='Слушаю';
function turn(w){const p=c.V().kp;if(p&&w.i>c.T.to(p)&&w.i<=c.T.to(Math.min(604,p+1))){c.page(p+1);return}const e=el(w.i);if(!e)return;const L=letters(w.i),r=range(e,...L[Math.min(w.b,L.length-1)])?.getBoundingClientRect();if(r&&r.bottom>innerHeight-130)scrollBy({top:r.bottom-innerHeight*.35,behavior:'smooth'})}
/* запуск */
const say=t=>{msg=t;const e=$('#kcs');if(e)e.textContent=t};
const sub=(t,p)=>{const e=$('#kcd');if(e)e.innerHTML=`<p>${h(t)}</p>${p>=0?`<progress max="100" value="${p}"></progress>`:''}`;else say(t)};
async function load(show){if(W&&ref)return;const id=++job,all=NEED.reduce((a,f)=>a+FILES[f][1],0);let got=0;const alive=()=>id===job,tick=n=>{got+=n;if(show&&alive())sub(`Скачиваю: ${MB(got)} из ${MB(all)} МБ`,got/all*100)};
  const B={};for(const f of NEED)B[f]=await file(f,tick,alive);if(!alive())throw Object.assign(Error('ушли'),{gone:1});if(show)sub('Готовлю, это несколько секунд',100);else say('Готовлю');navigator.storage?.persist?.().catch(()=>{});
  ref=new Ref(JSON.parse(new TextDecoder().decode(await unzip([B['ref.bin']]))));const[proc,wasm,model,js]=[await unzip([B['proc.bin']]),await unzip([B['litert.bin']]),await unzip([B['m0.bin'],B['m1.bin'],B['m2.bin']]),new TextDecoder().decode(B['litert.js'])];
  const src=await(await fetch('t/ear.js')).text();if(await sum(new TextEncoder().encode(src))!==FILES['ear.js'][0])throw Error('ear.js');const u=URL.createObjectURL(new Blob([src],{type:'text/javascript'})),w=new Worker(u);URL.revokeObjectURL(u);
  warm=await new Promise((ok,no)=>{const t=setTimeout(()=>no(Error('долго')),90000);w.onerror=e=>{clearTimeout(t);no(Error(e.message||'поток'))};w.onmessage=e=>{clearTimeout(t);e.data.err?no(Error(e.data.err)):ok(e.data.ready)};w.postMessage({a:'init',js,wasm,proc,model},[wasm.buffer,proc.buffer,model.buffer])});
  w.onerror=null;w.onmessage=heard;W=w;S().ok=1;c.save()}
function heard({data:d}){if(d.err){c.toast('Проверка остановилась. Нажми на микрофон ещё раз.');free();return}if(!R||!on)return;lastR=d.lag;R.feed(d.L,d.n,d.end,d.sil);if(on==='listen'){const e=$('#kcv');if(e)e.style.transform=`scale(${1+Math.min(.45,d.level*3)})`;if(d.lag>4)say('Догоняю, не спеши');else if(msg!==HI&&!/узнаю/.test(msg))say(HI)}if(d.end)finish()}
const words=p=>{const A=c.A(),a=c.T.from(p),b=c.T.to(Math.min(604,p+7)),L=[...ISTI.map((x,n)=>({...x,pre:1,b:0,n})),...ref.ayah(0).map(w=>({...w,pre:2}))];for(let i=a;i<=b;i++){const bas=A[i].v===1&&i&&A[i].s!==9;if(bas)ref.ayah(0).forEach(w=>L.push({...w,bas:A[i].s}));ref.ayah(i).forEach((w,n)=>L.push({...w,sk:!n&&bas?4:0}))}return L};
async function mic(){const X=window.AudioContext||window.webkitAudioContext;try{cx=new X({sampleRate:16000})}catch{cx=new X()}cx.resume?.();
  const st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:false,autoGainControl:true}});if(!on){st.getTracks().forEach(t=>t.stop());return}ms=st;let src;try{src=cx.createMediaStreamSource(st)}catch{cx.close?.();cx=new X();src=cx.createMediaStreamSource(st)}await cx.resume?.();
  const r=new Slow(cx.sampleRate),put=b=>{if(on==='listen'&&W){const z=r.go(b);if(z.length)W.postMessage({a:'pcm',b:z})}};
  if(cx.audioWorklet){const u=URL.createObjectURL(new Blob([WL],{type:'text/javascript'}));await cx.audioWorklet.addModule(u);URL.revokeObjectURL(u);const n=new AudioWorkletNode(cx,'kalyam-mic',{numberOfOutputs:0});n.port.onmessage=e=>put(e.data);src.connect(n);cx.keep=n}
  else{const n=cx.createScriptProcessor(4096,1,1);n.onaudioprocess=e=>put(new Float32Array(e.inputBuffer.getChannelData(0)));src.connect(n);n.connect(cx.destination);cx.keep=n}
  st.getTracks()[0].onended=()=>{if(on==='listen')stop()}}
const deaf=()=>{ms?.getTracks().forEach(t=>t.stop());ms=null;cx?.close?.().catch?.(()=>{});cx=null;lock?.release?.().catch?.(()=>{});lock=null};
async function go(show){if(on)return;c.quiet();on='load';clear();bar();try{
    await load(show);if(on!=='load')return;if(show){if(!$('#kcd'))return free();c.hide()}pg=c.V().kp;if(!pg)return free();say('Включаю микрофон');W.postMessage({a:'reset'});await mic();if(on!=='load')return deaf();
    cnt={n:0,bad:new Set};odd=fine=0;wait=[];const a0=c.T.from(pg),a1=c.T.to(pg);R=new Reader(words(pg),w=>w.pre?(w.n?1e9:w.pre===2?.2:0):w.i<a0||w.i>a1?1e9:w.sk&&!w.n?.3:w.n?2:0,verdict,{lim:2});on='listen';say(HI);bar();navigator.wakeLock?.request?.('screen').then(l=>{on?lock=l:l.release()}).catch(()=>{})
  }catch(e){const L=on;deaf();on='';bar();if(e.gone)return;const t=e.net?'Не скачалось. Проверь интернет и нажми ещё раз: скачанное сохранено.':/NotAllowed|Security|Permission/.test(e.name)?'Нет доступа к микрофону. Разреши его в настройках телефона для «Калям».':/NotFound|NotReadable|Overconstrained/.test(e.name)?'Микрофон занят или не найден.':'Проверка не запустилась. Закрой другие приложения и попробуй снова.';if(L)c.sheet(`<div role="dialog" aria-label="Проверка чтения"><h2>Не получилось</h2><p>${t}</p><p class="mut">${h(e.net||e.name==='NotAllowedError'?'':String(e.message||e).slice(0,120))}</p><div class="row"><button class="go wide" data-a="close">Понятно</button></div></div>`)}}
function stop(){if(on==='load'){job++;on='';deaf();bar();return}if(on!=='listen')return;on='end';say('Проверяю последние слова');deaf();bar();W?.postMessage({a:'end'});clearTimeout(busy);busy=setTimeout(()=>{if(on==='end')finish()},20000)}
const free=()=>{clearTimeout(busy);deaf();if(on==='load')job++;on='';R=null;bar()};
const clear=()=>{ST.clear();ER.clear();cnt={n:0,bad:new Set};soon()};
const away=()=>{if(on||ST.size){free();clear()}};
function finish(){clearTimeout(busy);if(cnt.n>2&&odd<2)for(const[x,y]of wait)verdict(x,y,1);wait=[];on='';R=null;bar();total()}
const LW=()=>[...ER].flatMap(([k,m])=>[...m.values()].map(x=>({k,...x}))).sort((a,b)=>a.w.i-b.w.i||a.w.n-b.w.n);
const plural=(n,a,b,d)=>{const x=n%10,y=n%100;return`${n} ${x===1&&y!==11?a:x>1&&x<5&&(y<12||y>14)?b:d}`};
function total(){const L=LW(),n=[...ST.values()].reduce((a,s)=>a+s.some(x=>x),0);if(!cnt.n)return c.sheet(`<div role="dialog" aria-label="Итог"><h2>${odd>1?'Это другое место':'Ничего не расслышано'}</h2><p>${odd>1?'Чтение не похоже на эту страницу. Открой нужную и начни с начала аята.':'Держи телефон ближе и читай вслух с начала любого аята на странице.'}</p><div class="row"><button class="go wide" data-a="close">Понятно</button></div></div>`);
  c.sheet(`<div role="dialog" aria-label="Итог" class="kct"><h2>${L.length?'Замечания: '+L.length:'Ошибок не услышано'}</h2><p>Проверено ${plural(n,'аят','аята','аятов')}. ${L.length?'Нажми на слово, чтобы узнать, что исправить.':''}</p><div class="kcw">${L.slice(0,40).map((x,i)=>`<button data-a="kcx" data-n="${i}" lang="ar" class="ar">${h(span(x.w)[2])}</button>`).join('')}</div><p class="mut">Приложение может ошибаться. Последнее слово за учителем.</p><div class="row"><button class="go wide" data-a="close">К странице</button></div></div>`)}
/* объяснение ошибки */
function why(k,x){const A=c.A(),i=x.w.bas?0:x.w.i,L=letters(i),[a,b,t]=span(x.w),off=A[i].x.lastIndexOf(' ',L[a][0])+1,bad=new Set(x.e.flatMap(z=>z.all?Array.from({length:b-a+1},(_,j)=>a+j):z.b));
  // слово показывается целиком и без изменений, цвет ставится поверх
  c.sheet(`<div role="dialog" aria-label="Что исправить" class="kcy"><p class="q${c.qf(A[i])} kcq" lang="ar" id="kcq">${h(t)}</p><ul>${x.e.map(z=>`<li>${z.all?'':`<span class="ar" lang="ar">${h(A[i].x.slice(...L[z.b]))}</span>`}<span>${arr(z.may?'Возможно: '+z.t[0].toLowerCase()+z.t.slice(1):z.t)}</span></li>`).join('')}</ul><div class="row">${x.w.bas?'':`<button class="go" data-a="kca" data-i="${i}">Послушать аят</button>`}<button data-a="close">Закрыть</button></div></div>`);
  if(HL){const n=$('#kcq')?.firstChild;if(n){const M=[[],[],[]];for(let j=a;j<=b;j++){const r=new Range;r.setStart(n,L[j][0]-off);r.setEnd(n,L[j][1]-off);M[bad.has(j)?x.e.some(z=>(z.all||z.b===j)&&!z.may)?1:2:0].push(r)}['kc-ok','kc-bad','kc-may'].forEach((q,g)=>M[g].forEach(r=>{const H=CSS.highlights.get(q);H?H.add(r):CSS.highlights.set(q,new Highlight(r))}))}}}
const arr=t=>h(t).replace(/[\u0600-\u06ff]+/g,m=>`<span class="ar" lang="ar">${m}</span>`);
// нажали на страницу: если под пальцем слово с замечанием, объясняем его
function tap(ev,i){const m=ER.get(i);if(!m?.size||!ev)return false;const q=document.caretPositionFromPoint?.(ev.clientX,ev.clientY),r=q?{n:q.offsetNode,o:q.offset}:(z=>z&&{n:z.startContainer,o:z.startOffset})(document.caretRangeFromPoint?.(ev.clientX,ev.clientY));const e=el(i);if(!r||!e?.contains(r.n)||r.n.nodeType!==3)return false;
  const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let p=0,n;while((n=w.nextNode())&&n!==r.n)p+=n.length;p+=r.o;const L=letters(i);for(const x of m.values()){const[a,b]=span(x.w);if(p>=L[a][0]-1&&p<=L[b][1]){why(i,x);return true}}return false}
/* окно перед первым включением и сведения */
const notice=`<div class="kcn"><p>${RUA}</p><p class="ar" lang="ar" dir="rtl">${ARA}</p></div>`;
async function ask(){const got=(await have()).length===NEED.length;c.sheet(`<div role="dialog" aria-label="Проверка чтения"><h2>Проверка чтения</h2><p>Читай вслух. Верные буквы станут зелёными, ошибки красными. Нажми на красную букву и узнаешь, что исправить.</p>${notice}<p>${got?'':`Один раз скачается ${SIZE()} МБ. `}Голос остаётся в телефоне и никуда не отправляется.</p><div id="kcd" aria-live="polite"></div><div class="row"><button class="go wide" data-a="kcy" id="kcg">${got?'Начать':'Скачать и начать'}</button></div><div class="row"><button class="wide" data-a="kcn">Не сейчас</button></div></div>`)}
async function info(){const n=(await have()).length;c.sheet(`<div role="dialog" aria-label="О проверке чтения"><h2>О проверке чтения</h2>${notice}<p>Проверяются буквы, огласовки, мадд, шадда и гунна по чтению Хафс от Асима. Тонкости таджвида, например твёрдость букв, не проверяются.</p><p class="mut">Распознавание: Quran Muaalem, автор obadx, <a href="${FROM[0]}LICENSE.txt" target="_blank" rel="noopener">лицензия QML 1.1</a>. Голос остаётся в телефоне.</p>${n?`<div class="row"><button class="wide" data-a="kcdel">Удалить скачанное, ${SIZE()} МБ</button></div>`:''}<div class="row"><button class="go wide" data-a="close">Закрыть</button></div></div>`)}
const tools=()=>on?`<button data-a="kcm" id="kcm" class="go kcon" aria-label="Закончить чтение"><i id="kcv"></i>${SQ}</button><span id="kcs" class="kcs" role="status">${h(msg)}</span>`:'';
const btn=()=>can()?`<button data-a="kcm" id="kcm" aria-label="Проверить моё чтение">${MIC}</button>`:'';
const bar=()=>{document.body.classList.toggle('kcis',!!on);c.bar()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&on==='listen')stop()});
const act={kcm:async()=>{if(on)return stop();if(!S().ok||(await have()).length<NEED.length)return ask();go(false)},kcy:()=>{const b=$('#kcg');if(on)return;if(b)b.disabled=true;go(true)},kcn:()=>{free();c.hide()},kcx:d=>{const x=LW()[+d.n];if(x)why(x.k,x)},kca:d=>{c.hide();c.seq(+d.i)},kci:info,
  kcdel:async()=>{free();W?.terminate();W=null;ref=null;try{await caches.delete(BOX)}catch{}S().ok=0;c.save();c.hide();c.toast('Удалено')}};
return{act,btn,tools,tap,can,paint:soon,on:()=>on,free,clear,busy:()=>!!on,row:()=>can()?'<button class="rowbtn" data-a="kci"><b>О проверке чтения</b><span>Как работает микрофон и чего он не проверяет</span></button>':'',away,T:{ST,ER,cnt:()=>cnt,verdict,words,load,file,S:Slow,ms:()=>warm,go,feed:b=>W.postMessage({a:'pcm',b}),reader:()=>R}}};
window.TilawaCore={AB,ID,Ref,Ear,Path,Reader,tell,size,like,vars,ISTI,isV,isM,NN,unit};
})();
