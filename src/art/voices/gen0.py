import numpy as np
def cut(w,SR):
    n=int(.01*SR);e=np.array([np.sqrt((w[i:i+n]**2).mean()) for i in range(0,len(w)-n,n)]);k=np.where(e>e.max()*.02)[0];a,b=max(0,k[0]-5)*n,min(len(w),(k[-1]+13)*n);w=w[a:b].copy();f=int(.012*SR);w[:f]*=np.linspace(0,1,f);w[-4*f:]*=np.linspace(1,0,4*f);return w
