# foto di prova da vicino: python vicino.py fotogramma campioni uscita [cx cy cz] [fov]
import sys,json,math,bpy; sys.path.insert(0,'.'); import scena as S
import os
KK=os.environ.get('K','r-kick'); SS=os.environ.get('SC','F')
import importlib.util
src=open('gira.py').read().replace('\nmain()\n','\n'); G={'__file__':'gira.py','__name__':'g'}; sys.argv,arg=['x'],sys.argv; exec(compile(src,'gira.py','exec'),G)
sc,rad,mob=S.costruisci(SS); G['imposta'](sc,int(arg[2])); q=json.load(open('mov/'+KK+'.json'))['f'][int(arg[1])]; G['metti'](mob,q); c=[float(x) for x in arg[4:7]] or [.35,.5,1.3]; cam=G['camera'](sc,(q['tav']['p'][0]+c[0],c[1],c[2])); t=q['tav']['p']; m_=q['mani'][0]['p'] if os.environ.get('MANO') and q['mani'] else None; t=m_ or t; cam.location=S.B((t[0]+c[0],t[1]+c[1],t[2]+c[2])) if m_ else cam.location; G['verso'](cam,(t[0],t[1]+.03,t[2])); cam.data.angle=math.radians(float(arg[7]) if len(arg)>7 else 38); cam.data.dof.aperture_fstop=cam.data.lens/8; cam.data.dof.focus_distance=(S.B(t)-cam.location).length; r=sc.render; r.resolution_x=900; r.resolution_y=640; r.filepath='/'.join([__import__('os').getcwd(),arg[3]]); bpy.ops.render.render(write_still=True)
