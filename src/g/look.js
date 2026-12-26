/* Игра «Оглянись»: реальные места, где цвет возвращают выученные слова. Аяты берутся из текста приложения и не меняются. */
window.Look={open(ctx){
const host=document.createElement('div'),root=host.attachShadow({mode:'open'});root.innerHTML=`<style>
:host{position:fixed;inset:0;z-index:60;overflow:auto;background:var(--bg);--bg:light-dark(#fff,#0b1a1d);--ink:light-dark(#0d2226,#eaf4f3);--mut:light-dark(#51676b,#9db5b6);--line:light-dark(#d3e0e0,#29444a);--tq:light-dark(#0b626a,#13767f);--mark:light-dark(#d3efed,#17494e);
--s1:light-dark(#1557c9,#86b4ff);--s2:light-dark(#c0341d,#ff9a7d);--s3:light-dark(#0f7a3a,#62d18c)}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:host{color:var(--ink);font:17px/1.45 'Golos Text',system-ui,sans-serif}
button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,[role=button]:focus-visible{outline:3px solid var(--tq);outline-offset:2px}
.ar{font-family:'Noto Naskh Arabic',serif;direction:rtl}
h1,h2{font-family:Forum,serif;font-weight:400;margin:0;text-wrap:balance}
[hidden]{display:none!important}
#out{min-height:44px;padding:0 16px;margin:0 0 18px;border:1px solid var(--line);border-radius:12px;background:none}
#home{max-width:560px;margin:0 auto;padding:max(28px,env(safe-area-inset-top)) 16px 40px}
#home h1{font-size:52px;line-height:1}#home>p{margin:10px 0 22px;color:var(--mut);max-width:34ch}
.pl{display:block;position:relative;width:100%;height:172px;margin:0 0 12px;padding:0;border:0;border-radius:18px;overflow:hidden;text-align:left;background:#22383c;color:#fff}
.pl i{position:absolute;inset:0;background-size:cover;background-position:center}
.pl i+i{transition:none}.pl:after{content:"";position:absolute;inset:0;background:linear-gradient(#0000 35%,#04161ad9)}
.pl span{position:absolute;z-index:1;left:18px;right:18px;bottom:14px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px}
.pl b{font:400 30px/1.05 Forum,serif}.pl small{display:block;font:400 14px/1.3 'Golos Text',sans-serif;margin-top:4px}
.pl .ar{font-size:24px;line-height:1.5}
#play{position:fixed;inset:0;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;background:#22383c}
#v{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none}#v:active{cursor:grabbing}
#top{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;gap:14px;padding:max(12px,env(safe-area-inset-top)) 16px 12px;pointer-events:none}
#top button{pointer-events:auto;width:44px;height:44px;border-radius:50%;border:0;background:var(--bg);display:grid;place-items:center}
#bar{flex:1;height:8px;border-radius:4px;background:#ffffff80;overflow:hidden}#bar i{display:block;height:100%;width:0;background:var(--tq);transition:width .4s}
#pan{position:absolute;left:0;right:0;bottom:0;margin:0 auto;max-width:560px;background:var(--bg);border-radius:22px 22px 0 0;padding:18px 18px max(18px,env(safe-area-inset-bottom))}
#pan .w{display:flex;align-items:center;justify-content:space-between;gap:14px}
#pan .w .ar{font-size:44px;font-weight:700;line-height:1.55}
#pan .w p{margin:0;font-size:20px}
#msg{margin:2px 0 12px;color:var(--mut);min-height:25px}#msg .ar{font-size:24px;color:var(--ink);line-height:1.4}
.btn{display:block;width:100%;min-height:54px;border:0;border-radius:14px;background:var(--tq);color:#fff;font-weight:600}
.alt{background:none;border:1px solid var(--line);color:var(--ink);font-weight:400}
.snd{width:52px;height:52px;flex:none;border-radius:50%;border:1px solid var(--line);background:none;display:grid;place-items:center}
.op{display:grid;gap:9px}.op button{min-height:58px;border:1px solid var(--line);border-radius:14px;background:none;font-size:29px;font-weight:700;line-height:1.5}
.op .ok{background:var(--mark);border-color:var(--tq)}.op .no{opacity:.4}
#ay{position:fixed;inset:0;overflow:auto;background:var(--bg)}
#ay>div{max-width:620px;min-height:100%;margin:0 auto;padding:max(26px,env(safe-area-inset-top)) 20px max(22px,env(safe-area-inset-bottom));display:flex;flex-direction:column}
#ay h2{font-size:30px;line-height:1.15}#ay h2 .ar{font-weight:700;font-size:34px;line-height:1.5}
.q{font-family:Hafs,serif;direction:rtl;font-size:clamp(32px,9vw,44px);line-height:2.1;margin:22px 0 6px}.q.q9{font-family:Hafs09,serif}
.q.lg{font-size:clamp(27px,7.4vw,36px)}.q span{cursor:pointer;border-radius:8px}.q .on{background:var(--mark)}
#ay small{color:var(--mut)}#ay p{margin:14px 0 0}#ay .btn{margin-top:auto}#ay .sp{height:22px;flex:none}
#end{display:flex;flex-wrap:wrap;gap:6px 18px;margin:8px 0 14px;direction:rtl}#end span{font-size:27px;font-weight:700;line-height:1.6}
.s1{color:var(--s1)}.s2{color:var(--s2)}.s3{color:var(--s3)}
#pan h2{font-size:32px;line-height:1.1}
@media(min-width:760px){#pan{bottom:18px;border-radius:22px}}
</style>
<main id="home"></main>
<div id="play" hidden><canvas id="v"></canvas><div id="top"><button id="x" aria-label="Выйти"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l12 12M15 3L3 15"/></svg></button><div id="bar"><i></i></div></div><section id="pan" aria-live="polite"></section></div>
<div id="ay" hidden><div></div></div>
`;document.body.append(host);document.body.style.overflow='hidden';
const $=q=>root.querySelector(q),h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),D=Math.PI/180;
const mix=a=>{a=[...a];for(let i=a.length;i--;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},wait=ms=>new Promise(r=>setTimeout(r,ms));
// слово учебника: перевод, «где?», «это …», подсказка о форме в аяте
const W={
 'بَحْر':['море','أَيْنَ الْبَحْرُ؟','هٰذَا بَحْرٌ','Здесь их два: одно море بَحْر, два моря بَحْرَيْنِ.'],
 'جَبَل':['гора','أَيْنَ الْجَبَلُ؟','هٰذَا جَبَلٌ','Здесь их много: جَبَل гора, جِبَال горы.'],
 'سَمَاء':['небо','أَيْنَ السَّمَاءُ؟','هٰذِهِ السَّمَاءُ'],
 'شَمْس':['солнце','أَيْنَ الشَّمْسُ؟','هٰذِهِ الشَّمْسُ'],
 'شَجَرَة':['дерево','أَيْنَ الشَّجَرَةُ؟','هٰذِهِ شَجَرَةٌ','Буква كَ в начале значит «как»: как дерево.'],
 'سَحَاب':['облака','أَيْنَ السَّحَابُ؟','هٰذَا سَحَابٌ'],
 'أَرْض':['земля','أَيْنَ الْأَرْضُ؟','هٰذِهِ الْأَرْضُ'],
 'حَدِيقَة':['сад','أَيْنَ الْحَدِيقَةُ؟','هٰذِهِ حَدِيقَةٌ','Здесь их много: حَدِيقَة сад, حَدَائِق сады.'],
 'طَرِيق':['дорога','أَيْنَ الطَّرِيقُ؟','هٰذَا طَرِيقٌ'],
 'بَاب':['дверь','أَيْنَ الْبَابُ؟','هٰذَا بَابٌ','Здесь их много: بَاب дверь, أَبْوَاب двери, врата.'],
 'سَرِير':['кровать','أَيْنَ السَّرِيرُ؟','هٰذَا سَرِيرٌ','Здесь их много: سَرِير ложе, سُرُر ложа.'],
 'مِصْبَاح':['лампа','أَيْنَ الْمِصْبَاحُ؟','هٰذَا مِصْبَاحٌ','Здесь их много: مِصْبَاح светильник, مَصَابِيح светильники.'],
 'سَقْف':['потолок','أَيْنَ السَّقْفُ؟','هٰذَا سَقْفٌ'],
 'نُور':['свет','أَيْنَ النُّورُ؟','هٰذَا نُورٌ']};
// место: слова в порядке каналов маски и куда смотреть [поворот, наклон]
const P=[
 {n:'sea',ru:'У моря',ar:'الْبَحْر',w:['شَمْس','سَحَاب','شَجَرَة','جَبَل','بَحْر','سَمَاء'],at:[[36,22],[-68,14],[-13,10],[116,6],[-160,-1],[-115,38]],ord:[4,3,5,0,2,1],go:-150,bg:'31% 47%'},
 {n:'garden',ru:'В саду',ar:'الْحَدِيقَة',w:['شَمْس','سَحَاب','طَرِيق','حَدِيقَة','شَجَرَة','أَرْض'],at:[[36,46],[88,33],[-8,-17],[-114,-14],[-31,7],[70,-26]],ord:[3,2,5,4,0,1],go:-40,bg:'44% 47%'},
 {n:'room',ru:'В комнате',ar:'الْغُرْفَة',w:['مِصْبَاح','بَاب','سَرِير','نُور','سَقْف'],at:[[-16,21],[-132,-4],[116,-22],[37,2],[-60,50]],ord:[1,2,0,4,3],go:0,bg:'62% 45%'}];
const PAIR=['سَقْف','مِصْبَاح']; // на потолке видны лампы, вместе не спрашиваем
const DAY=864e5,st=a=>ctx.st(a)>0,due=a=>st(a)&&ctx.st(a)<3&&ctx.due(a)<=Date.now(),vis=a=>!st(a)?0:due(a)?.3:1,col=a=>ctx.st(a);

/* звук */
const canSay=ctx.can,say=ctx.say;
const snd=t=>canSay()?`<button class="snd" data-say="${h(t)}" aria-label="Прослушать"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5v5h3.5L11 17V5L6.500 8.500zM14.500 8a4 4 0 010 6M17 5.500a8 8 0 010 11"/></svg></button>`:'';

/* панорама: цвет есть только у выученного */
const cv=$('#v');let gl,pr,un={},T=[],mask=[],yaw=0,pit=0,goal=null,k=[0,0,0,0,0,0],kt=[0,0,0,0,0,0],foc=-1,fo=0,pl=null,on=false,vy=0,drag=null,free=null,padB=0;
const FS=`precision highp float;uniform sampler2D t,a,b;uniform vec2 c;uniform float f,y,p,g0,fo;uniform vec3 ka,kb,fa,fb;
void main(){vec2 q=(gl_FragCoord.xy-c)/f;float cp=cos(p),sp=sin(p),y2=q.y*cp+sp,z=cp-q.y*sp;vec2 u=vec2((atan(q.x,z)+y)/6.2831853+.5,.5-atan(y2,length(vec2(q.x,z)))/3.14159265);
vec3 r=texture2D(t,u).rgb,ma=texture2D(a,u).rgb,mb=texture2D(b,u).rgb;float s=min(1.,dot(ma,vec3(1.))+dot(mb,vec3(1.))),v=clamp(dot(ma,ka)+dot(mb,kb)+(1.-s)*g0,0.,1.),m=clamp(dot(ma,fa)+dot(mb,fb),0.,1.);
float l=dot(r,vec3(.3,.59,.11));vec3 gr=mix(vec3(.2,.27,.29),vec3(.84,.88,.88),l);vec3 o=mix(gr,r,v);o=mix(o,mix(o*.42,mix(r,vec3(1.),.06),m),fo);gl_FragColor=vec4(o,1.);}`;
function glInit(){if(gl)return true;gl=cv.getContext('webgl',{antialias:false});if(!gl)return false;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)};
 pr=gl.createProgram();sh(gl.VERTEX_SHADER,'attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}');sh(gl.FRAGMENT_SHADER,FS);gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'v');gl.vertexAttribPointer(gl.getAttribLocation(pr,'v'),2,gl.FLOAT,false,0,0);
 for(const n of['t','a','b','c','f','y','p','g0','fo','ka','kb','fa','fb'])un[n]=gl.getUniformLocation(pr,n);['t','a','b'].forEach((n,i)=>{gl.uniform1i(un[n],i);T[i]=gl.createTexture()});return true}
const pic=async u=>{const r=await fetch(u);if(!r.ok)throw Error(u);const b=await r.blob();if(window.createImageBitmap)try{return await createImageBitmap(b)}catch{}return new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(b)})};
async function load(p){const M=gl.getParameter(gl.MAX_TEXTURE_SIZE),I=await Promise.all([`g/r/${p.n}.jpg`,`g/r/${p.n}-1.png`,`g/r/${p.n}-2.png`].map(pic));
 I.forEach((im,i)=>{let s=im;if(im.width>M){s=document.createElement('canvas');s.width=2048;s.height=1024;s.getContext('2d').drawImage(im,0,0,2048,1024)}gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,s);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)});
 mask=I.slice(1).map(im=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,1024,512);return x.getImageData(0,0,1024,512).data})}
const F=()=>Math.min(innerWidth,innerHeight)/2/Math.tan(33*D),C=()=>[innerWidth/2,(innerHeight-padB)/2+(padB?14:0)];
const ray=(x,y)=>{const f=F(),[a,b]=C(),X=(x-a)/f,Y=(b-y)/f,cp=Math.cos(pit),sp=Math.sin(pit),z=cp-Y*sp;return[Math.atan2(X,z)+yaw,Math.atan2(Y*cp+sp,Math.hypot(X,z))]};
const cls=(lo,la)=>{const x=((Math.round((lo/(2*Math.PI)+.5)*1024)%1024)+1024)%1024,y=Math.max(0,Math.min(511,Math.round((.5-la/Math.PI)*512))),i=(y*1024+x)*4;for(let c=0;c<6;c++)if(mask[c/3|0][i+c%3]>127)return c;return-1};
const near=(lo,la,c)=>{for(let r=0;r<=(c==0?7:4);r+=1)for(let a=0;a<360;a+=30)if(cls(lo+Math.cos(a*D)*r*D/Math.max(.3,Math.cos(la)),la+Math.sin(a*D)*r*D)==c)return true;return false};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const look=i=>{const[y,p]=pl.at[i],d=((y*D-yaw)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;goal=[yaw+d,p*D];vy=0};
const setFoc=i=>{foc=i};let pt=0;
function frame(t){if(!on)return;requestAnimationFrame(frame);const dt=Math.min(.05,(t-pt)/1000);pt=t;
 if(goal){const e=still?1:1-Math.exp(-dt*3.4);yaw+=(goal[0]-yaw)*e;pit+=(goal[1]-pit)*e;if(Math.abs(goal[0]-yaw)+Math.abs(goal[1]-pit)<.002)goal=null}else if(!drag){yaw-=vy;vy*=.92;if(free&&!still)yaw+=dt*.09}
 for(let i=0;i<6;i++)k[i]+=(kt[i]-k[i])*Math.min(1,dt*2.2);fo+=((foc>=0?1:0)-fo)*Math.min(1,dt*5);if(foc>=0)frame.f=foc;
 const d=Math.min(2,devicePixelRatio||1),w=innerWidth*d|0,H=innerHeight*d|0;if(cv.width!=w||cv.height!=H){cv.width=w;cv.height=H;gl.viewport(0,0,w,H)}
 const[a,b]=C(),v=[0,0,0,0,0,0];if(frame.f>=0)v[frame.f]=1;const n=pl.w.length,g0=kt.slice(0,n).reduce((s,_,i)=>s+k[i],0)/n;
 gl.uniform2f(un.c,a*d,(innerHeight-b)*d);gl.uniform1f(un.f,F()*d);gl.uniform1f(un.y,yaw);gl.uniform1f(un.p,pit);gl.uniform1f(un.g0,g0*g0);gl.uniform1f(un.fo,fo);gl.uniform3f(un.ka,k[0],k[1],k[2]);gl.uniform3f(un.kb,k[3],k[4],k[5]);gl.uniform3f(un.fa,v[0],v[1],v[2]);gl.uniform3f(un.fb,v[3],v[4],v[5]);gl.drawArrays(gl.TRIANGLES,0,3)}
let tap=null,dn=null;
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];dn=[e.clientX,e.clientY,Date.now()];vy=0;try{cv.setPointerCapture(e.pointerId)}catch{}};
cv.onpointermove=e=>{if(!drag)return;const f=F();if(Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>8)goal=null;if(goal)return;vy=(e.clientX-drag[0])/f;yaw-=vy;pit=Math.max(-1.2,Math.min(1.2,pit+(e.clientY-drag[1])/f));drag=[e.clientX,e.clientY]};
cv.onpointerup=e=>{if(!drag)return;drag=null;if(Math.hypot(e.clientX-dn[0],e.clientY-dn[1])<9&&Date.now()-dn[2]<600){vy=0;tap?.(...ray(e.clientX,e.clientY))}};cv.onpointercancel=()=>{drag=null};
const kd=e=>{if(!on||$('#play').hidden)return;const m={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.15],ArrowDown:[0,-.15]}[e.key];if(m){goal=[(goal?.[0]??yaw)+m[0],Math.max(-1.2,Math.min(1.2,(goal?.[1]??pit)+m[1]))]}else if(e.key=='Enter'&&!root.activeElement)tap?.(yaw,pit)};addEventListener('keydown',kd);

/* урок: увидел, нашёл, прочитал, нашёл в аяте */
// слово: [сура, аят]
const AY={'بَحْر':[55,19],'جَبَل':[88,19],'سَمَاء':[88,18],'شَمْس':[91,1],'شَجَرَة':[14,24],'سَحَاب':[13,12],'أَرْض':[88,20],'حَدِيقَة':[78,32],'طَرِيق':[20,77],'بَاب':[38,50],'سَرِير':[88,13],'مِصْبَاح':[67,5],'سَقْف':[52,5],'نُور':[71,16]};
let Q=[],done=0,miss=new Set(),runId=0,cur=null;
const rs=()=>{padB=$('#pan').offsetHeight},pan=html=>{$('#pan').innerHTML=html;padB=$('#pan').offsetHeight};addEventListener('resize',rs);
const bar=()=>{$('#bar i').style.width=100*done/(done+Q.length||1)+'%'};
function plan(p){const nw=p.ord.map(i=>p.w[i]).filter(a=>!st(a)),old=p.w.filter(a=>st(a)),o=[];
 for(let i=0;i<nw.length;i+=2){const g=nw.slice(i,i+2);g.forEach(a=>o.push(['meet',a]));mix(g).forEach(a=>o.push(['find',a]))}
 mix(old).forEach(a=>o.push(['find',a]));let r=mix(p.w);if(o.length&&r[0]==o[o.length-1][1])r.push(r.shift());r.forEach(a=>o.push(['read',a]));
 mix(p.w).slice(0,2).forEach(a=>o.push(['ayah',a]));return o}
async function start(p){const id=++runId;pl=p;$('#home').hidden=true;$('#play').hidden=false;pan('<p id="msg">Загружаю фото…</p>');
 try{if(!glInit())throw 0;await load(p)}catch{if(id==runId)pan('<h2>Не открылось</h2><p id="msg">Проверь интернет и попробуй ещё раз.</p><button class="btn" data-a="home">На главную</button>');return}
 if(id!=runId)return;kt=p.w.map(vis);while(kt.length<6)kt.push(0);k=[...kt];yaw=p.go*D;pit=0;goal=null;free=null;foc=-1;fo=0;frame.f=-1;miss=new Set();done=0;Q=plan(p);if(!on){on=true;requestAnimationFrame(t=>{pt=t;frame(t)})}next()}
function next(){tap=null;$('#ay').hidden=true;bar();const s=Q[0];if(!s)return finish();cur=s;({meet,find,read,ayah})[s[0]](s[1],pl.w.indexOf(s[1]))}
const step=()=>{Q.shift();done++;next()};
const again=(t,a)=>{miss.add(a);if(!Q.slice(1).some(q=>q[0]==t&&q[1]==a)){let i=Math.min(3,Q.length);const y=Q.findIndex(q=>q[0]=='ayah');if(y>0)i=Math.min(i,y);Q.splice(i,0,[t,a])}};
function meet(a,i){look(i);setFoc(i);say(a);pan(`<div class="w"><p>${W[a][0]}</p><span class="ar" lang="ar">${a}</span>${snd(a)}</div><p id="msg"></p><button class="btn" data-a="step">Дальше</button>`)}
function find(a,i){setFoc(-1);let bad=0,end=false;say(W[a][1]);pan(`<div class="w"><span class="ar" lang="ar">${W[a][1]}</span>${snd(W[a][1])}</div><p id="msg">Оглянись и нажми на фото.</p><button class="btn alt" data-a="hint">Подсказать</button>`);
 const show=()=>{look(i);setFoc(i);$('#msg').innerHTML=`Вот оно: ${W[a][0]}. Нажми.`};
 find.hint=()=>{if(!end){again('find',a);show()}};
 tap=async(lo,la)=>{if(end)return;if(near(lo,la,i)){end=true;setFoc(-1);kt[i]=1;look(i);say(W[a][2]);$('#msg').innerHTML=`<span class="ar" lang="ar">${W[a][2]}</span> ${W[a][0]}`;$('#pan .btn').outerHTML='<button class="btn" data-a="step">Дальше</button>';padB=$('#pan').offsetHeight;return}
  const c=cls(lo,la),o=pl.w[c];again('find',a);if(o){say(W[o][2]);$('#msg').innerHTML=`<span class="ar" lang="ar">${W[o][2]}</span> ${W[o][0]}. Ищи дальше.`}else $('#msg').textContent='Здесь другого слова нет. Поверни фото.';if(++bad>1){await wait(1300);if(!end&&cur[1]==a)show()}}}
function read(a,i){look(i);setFoc(i);const o=mix([a,...mix(pl.w.filter(x=>x!=a&&!(PAIR.includes(x)&&PAIR.includes(a)))).slice(0,2)]);pan(`<p id="msg">Что это?</p><div class="op">${o.map(x=>`<button class="ar" lang="ar" data-o="${x}">${x}</button>`).join('')}</div>`);
 read.pick=async b=>{if(b.disabled)return;const x=b.dataset.o;if(x==a){read.pick=null;b.className='ar ok';say(a);$('#msg').textContent='Верно, '+W[a][0]+'.';await wait(950);if(cur[0]=='read'&&cur[1]==a&&!$('#play').hidden)step()}else{b.disabled=true;b.className='ar no';again('read',a);$('#msg').textContent=`Это ${W[x][0]}. Попробуй ещё.`}}}
// аят показываем как в источнике: делим только по пробелам, ничего не меняем и не двигаем
function ayah(a){const y=ctx.ayah(...AY[a],a),tk=y.x.split(' ');setFoc(-1);$('#ay').hidden=false;$('#ay').scrollTop=0;let bad=0;
 $('#ay>div').innerHTML=`<h2>Найди в аяте слово <span class="ar" lang="ar">${a}</span> ${W[a][0]}</h2><div class="q${y.x.includes('\u065c')?' q9':''}${tk.length>9?' lg':''}" lang="ar">${tk.map((t,i)=>`<span role="button" tabindex="0" data-i="${i}">${h(t)}</span>`).join(' ')}</div><small>${h(y.c)}</small><p id="am" aria-live="polite"></p><div class="sp"></div>`;
 ayah.pick=i=>{const ok=y.i.includes(i);if(!ok&&++bad<2){$('#am').textContent='Это другое слово. Посмотри ещё.';return}ayah.pick=null;y.i.forEach(j=>$(`#ay [data-i="${j}"]`).classList.add('on'));if(!ok)miss.add(a);
  $('#am').innerHTML=`${ok?'':'Вот оно. '}${h(W[a][3]||'')}`;$('#am').insertAdjacentHTML('afterend',`<p>${h(y.t)}<br><small>Перевод смыслов: Э. Кулиев</small></p><div class="sp"></div><button class="btn" data-a="step">Дальше</button>`)}}
function finish(){for(const a of pl.w)ctx.grade(a,!miss.has(a));
 kt=kt.map((_,i)=>i<pl.w.length?1:0);setFoc(-1);goal=[yaw,.08];free=true;const dd=Math.max(1,Math.round(Math.min(...pl.w.map(a=>(ctx.due(a)-Date.now())/DAY)))),back=dd<=1?'Завтра':dd<5?`Через ${dd} дня`:`Через ${dd} дней`,nx=P.find(p=>p!=pl&&p.w.some(a=>!st(a)))||P.find(p=>p!=pl&&p.w.some(due));
 pan(`<h2>Цвет вернулся</h2><div id="end">${pl.w.map(a=>`<span class="ar s${col(a)}" lang="ar">${a}</span>`).join('')}</div><p id="msg">${miss.size?'Красные слова повтори завтра.':`${back} слова побледнеют. Вернись и верни им цвет.`}</p>${nx?`<button class="btn" data-p="${P.indexOf(nx)}">Дальше: ${nx.ru.toLowerCase()}</button><div style="height:8px"></div>`:''}<button class="btn alt" data-a="home">На главную</button>`);$('#bar i').style.width='100%'}
function home(){runId++;on=false;tap=null;$('#play').hidden=true;$('#ay').hidden=true;$('#home').hidden=false;
 $('#home').innerHTML=`<button id="out">Выйти</button><h1>Оглянись</h1><p>Мир потерял цвет. Каждое выученное слово возвращает его.</p>${P.map((p,i)=>{const n=p.w.filter(st).length,d=p.w.filter(due).length,f=p.w.reduce((s,a)=>s+vis(a),0)/p.w.length;return`<button class="pl" data-p="${i}"><i style="background-image:url(g/r/${p.n}-c.jpg);filter:grayscale(${(1-f).toFixed(2)}) brightness(${(.78+.22*f).toFixed(2)})"></i><span><span style="position:static;display:block"><b>${p.ru}</b><small>${d?`Побледнели: ${d}`:n==p.w.length?'Все слова в цвете':`Слов: ${n} из ${p.w.length}`}</small></span><em class="ar" lang="ar" style="font-style:normal">${p.ar}</em></span></button>`}).join('')}`}
root.addEventListener('click',e=>{const b=e.target.closest('#out,[data-say],[data-a],[data-p],[data-o],[data-i],#x');if(!b)return;if(b.id=='x')return home();if(b.id=='out')return quit();if(b.dataset.say)return say(b.dataset.say);if(b.dataset.p)return start(P[b.dataset.p]);if(b.dataset.o)return read.pick?.(b);if(b.dataset.i)return ayah.pick?.(+b.dataset.i);({home,step,hint:()=>find.hint?.()})[b.dataset.a]?.()});
root.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.dataset?.i)ayah.pick?.(+e.target.dataset.i)});
function quit(){runId++;on=false;removeEventListener('resize',rs);removeEventListener('keydown',kd);gl?.getExtension('WEBGL_lose_context')?.loseContext();host.remove();document.body.style.overflow='';ctx.quit()}
home();
window.__o={P,W,get q(){return Q},get cur(){return cur},get pl(){return pl},settled:()=>!goal,look,root};
}};
