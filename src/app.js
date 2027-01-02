{
/* Текст Корана здесь только показывается. Он лежит в data/quran.json и нигде не изменяется. */
const $=(s,r=document)=>r.querySelector(s),h=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const app=$('#app'),sheet=$('#sheet');
const DAY=864e5,GAP=[0,1,3,7,16,35,75,150];
const day=(d=new Date())=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const week=()=>{const d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);return day(d)};
const TABS=[['lesson','Урок'],['games','Игры'],['quran','Коран'],['class','Друзья'],['me','Я']],OLD={today:'lesson',lessons:'lesson',forms:'forms'};
const PRON=['я','ты (мужчине)','ты (женщине)','он','она','вы двое','они двое (м.)','они двое (ж.)','мы','вы (мужчинам)','вы (женщинам)','они (м.)','они (ж.)'];
const PAR=['أَنَا','أَنْتَ','أَنْتِ','هُوَ','هِيَ','أَنْتُمَا','هُمَا','هُمَا','نَحْنُ','أَنْتُمْ','أَنْتُنَّ','هُمْ','هُنَّ'];
const TENSE=['Прошедшее','Настоящее','Будущее','Повеление'],IMP=[1,2,5,9,10];
const WHO=[['мужчине','يَا أَخِي',0],['женщине','يَا أُخْتِي',1],['мальчику','يَا بُنَيَّ',0],['девочке','يَا بُنَيَّتِي',1],['двоим','أَنْتُمَا',2],['мужчинам','يَا إِخْوَتِي',3],['женщинам','يَا أَخَوَاتِي',4]];
const PHR=[
['Мир тебе','السَّلَامُ عَلَيْكَ|السَّلَامُ عَلَيْكِ|السَّلَامُ عَلَيْكُمَا|السَّلَامُ عَلَيْكُمْ|السَّلَامُ عَلَيْكُنَّ'],
['Как дела?','كَيْفَ حَالُكَ؟|كَيْفَ حَالُكِ؟|كَيْفَ حَالُكُمَا؟|كَيْفَ حَالُكُمْ؟|كَيْفَ حَالُكُنَّ؟'],
['Откуда ты?','مِنْ أَيْنَ أَنْتَ؟|مِنْ أَيْنَ أَنْتِ؟|مِنْ أَيْنَ أَنْتُمَا؟|مِنْ أَيْنَ أَنْتُمْ؟|مِنْ أَيْنَ أَنْتُنَّ؟'],
['Ты студент?','هَلْ أَنْتَ طَالِبٌ؟|هَلْ أَنْتِ طَالِبَةٌ؟|هَلْ أَنْتُمَا طَالِبَانِ؟|هَلْ أَنْتُمْ طُلَّابٌ؟|هَلْ أَنْتُنَّ طَالِبَاتٌ؟'],
['Где ты живёшь?','أَيْنَ تَسْكُنُ؟|أَيْنَ تَسْكُنِينَ؟|أَيْنَ تَسْكُنَانِ؟|أَيْنَ تَسْكُنُونَ؟|أَيْنَ تَسْكُنَّ؟'],
['Что ты хочешь?','مَاذَا تُرِيدُ؟|مَاذَا تُرِيدِينَ؟|مَاذَا تُرِيدَانِ؟|مَاذَا تُرِيدُونَ؟|مَاذَا تُرِدْنَ؟'],
['Садись, пожалуйста','اِجْلِسْ مِنْ فَضْلِكَ|اِجْلِسِي مِنْ فَضْلِكِ|اِجْلِسَا مِنْ فَضْلِكُمَا|اِجْلِسُوا مِنْ فَضْلِكُمْ|اِجْلِسْنَ مِنْ فَضْلِكُنَّ'],
['Прочитай урок','اِقْرَأِ الدَّرْسَ|اِقْرَئِي الدَّرْسَ|اِقْرَآ الدَّرْسَ|اِقْرَؤُوا الدَّرْسَ|اِقْرَأْنَ الدَّرْسَ'],
['Не бойся','لَا تَخَفْ|لَا تَخَافِي|لَا تَخَافَا|لَا تَخَافُوا|لَا تَخَفْنَ'],
['Что ты делал вчера?','مَاذَا فَعَلْتَ أَمْسِ؟|مَاذَا فَعَلْتِ أَمْسِ؟|مَاذَا فَعَلْتُمَا أَمْسِ؟|مَاذَا فَعَلْتُمْ أَمْسِ؟|مَاذَا فَعَلْتُنَّ أَمْسِ؟'],
['Куда пойдёшь завтра?','إِلَى أَيْنَ سَتَذْهَبُ غَدًا؟|إِلَى أَيْنَ سَتَذْهَبِينَ غَدًا؟|إِلَى أَيْنَ سَتَذْهَبَانِ غَدًا؟|إِلَى أَيْنَ سَتَذْهَبُونَ غَدًا؟|إِلَى أَيْنَ سَتَذْهَبْنَ غَدًا؟'],
['Да благословит тебя Аллах','بَارَكَ اللهُ فِيكَ|بَارَكَ اللهُ فِيكِ|بَارَكَ اللهُ فِيكُمَا|بَارَكَ اللهُ فِيكُمْ|بَارَكَ اللهُ فِيكُنَّ'],
['Да воздаст тебе Аллах благом','جَزَاكَ اللهُ خَيْرًا|جَزَاكِ اللهُ خَيْرًا|جَزَاكُمَا اللهُ خَيْرًا|جَزَاكُمُ اللهُ خَيْرًا|جَزَاكُنَّ اللهُ خَيْرًا']].map(([r,f])=>({r,f:f.split('|')}));

const FRAZ=new Map(),PAIR=new Map();                        // фразы с пропуском; противоположные и близкие слова
let GOAL={},Q=[],LEM=[],UNITS=[],BOOK=null,VERB={},A=[],TOK=0;      // данные
let STORY=[],PIC={};
let WORDS=[],BYL=new Map(),ROOT=new Map(),KIN=new Map(),AT=new Map();  // слова и связи с Кораном
let S={w:{},my:[],unit:'1-1',xp:0,wk:week(),wxp:0,days:{},duels:{},nick:'',les:0,ep:0,t:0};
let V={tab:'lesson'},run=null,timer=0,db=null,uid=null,canShare=false,players=[],tts=null,dl=null;
const draft={};
const KEY='arabic-quran-v1';
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY))||{})}catch{}

/* ---------- сохранение ---------- */
let sv=0,tl=0;
function save(){
  S.t=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}
  if(PH){clearTimeout(tl);tl=setTimeout(remTell,400)}clearTimeout(sv);sv=setTimeout(push,2500);
}
let busy=false,again=false,loaded=false;
async function push(){
  if(!db||!uid||!loaded)return;if(busy){again=true;return}busy=true;
  try{await db.doc('data/users/'+uid+'/progress').set(JSON.parse(JSON.stringify(S)))}catch{}
  if(S.nick)try{const d=Object.fromEntries(Object.entries(S.duels).slice(-20));
    await db.doc('players/'+uid).set({nick:S.nick,wk:week(),wxp:S.wk===week()?S.wxp:0,xp:S.xp,known:count(3),streak:streak(),duels:d,...(rmOut_?{r:rmOut_}:{})});canShare=true}catch{canShare=false}
  busy=false;if(again){again=false;push()}
}
function merge(o){
  if(!o||typeof o!=='object')return;
  for(const[k,v]of Object.entries(o.w||{}))if(!S.w[k]||(v.t||0)>(S.w[k].t||0))S.w[k]=v;
  for(const m of o.my||[])if(!S.my.some(x=>x.a===m.a))S.my.push(m);
  for(const d of o.dl||[])if(!(S.dl||[]).some(x=>x.i===d.i))S.dl=[...(S.dl||[]),d];
  for(const l of o.ls||[]){const i=(S.ls||[]).findIndex(x=>x.i===l.i);if((S.lx||[]).includes(l.i))continue;if(i<0)S.ls=[...(S.ls||[]),l].sort((a,b)=>a.i-b.i);else if((l.t||0)>(S.ls[i].t||0))S.ls[i]=l}S.td={...o.td,...S.td};S.srt={...o.srt,...S.srt};if(o.ck){const c=S.ck||={d:{},f:[],n:[]};for(const[k,v]of Object.entries(o.ck.d||{}))if(+v>(c.d[k]||0))c.d[k]=+v;for(const k of['f','n'])c[k]=[...new Set([...c[k],...(o.ck[k]||[])])]}S.g=S.g||o.g;VB.join(o.vb);KR.join(o);calm();for(const[k,v]of Object.entries(o.days||{}))S.days[k]=Math.max(S.days[k]||0,+v||0);S.rem=S.rem||o.rem;S.rc=S.rc||o.rc;S.goal={...o.goal,...S.goal};S.lk=S.lk||o.lk;S.duels={...o.duels,...S.duels};S.pid=S.pid||o.pid;S.rm=S.rm||o.rm;if(o.pg){const g=S.pg||={};for(const k of['rec','win'])for(const[x,v]of Object.entries(o.pg[k]||{}))if(+v>(g[k]?.[x]||0))(g[k]||={})[x]=+v;if(o.pg.esc){const M=e=>e?.r||(e?.n?{room1:{t:e.t,n:e.n,z:e.z}}:{}),a=g.esc||={},A=a.r=M(a),B=M(o.pg.esc);for(const k in B){const q=A[k]||={},b=B[k];q.n=Math.max(q.n||0,b.n||0);q.z=q.z||b.z;if(b.t&&(!q.t||b.t<q.t))q.t=b.t}a.n=Math.max(a.n||0,o.pg.esc.n||0);a.z=a.z||o.pg.esc.z}g.art||=o.pg.art}for(const k of['fx','d3'])S[k]=Math.max(S[k]||0,o[k]||0);S.ac={...o.ac,...S.ac};S.xp=Math.max(S.xp,o.xp||0);S.les=Math.max(S.les||0,o.les||0);S.ep=Math.max(S.ep||0,o.ep||0);
  if(o.wk===week())S.wxp=S.wk===o.wk?Math.max(S.wxp,o.wxp||0):o.wxp,S.wk=o.wk;
  if((o.t||0)>S.t||!S.nick){S.nick=o.nick||S.nick;if((o.t||0)>S.t)S.unit=o.unit||S.unit}
}
async function connect(){
  if(!window.claude?.use)return;
  claude.use('tts').then(t=>{tts=t}).catch(()=>{});claude.use('downloads').then(t=>{dl=t}).catch(()=>{});
  try{
    const[d,u]=await Promise.all([claude.use('db'),claude.use('user')]);if(!d||!u)return;
    db=d;uid=await u.id();if(!uid)return;
    const s=await db.doc('data/users/'+uid+'/progress').get();
    if(s.exists)merge(s.data());
    loaded=true;index();if(!run)render();
    rmConnect();db.collection('players').onSnapshot(q=>{players=q.docs.map(x=>({id:x.id,...x.data()}));rmWeb?.();if(V.tab==='class'&&!run&&!S.rm&&document.activeElement?.tagName!=='INPUT')render()},()=>{});
    push();
  }catch{}
}

/* ---------- слова ---------- */
const bare=s=>s.normalize('NFC').replace(/[\u064b-\u065f\u0670\u0640]/g,'');
const norm=s=>bare(s).replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[ءؤئ]/g,'');
function index(){
  WORDS=[];BYL=new Map();ROOT=new Map();
  for(const u of UNITS)for(const w of u.w)WORDS.push(w),w.u=u.id;
  for(const m of S.my)WORDS.push(m);
  // остальные слова учебника: ищутся, учатся отдельной кнопкой, основной урок темы не удлиняют
  if(BOOK){const has=new Map(WORDS.map(w=>[w.a,w]));for(const u of UNITS)u.x=[];for(const u of UNITS)for(const x of BOOK[u.id]||[]){let w=has.get(x.a);if(!w&&x.r){w=x;w.u=u.id;w.x=1;has.set(w.a,w);WORDS.push(w)}if(w&&x.n&&!w.n)w.n=x.n;if(w&&!u.x.includes(w))u.x.push(w)}}
  // слова серий, которых нет в темах учебника
  const own=new Set(WORDS.map(w=>w.a));for(const e of STORY)for(const[a,r,,,l,k]of e.w||[])if(r&&!own.has(a)){own.add(a);WORDS.push({a,r,l:l?[l]:[],k:k||'',u:'st'})}
  FM=SX=KV=null;
  for(const w of[...WORDS.filter(w=>!w.x),...WORDS.filter(w=>w.x)]){for(const l of w.l||[])if(!BYL.has(l))BYL.set(l,w);if(w.k){if(!ROOT.has(w.k))ROOT.set(w.k,[]);ROOT.get(w.k).push(w)}}
}
/* ---------- новые слова из диалогов ---------- */
let FM=null;
const TKN=/[\u0621-\u063a\u0641-\u0652\u0670\u0671]+/g,nf=s=>bare(s).replace(/[أإآٱ]/g,'ا').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ى/g,'ي');
// служебные слова и обращения в список новых не попадают
const SKIP=new Set('يا ما ماذا لماذا هل من مَن في عن علي الي لا لم لن نعم هو هي هم انا انت نحن انتم هذا هذه ذلك تلك هنا هناك اين كيف متي كم ان انه اني لكن او ام ثم قد مع كان كانت الله لله اللهم لي لك له لها عليكم السلام وعليكم معي معك فيه فيها اي الذي التي ايضا الان'.split(' ').map(nf));
// по форме из диалога находим слово темы: начальная форма, множественное число, формы глагола, приставки и окончания
// буквы одинаковые, а огласовки разные: جَدِّي «мой дедушка» и جِدِي «найди» это разные слова
const vow=s=>{const o=[];for(const c of s.normalize('NFC')){if(/[\u0621-\u063a\u0641-\u064a\u0671]/.test(c))o.push([c,'']);else if(o.length&&/[\u064b-\u0652]/.test(c))o[o.length-1][1]+=c}return o};
const pickF=(t,n,l)=>{if(!l)return null;t=t.normalize('NFC');const a=vow(t).slice(n),V=/[\u064e-\u0650\u0652]/,ok=(f,w)=>{const b=vow(f),im=(w.v||VERB[w.a])&&/[\u0621-\u064a]\u0652$/.test(t)&&a.length===b.length?a.length-2:99;for(let i=0;i<b.length-1&&i<a.length-1&&i<im;i++){const x=a[i][1],y=b[i][1];if(!x||!y||/[اىآ]/.test(a[i][0]+b[i][0])&&i)continue;const u=V.exec(x)?.[0],v=V.exec(y)?.[0];if(u&&v&&u!==v&&!(i===0&&/[اٱ]/.test(a[0][0]+b[0][0])))return 0;if(/\u0651/.test(x)!==/\u0651/.test(y)&&!(i===0&&n))return 0}return 1};return(l.find(([f,w])=>ok(f,w))||[])[1]||null};
function known(t){
  if(!FM){FM=new Map();const add=(f,w)=>{const k=nf(f);if(!k)return;const l=FM.get(k);if(!l)FM.set(k,[[f,w]]);else if(!l.some(x=>x[0]===f&&x[1]===w))l.push([f,w])};for(const w of WORDS){add(w.a,w);if(w.p)w.p.split(/[،,/]/).forEach(p=>add(p.trim(),w))}for(const w of WORDS)if(w.n)add(w.n,w);for(const[a,...f]of[['أَب','أَبِي','أَبُو','أَبَا','أَبُوهُ','أَبَاهُ','أَبُوكَ','أَبِيهِ'],['أَخ','أَخِي','أَخُو','أَخَا','أَخُوهُ','أَخَاهُ','أَخُوكَ','أَخِيهِ']])if(byA(a))f.forEach(x=>add(x,byA(a)));for(const w of WORDS)if(VERB[w.a])for(const fs of VERB[w.a])for(const f of fs)add(f,w)}
  const x=nf(t),P=['','ال','و','ف','ب','ل','س','وال','بال','فال','كال','لل','وس','ول'],E=['','ه','ها','هم','هما','ك','كم','ي','نا','ني','ا'];
  for(const p of P){if(!x.startsWith(p))continue;const y=x.slice(p.length);for(const e of E){if(e&&!y.endsWith(e))continue;const z=e?y.slice(0,-e.length):y;if((p||e)&&z.length<3)continue;const w=pickF(t,p.length,FM.get(z))||z.endsWith('ت')&&pickF(t,p.length,FM.get(z.slice(0,-1)+'ة'))||!e&&z.endsWith('ة')&&z.length>3&&pickF(t,p.length,FM.get(z.slice(0,-1)));if(w)return w}}
  return null}
// убрать «ال» и окончание, чтобы осталась форма для словаря
const lemma=t=>{let x=t.normalize('NFC');const m=/^[وفب]?[\u064b-\u0652]*[اٱ][\u064b-\u0652]*ل[\u064b-\u0652]*(?=[\u0621-\u064a]{1}[\u064b-\u0652]*[\u0621-\u064a])/.exec(x);if(m&&bare(x).length>4)x=x.slice(m[0].length).replace(/^(.)([\u064b-\u0650\u0652]?)\u0651([\u064b-\u0650\u0652]?)/,'$1$2$3');return x.replace(/[\u064b-\u0650\u0652]+$/,'').replace(/([\u064b\u064c\u064d])?ا$/,(z,q)=>q?'':z)};
function parseDlg(text){const ls=text.split('\n').map(l=>l.trim()).filter(Boolean),seen=new Set(ls.flatMap(l=>(/^([^:؟.،]{1,24}):/.exec(l)?.[1].match(TKN)||[]).map(nf))),o=[];let kn=0;
  ls.forEach((l,i)=>{for(const f of l.replace(/^[^:؟.،]{1,24}:/,'').match(TKN)||[]){const n=nf(f);if(n.length<2||SKIP.has(n)||seen.has(n))continue;seen.add(n);const w=known(f);const a=w?w.a:lemma(f);if(o.some(x=>nf(x.a)===nf(a)))continue;if(w&&sOf(w)>1){kn++;continue}o.push({f,i,w,a,r:w?w.r:''})}});return{ls,o,kn}}
// источник слов: серия истории или диалог урока; w: слово, реплика, форма в реплике
const srcE=n=>{const e=STORY[n];return e&&e.w&&{k:'e'+n,t:`Серия ${n+1}. ${e.t}`,w:e.w.map(([a,,i,f])=>({w:byA(a),f,a:e.x[i].a||e.x[i].o[0],r:e.x[i].r||e.x[i].q})).filter(x=>x.w)}};
const srcD=d=>({k:'d'+d.i,t:d.n,u:d.u,x:d.x,w:d.w.map(([a,i,f])=>({w:byA(a),f,a:d.x.split('\n')[i]||'',r:''})).filter(x=>x.w)});
const src=k=>k[0]==='l'?(L=>L&&srcL(L))((S.ls||[]).find(l=>'l'+l.i===k)):k[0]==='e'?srcE(+k.slice(1)):(d=>d&&srcD(d))((S.dl||[]).find(d=>String(d.i)===k.slice(1)));
const fresh=s=>s.w.filter(x=>!sOf(x.w));
const srcs=()=>[...(S.dl||[]).filter(d=>d.u===S.unit).map(srcD),...Array.from({length:Math.min(S.ep||0,STORY.length)},(_,i)=>srcE(S.ep-1-i)),...(S.dl||[]).filter(d=>d.u!==S.unit).map(srcD)].filter(Boolean);
const hl=(a,f,g)=>a.split(' ').map(t=>t===f||!a.split(' ').includes(f)&&t.includes(f)?(g?'……':`<mark>${h(t)}</mark>`):g?t:h(t)).join(' ');
const words5=n=>n%10===1&&n%100!==11?'слово':n%10>1&&n%10<5&&(n%100<12||n%100>14)?'слова':'слов';
const lnCard=x=>({w:x.w,card:1,ln:hl(x.a,x.f),lr:x.r});
// слова, к которым «ال» и окончания имён не ставят
const NOTN=new Set('بعد قبل كل لكن ولكن كما بكم عند بين امام خلف وراء فوق تحت ايضا الان اذن اذا حول دون سوي غير مثل حيث لان جدا فقط بعض نفس نعم معا الا لما كما لماذا هكذا عندما بينما'.split(' '));
// пропуск в диалоге: варианты в той же форме, что и нужное слово; строки о вере не трогаем
function lnGap(x,all){if(holy(x.a))return null;const cl=t=>t.replace(/^[^\u0621-\u0671]+|[.،؟؛:!»«"()\s]+$/g,''),f=cl(x.f),sh=shape(f,x.w),o=[f],no=new Set([nf(f),...toks(x.a).map(nf)]),add=y=>{y=y&&cl(y);if(y&&o.length<4&&!no.has(nf(y))){no.add(nf(y));o.push(y)}},V=!!VERB[x.w.a],clean=w=>{const k=nf(w.a).replace(/\u0670/g,'');return!SHY.test(k)&&!minor(w.a)&&!NOTN.has(k)&&!holy(w.a)},L=shuf(all.filter(z=>z.w!==x.w&&!same(z.w,x.w)&&clean(z.w)&&!holy(z.f))),W=shuf([...(unit(x.w.u)?.w||[]),...bookOf(x.w.u),...shuf(WORDS).slice(0,60)]).filter(w=>w!==x.w&&!same(w,x.w)&&clean(w));
  if(sh)for(const w of[...L.map(z=>z.w),...W]){if(o.length>3)break;add(recast(sh,f,w))}
  if(o.length<4&&!sh&&!VERB[x.w.a]&&!minor(f))for(const z of L)if(!VERB[z.w.a]&&!minor(z.f)&&tail(cl(z.f))===tail(f)&&/^ال/.test(nf(z.f))===/^ال/.test(nf(f))&&!shape(cl(z.f),z.w)?.p)add(z.f);
  if(o.length<4)return null;return{w:x.w,q:x.r||x.w.r,h:'Вставь слово в диалог',gap:x.a.split(' ').map(t=>cl(t)===f||t.includes(x.f)?t.replace(cl(t)===f?f:x.f,'……'):t).join(' '),good:f,o:shuf(o),ar:1,why:x.a}}
// тренировка: по три слова, сначала знакомство в реплике, потом проверка, в конце весь диалог с пропусками
function talk(k){const s=src(k);if(!s)return;const f=fresh(s).slice(0,6),nk=s.w.filter(x=>sOf(x.w)!==3),ws=f.length?f:shuf(nk.length?nk:s.w).slice(0,8),qs=[];if(!ws.length)return;
  for(let i=0;i<ws.length;i+=3){const g=ws.slice(i,i+3);if(f.length)qs.push(...g.map(lnCard));qs.push(...shuf(g).map(x=>qHard(x.w)))}
  qs.push(...ws.filter(x=>x.a).map(x=>lnGap(x,s.w)).filter(Boolean),...shuf(ws).map(x=>canSpell(x.w)&&Math.random()<.5?qSpell(x.w):qHard(x.w,1)));start(qs,{title:s.t,...(s.ls?{ls:s.ls,lk:'learn'}:s.u?{back:s.u}:{})})}
const chips=s=>`<div class="chips">${s.w.map(x=>`<button data-a="word" data-w="${h(x.w.a)}"><span class="ar s${sOf(x.w)}" lang="ar">${h(x.w.a)}</span><small>${h(x.w.r)}</small></button>`).join('')}</div>`;
const talkBtn=s=>{const n=fresh(s).length;return`<button class="${n?'go':''} wide" data-a="talk" data-k="${s.k}">${n?`Учить новые слова: ${n}`:'Повторить слова'}</button>`};
const talkRow=()=>{const s=srcs().find(x=>fresh(x).length);if(!s)return'';const n=fresh(s).length;return`<button class="rowbtn hot" data-a="talk" data-k="${s.k}"><b>Новых слов из диалога: ${n}</b><span>${h(s.t)}</span></button>`};
// раздел в теме: диалоги урока
function dlgHtml(u){const D=(S.dl||[]).filter(d=>d.u===u.id),n=V.dn;
  if(n&&n.u===u.id)return`<section class="dlg"><h3>Новые слова диалога</h3><p>${n.o.length?'Проверь перевод. Где перевода нет, впиши его. Лишнее слово убери.':'Новых слов нет, ты знаешь весь диалог.'}${n.kn?` Уже знаешь: ${n.kn}.`:''}</p>${n.o.map((x,i)=>`<div class="dw"><input class="ar" dir="rtl" lang="ar" data-dn="${i}" data-f="a" value="${h(x.a)}" aria-label="Слово" ${x.w?'readonly':''}><input data-dn="${i}" data-f="r" value="${h(x.r)}" placeholder="перевод" aria-label="Перевод" ${x.w?'readonly':''} autocomplete="off"><button data-a="dnrm" data-i="${i}" aria-label="Убрать слово">✕</button></div>`).join('')}<div class="row end"><button data-a="dnno">Отмена</button>${n.o.length?'<button class="go wide" data-a="dnok">Сохранить и учить</button>':''}</div><p id="dmsg" aria-live="polite"></p></section>`;
  return`<section class="dlg"><h3>Диалог</h3>${D.map(d=>{const s=srcD(d);return`<article><b>${h(d.n)}</b>${chips(s)}<details><summary>Текст диалога</summary><p class="ar" lang="ar" style="white-space:pre-line">${h(d.x)}</p></details><div class="row">${talkBtn(s)}<button data-a="dlrm" data-i="${d.i}">Удалить</button></div></article>`}).join('')}
  <div><label for="dlg">Вставь арабский текст диалога или только новые слова. Незнакомые слова приложение найдёт само.</label><textarea id="dlg" rows="5" dir="rtl" lang="ar" class="ar">${h(draft.dlg||'')}</textarea><div class="row"><button class="sun" data-a="dnew">Найти новые слова</button></div></div><p id="dmsg" aria-live="polite"></p></section>`}
const sOf=w=>S.w[w.a]?.s||0,isNew=w=>!sOf(w)||!!S.w[w.a].nw, // nw: отмечено «учу» в проверке, но урок его ещё не показывал
  count=n=>WORDS.filter(w=>sOf(w)===n).length;
const unit=id=>id==='my'?{id:'my',ru:'Мои слова',ar:'كَلِمَاتِي',w:S.my.filter(m=>m.u==='my')}:UNITS.find(u=>u.id===id);
const suraW=n=>[...new Set(Q[n-1].f.map(l=>BYL.get(l)).filter(Boolean))];
const wordsOf=id=>[...(unit(id)?.s?suraW(unit(id).s):unit(id)?.w||[]),...(id==='my'?[]:S.my.filter(m=>m.u===id))];
const uName=u=>u.id==='my'?u.ru:u.b==='Q'?u.ru:u.b==='S'?`Сура ${u.n}. ${u.ru}`:`Книга ${u.b}, тема ${u.n}. ${u.ru}`;
function setS(w,s){const{nw,...o}=S.w[w.a]||{e:0};S.w[w.a]={...o,s,q:0,b:s===3?6:0,d:s===3?far():Date.now(),t:Date.now()};if(!s)S.w[w.a].d=0;save()}
const setNew=w=>{setS(w,1);S.w[w.a].nw=1};
// «Знаю» убирает слово из уроков: вернётся один раз через пару месяцев, и только в «Повторить»
const far=()=>inDays(60+Math.random()*30|0);
// раньше отмеченное вручную возвращалось уже завтра: такие слова уходят на тот же долгий срок
const calm=()=>{let n=0;for(const o of Object.values(S.w))if(o.s===3&&o.b<3){o.b=6;o.d=far();o.t=Date.now();n++}if(n)save()};
function xp(n){if(S.rm){S.rm.p=(S.rm.p||0)+n;rmPut()}if(S.wk!==week()){S.wk=week();S.wxp=0}S.xp+=n;S.wxp+=n;S.days[day()]=(S.days[day()]||0)+n}
// счёт растёт не чаще раза в день: зелёный цвет только после верных ответов в три разных дня;
// если слово было знакомо до урока (верно в проверке), хватает двух разных дней
const inDays=n=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n).getTime()};
function grade(w,ok,check){
  const now=Date.now(),o={s:0,b:0,e:0,d:0,...S.w[w.a]};delete o.nw;
  if(ok){const fx=o.e>0&&o.s!==3;xp(10);bump('ans');if(fx){tasks();const L=S.dt.ew||=[];if(!L.includes(w.a)){L.push(w.a);bump('err')}}if(o.d<=now){if(check&&!o.s)o.q=1;o.b=Math.min(7,o.b+1);if(o.q&&o.b===2)o.b=3;o.d=inDays(GAP[o.b])}o.s=o.s===3||o.b>=3?3:o.s||1;if(fx&&o.s===3){S.fx=(S.fx||0)+1;xp(10)}}
  else{o.e++;o.s=check||o.s===3||o.e>1?2:1;o.b=0;o.q=0;o.d=now}
  o.t=now;S.w[w.a]=o;save();
}
// слово закреплено: известно или отвечено верно в два разных дня
const firm=w=>{const o=S.w[w.a];return!!o&&(o.s===3||o.b>=2)};
const suraLeft=n=>suraW(n).filter(w=>!firm(w)).length;
// аяты, где закреплено каждое слово, и аяты, где не хватает одного
const opened=()=>{const F=new Set(WORDS.filter(firm).flatMap(w=>w.l)),open=[],near=[];
  for(const a of A){let miss=null,k=0;for(const l of a.l)if(l>=0&&!F.has(l)&&l!==miss){miss=l;if(++k>1)break}if(!k)open.push(a);else if(k===1&&a.l.length>2&&BYL.has(miss))near.push([a,miss])}
  return{open,near:near.sort((x,y)=>y[0].l.length-x[0].l.length)}};
const dueAt=k=>WORDS.filter(w=>{const o=S.w[w.a];return o&&o.s&&!o.nw&&o.s===3===k&&o.d<=Date.now()}),due=()=>dueAt(false),dueK=()=>dueAt(true);
// один пропуск на семь дней серию не прерывает
function streak(){let n=0,gap=9,d=new Date();if(!S.days[day(d)])d.setDate(d.getDate()-1);
  for(;;d.setDate(d.getDate()-1)){if(S.days[day(d)]){n++;gap++;continue}const p=new Date(d);p.setDate(p.getDate()-1);if(n&&gap>=6&&S.days[day(p)]){gap=0;continue}return n}}
/* ---------- задания дня и достижения: считаются сами, одинаковы у всех в этот день ---------- */
const TASKS=[['ans',20,'Ответь верно 20 раз','today'],['ans',40,'Ответь верно 40 раз','lesson'],['err',5,'Вспомни 5 слов, где были ошибки','today'],['les',1,'Пройди один урок','lesson'],['les',2,'Пройди два урока','lesson'],['game',1,'Сыграй в большую игру','tg'],['game',2,'Сыграй в две большие игры','tg'],['chk',48,'Проверь 48 слов из общего списка','ck']];
const tasks=()=>{const d=day();if(S.dt?.d!==d||!S.dt.L){const r=rnd([...d].reduce((n,x)=>n*31+x.charCodeAt(0)|0,7)),k=new Set(),L=[];for(const t of shuf(TASKS,r))if(!k.has(t[0])&&L.length<3&&(t[0]!=='err'||mist().length>=5)){k.add(t[0]);L.push(TASKS.indexOf(t))}S.dt={d,n:{},x:[],L}}return S.dt.L.map(i=>TASKS[i]).filter(Boolean)};
function bump(k,n=1){const L=tasks(),t=S.dt;t.n[k]=(t.n[k]||0)+n;L.forEach(x=>{if(x[0]===k&&t.n[k]>=x[1]&&!t.x.includes(k)){t.x.push(k);xp(30);if(t.x.length===3){xp(50);S.d3=(S.d3||0)+1}toast(t.x.length===3?'Все три задания дня готовы: +80':'Задание дня готово: +30')}})}
// слова, на которых были ошибки и которые ещё не закреплены: сначала самые трудные
const mist=()=>WORDS.filter(w=>{const o=S.w[w.a];return o&&o.e>0&&o.s!==3}).sort((a,b)=>S.w[b.a].e-S.w[a.a].e||S.w[b.a].t-S.w[a.a].t);
const ACHV=[['Первые 100 слов',()=>count(3),100],['500 слов',()=>count(3),500],['1000 слов',()=>count(3),1000],['2000 слов',()=>count(3),2000],['7 дней подряд',()=>streak(),7],['30 дней подряд',()=>streak(),30],['50 уроков',()=>S.les||0,50],['Исправлено 50 ошибок',()=>S.fx||0,50],['Все задания дня 10 раз',()=>S.d3||0,10],['Выход из закрытой комнаты',()=>S.pg?.win?.esc||0,1],['Комната без подсказок',()=>S.pg?.esc?.z||0,1],['10 побегов',()=>S.pg?.win?.esc||0,10],['Все комнаты пройдены',()=>{const e=S.pg?.esc;return Object.values(e?.r||(e?.n?{a:e}:{})).filter(q=>q.n).length},()=>window.EscRooms?.length||4],['Последний оставшийся',()=>S.pg?.win?.last||0,1],['10 побед над друзьями',()=>(S.pg?.win?.last||0)+(S.pg?.win?.draw||0),10],['Рисунок угадан: 10 побед',()=>S.pg?.win?.draw||0,10],['Проверены все слова',()=>ckN(),()=>ckList().all]];
const achv=()=>{const g=S.ac||={};return ACHV.map(([t,f,m])=>{m=m.call?m():m;const n=Math.min(m,f());if(n>=m&&!g[t])g[t]=Date.now();return{t,m,n:g[t]?m:n,ok:!!g[t]}})};
const dayHtml=()=>{const L=tasks(),t=S.dt;return`<section class="dtk"><h3>Задания дня <span>${t.x.length} из 3</span></h3>${L.map(([k,m,x,a])=>{const n=Math.min(m,t.n[k]||0);return`<button data-a="${a}" class="${n>=m?'y':''}"><i style="--p:${n/m}"></i><b>${x}</b><span>${n>=m?'Готово':`${n} из ${m}`}</span></button>`}).join('')}</section>`};
const GOALXP=100,today=()=>S.days[day()]||0;
const plural=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<10||n%100>20)?b:c,daysW=n=>`${n} ${plural(n,'день','дня','дней')}`;
function covered(){let n=0;LEM.forEach((l,i)=>{const w=BYL.get(i);if(w&&sOf(w)>=2)n+=l[2]});return 100*n/TOK}

/* ---------- Коран: только показ и поиск ---------- */
const lemS=l=>{const w=BYL.get(l);return w?sOf(w):0};
const kin=l=>{const r=LEM[l]?.[1];return r&&(ROOT.get(r)||[]).find(w=>sOf(w)>0)};
// знак U+065C есть только в 11:41, его верно рисует версия 0.09 мединского шрифта
const qWordS=(w,r)=>qWord(w,0,r,UNITS.filter(x=>x.b==='2').flatMap(x=>x.w));
const qf=a=>a.x.includes('\u065c')?' q9':'';
function ayahHtml(a,tg,plain){ // делим по пробелам и возвращаем те же символы и те же пробелы
  let i=0;return a.x.split(/(\s+)/).map(t=>{
    if(!t||/^\s+$/.test(t))return t;const l=a.l[i++];if(l<0)return h(t);
    const s=plain?0:lemS(l);return`<span data-l="${l}" class="${s?'s'+s:!plain&&kin(l)?'rt':''}${tg?.has(l)?' tg':''}">${h(t)}</span>`}).join('');
}
// тот же аят, отмечено одно слово по номеру
const ayTok=(a,n)=>{let i=-1;return a.x.split(/(\s+)/).map(t=>!t||/^\s+$/.test(t)?t:++i===n?`<span class="tg">${h(t)}</span>`:h(t)).join('')};
const cov=ls=>{const t=ls.filter(l=>l>=0);return t.length?t.filter(l=>lemS(l)>0).length/t.length:0};
const lems=ws=>new Set(ws.flatMap(w=>w.l||[]));
function find(tg,size=1,n=20){
  const r=[];
  for(let i=0;i+size<=A.length;i++){
    if(A[i].s!==A[i+size-1].s)continue;
    const l=size===1?A[i].l:A.slice(i,i+size).flatMap(a=>a.l),d=new Set(l.filter(x=>tg.has(x)));
    if(!d.size||l.length>32*size)continue;
    r.push({i,size,d:d.size,c:cov(l),v:d.size*3+cov(l)*6-l.length/(14*size)});
  }
  r.sort((a,b)=>b.v-a.v||a.i-b.i);const out=[];
  for(const x of r){if(out.length>=n)break;if(size===1||!out.some(o=>Math.abs(o.i-x.i)<size))out.push(x)}
  return out;
}
const cite=a=>`Сура «${Q[a.s-1][3].trim()}», ${a.s}:${a.v}`;
const qSrc=()=>`<details><summary>Источник текста: Tanzil.net</summary><p class="mut">Текст: издание Комплекса имени короля Фахда (Медина), чтение Хафса от Асима. Приложение показывает его без каких-либо изменений, цветом отмечаются только слова на экране. Текст сверен с <a href="https://tanzil.net" target="_blank" rel="noopener">Tanzil Project (tanzil.net)</a>, оттуда же перевод смыслов Эльмира Кулиева. Разметка слов: Quranic Arabic Corpus, возможны неточности.</p><p class="mut">3D-модели: <a href="https://polyhaven.com" target="_blank" rel="noopener">Poly Haven</a>, CC0. Авторы фото указаны в карточках слов. Границы страниц и джузов: Tanzil.info, CC BY 3.0.</p></details>`;
const krRow=()=>`<button class="krb" data-a="${S.kr?.p?'kgo':'tab'}" ${S.kr?.p?`data-i="${S.kr.i??0}"`:'data-t="quran"'}><span class="ar" lang="ar">الْقُرْآنُ الْكَرِيمُ</span><b>${S.kr?.p?'Продолжить чтение Корана':'Читать Коран'}</b><small>${h(KR.sub())}</small></button>`;
const legend=()=>S.leg?'<div class="row"><button class="quiet" data-a="leg">Что значат цвета?</button></div>':`<div class="key"><span>Чёрное: новое</span><span class="s1">Синее: учу</span><span class="s2">Красное: знаю слабо</span><span class="s3">Зелёное: знаю</span><span class="rt">Пунктир: знаком корень</span><button class="quiet" data-a="leg">Понятно</button></div>`;
// чтение: отдельная запись на каждый аят, номер файла = сура и аят
const RC=[['Alafasy_128kbps','Мишари Рашид Аль-Афаси'],['Husary_128kbps','Махмуд Халиль Аль-Хусари'],['Husary_Muallim_128kbps','Аль-Хусари, учебное чтение'],['Minshawy_Murattal_128kbps','Мухаммад Сиддик Аль-Миншави'],['Abdul_Basit_Murattal_192kbps','Абдуль-Басит Абдус-Самад'],['Abdurrahmaan_As-Sudais_192kbps','Абдуррахман Ас-Судайс'],['MaherAlMuaiqly128kbps','Махир Аль-Муайкли'],['Ghamadi_40kbps','Саад Аль-Гамиди']];
const rc=()=>RC.find(x=>x[0]===S.rc)||RC[0],n3=n=>String(n).padStart(3,'0'),mp3=a=>`https://everyayah.com/data/${rc()[0]}/${n3(a.s)}${n3(a.v)}.mp3`;
// страница claude.ai не проигрывает чужой звук, там кнопка открывает запись этого же аята рядом
const AUD=!!window.Phone||!window.claude?.use;let au=null,auI=-1,auS='',toastT=0;
const toast=t=>{let e=$('#toast');if(!e){e=document.createElement('div');e.id='toast';e.setAttribute('role','status');document.body.append(e)}e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,4000)};
const audMark=()=>{document.querySelectorAll('button.au').forEach(b=>{b.dataset.st=+b.dataset.i===auI?auS:''});KR.mark()};
const audStop=()=>{auI=auPre=-1;auS='';auSeq=false;au?.pause();audMark();VO.stop()};
// чтение Аль-Афаси лежит в телефоне целиком: каждая сура одним файлом, внутри отдельная запись на каждый аят
const SNP=window.Phone?.audState?window.Phone:window.Reader||null,sndSt=()=>{try{return JSON.parse(SNP.audState())}catch{return{have:0}}};
let sndIx=null,auSeq=false,auURL='',auPre=-1; // auPre: перед первым аятом суры читается басмала
async function localSrc(a){if(!SNP||!SNP.audHas(a.s))return'';sndIx||=await(await fetch('data/aud.json')).json();const n=sndIx.s[a.s-1][2],o=n.slice(0,a.v-1).reduce((x,y)=>x+y,0);
  if(SNP.src)return SNP.src(a.s,o,n[a.v-1]);const x=await fetch(`q/${n3(a.s)}.bin?o=${o}&n=${n[a.v-1]}`);if(!x.ok)return'';const b=await x.arrayBuffer();if(b.byteLength!==n[a.v-1])return'';return URL.createObjectURL(new Blob([b],{type:'audio/ogg'}))}
async function audPlay(i,home){const a=A[i];if(!a)return;try{speechSynthesis.cancel()}catch{}
  if(!au){au=new Audio();const mute=()=>au.src.startsWith('data:');if(!window.Phone){au.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';au.play().catch(()=>{})} // iPhone разрешает звук только прямо в момент нажатия
    au.addEventListener('playing',()=>{if(auI>=0&&!mute()){auS='on';audMark()}});au.addEventListener('waiting',()=>{if(auI>=0){auS='load';audMark()}});
    au.addEventListener('ended',()=>{if(mute())return;if(auSeq&&auPre>=0){const i=auPre;auPre=-1;return seqGo(i,1)}const n=A[auI+1];if(auSeq&&n&&(KR.reading()||n.s===A[auI].s))return seqGo(n.i);audStop();seqMark()});
    au.addEventListener('error',async()=>{if(auI<0||mute())return;const k=auI;if(!au.src.startsWith('blob:')&&SNP?.audHas(A[k].s)){toast('Нет сети. Читает Аль-Афаси, он есть в телефоне.');return audPlay(k,1)}audStop();seqMark();toast('Не удалось загрузить чтение. Проверь интернет.')})}
  au.pause();auI=i;auS='load';audMark();let u='';if(home||rc()===RC[0])try{u=await localSrc(a)}catch{}
  if(auI!==i){if(u)URL.revokeObjectURL(u);return}if(auURL)URL.revokeObjectURL(auURL);auURL=u;au.src=u||mp3(a);au.play().catch(e=>{if(e.name==='NotAllowedError'&&auI===i)audStop()})}
// сура подряд, аят за аятом
const seqMark=()=>{const b=$('#seq');if(b)b.textContent=auSeq&&auI>=0?'Остановить':'Слушать суру'};
function seqGo(i,go2){auSeq=true;if(!go2&&A[i].v===1&&A[i].s!==1&&A[i].s!==9){auPre=i;if(KR.reading())KR.follow(i);audPlay(0);return seqMark()}auPre=-1;if(KR.reading()){audPlay(i);return KR.follow(i)}if(V.s&&A[i].v>(V.sn||20)){V.sn=A[i].v+10;render()}audPlay(i);seqMark();const e=app.querySelector(`button.au[data-i="${i}"]`)?.closest('.ayah');if(e&&A[i].v>1)e.scrollIntoView({block:'center',behavior:'smooth'})}
const sndRow=()=>{if(!SNP)return'';const x=sndSt();return x.have>=114||!x.net?'':`<button class="rowbtn" data-a="sndget" data-snd><b>${x.load?'Чтение загружается: '+x.pct+'%':'Чтение Корана без интернета'}</b><span>${x.load?SNP.src?'Не закрывай приложение и не гаси экран':'Можно пользоваться приложением':x.err==='room'?'В телефоне мало места, нужно 370 МБ':x.err?'Загрузка прервалась. Нажми, чтобы продолжить':`Скачать весь Коран, ${Math.round((x.size||331e6)/1e6)} МБ. Лучше по Wi-Fi`}</span></button>`};
if(SNP)window.__aud=()=>{for(const e of document.querySelectorAll('[data-snd]'))e.outerHTML=sndRow()||'<p data-snd>Чтение Аль-Афаси в телефоне, интернет больше не нужен.</p>'};
const audBtn=a=>{const l=`Слушать аят ${a.s}:${a.v}, ${rc()[1]}`;return AUD?`<button class="au" data-a="aud" data-i="${a.i}" data-st="${auI===a.i?auS:''}" aria-label="${h(l)}"><i></i></button>`:`<a class="au" href="${mp3(a)}" target="_blank" rel="noopener" aria-label="${h(l)}"><i></i></a>`};
const rcBtn=()=>`<button data-a="rcs">Чтец: ${h(rc()[1])}</button>`;
let rcI=-1;
function rcSheet(){sheet.innerHTML=`<div role="dialog" aria-label="Чтец"><h2>Чтец</h2><div class="rcs">${RC.map(([k,n])=>`<button data-a="rc" data-k="${k}" aria-pressed="${k===rc()[0]}">${h(n)}</button>`).join('')}</div>${sndRow()}<p class="mut">Записи: everyayah.com. ${SNP&&sndSt().have>=114?'Аль-Афаси читает без интернета, остальным нужна сеть.':'Нужен интернет.'}</p><div class="row"><button class="go wide" data-a="close">Готово</button></div></div>`;sheet.hidden=false}
document.addEventListener('visibilitychange',()=>{if(document.hidden){audStop();if(run?.gm){Vyaz.pause();save()}}});
function ayahBlock(a,tg,extra=''){
  const m=V.act===a.i;
  return`<article class="ayah"><div class="q${qf(a)}" lang="ar">${ayahHtml(a,tg)}</div>${V.tr?.[a.i]?`<p>${h(a.r)} <small>(перевод Э. Кулиева)</small></p>`:''}
  <div class="ayr">${audBtn(a)}<button class="quiet" data-a="act" data-i="${a.i}" aria-expanded="${m}">${h(cite(a))}${extra} ${m?'▴':'▾'}</button></div>${m?`<div class="row"><button data-a="tr" data-i="${a.i}">${V.tr?.[a.i]?'Скрыть перевод':'Перевод'}</button><button data-a="work" data-i="${a.i}">Учить аят</button>${rcBtn()}</div>`:''}</article>`;
}
// аят для слова: короткий и по возможности знакомый; not — уже показанный аят
// у частиц берём аят, где слово стоит в чистом виде: لِمَ значит «почему», а не «что»
const FN=new Set('ما من عن لا ان هم لو لم بل ام هل لن قد او ثم في اذ مع كل هو هي'.split(' ')),abj=t=>t.replace(/[^\u0621-\u063a\u0641-\u064a\u0671]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي');
const pureT=(a,ls)=>{const t=a.x.split(/\s+/);return a.l.every((l,i)=>!ls.includes(l)||!FN.has(abj(LEM[l][0]))||abj(t[i]).replace(/^[وف](?=..)/,'')===abj(LEM[l][0]))};
function ayOf(ls,not,su){
  let c=[...new Set(ls.flatMap(l=>AT.get(l)||[]))].map(i=>A[i]).filter(a=>a!==not);{const p=c.filter(a=>pureT(a,ls));if(p.length)c=p}if(su&&c.some(a=>a.s===su))c=c.filter(a=>a.s===su);if(!c.length)return not;
  for(const m of[9,14,22])if(c.some(a=>a.l.length<=m&&a.l.length>2)){c=c.filter(a=>a.l.length<=m&&a.l.length>2);break}
  const v=a=>{const n=a.l.length;return cov(a.l)*8-Math.abs(n-8)*.5-(n>22?20:0)-(n<3?4:0)};
  return shuf(c.map(a=>[v(a),a]).sort((x,y)=>y[0]-x[0]).slice(0,4))[0][1];
}

/* ---------- звук ---------- */
function snd(k){try{navigator.vibrate?.(k==='no'?60:k==='win'?[30,40,60]:12)}catch{}}
const arVoice=()=>{try{return speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang))}catch{}};
const hasSound=()=>!!(arVoice()||tts);
// голоса героев: диалоги приложения записаны, свой текст читает телефон
const VO=window.Voice({S:()=>S,phone:()=>hasSound(),tts:()=>tts,toast:t=>toast(t)});
const canEar=L=>{const X=lsnX(L);return X.length>0&&(VO.can(X)||hasSound())};
let voX=[];
function voPlay(X,a,b){audStop();voX=X;VO.play(X,a,b,voMark)}
function voMark(i){for(const b of document.querySelectorAll('[data-vj]'))b.setAttribute('aria-pressed',i>=0&&+b.dataset.vj===i);const n=$('#vnow'),l=$('#vall');if(n)n.innerHTML=i>=0&&VO.cast(voX)[i]?.n?`<span class="ar" lang="ar">${h(VO.cast(voX)[i].n)}</span>`:'';if(l)l.textContent=i>=0?'Стоп':'Слушать целиком'}
function say(t){audStop();const v=arVoice();if(v){speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.8;speechSynthesis.speak(u)}else tts?.speak(t,{language:'ar',rate:.8}).catch(()=>{})}
try{speechSynthesis.getVoices()}catch{}
const sayBtn=t=>hasSound()?`<button data-a="say" data-t="${h(t)}">Прослушать</button>`:'';

/* ---------- вопросы ---------- */
const rnd=seed=>()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=(a,r=Math.random)=>{a=[...a];for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pickO=(good,pool,r)=>{const o=[good];const k=new Set([good.normalize('NFC')]);for(const x of shuf(pool,r))if(o.length<4&&x&&!k.has(x.normalize('NFC')))k.add(x.normalize('NFC')),o.push(x);return shuf(o,r)};
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
// близкие по смыслу переводы: вместе в одном вопросе не встречаются, иначе верных ответов было бы два
const SYN=new Map();`ад,геенна,огонь,пламя|милость,милосердный,милостивый,благо,блага,благоденствие,достоинство|хороший,благой,праведный,счастливый|облагодетельствовать,миловать,прощать|вес,ноша,груз,тягость,мельчайшая частица|вести,известия,весть,новость|аллах,господь,божество|победа,помощь,успех,открытие|бедный,бедняк,сирота|большой,великий,большинство,больше,множество,много,многочисленный,изобилие,страсть к приумножению,высокий|мало,маленький,малочисленный|свет,светильник,молния,пламя|страна,город,государство,деревня,селение|дорога,путь,улица|путешествие,поездка|награда,воздаяние,плата,приз,премия,подарок|народ,люди,община,толпа,толпами,владельцы,обитатели,семья|властелин,владыка,царь,господь,покровитель,обладатель,судья|обладатель,владельцы,товарищи,товарищ,друг,сосед|знание,познание,мудрость,разум,мысль|знающий,всезнающий,учёный,мудрый,мудрейший|прощающий,принимающий покаяние,милостивый,милосердный|могущественный,сильный,великий,сила|нижайший,низкий|следующий,грядущий,будущее,последний,другой,последняя жизнь|ночь,вечер,мрак ночи,вечерняя молитва|утро,рассвет,позднее утро,время появления,восход,восток|чистый,очищающий|чистота,омовение|грязный,скверный,зло,порча,нечестие,загрязнение,вред|муж,мужчина,человек|ребёнок,мальчик,малыш,сын,юноша|женщина,дочь,девочка,мать|брак,бракосочетание,пара|дом,здание,дворец|боль,болезнь,вред,тягость|преподаватель,учитель,руководство,имам|речь,слово,выражение,язык|письмо,послание,книга|ветер,воздух,погода|работа,дело,профессия,приказ|искуситель,сатана,наущатель|время,час,год,возраст|забава,игра,хобби,спорт,соревнование|который,кто,тот кто,те,тот,этот,эти|если,если бы,когда,ещё не|кроме,помимо,без,иной|каждый,весь,все|чтобы,что,может быть|жара,тепло,огонь|отдых,каникулы,спокойствие,тишина,безопасность|древесина,дрова,дерево,растение|питание,еда,хлеб,удел,пропитание|печаль,горе,боль|убыток,вред|молитва,призыв,поминание,хвала|молящийся,поклоняющийся|прекраснейший,красивый,лучший|пророк,посланник|несправедливость,порча,зло|заблуждение,невежество,неверие|неверующий,невежда,заблудший|узел,верёвка|рассказ,история,весть|аят,знамение|вместе с,у,при|уже,поистине,непременно|потолок,крыша,небо|прийти,приходить,прибыть|ниспослать,нисходить,спускаться|выйти,выходить,уходить|давать,даровать,наделять уделом,облагодетельствовать|помогать,помочь,давать победу|знать,узнавать,понимать,размышлять|изучать,учиться,учить наизусть|сказать,говорить правду,рассказывать,произносить|хотеть,желать,пожелать,устремляться,любить|гибнуть,умирать,погибнуть,пропасть|идти,уходить,ходить пешком,проходить мимо,переселяться,путешествовать|видеть,смотреть|просить,спрашивать,звать,взывать,искать,просить прощения,просить помощи|оставлять,покидать,прощаться,бросать|делать,изготавливать,работать,создавать,творить,строить|победить,преуспеть,добиться успеха,давать победу|гнать,прикрикивать,грубо отталкивать|поклоняться,молиться,совершить земной поклон,совершить поясной поклон,восславлять|повиноваться,следовать|вставать,проснуться|мыть,очищать,вытирать,протирать|собирать,соединять|возвышать,поднимать|остерегаться,бояться|приказывать,заповедовать друг другу,побуждать,советовать|внушать,наущать,нашёптывать|каяться,просить прощения|показывать,делать напоказ|посылать,ниспослать|возвращать,вернуться|войти,гореть|вор,грабитель|возвращаться,вернуться,возвращать|жажда,сильная жажда|завет,наставление,совет|разъяснять,толковать,объяснять,раскрывать,описывать|дарить,давать,даровать|чудо,знамение|эпоха,время,час,год|человек,люди,народ|родина,страна,государство|группа,коллектив,община,толпа|мольба,молитва,призыв,приглашение|постель,кровать|одноклассник,коллега,друг,товарищ,сподвижник|обычай,привычка,сунна|предписание,решение,закон,приказ|поступок,дело,работа|метод,программа,стиль,способ,путь|удовольствие,радость|испытание,экзамен|почтение к родителям,благочестие,добро,искреннее благодеяние,благо|мальчик-подросток,подросток,юноша,мальчик,ребёнок,сын|недуг,причина,болезнь|покой,спокойствие,отдых,тишина|дремота,сон,сновидение,глубокий покой сна|засыпать ночью,спать|братство,брат,любовь|благополучие,мир,безопасность|место,положение,положение в обществе,ситуация,обстоятельство|лечение,исцеление,лекарство|взаимопонимание,примирение|недостаток,обида,порча|лить,поить|прогулка,поездка,путешествие|значение,дело,смысл|разрушение,порча|вечер,ночь|идея,мысль,воображение|опыт,испытание,проба|беспокойство,печаль,сожаление|поле,земля,посев|написанный,записывать,писать|встречаться,встречать,сталкиваться|насмехаться,смеяться,смешить|кричать,прикрикивать|полагать,думать,понимать|повторять,изучать,учиться|соблюдать,беречь,сохранять,хранить|избегать,остерегаться,избавляться|преодолевать,победить|быть беспечным,забывать|хмуриться,сердиться,ненавидеть|доказательство,знамение,указание,разъяснение|верный,достоверный,ясный,очевидный,понятный|страх,боязнь,трепет|нуждающийся,бедный,нуждаться|хитрость,козни|сообразительный,умный,сообразительность,разум|доводить до слёз,плакать|всходить,поднимать|проектировать,строить,изготавливать|вносить вклад,помогать,жертвовать|арестовывать,запирать,удерживать,лишать,запрещать|воздавать,награда|резать,отрезать,прерывать|мир,примирение|память,поминание,напоминание,воспоминание|вспоминать,упоминать,помнить|прежний,старый,древний|мягкость,доброта,милость|богобоязненный,праведный,верующий|желать,прилагать усилия,очень стараться,любить|возвращаться,приходить`.split('|').forEach((g,i)=>g.split(',').forEach(x=>SYN.set(x,[...SYN.get(x)||[],'#'+i])));
const MEAN=new Map(),mean=r=>{let m=MEAN.get(r);if(!m){const t=r.toLowerCase();m=[...t.split(/[,;()]/).flatMap(x=>SYN.get(x.trim())||[]),...t.replace(/\(.*?\)/g,'').replace(/ё/g,'е').split(/[^а-я]+/).filter(Boolean).map(x=>x.slice(0,5))];MEAN.set(r,m)}return m};
const same=(x,y)=>{const m=mean(x.r);return x.r===y.r||mean(y.r).some(t=>m.includes(t))};
// слова, похожие на вид, но с другим смыслом
function alike(w){const a=bare(w.a);return UNITS.flatMap(u=>u.w).filter(x=>x!==w&&!!x.v===!!w.v&&bare(x.a)!==a&&!same(x,w)).map(x=>{const b=bare(x.a);return[lev(a,b)/Math.max(a.length,b.length)+Math.random()*.06,x]}).sort((x,y)=>x[0]-y[0]).slice(0,7).map(x=>x[1])}
function hardO(w,f){const k=shuf(WORDS.filter(x=>x!==w&&sOf(x)&&!!x.v===!!w.v&&!same(x,w))).slice(0,1),o=[w[f]];for(const x of[...shuf(alike(w).slice(0,4)).slice(0,k.length?2:3),...k,...alike(w)])if(o.length<4&&!o.includes(x[f]))o.push(x[f]);return shuf(o)}
/* ---------- фото вместо перевода ---------- */
// рядом не ставим снимки, которые можно спутать: у них общий предмет или общая группа
// clr: снимок сам объясняет слово; у остальных (v) фото лишь подсказка, перевод рядом
const clr=a=>PIC[a]&&!PIC[a].v?PIC[a]:null,phQ=q=>clr(q.w.a)&&!(q.o||[]).some(a=>a!==q.w.a&&PIC[a]&&byA(a)&&!picOk(byA(a),q.w));
const picOk=(x,w)=>{const a=PIC[w.a],b=PIC[x.a];return b&&b.f!==a.f&&!same(x,w)&&!(a.c||[]).some(c=>(b.c||[]).includes(c))};
function qPics(w){const u=UNITS.find(u=>u.id===w.u),o=[w];for(const x of[...shuf(WORDS.filter(x=>clr(x.a)&&(sOf(x)===1||sOf(x)===2))).slice(0,2),...shuf([...(u?.w||[]),...(u?.x||[])]),...shuf(WORDS.filter(x=>clr(x.a)))])if(o.length<4&&clr(x.a)&&o.every(y=>picOk(x,y)&&x.r!==y.r))o.push(x);
  if(o.length<4)return null;const z=shuf(o);return{w,q:w.a,qa:1,h:'Что это?',good:w.r,o:z.map(x=>x.r),ph:z.map(x=>x.a)}}
const ruBtn=q=>S.ru||q.ru?`<p class="phr">${h(q.w.r)}</p>`:'<p class="phr"><button class="quiet" data-a="showru">Показать перевод</button></p>';
function qHard(w,rev){if(!rev&&clr(w.a)){const p=qPics(w);if(p)return p}const q=qWord(w,rev);q.o=hardO(w,rev?'a':'r');return q}
function qWord(w,rev,r=Math.random,pool){
  pool=(pool||WORDS).filter(x=>!!x.v===!!w.v&&!same(x,w));if(pool.length<6)pool=UNITS.flatMap(u=>u.w).filter(x=>!!x.v===!!w.v&&!same(x,w));
  return rev?{w,q:w.r,h:'Как это по-арабски?',good:w.a,o:pickO(w.a,pool.map(x=>x.a),r),ar:1}
    :{w,q:w.a,qa:1,h:'Что это значит?',good:w.r,o:pickO(w.r,pool.map(x=>x.r),r)};
}
function qPic(w){const o=WORDS.filter(x=>clr(x.a));return{w,img:PIC[w.a].f,h:'Как это по-арабски?',q:w.r,good:w.a,o:pickO(w.a,(o.length>5?o:WORDS).filter(x=>!same(x,w)&&(!PIC[x.a]||picOk(x,w))).map(x=>x.a)),ar:1}}
const forms=(a,t)=>{const v=VERB[a];return t===0?v[0]:t===1?v[1]:t===2?v[1].map(f=>'سَ'+f):v[2]};
const verbW=()=>UNITS.flatMap(u=>u.w).filter(w=>VERB[w.a]);
const myV=()=>{const a=WORDS.filter(w=>VERB[w.a]&&sOf(w)),b=wordsOf(S.unit).filter(w=>VERB[w.a]);return a.length?a:b.length?b:verbW()};
function qForm(r=Math.random,only,lite){
  const vs=r===Math.random?myV():verbW(),w=only||vs[r()*vs.length|0];let t=r()*(lite?3:4)|0;if(t===3&&!VERB[w.a][2].length)t=1;
  const f=forms(w.a,t),i=r()*(lite?4:f.length)|0,p=t===3?IMP[i]:i;
  return{vb:w.a,q:`${w.r}`,h:`${TENSE[t]}: ${PRON[p]}`,good:f[i],o:pickO(f[i],[...f,...forms(w.a,t===0?1:0)],r),ar:1,why:`${PAR[p]} · ${f[i]}`};
}
const KR=window.Mushaf({h,A:()=>A,Q:()=>Q,S:()=>S,V:()=>V,qf:a=>qf(a),cite:a=>cite(a),ayahHtml:a=>ayahHtml(a),audBtn:a=>audBtn(a),AUD:!!window.Phone||!window.claude?.use,playing:()=>auPre>=0?-1:auI,busy:()=>auI>=0,stop:()=>{audStop();seqMark()},seq:i=>seqGo(i),
  snd:()=>sndRow(),src:()=>qSrc(),rcBtn:()=>rcBtn(),render:()=>render(),save:()=>save(),tab:()=>V.tab,go:t=>go(t),run:()=>{run=null},sheet:t=>{sheet.innerHTML=t;sheet.hidden=false},hide:()=>{sheet.hidden=true},toast:t=>toast(t)});
// счётчик людей: отправка у всех, экран с цифрами только у разработчика
const ST=window.Stat({h,link:window.Room?.link,hosts:()=>Room.hosts(),on:()=>!WEB&&!!window.Room,own:()=>OWN,kind:()=>window.Phone||/Android/.test(navigator.userAgent)?'a':IOS?'i':'w',ver:()=>(window.Phone?upd().cur:window.KUP?.cur)||'0',
  render:()=>{const y=scrollY;render();scrollTo(0,y)},paint:()=>{if(V.tab==='me'&&!run&&sheet.hidden&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName)){const y=scrollY;render();scrollTo(0,y)}},show:v=>{V.sx=v;render();scrollTo(0,0)}});
const ML=window.Mail({h,box:ST.box,isDev:()=>ST.isDev(),link:window.Room?.link,hosts:()=>Room.hosts(),on:()=>!WEB&&!!window.Room,kind:()=>window.Phone||/Android/.test(navigator.userAgent)?'a':IOS?'i':'w',ver:()=>(window.Phone?upd().cur:window.KUP?.cur)||'0',
  sheet:t=>{sheet.innerHTML=t;sheet.hidden=false},shown:()=>V.tab==='me'&&V.sx==='m'&&!run,copy:(t,b)=>copy(t,b),render:()=>{const y=scrollY;render();scrollTo(0,y)},paint:()=>{if(V.tab==='me'&&!run&&sheet.hidden&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName)){const y=scrollY;render();scrollTo(0,y)}},show:v=>{go('me');V.sx=v;render();scrollTo(0,0)}});
const VB=window.Verbs({h,shuf:a=>shuf(a),S:()=>S,forms:(v,t)=>forms(v,t),PRON,PAR,IMP,verbs:()=>verbW(),word:a=>byA(a),st:a=>sOf({a}),hasSound:()=>hasSound(),start:(q,o)=>start(q,o),day:()=>day(),save:()=>save(),xp:n=>xp(n),qf:a=>qf(a),cite:a=>cite(a),audBtn:a=>audBtn(a),ayah:(s,v)=>A.find(a=>a.s===s&&a.v===v),ayTok:(a,n)=>ayTok(a,n),plural:(...x)=>plural(...x)});
function qWho(r=Math.random){const p=PHR[r()*PHR.length|0],w=WHO[r()*WHO.length|0];return{q:`«${p.r}»`,h:`Скажи ${w[0]}`,good:p.f[w[2]],o:pickO(p.f[w[2]],p.f,r),ar:1,why:`${w[1]}، ${p.f[w[2]]}`}}
function qAyah(a,l,r){const w=BYL.get(l);return{w,ay:a,l,h:'Что значит выделенное слово?',good:w.r,o:pickO(w.r,(r?UNITS.flatMap(u=>u.w):WORDS).filter(x=>!!x.v===!!w.v&&!same(x,w)).map(x=>x.r),r)}}
const qFind=(a,l)=>({w:BYL.get(l),ay:a,l,tap:1,h:`Найди в аяте: ${BYL.get(l).r}`});
const pool=()=>{const p=WORDS.filter(w=>sOf(w)>0);return p.length>=8?p:wordsOf(S.unit)};

/* ---------- тренировка ---------- */
function start(qs,o={}){if(!qs.length)return;audStop();clearInterval(timer);run={qs,i:0,good:0,score:0,done:[],xp0:today(),t0:Date.now(),qt:Date.now(),...o};sheet.hidden=true;
  if(run.limit){run.end=Date.now()+run.limit*1000;timer=setInterval(()=>{const e=$('#clock'),n=Math.ceil((run?.end-Date.now())/1000);if(!run)return clearInterval(timer);if(n<=0)return finish();if(e)e.textContent=n+' с'},250)}
  render();scrollTo(0,0)}
function question(){
  const q=run.qs[run.i],head=`<div class="row"><button data-a="quit">Выйти</button><b style="flex:1">${h(run.title||'Тренировка')}${run.kind?`<small class="kd">${KIND[run.kind]}</small>`:''}</b><b id="clock">${run.limit?Math.max(0,Math.ceil((run.end-Date.now())/1000))+' с':(run.i+1)+' из '+run.qs.length}</b></div>${run.limit?'':run.room?rmTrack():`<progress max="${run.qs.length}" value="${run.i}"></progress>`}`;
  if(q.vt)return VB.view(q,head);
  if(q.card){const W=q.w,o3=window.Obj3D?.has(W.a),pc=PIC[W.a],sh=S.ru||q.ru||!o3&&!clr(W.a);
    return`<section class="play">${head}<div class="cardw${pc||o3?'':' tx'}">${o3?`<div class="obj" data-o="${h(W.a)}">${pc?.o?`<img src="${pc.o}" alt="">`:''}</div>`:pc?`<img src="${pc.f}" alt="">`:''}<p class="big ar" lang="ar">${h(W.a)}</p>${sh?`<p class="big ru">${h(W.r)}</p>`:`<button data-a="showru">${pc||o3?'Показать перевод':'Что это значит?'}</button>`}</div>
    ${q.ln?`<p class="ar ln" lang="ar">${q.ln}</p>${q.lr&&sh?`<p class="phr">${h(q.lr)}</p>`:''}`:''}${W.p&&!q.ln?`<p class="phr">Множественное число: <span class="ar" style="font-size:26px" lang="ar">${h(W.p)}</span></p>`:''}${W.n&&!q.ln?`<p class="phr">Настоящее время: <span class="ar" style="font-size:26px" lang="ar">${h(W.n)}</span></p>`:''}
    <div class="row end">${sayBtn(W.a)}${q.re||run.room?'':'<button data-a="know">Уже знаю</button>'}<button class="go wide" data-a="next">Дальше</button></div></section>`}
  if(q.show)return`<section class="play">${head}<h2>${q.kin?'Самого слова в Коране нет, но есть слово того же корня':'Это слово в Коране'}</h2><div class="q lg${qf(q.ay)}" lang="ar">${ayahHtml(q.ay,new Set(q.ls))}</div>${q.tr?`<p>${h(q.ay.r)} <small>(перевод Э. Кулиева)</small></p>`:''}<div class="ayr">${audBtn(q.ay)}<p class="mut">${h(cite(q.ay))}. <span class="ar">${h(q.w.a)}</span> ${h(q.w.r)}</p></div><div class="row end">${q.tr?'':'<button data-a="qtr">Перевод</button>'}<button class="go wide" data-a="next">Дальше</button></div></section>`;
  if(q.gi)return`<section class="play">${head}<h2>Мой аят</h2><div class="q lg${qf(q.ay)}" lang="ar">${ayahHtml(q.ay)}</div><div class="ayr">${audBtn(q.ay)}<p class="mut">${h(cite(q.ay))}</p></div><p><b>Каждый урок открывает в нём слова. Скоро прочитаешь его без перевода.</b></p><div class="row end"><button class="go wide" data-a="next">Дальше</button></div></section>`;
  if(q.orl)return oralHtml(q,head);
  if(q.fm){const v=VERB[q.w.a];return`<section class="play">${head}<h2>${h(q.w.r)}: было и есть</h2><table class="fm"><tr><th></th><th>Было</th><th>Есть</th></tr>${[0,1,2,3].map(i=>`<tr><td>${PRON[i]}</td><td class="ar" lang="ar">${h(v[0][i])}</td><td class="ar" lang="ar">${h(v[1][i])}</td></tr>`).join('')}</table><p>Будет: <span class="ar" style="font-size:24px" lang="ar">سَ</span> перед «есть».</p><div class="row end"><button class="go wide" data-a="next">Дальше</button></div></section>`}
  if(q.pr)return`<section class="play">${head}<h2>${q.pk==='o'?'Противоположные слова':'Похожие по смыслу'}</h2><div class="duo">${[q.w,q.to].map(w=>`<div><p class="big ar" lang="ar">${h(w.a)}</p><p>${h(w.r)}</p></div>`).join('')}</div><div class="row end"><button class="go wide" data-a="next">Дальше</button></div></section>`;
  if(q.none)return`<section class="play">${head}<p class="big ar" lang="ar">${h(q.w.a)}</p><h2 style="text-align:center">Этого слова в Коране нет</h2><p style="text-align:center;margin-inline:auto">Современное слово, запомни его для речи: ${h(q.w.r)}.</p><div class="row end"><button class="go wide" data-a="next">Дальше</button></div></section>`;
  if(q.order){const full=q.got.length===q.ls.length;return`<section class="play">${head}<h2>Собери фразу</h2><p class="phr">${h(q.r)}</p><div class="built" dir="rtl" lang="ar">${q.got.map((i,n)=>`<button class="ar${q.done&&full&&q.res!==2?q.ls[i]===q.t[n]?' ok':' no':q.done&&full?' ok':''}" data-a="tback" data-n="${n}" ${n&&!q.done?'':'disabled'}>${h(q.ls[i])}</button>`).join('')}${full?'':'<i></i>'}</div>${q.done?'':`<div class="letters words">${q.ls.map((c,i)=>i===q.first?'':`<button class="ar${q.got.includes(i)?' used':''}" data-a="tile" data-i="${i}" ${q.got.includes(i)?'disabled aria-hidden="true"':''}>${h(c)}</button>`).join('')}</div><div class="row"><button data-a="untile" ${q.got.length>1?'':'disabled'}>Стереть</button><button data-a="skip">Не знаю</button></div>`}<div id="fb" aria-live="polite">${ordFb(q)}</div></section>`}
  if(q.spell)return`<section class="play">${head}${clr(q.w.a)?`<h2>Собери слово</h2><img class="qi sm" src="${PIC[q.w.a].f}" alt="">${ruBtn(q)}`:`<h2>Собери: ${h(q.w.r)}</h2>`}<p class="big ar" lang="ar">${h(q.got.map(i=>q.ls[i]).join('')||'…')}</p><div class="letters ${q.got.length||q.seen?'':'drop'}">${q.ls.map((c,i)=>`<button class="ar" data-a="letter" data-i="${i}" ${q.got.includes(i)?'disabled':''}>${h(c)}</button>`).join('')}</div><div class="row"><button data-a="unletter" ${q.got.length?'':'disabled'}>Стереть</button><button data-a="skip">Не знаю</button></div><p id="fb"></p></section>`;
  return`<section class="play">${head}<h2>${h(q.h)}</h2>${q.ay?`<div class="q${qf(q.ay)}" lang="ar">${ayahHtml(q.ay,q.tap?null:new Set([q.l]),q.tap)}</div><small>${h(cite(q.ay))}</small>`:q.ear?`<div class="row"><button class="sun" data-a="say" data-t="${h(q.ear)}">Прослушать ещё раз</button></div>`:q.img?`<img class="qi" src="${q.img}" alt="">${ruBtn(q)}`:q.gap?`<p class="phr ar" lang="ar">${h(q.gap)}</p><p class="phr">${h(q.q)}</p>`:!q.qa&&q.w&&q.q===q.w.r&&phQ(q)?`<img class="qi" src="${PIC[q.w.a].f}" alt="">${ruBtn(q)}`:`<p class="big ${q.qa?'ar':'ru'}${q.w&&sOf(q.w)===3&&!run.room?' s3':''}">${h(q.q)}</p>${q.sub?`<p class="phr">${h(q.sub)}</p>`:''}`}
  ${q.tap?'':`<div class="opts${q.long?' one':''}${q.ph?' phs':''}" style="margin-top:14px">${q.o.map((o,i)=>`<button data-a="ans" data-i="${i}" class="${q.ar?'ar':''}">${q.ph?`<img src="${PIC[q.ph[i]].f}" alt="${h(o)}"><span ${S.ru||q.ru?'':'hidden'}>${h(o)}</span>`:h(o)}</button>`).join('')}</div>${q.ph&&!S.ru&&!q.ru?'<button class="quiet kw" data-a="showru">Показать перевод</button>':''}`}<p id="fb" aria-live="polite"></p>${q.w&&sOf(q.w)<3&&!q.w.l0&&(run.les||run.bk||run.td)?'<button class="quiet kw" data-a="know">Знаю это слово, больше не показывать</button>':''}</section>`;
}
// неверный ответ вернётся через два вопроса; после второй ошибки сначала снова покажем слово
function requeue(q){const n=(q.re||0)+1;if(run.room||run.check||n>3)return;
  const c={...q,re:n,done:0};if(q.o)c.o=shuf(q.o);if(q.spell){c.got=[];c.seen=0;c.ls=shuf(q.ls)}if(q.order){c.got=[q.first];c.done=c.res=0}if(q.vt){c.x=c.y=null;if(q.pp){c.pp=shuf(q.pp);c.o=c.pp.map(p=>PRON[p])}else if(q.vt==='when')c.o=q.o}
  const a=n>1?q.vt?[{vt:'card',t:q.t,g:[q.p],sk:1,re:n}]:q.w?[{w:q.w,card:1,re:n}]:q.vb?[{w:byA(q.vb),fm:1,re:n}]:[]:[];run.qs.splice(Math.min(run.i+3,run.qs.length),0,...a,c)}
function answer(ok,el){
  const q=run.qs[run.i];if(q.done)return;q.done=1;run.combo=ok?(run.combo||0)+1:0;run.best=Math.max(run.best||0,run.combo);run.marks=(run.marks||'')+(ok?'■':'□');snd(ok?'ok':'no');if(ok&&run.combo>2){xp(Math.min(run.combo,10));const f=$('#fb');if(f){f.className='combo';f.textContent=run.combo+' подряд'}}
  if(q.vt)VB.mark(q,ok);if(!ok)requeue(q);if(q.w){if(ok||!q.re)grade(q.w,ok,run.check)}else{if(ok)xp(10);save()}
  if(q.re){if(ok)run.score+=30}else if(ok){run.good++;run.score+=100+Math.max(0,Math.round(50-(Date.now()-run.qt)/200))}else run.done.push(q);
  el?.classList.add(ok?'ok':'no');app.querySelectorAll('.phs span').forEach(e=>e.hidden=false);
  app.querySelectorAll('[data-a=ans]').forEach((b,i)=>{b.disabled=true;if(q.o[i]===q.good)b.classList.add('ok')});
  if(run.room&&rmAns())return;
    if(q.tap&&!ok)app.querySelectorAll(`[data-l="${q.l}"]`).forEach(e=>e.classList.add('tg'));
  const r=run;
  if(q.vt==='sen'&&ok){const e=app.querySelector('.vs');if(e)e.textContent=q.why}if(ok&&q.gap){const e=app.querySelector('.phr.ar');if(e)e.textContent=q.why}
  if(q.spell){const e=app.querySelector('.play .big.ar');if(e&&q.got.length===q.ls.length)e.style.color=`var(--${ok?'known':'weak'})`;app.querySelectorAll('[data-a=unletter],[data-a=skip]').forEach(b=>b.disabled=true);const f=$('#fb');if(ok&&!f.textContent){f.className='combo';f.textContent='Верно'}}
  if(q.order){const f=run.combo>2?run.combo+' подряд':'';render();if(f){const e=$('.ofb b');if(e)e.textContent+='. '+f}return}
  if(q.fam){$('#fb').className='';$('#fb').innerHTML=`<b>${ok?'Верно.':'Чужое слово:'} <span class="ar" lang="ar">${h(q.good)}</span></b> ${h(q.oddr)}<br>Общий корень <span class="ar" lang="ar">${h([...q.fam].join(' '))}</span>:<br>${q.rel.map(w=>`<span class="ar fw" lang="ar">${h(w.a)}</span> ${h(w.r)}`).join('<br>')}<br><button class="go" data-a="next">Дальше</button>`;return}
  if(ok)setTimeout(()=>{if(run===r)next()},q.gap||q.pk||q.vt==='sen'?1600:q.why?1000:500);
  else if(r.limit)setTimeout(()=>{if(run===r)next()},1300);
  else $('#fb').innerHTML=q.vt?VB.why(q):`${q.why?`<span class="ar big" style="display:block" lang="ar">${h(q.why)}</span>${q.whyr?`${h(q.whyr)}<br>`:''}`:q.w?`<span class="ar" style="font-size:26px">${h(q.w.a)}</span> ${h(q.w.r)}<br>`:''}<button class="go" data-a="next">Дальше</button>`;
}
function next(){const c=run.qs[run.i];if(run.room){GM.a.i=run.i+1;rmPut()}if(c?.fm){S.w[c.w.a]={s:1,b:0,e:0,d:Date.now(),...S.w[c.w.a],f:1,t:Date.now()};save()}if(c?.card&&isNew(c.w)){S.w[c.w.a]={e:0,...S.w[c.w.a],s:1,b:0,d:Date.now(),t:Date.now()};if(S.w[c.w.a].nw)S.dw={d:day(),n:newN()+1};delete S.w[c.w.a].nw;save()}run.i++;run.qt=Date.now();if(run.i>=run.qs.length)finish();else{render();if(run.qs[run.i].ear)say(run.qs[run.i].ear)}}
function finish(){
  clearInterval(timer);const r=run;run=null;V.sc=r.sc;document.body.classList.remove('on');const n=r.qs.filter(q=>!q.re&&!q.sk&&(q.good||q.tap||q.spell||q.order)).length,seen=r.limit?r.i:n;
  save();const bad=[...new Map(r.done.filter(q=>q.w).map(q=>[q.w.a,q.w])).values()];
  if(r.les){S.les=(S.les||0)+1;if(S.lk!=='fast')S.lp=S.lk;S.lk=r.kind;save()}if(r.les||r.ls||r.bk)bump('les');snd('win');if(r.ls)return lsnEnd(r,n,bad);if(r.room)return rmDone(r);if(r.vs){VB.end(r,n,app);scrollTo(0,0);return head()}if(r.bk){S.bl=(S.bl||0)+1;save()}if(r.goal)return goalEnd(r,n,bad);
  const su=r.les&&unit(S.unit).s,open=su&&r.left>0&&suraLeft(su)===0;
  const ay=(r.ays||[]).map(([i,b])=>({a:A[i],b,n:A[i].l.filter(l=>l>=0&&lemS(l)>0).length})).sort((x,y)=>(y.n-y.b)-(x.n-x.b)).slice(0,1);
  const nxt=r.les&&STORY[S.ep]&&S.les>=S.ep;
  if(r.les||r.bk||ay.length||open){app.innerHTML=`<section class="play"><div class="win">${open?`<h2>Сура «${h(unit(S.unit).ru)}» раскрыта</h2><p>Каждое её слово тебе знакомо.</p>`:`<h2>Урок пройден</h2>`}<p>Верно ${r.good} из ${seen}${r.best>2?`, лучшая серия: ${r.best}`:''}</p></div>${r.les?goalHtml(unit(S.unit)):''}${r.les&&!remNow()?'<button class="rowbtn" data-a="remind"><b>Напомнить завтра?</b><span>Выбери время, и телефон позовёт сам</span></button>':''}${nxt?`<button class="rowbtn" data-a="story"><b>Открылась серия ${S.ep+1}</b><span>${h(STORY[S.ep].t)}</span></button>`:''}${su&&!open?`<p><b>До полного понимания суры осталось слов: ${suraLeft(su)}</b></p>`:''}${open?A.filter(a=>a.s===su).map(a=>ayahBlock(a)).join(''):''}${ay.length&&!open?'<p>Этот аят стал понятнее:</p>':''}${(open?[]:ay).map(x=>`<article class="ayah"><div class="q${qf(x.a)}" lang="ar">${ayahHtml(x.a)}</div><div class="ayr">${audBtn(x.a)}<p><b>Знакомых слов: было ${x.b}, стало ${x.n}</b> <small>${h(cite(x.a))}</small></p></div></article>`).join('')}${bad.length?`<h3>Повтори</h3>${bad.map(wRow).join('')}`:''}<div class="row end">${bad.length?'<button data-a="again">Ещё раз ошибки</button>':''}${r.bk&&bookNew(r.bk).length?`<button class="go" data-a="blearn" data-u="${r.bk}">Дальше, осталось ${bookNew(r.bk).length}</button>`:''}<button class="${r.bk?'':'go '}wide" data-a="home">Готово</button></div></section>`;V.bad=bad.map(w=>w.a);scrollTo(0,0);head();return}
  if(r.td)return tdEnd(r,n,seen,bad);
  const more=r.sc&&r.way!=='know'?Math.min(6,ckNew(ckWs(...r.sc)).filter(wayOk[r.way]).length):0;
  app.innerHTML=`<section class="play"><h2>${h(r.title||'Тренировка')}: готово</h2><div class="nums"><div><div class="num">${r.good}</div>верно из ${seen}</div><div><div class="num">${r.score}</div>очков</div><div><div class="num">${streak()}</div>${plural(streak(),'день','дня','дней')} подряд</div></div>
  ${bad.length?`<h3>Повтори эти слова</h3>${bad.map(wRow).join('')}`:''}<div class="row">${more?`<button class="go" data-a="ckl" data-k="${r.way}" data-u="${h(r.sc[0])}" data-b="${r.sc[1]}">Учить ещё: ${more}</button>`:''}<button class="${more?'':'go'}" ${r.sc?`data-a="ckbk" data-u="${h(r.sc[0])}" data-b="${r.sc[1]}"`:r.back?`data-a="totopic" data-u="${h(r.back)}"`:'data-a="home"'}>${r.sc?'К словам':'Готово'}</button>${bad.length?'<button data-a="again">Ещё раз ошибки</button>':''}</div></section>`;
  V.bad=bad.map(w=>w.a);scrollTo(0,0);head();
}
function tdEnd(r,n,seen,bad){const t=today_(),k=t.all.length;
  app.innerHTML=`<section class="play"><h2>${k?'Хорошо, идём дальше':'На сегодня всё'}</h2><div class="nums"><div><div class="num">${r.good}</div>верно из ${seen}</div><div><div class="num">${k}</div>осталось на сегодня</div><div><div class="num">${streak()}</div>${plural(streak(),'день','дня','дней')} подряд</div></div>
  <div class="row">${k?'<button class="go" data-a="tdgo" data-k="mix">Дальше</button>':''}<button class="${k?'':'go'}" data-a="gsb">Готово</button></div>${bad.length?`<h3>Повтори эти слова</h3>${bad.map(wRow).join('')}`:''}</section>`;scrollTo(0,0);head()}
// путь урока: слово → аят с ним → найди сам → игра → итог
const path=(w,ays,su)=>{
  const o=[{w,card:1}],use=a=>{if(!ays.some(x=>x[0]===a.i))ays.push([a.i,a.l.filter(l=>l>=0&&lemS(l)>0).length])};
  if(w.l?.length&&w.l.some(l=>AT.has(l))){const a=ayOf(w.l,null,su),b=ayOf(w.l,a);use(a);use(b);
    o.push({w,show:1,ay:a,ls:w.l},{...qFind(b,b.l.find(l=>w.l.includes(l))),w,h:'Найди в аяте: '+w.r})}
  else{const k=(KIN.get(w.k)||[]).filter(l=>AT.has(l));if(w.k&&k.length)o.push({w,show:1,kin:1,ay:ayOf(k),ls:k});else o[0].nq=1}
  return o;
};
// фраза из слов: первое слово уже стоит, чтобы порядок был один
const qOrder=w=>{const f=FRAZ.get(w.a);if(!f)return null;const a=phr(f[1]),t=a.split(/\s+/);if(t.length<3||t.length>7||new Set(t).size<t.length||holy(a))return null;let ls=shuf(t);if(ls.join()===t.join())ls=ls.reverse();const first=ls.indexOf(t[0]);return{order:1,t,ls,first,got:[first],r:f[2],k:f[3],why:a}};
// части фразы после глагола в арабском можно менять местами: такой порядок тоже верный
const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
const ordOk=(q,s)=>{if(s===q.t.join(' '))return 1;if(!q.k)return 0;let i=0;const c=q.k.map(n=>q.t.slice(i,i+=n).join(' '));return perm(c.slice(1)).some(p=>[c[0],...p].join(' ')===s)?2:0};
// итог сборки: что вышло и где ошибка
const ordFb=q=>q.done?`<p class="ofb ${q.res?'y':'n'}"><b>${q.res===1?'Верно':q.res?'Верно, так тоже можно. Чаще говорят так:':q.got.length<q.ls.length?'Вот вся фраза:':'Порядок другой. Правильно так:'}</b></p>${q.res===1?'':`<p class="phr ar" lang="ar">${h(q.why)}</p>`}<div class="row">${sayBtn(q.why)}<button class="go wide" data-a="next">Дальше</button></div>`:'';
// три слова одного корня и одно чужое
const fams=()=>[...ROOT].map(([k,ws])=>[k,ws.filter((w,i)=>ws.findIndex(x=>x.a===w.a)===i&&w.k)]).filter(x=>x[1].length>2);
function qRoot(k,ws){const rel=shuf(ws).slice(0,3),ks=[...k],odd=shuf(UNITS.flatMap(u=>u.w).filter(x=>x.k&&x.k!==k&&[...x.k].some(c=>!ks.includes(c))&&!ws.some(w=>w.a===x.a||same(w,x)))).map(x=>[[...x.k].filter(c=>ks.includes(c)).length+(sOf(x)?.5:0),x]).sort((a,b)=>b[0]-a[0]).slice(0,5);const x=shuf(odd)[0][1];
  return{fam:k,rel,oddr:x.r,h:'Кто здесь чужой?',q:'Три слова одного корня, четвёртое из другой семьи',good:x.a,o:shuf([...rel.map(w=>w.a),x.a]),ar:1}}
const canSpell=w=>{if(holy(w.a)||/رحمن|رحيم/.test(bare(w.a)))return false;const n=bare(w.a).length;return n>2&&n<9&&!/\s/.test(w.a.trim())};
const qSpell=w=>({w,spell:1,got:[],ls:shuf([...bare(w.a.trim())])});
/* ---------- «Мой аят»: короткий аят темы, который ученик в конце читает сам ---------- */
const goalA=u=>{const g=GOAL[u?.id];return g?A.find(a=>a.s===g[0]&&a.v===g[1]):null};
const goalW=a=>[...new Set(a.l.map(l=>BYL.get(l)).filter(Boolean))];
const openW=w=>(S.w[w.a]?.b||0)>0||sOf(w)===3;
function goalHtml(u){const a=goalA(u);if(!a)return'';const ws=goalW(a),n=ws.filter(openW).length,ok=S.goal?.[u.id];
  return`<section class="goal"><div class="row"><h3>Мой аят</h3><span>${ok?'прочитан':`открыто слов: ${n} из ${ws.length}`}</span></div><div class="q lg${qf(a)}" lang="ar">${ayahHtml(a)}</div>${ok?`<p>${h(a.r)} <small>(перевод Э. Кулиева)</small></p>`:`<div class="dots" aria-hidden="true">${ws.map(w=>`<i class="${openW(w)?'y':''}"></i>`).join('')}</div>`}<div class="ayr">${audBtn(a)}<small>${h(cite(a))}</small></div>${!ok&&n===ws.length?'<div class="row"><button class="go wide" data-a="goal">Прочитать без подсказок</button></div>':''}</section>`}
function goalRun(){const u=unit(S.unit),a=goalA(u);if(!a)return;const ws=goalW(a),n=a.l.length;
  const o=Object.entries(GOAL).filter(([k,g])=>k!==u.id&&!(g[0]===a.s&&g[1]===a.v)).map(([k])=>goalA({id:k})).filter(x=>x.r!==a.r).sort((x,y)=>Math.abs(x.l.length-n)-Math.abs(y.l.length-n)).slice(0,6).map(x=>x.r);
  start([...shuf(ws).map(w=>({...qFind(a,a.l.find(l=>BYL.get(l)===w)),w,h:'Найди: '+w.r})),{ay:a,l:-9,long:1,h:'О чём этот аят?',good:a.r,o:pickO(a.r,o)}],{title:'Мой аят',goal:u.id})}
function goalEnd(r,n,bad){const miss=n-r.good,u=unit(r.goal),a=goalA(u),ok=miss<2;if(ok&&!S.goal?.[u.id]){S.goal={...S.goal,[u.id]:Date.now()};xp(50);save()}V.bad=bad.map(w=>w.a);
  app.innerHTML=`<section class="play"><div class="win"><h2>${ok?'Аят прочитан':'Почти получилось'}</h2><p>${ok?'Без перевода и подсказок':`Ошибок: ${miss}. Можно одну.`}</p></div>${ok?`<div class="q lg${qf(a)}" lang="ar">${ayahHtml(a)}</div><p>${h(a.r)} <small>(перевод Э. Кулиева)</small></p><div class="ayr">${audBtn(a)}<small>${h(cite(a))}</small></div>`:`<h3>Повтори</h3>${bad.map(wRow).join('')}`}<div class="row end">${ok?'':'<button data-a="goal">Ещё раз</button>'}<button class="go wide" data-a="home">Готово</button></div></section>`;head();scrollTo(0,0)}
// виды урока: один и тот же не бывает два раза подряд
const KIND={ayah:'Через аят',ear:'На слух',talk:'Разговор',build:'Собери слово',photo:'По фото',fast:'Быстрое повторение',gap:'Слово во фразе',pair:'Наоборот и похоже'};
function newW(){const g=goalA(unit(S.unit)),gw=g?goalW(g).filter(isNew):[],own=wordsOf(S.unit).filter(w=>isNew(w)&&!gw.includes(w)),q=own.filter(w=>w.l?.length),a=[...q,...own.filter(w=>!w.l?.length)];
  return[...gw.slice(0,Math.max(2,4-a.length)),...a].slice(0,4)}
function kindOf(nf){if(!S.les)return'ayah';const nw=newW(),k=['ayah','talk','build'];if(hasSound())k.splice(1,0,'ear');if((nw.length?nw:left(wordsOf(S.unit))).filter(w=>clr(w.a)).length>1)k.push('photo');
  // новые виды: только если в теме хватает материала
  const kw=nw.length?nw:left(wordsOf(S.unit));if(kw.filter(w=>FRAZ.has(w.a)).length>1)k.splice(2,0,'gap');if(kw.filter(w=>PAIR.has(w.a)).length>1)k.splice(-1,0,'pair');
  if(!nf&&S.lk!=='fast'&&due().length>=8)return'fast';return k[(k.indexOf(S.lk==='fast'?S.lp:S.lk)+1)%k.length]}
const qEar=w=>({...qHard(w),qa:0,ear:w.a,h:'Что ты услышал?'});
const qTap=w=>{const ls=(w.l||[]).filter(l=>AT.has(l));if(!ls.length)return null;const a=ayOf(ls);return a.l.length>14?null:{...qFind(a,a.l.find(l=>ls.includes(l))),w,h:'Найди в аяте: '+w.r}};
const qMean=w=>{const ls=(w.l||[]).filter(l=>AT.has(l));if(!ls.length)return null;const a=ayOf(ls);return a.l.length>14?null:{...qAyah(a,a.l.find(l=>ls.includes(l))),w,good:w.r,o:hardO(w,'r')}};
// слово во фразе: перевод виден, в арабской фразе пропуск, форма отличается только концом
const phr=(t,g)=>t.replace(/\[(.+?)\]/,g?'……':'$1');
const qGap=w=>{const f=FRAZ.get(w.a);return f?{w,q:f[2],h:'Вставь слово',gap:phr(f[1],1),good:w.a,o:hardO(w,'a'),ar:1,why:phr(f[1])}:null};
// противоположное или близкое по смыслу
const partner=w=>(PAIR.get(w.a)||[]).map(([k,b])=>[k,byA(b)]).filter(x=>x[1]);
function qPair(w,not){const P=partner(w),c=P.filter(([,b])=>sOf(b)),x=shuf(c.length?c:P).find(([,b])=>b!==not);if(!x)return null;const[k,b]=x,no=new Set([w,b,...P.map(y=>y[1]),...partner(b).map(y=>y[1])]);
  const ok=y=>!no.has(y)&&!!y.v===!!w.v&&!same(y,b),near=shuf([...new Set([...WORDS.filter(sOf),...(UNITS.find(u=>u.w.includes(w))?.w||[])])].filter(ok)),all=[...near.slice(0,3),...shuf(UNITS.flatMap(u=>u.w).filter(ok))],o=[b.a];for(const y of all)if(o.length<4&&!o.includes(y.a))o.push(y.a);
  return{w,to:b,pk:k,q:w.a,qa:1,sub:w.r,h:k==='o'?'Найди противоположное':'Найди похожее по смыслу',good:b.a,o:shuf(o),ar:1,why:`${w.a} ${k==='o'?'↔':'='} ${b.a}`,whyr:`${w.r} ${k==='o'?'и':'или'} ${b.r}`}}
// если второе слово пары ещё не встречалось, сначала показываем пару
const withPair=qs=>{const seen=new Set;return qs.flatMap(q=>{if(!q.pk||q.re)return[q];const key=[q.w.a,q.to.a].sort().join();if(sOf(q.to)&&sOf(q.w)||seen.has(key))return[q];seen.add(key);return[{w:q.w,to:q.to,pk:q.pk,pr:1},q]})};
// вопрос о слове: сначала те виды, что подходят уроку, и не тот же, что был
function ask(w,kind,not){const all={ar:()=>qHard(w),ru:()=>qHard(w,1),tap:()=>qTap(w),mean:()=>qMean(w),pic:()=>clr(w.a)?qPic(w):null,ear:()=>hasSound()?qEar(w):null,spell:()=>canSpell(w)?qSpell(w):null,gap:()=>qGap(w),pair:()=>qPair(w)};
  const first={gap:['gap'],pair:['pair'],ayah:['tap','mean'],ear:['ear'],talk:['ar','ru'],build:['spell'],photo:['pic'],fast:['ar','ru']}[kind],rest=shuf(Object.keys(all).filter(k=>!first.includes(k)&&(k!=='ear'||kind==='ear'||Math.random()<.4)));
  for(const k of not?[...rest,...first]:[...shuf(first),...rest]){if(k===not)continue;const q=all[k]();if(q)return{...q,k}}return qHard(w)}
function verbQ(ws,n){const v=shuf(ws.filter(w=>VERB[w.a]))[0];if(!v)return[];const f=S.w[v.a]?.f,o=f?[]:[{w:v,fm:1}];for(let i=0;i<n;i++)o.push(qForm(Math.random,v,!f));return o}
const left=ws=>ws.filter(w=>sOf(w)!==3);
// следующая тема, где ещё есть что учить
const nextU=u=>{const i=UNITS.indexOf(u);return UNITS.slice(i+1).find(x=>x.b===u.b&&left(wordsOf(x.id)).length)};
/* ---------- разбор темы: одним касанием отмечаешь знакомое, и в урок оно не попадает ---------- */
const sKey=(u,x)=>u.id+(x?'x':'');
function sortRun(u,x,ws){run={sort:1,u:u.id,x,ws,on:{}};sheet.hidden=true;render();scrollTo(0,0)}
function sortHtml(){const y=run.ws.filter(w=>run.on[w.a]===1).length,n=run.ws.length-y;
  return`<section class="play"><div class="row"><button data-a="quit">Выйти</button><b style="flex:1">${h(unit(run.u).ru)}</b></div><h2>Что ты уже знаешь?</h2><p>Нажми на слово, откроется перевод. Помнишь его: оставь зелёным. Нет: нажми ещё раз.</p>
  <div class="srt">${tiles(run)}</div><div class="srb"><button class="go" data-a="sgo">${n?y?`Учить ${n} ${words5(n)}`:'Учить все':'Знаю все'}</button></div></section>`}
function sortGo(){const r=run,u=unit(r.u);S.srt={...S.srt,[sKey(u,r.x)]:1};for(const w of r.ws)if(r.on[w.a]===1)setS(w,3);else if(r.on[w.a]===2&&!sOf(w))setNew(w);save();run=null;if(left(r.x?bookOf(u.id):wordsOf(u.id)).length)lesson(r.x?u.id:'',1);else{if(!r.x&&u.id===S.unit){const n=nextU(u);if(n){S.unit=n.id;save();toast('Тема знакома. Дальше: '+n.ru)}}V.u=null;go('lesson')}}
/* ---------- проверка всех слов с самого начала: страница за страницей, по порядку учебника ---------- */
const CKP=24,CKB=[['1','Книга 1'],['2','Книга 2'],['3','Книга 3'],['Q','Коран']];let CKL=null;
// каждое слово встречается один раз; d: сколько слов темы уже просмотрено
const ckList=()=>{if(CKL?.n===WORDS.length)return CKL;const seen=new Set(),L=[];for(const u of UNITS){const ws=[];for(const w of[...wordsOf(u.id),...bookOf(u.id)])if(!seen.has(w.a)){seen.add(w.a);ws.push(w)}if(ws.length)L.push({u,ws,b:u.b==='S'?'Q':u.b})}L.n=WORDS.length;L.all=seen.size;return CKL=L};
const ckD=x=>Math.min(x.ws.length,S.ck?.d?.[x.u.id]||0),ckN=b=>ckList().filter(x=>!b||x.b===b).reduce((n,x)=>n+ckD(x),0);
// слова итога: одна тема, книга или всё сразу
const ckWs=(u,b)=>{const L=ckList();return u?L.find(x=>x.u.id===u)?.ws||[]:L.filter(x=>!b||x.b===b).flatMap(x=>x.ws)},isL=w=>sOf(w)===1||sOf(w)===2;
// раньше незнакомые слова проверки лежали отдельным списком и не становились синими
const ckOld=()=>{const c=S.ck;if(!c?.n?.length)return;for(const a of c.n){const w=byA(a);if(w&&!sOf(w))setNew(w)}c.n=[];save()};
// u: выбранная тема, i: с какого слова; тему, просмотренную до конца, показываем с начала
function ckOpen(b,u,at){const L=ckList(),ok=x=>(!b||x.b===b)&&ckD(x)<x.ws.length,x=u?L.find(x=>x.u.id===u):L.find(ok);if(!x)return ckSum('',b);if(u&&at==null&&ckD(x)>=x.ws.length)return ckSum(u);const i=at??ckD(x);run={sort:1,all:1,b,x,i,ws:x.ws.slice(i,i+CKP),on:{}};sheet.hidden=true;render();scrollTo(0,0)}
function ckSum(u,b){const x=u&&ckList().find(x=>x.u.id===u);run={sort:1,all:1,end:1,u:x?u:'',x:x||null,b:x?x.b:b||'',ws:[],on:{}};sheet.hidden=true;render();scrollTo(0,0)}
function ckSave(next){const r=run;if(!r?.all||r.end)return;if(next)bump('chk',r.ws.length);const c=S.ck||={d:{},f:[],n:[]};
  for(const w of r.ws){const o=r.on[w.a];if(o===1)setS(w,3);else if(o===2&&sOf(w)===3)setS(w,2);else if(o===2&&!sOf(w))setNew(w)}
  r.on={};if(next)c.d={...c.d,[r.x.u.id]:Math.max(c.d?.[r.x.u.id]||0,r.i+r.ws.length)};save()}
// тема просмотрена: показываем её итог, а оттуда учим синее, повторяем зелёное или идём дальше
function ckNext(){const{b,x,i,ws}=run,e=i+ws.length;ckSave(1);if(e<x.ws.length)ckOpen(b,x.u.id,e);else ckSum(x.u.id)}
// следующая тема: сначала после этой, потом пропущенные раньше
const ckAft=(x,b)=>{const L=ckList(),ok=y=>y!==x&&(!b||y.b===b)&&ckD(y)<y.ws.length;return(x&&L.slice(L.indexOf(x)+1).find(ok))||L.find(ok)};
/* ---------- учим отмеченное синим: разными способами ---------- */
const WAYS={mix:['Вперемешку','Всё понемногу'],card:['Карточки','Посмотреть и вспомнить'],spell:['По буквам','Собрать слово'],ear:['На слух','Услышать и узнать'],gap:['Во фразе','Вставить и собрать'],ayah:['В аяте','Найти в Коране']};
const wayOk={mix:()=>1,card:()=>1,spell:canSpell,ear:()=>hasSound(),gap:w=>FRAZ.has(w.a),ayah:w=>(w.l||[]).some(l=>AT.has(l))};
const words12=(L,n)=>{const now=Date.now(),k=w=>{const o=S.w[w.a];return o.nw?1:o.d<=now?0:2};return shuf(L).sort((a,b)=>k(a)-k(b)).slice(0,n)};
// новые слова входят по два: карточка, сразу вопрос, потом ещё два вопроса другого вида
function learnRun(k,u,b){const all=ckWs(u,b),g=k==='know',L=all.filter(w=>g?sOf(w)===3:isL(w)&&wayOk[k](w));if(!L.length)return;
  let qs=[];const sc={sc:[u||'',b||''],way:k},title=g?'Знакомые слова':WAYS[k][0];
  if(g){const KS=['talk','build','photo','gap','pair'];qs=shuf(L).sort((x,y)=>S.w[x.a].t-S.w[y.a].t).slice(0,12).map((w,i)=>ask(w,KS[i%5]))}
  else qs=drill(k,[...ckNew(L).slice(0,6),...words12(L.filter(w=>!S.w[w.a].nw),8)].slice(0,k==='mix'?8:10));
  start(qs,{title,...sc})}
// two: слова, которые спросим ещё раз другим видом задания
function drill(k,ws,two=ws){let qs=[];const N=ws.filter(w=>S.w[w.a].nw),O=ws.filter(w=>!S.w[w.a].nw),KS=shuf(['talk','build','photo','gap','pair','ayah','ear']);
    const one={card:w=>qHard(w),spell:qSpell,ear:qEar,gap:w=>qGap(w)||qHard(w),ayah:w=>qTap(w)||qMean(w)||qHard(w)}[k],was=new Map,mk1=(w,i)=>{if(one)return one(w);const q=ask(w,KS[i%7],was.get(w));was.set(w,q.k);return q};
    for(let i=0;i<N.length;i+=2){const p=N.slice(i,i+2);qs.push(...p.map(w=>({w,card:1})),...shuf(p).map(w=>k==='ayah'||k==='gap'||k==='spell'?qHard(w):mk1(w,i)))}
    if(k==='card'){qs.push(...O.map(w=>({w,card:1})),...shuf(ws).map(w=>qHard(w,1)))}
    else if(k==='gap')qs.push(...shuf(ws).map(mk1),...shuf(ws).map(qOrder).filter(Boolean).slice(0,4));
    else if(k==='ayah')qs.push(...shuf(ws).map(mk1),...shuf(ws).map(qMean).filter(Boolean).slice(0,5));
    else if(k==='mix')qs=withPair([...qs,...shuf(ws).map((w,i)=>mk1(w,i+3)),...shuf(two).map((w,i)=>mk1(w,i+5))]);
    else qs.push(...shuf(ws).map(mk1),...shuf(N).map(mk1));
  return qs}
/* ---------- слова на сегодня: ошибки, повторение и отмеченные «учу» одной кнопкой ---------- */
const NEWD=12; // новых в день отсюда: больше не запомнить, остальные придут завтра
const newN=()=>S.dw?.d===day()?S.dw.n:0;
const today_=()=>{const D=due().sort((a,b)=>S.w[a.a].d-S.w[b.a].d),e=D.filter(w=>S.w[w.a].e>0).sort((a,b)=>S.w[b.a].e-S.w[a.a].e),p=D.filter(w=>!S.w[w.a].e),nw=WORDS.filter(w=>S.w[w.a]?.nw&&sOf(w)),n=nw.slice(0,Math.max(0,NEWD-newN())),k=dueK();return{e,r:[...p,...k],n,more:nw.length-n.length,all:[...e,...p,...n,...k]}};
const tdSub=t=>[t.e.length?`Ошибки: ${t.e.length}`:'',t.r.length?`Повторить: ${t.r.length}`:'',t.n.length?`Новые: ${t.n.length}`:''].filter(Boolean).join('. ');
const rest_=()=>WORDS.filter(w=>isL(w)&&!S.w[w.a].nw&&S.w[w.a].d>Date.now());
// подход: понемногу из каждой части, свободные места занимает то, чего больше
function tdPick(t,ok){const P=[[t.e,4],[t.n,4],[t.r,4]].map(([L,n])=>[L.filter(ok),n]),a=P.flatMap(([L,n])=>L.slice(0,n));for(const[L,n]of[P[0],P[2],P[1]])for(const w of L.slice(n))if(a.length<12)a.push(w);return a}
function tdRun(k='mix'){const t=today_();let ws=tdPick(t,wayOk[k]);if(!ws.length)ws=shuf(rest_().filter(wayOk[k])).slice(0,12);if(!ws.length)return;V.gs='today';start(drill(k,ws,ws.filter(w=>S.w[w.a].e>0)),{title:'Слова на сегодня',td:k})}
const todayRow=()=>{const t=today_(),n=t.all.length;return n||WORDS.some(sOf)?`<button class="rowbtn tdr" data-a="today"><b>Слова на сегодня</b><span>${n?tdSub(t):'На сегодня всё'}</span>${n?`<i>${n}</i>`:''}</button>`:''};
function todayHtml(){const t=today_(),n=t.all.length,L=mist(),R=rest_(),pool=n?t.all:R,d=new Date(),tm=R.filter(w=>S.w[w.a].d<new Date(d.getFullYear(),d.getMonth(),d.getDate()+2)).length+Math.min(NEWD,t.more);
  const ways=Object.entries(WAYS).filter(([k])=>k!=='mix').map(([k,[b,x]])=>{const c=pool.filter(wayOk[k]).length;return c?`<button data-a="tdgo" data-k="${k}"><b>${b}<i>${c}</i></b><small>${x}</small></button>`:''}).join('');
  return`<div class="row"><button data-a="gsb">Назад</button></div><h2>Слова на сегодня</h2>
  ${n?`<section class="ckc l"><h3>Осталось <b>${n}</b></h3><p>${tdSub(t)}.</p><button class="go wide" data-a="tdgo" data-k="mix">Начать</button><div class="ckm">${ways}</div></section>`
  :`<section class="ckc y"><h3>На сегодня всё</h3><p>${tm?`Завтра: ${tm} ${words5(tm)}.`:'Новые слова появятся после урока или проверки слов.'}</p>${R.length?`<button class="wide" data-a="tdgo" data-k="mix">Повторить ещё раз</button><div class="ckm">${ways}</div>`:''}</section>`}
  ${t.more?`<button class="rowbtn" data-a="cknl"><b>Ещё новых: ${t.more}</b><span>Придут в следующие дни. Можно начать сейчас</span></button>`:''}
  ${L.length?`<h3>Мои ошибки: ${L.length}</h3><p>Слово уходит отсюда, когда вспомнишь его в три разных дня.</p><button class="wide" data-a="mgo">Повторить только ошибки</button><div class="list">${L.slice(0,80).map(wRow).join('')}</div>`:''}`}
const ckNew=L=>L.filter(w=>S.w[w.a]?.nw);
const ckTn=u=>u.b==='1'||u.b==='2'||u.b==='3'?`${u.n}. ${u.ru}`:u.ru;
function ckTopics(){const b=run.x?.b||run.b||'1',L=ckList().filter(x=>x.b===b),k=CKB.find(x=>x[0]===b)[1];sheet.innerHTML=`<div role="dialog" aria-label="Тема"><h2>${k}</h2><div class="ckt">${L.map(x=>{const d=ckD(x),n=x.ws.length,on=run.x===x;return`<button data-a="cku" data-u="${h(x.u.id)}" aria-pressed="${on}"><b>${h(ckTn(x.u))}</b><small>${d>=n?'Проверена'+(x.ws.some(isL)?`. Учу: ${x.ws.filter(isL).length}`:''):d?`${d} из ${n}`:`${n} ${words5(n)}`}</small></button>`}).join('')}</div><button data-a="close">Закрыть</button></div>`;sheet.hidden=false;sheet.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'center'})}
function ckHtml(){const r=run,all=ckList().all,dn=ckN(),bk=`<div class="row ckb">${CKB.map(([k,t])=>`<button data-a="ckb" data-b="${k}" aria-pressed="${(r.x?.b||r.b)===k}">${t}</button>`).join('')}</div>`;
  if(r.end){const ws=ckWs(r.u,r.b),B=ws.filter(isL),K=ws.filter(w=>sOf(w)===3).length,rest=ws.length-B.length-K,now=Date.now(),nw=ckNew(B).length,du=B.filter(w=>!S.w[w.a].nw&&S.w[w.a].d<=now).length,nx=ckAft(r.x,r.b),n=Math.min(8,Math.min(6,nw)+B.length-nw),fin=r.x?'':r.b?ckN(r.b)>=ws.length:dn>=all;
   const ways=Object.entries(WAYS).filter(([k])=>k!=='mix').map(([k,[t,d]])=>{const c=B.filter(wayOk[k]).length;return c?`<button data-a="ckl" data-k="${k}"><b>${t}<i>${c}</i></b><small>${d}</small></button>`:''}).join('');
   return`<section class="play"><div class="row"><button data-a="quit">Выйти</button><b style="flex:1">${dn} из ${all}</b>${r.u||r.b?'<button data-a="cks">Итог</button>':''}</div><div class="stack"><i class="b3" style="width:${100*dn/all}%"></i></div>${bk}${r.x?`<button class="ckh" data-a="ckt"><span><b>${h(ckTn(r.x.u))}</b><small>${ckD(r.x)>=ws.length?'Тема проверена':`Просмотрено ${ckD(r.x)} из ${ws.length}`}</small></span><i>Темы</i></button>`:r.b?`<button class="ckh" data-a="ckt"><span><b>${CKB.find(x=>x[0]===r.b)[1]}</b><small>${fin?'Все слова проверены':`Просмотрено ${ckN(r.b)} из ${ws.length}`}</small></span><i>Темы</i></button>`:`<h2>${fin?'Все слова проверены':'Итог проверки'}</h2>`}
   ${stack(ws)}
   ${B.length?`<section class="ckc l"><h3>Учу <b>${B.length}</b></h3><p>${[nw?`Новых: ${nw}`:'',du?`Пора повторить: ${du}`:'',B.length-nw-du?`Вернутся позже: ${B.length-nw-du}`:''].filter(Boolean).join('. ')}.</p><button class="${nw+du?'go':''} wide" data-a="ckl" data-k="mix">${nw+du?`Учить ${n} ${words5(n)}`:'Повторить ещё раз'}</button><div class="ckm">${ways}</div><small>Слово станет зелёным, когда вспомнишь его в три разных дня.</small></section>`:''}
   ${K?`<section class="ckc y"><h3>Знаю <b>${K}</b></h3><p>Не вспомнишь слово, и оно вернётся в «Учу».</p><button class="wide" data-a="ckl" data-k="know">Пройтись по знакомым</button></section>`:''}
   ${r.x&&rest?`<button class="rowbtn" data-a="ckun"><b>Не отмечено: ${rest}</b><span>Вернуться и отметить</span></button>`:''}
   ${nx?`<button class="rowbtn cknx" data-a="cku" data-u="${h(nx.u.id)}"><b>${r.x||r.b?'Дальше':'Проверять дальше'}: ${h(ckTn(nx.u))}</b><span>${nx.ws.length-ckD(nx)} ${words5(nx.ws.length-ckD(nx))}</span></button>`:''}
   ${B.length&&r.x?`<h3>Слова, которые учу</h3><div class="list">${B.slice(0,80).map(wRow).join('')}</div>`:''}<button class="quiet" data-a="ckr">${r.x?'Отметить тему заново':'Начать проверку сначала'}</button></section>`}
  const y=r.ws.filter(w=>r.on[w.a]).length,g=r.ws.every(w=>r.on[w.a]);
  return`<section class="play"><div class="row"><button data-a="quit">Выйти</button><b style="flex:1">${dn} из ${all}</b><button data-a="cks">Итог</button></div><div class="stack"><i class="b3" style="width:${100*dn/all}%"></i></div>${bk}<button class="ckh" data-a="ckt"><span><b>${h(ckTn(r.x.u))}</b><small>${r.x.ws.length>CKP?`Слова ${r.i+1}–${r.i+r.ws.length} из ${r.x.ws.length}`:`${r.x.ws.length} ${words5(r.x.ws.length)}`}</small></span><i>Темы</i></button><p>Одно нажатие: знаю, зелёное. Второе: учу, синее. Остальные слова останутся как были.</p>
  <div class="srt ck">${tiles(r)}</div><div class="srb ckp"><button data-a="cky" ${g?'disabled':''}>Все знаю</button><button class="go" data-a="ckg">${y?'Дальше':'Пропустить'}</button></div></section>`}
const tiles=r=>r.ws.map((w,i)=>`<button data-a="stap" data-i="${i}" class="${['','y','n'][r.on[w.a]||0]}"><span class="ar" lang="ar">${h(w.a)}</span>${r.on[w.a]?h(w.r):''}</button>`).join('');
const achvHtml=()=>`<div class="row"><button data-a="gsb">Назад</button></div><h2>Достижения</h2><div class="acv">${achv().map(x=>`<div class="${x.ok?'y':''}"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3l6 12 13-4-4 13 6 0-6 0 4 13-13-4-6 12-6-12-13 4 4-13-6 0 6 0-4-13 13 4z"/>${x.ok?'<path class="k" d="M16 25l6 6 11-13"/>':''}</svg><b>${x.t}</b><span>${x.ok?'Получено':`${x.n} из ${x.m}`}</span></div>`).join('')}</div>`;
const ckRow=()=>{const d=ckN();return`<button class="rowbtn" data-a="ck"><b>Проверить все слова</b><span>${d?`Просмотрено ${d} из ${ckList().all}`:'С самого начала: что знаешь, а что учить'}</span></button>`};
// «Знаю» прямо в уроке: слово уходит из всех его заданий, на его место встаёт следующее новое
function knowIt(){const r=run,q=r?.qs?.[r.i],w=q?.w;if(!w)return;setS(w,3);const j=r.i;r.qs=r.qs.filter((x,i)=>i<=j||x.w!==w&&x.to!==w);
  if(q.done){const b=$('.kw[data-a=know]');if(b){b.disabled=true;b.textContent='Отмечено: знаю'}return}
  const has=new Set(r.qs.map(x=>x.w)),n=q.card&&(r.les||r.bk)&&(r.bk?bookNew(r.bk):wordsOf(S.unit).filter(isNew)).find(x=>!has.has(x));if(n){r.qs.splice(j+1,0,{w:n,card:1});r.qs.splice(Math.min(j+3,r.qs.length),0,ask(n,r.kind));r.qs.splice(Math.min(j+7,r.qs.length),0,ask(n,r.kind,'ar'))}
  q.sk=1;delete q.good;delete q.tap;delete q.spell;snd('flip');next()}
function lesson(x,nf){
  {const u=x?unit(x):unit(S.unit),n=(x?bookOf(u.id):wordsOf(u.id)).filter(w=>!sOf(w));if(n.length>3&&!S.srt?.[sKey(u,x)])return sortRun(u,x?1:0,n);if(!x&&!left(wordsOf(u.id)).length){const v=nextU(u);if(v){S.unit=v.id;save();return lesson()}}}
  const u=x?unit(x):unit(S.unit),bw=x&&bookOf(u.id),kind=x?BK[(S.bl||0)%BK.length]:kindOf(nf),all=bw||wordsOf(u.id),g=x?null:goalA(u),ays=[],was=new Map(),nw=x?bookNew(u.id).slice(0,4):kind==='fast'?[]:newW(),weak=all.filter(w=>sOf(w)&&!firm(w));
  const d=shuf(due().filter(w=>!nw.includes(w))),base=nw.length?nw:kind==='fast'?d.slice(0,12):[...new Set([...shuf(weak),...shuf(left(all).length?left(all):all)])].slice(0,6);
  const gi=g&&!S.goal?.[u.id]&&nw.length&&goalW(g).every(w=>!sOf(w))?[{gi:1,ay:g}]:[],mid=[];
  // новые слова парами: познакомились с двумя, сразу проверили оба, потом следующие два
  const intro=w=>{const p=path(w,ays,u.s).filter(q=>!q.tap&&(q.card||!q.ay||q.ay.l.length<=22));return kind==='ayah'||Math.random()<.5?p:p.slice(0,1)};
  for(let i=0;i<nw.length;i+=2){const p=nw.slice(i,i+2);mid.push(...p.flatMap(intro),...shuf(p).map(w=>{const q=ask(w,kind);was.set(w,q.k);return q}))}
  if(kind!=='fast'&&!x){const s=srcs().find(x=>fresh(x).some(y=>!nw.includes(y.w)));if(s){const g=fresh(s).filter(x=>!nw.includes(x.w)).slice(0,2);mid.push(...g.map(lnCard),...g.filter(x=>x.a).map(x=>lnGap(x,s.w)).filter(Boolean))}}
  const old=(nw.length?d.slice(0,4):base).map(w=>ask(w,kind)),second=(nw.length?nw:kind==='fast'?[]:base).map(w=>ask(w,kind,was.get(w)||'ru'));
  const say=kind==='talk'?[qWho(),...verbQ(base,2),qWho(),qWho()]:Math.random()<.5?verbQ(base,1):[qWho()];
  // раз в урок: собрать фразу из слова темы и узнать семью корня
  const extra=[shuf(base).map(qOrder).find(Boolean),S.les%2?(f=>f.length?qRoot(...shuf(f)[0]):null)(fams().filter(([,ws])=>ws.some(w=>base.includes(w)))):null].filter(Boolean);
  start([...gi,...withPair([...mid,...shuf([...old,...second])]),...extra,...(say.length?say:[qWho()])],x?{title:'Слова книги',ays,bk:u.id,kind}:{title:u.ru,ays,les:1,kind,left:u.s?suraLeft(u.s):0});
}
// слова книги сверх основных: сначала те, что есть в аятах
const BK=['ayah','talk','build','ear'],bookOf=id=>unit(id)?.x||[],bookNew=id=>{const n=bookOf(id).filter(isNew);return[...n.filter(w=>w.l?.length),...n.filter(w=>!w.l?.length)]};
function story(n){const e=STORY[n];if(!e)return;run={story:1,n,i:0,ok:0,o:e.x.map(t=>t.o?shuf([0,1,2]):0),bad:[]};render();scrollTo(0,0)}
function storyHtml(){const e=STORY[run.n],x=e.x,end=run.i>=x.length;
  return`<section class="play story"><div class="row"><button data-a="quit">Выйти</button><b style="flex:1">Серия ${run.n+1}. ${h(e.t)}</b></div>${x.slice(0,run.i).map((t,i)=>t.o?`<div class="say me">${vstBtn(i)}<p class="ar" lang="ar">${h(t.o[0])}</p><small>${h(t.q)}</small></div>`:bub(t,i)).join('')}${end?`<div class="cliff"><p>${h(e.e)}</p></div>${(s=>s?`<h3>Новые слова диалога</h3>${chips(s)}<div class="row">${talkBtn(s)}</div>`:'')(srcE(run.n))}<div class="row end"><button class="wide" data-a="sdone">${run.n+1<STORY.length?'Продолжение после следующего урока':'Конец истории'}</button></div>`:x[run.i].o?`<div class="ask"><h2>${h(x[run.i].q)}</h2>${run.o[run.i].map(k=>`<button class="ar" lang="ar" data-a="sans" data-k="${k}" ${run.bad.includes(k)?'disabled':''}>${h(x[run.i].o[k])}</button>`).join('')}<p id="fb">${run.bad.length?`Подсказка: <bdi>${h(x[run.i].y)}</bdi>`:''}</p></div>`:bub(x[run.i],run.i)+'<div class="row end"><button class="go wide" data-a="snext">Дальше</button></div>'}</section>`}
const vstBtn=i=>VO.has({v:'s'+run.n,i})?`<button class="vsb" data-a="vst" data-vj="${i}" aria-pressed="false" aria-label="Слушать"><i></i></button>`:'';
const bub=(t,i)=>`<div class="say">${vstBtn(i)}<small><bdi class="ar">${h(t.n)}</bdi>, ${h(t.d)}</small><p class="ar" lang="ar">${h(t.a)}</p><small>${h(t.r)}</small></div>`;
const DU='ABCDEFGHJKMNPQRSTUVWXYZ23456789',newCode=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>DU[x%DU.length]).join('');
/* ---------- друзья: группа по коду, общий счёт и игра одновременно ---------- */
const GV=17,LIM=12,MODES={f:['Кто быстрее','Все видят один вопрос сразу'],r:['Гонка','Одни и те же 10 вопросов, каждый в своём темпе'],l:['Учим вместе','Новые слова и общая цель на всех']};
const GM={cur:null,a:null,mine:null,seen:new Set(),end:0,cd:0,inv:null,done:new Set(),try:0};
const WEB=!!window.claude?.use&&!window.Phone;let RO=null,rmWeb=null,rmOut_=null,rmT=0,rmTr=0;
const rmMine=()=>({n:S.nick||'Гость',v:GV,hb:run?.room||run?.pt||V.tab==='class'?(WEB?15:6):25,cr:S.rm.cr?1:0,sn:S.rm.sn||0,p:S.rm.p||0,w:S.rm.w||0,gm:S.rm.gm||0,k:count(3),g:Party.g()||GM.mine,a:GM.a,y:Party.y(),pk:Chat.pk(),ac:Chat.acks()});
const rmPut=now=>{if(S.rm)RO?.put(now)};
// в версии по ссылке посредник — общая таблица claude.ai: каждый пишет только свою строку
const viaDb=async(code,pid,onPeer,onState,onInk)=>{let first=true,K=[];const q=new Map();rmWeb=()=>{for(const p of players){if(p.id===uid)continue;const id=String(p.id).toLowerCase().replace(/[^a-z0-9]/g,'').slice(-12);const x=p.r?.c===code?p.r.s:null;if(x){if(q.get(id)!==x.q){q.set(id,x.q);onPeer(id,x,first)}const K=p.r.k;if(K&&onInk&&Array.isArray(K))for(const o of K)onInk(id,o)}else if(q.delete(id))onPeer(id,null,false)}first=false};
  onState(1);if(players.length)rmWeb();let busy=0,again=0;const push1=async()=>{if(busy){again=1;return}busy=1;try{await db.doc('players/'+uid).set(JSON.parse(JSON.stringify({nick:S.nick||'Гость',wk:week(),wxp:S.wk===week()?S.wxp:0,xp:S.xp,known:count(3),streak:streak(),duels:Object.fromEntries(Object.entries(S.duels).slice(-20)),...(rmOut_?{r:rmOut_}:{})})));onState(1)}catch{onState(0)}busy=0;if(again){again=0;push1()}};
  return{ink(o){K=K.filter(x=>x.id===o.id&&x.r===o.r&&x.n!==o.n);K.push(o);if(rmOut_){rmOut_.k=K;push1()}},put(s){rmOut_={c:code,s,...(K.length&&s.y?{k:K}:{})};push1()},gone(){rmOut_=null;push1()},close(){rmWeb=null}}};
async function rmConnect(){if(!S.rm||!window.Room||WEB&&!(db&&uid))return;S.pid||=newCode(10).toLowerCase();const code=S.rm.c;
  RO||=new Room(rmGot,()=>{if(!WEB)Chat.net();if(V.tab==='class'&&!run)rmPaint()},Party.inked,Chat.got);if(WEB)RO.slow=600;GM.try=Date.now();
  ptBack();if(!WEB){await Chat.join(code,S);if(S.rm?.c!==code||!RO)return}try{await RO.join(S.rm.c,S.pid,rmMine,WEB?viaDb:null);if(!WEB)Chat.post()}catch{toast('Связь с друзьями не включилась.')}
  if(!WEB&&!await new Promise(z=>setTimeout(()=>z(RO?.net),9000))&&S.rm&&V.tab==='class'&&!run)rmPaint()}
document.addEventListener('visibilitychange',()=>document.hidden?RO?.pause():RO?.resume());document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{ST.tell();ML.start()},3000)});
const rmFoes=()=>RO&&GM.cur?[...RO.peers].filter(([,p])=>p.a?.id===GM.cur.id).map(([id,p])=>({id,...p,on:RO.online(p)})):[];
function rmGot(id,p,live){if(!S.rm)return;const c=S.rm.peers||={};
  if(!p){delete c[id];Chat.drop(id);if(V.ch===id)V.ch=null;rmPaint();frBadge();return save()}
  if(p.cr&&p.sn>(S.rm.sn||0)){Object.assign(S.rm,{sn:p.sn,p:0,w:0,gm:0});for(const k in c)c[k].p=c[k].w=0;save();toast('Новый счёт: все начинают с нуля.');rmPut()}
  const o=c[id],n={n:p.n,p:p.p,w:p.w,k:p.k,sn:p.sn,pk:p.pk,t:p.ts||o?.t||0};if(!o||o.pk!==n.pk||n.t-(o.t||0)>3e5||o.p!==n.p||o.n!==n.n||o.w!==n.w||o.sn!==n.sn){if(!o&&live&&!run)toast(p.n+' в группе');c[id]=n;const l=Object.keys(c);if(l.length>40)delete c[l[0]];clearTimeout(rmT);rmT=setTimeout(save,1500)}Chat.peer(id,p);
  if(p.g?.o){const nw=!GM.seen.has(p.g.id);GM.seen.add(p.g.id);if(live&&nw&&!run?.room&&!p.g.st)ptCalled(p.g,p.n,id);Party.peer(id,p);if(run?.pt)return}else if(run?.pt){Party.peer(id,p);return rmSettle()}
  if(p.g&&!GM.seen.has(p.g.id)){GM.seen.add(p.g.id);if(live)rmCalled(p.g,p.n)}
  rmSettle();if(run?.room){rmLive();rmTick()}else rmPaint()}
const ptBack=()=>{const r=S.rm&&!run&&Party.lost();if(r)ptAsk(r.g,r.h,'Игра ещё идёт','Вернуться')};
function ptCalled(g,who,id){if(!Party.okv(g))return toast('У вас разные версии приложения. Обновите его оба.');if(run?.pt){if(Party.called(g,id)!=='ask')return}else if(!run&&V.tab==='games'&&sheet.hidden){run={pt:1};Party.join(g,id);return render()}
  ptAsk(g,id,`${who} зовёт`,'Играть')}
function ptAsk(g,id,t,b){GM.pinv=[g,id];$('#inv')?.remove();const e=document.createElement('div');e.id='inv';e.setAttribute('role','alert');e.innerHTML=`<b>${h(t)}: ${Object.values(Party.games).find(x=>x.m===g.m)?.t||'игра'}</b><div class="row"><button class="go" data-a="ptinv">${b}</button><button data-a="rmno">Не сейчас</button></div>`;document.body.append(e);snd('flip');setTimeout(()=>e.remove(),40000)}
function rmCalled(g,who){if(g.v!==GV)return toast('У вас разные версии приложения. Обновите его оба.');if(!unit(g.u))return;
  if(GM.cd&&GM.cur){if(g.id<GM.cur.id)rmPlay(g);return}
  if(!run&&V.tab==='class'&&sheet.hidden)return rmPlay(g);if(run?.room)return;
  GM.inv=g;$('#inv')?.remove();const e=document.createElement('div');e.id='inv';e.setAttribute('role','alert');e.innerHTML=`<b>${h(who)} зовёт: ${MODES[g.m][0]}</b><div class="row"><button class="go" data-a="rminv">Играть</button><button data-a="rmno">Не сейчас</button></div>`;document.body.append(e);snd('flip');setTimeout(()=>e.remove(),25000)}
// вопросы строятся из общего числа: у всех они одинаковые и в одном порядке
function rmQs(g){const r=rnd(g.s),u=unit(g.u),all=UNITS.filter(x=>x.b===u.b).flatMap(x=>x.w),src=[...u.w,...(u.x||[]).filter(w=>w.x)],ws=shuf(src,r).slice(0,g.m==='l'?5:7);
  const ay=ws=>{const o=[];for(const w of ws){const c=(w.l||[]).flatMap(l=>(AT.get(l)||[]).map(i=>[i,l])).filter(([i,l])=>A[i].l.length<15&&BYL.get(l)===w);if(c.length){const[i,l]=c[r()*c.length|0];o.push(qAyah(A[i],l,r))}}return o};
  if(g.m==='l')return[...ws.map(w=>({w,card:1})),...ws.map(w=>qWord(w,0,r,all)),...ay(ws).slice(0,2),...shuf(ws,r).map(w=>qWord(w,1,r,all))];
  const a=ay(shuf(u.w,r).filter(w=>!ws.includes(w))).slice(0,2),q=[...ws.map((w,i)=>qWord(w,i%2,r,all)),...a,qWho(r),qForm(r)];return shuf(q.slice(0,10),r)}
function rmStart(m,u){if(!S.rm)return;const g={id:(Date.now().toString(36)+newCode(6)).toLowerCase(),m,u:u||V.ru||rmUnit(),s:crypto.getRandomValues(new Uint32Array(1))[0]>>>1,v:GV};GM.mine=g;GM.seen.add(g.id);rmPlay(g)}
const rmUnit=()=>/^[123Q]-/.test(S.unit)?S.unit:'1-1';
function rmPlay(g){audStop();clearInterval(timer);run=null;sheet.hidden=true;$('#inv')?.remove();clearInterval(GM.ci);Object.assign(GM,{cur:g,a:{id:g.id,i:0,c:0,s:0,m:'',f:0},end:0,cd:3,inv:null});V.tab='class';rmPut(true);render();scrollTo(0,0);snd('flip');
  GM.ci=setInterval(()=>{if(--GM.cd>0){render();snd('flip');return}clearInterval(GM.ci);GM.cd=0;if(!S.rm)return render();start(rmQs(g),{title:MODES[g.m][0],room:g.m});if(g.m==='f'){clearInterval(rmTr);rmTr=setInterval(rmTick,250)}},1000)}
const rmCount=()=>`<section class="play cdn"><h2>${MODES[GM.cur.m][0]}</h2><p>${h(uName(unit(GM.cur.u)))}</p><div class="cd" aria-live="assertive">${GM.cd}</div><p>${h(['Ты',...rmFoes().map(p=>p.n)].join(', '))}</p></section>`;
function rmTrack(){const n=run.qs.filter(q=>!q.card).length,F=rmFoes().sort((a,b)=>b.a.c-a.a.c),lane=(nm,c,cl,s)=>`<div class="lane"><i class="${cl}" style="inset-inline-start:${Math.min(82,82*c/n)}%"></i><span>${h(nm)} · ${s}</span></div>`;
  const all=run.good+F.reduce((x,p)=>x+p.a.c,0),goal=Math.ceil(n*(F.length+1)*.8);
  return`<div class="track" id="rt">${run.room==='l'?`<p><b>Вместе верно: ${all} из ${goal}</b></p><progress max="${goal}" value="${Math.min(goal,all)}"></progress>`:''}${lane('я',run.good,'me',run.score)}${F.slice(0,5).map(p=>lane(p.n+(p.on||p.a.f?'':' (нет связи)'),p.a.c,'foe',p.a.s)).join('')}</div>`}
function rmLive(){const e=$('#rt');if(e)e.outerHTML=rmTrack()}
// после моего ответа: в «Кто быстрее» ждём остальных
function rmAns(){const q=run.qs[run.i];Object.assign(GM.a,{i:run.i+1,c:run.good,s:run.score,m:run.marks});rmPut(true);rmLive();if(run.room!=='f')return false;run.at=Date.now();rmTick();return true}
function rmTick(){if(run?.room!=='f')return clearInterval(rmTr);const q=run.qs[run.i],el=Date.now()-run.qt,c=$('#clock');
  if(!q.done){if(c)c.textContent=Math.max(0,Math.ceil(LIM-el/1000))+' с';if(el>LIM*1000)answer(false);return}
  if(run.adv===run.i)return;const w=rmFoes().filter(p=>p.on&&!p.a.f&&p.a.i<=run.i);if(c)c.textContent='';
  if(w.length&&el<LIM*1000+3000){const f=$('#fb');if(f){f.className='';f.textContent='Ждём: '+w.map(p=>p.n).join(', ')}return}
  run.adv=run.i;const f=$('#fb'),ok=rmFoes().filter(p=>p.a.m[run.i]==='■').map(p=>p.n);if((run.marks||'')[run.i]==='■')ok.unshift('ты');
  if(f){f.className='';f.innerHTML=`${q.w?`<span class="ar" style="font-size:26px" lang="ar">${h(q.w.a)}</span> ${h(q.w.r)}<br>`:q.why?`<span class="ar" style="font-size:24px" lang="ar">${h(q.why)}</span><br>`:''}Верно: ${ok.length?h(ok.join(', ')):'никто'}`}
  const r=run,i=run.i;setTimeout(()=>{if(run===r&&run.i===i)next()},2200)}
function rmDone(r){clearInterval(rmTr);Object.assign(GM.a,{i:r.qs.length,c:r.good,s:r.score,m:r.marks||'',f:1});GM.n=r.qs.filter(q=>!q.card).length;GM.bad=[...new Map(r.done.filter(q=>q.w).map(q=>[q.w.a,q.w])).values()];GM.end=1;V.tab='class';rmPut(true);rmSettle();render();scrollTo(0,0)}
function rmQuit(){const r=run;run=null;while((r.marks||'').length<r.i)r.marks=(r.marks||'')+'□';rmDone(r)}
// победа считается один раз, когда закончили все, кто на связи
function rmSettle(){const g=GM.cur;if(!g||!GM.a?.f||GM.done.has(g.id))return;const F=rmFoes();if(!F.length||F.some(p=>!p.a.f&&p.on))return;GM.done.add(g.id);S.rm.gm=(S.rm.gm||0)+1;
  if(g.m==='l'){const n=GM.n*(F.length+1);if(GM.a.c+F.reduce((x,p)=>x+p.a.c,0)>=n*.8)xp(50)}else if(GM.a.s>0&&F.every(p=>p.a.s<=GM.a.s)){S.rm.w=(S.rm.w||0)+1;xp(50)}save();rmPut(true)}
const marks=m=>`<span class="marks sm">${m.replace(/./g,x=>`<i class="${x==='■'?'y':''}"></i>`)}</span>`;
function rmEnd(){const g=GM.cur,F=rmFoes(),me={me:1,n:S.nick||'Я',a:GM.a,on:1},T=[me,...F].sort((x,y)=>y.a.s-x.a.s),wait=F.filter(p=>!p.a.f&&p.on),all=T.reduce((x,p)=>x+p.a.c,0),goal=Math.ceil(GM.n*T.length*.8),top=T.filter(p=>p.a.s===T[0].a.s);
  const ttl=wait.length?'Ждём остальных':g.m==='l'?all>=goal?'Цель взята вместе!':'Чуть-чуть не хватило':!F.length?'Готово':top.length>1?'Ничья':top[0].me?'Победа за тобой!':`${h(top[0].n)} впереди`;
  return`<section class="play"><div class="win"><h2>${ttl}</h2><p>${g.m==='l'?`Вместе верно: ${all}, цель была ${goal}`:`Верно ${GM.a.c} из ${GM.n}`}</p></div><table class="rk"><tr><th></th><th>Верно</th><th>Очки</th></tr>${T.map((p,i)=>`<tr class="${p.me?'me':''}"><td>${i+1}. ${h(p.n)}${p.me?' (я)':''}${marks(p.a.m)}</td><td>${p.a.c}</td><td>${p.a.f?p.a.s:p.on?p.a.s+'…':'не в игре'}</td></tr>`).join('')}</table>${!F.length?'<p>Никто не успел присоединиться. Позови друзей в группу.</p>':''}${GM.bad?.length?`<h3>Повтори эти слова</h3>${GM.bad.map(wRow).join('')}`:''}<div class="row end"><button class="go" data-a="rmagain">Ещё раз</button><button class="wide" data-a="rmback">К группе</button></div></section>`}
const rmTable=()=>{const s=S.rm.sn||0,P=Object.entries(S.rm.peers||{}).map(([id,p])=>({id,...p,...(p.sn!==s?{p:0,w:0}:{}),on:RO?.online(RO.peers.get(id))}));return[{me:1,n:S.nick||'Я',p:S.rm.p||0,w:S.rm.w||0,k:count(3),on:1},...P].sort((a,b)=>b.p-a.p||b.w-a.w)};
const rmNet=()=>RO?.net?'':Date.now()-GM.try<9000?'Соединяюсь…':navigator.onLine===false?'Нет интернета. Очки сохранятся и появятся у друзей позже.':'Пока нет связи, пробую снова.';
function rmList(){const T=rmTable(),on=T.filter(p=>p.on).length;return`<p id="rnet" class="mut">${rmNet()||`Сейчас здесь: ${on}`}</p><table class="rk"><tr><th></th><th>Очки</th><th>Побед</th></tr>${T.map((p,i)=>`<tr class="${p.me?'me':''}"><td>${i+1}. <i class="dot${p.on?' on':''}" title="${p.on?'на связи':'не в сети'}"></i>${h(p.n)}${p.me?' (я)':''}</td><td>${p.p}</td><td>${p.w}</td></tr>`).join('')}</table>${T.length<2?'<p>Пока здесь только ты. Пришли друзьям код.</p>':''}`}
function rmPaint(){if(run||V.tab!=='class')return;if(V.ch)return chPaint();if(GM.end&&!GM.cd){if(sheet.hidden){const y=scrollY;render();scrollTo(0,y)}return}if(GM.cd)return;const e=$('#rlist');if(e)e.innerHTML=rmList()}
const APK='https://raw.githubusercontent.com/lisan-arabic/kalyam/main/version.json',HOME='https://lisan-arabic.github.io/kalyam/';
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,OWN=!!window.Phone||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const frLink=()=>HOME+'#g='+S.rm.c;
// код можно вставить любым: сам код, ссылка или всё сообщение целиком
const frCode=t=>{t=String(t).trim();const m=/#g=([A-Za-z0-9]{6})(?![A-Za-z0-9])/.exec(t)||/код[^A-Za-z0-9]{1,12}([A-Za-z0-9]{6})(?![A-Za-z0-9])/i.exec(t);return(m?m[1]:t).toUpperCase().replace(/[^A-Z0-9]/g,'')};
const frWhen=t=>{if(!t)return'не в сети';const d=day(new Date(t)),hm=new Date(t).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'});return d===day()?'сегодня в '+hm:d===day(new Date(Date.now()-DAY))?'вчера в '+hm:new Date(t).toLocaleDateString('ru',{day:'numeric',month:'long'})};
const frBadge=()=>{const b=$('#nav [data-t=class]');if(!b)return;const n=Chat.un();b.querySelector('.un')?.remove();if(n)b.insertAdjacentHTML('beforeend',`<i class="un">${n>99?'99+':n}<span class="vh"> новых сообщений</span></i>`)};
const frLast=k=>{const m=Chat.list(k).at(-1);return m?`${m.f==='me'?'Ты: ':k==='g'?h(m.n)+': ':''}${h(m.t.slice(0,80))}`:''};
const frRow=(k,ic,n,sub,on)=>`<button class="fr" data-a="chat" data-k="${h(k)}">${ic}<span><b>${n}</b><small>${sub}</small></span>${Chat.un(k)?`<i class="un">${Chat.un(k)}</i>`:''}</button>`;
const TALKI='<i class="fri"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h13v9H9l-4 3.5V14H3z"/><path d="M19 9h2v8h-2v3l-3.5-3H11"/></svg></i>';
function rmList(){const P=rmTable().filter(p=>!p.me).sort((a,b)=>!!b.on-!!a.on||(Chat.list(b.id).at(-1)?.i||0)-(Chat.list(a.id).at(-1)?.i||0)),n=rmNet();
  return`${n?`<p id="rnet" class="mut">${n}</p>`:''}${P.length?`${WEB?'':frRow('g',TALKI,'Общий чат',frLast('g')||`Все вместе: ${P.length+1}`)}${P.map(p=>frRow(p.id,`<i class="avb${p.on?' on':''}">${Party.ava(p.id,p.n)}</i>`,h(p.n),frLast(p.id)||(p.on?'Сейчас в сети':h(frWhen(p.t))))).join('')}`:'<p class="fr0">Пока здесь только ты. Отправь другу ссылку: он нажмёт на неё и появится здесь.</p>'}`}
const frForm=()=>`<h2>С друзьями</h2><label for="rnick">Твоё имя</label><input id="rnick" maxlength="20" autocomplete="off" value="${h(S.nick)}"><div class="row"><button class="go wide" data-a="rmnew">Позвать друзей</button></div><label for="rcode">Уже позвали? Вставь ссылку или код</label><div class="row"><input id="rcode" maxlength="400" autocomplete="off" autocapitalize="characters" placeholder="AB3K7Q"><button data-a="rmjoin">Войти</button></div><p id="rmsg2" aria-live="polite"></p>`;
function rmHtml(){
  if(WEB&&!(db&&uid))return'<h2>С друзьями</h2><p>Войди в аккаунт Claude, чтобы играть с друзьями здесь. В приложении для телефона аккаунт не нужен.</p>';
  if(!S.rm)return frForm();
  const G=Party.games,t=(k,ph)=>G[k]?`<button data-a="ptf" data-k="${k}"><img src="${PIC[ph]?.f||gctx.photo(3)}" alt=""><b>${G[k].t}</b></button>`:'';
  return`<h2>Друзья</h2><div class="row"><button class="go wide" data-a="rmcall">Позвать друга</button></div><div id="rlist">${rmList()}</div>
  <h3>Играть вместе</h3><div class="frg">${t('esc','@esc')}${t('last','تَاج')}${t('draw','@draw')}</div>
  <h3>Учить вместе</h3><label for="runit">Тема</label>${sel('runit',V.ru||rmUnit()).replace(/<option value="(my|S-\d+)".*?<\/option>/g,'')}<div class="games" style="margin-top:12px">${Object.entries(MODES).map(([k,[t,d]])=>`<button data-a="rmgo" data-m="${k}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>
  <div class="rows"><button class="rowbtn" data-a="rmsum"><b>Итоги группы</b><span>Кто сколько собрал</span></button></div>
  <details><summary>Настройки группы</summary><p>Код группы: <b class="cod">${h(S.rm.c)}</b></p><p class="mut">Видеть группу и писать в неё может только тот, у кого есть код.</p><div class="row">${S.rm.cr?'<button data-a="rmzero">Начать новый счёт</button>':''}<button data-a="rmout">Выйти из группы</button></div></details>`}
/* ---------- переписка ---------- */
const chPeer=k=>{const s=S.rm?.peers?.[k],r=RO?.peers.get(k);return s||r?{...s,...r,t:s?.t||0,on:RO?.online(r)}:null};
const chSt={got:['Доставлено','M2 8l3.5 3.5L12 5M9 11l1 .8L17 5'],sent:['Отправлено','M4 8l3.5 3.5L14 5'],wait:['Ждёт связи','M9 4v4.5l3 1.5M9 1.8a6.2 6.2 0 1 0 .1 0']};
function chMsgs(k){let d='',who='';const L=Chat.list(k);return L.length?L.map(m=>{const D=day(new Date(m.i)),nd=D!==d,s=Chat.state(k,m);d=D;const nm=k==='g'&&m.f!=='me'&&(nd||who!==m.f);who=m.f;
  return`${nd?`<p class="cdt">${D===day()?'Сегодня':D===day(new Date(Date.now()-DAY))?'Вчера':new Date(m.i).toLocaleDateString('ru',{day:'numeric',month:'long'})}</p>`:''}<div class="cm${m.f==='me'?' me':''}">${nm?`<b style="--u:${chHue(m.f)}">${h(m.n)}</b>`:''}<p dir="auto"${/[\u0600-\u06ff]/.test(m.t)&&!/[a-zа-яё]/i.test(m.t)?' class="ar" lang="ar"':''}>${h(m.t)}</p><small>${new Date(m.i).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})}${s?`<svg width="18" height="14" viewBox="0 0 18 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${chSt[s][0]}"><path d="${chSt[s][1]}"/></svg>`:''}</small></div>`}).join(''):`<div class="ch0"><p>${k==='g'?'Здесь пишут все из группы.':'Это видите только вы двое.'}</p><div>${['السَّلَامُ عَلَيْكُمْ','هَيَّا إِلَى اللَّعِبِ'].map(x=>`<button class="ar" lang="ar" data-a="chq" data-t="${x}">${x}</button>`).join('')}</div></div>`}
const chHue=id=>+/--u:(\d+)/.exec(Party.ava(id,'?'))[1];
const chHead=k=>{const p=chPeer(k),n=Object.keys(S.rm.peers||{}).length+1;return k==='g'?`<b>Общий чат</b><small>${rmNet()||`В группе: ${n}. В сети: ${rmTable().filter(x=>x.on).length}`}</small>`:`<b>${h(p?.n||'Друг')}</b><small>${rmNet()||(p?.on?'в сети':h(frWhen(p?.t)))}</small>`};
function chHtml(){const k=V.ch,p=k==='g'?null:chPeer(k),no=k!=='g'&&!p?.pk;Chat.seen(k);
  return`<section class="chat" id="chat"><header><button data-a="chx" aria-label="Назад"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button><div id="chh">${chHead(k)}</div>${k==='g'?'':`<button data-a="chm" aria-label="Ещё">⋯</button>`}<button class="go" data-a="chg">Играть</button></header><div id="cms" role="log" aria-live="polite">${chMsgs(k)}</div>
  ${no?`<p class="cno">У друга старая версия «Каляма». Попроси обновить её, и здесь можно будет писать.</p>`:Chat.muted(k)?`<p class="cno">Сообщения от этого друга скрыты. <button data-a="chu">Показывать снова</button></p>`:`<form id="chf"><textarea id="cht" rows="1" maxlength="${Chat.LEN}" placeholder="Сообщение" aria-label="Сообщение" enterkeyhint="send">${h(V.cd?.[k]||'')}</textarea><button class="go" aria-label="Отправить"><svg width="22" height="22" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true"><path d="M2 3l18 8-18 8 3-8z"/></svg></button></form>`}</section>`}
const chEnd=()=>{const e=$('#cms');if(e)e.scrollTop=e.scrollHeight};
function chPaint(){const e=$('#cms');if(!e||!S.rm)return;const k=V.ch,p=k==='g'?1:chPeer(k)?.pk;if(!!p===!!$('.cno')&&!Chat.muted(k))return void render();const low=e.scrollHeight-e.scrollTop-e.clientHeight<90,x=chMsgs(k),y=e.scrollTop;$('#chh').innerHTML=chHead(k);if(x!==chPaint.x){chPaint.x=x;e.innerHTML=x;low?chEnd():e.scrollTop=y}if(!document.hidden&&Chat.seen(k))frBadge()}
// клавиатура закрывает низ экрана: держим окно чата ровно в видимой части
const chFit=()=>{const e=$('#chat'),v=window.visualViewport;if(!e||!v)return;const low=(m=>m&&m.scrollHeight-m.scrollTop-m.clientHeight<90)($('#cms'));e.style.height=v.height+'px';e.style.top=v.offsetTop+'px';if(low)chEnd()};
window.visualViewport?.addEventListener('resize',chFit);window.visualViewport?.addEventListener('scroll',chFit);
const chGrow=e=>{e.style.height='auto';e.style.height=Math.min(130,e.scrollHeight+3)+'px'};
function chOpen(k){if(!S.rm||WEB)return;shut();V.tab='class';V.ch=k;chPaint.x='';render();frBadge();chEnd()}
async function chSend(t){const k=V.ch,e=$('#cht'),v=t||e?.value||'';if(!Chat.clean(v))return;if(e&&!t){e.value='';chGrow(e);e.focus()}if(!t&&V.cd)delete V.cd[k];
  try{if(!await Chat.send(k,v))throw 0}catch{if(e&&!t&&!e.value){e.value=v;(V.cd||={})[k]=v}return toast('Не получилось отправить. Попробуй ещё раз.')}chPaint();chEnd()}
function chMenu(){const k=V.ch;sheet.innerHTML=`<div role="dialog" aria-label="Друг"><h2>${h(chPeer(k)?.n||'Друг')}</h2><p>Можно скрыть всё, что пишет этот друг, и здесь, и в общем чате. Он об этом не узнает.</p><div class="row"><button class="wide" data-a="${Chat.muted(k)?'chu':'chn'}">${Chat.muted(k)?'Показывать сообщения':'Скрыть его сообщения'}</button><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
function chGames(){const G=Party.games;sheet.innerHTML=`<div role="dialog" aria-label="Игра"><h2>Во что играем?</h2><div class="rows">${['esc','last','draw'].filter(k=>G[k]).map(k=>`<button class="rowbtn" data-a="ptf" data-k="${k}"><b>${G[k].t}</b><span lang="ar">${G[k].ar}</span></button>`).join('')}</div><div class="row"><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
document.addEventListener('submit',e=>{if(e.target.id==='chf'){e.preventDefault();chSend()}});
/* ---------- приглашение ---------- */
function rmCall(){if(!S.rm)return;if(WEB)return copy(rmCallText(),$('[data-a=rmcall]'));
  sheet.innerHTML=`<div role="dialog" aria-label="Приглашение" class="inv2"><h2>Позвать друга</h2><p>Друг нажмёт на ссылку и сразу окажется в твоей группе. Если он рядом, пусть наведёт камеру на код.</p><div class="row"><button class="go wide" data-a="rmsend">Отправить ссылку</button></div>${Chat.qr(frLink())||''}<p class="cod">${h(S.rm.c)}</p><div class="row"><button class="wide" data-a="rmcp">Скопировать</button><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
function rmSend(){const t=rmCallText();if(window.Phone?.share)return Phone.share(t);if(navigator.share)return navigator.share({text:t}).catch(()=>{});copy(t,$('[data-a=rmsend]'))}
const jnClean=()=>{if(/^#g=/.test(location.hash))history.replaceState(null,'',location.pathname+location.search+'#class')};
// открыли ссылку-приглашение
function jnOpen(code,miss){code=frCode(code);if(code.length!==6||[...code].some(c=>!DU.includes(c)))return jnClean();
  if(run)return toast('Сначала закончи то, что открыто, и нажми на ссылку ещё раз.');V.tab='class';V.ch=null;render();if(S.rm?.c===code){jnClean();return toast('Ты уже в этой группе.')}
  const and=/Android/.test(navigator.userAgent)&&!OWN,ip=IOS&&!OWN;GM.jn=code;
  sheet.innerHTML=`<div role="dialog" aria-label="Приглашение" id="jn"><h2>Тебя зовут в группу</h2><p>${S.rm?'У тебя уже есть группа. Если перейти, прежняя группа и переписка на этом телефоне исчезнут.':'Вместе можно играть, учить слова и писать друг другу.'}</p><label for="jnick">Твоё имя</label><input id="jnick" maxlength="20" autocomplete="off" value="${h(S.nick)}"><p id="jmsg" aria-live="polite"></p><div class="row"><button class="go wide" data-a="jnin">${S.rm?'Перейти в новую группу':'Вступить'}</button><button data-a="jnno">Не сейчас</button></div>
  ${and?`<hr><p>${miss?'Приложение не открылось: его нет на этом телефоне или у него старая версия.':'«Калям» уже установлен? Вступи прямо в приложении.'}</p><div class="row">${miss?'':'<button data-a="jnapp">Открыть приложение</button>'}<button data-a="jnapk">Скачать приложение</button></div>`:''}
  ${ip?`<hr><p>«Калям» уже стоит на экране «Домой»? Открой его там, зайди в «Друзья» и вставь код. Здесь, в браузере, имя и слова хранятся отдельно.</p><div class="row"><button data-a="jncp">Скопировать код ${h(code)}</button></div>`:''}</div>`;sheet.hidden=false}
function jnIn(){const n=val('jnick').trim().slice(0,20);if(!n){$('#jmsg').textContent='Впиши своё имя.';return $('#jnick').focus()}const c=GM.jn;S.nick=n;if(S.rm)rmLeave();shut();jnClean();rmSet(c,0)}
async function jnApk(){try{const u=(await(await fetch(APK)).json()).url;if(!/^https:\/\/raw\.githubusercontent\.com\/lisan-arabic\//.test(u))throw 0;location.href=u}catch{toast('Не получилось. Проверь интернет.')}}
const insRow=()=>OWN||!window.KUP?'':IOS?'<div class="rows"><button class="rowbtn" data-a="ins"><b>Поставить на айфон</b><span>Своя иконка и работа без интернета</span></button></div>':/Android/.test(navigator.userAgent)?'<div class="rows"><button class="rowbtn" data-a="jnapk"><b>Скачать приложение</b><span>Для телефонов Android</span></button></div>':'';
function insSheet(){sheet.innerHTML=`<div role="dialog" aria-label="Установка"><h2>Поставить на айфон</h2><ol class="ins"><li>Открой эту страницу в Safari.</li><li>Внизу нажми «Поделиться»: квадрат со стрелкой вверх.</li><li>Выбери «На экран „Домой“» и нажми «Добавить».</li></ol><p>Это и есть установка: на айфоне «Калям» ставится так, без файла и без App Store. Потом открывай его с иконки.</p>${S.rm?`<p>Имя и группу там нужно ввести ещё раз. Код группы: <b class="cod">${h(S.rm.c)}</b></p>`:''}<div class="row"><button data-a="close">Понятно</button></div></div>`;sheet.hidden=false}
window.__join=c=>{if(Q.length)jnOpen(c)};
function rmEnter(code){const n=val('rnick').trim().slice(0,20),m=$('#rmsg2');if(!n){m.textContent='Впиши своё имя.';return $('#rnick').focus()}const mk=!code&&code==='';code=mk?newCode(6):frCode(code);
  if(code.length!==6||[...code].some(c=>!DU.includes(c)))return void(m.textContent='В коде 6 букв и цифр. Проверь его.');
  S.nick=n;rmSet(code,mk);if(mk)rmCall()}
function rmSet(code,mk){S.rm={c:code,cr:mk?1:0,sn:0,p:0,w:0,gm:0,peers:{}};V.ch=null;delete draft.rcode;delete draft.rnick;save();rmConnect();render();scrollTo(0,0)}
function rmLeave(){RO?.leave();RO=null;Chat.leave();S.rm=null;V.ch=null;Object.assign(GM,{cur:null,a:null,mine:null,end:0,cd:0});frBadge()}
const rmCallText=()=>WEB?`Учим арабский вместе в «Каляме». Код группы: ${S.rm.c}\nОткрой раздел «Друзья» и впиши код.\nПриложение: ${APP}`:`Давай учить арабский вместе! Нажми, и ты в моей группе:\n${frLink()}\n\nЕсли «Калям» уже стоит, открой в нём «Друзья» и вставь код ${S.rm.c}`;
const rmSumText=()=>`Итоги группы ${S.rm.c}\n${rmTable().map((p,i)=>`${i+1}. ${p.n}: ${p.p} очков, побед ${p.w}, знает слов ${p.k}`).join('\n')}`;
function rmSum(){const T=rmTable(),P=[T[1],T[0],T[2]];sheet.innerHTML=`<div role="dialog" aria-label="Итоги"><h2>Кто сколько собрал</h2><div class="pod">${P.map((p,i)=>p?`<div class="p${[2,1,3][i]}"><b>${h(p.n)}</b><span>${p.p}</span><i>${[2,1,3][i]}</i></div>`:'').join('')}</div><table class="rk"><tr><th></th><th>Очки</th><th>Побед</th><th>Знает слов</th></tr>${T.map((p,i)=>`<tr class="${p.me?'me':''}"><td>${i+1}. ${h(p.n)}</td><td>${p.p}</td><td>${p.w}</td><td>${p.k}</td></tr>`).join('')}</table><div class="row"><button class="go wide" data-a="close">Закрыть</button><button data-a="rmcopy">Скопировать</button></div></div>`;sheet.hidden=false}
const twice=(b,t)=>{if(b.dataset.ok)return true;b.dataset.ok=1;b.textContent=t;setTimeout(()=>{if(b.isConnected)render()},4000);return false};
function rmZero(d,b){if(!twice(b||$('[data-a=rmzero]'),'Точно обнулить у всех?'))return;Object.assign(S.rm,{sn:(S.rm.sn||0)+1,p:0,w:0,gm:0});save();rmPut(true);render()}
function rmOut(d,b){if(!twice(b||$('[data-a=rmout]'),'Выйти? Переписка сотрётся'))return;rmLeave();save();render();scrollTo(0,0)}

/* ---------- экраны ---------- */
const mk=(w,lg)=>{const s=sOf(w);return`<div class="mk${lg?' lg':''}" data-m="${h(w.a)}"><button data-a="mark" data-s="1" data-w="${h(w.a)}" aria-pressed="${s===1||s===2}" class="${s===1?'on1':s===2?'on2':''}">${s===2?'Слабо':'Учу'}</button><button data-a="mark" data-s="3" data-w="${h(w.a)}" aria-pressed="${s===3}" class="${s===3?'on3':''}">Знаю</button></div>`};
const th=w=>PIC[w.a]?`<img class="th" src="${PIC[w.a].f}" alt="" loading="lazy">`:'<i class="th"></i>';
const wRow=w=>`<div class="w">${th(w)}<button class="t" data-a="word" data-w="${h(w.a)}"><span class="ar s${sOf(w)}" lang="ar">${h(w.a)}</span>${h(w.r)}</button>${mk(w)}</div>`;
const stack=ws=>{const n=ws.length||1;return`<div class="stack">${[3,2,1].map(s=>`<i class="b${s}" style="width:${100*ws.filter(w=>sOf(w)===s).length/n}%"></i>`).join('')}</div>`};
const sel=(id,v,extra='')=>`<select id="${id}">${extra}${UNITS.map(u=>`<option value="${u.id}" ${u.id===v?'selected':''}>${h(uName(u))}</option>`).join('')}${S.my.some(m=>m.u==='my')?`<option value="my" ${v==='my'?'selected':''}>Мои слова</option>`:''}</select>`;
const BOOKS=[['1','Книга 1'],['2','Книга 2'],['3','Книга 3'],['S','Суры'],['Q','Слова Корана'],['my','Свои']];
/* ---------- напоминание ---------- */
const pad=n=>String(n).padStart(2,'0'),APP='https://claude.ai/artifact/MX62FFKUM5DBDPTRLL7wMd';
// первое напоминание: сегодня, если время ещё не прошло и занятия не было, иначе завтра
function remAt(t){const[H,M]=t.split(':').map(Number),d=new Date();d.setHours(H,M,0,0);if(d<=new Date()||today()>=GOALXP)d.setDate(d.getDate()+1);const f=x=>`${x.getFullYear()}${pad(x.getMonth()+1)}${pad(x.getDate())}T${pad(x.getHours())}${pad(x.getMinutes())}00`;return[f(d),f(new Date(+d+6e5))]}
const gcal=t=>{const[a,b]=remAt(t);let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{}return'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'Калям: время урока',dates:a+'/'+b,recur:'RRULE:FREQ=DAILY',details:'Один урок, около 10 минут. '+APP,...(z?{ctz:z}:{})})};
const ics=t=>{const[a,b]=remAt(t);return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Arabic Quran//RU','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:arabic-quran-daily@claude.ai','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+a,'DTEND:'+b,'RRULE:FREQ=DAILY','TRANSP:TRANSPARENT','SUMMARY:Калям: время урока','DESCRIPTION:Один урок\\, около 10 минут.','URL:'+(window.SITE||APP),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Калям: время урока','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')};
// в приложении для Android напоминает само приложение, а не календарь
const PH=window.Phone?.remSet?window.Phone:null,remNow=()=>PH?PH.remGet():S.rem;
function remTell(){if(!PH)return;const u=unit(S.unit),d=today_().all.length,ep=STORY[S.ep],a=goalA(u),left=a&&!S.goal?.[u.id]?goalW(a).filter(w=>!openW(w)).length:0;
  const L=['Один урок, около 10 минут.',d?`Слова на сегодня: ${d}.`:'',ep?`История ждёт: «${ep.t}».`:'',left?`До «Моего аята» осталось открыть ${left} ${plural(left,'слово','слова','слов')}.`:'','Кроссворд дня ждёт: он один на всех.',`Тема «${u.ru}»: один урок, около 10 минут.`].filter(Boolean);
  try{PH.remState(Array.from({length:7},(_,i)=>L[i%L.length]).join('\n'),today()>=GOALXP?day():'')}catch{}}
function phoneRem(msg=''){const on=PH.remGet(),t=V.rt||on||'20:00',ok=PH.remOk();
  sheet.innerHTML=`<div role="dialog" aria-label="Напоминание"><h2>Напоминание каждый день</h2><p>Выбери время, когда у тебя точно есть десять минут. Если занятие в этот день уже пройдено, напоминание не придёт.</p><label for="rtime">Время</label><input id="rtime" type="time" value="${h(t)}"><div class="row">${['07:00','13:30','20:00','21:30'].map(x=>`<button data-a="rt" data-t="${x}" aria-pressed="${x===t}">${x}</button>`).join('')}</div>
  <div class="row"><button class="go wide" data-a="phon">${on?'Сохранить время':'Включить'}</button>${on?'<button data-a="phoff">Выключить</button>':''}</div><p id="rmsg" aria-live="polite">${msg||(on?ok?`Включено: каждый день в ${h(on)}.`:'Телефон не разрешает уведомления.':'')}</p>${on?`<div class="row">${ok?'<button data-a="phtest">Показать пример</button>':'<button class="go" data-a="phset">Открыть настройки телефона</button>'}</div>`:''}<div class="row"><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
if(PH)window.__rem=()=>{if(!sheet.hidden&&$('#rtime'))phoneRem()};
// обновление прямо из приложения (только Android)
const UP=window.Phone?.updGet?window.Phone:null,upd=()=>{try{return JSON.parse(UP.updGet())}catch{return{}}},mb=n=>Math.max(1,Math.round(n/1048576))+' МБ';
const upErr={net:'Не удалось связаться с сервером. Проверь интернет и попробуй снова.',bad:'Файл обновления не прошёл проверку, он не установлен. Попробуй позже.',room:'На телефоне не хватает места.',sys:'Телефон не дал установить обновление. Попробуй ещё раз.'};
function upRow(home){if(!UP)return'';const u=upd();return u.name?`<button class="rowbtn hot" data-a="upopen"><b>Вышла версия ${h(u.name)}</b><span>${u.state==='load'?`Загружается: ${u.pct}%`:'Обновить приложение'}</span></button>`:home?'':`<button class="rowbtn" data-a="upopen"><b>Обновление приложения</b><span>Сейчас версия ${h(u.cur||'')}</span></button>`}
function upSheet(){const u=upd(),s=u.state,nt=u.name&&u.notes?`<ul>${u.notes.split('\n').map(x=>`<li>${h(x)}</li>`).join('')}</ul>`:'';
  const b=s==='check'?'<p>Проверяю…</p>':s==='load'?`<p>Загружается: ${u.pct}%</p><progress max="100" value="${u.pct}" aria-label="Загрузка"></progress>`:s==='install'?'<p>Загружено. Подтверди установку в окне Android.</p><div class="row"><button data-a="upgo">Показать окно ещё раз</button></div>':s==='perm'?'<p>Android просит разрешить установку из этого приложения. Включи разрешение и вернись, загрузка начнётся сама.</p><div class="row"><button class="go wide" data-a="upallow">Открыть настройку</button></div>':(s==='err'?`<p>${upErr[u.err]||upErr.sys}</p>`:'')+(u.name?`<div class="row"><button class="go wide" data-a="upgo">Обновить${u.size?`, ${mb(u.size)}`:''}</button></div>`:`${s==='none'?'<p>У тебя самая новая версия.</p>':''}<div class="row"><button class="go wide" data-a="upchk">Проверить обновление</button></div>`);
  sheet.innerHTML=`<div role="dialog" aria-label="Обновление" id="upsh"><h2>${u.name?`Версия ${h(u.name)}`:'Обновление'}</h2>${nt}${b}<p class="mut">Сейчас версия ${h(u.cur||'')}. Прогресс при обновлении сохраняется.</p><div class="row"><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
if(UP)window.__upd=()=>{if(!sheet.hidden&&$('#upsh'))return upSheet();const s=upd().state;if((s==='new'||s==='none')&&!run&&sheet.hidden&&!$('.win')&&['lesson','me'].includes(V.tab)&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName))render()};
let upAt=0;const upAuto=()=>{if(UP){upAt=Date.now();UP.updCheck()}};
// приложение могло неделю висеть свёрнутым: проверяем и при возвращении
document.addEventListener('visibilitychange',()=>{if(UP&&!document.hidden&&Date.now()-upAt>6e5&&!upd().name)upAuto()});
const upLine=()=>UP?upd().name?'':`<button class="upl" data-a="upopen">Версия ${h(upd().cur||'')}. Проверить обновление</button>`:window.KUP?`<button class="upl" data-a="upweb">Версия ${h(KUP.cur)}. Проверить обновление</button>`:'';
function upOpen(){if(!upd().name&&!['check','load','perm','install'].includes(upd().state))upAuto();upSheet()}
async function upWeb(){toast('Проверяю…');try{toast(await KUP.check()?'Вышла новая версия. Загружаю, приложение откроется заново само.':'У тебя самая новая версия.')}catch{toast('Не удалось проверить. Посмотри, есть ли интернет.')}}
function remSheet(){if(PH)return phoneRem();const t=V.rt||S.rem||'20:00';
  sheet.innerHTML=`<div role="dialog" aria-label="Напоминание"><h2>Напоминание каждый день</h2><p>Выбери время, когда у тебя точно есть десять минут. Легче всего привыкнуть, если заниматься сразу после одного и того же дела, например после намаза.</p><label for="rtime">Время</label><input id="rtime" type="time" value="${h(t)}"><div class="row">${['07:00','13:30','20:00','21:30'].map(x=>`<button data-a="rt" data-t="${x}" aria-pressed="${x===t}">${x}</button>`).join('')}</div>
  <div class="row"><a class="btn go wide" id="gcal" data-a="remgo" href="${h(gcal(t))}" target="_blank" rel="noopener">Добавить в Google Календарь</a></div>${dl||!window.claude?.use?'<div class="row"><button class="wide" data-a="remics">Файл для календаря iPhone</button></div>':''}<p id="rmsg" class="mut" aria-live="polite">Уведомление пришлёт календарь телефона. В открывшемся окне нажми «Сохранить» и проверь, что у события включено уведомление.</p><p class="mut">Чтобы изменить время, сначала удали старое событие в календаре.</p><div class="row"><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
const remRow=()=>`<button class="rowbtn" data-a="remind"><b>${remNow()?`Напоминание: ${h(remNow())}`:'Включить напоминание'}</b><span>${remNow()?'Изменить время':'Телефон каждый день позовёт на урок'}</span></button>`;
const pickBook=()=>`<section class="pickb"><h3>С чего начнёшь?</h3><div class="row">${[['1-1','Книга 1'],['2-1','Книга 2'],['3-1','Книга 3'],['S-112','Суры намаза']].map(([u,t])=>`<button data-a="pickb" data-u="${u}" aria-pressed="${S.unit===u}">${t}</button>`).join('')}</div></section>`;
/* ---------- поиск слов ---------- */
const LENS='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg>';
const isAr=t=>/[\u0621-\u064a\u0671]/.test(t),ruN=t=>t.toLowerCase().replace(/ё/g,'е');
// звучание: арабское слово и запись русскими или латинскими буквами сводятся к одному виду, «китаб» находит كِتَاب
const sq=t=>t.replace(/в(?![аиу])/g,'у').replace(/(.)\1+/g,'$1');
const SND={'ب':'б','ت':'т','ث':'с','ج':'ж','ح':'х','خ':'х','د':'д','ذ':'з','ر':'р','ز':'з','س':'с','ش':'ш','ص':'с','ض':'д','ط':'т','ظ':'з','غ':'г','ف':'ф','ق':'к','ك':'к','ل':'л','م':'м','ن':'н','ه':'х','آ':'а','\u064e':'а','\u064f':'у','\u0650':'и'};
function arS(a){const c=[...a.normalize('NFC').replace(/[\u0651\u0640]/g,'')],v=x=>x&&'\u064e\u064f\u0650'.includes(x);let o='';
  c.forEach((x,i)=>{const p=c[i-1],n=c[i+1];if(x==='و')o+=v(n)?'в':p==='\u064f'?'':'в';else if(x==='ي')o+=!v(n)&&p==='\u0650'?'':'и';else if('اى\u0670'.includes(x))o+=v(n)||p==='\u064e'||p==='ا'?'':'а';else o+=SND[x]||(x===' '?' ':'')});return sq(o)}
const LAT=[['sh','ш'],['kh','х'],['gh','г'],['th','с'],['dh','з'],['a','а'],['b','б'],['d','д'],['e','и'],['f','ф'],['g','г'],['h','х'],['i','и'],['j','ж'],['k','к'],['l','л'],['m','м'],['n','н'],['o','у'],['p','б'],['q','к'],['r','р'],['s','с'],['t','т'],['u','у'],['v','в'],['w','в'],['x','х'],['y','и'],['z','з']];
function ruS(t){t=t.toLowerCase().trim().replace(/^(аль?|al|ас|аш|ар|ан|ат)-/,'').replace(/[ъь'’ʼ`-]/g,'');for(const[a,b]of LAT)t=t.split(a).join(b);
  return sq(t.replace(/дж/g,'ж').replace(/(^|[аеёиоуыэюя])я/g,'$1иа').replace(/(^|[аеёиоуыэюя])ю/g,'$1иу').replace(/я/g,'а').replace(/ю/g,'у').replace(/[еэый]/g,'и').replace(/[оё]/g,'у').replace(/щ/g,'ш').replace(/ц/g,'с').replace(/(^|[аиу])у(?=[аи])/g,'$1в'))}
const stem=t=>t.length<4?t:t.replace(/(аешь|яешь|ишь|ешь|ает|яет|ают|яют|ала|ила|али|или|ал|ил|ут|ют|ат|ят|ит|ет|ами|ями|ого|его|ому|ему|ыми|ими|ать|ять|ить|еть|ов|ев|ах|ях|ам|ям|ом|ем|ой|ей|ую|юю|ая|яя|ое|ее|ые|ие|ый|ий|[аеиоуыэюяйь])$/,m=>t.length-m.length<3?m:'');
// русские формы, которые не найти по началу слова
const IRR=[[/^пиш/,'писать'],[/^(пришел|пришл|прид|прихо)/,'приходить'],[/^(ушел|ушл|уйд|ухо)/,'уходить'],[/^(шел|шла|шли|иду|иде|идт)/,'идти'],[/^(вошел|вошл|войд|вхо)/,'входить'],[/^(вышел|вышл|выйд|выхо)/,'выходить'],[/^(ем|ешь|ест|едим|едят|ел|ела|ели)$/,'есть'],[/^пь(ю|е)/,'пить'],[/^виж/,'видеть'],[/^хо(чу|чет|чеш|тят|тим)/,'хотеть'],[/^сп(лю|ит|ят|ал)/,'спать'],[/^(мог|мож)/,'мочь'],[/^скаж/,'сказать'],[/^сиж/,'сидеть'],[/^ищ/,'искать'],[/^(еду|едет|едут)/,'ехать'],[/^(дети|детей|детям)/,'ребенок'],[/^люд/,'человек']];
let SX=null;
// для поиска: «ة» и «ه» на конце одно и то же, знаки препинания не важны
const aN=t=>norm(t.normalize('NFKC').replace(/[یى]/g,'ي').replace(/ک/g,'ك')).replace(/ة/g,'ه').replace(/[؟?!،,.]/g,'').trim(),noAl=t=>t.replace(/^(و?ال|لل)(?=..)/,'');
function sIndex(){if(SX)return SX;const seen=new Set,W=[];
  for(const w of WORDS){if(seen.has(w.a))continue;seen.add(w.a);const r=ruN(w.r);const T=(r+' '+(w.s||'')).split(/[^а-яa-z]+/).filter(Boolean);W.push({w,a:aN(w.a),p:w.p?w.p.split(/[،,/]/).map(aN):[],f:[...(VERB[w.a]||[]).flat(),...(w.n?[w.n]:[])].map(aN),k:w.k?aN(w.k):'',r,g:r.split(/[,;()/]/).map(x=>x.trim()),t:T,s:arS(w.a)})}
  return SX={W,L:LEM.flatMap((l,i)=>BYL.has(i)?[]:[{i,a:aN(l[0]),s:arS(l[0]),n:l[2]}])}}
function search(text){const q=text.trim().replace(/\s+/g,' '),{W,L}=sIndex(),hit=[],snd=[],qur=[],put=(o,x,n)=>o.push([n,x]);if(!q)return{hit,snd,qur,tp:[]};
  if(isAr(q)){const n=aN(q),qs=n.includes(' ')?n.split(' ').map(noAl).filter(Boolean):null,b=n.replace(/^(وال|بال|فال|كال|ال|لل)(?=..)/,''),kw=q.includes(' ')?null:known(q);if(!n)return{hit,snd,qur,tp:[]};
    const m=x=>x.a===n||x.a===b?0:x.p?.some(p=>p===n||p===b)?1:x.w&&x.w===kw?1:x.f?.includes(n)?1:n.length>1&&(x.a.startsWith(n)||x.a.startsWith(b))?2:n.length>2&&(x.p?.some(p=>p.startsWith(b))||x.f?.some(p=>p.startsWith(n)))?3:n.length>2&&x.k===b?4:qs&&(t=>qs.every(y=>t.includes(y)))((x.a+' '+(x.p||[]).join(' ')).split(' ').map(noAl))?4:n.length>1&&(x.a.includes(n)||b.length>2&&x.a.includes(b))?5:n.length===1&&x.a.startsWith(n)?6:9;
    for(const x of W){const k=m(x);if(k<9)put(hit,x.w,k+x.a.length/99)}for(const x of L){const k=m(x);if(k<6)put(qur,x,k+x.a.length/99)}
    // форма глагола, женский род или множественное число: сводим к начальной форме
    const byForm=n=>{const b=noAl(n),F=new Set([n,b].flatMap(t=>[t,...['ات','ون','ين','ان','وا','تم','نا','ها','ه','ت','ا','ي','ن'].filter(e=>t.endsWith(e)&&t.length-e.length>2).map(e=>t.slice(0,-e.length))])),Y=new Set([...F].flatMap(t=>{const u=t.replace(/^س(?=[اتني])/,'');return/^[اتني]/.test(u)?['ي'+u.slice(1)]:[]}));
      return W.filter(x=>F.has(x.a)||F.has(x.a.replace(/ه$/,''))||x.f.some(f=>Y.has(f))).sort((x,y)=>x.a.length-y.a.length)};
    if(!hit.length&&!qs&&n.length>3)for(const x of byForm(n))put(hit,x.w,4.5+x.a.length/99);
    // фразы целиком нет: показываем её слова
    if(!hit.length&&qs)for(const t of n.split(' ')){const u=noAl(t);if(u.length<3)continue;const y=W.find(x=>x.a===t||x.a===u||x.p?.includes(u)||x.f?.includes(t))?.w||known(t)||t.length>3&&byForm(t)[0]?.w;if(y&&!hit.some(o=>o[1]===y))put(hit,y,5)}}
  else{const n=ruN(q),st=stem(n),z=ruS(q);
    for(const x of W){const c=x.t.find(t=>t.startsWith(n)),k=x.g.includes(n)?0:x.t.includes(n)?1:c?2+c.length/99:n.includes(' ')&&x.r.includes(n)?2:st.length>2&&x.t.some(t=>t.startsWith(st)&&t.length-st.length<5)?3:n.length>3&&x.r.includes(n)?4:9;if(k<9)put(hit,x.w,k)}
    for(const[re,v]of IRR)if(re.test(n)){const vs=[v,v.replace(/ходить$/,'йти')];for(const x of W)if(x.t.some(t=>vs.includes(t))&&!hit.some(y=>y[1]===x.w))put(hit,x.w,2)}
    if(hit.some(x=>x[0]<4))for(let i=hit.length;i--;)if(hit[i][0]===4)hit.splice(i,1);
    // фразы целиком нет: ищем по отдельным словам; уменьшительные вроде «книжка» находим по началу
    if(!hit.length&&n.includes(' ')){const qs=n.split(' ').filter(t=>t.length>2);for(const x of W)if(qs.some(t=>x.t.includes(t)||t.length>3&&x.t.some(y=>y.startsWith(stem(t))&&y.length-stem(t).length<5)))put(hit,x.w,5)}
    if(!hit.length&&/[чжш]?[кц][аиоуе]$|[ио]к$/.test(n)&&n.length>4){const b=n.replace(/(оч|еч|ич)?[кц][аиоуе]$|[ио]к$/,'').replace(/ж$/,'[гжз]').replace(/ч$/,'[кчц]').replace(/ш$/,'[хш]');if(b.length>2){const re=new RegExp('^'+b+'[а-я]{0,2}$');for(const x of W)if(x.t.some(t=>re.test(t)))put(hit,x.w,5)}}
    if(!hit.length&&n.length>3&&!n.includes(' '))for(const x of W){const d=Math.min(...x.t.filter(t=>t.length>3).map(t=>lev(t,n)));if(d<=(n.length>6?2:1))put(hit,x.w,5+d)}
    const has=new Set(hit.map(x=>x[1])),ms=s=>s===z?0:z.length>3&&s.startsWith(z)?1:z.length>4&&Math.abs(s.length-z.length)<2&&lev(s,z)<2?2:9;
    if(z.length>2){for(const x of W){const k=ms(x.s);if(k<9&&!has.has(x.w))put(snd,x.w,k)}for(const x of L){const k=ms(x.s);if(k<9)put(qur,x,k-x.n/9999)}
      if([...snd,...qur].some(x=>x[0]<=0)||hit.length)for(const o of[snd,qur])for(let i=o.length;i--;)if(o[i][0]>1)o.splice(i,1)}}
  const tq=isAr(q)?norm(q):ruN(q),tp=tq.length>2?UNITS.filter(u=>isAr(q)?norm(u.ar).includes(tq):ruN(u.ru).split(/[^а-я]+/).some(t=>t.startsWith(stem(tq)))||ruN(u.ru).includes(tq)):[];
  const top=(o,n)=>o.sort((a,b)=>a[0]-b[0]).slice(0,n).map(x=>x[1]);return{ex:hit.some(x=>x[0]<5),all:hit.length,hit:top(hit,V.fn||30),snd:top(snd,8),qur:top(qur,8),tp:tp.slice(0,6)}}
const fRow=w=>{const u=w.u==='st'?null:unit(w.u);return`<div class="w">${th(w)}<button class="t" data-a="word" data-w="${h(w.a)}"><span class="ar s${sOf(w)}" lang="ar">${h(w.a)}</span>${h(w.r)}<small>${u?h(uName(u)):'Из истории'}</small></button>${mk(w)}</div>`};
const uRow=u=>`<button class="item" data-a="open" data-u="${u.id}"><b><span>${u.b==='Q'?'':u.n+'. '}${h(u.ru)}</span><span class="ar" lang="ar">${h(u.ar)}</span></b>${stack(wordsOf(u.id))}</button>`;
function foundHtml(){const t=V.fq.trim(),r=search(t),L=(n,o)=>o.length?`${n?`<h3>${n}</h3>`:''}<div class="list">${o.join('')}</div>`:'',ar=isAr(t);
  return`<p class="mut" role="status">${r.ex||r.hit.length&&isAr(t)?`Нашлось: ${r.all}`:r.hit.length||r.snd.length||r.qur.length||r.tp.length?'Точного совпадения нет, есть похожие.':'Такого слова нет. Проверь буквы или введи только начало слова.'}</p>${L('',r.hit.map(fRow))}${r.all>r.hit.length?'<div class="row"><button data-a="fmore">Показать ещё</button></div>':''}${L('Темы',r.tp.map(uRow))}${L('Похоже по звучанию',r.snd.map(fRow))}
  ${L('Ещё в Коране, без перевода',r.qur.map(x=>`<div class="w"><button class="t" data-a="lem" data-l="${x.i}"><span class="ar s0" lang="ar">${h(LEM[x.i][0])}</span><small>Встречается: ${x.n}</small></button></div>`))}
  <details class="fadd"><summary>Добавить своё слово</summary><label for="fa">Слово по-арабски</label><input id="fa" class="ar" dir="rtl" lang="ar" autocomplete="off" value="${ar?h(t):''}"><label for="fr">Перевод</label><input id="fr" autocomplete="off" value="${ar?'':h(t)}"><div class="row"><button class="sun" data-a="fadd">Добавить в «Мои слова»</button></div><p id="fmsg" aria-live="polite"></p></details>`}
const findBox=()=>`<div class="find">${LENS}<input id="fq" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Поиск слова" placeholder="Поиск: книга, كتاب, китаб" value="${h(V.fq||'')}"><button data-a="fclr" aria-label="Стереть" ${V.fq?'':'hidden'}>✕</button></div>`;
function reFind(){const e=$('#fres');if(!e)return;e.innerHTML=V.fq?.trim()?foundHtml():topicsHtml();const c=$('[data-a=fclr]');if(c)c.hidden=!V.fq}
const epRow=()=>{const e=STORY[S.ep],w=S.les>=S.ep;return e?`<div class="rows"><button class="rowbtn" data-a="story" ${w?'':'disabled'}><b>История, серия ${S.ep+1}. ${h(e.t)}</b><span>${w?'Читать':'Откроется после урока'}</span></button></div>`:''};
function topicsHtml(){const bk=V.bk||unit(S.unit)?.b||'2',g=(b,t)=>`<h2>${t}</h2><div class="list">${UNITS.filter(u=>u.b===b).map(uRow).join('')}</div>`;
    return`<div class="row tabs">${BOOKS.map(([b,t])=>`<button data-a="book" data-b="${b}" aria-pressed="${b===bk}">${t}</button>`).join('')}</div>`+(bk==='my'?`<h2>Свои слова</h2><button class="item" data-a="open" data-u="my"><b>Мои слова: ${S.my.length}</b></button>`:g(bk,{1:'Книга 1',2:'Книга 2',3:'Книга 3',S:'Суры намаза',Q:'Слова Корана'}[bk])+('123'.includes(bk)?`${epRow()}`:''))}
function bookHtml(u){const x=bookOf(u.id);if(!x.length)return'';const n=bookNew(u.id).length,m=V.bx===u.id?x.length:8;
  return`<h3 id="bk">Ещё слова из книги: ${x.length}</h3>${stack(x)}<div class="row"><button class="${n?'go':''}" data-a="blearn" data-u="${u.id}">${n===x.length?'Учить слова книги':n?`Учить дальше: ${n}`:'Повторить слова книги'}</button>${left(x).length?`<button data-a="bsort" data-u="${u.id}">Отметить знакомые</button>`:''}</div><div class="list">${x.slice(0,m).map(wRow).join('')}</div>${x.length>m?`<div class="row"><button data-a="bmore" data-u="${u.id}">Показать все: ${x.length}</button></div>`:''}`}
const rowB=(a,t,sub,x='')=>`<button class="rowbtn" data-a="${a}" ${x}><b>${t}</b><span>${sub}</span></button>`;
// строки главного экрана: сначала то, что ждёт сегодня, потом тема, потом тренажёры
const homeRows=(u,x='')=>{const t=wordsOf(u.id).length+bookOf(u.id).length;return`<div class="rows">${upRow(1)}${todayRow()}${rowB('open',TALK[u.id]?'Слова и диалог темы':'Слова темы',`${t} ${words5(t)}`,`data-u="${u.id}"`)}${x}${rowB('forms','Глаголы',VB.sub())}${ckRow()}</div>`};
const VIEW={
lesson(){
  if(V.gs==='today')return todayHtml();
  if(V.lv)return lsnView();
  if(V.u){const u=unit(V.u);if(!u){V.u=null;return VIEW.lesson()}const ws=wordsOf(u.id);
    return`<div class="row"><button data-a="back">Назад</button></div><h2 class="uh">${h(u.ru)} <span class="ar" lang="ar">${h(u.ar)}</span></h2>${stack(ws)}
    <div class="row"><button class="go" data-a="learn">Учить</button>${left(ws).length?'<button data-a="sort">Отметить знакомые</button>':''}</div> ${(x=>x&&x.ws.some(sOf)?rowB('cksu','Тренировать слова',`Учу: ${x.ws.filter(isL).length}. Знаю: ${x.ws.filter(w=>sOf(w)===3).length}`,`data-u="${u.id}"`):'')(ckList().find(x=>x.u.id===u.id))}${TALK[u.id]?`<button class="rowbtn" data-a="ltalk" data-u="${u.id}"><b>Диалог темы</b><span>Вопросы, слушание, чтение, упражнения</span></button>`:''}<div class="list">${ws.map(wRow).join('')}</div>${bookHtml(u)}
    <details id="own" ${V.dn||(S.dl||[]).some(d=>d.u===u.id)||V.own===u.id?'open':''}><summary>Добавить своё</summary>${'123'.includes(u.b)?dlgHtml(u):''}<h3>Слова списком</h3><label for="add">По одному в строке: слово, тире, перевод</label><textarea id="add" rows="4" placeholder="كِتَاب - книга"></textarea><div class="row"><button class="sun" data-a="add">Добавить</button>${S.my.some(m=>m.u===u.id)?'<button data-a="copymy">Скопировать для одноклассников</button>':''}</div></details><p id="msg" aria-live="polite"></p>`}
  if(V.all)return`<div class="row"><button data-a="closeall">Назад</button></div>${findBox()}<div id="fres">${V.fq?.trim()?foundHtml():topicsHtml()}</div>`;
  const L=curL();if(L)return lsnHome(L);
  const u=unit(S.unit),ws=wordsOf(u.id),nw=ws.filter(w=>!sOf(w));
  const lf=left(ws),rest=lf.length||nw.length,nx=rest?null:nextU(u),sr=streak();
  const i=UNITS.indexOf(u);
  const what=nx?'Следующая тема':nw.length===ws.length?'Начать тему':nw.length?'Продолжить тему':'Закрепить тему',tch=(S.ls||[]).length>0,tb=c=>`<button class="${c}" data-a="lsn">Урок с учителем</button>`; // у кого уже были уроки с учителем, тому они первые
  const POOL=['مِصْبَاح','لَيْلَة','نَجْم','فَجْر','مَسْجِد','قَصْر','بَحْر','نُور'].filter(a=>PIC[a]),hero=PIC['@'+u.id]||PIC[ws.find(w=>PIC[w.a])?.a]||PIC[POOL[Math.max(0,i)%POOL.length]];
  return`<section class="home">${hero?`<img src="${hero.f}" alt="">`:''}<div class="top"><span>Калям</span><span class="tb">${ML.btn()}<button data-a="search" aria-label="Поиск слова">${LENS}</button><button data-a="topics">Все темы</button></span></div>
  <div>${S.les||S.xp?'':pickBook()}<p>${'123'.includes(u.b)?`Книга ${u.b}, тема ${u.n}`:u.s?'Сура намаза':'Тема'}</p><h2>${h(u.ru)}</h2>${tch?tb('go huge'):''}<button class="${tch?'alt':'go huge'}" data-a="lesson" ${ws.length?'':'disabled'}>${tch?`Без учителя: ${what.toLowerCase()}`:what}</button>${tch?'':tb('alt')}${stack(ws)}${ws.length?`<p class="kn">${rest?`Осталось выучить: ${lf.length}`:'Все слова темы знакомы'}${sr>1?`. Дней подряд: ${sr}`:''}</p>`:''}</div></section>
  ${krRow()}${homeRows(u)}${goalHtml(u)}${dayHtml()}${ML.home()}${upLine()}`},
quran(){
  if(!V.m)return KR.view();
  const m=V.m;
  let b=`<div class="row"><button data-a="kout">Назад</button></div><div class="row"><button data-a="m" data-m="find" aria-pressed="${m==='find'}">Аяты урока</button><button data-a="m" data-m="sura" aria-pressed="${m==='sura'}">Суры</button><button data-a="m" data-m="mine" aria-pressed="${m==='mine'}">Понятные</button></div>`;
  if(m==='mine'){const{open,near}=opened(),n=V.mn||10;
    const ga=Object.keys(S.goal||{}).map(k=>goalA({id:k})).filter(Boolean);for(const a of ga)if(open.includes(a))open.splice(open.indexOf(a),1);if(ga.length)b+=`<h2>Прочитаны самостоятельно: ${ga.length}</h2>`+ga.map(a=>ayahBlock(a)).join('');
    b+=`<h2>Знакомо каждое слово: ${open.length}</h2>`+(open.length?open.slice(0,n).map(a=>ayahBlock(a)).join('')+(open.length>n?'<div class="row"><button data-a="mmore">Показать ещё</button></div>':''):'<p>Первый такой аят появится, когда закрепишь все его слова. Быстрее всего через суры намаза.</p><div class="row"><button class="go" data-a="sura1" data-u="S-112">Начать с суры Аль-Ихляс</button></div>');
    if(near.length)b+=`<h2>Осталось одно слово</h2>`+near.slice(0,8).map(([a,l])=>{const w=BYL.get(l);return ayahBlock(a)+`<div class="row"><button data-a="learn1" data-w="${h(w.a)}">Выучить <span class="ar" lang="ar">${h(w.a)}</span></button></div>`}).join('');
  }else 
  if(m==='find'){
    const ws=wordsOf(S.unit),tg=lems(ws),r=find(tg,1,V.n||12);
    b+=legend()+(r.length?r.map(x=>ayahBlock(A[x.i],tg)).join('')+'<div class="row"><button data-a="more">Показать ещё</button></div>':'<p>Здесь пока пусто. Пройди урок, и аяты с твоими словами появятся тут.</p>');
  }else if(V.s){const s=Q[V.s-1],as=A.filter(a=>a.s===V.s),n=V.sn||20;
    b+=`<div class="row"><button data-a="allsura">Все суры</button></div><h2>${s[0]}. ${h(s[3])} <span class="ar" lang="ar">${h(s[1])}</span></h2><p class="mut">Знакомо слов: ${Math.round(100*cov(as.flatMap(a=>a.l)))}%</p>${AUD?`<div class="row"><button class="go" id="seq" data-a="seq">${auSeq&&auI>=0?'Остановить':'Слушать суру'}</button>${rcBtn()}</div>${sndRow()}`:''}${legend()}`+as.slice(0,n).map(a=>ayahBlock(a)).join('')+(as.length>n?'<div class="row"><button data-a="sn">Дальше</button></div>':'');
  }else{const l=Q.map(s=>({s,c:cov(s.f)}));if(V.o!=='num')l.sort((a,b)=>b.c-a.c||a.s.f.length-b.s.f.length);
    b+=`<div class="row"><button data-a="o" data-o="cov" aria-pressed="${V.o!=='num'}">Сначала знакомые</button><button data-a="o" data-o="num" aria-pressed="${V.o==='num'}">По порядку</button></div>${sndRow()}<div class="list">${l.map(({s,c})=>`<button class="item" data-a="sura" data-s="${s[0]}"><b><span>${s[0]}. ${h(s[3])}</span><span class="ar" lang="ar">${h(s[1])}</span></b><div class="stack" title="Знакомо ${Math.round(c*100)}% слов"><i class="b3" style="width:${c*100}%"></i></div></button>`).join('')}</div>`}
  return b+qSrc()},
forms(){const k=V.k||0,wh=WHO[k];
  return VB.page(V,`<div class="row">${WHO.map((w,i)=>`<button data-a="k" data-k="${i}" aria-pressed="${i===k}">${w[0]}</button>`).join('')}</div>${wh[1][0]==='ي'?`<p>Обращение: <span class="ar" style="font-size:24px" lang="ar">${wh[1]}</span></p>`:''}
  <table>${PHR.map(x=>`<tr><td>${x.r}</td><td class="ar" lang="ar">${x.f[wh[2]]}</td></tr>`).join('')}</table><div class="row"><button class="go" data-a="wq">Тренировать обращение</button></div>`)},
games(){const g=S.g||{},dn=g.day?.c==='D'+Vyaz.code()&&g.day.f.length>=g.day.L?.P.length,b=(k,t,d,ph)=>`<button data-a="g" data-g="${k}"><img src="${PIC[ph]?.f||gctx.photo(3)}" alt=""><b>${t}</b><span>${d}</span></button>`;
  const pg=S.pg||{},big=(k,ph,rc,d)=>{const G=Party.games[k];return`<article class="pc"><div class="pch"><img src="${PIC[ph]?.f||gctx.photo(3)}" alt=""><h3>${G.t}</h3><p lang="ar">${G.ar}</p></div><div class="pcb"><p>${d}</p><small>${k==='esc'&&pg.esc?.n?`Пройдено комнат: ${pg.esc.r?Object.values(pg.esc.r).filter(q=>q.n).length:1} из ${EscRooms.length}. `:''}${pg.rec?.[k]?`${rc}: ${pg.rec[k]}. `:''}${pg.win?.[k]?`Побед: ${pg.win[k]}`:''}</small><div class="row"><button class="go" data-a="pt" data-k="${k}">Играть</button><button data-a="ptrul" data-k="${k}">Правила</button></div></div></article>`};
  return`<h2>Игры</h2>${WEB?'':`<button class="rowbtn frgo" data-a="tab" data-t="class"><b>${S.rm?'Друзья':'Играть с друзьями'}</b><span>${S.rm?(n=>n.length?'Сейчас в сети: '+h(n.map(p=>p.n).join(', ')):'Позвать, написать, начать игру')(rmTable().filter(p=>p.on&&!p.me)):'Отправь ссылку, и друг сразу окажется рядом'}</span></button>`}${Party.games.esc?big('esc','@esc','Лучшее время','Закрытые комнаты с загадками на арабском. В одиночку или вместе, до 4 человек'):''}${big('last','تَاج','Рекорд',`Отвечай верно и не вылети. В одиночку или вместе, до ${Party.games.last.max} человек`)}${big('draw','@draw','Лучший счёт','Один рисует, остальные угадывают по-арабски. В одиночку или вместе, до 12 человек')}<h3>На пару минут</h3><div class="big2">${b('vyaz','Вязь',`Соединяй буквы в слова. Уровень ${(g.lv||0)+1}`,'@1-14')}${b('sloi','Слои',`Разбери завал. Уровень ${(g.sl||0)+1}`,'@2-13')}${b('day','Кроссворд дня',dn?'Собран. Новый завтра':`Один на всех: кто быстрее${g.ds>1?`. Дней подряд: ${g.ds}`:''}`,'@3-1')}</div>`},
class(){
  const wk=week(),ps=players.map(p=>({...p,wxp:p.wk===wk?Number(p.wxp)||0:0})).sort((a,b)=>b.wxp-a.wxp),sum=ps.reduce((n,p)=>n+p.wxp,0),goal=Math.max(1000,ps.length*700);
  if(GM.cd)return rmCount();if(GM.end)return rmEnd();if(V.ch&&S.rm)return chHtml();return`${rmHtml()}
  ${db&&uid?`<h2>Рейтинг недели</h2><label for="nick">Твоё имя (его увидят одноклассники)</label><div class="row"><input id="nick" maxlength="24" value="${h(S.nick)}"><button data-a="nick">Сохранить</button></div>${ps.length?`<p>Общая цель класса: ${sum} из ${goal} очков</p><progress max="${goal}" value="${Math.min(goal,sum)}"></progress><table><tr><th>Имя</th><th>Очки</th><th>Знает слов</th></tr>${ps.map(p=>`<tr><td>${h(p.nick)}${p.id===uid?' (я)':''}</td><td>${p.wxp}</td><td>${h(p.known)}</td></tr>`).join('')}</table>`:'<p>Пока никого. Впиши имя, и таблица начнётся с тебя.</p>'}${S.nick&&loaded&&!canShare?'<p class="mut">Если имя не появилось в таблице, у тебя нет права записи: попроси владельца пригласить тебя редактором.</p>':''}`:''}`},
me(){if(V.gs==='achv')return achvHtml();if(V.sx&&ST.isDev())return V.sx==='m'?ML.view():ST.view();return`
  <h2>Мой прогресс</h2><div class="nums"><div><div class="num s3">${count(3)}</div>знаю</div><div><div class="num s1">${count(1)+count(2)}</div>учу</div><div><div class="num">${covered().toFixed(1).replace('.',',')}%</div>слов Корана</div></div>
  ${rowB('achv','Достижения',`${achv().filter(x=>x.ok).length} из ${ACHV.length}`)}${insRow()}${ML.row()}${ST.devRow()}<h3>Настройки</h3>${remRow()}<button class="rowbtn" data-a="ruall"><b>Перевод под фото: ${S.ru?'сразу':'по кнопке'}</b><span>Нажми, чтобы изменить</span></button>${sndRow()}${upRow()}${ST.row()}<details><summary>Перенести на другое устройство</summary><label for="bak">Копия прогресса</label><textarea id="bak" rows="3" placeholder="Нажми «Показать мою копию» или вставь сюда сохранённую"></textarea><div class="row"><button data-a="bakget">Показать мою копию</button><button data-a="bakset">Загрузить вставленную</button></div><p id="msg2" aria-live="polite"></p></details>`}
};
function head(){document.body.classList.toggle('on',!!run);document.body.dataset.tab=V.tab;document.body.classList.toggle('krd',!run&&V.tab==='quran'&&KR.reading()&&!V.m);if(!document.body.classList.contains('krd'))KR.TL.away();document.body.classList.toggle('cht',!run&&V.tab==='class'&&!!V.ch&&!!S.rm&&!GM.cd&&!GM.end);if(V.tab==='lesson'&&(V.u||V.all||V.lv||V.gs))document.body.dataset.sub=V.u||V.lv||V.gs?'u':'a';else delete document.body.dataset.sub;
  $('#nav').innerHTML=TABS.map(t=>`<button data-a="tab" data-t="${t[0]}" ${V.tab===t[0]||V.tab==='forms'&&t[0]==='lesson'?'aria-current="page"':''}>${t[1]}</button>`).join('');frBadge();ML.badge()}
// «Назад» стоит в шапке, которая не уезжает: с любого места длинного списка можно выйти
function backUp(){const H=$('#hb');if(!H)return;const r=run?null:app.querySelector(':scope>.row:first-child,:scope>section:first-child>.row:first-child'),b=r?.firstElementChild,ok=!!b?.matches('[data-a=back],[data-a=closeall],[data-a=gsb],[data-a=kout],[data-a=unforms],[data-a=stx]');H.replaceChildren();if(ok){H.append(b);if(!r.children.length)r.remove()}document.body.classList.toggle('bk',ok)}
function render(){if(!Q.length)return;head();app.innerHTML=run?.story?storyHtml():run?.sort?(run.all?ckHtml():sortHtml()):run?.gm||run?.pt?'<section class="gm" id="gm"></section>':run?question():VIEW[V.tab]();backUp();window.Obj3D?.mount(app.querySelector('.obj'));if(run?.pt)Party.open($('#gm'),pctx);if(run?.gm){const[G,d]=GA[run.gm]();G.open($('#gm'),gctx,d)}
  for(const id in draft){const e=document.getElementById(id);if(e&&!e.value)e.value=draft[id]}if($('#chat')){chFit();chGrow($('#cht')||{style:{}});chEnd()}}
function go(tab){if(run?.all)ckSave();tab=OLD[tab]||tab;V.tab=VIEW[tab]?tab:'lesson';if(V.sx==='m')ML.hush();V.sx=false;ST.hush();VO.stop();run=V.ch=null;clearInterval(timer);sheet.hidden=true;render();scrollTo(0,0)}

/* ---------- игры ---------- */
const GA={vyaz:()=>[window.Vyaz],day:()=>[window.Vyaz,1],sloi:()=>[window.Sloi]};
const shortR=w=>{const t=w.r.replace(/\s*\(.*?\)/g,'').split(/[,;]/)[0].trim()||w.r;return t.length>22?w.r.split(/[ ,;]/)[0]:t};
const inGame=w=>{const b=bare(w.a).trim();return!/\s/.test(b)&&b.length>2&&b.length<8&&shortR(w).length<23};
const gW=(w,p)=>({a:w.a,b:bare(w.a).trim(),w,t:shortR(w).toLowerCase(),m:[...bare(w.a).trim()].reduce((o,x)=>(o[x]=(o[x]||0)+1,o),{}),st:sOf(w),p});
let DICT=null;
const BGS='1-14 2-11 3-1 3-16 1-6 3-7 2-10 1-16 3-13 2-9 2-13 1-4 3-14 2-2 3-11 1-11 2-16 2-14'.split(' ');
// что попадает в игру: сначала то, что учишь, потом новое из твоей темы; знакомое только добирает нехватку
function gamePool(){const u=unit(S.unit),mine=new Set([...wordsOf(u.id),...bookOf(u.id)]),seen=new Set,i=Math.max(0,UNITS.indexOf(u)),near=new Set(UNITS.slice(i+1,i+3).filter(x=>x.b===u.b).flatMap(x=>x.w)),now=Date.now(),LW=new Set((curL()?.w||[]).map(x=>x[0]));
  return WORDS.filter(inGame).map(w=>{const s=sOf(w),o=S.w[w.a],last=S.g?.r?.indexOf(w.a)??-1,p=(s===1||s===2?6+(o.d<=now?2:0):s===3?1:mine.has(w)?w.x?3:4:near.has(w)?1.5:0)+(LW.has(w.a)&&s!==3?4:0)-(last>=0?3+last/30:0);return s||mine.has(w)||near.has(w)||LW.has(w.a)?gW(w,p):null}).filter(Boolean).sort((a,b)=>b.p-a.p||Math.random()-.5).filter(x=>!seen.has(x.b)&&seen.add(x.b))}
const gctx={g:()=>S.g||={},save,xp,say,same,word:a=>byA(a),st:a=>sOf({a}),short:shortR,buzz:v=>{try{navigator.vibrate?.(v)}catch{}},quit:()=>go('games'),pool:gamePool,
  fixed:r=>{const seen=new Set;return shuf(UNITS.filter(u=>'123'.includes(u.b)).flatMap(u=>u.w).filter(inGame),r).filter(w=>!seen.has(bare(w.a))&&seen.add(bare(w.a))).slice(0,260).map(w=>gW(w,r()*3+(clr(w.a)?2.5:0))).sort((a,b)=>b.p-a.p)},
  few:(k,nw)=>{const o=[];let n=0;const P=gamePool();for(const lim of[nw,99])for(const x of P){if(o.length>=k)break;if(o.includes(x.w)||!x.st&&n>=lim||o.some(y=>same(y,x.w)))continue;if(!x.st)n++;o.push(x.w)}return o},
  dict:b=>{if(!DICT||DICT.n!==WORDS.length){DICT=new Map(WORDS.map(w=>[bare(w.a).trim(),w]).reverse());DICT.n=WORDS.length}return DICT.get(b)},
  photo:n=>PIC['@'+BGS[n%BGS.length]].f,
  opts:w=>hardO(w,'r'),miss:w=>grade(w,false),
  // слово, собранное без подсматривания, засчитано как верный ответ; остальное просто попадает в изучение
  pic:a=>clr(a)?.f||'',img:a=>PIC[a]?.f||'',clash:(a,b)=>a!==b&&!picOk(byA(a),byA(b)),ru:()=>S.ru,
  found:(w,ok)=>{const g=gctx.g();g.r=[w.a,...(g.r||[]).filter(a=>a!==w.a)].slice(0,40);if(ok)grade(w,true);else if(!sOf(w))setS(w,1)},
  ayah:ws=>{let best=null;for(const w of ws)for(const l of w.l||[])for(const i of(AT.get(l)||[]).slice(0,60)){const a=A[i],n=a.l.length;if(n<3||n>13)continue;const v=ws.filter(x=>x.l?.some(y=>a.l.includes(y))).length*5+cov(a.l)*4-n*.15+Math.random();if(!best||v>best[0])best=[v,a]}
    if(!best)return'';const a=best[1],tg=new Set(ws.flatMap(w=>w.l||[]).filter(l=>a.l.includes(l)));return`<div class="ga"><div class="q${qf(a)}" lang="ar">${ayahHtml(a,tg)}</div><p>${h(a.r)} <small>(перевод Э. Кулиева)</small></p><div class="ayr">${audBtn(a)}<small>${h(cite(a))}</small></div></div>`},
  share:(t,b)=>{t+='\n'+(WEB?APP:window.SITE||'https://github.com/lisan-arabic/kalyam');if(window.Phone?.share)Phone.share(t);else if(navigator.share)navigator.share({text:t}).catch(()=>{});else copy(t,b)}};
/* ---------- большие игры: одному и с друзьями ---------- */
const PV=1,ptW=w=>w.a.trim().split(/\s+/).length<3&&!/[؟?]/.test(w.a)&&!SHY.test(nf(w.a)),ptS=w=>HOLY.test(nf(w.a).replace(/ة/g,'ه'))||/لله|الله/.test(bare(w.a));
let PT=null,DOO={};const ptAll=()=>{if(!PT||PT.U!==UNITS){const U=UNITS.filter(u=>'123'.includes(u.b)),L=U.flatMap(u=>[...u.w,...(u.x||[])]);PT={U:UNITS,us:U,L,ix:new Map(L.map((w,i)=>[w,i])),by:new Map(),nf:new Map(),ful:new Set(L.map(w=>w.a.normalize('NFC')))};for(const w of L){const b=bare(w.a).trim(),k=nf(w.a);if(!PT.by.has(b))PT.by.set(b,w);if(!PT.nf.has(k))PT.nf.set(k,w)}}return PT};
const ptU=u=>[...unit(u).w,...(unit(u).x||[])],ptLn=us=>us.filter(u=>!FAITH.has(u)).flatMap(u=>TALK[u]?.d||[]).filter(x=>!holy(x[0])).map(([a,r])=>({a,r}));
const PF={all:()=>1,know:w=>sOf(w)===3,weak:w=>sOf(w)===1||sOf(w)===2,err:w=>(S.w[w.a]?.e||0)>0};
const pctx={mem:()=>S.pg||={},save,img:a=>PIC[a]?.f||'',bare,same,shuf,pickO,rnd,say,short:shortR,like:(a,b)=>{a=bare(a);b=bare(b);return lev(a,b)/Math.max(a.length,b.length)},clr,picOk,buzz:gctx.buzz,toast,quit:()=>go('games'),known:()=>count(3),voice:hasSound,
  unit,uname:u=>uName(unit(u)),units:b=>UNITS.filter(u=>u.b===b),cur:()=>curL()?.u||rmUnit(),seen:()=>{const L=ptAll().us.filter(u=>u.w.filter(w=>sOf(w)).length>=u.w.length*.4).map(u=>u.id);return L.length?L:[rmUnit()]},
  words:(us,f)=>[...new Set(us.flatMap(ptU))].filter(w=>ptW(w)&&(PF[f]||PF.all)(w)),near:us=>{const b=new Set(us.map(u=>u[0]));return ptAll().us.filter(u=>b.has(u.b)).flatMap(u=>ptU(u.id)).filter(ptW)},
  ix:w=>ptAll().ix.get(w)??-1,at:i=>ptAll().L[i],find:b=>ptAll().by.get(b),isWord:a=>ptAll().ful.has(a.normalize('NFC')),sac:ptS,doodle:()=>DOO,has:w=>!!sOf(w),add:w=>{if(!sOf(w)){setS(w,1);save()}},ex:(w,us)=>{const k=nf(w.a);for(const l of ptLn([...us,...ptAll().us.map(u=>u.id)])){const x=said(l.a);if(l.r&&x.split(/\s+/).length<9&&x.split(/\s+/).some(t=>{const n=nf(t.replace(/[.،؟!:«»]/g,''));return n===k||n==='ال'+k}))return{a:x,r:l.r.replace(/^[^:]{1,24}:\s*/,'')}}return null},
  kn:t=>{const m=ptAll().nf,k=nf(t);return m.get(k)||m.get(k.replace(/^ال/,''))},lines:ptLn,ltoks:us=>[...new Set(ptLn(us).flatMap(l=>said(l.a).split(/\s+/).map(x=>x.replace(/[.،؟!:«»]/g,''))))].filter(Boolean),
  verb:(w,r)=>{if(!VERB[w.a])return null;const q=qForm(r,w);return q.o.length<4?null:{w,qr:shortR(w),h:q.h,good:q.good,o:q.o,ar:1,why:q.good,whr:q.h}},
  // набор для игры: половина новых и текущих, треть трудных, остальное знакомое; нехватку добирают соседние части
  mix:(L,n,r)=>{const now=Date.now(),A=[[],[],[]];for(const w of shuf([...L],r)){const o=S.w[w.a];A[!o?.s||o.s===1&&!o.e?0:o.s===3?2:1].push(w)}A[1].sort((a,b)=>(S.w[a.a].d>now)-(S.w[b.a].d>now));const k=[Math.round(n*.5),Math.round(n*.3),n-Math.round(n*.5)-Math.round(n*.3)],o=A.flatMap((x,i)=>x.splice(0,k[i]));for(const i of[1,0,2])o.push(...A[i].splice(0,n-o.length));return shuf(o,r)},did:()=>bump('game'),
  learn:(w,ok)=>{if(ok){if(sOf(w))grade(w,true)}else grade(w,false);save()},
  // очки за игры не бесконечны: в день не больше 400
  gx:n=>{const g=pctx.mem();if(g.xd!==day()){g.xd=day();g.xn=0}n=Math.min(n,400-g.xn);if(n>0){g.xn+=n;xp(n);save()}return n},
  win:k=>{const g=pctx.mem();(g.win||={})[k]=(g.win[k]||0)+1;if(S.rm){S.rm.w=(S.rm.w||0)+1}save()},rec:(k,v)=>{const g=pctx.mem();if(v===undefined)return g.rec?.[k]||0;if(v>(g.rec?.[k]||0)){(g.rec||={})[k]=v;save();return true}return false},
  drill:ws=>{ws=[...new Set(ws)];go('games');start(ws.flatMap(w=>[qWord(w),qWord(w,1)]),{title:'Работа над ошибками'})},
  net:{on:()=>!!S.rm&&!!RO,id:()=>S.pid||'me',name:()=>S.nick||'Гость',wins:()=>S.rm?.w||0,code:()=>S.rm?.c||'',v:PV,nid:()=>(Date.now().toString(36)+newCode(6)).toLowerCase(),put:now=>rmPut(now),ink:o=>RO?.ink(o),call:rmCall,
    peers:()=>RO?[...RO.peers].map(([id,p])=>({id,...p,on:RO.online(p)})):[],form:()=>rmHtml()}};
Party.init(pctx);
const ptOpen=(k,solo)=>{audStop();run={pt:1};render();Party.setup(k,solo)};
Chat.init({save,id:()=>S.pid,peer:chPeer,net:()=>RO?.net||0,box:o=>RO?.box(o),put:()=>rmPut(),open:()=>V.tab==='class'&&!run&&!document.hidden?V.ch:null,paint:()=>{rmPaint();frBadge()},told:m=>{if(!run&&sheet.hidden&&(V.tab!=='class'||V.ch))toast(`${m.n}${m.k==='g'?' в общем чате':''}: ${m.t.slice(0,90)}`)}});
function play(k){if(!GA[k])return;audStop();run={gm:k};render()}
function work(a){const al=[...new Set(a.l.filter(l=>BYL.has(l)))],nk=al.filter(l=>lemS(l)!==3),ls=(nk.length?nk:al).slice(0,9);
  if(!ls.length)return void(sheet.innerHTML='<div><p>В этом аяте пока нет слов из твоих тем. Нажми на любое слово аята и добавь его.</p><button data-a="close">Закрыть</button></div>',sheet.hidden=false);
  const nw=[...new Set(ls.map(l=>BYL.get(l)))].filter(w=>!sOf(w)),ays=[[a.i,a.l.filter(l=>l>=0&&lemS(l)>0).length]];
  start([...nw.map(w=>({w,card:1})),...shuf(ls.map(l=>qAyah(a,l))),...shuf(ls).slice(0,4).map(l=>qFind(a,l))],{title:cite(a),ays})}

/* ---------- карточка слова ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function card(w,l,shown){
  const root=w?.k||LEM[l]?.[1],rel=root?(ROOT.get(root)||[]).filter(x=>x!==w).slice(0,6):[],ls=w?.l?.length?w.l:l!=null?[l]:[],n=ls.reduce((s,x)=>s+LEM[x][2],0);
  sheet.innerHTML=`<div role="dialog" aria-label="Слово">${shown?`<div class="q${qf({x:shown})}" lang="ar" style="text-align:center">${h(shown)}</div>`:''}<p class="big ar s${w?sOf(w):0}" lang="ar" style="margin:4px 0">${h(w?w.a:LEM[l][0])}</p>${w?`<p class="big ru" style="margin:4px 0">${h(w.r)}</p>`:'<p>Этого слова ещё нет в темах. Узнай значение у учителя или в словаре и добавь его.</p>'}
  ${w?.p?`<p style="text-align:center">Множественное число: <span class="ar" style="font-size:26px" lang="ar">${h(w.p)}</span></p>`:''}${w?.n?`<p style="text-align:center">Настоящее время: <span class="ar" style="font-size:26px" lang="ar">${h(w.n)}</span></p>`:''}${w&&PIC[w.a]?`<img class="cp" src="${PIC[w.a].f}" alt=""><p class="mut">${/Fluent|Servier|DBCLS/.test(PIC[w.a].b)?'Рисунок':'Фото'}: ${h(PIC[w.a].b)}, <a href="${h(PIC[w.a].p)}" target="_blank" rel="noopener">${h(PIC[w.a].l)}</a></p>`:''}
  <p class="mut">${root?`Корень: <span class="ar">${h([...root].join(' '))}</span>. `:''}${n?`В Коране: ${n}.`:w?.x?'Слово из учебника.':'В Коране этого слова нет.'}</p>
  ${w?`${mk(w,1)}<div class="row">${sayBtn(w.a)}${SR?`<button data-a="speak" data-w="${h(w.a)}">Произнести вслух</button>`:''}</div><p id="sp" aria-live="polite"></p>`:`<label for="newru">Перевод</label><div class="row"><input id="newru" autocomplete="off"><button class="sun" data-a="addl" data-l="${l}">Добавить и учить</button></div>`}
  ${w&&VERB[w.a]?`<details><summary>Формы глагола</summary><table>${PRON.map((p,i)=>`<tr><td>${p}</td><td class="ar" lang="ar">${h(VERB[w.a][0][i])}</td><td class="ar" lang="ar">${h(VERB[w.a][1][i])}</td></tr>`).join('')}</table><small>Слева прошедшее, справа настоящее. Будущее: سَـ перед настоящим.</small><div class="row"><button data-a="vbo" data-v="${h(w.a)}">Тренировать</button></div></details>`:''}
  ${rel.length?`<h3>Слова того же корня</h3>${rel.map(x=>`<p><span class="ar s${sOf(x)}" style="font-size:22px">${h(x.a)}</span> ${h(x.r)}</p>`).join('')}`:''}<div class="row"><button class="go" data-a="close">Закрыть</button></div></div>`;sheet.hidden=false}
function listen(w){const o=$('#sp'),r=new SR();r.lang='ar-SA';r.maxAlternatives=5;o.textContent='Слушаю…';
  r.onresult=e=>{const v=[...e.results[0]].map(x=>x.transcript),ok=v.some(t=>norm(t).replace(/^ال/,'')===norm(w.a));o.textContent=ok?'Отлично, слово распознано.':`Послышалось: ${v[0]}. Попробуй ещё раз, медленнее.`};
  r.onerror=e=>{o.textContent=/allowed|capture/.test(e.error)?'Микрофон здесь недоступен. Повторяй за озвучкой вслух.':'Не расслышал, попробуй ещё раз.'};try{r.start()}catch{o.textContent='Микрофон здесь недоступен.'}}
function addWords(text,u){let n=0;for(const line of text.split('\n')){const m=/^\s*([\u0600-\u06ff\s]+?)\s*[-–—=:;,\t]\s*(.+)$/.exec(line);if(!m)continue;const a=m[1].normalize('NFC'),r=m[2].trim();if(WORDS.some(w=>w.a===a)||S.my.some(w=>w.a===a))continue;
    // связываем с Кораном только однозначное совпадение
    const c=LEM.flatMap((l,i)=>norm(l[0])===norm(a)?[i]:[]),l=c.length===1?c:[];S.my.push({a,r,u,l,k:l.length?LEM[l[0]][1]:''});n++}
  if(n){index();save()}return n}
const byA=a=>WORDS.find(w=>w.a===a),val=id=>$('#'+id)?.value||'';
const copy=async(t,b)=>{try{await navigator.clipboard.writeText(t);b.textContent='Скопировано'}catch{b.textContent='Выдели текст и скопируй'}};

/* ---------- урок с учителем: приложение идёт за уроком, а не ведёт свою линию ---------- */
let TALK={};
const curL=()=>(S.ls||[]).filter(l=>!l.end).pop(),lsnL=()=>V.lt||(S.ls||[]).find(l=>l.i===V.li)||curL();
const lsnT=L=>L.v?'Диалог темы':L.n?'Урок '+L.n:unit(L.u).ru;
const lsnSave=L=>{if(!L.v){L.t=Date.now();save()}};
// строки урока: свой текст со страницы книги, а без него диалог приложения к той же теме
const lsnX=L=>L.x?L.x.replace(/([.؟?!؛])\s+/g,'$1\n').split('\n').map(s=>s.trim()).filter(Boolean).map(a=>({a,r:''})):(TALK[L.u]?.d||[]).map(([a,r],i)=>({a,r,v:L.u,i}));
const said=a=>a.replace(/^[^:؟.،]{1,24}:\s*/,''),toks=a=>said(a).match(TKN)||[];
const hv=t=>t.normalize('NFC').replace(/[\u0652\u0640]/g,'').replace(/\u064e(?=ا)|\u0650(?=ي)|\u064f(?=و)/g,'').replace(/ٱ/g,'ا');
// слово по форме из текста; если букв хватает на два слова (عَالَم и عَالِم), решают огласовки
const glos=t=>{const G=TALK.g||{},k=nf(t);return G[k]||(/^[وف]/.test(k)&&G[k.slice(1)])||null},minor=t=>{const k=nf(t);return k.length<3||SKIP.has(k)||/^[وف]/.test(k)&&SKIP.has(k.slice(1))};
let KV=null,NFW=null;
const knownV=t=>{if(!KV||KV.n!==WORDS.length){KV=new Map();KV.n=WORDS.length;NFW=new Map();for(const w of WORDS){const k=nf(w.a);NFW.has(k)?NFW.get(k).push(w):NFW.set(k,[w])}}if(!KV.has(t))KV.set(t,findV(t));return KV.get(t)};
function findV(t){const g=glos(t);if(g)return byA(g[0])||null;const w=known(t);if(!w)return null;const c=NFW.get(nf(w.a))||[];return c.length<2?w:c.find(x=>hv(t).includes(hv(x.a).replace(/[\u064b-\u0650]$/,'')))||w}
const lsnW=L=>(L.w||[]).map(([a,f])=>({w:byA(a),f:f||a})).filter(x=>x.w);
const crop=(a,f,n=13)=>{const t=a.split(' ');if(t.length<=n)return a;const i=Math.max(0,t.findIndex(x=>x.includes(f))),s=Math.max(0,Math.min(i-(n>>1),t.length-n));return(s?'… ':'')+t.slice(s,s+n).join(' ')+(s+n<t.length?' …':'')};
function srcL(L){const X=lsnX(L);return{k:'l'+L.i,ls:L.i,t:lsnT(L),w:lsnW(L).map(x=>{const l=X.find(y=>toks(y.a).includes(x.f));return{...x,a:l?crop(l.a,x.f):'',r:l?.r||''}})}}
const sN=(L,a)=>(L.s?.[a]||[]).length+(L.p?.[a]||0),wOk=(L,w)=>!!L.ok?.[w.a]||sOf(w)===3;
function lsnSteps(L){const X=lsnX(L),W=lsnW(L).map(x=>x.w),q=lsnQ(L),H=L.hw||[],d=L.dn||{},o=[],need=L.c||5;
  if(q.length)o.push({k:'ask',t:'Вопросы вслух',s:'Ответь по-арабски до чтения',ok:d.ask});
  if(X.length){if(canEar(L))o.push({k:'ear',t:'Слушаю',s:'Текст закрыт',ok:d.ear});if(memQs(L,1))o.push({k:'mem',t:'Упражнения по памяти',s:'Что запомнилось из текста',ok:d.mem});o.push({k:'read',t:'Чтение',s:'Нажми на слово, увидишь перевод',ok:d.read})}
  if(!L.v){const r=W.filter(w=>wOk(L,w)).length,z=W.reduce((n,w)=>n+Math.min(need,sN(L,w.a)),0),h=H.filter(x=>x.d).length;
    o.push({k:'words',t:'Новые слова',s:W.length?`Знаешь ${r} из ${W.length}`:'Отметь слова с доски',ok:W.length&&r===W.length});
    o.push({k:'sent',t:'Предложения',s:W.length?`Готово ${z} из ${need*W.length}`:'Сначала отметь новые слова',ok:W.length&&z===need*W.length});
    o.push({k:'home',t:'Упражнения из книги',s:H.length?`Сделано ${h} из ${H.length}`:'Запиши, что задал учитель',ok:H.length&&h===H.length,free:!H.length})}
  return o}
const lsnNum=L=>{const s=lsnSteps(L).filter(x=>!x.free);return[s.filter(x=>x.ok).length,s.length]};
const whenL=L=>{if(!L.d)return'';const[y,m,d]=L.d.split('-').map(Number),n=new Date(),k=Math.round((new Date(y,m-1,d)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/DAY);return k<0?'':k<3?['Урок сегодня','Урок завтра','Урок послезавтра'][k]:'Урок '+new Date(y,m-1,d).toLocaleDateString('ru',{day:'numeric',month:'long'})};
const lsnQ=L=>[...(L.q||'').split('\n').map(s=>s.trim()).filter(Boolean).map(a=>[a,'','']),...(TALK[L.u]?.q||[])];
// подмена слова без ошибок в языке: имя получает то же окончание, глагол то же лицо и время
const SUN='تثدذرزسشصضطظلن',tail=f=>/[\u064b-\u0650\u0652]?ا?$/.exec(f.normalize('NFC'))[0];
function shape(f,w){f=f.normalize('NFC');const v=VERB[w.a];
  if(v){for(const p of['','و','ف','س','وس','فس']){const x=nf(f);if(!x.startsWith(p))continue;const y=x.slice(p.length),q=hv(f);for(const t of[1,0]){const i=(v[t]||[]).findIndex(z=>nf(z)===y&&(f===bare(f)||q.endsWith(hv(z))));if(i>=0)return{v:1,t,i,p}}}return null}
  const d=/^ا[\u0652]?ل/.test(f),b=f===bare(f),e=tail(f);if(minor(f)||!d&&!(nf(f.slice(0,f.length-(b?0:e.length)))===nf(w.a)&&(b||/[\u064b-\u064d]/.test(e))))return null;if(d&&!b&&!e)return null;return{d,b,e,fem:/ة$/.test(nf(f))}}
function recast(s,f,w){if(s.v){const x=VERB[w.a]?.[s.t]?.[s.i];if(!x)return'';let p='';const F=f.normalize('NFC');if(s.p){const m=[...F].reduce((o,c)=>{if(o.n<s.p.length||/[\u064b-\u0652]/.test(c)&&!o.stop){o.s+=c;if(!/[\u064b-\u0652]/.test(c))o.n++}else o.stop=1;return o},{s:'',n:0,stop:0});p=m.s}return p+(F===bare(F)?bare(x):x)}
  if(VERB[w.a]||/\s/.test(w.a.trim())||/^ال|[اىآ]/.test(nf(w.a)[0])||/[\u064b-\u0650ىاء]$/.test(w.a)||/ة$/.test(nf(w.a))!==s.fem)return'';let a=w.a.normalize('NFC').trim();
  if(s.d)a=SUN.includes(a[0])?'ال'+a[0]+'\u0651'+a.slice(1):'ال\u0652'+a;let e=s.e;if(!s.d&&/^\u064b/.test(e))e=s.fem?'\u064b':'\u064bا';if(s.d&&/ا$/.test(e))e='';a=(a+e).normalize('NFC');return s.b?bare(a):a}
// строки об Аллахе, Пророке и Коране, а также слова аятов упражнения не меняют: ни подмены, ни пропусков
const HOLY=/^[وفبلك]*(ال)?(رب|ربنا|ربك|ربي|نبي|نبينا|انبياء|رسول|رسله|محمد|قران|وحي|سنه|جنه|معجزه|معجزات|معجزاته|اسلام|شهادتان|كعبه|ملك|ملايكه|سوره|ايه|صلاه|زكاه|صوم|رمضان|حج|عمره|ركن|اركان|دين|ايمان|حديث|احاديث|صحابه|صحابي|قبله|مسجد|دعاء|وضوء)$/;
// темы о вере: в них слова не подменяются совсем; деликатные слова никогда не идут в варианты ответа
const FAITH=new Set(['1-6','1-14','2-11','3-1','3-4']),SHY=/^(فرج|ثدي|حيض|نفاس|جنابه|جنابة|شهوه|شهوة|كافر|كفر|زنا|خمر|شيطان|مخدرات|طلاق|عذاب|جهنم|نجاسة)$/;
let Q4=null;const thin=t=>nf(t.replace(/[\u06d6-\u06ed]/g,'')).replace(/[^\u0628-\u064a]/g,'');
function holy(a){const t=toks(a),b=t.map(x=>nf(x).replace(/ة/g,'ه'));if(/[ﷺ﴿﴾{}]/.test(a)||b.some(x=>x.includes('لله')||HOLY.test(x)))return true;
  if(!Q4){Q4=new Set();for(const y of A){const w=y.x.split(/\s+/).map(thin).filter(Boolean);if(w.length>1&&w.length<4)Q4.add('='+w.join(' '));for(let i=0;i+4<=w.length;i++)Q4.add(w.slice(i,i+4).join(' '))}}const w=said(a).split(/\s+/).map(thin).filter(Boolean);if(Q4.has('='+w.join(' ')))return true;for(let i=0;i+4<=w.length;i++)if(Q4.has(w.slice(i,i+4).join(' ')))return true;return false}
// упражнения по памяти: «так было в тексте?» и пропущенное слово; текст в это время закрыт
function memQs(L,test){const X=lsnX(L),T=X.flatMap((x,i)=>FAITH.has(L.u)||holy(x.a)?[]:toks(x.a).filter(f=>!minor(f)).map(f=>{const w=knownV(f);return{f,i,w,s:w&&shape(f,w)}})).filter(x=>x.s),C=X.filter(x=>toks(x.a).length>2&&!holy(x.a)),sw=!FAITH.has(L.u)&&C.length>2&&T.length>4;
  if(X.length<4)return test?0:[];if(test)return 1;
  const near=new Set([...lsnW(L).map(x=>x.w),...T.map(x=>x.w),...(unit(L.u)?.w||[])]),pool=[...new Set([...lsnW(L).map(x=>x.w),...T.map(x=>x.w),...(unit(L.u)?.w||[]),...bookOf(L.u)])].filter(w=>!minor(w.a)&&!holy(w.a)&&!SHY.test(nf(w.a))&&!/ني$/.test(nf(w.a))),alt=(t,l,n)=>{const o=[],no=new Set(toks(l.a).map(nf)),nr=w=>near.has(w)?0:1;for(const w of shuf(pool).sort((a,b)=>nr(a)-nr(b))){if(o.length>=n)break;if(w===t.w||same(w,t.w))continue;const f=recast(t.s,t.f,w);if(f&&!no.has(nf(f))&&!o.some(z=>nf(z)===nf(f)))o.push(f)}return o},
  swap=(a,x,y)=>{let d=0;return a.split(' ').map(z=>!d&&(z.match(TKN)||[]).includes(x)?(d=1,z.replace(x,y)):z).join(' ')},o=[],gp=[];
  if(sw)shuf(C).slice(0,8).sort((a,b)=>T.filter(t=>t.i===X.indexOf(b)).length-T.filter(t=>t.i===X.indexOf(a)).length).forEach((l,n)=>{const mine=shuf(T.filter(t=>t.i===X.indexOf(l)));let show=l.a,t=null,y='';if(n%2<1)for(const c of mine){y=alt(c,l,1)[0];if(y&&(show=swap(l.a,c.f,y))!==l.a){t=c;break}}
    o.push({h:'Так было в тексте?',gap:crop(show,t?y:mine[0]?.f||''),q:'',o:['Да','Нет'],good:t?'Нет':'Да',why:crop(l.a,t?.f||mine[0]?.f||''),whyr:l.r})});
  if(sw)for(const l of shuf(C)){if(gp.length>3)break;for(const t of shuf(T.filter(t=>t.i===X.indexOf(l)))){const g=[t.f,...alt(t,l,3)];if(g.length<4)continue;gp.push({h:'Какое слово здесь было?',gap:crop(swap(l.a,t.f,'……'),'……'),q:l.r,o:shuf(g),good:t.f,ar:1,why:crop(l.a,t.f),whyr:l.r});break}}
  // что было дальше: только настоящие строки, без изменений
  const sp=a=>/^([^:؟.،]{1,24}):/.exec(a)?.[1]||'',nx=shuf(X.slice(0,-1).map((_,i)=>i)).slice(0,sw?3:7).map(i=>{const g=said(X[i+1].a),m=X.filter((x,j)=>j!==i&&j!==i+1&&said(x.a)!==g),z=[...shuf(m.filter(x=>sp(x.a)===sp(X[i+1].a))),...shuf(m.filter(x=>sp(x.a)!==sp(X[i+1].a)))].slice(0,2).map(x=>said(x.a));return{h:'Что было дальше?',gap:crop(X[i].a,''),q:'',o:shuf([g,...z]),good:g,ar:1,long:1,why:g,whyr:X[i+1].r}});
  return[...shuf(o),...gp,...nx]}
function lsnGo(k){const L=lsnL();if(!L)return;const o={ls:L.i,lk:k};
  if(k==='ask')return start(lsnQ(L).map(([a,r,b])=>({orl:1,a,r,b})),{title:'Вопросы вслух',...o});
  if(k==='mem')return start(memQs(L),{title:'По памяти',...o});
  if(k==='chk')return start(shuf(lsnW(L)).map((x,i)=>qHard(x.w,i%2)),{title:'Проверка перед уроком',...o});
  if(k==='learn')return talk('l'+L.i);
  if(k==='words'&&!lsnW(L).length)k='pick';audStop();V.lv=k;V.lm='';render();scrollTo(0,0)}
// итог любого задания урока возвращает к списку, а не к урокам приложения
function lsnEnd(r,n,bad){const L=lsnL(),k=r.lk;let t='Готово',m='';L.dn||={};
  if(k==='ask'){L.dn.ask=1;t='Вопросы готовы';m='На уроке отвечать будет легче.'}
  else if(k==='mem'){const ok=n&&r.good/n>=.7;if(ok)L.dn.mem=1;t=ok?'Текст запомнился':'Послушай ещё раз';m=`Верно ${r.good} из ${n}.${ok?'':' Нужно 7 из 10.'}`}
  else{m=`Верно ${r.good} из ${n}.`;if(k==='chk'){L.ok={};const b=new Set(bad.map(w=>w.a));for(const x of r.qs)if(!x.re&&x.w&&!b.has(x.w.a))L.ok[x.w.a]=1;t=bad.length?'Ещё не всё':'Слова готовы к уроку'}else t='Слова пройдены'}
  lsnSave(L);V.lv='main';V.bad=bad.map(w=>w.a);const s=lsnSteps(L),x=k==='mem'&&!L.dn.mem?{k:canEar(L)?'ear':'read',t:canEar(L)?'Слушаю':'Чтение'}:k==='chk'&&bad.length?{k:'learn',t:'Учить слова'}:k==='learn'?{k:'chk',t:'Проверить слова'}:s.find(y=>!y.ok&&!y.free);
  app.innerHTML=`<section class="play"><div class="win"><h2>${t}</h2><p>${m}</p></div>${bad.length?`<h3>Повтори</h3>${bad.map(wRow).join('')}`:''}<div class="row end"><button data-a="home">К уроку</button>${x?`<button class="go wide" data-a="lg" data-k="${x.k}">Дальше: ${h(x.t.toLowerCase())}</button>`:''}</div></section>`;scrollTo(0,0);head()}
const oralHtml=(q,head)=>`<section class="play">${head}<h2>Ответь вслух</h2><p class="phr ar" lang="ar">${h(q.a)}</p>${q.r?S.ru||q.ru?`<p class="phr">${h(q.r)}</p>`:'<p class="phr"><button class="quiet" data-a="showru">Показать перевод</button></p>':''}${q.b?q.hp?`<p class="phr">Начни так: <span class="ar" lang="ar" style="font-size:26px">${h(q.b)} …</span></p>`:'<p class="phr"><button class="quiet" data-a="lhint">Как начать ответ?</button></p>':''}<div class="row end">${sayBtn(q.a)}<button class="go wide" data-a="next">Ответ есть</button></div></section>`;
const lsnBack=t=>`<div class="row"><button data-a="back">Назад</button></div>${t?`<h2>${t}</h2>`:''}`;
const LV={
main(L){const s=lsnSteps(L),[a,b]=lsnNum(L),x=s.find(y=>!y.ok&&!y.free),old=(S.ls||[]).filter(l=>l.end).reverse();
  return lsnBack()+`<p class="mut lsu">${h(uName(unit(L.u)).endsWith(lsnT(L))?uName(unit(L.u)).slice(0,-lsnT(L).length).replace(/[.\s]+$/,''):uName(unit(L.u)))}</p><h2>${h(lsnT(L))}</h2>${L.v?'':`<p><b>${a===b?'Всё готово к уроку':`Готово к уроку: ${a} из ${b}`}</b>${whenL(L)?`. ${whenL(L)}`:''}</p>`}
  <div class="lst">${s.map((y,i)=>`<button data-a="lg" data-k="${y.k}" class="${y.ok?'y':y===x?'x':''}"><i aria-hidden="true">${y.ok?'✓':i+1}</i><span><b>${y.t}</b><small>${y.s}</small></span></button>`).join('')}</div>
  ${L.v?'':`<div class="row"><button data-a="lg" data-k="form">Изменить урок</button><button data-a="lend">${L.end?'Вернуть в работу':'Урок прошёл'}</button></div>${old.length?`<details><summary>Прошлые уроки: ${old.length}</summary><div class="list">${old.map(l=>`<button class="item" data-a="lopen" data-i="${l.i}"><b><span>${h(lsnT(l))}</span><span>${lsnNum(l).join(' из ')}</span></b><small>${h(uName(unit(l.u)))}</small></button>`).join('')}</div></details>`:''}`}`},
form(){const F=V.lf,L=F.i&&(S.ls||[]).find(l=>l.i===F.i);
  return lsnBack(L?'Изменить урок':'Новый урок')+`<label for="lfu">Тема в учебнике</label><select id="lfu" data-lf="u">${UNITS.filter(u=>'123'.includes(u.b)).map(u=>`<option value="${u.id}" ${u.id===F.u?'selected':''}>${h(uName(u))}</option>`).join('')}</select>
  <div class="two2"><div><label for="lfn">Номер урока</label><input id="lfn" data-lf="n" inputmode="numeric" maxlength="6" autocomplete="off" value="${h(F.n||'')}"></div><div><label for="lfd">Когда урок</label><input id="lfd" data-lf="d" type="date" value="${h(F.d||'')}"></div></div>
  <p class="lb">Предложений на каждое слово</p><div class="row">${[2,3,5].map(n=>`<button data-a="lfc" data-n="${n}" aria-pressed="${n===F.c}">${n}</button>`).join('')}</div>
  <p class="mut">В уроке уже есть диалог на эту тему.</p><details ${F.x||F.q?'open':''}><summary>Вставить свой текст или вопросы</summary><label for="lfx">Диалог или текст из книги</label><textarea id="lfx" data-lf="x" rows="4" dir="rtl" lang="ar" class="ar">${h(F.x||'')}</textarea><p class="mut">Чтобы не печатать: наведи Google Объектив на страницу, выдели текст, скопируй и вставь сюда.</p>
  <label for="lfq">Вопросы учителя или книги, по одному в строке</label><textarea id="lfq" data-lf="q" rows="3" dir="rtl" lang="ar" class="ar">${h(F.q||'')}</textarea></details>
  <p id="lmsg" aria-live="polite"></p><div class="row end">${L?'<button data-a="ldel">Удалить урок</button>':''}<button class="go wide" data-a="lfok">${L?'Сохранить':'Создать урок'}</button></div>`},
pick(L){const X=lsnX(L),on=new Set([...(L.w||[]).map(x=>nf(x[1])),...(L.nw||[]).map(x=>nf(x.f))]),W=lsnW(L),N=L.nw||[],have=new Set((L.w||[]).map(x=>x[0])),u=unit(L.u);
  return lsnBack('Новые слова')+(X.length?`<p>Нажми в тексте на слова, которые для тебя новые.</p><div class="ltx" lang="ar">${X.map(x=>`<p class="ar">${x.a.split(/([\u0621-\u063a\u0641-\u0652\u0670\u0671]+)/).map((t,i)=>i%2&&toks(x.a).includes(t)?`<button class="tw" data-a="lw" data-f="${h(t)}" aria-pressed="${on.has(nf(t))}">${h(t)}</button>`:h(t)).join('')}</p>`).join('')}</div>`:'')+
  `<label for="lq">Нет в тексте? Впиши слово по-арабски или по-русски</label><textarea id="lq" rows="2" autocapitalize="off" placeholder="Можно сразу несколько, каждое с новой строки">${h(V.lq||'')}</textarea><div class="row"><button data-a="ladd">Добавить</button></div><div id="lres">${lsnFound()}</div>
  <details ${V.lo2?'open':''}><summary>Выбрать из слов темы</summary><div class="chips">${[...wordsOf(u.id),...bookOf(u.id)].filter((w,i,a)=>a.indexOf(w)===i).map(w=>`<button data-a="lpick" data-w="${h(w.a)}" data-t="1" aria-pressed="${have.has(w.a)}"><span class="ar" lang="ar">${h(w.a)}</span><small>${h(w.r)}</small></button>`).join('')}</div></details>
  ${W.length+N.length?`<h3>В уроке: ${W.length+N.length}</h3>`:''}${N.map((x,i)=>`<div class="dw"><input class="ar" dir="rtl" lang="ar" data-ln="${i}" data-k="a" value="${h(x.a)}" aria-label="Слово"><input data-ln="${i}" data-k="r" value="${h(x.r)}" placeholder="впиши перевод" aria-label="Перевод" autocomplete="off"><button data-a="lnrm" data-i="${i}" aria-label="Убрать слово">✕</button></div>`).join('')}
  ${W.map(x=>`<div class="lwr"><span class="ar" lang="ar">${h(x.w.a)}</span><span>${h(x.w.r)}<button class="quiet" data-a="lother" data-w="${h(x.w.a)}">другое значение</button></span><button data-a="lrm" data-w="${h(x.w.a)}" aria-label="Убрать слово">✕</button></div>`).join('')}
  <p id="lmsg" aria-live="polite">${h(V.lm||'')}</p><div class="row end"><button class="go wide" data-a="lpok" ${W.length+N.length?'':'disabled'}>Готово</button></div>`},
words(L){const W=lsnW(L);return lsnBack('Новые слова')+`<div class="chips">${W.map(x=>`<button data-a="word" data-w="${h(x.w.a)}" class="${wOk(L,x.w)?'y':''}"><span class="ar" lang="ar">${h(x.w.a)}</span><small>${h(x.w.r)}</small></button>`).join('')}</div>${L.nw?.length?`<p>Без перевода: ${L.nw.length}. Впиши его, и слова войдут в урок.</p>`:''}
  <div class="row end"><button data-a="lg" data-k="pick">Изменить список</button><button data-a="lg" data-k="chk">Проверка перед уроком</button><button class="go wide" data-a="lg" data-k="learn">Учить</button></div>`},
ear(L){const X=lsnX(L),C=VO.cast(X),P=VO.people(C),rec=VO.can(X);return lsnBack('Слушаю')+`<p>Герои говорят, ты слушаешь. Текст откроется потом.</p><p id="vnow" aria-live="polite"></p><div class="row"><button class="go wide" id="vall" data-a="vall">Слушать целиком</button></div><h3>По частям</h3><div class="ears">${X.map((x,i)=>`<button data-a="vone" data-vj="${i}" aria-label="Часть ${i+1}">${i+1}</button>`).join('')}</div>${!rec&&P.length?`<h3>Кто говорит</h3><div class="vppl">${P.map(n=>`<button data-a="vsex" data-n="${h(n)}"><span class="ar" lang="ar">${h(n)}</span><small>${VO.sex(n)==='f'?'женский голос':'мужской голос'}</small></button>`).join('')}</div><p class="mut">Голос выбран по имени. Если голос не тот, нажми на имя.</p>`:''}<p class="mut">${rec?'Голоса созданы нейросетью, это не запись учителя.':'Читает телефон, а не учитель.'}</p><div class="row end"><button class="go wide" data-a="ldone" data-k="ear">${memQs(L,1)?'Прослушано, упражнения':'Прослушано'}</button></div>`},
read(L){const X=lsnX(L),n=new Set(lsnW(L).map(x=>nf(x.f)));return lsnBack('Чтение')+`${L.x?'':'<p class="mut">Диалог приложения на тему урока.</p>'}<div class="ltx" lang="ar">${X.map((x,i)=>`<p class="ar">${x.a.split(/([\u0621-\u063a\u0641-\u0652\u0670\u0671]+)/).map((t,j)=>j%2?`<button class="tw${n.has(nf(t))?' n':''}" data-a="lsee" data-f="${h(t)}">${h(t)}</button>`:h(t)).join('')}</p>${x.r&&V.lr?`<p class="mut" lang="ru">${h(x.r)}</p>`:''}`).join('')}</div>
  <div class="row end">${X.some(x=>x.r)?`<button data-a="lru" aria-pressed="${!!V.lr}">Перевод</button>`:''}<button class="go wide" data-a="ldone" data-k="read">Прочитано вслух</button></div>`},
sent(L){const W=lsnW(L).map(x=>x.w),c=L.c||5,all=W.reduce((n,w)=>n+Math.min(c,sN(L,w.a)),0),op=V.lo&&W.some(w=>w.a===V.lo)?V.lo:V.lo===0?'':W.find(w=>sN(L,w.a)<c)?.a;
  if(!W.length)return lsnBack('Предложения')+'<p>Сначала отметь новые слова урока.</p><div class="row"><button class="go wide" data-a="lg" data-k="pick">Отметить слова</button></div>';
  const src=srcL(L).w;return lsnBack('Предложения')+`<p>По ${c} на каждое слово. Готово ${all} из ${c*W.length}.</p>${W.map((w,i)=>{const n=sN(L,w.a),o=w.a===op,s=L.s?.[w.a]||[],p=L.p?.[w.a]||0,e=src[i];
    return`<article class="snt${o?' o':''}"><button class="sh" data-a="lso" data-w="${h(w.a)}" aria-expanded="${o}"><span class="ar" lang="ar">${h(w.a)}</span><span>${h(w.r)}</span><b class="${n>=c?'y':''}">${n>=c?'✓':`${n} из ${c}`}</b></button>${o?`${e?.a?`<p class="ar ex" lang="ar">${hl(said(e.a),e.f)}</p>`:''}${s.map((t,j)=>`<div class="sl"><span class="ar" lang="ar">${h(t)}</span><button data-a="lsd" data-w="${h(w.a)}" data-j="${j}" aria-label="Удалить предложение">✕</button></div>`).join('')}
      <textarea id="lsn" rows="2" dir="rtl" lang="ar" class="ar" aria-label="Новое предложение" placeholder="اُكْتُبْ جُمْلَةً">${h(V.ld?.[w.a]||'')}</textarea><p id="lmsg" aria-live="polite">${h(V.lm||'')}</p><div class="row"><button class="go wide" data-a="lsa" data-w="${h(w.a)}">${V.lf2===w.a?'Всё равно добавить':'Добавить'}</button></div>
      <div class="row pp"><span>В бумажной тетради: ${p}</span><button data-a="lsp" data-w="${h(w.a)}" data-n="-1" aria-label="Меньше" ${p?'':'disabled'}>−</button><button data-a="lsp" data-w="${h(w.a)}" data-n="1" aria-label="Больше">+</button></div>`:''}</article>`}).join('')}
  <div class="row end"><button class="wide" data-a="lcopy">Скопировать всё для учителя</button></div><p class="mut">Приложение видит, что слово есть в предложении. Грамматику проверит учитель.</p>`},
home(L){const H=L.hw||[];return lsnBack('Упражнения из книги')+`${H.map((x,i)=>`<div class="hw"><button data-a="lhd" data-i="${i}" aria-pressed="${!!x.d}" aria-label="${x.d?'Сделано':'Не сделано'}">${x.d?'✓':''}</button><span>${h(x.t)}</span><button data-a="lhx" data-i="${i}" aria-label="Удалить">✕</button></div>`).join('')}<label for="lhw">Что задал учитель</label><div class="row"><input id="lhw" autocomplete="off" maxlength="200" placeholder="Страница 78, упражнения 1 и 2"><button class="go" data-a="lha">Добавить</button></div>`}};
function lsnFound(){const t=(V.lq||'').trim();if(t.length<2||/[\n,،]/.test(t))return'';const r=search(t),L=lsnL(),have=new Set((L.w||[]).map(x=>x[0])),o=[...new Set([...r.hit,...r.snd])].slice(0,6);return o.length?`<div class="chips">${o.map(w=>`<button data-a="lpick" data-w="${h(w.a)}" aria-pressed="${have.has(w.a)}"><span class="ar" lang="ar">${h(w.a)}</span><small>${h(w.r)}</small></button>`).join('')}</div>`:''}
const heroOf=u=>PIC['@'+u.id]||PIC[wordsOf(u.id).find(w=>PIC[w.a])?.a]||PIC[['مِصْبَاح','لَيْلَة','نَجْم','فَجْر','مَسْجِد','قَصْر','بَحْر','نُور'].find(a=>PIC[a])];
// главный экран, когда есть урок с учителем: он первый, остальное ниже по желанию
function lsnHome(L){const u=unit(L.u),W=lsnW(L).map(x=>x.w),[a,b]=lsnNum(L),hero=heroOf(u);
  return`<section class="home">${hero?`<img src="${hero.f}" alt="">`:''}<div class="top"><span>Калям</span><span class="tb">${ML.btn()}<button data-a="search" aria-label="Поиск слова">${LENS}</button><button data-a="topics">Все темы</button></span></div>
  <div><p>${h(uName(u)==='Тема'||!uName(u).endsWith(lsnT(L))?uName(u):uName(u).slice(0,-lsnT(L).length).replace(/[.\s]+$/,''))}</p><h2>${h(lsnT(L))}</h2><button class="go huge" data-a="lsn">${a===b?'Урок готов':a?'Продолжить урок':'Начать урок'}</button><div class="stack"><i class="b3" style="width:${100*a/b}%"></i></div><p class="kn">Готово: ${a} из ${b}${whenL(L)?`. ${whenL(L)}`:''}</p></div></section>
  ${krRow()}${homeRows(u,rowB('lesson','Заниматься без учителя',`Тренировка по теме «${h(unit(S.unit).ru)}»`))}${goalHtml(unit(S.unit))}${dayHtml()}${ML.home()}${upLine()}`}
const lsnView=()=>{if(V.lv==='form')return LV.form();const L=lsnL();if(!L){V.lv=null;return VIEW.lesson()}return LV[V.lv]?LV[V.lv](L):LV.main(L)};
const lsnForm=(L,u,n)=>{V.lf=L?{i:L.i,u:L.u,n:L.n,d:L.d,c:L.c,x:L.x,q:L.q}:{u:u||(/^[123]-/.test(S.unit)?S.unit:'1-1'),n:n||'',d:day(new Date(Date.now()+DAY)),c:5,x:'',q:''};V.lv='form'};
const reL=()=>{const y=scrollY;render();scrollTo(0,y)};
const addNew=(L,a,f,r)=>{a=a.normalize('NFC').trim();if(!a||(L.nw||[]).some(x=>x.a===a))return;(L.nw||=[]).push({a,f:f||a,r:r||''})};
const addTo=(L,w,f)=>{L.w||=[];if(L.w.some(x=>x[0]===w.a))return;L.w.push([w.a,f||lsnX(L).flatMap(x=>toks(x.a)).find(t=>knownV(t)===w)||w.a])};
const LACT={
lsn:()=>{V.lt=null;V.li=null;V.u=V.all=null;if(curL())V.lv='main';else lsnForm();go('lesson')},
lnew:()=>{V.lt=null;V.li=null;lsnForm();go('lesson')},
ltalk:d=>{V.lt={v:1,i:'u'+d.u,u:d.u,dn:S.td?.[d.u]?{...S.td[d.u]}:{}};V.lv='main';render();scrollTo(0,0)},
lg:d=>{if(d.k==='form'){lsnForm(lsnL());render();return scrollTo(0,0)}lsnGo(d.k)},
lopen:d=>{V.li=+d.i;V.lv='main';render();scrollTo(0,0)},
lend:()=>{const L=lsnL();if(L.end){L.end=0;L.t=Date.now();save();return render()}L.end=Date.now();lsnSave(L);V.li=null;lsnForm(null,L.u,/^\d+$/.test(L.n)?String(+L.n+1):'');render();scrollTo(0,0);toast('Урок в прошлых. Слова остались в повторении.')},
ldel:()=>{const L=(S.ls||[]).find(l=>l.i===V.lf.i);if(!L)return;if(!V.lf.del){V.lf.del=1;$('#lmsg').textContent='Предложения этого урока тоже удалятся. Нажми ещё раз, чтобы удалить.';return}S.ls=S.ls.filter(l=>l!==L);(S.lx||=[]).push(L.i);save();V.li=null;V.lv=null;render();scrollTo(0,0)},
lfc:d=>{V.lf.c=+d.n;reL()},
lfok:()=>{const F=V.lf,x=(F.x||'').trim();if(x&&!isAr(x))return void($('#lmsg').textContent='В поле текста нет арабских букв. Проверь, что скопировалось.');
  let L=F.i&&(S.ls||[]).find(l=>l.i===F.i);const nw=!L;if(nw){L={i:Date.now(),w:[],nw:[],s:{},p:{},hw:[],dn:{},ok:{}};(S.ls||=[]).push(L)}else if((L.x||'')!==x||!x&&L.u!==F.u)L.dn={...L.dn,ear:0,mem:0,read:0};
  Object.assign(L,{u:F.u,n:String(F.n||'').trim(),d:F.d||'',c:F.c||5,x,q:(F.q||'').trim()});if(nw||!L.end)S.unit=L.u;lsnSave(L);V.li=L.i;V.lv='main';render();scrollTo(0,0)},
lw:d=>{const L=lsnL(),k=nf(d.f),i=(L.w||[]).findIndex(x=>nf(x[1])===k),j=(L.nw||[]).findIndex(x=>nf(x.f)===k);if(i>=0)L.w.splice(i,1);else if(j>=0)L.nw.splice(j,1);else{const w=knownV(d.f);if(w){if((L.w||[]).some(x=>x[0]===w.a)){L.w=L.w.filter(x=>x[0]!==w.a)}else addTo(L,w,d.f)}else{const g=glos(d.f);addNew(L,g?.[0]||lemma(d.f),d.f,g?.[1])}}lsnSave(L);reL()},
lpick:d=>{const L=lsnL(),w=byA(d.w);if(d.t)V.lo2=1;if((L.w||[]).some(x=>x[0]===w.a))L.w=L.w.filter(x=>x[0]!==w.a);else addTo(L,w);if(!d.t)V.lq='';lsnSave(L);reL()},
ladd:()=>{const L=lsnL(),t=(V.lq||'').trim();let n=0;V.lm='';for(const s of t.split(/[\n,،;؛]+/)){const m=/^\s*([\u0600-\u06ff\s]+?)\s*(?:[-–—=:]\s*(.+))?$/.exec(s);if(!m||!isAr(m[1]))continue;const a=m[1].trim(),w=byA(a.normalize('NFC'))||(!/\s/.test(a)&&!m[2]?knownV(a):null);if(w)addTo(L,w);else addNew(L,a,a,m[2]);n++}
  if(!n){V.lm=t?'Выбери слово из найденных или впиши его арабскими буквами.':'Сначала впиши слово.';return void($('#lmsg').textContent=V.lm)}V.lq='';lsnSave(L);reL()},
lnrm:d=>{const L=lsnL();L.nw.splice(+d.i,1);lsnSave(L);reL()},lrm:d=>{const L=lsnL();L.w=L.w.filter(x=>x[0]!==d.w);lsnSave(L);reL()},
lother:d=>{const L=lsnL(),x=L.w.find(x=>x[0]===d.w);L.w=L.w.filter(y=>y!==x);addNew(L,bare(x[1])===bare(d.w)?d.w:lemma(x[1]),x[1]);lsnSave(L);reL();document.querySelector('[data-ln][data-k=r]')?.scrollIntoView({block:'center'})},
lpok:()=>{const L=lsnL(),N=L.nw||[],ok=N.filter(x=>x.a.trim()&&isAr(x.a)&&x.r.trim());for(const x of ok){let a=x.a.normalize('NFC').trim();const r=x.r.trim();while(byA(a)&&byA(a).r!==r)a+=' ';if(!byA(a)){const c=LEM.flatMap((l,i)=>norm(l[0])===norm(a)?[i]:[]),l=c.length===1?c:[];S.my.push({a,r,u:L.u,l,k:l.length?LEM[l[0]][1]:''})}L.w.push([a,x.f])}
  L.nw=N.filter(x=>!ok.includes(x));if(ok.length)index();lsnSave(L);if(L.nw.length){V.lm=`Осталось без перевода: ${L.nw.length}. Впиши перевод или убери слово.`;return reL()}V.lm='';V.lv='words';render();scrollTo(0,0)},
ldone:d=>{const L=lsnL();(L.dn||={})[d.k]=1;if(L.v)(S.td||={})[L.u]=L.dn,save();else lsnSave(L);audStop();if(d.k==='ear'&&memQs(L,1))return lsnGo('mem');V.lv='main';render();scrollTo(0,0)},
vall:()=>{if(VO.busy())return audStop();const X=lsnX(lsnL());voPlay(X,0,X.length-1)},vone:d=>voPlay(lsnX(lsnL()),+d.vj,+d.vj),
vsex:d=>{audStop();VO.flip(d.n);save();reL()},vst:d=>{const x=STORY[run.n].x,i=+d.vj;if(document.querySelector(`[data-a=vst][data-vj="${i}"][aria-pressed=true]`))return audStop();voPlay(x.map((t,i)=>({a:t.o?t.o[0]:t.a,v:'s'+run.n,i})),i,i)},
lsee:d=>{const w=knownV(d.f);if(w)return card(w);const L=lsnL(),g=glos(d.f)||(L.nw||[]).filter(x=>nf(x.f)===nf(d.f)&&x.r).map(x=>[x.a,x.r])[0];
  sheet.innerHTML=`<div role="dialog" aria-label="Слово"><p class="big ar" lang="ar">${h(g?g[0]:d.f)}</p><p class="big ru">${g?h(g[1]):'Перевода пока нет'}</p><div class="row end">${sayBtn(d.f)}${L.v||(L.w||[]).some(x=>nf(x[1])===nf(d.f))||(L.nw||[]).some(x=>nf(x.f)===nf(d.f))?'':`<button data-a="lput" data-f="${h(d.f)}">В новые слова</button>`}<button class="go wide" data-a="close">Закрыть</button></div></div>`;sheet.hidden=false},
lput:d=>{const L=lsnL();if(!L.nw?.some(x=>nf(x.f)===nf(d.f))){const g=glos(d.f);addNew(L,g?.[0]||lemma(d.f),d.f,g?.[1])}lsnSave(L);sheet.hidden=true;toast('Слово в списке новых.');reL()},
lru:()=>{V.lr=V.lr?0:1;reL()},lhint:()=>{run.qs[run.i].hp=1;render()},
lso:d=>{const L=lsnL(),op=document.querySelector('.snt.o .sh')?.dataset.w;V.lo=op===d.w?0:d.w;V.lm='';V.lf2='';reL()},
lsa:d=>{const L=lsnL(),t=($('#lsn')?.value||'').trim().replace(/\s+/g,' '),w=byA(d.w),m=x=>{V.lm=x;$('#lmsg').textContent=x},T=t.match(TKN)||[];
  if(!T.length)return m('Напиши предложение арабскими буквами.');if(T.length<2)return m('Это одно слово. Нужно предложение.');const k=nf(t.replace(/[^\u0600-\u06ff ]|[.،؟؛]/g,'')).trim(),all=Object.values(L.s||{}).flat();
  if(all.some(x=>nf(x.replace(/[^\u0600-\u06ff ]|[.،؟؛]/g,'')).trim()===k))return m('Такое предложение уже есть.');if(lsnX(L).some(x=>nf(said(x.a).replace(/[.،؟؛!]/g,'')).trim()===k))return m('Это предложение из текста. Придумай своё.');
  const st=nf(w.a).replace(/ة$/,''),fs=lsnW(L).find(x=>x.w===w)?.f||'',has=T.some(x=>known(x)===w||knownV(x)===w||nf(x).includes(st)||nf(x)===nf(fs));
  if(!has&&V.lf2!==w.a){V.lf2=w.a;V.ld={...V.ld,[w.a]:t};V.lm=`Не вижу здесь слова ${w.a.trim()}. Если форма другая, добавь всё равно.`;return reL()}
  ((L.s||={})[w.a]||=[]).push(t);V.ld={...V.ld,[w.a]:''};V.lf2='';const n=sN(L,w.a),c=L.c||5;V.lm=n<c?`Записано. Осталось ${c-n}.`:'';V.lo=n<c?w.a:null;xp(10);lsnSave(L);snd('ok');reL();if(n<c)$('#lsn')?.focus({preventScroll:true})},
lsd:d=>{const L=lsnL();L.s[d.w].splice(+d.j,1);V.lo=d.w;lsnSave(L);reL()},lsp:d=>{const L=lsnL(),p=L.p||={};p[d.w]=Math.max(0,Math.min(20,(p[d.w]||0)+ +d.n));V.lo=d.w;lsnSave(L);reL()},
lcopy:(d,b)=>{const L=lsnL(),t=lsnW(L).map(x=>x.w).filter(w=>L.s?.[w.a]?.length).map(w=>w.a.trim()+'\n'+L.s[w.a].map((s,i)=>`${i+1}. ${s}`).join('\n')).join('\n\n');if(!t)return toast('Здесь пока нет предложений.');copy(t,b)},
lha:()=>{const L=lsnL(),t=val('lhw').trim();if(!t)return void $('#lhw').focus();(L.hw||=[]).push({t,d:0});lsnSave(L);reL()},lhd:d=>{const L=lsnL(),x=L.hw[+d.i];x.d=x.d?0:1;lsnSave(L);reL()},lhx:d=>{const L=lsnL();L.hw.splice(+d.i,1);lsnSave(L);reL()}
};
// шаг назад внутри урока; false, если урок не открыт
function lsnUp(){if(!V.lv)return false;audStop();V.lm='';if(V.lv==='main'||V.lv==='form'&&!V.lf.i){V.lv=V.lt=V.li=null}else V.lv=V.lv==='pick'&&lsnW(lsnL()).length?'words':'main';render();scrollTo(0,0);return true}

/* ---------- нажатия ---------- */
// после карточки слова цвета на экране обновляются
function shut(){const y=scrollY,c=!!sheet.querySelector('.mk');sheet.hidden=true;if(c&&!run&&!$('.win'))render(),scrollTo(0,y)}
const ACT={...LACT,pt:d=>ptOpen(d.k),ptinv:()=>{$('#inv')?.remove();if(GM.pinv){run={pt:1};Party.join(...GM.pinv);render()}},ptrul:d=>{const G=Party.games[d.k];sheet.innerHTML=`<div role="dialog" aria-label="Правила"><h2>${G.t}</h2><ul class="ru">${G.rules.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row"><button data-a="close">Закрыть</button></div></div>`;sheet.hidden=false},
upopen:upOpen,upweb:upWeb,upchk:()=>{upAuto();upSheet()},upgo:()=>{UP.updStart();upSheet()},upallow:()=>UP.updAllow(),
aud:d=>{const i=+d.i;if(auI===i){audStop();seqMark()}else{auSeq=false;rcI=i;audPlay(i);seqMark()}},seq:()=>{if(auSeq&&auI>=0){audStop();seqMark()}else seqGo(A.find(a=>a.s===V.s).i)},sndget:()=>SNP.audLoad(),rcs:()=>{if(auI>=0)rcI=auI;else rcI=-1;rcSheet()},rc:d=>{S.rc=d.k;save();const i=auI>=0?auI:rcI;if(!run&&!$('.win'))render();rcSheet();if(AUD&&i>=0)audPlay(i)},
phon:()=>{const t=$('#rtime').value||'20:00';V.rt=null;remTell();PH.remSet(t);if(!run&&Q.length&&!$('.win'))render();phoneRem()},phoff:()=>{PH.remSet('');V.rt=null;if(!$('.win'))render();phoneRem('Напоминание выключено.')},phtest:()=>{remTell();PH.remTest();$('#rmsg').textContent='Пример отправлен, посмотри в шторке уведомлений.'},phset:()=>PH.remSettings(),
remind:remSheet,rt:d=>{V.rt=d.t;remSheet()},remgo:()=>{S.rem=$('#rtime').value||'20:00';save();$('#rmsg').textContent='Сохрани событие в открывшемся календаре: без этого напоминания не будет.'},
remics:async()=>{const t=$('#rtime').value||'20:00',m=$('#rmsg');try{if(dl)await dl.save({filename:'arabic.ics',data:ics(t)});else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics(t)],{type:'text/calendar'}));a.download='arabic.ics';a.click()}S.rem=t;save();m.textContent='Открой скачанный файл и нажми «Добавить». Тогда телефон начнёт напоминать.'}catch{m.textContent='Файл не сохранился. Попробуй Google Календарь.'}},
pickb:d=>{S.unit=d.u;save();render()},
tile:d=>{const q=run.qs[run.i];if(q.done||q.got.includes(+d.i))return;q.got.push(+d.i);if(q.got.length<q.ls.length)return render();q.res=ordOk(q,q.got.map(i=>q.ls[i]).join(' '));answer(!!q.res)},tback:d=>{const q=run.qs[run.i];if(q.done||!+d.n)return;q.got.splice(+d.n,1);render()},untile:()=>{const q=run.qs[run.i];if(q.done||q.got.length<2)return;q.got.pop();render()},
kout:()=>{V.m=V.s=null;render();scrollTo(0,0)},tab:d=>{V.gs=V.ch=null;V.kp=V.m=null;V.sx=false;if(d.t===V.tab&&!run){V.u=V.s=V.all=V.lv=V.lt=V.li=null;V.fq='';go(d.t)}else{const same=location.hash.slice(1)===d.t;location.hash=d.t;if(same)go(d.t)}},home:()=>go(V.tab),totopic:d=>{V.lv=V.lt=V.li=null;V.u=d.u;go('lesson')},quit:()=>{if(run?.room)return rmQuit();if(run?.sc&&run.qs)return ckSum(...run.sc);if(run?.gm){Vyaz.pause();save()}go(V.tab)},
lesson:()=>lesson(),goal:goalRun,today:()=>{V.u=V.all=V.lv=null;V.gs='today';go('lesson')},tdgo:d=>tdRun(d.k),
book:d=>{V.bk=d.b;render()},
open:d=>{V.u=d.u;render();scrollTo(0,0)},back:()=>{if(!lsnUp()){V.u=null;render()}},topics:()=>{V.all=1;render();scrollTo(0,0)},search:()=>{V.u=V.lv=V.lt=V.li=null;V.all=1;V.fq='';go('lesson');$('#fq')?.focus()},fclr:()=>{V.fq='';V.fn=0;$('#fq').value='';reFind();$('#fq').focus()},fmore:()=>{V.fn=(V.fn||30)+30;reFind()},lem:d=>card(BYL.get(+d.l),+d.l),
fadd:()=>{const a=val('fa').trim(),r=val('fr').trim(),m=$('#fmsg');if(!isAr(a)||!r)return void(m.textContent='Впиши слово арабскими буквами и перевод.');const n=addWords(a.replace(/[^\u0600-\u06ff\s]/g,'')+' - '+r.replace(/\n/g,' '),'my');if(n){reFind();$('#fq')?.scrollIntoView({block:'center'})}else m.textContent='Такое слово уже есть.'},closeall:()=>{V.all=null;V.fq='';render();scrollTo(0,0)},forms:()=>go('forms'),unforms:()=>go('lesson'),mmore:()=>{V.mn=(V.mn||10)+20;render()},learn1:d=>{const w=WORDS.find(x=>x.a===d.w),ays=[];start([...path(w,ays),qWord(w,1),qWord(w,0)],{title:w.r,ays})},talk:d=>{if(run?.story){S.ep=Math.max(S.ep,run.n+1);save()}talk(d.k)},
dnew:()=>{const t=val('dlg').trim();if(!TKN.test(t)){TKN.lastIndex=0;return void($('#dmsg').textContent='Вставь арабский текст диалога.')}TKN.lastIndex=0;const p=parseDlg(t);V.dn={u:V.u,x:p.ls.join('\n'),o:p.o,kn:p.kn};render();$('.dlg')?.scrollIntoView()},
dnno:()=>{V.dn=null;render()},dnrm:d=>{V.dn.o.splice(+d.i,1);render()},dlrm:d=>{S.dl=S.dl.filter(x=>String(x.i)!==d.i);save();render()},
dnok:()=>{const n=V.dn,ok=n.o.filter(x=>x.w||x.a.trim()&&x.r.trim());if(!ok.length)return void($('#dmsg').textContent='Впиши перевод хотя бы одного слова.');const c=ok.filter(x=>!x.w&&!byA(x.a.trim().normalize('NFC')));if(c.length)addWords(c.map(x=>x.a.trim()+' - '+x.r.trim()).join('\n'),n.u);
  const k=(S.dl||[]).filter(d=>d.u===n.u).length+1,d={i:Date.now(),u:n.u,n:'Диалог '+k,x:n.x,w:ok.map(x=>[x.w?x.w.a:x.a.trim().normalize('NFC'),x.i,x.f]).filter(x=>byA(x[0]))};S.dl=[...(S.dl||[]),d];V.dn=null;delete draft.dlg;save();talk('d'+d.i)},
story:()=>S.les>=S.ep&&STORY[S.ep]?story(S.ep):null,snext:()=>{run.i++;run.bad=[];render();scrollTo(0,document.body.scrollHeight)},sans:d=>{if(+d.k){run.bad.push(+d.k);snd('no');render();scrollTo(0,document.body.scrollHeight)}else{snd('ok');xp(run.bad.length?5:15);save();run.i++;run.bad=[];render();scrollTo(0,document.body.scrollHeight)}},sdone:()=>{S.ep=Math.max(S.ep,run.n+1);save();snd('win');go('lesson')},sura1:d=>{V.lv=V.lt=V.li=null;S.unit=d.u;save();go('lesson');scrollTo(0,0)},
act:d=>{V.act=V.act===+d.i?-1:+d.i;render()},leg:()=>{S.leg=S.leg?0:1;save();render()},qtr:()=>{run.qs[run.i].tr=1;render()},
learn:()=>{if(!wordsOf(V.u).length)return;S.unit=V.u;save();lesson();V.u=V.all=null},
sort:()=>{const u=unit(V.u);sortRun(u,0,left(wordsOf(u.id)))},stap:d=>{const a=run.ws[+d.i].a,o=run.on;o[a]=o[a]===1?2:1;snd('flip');const y=scrollY;render();scrollTo(0,y)},sgo:sortGo,ck:()=>ckOpen(),achv:()=>{V.gs='achv';go('me')},gsb:()=>{V.gs=null;go(V.tab)},tg:()=>{V.gs=null;go('games')},mgo:()=>{const w=shuf(mist().slice(0,24)).slice(0,12);start(w.map((x,i)=>ask(x,['talk','build','photo','gap','pair'][i%5])),{title:'Мои ошибки'})},ckb:d=>{ckSave();ckOpen(d.b)},ckg:ckNext,ckt:ckTopics,cku:d=>{ckSave();const x=ckList().find(x=>x.u.id===d.u);if(x)ckOpen(x.b,d.u)},cky:()=>{for(const w of run.ws)run.on[w.a]||=1;const y=scrollY;render();scrollTo(0,y)},cks:()=>{const u=run.end?'':run.x?.u.id;ckSave();ckSum(u)},ckl:d=>learnRun(d.k,d.u??run.u,d.b??run.b),cksu:d=>ckSum(d.u),cknl:()=>ckSum(),ckun:()=>{const i=run.x.ws.findIndex(w=>!sOf(w));ckOpen(run.b,run.u,Math.floor(Math.max(0,i)/CKP)*CKP)},ckbk:d=>ckSum(d.u,d.b),
ckr:()=>{const u=run.u,b=run.b;if(u)return ckOpen(b,u,0);S.ck={...S.ck,d:b?Object.fromEntries(Object.entries(S.ck?.d||{}).filter(([k])=>!ckList().some(x=>x.b===b&&x.u.id===k))):{}};save();ckOpen(b)},know:knowIt,
mark:d=>{const w=byA(d.w),s=+d.s,c=sOf(w);setS(w,s===3?c===3?0:3:c===1||c===2?0:1);snd('flip');for(const e of document.querySelectorAll('.mk'))if(e.dataset.m===w.a){const r=e.closest('.w');if(r)r.querySelector('.ar').className='ar s'+sOf(w);else sheet.querySelector('.big.ar').className='big ar s'+sOf(w);e.outerHTML=mk(w,e.classList.contains('lg'))}},
showru:()=>{run.qs[run.i].ru=1;render()},ruall:()=>{S.ru=S.ru?0:1;save();render()},word:d=>card(byA(d.w)),speak:d=>listen(byA(d.w)),
addl:d=>{const r=val('newru').trim(),l=+d.l;if(!r){toast('Сначала впиши перевод.');return $('#newru').focus()}delete draft.newru;const m={a:LEM[l][0],r,u:'my',l:[l],k:LEM[l][1]};if(byA(m.a))m.a+=' ';S.my.push(m);index();setS(m,1);card(m,l);if(!run)render()},
add:()=>{const L=val('add').split('\n').map(x=>x.trim()).filter(Boolean),re=/^([\u0600-\u06ff\s]+?)\s*[-–—=:;,\t]\s*(.+)$/,no=L.filter(x=>!re.test(x)),has=L.map(x=>re.exec(x)?.[1].normalize('NFC')).filter(a=>a&&byA(a)),n=addWords(val('add'),V.u),m=$('#add');
  // непонятые строки остаются в поле, чтобы их можно было поправить
  if(no.length)draft.add=no.join('\n');else delete draft.add;V.own=V.u;render();if(m&&$('#add'))$('#add').value=no.join('\n');$('#msg').textContent=[n?`Добавлено слов: ${n}.`:'',has.length?`Уже есть: ${has.join('، ')}.`:'',no.length||!L.length?'Пиши так: арабское слово, тире, перевод.':''].filter(Boolean).join(' ');$('#msg').scrollIntoView({block:'center'})},
copymy:(d,b)=>copy(S.my.filter(m=>m.u===V.u).map(m=>`${m.a.trim()} - ${m.r}`).join('\n'),b),
tr:d=>{V.tr={...V.tr,[d.i]:!V.tr?.[d.i]};render()},work:d=>work(A[+d.i]),m:d=>{V.m=d.m;V.s=null;render()},more:()=>{V.n=(V.n||12)+12;render()},
sura:d=>{V.s=+d.s;V.sn=20;render();scrollTo(0,0)},allsura:()=>{V.s=null;render()},sn:()=>{V.sn+=30;render()},o:d=>{V.o=d.o;render()},
g:d=>play(d.g),k:d=>{V.k=+d.k;render()},t:d=>{V.t=+d.t;render()},wq:()=>start(Array.from({length:10},()=>qWho()),{title:'Кому говорю?'}),vbs:d=>VB.step(d.id),vbw:()=>VB.weakGo(),vbf:()=>VB.fast(),vbo:d=>{const v=d.v||val('verb');if(d.v){V.tab='forms';V.v=v;V.vk='tab'}VB.one(v)},vbk:d=>{V.vk=d.k;render()},vbx:d=>{const q=run.qs[run.i];if(q.done)return;q[d.k]=+d.i;render()},vbc:()=>{const q=run.qs[run.i];if(q&&!q.done&&q.x!=null&&q.y!=null){const b=$('[data-a=vbc]');if(b)b.disabled=true;answer(VB.comp(q)===q.good)}},
ans:(d,b)=>{const q=run.qs[run.i];answer(q.o[+d.i]===q.good,b)},next,letter:d=>{const q=run.qs[run.i];if(q.done)return;q.got.push(+d.i);const s=q.got.map(i=>q.ls[i]).join('');render();if(q.got.length===q.ls.length)answer(s===bare(q.w.a))},
unletter:()=>{const q=run.qs[run.i];if(q.done)return;q.got.pop();render()},skip:()=>answer(false),
blearn:d=>lesson(d.u),bmore:d=>{V.bx=d.u;render()},bsort:d=>sortRun(unit(d.u),1,left(bookOf(d.u))),
again:()=>start(V.bad.map(byA).filter(Boolean).flatMap(w=>[qWord(w),qWord(w,1)]),{title:'Работа над ошибками',sc:V.sc}),
rmnew:()=>rmEnter(''),rmjoin:()=>rmEnter(val('rcode')),rmgo:d=>rmStart(d.m),rmagain:()=>rmStart(GM.cur.m,GM.cur.u),rmback:()=>{GM.end=0;render();scrollTo(0,0)},rminv:()=>{$('#inv')?.remove();if(GM.inv)rmPlay(GM.inv)},rmno:()=>$('#inv')?.remove(),rmcall:rmCall,rmsend:rmSend,rmcp:()=>copy(rmCallText(),$('[data-a=rmcp]')),chat:d=>chOpen(d.k),chx:()=>{V.ch=null;render();scrollTo(0,0)},chq:d=>chSend(d.t),chm:chMenu,chg:chGames,chn:()=>{Chat.mute(V.ch,1);shut();render();chEnd()},chu:()=>{Chat.mute(V.ch,0);shut();render();chEnd()},ptf:d=>{shut();V.ch=null;ptOpen(d.k,0)},jnin:jnIn,jnno:()=>{shut();jnClean()},jncp:()=>copy(GM.jn,$('[data-a=jncp]')),jnapk:jnApk,ins:insSheet,jnapp:()=>{location.href=`intent://g/${GM.jn}#Intent;scheme=kalyam;S.browser_fallback_url=${encodeURIComponent(HOME+'#g='+GM.jn+'&n')};end`},rmsum:rmSum,rmcopy:d=>copy(rmSumText(),$('[data-a=rmcopy]')),rmzero:rmZero,rmout:rmOut,
nick:()=>{S.nick=val('nick').trim();save();render()},say:d=>say(d.t),close:shut,
bakget:()=>{$('#bak').value=JSON.stringify(S);$('#bak').select()},
bakset:async()=>{let m='Прогресс загружен.';if(/^\s*kalyam-dev:/.test(val('bak'))){try{if(!await ST.enter(val('bak')))throw 0;delete draft.bak;$('#bak').value='';return ACT.stgo()}catch{return void($('#msg2').textContent='Код разработчика не подошёл. Скопируй его целиком.')}}try{const o=JSON.parse(val('bak'));if(!o.w||!Array.isArray(o.my))throw 0;merge(o);index();save();delete draft.bak;render()}catch{m='Не похоже на резервную копию.'}$('#msg2').textContent=m}
};
Object.assign(ACT,KR.act,ST.act,ML.act);
for(const e of[app,sheet])e.addEventListener('click',()=>{}); // без этого iPhone не замечает нажатий на слова и на фон
document.addEventListener('click',e=>{
  if(e.target===sheet)return shut();
  const b=e.target.closest('[data-a]');if(b)try{const x=ACT[b.dataset.a]?.(b.dataset,b);return x?.catch?.(z=>{toast('Кнопка не сработала. Попробуй ещё раз.');throw z})}catch(z){toast('Кнопка не сработала. Попробуй ещё раз.');throw z}
  const l=e.target.closest('.q [data-l]');if(!l)return;const n=+l.dataset.l,q=run?.qs?.[run.i];
  if(q?.tap&&!q.done){answer(n===q.l||!!q.w?.l?.includes(n),l);return}if(q?.show)return;if(!run||q?.done)card(BYL.get(n),n,l.textContent)});
document.addEventListener('change',e=>{const t=e.target;if(t.id==='verb'){V.v=t.value;render()}if(t.id==='runit')V.ru=t.value;if(t.id==='rtime'&&t.value){V.rt=t.value;if($('#gcal'))$('#gcal').href=gcal(t.value);sheet.querySelectorAll('[data-a=rt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t.value))}});
document.addEventListener('input',e=>{if(e.target.id==='cht'){(V.cd||={})[V.ch]=e.target.value;return chGrow(e.target)}if(e.target.id==='lq'){V.lq=e.target.value;$('#lres').innerHTML=lsnFound();return}if(e.target.id==='lsn'){const w=document.querySelector('.snt.o .sh')?.dataset.w;V.ld={...V.ld,[w]:e.target.value};return}if(e.target.dataset?.lf){V.lf[e.target.dataset.lf]=e.target.value;return}if(e.target.dataset?.ln){const L=lsnL();L.nw[+e.target.dataset.ln][e.target.dataset.k]=e.target.value;return lsnSave(L)}if(e.target.id==='fq'){V.fq=e.target.value;V.fn=0;return reFind()}if(e.target.dataset?.dn&&V.dn)V.dn.o[+e.target.dataset.dn][e.target.dataset.f]=e.target.value;if(['add','newru','bak','nick','dlg','rcode','rnick'].includes(e.target.id))draft[e.target.id]=e.target.value});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='cht'&&!e.shiftKey&&!e.isComposing&&matchMedia('(pointer:fine)').matches){e.preventDefault();return void chSend()}if(e.key==='Enter'&&e.target.id==='lhw')return void ACT.lha();if(e.key==='Enter'&&e.target.id==='fq')return e.target.blur();if(e.key==='Escape')sheet.hidden=true;if(/^[1-4]$/.test(e.key)&&run?.qs&&!/INPUT|TEXTAREA/.test(e.target.tagName))app.querySelectorAll('[data-a=ans]')[e.key-1]?.click()});
addEventListener('hashchange',()=>/^#g=/.test(location.hash)?jnOpen(location.hash.slice(3,9),/&n/.test(location.hash)):go(location.hash.slice(1)));

/* ---------- загрузка ---------- */
async function boot(old){
  try{
    const names=['quran','lemmas','units','verbs','story','photos','goals','more','book','talk','doodle'];let got=0;const fonts=Promise.all(['Hafs','Hafs09'].map(f=>document.fonts.load(`30px ${f}`,'ق'))).catch(()=>{});
    const load=async n=>{const r=await fetch(`data/${n}.json`);if(!r.ok)throw Error(n);const rd=r.body.getReader(),c=[];for(;;){const{done,value}=await rd.read();if(done)break;c.push(value);got+=value.length;$('#bar').value=Math.min(99,got/36000);$('#load').textContent=`Загружаю текст Корана… ${(got/1e6).toFixed(1).replace('.',',')} МБ`}return JSON.parse(await new Blob(c).text())};
    const[q,l,u,v,st,ph,gl,mo,bk,tk,dd]=await Promise.all(names.map(load));fetch('data/voice.json').then(r=>r.ok?r.json():{}).then(x=>{VO.init(x);if(V.lv||run?.story)render()}).catch(()=>{});await Promise.race([fonts,new Promise(r=>setTimeout(r,6000))]);LEM=l;UNITS=u;BOOK=bk;TALK=tk;DOO=dd;STORY=st;GOAL=gl;for(const x of mo.ph)FRAZ.set(x[0],x);for(const[k,x,y]of mo.pr)for(const[a,b]of[[x,y],[y,x]])PAIR.set(a,[...PAIR.get(a)||[],[k,b]]);PIC=Object.fromEntries(ph.map(x=>[x.a,x]));VERB=Object.fromEntries(v.map(x=>[x[0],x.slice(1)]));
    for(const s of q){s.f=s[5].flatMap(a=>a[1]);s[5].forEach((a,i)=>A.push({s:s[0],v:i+1,x:a[0],l:a[1],r:a[2],i:A.length}))}
    for(const a of A)for(const l of new Set(a.l))if(l>=0){if(!AT.has(l))AT.set(l,[]);AT.get(l).push(a.i)}
    LEM.forEach((l,i)=>{if(l[1]){if(!KIN.has(l[1]))KIN.set(l[1],[]);KIN.get(l[1]).push(i)}});
    q[33][3]='Саба';q[37][3]='Сад';for(const s of q)s[3]=s[3].trim(); // имена сур: опечатки списка поправлены на экране, файл Корана не меняется
    TOK=LEM.reduce((n,x)=>n+x[2],0);Q=q;index();calm();ckOld();if(!unit(S.unit))S.unit='1-1';
    Object.assign(V,old?.V);Object.assign(draft,old?.draft);if(location.hash)V.tab=location.hash.slice(1);V.tab=OLD[V.tab]||V.tab;if(!VIEW[V.tab])V.tab='lesson';
    if(old?.run){run=old.run;run.qs?.forEach(q=>{if(q.w)q.w=WORDS.find(w=>w.a===q.w.a)||q.w})}render();remTell();upAuto();connect();rmConnect();setTimeout(ST.tell,4000);$('#hm').innerHTML=ML.btn();ML.badge();setTimeout(ML.start,7000);if(/^#g=/.test(location.hash))jnOpen(location.hash.slice(3,9),/&n/.test(location.hash));
  }catch(e){$('#load')?$('#load').textContent='Не удалось загрузить данные. Обнови страницу.':console.error(e)}
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({V,draft,run:run?.qs&&!run.room||run?.story?JSON.parse(JSON.stringify(run)):null}));
hot?.ready?hot.ready(boot):boot(hot?.data);
}
