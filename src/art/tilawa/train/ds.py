import json,numpy as np,zlib
CO='ءبتثجحخدذرزسشصضطظعغفقكلمنهوي';CL={c:i for i,c in enumerate(CO)};CL.update({'َ':28,'ُ':29,'ِ':30,'ا':28,'ۥ':29,'ۦ':30,'ں':CL['ن'],'۾':CL['م'],'ٲ':CL['ء']});NC=31;NAME=list(CO)+['a','u','i']
def load(D,parts,base):
    M={m['n']:m for m in json.load(open(D+'/m.json'))};I=json.load(open(D+'/mel.json'));X=np.load(D+'/mel.npy');S=[]
    ids={}
    for p in parts:
        for l in open(f'{D}/al{p}.jsonl'):
            j=json.loads(l);m=M[j['n']]
            if j['n'] not in I:continue
            o,n=I[j['n']];sid=ids.setdefault(str(m['id']),len(ids));h=zlib.crc32(str(m['id']).encode())%10
            for w in j['o']:
                P=[(u,) for u in w['u'] if u[0] in CL]
                U=[u for u in w['u'] if u[0] in CL]
                for k,u in enumerate(U):
                    a=U[k-1][3] if k else max(w['s'],u[2]-3);b=U[k+1][2] if k+1<len(U) else min(w['e'],u[3]+3)
                    S.append((base+o,n,CL[u[0]],u[2]*4-31,u[3]*4-31,a*4-31,b*4-31,sid,h,u[4],w['z'],w['r'],u[1],u[5],k==0,k+1==len(U)))
    return X,np.array(S,dtype=np.float64),ids
