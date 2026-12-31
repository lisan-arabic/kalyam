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
    for(let k=a;k<z;k++){const w=W[k];if(w.pre)continue;let s=m+(k>at+1?(k<at+6?3+1.4:6)+.05*(k-at):3.2+.02*(at-k)),f=mi;const s2=e+(W[ea].pre?w.n?1.5:0:k<=ea?(r.q?.7:1.5)+.02*(ea-k):k===ea+1?0:k<=ea+5?3:(r.q?4:5)+.05*(k-ea));if(s2<s){s=s2;f=ei}if(w.bas&&k!==ea+1)s+=1.5;for(const v of[1,3])this.drop(c,b,lo,w,v,s,2*f)}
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
/* ---------- второй слух: каждая буква слова проверяется отдельно ---------- */
const CO='ءبتثجحخدذرزسشصضطظعغفقكلمنهوي',CL={},SIL=31;[...CO].forEach((c,i)=>CL[c]=i);Object.assign(CL,{'\u064e':28,'\u064f':29,'\u0650':30,'ا':28,'ۥ':29,'ۦ':30,'ں':CL['ن'],'۾':CL['م'],'ٲ':0});
const PAIR={'ح':'هعخ','ه':'حءخ','ع':'ءحغ','ء':'عه','ص':'سزض','س':'صثشز','ث':'سفت','ذ':'زدظث','ز':'ذسظ','ظ':'ضزذد','ض':'دظطذ','د':'ضتذط','ت':'طدك','ط':'تدض','ق':'كغخ','ك':'قت','غ':'خعقر','خ':'غحهك','ش':'سج','ج':'شدز','ف':'بثو','ب':'فمد','م':'نب','ن':'مل','ل':'نر','ر':'لغ','و':'فب','ي':'','\u064e':'\u064f\u0650','\u064f':'\u064e\u0650','\u0650':'\u064e\u064f'},LONG={'\u064e':'ا','\u064f':'ۥ','\u0650':'ۦ'};
// лучший путь: какой кусок времени занял каждый звук; q — номера звуков, пустой звук модели между ними не обязателен
function peaks(P,s,e,q){const n=q.length,S=2*n+1,T=e-s;if(T<n)return null;const X=new Uint8Array(S);for(let i=0;i<n;i++)X[2*i+1]=q[i];const B=[new Uint8Array(S)];let a=new Float64Array(S).fill(-1e9);a[0]=P[s][0];a[1]=P[s][X[1]];
  for(let t=s+1;t<e;t++){const b=new Float64Array(S),g=new Uint8Array(S),p=P[t];for(let i=0;i<S;i++){let v=a[i],k=0;if(i&&a[i-1]>v){v=a[i-1];k=1}if(i>1&&X[i]&&X[i]!==X[i-2]&&a[i-2]>v){v=a[i-2];k=2}b[i]=v+p[X[i]];g[i]=k}a=b;B.push(g)}
  const pk=new Array(n).fill(-1);for(let t=T-1,i=a[S-1]>a[S-2]?S-1:S-2;t>=0;t--){if(i&1){const k=i>>1;if(pk[k]<0||P[s+t][q[k]]>P[pk[k]][q[k]])pk[k]=s+t}i-=B[t][i]}return pk}
// то же по второму слуху: ph — [класс, начало слова]; возвращает для каждого звука [начало, конец) в кадрах по 20 мс
function spans(B,f0,f1,ph){const st=[];ph.forEach(([c,w],i)=>{if(w)st.push([SIL,-1]);st.push([c,i])});st.push([SIL,-1]);const S=st.length,T=f1-f0;if(T<ph.length+1)return null;let a=new Float64Array(S).fill(-1e9);a[0]=B[f0][st[0][0]];if(st[0][0]===SIL)a[1]=B[f0][st[1][0]];const G=[new Uint8Array(S)];
  for(let t=1;t<T;t++){const b=new Float64Array(S),g=new Uint8Array(S),p=B[f0+t];for(let i=0;i<S;i++){let v=a[i],k=0;if(i&&a[i-1]>v){v=a[i-1];k=1}if(i>1&&st[i-1][1]<0&&a[i-2]>v){v=a[i-2];k=2}b[i]=v+p[st[i][0]];g[i]=k}a=b;G.push(g)}
  const r=ph.map(()=>[-1,-1]);for(let t=T-1,i=a[S-1]>=a[S-2]?S-1:S-2;t>=0;t--){const q=st[i][1];if(q>=0){r[q][0]=f0+t;if(r[q][1]<0)r[q][1]=f0+t+1}i-=G[t][i]}return r}
const WF=[[0.109,0.276,0.087,-0.091,0.461,-0.067,0.121,-0.083,-0.216,0.32,0.0,-0.62],[0.176,0.403,0.099,-0.295,0.194,0.084,-0.155,0.195,-0.625,0.58,0.194,1.298]],CUT=[[0,2,3],[0,1.5,3]];
const fuse=(y,hd)=>{const g=isV(y.u.c),m=Math.max(-20,y.m??-20),no=Math.max(-20,y.no??-20),s=y.s,f=[m,Math.max(0,m+4),no,Math.max(0,no+2),s,Math.max(0,s+1),Math.max(0,y.any),y.al===y.am?1:0,hd?0:1,Math.min(y.len,3),g?s:0,1],w=WF[+g];let z=0;for(let i=0;i<12;i++)z+=f[i]*w[i];return z};
class Reader{ // words — слова по порядку, out(w,verdict) — решение по слову
  constructor(words,start,out,o={}){this.ear=new Ear;this.path=new Path(words,start);this.W=words;this.out=out;this.n=0;this.done=new Map;this.soon=new Set;this.rt=new Map;this.pace=[];this.sh=new Map;this.lim=o.lim??2;this.D=[]}
  hear(A){if(A)for(let i=0;i<A.length;i+=32)(this.B||=[]).push(A.subarray(i,i+32))}
  feed(L,n,end,sil){this.ear.push(L,n);const q=this.ear.quiet(),hush=sil===undefined?q>32:sil>15&&q>14||q>50; // sil — сколько кадров подряд тихо
    if(end||hush)this.ear.shut();
    const R=this.ear.runs;let k=0;for(;this.n<R.length;this.n++,k++){const r=R[this.n],p=R[this.n-1];r.q=!p||r.s-p.e>9;this.path.step(r)}
    if(k||end||hush&&!this.idle){this.idle=hush;this.judge(end||hush,end)}if(k&&!hush)this.idle=false}
  judge(all,fin){const V=this.path.back(all),W=this.W,P=this.path;if(P.k-(P.z||0)>900){const v=V.findLast(x=>x.k1<P.k-400&&!x.x0);if(v){for(let i=P.z||0;i<v.k0;i++)P.pr[i]=null;P.z=v.k0}}
    this.V=V;let last=V.length-1;
    // путь уточнился, и слово больше не считается прочитанным: снимаем его оценку
    const here=new Set;V.forEach((v,j)=>{if(!this.lone(V,j,1))here.add(v.w)});for(const[g,k]of this.sh)if(k>(P.z||0)+40&&!here.has(g)){this.sh.delete(g);W[g].seen=0;for(const x of[...this.done.keys()])if(x.startsWith(g+':'))this.done.delete(x);this.out(W[g],{void:1,e:[]})}
    for(let j=0;j<V.length;j++){const v=V[j],w=W[v.w];if(P.z&&v.k0<=P.z)continue;const key=v.w+':'+v.k0;if(w.pre)continue;if(!v.it.some(x=>x[1]>=0&&!x[2])){if(j&&j<last-1&&!w.seen&&!this.done.has(key)&&v.it.length>=w.v[v.v].length){this.done.set(key,'-');this.put(w,v,this.absent(V[j-1],V[j+1],[w]))}continue}const lo=this.lone(V,j,all);if(lo)continue; // случайный заход в чужое место
      const full=j<last-1||j<last&&W[V[last].w]!==w&&V[last].it.length>(V[last].w===v.w+1?0:3),x=w.v[v.v],reach=v.it.reduce((a,z)=>z[2]?a:Math.max(a,z[0]+1),0);
      const cutoff=fin&&j===last&&reach<x.length;if(!full&&!(all&&reach>=x.length)&&!cutoff)continue;
      const sg=reach+'.'+v.v+'.'+v.it.length;if(this.done.get(key)===sg){if(j<last-1||all)this.soon.delete(key);continue}const again=this.done.has(key),sure=j<last-1||j<last&&V[last].it.length>3;if(again&&!all&&!(sure&&this.soon.has(key)))continue;if(sure||all)this.soon.delete(key);else this.soon.add(key); // решение меняется, если после паузы дослышали конец слова
      const e=this.check(V,j);if(cutoff){const q=x[reach].b;e.e=e.e.filter(z=>z.b<q);if(reach<x.length*.4){e.un=1;e.e=[]}else e.e.push({b:q,k:'e',m:0,t:'Конец слова не расслышан.'});e.ratio=Math.min(e.ratio,.4);e.qal=null}this.done.set(key,sg);this.rt.set(key,e.ratio); // после непонятного слова большой прыжок не считается пропуском
     
      let pj=j-1;while(pj>0&&this.lone(V,pj,1))pj--;const p=V[pj];if(p&&!W[p.w].pre&&v.w>p.w+1&&!(v.w>p.w+4&&(this.rt.get(p.w+':'+p.k0)??1)>.4)){const G=[];for(let g=p.w+1;g<v.w;g++)if(!(W[g].bas&&!w.bas)&&!W[g].seen)G.push(W[g]);if(G.length){const z=this.absent(p,v,G);for(const g of G)this.out(g,{...z,e:[]})}}
      this.put(w,v,e)}
    if(this.live){const L=[];for(let j=Math.max(0,last-2);j<=last;j++){const v=V[j],w=W[v.w];if(w.pre||w.seen||this.done.has(v.w+':'+v.k0)||this.lone(V,j,1))continue;const x=w.v[v.v];let n=-1;for(const z of v.it)if(z[1]>=0&&!z[2])n=Math.max(n,x[z[0]].b);if(n>=0)L.push([w,n])}this.live(L)}
    // после последнего узнанного слова ещё что-то звучало
    if(!fin||last<0)return;let t=last,n=0;const own=v=>{let q=0,z=0;for(let k=v.it.length-1;k>=0;k--){const[,g,ins]=v.it[k];if(g<0)continue;if(ins)q++;else{z=1;break}}return[q,z]};
    // последний заход назад почти ни в чём не совпал: это не повтор, а плохо слышное продолжение
    while(t>0&&V[t].w<=V[t-1].w&&W[V[t].w].i>=0&&!W[V[t].w].pre&&(this.rt.get(V[t].w+':'+V[t].k0)??1)>=.4){n+=V[t].it.filter(z=>z[1]>=0).length;t--}
    const v=V[t],w=W[v.w];if(w.pre)return;n+=own(v)[0];const h=v.it.find(z=>z[1]>=0&&!z[2]);if(this.B&&h&&t===last){const m=this.talk(h[1],h[1],1)/this.tempo()-vars(w)[0].reduce((s,u)=>s+(isM(u.c)?2:1),0)*1.2;if(m>3)n=Math.max(n,m)}for(let g=v.w+1;n>1&&g<W.length&&W[g].i===w.i&&!W[g].bas===!w.bas;g++){if(!W[g].seen)this.out(W[g],{un:1,e:[]});n-=vars(W[g])[0].length*.7}}
  put(w,v,e){const W=this.W,V=this.V,f=V.findIndex((x,j)=>!W[x.w].pre&&!this.lone(V,j,1));if(V[f]===v&&this.first!==v.w){this.first=v.w;const h=v.it.find(z=>z[1]>=0&&!z[2]);if(this.B&&h&&!w.bas){const p=V[f-1],ok=p&&W[p.w].pre?p.it.filter(z=>z[1]>=0&&!z[2]&&this.ear.runs[z[1]].c===W[p.w].v[p.v][z[0]].c):[];let n=this.talk(ok.length>p?.it.length*.7?ok.at(-1)[1]:0,h[1])-6,g=v.w-1;const T=this.tempo();for(;g>=0&&n>15&&!W[g].pre&&!W[g].bas&&(W[g].i===w.i||!w.n&&W[g].i===w.i-1);g--){if(!W[g].seen)this.out(W[g],{un:1,e:[]});n-=T*.8*vars(W[g])[0].reduce((s,u)=>s+(isM(u.c)?2:1),0)}if(g<v.w-1&&g>=0&&!W[g].pre&&!W[g].bas&&W[g].n<2)for(const i=W[g].i;g>=0&&W[g].i===i&&!W[g].pre&&!W[g].bas;g--)if(!W[g].seen)this.out(W[g],{un:1,e:[]})}} // начало аята звучало, но не узнано
    w.seen=1;if(this.B&&!e.un&&!e.skip&&e.ratio<.2){const h=v.it.filter(z=>z[1]>=0&&!z[2]).map(z=>z[1]);if(h.length>3){this.pace.push(this.talk(h[0],h.at(-1))/w.v[v.v].reduce((s,u)=>s+(isM(u.c)?2:1),0));if(this.pace.length>30)this.pace.shift()}}this.sh.set(v.w,v.k0);this.out(w,e)}
  // сколько речи (кадры по 20 мс) между двумя услышанными звуками
  talk(a,b,tail){const B=this.B,R=this.ear.runs;let n=0;for(let t=Math.max(0,R[a].s*2-16),z=tail?B.length:Math.min(B.length,R[b].e*2-14);t<z;t++){const f=B[t];let m=0;for(let i=1;i<32;i++)if(f[i]>f[m])m=i;n+=m!==SIL}return n}
  tempo(){const T=[...this.pace].sort((x,y)=>x-y);return T.length>2?T[T.length>>1]:5} // кадров на один звук у этого человека
  // слова нет среди услышанных: если речи там больше, чем нужно соседним словам, оно не расслышано, а если нет, пропущено
  absent(p,v,G){const h=x=>x.it.filter(z=>z[1]>=0&&!z[2]).map(z=>z[1]),a=h(p),b=h(v),L=w=>vars(w)[0].reduce((s,u)=>s+(isM(u.c)?2:1),0),W=this.W;if(!this.B||!a.length||!b.length||a[0]>b.at(-1))return{skip:1,e:[]};
    const q=this.tempo();return this.talk(a[0],b.at(-1))>=q*(L(W[p.w])+L(W[v.w])+.6*G.reduce((s,w)=>s+L(w),0))?{un:1,e:[]}:{skip:1,e:[]}}
  // одно-два слова далеко от места чтения, а потом чтение идёт дальше как было: это не переход, а неверно сказанные слова
  lone(V,j,all){const far=(x,y)=>Math.abs(V[x].w-V[y].w)>8;let a=j,b=j;while(a>0&&j-a<3&&!far(a,a-1))a--;while(b<V.length-1&&b-j<3&&!far(b,b+1))b++;if(!a||b-a>1||this.W[V[a-1].w].pre)return 0;if(b===V.length-1)return all?0:1;return far(a-1,b+1)?0:1}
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
    const o={e:E,ratio:bad/x.length,v:v.v,cut,m:v};if(this.B&&o.ratio<=.45)this.weigh(x,v,o);return o}
  // приметы каждого звука слова для второй проверки
  marks(v,e){const R=this.ear.runs,P=this.ear.P,B=this.B,x=this.W[v.w].v[v.v];if(!B||e.cut)return null;const ks=v.it.filter(z=>!z[2]&&z[1]>=0).map(z=>z[1]);if(!ks.length)return null;
    const a=Math.min(...ks),b=Math.max(...ks),q=[],own=[];x.forEach((u,j)=>{const it=v.it.find(z=>z[0]===j&&!z[2]&&z[1]>=0),got=it&&R[it[1]].c===u.c?R[it[1]].n:0,n=Math.max(1,Math.min(got||(isM(u.c)?2:u.n),9));for(let k=0;k<n;k++){q.push(ID[u.c]);own.push(j)}});
    const s0=a?R[a-1].e+1:Math.max(0,R[a].s-6),e0=b+1<R.length?R[b+1].s:Math.min(P.length,R[b].e+8),pk=peaks(P,s0,e0,q);if(!pk)return null;
    // соседние слова помогают точнее найти края
    const la=Math.max(0,a-3),rb=Math.min(R.length-1,b+3),ph=[],X=[];for(let k=la;k<a;k++)if(R[k].c in CL)ph.push([CL[R[k].c],0]);if(ph.length)ph[0][1]=1;x.forEach((u,j)=>{if(!(u.c in CL))return;X.push([j,ph.length]);ph.push([CL[u.c],X.length===1])});for(let k=b+1,z=1;k<=rb;k++)if(R[k].c in CL){ph.push([CL[R[k].c],z]);z=0}
    const f0=Math.max(0,(la?R[la].s:R[la].s-3)*2-20),f1=Math.min(B.length,(rb<R.length-1?R[rb].e*2-13:R[rb].e*2-6)),sp=f1>f0?spans(B,f0,f1,ph):null;if(!sp)return null;
    const out=[];for(const[j,h]of X){const u=x[j],[t0,t1]=sp[h];if(t0<0)continue;const c=u.c==='ں'?'ن':u.c==='۾'?'م':u.c,A=PAIR[c],k0=CL[u.c],o={j,u,len:t1-t0,t0,pk:pk[own.lastIndexOf(j)]};out.push(o);if(!A&&!isM(u.c))continue;
      const M=new Float64Array(32);if(A)for(let t=t0;t<t1;t++)for(let k=0;k<31;k++)M[k]+=B[t][k]/(t1-t0);let v2=-20,al=0,any=-20;if(A)for(let k=0;k<31;k++)if(k!==k0){const z=M[k]-M[k0];if(z>any)any=z;if(A.includes(k<28?CO[k]:VW[k-28])&&z>v2){v2=z;al=k}}o.s=v2;o.any=any;o.al=al<28?CO[al]:VW[al-28];
      const i0=own.indexOf(j),i1=own.lastIndexOf(j),l=Math.max(0,i0-3),r=Math.min(q.length-1,i1+3),ta=l?pk[l-1]+1:Math.max(s0,pk[l]-6),tb=r+1<q.length?pk[r+1]:Math.min(e0,pk[r]+8);if(tb-ta<2)continue;const Q=q.slice(l,r+1),b0=like(P,ta,tb,Q);o.m=-20;
      for(const al of A||''){const z=Q.slice();for(let k=i0;k<=i1;k++)z[k-l]=ID[al];const n=x[j+1];if(LONG[c]&&n?.c===LONG[c])for(let k=own.indexOf(j+1);k<=own.lastIndexOf(j+1);k++)if(k-l<z.length)z[k-l]=ID[LONG[al]];const d=like(P,ta,tb,z)-b0;if(d>o.m){o.m=d;o.am=al}}
      o.no=like(P,ta,tb,Q.filter((_,t)=>t+l<i0||t+l>i1))-b0}
    return out}
  // общий вывод двух проверок: z — насколько похоже на ошибку в этом звуке
  weigh(x,v,o){const U=o.fine=this.marks(v,o);if(!U)return;const R=this.ear.runs;o.dim=[];o.heard=x.map((u,j)=>{const it=v.it.find(z=>z[0]===j&&!z[2]&&z[1]>=0);return it&&R[it[1]].c===u.c?R[it[1]].n:0});
    for(const y of U){const u=y.u,b=u.b;if(isM(u.c)){const p=U.find(q=>q.j===y.j-1&&isV(q.u.c)),d=y.len+(p?p.len:0);if(d<=5&&(y.no??-20)>-8&&!o.e.some(e=>e.b===b&&e.k==='m'))o.e.push({b,k:'m',m:0,t:size(u,1,u.c)?.t||'Мадд короче, чем нужно.'});continue}
      if(!PAIR[u.c])continue;if(x[y.j+1]?.c==='ڇ'&&'بجد'.includes(u.c)&&!o.e.some(e=>e.b===b))(o.qal||=[]).push({b,c:u.c,t:y.pk*4-31});
      const g=isV(u.c),z=y.z=fuse(y,o.heard[y.j]);const k=g?'v':'c',at=o.e.filter(e=>e.b===b&&e.k===k);
      if(at.length)continue;
      if(z>CUT[+g][1]){const a=y.al===y.am||y.s>0?y.al:y.am||y.al;o.e.push({b,k,m:z>CUT[+g][2]?9:1,t:g?`Нужно сказать ${VA[u.c]}, а прозвучала ${VN[a]}.`:`Нужно ${cn(u.c)}, а прозвучало ${a}.`})}else if(z>CUT[+g][0])o.dim.push(b)}}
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
const FILES={'litert.js':['cffb7bebb9411e21',279036],'litert.bin':['8d93740ccce5a15e',3055522],'rapid.js':['43bc8c66b43e0463',278825],'rapid.bin':['4979df13afe8a08f',3089385],'proc.bin':['65ba6f5d767288f5',23364],'ref.bin':['c7c16a60ee5edc2b',447459],'ear.js':['5a58cf11faf846ff',58518],'s1.bin':['db01cc963f625167',500080],'m0.bin':['919054a7941fff30',15022100],'m1.bin':['fc58d193d7b85822',15022100],'m2.bin':['59207face78ed010',15022098]};
const NEED=['ref.bin','proc.bin','litert.js','litert.bin','m0.bin','m1.bin','m2.bin'],FROM=['https://lisan-arabic.github.io/kalyam/t/','https://raw.githubusercontent.com/lisan-arabic/kalyam/main/src/t/'],BOX='kalyam-tilawa',key=f=>`https://tilawa.kalyam/${f}?h=${FILES[f][0]}`;
// ускоренный вариант движка для процессоров, которые его умеют; если проба не сошлась, берётся обычный
const RAPID=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11]),SIG=[-11.739,-12.689,-13.094,-13.322,-13.414,-13.5,-13.498,-13.487,-13.504,-13.478,-13.474,-13.489,-13.504],NL=[['litert.js','litert.bin'],['rapid.js','rapid.bin']];let eng=0;const engine=n=>{eng=n;NEED.splice(2,2,...NL[n])};try{if(WebAssembly.validate(RAPID))engine(1)}catch{}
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
const h=c.h,$=s=>document.querySelector(s),KL=['','tko','tkr','tku','tkd'];let QW=[],last=null,row=[],W=null,ref=null,on='',msg='',ST=new Map,ER=new Map,cx=null,ms=null,lock=null,R=null,job=0,pg=0,seen=0,lvl=0,cnt={n:0,bad:new Set},busy=0,warm=0,lastR=0;
const can=()=>c.AUD&&!!(window.isSecureContext&&navigator.mediaDevices?.getUserMedia&&window.Worker&&window.WebAssembly&&window.DecompressionStream&&window.crypto?.subtle&&(window.AudioContext||window.webkitAudioContext));
const S=()=>{const k=c.S().kt||={};if(k.eng===0&&eng)engine(0);return k};
/* цвет: текст не меняется ни на один знак. Каждая буква получает свой <span>, и соединения букв при этом сохраняются.
   Красить участок поверх текста (CSS Highlight) нельзя: телефон срезает всё, что выходит за прямоугольник буквы, и в «لَا» пропадает лям. */
const pos=new Map,letters=i=>{if(!pos.has(i)){const t=c.A()[i].x,L=[...t.matchAll(LET)].map(m=>m.index);pos.set(i,L.map((p,k)=>{const z=t.indexOf(' ',p),e=L[k+1]??t.length;return[p,z>=0&&z<e?z:e]}))}return pos.get(i)};
const el=k=>typeof k==='string'?document.querySelector(`.kx .kb[data-bas="${k.slice(1)}"]`):document.querySelector(`.kx .ay[data-i="${k}"]`);
function range(e,a,b){const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.kan')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),r=new Range;let p=0,n,s=0;while(n=w.nextNode()){const q=p+n.length;if(!s&&a<q){r.setStart(n,a-p);s=1}if(s&&b<=q){r.setEnd(n,b-p);return r}p=q}return null}
// буквы в отдельных span: node.l[j] — все кусочки буквы j
const texts=e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.kan')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}),r=[];let n;while(n=w.nextNode())r.push(n);return r};
function wrap(e,L){if(e.l)return e.l;const R=L.map(()=>[]);let p=0,j=0;for(const n of texts(e)){const t=n.data,q=p+t.length,f=document.createDocumentFragment();let x=p;while(j<L.length&&L[j][1]<=p)j++;for(let k=j;k<L.length&&L[k][0]<q;k++){const a=Math.max(p,L[k][0]),b=Math.min(q,L[k][1]);if(a>x)f.append(t.slice(x-p,a-p));const s=document.createElement('span');s.textContent=t.slice(a-p,b-p);R[k].push(s);f.append(s);x=b}if(x<q)f.append(t.slice(x-p));n.replaceWith(f);p=q}return e.l=R}
const dye=(R,j,v)=>{for(const s of R[j])if(s.className!==KL[v])s.className=KL[v]};
// соединяет ли этот телефон буквы через границу span: слово с span и без должно занимать одно и то же место
let whole;const joins=()=>{if(whole!==undefined)return whole;const d=document.createElement('div'),W=['ٱلضَّآلِّينَ','لَا','ٱلۡمُسۡتَقِيمَ','عَلَيۡهِمۡ','أَنۢبِـُٔونِي'];d.className='q';d.lang='ar';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;visibility:hidden;white-space:nowrap;font-size:80px;top:0;inset-inline-start:0;width:max-content';document.body.append(d);whole=true;
  for(const t of W){const m=f=>{d.replaceChildren(f());return d.getBoundingClientRect().width},a=m(()=>document.createTextNode(t)),b=m(()=>{const f=document.createElement('span'),L=[...t.matchAll(LET)].map(m=>m.index);f.append(...L.map((p,k)=>{const s=document.createElement('span');s.textContent=t.slice(p,L[k+1]??t.length);return s}));return f});if(Math.abs(a-b)>.6)whole=false}d.remove();return whole};
let ink=0;function paint(){ink=0;const V=[];for(const[k,s0]of ST){let s=s0;for(const[w,n]of LV)if(kOf(w)===k){const[a,b]=span(w);if(s===s0)s=s0.slice();for(let j=a;j<=Math.min(b,n);j++)if(!s[j])s[j]=4}
    const e=el(k);if(e)V.push([e,letters(typeof k==='string'?0:k),s])}
  if(joins()){for(const e of document.querySelectorAll('.kx .ay,.kx .kb'))if(e.l&&!V.some(x=>x[0]===e))e.l.forEach((_,j)=>dye(e.l,j,0));for(const[e,L,s]of V){const R=wrap(e,L);for(let j=0;j<L.length;j++)dye(R,j,s[j]||0)}return}
  over(V)}
// запасной путь для телефонов, где span рвёт соединение: обычный текст остаётся внизу целым, а сверху лежит его копия, окрашенная полосами
function over(V){document.querySelectorAll('.kco').forEach(x=>x.remove());const Q=new Map,C=['','#0f7a3a','#c8201c','#0f7a3a','#5d9c78'],D=['','#62d18c','#ff7a6b','#62d18c','#8fbfa3'],dark=matchMedia('(prefers-color-scheme:dark)').matches;const th=document.documentElement.dataset.theme,K=(th?th==='dark':dark)?D:C;
  for(const[e,L,s]of V){const q=e.closest('.q');if(!q)continue;const B=Q.get(q)||[];Q.set(q,B);const o=q.getBoundingClientRect(),t=texts(e).map(n=>n.data).join(''),T=j=>{const a=t[L[j][0]],b=L[j+1]&&L[j][1]===L[j+1][0]?t[L[j+1][0]]:'';return a==='ل'&&'اأإآٱ'.includes(b||'-')};
    const z=[...s];for(let j=0;j+1<L.length;j++)if(T(j)){const v=[z[j],z[j+1]].sort((a,b)=>[0,2,4,3,1][b]-[0,2,4,3,1][a]);z[j]=z[j+1]=[2,3,4,1,0].find(x=>v.includes(x))} // лям с алифом красятся вместе
    let a=-1;for(let j=0;j<=L.length;j++){const v=z[j]||0;if(a>=0&&(j===L.length||v!==z[a]||L[j-1][1]!==L[j][0])){const r=range(e,L[a][0],L[j-1][1]);for(const c of r?.getClientRects()||[])if(c.width>.5)B.push([z[a],c.left-o.left,c.top-o.top,c.width,c.height]);a=-1}if(a<0&&v&&j<L.length)a=j}}
  for(const[q,B]of Q){const d=q.cloneNode(true);d.removeAttribute('data-bas');d.querySelectorAll('.ay').forEach(x=>{x.className=x.className.replace(/\b(on|hi)\b/g,'');for(const n of['data-i','data-a','role','tabindex'])x.removeAttribute(n)});d.classList.add('kco');d.setAttribute('aria-hidden','true');d.style.cssText=`top:${q.offsetTop}px;left:${q.offsetLeft}px;width:${q.offsetWidth}px;background:${B.map(([v,x,y,w,g])=>`linear-gradient(${K[v]},${K[v]}) ${x}px ${y}px/${w}px ${g}px no-repeat`).join(',')};-webkit-background-clip:text;background-clip:text`;
    for(const[v,x,y,w,g]of B)if(v===3){const i=document.createElement('u');i.style.cssText=`left:${x}px;top:${y+g*.78}px;width:${w}px`;d.append(i)}q.after(d)}}
const soon=()=>{if(!ink){ink=1;requestAnimationFrame(paint)}};
/* решения по словам */
const kOf=w=>w.bas?'b'+w.bas:w.i,span=w=>{const L=letters(w.bas?0:w.i),t=c.A()[w.bas?0:w.i].x,s=t.lastIndexOf(' ',L[Math.min(w.b,L.length-1)][0])+1;let a=w.b,b=w.b;const e=t.indexOf(' ',L[a][0]);while(b+1<L.length&&(e<0||L[b+1][0]<e))b++;return[a,b,t.slice(s,e<0?t.length:e)]};
let wait=[],LV=[];
// след: буквы бледно зеленеют сразу, как прозвучали, а решение по слову приходит следом
const trail=L=>{if(!known||on!=='listen')L=[];else L=L.filter(([w])=>w.i===last.i||w.i===last.i+1);const f=x=>x.map(([w,n])=>kOf(w)+'.'+w.n+'.'+n).join();if(f(L)===f(LV))return;LV=L;for(const[w]of L){const k=kOf(w);if(!ST.get(k))ST.set(k,new Uint8Array(letters(w.bas?0:w.i).length))}soon()};
const HERE=1.8,LOST='Не узнаю это место. Читай с начала аята на этой странице.';let known=0,far=0,score=0;const lost=()=>{known=far=0;score=-2.5;row=[];wait=[];say(LOST)};
function verdict(w,e,sure){const k=kOf(w);if(e.void){wait=wait.filter(x=>x[0]!==w);const s=ST.get(k);if(s&&cnt.n&&s.slice(...span(w).slice(0,2).map((x,i)=>x+i)).some(x=>x)){const[a,b]=span(w);s.fill(0,a,b+1);ER.get(k)?.delete(w.n);cnt.bad.delete(k+':'+w.n);cnt.n--;soon()}return}if(!ST.get(k))ST.set(k,new Uint8Array(letters(w.bas?0:w.i).length));if(!ER.get(k))ER.set(k,new Map);
  // Сначала место на странице подтверждается похожими словами. До этого слова ждут и не теряются, а потом красятся все сразу.
  // Когда место известно, слово рядом показывается всегда. Много непохожих подряд значит, что читают другое место
  const gone=e.skip||e.un,bad=!gone&&e.ratio>.5,flush=()=>{const L=wait;wait=[];for(const[x,y]of L)if(x.i===w.i||x.i===w.i-1||!y.skip&&!y.un&&y.ratio<.35)verdict(x,y,1)};
  if(!sure){
    if(known){const near=last&&(w.i===last.i&&!w.bas===!last.bas&&w.n>=last.n-4&&w.n<=last.n+6||w.i===last.i+1&&w.n<3);
      if(gone){wait.push([w,e]);return}
      if(bad&&!near){wait.push([w,e]);if(++far>2)lost();return}
      far=0;if(bad)row.push(w);else row=[];if(row.length>5){for(const x of row)verdict(x,{void:1});lost();return}flush()}
    else{const n=vars(w)[0].length;wait.push([w,e]);if(wait.length>24)wait.shift();score=Math.max(-3,score+(gone?-.4:bad?-1:e.ratio<.35?(n>4?1:.4):-.2));if(score<HERE){if(score<=-2.5&&msg!==LOST)say(LOST);return}known=1;far=0;row=[];last=w;flush();soon();return}}
  cnt.n++;last=w;color(w,e);if(e.qal){for(const q of e.qal)W?.postMessage({a:'q',t:q.t,q:QW.push([w,e,q,R])-1});e.qal=null}
  if(!w.bas)turn(w);if(msg!==HI)say(HI);soon()}
function color(w,e){const k=kOf(w),[a,b]=span(w),s=ST.get(k),m=ER.get(k);if(!s||!m)return;s.fill(e.skip?2:e.un?3:1,a,b+1);const bad=[];if(e.un)bad.push({b:a,t:'Не расслышал это слово. Прочитай его ещё раз.',all:1,un:1,may:true});if(e.skip)bad.push({b:a,t:'Это слово пропущено или сказано иначе.',all:1});for(const x of e.e){const j=Math.min(b,Math.max(a,x.b));s[j]=x.m!==undefined&&x.m<4&&s[j]!==2?3:2;bad.push({...x,b:j,may:s[j]===3})}
  for(const x of e.dim||[]){const j=Math.min(b,Math.max(a,x));if(s[j]===1)s[j]=4}
  if(bad.length){m.set(w.n,{w,e:bad});cnt.bad.add(k+':'+w.n)}else{m.delete(w.n);cnt.bad.delete(k+':'+w.n)}}
// ответ о калькале приходит чуть позже остального
function rebound(d){if(d.q===null){if(on==='end')finish();return}const x=QW[d.q];QW[d.q]=0;if(!x||x[3]!==R||!R)return;const[w,e,q]=x;if(!(d.z>1.5))return;e.e.push({b:q.b,k:'q',m:d.z>3?9:1,t:`Нужна калькала: у буквы ${q.c} короткий отскок в конце, без гласной.`});color(w,e);soon()}
const HI='Слушаю';
function turn(w){const p=c.V().kp;if(p&&w.i>c.T.to(p)&&w.i<=c.T.to(Math.min(604,p+1))){c.page(p+1);return}const e=el(w.i);if(!e)return;const L=letters(w.i),r=range(e,...L[Math.min(w.b,L.length-1)])?.getBoundingClientRect();if(r&&r.bottom>innerHeight-130)scrollBy({top:r.bottom-innerHeight*.35,behavior:'smooth'})}
/* запуск */
const say=t=>{msg=t;const e=$('#kcs');if(e)e.textContent=t};
const sub=(t,p)=>{const e=$('#kcd');if(e)e.innerHTML=`<p>${h(t)}</p>${p>=0?`<progress max="100" value="${p}"></progress>`:''}`;else say(t)};
async function load(show){if(W&&ref)return;S();const id=++job,all=NEED.reduce((a,f)=>a+FILES[f][1],0);let got=0;const alive=()=>id===job,tick=n=>{got+=n;if(show&&alive())sub(`Скачиваю: ${MB(got)} из ${MB(all)} МБ`,got/all*100)};
  const B={};for(const f of NEED)B[f]=await file(f,tick,alive);if(!alive())throw Object.assign(Error('ушли'),{gone:1});if(show)sub('Готовлю, это несколько секунд',100);else say('Готовлю');navigator.storage?.persist?.().catch(()=>{});
  ref=new Ref(JSON.parse(new TextDecoder().decode(await unzip([B['ref.bin']]))));const[proc,wasm,model,js]=[await unzip([B['proc.bin']]),await unzip([B[NL[eng][1]]]),await unzip([B['m0.bin'],B['m1.bin'],B['m2.bin']]),new TextDecoder().decode(B[NL[eng][0]])];
  const src=await(await fetch('t/ear.js')).text();if(await sum(new TextEncoder().encode(src))!==FILES['ear.js'][0])throw Error('ear.js');const sluh=await(await fetch('t/s1.bin')).arrayBuffer(),u=URL.createObjectURL(new Blob([src],{type:'text/javascript'})),w=new Worker(u);if(await sum(sluh)!==FILES['s1.bin'][0])throw Error('s1.bin');URL.revokeObjectURL(u);
  try{warm=await new Promise((ok,no)=>{const t=setTimeout(()=>no(Error('долго')),90000);w.onerror=e=>{clearTimeout(t);no(Error(e.message||'поток'))};w.onmessage=e=>{clearTimeout(t);const d=e.data;if(d.err)return no(Error(d.err));if(d.sig&&SIG.length&&d.sig.some((x,i)=>!(Math.abs(x-SIG[i])<.1))&&eng)return no(Error('проба'));ok(d.ready)};w.postMessage({a:'init',js,wasm,proc,model,sluh},[wasm.buffer,proc.buffer,model.buffer])})}catch(x){w.terminate();if(!eng)throw x;S().eng=0;c.save();return load(show)}
  if(!alive()){w.terminate();throw Object.assign(Error('ушли'),{gone:1})}
  w.onerror=null;w.onmessage=heard;W=w;S().ok=1;c.save()}
function heard({data:d}){if(d.err){c.toast('Проверка остановилась. Нажми на микрофон ещё раз.');free();return}if(d.q!==undefined){rebound(d);return}if(!R||!on)return;if(on==='end'&&!ms)late();lastR=d.lag;if(d.ms)warm+=(d.ms-warm)*.1;R.hear(d.B);R.feed(d.L,d.n,d.end,d.sil);if(on==='listen'){const e=$('#kcv');if(e)e.style.transform=`scale(${1+Math.min(.45,d.level*3)})`;if(d.lag>1.5)say('Догоняю, не спеши');else if(msg!==HI&&!/узнаю/.test(msg))say(HI)}if(d.end)W.postMessage({a:'q',q:null})}
const words=p=>{const A=c.A(),a=c.T.from(p),b=c.T.to(Math.min(604,p+7)),L=[...ISTI.map((x,n)=>({...x,pre:1,b:0,n})),...(a?ref.ayah(0).map(w=>({...w,pre:2})):[])];for(let i=a;i<=b;i++){const bas=A[i].v===1&&i&&A[i].s!==9;if(bas)ref.ayah(0).forEach(w=>L.push({...w,bas:A[i].s}));ref.ayah(i).forEach((w,n)=>L.push({...w,sk:!n&&bas?4:0}))}return L};
async function mic(){const X=window.AudioContext||window.webkitAudioContext;try{cx=new X({sampleRate:16000})}catch{cx=new X()}cx.resume?.();
  const st=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:false,noiseSuppression:false,autoGainControl:true}});if(!on){st.getTracks().forEach(t=>t.stop());return}ms=st;let src;try{src=cx.createMediaStreamSource(st)}catch{cx.close?.();cx=new X();src=cx.createMediaStreamSource(st)}await cx.resume?.();
  const r=new Slow(cx.sampleRate),put=b=>{if((on==='listen'||on==='end')&&W&&ms){const z=r.go(b);if(z.length)W.postMessage({a:'pcm',b:z})}};
  if(cx.audioWorklet){const u=URL.createObjectURL(new Blob([WL],{type:'text/javascript'}));await cx.audioWorklet.addModule(u);URL.revokeObjectURL(u);const n=new AudioWorkletNode(cx,'kalyam-mic',{numberOfOutputs:0});n.port.onmessage=e=>put(e.data);src.connect(n);cx.keep=n}
  else{const n=cx.createScriptProcessor(4096,1,1);n.onaudioprocess=e=>put(new Float32Array(e.inputBuffer.getChannelData(0)));src.connect(n);n.connect(cx.destination);cx.keep=n}
  st.getTracks()[0].onended=()=>{if(on==='listen')stop()}}
const deaf=()=>{ms?.getTracks().forEach(t=>t.stop());ms=null;cx?.close?.().catch?.(()=>{});cx=null;lock?.release?.().catch?.(()=>{});lock=null};
async function go(show){if(on)return;c.quiet();on='load';clear();bar();try{
    await load(show);if(on!=='load')return;if(show){if(!$('#kcd'))return free();c.hide()}pg=c.V().kp;if(!pg)return free();say('Включаю микрофон');W.postMessage({a:'reset'});await mic();if(on!=='load')return deaf();
    cnt={n:0,bad:new Set};known=far=score=0;row=[];last=null;wait=[];const a0=c.T.from(pg),a1=c.T.to(pg);R=new Reader(words(pg),w=>w.pre?(w.n?1e9:w.pre===2?.2:0):w.i<a0||w.i>a1?1e9:w.sk&&!w.n?.3:w.n?2:0,verdict,{lim:2});R.live=trail;LV=[];on='listen';say(HI);bar();if(joins())for(const e of document.querySelectorAll('.kx .ay,.kx .kb'))wrap(e,letters(e.dataset.i===undefined?0:+e.dataset.i)); // вся страница размечается сразу, чтобы строки не сдвигались при чтении
    navigator.wakeLock?.request?.('screen').then(l=>{on?lock=l:l.release()}).catch(()=>{})
  }catch(e){const L=on;deaf();on='';bar();if(e.gone)return;const t=e.net?'Не скачалось. Проверь интернет и нажми ещё раз: скачанное сохранено.':/NotAllowed|Security|Permission/.test(e.name)?'Нет доступа к микрофону. Разреши его в настройках телефона для «Калям».':/NotFound|NotReadable|Overconstrained/.test(e.name)?'Микрофон занят или не найден.':'Проверка не запустилась. Закрой другие приложения и попробуй снова.';if(L)c.sheet(`<div role="dialog" aria-label="Проверка чтения"><h2>Не получилось</h2><p>${t}</p><p class="mut">${h(e.net||e.name==='NotAllowedError'?'':String(e.message||e).slice(0,120))}</p><div class="row"><button class="go wide" data-a="close">Понятно</button></div></div>`)}}
function stop(){if(on==='load'){job++;on='';deaf();bar();return}if(on!=='listen')return;on='end';say('Проверяю последние слова');bar();clearTimeout(busy);const id=job;busy=setTimeout(()=>{deaf();if(on!=='end'||id!==job)return;W?.postMessage({a:'end'});late()},document.hidden?0:500)}
const late=()=>{clearTimeout(busy);busy=setTimeout(()=>{if(on==='end')finish()},20000)};
const free=()=>{clearTimeout(busy);deaf();if(on==='load')job++;on='';R=null;bar()};
const clear=()=>{LV=[];ST.clear();ER.clear();cnt={n:0,bad:new Set};soon()};
const away=()=>{if(on||ST.size){free();clear()}};
function finish(){clearTimeout(busy);if(known||score>=0&&wait.some(([,e])=>e.ratio<=.5))for(const[x,y]of wait)verdict(x,y,1);wait=[];LV=[];on='';R=null;soon();bar();total()}
const LW=()=>[...ER].flatMap(([k,m])=>[...m.values()].map(x=>({k,...x}))).sort((a,b)=>a.w.i-b.w.i||a.w.n-b.w.n);
const plural=(n,a,b,d)=>{const x=n%10,y=n%100;return`${n} ${x===1&&y!==11?a:x>1&&x<5&&(y<12||y>14)?b:d}`};
function total(){const L0=LW(),sure=x=>x.e.some(z=>!z.may),L=[...L0.filter(sure),...L0.filter(x=>!sure(x))],N=L0.filter(sure).length,V=L.length-N,n=[...ST.values()].reduce((a,s)=>a+s.some(x=>x),0);if(!cnt.n)return c.sheet(`<div role="dialog" aria-label="Итог"><h2>${score<0?'Это другое место':'Ничего не расслышано'}</h2><p>${score<0?'Чтение не похоже на эту страницу. Открой нужную и начни с начала аята.':'Держи телефон ближе и читай вслух с начала любого аята на странице.'}</p><div class="row"><button class="go wide" data-a="close">Понятно</button></div></div>`);
  c.sheet(`<div role="dialog" aria-label="Итог" class="kct"><h2>${N?'Ошибки: '+N:V?'Проверь слова: '+V:'Ошибок не услышано'}</h2><p>Проверено ${plural(n,'аят','аята','аятов')}. ${N&&V?`Ещё ${plural(V,'слово','слова','слов')} под вопросом. `:''}${L.length?'Нажми на слово, чтобы узнать, что исправить.':''}</p><div class="kcw">${L.slice(0,40).map(x=>`<button data-a="kcx" data-n="${L0.indexOf(x)}" lang="ar" class="ar${sure(x)?'':' kcm'}">${h(span(x.w)[2])}</button>`).join('')}</div><p class="mut">Приложение может ошибаться. Последнее слово за учителем.</p><div class="row"><button class="go wide" data-a="close">К странице</button></div></div>`)}
/* объяснение ошибки */
function why(k,x){const A=c.A(),i=x.w.bas?0:x.w.i,L=letters(i),[a,b,t]=span(x.w),off=A[i].x.lastIndexOf(' ',L[a][0])+1,bad=new Set(x.e.flatMap(z=>z.all?Array.from({length:b-a+1},(_,j)=>a+j):z.b));
  // слово показывается целиком и без изменений, цвет ставится поверх
  c.sheet(`<div role="dialog" aria-label="Что исправить" class="kcy"><p class="q${c.qf(A[i])} kcq" lang="ar" id="kcq">${h(t)}</p><ul>${x.e.map(z=>`<li>${z.all?'':`<span class="ar" lang="ar">${h(A[i].x.slice(...L[z.b]))}</span>`}<span>${arr(z.may&&!z.un&&z.k!=='e'?'Возможно: '+z.t[0].toLowerCase()+z.t.slice(1):z.t)}</span></li>`).join('')}</ul><div class="row">${x.w.bas?'':`<button class="go" data-a="kca" data-i="${i}">Послушать аят</button>`}<button data-a="close">Закрыть</button></div></div>`);
  const n=$('#kcq');if(!n)return;const v=j=>bad.has(j)?x.e.some(z=>(z.all||z.b===j)&&!z.may)?2:3:1;
  if(joins()){const R=wrap(n,L.slice(a,b+1).map(([x,y])=>[x-off,y-off]));for(let j=a;j<=b;j++)dye(R,j-a,v(j))}else n.classList.add(x.e.some(z=>!z.may)?'tkr':'tku')}
const arr=t=>h(t).replace(/[\u0600-\u06ff]+/g,m=>`<span class="ar" lang="ar">${m}</span>`);
// нажали на страницу: если под пальцем слово с замечанием, объясняем его
function tap(ev,i){const m=ER.get(i);if(!m?.size||!ev)return false;const q=document.caretPositionFromPoint?.(ev.clientX,ev.clientY),r=q?{n:q.offsetNode,o:q.offset}:(z=>z&&{n:z.startContainer,o:z.startOffset})(document.caretRangeFromPoint?.(ev.clientX,ev.clientY));const e=el(i);if(!r||!e?.contains(r.n)||r.n.nodeType!==3)return false;
  const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let p=0,n;while((n=w.nextNode())&&n!==r.n)p+=n.length;p+=r.o;const L=letters(i);for(const x of m.values()){const[a,b]=span(x.w);if(p>=L[a][0]-1&&p<=L[b][1]){why(i,x);return true}}return false}
/* окно перед первым включением и сведения */
const notice=`<div class="kcn"><p>${RUA}</p><p class="ar" lang="ar" dir="rtl">${ARA}</p></div>`;
async function ask(){S();const got=(await have()).length===NEED.length;c.sheet(`<div role="dialog" aria-label="Проверка чтения"><h2>Проверка чтения</h2><p>Читай вслух. Верные буквы станут зелёными, ошибки красными, сомнительные подчёркнутыми. Нажми на слово с ошибкой и узнаешь, что исправить.</p>${notice}<p>${got?'':`Один раз скачается ${SIZE()} МБ. `}Голос остаётся в телефоне и никуда не отправляется.</p><div id="kcd" aria-live="polite"></div><div class="row"><button class="go wide" data-a="kcy" id="kcg">${got?'Начать':'Скачать и начать'}</button></div><div class="row"><button class="wide" data-a="kcn">Не сейчас</button></div></div>`)}
async function info(){S();const n=(await have()).length;c.sheet(`<div role="dialog" aria-label="О проверке чтения"><h2>О проверке чтения</h2>${notice}<p>Проверяются буквы, огласовки, мадд, шадда, гунна и калькала букв ب ج د по чтению Хафса от Асима. Твёрдость и мягкость букв и калькала ق ط не проверяются.</p><p>Зелёная буква звучит верно, красная с ошибкой, подчёркнутая под вопросом. Бледно-зелёная похожа на верную, но слышно было плохо.</p><p class="mut">Распознавание: Quran Muaalem, автор obadx, <a href="${FROM[0]}LICENSE.txt" target="_blank" rel="noopener">лицензия QML 1.1</a>. Голос остаётся в телефоне.${warm?` Скорость на этом телефоне: ${(520/warm).toFixed(1).replace('.',',')} (нужно больше 1).`:''}</p>${n?`<div class="row"><button class="wide" data-a="kcdel">Удалить скачанное, ${SIZE()} МБ</button></div>`:''}<div class="row"><button class="go wide" data-a="close">Закрыть</button></div></div>`)}
const tools=()=>on?`<button data-a="kcm" id="kcm" class="go kcon" aria-label="Закончить чтение"><i id="kcv"></i>${SQ}</button><span id="kcs" class="kcs" role="status">${h(msg)}</span>`:'';
const btn=()=>can()?`<button data-a="kcm" id="kcm" aria-label="Проверить моё чтение">${MIC}</button>`:'';
const bar=()=>{document.body.classList.toggle('kcis',!!on);c.bar()};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&on==='listen')stop()});addEventListener('resize',()=>{if(ST.size&&whole===false)soon()});
const act={kcm:async()=>{if(on)return stop();if(!S().ok||(await have()).length<NEED.length)return ask();go(false)},kcy:()=>{const b=$('#kcg');if(on)return;if(b)b.disabled=true;go(true)},kcn:()=>{free();c.hide()},kcx:d=>{const x=LW()[+d.n];if(x)why(x.k,x)},kca:d=>{c.hide();c.seq(+d.i)},kci:info,
  kcdel:async()=>{free();W?.terminate();W=null;ref=null;try{await caches.delete(BOX)}catch{}S().ok=0;c.save();c.hide();c.toast('Удалено')}};
return{act,btn,tools,tap,can,paint:soon,on:()=>on,free,clear,busy:()=>!!on,row:()=>can()?'<button class="rowbtn" data-a="kci"><b>О проверке чтения</b><span>Как работает микрофон и чего он не проверяет</span></button>':'',away,T:{joins,whole:v=>whole=v,texts,wrap,dye,letters,fin:()=>{on='end';finish()},ST,ER,cnt:()=>cnt,verdict,words,load,file,S:Slow,ms:()=>warm,go,feed:b=>W.postMessage({a:'pcm',b}),reader:()=>R}}};
window.TilawaCore={PAIR,CL,AB,ID,Ref,Ear,Path,Reader,tell,size,like,vars,ISTI,isV,isM,NN,unit};
})();
