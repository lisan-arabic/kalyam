/* Второй слух: небольшая сеть слышит около четверти секунды и называет звук, не зная ни слова, ни аята.
   Обучена для Калям на записях чтецов everyayah.com и открытых наборах учеников (см. t/NOTICE.txt). */
const MB=80,FFT=512;
export class Sluh{ // веса: шапка JSON, дальше int8 со своим множителем на каждый выход
  constructor(buf){const u=new Uint8Array(buf),n=new DataView(u.buffer,u.byteOffset).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(u.subarray(4,4+n)));let p=4+n;p+=(4-p%4)%4;this.h=h;this.w={};
    for(const[k,sh]of h.t){const N=sh.reduce((a,b)=>a*b,1),o=sh[0],s=new Float32Array(u.slice(p,p+4*o).buffer),b=new Float32Array(u.slice(p+4*o,p+8*o).buffer);p+=8*o;const q=new Int8Array(u.buffer,u.byteOffset+p,N),W=new Float32Array(N),m=N/o;for(let i=0;i<N;i++)W[i]=q[i]*s[i/m|0];p+=N;p+=(4-p%4)%4;this.w[k]={W,b,sh}}
    this.pr=Float32Array.from(h.pr);
    const mel=f=>1127*Math.log(1+f/700),lo=mel(20),d=(mel(8000)-lo)/81;this.bank=[];for(let i=0;i<MB;i++){const l=lo+i*d,c=l+d,r=c+d,L=[];for(let k=0;k<256;k++){const m=mel(k*31.25),v=Math.min((m-l)/(c-l),(r-m)/(r-c));if(v>0)L.push(k,v)}this.bank.push(L)}
    this.win=Float32Array.from({length:400},(_,i)=>(.5-.5*Math.cos(2*Math.PI*i/399))**.85);this.cs=Float32Array.from({length:256},(_,i)=>Math.cos(2*Math.PI*i/512));this.sn=Float32Array.from({length:256},(_,i)=>Math.sin(2*Math.PI*i/512));this.reset()}
  reset(){this.M=[];this.z=0;this.rest=new Float32Array(200)}
  push(a){const x=new Float32Array(this.rest.length+a.length);x.set(this.rest);for(let i=0;i<a.length;i++)x[this.rest.length+i]=a[i]*32767;let p=0;for(;p+400<=x.length;p+=160)this.M.push(this.mel(x,p));this.rest=x.slice(p);while(this.M.length-this.z>9000)this.M[this.z++]=null}
  mel(x,o){const re=new Float32Array(FFT),im=new Float32Array(FFT);let m=0;for(let i=0;i<400;i++)m+=x[o+i];m/=400;for(let i=399;i>0;i--)re[i]=(x[o+i]-m-.97*(x[o+i-1]-m))*this.win[i];re[0]=(x[o]-m)*.03*this.win[0];
    for(let i=1,j=0;i<FFT;i++){let b=FFT>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){const t=re[i];re[i]=re[j];re[j]=t}}
    for(let s=2;s<=FFT;s<<=1){const h=s>>1,q=FFT/s;for(let i=0;i<FFT;i+=s)for(let k=0;k<h;k++){const c=this.cs[k*q],d=-this.sn[k*q],a=i+k,b=a+h,r=re[b]*c-im[b]*d,v=re[b]*d+im[b]*c;re[b]=re[a]-r;im[b]=im[a]-v;re[a]+=r;im[a]+=v}}
    const f=new Float32Array(MB);for(let i=0;i<MB;i++){const L=this.bank[i];let s=0;for(let k=0;k<L.length;k+=2){const j=L[k];s+=(re[j]*re[j]+im[j]*im[j])*L[k+1]}f[i]=Math.log(Math.max(s,1))}return f}
  // веса и рабочие места в памяти ядра; веса лежат «вход × выход»
  core(wasm){const w=this.w,K=Object.keys(w),up=n=>n+15&~15,R8=n=>n+7&~7;let n=1<<16;const at={};for(const k of K){const{W,sh}=w[k],o=sh[0],O=R8(o),I=W.length/o;at[k]=[n,n=up(n+4*I*O),I,o,O];n=up(n+4*O)}this.at=at;const TM=400;this.x=[n,n=up(n+4*TM*80*8),n=up(n+4*TM*40*48),n=up(n+4*TM*64*16)];n=this.x[3]+4*TM*512;
    const mem=new WebAssembly.Memory({initial:Math.ceil(n/65536)+1});this.f=new WebAssembly.Instance(new WebAssembly.Module(wasm),{env:{memory:mem}}).exports;const H=this.H=new Float32Array(mem.buffer);
    for(const k of K){const{W,b}=w[k],[p,q,I,o,O]=at[k];for(let j=0;j<o;j++){for(let i=0;i<I;i++)H[(p>>2)+i*O+j]=W[j*I+i];H[(q>>2)+j]=b[j]}}this.w=null;return this}
  // вероятности звуков для мел-кадров a…b (шаг 20 мс)
  run(a,b){const N=this.M.length,H=this.H,at=this.at,F=this.f;a=Math.max(this.z,a);b=Math.min(N,b);const mu=new Float32Array(MB);let c=0;for(let t=Math.max(this.z,a-250);t<Math.min(N,b+100);t++){const m=this.M[t];for(let i=0;i<MB;i++)mu[i]+=m[i];c++}
    const A=Math.max(this.z,a-24)&~1,B=Math.min(N,b+24),T=Math.min(B-A,398)&~1;if(T<8)return null;const[X,Y,Z,Q]=this.x;for(let t=0;t<T;t++){const m=this.M[A+t],o=(X>>2)+t*MB;for(let i=0;i<MB;i++)H[o+i]=m?(m[i]-mu[i]/c)*.3:0}
    const cv=(k,x,t,f,i,st,sf,y)=>F.conv(x,t,f,i,st,sf,at[k][0],at[k][1],y,at[k][3],Q),h1=at.c1[3],h2=at.c2[3],n=T>>1;cv('c1',X,T,80,1,1,2,Y);cv('c2',Y,T,40,h1,2,2,X);cv('c3',X,n,20,h2,1,2,Y);
    const D=at.c3[3]*10,h=at.p[3],q=Q>>2;for(let t=0;t<n;t++){const o=(Y>>2)+t*D;for(let e=0;e<D/10;e++)for(let f=0;f<10;f++)H[q+e*10+f]=H[o+f*D/10+e];F.mul(Q,D,at.p[0],at.p[1],X+4*t*h,at.p[4])}for(let i=X>>2,e=i+n*h;i<e;i++)if(H[i]<0)H[i]=0;
    let u=X,v=Z;for(const k of['t0','t1','t2']){for(let t=0;t<n;t++){for(let i=-1;i<2;i++){const s=t+i,o=q+(i+1)*h;if(s<0||s>=n)H.fill(0,o,o+h);else H.copyWithin(o,(u>>2)+s*h,(u>>2)+s*h+h)}F.mul(Q,3*h,at[k][0],at[k][1],v+4*t*h,h)}const p=u>>2,r=v>>2;for(let i=0;i<n*h;i++)H[r+i]=(H[r+i]>0?H[r+i]:0)+H[p+i];[u,v]=[v,u]}
    const K=this.pr.length,out=[];for(let t=(a-A+1)>>1;t<n&&A+2*t<b;t++){F.mul(u+4*t*h,h,at.o[0],at.o[1],Q,at.o[4]);const r=Float32Array.from(H.subarray(q,q+K));let m=-1e9;for(const x of r)if(x>m)m=x;let s=0;for(const x of r)s+=Math.exp(x-m);s=Math.log(s)+m;for(let i=0;i<K;i++)r[i]-=s+this.pr[i];out.push(r)}return out}
  // калькала: c — мел-кадр, где прозвучала буква; больше нуля — отскока, похоже, нет
  qal(c){const N=this.M.length,H=this.H,at=this.at;if(!at.q||c<this.z||c>=N)return null;const mu=new Float32Array(MB),lo=new Float32Array(MB).fill(1e9),[X,Y,,Q]=this.x;let k=0;for(let t=Math.max(this.z,c-100);t<Math.min(N,c+100);t++){const m=this.M[t];for(let i=0;i<MB;i++){mu[i]+=m[i];if(m[i]<lo[i])lo[i]=m[i]}k++}
    for(let t=0;t<64;t++){const m=c-24+t>=this.z&&this.M[c-24+t]||lo;for(let i=0;i<MB;i++)H[(X>>2)+t*MB+i]=(m[i]-mu[i]/k)*.3}
    const cv=(k,x,t,f,i,st,y)=>this.f.conv(x,t,f,i,st,2,at[k][0],at[k][1],y,at[k][3],Q);cv('q0',X,64,80,1,1,Y);cv('q1',Y,64,40,16,2,X);cv('q2',X,32,20,32,2,Y);cv('q3',Y,16,10,32,2,X);this.f.mul(X,1920,at.q[0],at.q[1],Q,8);return H[Q>>2]}
}
