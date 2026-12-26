/* Фотореалистичные 3D-модели Poly Haven (CC0) для карточек слов учебника. К аятам не применяются. */
window.Obj3D=(()=>{
const LIB=['lib/three.min.js','lib/GLTFLoader.js','lib/RoomEnvironment.js'];
// слово: [модель, начальный поворот]
const W={'كِتَاب':['book',-.5],'سَرِير':['bed',.6],'مِصْبَاح':['lamp',0],'سِرَاج':['lantern',.4],'تُفَّاح':['apple',0],'سَفِينَة':['ship',.8],'كُرَة':['ball',0],'بَاب':['door',.35],'حَقِيبَة':['bag',.5],'سَاعَة':['watch',.2],'دَوَاء':['medicine',.5]};
let lib,stop=()=>{},cache={};
const js=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.append(s)});
const libs=()=>lib||=LIB.reduce((p,u)=>p.then(()=>js(u)),Promise.resolve()).catch(e=>{lib=null;throw e});
const model=n=>cache[n]||=fetch(`m/${n}.glb`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>{/* текстуры грузим через Image: fetch к blob: на странице запрещён */const c=window.createImageBitmap;window.createImageBitmap=undefined;try{new THREE.GLTFLoader().parse(b,'',g=>ok(g.scene),no)}finally{window.createImageBitmap=c}})).catch(e=>{delete cache[n];throw e});
async function mount(el,name,rot){
  stop();if(!el)return;const[n,r0]=name?[name,rot||0]:W[el.dataset.o];
  el.classList.add('wait');let src;
  try{await libs();src=await model(n)}catch{el.classList.remove('wait');if(!el.querySelector('img'))el.remove();return}
  if(!el.isConnected)return;stop();el.classList.remove('wait');
  const T=THREE;let rn;try{rn=new T.WebGLRenderer({antialias:true,alpha:true})}catch{el.classList.remove('wait');if(!el.querySelector('img'))el.remove();return}
  rn.setPixelRatio(Math.min(2,devicePixelRatio));rn.outputEncoding=T.sRGBEncoding;rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=1.05;rn.physicallyCorrectLights=true;
  rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;el.replaceChildren(rn.domElement);
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.1,50),p=new T.Group(),g=src.clone();
  const pm=new T.PMREMGenerator(rn),env=pm.fromScene(new T.RoomEnvironment(),.04).texture;sc.environment=env;
  const bx=new T.Box3().setFromObject(g),c=bx.getCenter(new T.Vector3()),R=bx.getSize(new T.Vector3()).length()/2,k=1.5/R,h=(bx.max.y-bx.min.y)*k;
  g.position.copy(c).multiplyScalar(-k);g.scale.multiplyScalar(k);g.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;if(o.material.map)o.material.map.anisotropy=8}});
  p.add(g);p.rotation.y=r0;sc.add(p);
  const key=new T.DirectionalLight(0xfff1d8,2.6);key.position.set(2.5,4,3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=6;key.shadow.bias=-.0008;Object.assign(key.shadow.camera,{left:-2.2,right:2.2,top:2.2,bottom:-2.2});sc.add(key);
  const fl=new T.Mesh(new T.PlaneGeometry(12,12),new T.ShadowMaterial({opacity:.28}));fl.rotation.x=-Math.PI/2;fl.position.y=-h/2-.005;fl.receiveShadow=true;sc.add(fl);
  let on=true,drag=0,x=0,y=0,v=0,tilt=.25,t0=performance.now();const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const fit=()=>{const w=el.clientWidth,q=el.clientHeight;if(!w||!q)return;rn.setSize(w,q,false);cam.aspect=w/q;cam.updateProjectionMatrix()},ro=new ResizeObserver(fit);ro.observe(el);fit();
  el.onpointerdown=e=>{e.stopPropagation();drag=1;x=e.clientX;y=e.clientY;try{el.setPointerCapture(e.pointerId)}catch{}};
  el.onpointermove=e=>{if(!drag)return;v=(e.clientX-x)*.009;p.rotation.y+=v;tilt=Math.max(-.05,Math.min(1.1,tilt+(e.clientY-y)*.006));x=e.clientX;y=e.clientY};
  el.onpointerup=el.onpointercancel=()=>{drag=0};
  const end=()=>{on=false;ro.disconnect();env.dispose();pm.dispose();rn.dispose();stop=()=>{}};stop=end;
  (function tick(t){if(!on)return;if(!el.isConnected)return end();if(!drag){v*=.95;p.rotation.y+=v+(still?0:.0045)}
    const d=Math.max(6.2,6.2/Math.max(.55,cam.aspect)*.9);cam.position.set(0,Math.sin(tilt)*d,Math.cos(tilt)*d);cam.lookAt(0,0,0);rn.render(sc,cam);requestAnimationFrame(tick)})(t0);
}
return{libs,has:a=>!!W[a],mount,names:()=>Object.keys(W)};
})();
