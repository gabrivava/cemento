import numpy as np
from PIL import Image, ImageDraw, ImageFilter
R=np.random.default_rng(5)
for k,(base,telaio,nx,ny) in enumerate((((150,84,62),(226,218,204),5,9),((196,176,146),(70,60,54),4,11),((112,120,132),(232,226,214),6,8))):
    w,h=1100,1900; im=Image.new('RGB',(w,h),base); d=ImageDraw.Draw(im)
    if k==0:
        for y in range(0,h,13):
            for x in range(-30,w,30): c=[int(v*(.82+.3*R.random())) for v in base]; d.rectangle((x+(y//13%2)*15+1,y+1,x+(y//13%2)*15+28,y+11),fill=tuple(c))
    for i in range(nx):
        for j in range(ny):
            cx,cy=(i+.5)*w/nx,(j+.55)*h/ny; a,b=w/nx*.30,h/ny*.30; d.rectangle((cx-a-8,cy-b-8,cx+a+8,cy+b+8),fill=telaio); l=R.random(); c=(34+int(30*l),44+int(34*l),58+int(40*l)) if l<.78 else (238,196,120); d.rectangle((cx-a,cy-b,cx+a,cy+b),fill=c); d.polygon([(cx-a,cy+b),(cx-a,cy-b*.2),(cx+a*.3,cy-b),(cx+a*.7,cy-b)],fill=tuple(min(255,int(v*1.35)) for v in c)); d.line((cx,cy-b,cx,cy+b),fill=telaio,width=6); d.line((cx-a,cy,cx+a,cy),fill=telaio,width=6); d.rectangle((cx-a-16,cy+b+8,cx+a+16,cy+b+20),fill=tuple(int(v*.85) for v in telaio))
            if R.random()<.35: t=(200,70,50) if R.random()<.5 else (60,130,120); d.rectangle((cx-a,cy-b,cx+a,cy-b+b*(.4+.8*R.random())),fill=t)
            if R.random()<.18: d.rectangle((cx-a*.7,cy+b*.35,cx+a*.7,cy+b+6),fill=(196,194,188)); d.ellipse((cx-a*.35,cy+b*.42,cx+a*.35,cy+b*.96),fill=(120,120,118))
    s=Image.fromarray((R.random((24,14))*70+185).astype('uint8')).resize((w,h),Image.BICUBIC); a=np.asarray(im)*(np.asarray(s)[...,None]/255); Image.fromarray(a.clip(0,255).astype('uint8')).save(f'tex/facciata{k}.png')
w,h=4096,64; n=np.asarray(Image.fromarray((R.random((6,300))*255).astype('uint8')).resize((w,h),Image.BICUBIC))/255*.6+np.asarray(Image.fromarray((R.random((40,2400))*255).astype('uint8')).resize((w,h),Image.BICUBIC))/255*.4; al=np.clip((n-.40)/.16,0,1)*225; al[:3]*=.4; al[-3:]*=.4; c=np.zeros((h,w,4),'uint8'); c[...,:3]=(214,158,38); c[...,3]=al; Image.fromarray(c).save('tex/riga.png'); print('ok')
