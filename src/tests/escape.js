// логика «Побега из комнаты»: каждый вариант проходим, подсказки ведут туда, где лежит вещь
// node src/tests/escape.js <папка сайта>
const{chromium}=require('playwright'),fs=require('fs');const R=process.argv[2].replace(/\/?$/,'/');(async()=>{const b=await chromium.launch(),p=await b.newPage({serviceWorkers:'block'});let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'да  ':'НЕТ ',n,x)};
await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='a.test')return r.abort();const f=R+(u.pathname.slice(1)||'index.html');fs.existsSync(f)&&!fs.statSync(f).isDirectory()?r.fulfill({path:f}):r.fulfill({status:404,body:''})});await p.goto('https://a.test/index.html');await p.waitForSelector('nav button');
const r=await p.evaluate(()=>{const X=Party.games.esc.T,o={n:0,e:[],v:new Set(),h1:{},h2:{},side:{},page:{}};Party.P.solo=1;Party.P.g={s:1,o:{},st:[Party.ctx().net.id()]};X.cx();
 const f=X.plan(1,1);o.first=JSON.stringify(f);
 for(let s=1;s<=4000;s++){const v=X.plan(s*7919,0),pg=X.pages(v,s*7919),ph=X.PH(v),er=x=>o.e.length<9&&o.e.push([s,x]);o.n++;o.v.add(JSON.stringify(v));for(const k of['h1','h2','side','page'])o[k][v[k]]=(o[k][v[k]]||0)+1;
  if(v.h1===v.h2)er('одно место для двух ключей');if(new Set(v.code).size!==3||v.code.some(n=>n<1||n>9))er('код');if(v.page<3||v.page>10)er('страница');
  const c=X.DG;if(pg[v.page].join()!==v.code.map(n=>c[n]).join())er('на странице не код');for(let i=1;i<11;i++)if(i!==v.page&&pg[i].join()===pg[v.page].join())er('код на другой странице');
  if(ph.n1[0]!==X.H1[v.h1][0]||ph.n3[0]!==X.H2[v.h2][0]||!ph.n2[0].includes(v.side==='R'?'الْأَيْمَنَ':'الْأَيْسَرَ'))er('записка не про то место');
  // идём по шагам: каждый шаг доступен, когда до него дошла очередь
  const F=new Set();let q=0;while(!F.has('ex')&&q++<20){const k=X.step(F);if(F.has(k)||X.NEED[k].some(z=>!F.has(z))){er('шаг '+k+' недоступен');break}F.add(k)}if(!F.has('ex')||F.size!==11)er('не выйти')}
 o.v=o.v.size;return o});
console.log(r);ok('первый раз ровно по сценарию',r.first==='{"h1":"pillow","side":"R","page":7,"code":[3,7,5],"h2":"curR"}');ok('вариантов '+r.n+', все проходимы',!r.e.length,JSON.stringify(r.e));ok('варианты разные: '+r.v,r.v>3000);ok('все тайники встречаются',Object.keys(r.h1).length===3&&Object.keys(r.h2).length===3&&Object.keys(r.side).length===2&&Object.keys(r.page).length===8);
// записки говорят то же, что и слова учебника
const w=await p.evaluate(()=>{const X=Party.games.esc.T,c=Party.ctx();return Object.entries(X.NAME).map(([k,[a,r]])=>{const w=c.find(c.bare(a));return[k,a,r,w?w.a:'',w?w.r:'']})});for(const x of w)if(!x[3]||x[3]!==x[1])console.log('  сверить',x.join(' | '));
await b.close();console.log(bad?'есть ошибки':'всё в порядке');process.exit(bad?1:0)})().catch(e=>{console.log('СБОЙ',e.message);process.exit(1)})
