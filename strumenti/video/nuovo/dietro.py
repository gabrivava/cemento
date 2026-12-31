import sys,math,bpy,os; sys.path.insert(0,'.'); import scena as S
S.svuota(); sc=bpy.context.scene; rad=S.vuoto('R'); rad.rotation_euler=(math.pi/2,0,0); S.scarpa(rad,'FR'); S.luce(sc)
S.oggetto('t',[(-3,0,-3),(3,0,-3),(3,0,3),(-3,0,3)],[(0,3,2,1)],S.materiale('t',(.4,.4,.4)),rad)
c=bpy.data.cameras.new('c'); o=bpy.data.objects.new('c',c); sc.collection.objects.link(o); sc.camera=o; o.rotation_mode='QUATERNION'; r=sc.render; r.engine='CYCLES'; sc.cycles.samples=20; sc.cycles.use_denoising=True; r.resolution_x=600; r.resolution_y=500; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Punchy'; c.lens=60
for i,p in enumerate(((.25,.25,-.55),(-.45,.22,-.25),(.3,.3,.45))):
    o.location=S.B(p); d=(S.B((0,.05,-.02))-o.location).normalized(); o.rotation_quaternion=d.to_track_quat('-Z','Y'); r.filepath=os.getcwd()+f'/d{i}.png'; bpy.ops.render.render(write_still=True)
