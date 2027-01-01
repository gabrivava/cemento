"""Cornici di carta strappata (border-image) e pennellate per i bottoni: python cornici.py <cartella img>"""
import sys
import numpy as np, cv2
from PIL import Image
R=np.random.default_rng(3);N=420;g=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s)
def n(s):a=g(R.random((N,N)),s);return np.clip((a-a.mean())/(a.std()*3.2)*.5+.5,0,1)
li=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
yy,xx=np.mgrid[:N,:N].astype(np.float32)
def tondo(m,r): # distanza dal bordo di un rettangolo stondato, positiva dentro
    q=np.abs(xx-N/2)-(N/2-m-r),np.abs(yy-N/2)-(N/2-m-r);return r-(np.hypot(np.maximum(q[0],0),np.maximum(q[1],0))+np.minimum(np.maximum(q[0],q[1]),0))
def salva(nome,rgb,a):Image.fromarray(np.dstack([np.broadcast_to(rgb,(N,N,3)),a*255]).clip(0,255).astype(np.uint8),'RGBA').save(f'{sys.argv[1]}/{nome}.webp',quality=76,method=6)
fi,me,gr=n(1.2),n(5),n(16)
# il centro dev'essere liscio: la cornice si taglia a 62 pixel dal bordo e il resto si stira, con la grana si vedrebbero le giunture
vivo=1-li(np.minimum.reduce([xx,N-1-xx,yy,N-1-yy]),44,58);fi,me,gr=[.5+(q-.5)*vivo for q in (fi,me,gr)]
scuro=np.array([27,26,28.])+((fi-.5)*16)[...,None]
# strappato: carta con il bordo sfibrato e l'ombra sotto
d=tondo(22,26)+(gr-.5)*22+(me-.5)*9+(fi-.5)*3;carta=li(d,0,2);den=li(tondo(38,22)+(gr-.5)*13+(me-.5)*10+(fi-.5)*4,0,2);om=g(np.roll(carta,(7,3),(0,1)),6)*.55
pap=np.array([247,243,234.])*(.90+.13*me+.05*fi)[...,None];c=pap*(1-den[...,None])+scuro*den[...,None];a=carta+om*(1-carta);c=c*(carta/np.maximum(a,1e-3))[...,None];salva('strappo',c,a)
# le altre: interno arancio, tutta di carta, e una fine e grigia per i bottoni piccoli
ar=np.array([242,118,43.])*(.93+.12*fi+.05*gr)[...,None]
for nome,den2,inn,bor in (('strappo-a',den,ar,pap),('strappo-b',den*0,scuro,pap),('strappo-g',li(tondo(30,24)+(gr-.5)*18+(me-.5)*9+(fi-.5)*3,0,2),scuro,pap*.46),('strappo-o',den,scuro,np.array([242,189,44.])*(.84+.2*me+.12*gr)[...,None])):
    c=bor*(1-den2[...,None])+inn*den2[...,None];c=c*(carta/np.maximum(a,1e-3))[...,None];salva(nome,c,a)
# pennellata piena per i bottoni
def penn(nome,col):
    W=600;H=150;RR=np.random.default_rng(len(nome));y,x=np.mgrid[:H,:W].astype(np.float32);f=lambda sx,sy:(lambda a:np.clip((a-a.mean())/(a.std()*3.2)*.5+.5,0,1))(cv2.GaussianBlur(RR.random((H,W)).astype(np.float32),(0,0),sigmaX=sx,sigmaY=sy))
    se,on=f(40,1.1),f(60,9);top=16+(f(30,1)[0]*14)+x[0]*.012;bot=H-16-(f(30,1)[5]*14)+x[0]*.01;v=li(y-top,-2,3)*li(bot-y,-2,3);sx=18+f(1,3)[:,:1]*34;dx=W-20-f(1,3)[:,:1]*58;h=li(x-sx,-3,4)*li(dx-x,-6,10+40*se);a=v*h;a*=1-li(x,W*.72,W)*li(se,.52,.7)*.85;C=np.array(col,float)*(.86+.24*se+.1*on)[...,None];Image.fromarray(np.dstack([C,a*255]).clip(0,255).astype(np.uint8),'RGBA').save(f'{sys.argv[1]}/{nome}.webp',quality=80,method=6)
penn('p-arancio',(242,118,43));penn('p-bianco',(247,243,234));penn('p-giallo',(242,189,44));penn('p-rosso',(200,36,74))
