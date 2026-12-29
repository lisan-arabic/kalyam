# куски развёртки света: какой треугольник к какому куску относится
import bpy,sys,numpy as np
from scipy.sparse import coo_matrix;from scipy.sparse.csgraph import connected_components
B=__import__('os').environ['ROOM']+'/';N=sys.argv[1];bpy.ops.wm.open_mainfile(filepath=B+'b_'+N+'.blend');D=bpy.data
def tri(o):
    m=o.data;m.calc_loop_triangles();n=len(m.loop_triangles);a=np.empty(n*3,'i');m.loop_triangles.foreach_get('loops',a);u=np.empty(len(m.loops)*2,'f');m.uv_layers['Light'].data.foreach_get('uv',u);return u.reshape(-1,2)[a].reshape(-1,3,2)
for k,L in(('s',[o for o in D.objects if o.name=='room']),('d',[o for o in D.objects if o.type=='MESH' and o.get('dyn')=='d' and len(o.data.uv_layers)>1])):
    T=np.concatenate([tri(o) for o in L]);q=np.round(T.reshape(-1,2)*200000).astype('i8');_,i=np.unique(q[:,0]*1000003+q[:,1],return_inverse=True);i=i.reshape(-1,3);n=i.max()+1
    r=np.concatenate([i[:,0],i[:,1]]);c=np.concatenate([i[:,1],i[:,2]]);nc,l=connected_components(coo_matrix((np.ones(len(r)),(r,c)),shape=(n,n)),directed=False);np.savez(B+f'isl_{k}_{N}.npz',t=T,l=l[i[:,0]]+1);print(k,len(T),'треугольников',nc,'кусков')
