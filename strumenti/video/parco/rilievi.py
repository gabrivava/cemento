import numpy as np, cv2, os
R=np.random.default_rng(3); D='tex'
def fr(w,h,b,o=6):
    a=np.zeros((h,w),np.float32); p=1.; t=0
    for i in range(o): n=b*2**i; k=R.random((max(2,n*h//w)+1,n+1)).astype(np.float32); a+=cv2.resize(k,(w,h),interpolation=cv2.INTER_CUBIC)*p; t+=p; p*=.55
    return a/t
# muro: mattoni uno per uno, fuga incavata, spigoli sbreccati. Stessa griglia di muro.png, al doppio
w,h=8192,1280; a,b=114,42; y,x=np.mgrid[0:h,0:w].astype(np.float32); r=(y//b); xs=x-(r%2)*a/2; c=np.floor(xs/a); wob=(fr(w,h,160,4)-.5)*9
dx=np.minimum(xs-c*a,(c+1)*a-xs)+wob; dy=np.minimum(y-r*b,(r+1)*b-y)+wob; d=np.minimum(dx,dy); m=np.clip((d-3)/6,0,1); m=m*m*(3-2*m); rn=R.random((h//b+2,w//a+3)).astype(np.float32); tono=rn[r.astype(int),(c+1).astype(int)]
H=.25+m*(.5+.18*tono)+ (fr(w,h,300,4)-.5)*.22*m+(fr(w,h,600,3)-.5)*.16*(1-m); cv2.imwrite(f'{D}/muro_h.png',(H.clip(0,1)*65535).astype(np.uint16))
# cemento: giunti dove li ha disegnati cemento.png, crepe, buchi, ondulazione
im=cv2.cvtColor(cv2.imread(f'{D}/cemento.png'),cv2.COLOR_BGR2GRAY).astype(np.float32); w=im.shape[1]; big=cv2.GaussianBlur(im,(0,0),25); scuro=np.clip((big-cv2.GaussianBlur(im,(0,0),1.2)-14)/40,0,1); S=2; W=w*S; scuro=cv2.resize(scuro,(W,W),interpolation=cv2.INTER_CUBIC)
H=.62+(fr(W,W,40,6)-.5)*.35+(fr(W,W,900,3)-.5)*.16-scuro*.5
for i in range(1500): x0,y0=R.integers(0,W,2); s=int(R.random()**3*7+2); cv2.circle(H,(int(x0),int(y0)),s,float(.30+R.random()*.15),-1)
cv2.imwrite(f'{D}/cemento_h.png',(cv2.GaussianBlur(H.astype(np.float32),(0,0),.8).clip(0,1)*65535).astype(np.uint16)); print('ok')
