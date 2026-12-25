import numpy as np, cv2, random, pickle, glob
H=192; NK,NA=34,8; NB={0,1,2}
def aug(st,z,W,rng=random):
    f=rng.uniform
    sx=f(.86,1.16); sy=f(.95,1.05); th=np.deg2rad(f(-1.1,1.1)); w=st.shape[1]; cx=f(0,max(1,w)); dy=f(-1.6,1.6); amp=f(0,1.4); per=f(150,700); ph=f(0,6.28); sh=f(-.12,.12)
    X,Y=np.meshgrid(np.arange(W,dtype=np.float32)-W/2,np.arange(H,dtype=np.float32)-H/2)
    Yq=Y-dy-amp*np.sin(X/per*6.28+ph); Xs=X
    u=(Xs+sh*Yq)/sx; v=Yq/sy; mx=u*np.cos(th)+v*np.sin(th)+cx; my=-u*np.sin(th)+v*np.cos(th)+H/2
    a=cv2.remap(st,mx.astype(np.float32),my.astype(np.float32),cv2.INTER_LINEAR,borderValue=0).astype(np.float32)/255
    out=[]
    for k,x,y,at in z:
        p,q=x-cx,y-H/2; u=p*np.cos(th)-q*np.sin(th); v=p*np.sin(th)+q*np.cos(th); yy=v*sy
        xx=u*sx-sh*yy; yy=yy+dy+amp*np.sin(xx/per*6.28+ph); xx+=W/2; yy+=H/2
        if -4<xx<W+4 and -4<yy<H+4: out.append((k,xx,yy,at))
    r=rng.random()
    if r<.25: a=cv2.dilate(a,np.ones((2,2),np.uint8))*f(.4,1)+a*0+0 if r<.1 else np.maximum(a,cv2.dilate(a,np.ones((2,2),np.uint8))*f(.3,.8))
    elif r<.45: a=np.clip((a-f(.05,.3))*1.3,0,1)
    if rng.random()<.8: a=cv2.GaussianBlur(a,(0,0),f(.3,1.25) if rng.random()<.8 else f(1.2,1.9))
    if rng.random()<.1: a=cv2.blur(a,(rng.choice([1,3]),rng.choice([1,3,3])))
    if rng.random()<.15: q=f(.5,.8); a=cv2.resize(cv2.resize(a,None,fx=q,fy=q,interpolation=cv2.INTER_AREA),(W,H),interpolation=cv2.INTER_LINEAR)
    a=a*f(.6,1.15)
    if rng.random()<.5: a=a*cv2.resize(np.random.uniform(.65,1.1,(rng.randint(2,4),rng.randint(2,6))).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
    if rng.random()<.7: n=np.random.randn(H,W).astype(np.float32); n=n if rng.random()<.5 else cv2.GaussianBlur(n,(0,0),f(.6,1.5))*2; a=a+n*f(0,.09)
    if rng.random()<.35: a=a+cv2.resize(np.random.uniform(0,f(.02,.25),(rng.randint(2,5),rng.randint(2,8))).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
    if rng.random()<.1: a=(a>f(.3,.55)).astype(np.float32)
    if rng.random()<.1: # Kratzer, Bleistift, Schmutz
        for _ in range(rng.randint(1,4)): p=(rng.randint(0,W),rng.randint(0,H)); cv2.line(a,p,(p[0]+rng.randint(-40,40),p[1]+rng.randint(-40,40)),f(.2,.7),1)
    return np.clip(a,0,1.2).astype(np.float32),out
G=np.exp(-((np.arange(-3,4)[:,None])**2+(np.arange(-3,4)[None])**2)/(2*.85**2)).astype(np.float32)
def ziel(z,W):
    h,w=H//2,W//2; K=np.zeros((h+6,w+6,NK),np.float32); A=np.zeros((h,w,NA),np.float32); M=np.zeros((h,w,1),np.float32)
    for k,x,y,at in z:
        c=int(x/2),int(y/2)
        if not(0<=c[0]<w and 0<=c[1]<h): continue
        s=K[c[1]:c[1]+7,c[0]:c[0]+7,k]; np.maximum(s,G,out=s)
        if k in NB or 4<=k<=8:
            for dy in(-1,0,1):
                for dx in(-1,0,1):
                    X,Y=c[0]+dx,c[1]+dy
                    if 0<=X<w and 0<=Y<h and(M[Y,X,0]==0 or dx==dy==0): M[Y,X,0]=1 if k in NB else .5; A[Y,X]=0; A[Y,X,at]=1
    return K[3:-3,3:-3],A,M
