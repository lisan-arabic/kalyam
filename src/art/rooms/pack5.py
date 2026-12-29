# шум убираем в каждом куске развёртки отдельно, потом заполняем промежутки
import os,sys,json,time,numpy as np
import oidn;from PIL import Image,ImageDraw;from scipy import ndimage as nd
T0=time.time();B=os.path.dirname(os.path.abspath(__file__))+'/';O=sys.argv[1]+'/';N=sys.argv[2];K=float(sys.argv[3]) if len(sys.argv)>3 else 2.5;G=float(sys.argv[4]) if len(sys.argv)>4 else 1
os.makedirs(O,exist_ok=True);dv=oidn.NewDevice();oidn.CommitDevice(dv)
def den(a):
    a=np.ascontiguousarray(a,'f4');o=np.zeros_like(a);h,w,_=a.shape;f=oidn.NewFilter(dv,'RTLightmap');oidn.SetSharedFilterImage(f,'color',a,oidn.FORMAT_FLOAT3,w,h);oidn.SetSharedFilterImage(f,'output',o,oidn.FORMAT_FLOAT3,w,h);oidn.CommitFilter(f);oidn.ExecuteFilter(f);oidn.ReleaseFilter(f);return o
sr=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.clip(x,1e-9,None)**(1/2.4)-.055)
for k in 'sd':
    a=np.load(B+f'lm_{k}_{N}.npy');H=a.shape[0];z=np.load(B+f'isl_{k}_{N}.npz');im=Image.new('I',(H,H),0);dr=ImageDraw.Draw(im);t=z['t'].copy();t[...,1]=1-t[...,1];t=t*H-.5
    for p,l in zip(t.reshape(-1,6).tolist(),z['l'].tolist()):dr.polygon(p,fill=l,outline=l)
    L=np.asarray(im).astype('i4');out=np.zeros_like(a);bs=nd.find_objects(L);thr=.012 if k=='s' else .03;big=0
    for l,s in enumerate(bs,1):
        if not s:continue
        m=L[s]==l;c=a[s];g=c.mean(2);ok=m&(g>max(thr,.06*np.median(g[m])))
        if m.sum()>20000:# широкая чёрная область за мебелью: берём с запасом, у её края зерно
            bl=nd.binary_opening(m&(g<.1*np.median(g[m])),iterations=2);j,n=nd.label(bl)
            if n:
                sz=nd.sum(bl,j,range(1,n+1));bl=np.isin(j,1+np.where(sz>150)[0]);q0=ok&~nd.binary_dilation(bl,iterations=9);ok=q0 if q0.sum()>.2*m.sum() else ok;
        if ok.sum()<3:ok=m
        h,w=m.shape
        # закрытые соседней вещью точки чёрные: берём ближайшие видимые
        hid=ok.sum()<m.sum()*.98
        if hid and min(h,w)>14:
            e=nd.binary_erosion(ok|~m,iterations=2 if min(h,w)>30 else 1,border_value=1)&m
            if e.sum()>8:ok=e
        if min(h,w)>8:# крайние точки захватывают соседний кусок
            e=ok&nd.binary_erosion(np.pad(m,1),iterations=2 if min(h,w)>40 else 1)[1:-1,1:-1]
            if e.sum()>8:ok=e
        ix=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True)
        if min(h,w)>14:
            # источник для заполнения сначала размываем, иначе зерно вытягивается в полосы
            f=ok.astype('f4');W=nd.gaussian_filter(f,4);S=nd.gaussian_filter(c*f[...,None],(4,4,0))/np.maximum(W,1e-4)[...,None];q0=S[tuple(ix)];c=np.where(ok[...,None],c,q0)
        else:c=c[tuple(ix)]
        if min(h,w)>=22 and m.sum()>700:
            big+=1;P=16;r=den(np.pad(c,((P,P),(P,P),(0,0)),'edge'))[P:-P,P:-P]
            if min(h,w)<70:# узкие планки ещё чуть сгладить
                r=nd.gaussian_filter(r,(1.2,1.2,0),mode='nearest')
        else:
            sg=max(1.2,min(4,min(h,w)*.35));mx=np.percentile(c,97);c=np.minimum(c,mx);r=nd.gaussian_filter(c,(sg*(2.2 if h>3*w else 1),sg*(2.2 if w>3*h else 1),0),mode='nearest')
        out[s][m]=r[m]
    ix=nd.distance_transform_edt(L==0,return_distances=False,return_indices=True);o=np.clip(out[tuple(ix)],0,None)
    x=o/K;q=.75;x=np.where(x>q,q+(1-q)*(1-np.exp(-(x-q)/(1-q))),x);Image.fromarray((sr(x)*255+.5).astype('uint8')).save(O+f'light_{k}.jpg',quality=88,optimize=True,subsampling=0);print(k,'кусков',len(bs),'крупных',big,'%.0f с'%(time.time()-T0),flush=True)
json.dump({'k':round(K*G,3)},open(O+'room.json','w'))
a=np.clip(np.load(B+'env_'+N+'.npy'),0,None);Image.fromarray((np.clip(sr(a),0,1)*255).astype('uint8')).save(O+'env.jpg',quality=88);print({f:os.path.getsize(O+f)//1024 for f in os.listdir(O)})
