// Ядро второго слуха: умножение с пропуском нулей, по четыре числа сразу.
// Сборка: clang --target=wasm32 -msimd128 -O3 -nostdlib -Wl,--no-entry -ffreestanding -Wl,--export=mul -Wl,--export=conv -Wl,--export=__heap_base -Wl,--import-memory -Wl,--strip-all -o sluh.wasm sluh.c
#include <wasm_simd128.h>
// y[o] = b[o] + Σ x[i]·W[i][o]; o кратно 8
void mul(const float*x,int n,const float*W,const float*b,float*y,int o){
  for(int j=0;j<o;j+=8){
    v128_t s=wasm_v128_load(b+j),t=wasm_v128_load(b+j+4);const float*w=W+j;
    for(int i=0;i<n;i++,w+=o){float a=x[i];if(a==0.f)continue;v128_t v=wasm_f32x4_splat(a);
      s=wasm_f32x4_add(s,wasm_f32x4_mul(v,wasm_v128_load(w)));t=wasm_f32x4_add(t,wasm_f32x4_mul(v,wasm_v128_load(w+4)));}
    wasm_v128_store(y+j,s);wasm_v128_store(y+j+4,t);}
}
// свёртка по времени и частоте: x[T][F][I] → y[T1][F1][O], окно 3×3; p — место под одно окно
void conv(const float*x,int T,int F,int I,int st,int sf,const float*W,const float*b,float*y,int O,float*p){
  int T1=(T+st-1)/st,F1=(F+sf-1)/sf,n=9*I;
  for(int t=0;t<T1;t++)for(int f=0;f<F1;f++){float*q=p;
    for(int i=-1;i<2;i++)for(int g=-1;g<2;g++){int a=t*st+i,c=f*sf+g;if(a<0||a>=T||c<0||c>=F)for(int k=0;k<I;k++)*q++=0.f;else{const float*z=x+(a*F+c)*I;for(int k=0;k<I;k++)*q++=z[k];}}
    float*u=y+(t*F1+f)*O;mul(p,n,W,b,u,O);for(int k=0;k<O;k++)if(u[k]<0.f)u[k]=0.f;}
}
