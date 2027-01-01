"""Graffiti nuovi: parole che allo specchio restano uguali, e disegni. Muro 20 x 1,7 m e fianco della rampa"""
import numpy as np, cv2, sys, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
Q=os.path.dirname(os.path.abspath(__file__)); R=np.random.default_rng(21); F=lambda n,s: ImageFont.truetype(f'{Q}/font/{n}.ttf',s)
def rumore(w,h,b,o=5):
    a=np.zeros((h,w),np.float32); p=1;t=0
    for i in range(o): n=max(2,int(b*2**i)); k=R.random((max(2,int(n*h/w))+1,n+1)).astype(np.float32); a+=cv2.resize(k,(w,h),interpolation=cv2.INTER_CUBIC)*p; t+=p; p*=.55
    return a/t
def cemento(w,h,base=(168,163,154)):
    n=rumore(w,h,7,6); m=rumore(w,h,160,3); c=np.array(base,np.float32)*(.80+.30*n+.10*(m-.5))[...,None]
    for x in range(0,w,int(h*1.45)): cv2.line(c,(x,0),(x,h),(92,88,82),max(2,h//220)); [cv2.circle(c,(x+int(h*.24)+dx,int(h*y)),max(2,h//110),(96,92,86),-1,cv2.LINE_AA) for dx in (0,int(h*.96)) for y in (.24,.76)]
    return c
def dil(M,r): return cv2.dilate(M,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1)))
def parola(w,h,testo,font,alt,ond=.10,incl=0,spess=0): # maschera di lettere storte e gonfie
    im=Image.new('L',(w,h),0); d=ImageDraw.Draw(im); f=F(font,alt); W=sum(f.getlength(c)*.86 for c in testo); x=(w-W)/2
    for i,c in enumerate(testo):
        L=Image.new('L',(int(alt*1.6),int(alt*1.7)),0); ImageDraw.Draw(L).text((alt*.3,alt*.1),c,255,font=f); a=(1 if i%2 else -1)*6*(1 if i<len(testo)/2 else -1)*(-1); L=L.rotate(a*.8,resample=3); s=1+.16*np.cos((i-(len(testo)-1)/2)*1.1); L=L.resize((int(L.width*s*.98),int(L.height*s))); y=h*.5-L.height*.47-np.cos((i-(len(testo)-1)/2)*.9)*alt*ond; im.paste(255,(int(x-alt*.3*s),int(y)),L); x+=f.getlength(c)*.86*1.02
    M=np.array(im); return dil(M,spess) if spess else M
def sfuma(M,s): return cv2.GaussianBlur(M.astype(np.float32)/255,(0,0),s)[...,None]
def stendi(C,M,col,op=1.): a=(M.astype(np.float32)/255)[...,None] if M.ndim==2 else M; return C*(1-a*op)+np.array(col,np.float32)*a*op if np.ndim(col)==1 else C*(1-a*op)+col*a*op
def grad(h,w,a,b,m=None): t=np.linspace(0,1,h)[:,None,None]; A,B_=np.array(a,np.float32),np.array(b,np.float32); g=A*(1-t)+B_*t; return np.broadcast_to(g,(h,w,3)).copy()
def nuvola(w,h,cx,cy,rx,ry,n=15): M=np.zeros((h,w),np.uint8); cv2.ellipse(M,(cx,cy),(int(rx*.86),int(ry*.8)),0,0,360,255,-1); [cv2.circle(M,(int(cx+np.cos(a)*rx*.86),int(cy+np.sin(a)*ry*.74)),int(ry*R.uniform(.24,.42)),255,-1,cv2.LINE_AA) for a in np.linspace(0,2*np.pi,n,endpoint=False)]; return M
def schizzi(C,cx,cy,r,col,n=130):
    for _ in range(n): a=R.uniform(0,6.28); d=r*R.random()**.6; cv2.circle(C,(int(cx+np.cos(a)*d),int(cy+np.sin(a)*d*.55)),int(1+R.random()**4*r*.035),col,-1,cv2.LINE_AA)
def cola(C,M,col,n=9,lung=90):
    ys,xs=np.where(M>128); 
    if not len(xs): return
    for _ in range(n):
        x=int(R.choice(xs)); c=np.where(M[:,x]>128)[0]; y=int(c.max()); l=int(R.uniform(.3,1)*lung); cv2.line(C,(x,y-6),(x,y+l),col,int(R.integers(3,7)),cv2.LINE_AA); cv2.circle(C,(x,y+l),4,col,-1,cv2.LINE_AA)
def pezzo(C,x0,w,testo,font,alt,c1,c2,fondo,ombra,contorno=(18,16,22),punti=(255,255,255)):
    h=C.shape[0]; T=C[:,x0:x0+w].copy(); M=parola(w,h,testo,font,alt,spess=int(alt*.035)); n=nuvola(w,h,w//2,int(h*.5),int(w*.47),int(h*.46)); g=grad(h,w,fondo,tuple(min(255,v*1.25+18) for v in fondo)); T=stendi(T,sfuma(n,4),g,.94); cola(T,n,fondo,7,int(h*.16))
    # cerchi e mezzetinte sul fondo
    for _ in range(16): q=(int(R.uniform(.06,.94)*w),int(R.uniform(.1,.9)*h)); cv2.circle(T,q,int(R.uniform(.02,.08)*h),tuple(min(255,v*1.15+24) for v in fondo),int(R.choice((-1,5))),cv2.LINE_AA)
    T=T*(1-(1-(n/255.))[...,None])+C[:,x0:x0+w]*(1-(n/255.))[...,None] if False else T
    e=int(alt*.13); S=np.zeros_like(M)
    for k in range(e): S=np.maximum(S,np.roll(M,(k,0),(0,1)))
    T=stendi(T,dil(S,int(alt*.055)),(250,246,236)); T=stendi(T,dil(S,int(alt*.032)),contorno); T=stendi(T,S,ombra); T=stendi(T,dil(M,int(alt*.018)),contorno)
    G=grad(h,w,c1,c2); mz=np.zeros((h,w),np.uint8); p=max(9,int(alt*.05)); [cv2.circle(mz,(xx+(p//2 if (yy//p)%2 else 0),yy),max(1,int(p*.42*(yy/h-.35)*1.5)),255,-1,cv2.LINE_AA) for yy in range(int(h*.38),h,p) for xx in range(0,w,p)]; G=stendi(G,mz,tuple(v*.72 for v in c2)); T=stendi(T,M,G)
    er=cv2.erode(M,np.ones((int(alt*.07),)*2,np.uint8)); luce=cv2.subtract(er,np.roll(er,int(alt*.035),0)); luce=cv2.GaussianBlur(luce,(0,0),1.5); T=stendi(T,luce,punti,.9)
    for _ in range(3):
        ys,xs=np.where(er>128); i=R.integers(len(xs)); x,y=int(xs[i]),int(ys[i]); r=int(alt*.085); [cv2.line(T,(x-dx*r,y-dy*r),(x+dx*r,y+dy*r),(255,255,255),max(2,int(alt*.012)),cv2.LINE_AA) for dx,dy in ((1,0),(0,1),(.4,.4),(.4,-.4)) for dx,dy in ((int(dx*1) if dx in (0,1) else dx,dy),) for dx,dy in ((dx,dy),) if True] if False else (cv2.line(T,(x-r,y),(x+r,y),(255,255,255),4,cv2.LINE_AA),cv2.line(T,(x,y-r),(x,y+r),(255,255,255),4,cv2.LINE_AA),cv2.circle(T,(x,y),r//4,(255,255,255),-1,cv2.LINE_AA))
    schizzi(T,w//2,h//2,int(w*.52),tuple(int(v) for v in c1),150); C[:,x0:x0+w]=T
def figura(C,cx,cy,s,file,alone): # un personaggio dell'app dipinto grande sul muro
    im=Image.open(file).convert('RGBA'); k=s/max(im.size); im=im.resize((int(im.width*k),int(im.height*k)),Image.LANCZOS); a=np.array(im).astype(np.float32); h,w=a.shape[:2]; x,y=int(cx-w/2),int(cy-h/2); H,W=C.shape[:2]; X0,Y0,X1,Y1=max(0,x),max(0,y),min(W,x+w),min(H,y+h); al=np.zeros((H,W),np.uint8); al[Y0:Y1,X0:X1]=a[Y0-y:Y1-y,X0-x:X1-x,3]; C[:]=stendi(C,sfuma(dil(al,int(s*.05)),s*.03),alone,.85); m=al[Y0:Y1,X0:X1,None]/255.; C[Y0:Y1,X0:X1]=C[Y0:Y1,X0:X1]*(1-m)+a[Y0-y:Y1-y,X0-x:X1-x,:3]*m
def sigle(C,n,cols):
    h,w=C.shape[:2]
    for _ in range(n): # firme veloci col pennarello: scarabocchi, corone, frecce, stelle
        x,y=int(R.uniform(.01,.99)*w),int(R.uniform(.12,.93)*h); c=cols[R.integers(len(cols))]; s=h*R.uniform(.05,.12); t=int(R.integers(4)); sp=int(max(3,s*.11))
        if t==0: cv2.polylines(C,[np.int32([(x-s,y+s*.5),(x-s,y-s*.4),(x-s*.5,y+s*.1),(x,y-s*.7),(x+s*.5,y+s*.1),(x+s,y-s*.4),(x+s,y+s*.5)])],True,c,sp,cv2.LINE_AA)
        elif t==1: cv2.polylines(C,[np.int32([(x+np.cos(a)*s*(1 if i%2==0 else .42),y+np.sin(a)*s*(1 if i%2==0 else .42)) for i,a in enumerate(np.linspace(-np.pi/2,1.5*np.pi,10,endpoint=False))])],True,c,sp,cv2.LINE_AA)
        elif t==2: cv2.polylines(C,[np.int32([(x-s*2+u*s*4,y+np.sin(u*17+_)*s*.7*(1-u*.3)) for u in np.linspace(0,1,60)])],False,c,sp,cv2.LINE_AA)
        else: im=Image.fromarray(C.clip(0,255).astype(np.uint8)); ImageDraw.Draw(im).text((x,y),('OXO','WOW','TAT','YAY','AHA')[R.integers(5)],c,font=F('permanent-marker',int(s*1.5)),anchor='mm'); C[:]=np.array(im).astype(np.float32)
def consuma(C): n=rumore(C.shape[1],C.shape[0],60,5); m=np.clip((n-.60)*6,0,1)[...,None]*.55; g=rumore(C.shape[1],C.shape[0],9,4)[...,None]; b=cemento(C.shape[1],C.shape[0]); v=np.linspace(0,1,C.shape[0])[:,None,None]; return (C*(1-m)+b*m)*(.86+.22*g)*(1-.22*np.clip((v-.86)*7,0,1))
I='/home/user/cemento/img/'
import glob
H,W=640,7680; C=cemento(W,H)
for x in range(0,W,960): cv2.rectangle(C,(x+int(R.uniform(0,300)),int(H*.1)),(x+int(R.uniform(500,1300)),H),tuple(int(v) for v in np.array([(214,120,76),(84,138,170),(222,186,92),(150,120,182),(96,160,126)][R.integers(5)])*.9+20),-1); 
C=C*.55+cemento(W,H)*.45; sigle(C,70,[(30,28,34),(240,236,228),(206,52,58),(40,90,190),(250,196,40)])
pezzo(C,120,1500,'OTTO','archivo' if os.path.exists(f'{Q}/font/archivo.ttf') else 'rubik-wet-paint',430,(255,214,64),(244,104,40),(38,120,170),(120,34,60)); pezzo(C,2150,1350,'WOW','rubik-wet-paint',420,(120,236,196),(24,150,150),(232,92,120),(44,30,84)); pezzo(C,3980,1620,'YAY','permanent-marker',430,(255,150,190),(214,44,108),(250,196,60),(70,24,90)); pezzo(C,6050,1480,'OXO','rubik-wet-paint',440,(150,206,255),(58,92,220),(122,196,108),(24,34,96))
Image.fromarray(consuma(C).clip(0,255).astype(np.uint8)).save(f'{Q}/tex/graffiti.png')
B=cemento(2400,1000,(176,170,160)); sigle(B,26,[(30,28,34),(240,236,228),(206,52,58),(40,90,190)]); pezzo(B,300,1800,'AVA','permanent-marker',560,(190,150,255),(104,52,206),(255,122,64),(30,20,60)); Image.fromarray(consuma(B).clip(0,255).astype(np.uint8)).save(f'{Q}/tex/rampa.png')
# terra: cemento liscio da skatepark, con una grande forma dipinta e consumata
n=3072; G=cemento(n,n,(186,181,172)); d=rumore(n,n,5,6)[...,None]; G*=(.9+.2*d); Image.fromarray(G.clip(0,255).astype(np.uint8)).save(f'{Q}/tex/terra20.png')
a=Image.open(f'{Q}/tex/graffiti.png'); a.resize((1920,160)).save(f'{Q}/v1.png'); print('ok')
D=cemento(2400,380,(140,135,127)); sigle(D,20,[(30,28,34),(206,52,58),(40,90,190),(250,246,236)]); pezzo(D,500,1100,'WOW','rubik-wet-paint',240,(255,196,70),(238,88,48),(64,176,190),(70,20,50)); Image.fromarray((consuma(D)*.86).clip(0,255).astype(np.uint8)).save(f'{Q}/tex/aiuola.png')

X=cemento(2400,520,(132,127,119)); sigle(X,26,[(30,28,34),(206,52,58),(40,90,190),(250,246,236)]); pezzo(X,420,1560,'OTTO','rubik-wet-paint',330,(140,232,255),(36,118,214),(255,112,96),(20,28,80)); Image.fromarray((consuma(X)*.80).clip(0,255).astype(np.uint8)).save(f'{Q}/tex/box.png')
Y=cemento(1700,1600,(128,123,115)); n_=nuvola(1700,1600,900,760,620,470); Y=stendi(Y,sfuma(n_,6),(64,176,160),.72); cv2.polylines(Y,[np.int32([(900+np.cos(a)*(430 if i%2==0 else 180),760+np.sin(a)*(430 if i%2==0 else 180)) for i,a in enumerate(np.linspace(-np.pi/2,1.5*np.pi,10,endpoint=False))])],True,(250,246,236),34,cv2.LINE_AA); sigle(Y,22,[(30,28,34),(206,52,58),(40,90,190),(250,246,236)]); schizzi(Y,900,800,760,(250,200,60),240); Image.fromarray((consuma(Y)*.82).clip(0,255).astype(np.uint8)).save(f'{Q}/tex/pad.png')
