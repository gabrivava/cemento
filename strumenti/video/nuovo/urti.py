# profondita' vera di ogni vertice delle scarpe dentro tavola, truck e ruote
import sys,json,bpy; sys.path.insert(0,'.'); import scena as S
from mathutils import Vector,Quaternion,Matrix
from mathutils.bvhtree import BVHTree
src=open('gira.py').read().replace('\nmain()\n','\n'); G={'__file__':'gira.py','__name__':'g'}; k=sys.argv[1]; sys.argv=['x']; exec(compile(src,'gira.py','exec'),G)
S.svuota(); sc=bpy.context.scene; rad=S.vuoto('R'); mob=dict(tav=S.tavola(rad),tf=S.truck(rad,'TF'),tr=S.truck(rad,'TR'),fr=S.scarpa(rad,'FR',(.4,.1,0)),re=S.scarpa(rad,'RE',(.4,.1,0)))
for o in mob.values(): o.rotation_mode='QUATERNION'
F=json.load(open(f'mov/{k}.json'))['f']; mt=lambda d: Matrix.Translation(d['p'])@Quaternion((d['q'][3],*d['q'][:3])).to_matrix().to_4x4()
def rete(o,nomi):
    dg=bpy.context.evaluated_depsgraph_get(); out=[]
    for c in o.children:
        if c.type!='MESH' or not any(c.name.startswith(n) for n in nomi): continue
        e=c.evaluated_get(dg); m=e.to_mesh(); out.append(([v.co.copy() for v in m.vertices],[tuple(p.vertices) for p in m.polygons])); e.to_mesh_clear()
    return out
import math
def larga(x): a=abs(x); return .103 if a<.3 else 0 if a>=.405 else .103*math.sqrt(max(0,1-((a-.3)/.105)**2.5))
def quota(x,z): a=abs(x)-.235; k=0 if a<=0 else .36*a*a/.07 if a<.035 else .36*(a-.0175); return k+.0065*(z/.103)**2*(1-min(1,max(0,a)/.08))
def in_tav(w):
    x,y,z=w
    if abs(x)>.4 or abs(z)>=larga(x): return 0
    q=quota(x,z); return max(0,min(q+.0058-y,y-q+.0058,larga(x)-abs(z)))
Y=-.0605+.042
def in_truck(w):
    x,y,z=w; r=math.hypot(x,y-Y); d=0
    if abs(abs(z)-.0895)<.0166: d=max(0,min(.0275-r,.0166-abs(abs(z)-.0895)))
    if abs(z)<.07: d=max(d,.0095-r)
    return d
peggio=[]; conta=0
for i,q in enumerate(F):
    for n in ('fr','re'):
        for c in mob[n].children:
            if c.type=='MESH': c.data.shape_keys.key_blocks['piega'].value=q[n].get('f',0)/40
    bpy.context.view_layer.update(); r=[(0,'','','')]
    for n in ('fr','re'):
        A=mt(q[n])
        for part in ('tomaia','suola'):
            vs=rete(mob[n],[part])[0][0]
            for d,fn in (('tav',in_tav),('tf',in_truck),('tr',in_truck)):
                M=mt(q[d]).inverted()@A
                for v in vs:
                    h=fn(M@v)
                    if h>0: r.append((h*1000,n,part,d))
    m=max(r); peggio.append((round(m[0],1),i,*m[1:]))
peggio.sort(reverse=True); print('fotogrammi',len(F),'peggiori (mm):',peggio[:6],'| oltre 3 mm:',sum(p[0]>3 for p in peggio))
