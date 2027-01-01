import numpy as np, cv2, sys
R=np.random.default_rng(4); W,H=512,1024; y,x=np.mgrid[0:H,0:W]; Y=(1-y/H)*.94-.04; U=x/W
def fr(w,h,b,o=5,asp=1):
    a=np.zeros((h,w),np.float32); p=1.; t=0
    for i in range(o): n=b*2**i; k=R.random((max(2,int(n*h/w*asp))+1,n+1)).astype(np.float32); k[:,-1]=k[:,0]; a+=cv2.resize(k,(w,h),interpolation=cv2.INTER_CUBIC)*p; t+=p; p*=.6
    return a/t
fronte=np.exp(-((np.abs((U-.25+.5)%1-.5))/.11)**2); usura=fronte*(np.exp(-((Y-.43)/.10)**2)*.8+np.exp(-((Y-.68)/.16)**2)*.75)+.25*np.exp(-((Y+.02)/.05)**2)
m=fr(W,H,6,5); filo=fr(W,H,220,2,.10); tw=.5+.5*np.sin((x*1.0+y*1.0)*2*np.pi/6); v=np.clip(.30+(m-.5)*.9+usura*.62,0,1); A=np.array([[14,24,52],[44,66,112],[128,152,184]],np.float32); c=np.where(v[...,None]<.45,A[0]+(A[1]-A[0])*(v[...,None]/.45),A[1]+(A[2]-A[1])*((v[...,None]-.45)/.55)); c*=(.62+.62*filo+.10*tw)[...,None]
for lato,n in ((0,'F'),(.5,'R')):
    im=c.copy()
    for d in (-.0095,.0095):
        for u in (lato+d,lato+1+d):
            X=int(u*W)
            if 0<=X<W-1: 
                for r in range(0,H,11): im[r:r+7,X:X+2]=(196,122,44)
    for yy in (-.0265,-.0215):
        r=int((1-(yy+.04)/.94)*H)
        for q in range(0,W,10): im[r:r+2,q:q+7]=(196,122,44)
    cv2.imwrite(f'{sys.argv[1]}/jeans{n}.webp',im.clip(0,255).astype(np.uint8)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,78])
