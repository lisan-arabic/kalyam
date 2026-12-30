// Голоса диалогов: у каждого героя свой, женщине женский, мужчине мужской.
// Диалоги приложения и история записаны заранее (v/*.mp3, указатель data/voice.json). Свой текст из книги читает телефон.
window.Voice=c=>{
const nz=t=>String(t).normalize('NFC').replace(/[\u064b-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ؤ/g,'و').replace(/[^\u0621-\u064a ]/g,' ').replace(/\s+/g,' ').trim();
const FEM=new Set('مريم زينب سعاد هند ايمان امل حنان سوسن ابتسام سهام احلام الهام رباب هاجر سمر سحر نور عبير كوثر نوال منال امال اماني تهاني رنا دينا لينا ريما مها رشا ندا شذا دانيا رانيا داليا ماريا مايا لميا ديما دنيا هيا سيرين ياسمين نسرين شيرين نرمين جيهان رزان افنان وجدان بيان اسيل اريج عهود خلود ورود زهور غدير تغريد ريم رغد رهف شهد جود مي ليان جنان جمان مرام وئام هيام سلسبيل تسنيم انعام وداد فاتن صابرين نادين بتول عفاف انصاف ميسون بدور ملاك سندس بلقيس اسيا ام اخت بنت عجوز عروس اختي امي بنتي ابنتي جدتي هي فتاه'.split(' '));
const MEN=new Set('حمزة طلحة اسامة معاوية عبيدة قتادة خليفة عكرمة عقبة حذيفة عروة ربيعة عطية ثعلبة علقمة ميسرة حارثة زرارة شحاتة شحادة سلامة عبادة جمعة نعمة علاء ضياء بهاء براء عطاء زكرياء موسى عيسى يحيى مصطفى مرتضى مجتبى فتى علامة'.split(' '));
const word=n=>{let w=nz(n).split(' ')[0]||'';if(w==='يا')w=nz(n).split(' ')[1]||'';return w};
// пол героя по имени или роли: مَلِكَة, الْأُمُّ, الطَّالِبَة женские, أَحْمَد, الطَّالِب мужские
function sex(n){if(S().vs?.[nz(n)])return S().vs[nz(n)];const w=word(n),b=w.replace(/^ال(?=..)/,''),r=nz(n).split(' ')[1]||'';
  for(const x of[w,b]){if(MEN.has(x)||MEN.has(x.replace(/ه$/,'ة')))return'm';if(FEM.has(x))return'f'}
  return/(ة|اء|ى)$/.test(b)||/..ه$/.test(b)&&!/(الله|عبده|طه)$/.test(b)||/^(الاولى|الثانية|الثالثة)$/.test(r)?'f':'m'}
const S=c.S,NAME=/^\s*([^:؟.،!\n]{1,24}?)\s*:\s*/;
// кто говорит каждую строку: имя перед двоеточием, а строка без имени продолжает прежнего героя
function cast(X){let p='',d=0;return X.map(x=>{const m=NAME.exec(x.a);let t=x.a;if(m&&nz(m[1])){p=m[1].trim();t=x.a.slice(m[0].length)}else if(/^\s*[-–—•]/.test(x.a)){p='— '+(d++%2+1);t=x.a.replace(/^\s*[-–—•]+\s*/,'')}return{...x,n:p,t}})}
const people=L=>[...new Set(L.map(x=>x.n).filter(Boolean))];

/* ---------- записи ---------- */
let IX={},au=null,url='',run=0,on=null,wait=0,cur=null;const PK=new Map();
const has=x=>!!(x&&x.v&&IX[x.v]?.[x.i]);
async function piece(x){let b=PK.get(x.v);if(!b){const r=await fetch('v/'+x.v+'.mp3');if(!r.ok)throw new Error('нет записи');b=await r.arrayBuffer();if(PK.size>2)PK.delete(PK.keys().next().value);PK.set(x.v,b)}const[o,n]=IX[x.v][x.i];if(b.byteLength<o+n)throw new Error('запись неполная');return new Blob([b.slice(o,o+n)],{type:'audio/mpeg'})}
const tell=i=>{cur=i<0?null:i;on?.(i)};
function stop(){run++;clearTimeout(wait);if(au){au.onended=au.onerror=null;au.pause()}try{window.speechSynthesis?.cancel()}catch{}try{window.Phone?.talk?.('[]',0)}catch{}try{c.tts()?.stop?.()}catch{}const f=on;on=null;cur=null;f?.(-1)}
function tape(L,k){const me=run;if(!au){au=new Audio();if(!window.Phone){au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';au.play().catch(()=>{})}} // iPhone разрешает звук только прямо в момент нажатия
  const fail=()=>{if(me!==run)return;if(c.phone())return spk(L.slice(k),L[k].j);stop();c.toast('Запись не загрузилась. Проверь интернет и попробуй ещё раз.')};
  const step=async()=>{if(me!==run)return;if(k>=L.length)return stop();let b;try{b=await piece(L[k])}catch{return fail()}if(me!==run)return;
    if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(b);au.onended=()=>{if(me!==run)return;k++;wait=setTimeout(step,k<L.length?380:0)};au.onerror=fail;au.src=url;tell(L[k].j);au.play().catch(e=>{if(me===run&&e.name!=='AbortError')e.name==='NotAllowedError'?stop():fail()})};
  step()}

/* ---------- голоса телефона ---------- */
const isF=n=>/ar-xa-x-ar[cz]\b|smtf\d|laila|layla|mariam|maryam|amina|salma|zariyah|hoda|fatima|sana\b|female|woman/i.test(n),isM=n=>!isF(n)&&/ar-xa-x-ar[de]\b|smtm\d|maged|majed|majid|tari[kq]|naayf|hamed|shakir|\bmale|\bman\b/i.test(n);
function list(){try{if(window.Phone?.voices)return JSON.parse(window.Phone.voices())}catch{}try{return speechSynthesis.getVoices().filter(v=>/^ar/i.test(v.lang)).map(v=>({n:v.name,net:!v.localService,v}))}catch{return[]}}
// n-й герой своего пола: сначала разные голоса, а когда их не хватает, тот же голос выше или ниже
function pick(g,n,A){const own=A.filter(v=>g==='f'?isF(v.n):isM(v.n)).sort((a,b)=>!!a.net-!!b.net);
  if(own.length)return{v:own[n%own.length],p:[1,g==='f'?1.18:.84,g==='f'?.88:1.14][Math.floor(n/own.length)%3]};
  const v=A.filter(v=>!v.net)[0]||A[0],F=v?isF(v.n):!!window.Phone,M=v&&isM(v.n);return{v,p:(g==='f'?F?[1,1.18,.88]:M?[1.5,1.7,1.35]:[1.35,1.55,1.2]:F?[.7,.6,.8]:M?[1,.84,1.14]:[.85,.72,.95])[n%3]}}
function plan(L,all=L){const A=list(),P={},k={f:0,m:0};for(const n of people(all)){const g=sex(n);P[n]=pick(g,k[g]++,A)}return L.map(x=>({...(P[x.n]||{p:1}),t:x.t,g:x.n?sex(x.n):'',j:x.j}))}
function spk(L,j0,all){const me=run,Q=plan(L,all),end=()=>{if(me===run)stop()},go=i=>{if(me===run)tell(Q[i].j)};
  if(window.Phone?.talk){window.__talk=(id,i)=>{if(id!==me)return;i<0?end():go(i)};return window.Phone.talk(JSON.stringify(Q.map(q=>({t:q.t,v:q.v?.n||'',p:q.p}))),me)}
  if(Q.some(q=>q.v)){Q.forEach((q,i)=>{const u=new SpeechSynthesisUtterance(q.t);if(q.v?.v){u.voice=q.v.v;u.lang=q.v.v.lang}else u.lang='ar';u.rate=.8;u.pitch=q.p;u.onstart=()=>go(i);if(i===Q.length-1)u.onend=u.onerror=end;speechSynthesis.speak(u)});keep=Q;return}
  const t=c.tts();if(!t)return end();const VC={f:['airy','glassy'],m:['buttery','rounded']},nm=[...new Set(Q.map(q=>q.g+q.p))];go(0);
  const T=Q.map((q,i)=>({id:String(i),text:q.t,voice:(VC[q.g]||VC.m)[nm.indexOf(q.g+q.p)%2]}));try{t.onLine?.(({id})=>{if(me===run&&id!=null&&Q[+id])go(+id)})}catch{}
  Promise.resolve(t.speak(t.onLine?T:Q.map(q=>q.t).join('\n'),{language:'ar',rate:.8})).then(end,end)}
let keep=null; // без ссылки браузер может оборвать длинное чтение

// X — все строки диалога, a..b — какие прочитать; f(j) сообщает, какая строка звучит, -1 — конец
function play(X,a,b,f){stop();const all=cast(X).map((x,j)=>({...x,j})),L=all.slice(a,b+1);if(!L.length)return;on=f;tell(a);if(L.every(has))tape(L,0);else if(c.phone())spk(L,a,all);else stop()}
return{init:x=>{IX=x||{}},has,can:X=>X.length>0&&X.every(has),play,stop,cast,people,sex,busy:()=>cur!==null,flip:n=>{(S().vs||={})[nz(n)]=sex(n)==='f'?'m':'f'},_:{list,plan}}};
