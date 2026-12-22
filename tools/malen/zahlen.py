"""Schritt 2 für „Malen nach Zahlen“: aus den Tierbildern von rendern.mjs werden Flächen mit wenigen Farben.
Aufruf: python3 tools/malen/zahlen.py <ordner mit den PNG-Bildern>   (braucht: numpy scipy opencv-python-headless)
Schreibt malen/zahlen.js. Je Bild und Stufe: p Farben, a Bogenstücke, r Flächen [Farbe, x, y, Platz für die Zahl, Bögen], f Augen/Nase."""
import cv2,numpy as np,json,sys,os
from scipy import ndimage as ndi
S=1000
LV={1:dict(k=4,sig=9,rad=24,area=3800),2:dict(k=7,sig=5,rad=14,area=1300),3:dict(k=10,sig=3.2,rad=9.5,area=560)}
def hexrgb(h): return [int(h[i:i+2],16) for i in (1,3,5)]
def scene(name,lv):
    """selbst gezeichneter Hintergrund aus einfachen Formen; 4-fach groesser gemalt, Farbindex je Punkt"""
    pal=[];M=np.zeros((S,S),np.int32)
    def col(h):
        if h not in pal: pal.append(h)
        return pal.index(h)
    sky,g1,g2,deco,ex=SC[name]
    M[:]=col(sky)
    X,Y=np.meshgrid(np.arange(S),np.arange(S))
    if lv==3:   # Himmel in Streifen
        r,g,b=hexrgb(sky);mx=lambda t:'#%02x%02x%02x'%tuple(int(v+(255-v)*t) if t>0 else int(v*(1+t)) for v in (r,g,b))
        hs=cv2.cvtColor(np.uint8([[[r,g,b]]]),cv2.COLOR_RGB2HSV)[0,0].astype(float);hs[1]=min(255,hs[1]*1.7+14);hs[2]*=.98 if name!='owl' else .8;M[Y<170+30*np.sin(X/120.)]=col('#%02x%02x%02x'%tuple(int(v) for v in cv2.cvtColor(np.uint8([[hs]]),cv2.COLOR_HSV2RGB)[0,0]));M[Y>420+36*np.sin(X/170.+2)]=col(mx(.45 if name!='owl' else .16))
    if lv>=2:
        M[Y>690+45*np.sin(X/150.+1)]=col(g2)
    M[Y>800+28*np.sin(X/190.+(3 if name in 'cat cow owl dog' else 0))]=col(g1)
    def circ(cx,cy,r,h,ry=None): M[((X-cx)/r)**2+((Y-cy)/(ry or r))**2<1]=col(h)
    if deco=='sun':
        circ(130 if ex else 865,135,82 if lv<3 else 74,'#ffd23f')
    if deco=='moon':
        circ(130 if ex else 865,140,85,'#fff0a8')
    if 1:
        a,b=(840,150) if ex or deco is None else (150,190)
        for dx,dy,r in((-62,14,40),(0,-8,58),(62,14,42)): circ(a+dx,b+dy,r,'#ffffff' if deco!='moon' else '#5a6bb0')
        M[(abs(X-a)<62)&(Y>b+5)&(Y<b+55)]=col('#ffffff' if deco!='moon' else '#5a6bb0')
    if lv>=2:
        fl=[] if name in('penguin','flamingo','swan') else [(90,900),(905,915)] if lv==2 else [(80,890),(915,900),(205,950),(800,955)]
        for i,(x,y) in enumerate(fl):
            if name in('flamingo','swan'): circ(x,y+18,66 if lv==2 else 54,'#59b36a',24)
            h=['#ff7eb6','#ffd23f'][i%2]; r=22 if lv==3 else 26
            for t in range(5): circ(x+r*1.15*np.cos(t*1.2566-1.57),y+r*1.15*np.sin(t*1.2566-1.57),r*.85,h)
            circ(x,y,r*.72,['#ffd23f','#ff7eb6'][i%2])
    return M,pal
SC={ # Himmel, Boden, Huegel, Sonne/Mond, linke Seite?
 'parrot':('#bfe8ff','#7ccb62','#a8dd8a','sun',0),'cat':('#cfeeff','#86cf6b','#b4e29a','sun',0),'panda':('#d8f3df','#79c765','#a6db8f','sun',0),
 'penguin':('#8fd0ff','#f2f8ff','#b9dcf7','sun',1),'koala':('#ffe9c9','#93cf6d','#bfe39a','sun',0),'rooster':('#c9ecff','#e2c27c','#9fd97f','sun',1),
 'tiger':('#d4f1dc','#74c05d','#9fd685','sun',0),'flamingo':('#c5ecff','#5fbfe6','#93d3a2','sun',1),'cow':('#c4eaff','#80cc62','#aede90','sun',1),
 'owl':('#33428a','#4a7a55','#3c5f7a','moon',1),'pig':('#c9ecff','#c79a68','#9fd97f','sun',1),'horse':('#ffe3c2','#a8cf6a','#d3dd8d','sun',1),
 'dog':('#c4eaff','#80cc62','#aede90','sun',0),'swan':('#a8dcff','#69b9ea','#9fd98a','sun',0)}
CROP={'tiger':(170,20,480),'owl':(225,25,480),'horse':(85,30,480),'dog':(165,15,480),'cow':(75,30,500)}
EY={ # Auge: x,y,r,Iris(0=schwarz),weisser Rand ; N=Nase/Schnabel-Ellipse ; L=Linie
 'parrot':[('E',340,157,15,'#f08a24',0)],
 'cat':[('E',127,267,16,'#5fd06a',0),('E',222,272,20,'#5fd06a',0),('N',199,322,15,9,'#f07f98'),('L','M199 331V344Q178 362 165 350M199 344Q225 366 246 352')],
 'panda':[('E',455,285,12,0,1),('E',322,272,10,0,1),('N',337,361,29,17,'#23262d'),('L','M337 378V392Q320 402 312 394M337 392Q360 410 384 402')],
 'penguin':[('E',486,182,15,0,1),('E',350,171,11,0,1),('N',382,212,42,17,'#ff9a2e')],
 'koala':[('E',298,310,13,0,1),('E',458,320,16,0,1),('L','M352 440Q380 462 412 440')],
 'rooster':[('E',310,190,12,'#ffc23a',0)],
 'tiger':[('E',273,207,15,'#e9b93a',0),('E',378,207,17,'#e9b93a',0),('N',303,288,27,12,'#f08a94'),('L','M303 300V312Q280 334 258 320M303 312Q330 336 356 320')],
 'flamingo':[('E',353,92,9,'#ffd84a',0)],
 'cow':[('E',250,185,15,0,1),('N',113,278,9,12,'#b9707d'),('N',172,284,10,13,'#b9707d'),('L','M110 318Q150 338 200 316')],
 'owl':[('E',363,262,22,'#ffb02e',0),('E',485,262,29,'#ffb02e',0),('P','M398 296L420 330L398 372L380 330Z','#3f4650')],
 'pig':[('E',360,280,14,0,1),('E',204,268,8,0,1),('N',145,392,12,16,'#a85a66'),('N',198,395,14,17,'#a85a66'),('L','M170 455Q250 470 322 424')],
 'horse':[('E',234,170,14,0,1),('N',152,262,9,12,'#15171c')],
 'dog':[('E',247,150,14,0,1),('E',337,157,16,0,1),('N',240,214,29,20,'#26262c'),('L','M240 234V258Q225 270 210 262M240 258Q280 290 345 262')],
 'swan':[('E',314,139,10,0,1)]}
def details(name):
    import re
    if name in CROP: cx,cy,cs=CROP[name];f=1000/cs;tx=lambda x:(x-cx)*f;ty=lambda y:(y-cy)*f
    else: f=.9;tx=lambda x:x*.9+50;ty=lambda y:y*.9+45
    o=''
    for d in EY[name]:
        if d[0]=='E':
            _,x,y,r,ir,ring=d;x,y,r=tx(x),ty(y),r*f*1.12
            if ring:o+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r*1.32:.1f}" fill="#fff"/>'
            if ir:o+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r*1.12:.1f}" fill="#1a1d26"/><circle cx="{x:.0f}" cy="{y:.0f}" r="{r*.92:.1f}" fill="{ir}"/><circle cx="{x:.0f}" cy="{y:.0f}" r="{r*.55:.1f}" fill="#1a1d26"/>'
            else:o+=f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.1f}" fill="#1a1d26"/>'
            o+=f'<circle cx="{x-r*.32:.0f}" cy="{y-r*.36:.0f}" r="{r*.3:.1f}" fill="#fff"/>'
        elif d[0]=='N': o+=f'<ellipse cx="{tx(d[1]):.0f}" cy="{ty(d[2]):.0f}" rx="{d[3]*f:.1f}" ry="{d[4]*f:.1f}" fill="{d[5]}"/>'
        else:
            up=0;P=''
            for c,a in re.findall(r'([MLQVZ])([^MLQVZ]*)',d[1]):
                v=[float(t) for t in a.split()]
                P+=c+(' '.join(f'{(ty(t) if c=="V" or i%2 else tx(t)):.0f}' for i,t in enumerate(v)))
            o+=f'<path d="{P}" fill="{d[2]}"/>' if d[0]=='P' else f'<path d="{P}" fill="none" stroke="#1a1d26" stroke-width="{3.4*f if f<1 else 7:.1f}" stroke-linecap="round" stroke-linejoin="round"/>'
    return o
def lab(rgb): return cv2.cvtColor(np.asarray(rgb,np.uint8).reshape(-1,1,3),cv2.COLOR_RGB2LAB).reshape(-1,3).astype(np.float32)
def build(name,lv,src):
    P=LV[lv];im=cv2.imread(src,-1);rgb=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2RGB);al=im[...,3]
    
    if name in CROP:
        cx,cy,cs=CROP[name];m=np.float32([[S/cs,0,-cx*S/cs],[0,S/cs,-cy*S/cs]])
    else: m=np.float32([[.9,0,50],[0,.9,45]])
    rgb=cv2.warpAffine(rgb,m,(S,S),flags=cv2.INTER_AREA);al=cv2.warpAffine(al,m,(S,S))
    an=al>128
    n,cc,st,_=cv2.connectedComponentsWithStats(an.astype(np.uint8));an=np.isin(cc,[i for i in range(1,n) if st[i,4]>900])
    f=rgb.copy()
    for _ in range(3 if lv==3 else 6): f=cv2.bilateralFilter(f,9,28,9)
    hsv=cv2.cvtColor(f,cv2.COLOR_RGB2HSV).astype(np.float32);hsv[...,1]=np.clip(hsv[...,1]*1.2,0,255);hsv[...,2]=np.clip(255*(hsv[...,2]/255)**.72,0,255);f=cv2.cvtColor(hsv.astype(np.uint8),cv2.COLOR_HSV2RGB)
    L8=cv2.cvtColor(f,cv2.COLOR_RGB2LAB)
    if lv>1:  # mehr Schattierungen herausholen
        t=L8[...,0].copy();t[~an]=int(np.median(t[an]));e=cv2.createCLAHE(2.2 if lv==3 else 1.4,(5,5)).apply(t);e=cv2.bilateralFilter(e,9,24,9);L8[...,0]=np.where(an,e,t)
    L=L8.astype(np.float32);pts=L[an];w=np.float32([.75,1.35,1.35])
    cv2.setRNGSeed(3);rs=np.random.RandomState(1);sm=pts[rs.choice(len(pts),min(30000,len(pts)),False)]*w
    _,_,C=cv2.kmeans(sm,P['k'],None,(3,60,.2),6,cv2.KMEANS_PP_CENTERS)
    # fast gleiche Farben zusammenlegen
    C=list(C)
    while len(C)>3:
        D=[(np.linalg.norm(C[i]-C[j]),i,j) for i in range(len(C)) for j in range(i)];t=min(D)
        if t[0]>=(34 if lv==1 else 20 if lv==2 else 12): break
        C[t[2]]=(C[t[1]]+C[t[2]])/2;C.pop(t[1])
    C=np.array(C,np.float32);P=dict(P,k=len(C))
    d=((L[None]*w-C[:,None,None])**2).sum(-1) ; q=d.argmin(0)
    M,pal=scene(name,lv);nb=len(pal)
    cpal=cv2.cvtColor(np.clip(C/w,0,255).astype(np.uint8).reshape(1,-1,3),cv2.COLOR_LAB2RGB)
    hs=cv2.cvtColor(cpal,cv2.COLOR_RGB2HSV).astype(np.float32);v=hs[...,2]/255;hs[...,1]=np.clip(hs[...,1]*np.where(hs[...,1]>60,1.12,.8),0,255);hs[...,2]=255*np.clip(v**np.where(hs[...,1]>60,.62,np.where(v<.32,1.0,.8))*1.02,0,1)
    cpal=cv2.cvtColor(hs.astype(np.uint8),cv2.COLOR_HSV2RGB)[0]
    # Klassen im Tier glaetten (nur innerhalb)
    ms=an.astype(np.float32);den=cv2.GaussianBlur(ms,(0,0),P['sig'])+1e-6
    sc=np.stack([cv2.GaussianBlur(((q==i)&an).astype(np.float32),(0,0),P['sig'])/den for i in range(P['k'])]);qs=sc.argmax(0)
    sil=cv2.GaussianBlur(ms,(0,0),2.2 if lv>1 else 3.5)>.5
    lab_=np.where(sil,qs+nb,M)
    allp=[tuple(hexrgb(h)) for h in pal]+[tuple(int(v) for v in c) for c in cpal]
    LP=lab(allp)
    # Augen und andere kleine dunkle/helle Punkte bleiben als fertige Details stehen
    fine=np.stack([cv2.GaussianBlur(((q==i)&an).astype(np.float32),(0,0),1.6) for i in range(P['k'])]).argmax(0)
    def comps(mp):
        out=np.zeros((S,S),np.int32);n=0;cl=[]
        for c in np.unique(mp):
            cc,k=ndi.label(mp==c);out[cc>0]=cc[cc>0]+n;n+=k;cl+=[c]*k
        return out,cl
    # zu kleine Flaechen in die aehnlichste Nachbarflaeche geben, die kleinste zuerst
    for it in range(400):
        R,cl=comps(lab_);n=len(cl);ar=np.bincount(R.ravel(),minlength=n+1)
        pad=np.zeros((S,S),bool);ed=np.zeros((S,S),bool)
        ed[:,1:]|=R[:,1:]!=R[:,:-1];ed[1:]|=R[1:]!=R[:-1];ed[:,:-1]|=R[:,1:]!=R[:,:-1];ed[:-1]|=R[1:]!=R[:-1]
        dt=cv2.distanceTransform((~ed).astype(np.uint8),cv2.DIST_L2,5);mr=ndi.maximum(dt,R,np.arange(n+1))
        bad=[i for i in range(1,n+1) if mr[i]<P['rad'] or ar[i]<P['area']]
        if not bad: break
        bad.sort(key=lambda i:ar[i]);done=set()
        A=np.concatenate([np.stack([R[:,1:].ravel(),R[:,:-1].ravel()],1),np.stack([R[1:].ravel(),R[:-1].ravel()],1)]);A=A[A[:,0]!=A[:,1]];A=np.concatenate([A,A[:,::-1]])
        order=np.argsort(A[:,0],kind='stable');A=A[order];ix=np.searchsorted(A[:,0],np.arange(n+2));sl=ndi.find_objects(R)
        for i in bad[:max(1,len(bad)//2)]:
            nbx=A[ix[i]:ix[i+1],1]
            u,c=np.unique(nbx,return_counts=True)
            if any(x in done for x in u) or not len(u): continue
            isan=cl[i-1]>=nb
            best=min(range(len(u)),key=lambda t:np.linalg.norm((LP[cl[i-1]]-LP[cl[u[t]-1]])*w)-60*c[t]/c.sum()+(90 if (cl[u[t]-1]>=nb)!=isan else 0))
            s=sl[i-1];sub=lab_[s];sub[R[s]==i]=cl[u[best]-1];done.add(i)
    R,cl=comps(lab_);n=len(cl)
    # Farben des Tiers, die der Hintergrund fast gleich hat, teilen sich den Farbtopf
    for c in range(nb,len(allp)):
        if nb<2: break
        t=min(range(3 if lv==3 else 1,nb),key=lambda b:np.linalg.norm(LP[c]-LP[b]))
        if np.linalg.norm(LP[c]-LP[t])<9: cl=[t if v==c else v for v in cl]
    fx=details(name)
    return R,cl,allp,fx,rgb
def arcs(R):
    """Grenzen der Flaechen als gemeinsame Bogenstuecke zwischen Knotenpunkten"""
    H=R[::2,::2];h,w=H.shape;Q=np.zeros((h+2,w+2),np.int32);Q[1:-1,1:-1]=H
    adj={}
    def add(a,b,l,r): adj.setdefault(a,[]).append((b,l,r));adj.setdefault(b,[]).append((a,r,l))
    ys,xs=np.nonzero(Q[:,1:]!=Q[:,:-1])
    for y,x in zip(ys,xs): add((x+1,y),(x+1,y+1),Q[y,x+1],Q[y,x])   # nach unten: links = rechtes Feld (y nach unten)
    ys,xs=np.nonzero(Q[1:]!=Q[:-1])
    for y,x in zip(ys,xs): add((x,y+1),(x+1,y+1),Q[y,x],Q[y+1,x])
    def rm(a,b):
        adj[a]=[e for e in adj[a] if e[0]!=b];adj[b]=[e for e in adj[b] if e[0]!=a]
    deg={p:len(v) for p,v in adj.items()};out=[]
    corner={(1,1),(w+1,1),(1,h+1),(w+1,h+1)}
    def walk(s):
        b,l,r=adj[s][0];pt=[s,b];rm(s,b)
        while deg[pt[-1]]==2 and pt[-1]!=s and pt[-1] not in corner:
            nx=adj[pt[-1]][0][0];rm(pt[-1],nx);pt.append(nx)
        out.append((pt,int(l),int(r)))
    for p in list(adj):
        if deg[p]!=2 or p in corner:
            while adj[p]: walk(p)
    for p in list(adj):
        while adj[p]: walk(p)
    res=[]
    for pt,l,r in out:
        a=np.array(pt,np.float64);closed=pt[0]==pt[-1];border=l==0 or r==0
        if not border and len(a)>4:
            sg=2.6
            if closed: b=ndi.gaussian_filter1d(a[:-1],sg,axis=0,mode='wrap');b=np.vstack([b,b[:1]])
            else:
                b=ndi.gaussian_filter1d(np.vstack([2*a[0]-a[1:9][::-1],a,2*a[-1]-a[-9:-1][::-1]]) if len(a)>9 else a,sg,axis=0,mode='nearest')
                if len(a)>9: b=b[8:-8]
                b[0]=a[0];b[-1]=a[-1]
            a=b
        a=(a-1)*2
        a=cv2.approxPolyDP(a.astype(np.float32).reshape(-1,1,2),1.1,False)[:,0] if len(a)>2 else a
        if closed and len(a)<4: a=(np.array(pt,float)-1)*2
        a=np.rint(a).astype(int);a[0]=(pt[0][0]*2-2,pt[0][1]*2-2) if not closed else a[0];a[-1]=(pt[-1][0]*2-2,pt[-1][1]*2-2) if not closed else a[0]
        res.append((a,l,r))
    return res
def pack(R,cl,pal,fx):
    A=arcs(R);n=len(cl);seg=[]
    for a,l,r in A: seg.append(' '.join(map(str,[a[0][0],a[0][1]]+np.diff(a,axis=0).ravel().tolist())))
    use=sorted(set(cl));rn={c:i for i,c in enumerate(use)};regs=[]
    import re
    mask=np.ones((S,S),np.uint8)
    for x,y,r in re.findall(r'cx="(-?\d+)" cy="(-?\d+)" r="([\d.]+)"',fx): cv2.circle(mask,(int(x),int(y)),int(float(r))+4,0,-1)
    for x,y,r,q in re.findall(r'cx="(-?\d+)" cy="(-?\d+)" rx="([\d.]+)" ry="([\d.]+)"',fx): cv2.ellipse(mask,(int(x),int(y)),(int(float(r))+4,int(float(q))+4),0,0,360,0,-1)
    for i in range(1,n+1):
        E=[]
        for k,(a,l,r) in enumerate(A):
            if l==i: E.append((tuple(a[0]),tuple(a[-1]),k+1))
            if r==i: E.append((tuple(a[-1]),tuple(a[0]),-(k+1)))
        loops=[]
        while E:
            s,e,k=E.pop();lp=[k]
            while e!=s:
                j=next(j for j,x in enumerate(E) if x[0]==e);_,e,k=E.pop(j);lp.append(k)
            loops.append(lp)
        g=(R==i).astype(np.uint8);h=g*mask;g=h if h.any() and cv2.distanceTransform(np.pad(h,1),cv2.DIST_L2,3).max()>8 else g
        d=cv2.distanceTransform(np.pad(g,1),cv2.DIST_L2,5)[1:-1,1:-1];y,x=np.unravel_index(d.argmax(),d.shape)
        regs.append([rn[cl[i-1]],int(x),int(y),int(d[y,x]),';'.join(','.join(map(str,l)) for l in loops)])
    return dict(p=['#%02x%02x%02x'%tuple(pal[c]) for c in use],a=seg,r=regs,f=fx)
N=[('parrot','Papagei','🦜'),('cat','Katze','🐈'),('penguin','Pinguin','🐧'),('koala','Koala','🐨'),('panda','Panda','🐼'),('rooster','Hahn','🐓'),('flamingo','Flamingo','🦩'),
   ('pig','Schwein','🐖'),('horse','Pferd','🐎'),('cow','Kuh','🐄'),('swan','Schwan','🦢'),('dog','Hund','🐕'),('tiger','Tiger','🐅'),('owl','Eule','🦉')]
def job(t):
    n,l,o=t;cv2.setNumThreads(1);R,cl,p,fx,_=build(n,l,os.path.join(o,n+'.png'));return n,l,pack(R,cl,p,fx)
if __name__=='__main__':
    from concurrent.futures import ProcessPoolExecutor
    out={k:dict(n=n,e=e,l=[]) for k,n,e in N}
    with ProcessPoolExecutor(os.cpu_count()) as ex:
        for n,l,d in ex.map(job,[(k,l,sys.argv[1]) for k,_,_ in N for l in(1,2,3)]): out[n]['l'].append(d);print(n,l,len(d['r']),'Flächen',len(d['p']),'Farben')
    z=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../malen/zahlen.js')
    open(z,'w').write('/* Malen nach Zahlen: aus den freien 3D-Tieren (Mint, CC0) berechnet. Erzeugt von tools/malen/zahlen.py, nicht von Hand ändern. */\nwindow.LZ_ZAHLEN='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
