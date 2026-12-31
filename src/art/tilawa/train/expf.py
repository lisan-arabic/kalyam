# веса слуха в файл для приложения: BatchNorm внутри свёрток, int8 на каждый выход
import sys,json,struct
from fr import *
net=Net(24,192) if len(sys.argv)<=3 or sys.argv[3]!='S' else Net();net.load_state_dict(torch.load(sys.argv[1]));net.eval();cnt=np.load(sys.argv[4] if len(sys.argv)>4 else 'pr.npy');PR=.6*np.log(cnt/cnt.sum()+1e-3);L=[]
def fu(c,b):
    g=b.weight/torch.sqrt(b.running_var+b.eps);W=c.weight*g.reshape(-1,*[1]*(c.weight.dim()-1));return W.detach().numpy(),(b.bias-b.running_mean*g).detach().numpy()
for k,m in(('c1',net.f[0]),('c2',net.f[1]),('c3',net.f[2])):W,b=fu(m[0],m[1]);L.append((k,W.transpose(0,2,3,1),b,[W.shape[0],W.shape[1],9]))
W,b=fu(net.p[0],net.p[1]);L.append(('p',W.transpose(0,2,1),b,[W.shape[0],W.shape[1]]))
for i in range(3):W,b=fu(net.t[i][0],net.t[i][1]);L.append((f't{i}',W.transpose(0,2,1),b,[W.shape[0],W.shape[1],3]))
L.append(('o',net.o.weight.detach().numpy().transpose(0,2,1),net.o.bias.detach().numpy(),[K,net.o.weight.shape[1]]))
if len(sys.argv)>5: # сеть калькалы
    qn=nn.Sequential(*[m for i,o,s in((1,16,(1,2)),(16,32,2),(32,32,2),(32,48,2)) for m in[nn.Sequential(nn.Conv2d(i,o,3,s,1,bias=False),nn.BatchNorm2d(o),nn.ReLU())]],nn.Flatten(),nn.Dropout(.4),nn.Linear(48*8*5,1));qn.load_state_dict(torch.load(sys.argv[5]));qn.eval()
    for i in range(4):W,b=fu(qn[i][0],qn[i][1]);L.append((f'q{i}',W.transpose(0,2,3,1),b,[W.shape[0],W.shape[1],9]))
    L.append(('q',qn[6].weight.detach().numpy().reshape(1,48,40).transpose(0,2,1),qn[6].bias.detach().numpy(),[1,1920]))
h=json.dumps(dict(t=[[k,s] for k,_,_,s in L],pr=[round(float(x),4) for x in PR])).encode();o=struct.pack('<I',len(h))+h;pad=lambda o:o+b'\0'*(-len(o)%4);o=pad(o)
for k,W,b,s in L:
    f=W.reshape(len(W),-1);q=np.maximum(np.abs(f).max(1),1e-9)/127;o+=q.astype('<f4').tobytes()+b.astype('<f4').tobytes()+np.round(f/q[:,None]).astype(np.int8).tobytes();o=pad(o)
open(sys.argv[2],'wb').write(o);print(len(o))
