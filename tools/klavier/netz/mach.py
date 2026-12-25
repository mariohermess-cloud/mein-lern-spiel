import gen,random,sys,numpy as np,time,pickle,os
from multiprocessing import Pool
def f(a):
    seed,n=a; random.seed(seed); np.random.seed(seed); L=[]
    for _ in range(n):
        o,_,_=gen.probe()
        for st,z in o:
            if st.shape[1]>120: L.append(((np.clip(st,0,1)*255).astype(np.uint8),[(gen.KI[k],x,y,[gen.AT.index(q) for q in at]) for k,x,y,at in z]))
    pickle.dump(L,open(f'daten/{seed}.pkl','wb'),4); return len(L)
if __name__=='__main__':
    os.makedirs('daten',exist_ok=True); a,b,n=map(int,sys.argv[1:4]); t=time.time()
    with Pool(4) as p: r=sum(p.imap_unordered(f,[(s,n) for s in range(a,b)]))
    print(r,'Streifen',time.time()-t)
