"""Erzeugt zufällige Notenblätter (Verovio) und dazu die richtige Lösung: gerade Streifen je Notensystem und Ort jedes Zeichens."""
import verovio, random, re, numpy as np, xml.etree.ElementTree as ET, resvg_py, io, sys
from PIL import Image
S=8; UP=12; H=24*S          # Kästchenhöhe der Linien im Netz, Höhe des Streifens
KL=['nb','nh','nw','grace','rw','rh','r4','r8','r16','sh','fl','na','cG','cF','cC','bar','dbl','end','repL','repR','d0','d1','d2','d3','d4','d5','d6','d7','d8','d9','dC','dCut','trip','ott']
KI={k:i for i,k in enumerate(KL)}
AT=['fl1','fl2','fl3','dot','dot2','up','down','tie']   # Eigenschaften an Notenköpfen (und Punkt an Pausen)
FONTS=['Leipzig','Bravura','Gootville','Leland','Petaluma']
STEP='cdefgab'
SCHRIFT=['Bitstream Charter', 'C059', 'Caladea', 'Carlito', 'Courier 10 Pitch', 'D050000L', 'DejaVu Sans', 'DejaVu Serif', 'Droid Sans Fallback', 'FreeSans', 'FreeSerif', 'IPAGothic', 'IPAPGothic', 'Inter', 'Inter Display', 'Latin Modern Roman', 'Latin Modern Roman Caps', 'Latin Modern Roman Demi', 'Latin Modern Roman Dunhill', 'Latin Modern Roman Slanted', 'Latin Modern Roman Unslanted', 'Latin Modern Sans', 'Latin Modern Sans Demi Cond', 'Latin Modern Sans Quotation', 'Liberation Sans', 'Liberation Serif', 'Loma', 'Nimbus Roman', 'Nimbus Sans', 'Nimbus Sans Narrow', 'P052', 'TeX Gyre Adventor', 'TeX Gyre Bonum', 'TeX Gyre Chorus', 'TeX Gyre Cursor', 'TeX Gyre Heros', 'TeX Gyre Heros Cn', 'TeX Gyre Pagella', 'TeX Gyre Schola', 'TeX Gyre Termes', 'URW Bookman', 'URW Gothic', 'Unifont', 'Unifont CSUR', 'Unifont Sample', 'Unifont Upper', 'Unifont\\-JP', 'WenQuanYi Zen Hei', 'WenQuanYi Zen Hei Sharp', 'Z003']
GL={'E050':'cG','E052':'cG','E053':'cG','E062':'cF','E064':'cF','E05C':'cC','E262':'sh','E260':'fl','E261':'na','E4E3':'rw','E4E4':'rh','E4E5':'r4','E4E6':'r8','E4E7':'r16','E08A':'dC','E08B':'dCut'}
for i in range(10): GL['E08%d'%i]='d%d'%i
def rnd(p): return random.random()<p
class Blatt:
    def __init__(s):
        s.n=0; s.info={}; s.ties=[]
    def nid(s,p='x'): s.n+=1; return f'{p}{s.n}'
def pn(d): return STEP[d%7],d//7
def dauer(rest,denom,eins):
    """zerlegt eine Taktlänge (in 32steln) zufällig in Notenwerte; Rückgabe [(dur,dots,len)]"""
    pass
W32={1:32,2:16,4:8,8:4,16:2,32:1}
def fuelle(L,beat,dichte,punkt):
    out=[]; pos=0
    while pos<L:
        r=L-pos; op=[]
        for d,l in W32.items():
            w={1:.25,2:1,4:3*(1.3-dichte),8:3.2*dichte+.3,16:1.6*dichte**2+.05,32:.12*dichte**3}[d]
            if l<=r and pos%min(l,beat)==0: op.append((w,d,0,l))
            if d<=16 and l*3//2<=r and l%2==0 and pos%l==0: op.append((w*punkt,d,1,l*3//2))
        ps=sum(o[0] for o in op); z=random.random()*ps
        for o in op:
            z-=o[0]
            if z<=0: break
        _,d,p,l=o
        if d>=8 and pos%beat==0 and rnd(.75):           # Gruppen bis zum nächsten Schlag gleich halten
            k=min(r,beat)//l if p==0 else 1
            if p==0 and l*k==min(r,beat):
                out+= [(d,0,l)]*k; pos+=l*k; continue
        if p and d>=4 and rnd(.8):                       # punktiert plus Rest
            q=l//3
            if pos+l+q<=L and q in(1,2,4): out+=[(d,1,l),({1:32,2:16,4:8}[q],0,q)]; pos+=l+q; continue
        out.append((d,p,l)); pos+=l
    return out
def stimme(b,L,beat,mitte,spann,dichte,punkt,akk,pause,stem,accp,fing,kette,trip,lied,stacc,grace):
    ev=fuelle(L,beat,dichte,punkt); x=''; pos=0; last=mitte+random.randint(-3,3); offen=False; i=0; erste=True; letzte=None
    def note(idn,d,extra='',acc=True):
        p,o=pn(d); a=''
        if acc and rnd(accp): a=f' accid="{random.choice("snfsnf")}"'
        return f'<note xml:id="{idn}" pname="{p}" oct="{o}"{a}{extra}'
    while i<len(ev):
        d,p,l=ev[i]
        # Triole aus einem Viertel
        if d==4 and p==0 and rnd(trip):
            sp=f' stem.dir="{stem}"' if stem else ''; bv='true' if rnd(.4) else 'false'; x+=f'<tuplet num="3" numbase="2" bracket.visible="{bv}"><beam>'
            for _ in range(3):
                last=max(mitte-spann,min(mitte+spann,last+random.randint(-2,2))); idn=b.nid('n'); b.info[idn]=dict(d=8,p=0); x+=note(idn,last,f' dur="8"{sp}/>',False).replace('/>/>','/>')
            x+='</beam></tuplet>'; pos+=l; i+=1; letzte=None; continue
        beam=d>=8 and i+1<len(ev) and ev[i+1][0]>=8 and (pos//beat==(pos+l)//beat) and rnd(kette)
        if d>=8 and not offen and beam: x+='<beam>'; offen=True
        sp=f' stem.dir="{stem}"' if stem else ''; dt=f' dots="{p}"' if p else ''
        if rnd(pause) and not(erste and rnd(.7)):
            idn=b.nid('r'); b.info[idn]=dict(d=d,p=p); x+=f'<rest xml:id="{idn}" dur="{d}"{dt}/>'; letzte=None
        else:
            if grace and rnd(.05): idn=b.nid('g'); x+=note(idn,last+1,' dur="8" grace="unacc"/>',False).replace('/>/>','/>')
            step=random.choice([0,0,1,-1,1,-1,1,-1,2,-2,3,-3,4,-4,7,-7]) if not rnd(.05) else random.randint(-10,10)
            last+=step
            if last<mitte-spann or last>mitte+spann: last=mitte+random.randint(-2,2)
            ar=' artic="stacc"' if rnd(stacc) else ' artic="acc"' if rnd(stacc*.3) else ''; k=1
            if rnd(akk): k=random.choice([2,2,3,3,4])
            ly=''
            if lied: ly=f'<verse n="1"><syl>{random.choice(WORT)}</syl></verse>'
            ds=[last]
            while len(ds)<k: ds.append(ds[-1]+random.choice([1,2,2,2,3,3,4,5]))
            ds=[q for q in ds if q<=mitte+spann+3]; ids=[]
            if len(ds)==1:
                idn=b.nid('n'); b.info[idn]=dict(d=d,p=p); x+=note(idn,ds[0],f' dur="{d}"{dt}{sp}{ar}')+(f'>{ly}</note>' if ly else '/>'); ids=[(idn,ds[0])]
            else:
                x+=f'<chord xml:id="{b.nid("c")}" dur="{d}"{dt}{sp}{ar}>'
                for q in ds: idn=b.nid('n'); b.info[idn]=dict(d=d,p=p); x+=note(idn,q)+'/>'; ids.append((idn,q))
                x+=ly+'</chord>'
            if letzte and rnd(.07):                       # Haltebogen: Tonhöhen der vorigen Note übernehmen
                pass
            if fing and rnd(fing): b.extra.append(('fing',ids[0][0],random.randint(1,5)))
            b.kette.append([i_ for i_,_ in ids]+[tuple(q for _,q in ids)]); letzte=ids
        if offen and not beam: x+='</beam>'; offen=False
        pos+=l; i+=1; erste=False
    if offen: x+='</beam>'
    return x
WORT='la Häns- chen klein ging al- lein in die wei- te Welt hin- ein Fuchs du hast mor- gen kommt der Mai Son- ne und Mond Schnee ist ge- fal- len Kin- der sum bim bam o du dor- mez vous Frè- re'.split()
CH='C G F Am Dm Em G7 C7 D7 Bb A7 E7 Gm Fmaj7 Bm F#m Eb'.split()
def mei():
    b=Blatt(); klav=rnd(.72); key=random.choice([0,0,0,1,1,2,3,4,5,-1,-1,-2,-3,-4,-5]); mc,mu=random.choice([(4,4)]*5+[(3,4)]*4+[(2,4)]*3+[(6,8)]*3+[(3,8),(9,8),(12,8),(2,2),(5,4),(6,4)])
    L=mc*32//mu; beat=12 if mu==8 and mc%3==0 else 32//mu if mu<8 else 4
    nt=random.randint(6,16); sym=''
    if (mc,mu)==(4,4) and rnd(.4): sym=' meter.sym="common"'
    if (mc,mu)==(2,2) and rnd(.6): sym=' meter.sym="cut"'
    dichte=random.choice([.15,.35,.5,.7,.9]); punkt=random.choice([.05,.2,.5]); akk=random.choice([0,.1,.3,.6]); pause=random.choice([.03,.1,.2]); accp=random.choice([0,.03,.08,.2]); kette=random.choice([.8,1,1]); fing=random.choice([0,.2,.6,.95]); trip=random.choice([0,0,0,.1]); lied=(not klav or rnd(.3)) and rnd(.4); stacc=random.choice([0,0,0,.15,.4]); grace=rnd(.12); zwei=random.choice([0,0,.15,.5]); harm=rnd(.25); dyn=rnd(.5)
    cl=[('G',2),('F',4)] if klav else [random.choice([('G',2)]*7+[('F',4)]*3+[('C',3)]*2+[('C',4)])]
    if klav and rnd(.12): cl[1]=('G',2)
    if klav and rnd(.05): cl[0]=('F',4)
    ks=f'{abs(key)}{"s" if key>0 else "f"}' if key else '0'
    sd=''.join(f'<staffDef n="{i+1}" lines="5" clef.shape="{c}" clef.line="{l}"/>' for i,(c,l) in enumerate(cl))
    mitte={'G':34,'F':22,'C':28 if cl[0]!=('C',4) else 26}; body=''; b.kette_alle=[]; ex_all=''; cur=[c for c,_ in cl]
    head=f'<scoreDef keysig="{ks}" meter.count="{mc}" meter.unit="{mu}"{sym}><staffGrp'+(' symbol="brace" bar.thru="true"' if klav else '')+f'>{sd}</staffGrp></scoreDef>'
    auf=rnd(.2) and L>8; b.voll={}
    vor={}
    for t in range(nt):
        LL=4*random.randint(1,max(1,L//4-1)) if auf and t==0 else L
        at=''
        if t==nt-1: at=random.choice([' right="end"',' right="end"',' right="rptend"',' right="dbl"'])
        elif rnd(.06): at=' right="rptend"'
        elif rnd(.05): at=' left="rptstart"' if t else ''
        elif rnd(.04): at=' right="dbl"'
        ms=f'<measure xml:id="{b.nid("m")}" n="{t+1}"{at}>'; b.extra=[]
        if t and rnd(.02):
            k2=random.choice([0,1,2,3,-1,-2,-3]); body+=f'<scoreDef keysig="{abs(k2)}{"s" if k2>0 else "f"}"/>' if k2 else '<scoreDef keysig="0"/>'
        if t and rnd(.02): 
            pass
        for i,_ in enumerate(cl):
            ms+=f'<staff n="{i+1}">'; sp=random.choice([4,6,8,10]); m=mitte[cur[i]]+random.choice([-2,-1,0,0,1,2]); nst=2 if rnd(zwei) and LL==L else 1
            if klav and rnd(.03) and LL==L: ms+=f'<layer n="1"><mRest xml:id="{b.nid("w")}"/></layer></staff>'; vor.pop((i,1),None); continue
            for v in range(nst):
                b.kette=[]; q=stimme(b,LL,beat,m+(4 if v==0 else -4)*(nst==2),sp if nst==1 else 4,dichte if i==0 or rnd(.3) else dichte*.5,punkt,akk if nst==1 else akk*.4,pause,('up','down')[v] if nst==2 else None,accp,fing if i==0 or rnd(.7) else 0,kette,trip,lied and i==0 and v==0,stacc,grace)
                cc=''
                if v==0 and rnd(.03) and cur[i]!='C': 
                    neu='F' if cur[i]=='G' else 'G'; cc=f'<clef xml:id="{b.nid("k")}" shape="{neu}" line="{2 if neu=="G" else 4}"/>'; cur[i]=neu
                ms+=f'<layer n="{v+1}">{q}{cc if v==0 and nst==1 else ""}</layer>'
                if cc and nst>1: cur[i]='F' if neu=='G' else 'G'
                # Haltebögen: gleiche Tonhöhe nacheinander
                K=(vor.get((i,v),[]))+b.kette
                for a,z in zip(K,K[1:]):
                    if a[-1]==z[-1] and rnd(.35):
                        for p,r in zip(a[:-1],z[:-1]): ms_t=f'<tie startid="#{p}" endid="#{r}"/>'; b.info[p]['tie']=1; b.extra.append(('raw',ms_t))
                vor[(i,v)]=b.kette[-1:]
                if len(b.kette)>2 and rnd(.25):
                    a=random.randrange(len(b.kette)-1); z=random.randrange(a+1,len(b.kette)); b.extra.append(('raw',f'<slur startid="#{b.kette[a][0]}" endid="#{b.kette[z][0]}"/>'))
            for v in range(nst,3): vor.pop((i,v),None)
            ms+='</staff>'
        for e in b.extra:
            if e[0]=='raw': ms+=e[1]
            else: ms+=f'<fing startid="#{e[1]}">{e[2]}</fing>'
        if harm and rnd(.7): ms+=f'<harm staff="1" tstamp="1">{random.choice(CH)}</harm>'
        if dyn and rnd(.25): ms+=f'<dynam staff="1" tstamp="1">{random.choice(["p","f","mf","mp","pp","ff","cresc.","dim.","dolce"])}</dynam>'
        if dyn and rnd(.08): ms+=f'<hairpin staff="1" tstamp="1" tstamp2="0m+{mc}" form="{random.choice(["cres","dim"])}"/>'
        if t==0 and rnd(.5): ms+=f'<tempo staff="1" tstamp="1">{random.choice(["Allegro","Andante","Moderato","Ruhig","Lebhaft","Langsam"])}</tempo>'
        if rnd(.02): ms+=f'<octave staff="1" tstamp="1" tstamp2="0m+{mc}" dis="8" dis.place="above"/>'
        if klav and rnd(.06): ms+='<pedal staff="2" tstamp="1" dir="down" place="below"/>'
        body+=ms+'</measure>'
    return b,f'<?xml version="1.0"?><mei xmlns="http://www.music-encoding.org/ns/mei" meiversion="5.0"><music><body><mdiv><score>{head}<section>{body}</section></score></mdiv></body></music></mei>'
verovio.enableLog(verovio.LOG_OFF)
TK=None
def fett(sv):
    """Fingersätze in vielen Ausgaben: fett, größer oder kleiner, andere Schrift"""
    if rnd(.25): return sv
    g=random.uniform(.8,1.35); w=random.choice(['bold','bold','normal','900']); st=random.choice(['normal','normal','normal','italic']); F=random.choice(SCHRIFT+['C059','C059','TeX Gyre Schola','P052','Nimbus Roman','Liberation Serif'])
    return re.sub(r'(class="fing">\s*<text[^>]*>\s*<tspan[^>]*>\s*<tspan) font-size="([\d.]+)px"',lambda m:f'{m[1]} font-size="{float(m[2])*g:.0f}px" font-weight="{w}" font-style="{st}" font-family="{F}"',sv)
def seite(b,m):
    """Bild (Tinte=1) und Lösung je System: Linien-y, x-Anfang und Ende, Zeichen"""
    global TK
    TK=TK or verovio.toolkit(); b_=random.choice([1200,1500,1900,2300])
    TK.setOptions(dict(pageWidth=b_,pageHeight=60000,scale=100,footer='none',header='none',adjustPageHeight=True,breaks='auto',font=random.choice(FONTS+['Bravura','Leland']),spacingLinear=random.uniform(.2,.4),spacingNonLinear=random.uniform(.45,.65),staffLineWidth=random.uniform(.1,.2),stemWidth=random.uniform(.15,.3),barLineWidth=random.uniform(.2,.45),beamMaxSlope=random.choice([5,10,20]),spacingStaff=random.randint(6,14),spacingSystem=random.randint(4,14),slurMidpointThickness=random.uniform(.4,.8),tieMidpointThickness=random.uniform(.3,.7),graceFactor=.7,dynamDist=1.0))
    if not TK.loadData(m): return None
    sv=TK.renderToSVG(1); w,h=[float(x) for x in re.search(r'width="([\d.]+)px" height="([\d.]+)px"',sv).groups()]
    # Verovio: 180 Einheiten Linienabstand /10 -> 18 px. Auf UP px bringen.
    TF=random.choice(SCHRIFT); z=UP/18; sb=fett(sv); png=resvg_py.svg_to_bytes(svg_string=sb.replace('fill="currentColor"','').replace('currentColor','black'),width=int(w*z),background='white',font_family=TF,serif_family=TF)
    im=1-np.asarray(Image.open(io.BytesIO(bytes(png))).convert('L'),np.float32)/255
    f=im.shape[1]/w/10; r=ET.fromstring(sv); ns='{http://www.w3.org/2000/svg}'; xl='{http://www.w3.org/1999/xlink}href'
    # Breite der Zeichen aus den Glyphen-Definitionen brauchen wir nicht: Mitte über gemessene Maße
    out=[]; off=500
    def tr(u): t=re.search(r'translate\(([-\d.]+),\s*([-\d.]+)\)(?:\s*scale\(([-\d.]+))?',u.get('transform')); return float(t[1]),float(t[2]),float(t[3] or 1)
    for me in r.iter(ns+'g'):
        if me.get('class')!='measure': continue
        st=[g for g in me if g.get('class')=='staff']; bars=[g for g in me if g.get('class') and 'barLine' in g.get('class')]
        for si,s in enumerate(st):
            ls=[]
            for p in s:
                if p.tag==ns+'path':
                    q=re.match(r'M([-\d.]+) ([-\d.]+) L([-\d.]+) ([-\d.]+)',p.get('d'))
                    if q: ls.append([float(x) for x in q.groups()])
            if len(ls)<5: continue
            y=[l[1] for l in ls[:5]]; x0,x1=ls[0][0],ls[0][2]; zs=[]
            def geh(g,ctx):
                c=(g.get('class') or '').split(); i=g.get('id')
                if g.tag==ns+'g':
                    if 'note' in c: ctx=dict(ctx,note=i)
                    elif 'rest' in c or 'mRest' in c: ctx=dict(ctx,rest=i)
                    elif 'stem' in c: ctx=dict(ctx,stem=1)
                    elif 'notehead' in c: ctx=dict(ctx,kopf=1)
                    for k in ('clef','accid','keyAccid','meterSig','tupletNum','artic','ornam','dots','fing','dynam'):
                        if k in c: ctx=dict(ctx,art=k)
                    for q in g: geh(q,ctx)
                elif g.tag==ns+'use':
                    code=g.get(xl)[1:5]; x,yy,sc=tr(g); zs.append((code,x,yy,sc,ctx))
                elif g.tag==ns+'path' and ctx.get('stem') and ctx.get('note'): 
                    q=re.match(r'M([-\d.]+) ([-\d.]+) L([-\d.]+) ([-\d.]+)',g.get('d')); 
                    if q: zs.append(('stem',float(q[1]),float(q[4])-float(q[2]),1,ctx))
                elif ctx.get('stem') and g.tag==ns+'path': pass
            # Hälse der Akkorde gelten für alle Köpfe
            def hals(g,ch=None):
                for q in g:
                    c=(q.get('class') or '').split()
                    if 'chord' in c:
                        d=None
                        for p in q:
                            if (p.get('class') or '')=='stem':
                                m_=re.match(r'M([-\d.]+) ([-\d.]+) L([-\d.]+) ([-\d.]+)',p[0].get('d')) if len(p) else None
                                if m_: d='down' if float(m_[4])>float(m_[2]) else 'up'
                        for n_ in q.iter(ns+'g'):
                            if n_.get('class')=='note' and d: DIR[n_.get('id')]=d
                    elif 'note' in c:
                        for p in q:
                            if (p.get('class') or '')=='stem' and len(p):
                                m_=re.match(r'M([-\d.]+) ([-\d.]+) L([-\d.]+) ([-\d.]+)',p[0].get('d') or '')
                                if m_: DIR[q.get('id')]='down' if float(m_[4])>float(m_[2]) else 'up'
                    else: hals(q)
            DIR={}; hals(s)
            for q in s: geh(q,{})
            out.append(dict(si=si,y=[(v+off)*f for v in y],x0=(x0+off)*f,x1=(x1+off)*f,z=[(c,(x+off)*f,(yy+off)*f,sc,ctx,DIR.get(ctx.get('note'))) for c,x,yy,sc,ctx in zs if c!='stem'],bars=[]))
        # Taktstriche gehören zu allen Systemen dieses Takts
        for bg in bars:
            c=bg.get('class'); xs=[]
            for p in bg.iter():
                if p.tag==ns+'path':
                    q=re.match(r'M([-\d.]+) ([-\d.]+) L([-\d.]+)',p.get('d') or '')
                    if q: xs.append((float(q[1]),float(p.get('stroke-width') or 0)))
                elif p.tag==ns+'rect': xs.append((float(p.get('x'))+float(p.get('width'))/2,float(p.get('width'))))
            pt=any(p.tag in(ns+'ellipse',ns+'circle') for p in bg.iter()) or any(p.tag==ns+'use' for p in bg.iter())
            if not xs: continue
            xm=(min(x for x,_ in xs)+max(x for x,_ in xs))/2; n=len({round(x) for x,_ in xs}); px=[float(p.get('cx')) for p in bg.iter() if p.tag in(ns+'ellipse',ns+'circle')]+[tr(p)[0] for p in bg.iter() if p.tag==ns+'use']
            k='bar' if n==1 and not pt else ('repR' if px and min(px)<xm else 'repL') if pt else 'end' if max(w for _,w in xs)>2*min(w for _,w in xs) else 'dbl'
            for o in out[-len(st):]: o['bars'].append((k,(xm+off)*f))
    # Takte derselben Zeile verbinden
    zeilen={}
    for o in out: zeilen.setdefault((round(o['y'][0]),),[]).append(o)
    res=[]
    for k,L in sorted(zeilen.items()):
        L.sort(key=lambda o:o['x0']); res.append(dict(si=L[0]['si'],y=L[0]['y'],x0=L[0]['x0'],x1=L[-1]['x1'],z=[q for o in L for q in o['z']],bars=[q for o in L for q in o['bars']]))
    return im,res
CX={'nb':.59,'nh':.59,'nw':.85,'grace':.42,'sh':.5,'fl':.45,'na':.34,'cG':1.35,'cF':1.35,'cC':1.4,'rw':.56,'rh':.56,'r4':.54,'r8':.5,'r16':.62}
def zeichen(b,o):
    """Zeichen eines Systems als (Klasse,x,y,Eigenschaften), y in Linienabständen ab Mittellinie nach unten"""
    sp=(o['y'][4]-o['y'][0])/4; ym=o['y'][2]; out=[]
    for c,x,y,sc,ctx,di in o['z']:
        yy=(y-ym)/sp; g=sc<.6; w=sc/.72*sp; a=ctx.get('art')
        if a in('artic','ornam','fing','dynam'): continue
        if ctx.get('kopf') and c in('E0A4','E0A3','E0A2'):
            k={'E0A4':'nb','E0A3':'nh','E0A2':'nw'}[c]; i=b.info.get(ctx['note'],{}); at=[]
            if (ctx['note'] or '').startswith('g'): k='grace'
            else:
                d=i.get('d',4); at+=[f'fl{n}' for n in(1,2,3) if d>=4*2**n and n==int(np.log2(d/4))] if d>=8 else []
                if i.get('p'): at.append('dot')
                if di and d>1: at.append(di)
                if i.get('tie'): at.append('tie')
            out.append((k,x+CX[k]*w,yy,at)); continue
        k=GL.get(c)
        if a=='tupletNum' or c.startswith('E88'): 
            if c=='E883': out.append(('trip',x+.5*sp,yy-.6,[]))
            continue
        if k is None: continue
        if a=='meterSig' or k[0]=='d' and k!='dbl': 
            if k[0]!='d': continue
            out.append((k,x+(.85 if k not in('dC','dCut') else .85)*w,yy,[])); continue
        if g and k in('sh','fl','na') and (ctx.get('note') or '').startswith('g'): continue
        at=['dot'] if ctx.get('rest') and b.info.get(ctx['rest'],{}).get('p') else []
        dy=-.0
        if k=='cG': dy=0
        out.append((k,x+CX[k]*w,yy+dy,at))
    for k,x in o['bars']: out.append((k,x,0.,[]))
    return sp,out
def streifen(im,o):
    sp=(o['y'][4]-o['y'][0])/4; f=S/sp; ym=o['y'][2]; x0=o['x0']-2.5*sp; w=int((o['x1']+2.5*sp-x0)*f)
    import cv2
    M=np.float32([[1/f,0,x0],[0,1/f,ym-H/2/f]]); st=cv2.warpAffine(cv2.GaussianBlur(im,(0,0),.45/f) if f<1 else im,M,(w,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderValue=0); return st,x0,f
def probe():
    while True:
        b,m=mei(); 
        try: r=seite(b,m)
        except Exception as e: 
            if '-v' in sys.argv: raise
            continue
        if r: break
    im,res=r; out=[]
    for o in res:
        st,x0,f=streifen(im,o); sp,z=zeichen(b,o); out.append((st,[(k,(x-x0)*f,H/2+y*S,at) for k,x,y,at in z]))
    return out,im,m
if __name__=='__main__':
    import time; random.seed(int(sys.argv[1]) if len(sys.argv)>1 else 1); t=time.time(); n=0
    from PIL import ImageDraw
    alle=[]
    for i in range(8): o,im,m=probe(); n+=len(o); alle.append((o,im))
    print(n,'Streifen',time.time()-t,'s'); bild=[]
    for o,_ in alle[:8]:
        st,z=o[0]; I=Image.fromarray((255-st*255).astype('uint8')).convert('RGB').resize((st.shape[1]*2,H*2)); d=ImageDraw.Draw(I)
        for k,x,y,at in z: d.ellipse((x*2-3,y*2-3,x*2+3,y*2+3),outline='red'); d.text((x*2+3,y*2-16),k+''.join({'fl1':"'",'fl2':"''",'fl3':"'''",'dot':'.','up':'u','down':'d','tie':'~'}.get(a,a) for a in at),fill='blue')
        bild.append(I.crop((0,0,1300,H*2)))
    B=Image.new('RGB',(1300,H*2*6),'white')
    for i,I in enumerate(bild[:6]): B.paste(I,(0,i*H*2))
    B.save('gen.png')
