# controllo del movimento: tanti fotogrammi da vicino, pochi campioni, camera che segue. python striscia.py a b passo uscita lato(cx cy cz)
import sys,json,math,os,bpy; sys.path.insert(0,'.'); import scena as S
src=open('gira.py').read().replace('\nmain()\n','\n'); G={'__file__':'gira.py','__name__':'g'}; arg=sys.argv; sys.argv=['x']; exec(compile(src,'gira.py','exec'),G)
sc,rad,mob=S.costruisci('F'); G['imposta'](sc,4); F=json.load(open('mov/r-kick.json'))['f']; cam=G['camera'](sc,(0,1,1)); cam.data.dof.use_dof=False; r=sc.render; r.resolution_x=420; r.resolution_y=420; c=[float(x) for x in arg[5:8]]; out=[]
for i in range(int(arg[1]),int(arg[2]),int(arg[3])):
    q=F[i]; G['metti'](mob,q); t=q['tav']['p']; cam.location=S.B((t[0]+c[0],t[1]+c[1],t[2]+c[2])); G['verso'](cam,(t[0],t[1]+.36,t[2])); cam.data.angle=math.radians(34); r.filepath=os.path.join(os.getcwd(),'st',f'{arg[4]}-{i:03d}.png'); bpy.ops.render.render(write_still=True); out.append(r.filepath)
from PIL import Image
n=len(out); w=5; im=Image.new('RGB',(420*w,420*math.ceil(n/w)))
for k,f in enumerate(out): im.paste(Image.open(f).convert('RGB'),(k%w*420,k//w*420))
im.save(arg[4]+'.jpg',quality=88)
