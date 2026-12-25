import netz,aug,sys,time,glob,pickle,random,numpy as np,multiprocessing as mp,tensorflow as tf
W=320; B=8
def quelle(q,seed):
    random.seed(seed); np.random.seed(seed); 
    while True:
        F=[f for f in glob.glob('daten/*.pkl') if int(f.split('/')[1][:-4])>=100]
        D=[]; [D.extend(pickle.load(open(f,'rb'))) for f in random.sample(F,5)]
        for _ in range(500):
            X=[];K=[];A=[];M=[]
            for _ in range(B):
                st,z=random.choice(D); a,z=aug.aug(st,z,W); k,t,m=aug.ziel(z,W); X.append(a[...,None]);K.append(k);A.append(t);M.append(m)
            q.put((np.stack(X).astype(np.float32),(np.stack(K)*255).astype(np.uint8),np.stack(A).astype(np.uint8),np.stack(M)))
if __name__=='__main__':
    N=int(sys.argv[1]); b=int(sys.argv[2]); name=sys.argv[3]; ab=sys.argv[4] if len(sys.argv)>4 else None
    q=mp.Queue(12); [mp.Process(target=quelle,args=(q,int(time.time())%100000+i),daemon=True).start() for i in range(1)]
    tf.config.threading.set_intra_op_parallelism_threads(4); m=netz.netz(b)
    if ab: m.load_weights(ab)
    lr=tf.keras.optimizers.schedules.CosineDecay(1e-4,N-300,alpha=.01,warmup_target=2.2e-3 if not ab else 1e-3,warmup_steps=300); o=tf.keras.optimizers.AdamW(lr,weight_decay=1e-4)
    E=[tf.Variable(v,trainable=False) for v in m.weights]
    @tf.function
    def s(x,K,A,M):
        K=tf.cast(K,tf.float32)/255.; A=tf.cast(A,tf.float32)
        with tf.GradientTape() as g:
            k,a=m(x,training=True); p=tf.clip_by_value(tf.sigmoid(k),1e-5,1-1e-5); pos=tf.cast(K>.99,tf.float32); n=tf.reduce_sum(pos)+1
            lk=-tf.reduce_sum(pos*(1-p)**2*tf.math.log(p)+(1-pos)*(1-K)**4*p**2*tf.math.log(1-p))/n
            la=tf.reduce_sum(M*tf.nn.sigmoid_cross_entropy_with_logits(A,a))/(tf.reduce_sum(M)+1); l=lk+2*la
        gr=g.gradient(l,m.trainable_variables); gr,_=tf.clip_by_global_norm(gr,5.); o.apply_gradients(zip(gr,m.trainable_variables))
        for e,v in zip(E,m.weights): e.assign(e*.998+v*.002 if e.dtype==tf.float32 else v)
        return lk,la
    t=time.time(); S=[]
    for i in range(N):
        S.append([float(v) for v in s(*q.get())])
        if i%100==99: print(i+1,np.round(np.mean(S[-100:],0),4),'%.0f s'%(time.time()-t),flush=True)
        if i%1000==999 or i==N-1:
            alt=[v.numpy() for v in m.weights]; [v.assign(e) for v,e in zip(m.weights,E)]; m.save_weights(name+'.weights.h5'); [v.assign(e) for v,e in zip(m.weights,alt)]
