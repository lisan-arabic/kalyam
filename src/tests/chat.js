// node chat.js: переписка без браузера. Три «телефона» обмениваются посылками напрямую
const vm=require('vm'),fs=require('fs'),src=fs.readFileSync(__dirname+'/../g/chat.js','utf8');let bad=0;const ok=(n,v,x='')=>{if(!v)bad++;console.log(v?'да  ':'НЕТ ',n,x)};
const R={};let up=1;
function phone(id,n,disk={}){const mem=disk.mem||={},w={crypto,TextEncoder,TextDecoder,btoa,atob,setTimeout,clearTimeout,console,addEventListener(){},document:{addEventListener(){}},localStorage:{getItem:k=>disk[k]??null,setItem:(k,v)=>disk[k]=v,removeItem:k=>{delete disk[k]}}};w.window=w;vm.createContext(w);vm.runInContext(src,w);const C=w.Chat,p={id,n,C,disk,box:null,told:[]};
 C.init({save(){},id:()=>id,peer:k=>R[k]?{n:R[k].n,pk:R[k].C.pk(),ac:R[k].C.acks()}:null,net:()=>up,box:async o=>{p.box=JSON.parse(JSON.stringify(o))},put(){},open:()=>null,paint(){},told:m=>p.told.push(m)});p.go=()=>C.join('ABC234',mem);R[id]=p;return p}
const give=async(a,b)=>{await b.C.got(a.id,JSON.parse(JSON.stringify(a.box)))};
(async()=>{const A=phone('aaaaaaaaaa','Ахмад'),B=phone('bbbbbbbbbb','Марьям'),C=phone('cccccccccc','Юсуф');for(const p of[A,B,C])await p.go();
await A.C.send('g','всем');await A.C.send(B.id,'только тебе');ok('личное в посылке закрыто',!JSON.stringify(A.box).includes('только'));
await give(A,B);await give(A,B);await give(A,C);ok('общее у всех один раз',B.C.list('g').length===1&&C.C.list('g').length===1);ok('личное у адресата',B.C.list(A.id)[0]?.t==='только тебе');ok('личное не видно третьему',!C.C.list(A.id).length&&!JSON.stringify(C.C.T.st).includes('только'));ok('непрочитанных два',B.C.un()===2);
A.C.peer(B.id,{pk:B.C.pk(),ac:B.C.acks()});ok('доставлено',A.C.state(B.id,A.C.list(B.id)[0])==='got');
// подмена: третий выдаёт чужое личное за своё или меняет получателя
const f=JSON.parse(JSON.stringify(A.box));f.m=f.m.filter(m=>m.to);f.m[0].to=C.id;await C.C.got(A.id,f);ok('чужое личное не открыть',!C.C.list(A.id).length);
await B.C.got(A.id,{v:1,m:[{i:'x',t:1},{i:Date.now()+1e10,t:'из будущего'},null,{i:Date.now(),t:{a:1}},{to:B.id,i:Date.now(),x:'%%%'}]}).catch(()=>ok('мусор не ломает',0));ok('мусор: только безобидный текст',B.C.list('g').every(m=>typeof m.t==='string'&&m.t!=='из будущего'));
for(let i=0;i<150;i++)await A.C.send('g',i+' '+'ж'.repeat(400));ok('посылка влезает',JSON.stringify(A.box).length<16000&&Buffer.byteLength(JSON.stringify(A.box))<15500,Buffer.byteLength(JSON.stringify(A.box)));ok('последнее сообщение внутри',A.box.m.at(-1).t.startsWith('149 '));
ok('длинное обрезано',A.C.clean('я'.repeat(9999)).length===A.C.LEN);ok('пустое не уходит',await A.C.send('g','  \n ')===false);
up=0;await A.C.send('g','без связи');ok('ждёт связи',A.C.state('g',A.C.list('g').at(-1))==='wait');up=1;A.C.net();await new Promise(r=>setTimeout(r,900));ok('связь вернулась',A.C.state('g',A.C.list('g').at(-1))==='sent');
const D=phone('aaaaaaaaaa','Ахмад',A.disk);await D.go();ok('после перезапуска всё на месте',D.C.list('g').length===A.C.list('g').length&&D.C.pk()===A.C.pk());
B.C.mute(A.id,1);const n=B.C.list('g').length;await A.C.send('g','скрыто');await give(A,B);ok('скрытый друг не виден',B.C.list('g').length===n);
A.C.leave();ok('выход стирает переписку',!A.disk['kalyam-chat-1']&&!A.C.on());ok('QR: 33 клетки с полями',/viewBox="0 0 39 39"/.test(A.C.qr('https://lisan-arabic.github.io/kalyam/#g=ABC234'))&&A.C.qr('x'.repeat(63))===null);
console.log(bad?'есть ошибки':'всё в порядке');process.exit(bad?1:0)})();
