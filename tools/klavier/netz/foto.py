"""Aus einer sauberen Seite ein Handyfoto machen: Perspektive, Wölbung, Schatten, Unschärfe, Rauschen, JPEG."""
import cv2,numpy as np,sys,glob,os,json
def foto(im,seed,stark=1.,lang=2600):
    r=np.random.RandomState(seed); u=r.uniform; h,w=im.shape[:2]; F=lang/max(h,w)/1.16; W,H=int(w*F*1.16),int(h*F*1.16)
    X,Y=np.meshgrid(np.linspace(-1,1,W,dtype=np.float32),np.linspace(-1,1,H,dtype=np.float32))
    th=np.deg2rad(u(-3.5,3.5)*stark); p1,p2=u(-.06,.06)*stark,u(-.08,.08)*stark; q=1+p1*X+p2*Y; X2=(X*np.cos(th)*1.0+Y*np.sin(th)*H/W)/q; Y2=(-X*np.sin(th)*W/H+Y*np.cos(th))/q
    a,b,c=u(-.018,.018)*stark,u(-.01,.01)*stark,u(0,6.28); Y3=Y2+a*(X2**2)+b*np.sin(X2*3.5+c); X3=X2
    mx=((X3*1.16+1)/2*w).astype(np.float32); my=((Y3*1.16+1)/2*h).astype(np.float32); s=w/W; im2=cv2.GaussianBlur(im,(0,0),max(.01,.42*s)) if s>1 else im
    a=cv2.remap(im2,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=int(u(60,150))).astype(np.float32)
    a=30+a*(225/255.)*u(.8,.98); licht=1-u(.1,.45)*stark*(X*np.cos(c)+Y*np.sin(c)+1)/2; a=a*licht
    if r.rand()<.5: g=(X*u(-1,1)+Y*u(-1,1)+u(-.4,.4)); a=a*(1-u(.1,.35)*stark/(1+np.exp(-g*25)))
    a=cv2.GaussianBlur(a,(0,0),u(.4,1.1)*stark+.05); a+=r.randn(H,W)*u(2,6)*stark; a=np.clip(a,0,255).astype(np.uint8); return cv2.imdecode(cv2.imencode('.jpg',a,[1,int(u(60,90))])[1],0)
if __name__=='__main__':
    os.makedirs('fotos',exist_ok=True)
    for i,f in enumerate(sorted(glob.glob('ly/*.png'))):
        n=os.path.basename(f)[:-4]; im=cv2.imread(f,0)
        for k,(st,l) in {'a':(0.0,2600),'b':(1.,2600),'c':(1.4,2100)}.items():
            o=foto(im,i*7+ord(k),st,l) if st else cv2.resize(im,None,fx=.72,fy=.72,interpolation=cv2.INTER_AREA); cv2.imwrite(f'fotos/{n}-{k}.png',o); open(f'fotos/{n}-{k}.raw','wb').write(np.array(o.shape[::-1],np.int32).tobytes()+o.tobytes())
