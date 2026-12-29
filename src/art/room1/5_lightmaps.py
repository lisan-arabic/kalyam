import os
# шумоподавление карт света и запись картинок
import os,sys,json,numpy as np
os.environ.setdefault('X','1');import oidn
from PIL import Image
B=os.path.dirname(os.path.abspath(__file__))+'/';O=sys.argv[1]+'/';os.makedirs(O,exist_ok=True)
def den(a):
    a=np.ascontiguousarray(a,'f4');o=np.zeros_like(a);h,w,_=a.shape;d=oidn.NewDevice();oidn.CommitDevice(d);f=oidn.NewFilter(d,'RTLightmap');oidn.SetSharedFilterImage(f,'color',a,oidn.FORMAT_FLOAT3,w,h);oidn.SetSharedFilterImage(f,'output',o,oidn.FORMAT_FLOAT3,w,h);oidn.CommitFilter(f);oidn.ExecuteFilter(f);e=oidn.GetDeviceError(d);print('oidn',e);return o
K=float(sys.argv[2]) if len(sys.argv)>2 else 2.5
sr=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.clip(x,1e-9,None)**(1/2.4)-.055)
for n,q in(('lm_s',88),('lm_d',88)):
    a=np.load(B+n+'.npy');m=a.sum(2)>0;print(n,a.shape,'перцентили',np.percentile(a[m],[5,50,95,99,99.9]).round(3),'пусто %.2f'%(1-m.mean()))
    if 1:
        # тёмные точки на швах заполняем соседями
        from scipy import ndimage as nd
        bad=a.mean(2)<(.03 if n=='lm_d' else .012);ix=nd.distance_transform_edt(bad,return_distances=False,return_indices=True);a=a[tuple(ix)]
    o=den(a);o=np.clip(o,0,None)
    # мягкий перегиб сверху, чтобы солнечное пятно не стало плоским
    x=o/K;t=.75;x=np.where(x>t,t+(1-t)*(1-np.exp(-(x-t)/(1-t))),x);Image.fromarray((sr(x)*255+.5).astype('uint8')).save(O+('light_s.jpg' if n=='lm_s' else 'light_d.jpg'),quality=q,optimize=True,subsampling=0)
json.dump({'k':K},open(O+'room.json','w'));print({f:os.path.getsize(O+f)//1024 for f in os.listdir(O)})
