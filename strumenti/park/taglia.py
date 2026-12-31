import json,re
from PIL import Image
D=json.load(open('dati.json')); t=Image.open('tutto.png'); W,H=t.size; x0,y0,x1,y1=t.getbbox(); m=14; box=(max(0,x0-m),max(0,y0-96),min(W,x1+m),min(H,y1+m)); w,h=box[2]-box[0],box[3]-box[1]; print(t.getbbox(),box,w,h)
f=lambda p:[round((p[0]*W/100-box[0])/w*100,1),round((p[1]*H/100-box[1])/h*100,1)]
o={'forma':[w,h],'punti':{k:f(p) for k,p in D['punti'].items()},'zone':{k:[f(p) for p in z] for k,z in D['zone'].items()}}
json.dump(o,open('finale.json','w')); print({k:len(z) for k,z in o['zone'].items()},o['punti'])
import os; os.makedirs('out',exist_ok=True)
for k in ['tutto',*'VRBMF']:
    i=Image.open(k+'.png').crop(box).resize((900,round(900*h/w)),Image.LANCZOS); i.save(f'out/park-{k}.webp',quality=82,method=6,alpha_quality=85); print(k,os.path.getsize(f'out/park-{k}.webp')//1000,'KB')
r=Image.new('RGB',(w,h),(38,36,40)); c=t.crop(box); r.paste(c,(0,0),c); r.save('v.png')
