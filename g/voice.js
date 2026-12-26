/* Игра «Не верь голосу»: восемь тёмных комнат, ошибка не отбрасывает назад. Аятов здесь нет намеренно. */
window.Voice={async open(ctx){
const host=document.createElement('div'),root=host.attachShadow({mode:'open'});root.innerHTML=`<style>
:host{color-scheme:dark;position:fixed;inset:0;z-index:60;overflow:hidden;--ink:#eef4f4;--dim:#a9b9bb;--tq:#2fb3bb;--bad:#e0604f}
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
:host{background:#030607;color:var(--ink);font:16px/1.4 'Golos Text',system-ui,sans-serif;user-select:none;-webkit-user-select:none}
#v{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:grab}
#v:active{cursor:grabbing}
#dark{position:fixed;inset:0;background:#030607;transition:opacity .55s;pointer-events:none;display:grid;place-items:center}
#dark b{font:700 clamp(120px,38vw,240px)/1 'Noto Naskh Arabic',serif;color:var(--tq)}
#hud{position:fixed;inset:0;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;padding:max(16px,env(safe-area-inset-top)) 18px max(18px,env(safe-area-inset-bottom));transition:opacity .3s}
#top{display:flex;align-items:center;gap:14px}
#n{font:700 34px/1 'Noto Naskh Arabic',serif;min-width:26px;text-align:center}
#bar{flex:1;height:3px;background:#ffffff26;border-radius:2px;overflow:hidden}
#bar i{display:block;height:100%;background:var(--ink);transform-origin:left}
#bar.low i{background:var(--bad)}
#top button{pointer-events:auto;background:none;border:0;color:var(--dim);font:inherit;font-size:14px;min-height:44px;padding:0 4px;cursor:pointer}
#bot{max-width:520px;width:100%;margin:0 auto;text-align:center}
#p{direction:rtl;font:700 clamp(32px,9vw,46px)/1.75 'Noto Naskh Arabic',serif;text-shadow:0 2px 18px #000,0 0 4px #000;margin:0 0 14px}
#p span{pointer-events:auto;cursor:pointer;border-bottom:1px dotted #ffffff55;position:relative;display:inline-block;line-height:1.5}
#p em{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);font:600 15px/1.3 'Golos Text',sans-serif;background:#0b1517ee;padding:5px 10px;border-radius:8px;white-space:nowrap;direction:ltr;text-shadow:none}
.go{display:flex;gap:10px}
.go button,.act{pointer-events:auto;flex:1;min-height:60px;border-radius:14px;border:1px solid #ffffff3d;background:#081113cc;color:var(--ink);font:600 18px/1.2 'Golos Text',sans-serif;cursor:pointer}
.go small{display:block;font-weight:400;font-size:13px;color:var(--dim);margin-top:3px}
.go button:active,.act:active{transform:scale(.97)}
button:focus-visible,#p span:focus-visible{outline:2px solid var(--tq);outline-offset:3px}
#s{position:fixed;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:28px 24px max(30px,env(safe-area-inset-bottom));background:linear-gradient(#03060700 10%,#030607d9 62%,#030607)}
#s>div{max-width:460px;width:100%;margin:0 auto}
#s h1{font:400 clamp(44px,13vw,68px)/1 Forum,serif;margin:0 0 14px;text-wrap:balance}
#s p{margin:0 0 12px;color:#d3dedf;font-size:17px;text-wrap:pretty}
#s .ar{direction:rtl;font:700 32px/1.7 'Noto Naskh Arabic',serif;color:var(--ink);text-align:left;margin:0}
#s .alt{background:none!important;color:var(--ink)!important;border:1px solid #ffffff3d!important}#s .act{width:100%;margin-top:12px;background:var(--tq);color:#03181a;border:0}
#s{z-index:2}[hidden]{display:none!important}
@media(prefers-reduced-motion:reduce){#dark{transition:none}}
</style>
<canvas id="v"></canvas>
<div id="hud" style="opacity:0"><div id="top"><span id="n">٠</span><div id="bar"><i></i></div><button id="mute">Звук</button><button id="q">Выйти</button></div>
<div id="bot"><p id="p" lang="ar"></p><div class="go"><button id="back">Назад<small>голос врёт</small></button><button id="fwd">Вперёд<small>голос говорит правду</small></button></div></div></div>
<div id="dark"><b></b></div>
<div id="s"><div></div></div>
`;document.body.append(host);document.body.style.overflow='hidden';
try{await ctx.libs()}catch{root.querySelector('#s').innerHTML='<div><h1>Не открылось</h1><p>Проверь интернет и попробуй ещё раз.</p><button class="act">Выйти</button></div>';root.querySelector('.act').onclick=()=>{host.remove();document.body.style.overflow='';ctx.quit()};return}
const THREE=window.THREE,BOOK={book:'كِتَاب',ball:'كُرَة',apple:'تُفَّاح',bag:'حَقِيبَة',lantern:'مِصْبَاح',watch:'سَاعَة',ship:'سَفِينَة'};
const $=q=>root.querySelector(q),R=a=>a[Math.random()*a.length|0],D=Math.PI/180,AR=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const mix=a=>{a=[...a];for(let i=a.length;i--;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// слово: одно, два, три, перевод (1,2,3), женский род, размер в метрах
const W={
 book:['كِتَابٌ','كِتَابَانِ','ثَلَاثَةُ كُتُبٍ',['книга','две книги','три книги'],0,.5],
 ball:['كُرَةٌ','كُرَتَانِ','ثَلَاثُ كُرَاتٍ',['мяч','два мяча','три мяча'],1,.34],
 apple:['تُفَّاحَةٌ','تُفَّاحَتَانِ','ثَلَاثُ تُفَّاحَاتٍ',['яблоко','два яблока','три яблока'],1,.3],
 bag:['حَقِيبَةٌ','حَقِيبَتَانِ','ثَلَاثُ حَقَائِبَ',['сумка','две сумки','три сумки'],1,.72],
 lantern:['مِصْبَاحٌ','مِصْبَاحَانِ','ثَلَاثَةُ مَصَابِيحَ',['лампа','две лампы','три лампы'],0,.62],
 watch:['سَاعَةٌ','سَاعَتَانِ','ثَلَاثُ سَاعَاتٍ',['часы','двое часов','трое часов'],1,.42],
 ship:['سَفِينَةٌ','سَفِينَتَانِ','ثَلَاثُ سُفُنٍ',['корабль','два корабля','три корабля'],1,.85]};
// место: свободные точки пола [угол, расстояние], чего там нельзя упоминать, куда смотришь, входя
const P=[
 {n:'old_apartments_walkway',no:[],y:80,at:[[80,2.4],[125,1.5],[175,1.5],[225,2],[270,2.3],[330,1.5],[25,1.5]]},
 {n:'stone_alley_02',no:['lantern'],y:180,at:[[0,2],[-14,3.2],[12,4],[180,2],[168,3.2],[193,4.2],[-30,1.3]]},
 {n:'river_walk_2',no:['lantern'],y:60,at:[[70,2.6],[45,1.7],[110,1.7],[150,1.6],[270,2],[300,2.4],[0,1.6]]},
 {n:'amphitheatre_zanzibar_fort',no:['lantern'],y:20,at:[[20,2.4],[60,2.2],[100,2],[145,1.6],[270,2],[315,2.2],[215,1.4]]},
 {n:'peppermint_powerplant',no:['lantern','watch'],y:270,at:[[285,2],[325,1.9],[245,1.6],[180,1.5],[135,2],[118,1.6],[20,1.3]]},
 {n:'leadenhall_market',no:['bag'],y:0,at:[[0,2.4],[50,2],[95,1.7],[140,2.3],[185,2.8],[235,2],[300,2.1]]}];
const S={weak:{},mute:!!ctx.mute};

/* сцена */
const cv=$('#v'),T=THREE,rn=new T.WebGLRenderer({canvas:cv,antialias:true});rn.setPixelRatio(Math.min(2,devicePixelRatio));rn.outputEncoding=T.sRGBEncoding;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(72,1,.05,60);cam.rotation.order='YXZ';sc.add(cam);
const U={t:{value:null},dir:{value:new T.Vector3()},lit:{value:0},amb:{value:.05}};
const sky=new T.Mesh(new T.SphereGeometry(30,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:U,
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform sampler2D t;uniform vec3 dir;uniform float lit,amb;void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.x,-n.z)/6.2831853+.5,asin(clamp(n.y,-1.,1.))/3.14159265+.5);
 vec3 c=texture2D(t,u).rgb;c*=c;float k=smoothstep(.885,.99,dot(n,dir));k=k*k*.74+.02*smoothstep(.6,.95,dot(n,dir));gl_FragColor=vec4(sqrt(c*(vec3(.62,.82,1.)*amb+vec3(1.,.95,.86)*k*lit)),1.);}`}));sc.add(sky);
const torch=new T.SpotLight(0xfff1dc,0,14,26*D,.75,1.1);cam.add(torch,torch.target);torch.target.position.set(0,0,-1);const amb=new T.HemisphereLight(0x9fc4e0,0x3a3a38,.05);sc.add(amb);
const things=new T.Group();sc.add(things);
const blob=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.5,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false})})();
const ONE={book:/book01$/,ball:/_inflated$/,bag:/_01_/}; // в файле несколько предметов, нужен один
const tex={},mod={},img=n=>tex[n]||=new Promise((ok,no)=>new T.TextureLoader().load(`g/r/${n}.jpg`,t=>{t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.wrapS=T.RepeatWrapping;ok(t)},0,no));
const model=n=>mod[n]||=fetch(`m/${n}.glb`).then(r=>{if(!r.ok)throw Error(n);return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>{const c=window.createImageBitmap;window.createImageBitmap=undefined;try{new T.GLTFLoader().parse(b,'',g=>{
  const o=g.scene,keep=ONE[n];if(keep)[...o.children].forEach(c=>{if(!keep.test(c.name))o.remove(c)});if(n=='book')o.rotation.z=Math.PI/2;o.updateMatrixWorld(true);const bx=new T.Box3().setFromObject(o),s=bx.getSize(new T.Vector3()),c=bx.getCenter(new T.Vector3()),k=W[n][5]/Math.max(s.x,s.y,s.z),w=new T.Group();
  o.position.set(-c.x*k,-bx.min.y*k,-c.z*k);o.scale.multiplyScalar(k);o.traverse(m=>{if(m.isMesh)for(const q of [].concat(m.material)){q.metalness=Math.min(q.metalness,.25);q.roughness=Math.max(q.roughness,.45)}});w.add(o);
  const sh=new T.Mesh(new T.PlaneGeometry(Math.max(.2,s.x*k*1.9),Math.max(.2,s.z*k*1.9)),blob);sh.rotation.x=-Math.PI/2;sh.position.y=.004;w.add(sh);ok(w)},no)}finally{window.createImageBitmap=c}}));
const FLOOR=-1.5;let yaw=0,pit=-.25,vy=0,drag=null,fov=72,push=0;
const size=()=>{const w=innerWidth,h=innerHeight;rn.setSize(w,h,false);cam.aspect=w/h;fov=h>w?78:62;cam.updateProjectionMatrix()};addEventListener('resize',size);size();
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];vy=0;try{cv.setPointerCapture(e.pointerId)}catch{}};
cv.onpointermove=e=>{if(!drag)return;const k=.0052;vy=(e.clientX-drag[0])*k;yaw-=vy;pit=Math.max(-1.25,Math.min(.7,pit+(e.clientY-drag[1])*k*.8));drag=[e.clientX,e.clientY]};
cv.onpointerup=cv.onpointercancel=()=>{drag=null};
const key={},kd=e=>{key[e.key]=e.type=='keydown'?1:0};addEventListener('keydown',kd);addEventListener('keyup',kd);
function quit(){live=on=false;removeEventListener('resize',size);removeEventListener('keydown',kd);removeEventListener('keyup',kd);try{ac?.close()}catch{}rn.dispose();rn.forceContextLoss();host.remove();document.body.style.overflow='';ctx.quit()}

/* звук: шаги, гул, стук сердца */
let ac,hum;const audio=()=>{if(ac||S.mute)return;try{ac=new(window.AudioContext||webkitAudioContext)();const b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l+=(Math.random()*2-1-l)*.02;d[i]=l*3}const s=ac.createBufferSource();s.buffer=b;s.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=220;hum=ac.createGain();hum.gain.value=.25;s.connect(f).connect(hum).connect(ac.destination);s.start()}catch{ac=null}};
const thud=(f,t,g,dl=0)=>{if(!ac||S.mute)return;const a=ac.currentTime+dl,o=ac.createOscillator(),v=ac.createGain();o.frequency.setValueAtTime(f,a);o.frequency.exponentialRampToValueAtTime(f*.45,a+t);v.gain.setValueAtTime(g,a);v.gain.exponentialRampToValueAtTime(.001,a+t);o.connect(v).connect(ac.destination);o.start(a);o.stop(a+t)};
const steps=()=>{for(let i=0;i<4;i++)thud(95+Math.random()*20,.13,.35,i*.24)};
const say=t=>{if(!S.mute)ctx.say(t)};

/* правила: что стоит в комнате и что говорит голос */
const weakFirst=a=>mix(a).sort((x,y)=>(S.weak[y]||0)-(S.weak[x]||0));
function make(lv,pl){
 const pool=weakFirst(Object.keys(W).filter(k=>!pl.no.includes(k))),[a,b,c]=lv<2?pool:[pool[0],...mix(pool.slice(1))],t=Math.random()<.5,put={},one=k=>[W[k][0],W[k][3][0]],not=k=>[W[k][4]?'لَيْسَتْ':'لَيْسَ','нет'],HERE=['هُنَا','здесь'];let say;
 const kind=lv<2?0:lv==2?1:lv==3?2:lv==4?3:lv==5?4:R([1,2,3,4,5]);
 if(kind==0){put[t?a:b]=1;say=[HERE,one(a)]}
 if(kind==1){put[a]=1;put[t?b:c]=1;say=[HERE,one(a),['وَ'+W[b][0],'и '+W[b][3][0]]]}
 if(kind==2){const n=R([1,2]),m=t?n:3-n;put[a]=m;put[c]=1;say=[HERE,[W[a][n-1],W[a][3][n-1]]]}
 if(kind==3){if(!t)put[a]=1;put[b]=1;put[c]=1;say=[not(a),HERE,one(a)]}
 if(kind==4){put[a]=t?3:2;put[b]=1;say=[HERE,[W[a][2],W[a][3][2]]]}
 if(kind==5){const l=Math.random()<.5;put[a]=t||l?2:1;if(!t&&l)put[b]=1;put[c]=1;say=[HERE,[W[a][1],W[a][3][1]],['وَ'+not(b)[0],'и нет'],HERE,one(b)]}
 return{t,put,say,a,b}}
const ru=q=>{const w=q.say.map(x=>x[1]).join(' ').replace('нет здесь','здесь нет:').replace('и нет здесь','и нет:').replace('и здесь нет:','и нет:');return w[0].toUpperCase()+w.slice(1)};
const was=q=>Object.entries(q.put).map(([k,n])=>W[k][3][n-1]).join(', ');

/* ход игры */
let q,lv=0,good=0,left=1,on=false,live=true,last=-1,t0=0,beat=0,busy=false,LIGHT=75;
const dark=(o,txt='')=>{$('#dark').style.opacity=o;$('#dark b').textContent=txt};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function room(){
 busy=true;on=false;$('#hud').style.opacity=0;dark(1,AR(lv+1));const t=Date.now();
 let i;do i=Math.random()*P.length|0;while(i==last);last=i;const pl=P[i];q=make(lv,pl);
 const list=Object.entries(q.put).flatMap(([k,n])=>Array(n).fill(k));let ms;
 try{[U.t.value,...ms]=await Promise.all([img(pl.n),...list.map(model)])}catch{return card('Не загрузилось','<p>Проверь интернет и попробуй ещё раз.</p>','Ещё раз',start)}
 things.clear();const at=mix(pl.at);ms.forEach((m,j)=>{const o=m.clone(),[y,r]=at[j];o.position.set(Math.sin(y*D)*r,FLOOR,-Math.cos(y*D)*r);o.rotation.y=list[j]=='watch'?-y*D+(Math.random()-.5)*.9:Math.random()*6.3;things.add(o)});
 yaw=-pl.y*D;pit=-.18;vy=0;push=0;left=1;U.amb.value=.022;amb.intensity=.14;
 $('#n').textContent=AR(lv+1);$('#p').innerHTML=q.say.map((x,j)=>`<span role="button" tabindex="0" data-j="${j}">${x[0]}</span>`).join(' ');
 await wait(Math.max(0,1100-(Date.now()-t)));if(!live)return;dark(0);$('#hud').style.opacity=1;say(q.say.map(x=>x[0]).join(' '));on=true;busy=false;
 for(const p of P)img(p.n).catch(()=>{})}
async function pick(fwd){
 if(!on||busy)return;on=false;busy=true;const ok=fwd==q.t;steps();push=fwd?1:-1;$('#hud').style.opacity=0;ctx.grade(BOOK[q.a],ok);await wait(450);dark(1);await wait(560);if(!live)return;
 if(ok){good++;return on8()}
 S.weak[q.a]=(S.weak[q.a]||0)+2;tell(q.t?'Голос говорил правду':'Голос соврал')}
const on8=()=>++lv>=8?win():room();
function tell(why){on=false;busy=true;dark(1);$('#hud').style.opacity=0;card(why,`<p class="ar" lang="ar">${q.say.map(x=>x[0]).join(' ')}</p><p>${ru(q)}.</p><p>${q.t?'Так и было.':`А было: ${was(q)}.`}</p>`,'Дальше',on8)}
async function win(){
 things.clear();try{U.t.value=await img('sea')}catch{}if(!live)return;yaw=-140*D;pit=0;push=0;U.amb.value=1.15;$('#hud').style.opacity=0;dark(0);
 card('Ты вышел',`<p>Голос не обманул тебя ${good} из 8 раз.</p>`,'Войти ещё раз',start)}
function card(h,b,btn,fn){if(!live)return;$('#s').hidden=false;$('#s>div').innerHTML=`<h1>${h}</h1>${b}<button class="act">${btn}</button><button class="act alt">Выйти</button>`;$('#s .alt').onclick=quit;$('#s .act').onclick=()=>{audio();$('#s').hidden=true;fn()}}
function start(){lv=good=0;t0=Date.now();steps();room()}
$('#fwd').onclick=()=>pick(true);$('#back').onclick=()=>pick(false);
const hint=e=>{const s=e.target.closest('#p span');if(!s||!on||s.querySelector('em'))return;s.insertAdjacentHTML('beforeend',`<em>${q.say[s.dataset.j][1]}</em>`);setTimeout(()=>s.querySelector('em')?.remove(),2600)};
$('#p').onclick=hint;$('#p').onkeydown=e=>{if(e.key=='Enter')hint(e)};
const mt=()=>{$('#mute').textContent=S.mute?'Без звука':'Звук';if(hum)hum.gain.value=S.mute?0:.25};$('#mute').onclick=()=>{S.mute=!S.mute;if(!S.mute)audio();mt()};mt();

let pt=performance.now();const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#q').onclick=quit;
(function tick(t){if(!live)return;requestAnimationFrame(tick);const dt=Math.min(.05,(t-pt)/1000);pt=t;
 if(!drag){yaw-=vy;vy*=.92}yaw+=((key.ArrowLeft||0)-(key.ArrowRight||0))*dt*1.6;pit=Math.max(-1.25,Math.min(.7,pit+((key.ArrowUp||0)-(key.ArrowDown||0))*dt));
 if(!$('#s').hidden&&!drag)yaw+=Math.sin(t*.0003)*dt*.03;
 cam.rotation.set(pit,yaw,0);cam.fov+=(fov-push*26-cam.fov)*Math.min(1,dt*3.5);cam.updateProjectionMatrix();
 let f=1;if(on&&!document.hidden){left-=dt/LIGHT;if(left<.3){f=still?.8:(Math.sin(t*.031)*Math.sin(t*.0137)>.72?.25:1);if(t-beat>420+left*2200){beat=t;thud(52,.16,.5);thud(46,.16,.35,.17)}}if(left<=0){left=0;tell('Свет погас')}}
 $('#bar i').style.transform=`scaleX(${left})`;$('#bar').classList.toggle('low',left<.3);
 cam.getWorldDirection(U.dir.value);U.lit.value=f*(.35+.65*Math.min(1,left*1.8));torch.intensity=5.5*U.lit.value;
 if(U.t.value)rn.render(sc,cam)})(pt);

(async()=>{try{U.t.value=await img('stone_alley_02');yaw=Math.PI;pit=-.08;U.amb.value=.1}catch{}dark(0);
 card('Не верь голосу',`<p>Темно, есть только фонарь. Голос говорит по-арабски, что здесь лежит. Осмотрись.</p><p>Говорит правду: иди вперёд. Врёт: поворачивай назад. Незнакомое слово нажми, и увидишь перевод.</p>`,'Войти',start)})();
window.__g={get q(){return q},get on(){return on},get lv(){return lv},make,P,W,root};
}};
