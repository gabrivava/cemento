var DIRETTA=(()=>{var zh=Object.create;var rr=Object.defineProperty;var kh=Object.getOwnPropertyDescriptor;var Vh=Object.getOwnPropertyNames;var Gh=Object.getPrototypeOf,Hh=Object.prototype.hasOwnProperty;var Wh=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Xh=(i,t)=>{for(var e in t)rr(i,e,{get:t[e],enumerable:!0})},kl=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vh(t))!Hh.call(i,s)&&s!==e&&rr(i,s,{get:()=>t[s],enumerable:!(n=kh(t,s))||n.enumerable});return i};var qh=(i,t,e)=>(e=i!=null?zh(Gh(i)):{},kl(t||!i||!i.__esModule?rr(e,"default",{value:i,enumerable:!0}):e,i)),Yh=i=>kl(rr({},"__esModule",{value:!0}),i);var Dh=Wh((Lh,Nl)=>{(function(i,t){typeof Nl=="object"?Nl.exports=t():i.MOTO=t()})(Lh,function(){let i=Math.PI,t=i/180,e=_=>Math.max(0,Math.min(1,_)),n=_=>(_=e(_),_*_*(3-2*_)),s=(_,M)=>[_[3]*M[0]+_[0]*M[3]+_[1]*M[2]-_[2]*M[1],_[3]*M[1]-_[0]*M[2]+_[1]*M[3]+_[2]*M[0],_[3]*M[2]+_[0]*M[1]-_[1]*M[0]+_[2]*M[3],_[3]*M[3]-_[0]*M[0]-_[1]*M[1]-_[2]*M[2]],r=(_,M)=>{let b=[0,0,0,Math.cos(M*t/2)];return b[_]=Math.sin(M*t/2),b},a=_=>[-_[0],-_[1],-_[2],_[3]],o=(_,M)=>{let b=s(s(_,[M[0],M[1],M[2],0]),a(_));return[b[0],b[1],b[2]]},l=(_,M)=>[_[0]+M[0],_[1]+M[1],_[2]+M[2]],c=(_,M)=>[_[0]*M,_[1]*M,_[2]*M],u=(_,M,b)=>{let B=_[0]*M[0]+_[1]*M[1]+_[2]*M[2]+_[3]*M[3];B<0&&(M=M.map(k=>-k),B=-B);let O=_.map((k,Y)=>k+(M[Y]-k)*b),z=Math.hypot(...O);return O.map(k=>k/z)},f={asse:.19,ruota:.088,truck:.0695,sotto:.0058,mezza:.405,sopra:.007,r:.0275,y:.0605,perno:.042,alfa:45},g=3.6,x=_=>g*_*_/8,v={r:.42,b:.4,M:.18},S={R:2.2,H:1.6};S.A=Math.acos(1-S.H/S.R),S.L=S.R*S.A,S.cop=1.625;let m=_=>{if(_<=S.L){let M=S.A-Math.max(0,_)/S.R;return{p:[0,S.R*(1-Math.cos(M)),S.R*(Math.sin(S.A)-Math.sin(M))],t:M/t}}return{p:[0,0,S.R*Math.sin(S.A)+_-S.L],t:0}},d={tf:0,tr:0,ax:0,ay:0,az:0,cx:0,cy:-f.ruota,cz:0,tilt:0,yaw:0,pit:0,lean:0,spin:0,flip:0,wrap:0,vert:0,lift:0,fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0,fw:0,fX:0,fY:0,fZ:0,fA:0,bw:0,bX:0,bY:0,bZ:0,bA:0,h:0,hx:0,hz:.1,hy:0,k:0,kX:0,kY:0,kZ:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0},C=Object.keys(d);function L(_){let M=[],b={...d},B=0;return{K:M,base:_,F:[{n:"prepara",t:0}],segna(O,z=0){return this.F[this.F.length-1].n!==O&&this.F.push({n:O,t:Math.max(0,B+z)}),this},get t(){return B},get c(){return b},k(O,z={},k=0){return B+=O,b={...b,...z},M.push({t:B,arco:k,...b}),this}}}function I(_,M){let b=_.K,B=b.length;if(M<=b[0].t)return{...b[0]};if(M>=b[B-1].t)return{...b[B-1]};let O=0;for(;b[O+1].t<M;)O++;let z=b[O],k=b[O+1],Y=k.t-z.t||1e-6,rt=(M-z.t)/Y,p={};for(let w of C){if(!((k[w]-z[w])/Y)){p[w]=z[w];continue}let R=j=>{if(j<=0)return(b[1][w]-b[0][w])/(b[1].t-b[0].t||1e-6);if(j>=B-1)return(b[B-1][w]-b[B-2][w])/(b[B-1].t-b[B-2].t||1e-6);let ft=b[j].t-b[j-1].t||1e-6,mt=b[j+1].t-b[j].t||1e-6,Rt=(b[j][w]-b[j-1][w])/ft,vt=(b[j+1][w]-b[j][w])/mt;return Rt*vt<=0?0:3*(ft+mt)/((2*mt+ft)/Rt+(mt+2*ft)/vt)},N=R(O),q=R(O+1),Q=rt*rt,$=Q*rt;p[w]=(2*$-3*Q+1)*z[w]+($-2*Q+rt)*Y*N+(3*Q-2*$)*k[w]+($-Q)*Y*q}return k.arco&&(p.ay=z.ay+(k.ay-z.ay)*rt+4*k.arco*rt*(1-rt)),p}let P=(_,M)=>{let b=Math.abs(_)-.235;return(b<=0?0:b<.035?.36*b*b/.07:.36*(b-.0175))+.0065*(M/.103)**2*(1-Math.min(1,Math.max(0,b)/.08))},T=_=>{let M=Math.abs(_);return M<.3?.103:M>=.405?0:.103*Math.sqrt(Math.max(0,1-((M-.3)/.105)**2.5))},h=[];for(let _ of[0,.06,.12,.16,.22,.25,.28,.31,.34,.37,.395])for(let M of _?[1,-1]:[1])for(let b of[-1,-.66,-.33,0,.33,.66,1])h.push([M*_,P(_,b*T(_))-f.sotto,b*T(_),_>.24?M>0?"nose":"tail":"legno"]);let A=[[0,-.052,0,.018],[0,-.054,.011,.0155],[0,-.054,-.011,.0155],[0,-.056,.022,.013],[0,-.056,-.022,.013],[0,-.0583,.036,.0112],[0,-.0583,-.036,.0112],[0,-.0605,.05,.0095],[0,-.0605,-.05,.0095],[0,-.0605,.066,.0085],[0,-.0605,-.066,.0085]].map(([_,M,b,B])=>[_,M+f.perno,b,B]),V=[];for(let _ of[-1,1])for(let M of[.0755,.0895,.1035])for(let b=0;b<16;b++){let B=b*i/8,O=M===.0895?.0275:.026;V.push([Math.cos(B)*O,-f.y+f.perno+Math.sin(B)*O,_*M])}let D={r:1.2,b:.95,M:.92};function H(_,M){if(_==="V"){let B=Math.hypot(M[2]+.004,M[1]-S.H)-.026;if(M[2]<0)return Math.min(B,M[1]-S.H);let O=S.R*Math.sin(S.A);return M[2]>O?M[1]:M[1]>S.H?Math.min(B,1):Math.min(B,S.R-Math.hypot(O-M[2],S.R-M[1]))}let b=M[1];if(_==="b"&&Math.abs(M[0])<D.b){let B=M[1]-.4,O=Math.max(M[2],-.8-M[2]),z=Math.abs(M[0])-D.b,k=Math.max(B,O,z);b=Math.min(b,B>0&&O>0?Math.hypot(B,O):k)}return _==="M"&&Math.abs(M[0])<D.M&&(b=Math.min(b,Math.max(M[1]-v.M,Math.abs(M[0])-D.M))),_==="r"&&Math.abs(M[0])<D.r&&(b=Math.min(b,Math.hypot(M[2],M[1]-.39)-.03)),b}let X=(_,M)=>{if(_==="V"&&M[2]>.02&&M[1]<S.H+.05){let b=S.R*Math.sin(S.A),B=Math.hypot(S.R-M[1],b-M[2]);return M[2]>b?[0,1,0]:[0,(S.R-M[1])/B,(b-M[2])/B]}return[0,1,0]};function G(_,M,b){let B=o(a(_),b),O=f.alfa*t,z=Math.atan2(B[2],Math.cos(O)*B[1]-M*Math.sin(O)*B[0])/t;return Math.max(-20,Math.min(20,Math.abs(z)>90?0:z))}function Z(_,M,b,B){let O=f.alfa*t,z=B*t/2,k=Math.sin(z),Y=[Math.cos(O)*k,b*Math.sin(O)*k,0,Math.cos(z)],rt=s(M,Y);return{p:l(_,o(M,[b*f.asse,-f.perno,0])),q:b<0?s(rt,[0,1,0,0]):rt}}let tt=(_,M)=>l(_.p,o(_.q,M)),ot=(_,M,b,B=0)=>{let O=9;for(let z of b)O=Math.min(O,H(_,tt(M,z))-(B?z[3]:0));return O};function et(_,M,b=0,B=0,O=0){return[1,-1].map((z,k)=>{let Y=Z(M.p,M.q,z,0),rt=Math.min(ot(_,Y,V),ot(_,Y,A,1)),p=O||1-n((rt-.012)/.05);if(p<=0)return Y;let w=X(_,Y.p),U=k?B:b;if(U){let R=o(M.q,[1,0,0]),N=Math.hypot(R[0],R[2])||1,q=U*t/2;w=o([R[0]/N*Math.sin(q),0,R[2]/N*Math.sin(q),Math.cos(q)],w)}return Z(M.p,M.q,z,G(M.q,z,w)*p)})}let dt=(_,M,b)=>{let B={tf:ot(_,b[0],A,1),tr:ot(_,b[1],A,1),rf:ot(_,b[0],V),rr:ot(_,b[1],V),legno:9,nose:9,tail:9};for(let O of h)B[O[3]]=Math.min(B[O[3]],H(_,tt(M,O)));return B},st=_=>Math.min(...Object.values(_)),ut={};function Nt(_,M,b,B,O,[z,k],Y){let rt=JSON.stringify([_,M,b,B,O,z,k]);if(ut[rt])return ut[rt];let p=R=>{let N=s(s(s(r(1,M),r(1,b.yaw)),r(2,R)),r(0,b.lean||0)),q=[b.cx,-.03,b.cz||0],Q={q:N,p:[0,0,0]},$=Y+.16,j,ft,mt=()=>{Q.p=l([0,$,0],c(o(N,q),-1)),j=et(_,Q,b.tf,b.tr,1),ft=dt(_,Q,j)};for(let Rt=0;Rt<26;Rt++){mt();let vt=Math.min(...B.map(ht=>ft[ht]));if(Math.abs(vt)<2e-4)break;$-=vt>.03?vt*.7:vt*.9}return{pit:R,y:$,tv:Q,l:ft,tk:j}},w;if(!O)w=p(z);else{let R=Q=>{let $=p(Q);return[Math.min(...O.map(j=>$.l[j])),$]},N=R(z),q=R(k);if(N[0]*q[0]>0)w=Math.abs(N[0])<Math.abs(q[0])?N[1]:q[1];else for(let Q=0;Q<24;Q++){let $=(z+k)/2,j=R($);if(w=j[1],Math.abs(j[0])<3e-4)break;j[0]*N[0]>0?(z=$,N=j):k=$}}let U=o(a(w.tv.q),l([0,Y,0],c(w.tv.p,-1)));return ut[rt]={yaw:b.yaw,pit:w.pit,lean:b.lean||0,cx:U[0],cy:U[1],cz:U[2],tf:b.tf||0,tr:b.tr||0,luci:w.l}}function kt(_,M){let b=I(_,M),B=s(s(s(s(r(1,_.base),r(2,b.tilt)),r(1,b.yaw)),r(2,b.pit)),r(0,b.lean)),O=l([b.ax,b.ay,b.az],c(o(B,[b.cx,b.cy,b.cz]),-1)),z=s(s(s(B,r(2,b.vert)),r(1,b.spin)),r(0,b.flip)),k=l(O,l(o(B,[0,-.025,0]),c(o(z,[0,-.025,0]),-1)));if(b.wrap){let w=r(2,b.wrap),U=[-.2,.05,0];z=s(B,w),k=l(O,o(B,l(U,c(o(w,U),-1))))}let Y=[0,0,.062],rt=(w,U,R,N,q,Q,$,j,ft,mt,Rt=0,vt=0,ht=0)=>{let Mt=l(O,o(B,[w,f.sopra+b.lift+R+ce(w),U+.012])),Dt=s(s(B,r(1,mt+N)),r(2,0)),Ot=Math.sign(w)*20*n((Math.abs(w)-.25)/.05)*(1-n((b.lift+R)/.07));if(Ot&&(Dt=s(s(B,r(2,Ot)),r(1,mt+N))),q>0&&(Mt=l(c(Mt,1-q),c([Q,$,j],q)),Dt=u(Dt,s(r(1,_.base+ft),r(1,mt)),q)),Rt||vt){let Gt=s(s(Dt,r(2,vt)),r(0,Rt));Mt=l(Mt,l(o(Dt,Y),c(o(Gt,Y),-1))),Dt=Gt}return{p:Mt,q:Dt,f:ht}},p={t:M,tav:{p:k,q:z},tau:[b.tf,b.tr],fr:rt(b.fx,b.fz,b.fy,b.fr,b.fw,b.fX,b.fY,b.fZ,b.fA,22,b.fp,b.fq,b.ff),re:rt(b.bx,b.bz,b.by,b.br,b.bw,b.bX,b.bY,b.bZ,b.bA,4,b.bp,b.bq,b.bf),mani:[]};if(b.h>.02){let w=[b.hx,0,b.hz],U=l(O,o(B,w)),R=Math.hypot((b.hx>.3||b.hx<-.3,0),b.hz)>.05?[0,0,Math.sign(b.hz)]:[Math.sign(b.hx),0,0],N=o(B,[R[0]*.25,.4,R[2]*.25]),q=s(B,r(1,R[2]>0?0:R[2]<0?180:R[0]>0?90:-90));p.mani.push({p:U,q,s:1,chiude:n(b.h),dx:b.hx>.3?!!_.crail:b.hx<-.3?!0:b.hz<0?b.hx<0:b.hx<=.03,tipo:"presa"})}return b.k>.02&&p.mani.push({p:l([b.kX,b.kY,b.kZ],[0,.45*(1-n(b.k)),.2*(1-n(b.k))]),q:r(1,0),s:n(b.k*1.7-.55),tipo:"appoggio"}),_.due&&b.k>.02&&p.mani.push({p:[b.kX+.42,b.kY+.45*(1-n(b.k)),.02],q:r(1,0),s:n(b.k*1.7-.55),tipo:"presa",ferma:1}),p}let ce=_=>{let M=Math.abs(_)-.255;return M>0?M*.36:0},ct=_=>Math.abs(_)>.27?Math.sign(_)*20:0,St={ollie:[0,0,0],shove:[0,-180,0],fshove:[0,180,0],fs180:[180,0,0],bs180:[-180,0,0],kick:[0,0,-360],heel:[0,0,360],varial:[0,-180,-360],shove3:[0,-360,0],tre:[0,-360,-360],fsflip:[180,0,-360],bsflip:[-180,0,-360],fsheel:[180,0,360],bsheel:[-180,0,360],hard:[0,180,-360,1],bigspin:[-180,-180,0],bigflip:[-180,-180,-360],fs360:[360,0,0],bs360:[-360,0,0],vheel:[0,180,360],inward:[0,-180,360],double:[0,0,-720],laser:[0,360,360],roll:[0,0,0]},Bt={fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0},Zt=_=>M=>{if(M<=_[0][0])return _[0][1];let b=_.length;if(M>=_[b-1][0])return _[b-1][1];let B=0;for(;_[B+1][0]<M;)B++;let[O,z]=[_[B],_[B+1]],k=z[0]-O[0],Y=(M-O[0])/k,rt=U=>{if(U<=0||U>=b-1)return 0;let R=(_[U][1]-_[U-1][1])/(_[U][0]-_[U-1][0]),N=(_[U+1][1]-_[U][1])/(_[U+1][0]-_[U][0]);return R*N<=0?0:2*R*N/(R+N)},p=Y*Y,w=p*Y;return(2*w-3*p+1)*O[1]+(w-2*p+Y)*k*rt(B)+(3*p-2*w)*z[1]+(w-p)*k*rt(B+1)},Ct={kick:{fx:[[0,.06],[.1,.15],[.2,.255],[.29,.33],[.42,.285],[.58,.205],[.76,.17]],fz:[[0,-.012],[.12,-.03],[.2,-.075],[.29,-.185],[.4,-.15],[.56,-.03],[.72,0]],fy:[[0,0],[.15,0],[.23,.03],[.33,.125],[.47,.195],[.6,.19],[.72,.12],[.8,.012],[.86,0]],fr:[[0,26],[.14,20],[.29,34],[.48,14],[.76,0]],fp:[[0,4],[.12,14],[.22,30],[.3,40],[.44,20],[.6,-6],[.74,7],[.84,0]],fq:[[0,-10],[.1,-30],[.19,-34],[.3,-14],[.46,0]],ff:[[0,0],[.1,10],[.24,0],[.72,0],[.78,7],[.88,0]],bx:[[0,-.325],[.1,-.315],[.3,-.255],[.55,-.21],[.76,-.2]],bz:[[0,0],[.3,.02],[.6,.005],[.76,0]],by:[[0,0],[.05,.01],[.2,.1],[.42,.185],[.58,.185],[.7,.11],[.77,.012],[.83,0]],br:[[0,0],[.4,-6],[.76,0]],bp:[[0,26],[.12,32],[.3,22],[.5,4],[.68,10],[.82,0]],bq:[[0,0],[.08,-8],[.2,-17],[.34,-9],[.5,0]],bf:[[0,24],[.08,14],[.2,0],[.7,0],[.76,8],[.86,0]]}};Ct.heel={...Ct.kick,fz:[[0,.02],[.12,.03],[.2,.07],[.29,.17],[.4,.14],[.56,.03],[.72,0]],fr:[[0,4],[.14,0],[.29,-12],[.48,-4],[.76,0]],fp:[[0,0],[.12,2],[.22,-8],[.3,-20],[.44,-8],[.6,-4],[.74,7],[.84,0]],fq:[[0,-4],[.1,-16],[.19,-18],[.3,-6],[.46,0]]},Ct.ollie={fx:[[0,.06],[.12,.15],[.24,.25],[.34,.275],[.55,.22],[.8,.175],[1,.17]],fz:[[0,-.01],[.2,-.012],[.5,0]],fy:[[0,0],[.4,0],[1,0]],fr:[[0,16],[.18,15],[.36,8],[.7,0]],fp:[[0,3],[.14,9],[.28,5],[.45,0],[.8,3],[.95,0]],fq:[[0,-10],[.1,-28],[.22,-27],[.34,-8],[.46,0]],ff:[[0,0],[.12,9],[.3,0]],bx:[[0,-.325],[.14,-.31],[.35,-.255],[.6,-.21],[1,-.2]],bz:[[0,0],[1,0]],by:[[0,0],[.06,.004],[.16,.02],[.28,.012],[.4,0]],br:[[0,0],[1,0]],bp:[[0,26],[.12,26],[.3,12],[.48,0]],bq:[[0,0],[.1,-7],[.22,-9],[.4,0]],bf:[[0,24],[.12,20],[.3,6],[.45,0]]},Ct.shove={fx:[[0,.1],[.12,.115],[.3,.15],[.6,.175],[1,.17]],fz:[[0,-.01],[.3,.006],[.6,0]],fy:[[0,0],[.06,.01],[.16,.085],[.32,.165],[.55,.165],[.7,.1],[.8,.012],[.87,0]],fr:[[0,10],[.25,8],[.6,2],[.8,0]],fp:[[0,3],[.15,16],[.35,10],[.6,-4],[.74,6],[.85,0]],fq:[[0,-8],[.15,-10],[.35,0]],ff:[[0,0],[.1,12],[.22,0],[.72,0],[.78,7],[.88,0]],bx:[[0,-.325],[.1,-.32],[.22,-.285],[.45,-.225],[.76,-.2]],bz:[[0,0],[.08,.045],[.18,.115],[.28,.1],[.46,.035],[.66,0]],by:[[0,0],[.06,.004],[.15,.035],[.3,.15],[.52,.172],[.68,.11],[.78,.012],[.84,0]],br:[[0,0],[.16,20],[.4,8],[.7,0]],bp:[[0,26],[.12,34],[.26,24],[.5,2],[.7,8],[.83,0]],bq:[[0,0],[.12,10],[.26,6],[.45,0]],bf:[[0,24],[.1,26],[.2,4],[.3,0],[.72,0],[.77,8],[.87,0]]};for(let _ of Object.values(Ct))for(let M in _)_[M]=Zt(_[M]);function Jt(_,M,b,B,O,{dopo:z={},presto:k=1}={}){let Y={..._.c},[rt,p,w,U]=St[b]||St.ollie,R=p||w,N={...Y,tf:0,tr:0,...M},q=Y.yaw,Q=M.yaw??Y.yaw+rt,$=Y.spin+p,j=Y.flip+w,ft=Vt=>({ax:Y.ax+(N.ax-Y.ax)*Vt,az:Y.az+(N.az-Y.az)*Math.min(1,Vt/k),tf:0,tr:0}),mt=Vt=>Y.ay+(N.ay-Y.ay)*Vt+4*B*Vt*(1-Vt),Rt=Vt=>q+(Q-q)*n(Vt/k),vt=Vt=>Y.tilt+(N.tilt-Y.tilt)*n(Vt),ht=(Vt,ae,Ut)=>Vt+(ae-Vt)*n(Ut/k),Mt=R?.15:0,Dt=w<0?-1:w>0?1:0,Ot=32,Gt=Ct.shove,At=b==="roll"?null:U?Ct.kick:w?Ct[w<0?"kick":"heel"]:p?Gt:Ct.ollie,Yt=Y.fx>.28&&Y.bx>-.16,wt=["fx","fz","fy","fr","fp","fq","ff"],se=["bx","bz","by","br","bp","bq","bf"],oe={...Bt,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,...z},xe=Vt=>{let ae={},Ut=n(Vt/.16),pe=n((Vt-.6)/.4);if(!At){for(let de of[...wt,...se])ae[de]=Y[de]+(oe[de]-Y[de])*n(Vt);return ae}for(let[de,Wt]of[[wt,se],[se,wt]])de.forEach((Kt,Me)=>{let Fe=At[Yt?Wt[Me]:Kt](Vt);if(Yt&&(Me===0||Me===3||Me===5)&&(Fe=-Fe),de===(Yt?wt:se)&&p&&(Me===1||Me===3)){let Ve=Gt[Kt](Vt);w?Fe+=Gt[(Yt?Wt:de)[Me]](Vt)*Math.sign(p)*.8:Fe*=Math.sign(p)}let Ze=Y[Kt]+(Fe-Y[Kt])*Ut;ae[Kt]=Ze+(oe[Kt]-Ze)*pe});return U&&(ae.fz=Math.min(ae.fz,0)*1.25-.05*Math.sin(i*e(Vt/.8)),ae.fy+=.03*Math.sin(i*e(Vt/.85))),ae};for(let Vt=1;Vt<=Ot;Vt++){let Ut=Vt/Ot,pe=e(w&&!U?(Ut-.15)/.6:(Ut-.1)/.66),de=e(Ut/.32),Wt=R?n(e((Ut-.06)/.2))*(1-n(e((Ut-.7)/.16))):0,Kt=Math.sin(i*e((Ut-.08)/.5)),Me=Y.pit*(1-n(Ut*(w&&!U?2.1:1.6)))+N.pit*n(e((Ut-.4)/(k-.4))),Fe=U?66*Math.sin(i*e((Ut-.06)/.66)):0;_.k(O/Ot,{...ft(Ut),ay:mt(Ut),cx:ht(Y.cx,N.cx,Ut),cy:ht(Y.cy,N.cy,Ut),cz:ht(Y.cz,N.cz,Ut),tilt:vt(Ut),yaw:Rt(Ut),pit:Me,vert:Fe,lean:ht(Y.lean,N.lean,Ut),spin:Y.spin+p*(pe*.86+n(pe)*.14),flip:Y.flip+w*(pe*.88+n(pe)*.12),lift:Mt*Wt+(U?.1*Wt:0),fx:ht(Y.fx,Vt===Ot?Bt.fx:.2,de)+(Dt?.1*Kt:0),fz:(U?-.2:Dt*.17)*Kt+(p&&!Dt?.1*Kt*Math.sign(p)*-1*.6:0),fy:(U?.16:.05)*Kt*(R?1:0),bx:ht(Y.bx,Bt.bx,e((Ut-.2)/.5)),bz:p?-Math.sign(-p)*.12*Kt:0,by:U?.1*Kt:0,lift:0,...xe(Ut),...Vt===Ot?{...Bt,lift:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,flip:j,spin:$,yaw:Q,pit:N.pit,tf:N.tf,tr:N.tr,...z}:{}})}return _}let Pe=(_,M)=>{let[,b,B,O]=St[M]||St.ollie;return _.pronto=!0,Object.assign(_.c,{bx:-.318,bp:8,bf:8},O?{fx:.05,fz:-.02,fr:24}:B<0?{fx:.06,fz:-.012,fr:26}:B>0?{fx:.075,fz:.02,fr:4}:b?{fx:.1,fz:-.004,fr:10,bz:.01,br:5}:{fx:.05,fz:-.008,fr:16}),_},Xt=(_,M,b=.16,B=Oe,O=!1,z=0)=>{_.segna("stacca");let k=_.c,Y=O?-1:1;return _.k(b*.55,{ax:k.ax+M*b*.55,az:k.az+z*b*.55,..._.pronto?{bp:26,bf:24,fp:3,fq:-9}:{fx:O?.33:.06,bx:O?-.1:-.325,...O?{fp:26,ff:24}:{fr:22,fq:-10,fp:3,fz:-.01,bp:26,bf:24}}}),_.k(b*.45,{ax:_.c.ax+M*b*.45,az:_.c.az+z*b*.45,pit:_.c.pit+Y*B,cx:_.c.cx}),_},ve=1.05,_e=(_,M,b=.8,B=3,O=0)=>{_.segna("atterra",-.06);let z=_.c.yaw,k=Math.round(b/.05),Y=Math.cos((_.base+z)*t)*M<0?-1:1;for(let rt=1;rt<=k;rt++){let p=rt*b/k,w=rt/k,U=O*(1-n(w)),R=O*.55*4*n(w)*(1-n(w))*Y;_.k(b/k,{ax:_.c.ax+M*b/k*Math.cos(U*t),az:_.c.az+Math.abs(M)*b/k*Math.sin(Math.abs(U)*t),yaw:z-O*n(w),lean:B*Math.exp(-p*7)*Math.sin(p*26)+R})}return _},he=(_,M,b,B=0)=>{let O=_.c,z=s(s(s(s(r(1,_.base),r(2,O.tilt)),r(1,O.yaw)),r(2,O.pit)),r(0,O.lean)),k=o(z,[M-O.cx,b-O.cy,B-O.cz]);return _.k(1e-4,{cx:M,cy:b,cz:B,ax:O.ax+k[0],ay:O.ay+k[1],az:O.az+k[2]})},Ee=(_,M=-1)=>he(_,f.asse*M,-f.y),ye=_=>he(_,0,-f.ruota),Oe=(()=>{let _=10,M=45;for(let b=0;b<30;b++){let B=(_+M)/2,O=r(2,B),z=l([0,f.r,0],c(o(O,[-f.asse,-f.y,0]),-1));Math.min(...h.filter(k=>k[3]==="tail").map(k=>l(z,o(O,k))[1]))>0?_=B:M=B}return _})();function Se(_,M){let b=L(0),B=ve*(_==="f"?-1:1),O=M==="double"?1.05:.92,z=-B*(.55+.16+O/2);Pe(b,M).k(0,{ax:z}),b.k(.55,{ax:z+B*.55}),Ee(b),Xt(b,B),ye(b);let k=St[M],Y=Math.abs(k[1])+Math.abs(k[2])+Math.abs(k[0])>400;return b.segna("aria",.1),Jt(b,{ax:b.c.ax+B*O-0,ay:0,pit:0},M,x(O),O),_e(b,B,.65,Y?5:3)}function He(_,M,b,B,O,z){let k=["i",_,M,b.yaw,B,O].join();if(ut[k])return ut[k];let Y=.2,rt=.36,p;for(let w=0;w<18;w++){let U=(Y+rt)/2;p=Nt(_,M,{...b,cx:B*U},[B>0?"nose":"tail","legno"],null,[O,0],z),Math.min(p.luci[B>0?"rf":"rr"],p.luci[B>0?"tf":"tr"])<.002?Y=U:rt=U}return ut[k]=p}function Ue(_,M,b,B=M>0?180:0,O=b==="r"?.42:b==="b"?.4:S.cop){let z=b==="b",k=b==="V",Y=!z&&!k,rt=(R,N,q,Q=[0,0])=>Nt(b,B,R,N,q,Q,O),p=z?-M*12:0,w=z?-M*5:0,U=(R,N,q,Q,$)=>{let j=10,ft=34,mt;for(let Rt=0;Rt<12;Rt++){let vt=(j+ft)/2;mt=rt({...N,yaw:R*vt},q,Q,$),Math.min(mt.luci.rf,mt.luci.tf)>.015?ft=vt:j=vt}return mt};switch(_){case"5050":return rt({yaw:0,lean:w,cx:0,tf:p,tr:p},["tf","tr","rf","rr"]);case"50":return rt({yaw:0,lean:w,cx:-f.asse,tr:p},["tr","rr"],null,[15,0]);case"ng":return rt({yaw:0,lean:w,cx:f.asse,tf:p},["tf","rf"],null,[-14,0]);case"crook":return rt({yaw:-M*24,lean:-M*13,cx:f.asse,cz:M*.05,tf:-M*(Y?24:16)},["tf","rf"],["nose","legno"],[-34,-4]);case"over":return rt({yaw:M*24,lean:M*13,cx:f.asse,cz:-M*.05,tf:M*(Y?24:10)},["tf","rf"],["nose","legno"],[Y?-34:-24,-4]);case"smith":return U(M,{lean:-M*10,cx:-f.asse,cz:M*.016,tr:z?-M*6:0},["tr","rr"],["legno"],[-32,-4]);case"feeble":return Y?U(-M,{lean:M*7,cx:-f.asse,cz:-M*.016},["tr","rr"],["legno"],[-32,-4]):rt({yaw:-M*21,lean:0,cx:-f.asse,tr:z?-M*8:0},["tr","rr"],["rf"],[-6,12]);case"board":return Y?rt({yaw:-M*90,cx:0},["legno"],null,[1.5,0]):rt({yaw:-M*90,cx:-.09},["legno"],["rf"],[2,26]);case"lip":return Y?rt({yaw:M*90,cx:0},["legno"],null,[-1.5,0]):rt({yaw:M*90,cx:.09},["legno"],["rr"],[-26,-2]);case"nose":return He(b,B,{yaw:-M*90},1,-13,O);case"tail":return He(b,B,{yaw:M*90},-1,13,O);case"blunt":return He(b,B,{yaw:-M*90},-1,54,O);case"nb":return He(b,B,{yaw:M*90},1,-54,O)}}let Te={50:{bx:-.28},ng:{fx:.28},crook:{fx:.3},over:{fx:.3},smith:{bx:-.24,fx:.2},nose:{fx:.32,bx:-.12},tail:{bx:-.33,fx:.1},blunt:{bx:-.33,fx:.1},nb:{fx:.33,bx:-.1}},rn=["board","lip","nose","tail","blunt","nb"];function an(_,M,b,B,O,z){let k=O==="f"?1:-1,Y=rn.includes(b),rt=St[M];if(Y&&rt[0]){let Wt={fs180:"ollie",bs180:"ollie",fs360:"ollie",bs360:"ollie",fsflip:"kick",bsflip:"kick",fsheel:"heel",bsheel:"heel",bigspin:"shove",bigflip:"varial"}[M];rt=St[Wt],M=Wt}let p=L((k>0?180:0)-rt[0]),w=v[B],U=Math.round(Math.cos(p.base*t)),R=ve*1.1*U*(_==="f"?-1:1),N={...Ue(b,k,B)},q=w,Q=0;delete N.luci;let $=.42,j=rt[1]||rt[2]||["nb","blunt","lip"].includes(b)?.86:.74,ft=.95,mt=.5,Rt=["feeble","smith"].includes(b)?.72:.8,vt=-(mt-Q)/($+.16+j*Rt),ht=Math.atan2(-vt,Math.abs(R))/t*-k*(_==="f"?-1:1)*(Math.abs(rt[0])===180?-1:1),Mt=D[B]+(z!=="roll"?-.28:b==="5050"?.2:Y?.115:.03),Dt=Math.sign(R)*(Mt-.02)-R*($+.16+j+ft*.9);Pe(p,M).k(0,{ax:Dt,az:mt,yaw:ht}),p.k($,{ax:Dt+R*$,az:mt+vt*$}),Ee(p),Xt(p,R,.16,Oe,!1,vt),ye(p),p.segna("aria",.1);let Ot=rt[0]+N.yaw;Jt(p,{ax:p.c.ax+R*j,ay:q,az:Q,...N,yaw:Ot},M,x(j),j,{dopo:Te[b]||{},presto:Rt}),p.segna("sopra",-.08);let Gt=p.c.ax,At=Wt=>Gt+R*(Wt-.1*Wt*Wt/ft),Yt=p.c;for(let Wt=1;Wt<=8;Wt++){let Kt=ft*Wt/8,Me=Math.exp(-Kt*6)*Math.sin(Kt*22);p.k(ft/8,{ax:At(Kt),lean:Yt.lean+.5*Me,yaw:Ot+.3*Me,...z!=="roll"&&!Te[b]&&Wt>2?{bx:Yt.bx+(-.315-Yt.bx)*n((Wt-2)/5),fx:Yt.fx+(.07-Yt.fx)*n((Wt-2)/5)}:{}})}let wt=R*.8;p.segna("esci");let se=St[z],oe=p.c.yaw-N.yaw,xe=oe+se[0];Y&&z==="bs180"&&(xe=oe+Math.sign(N.yaw)*180),z!=="roll"&&p.k(.1,{ax:p.c.ax+wt*.1,bx:-.33,fx:.08,pit:p.c.pit+(Math.abs(N.pit)>30?0:13)});let Vt=z==="roll"&&["ng","crook","over","smith","nose","nb"].includes(b),ae=z==="roll"?Vt?.66:.5:.84,Ut=13,pe=Math.abs(((xe-oe)%360+360)%360-180)<90,de=Ut*k*(_==="f"?-1:1)*(Math.abs(rt[0])===180?-1:1)*(pe?-1:1);return Jt(p,{ax:p.c.ax+wt*ae,ay:0,az:Q+Math.tan(Ut*t)*Math.abs(wt)*ae+(Q?.1:.08),yaw:xe+de,pit:0,lean:0,cx:0,cy:-f.ruota,cz:0},z,x(ae),ae),_e(p,wt,.55,3,de)}function W(_,M,b,B){let O=St[M],z=L(-O[0]),k=Math.round(Math.cos(z.base*t)),Y=ve*1.1*k*(_==="f"?-1:1),rt=b==="manual"?1:-1,p=.55,w=.66,U=1.25,R=Math.sign(Y)*(D.M+(B==="roll"?.02:-.3))-Y*(p+.16+w+U)-rt*f.asse*0;Pe(z,M).k(0,{ax:R}),z.k(p,{ax:R+Y*p}),Ee(z),Xt(z,Y),ye(z),z.segna("aria",.1),Jt(z,{ax:z.c.ax+Y*w,ay:v.M+f.r,pit:rt*13,cx:-rt*f.asse,cy:-f.y},M,x(w),w,{presto:.85,dopo:rt>0?{bx:-.3}:{fx:.3}}),z.segna("sopra",-.08);let N=z.c.ax;for(let Q=1;Q<=6;Q++)z.k(U/6,{ax:N+Y*U*Q/6,pit:rt*(13+[1.5,-1.5,1,-1,.5,0][Q-1])});z.segna("esci"),B!=="roll"&&z.k(.1,{ax:z.c.ax+Y*.1,pit:rt*13+15,bx:-.33});let q=B==="roll"?.42:.76;return Jt(z,{ax:z.c.ax+Y*q,ay:0,pit:0,cx:0,cy:-f.ruota,yaw:z.c.yaw+St[B][0]},B,x(q),q),_e(z,Y,.62)}let on={vheel:()=>Se("r","vheel"),inward:()=>Se("r","inward"),double:()=>Se("r","double"),laser:()=>Se("r","laser"),imposs(){let _=Se("r","ollie"),M=_.K,b=M.findIndex(O=>O.pit===Oe)+2,B=15;for(let O=b;O<b+B;O++){let z=e((O-b)/11);M[O].wrap=360*(z*.7+n(z)*.3),z>0&&z<1&&(M[O].lift=.02,M[O].fx=.17+.1*Math.sin(i*z),M[O].fy=.28*Math.sin(i*Math.min(1,z*1.1)),M[O].fz=-.14*Math.sin(i*z),M[O].by=.03,M[O].ay+=.1*Math.sin(i*z),M[O].pit*=1-z)}for(let O=b+B;O<M.length;O++)M[O].wrap=360;return _},onefoot(){let _=L(0),M=.95,b=-M*1.7;return _.k(0,{ax:b}),_.k(.6,{ax:b+M*.6,bx:-.3}),Ee(_),_.k(.35,{ax:_.c.ax+M*.35,pit:13}),_.k(.3,{ax:_.c.ax+M*.3,pit:14}),_.k(.35,{ax:_.c.ax+M*.35,pit:12,fx:.3,fy:.12,fz:.08}),_.k(.9,{ax:_.c.ax+M*.9,pit:14,fx:.33,fy:.14}),_.k(.35,{ax:_.c.ax+M*.35,pit:13,fx:.17,fy:0,fz:0}),_.k(.25,{ax:_.c.ax+M*.25,pit:0}),ye(_),_e(_,M,.6)},nocomply(){let _=L(0),M=.95,b=-M*1.55;_.k(0,{ax:b}),_.k(.7,{ax:b+M*.7});let B=_.c.ax+.42;_.k(.16,{ax:_.c.ax+M*.16,bx:-.33,fw:.5,fX:B,fY:.1,fZ:.2}),Ee(_),_.k(.14,{ax:_.c.ax+M*.14,pit:Oe,fw:1,fX:B,fY:0,fZ:.22}),ye(_);let O=_.c;for(let z=1;z<=10;z++){let k=z/10;_.k(.075,{ax:O.ax+M*.75*k,ay:O.ay*(1-k)+4*.24*k*(1-k),pit:Oe*(1-n(k*1.4)),spin:-180*n(k*1.15),lift:.13*Math.sin(i*e(k*1.1)),bx:-.33+.13*k,bz:-.1*Math.sin(i*k),fw:1-n(e((k-.45)/.5)),fY:.3*n(e((k-.35)/.5))})}return _.k(.03,{spin:-180,lift:0,fw:0,ax:_.c.ax+M*.03}),_e(_,M,.85)},boneless(){let _=L(0),M=.8,b=-M*1.5;_.k(0,{ax:b}),_.k(.6,{ax:b+M*.6});let B=_.c.ax+.5;_.k(.3,{ax:_.c.ax+M*.3,h:1,hx:.02,hz:.1,fw:.6,fX:B,fY:.06,fZ:.24}),Ee(_),_.k(.2,{ax:_.c.ax+M*.2,pit:22,fw:1,fY:0}),ye(_);let O=_.c;for(let z=1;z<=12;z++){let k=z/12;_.k(.085,{ax:O.ax+M*1.02*k,ay:O.ay*(1-k)+4*.5*k*(1-k),pit:22*(1-n(k*1.4)),lean:24*Math.sin(i*k),fw:1-n(e((k-.25)/.4)),fY:.45*n(e((k-.12)/.5)),h:1-n(e((k-.7)/.25))})}return _e(_,M,.85)},fastplant(){let _=L(0),M=.8,b=-M*1.9;_.k(0,{ax:b}),_.k(.6,{ax:b+M*.6}),Ee(_),Xt(_,M),ye(_);let B=_.c,O=B.ax+M*.85-.12;for(let z=1;z<=20;z++){let k=z/20,Y=n(e((k-.16)/.22))*(1-n(e((k-.58)/.2)));_.k(.08,{ax:B.ax+M*1.6*k,ay:B.ay*(1-k)+.36*Math.sin(i*k)+.08*Math.sin(3*i*k)*-1,pit:Oe*(1-n(k*4))+8*Y,lean:16*Y,bx:-.33+.13*n(k*2),h:n(e((k-.08)/.14))*(1-n(e((k-.78)/.15))),hx:.02,hz:.1,bw:Y,bX:O,bY:0,bZ:.24})}return _.k(.06,{...Bt,ax:_.c.ax+M*.06}),_e(_,M,.8)},casper(){let _=L(0),M=.55,b=-.75;_.k(0,{ax:b}),_.k(.55,{ax:b+=M*.55}),Ee(_),Xt(_,M),ye(_);let B=_.c;for(let z=1;z<=10;z++){let k=z/10;_.k(.07,{ax:B.ax+M*.7*k,ay:B.ay*(1-k)+.22*4*k*(1-k)*.8,cy:-f.ruota+(f.ruota-.045)*k,pit:Oe*(1-k)+19*k,flip:-180*n(k*1.1),lift:.1*Math.sin(i*k),cx:-.36*k})}_.k(.12,{fx:.12,fy:-0,lift:.012,bx:-.3}),_.k(1.2,{ax:_.c.ax+.1,pit:21});let O=_.c;for(let z=1;z<=9;z++){let k=z/9;_.k(.075,{ax:O.ax+M*.7*k+.3*k,ay:.3*4*k*(1-k),cy:-.043-(f.ruota-.043)*k,pit:21*(1-k),flip:-180-180*n(k*1.15),lift:.14*Math.sin(i*k),cx:-.36*(1-k)})}return _.k(.03,{flip:-360,lift:0,...Bt}),_e(_,M*1.4,.8)},primo(){let _=L(0),M=.6,b=-.75;_.k(0,{ax:b}),_.k(.55,{ax:b+=M*.55});for(let O=1;O<=9;O++){let z=O/9;_.k(.07,{ax:b+M*.4*z,ay:.3*z*(1-z)*4*.8,cy:-f.ruota*(1-z),cz:.104*z*0,flip:-90*n(z),lift:.03+.1*Math.sin(i*z)+.068*z,fz:-0})}_.K.slice(-9).forEach((O,z)=>{O.ay+=.108*(z+1)/9}),_.k(.05,{ay:.108,lift:.1}),_.k(1.2,{ax:_.c.ax+.08,ay:.108});let B=_.c;for(let O=1;O<=9;O++){let z=O/9;_.k(.08,{ax:B.ax+M*.72*z+.25*z,ay:.108*(1-z)+.28*4*z*(1-z),cy:-f.ruota*z,flip:-90-270*n(z*1.1),lift:.1*(1-z)+.1*Math.sin(i*z)})}return _.k(.03,{flip:-360,lift:0,...Bt}),_e(_,M*1.5,.8)}},be=(_,M,b)=>Math.atan2(b?_:-_,Math.max(.05,M))/t;function re(_,M,b,B,O={}){let z=b<M,k=m(Math.min(M,b)).p[1],Y=O.v??.6,rt=O.vx||0,p=_.c,w=mt=>Math.sqrt(Y*Y+2*g*Math.max(0,k-m(mt).p[1])),U=[M],R=M,N=.01;for(;z?R>b:R<b;)R+=(z?-1:1)*w(R)*N,U.push(R);U[U.length-1]=b;let q=U.length-1,Q=q*N,$=Math.max(6,Math.round(Q/.04)),j=O.yaw0??O.yaw??0,ft=O.yaw??j;for(let mt=_.K.length?1:0;mt<=$;mt++){let Rt=mt/$,vt=Rt*q,ht=Math.min(q-1,Math.floor(vt)),Mt=U[ht]+(U[ht+1]-U[ht])*(vt-ht),Dt=m(Mt),Ot=j+(ft-j)*n(e((Rt-(O.da||0))/((O.a||1)-(O.da||0))));_.k(mt?Q/$:0,{ax:z?B-rt*Q*(1-Rt):B+rt*Q*Rt,ay:Dt.p[1],az:Dt.p[2],tilt:Dt.t,yaw:Ot+be(rt,w(Mt),!z),pit:0,lean:0,cx:0,cy:-f.ruota,cz:0,tf:0,tr:0})}return _}let Et={};function Re(_,M){if(Et[_+M])return Et[_+M];let b=M*90,B=Y=>{let rt=Ue(Y,M,"V");return{...rt,yaw:b+rt.yaw}},O=(Y,rt,p,w)=>Nt("V",90,Y,rt,p,w,S.cop),z=(Y,rt,p)=>He("V",90,{yaw:Y},rt,p,S.cop),k={...{rock:()=>O({yaw:0,cx:-.08},["legno"],["rf"],[2,26]),axle:()=>B("5050"),5050:()=>B("5050"),50:()=>B("50"),ng:()=>B("ng"),smith:()=>B("smith"),feeble:()=>B("feeble"),crook:()=>B("crook"),lip:()=>B("lip"),disaster:()=>B("lip"),tail_:()=>B("tail"),blunt_:()=>z(M*12,-1,62),nb_:()=>z(M*168,1,-62),feeblef:()=>O({yaw:b*.5,cx:-f.asse},["tr","rr"],["rf"],[-6,14]),tail:()=>z(M*180,-1,13),nose:()=>z(0,1,-13),pick:()=>O({yaw:0,cx:f.asse},["tf","rf"],null,[-12,0]),pivot:()=>O({yaw:M*180,cx:-f.asse},["tr","rr"],null,[15,0]),blunt:()=>z(0,-1,63),nb:()=>z(M*180,1,-63)}[_]()};return delete k.luci,Et[_+M]=k}let qt={50:Te[50],ng:Te.ng,crook:Te.crook,tail_:Te.tail,blunt_:Te.blunt,nb_:Te.nb,tail:Te.tail,blunt:Te.blunt,nb:Te.nb,nose:Te.nose,pick:Te.ng,pivot:{bx:-.28},smith:Te.smith},ee=["5050","50","ng","smith","feeble","crook","lip","tail_","blunt_","nb_"];function E({c:_,sd:M=-1,fakie:b=!1,en:B="ollie",out:O="roll",fine:z,revert:k=0,pop:Y=!1,gir:rt=0,poi:p=null,mano:w=null,tieni:U=.62}){let R=L(90),N=b?180*(rt?-Math.sign(rt):M):0,q=Re(_,M),Q=ee.includes(_),$=Q?-M*.95:0,j=B!=="ollie"||Y,ft=Q?.95:U,mt=(Q?.55+ft+.45:0)*$,Rt=-mt/2,vt=j?.34:.16;if(delete q.luci,re(R,2.1,vt,Rt,{yaw:N,v:j?1:.6,vx:$}),j){let Vt=R.c;R.k(.1,{fx:.08,bx:-.33,pit:0,ax:Vt.ax,ay:Vt.ay+.02}),R.k(.06,{pit:22,ay:Vt.ay+.06})}R.segna("centro",B==="ollie"?.1:0);let Mt=St[B],Dt=j?.72:.4,Ot=q.yaw;b&&!["tail"].includes(_)&&(Ot=N+(rt||0),(Q||_==="axle")&&(Ot=q.yaw+Math.round((N-q.yaw)/360)*360)),Mt[0]&&(Ot=q.yaw),Jt(R,{ax:Rt+$*Dt*.7,ay:S.cop,az:0,tilt:0,...q,yaw:Ot},B==="bigspin"?"shove3":B,j?x(Dt):_==="blunt"?.12:.06,Dt,{dopo:qt[_]||{}}),w&&(R.K[R.K.length-1].h=0);let Gt=R.c.ax;if(Q?(R.k(ft*.5,{ax:Gt+$*ft*.5,pit:R.c.pit+1.5}),R.k(ft*.5,{ax:Gt+$*ft,pit:q.pit})):(R.k(ft*.5,{pit:q.pit+(_==="rock"?-3:1)}),R.k(ft*.5,{pit:q.pit})),p){let Vt=Re(p,M),ae=Vt.yaw;R.k(.34,{...Vt,yaw:p==="tail"?M*180:ae,ax:R.c.ax+$*.15,...qt[p]||{}}),R.k(.5,{ax:R.c.ax})}R.segna("rientra");let At=St[O],Yt=z??M*180,wt=Yt,se=O!=="roll",oe=se?.78:_==="blunt_"||_==="nb_"?.66:.46,xe=m(se?.62:.42);if(se&&R.k(.12,{bx:-.33,fx:.08,pit:R.c.pit+(Math.abs(R.c.pit)>30?0:12)}),Jt(R,{ax:R.c.ax+$*oe*.6,ay:xe.p[1],az:xe.p[2],tilt:xe.t,yaw:wt+be($*.8,1.2,!0),pit:0,lean:0,cx:0,cy:-f.ruota,cz:0},O==="bigspin"?"shove3":O,se?.34:["rock","lip","disaster","feeblef","frock"].includes(_)?.1:_==="blunt_"||_==="nb_"?.2:.06,oe),re(R,se?.62:.42,k?2.6:2.2,R.c.ax,{yaw0:wt,yaw:wt+(k?Math.sign(wt||M)*180:0),da:.08,a:.62,v:1.2,vx:$*.8}),$){let Vt=R.K.map(Ut=>Ut.ax),ae=(Math.min(...Vt)+Math.max(...Vt))/2;R.K.forEach(Ut=>{Ut.ax-=ae})}return R}let y=_=>{let{corpo:M=0,en:b="ollie",fakie:B=!1,alto:O=.7,presa:z=null,piega:k={},piedi:Y=null,revert:rt=0,lato:p=-1,sulTail:w=null,dx:U=.5}=_,R=L(90),N=B?180*(M?-Math.sign(M):1):0,q=-Math.sign(M||0)*U,Q=Math.sqrt(8*O/g),$=Math.sqrt(2*g*O)/.96,j=-q*Q/2,ft=St[b];re(R,2.1,.1,j,{yaw:N,v:$,vx:q});let mt=R.c.yaw-N,Rt=R.c,vt=26,ht=m(.12);R.k(.05,{bx:-.3,fx:.1,pit:6,ay:Rt.ay+.06});let Mt=R.c;R.segna("centro");for(let Ot=1;Ot<=vt;Ot++){let Gt=Ot/vt,At=Math.sin(i*Gt),Yt=e((Gt-.04)/(z?.42:.7)),wt=ft[1]||ft[2]?n(e((Gt-.03)/.1))*(1-n(e((Gt-(z?.36:.62))/.1))):0,se=Math.sin(i*e(Gt/(z?.42:.62))),oe=z?n(e((Gt-(ft[1]||ft[2]?.4:.1))/.14))*(1-n(e((Gt-.78)/.14))):0,xe=n(e((Gt-.18)/.25))*(1-n(e((Gt-.62)/.25))),Vt=Math.sign(ft[2]),ae={ax:Mt.ax+q*Q*Gt,ay:Mt.ay+(ht.p[1]-Mt.ay)*Gt+4*O*Gt*(1-Gt),az:Mt.az+(ht.p[2]-Mt.az)*Gt+.24*At,tilt:Mt.tilt+(ht.t-Mt.tilt)*Gt-(_.piano??18)*At,yaw:N+mt*(1-Gt)+be(q,$,!0)*Gt+M*(Gt*.5+n(Gt)*.5),pit:6*(1-n(Gt*4))+(k.pit||0)*xe,lean:(k.lean||0)*xe,spin:ft[1]*(Yt*.86+n(Yt)*.14),flip:ft[2]*(Yt*.88+n(Yt)*.12),lift:.16*wt,fx:.1+.07*n(Gt*3)+(Vt?.1*se*wt:0),fz:Vt*.16*se*wt,fy:0,bx:-.3+.1*n(Gt*3),bz:ft[1]?-.1*se*wt:0,h:oe,hx:z?z[0]:0,hz:z?z[1]:.1};_.giu&&(ae.tilt+=_.giu*n(Gt)),Y&&Object.assign(ae,Y(xe,ae)),Ot===vt&&Object.assign(ae,Bt,{lift:0,h:0,pit:0,lean:0,spin:ft[1],flip:ft[2]}),R.k(Q/vt,ae)}if(_.giu&&R.K.slice(-1)[0].tilt,R.segna("rientra",-.18),w)return R;let Dt=N+M;return re(R,.12,rt?2.7:2.2,R.c.ax,{yaw0:Dt,yaw:Dt+(rt?Math.sign(M)*180:0),da:.12,a:.62,v:$,vx:q}),_.giu&&R.K.forEach((Ot,Gt)=>{Gt>R.K.length-14&&(Ot.tilt+=_.giu)}),R},J=(_,M,b,B=-1,O=0,z={})=>{let k=y({..._,sulTail:!0}),Y=k.K.length,rt=Re(M,B),p=k.c.yaw,w=Math.floor(Y-11),U=k.K[w],R=k.K[Y-1].t-U.t;for(let $=w+1;$<Y;$++){let j=(k.K[$].t-U.t)/R,ft=n(j),mt=k.K[$],Rt=(ht,Mt)=>ht+(Mt-ht)*ft,vt=rt.yaw+Math.round((p-rt.yaw)/360)*360;mt.tilt=Rt(mt.tilt,0),mt.pit=Rt(mt.pit,rt.pit),mt.lean=Rt(mt.lean,rt.lean||0),mt.yaw=Rt(mt.yaw,vt),mt.cx=Rt(0,rt.cx),mt.cy=Rt(-f.ruota,rt.cy),mt.ax=mt.ax,mt.ay=Rt(mt.ay,S.cop),mt.az=Rt(mt.az,0),$===Y-1&&Object.assign(mt,qt[M]||{},z)}Object.assign(k.c,k.K[Y-1]),delete k.c.arco,delete k.c.t;let N=Math.round(k.c.yaw/180)*180;k.k(.3,{pit:rt.pit-2}),k.k(.3,{pit:rt.pit});let q=m(.42),Q=b??N;return Jt(k,{ay:q.p[1],az:q.p[2],tilt:q.t,yaw:Q,pit:0,lean:0,cx:0,cy:-f.ruota,cz:0},"roll",.1,.46),re(k,.42,2.2,k.c.ax,{yaw0:Q,yaw:O?Q-180:Q,da:.1,a:.6,v:1.1}),k},pt=({sd:_=-1,presa:M=[.05,-.1],fine:b=null,piega:B=0,unPiede:O=!1,fakie:z=!1,giro:k=180,duePrese:Y=!1})=>{let rt=L(90),p=z?180:0,w=30;re(rt,2.1,.16,0,{yaw:p,v:1.1}),rt.segna("centro");let U=rt.c,R=m(.3),N=b??_*k;for(let q=1;q<=w;q++){let Q=q/w,$=n(e(Q/.4))*(1-n(e((Q-.62)/.38))),j=n(e((Q-.04)/.14))*(1-n(e((Q-.84)/.12)));rt.k(1.9/w,{ax:-_*.12*$,ay:U.ay+(R.p[1]-U.ay)*Q+1*$,az:U.az+(R.p[2]-U.az)*Q-.06*$+.1*Math.sin(i*Q),tilt:U.tilt+88*$,pit:B*$,yaw:p+N*n(e((Q-.3)/.45))-0,h:j,hx:M[0],hz:M[1],k:n(e((Q-.1)/.12))*(1-n(e((Q-.8)/.1))),kX:_*.1,kY:S.cop+.01,kZ:0,...O?{fy:.22*$,fx:.17+.16*$}:{}})}return rt.segna("rientra",-.3),re(rt,.3,2.2,0,{yaw:rt.c.yaw,v:1}),rt},lt=({corpo:_=-180,piede:M="f",presa:b=[.02,.1],alto:B=.42,su_:O=null,fine:z,arco:k=0})=>{let Y=L(90),rt=24,p=M+"w",w=M+"X",U=M+"Y",R=M+"Z";re(Y,2.1,.3,0,{yaw:0,v:.9});let N=Y.c,q=m(.34),Q=O?Re(O,-1):null;Y.k(1e-4,{[w]:.16,[U]:S.H+.012,[R]:-.2}),Y.segna("centro");let $=Q?Q.yaw:_;for(let j=1;j<=rt;j++){let ft=j/rt,mt=n(e((ft-.04)/.2))*(1-n(e((ft-.5)/.28))),Rt=Math.sin(i*ft),vt=n(e((ft-.55)/.45)),ht=Q?[0,S.cop,0]:q.p;Y.k(1.55/rt,{ax:-.05*Rt,ay:N.ay+(ht[1]-N.ay)*ft+B*Rt+.1*Rt,az:N.az+(ht[2]-N.az)*ft+.26*Rt,tilt:N.tilt+((Q?0:q.t)-N.tilt)*vt-12*Rt,yaw:$*n(e((ft-.22)/.6)),pit:Q?Q.pit*vt:0,lean:k*Rt,cx:Q?Q.cx*vt:0,cy:Q?-f.ruota+(Q.cy+f.ruota)*vt:-f.ruota,[p]:mt,h:n(e((ft-.03)/.14))*(1-n(e((ft-.8)/.15))),hx:b[0],hz:b[1],...j===rt&&Q?qt[O]||{}:{}})}if(Y.segna("rientra",Q?.5:-.3),Q){Y.k(.28,{pit:Q.pit-2}),Y.k(.28,{pit:Q.pit});let j=m(.42);Jt(Y,{ay:j.p[1],az:j.p[2],tilt:j.t,yaw:z??$,pit:0,lean:0,cx:0,cy:-f.ruota,cz:0},"roll",.1,.46),re(Y,.42,2.2,0,{yaw:Y.c.yaw,v:1.1})}else re(Y,.34,2.2,0,{yaw:Y.c.yaw,v:1.1});return Y},xt=[0,.1],bt=[.1,.1],nt=[.02,-.1],at=[.1,-.1],Tt=[-.08,-.1],zt=[-.4,0],F=[.4,0],it={"v-pump":()=>{let _=L(90);return re(_,3.1,.75,0,{yaw:0,v:.2}),_.segna("rientra"),re(_,.75,3.1,0,{yaw:0,v:.2}),_},"v-kickturn-b":()=>yt(-1),"v-kickturn-f":()=>yt(1),"sp-dropin":()=>{let _=L(90),M=Re("tail",1);_.k(0,{ay:S.cop,...M,...Te.tail,fx:.1,fy:0}),_.k(.7,{pit:M.pit+2}),_.segna("centro"),_.k(.25,{fx:.17,pit:M.pit+3});let b=_.c,B=m(.45);for(let O=1;O<=9;O++){let z=O/9;_.k(.05,{ay:b.ay+(B.p[1]-b.ay)*z*z,az:B.p[2]*z,tilt:B.t*n(z),pit:b.pit*(1-z),cx:b.cx*(1-n(z)),cy:b.cy+(-f.ruota-b.cy)*n(z),bx:-.33+.13*z})}return _.segna("rientra"),re(_,.45,4,0,{yaw:_.c.yaw,v:1.1}),_},"v-tail":()=>E({c:"tail",sd:1,fakie:!0,fine:180}),"sp-rock":()=>E({c:"rock",fine:0}),"sp-axle":()=>E({c:"axle"}),"v-nose":()=>E({c:"nose",fine:0}),"v-pivot":()=>E({c:"pivot"}),"v-rnr-b":()=>E({c:"rock",fine:-180}),"v-rnr-f":()=>E({c:"rock",fine:180}),"v-fakierock":()=>E({c:"rock",fakie:!0,gir:-180,fine:0,sd:-1,frk:1}),"v-slash-f":()=>It(1),"v-slash-b":()=>It(-1),"v-feeblefakie":()=>E({c:"feeblef",sd:1,fine:0}),"v-ollietofakie":()=>y({alto:.34}),"v-fakieollie":()=>y({fakie:!0,alto:.34}),"v-boneless":()=>lt({}),"sp-qblunt":()=>E({c:"blunt",fine:0}),"v-noseblunt":()=>E({c:"nb",sd:1,pop:!0,fine:180}),"v-ollie-f":()=>y({corpo:180,alto:.42}),"v-ollie-b":()=>y({corpo:-180,alto:.42}),"v-air-f":()=>y({corpo:180,presa:[-.04,.1],alto:.75}),"v-air-b":()=>y({corpo:-180,presa:nt,alto:.75}),"v-texas":()=>lt({corpo:180,piede:"b",presa:zt,alto:.34}),"v-sweeper":()=>lt({corpo:-180,piede:"b",presa:F,alto:.4,su_:"tail",arco:34}),"v-nosepick":()=>{let _=E({c:"pick",fine:0,tieni:.9});return gt(_,F,.8,2.7),_},"v-indy":()=>y({corpo:-180,presa:xt,alto:.8}),"v-mute":()=>y({corpo:-180,presa:bt,alto:.8}),"v-lien":()=>y({corpo:180,presa:at,alto:.8,piega:{pit:14}}),"v-method":()=>y({corpo:-180,presa:nt,alto:.85,piega:{lean:62,pit:8}}),"v-stale":()=>y({corpo:180,presa:Tt,alto:.82}),"v-japan":()=>y({corpo:-180,presa:bt,alto:.85,piega:{lean:55,pit:-10}}),"sp-handplant":()=>pt({}),"v-invert-tuck":()=>pt({presa:bt,piega:26}),"v-invert-fakie":()=>pt({fine:0}),"v-invert-onefoot":()=>pt({unPiede:!0}),"v-invert-f":()=>pt({sd:1,presa:xt}),"v-eggplant":()=>pt({sd:-1,presa:xt}),"v-andrecht":()=>pt({sd:-1,presa:nt,piega:-14}),"v-hohoplant":()=>{let _=pt({fine:0,piega:10});return _.due=1,_.K.forEach(M=>{M.h=0}),_},"v-elguerial":()=>pt({fakie:!0,fine:-360}),"v-miller":()=>pt({sd:1,presa:xt,fine:360}),"v-nocomply":()=>{let _=E({c:"tail",en:"shove",sd:1,fine:180}),M=.72;return _.K.forEach(b=>{b.fw=n(e((b.t-M)/.16))*(1-n(e((b.t-M-.52)/.24))),b.fX=.2,b.fY=S.H+.012+.16*n(e((b.t-M-.46)/.2)),b.fZ=-.24,b.fA=0}),_},"v-halfcab-b":()=>y({fakie:!0,corpo:-180,alto:.4}),"v-halfcab-f":()=>y({fakie:!0,corpo:180,alto:.4}),"v-fastplant":()=>lt({piede:"b",presa:xt,alto:.5}),"v-tailgrab":()=>y({corpo:-180,presa:zt,alto:.8,piega:{pit:14}}),"v-nosegrab":()=>y({corpo:-180,presa:F,alto:.8,piega:{pit:-14}}),"v-crailair":()=>y({corpo:180,presa:F,alto:.8,piega:{pit:-10,lean:14}}),"v-roast":()=>y({corpo:180,presa:[-.02,-.1],alto:.82,piega:{lean:-10}}),"v-bigspin":()=>y({corpo:-180,en:"shove",alto:.5}),"v-fsflip":()=>y({corpo:180,en:"kick",alto:.52}),"v-bsflip":()=>y({corpo:-180,en:"kick",alto:.52}),"v-lien-tail":()=>J({corpo:180,presa:at,alto:.75},"tail",180,1),"v-air-tail":()=>J({corpo:-180,presa:nt,alto:.75},"tail"),"v-bodyjar":()=>J({corpo:-180,presa:F,alto:.7,piega:{pit:14}},"tail"),"v-madonna":()=>J({corpo:180,presa:at,alto:.8,piedi:_=>({fy:-.12*_,fz:.3*_,fx:.2})},"tail",180,1),"v-air-disaster":()=>J({corpo:-180,presa:nt,alto:.75},"disaster"),"v-indy-disaster":()=>J({corpo:-180,presa:xt,alto:.75},"disaster"),"v-boneless-disaster":()=>lt({su_:"disaster"}),"v-boneless-tail":()=>lt({su_:"tail"}),"v-boneless-axle":()=>lt({su_:"axle",fine:-180}),"v-sweeper-disaster":()=>lt({piede:"b",presa:F,su_:"disaster",arco:34}),"v-fastplant-disaster":()=>lt({piede:"b",presa:xt,su_:"disaster",alto:.5}),"v-kick-indy":()=>y({corpo:-180,en:"kick",presa:xt,alto:.9}),"v-heel-indy":()=>y({corpo:-180,en:"heel",presa:xt,alto:.9}),"v-varial-indy":()=>y({corpo:-180,en:"varial",presa:xt,alto:.95}),"v-tre-indy":()=>y({corpo:-180,en:"tre",presa:xt,alto:1}),"v-kick-melon":()=>y({corpo:-180,en:"kick",presa:nt,alto:.9}),"v-indy-360":()=>y({corpo:-360,presa:xt,alto:.95}),"v-cab-indy":()=>y({fakie:!0,corpo:-360,presa:xt,alto:.95}),"v-stale-360":()=>y({corpo:360,presa:Tt,alto:.95}),"v-540-tailgrab":()=>y({corpo:-540,presa:zt,alto:1.1}),"v-540-stale":()=>y({corpo:540,presa:Tt,alto:1.1}),"v-540-varial":()=>y({corpo:-540,en:"shove",presa:xt,alto:1.15,giu:0,piega:{lean:50}}),"v-540-kick":()=>y({corpo:-540,en:"kick",presa:bt,alto:1.2,piega:{lean:50}}),"v-720-varial":()=>y({corpo:-720,en:"shove",presa:xt,alto:1.25}),"v-judo":()=>y({corpo:-180,presa:nt,alto:.85,piedi:_=>({fx:.17+.28*_,fz:.12*_,fy:.06*_})}),"v-airwalk":()=>y({corpo:-180,presa:F,alto:.95,piedi:_=>({fx:.17+.16*_,fz:-.26*_,fy:.02*_,bx:-.2-.1*_,bz:.28*_,by:.02*_})}),"v-benihana":()=>y({corpo:-180,presa:zt,alto:.9,piedi:_=>({bz:-.12*_,by:-.3*_,bx:-.22+.02*_})}),"v-bsvarial":()=>y({corpo:-180,en:"shove",presa:null,alto:.75}),"v-saranwrap":()=>y({corpo:-180,presa:F,alto:.9,piedi:(_,M)=>({fx:.2+.3*Math.sin(_*i),fz:.22*Math.sin(_*i*2),fy:.16*Math.sin(_*i)})}),"v-cab":()=>y({fakie:!0,corpo:-360,alto:.75}),"v-fscab":()=>y({fakie:!0,corpo:360,alto:.75}),"v-360-f":()=>y({corpo:360,alto:.75}),"v-360-b":()=>y({corpo:-360,alto:.75}),"v-fs540":()=>y({corpo:540,presa:[-.04,.1],alto:1.1}),"v-rodeo":()=>y({corpo:540,presa:at,alto:1.2,piega:{lean:-110}}),"v-540":()=>y({corpo:-540,presa:bt,alto:1.15,piega:{lean:100}}),"v-720":()=>y({corpo:-720,presa:bt,alto:1.3,piega:{lean:40}}),"v-900":()=>y({corpo:-900,presa:xt,alto:1.45,piega:{lean:60}}),"v-1080":()=>y({corpo:-1080,presa:bt,alto:1.6,piega:{lean:30}}),"v-crail":()=>{let _=E({c:"tail_",sd:-1,pop:!0});return gt(_,F,1.1,2.9),_},"v-5050-tail":()=>E({c:"5050",sd:-1,poi:"tail",fine:-180}),"v-smith-tail":()=>E({c:"smith",sd:1,poi:"tail",fine:180}),"v-5050-50":()=>E({c:"5050",sd:1,poi:"50",fine:180}),"v-halfcab-disaster":()=>E({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-blunt":()=>E({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-axle":()=>E({c:"axle",fakie:!0,gir:-180,pop:!0,fine:180}),"v-halfcab-smith":()=>E({c:"smith",sd:1,fakie:!0,gir:180,pop:!0,fine:-180}),"v-ollie-f-revert":()=>y({corpo:180,alto:.42,revert:1}),"v-ollie-b-revert":()=>y({corpo:-180,alto:.42,revert:1}),"v-air-f-revert":()=>y({corpo:180,presa:[-.04,.1],alto:.75,revert:1}),"v-air-b-revert":()=>y({corpo:-180,presa:nt,alto:.75,revert:1}),"v-indy-revert":()=>y({corpo:-180,presa:xt,alto:.8,revert:1}),"v-halfcab-disaster-revert":()=>E({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0,revert:1}),"v-halfcab-blunt-shove":()=>E({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"shove"}),"v-halfcab-blunt-kick":()=>E({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"kick"})};function gt(_,M,b,B){_.K.forEach(O=>{O.h=n(e((O.t-b)/.2))*(1-n(e((O.t-B+.2)/.2))),O.hx=M[0],O.hz=M[1]})}function yt(_){let M=L(90),b=-_*.35;re(M,3,.8,0,{yaw:0,v:.35,vx:b}),M.segna("centro"),Ee(M);let B={...M.c},O=16,z=_*180+be(b,.5,!0);for(let k=1;k<=O;k++){let Y=k/O;M.k(.85/O,{ax:B.ax+b*.2*Y,yaw:B.yaw+(z-B.yaw)*n(Y),pit:13*Math.sin(i*Y)**.7,bx:-.2-.1*Math.sin(i*Y)})}return ye(M),M.segna("rientra",-.1),re(M,.8+2*f.asse,3,M.c.ax,{yaw:_*180,v:.5,vx:b}),M}function It(_){let M=L(90),b=-_*1.15,B=18;re(M,2.6,.45,-b*.5,{yaw:0,v:1.5,vx:b}),M.segna("centro"),Ee(M);let O={...M.c},z=_*180+be(b,1.4,!0),k=Re("50",_),Y=m(.45+2*f.asse*.8);for(let rt=1;rt<=B;rt++){let p=rt/B,w=n(e(p/.42))*(1-n(e((p-.62)/.38))),U=(R,N)=>R+(N-R)*p;M.k(1/B,{ax:O.ax+b*p,ay:U(O.ay,Y.p[1]+f.r)+(S.cop+.06-U(O.ay,Y.p[1]+f.r))*w*.92,az:U(O.az,Y.p[2])*(1-.97*w),tilt:U(O.tilt,Y.t)*(1-.55*w),yaw:O.yaw+(z-O.yaw)*(p*.5+n(p)*.5),pit:16*w,lean:_*-4*w,bx:-.2-.1*w})}return ye(M),M.segna("rientra",-.1),re(M,.55,2.7,M.c.ax,{yaw:_*180,v:1.5,vx:b}),M}let Pt={rock:["rock",-1,0],axle:["axle",-1],5050:["5050",1],"5050b":["5050",-1],50:["50",1],tail:["tail",1,180],nose:["nose",-1,0],blunt:["blunt",-1,0],nb:["nb",1,180],disaster:["disaster",-1],disasterf:["disaster",1],feeble:["feeble",-1],smith:["smith",1],lipslide:["lip",-1],nosegrindf:["ng",1],nosegrind:["ng",-1],tailslidef:["tail_",1],tailslide:["tail_",-1]},$t=(_,M)=>_[2]??M*180;function _t(_){if(it[_])return it[_]();let M=_.slice(2),b=M.match(/^(5050|50|smith|feeble|lipslide|nosegrind|tailslide|crook|disaster|bluntslide|nbslide)-([fb])$/);if(b){let N={lipslide:"lip",nosegrind:"ng",tailslide:"tail_",bluntslide:"blunt_",nbslide:"nb_"}[b[1]]||b[1],q=b[2]==="f"?1:-1;return E({c:N,sd:q,pop:["lip","tail_","disaster","blunt_","nb_"].includes(N)})}let B=M.match(/^(kick|heel|varial|tre|hard|shove)fakie$/);if(B)return y({en:B[1],alto:.5});let O=M.split("-"),z="ollie",k="roll",Y=0,rt=["shove","kick","heel","varial","bigspin","tre"];rt.includes(O[0])&&(z=O.shift()),O[O.length-1]==="revert"?(Y=1,O.pop()):rt.includes(O[O.length-1])&&O.length>1&&(k=O.pop());let p=Pt[O.join("-")];if(!p)throw new Error("rampa sconosciuta: "+_);let[w,U]=p,R=$t(p,U);return E({c:w,sd:U,en:z,out:k,fine:k==="bigspin"?R+(R?Math.sign(R):-1)*180:R,revert:Y,fakie:w==="tail"&&z==="ollie",pop:["lip","tail_","disaster","nb"].includes(w)})}let ie=_=>{if(/^v-/.test(_)||["sp-dropin","sp-rock","sp-axle","sp-qblunt","sp-handplant"].includes(_))return"V";if(/^sp-/.test(_))return"F";let M=_.split("-");return M.length<4?M[2]?"M":"F":/manual/.test(M[2])?"M":M[2][0]};function Ht(_){let M=ie(_);if(M==="V")return{P:_t(_),s:M};if(/^sp-/.test(_)){let rt=on[_.slice(3)](),p=rt.F;if(!p.some(w=>w.n==="aria")){let w=p.findIndex(U=>U.n==="atterra");p.splice(w,0,{n:"aria",t:Math.min(p[w].t-.4,p[w-1].t+.3+(w<2?.3:0))})}return{P:rt,s:M}}let[b,B,O,z,k="roll"]=_.split("-"),Y=b==="s"||b==="n";return b={r:"r",s:"r",f:"f",n:"f"}[b],O?/manual/.test(O)?(z&&z!=="f"&&z!=="b"&&(k=z),{P:W(b,B,O,k),s:M,specchio:Y}):{P:an(b,B,O.slice(1),O[0],z,k),s:M,specchio:Y}:{P:Se(b,B),s:M,specchio:Y}}function Lt(_,M){let b=et(_,M.tav,...M.tau),B=0,O=null,z=(p,w,U)=>{for(let R of w){let N=tt(p,R),q=H(_,N)-(U?R[3]:0);q<B&&(B=q,O=N)}};z(M.tav,h);for(let p of b)z(p,V),z(p,A,1);if(B>-.001)return null;let k=.002,Y=[0,1,2].map(p=>{let w=[...O],U=[...O];return w[p]+=k,U[p]-=k,H(_,w)-H(_,U)}),rt=Math.hypot(...Y)||1;return c(Y,-B/rt)}let jt=[-1,-.97,-.86,-.62,-.36,-.12,.14,.4,.64,.84,.95,1.04].map(_=>_*.148),Ne=[.0165,.0285,.0375,.041,.0405,.043,.048,.052,.052,.0435,.0305,.008],dn=[.03,.055,.078,.086,.088,.08,.064,.052,.045,.039,.032,.024],ms=(_,M)=>{let b=0;for(;b<jt.length-2&&jt[b+1]<M;)b++;return _[b]+(_[b+1]-_[b])*e((M-jt[b])/(jt[b+1]-jt[b]))},Fi=[];for(let _=-20;_<=20;_++)for(let M=-4;M<=4;M++){let b=_*.0202,B=M/4*T(b);Fi.push([b,P(b,B)+.0066,B],[b,P(b,B)-f.sotto,B])}function ir(_,M,b){let B=a(_.q),O=o(_.q,[0,1,0]),z=o(M.tav.q,[0,1,0]),k=.006*n((.985-Math.abs(O[0]*z[0]+O[1]*z[1]+O[2]*z[2]))/.06),Y=Math.tan((_.f||0)*t),rt=0,p=0,w=9,U=0,R=N=>{let q=o(B,l(N,c(_.p,-1)));if(q[2]<jt[0]||q[2]>jt[11])return;let Q=ms(Ne,q[2]),$=Math.max(0,q[2]-.055)*Y-k,j=ms(dn,q[2]);Math.abs(q[0])>=Q||q[1]<=$+5e-4||q[1]>=$+j||(rt=Math.max(rt,q[1]-$),p=Math.max(p,$+j-q[1]))};for(let N of Fi)R(tt(M.tav,N));for(let N of b){for(let q of V)R(tt(N,q));for(let q of A)R(tt(N,q))}return rt}let bi=.43,Ae=_=>{let M=Math.hypot(..._)||1;return c(_,1/M)},bn=(_,M)=>[_[1]*M[2]-_[2]*M[1],_[2]*M[0]-_[0]*M[2],_[0]*M[1]-_[1]*M[0]],ln=(_,M)=>_[0]*M[0]+_[1]*M[1]+_[2]*M[2];function Xn(_,M){_=Ae(_);let b=Ae(bn(_,M)),B=bn(b,_),O=[b,_,B],z=b[0]+_[1]+B[2],k;if(z>0){let Y=Math.sqrt(z+1)*2;k=[(_[2]-B[1])/Y,(B[0]-b[2])/Y,(b[1]-_[0])/Y,Y/4]}else if(b[0]>_[1]&&b[0]>B[2]){let Y=Math.sqrt(1+b[0]-_[1]-B[2])*2;k=[Y/4,(_[0]+b[1])/Y,(B[0]+b[2])/Y,(_[2]-B[1])/Y]}else if(_[1]>B[2]){let Y=Math.sqrt(1+_[1]-b[0]-B[2])*2;k=[(_[0]+b[1])/Y,Y/4,(B[1]+_[2])/Y,(B[0]-b[2])/Y]}else{let Y=Math.sqrt(1+B[2]-b[0]-_[1])*2;k=[(B[0]+b[2])/Y,(B[1]+_[2])/Y,Y/4,(b[1]-_[0])/Y]}return k}function sr(_,M,b,B){let O=[0,.082,-.08],z=_.length,k=_.map(ht=>[tt(ht.fr,O),tt(ht.re,O)]),Y=B?ht=>ht:ht=>[ht[0],0,ht[2]],rt=_.map(ht=>[Y(o(ht.fr.q,[0,0,1])),Y(o(ht.re.q,[0,0,1]))]),p=(ht,Mt)=>{let Dt=Math.max(.6,Mt*M),Ot=Math.ceil(Dt*2.5);return ht.map((Gt,At)=>{let Yt=0,wt=ht[0].map(()=>0);for(let se=-Ot;se<=Ot;se++){let oe=Math.exp(-.5*(se/Dt)**2),xe=ht[Math.max(0,Math.min(z-1,At+se))];Yt+=oe;for(let Vt=0;Vt<wt.length;Vt++)wt[Vt]+=xe[Vt]*oe}return wt.map(se=>se/Yt)})},w=k.map(([ht,Mt])=>c(l(ht,Mt),.5)),U=p(w,.085),R=p(rt.map(([ht,Mt])=>l(Ae(ht),Ae(Mt))),.06).map(Ae),N=p(k.map(([ht,Mt])=>Y(l(ht,c(Mt,-1)))),.06),q=[0,1].map(ht=>p(rt.map(Mt=>Ae(Mt[ht])),.05)),Q=w[0][1],$=B?p(p(_.map(ht=>Ae(l(l(o(ht.fr.q,[0,.5,0]),o(ht.re.q,[0,.5,0])),[0,.42,0]))),.1).map(Ae),.05).map(Ae):_.map(()=>[0,1,0]),j=(b.find(ht=>ht.n==="stacca")||{t:.5}).t,ft=(b.find(ht=>ht.n==="atterra")||{t:9}).t,mt=(ht,Mt,Dt,Ot)=>Math.exp(-(((ht-Mt)/(ht<Mt?Dt:Ot))**2)),Rt=_.map((ht,Mt)=>{let Dt=Mt/M,Ot=U[Mt][1]-Q,Gt=Dt-ft,At=.092*mt(Dt,j+.03,.24,.1)-.025*mt(Dt,j+.24,.08,.12)+(Gt>-.1?.122*Math.exp(-Math.max(0,Gt-.13)*5.2)*Math.cos(Math.max(0,Gt-.13)*7.5)*n((Gt+.02)/.15):0)+.004*Math.sin(Dt*7.1),Yt=Ae(N[Mt]),wt=.055*mt(Dt,j+.1,.2,.16)-.03*mt(Dt,ft+.1,.12,.25);if(B){let se=.7-At*.8;return l(l(U[Mt],c($[Mt],se)),l(c(R[Mt],-(.125+At*.35)),c(Yt,-wt)))}return[U[Mt][0]-R[Mt][0]*(.125+At*.35)-Yt[0]*wt,Q+.765-At+Ot*.6,U[Mt][2]-R[Mt][2]*(.125+At*.35)-Yt[2]*wt]}),vt=[0,1].map(ht=>{let Mt=k[0][ht],Dt=[0,0,0],Ot=8,Gt=1/M/Ot,At=[[0,0,0]];Dt=c(l(k[Math.min(1,z-1)][ht],c(k[0][ht],-1)),M);for(let Yt=1;Yt<z;Yt++){for(let wt=1;wt<=Ot;wt++){let se=l(c(k[Yt-1][ht],1-wt/Ot),c(k[Yt][ht],wt/Ot)),oe=c(l(k[Yt][ht],c(k[Yt-1][ht],-1)),M);for(let xe=0;xe<3;xe++)Dt[xe]+=(520*(se[xe]-Mt[xe])+20*(oe[xe]-Dt[xe]))*Gt,Mt=Mt.slice(),Mt[xe]+=Dt[xe]*Gt}At.push(l(Mt,c(k[Yt][ht],-1)))}return At});_.forEach((ht,Mt)=>{let Dt=R[Mt],Ot=Ae(N[Mt]),Gt=Mt/M,At=.035*mt(Gt,j+.36,.12,.22),Yt=Ae(l(l($[Mt],c(Dt,.26)),c(Ot,At*-4)));ht.bu={p:l(Rt[Mt],c($[Mt],.02)),q:Xn(Yt,Ae(l(Dt,c(Yt,-ln(Dt,Yt)))))};for(let wt of ht.mani){if(wt.ferma||ht["av"+wt.tipo[0]])continue;let se=wt.tipo==="presa",oe=se?wt.dx?-1:1:ln(l(wt.p,c(Rt[Mt],-1)),Ot)>=0?1:-1,xe=l(l(l(Rt[Mt],c(Yt,.45)),c(Ot,oe*.17)),c(Dt,.09)),Vt=.3,ae=se?[0,-.002,.034]:[0,.018,-.028],Ut=se?[0,.05,.104]:[0,.052,.03],pe=Ae(l(Ut,c(ae,-1))),de=Math.hypot(...l(Ut,c(ae,-1)));if(se||(wt.dx=oe<0),wt.chiude<1){let qn=l(l(l(Rt[Mt],c(Ot,oe*.34)),c(Yt,.1)),c(Dt,.2)),cn=wt.chiude;wt.p=l(l(c(qn,1-cn),c(wt.p,cn)),c(Dt,.1*Math.sin(i*cn)))}let Wt=[0,0,0,1],Kt,Me,Fe,Ze,Ve;for(let qn=0;qn<4;qn++){Kt=l(wt.p,o(wt.q,l(ae,c(o(Wt,pe),de)))),Fe=l(xe,c(Kt,-1));let cn=Math.hypot(...Fe);cn>Vt*1.97&&(Fe=c(Fe,Vt*1.97/cn),cn=Vt*1.97);let xn=c(Fe,1/cn);Ze=l(c(Ot,oe),c(Dt,.35)),Ze=Ae(l(Ze,c(xn,-ln(Ze,xn)))),Me=l(Kt,l(c(Fe,.5),c(Ze,Math.sqrt(Math.max(0,Vt*Vt-cn*cn/4))))),Ve=Ae(l(Me,c(Kt,-1)));let gs=o(a(wt.q),Ve),oi=bn(pe,gs),uo=Math.hypot(...oi),Bh=Math.atan2(uo,ln(pe,gs)),zl=Math.min(Bh*.85,52*t);if(uo>1e-4){let fo=Math.sin(zl/2)/uo;Wt=[oi[0]*fo,oi[1]*fo,oi[2]*fo,Math.cos(zl/2)]}}let wi=Ae(l(l(Kt,Fe),c(Me,-1)));ht["pa"+wt.tipo[0]]={p:l(wt.p,o(wt.q,ae)),q:s(wt.q,Wt),s:wt.s},ht["av"+wt.tipo[0]]={p:Kt,q:Xn(Ve,Ae(l(Ze,c(Ve,-ln(Ze,Ve))))),s:wt.s},ht["om"+wt.tipo[0]]={p:Me,q:Xn(wi,Ae(l(Ze,c(wi,-ln(Ze,wi))))),s:wt.s}}[["fr","sf","cf","of",1],["re","sr","cr","or",-1]].forEach(([wt,se,oe,xe,Vt],ae)=>{let Ut=k[Mt][ae],pe=l(l(Rt[Mt],c(Ot,Vt*.1)),c($[Mt],Vt*At)),de=l(pe,c(Ut,-1)),Wt=Math.hypot(...de),Kt=bi*2*.988,Me=.34;Wt>Kt&&(de=c(de,Kt/Wt),pe=l(Ut,de),Wt=Kt),Wt<Me&&(de=c(de,Me/Wt),pe=l(Ut,de),Wt=Me);let Fe=c(de,1/Wt),Ze=1-Wt/(bi*2),Ve=l(l(c(q[ae][Mt],.75),c(Dt,.5)),c(Ot,Vt*(.2+Ze*.9)));Ve=Ae(l(Ve,c(Fe,-ln(Ve,Fe))));let wi=l(Ut,l(c(de,.5),c(Ve,Math.sqrt(Math.max(0,bi*bi-Wt*Wt/4))))),qn=Ae(l(wi,c(Ut,-1)));ht[se]={p:Ut,q:Xn(qn,Ae(l(Ve,c(qn,-ln(Ve,qn))))),f:Math.min(1,Math.max(0,(Ze-.02)/.32))};let cn=Ae(l(pe,c(wi,-1)));ht[oe]={p:wi,q:Xn(cn,Ae(l(Ve,c(cn,-ln(Ve,cn)))))};let xn=vt[ae][Mt],gs=Math.hypot(...xn);gs>.03&&(xn=c(xn,.03/gs)),xn=[xn[0],xn[1]*.5,xn[2]];let oi=Ae(l(qn,c(xn,-5)));ht[xe]={p:l(Ut,xn),q:Xn(oi,Ae(l(Ve,c(oi,-ln(Ve,oi)))))}})})}function Oi(_,M=24,b){let{P:B,s:O,specchio:z}=Ht(_),k=B.K[B.K.length-1].t,Y=Math.round(k*M),rt=[];for(let w=0;w<=Y;w++)rt.push(kt(B,w/M));let p=Math.round(M/6);for(let w=0;w<12;w++){let U=rt.map(R=>Lt(O,R));if(U.every(R=>!R))break;rt.forEach((R,N)=>{let q=0,Q=null;for(let $=-p;$<=p;$++)if(U[N+$]){let j=.5+.5*Math.cos(i*$/(p+1)),ft=Math.hypot(...U[N+$])*j;ft>q&&(q=ft,Q=c(U[N+$],j))}if(Q)for(let $ of[R.tav,R.fr,R.re,...R.mani.filter(j=>j.tipo==="presa"&&!j.ferma)])$.p=l($.p,Q)})}for(let w of rt)[w.tf,w.tr]=et(O,w.tav,...w.tau),delete w.tau;for(let w of["fr","re"])for(let U=0;U<6;U++){let R=rt.map(q=>ir(q[w],q,[q.tf,q.tr]));if(b&&b(w,U,R),Math.max(...R)<.0015)break;let N=Math.max(1,Math.round(M/14));rt.forEach((q,Q)=>{let $=0;for(let j=-N;j<=N;j++)R[Q+j]>8e-4&&($=Math.max($,R[Q+j]*(.5+.5*Math.cos(i*j/(N+1)))));$&&(q[w].p=l(q[w].p,c(o(q[w].q,[0,1,0]),$)))})}return sr(rt,M,B.F,O==="V"),{k:_,s:O,specchio:!!z,fps:M,durata:k,fasi:B.F,f:rt}}return{dentro:ir,film:Oi,passi:_=>{let{P:M,s:b,specchio:B}=Ht(_);return{s:b,specchio:!!B,durata:M.K[M.K.length-1].t,fasi:M.F,fakie:Math.round(M.c.yaw/180)%2===0}},fuori:H,luci:dt,trucks:et,appoggia:Nt,GR:Ue,COP:Re,LEGNO:h,pista:Ht,posa:kt,T:f,Q:S,H:v,GIRI:St,scena:ie,qm:s,qa:r,qv:o}})});var I0={};Xh(I0,{film:()=>C0,mostra:()=>R0});var pc=0,Xo=1,mc=2;var Hs=1,ua=2,cs=3,xi=0,en=1,Mn=2,Pi=0,hs=1,qo=2,Yo=3,Zo=4,gc=5;var Li=100,_c=101,xc=102,vc=103,yc=104,Mc=200,Sc=201,bc=202,wc=203,Jo=204,$o=205,Tc=206,Ac=207,Ec=208,Rc=209,Cc=210,Ic=211,Pc=212,Lc=213,Dc=214,Nr=0,Ur=1,Fr=2,ji=3,Or=4,Br=5,zr=6,kr=7,Ko=0,Nc=1,Uc=2,Vn=0,Qo=1,jo=2,tl=3,el=4,nl=5,Ws=6,il=7;var sl=300,ii=301,vi=302,Xs=303,qs=304,ts=1e3,Un=1001,Vr=1002,De=1003,fa=1004;var rl=1005;var Qe=1006,Fc=1007;var Di=1008;var fn=1009,al=1010,ol=1011,us=1012,da=1013,In=1014,Sn=1015,Pn=1016,pa=1017,ma=1018,Ni=1020,ll=35902,cl=35899,hl=1021,ul=1022,Ln=1023,Bn=1026,Gn=1027,fl=1028,ga=1029,yi=1030,_a=1031;var xa=1033,Ys=33776,Zs=33777,Js=33778,$s=33779,va=35840,ya=35841,Ma=35842,Sa=35843,ba=36196,wa=37492,Ta=37496,Aa=37488,Ea=37489,Ks=37490,Ra=37491,Ca=37808,Ia=37809,Pa=37810,La=37811,Da=37812,Na=37813,Ua=37814,Fa=37815,Oa=37816,Ba=37817,za=37818,ka=37819,Va=37820,Ga=37821,Ha=36492,Wa=36494,Xa=36495,qa=36283,Ya=36284,Qs=36285,Za=36286;var Ms=2300,Gr=2301,Pr=2302,Bo=2303,zo=2400,ko=2401,Vo=2402;var Oc=3200;var Ja=0,Bc=1,si="",Je="srgb",Ss="srgb-linear",bs="linear",we="srgb";var Lr=7680;var zc=519,kc=512,Vc=513,Gc=514,dl=515,Hc=516,Wc=517,pl=518,ml=519,Xc=35044,$a=35048;var gl="300 es",yn=2e3,es=2001;function Zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jh.Float16Array=Float16Array);function $h(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ns(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qc(){let i=ns("canvas");return i.style.display="block",i}var Vl={},is=null;function _l(...i){let t="THREE."+i.shift();is?is("log",t,...i):console.log(t,...i)}function Yc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=Yc(i);let t="THREE."+i.shift();if(is)is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Yc(i);let t="THREE."+i.shift();if(is)is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fn(...i){let t=i.join(" ");t in Vl||(Vl[t]=!0,te(...i))}function Zc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jc={[Nr]:Nr,[Fr]:zr,[Or]:Or,[ji]:Br,[Ur]:Ur,[zr]:Fr,[kr]:kr,[Br]:ji},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var po=Math.PI/180,Hr=180/Math.PI;function js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Kh(i,t){return(i%t+t)%t}function mo(i,t,e){return(1-e)*i+e*t}function Ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ue=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],g=r[a+0],x=r[a+1],v=r[a+2],S=r[a+3];if(f!==S||l!==g||c!==x||u!==v){let m=l*g+c*x+u*v+f*S;m<0&&(g=-g,x=-x,v=-v,S=-S,m=-m);let d=1-o;if(m<.9995){let C=Math.acos(m),L=Math.sin(C);d=Math.sin(d*C)/L,o=Math.sin(o*C)/L,l=l*d+g*o,c=c*d+x*o,u=u*d+v*o,f=f*d+S*o}else{l=l*d+g*o,c=c*d+x*o,u=u*d+v*o,f=f*d+S*o;let C=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=C,c*=C,u*=C,f*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],g=r[a+1],x=r[a+2],v=r[a+3];return t[e]=o*v+u*f+l*x-c*g,t[e+1]=l*v+u*g+c*f-o*x,t[e+2]=c*v+u*x+o*g-l*f,t[e+3]=u*v-o*f-l*g-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),g=l(n/2),x=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=g*u*f+c*x*v,this._y=c*x*f-g*u*v,this._z=c*u*v+g*x*f,this._w=c*u*f-g*x*v;break;case"YXZ":this._x=g*u*f+c*x*v,this._y=c*x*f-g*u*v,this._z=c*u*v-g*x*f,this._w=c*u*f+g*x*v;break;case"ZXY":this._x=g*u*f-c*x*v,this._y=c*x*f+g*u*v,this._z=c*u*v+g*x*f,this._w=c*u*f-g*x*v;break;case"ZYX":this._x=g*u*f-c*x*v,this._y=c*x*f+g*u*v,this._z=c*u*v-g*x*f,this._w=c*u*f+g*x*v;break;case"YZX":this._x=g*u*f+c*x*v,this._y=c*x*f+g*u*v,this._z=c*u*v-g*x*f,this._w=c*u*f-g*x*v;break;case"XZY":this._x=g*u*f-c*x*v,this._y=c*x*f-g*u*v,this._z=c*u*v+g*x*f,this._w=c*u*f+g*x*v;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],g=n+o+f;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>f){let x=2*Math.sqrt(1+n-o-f);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>f){let x=2*Math.sqrt(1+o-n-f);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+f-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},go=new K,Gl=new hn,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],g=n[2],x=n[5],v=n[8],S=s[0],m=s[3],d=s[6],C=s[1],L=s[4],I=s[7],P=s[2],T=s[5],h=s[8];return r[0]=a*S+o*C+l*P,r[3]=a*m+o*L+l*T,r[6]=a*d+o*I+l*h,r[1]=c*S+u*C+f*P,r[4]=c*m+u*L+f*T,r[7]=c*d+u*I+f*h,r[2]=g*S+x*C+v*P,r[5]=g*m+x*L+v*T,r[8]=g*d+x*I+v*h,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,g=o*l-u*r,x=c*r-a*l,v=e*f+n*g+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=f*S,t[1]=(s*c-u*n)*S,t[2]=(o*n-s*a)*S,t[3]=g*S,t[4]=(u*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=x*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_o.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_o=new ne,Hl=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tu(){let i={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=Qi(s.r),s.g=Qi(s.g),s.b=Qi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ss]:{primaries:t,whitePoint:n,transfer:bs,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var me=tu();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,Wr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bi===void 0&&(Bi=ns("canvas")),Bi.width=t.width,Bi.height=t.height;let s=Bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ns("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},eu=0,ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var nu=0,vo=new K,je=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=Qe,a=Di,o=Ln,l=fn,c=i.DEFAULT_ANISOTROPY,u=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=js(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ts:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Vr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ts:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Vr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=sl;je.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],g=l[1],x=l[5],v=l[9],S=l[2],m=l[6],d=l[10];if(Math.abs(u-g)<.01&&Math.abs(f-S)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+g)<.1&&Math.abs(f+S)<.1&&Math.abs(v+m)<.1&&Math.abs(c+x+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,I=(x+1)/2,P=(d+1)/2,T=(u+g)/4,h=(f+S)/4,A=(v+m)/4;return L>I&&L>P?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=T/n,r=h/n):I>P?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=T/s,r=A/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=h/r,s=A/r),this.set(n,s,r,e),this}let C=Math.sqrt((m-v)*(m-v)+(f-S)*(f-S)+(g-u)*(g-u));return Math.abs(C)<.001&&(C=1),this.x=(m-v)/C,this.y=(f-S)/C,this.z=(g-u)/C,this.w=Math.acos((c+x+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xr=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Xr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ws=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qr=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=De,this.minFilter=De,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Le=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,g,x,v,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,g,x,v,S,m)}set(t,e,n,s,r,a,o,l,c,u,f,g,x,v,S,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=g,d[3]=x,d[7]=v,d[11]=S,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),a=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let g=a*u,x=a*f,v=o*u,S=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=x+v*c,e[5]=g-S*c,e[9]=-o*l,e[2]=S-g*c,e[6]=v+x*c,e[10]=a*l}else if(t.order==="YXZ"){let g=l*u,x=l*f,v=c*u,S=c*f;e[0]=g+S*o,e[4]=v*o-x,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=x*o-v,e[6]=S+g*o,e[10]=a*l}else if(t.order==="ZXY"){let g=l*u,x=l*f,v=c*u,S=c*f;e[0]=g-S*o,e[4]=-a*f,e[8]=v+x*o,e[1]=x+v*o,e[5]=a*u,e[9]=S-g*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let g=a*u,x=a*f,v=o*u,S=o*f;e[0]=l*u,e[4]=v*c-x,e[8]=g*c+S,e[1]=l*f,e[5]=S*c+g,e[9]=x*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let g=a*l,x=a*c,v=o*l,S=o*c;e[0]=l*u,e[4]=S-g*f,e[8]=v*f+x,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=x*f+v,e[10]=g-S*f}else if(t.order==="XZY"){let g=a*l,x=a*c,v=o*l,S=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=g*f+S,e[5]=a*u,e[9]=x*f-v,e[2]=v*f-x,e[6]=o*u,e[10]=S*f+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iu,t,su)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),li.crossVectors(n,pn),li.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),li.crossVectors(n,pn)),li.normalize(),ar.crossVectors(pn,li),s[0]=li.x,s[4]=ar.x,s[8]=pn.x,s[1]=li.y,s[5]=ar.y,s[9]=pn.y,s[2]=li.z,s[6]=ar.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],g=n[9],x=n[13],v=n[2],S=n[6],m=n[10],d=n[14],C=n[3],L=n[7],I=n[11],P=n[15],T=s[0],h=s[4],A=s[8],V=s[12],D=s[1],H=s[5],X=s[9],G=s[13],Z=s[2],tt=s[6],ot=s[10],et=s[14],dt=s[3],st=s[7],ut=s[11],Nt=s[15];return r[0]=a*T+o*D+l*Z+c*dt,r[4]=a*h+o*H+l*tt+c*st,r[8]=a*A+o*X+l*ot+c*ut,r[12]=a*V+o*G+l*et+c*Nt,r[1]=u*T+f*D+g*Z+x*dt,r[5]=u*h+f*H+g*tt+x*st,r[9]=u*A+f*X+g*ot+x*ut,r[13]=u*V+f*G+g*et+x*Nt,r[2]=v*T+S*D+m*Z+d*dt,r[6]=v*h+S*H+m*tt+d*st,r[10]=v*A+S*X+m*ot+d*ut,r[14]=v*V+S*G+m*et+d*Nt,r[3]=C*T+L*D+I*Z+P*dt,r[7]=C*h+L*H+I*tt+P*st,r[11]=C*A+L*X+I*ot+P*ut,r[15]=C*V+L*G+I*et+P*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],g=t[10],x=t[14],v=t[3],S=t[7],m=t[11],d=t[15],C=l*x-c*g,L=o*x-c*f,I=o*g-l*f,P=a*x-c*u,T=a*g-l*u,h=a*f-o*u;return e*(S*C-m*L+d*I)-n*(v*C-m*P+d*T)+s*(v*L-S*P+d*h)-r*(v*I-S*T+m*h)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],g=t[10],x=t[11],v=t[12],S=t[13],m=t[14],d=t[15],C=e*o-n*a,L=e*l-s*a,I=e*c-r*a,P=n*l-s*o,T=n*c-r*o,h=s*c-r*l,A=u*S-f*v,V=u*m-g*v,D=u*d-x*v,H=f*m-g*S,X=f*d-x*S,G=g*d-x*m,Z=C*G-L*X+I*H+P*D-T*V+h*A;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let tt=1/Z;return t[0]=(o*G-l*X+c*H)*tt,t[1]=(s*X-n*G-r*H)*tt,t[2]=(S*h-m*T+d*P)*tt,t[3]=(g*T-f*h-x*P)*tt,t[4]=(l*D-a*G-c*V)*tt,t[5]=(e*G-s*D+r*V)*tt,t[6]=(m*I-v*h-d*L)*tt,t[7]=(u*h-g*I+x*L)*tt,t[8]=(a*X-o*D+c*A)*tt,t[9]=(n*D-e*X-r*A)*tt,t[10]=(v*T-S*I+d*C)*tt,t[11]=(f*I-u*T-x*C)*tt,t[12]=(o*V-a*H-l*A)*tt,t[13]=(e*H-n*V+s*A)*tt,t[14]=(S*L-v*P-m*C)*tt,t[15]=(u*P-f*L+g*C)*tt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,g=r*c,x=r*u,v=r*f,S=a*u,m=a*f,d=o*f,C=l*c,L=l*u,I=l*f,P=n.x,T=n.y,h=n.z;return s[0]=(1-(S+d))*P,s[1]=(x+I)*P,s[2]=(v-L)*P,s[3]=0,s[4]=(x-I)*T,s[5]=(1-(g+d))*T,s[6]=(m+C)*T,s[7]=0,s[8]=(v+L)*h,s[9]=(m-C)*h,s[10]=(1-(g+S))*h,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zi.set(s[0],s[1],s[2]).length(),o=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,u=1/o,f=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=u,wn.elements[5]*=u,wn.elements[6]*=u,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=yn,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),g=(e+t)/(e-t),x=(n+s)/(n-s),v,S;if(l)v=r/(a-r),S=a*r/(a-r);else if(o===yn)v=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===es)v=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=f,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=yn,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),g=-(e+t)/(e-t),x=-(n+s)/(n-s),v,S;if(l)v=1/(a-r),S=a/(a-r);else if(o===yn)v=-2/(a-r),S=-(a+r)/(a-r);else if(o===es)v=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=f,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zi=new K,wn=new Le,iu=new K(0,0,0),su=new K(1,1,1),li=new K,ar=new K,pn=new K,Xl=new Le,ql=new hn,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],g=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ru=0,Yl=new K,ki=new hn,Yn=new Le,or=new K,_s=new K,au=new K,ou=new hn,Zl=new K(1,0,0),Jl=new K(0,1,0),$l=new K(0,0,1),Kl={type:"added"},lu={type:"removed"},Vi={type:"childadded",child:null},yo={type:"childremoved",child:null},Mo=!0,So=!0,un=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new jn,n=new hn,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new ne}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Mo,this.matrixWorldAutoUpdate=So,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Zl,t)}rotateY(t){return this.rotateOnAxis(Jl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zl,t)}translateY(t){return this.translateOnAxis(Jl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(_s,or,this.up):Yn.lookAt(or,_s,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Yn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lu),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),g=a(t.skeletons),x=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),g.length>0&&(n.skeletons=g),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So=t}};un.DEFAULT_UP=new K(0,1,0);var On=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},cu={type:"move"},rs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),d=this._getHandJoint(c,S);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],g=u.position.distanceTo(f.position),x=.02,v=.005;c.inputState.pinching&&g>x+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=x-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Kh(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bo(a,r,t+1/3),this.g=bo(a,r,t),this.b=bo(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=$c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return me.workingToColorSpace(qe.copy(this),t),Math.round(ge(qe.r*255,0,255))*65536+Math.round(ge(qe.g*255,0,255))*256+Math.round(ge(qe.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Je){me.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(Ti),Tn.s===0&&(Tn.h=Ti.h),Ti.s===0&&(Ti.h=Tn.h);let n=mo(Tn.h,Ti.h,e),s=mo(Tn.s,Ti.s,e),r=mo(Tn.l,Ti.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new fe;fe.NAMES=$c;var As=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new K,Zn=new K,wo=new K,Jn=new K,Gi=new K,Hi=new K,Ql=new K,To=new K,Ao=new K,Eo=new K,Ro=new Ce,Co=new Ce,Io=new Ce,Es=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Zn.subVectors(n,e),wo.subVectors(t,e);let a=An.dot(An),o=An.dot(Zn),l=An.dot(wo),c=Zn.dot(Zn),u=Zn.dot(wo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let g=1/f,x=(c*l-o*u)*g,v=(a*u-o*l)*g;return r.set(1-x-v,v,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ro.setScalar(0),Co.setScalar(0),Io.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Io.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ro,r.x),a.addScaledVector(Co,r.y),a.addScaledVector(Io,r.z),a}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Zn.subVectors(t,e),An.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gi.subVectors(s,n),Hi.subVectors(r,n),To.subVectors(t,n);let l=Gi.dot(To),c=Hi.dot(To);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);let u=Gi.dot(Ao),f=Hi.dot(Ao);if(u>=0&&f<=u)return e.copy(s);let g=l*f-u*c;if(g<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Gi,a);Eo.subVectors(t,r);let x=Gi.dot(Eo),v=Hi.dot(Eo);if(v>=0&&x<=v)return e.copy(r);let S=x*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Hi,o);let m=u*v-x*f;if(m<=0&&f-u>=0&&x-v>=0)return Ql.subVectors(r,s),o=(f-u)/(f-u+(x-v)),e.copy(s).addScaledVector(Ql,o);let d=1/(m+S+g);return a=S*d,o=g*d,e.copy(n).addScaledVector(Gi,a).addScaledVector(Hi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(t.matrixWorld),this.union(lr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xs),cr.subVectors(this.max,xs),Wi.subVectors(t.a,xs),Xi.subVectors(t.b,xs),qi.subVectors(t.c,xs),!Po(hu,Wi,Xi,qi,cr)))return!1;ci.subVectors(Xi,Wi),hi.subVectors(qi,Xi),Ai.subVectors(Wi,qi);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ai.z,Ai.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ai.z,0,-Ai.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ai.y,Ai.x,0];return Po(e,Wi,Xi,qi,cr)?(hr.crossVectors(ci,hi),e=[hr.x,hr.y,hr.z],Po(e,Wi,Xi,qi,cr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new K,new K,new K,new K,new K,new K,new K,new K],En=new K,lr=new fi,Wi=new K,Xi=new K,qi=new K,ci=new K,hi=new K,Ai=new K,xs=new K,cr=new K,hr=new K,Ei=new K,hu=[1,0,0,0,1,0,0,0,1];function Po(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),u=n.dot(Ei);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Be=new K,ur=new ue,uu=0,Ge=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.array)}};var Rs=class extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Cs=class extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}},fu=new fi,vs=new K,Lo=new K,as=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);let e=vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(Lo)),this.expandByPoint(vs.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},du=0,vn=new Le,Do=new un,Yi=new K,mn=new fi,ys=new fi,Dn=new K,fr=new K,dr=new K,Cn=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?Cs:Rs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(fr.addVectors(this.boundingBox.min,mn.min),dr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(fr),this.boundingBox.expandByPoint(dr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ys.setFromBufferAttribute(o),this.morphTargetsRelative?(fr.addVectors(mn.min,ys.min),dr.addVectors(mn.max,ys.max),mn.expandByPoint(fr),mn.expandByPoint(dr)):(mn.expandByPoint(ys.min),mn.expandByPoint(ys.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Dn.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(t,c),Dn.add(Yi)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ge(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let V=0;V<n.count;V++)o[V]=new K,l[V]=new K;let u=new K,f=new K,g=new K,x=new ue,v=new ue,S=new ue,m=new K,d=new K;function C(V,D,H){c[V]=c[D]=c[H]=1,u.fromBufferAttribute(n,V),f.fromBufferAttribute(n,D),g.fromBufferAttribute(n,H),x.fromBufferAttribute(r,V),v.fromBufferAttribute(r,D),S.fromBufferAttribute(r,H),f.sub(u),g.sub(u),v.sub(x),S.sub(x);let X=1/(v.x*S.y-S.x*v.y);isFinite(X)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(g,-v.y).multiplyScalar(X),d.copy(g).multiplyScalar(v.x).addScaledVector(f,-S.x).multiplyScalar(X),o[V].add(m),o[D].add(m),o[H].add(m),l[V].add(d),l[D].add(d),l[H].add(d))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let V=0,D=L.length;V<D;++V){let H=L[V],X=H.start,G=H.count;for(let Z=X,tt=Math.min(t.count,X+G);Z<tt;Z+=3)C(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let I=new K,P=new K,T=new K,h=new K;function A(V){T.fromBufferAttribute(s,V),h.copy(T);let D=o[V];I.copy(D),I.sub(T.multiplyScalar(T.dot(D))).normalize(),I.lengthSq()===0&&(Math.abs(h.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(h,I).normalize()),P.crossVectors(h,D);let X=P.dot(l[V])<0?-1:1;a.setXYZW(V,I.x,I.y,I.z,X)}for(let V=0,D=n.count;V<D;++V)c[V]&&A(V);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,x=n.count;g<x;g++)n.setXYZ(g,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,u=new K,f=new K;if(t)for(let g=0,x=t.count;g<x;g+=3){let v=t.getX(g+0),S=t.getX(g+1),m=t.getX(g+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let g=0,x=e.count;g<x;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(g+0,u.x,u.y,u.z),n.setXYZ(g+1,u.x,u.y,u.z),n.setXYZ(g+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,g=new c.constructor(l.length*u),x=0,v=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?x=l[S]*o.data.stride+o.offset:x=l[S]*u;for(let d=0;d<u;d++)g[v++]=c[x++]}return new Ge(g,u,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let g=c[u],x=t(g,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,g=c.length;f<g;f++){let x=c[f];u.push(x.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let g=0,x=f.length;g<x;g++)u.push(f[g].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var No=new K,pu=new K,mu=new ne,Rn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=No.subVectors(n,e).cross(pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(No),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mu.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gu=0,ti=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=js(),this.name="",this.type="Material",this.blending=hs,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=$o,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lr,this.stencilZFail=Lr,this.stencilZPass=Lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kn=new K,Uo=new K,pr=new K,mr=new K,Yr=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uo.copy(t).add(e).multiplyScalar(.5),pr.copy(e).sub(t).normalize(),mr.copy(this.origin).sub(Uo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(pr),o=mr.dot(this.direction),l=-mr.dot(pr),c=mr.lengthSq(),u=Math.abs(1-a*a),f,g,x,v;if(u>0)if(f=a*l-o,g=a*o-l,v=r*u,f>=0)if(g>=-v)if(g<=v){let S=1/u;f*=S,g*=S,x=f*(f+a*g+2*o)+g*(a*f+g+2*l)+c}else g=r,f=Math.max(0,-(a*g+o)),x=-f*f+g*(g+2*l)+c;else g=-r,f=Math.max(0,-(a*g+o)),x=-f*f+g*(g+2*l)+c;else g<=-v?(f=Math.max(0,-(-a*r+o)),g=f>0?-r:Math.min(Math.max(-r,-l),r),x=-f*f+g*(g+2*l)+c):g<=v?(f=0,g=Math.min(Math.max(-r,-l),r),x=g*(g+2*l)+c):(f=Math.max(0,-(a*r+o)),g=f>0?r:Math.min(Math.max(-r,-l),r),x=-f*f+g*(g+2*l)+c);else g=a>0?-r:r,f=Math.max(0,-(a*g+o)),x=-f*f+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uo).addScaledVector(pr,g),x}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,s=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,s=(t.min.x-g.x)*c),u>=0?(r=(t.min.y-g.y)*u,a=(t.max.y-g.y)*u):(r=(t.max.y-g.y)*u,a=(t.min.y-g.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-g.z)*f,l=(t.max.z-g.z)*f):(o=(t.max.z-g.z)*f,l=(t.min.z-g.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,g=t.y-a.y,x=t.z-a.z,v=e.x-a.x,S=e.y-a.y,m=e.z-a.z,d=n.x-a.x,C=n.y-a.y,L=n.z-a.z,I=Math.abs(l),P=Math.abs(c),T=Math.abs(u),h,A,V,D,H,X,G,Z,tt,ot,et,dt;if(I>=P&&I>=T?(V=l,X=f,tt=v,dt=d,l>=0?(h=c,A=u,D=g,H=x,G=S,Z=m,ot=C,et=L):(h=u,A=c,D=x,H=g,G=m,Z=S,ot=L,et=C)):P>=T?(V=c,X=g,tt=S,dt=C,c>=0?(h=u,A=l,D=x,H=f,G=m,Z=v,ot=L,et=d):(h=l,A=u,D=f,H=x,G=v,Z=m,ot=d,et=L)):(V=u,X=x,tt=m,dt=L,u>=0?(h=l,A=c,D=f,H=g,G=v,Z=S,ot=d,et=C):(h=c,A=l,D=g,H=f,G=S,Z=v,ot=C,et=d)),V===0)return null;let st=h/V,ut=A/V,Nt=1/V,kt=D-st*X,ce=H-ut*X,ct=G-st*tt,St=Z-ut*tt,Bt=ot-st*dt,Zt=et-ut*dt,Ct=Bt*St-Zt*ct,Jt=kt*Zt-ce*Bt,Pe=ct*ce-St*kt;if(s){if(Ct<0||Jt<0||Pe<0)return null}else if((Ct<0||Jt<0||Pe<0)&&(Ct>0||Jt>0||Pe>0))return null;let Xt=Ct+Jt+Pe;if(Xt===0)return null;let ve=Nt*(Ct*X+Jt*tt+Pe*dt);return(Xt>0?ve<0:ve>0)?null:this.at(ve/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ii=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jl=new Le,Ri=new Yr,gr=new as,tc=new K,_r=new K,xr=new K,vr=new K,ec=new K,nc=new K,ic=new K,yr=new ue,Mr=new ue,Sr=new ue,Fo=new Ce,br=new Ce,sc=new K,wr=new K,tn=class extends un{constructor(t=new Cn,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){br.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Fo.fromBufferAttribute(a[c],e),o?br.addScaledVector(Fo,f):br.addScaledVector(Fo.sub(n),f))}n.add(br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(gr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(gr,tc)===null||Ri.origin.distanceToSquared(tc)>(t.far-t.near)**2))&&(jl.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(jl),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,g=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,S=g.length;v<S;v++){let m=g[v],d=a[m.materialIndex],C=Math.max(m.start,x.start),L=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let I=C,P=L;I<P;I+=3){let T=o.getX(I),h=o.getX(I+1),A=o.getX(I+2);s=Tr(this,d,t,n,c,u,f,T,h,A),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),S=Math.min(o.count,x.start+x.count);for(let m=v,d=S;m<d;m+=3){let C=o.getX(m),L=o.getX(m+1),I=o.getX(m+2);s=Tr(this,a,t,n,c,u,f,C,L,I),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,S=g.length;v<S;v++){let m=g[v],d=a[m.materialIndex],C=Math.max(m.start,x.start),L=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let I=C,P=L;I<P;I+=3){let T=I,h=I+1,A=I+2;s=Tr(this,d,t,n,c,u,f,T,h,A),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),S=Math.min(l.count,x.start+x.count);for(let m=v,d=S;m<d;m+=3){let C=m,L=m+1,I=m+2;s=Tr(this,a,t,n,c,u,f,C,L,I),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _u(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xi,o),l===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:i}}function Tr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,_r),i.getVertexAttribute("position",l,xr),i.getVertexAttribute("position",c,vr);let u=_u(i,t,e,n,_r,xr,vr,sc);if(u){let f=new K;Es.getBarycoord(sc,_r,xr,vr,f),s&&(i.getVertexAttribute("uv",o,yr),i.getVertexAttribute("uv",l,Mr),i.getVertexAttribute("uv",c,Sr),u.uv=new ue().addScaledVector(yr,f.x).addScaledVector(Mr,f.y).addScaledVector(Sr,f.z)),r&&(i.getVertexAttribute("uv1",o,yr),i.getVertexAttribute("uv1",l,Mr),i.getVertexAttribute("uv1",c,Sr),u.uv1=new ue().addScaledVector(yr,f.x).addScaledVector(Mr,f.y).addScaledVector(Sr,f.z)),a&&(i.getVertexAttribute("normal",o,ec),i.getVertexAttribute("normal",l,nc),i.getVertexAttribute("normal",c,ic),u.normal=new K().addScaledVector(ec,f.x).addScaledVector(nc,f.y).addScaledVector(ic,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let g={a:o,b:l,c,normal:new K,materialIndex:0};Es.getNormal(_r,xr,vr,g.normal),u.face=g,u.barycoord=f}return u}var Zr=class extends je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=De,u=De,f,g){super(null,a,o,l,c,u,s,r,f,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=new as,xu=new ue(.5,.5),Ar=new K,di=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],g=r[6],x=r[7],v=r[8],S=r[9],m=r[10],d=r[11],C=r[12],L=r[13],I=r[14],P=r[15];if(s[0].setComponents(c-a,x-u,d-v,P-C).normalize(),s[1].setComponents(c+a,x+u,d+v,P+C).normalize(),s[2].setComponents(c+o,x+f,d+S,P+L).normalize(),s[3].setComponents(c-o,x-f,d-S,P-L).normalize(),n)s[4].setComponents(l,g,m,I).normalize(),s[5].setComponents(c-l,x-g,d-m,P-I).normalize();else if(s[4].setComponents(c-l,x-g,d-m,P-I).normalize(),e===yn)s[5].setComponents(c+l,x+g,d+m,P+I).normalize();else if(e===es)s[5].setComponents(l,g,m,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=xu.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ar.x=s.normal.x>0?t.max.x:t.min.x,Ar.y=s.normal.y>0?t.max.y:t.min.y,Ar.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rc=new Le,Jr=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new di),n[s].setFromProjectionMatrix(rc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Is=class extends je{constructor(t=[],e=ii,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ei=class extends je{constructor(t,e,n=In,s,r,a,o=De,l=De,c,u=Bn,f=1){if(u!==Bn&&u!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:f};super(g,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ps=class extends ei{constructor(t,e=In,n=ii,s,r,a=De,o=De,l,c=Bn){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ls=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class i extends Cn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],g=0,x=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function v(S,m,d,C,L,I,P,T,h,A,V){let D=I/h,H=P/A,X=I/2,G=P/2,Z=T/2,tt=h+1,ot=A+1,et=0,dt=0,st=new K;for(let ut=0;ut<ot;ut++){let Nt=ut*H-G;for(let kt=0;kt<tt;kt++){let ce=kt*D-X;st[S]=ce*C,st[m]=Nt*L,st[d]=Z,c.push(st.x,st.y,st.z),st[S]=0,st[m]=0,st[d]=T>0?1:-1,u.push(st.x,st.y,st.z),f.push(kt/h),f.push(1-ut/A),et+=1}}for(let ut=0;ut<A;ut++)for(let Nt=0;Nt<h;Nt++){let kt=g+Nt+tt*ut,ce=g+Nt+tt*(ut+1),ct=g+(Nt+1)+tt*(ut+1),St=g+(Nt+1)+tt*ut;l.push(kt,ce,St),l.push(ce,ct,St),dt+=6}o.addGroup(x,dt,V),x+=dt,g+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ds=class i extends Cn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],g=[],x=[],v=0,S=[],m=n/2,d=0;C(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(u),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(g,3)),this.setAttribute("uv",new Ke(x,2));function C(){let I=new K,P=new K,T=0,h=(e-t)/n;for(let A=0;A<=r;A++){let V=[],D=A/r,H=D*(e-t)+t;for(let X=0;X<=s;X++){let G=X/s,Z=G*l+o,tt=Math.sin(Z),ot=Math.cos(Z);P.x=H*tt,P.y=-D*n+m,P.z=H*ot,f.push(P.x,P.y,P.z),I.set(tt,h,ot).normalize(),g.push(I.x,I.y,I.z),x.push(G,1-D),V.push(v++)}S.push(V)}for(let A=0;A<s;A++)for(let V=0;V<r;V++){let D=S[V][A],H=S[V+1][A],X=S[V+1][A+1],G=S[V][A+1];(t>0||V!==0)&&(u.push(D,H,G),T+=3),(e>0||V!==r-1)&&(u.push(H,X,G),T+=3)}c.addGroup(d,T,0),d+=T}function L(I){let P=v,T=new ue,h=new K,A=0,V=I===!0?t:e,D=I===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,m*D,0),g.push(0,D,0),x.push(.5,.5),v++;let H=v;for(let X=0;X<=s;X++){let Z=X/s*l+o,tt=Math.cos(Z),ot=Math.sin(Z);h.x=V*ot,h.y=m*D,h.z=V*tt,f.push(h.x,h.y,h.z),g.push(0,D,0),T.x=tt*.5+.5,T.y=ot*.5*D+.5,x.push(T.x,T.y),v++}for(let X=0;X<s;X++){let G=P+X,Z=H+X;I===!0?u.push(Z,Z+1,G):u.push(Z+1,Z,G),A+=3}c.addGroup(d,A,I===!0?1:2),d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ni=class i extends Cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,g=e/l,x=[],v=[],S=[],m=[];for(let d=0;d<u;d++){let C=d*g-a;for(let L=0;L<c;L++){let I=L*f-r;v.push(I,-C,0),S.push(0,0,1),m.push(L/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let C=0;C<o;C++){let L=C+c*d,I=C+c*(d+1),P=C+1+c*(d+1),T=C+1+c*d;x.push(L,I,T),x.push(I,P,T)}this.setIndex(x),this.setAttribute("position",new Ke(v,3)),this.setAttribute("normal",new Ke(S,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ns=class extends ti{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new fe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ac(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ac(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Ui(i[e]);for(let s in n)t[s]=n[s]}return t}function ac(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Kc={clone:Ui,merge:Ye},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=Mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$r=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Us=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kr=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qr=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Er(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jr=class extends mi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zo,endingEnd:zo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ko:r=t,o=2*e-n;break;case Vo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ko:a=t,l=2*n-e;break;case Vo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,g=this._weightPrev,x=this._weightNext,v=(n-e)/(s-e),S=v*v,m=S*v,d=-g*m+2*g*S-g*v,C=(1+g)*m+(-1.5-2*g)*S+(-.5+g)*v+1,L=(-1-x)*m+(1.5+x)*S+.5*v,I=x*m-x*S;for(let P=0;P!==o;++P)r[P]=d*a[u+P]+C*a[c+P]+L*a[l+P]+I*a[f+P];return r}},ta=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let g=0;g!==o;++g)r[g]=a[c+g]*f+a[l+g]*u;return r}},ea=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},na=class extends mi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-e)/(s-e),S=1-v;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*v;return r}let g=o*2,x=t-1;for(let v=0;v!==o;++v){let S=a[c+v],m=a[l+v],d=x*g+v*2,C=f[d],L=f[d+1],I=t*g+v*2,P=u[I],T=u[I+1],h=bu(n,e,C,P,s);r[v]=Qc(h,S,L,T,m)}return r}};function Qc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Su(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Qc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Su(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zi(e,this.TimeBufferType),this.values=Zi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zi(t.times,Array),values:Zi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Er(t.settings)&&(n.settings={inTangents:Zi(t.settings.inTangents,Array),outTangents:Zi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ms:e=this.InterpolantFactoryMethodDiscrete;break;case Gr:e=this.InterpolantFactoryMethodLinear;break;case Pr:e=this.InterpolantFactoryMethodSmooth;break;case Bo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return Pr;case this.InterpolantFactoryMethodBezier:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Er(this.settings)&&(oc(this.settings.inTangents,t),oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Er(this.settings)&&(lc(this.settings.inTangents,t),lc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$h(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,g=f-n,x=f+n;for(let v=0;v!==n;++v){let S=e[f+v];if(S!==e[g+v]||S!==e[x+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,g=a*n;for(let x=0;x!==n;++x)e[g+x]=e[f+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Er(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function oc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Gr;var gi=class extends _n{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=Ms;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="color";var sa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="number";var ra=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fs=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};Fs.prototype.ValueTypeName="quaternion";Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends _n{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ms;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="vector";var Dr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(cc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!cc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var oa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,g=c.length;f<g;f+=2){let x=c[f],v=c[f+1];if(x.global&&(x.lastIndex=0),x.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jc=new oa,os=class{constructor(t){this.manager=t!==void 0?t:jc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};os.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ji=new WeakMap,la=class extends os{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Dr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=Ji.get(a);f===void 0&&(f=[],Ji.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=ns("img");function l(){u(),e&&e(this);let f=Ji.get(this)||[];for(let g=0;g<f.length;g++){let x=f[g];x.onLoad&&x.onLoad(this)}Ji.delete(this),r.manager.itemEnd(t)}function c(f){u(),s&&s(f),Dr.remove(`image:${t}`);let g=Ji.get(this)||[];for(let x=0;x<g.length;x++){let v=g[x];v.onError&&v.onError(f)}Ji.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Os=class extends os{constructor(t){super(t)}load(t,e,n,s){let r=new je,a=new la(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Bs=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zs=class extends Bs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oo=new Le,hc=new K,uc=new K,ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(hc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===es||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rr=new K,Cr=new hn,Nn=new K,ks=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rr,Cr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,Nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Rr,Cr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rr,Cr,Nn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ui=new K,fc=new ue,dc=new ue,$e=class extends ks{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,fc,dc),e.subVectors(dc,fc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vs=class extends ks{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Go=class extends ca{constructor(){super(new Vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Bs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Go}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var $i=-90,Ki=1,ls=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e($i,Ki,t,e);s.layers=this.layers,this.add(s);let r=new $e($i,Ki,t,e);r.layers=this.layers,this.add(r);let a=new $e($i,Ki,t,e);a.layers=this.layers,this.add(a);let o=new $e($i,Ki,t,e);o.layers=this.layers,this.add(o);let l=new $e($i,Ki,t,e);l.layers=this.layers,this.add(l);let c=new $e($i,Ki,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),g=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,g,x),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ha=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yl="\\[\\]\\.:\\/",wu=new RegExp("["+yl+"]","g"),Ml="[^"+yl+"]",Tu="[^"+yl.replace("\\.","")+"]",Au=/((?:WC+[\/:])*)/.source.replace("WC",Ml),Eu=/(WCOD+)?/.source.replace("WCOD",Tu),Ru=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),Cu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),Iu=new RegExp("^"+Au+Eu+Ru+Cu+"$"),Pu=["material","materials","bones","map"],Ir=["__proto__","constructor","prototype"],Ho=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wu,"")}static parseTrackName(t){let e=Iu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ir.includes(n)||Ir.includes(e.objectIndex)||Ir.includes(s)||Ir.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Ho;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L0=new Float32Array(1);var Wo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Sl(i,t,e,n){let s=Lu(n);switch(e){case hl:return i*t;case fl:return i*t/s.components*s.byteLength;case ga:return i*t/s.components*s.byteLength;case yi:return i*t*2/s.components*s.byteLength;case _a:return i*t*2/s.components*s.byteLength;case ul:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case xa:return i*t*4/s.components*s.byteLength;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Js:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:case Sa:return Math.max(i,16)*Math.max(t,8)/4;case va:case Ma:return Math.max(i,8)*Math.max(t,8)/2;case ba:case wa:case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ta:case Ks:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ha:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qs:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lu(i){switch(i){case fn:case al:return{byteLength:1,components:1};case us:case ol:case Pn:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case In:case da:case Sn:return{byteLength:4,components:1};case ll:case cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nu(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,g=u.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,c,u){let f=c.array,g=c.updateRanges;if(i.bindBuffer(u,l),g.length===0)i.bufferSubData(u,0,f);else{g.sort(s);let x=0;for(let v=1;v<g.length;v++){let S=g[x],m=g[v];m.start<=S.start+S.count+1?S.count=Math.max(S.count,m.start+m.count-S.start):(++x,g[x]=m)}g.length=x+1;for(let v=0,S=g.length;v<S;v++){let m=g[v];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var Uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ku=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ju=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ku=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,af=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,df=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ef=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Df=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Nf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jf=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$f=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,td=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,id=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,rd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ad=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,od=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ld=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ud=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,md=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_d=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Md=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sd=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wd=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Td=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ad=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ed=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rd=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cd=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Id=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Pd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Nd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fd=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Gd=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hd=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Wd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yd=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zd=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jd=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$d=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kd=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qd=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jd=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ep=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,np=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ip=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ap=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,op=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,up=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,le={alphahash_fragment:Uu,alphahash_pars_fragment:Fu,alphamap_fragment:Ou,alphamap_pars_fragment:Bu,alphatest_fragment:zu,alphatest_pars_fragment:ku,aomap_fragment:Vu,aomap_pars_fragment:Gu,batching_pars_vertex:Hu,batching_vertex:Wu,begin_vertex:Xu,beginnormal_vertex:qu,bsdfs:Yu,iridescence_fragment:Zu,bumpmap_pars_fragment:Ju,clipping_planes_fragment:$u,clipping_planes_pars_fragment:Ku,clipping_planes_pars_vertex:Qu,clipping_planes_vertex:ju,color_fragment:tf,color_pars_fragment:ef,color_pars_vertex:nf,color_vertex:sf,common:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:ff,envmap_fragment:df,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Ef,envmap_vertex:_f,fog_vertex:xf,fog_pars_vertex:vf,fog_fragment:yf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:bf,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:Rf,lights_toon_pars_fragment:Cf,lights_phong_fragment:If,lights_phong_pars_fragment:Pf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Df,lights_fragment_begin:Nf,lights_fragment_maps:Uf,lights_fragment_end:Ff,lightprobes_pars_fragment:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Vf,map_fragment:Gf,map_pars_fragment:Hf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:Zf,morphcolor_vertex:Jf,morphnormal_vertex:$f,morphtarget_pars_vertex:Kf,morphtarget_vertex:Qf,normal_fragment_begin:jf,normal_fragment_maps:td,normal_pars_fragment:ed,normal_pars_vertex:nd,normal_vertex:id,normalmap_pars_fragment:sd,clearcoat_normal_fragment_begin:rd,clearcoat_normal_fragment_maps:ad,clearcoat_pars_fragment:od,iridescence_pars_fragment:ld,opaque_fragment:cd,packing:hd,premultiplied_alpha_fragment:ud,project_vertex:fd,dithering_fragment:dd,dithering_pars_fragment:pd,roughnessmap_fragment:md,roughnessmap_pars_fragment:gd,shadowmap_pars_fragment:_d,shadowmap_pars_vertex:xd,shadowmap_vertex:vd,shadowmask_pars_fragment:yd,skinbase_vertex:Md,skinning_pars_vertex:Sd,skinning_vertex:bd,skinnormal_vertex:wd,specularmap_fragment:Td,specularmap_pars_fragment:Ad,tonemapping_fragment:Ed,tonemapping_pars_fragment:Rd,transmission_fragment:Cd,transmission_pars_fragment:Id,uv_pars_fragment:Pd,uv_pars_vertex:Ld,uv_vertex:Dd,worldpos_vertex:Nd,background_vert:Ud,background_frag:Fd,backgroundCube_vert:Od,backgroundCube_frag:Bd,cube_vert:zd,cube_frag:kd,depth_vert:Vd,depth_frag:Gd,distance_vert:Hd,distance_frag:Wd,equirect_vert:Xd,equirect_frag:qd,linedashed_vert:Yd,linedashed_frag:Zd,meshbasic_vert:Jd,meshbasic_frag:$d,meshlambert_vert:Kd,meshlambert_frag:Qd,meshmatcap_vert:jd,meshmatcap_frag:tp,meshnormal_vert:ep,meshnormal_frag:np,meshphong_vert:ip,meshphong_frag:sp,meshphysical_vert:rp,meshphysical_frag:ap,meshtoon_vert:op,meshtoon_frag:lp,points_vert:cp,points_frag:hp,shadow_vert:up,shadow_frag:fp,sprite_vert:dp,sprite_frag:pp},nr=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Is(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pi(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Pi});r.uniforms.tEquirect.value=e;let a=new tn(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Qe),new ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},to=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ls(1,10,null),this._boxMesh=new tn(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ii||t.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=th(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function eo(i,t,e){return new nr(i,{minFilter:Di,generateMipmaps:t,type:Pn,colorSpace:Ss,depthBuffer:e})}function ds(i,t,e){return new kn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:en,blending:Pi,depthTest:!1,depthWrite:!1})}function th(i){return ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function eh(i){return ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mp=256,nh=256,gp=512,Tl=class{constructor(t){this._cubeMapGenerator=new to(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ka(6/r),16),mp),o=Math.min(2*a,nh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=eo(a,!1,!1),n.texture.minFilter=Qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_p());let g=this._blurMaterial.uniforms;return g.envMap.value=f.texture,g.falloff.value=-.5/(u*u),g.level.value=Math.log2(f.width/o),g.sourceSize.value=o,g.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ii||t.mapping===vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ka(s),nh),gp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=eo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _p(){return ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ft={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Wn={basic:{uniforms:Ye([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Ye([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Ye([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Ye([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Ye([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new fe(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Ye([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Ye([Ft.points,Ft.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Ye([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Ye([Ft.common,Ft.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Ye([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Ye([Ft.sprite,Ft.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Ye([Ft.common,Ft.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Ye([Ft.lights,Ft.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Wn.physical={uniforms:Ye([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Qa={r:0,b:0,g:0},xp=new Le,Sh=new ne;Sh.set(-1,0,0,0,1,0,0,0,1);function vp(i,t,e,n,s,r){let a=new fe(0),o=s===!0?0:1,l,c,u=null,f=0,g=null,x=new WeakMap,v=null;function S(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let h=T.mapping;(h===ii||h===vi||h===Xs||h===qs)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(P):T=t.get(T)}return T}function m(P){let T=P.background,h=x.get(P);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},x.set(P,h));let A=P.backgroundBlurriness;if(h.texture!==T||h.version!==T.pmremVersion||h.blurriness!==A){let V=T.image;if(!(V&&(T.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;v===null&&(v=new Tl(i)),h.renderTarget=v.fromTexture(T,A,h.renderTarget),h.texture!==T&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),T.addEventListener("dispose",h.onTextureDispose),h.texture=T),h.version=T.pmremVersion,h.blurriness=A}return h.renderTarget.texture}function d(P){let T=!1,h=S(P);h===null?L(a,o):h&&h.isColor&&(L(h,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(P,T){let h=S(T);h&&h.isCubeTexture?(c===void 0&&(c=new tn(new pi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ui(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,V,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xp.makeRotationFromEuler(T.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sh),c.material.toneMapped=me.getTransfer(h.colorSpace)!==we,(u!==h||f!==h.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,f=h.version,g=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new tn(new ni(2,2),new kn({name:"BackgroundMaterial",uniforms:Ui(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=me.getTransfer(h.colorSpace)!==we,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||f!==h.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,f=h.version,g=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function L(P,T){P.getRGB(Qa,vl(i)),e.buffers.color.setClear(Qa.r,Qa.g,Qa.b,T,r)}function I(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),o=T,L(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,L(a,o)},render:d,addToRenderList:C,dispose:I}}function yp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function o(H,X,G,Z,tt){let ot=!1,et=f(H,Z,G,X);r!==et&&(r=et,c(r.object)),ot=x(H,Z,G,tt),ot&&v(H,Z,G,tt),tt!==null&&t.update(tt,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,I(H,X,G,Z),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function u(H){return i.deleteVertexArray(H)}function f(H,X,G,Z){let tt=Z.wireframe===!0,ot=n[X.id];ot===void 0&&(ot={},n[X.id]=ot);let et=H.isInstancedMesh===!0?H.id:0,dt=ot[et];dt===void 0&&(dt={},ot[et]=dt);let st=dt[G.id];st===void 0&&(st={},dt[G.id]=st);let ut=st[tt];return ut===void 0&&(ut=g(l()),st[tt]=ut),ut}function g(H){let X=[],G=[],Z=[];for(let tt=0;tt<e;tt++)X[tt]=0,G[tt]=0,Z[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:G,attributeDivisors:Z,object:H,attributes:{},index:null}}function x(H,X,G,Z){let tt=r.attributes,ot=X.attributes,et=0,dt=G.getAttributes();for(let st in dt)if(dt[st].location>=0){let Nt=tt[st],kt=ot[st];if(kt===void 0&&(st==="instanceMatrix"&&H.instanceMatrix&&(kt=H.instanceMatrix),st==="instanceColor"&&H.instanceColor&&(kt=H.instanceColor)),Nt===void 0||Nt.attribute!==kt||kt&&Nt.data!==kt.data)return!0;et++}return r.attributesNum!==et||r.index!==Z}function v(H,X,G,Z){let tt={},ot=X.attributes,et=0,dt=G.getAttributes();for(let st in dt)if(dt[st].location>=0){let Nt=ot[st];Nt===void 0&&(st==="instanceMatrix"&&H.instanceMatrix&&(Nt=H.instanceMatrix),st==="instanceColor"&&H.instanceColor&&(Nt=H.instanceColor));let kt={};kt.attribute=Nt,Nt&&Nt.data&&(kt.data=Nt.data),tt[st]=kt,et++}r.attributes=tt,r.attributesNum=et,r.index=Z}function S(){let H=r.newAttributes;for(let X=0,G=H.length;X<G;X++)H[X]=0}function m(H){d(H,0)}function d(H,X){let G=r.newAttributes,Z=r.enabledAttributes,tt=r.attributeDivisors;G[H]=1,Z[H]===0&&(i.enableVertexAttribArray(H),Z[H]=1),tt[H]!==X&&(i.vertexAttribDivisor(H,X),tt[H]=X)}function C(){let H=r.newAttributes,X=r.enabledAttributes;for(let G=0,Z=X.length;G<Z;G++)X[G]!==H[G]&&(i.disableVertexAttribArray(G),X[G]=0)}function L(H,X,G,Z,tt,ot,et){et===!0?i.vertexAttribIPointer(H,X,G,tt,ot):i.vertexAttribPointer(H,X,G,Z,tt,ot)}function I(H,X,G,Z){S();let tt=Z.attributes,ot=G.getAttributes(),et=X.defaultAttributeValues;for(let dt in ot){let st=ot[dt];if(st.location>=0){let ut=tt[dt];if(ut===void 0&&(dt==="instanceMatrix"&&H.instanceMatrix&&(ut=H.instanceMatrix),dt==="instanceColor"&&H.instanceColor&&(ut=H.instanceColor)),ut!==void 0){let Nt=ut.normalized,kt=ut.itemSize,ce=t.get(ut);if(ce===void 0)continue;let ct=ce.buffer,St=ce.type,Bt=ce.bytesPerElement,Zt=St===i.INT||St===i.UNSIGNED_INT||ut.gpuType===da;if(ut.isInterleavedBufferAttribute){let Ct=ut.data,Jt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,Pe=ut.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let Xt=0;Xt<st.locationSize;Xt++)d(st.location+Xt,Ct.meshPerAttribute);H.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Xt=0;Xt<st.locationSize;Xt++)m(st.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Xt=0;Xt<st.locationSize;Xt++)L(st.location+Xt,kt/st.locationSize,St,Nt,Jt*Bt,(Pe+kt/st.locationSize*Xt)*Bt,Zt)}else{if(ut.isInstancedBufferAttribute){for(let Ct=0;Ct<st.locationSize;Ct++)d(st.location+Ct,ut.meshPerAttribute);H.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ct=0;Ct<st.locationSize;Ct++)m(st.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Ct=0;Ct<st.locationSize;Ct++)L(st.location+Ct,kt/st.locationSize,St,Nt,kt*Bt,kt/st.locationSize*Ct*Bt,Zt)}}else if(et!==void 0){let Nt=et[dt];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(st.location,Nt);break;case 3:i.vertexAttrib3fv(st.location,Nt);break;case 4:i.vertexAttrib4fv(st.location,Nt);break;default:i.vertexAttrib1fv(st.location,Nt)}}}}C()}function P(){V();for(let H in n){let X=n[H];for(let G in X){let Z=X[G];for(let tt in Z){let ot=Z[tt];for(let et in ot)u(ot[et].object),delete ot[et];delete Z[tt]}}delete n[H]}}function T(H){if(n[H.id]===void 0)return;let X=n[H.id];for(let G in X){let Z=X[G];for(let tt in Z){let ot=Z[tt];for(let et in ot)u(ot[et].object),delete ot[et];delete Z[tt]}}delete n[H.id]}function h(H){for(let X in n){let G=n[X];for(let Z in G){let tt=G[Z];if(tt[H.id]===void 0)continue;let ot=tt[H.id];for(let et in ot)u(ot[et].object),delete ot[et];delete tt[H.id]}}}function A(H){for(let X in n){let G=n[X],Z=H.isInstancedMesh===!0?H.id:0,tt=G[Z];if(tt!==void 0){for(let ot in tt){let et=tt[ot];for(let dt in et)u(et[dt].object),delete et[dt];delete tt[ot]}delete G[Z],Object.keys(G).length===0&&delete n[X]}}}function V(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:h,initAttributes:S,enableAttribute:m,disableUnusedAttributes:C}}function Mp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let h=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(h){return!(h!==Ln&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(h){let A=h===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(h!==fn&&h!==Sn&&!A&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:C,maxVaryings:L,maxFragmentUniforms:I,maxSamples:P,samples:T}}function bp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,g){let x=f.length!==0||g||n!==0||s;return s=g,n=f.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,g){e=u(f,g,0)},this.setState=function(f,g,x){let v=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{let C=r?0:n,L=C*4,I=d.clippingState||null;l.value=I,I=u(v,g,L,x);for(let P=0;P!==L;++P)I[P]=e[P];d.clippingState=I,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,g,x,v){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,v!==!0||m===null){let d=x+S*4,C=g.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<d)&&(m=new Float32Array(d));for(let L=0,I=x;L!==S;++L,I+=4)a.copy(f[L]).applyMatrix4(C,o),a.normal.toArray(m,I),m[I+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var ih=256,wp=3,Tp=20,bh=256,wh=16,Ap=3,Ep=new K,Rp=new fe,no=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new to(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ep}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,g=l.autoClearColor,x=l.autoClearDepth,v=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Rp));let m=new ls(n,s,u);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=g,l.autoClearDepth=x,l.autoClearStencil=v,t.background=S,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ih,Ka(t))}_fromTexture(t,e){t.mapping===ii||t.mapping===vi?this._setSize(t.image.length===0?ih:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=eo(t,!1,!1),n=Math.log2(t)-wp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=eo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cp(),this._integrationMaterial=Ip());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ap)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Pp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Cp(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ip(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Pp(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Tp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,x=!1){return g==null?null:x?a(g):r(g)}function r(g){if(g&&g.isTexture){let x=g.mapping;if(x===Xs||x===qs)if(t.has(g)){let v=t.get(g).texture;return o(v,g.mapping)}else{let v=g.image;if(v&&v.height>0){let S=new nr(v.height);return S.fromEquirectangularTexture(i,g),t.set(g,S),g.addEventListener("dispose",c),o(S.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let x=g.mapping,v=x===Xs||x===qs,S=x===ii||x===vi;if(v||S){let m=e.get(g),d=m!==void 0?m.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==d)return n===null&&(n=new no(i)),m=v?n.fromEquirectangular(g,m):n.fromCubemap(g,m),m.texture.pmremVersion=g.pmremVersion,e.set(g,m),m.texture;if(m!==void 0)return m.texture;{let C=g.image;return v&&C&&C.height>0||S&&C&&l(C)?(n===null&&(n=new no(i)),m=v?n.fromEquirectangular(g):n.fromCubemap(g),m.texture.pmremVersion=g.pmremVersion,e.set(g,m),g.addEventListener("dispose",u),m.texture):null}}}return g}function o(g,x){return x===Xs?g.mapping=ii:x===qs&&(g.mapping=vi),g}function l(g){let x=0,v=6;for(let S=0;S<v;S++)g[S]!==void 0&&x++;return x===v}function c(g){let x=g.target;x.removeEventListener("dispose",c);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function u(g){let x=g.target;x.removeEventListener("dispose",u);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Dp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function Np(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let S=r.get(v);S&&(t.remove(S),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function u(v){let S=v.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function f(v){let S=v.index,m=v.attributes.position,d=0;if(m===void 0)return;let C=S!==null?S.count:m.count-1,L=m.count>=65535?Cs:Rs,I=new L(Math.ceil(C/3)*6,1),P=I.array;if(S!==null){let h=S.array;d=S.version;for(let A=0,V=0;A<C;A+=3){let D=h[A+0],H=h[A+1],X=h[A+2];P[V++]=D,P[V++]=H,P[V++]=H,P[V++]=X,P[V++]=X,P[V++]=D}}else{d=m.version;for(let h=0,A=0;h<C;h+=3){let V=h+0,D=h+1,H=h+2;P[A++]=V,P[A++]=D,P[A++]=D,P[A++]=H,P[A++]=H,P[A++]=V}}I.version=d;let T=r.get(v);T&&t.remove(T),r.set(v,I)}function g(v){let S=r.get(v);if(S){let m=v.index;m!==null&&S.version<m.version&&f(v)}else f(v);return r.get(v)}function x(){for(let v in s){let S=s[v].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:g,dispose:x}}function Up(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,g){i.drawElements(n,g,r,f*a),e.update(g,n,1)}function c(f,g,x){x!==0&&(i.drawElementsInstanced(n,g,r,f*a,x),e.update(g,n,x))}function u(f,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,f,0,x);let S=0;for(let m=0;m<x;m++)S+=g[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Fp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Op(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,g=n.get(o);if(g===void 0||g.count!==f){let V=function(){h.dispose(),n.delete(o),o.removeEventListener("dispose",V)};g!==void 0&&g.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],L=0;x===!0&&(L=1),v===!0&&(L=2),S===!0&&(L=3);let I=o.attributes.position.count*L,P=1;I>t.maxTextureSize&&(P=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let T=new Float32Array(I*P*4*f),h=new ws(T,I,P,f);h.type=Sn,h.needsUpdate=!0;let A=L*4;for(let D=0;D<f;D++){let H=m[D],X=d[D],G=C[D],Z=I*P*4*D;for(let tt=0;tt<H.count;tt++){let ot=tt*A;x===!0&&(s.fromBufferAttribute(H,tt),T[Z+ot+0]=s.x,T[Z+ot+1]=s.y,T[Z+ot+2]=s.z,T[Z+ot+3]=0),v===!0&&(s.fromBufferAttribute(X,tt),T[Z+ot+4]=s.x,T[Z+ot+5]=s.y,T[Z+ot+6]=s.z,T[Z+ot+7]=0),S===!0&&(s.fromBufferAttribute(G,tt),T[Z+ot+8]=s.x,T[Z+ot+9]=s.y,T[Z+ot+10]=s.z,T[Z+ot+11]=G.itemSize===4?s.w:1)}}g={count:f,texture:h,size:new ue(I,P)},n.set(o,g),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let S=0;S<c.length;S++)x+=c[S];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function Bp(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,g=t.get(c,f);if(r.get(g)!==u&&(t.update(g),r.set(g,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return g}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var zp={[Qo]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[tl]:"CINEON_TONE_MAPPING",[el]:"ACES_FILMIC_TONE_MAPPING",[Ws]:"AGX_TONE_MAPPING",[il]:"NEUTRAL_TONE_MAPPING",[nl]:"CUSTOM_TONE_MAPPING"};function kp(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Cn;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let f=new $r({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new tn(u,f),x=new Vs(-1,1,1,-1,0,1),v=null,S=null,m=!1,d,C=null,L=[],I=!1,P=performance.now();this.setSize=function(T,h){a.setSize(T,h),o!==null&&o.setSize(T,h),l!==null&&l.setSize(T,h);for(let A=0;A<L.length;A++){let V=L[A];V.setSize&&V.setSize(T,h)}},this.setEffects=function(T){L=T,I=L.length>0&&L[0].isRenderPass===!0;let h=a.width,A=a.height;L.length>0&&o===null&&(o=new gn(h,A,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(h,A,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let V=s===!0&&L.some(D=>D.needsDepthTexture===!0);V!==(a.depthTexture!==null)&&(V===!0&&c===null&&(c=new ei(h,A),r===!0&&(c.format=Gn,c.type=Ni)),a.dispose(),a.depthTexture=V?c:null,a.resolveDepthBuffer=V,a.storeMultisampledDepthBuffer=V);for(let D=0;D<L.length;D++){let H=L[D];H.setSize&&H.setSize(h,A),V&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(T,h){if(m||T.toneMapping===Vn&&L.length===0)return!1;if(C=h,h!==null){let A=h.width,V=h.height;(a.width!==A||a.height!==V)&&this.setSize(A,V)}return I===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=Vn,!0},this.hasRenderPass=function(){return I},this.end=function(T){T.toneMapping=d,m=!0;let h=performance.now(),A=(h-P)/1e3;P=h;let V=a,D=o;for(let H=0;H<L.length;H++){let X=L[H];X.enabled!==!1&&(X.render(T,D,V,A),X.needsSwap!==!1&&(V=D,D=D===o?l:o))}if(v!==T.outputColorSpace||S!==T.toneMapping){v=T.outputColorSpace,S=T.toneMapping,f.defines={},me.getTransfer(v)===we&&(f.defines.SRGB_TRANSFER="");let H=zp[S];H&&(f.defines[H]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=V.texture,T.setRenderTarget(C),T.render(g,x),C=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Th=new je,Ah=new ei(1,1),Eh=new Ps(1),Rh=new ws,Ch=new qr,Ih=new Is,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function ps(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Xp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;lh.set(n),i.uniformMatrix2fv(this.addr,!1,lh),ke(e,n)}}function qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),ke(e,n)}}function Yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),ke(e,n)}}function Zp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function ro(i){return i.version===0&&(i.compareFunction=ml,i.needsUpdate=!0),i}function nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ro(Ah):r=Th,e.setTexture2D(t||r,s)}function im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ch,s)}function sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ro(Eh):r=Ih,e.setTextureCube(t||r,s)}function rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rh,s)}function am(i){switch(i){case 5126:return Vp;case 35664:return Gp;case 35665:return Hp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return $p;case 35669:case 35673:return Kp;case 5125:return Qp;case 36294:return jp;case 36295:return tm;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}function om(i,t){i.uniform1fv(this.addr,t)}function lm(i,t){let e=ps(t,this.size,2);i.uniform2fv(this.addr,e)}function cm(i,t){let e=ps(t,this.size,3);i.uniform3fv(this.addr,e)}function hm(i,t){let e=ps(t,this.size,4);i.uniform4fv(this.addr,e)}function um(i,t){let e=ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fm(i,t){let e=ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dm(i,t){let e=ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pm(i,t){i.uniform1iv(this.addr,t)}function mm(i,t){i.uniform2iv(this.addr,t)}function gm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function xm(i,t){i.uniform1uiv(this.addr,t)}function vm(i,t){i.uniform2uiv(this.addr,t)}function ym(i,t){i.uniform3uiv(this.addr,t)}function Mm(i,t){i.uniform4uiv(this.addr,t)}function Sm(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ro(Ah):a=Th;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bm(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ch,r[a])}function wm(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ro(Eh):a=Ih;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Tm(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rh,r[a])}function Am(i){switch(i){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return fm;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return vm;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Tm}}var Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=am(e.type)}},El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function Em(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),a=bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ch(e,c===void 0?new Al(o,i,t):new El(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Rl(o),ch(e,f)),e=f}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Em(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rm=37297,Cm=0;function Im(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var uh=new ne;function Pm(i){me._getMatrix(uh,me.workingColorSpace,i);let t=`mat3( ${uh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case bs:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Im(i.getShaderSource(t),o)}else return r}function Lm(i,t){let e=Pm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dm={[Qo]:"Linear",[jo]:"Reinhard",[tl]:"Cineon",[el]:"ACESFilmic",[Ws]:"AgX",[il]:"Neutral",[nl]:"Custom"};function Nm(i,t){let e=Dm[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new K;function Um(){me.getLuminanceCoefficients(ja);let i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Om(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function er(i){return i!==""}function dh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(i){return i.replace(zm,km)}function km(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cl(e)}var Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(Vm,Gm)}function Gm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Hm={[Hs]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function Wm(i){return Hm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xm={[vi]:"ENVMAP_MODE_REFRACTION"};function qm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ym={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Nc]:"ENVMAP_BLENDING_MIX",[Uc]:"ENVMAP_BLENDING_ADD"};function Zm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ym[i.combine]||"ENVMAP_BLENDING_NONE"}function Jm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=qm(e),f=Zm(e),g=Fm(e),x=Om(r),v=s.createProgram(),S,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(er).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(er).join(`
`),m.length>0&&(m+=`
`)):(S=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),m=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?le.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Lm("linearToOutputTexel",e.outputColorSpace),Um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=Cl(a),a=dh(a,e),a=ph(a,e),o=Cl(o),o=dh(o,e),o=ph(o,e),a=mh(a),o=mh(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let C=d+S+a,L=d+m+o,I=hh(s,s.VERTEX_SHADER,C),P=hh(s,s.FRAGMENT_SHADER,L);s.attachShader(v,I),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(D){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(v)||"",X=s.getShaderInfoLog(I)||"",G=s.getShaderInfoLog(P)||"",Z=H.trim(),tt=X.trim(),ot=G.trim(),et=!0,dt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,P);else{let st=fh(s,I,"vertex"),ut=fh(s,P,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+st+`
`+ut)}else Z!==""?te("WebGLProgram: Program Info Log:",Z):(tt===""||ot==="")&&(dt=!1);dt&&(D.diagnostics={runnable:et,programLog:Z,vertexShader:{log:tt,prefix:S},fragmentShader:{log:ot,prefix:m}})}s.deleteShader(I),s.deleteShader(P),h=new fs(s,v),A=Bm(s,v)}let h;this.getUniforms=function(){return h===void 0&&T(this),h};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let V=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(v,Rm)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=P,this}var $m=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pl(t),e.set(t,n)),n}},Pl=class{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}};function Km(i){return i===yi||i===Ks||i===Qs}function Qm(i,t,e,n,s,r){let a=new Ts,o=new Il,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(h){return l.add(h),h===0?"uv":`uv${h}`}function v(h,A,V,D,H,X){let G=D.fog,Z=H.geometry,tt=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?D.environment:null,ot=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,et=t.get(h.envMap||tt,ot),dt=g[h.type],st=n.precision;h.precision!==null&&(st=n.getMaxPrecision(h.precision),st!==h.precision&&te("WebGLProgram.getParameters:",h.precision,"not supported, using",st,"instead."));let ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Nt=ut!==void 0?ut.length:0,kt=0;Z.morphAttributes.position!==void 0&&(kt=1),Z.morphAttributes.normal!==void 0&&(kt=2),Z.morphAttributes.color!==void 0&&(kt=3);let ce,ct,St,Bt;if(dt){let Lt=Wn[dt];ce=Lt.vertexShader,ct=Lt.fragmentShader}else{ce=h.vertexShader,ct=h.fragmentShader;let Lt=o.getVertexShaderStage(h),jt=o.getFragmentShaderStage(h);o.update(h,Lt,jt),St=Lt.id,Bt=jt.id}let Zt=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),Jt=H.isInstancedMesh===!0,Pe=H.isBatchedMesh===!0,Xt=!!h.map,ve=!!h.matcap,_e=!!et,he=_e&&et.isPMREMTexture===!0,Ee=!!h.aoMap,ye=!!h.lightMap,Oe=!!h.bumpMap&&h.wireframe===!1,Se=!!h.normalMap,He=!!h.displacementMap,Ue=!!h.emissiveMap,Te=!!h.metalnessMap,rn=!!h.roughnessMap,an=h.anisotropy>0,W=h.clearcoat>0,on=h.diffuseRoughness>0,be=h.dispersion>0,re=h.retroreflectivity>0,Et=h.iridescence>0,Re=h.sheen>0,qt=h.transmission>0,ee=an&&!!h.anisotropyMap,E=W&&!!h.clearcoatMap,y=W&&!!h.clearcoatNormalMap,J=W&&!!h.clearcoatRoughnessMap,pt=on&&!!h.diffuseRoughnessMap,lt=Et&&!!h.iridescenceMap,xt=Et&&!!h.iridescenceThicknessMap,bt=Re&&!!h.sheenColorMap,nt=Re&&!!h.sheenRoughnessMap,at=!!h.specularMap,Tt=!!h.specularColorMap,zt=!!h.specularIntensityMap,F=qt&&!!h.transmissionMap,it=qt&&!!h.thicknessMap,gt=!!h.gradientMap,yt=!!h.alphaMap,It=h.alphaTest>0,Pt=!!h.alphaHash,$t=!!h.extensions,_t=Vn;h.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(_t=i.toneMapping);let ie=he?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,Ht={shaderID:dt,shaderType:h.type,shaderName:h.name,vertexShader:ce,fragmentShader:ct,defines:h.defines,customVertexShaderID:St,customFragmentShaderID:Bt,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:st,batching:Pe,batchingColor:Pe&&H._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&H.instanceColor!==null,instancingMorph:Jt&&H.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Xt,matcap:ve,envMap:_e,envMapMode:_e&&et.mapping,envMapPMREM:he,envMapMaxLod:he?ie.length-1:null,envMapSize:he?ie[0].width:null,aoMap:Ee,lightMap:ye,bumpMap:Oe,normalMap:Se,displacementMap:He,emissiveMap:Ue,normalMapObjectSpace:Se&&h.normalMapType===Bc,normalMapTangentSpace:Se&&h.normalMapType===Ja,packedNormalMap:Se&&h.normalMapType===Ja&&Km(h.normalMap.format),metalnessMap:Te,roughnessMap:rn,anisotropy:an,anisotropyMap:ee,clearcoat:W,clearcoatMap:E,clearcoatNormalMap:y,clearcoatRoughnessMap:J,diffuseRoughness:on,diffuseRoughnessMap:pt,dispersion:be,retroreflection:re,iridescence:Et,iridescenceMap:lt,iridescenceThicknessMap:xt,sheen:Re,sheenColorMap:bt,sheenRoughnessMap:nt,specularMap:at,specularColorMap:Tt,specularIntensityMap:zt,transmission:qt,transmissionMap:F,thicknessMap:it,gradientMap:gt,opaque:h.transparent===!1&&h.blending===hs&&h.alphaToCoverage===!1,alphaMap:yt,alphaTest:It,alphaHash:Pt,combine:h.combine,mapUv:Xt&&x(h.map.channel),aoMapUv:Ee&&x(h.aoMap.channel),lightMapUv:ye&&x(h.lightMap.channel),bumpMapUv:Oe&&x(h.bumpMap.channel),normalMapUv:Se&&x(h.normalMap.channel),displacementMapUv:He&&x(h.displacementMap.channel),emissiveMapUv:Ue&&x(h.emissiveMap.channel),metalnessMapUv:Te&&x(h.metalnessMap.channel),roughnessMapUv:rn&&x(h.roughnessMap.channel),anisotropyMapUv:ee&&x(h.anisotropyMap.channel),clearcoatMapUv:E&&x(h.clearcoatMap.channel),clearcoatNormalMapUv:y&&x(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pt&&x(h.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&x(h.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(h.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(h.sheenColorMap.channel),sheenRoughnessMapUv:nt&&x(h.sheenRoughnessMap.channel),specularMapUv:at&&x(h.specularMap.channel),specularColorMapUv:Tt&&x(h.specularColorMap.channel),specularIntensityMapUv:zt&&x(h.specularIntensityMap.channel),transmissionMapUv:F&&x(h.transmissionMap.channel),thicknessMapUv:it&&x(h.thicknessMap.channel),alphaMapUv:yt&&x(h.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Se||an),vertexNormals:!!Z.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(Xt||yt),fog:!!G,useFog:h.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||Z.attributes.normal===void 0&&Se===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ct,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:kt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:Xt&&h.map.isVideoTexture===!0&&me.getTransfer(h.map.colorSpace)===we,decodeVideoTextureEmissive:Ue&&h.emissiveMap.isVideoTexture===!0&&me.getTransfer(h.emissiveMap.colorSpace)===we,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===Mn,flipSided:h.side===en,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:$t&&h.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&h.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function S(h){let A=[];if(h.shaderID?A.push(h.shaderID):(A.push(h.customVertexShaderID),A.push(h.customFragmentShaderID)),h.defines!==void 0)for(let V in h.defines)A.push(V),A.push(h.defines[V]);return h.isRawShaderMaterial===!1&&(m(A,h),d(A,h)),A.push(h.customProgramCacheKey),A.join()}function m(h,A){h.push(A.precision),h.push(A.outputColorSpace),h.push(A.envMapMode),h.push(A.envMapPMREM),h.push(A.envMapMaxLod),h.push(A.envMapSize),h.push(A.mapUv),h.push(A.alphaMapUv),h.push(A.lightMapUv),h.push(A.aoMapUv),h.push(A.bumpMapUv),h.push(A.normalMapUv),h.push(A.displacementMapUv),h.push(A.emissiveMapUv),h.push(A.metalnessMapUv),h.push(A.roughnessMapUv),h.push(A.anisotropyMapUv),h.push(A.clearcoatMapUv),h.push(A.clearcoatNormalMapUv),h.push(A.clearcoatRoughnessMapUv),h.push(A.diffuseRoughnessMapUv),h.push(A.iridescenceMapUv),h.push(A.iridescenceThicknessMapUv),h.push(A.sheenColorMapUv),h.push(A.sheenRoughnessMapUv),h.push(A.specularMapUv),h.push(A.specularColorMapUv),h.push(A.specularIntensityMapUv),h.push(A.transmissionMapUv),h.push(A.thicknessMapUv),h.push(A.combine),h.push(A.fogExp2),h.push(A.sizeAttenuation),h.push(A.morphTargetsCount),h.push(A.numSunLights),h.push(A.numDirLights),h.push(A.numPointLights),h.push(A.numSpotLights),h.push(A.numSpotLightMaps),h.push(A.numHemiLights),h.push(A.numRectAreaLights),h.push(A.numSunLightShadows),h.push(A.numDirLightShadows),h.push(A.numPointLightShadows),h.push(A.numSpotLightShadows),h.push(A.numSpotLightShadowsWithMaps),h.push(A.numLightProbeGrids),h.push(A.shadowMapType),h.push(A.toneMapping),h.push(A.numClippingPlanes),h.push(A.numClipIntersection),h.push(A.depthPacking)}function d(h,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),h.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),h.push(a.mask)}function C(h){let A=g[h.type],V;if(A){let D=Wn[A];V=Kc.clone(D.uniforms)}else V=h.uniforms;return V}function L(h,A){let V=u.get(A);return V!==void 0?++V.usedTimes:(V=new Jm(i,A,h,s),c.push(V),u.set(A,V)),V}function I(h){if(--h.usedTimes===0){let A=c.indexOf(h);c[A]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function P(h){o.remove(h)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:C,acquireProgram:L,releaseProgram:I,releaseShaderCache:P,programs:c,dispose:T}}function jm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function o(g,x,v,S,m,d){let C=i[t];return C===void 0?(C={id:g.id,object:g,geometry:x,material:v,materialVariant:a(g),groupOrder:S,renderOrder:g.renderOrder,z:m,group:d},i[t]=C):(C.id=g.id,C.object=g,C.geometry=x,C.material=v,C.materialVariant=a(g),C.groupOrder=S,C.renderOrder=g.renderOrder,C.z=m,C.group=d),t++,C}function l(g,x,v,S,m,d,C){C.reversedDepth===!0&&(m=-m);let L=o(g,x,v,S,m,d);v.transmission>0?n.push(L):v.transparent===!0?s.push(L):e.push(L)}function c(g,x,v,S,m,d){let C=o(g,x,v,S,m,d);v.transmission>0?n.unshift(C):v.transparent===!0?s.unshift(C):e.unshift(C)}function u(g,x){e.length>1&&e.sort(g||t0),n.length>1&&n.sort(x||_h),s.length>1&&s.sort(x||_h)}function f(){for(let g=t,x=i.length;g<x;g++){let v=i[g];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function e0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xh,i.set(n,[a])):s>=r.length?(a=new xh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function n0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new fe};break;case"SpotLight":e={position:new K,direction:new K,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function i0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s0=0;function r0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function a0(i){let t=new n0,e=i0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new Le,a=new Le;function o(c){let u=0,f=0,g=0,x=0,v=0,S=0,m=0,d=0,C=0,L=0,I=0,P=0,T=0,h=0,A=0,V=0;c.sort(r0);for(let H=0,X=c.length;H<X;H++){let G=c[H],Z=G.color,tt=G.intensity,ot=G.distance,et=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===yi?et=G.shadow.map.texture:et=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)u+=Z.r*tt,f+=Z.g*tt,g+=Z.b*tt;else if(G.isSunLight){let dt=t.get(G);if(dt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let st=G.shadow,ut=e.get(G);ut.shadowIntensity=st.intensity,ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[v]=ut,n.sunShadowMap[v]=et;let Nt=st.getViewportCount();for(let kt=0;kt<Nt;kt++)n.sunShadowMatrix[S+kt]=st.getMatrix(kt),n.sunShadowCascade[S+kt]=st._cascadeData[kt];S+=Nt,v++}n.sun[x]=dt,x++}else if(G.isDirectionalLight){let dt=t.get(G);if(dt.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let st=G.shadow,ut=e.get(G);ut.shadowIntensity=st.intensity,ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,n.directionalShadow[m]=ut,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=G.shadow.matrix,P++}n.directional[m]=dt,m++}else if(G.isSpotLight){let dt=t.get(G);dt.position.setFromMatrixPosition(G.matrixWorld),dt.color.copy(Z).multiplyScalar(tt),dt.distance=ot,dt.coneCos=Math.cos(G.angle),dt.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),dt.decay=G.decay,n.spot[C]=dt;let st=G.shadow;if(G.map&&(n.spotLightMap[A]=G.map,A++,st.updateMatrices(G),G.castShadow&&V++),n.spotLightMatrix[C]=st.matrix,G.castShadow){let ut=e.get(G);ut.shadowIntensity=st.intensity,ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,n.spotShadow[C]=ut,n.spotShadowMap[C]=et,h++}C++}else if(G.isRectAreaLight){let dt=t.get(G);dt.color.copy(Z).multiplyScalar(tt),dt.halfWidth.set(G.width*.5,0,0),dt.halfHeight.set(0,G.height*.5,0),n.rectArea[L]=dt,L++}else if(G.isPointLight){let dt=t.get(G);if(dt.color.copy(G.color).multiplyScalar(G.intensity),dt.distance=G.distance,dt.decay=G.decay,G.castShadow){let st=G.shadow,ut=e.get(G);ut.shadowIntensity=st.intensity,ut.shadowBias=st.bias,ut.shadowNormalBias=st.normalBias,ut.shadowRadius=st.radius,ut.shadowMapSize=st.mapSize,ut.shadowCameraNear=st.camera.near,ut.shadowCameraFar=st.camera.far,n.pointShadow[d]=ut,n.pointShadowMap[d]=et,n.pointShadowMatrix[d]=G.shadow.matrix,T++}n.point[d]=dt,d++}else if(G.isHemisphereLight){let dt=t.get(G);dt.skyColor.copy(G.color).multiplyScalar(tt),dt.groundColor.copy(G.groundColor).multiplyScalar(tt),n.hemi[I]=dt,I++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=g;let D=n.hash;(D.sunLength!==x||D.directionalLength!==m||D.pointLength!==d||D.spotLength!==C||D.rectAreaLength!==L||D.hemiLength!==I||D.numSunShadows!==v||D.numDirectionalShadows!==P||D.numPointShadows!==T||D.numSpotShadows!==h||D.numSpotMaps!==A)&&(n.sun.length=x,n.directional.length=m,n.spot.length=C,n.rectArea.length=L,n.point.length=d,n.hemi.length=I,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+A-V,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=V,D.sunLength=x,D.directionalLength=m,D.pointLength=d,D.spotLength=C,D.rectAreaLength=L,D.hemiLength=I,D.numSunShadows=v,D.numDirectionalShadows=P,D.numPointShadows=T,D.numSpotShadows=h,D.numSpotMaps=A,n.version=s0++)}function l(c,u){let f=0,g=0,x=0,v=0,S=0,m=0,d=u.matrixWorldInverse;for(let C=0,L=c.length;C<L;C++){let I=c[C];if(I.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(d),f++}else if(I.isDirectionalLight){let P=n.directional[g];P.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(d),g++}else if(I.isSpotLight){let P=n.spot[v];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(d),P.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(d),v++}else if(I.isRectAreaLight){let P=n.rectArea[S];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(d),a.identity(),r.copy(I.matrixWorld),r.premultiply(d),a.extractRotation(r),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),S++}else if(I.isPointLight){let P=n.point[x];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(d),x++}else if(I.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(d),m++}}}return{setup:o,setupView:l,state:n}}function vh(i){let t=new a0(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,g)=>f.priority-g.priority||f.id-g.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vh(i),t.set(s,[o])):r>=a.length?(o=new vh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h0=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],u0=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],yh=new Le,tr=new K,wl=new K;function f0(i,t,e){let n=new di,s=new ue,r=new ue,a=new Ce,o=new Kr,l=new Qr,c={},u=e.maxTextureSize,f={[xi]:en,[en]:xi,[Mn]:Mn},g=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:l0,fragmentShader:c0}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let v=new Cn;v.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new tn(v,g),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let d=this.type;this.render=function(T,h,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===ua&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let V=i.getRenderTarget(),D=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Pi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let G=d!==this.type;G&&h.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(tt=>tt.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,tt=T.length;Z<tt;Z++){let ot=T[Z],et=ot.shadow;if(et===void 0){te("WebGLShadowMap:",ot,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let dt=et.getFrameExtents();s.multiply(dt),r.copy(et.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/dt.x),s.x=r.x*dt.x,et.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/dt.y),s.y=r.y*dt.y,et.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(et.camera._reversedDepth=st,et.map===null||G===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===cs){if(ot.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new gn(s.x,s.y,{format:yi,type:Pn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),et.map.texture.name=ot.name+".shadowMap",et.map.depthTexture=new ei(s.x,s.y,Sn),et.map.depthTexture.name=ot.name+".shadowMapDepth",et.map.depthTexture.format=Bn,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=De,et.map.depthTexture.magFilter=De}else ot.isPointLight?(et.map=new nr(s.x),et.map.depthTexture=new Ps(s.x,In)):(et.map=new gn(s.x,s.y),et.map.depthTexture=new ei(s.x,s.y,In)),et.map.depthTexture.name=ot.name+".shadowMap",et.map.depthTexture.format=Bn,this.type===Hs?(et.map.depthTexture.compareFunction=st?pl:dl,et.map.depthTexture.minFilter=Qe,et.map.depthTexture.magFilter=Qe):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=De,et.map.depthTexture.magFilter=De);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==s.x||et.map.height!==s.y)&&et.map.setSize(s.x,s.y);let ut=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();ot.isPointLight!==!0&&et.updateMatrices(ot,A);let Nt=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:A.layers;for(let kt=0;kt<ut;kt++){let ce=et.getCamera(kt);if(ot.isPointLight){let ct=et.camera,St=et.matrix,Bt=ot.distance||ct.far;Bt!==ct.far&&(ct.far=Bt,ct.updateProjectionMatrix()),tr.setFromMatrixPosition(ot.matrixWorld),ct.position.copy(tr),wl.copy(ct.position),wl.add(h0[kt]),ct.up.copy(u0[kt]),ct.lookAt(wl),ct.updateMatrixWorld(),St.makeTranslation(-tr.x,-tr.y,-tr.z),yh.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),et._frustum.setFromProjectionMatrix(yh,ct.coordinateSystem,ct.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)i.setRenderTarget(et.map,kt),i.clear();else{kt===0&&(i.setRenderTarget(et.map),i.clear());let ct=et.getViewport(kt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),X.viewport(a)}n=et.getFrustum(kt),I(h,A,ce,ot,Nt,this.type)}et.isPointLightShadow!==!0&&this.type===cs&&C(et,A),et.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(V,D,H)};function C(T,h){let A=t.update(S);g.defines.VSM_SAMPLES!==T.blurSamples&&(g.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new gn(s.x,s.y,{format:yi,type:Pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),g.uniforms.shadow_pass.value=T.map.depthTexture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(h,null,A,g,S,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(h,null,A,x,S,null)}function L(T,h,A,V){let D=null,H=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)D=H;else if(D=A.isPointLight===!0?l:o,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let X=D.uuid,G=h.uuid,Z=c[X];Z===void 0&&(Z={},c[X]=Z);let tt=Z[G];tt===void 0&&(tt=D.clone(),Z[G]=tt,h.addEventListener("dispose",P)),D=tt}if(D.visible=h.visible,D.wireframe=h.wireframe,V===cs?D.side=h.shadowSide!==null?h.shadowSide:h.side:D.side=h.shadowSide!==null?h.shadowSide:f[h.side],D.alphaMap=h.alphaMap,D.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,D.map=h.map,D.clipShadows=h.clipShadows,D.clippingPlanes=h.clippingPlanes,D.clipIntersection=h.clipIntersection,D.displacementMap=h.displacementMap,D.displacementScale=h.displacementScale,D.displacementBias=h.displacementBias,D.wireframeLinewidth=h.wireframeLinewidth,D.linewidth=h.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=i.properties.get(D);X.light=A}return D}function I(T,h,A,V,D,H){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===cs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let Z=t.update(T),tt=T.material;if(Array.isArray(tt)){let ot=Z.groups;for(let et=0,dt=ot.length;et<dt;et++){let st=ot[et],ut=tt[st.materialIndex];if(ut&&ut.visible){let Nt=L(T,ut,V,H);T.onBeforeShadow(i,T,h,A,Z,Nt,st),i.renderBufferDirect(A,null,Z,Nt,T,st),T.onAfterShadow(i,T,h,A,Z,Nt,st)}}}else if(tt.visible){let ot=L(T,tt,V,H);T.onBeforeShadow(i,T,h,A,Z,ot,null),i.renderBufferDirect(A,null,Z,ot,T,null),T.onAfterShadow(i,T,h,A,Z,ot,null)}}let G=T.children;for(let Z=0,tt=G.length;Z<tt;Z++)I(G[Z],h,A,V,D,H)}function P(T){T.target.removeEventListener("dispose",P);for(let A in c){let V=c[A],D=T.target.uuid;D in V&&(V[D].dispose(),delete V[D])}}}function d0(i,t){function e(){let F=!1,it=new Ce,gt=null,yt=new Ce(0,0,0,0);return{setMask:function(It){gt!==It&&!F&&(i.colorMask(It,It,It,It),gt=It)},setLocked:function(It){F=It},setClear:function(It,Pt,$t,_t,ie){ie===!0&&(It*=_t,Pt*=_t,$t*=_t),it.set(It,Pt,$t,_t),yt.equals(it)===!1&&(i.clearColor(It,Pt,$t,_t),yt.copy(it))},reset:function(){F=!1,gt=null,yt.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,gt=null,yt=null,It=null;return{setReversed:function(Pt){if(it!==Pt){let $t=t.get("EXT_clip_control");Pt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),it=Pt;let _t=It;It=null,this.setClear(_t)}},getReversed:function(){return it},setTest:function(Pt){Pt?Ct(i.DEPTH_TEST):Jt(i.DEPTH_TEST)},setMask:function(Pt){gt!==Pt&&!F&&(i.depthMask(Pt),gt=Pt)},setFunc:function(Pt){if(it&&(Pt=Jc[Pt]),yt!==Pt){switch(Pt){case Nr:i.depthFunc(i.NEVER);break;case Ur:i.depthFunc(i.ALWAYS);break;case Fr:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Or:i.depthFunc(i.EQUAL);break;case Br:i.depthFunc(i.GEQUAL);break;case zr:i.depthFunc(i.GREATER);break;case kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Pt}},setLocked:function(Pt){F=Pt},setClear:function(Pt){It!==Pt&&(It=Pt,it&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){F=!1,gt=null,yt=null,It=null,it=!1}}}function s(){let F=!1,it=null,gt=null,yt=null,It=null,Pt=null,$t=null,_t=null,ie=null;return{setTest:function(Ht){F||(Ht?Ct(i.STENCIL_TEST):Jt(i.STENCIL_TEST))},setMask:function(Ht){it!==Ht&&!F&&(i.stencilMask(Ht),it=Ht)},setFunc:function(Ht,Lt,jt){(gt!==Ht||yt!==Lt||It!==jt)&&(i.stencilFunc(Ht,Lt,jt),gt=Ht,yt=Lt,It=jt)},setOp:function(Ht,Lt,jt){(Pt!==Ht||$t!==Lt||_t!==jt)&&(i.stencilOp(Ht,Lt,jt),Pt=Ht,$t=Lt,_t=jt)},setLocked:function(Ht){F=Ht},setClear:function(Ht){ie!==Ht&&(i.clearStencil(Ht),ie=Ht)},reset:function(){F=!1,it=null,gt=null,yt=null,It=null,Pt=null,$t=null,_t=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},g={},x=new WeakMap,v=[],S=null,m=!1,d=null,C=null,L=null,I=null,P=null,T=null,h=null,A=new fe(0,0,0),V=0,D=!1,H=null,X=null,G=null,Z=null,tt=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,dt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(st)[1]),et=dt>=1):st.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),et=dt>=2);let ut=null,Nt={},kt=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),ct=new Ce().fromArray(kt),St=new Ce().fromArray(ce);function Bt(F,it,gt,yt){let It=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(F,Pt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<gt;$t++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(it+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Pt}let Zt={};Zt[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ct(i.DEPTH_TEST),a.setFunc(ji),Se(!1),He(Xo),Ct(i.CULL_FACE),ye(Pi);function Ct(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Jt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Pe(F,it){return F===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===it&&g[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),g[i.DRAW_FRAMEBUFFER]=it,g[i.READ_FRAMEBUFFER]=it,!0):g[F]===it?!1:(i.bindFramebuffer(F,it),g[F]=it,!0)}function Xt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),g[F]||null}function ve(F,it){let gt=v,yt=!1;if(F){gt=x.get(it),gt===void 0&&(gt=[],x.set(it,gt));let It=F.textures;if(gt.length!==It.length||gt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,$t=It.length;Pt<$t;Pt++)gt[Pt]=i.COLOR_ATTACHMENT0+Pt;gt.length=It.length,yt=!0}}else gt[0]!==i.BACK&&(gt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(gt)}function _e(F){return S!==F?(i.useProgram(F),S=F,!0):!1}let he={[Li]:i.FUNC_ADD,[_c]:i.FUNC_SUBTRACT,[xc]:i.FUNC_REVERSE_SUBTRACT};he[vc]=i.MIN,he[yc]=i.MAX;let Ee={[Mc]:i.ZERO,[Sc]:i.ONE,[bc]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Ec]:i.DST_COLOR,[Tc]:i.DST_ALPHA,[wc]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[Rc]:i.ONE_MINUS_DST_COLOR,[Ac]:i.ONE_MINUS_DST_ALPHA,[Ic]:i.CONSTANT_COLOR,[Pc]:i.ONE_MINUS_CONSTANT_COLOR,[Lc]:i.CONSTANT_ALPHA,[Dc]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(F,it,gt,yt,It,Pt,$t,_t,ie,Ht){if(F===Pi){m===!0&&(Jt(i.BLEND),m=!1);return}if(m===!1&&(Ct(i.BLEND),m=!0),F!==gc){if(F!==d||Ht!==D){if((C!==Li||P!==Li)&&(i.blendEquation(i.FUNC_ADD),C=Li,P=Li),Ht)switch(F){case hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case Yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yo:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}L=null,I=null,T=null,h=null,A.set(0,0,0),V=0,d=F,D=Ht}return}It=It||it,Pt=Pt||gt,$t=$t||yt,(it!==C||It!==P)&&(i.blendEquationSeparate(he[it],he[It]),C=it,P=It),(gt!==L||yt!==I||Pt!==T||$t!==h)&&(i.blendFuncSeparate(Ee[gt],Ee[yt],Ee[Pt],Ee[$t]),L=gt,I=yt,T=Pt,h=$t),(_t.equals(A)===!1||ie!==V)&&(i.blendColor(_t.r,_t.g,_t.b,ie),A.copy(_t),V=ie),d=F,D=!1}function Oe(F,it){F.side===Mn?Jt(i.CULL_FACE):Ct(i.CULL_FACE);let gt=F.side===en;it&&(gt=!gt),Se(gt),F.blending===hs&&F.transparent===!1?ye(Pi):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let yt=F.stencilWrite;o.setTest(yt),yt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):Jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(F){H!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),H=F)}function He(F){F!==pc?(Ct(i.CULL_FACE),F!==X&&(F===Xo?i.cullFace(i.BACK):F===mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Jt(i.CULL_FACE),X=F}function Ue(F){F!==G&&(et&&i.lineWidth(F),G=F)}function Te(F,it,gt){F?(Ct(i.POLYGON_OFFSET_FILL),(Z!==it||tt!==gt)&&(Z=it,tt=gt,a.getReversed()&&(it=-it,gt=-gt),i.polygonOffset(it,gt))):Jt(i.POLYGON_OFFSET_FILL)}function rn(F){F?Ct(i.SCISSOR_TEST):Jt(i.SCISSOR_TEST)}function an(F){F===void 0&&(F=i.TEXTURE0+ot-1),ut!==F&&(i.activeTexture(F),ut=F)}function W(F,it,gt){gt===void 0&&(ut===null?gt=i.TEXTURE0+ot-1:gt=ut);let yt=Nt[gt];yt===void 0&&(yt={type:void 0,texture:void 0},Nt[gt]=yt),(yt.type!==F||yt.texture!==it)&&(ut!==gt&&(i.activeTexture(gt),ut=gt),i.bindTexture(F,it||Zt[F]),yt.type=F,yt.texture=it)}function on(){let F=Nt[ut];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Et(){try{i.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Re(){try{i.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function E(){try{i.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function y(){try{i.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function J(){try{i.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function pt(){try{i.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function lt(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function xt(F,it){f[F]!==it&&(i.pixelStorei(F,it),f[F]=it)}function bt(F){ct.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ct.copy(F))}function nt(F){St.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),St.copy(F))}function at(F,it){let gt=c.get(it);gt===void 0&&(gt=new WeakMap,c.set(it,gt));let yt=gt.get(F);yt===void 0&&(yt=i.getUniformBlockIndex(it,F.name),i.uniformBlockBinding(it,yt,yt),gt.set(F,yt))}function Tt(F,it,gt){let It=c.get(it).get(F);l[It]!==gt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,gt),l[It]=gt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},ut=null,Nt={},g={},l={},x=new WeakMap,v=[],S=null,m=!1,d=null,C=null,L=null,I=null,P=null,T=null,h=null,A=new fe(0,0,0),V=0,D=!1,H=null,X=null,G=null,Z=null,tt=null,ct.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ct,disable:Jt,bindFramebuffer:Pe,getBoundFramebuffer:Xt,drawBuffers:ve,useProgram:_e,setBlending:ye,setMaterial:Oe,setFlipSided:Se,setCullFace:He,setLineWidth:Ue,setPolygonOffset:Te,setScissorTest:rn,activeTexture:an,bindTexture:W,unbindTexture:on,compressedTexImage2D:be,compressedTexImage3D:re,texImage2D:J,texImage3D:pt,pixelStorei:xt,getParameter:lt,updateUBOMapping:at,uniformBlockBinding:Tt,texStorage2D:E,texStorage3D:y,texSubImage2D:Et,texSubImage3D:Re,compressedTexSubImage2D:qt,compressedTexSubImage3D:ee,scissor:bt,viewport:nt,reset:zt}}function p0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,u=new WeakMap,f=new Set,g,x=new WeakMap,v=new Set,S=new FinalizationRegistry(E=>v.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(E,y){return m?new OffscreenCanvas(E,y):ns("canvas")}function C(E,y,J){let pt=1,lt=ee(E);if((lt.width>J||lt.height>J)&&(pt=J/Math.max(lt.width,lt.height)),pt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let xt=Math.floor(pt*lt.width),bt=Math.floor(pt*lt.height);g===void 0&&(g=d(xt,bt));let nt=y?d(xt,bt):g;return nt.width=xt,nt.height=bt,nt.getContext("2d").drawImage(E,0,0,xt,bt),te("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+xt+"x"+bt+")."),nt}else return"data"in E&&te("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),E;return E}function L(E){return E.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function I(E){i.generateMipmap(E)}function P(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,y,J,pt,lt,xt=!1){if(E!==null){if(i[E]!==void 0)return i[E];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let bt;pt&&(bt=t.get("EXT_texture_norm16"),bt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=y;if(y===i.RED&&(J===i.FLOAT&&(nt=i.R32F),J===i.HALF_FLOAT&&(nt=i.R16F),J===i.UNSIGNED_BYTE&&(nt=i.R8),J===i.UNSIGNED_SHORT&&bt&&(nt=bt.R16_EXT),J===i.SHORT&&bt&&(nt=bt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.R8UI),J===i.UNSIGNED_SHORT&&(nt=i.R16UI),J===i.UNSIGNED_INT&&(nt=i.R32UI),J===i.BYTE&&(nt=i.R8I),J===i.SHORT&&(nt=i.R16I),J===i.INT&&(nt=i.R32I)),y===i.RG&&(J===i.FLOAT&&(nt=i.RG32F),J===i.HALF_FLOAT&&(nt=i.RG16F),J===i.UNSIGNED_BYTE&&(nt=i.RG8),J===i.UNSIGNED_SHORT&&bt&&(nt=bt.RG16_EXT),J===i.SHORT&&bt&&(nt=bt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RG8UI),J===i.UNSIGNED_SHORT&&(nt=i.RG16UI),J===i.UNSIGNED_INT&&(nt=i.RG32UI),J===i.BYTE&&(nt=i.RG8I),J===i.SHORT&&(nt=i.RG16I),J===i.INT&&(nt=i.RG32I)),y===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),J===i.UNSIGNED_INT&&(nt=i.RGB32UI),J===i.BYTE&&(nt=i.RGB8I),J===i.SHORT&&(nt=i.RGB16I),J===i.INT&&(nt=i.RGB32I)),y===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),J===i.UNSIGNED_INT&&(nt=i.RGBA32UI),J===i.BYTE&&(nt=i.RGBA8I),J===i.SHORT&&(nt=i.RGBA16I),J===i.INT&&(nt=i.RGBA32I)),y===i.RGB&&(J===i.UNSIGNED_SHORT&&bt&&(nt=bt.RGB16_EXT),J===i.SHORT&&bt&&(nt=bt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),y===i.RGBA){let at=xt?bs:me.getTransfer(lt);J===i.FLOAT&&(nt=i.RGBA32F),J===i.HALF_FLOAT&&(nt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(nt=at===we?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&bt&&(nt=bt.RGBA16_EXT),J===i.SHORT&&bt&&(nt=bt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function h(E,y){let J;return E?y===null||y===In||y===Ni?J=i.DEPTH24_STENCIL8:y===Sn?J=i.DEPTH32F_STENCIL8:y===us&&(J=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===In||y===Ni?J=i.DEPTH_COMPONENT24:y===Sn?J=i.DEPTH_COMPONENT32F:y===us&&(J=i.DEPTH_COMPONENT16),J}function A(E,y){return L(E)===!0||E.isFramebufferTexture&&E.minFilter!==De&&E.minFilter!==Qe?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function V(E){let y=new WeakRef(E);n.get(E).__ref=y,v.add(y),S.register(E,y,y)}function D(E){let y=n.get(E).__ref;y!==void 0&&(v.delete(y),S.unregister(y))}function H(E){G(E.target)}function X(E){Z(E.target)}function G(E){E.removeEventListener("dispose",H),D(E),ot(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&f.delete(E)}function Z(E){E.removeEventListener("dispose",X),D(E),dt(E)}function tt(){for(let E of v){let y=E.deref();y!==void 0&&(y.isRenderTarget===!0?Z(y):G(y))}v.clear(),f.clear()}function ot(E){let y=n.get(E);if(y.__webglInit===void 0)return;let J=E.source,pt=x.get(J);if(pt){let lt=pt[y.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&et(E),Object.keys(pt).length===0&&x.delete(J)}n.remove(E)}function et(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let J=E.source,pt=x.get(J);delete pt[y.__cacheKey],a.memory.textures--}function dt(E){let y=n.get(E);y.__depthDisposeCallback&&y.__depthDisposeCallback();let J=E.depthTexture;if(J&&J.renderTarget===E&&G(J),E.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(y.__webglFramebuffer[lt]))for(let xt=0;xt<y.__webglFramebuffer[lt].length;xt++)i.deleteFramebuffer(y.__webglFramebuffer[lt][xt]);else i.deleteFramebuffer(y.__webglFramebuffer[lt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[lt])}else{if(Array.isArray(y.__webglFramebuffer))for(let lt=0;lt<y.__webglFramebuffer.length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[lt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let lt=0;lt<y.__webglColorRenderbuffer.length;lt++)y.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[lt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let pt=E.textures;for(let lt=0,xt=pt.length;lt<xt;lt++){let bt=n.get(pt[lt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(pt[lt])}n.remove(E)}let st=0;function ut(){st=0}function Nt(){return st}function kt(E){st=E}function ce(){let E=st;return E>=s.maxTextures&&te("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,E}function ct(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.mipmapsAutoUpdate),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function St(E,y){let J=n.get(E);if(E.isVideoTexture&&Re(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&J.__version!==E.version){let pt=E.image;if(pt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(J,E,y);return}}else E.isExternalTexture&&(J.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+y)}function Bt(E,y){let J=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&J.__version!==E.version){ye(J,E,y);return}else E.isExternalTexture&&(J.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+y)}function Zt(E,y){let J=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&J.__version!==E.version){ye(J,E,y);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+y)}function Ct(E,y){let J=n.get(E);if(E.version>0&&J.__version!==E.version){Oe(J,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+y)}let Jt={[ts]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Vr]:i.MIRRORED_REPEAT},Pe={[De]:i.NEAREST,[fa]:i.NEAREST_MIPMAP_NEAREST,[rl]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Fc]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Xt={[kc]:i.NEVER,[ml]:i.ALWAYS,[Vc]:i.LESS,[dl]:i.LEQUAL,[Gc]:i.EQUAL,[pl]:i.GEQUAL,[Hc]:i.GREATER,[Wc]:i.NOTEQUAL};function ve(E,y){let J=y.magFilter,pt=y.minFilter;if(y.type===Sn&&y.format!==Bn&&y.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((J!==De||pt!==De&&pt!==fa)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=De,pt=pt!==De&&pt!==Qe&&y.mipmaps.length>0?fa:De),i.texParameteri(E,i.TEXTURE_WRAP_S,Jt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Jt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Jt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Pe[J]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Pe[pt]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===De||y.minFilter!==rl&&y.minFilter!==Di||y.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function _e(E,y){let J=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",H),V(y));let pt=y.source,lt=x.get(pt);lt===void 0&&(lt={},x.set(pt,lt));let xt=ct(y);if(xt!==E.__cacheKey){lt[xt]===void 0&&(lt[xt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),lt[xt].usedTimes++;let bt=lt[E.__cacheKey];bt!==void 0&&(lt[E.__cacheKey].usedTimes--,bt.usedTimes===0&&et(y)),E.__cacheKey=xt,E.__webglTexture=lt[xt].texture}return J}function he(E,y,J){return Math.floor(Math.floor(E/J)/y)}function Ee(E,y,J,pt){let xt=E.updateRanges;if(xt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,J,pt,y.data);else{xt.sort((zt,F)=>zt.start-F.start);let bt=0;for(let zt=1;zt<xt.length;zt++){let F=xt[bt],it=xt[zt],gt=F.start+F.count,yt=he(it.start,y.width,4),It=he(F.start,y.width,4);it.start<=gt+1&&yt===It&&he(it.start+it.count-1,y.width,4)===yt?F.count=Math.max(F.count,it.start+it.count-F.start):(++bt,xt[bt]=it)}xt.length=bt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let zt=0,F=xt.length;zt<F;zt++){let it=xt[zt],gt=Math.floor(it.start/4),yt=Math.ceil(it.count/4),It=gt%y.width,Pt=Math.floor(gt/y.width),$t=yt,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,It,Pt,$t,_t,J,pt,y.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function ye(E,y,J){let pt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(pt=i.TEXTURE_3D);let lt=_e(E,y),xt=y.source;e.bindTexture(pt,E.__webglTexture,i.TEXTURE0+J);let bt=n.get(xt);if(xt.version!==bt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let _t=me.getPrimaries(me.workingColorSpace),ie=y.colorSpace===si?null:me.getPrimaries(y.colorSpace),Ht=y.colorSpace===si||_t===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let at=C(y.image,!1,s.maxTextureSize);at=qt(y,at);let Tt=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),F=T(y.internalFormat,Tt,zt,y.normalized,y.colorSpace,y.isVideoTexture);ve(pt,y);let it,gt=y.mipmaps,yt=y.isVideoTexture!==!0,It=bt.__version===void 0||lt===!0,Pt=xt.dataReady,$t=A(y,at);if(y.isDepthTexture)F=h(y.format===Gn,y.type),It&&(yt?e.texStorage2D(i.TEXTURE_2D,1,F,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,F,at.width,at.height,0,Tt,zt,null));else if(y.isDataTexture)if(gt.length>0){yt&&It&&e.texStorage2D(i.TEXTURE_2D,$t,F,gt[0].width,gt[0].height);for(let _t=0,ie=gt.length;_t<ie;_t++)it=gt[_t],yt?Pt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,zt,it.data):e.texImage2D(i.TEXTURE_2D,_t,F,it.width,it.height,0,Tt,zt,it.data);y.generateMipmaps=!1}else yt?(It&&e.texStorage2D(i.TEXTURE_2D,$t,F,at.width,at.height),Pt&&Ee(y,at,Tt,zt)):e.texImage2D(i.TEXTURE_2D,0,F,at.width,at.height,0,Tt,zt,at.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){yt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,F,gt[0].width,gt[0].height,at.depth);for(let _t=0,ie=gt.length;_t<ie;_t++)if(it=gt[_t],y.format!==Ln)if(Tt!==null)if(yt){if(Pt)if(y.layerUpdates.size>0){let Ht=Sl(it.width,it.height,y.format,y.type);for(let Lt of y.layerUpdates){let jt=it.data.subarray(Lt*Ht/it.data.BYTES_PER_ELEMENT,(Lt+1)*Ht/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Lt,it.width,it.height,1,Tt,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,it.width,it.height,at.depth,Tt,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,F,it.width,it.height,at.depth,0,it.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,it.width,it.height,at.depth,Tt,zt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,F,it.width,it.height,at.depth,0,Tt,zt,it.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{yt&&It&&e.texStorage2D(i.TEXTURE_2D,$t,F,gt[0].width,gt[0].height);for(let _t=0,ie=gt.length;_t<ie;_t++)it=gt[_t],y.format!==Ln?Tt!==null?yt?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,it.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,F,it.width,it.height,0,it.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Pt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,it.width,it.height,Tt,zt,it.data):e.texImage2D(i.TEXTURE_2D,_t,F,it.width,it.height,0,Tt,zt,it.data)}else if(y.isDataArrayTexture)if(yt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,F,at.width,at.height,at.depth),Pt)if(y.layerUpdates.size>0){let _t=Sl(at.width,at.height,y.format,y.type);for(let ie of y.layerUpdates){let Ht=at.data.subarray(ie*_t/at.data.BYTES_PER_ELEMENT,(ie+1)*_t/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,at.width,at.height,1,Tt,zt,Ht)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Tt,zt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,at.width,at.height,at.depth,0,Tt,zt,at.data);else if(y.isData3DTexture)yt?(It&&e.texStorage3D(i.TEXTURE_3D,$t,F,at.width,at.height,at.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Tt,zt,at.data)):e.texImage3D(i.TEXTURE_3D,0,F,at.width,at.height,at.depth,0,Tt,zt,at.data);else if(y.isFramebufferTexture){if(It)if(yt)e.texStorage2D(i.TEXTURE_2D,$t,F,at.width,at.height);else{let _t=at.width,ie=at.height;for(let Ht=0;Ht<$t;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,F,_t,ie,0,Tt,zt,null),_t>>=1,ie>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==_t){_t.appendChild(at),f.add(y),_t.onpaint=jt=>{let Ne=jt.changedElements;for(let dn of f)Ne.includes(dn.image)&&(dn.needsUpdate=!0)},_t.requestPaint();return}let ie;try{ie=_t.getElementImageDefaultSize(at)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;_t.requestPaint();return}let Ht=Math.ceil(ie.width),Lt=Math.ceil(ie.height);if(Ht===0||Lt===0)return;(It||E.__width!==Ht||E.__height!==Lt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Lt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Ht,E.__height=Lt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Ht,height:Lt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(gt.length>0){if(yt&&It){let _t=ee(gt[0]);e.texStorage2D(i.TEXTURE_2D,$t,F,_t.width,_t.height)}for(let _t=0,ie=gt.length;_t<ie;_t++)it=gt[_t],yt?Pt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Tt,zt,it):e.texImage2D(i.TEXTURE_2D,_t,F,Tt,zt,it);y.generateMipmaps=!1}else if(yt){if(It){let _t=ee(at);e.texStorage2D(i.TEXTURE_2D,$t,F,_t.width,_t.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,zt,at)}else e.texImage2D(i.TEXTURE_2D,0,F,Tt,zt,at);L(y)&&y.mipmapsAutoUpdate===!0&&I(pt),bt.__version=xt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Oe(E,y,J){if(y.image.length!==6)return;let pt=_e(E,y),lt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+J);let xt=n.get(lt);if(lt.version!==xt.__version||pt===!0){e.activeTexture(i.TEXTURE0+J);let bt=me.getPrimaries(me.workingColorSpace),nt=y.colorSpace===si?null:me.getPrimaries(y.colorSpace),at=y.colorSpace===si||bt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Tt=y.isCompressedTexture||y.image[0].isCompressedTexture,zt=y.image[0]&&y.image[0].isDataTexture,F=[];for(let Lt=0;Lt<6;Lt++)!Tt&&!zt?F[Lt]=C(y.image[Lt],!0,s.maxCubemapSize):F[Lt]=zt?y.image[Lt].image:y.image[Lt],F[Lt]=qt(y,F[Lt]);let it=F[0],gt=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),It=T(y.internalFormat,gt,yt,y.normalized,y.colorSpace),Pt=y.isVideoTexture!==!0,$t=xt.__version===void 0||pt===!0,_t=lt.dataReady,ie=A(y,it);ve(i.TEXTURE_CUBE_MAP,y);let Ht;if(y.isDepthTexture){if(It=h(y.format===Gn,y.type),$t)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,it.width,it.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,it.width,it.height,0,gt,yt,null)}else if(Tt){Pt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,It,it.width,it.height);for(let Lt=0;Lt<6;Lt++){Ht=F[Lt].mipmaps;for(let jt=0;jt<Ht.length;jt++){let Ne=Ht[jt];y.format!==Ln?gt!==null?Pt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,jt,0,0,Ne.width,Ne.height,gt,Ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,jt,It,Ne.width,Ne.height,0,Ne.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,jt,0,0,Ne.width,Ne.height,gt,yt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,jt,It,Ne.width,Ne.height,0,gt,yt,Ne.data)}}}else{if(Ht=y.mipmaps,Pt&&$t){Ht.length>0&&ie++;let Lt=ee(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,It,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(zt){Pt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,F[Lt].width,F[Lt].height,gt,yt,F[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,F[Lt].width,F[Lt].height,0,gt,yt,F[Lt].data);for(let jt=0;jt<Ht.length;jt++){let dn=Ht[jt].image[Lt].image;Pt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,jt+1,0,0,dn.width,dn.height,gt,yt,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,jt+1,It,dn.width,dn.height,0,gt,yt,dn.data)}}else{Pt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,gt,yt,F[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,It,gt,yt,F[Lt]);for(let jt=0;jt<Ht.length;jt++){let Ne=Ht[jt];Pt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,jt+1,0,0,gt,yt,Ne.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,jt+1,It,gt,yt,Ne.image[Lt])}}}L(y)&&y.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),xt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Se(E,y,J,pt,lt,xt){let bt=r.convert(J.format,J.colorSpace),nt=r.convert(J.type),at=T(J.internalFormat,bt,nt,J.normalized,J.colorSpace),Tt=n.get(y),zt=n.get(J);if(zt.__renderTarget=y,!Tt.__hasExternalTextures){let F=Math.max(1,y.width>>xt),it=Math.max(1,y.height>>xt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,xt,at,F,it,y.depth,0,bt,nt,null):e.texImage2D(lt,xt,at,F,it,0,bt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,lt,zt.__webglTexture,0,re(y)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,lt,zt.__webglTexture,xt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(E,y,J){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let pt=y.depthTexture,lt=pt&&pt.isDepthTexture?pt.type:null,xt=h(y.stencilBuffer,lt),bt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(y),xt,y.width,y.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(y),xt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,xt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,E)}else{let pt=y.textures;for(let lt=0;lt<pt.length;lt++){let xt=pt[lt],bt=r.convert(xt.format,xt.colorSpace),nt=r.convert(xt.type),at=T(xt.internalFormat,bt,nt,xt.normalized,xt.colorSpace);Et(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(y),at,y.width,y.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(y),at,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,at,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(E,y,J){let pt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(y.depthTexture);lt.__renderTarget=y;let xt=pt?y.depthTexture.image[0]:y.depthTexture.image;(!lt.__webglTexture||xt.width!==y.width||xt.height!==y.height)&&(xt.width=y.width,xt.height=y.height,y.depthTexture.needsUpdate=!0),pt?Ct(y.depthTexture,0):St(y.depthTexture,0);let bt=lt.__webglTexture,nt=re(y),at=pt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Tt=y.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Bn)Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,at,bt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,at,bt,0);else if(y.depthTexture.format===Gn)Et(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,at,bt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,at,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(E){let y=n.get(E),J=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let pt=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),pt){let lt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,pt.removeEventListener("dispose",lt)};pt.addEventListener("dispose",lt),y.__depthDisposeCallback=lt}y.__boundDepthTexture=pt}if(E.depthTexture&&!y.__autoAllocateDepthBuffer)if(J)for(let pt=0;pt<6;pt++)Ue(y.__webglFramebuffer[pt],E,pt);else E.texture.mipmaps.length>0?Ue(y.__webglFramebuffer[0],E,0):Ue(y.__webglFramebuffer,E,0);else if(J){y.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[pt]),y.__webglDepthbuffer[pt]===void 0)y.__webglDepthbuffer[pt]=i.createRenderbuffer(),He(y.__webglDepthbuffer[pt],E,!1);else{let lt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,xt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),He(y.__webglDepthbuffer,E,!1);else{let lt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,xt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(E,y,J){let pt=n.get(E);y!==void 0&&Se(pt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Te(E)}function an(E){let y=E.texture,J=n.get(E),pt=n.get(y);E.addEventListener("dispose",X),V(E);let lt=E.textures,xt=E.isWebGLCubeRenderTarget===!0,bt=lt.length>1;if(bt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=y.version,a.memory.textures++),xt){J.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(y.mipmaps.length>0){J.__webglFramebuffer[nt]=[];for(let at=0;at<y.mipmaps.length;at++)J.__webglFramebuffer[nt][at]=i.createFramebuffer()}else J.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(y.mipmaps.length>0){J.__webglFramebuffer=[];for(let nt=0;nt<y.mipmaps.length;nt++)J.__webglFramebuffer[nt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(bt)for(let nt=0,at=lt.length;nt<at;nt++){let Tt=n.get(lt[nt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Et(E)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let nt=0;nt<lt.length;nt++){let at=lt[nt];J.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[nt]);let Tt=r.convert(at.format,at.colorSpace),zt=r.convert(at.type),F=T(at.internalFormat,Tt,zt,at.normalized,at.colorSpace,E.isXRRenderTarget===!0),it=re(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,F,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,J.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),He(J.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),ve(i.TEXTURE_CUBE_MAP,y);for(let nt=0;nt<6;nt++)if(y.mipmaps.length>0)for(let at=0;at<y.mipmaps.length;at++)Se(J.__webglFramebuffer[nt][at],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at);else Se(J.__webglFramebuffer[nt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);L(y)?I(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let nt=0,at=lt.length;nt<at;nt++){let Tt=lt[nt],zt=n.get(Tt),F=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,zt.__webglTexture),ve(F,Tt),Se(J.__webglFramebuffer,E,Tt,i.COLOR_ATTACHMENT0+nt,F,0),L(Tt)&&I(F)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(nt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,pt.__webglTexture),ve(nt,y),y.mipmaps.length>0)for(let at=0;at<y.mipmaps.length;at++)Se(J.__webglFramebuffer[at],E,y,i.COLOR_ATTACHMENT0,nt,at);else Se(J.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,nt,0);L(y)?I(nt):y.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Te(E)}function W(E){let y=E.textures;for(let J=0,pt=y.length;J<pt;J++){let lt=y[J];if(L(lt)&&lt.mipmapsAutoUpdate===!0){let xt=P(E),bt=n.get(lt).__webglTexture;e.bindTexture(xt,bt),I(xt),e.unbindTexture()}}}let on=[];function be(E){if(E.samples>0){if(Et(E)===!1){let y=E.textures,J=E.width,pt=E.height,lt=i.COLOR_BUFFER_BIT,xt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(E),nt=y.length>1;if(nt)for(let Tt=0;Tt<y.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Tt=0;Tt<y.length;Tt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let zt=n.get(y[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,J,pt,0,0,J,pt,lt,i.NEAREST),l===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+Tt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&on.push(xt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Tt=0;Tt<y.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[Tt]);let zt=n.get(y[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function re(E){return Math.min(s.maxSamples,E.samples)}function Et(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Re(E){let y=a.render.frame;u.get(E)!==y&&(u.set(E,y),E.update())}function qt(E,y){let J=E.colorSpace,pt=E.format,lt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||J!==Ss&&J!==si&&(me.getTransfer(J)===we?(pt!==Ln||lt!==fn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",J)),y}function ee(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=ut,this.getTextureUnits=Nt,this.setTextureUnits=kt,this.setTexture2D=St,this.setTexture2DArray=Bt,this.setTexture3D=Zt,this.setTextureCube=Ct,this.rebindTextures=rn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Et,this.dispose=tt}function m0(i,t){function e(n,s=si){let r,a=me.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===al)return i.BYTE;if(n===ol)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===hl)return i.ALPHA;if(n===ul)return i.RGB;if(n===Ln)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===ga)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===_a)return i.RG_INTEGER;if(n===xa)return i.RGBA_INTEGER;if(n===Ys||n===Zs||n===Js||n===$s)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ys)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ys)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===va||n===ya||n===Ma||n===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===wa||n===Ta||n===Aa||n===Ea||n===Ks||n===Ra)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===wa)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ta)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Aa)return r.COMPRESSED_R11_EAC;if(n===Ea)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ks)return r.COMPRESSED_RG11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ca||n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ba)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ka)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ga)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===Wa||n===Xa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ha)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===Ya||n===Qs||n===Za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ls(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:g0,fragmentShader:_0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tn(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,g=null,x=null,v=null,S=typeof XRWebGLBinding<"u",m=new Ll,d={},C=e.getContextAttributes(),L=null,I=null,P=[],T=[],h=new ue,A=null,V=null,D=new $e;D.viewport=new Ce;let H=new $e;H.viewport=new Ce;let X=[D,H],G=new ha,Z=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let St=P[ct];return St===void 0&&(St=new rs,P[ct]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ct){let St=P[ct];return St===void 0&&(St=new rs,P[ct]=St),St.getGripSpace()},this.getHand=function(ct){let St=P[ct];return St===void 0&&(St=new rs,P[ct]=St),St.getHandSpace()};function ot(ct){let St=T.indexOf(ct.inputSource);if(St===-1)return;let Bt=P[St];Bt!==void 0&&(Bt.update(ct.inputSource,ct.frame,c||a),Bt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function et(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",et),s.removeEventListener("inputsourceschange",dt);for(let ct=0;ct<P.length;ct++){let St=T[ct];St!==null&&(T[ct]=null,P[ct].disconnect(St))}Z=null,tt=null,m.reset();for(let ct in d)delete d[ct];if(t.setRenderTarget(L),x=null,g=null,f=null,s=null,I=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(h.width,h.height,!1),V!==null){let ct=V.camera;ct.fov=V.fov,ct.zoom=V.zoom,ct.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",et),s.addEventListener("inputsourceschange",dt),C.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(h),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Zt=null,Ct=null;C.depth&&(Ct=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=C.stencil?Gn:Bn,Zt=C.stencil?Ni:In);let Jt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};f=this.getBinding(),g=f.createProjectionLayer(Jt),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),I=new gn(g.textureWidth,g.textureHeight,{format:Ln,type:fn,depthTexture:new ei(g.textureWidth,g.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Bt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new gn(x.framebufferWidth,x.framebufferHeight,{format:Ln,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function dt(ct){for(let St=0;St<ct.removed.length;St++){let Bt=ct.removed[St],Zt=T.indexOf(Bt);Zt>=0&&(T[Zt]=null,P[Zt].disconnect(Bt))}for(let St=0;St<ct.added.length;St++){let Bt=ct.added[St],Zt=T.indexOf(Bt);if(Zt===-1){for(let Jt=0;Jt<P.length;Jt++)if(Jt>=T.length){T.push(Bt),Zt=Jt;break}else if(T[Jt]===null){T[Jt]=Bt,Zt=Jt;break}if(Zt===-1)break}let Ct=P[Zt];Ct&&Ct.connect(Bt)}}function st(ct,St){St===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(St.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let St=ct.near,Bt=ct.far;m.texture!==null&&(m.depthNear>0&&(St=m.depthNear),m.depthFar>0&&(Bt=m.depthFar)),G.near=H.near=D.near=St,G.far=H.far=D.far=Bt,(Z!==G.near||tt!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Z=G.near,tt=G.far),G.layers.mask=ct.layers.mask|6,D.layers.mask=G.layers.mask&-5,H.layers.mask=G.layers.mask&-3;let Zt=ct.parent,Ct=G.cameras;st(G,Zt);for(let Jt=0;Jt<Ct.length;Jt++)st(Ct[Jt],Zt);G.projectionMatrix.copy(D.projectionMatrix),G.projectionMatrixInverse.copy(D.projectionMatrixInverse),V===null&&ct.isPerspectiveCamera&&(V={camera:ct,fov:ct.fov,zoom:ct.zoom}),ut(ct,G,Zt)};function ut(ct,St,Bt){Bt===null?ct.matrix.copy(St.matrixWorld):(ct.matrix.copy(Bt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(St.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(St.projectionMatrix),ct.projectionMatrixInverse.copy(St.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Hr*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(g===null&&x===null))return l},this.setFoveation=function(ct){l=ct,g!==null&&(g.fixedFoveation=ct),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ct)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(ct){return d[ct]};let Nt=null;function kt(ct,St){if(u=St.getViewerPose(c||a),v=St,u!==null){let Bt=u.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let Zt=!1;Bt.length!==G.cameras.length&&(G.cameras.length=0,Zt=!0);for(let Xt=0;Xt<Bt.length;Xt++){let ve=Bt[Xt],_e=null;if(x!==null)_e=x.getViewport(ve);else{let Ee=f.getViewSubImage(g,ve);_e=Ee.viewport,Xt===0&&(t.setRenderTargetTextures(I,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(I))}let he=X[Xt];he===void 0&&(he=new $e,he.layers.enable(Xt),he.viewport=new Ce,X[Xt]=he),he.matrix.fromArray(ve.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ve.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(_e.x,_e.y,_e.width,_e.height),Xt===0&&(G.matrix.copy(he.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Zt===!0&&G.cameras.push(he)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let Xt=f.getDepthInformation(Bt[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let Xt=0;Xt<Bt.length;Xt++){let ve=Bt[Xt].camera;if(ve){let _e=d[ve];_e||(_e=new Ls,d[ve]=_e);let he=f.getCameraImage(ve);_e.sourceTexture=he}}}}for(let Bt=0;Bt<P.length;Bt++){let Zt=T[Bt],Ct=P[Bt];Zt!==null&&Ct!==void 0&&Ct.update(Zt,St,c||a)}Nt&&Nt(ct,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),v=null}let ce=new Mh;ce.setAnimationLoop(kt),this.setAnimationLoop=function(ct){Nt=ct},this.dispose=function(){}}},x0=new Le,Ph=new ne;Ph.set(-1,0,0,0,1,0,0,0,1);function v0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,vl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,C,L,I){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),g(m,d),d.isMeshPhysicalMaterial&&x(m,d,I)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),S(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,C,L):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===en&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===en&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let C=t.get(d),L=C.envMap,I=C.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(x0.makeRotationFromEuler(I)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ph),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,C,L){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*C,m.scale.value=L*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function g(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function x(m,d,C){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function S(m,d){let C=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y0(i,t,e,n){let s={},r={};function a(C,L){let I=L.program;n.uniformBlockBinding(C,I,s[C.id])}function o(C,L){let I=s[C.id];I===void 0&&(v(C),I=l(C),s[C.id]=I,C.addEventListener("dispose",m));let P=L.program;n.updateUBOMapping(C,P);let T=t.render.frame;r[C.id]!==T&&(c(C),r[C.id]=T)}function l(C){let L=i.createBuffer(),I=C.__size,P=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(C){let L=s[C.id],I=C.uniforms,P=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let T=0,h=I.length;T<h;T++){let A=I[T];if(Array.isArray(A))for(let V=0,D=A.length;V<D;V++)u(A[V],T,V,P);else u(A,T,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(C,L,I,P){if(g(C,L,I,P)===!0){let T=C.__offset,h=C.value;if(Array.isArray(h)){let A=0;for(let V=0;V<h.length;V++){let D=h[V],H=S(D,!0);f(D,C.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else f(h,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,C.__data)}}function f(C,L,I){typeof C=="number"||typeof C=="boolean"?L[I]=C:C.isMatrix3?(L[I]=C.elements[0],L[I+1]=C.elements[1],L[I+2]=C.elements[2],L[I+3]=0,L[I+4]=C.elements[3],L[I+5]=C.elements[4],L[I+6]=C.elements[5],L[I+7]=0,L[I+8]=C.elements[6],L[I+9]=C.elements[7],L[I+10]=C.elements[8],L[I+11]=0):ArrayBuffer.isView(C)?L.set(C.subarray(0,L.length-I),I):C.toArray(L,I)}function g(C,L,I,P){let T=C.value,h=L+"_"+I;if(Array.isArray(T)){P[h]===void 0&&(P[h]=[]);let A=P[h],V=!1;for(let D=0;D<T.length;D++)x(T[D],A,D)===!0&&(V=!0);return V}return x(T,P,h)}function x(C,L,I){if(L[I]===void 0)return typeof C=="number"||typeof C=="boolean"?L[I]=C:ArrayBuffer.isView(C)?L[I]=C.slice():L[I]=C.clone(),!0;{let P=L[I];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return L[I]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(P.equals(C)===!1)return P.copy(C),!0}}return!1}function v(C){let L=C.uniforms,I=0,P=16;for(let h=0,A=L.length;h<A;h++){let V=Array.isArray(L[h])?L[h]:[L[h]];for(let D=0,H=V.length;D<H;D++){let X=V[D],G=Array.isArray(X.value)?X.value:[X.value],Z=Array.isArray(L[h])||Array.isArray(X.value),tt=I;for(let et=0,dt=G.length;et<dt;et++){let st=G[et],ut=S(st,Z),Nt=I%P,kt=Nt%ut.boundary,ce=Nt+kt;I+=kt,ce!==0&&P-ce<ut.storage&&(I+=P-ce),et===0&&(tt=I),I+=ut.storage}let ot=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ot((I-tt)/Float32Array.BYTES_PER_ELEMENT),X.__offset=tt}}let T=I%P;return T>0&&(I+=P-T),C.__size=I,C.__cache={},this}function S(C,L){let I={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(I.boundary=4,I.storage=4):C.isVector2?(I.boundary=8,I.storage=8):C.isVector3||C.isColor?(I.boundary=16,I.storage=12):C.isVector4?(I.boundary=16,I.storage=16):C.isMatrix3?(I.boundary=16,I.storage=48):C.isMatrix4?(I.boundary=16,I.storage=64):C.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(I.boundary=16,I.storage=C.byteLength):te("WebGLRenderer: Unsupported uniform value type.",C),L===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function m(C){let L=C.target;L.removeEventListener("dispose",m),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function d(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:a,update:o,dispose:d}}var M0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function S0(){return Hn===null&&(Hn=new Zr(M0,16,16,yi,Pn),Hn.name="DFG_LUT",Hn.minFilter=Qe,Hn.magFilter=Qe,Hn.wrapS=Un,Hn.wrapT=Un,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var io=class{constructor(t={}){let{canvas:e=qc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:g=!1,outputBufferType:x=fn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let S=x,m=new Set([xa,_a,ga]),d=new Set([fn,In,us,Ni,pa,ma]),C=new Uint32Array(4),L=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,h=[],A=[],V=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,H=!1,X=null,G=null,Z=null,tt=null;this._outputColorSpace=Je;let ot=0,et=0,dt=null,st=-1,ut=null,Nt=new Ce,kt=new Ce,ce=null,ct=new fe(0),St=0,Bt=e.width,Zt=e.height,Ct=1,Jt=null,Pe=null,Xt=new Ce(0,0,Bt,Zt),ve=new Ce(0,0,Bt,Zt),_e=!1,he=new di,Ee=new Jr,ye=!1,Oe=!1,Se=new Le,He=new K,Ue=new Ce,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return dt===null?Ct:1}let W=n;function on(p,w){return e.getContext(p,w)}let be,re,Et,Re,qt,ee,E,y,J,pt,lt,xt,bt,nt,at,Tt,zt,F,it,gt,yt,It,Pt;try{let p={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),W===null){let w="webgl2";if(W=on(w,p),W===null)throw on(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(p){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),Qt("WebGLRenderer: "+p.message),p}function $t(){be=new Dp(W),be.init(),yt=new m0(W,be),re=new Sp(W,be,t,yt),Et=new d0(W,be),re.reversedDepthBuffer&&g&&Et.buffers.depth.setReversed(!0),G=W.createFramebuffer(),Z=W.createFramebuffer(),tt=W.createFramebuffer(),Re=new Fp(W),qt=new jm,ee=new p0(W,be,Et,qt,re,yt,Re),E=new Lp(D),y=new Nu(W),It=new yp(W,y),J=new Np(W,y,Re,It),pt=new Bp(W,J,y,It,Re),F=new Op(W,re,ee),at=new bp(qt),lt=new Qm(D,E,be,re,It,at),xt=new v0(D,qt),bt=new e0,nt=new o0(be),zt=new vp(D,E,Et,pt,v,l),Tt=new f0(D,pt,re),Pt=new y0(W,Re,re,Et),it=new Mp(W,be,Re),gt=new Up(W,be,Re),Re.programs=lt.programs,D.capabilities=re,D.extensions=be,D.properties=qt,D.renderLists=bt,D.shadowMap=Tt,D.state=Et,D.info=Re}S!==fn&&(V=new kp(S,e.width,e.height,o,s,r));let _t=new Dl(D,W);this.xr=_t,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let p=be.get("WEBGL_lose_context");p&&p.loseContext()},this.forceContextRestore=function(){let p=be.get("WEBGL_lose_context");p&&p.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(p){p===void 0||p===Ct||(Ct=p,this.setSize(Bt,Zt,!1))},this.getSize=function(p){return p.set(Bt,Zt)},this.setSize=function(p,w,U=!0){if(_t.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=p,Zt=w,e.width=Math.floor(p*Ct),e.height=Math.floor(w*Ct),U===!0&&(e.style.width=p+"px",e.style.height=w+"px"),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,p,w)},this.getDrawingBufferSize=function(p){return p.set(Bt*Ct,Zt*Ct).floor()},this.setDrawingBufferSize=function(p,w,U){Bt=p,Zt=w,Ct=U,e.width=Math.floor(p*U),e.height=Math.floor(w*U),V!==null&&V.setSize(e.width,e.height),this.setViewport(0,0,p,w)},this.setEffects=function(p){if(S===fn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(p){for(let w=0;w<p.length;w++)if(p[w].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(p||[])},this.getCurrentViewport=function(p){return p.copy(Nt)},this.getViewport=function(p){return p.copy(Xt)},this.setViewport=function(p,w,U,R){p.isVector4?Xt.set(p.x,p.y,p.z,p.w):Xt.set(p,w,U,R),Et.viewport(Nt.copy(Xt).multiplyScalar(an()).round())},this.getScissor=function(p){return p.copy(ve)},this.setScissor=function(p,w,U,R){p.isVector4?ve.set(p.x,p.y,p.z,p.w):ve.set(p,w,U,R),Et.scissor(kt.copy(ve).multiplyScalar(an()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(p){Et.setScissorTest(_e=p)},this.setOpaqueSort=function(p){Jt=p},this.setTransparentSort=function(p){Pe=p},this.getClearColor=function(p){return p.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(p=!0,w=!0,U=!0){let R=0;if(p){let N=!1;if(dt!==null){let q=dt.texture.format;N=m.has(q)}if(N){let q=dt.texture.type,Q=d.has(q),$=zt.getClearColor(),j=zt.getClearAlpha(),ft=$.r,mt=$.g,Rt=$.b;Q?(C[0]=ft,C[1]=mt,C[2]=Rt,C[3]=j,W.clearBufferuiv(W.COLOR,0,C)):(L[0]=ft,L[1]=mt,L[2]=Rt,L[3]=j,W.clearBufferiv(W.COLOR,0,L))}else R|=W.COLOR_BUFFER_BIT}w&&(R|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(R|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&W.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(p){p.setRenderer(this),X=p},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),V!==null&&V.dispose(),zt.dispose(),bt.dispose(),nt.dispose(),ee.dispose(),qt.dispose(),E.dispose(),pt.dispose(),J.dispose(),It.dispose(),Pt.dispose(),lt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",bi),_t.removeEventListener("sessionend",Ae),bn.stop()};function ie(p){p.preventDefault(),_l("WebGLRenderer: Context Lost."),H=!0}function Ht(){_l("WebGLRenderer: Context Restored."),H=!1;let p=Re.autoReset,w=Tt.enabled,U=Tt.autoUpdate,R=Tt.needsUpdate,N=Tt.type;$t(),Re.autoReset=p,Tt.enabled=w,Tt.autoUpdate=U,Tt.needsUpdate=R,Tt.type=N}function Lt(p){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",p.statusMessage)}function jt(p){let w=p.target;w.removeEventListener("dispose",jt),Ne(w)}function Ne(p){dn(p),qt.remove(p)}function dn(p){let w=qt.get(p).programs;w!==void 0&&(w.forEach(function(U){lt.releaseProgram(U)}),(p.isShaderMaterial||p.isNodeMaterial)&&lt.releaseShaderCache(p))}this.renderBufferDirect=function(p,w,U,R,N,q){w===null&&(w=Te);let Q=N.isMesh&&N.matrixWorld.determinantAffine()<0,$=z(p,w,U,R,N);Et.setMaterial(R,Q);let j=U.index,ft=1;if(R.wireframe===!0){if(j=J.getWireframeAttribute(U),j===void 0)return;ft=2}let mt=U.drawRange,Rt=U.attributes.position,vt=mt.start*ft,ht=(mt.start+mt.count)*ft;q!==null&&(vt=Math.max(vt,q.start*ft),ht=Math.min(ht,(q.start+q.count)*ft)),j!==null?(vt=Math.max(vt,0),ht=Math.min(ht,j.count)):Rt!=null&&(vt=Math.max(vt,0),ht=Math.min(ht,Rt.count));let Mt=ht-vt;if(Mt<0||Mt===1/0)return;It.setup(N,R,$,U,j);let Dt,Ot=it;if(j!==null&&(Dt=y.get(j),Ot=gt,Ot.setIndex(Dt)),N.isMesh)R.wireframe===!0?(Et.setLineWidth(R.wireframeLinewidth*an()),Ot.setMode(W.LINES)):Ot.setMode(W.TRIANGLES);else if(N.isLine){let Gt=R.linewidth;Gt===void 0&&(Gt=1),Et.setLineWidth(Gt*an()),N.isLineSegments?Ot.setMode(W.LINES):N.isLineLoop?Ot.setMode(W.LINE_LOOP):Ot.setMode(W.LINE_STRIP)}else N.isPoints?Ot.setMode(W.POINTS):N.isSprite&&Ot.setMode(W.TRIANGLES);if(N.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Ot.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Gt=N._multiDrawStarts,At=N._multiDrawCounts,Yt=N._multiDrawCount,wt=j?y.get(j).bytesPerElement:1,se=qt.get(R).currentProgram.getUniforms();for(let oe=0;oe<Yt;oe++)se.setValue(W,"_gl_DrawID",oe),Ot.render(Gt[oe]/wt,At[oe])}else if(N.isInstancedMesh)Ot.renderInstances(vt,Mt,N.count);else if(U.isInstancedBufferGeometry){let Gt=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,At=Math.min(U.instanceCount,Gt);Ot.renderInstances(vt,Mt,At)}else Ot.render(vt,Mt)};function ms(p,w,U,R){X!==null&&p.isNodeMaterial&&X.setObject(R,p),ye===!0&&at.setState(p,U,!1),p.transparent===!0&&p.side===Mn&&p.forceSinglePass===!1?(p.side=en,p.needsUpdate=!0,M(p,w,R),p.side=xi,p.needsUpdate=!0,M(p,w,R),p.side=Mn):M(p,w,R)}this.compile=function(p,w,U=null){U===null&&(U=p),X!==null&&X.renderStart(p,w,U),T=nt.get(U),T.init(w),A.push(T),U.traverseVisible(function(N){N.isLight&&N.layers.test(w.layers)&&(T.pushLight(N),N.castShadow&&T.pushShadow(N))}),p!==U&&p.traverseVisible(function(N){N.isLight&&N.layers.test(w.layers)&&(T.pushLight(N),N.castShadow&&T.pushShadow(N))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Oe=this.localClippingEnabled,ye=at.init(this.clippingPlanes,Oe),ye===!0&&at.setGlobalState(this.clippingPlanes,w),X!==null&&Tt.render(T.state.shadowsArray,U,w);let R=new Set;return p.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let q=N.material;if(q)if(Array.isArray(q))for(let Q=0;Q<q.length;Q++){let $=q[Q];ms($,U,w,N),R.add($)}else ms(q,U,w,N),R.add(q)}),T=A.pop(),X!==null&&X.renderEnd(),R},this.compileAsync=function(p,w,U=null){let R=this.compile(p,w,U);return new Promise(N=>{function q(){if(R.forEach(function(Q){let j=qt.get(Q).currentProgram;(j===void 0||j.isReady())&&R.delete(Q)}),R.size===0){N(p);return}setTimeout(q,10)}be.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let Fi=null;function ir(p){Fi&&Fi(p)}function bi(){bn.stop()}function Ae(){bn.start()}let bn=new Mh;bn.setAnimationLoop(ir),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(p){Fi=p,_t.setAnimationLoop(p),p===null?bn.stop():bn.start()},_t.addEventListener("sessionstart",bi),_t.addEventListener("sessionend",Ae),this.render=function(p,w){if(w!==void 0&&w.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(p,w);let U=_t.enabled===!0&&_t.isPresenting===!0,R=V!==null&&(dt===null||U)&&V.begin(D,dt);if(p.matrixWorldAutoUpdate===!0&&p.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(w),w=_t.getCamera()),p.isScene===!0&&p.onBeforeRender(D,p,w,dt),T=nt.get(p,A.length),T.init(w),T.state.textureUnits=ee.getTextureUnits(),A.push(T),Se.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?Ee.setFromArrayCamera(w):he.setFromProjectionMatrix(Se,yn,w.reversedDepth),Oe=this.localClippingEnabled,ye=at.init(this.clippingPlanes,Oe),P=bt.get(p,h.length),P.init(),h.push(P),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let Q=D.xr.getDepthSensingMesh();Q!==null&&ln(Q,w,-1/0,D.sortObjects)}ln(p,w,0,D.sortObjects),P.finish(),X!==null&&X.updateLights(T.state.lightsArray),D.sortObjects===!0&&P.sort(Jt,Pe),rn=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,rn&&zt.addToRenderList(P,p),this.info.autoReset===!0&&this.info.reset(),ye===!0&&at.beginShadows();let N=T.state.shadowsArray;if(Tt.render(N,p,w),ye===!0&&at.endShadows(),(R&&V.hasRenderPass())===!1){let Q=P.opaque,$=P.transmissive;if(T.setupLights(),w.isArrayCamera){let j=w.cameras;if($.length>0)for(let ft=0,mt=j.length;ft<mt;ft++){let Rt=j[ft];sr(Q,$,p,Rt)}rn&&zt.render(p);for(let ft=0,mt=j.length;ft<mt;ft++){let Rt=j[ft];Xn(P,p,Rt,Rt.viewport)}}else $.length>0&&sr(Q,$,p,w),rn&&zt.render(p),Xn(P,p,w)}dt!==null&&et===0&&(ee.updateMultisampleRenderTarget(dt),ee.updateRenderTargetMipmap(dt)),R&&V.end(D),p.isScene===!0&&p.onAfterRender(D,p,w),It.resetDefaultState(),st=-1,ut=null,A.pop(),A.length>0?(T=A[A.length-1],ee.setTextureUnits(T.state.textureUnits),ye===!0&&at.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,h.pop(),h.length>0?P=h[h.length-1]:P=null,X!==null&&X.renderEnd()};function ln(p,w,U,R){if(p.visible===!1)return;if(p.layers.test(w.layers)){if(p.isGroup)U=p.renderOrder;else if(p.isLOD)p.autoUpdate===!0&&p.update(w);else if(p.isLight)T.pushLight(p),p.castShadow&&T.pushShadow(p);else if(p.isSprite){let Q=w.isArrayCamera?Ee:he;if(!p.frustumCulled||p.intersectsFrustum(Q)){R&&Ue.setFromMatrixPosition(p.matrixWorld).applyMatrix4(Se);let $=pt.update(p),j=p.material;j.visible&&P.push(p,$,j,U,Ue.z,null,w)}}else if(p.isMesh||p.isLine||p.isPoints){let Q=w.isArrayCamera?Ee:he;if(!p.frustumCulled||p.intersectsFrustum(Q)){let $=pt.update(p),j=p.material;if(R&&(p.boundingSphere!==void 0?(p.boundingSphere===null&&p.computeBoundingSphere(),Ue.copy(p.boundingSphere.center)):($.boundingSphere===null&&$.computeBoundingSphere(),Ue.copy($.boundingSphere.center)),Ue.applyMatrix4(p.matrixWorld).applyMatrix4(Se)),Array.isArray(j)){let ft=$.groups;for(let mt=0,Rt=ft.length;mt<Rt;mt++){let vt=ft[mt],ht=j[vt.materialIndex];ht&&ht.visible&&P.push(p,$,ht,U,Ue.z,vt,w)}}else j.visible&&P.push(p,$,j,U,Ue.z,null,w)}}}let q=p.children;for(let Q=0,$=q.length;Q<$;Q++)ln(q[Q],w,U,R)}function Xn(p,w,U,R){let{opaque:N,transmissive:q,transparent:Q}=p;T.setupLightsView(U),ye===!0&&at.setGlobalState(D.clippingPlanes,U),R&&Et.viewport(Nt.copy(R)),N.length>0&&Oi(N,w,U),q.length>0&&Oi(q,w,U),Q.length>0&&Oi(Q,w,U),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function sr(p,w,U,R){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[R.id]===void 0){let vt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[R.id]=new gn(1,1,{generateMipmaps:!0,type:vt?Pn:fn,minFilter:Di,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let q=T.state.transmissionRenderTarget[R.id],Q=R.viewport||Nt;q.setSize(Q.z*D.transmissionResolutionScale,Q.w*D.transmissionResolutionScale);let $=D.getRenderTarget(),j=D.getActiveCubeFace(),ft=D.getActiveMipmapLevel();D.setRenderTarget(q),D.getClearColor(ct),St=D.getClearAlpha(),St<1&&D.setClearColor(16777215,.5),D.clear(),rn&&zt.render(U);let mt=D.toneMapping;D.toneMapping=Vn;let Rt=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),T.setupLightsView(R),ye===!0&&at.setGlobalState(D.clippingPlanes,R),Oi(p,U,R),ee.updateMultisampleRenderTarget(q),ee.updateRenderTargetMipmap(q),be.has("WEBGL_multisampled_render_to_texture")===!1){let vt=!1;for(let ht=0,Mt=w.length;ht<Mt;ht++){let Dt=w[ht],{object:Ot,geometry:Gt,material:At,group:Yt}=Dt;if(At.side===Mn&&Ot.layers.test(R.layers)){let wt=At.side;At.side=en,At.needsUpdate=!0,ho(Ot,U,R,Gt,At,Yt),At.side=wt,At.needsUpdate=!0,vt=!0}}vt===!0&&(ee.updateMultisampleRenderTarget(q),ee.updateRenderTargetMipmap(q))}D.setRenderTarget($,j,ft),D.setClearColor(ct,St),Rt!==void 0&&(R.viewport=Rt),D.toneMapping=mt}function Oi(p,w,U){let R=w.isScene===!0?w.overrideMaterial:null;for(let N=0,q=p.length;N<q;N++){let Q=p[N],{object:$,geometry:j,group:ft}=Q,mt=Q.material;mt.allowOverride===!0&&R!==null&&(mt=R),$.layers.test(U.layers)&&ho($,w,U,j,mt,ft)}}function ho(p,w,U,R,N,q){X!==null&&N.isNodeMaterial&&X.setObject(p,N),p.onBeforeRender(D,w,U,R,N,q),p.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,p.matrixWorld),p.normalMatrix.getNormalMatrix(p.modelViewMatrix),N.onBeforeRender(D,w,U,R,p,q),N.transparent===!0&&N.side===Mn&&N.forceSinglePass===!1?(N.side=en,N.needsUpdate=!0,D.renderBufferDirect(U,w,R,N,p,q),N.side=xi,N.needsUpdate=!0,D.renderBufferDirect(U,w,R,N,p,q),N.side=Mn):D.renderBufferDirect(U,w,R,N,p,q),p.onAfterRender(D,w,U,R,N,q)}function _(p){let w=0;for(let U of p)U.texture!==null&&w++;return w}function M(p,w,U){w.isScene!==!0&&(w=Te);let R=qt.get(p),N=T.state.lights,q=T.state.shadowsArray,Q=N.state.version,$=lt.getParameters(p,N.state,q,w,U,T.state.lightProbeGridArray),j=lt.getProgramCacheKey($),ft=R.programs;R.environment=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,R.fog=w.fog;let mt=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap;R.envMap=E.get(p.envMap||R.environment,mt),R.envMapRotation=R.environment!==null&&p.envMap===null?w.environmentRotation:p.envMapRotation,ft===void 0&&(p.addEventListener("dispose",jt),ft=new Map,R.programs=ft,R.programVariants=new Map);let Rt=ft.get(j);if(Rt!==void 0){if(R.currentProgram===Rt&&R.lightsStateVersion===Q)return O(p,$),Rt}else $.uniforms=lt.getUniforms(p),X!==null&&p.isNodeMaterial&&X.build(p,U,$),p.onBeforeCompile($,D),Rt=lt.acquireProgram($,j),ft.set(j,Rt),R.uniforms=$.uniforms;let vt=R.uniforms;return(!p.isShaderMaterial&&!p.isRawShaderMaterial||p.clipping===!0)&&(vt.clippingPlanes=at.uniform),O(p,$),R.needsLights=Y(p),R.lightsStateVersion=Q,R.needsLights&&(vt.ambientLightColor.value=N.state.ambient,vt.sunLights.value=N.state.sun,vt.sunLightShadows.value=N.state.sunShadow,vt.directionalLights.value=N.state.directional,vt.directionalLightShadows.value=N.state.directionalShadow,vt.spotLights.value=N.state.spot,vt.spotLightShadows.value=N.state.spotShadow,vt.rectAreaLights.value=N.state.rectArea,vt.ltc_1.value=N.state.rectAreaLTC1,vt.ltc_2.value=N.state.rectAreaLTC2,vt.pointLights.value=N.state.point,vt.pointLightShadows.value=N.state.pointShadow,vt.hemisphereLights.value=N.state.hemi,vt.sunShadowMatrix.value=N.state.sunShadowMatrix,vt.sunShadowCascade.value=N.state.sunShadowCascade,vt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,vt.spotLightMatrix.value=N.state.spotLightMatrix,vt.spotLightMap.value=N.state.spotLightMap,vt.pointShadowMatrix.value=N.state.pointShadowMatrix),R.numLightProbeGrids=_(T.state.lightProbeGridArray),R.currentProgram=Rt,R.uniformsList=null,Rt}function b(p,w,U,R,N){let q=qt.get(p),Q=q.currentProgram.id+","+R+","+N,$=q.programVariants.get(Q);return $===void 0?($=M(p,w,U),q.programVariants.set(Q,$)):(q.currentProgram=$,q.uniformsList=null,q.outputColorSpace=R,q.toneMapping=N),$}function B(p){if(p.uniformsList===null){let w=p.currentProgram.getUniforms();p.uniformsList=fs.seqWithValue(w.seq,p.uniforms)}return p.uniformsList}function O(p,w){let U=qt.get(p);U.outputColorSpace=w.outputColorSpace,U.batching=w.batching,U.batchingColor=w.batchingColor,U.instancing=w.instancing,U.instancingColor=w.instancingColor,U.instancingMorph=w.instancingMorph,U.skinning=w.skinning,U.morphTargets=w.morphTargets,U.morphNormals=w.morphNormals,U.morphColors=w.morphColors,U.morphTargetsCount=w.morphTargetsCount,U.numClippingPlanes=w.numClippingPlanes,U.numIntersection=w.numClipIntersection,U.vertexAlphas=w.vertexAlphas,U.vertexTangents=w.vertexTangents,U.toneMapping=w.toneMapping}function z(p,w,U,R,N){w.isScene!==!0&&(w=Te),ee.resetTextureUnits();let q=w.fog,Q=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?w.environment:null,$=dt===null?D.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:me.workingColorSpace,j=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,ft=E.get(R.envMap||Q,j),mt=R.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Rt=!!U.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),vt=!!U.morphAttributes.position,ht=!!U.morphAttributes.normal,Mt=!!U.morphAttributes.color,Dt=Vn;R.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Dt=D.toneMapping);let Ot=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Gt=Ot!==void 0?Ot.length:0,At=qt.get(R),Yt=T.state.lights;if(ye===!0&&(Oe===!0||p!==ut)){let Wt=p===ut&&R.id===st;at.setState(R,p,Wt)}let wt=!1,se=!1;R.version===At.__version?At.needsLights&&At.lightsStateVersion!==Yt.state.version||N.isBatchedMesh&&At.batching===!1||!N.isBatchedMesh&&At.batching===!0||N.isBatchedMesh&&At.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&At.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&At.instancing===!1||!N.isInstancedMesh&&At.instancing===!0||N.isSkinnedMesh&&At.skinning===!1||!N.isSkinnedMesh&&At.skinning===!0||N.isInstancedMesh&&At.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&At.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&At.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&At.instancingMorph===!1&&N.morphTexture!==null||At.envMap!==ft||R.fog===!0&&At.fog!==q||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==at.numPlanes||At.numIntersection!==at.numIntersection)||At.vertexAlphas!==mt||At.vertexTangents!==Rt||At.morphTargets!==vt||At.morphNormals!==ht||At.morphColors!==Mt||At.morphTargetsCount!==Gt||At.numLightProbeGrids!==_(T.state.lightProbeGridArray)?wt=!0:(At.outputColorSpace!==$||At.toneMapping!==Dt)&&(se=!0):(wt=!0,At.__version=R.version);let oe=At.currentProgram;(wt===!0||se===!0)&&(oe=se===!0?b(R,w,N,$,Dt):M(R,w,N),X&&R.isNodeMaterial&&X.onUpdateProgram(R,oe,At));let xe=!1,Vt=!1,ae=!1,Ut=oe.getUniforms(),pe=At.uniforms;if(Et.useProgram(oe.program)&&(xe=!0,Vt=!0,ae=!0),R.id!==st&&(st=R.id,Vt=!0),xe||ut!==p){Et.buffers.depth.getReversed()&&p.reversedDepth!==!0&&(p._reversedDepth=!0,p.updateProjectionMatrix()),Ut.setValue(W,"projectionMatrix",p.projectionMatrix),Ut.setValue(W,"viewMatrix",p.matrixWorldInverse);let Kt=Ut.map.cameraPosition;Kt!==void 0&&Kt.setValue(W,He.setFromMatrixPosition(p.matrixWorld)),re.logarithmicDepthBuffer&&Ut.setValue(W,"logDepthBufFC",2/(Math.log(p.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Ut.setValue(W,"isOrthographic",p.isOrthographicCamera===!0),ut!==p&&(ut=p,Vt=!0,ae=!0)}if(At.needsLights&&(Yt.state.sunShadowMap.length>0&&Ut.setValue(W,"sunShadowMap",Yt.state.sunShadowMap,ee),Yt.state.directionalShadowMap.length>0&&Ut.setValue(W,"directionalShadowMap",Yt.state.directionalShadowMap,ee),Yt.state.spotShadowMap.length>0&&Ut.setValue(W,"spotShadowMap",Yt.state.spotShadowMap,ee),Yt.state.pointShadowMap.length>0&&Ut.setValue(W,"pointShadowMap",Yt.state.pointShadowMap,ee)),N.isSkinnedMesh){Ut.setOptional(W,N,"bindMatrix"),Ut.setOptional(W,N,"bindMatrixInverse");let Wt=N.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Ut.setValue(W,"boneTexture",Wt.boneTexture,ee))}N.isBatchedMesh&&(Ut.setOptional(W,N,"batchingTexture"),Ut.setValue(W,"batchingTexture",N._matricesTexture,ee),Ut.setOptional(W,N,"batchingIdTexture"),Ut.setValue(W,"batchingIdTexture",N._indirectTexture,ee),Ut.setOptional(W,N,"batchingColorTexture"),N._colorsTexture!==null&&Ut.setValue(W,"batchingColorTexture",N._colorsTexture,ee));let de=U.morphAttributes;if((de.position!==void 0||de.normal!==void 0||de.color!==void 0)&&F.update(N,U,oe),(Vt||At.receiveShadow!==N.receiveShadow)&&(At.receiveShadow=N.receiveShadow,Ut.setValue(W,"receiveShadow",N.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&w.environment!==null&&(pe.envMapIntensity.value=w.environmentIntensity),pe.dfgLUT!==void 0&&(pe.dfgLUT.value=S0()),Vt){if(Ut.setValue(W,"toneMappingExposure",D.toneMappingExposure),At.needsLights&&k(pe,ae),q&&R.fog===!0&&xt.refreshFogUniforms(pe,q),xt.refreshMaterialUniforms(pe,R,Ct,Zt,T.state.transmissionRenderTarget[p.id]),At.needsLights&&At.numLightProbeGrids>0){let Wt=I,Kt=0;for(let Me of T.state.lightProbeGridArray)Me.texture!==null&&(Wt.textures[Kt]=Me.texture,Wt.min[Kt]=Me.boundingBox.min,Wt.max[Kt]=Me.boundingBox.max,Wt.resolution[Kt]=Me.resolution,Wt.intensity[Kt]=Me.intensity,Kt++);for(let Me in Wt)Wt[Me].length=Kt;pe.probesSH.value=Wt.textures,pe.probesMin.value=Wt.min,pe.probesMax.value=Wt.max,pe.probesResolution.value=Wt.resolution,pe.probesIntensity.value=Wt.intensity}fs.upload(W,B(At),pe,ee)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(fs.upload(W,B(At),pe,ee),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Ut.setValue(W,"center",N.center),Ut.setValue(W,"modelViewMatrix",N.modelViewMatrix),Ut.setValue(W,"normalMatrix",N.normalMatrix),Ut.setValue(W,"modelMatrix",N.matrixWorld),R.uniformsGroups!==void 0){let Wt=R.uniformsGroups;for(let Kt=0,Me=Wt.length;Kt<Me;Kt++){let Fe=Wt[Kt];Pt.update(Fe,oe),Pt.bind(Fe,oe)}}return oe}function k(p,w){p.ambientLightColor.needsUpdate=w,p.sunLights.needsUpdate=w,p.sunLightShadows.needsUpdate=w,p.directionalLights.needsUpdate=w,p.directionalLightShadows.needsUpdate=w,p.pointLights.needsUpdate=w,p.pointLightShadows.needsUpdate=w,p.spotLights.needsUpdate=w,p.spotLightShadows.needsUpdate=w,p.rectAreaLights.needsUpdate=w,p.hemisphereLights.needsUpdate=w}function Y(p){return p.isMeshLambertMaterial||p.isMeshToonMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isShadowMaterial||p.isShaderMaterial&&p.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(p,w,U){let R=qt.get(p);R.__autoAllocateDepthBuffer=p.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),qt.get(p.texture).__webglTexture=w,qt.get(p.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:U,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(p,w){let U=qt.get(p);U.__webglFramebuffer=w,U.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(p,w=0,U=0){dt=p,ot=w,et=U;let R=null,N=!1,q=!1;if(p){let $=qt.get(p);if($.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(W.FRAMEBUFFER,$.__webglFramebuffer),Nt.copy(p.viewport),kt.copy(p.scissor),ce=p.scissorTest,Et.viewport(Nt),Et.scissor(kt),Et.setScissorTest(ce),st=-1;return}else if($.__webglFramebuffer===void 0)ee.setupRenderTarget(p);else if($.__hasExternalTextures)ee.rebindTextures(p,qt.get(p.texture).__webglTexture,qt.get(p.depthTexture).__webglTexture);else if(p.depthBuffer){let mt=p.depthTexture;if($.__boundDepthTexture!==mt){if(mt!==null&&qt.has(mt)&&(p.width!==mt.image.width||p.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(p)}}let j=p.texture;(j.isData3DTexture||j.isDataArrayTexture||j.isCompressedArrayTexture)&&(q=!0);let ft=qt.get(p).__webglFramebuffer;p.isWebGLCubeRenderTarget?(Array.isArray(ft[w])?R=ft[w][U]:R=ft[w],N=!0):p.samples>0&&ee.useMultisampledRTT(p)===!1?R=qt.get(p).__webglMultisampledFramebuffer:Array.isArray(ft)?R=ft[U]:R=ft,Nt.copy(p.viewport),kt.copy(p.scissor),ce=p.scissorTest}else Nt.copy(Xt).multiplyScalar(Ct).round(),kt.copy(ve).multiplyScalar(Ct).round(),ce=_e;if(U!==0&&(R=G),Et.bindFramebuffer(W.FRAMEBUFFER,R)&&Et.drawBuffers(p,R),Et.viewport(Nt),Et.scissor(kt),Et.setScissorTest(ce),N){let $=qt.get(p.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+w,$.__webglTexture,U)}else if(q){let $=w;for(let j=0;j<p.textures.length;j++){let ft=qt.get(p.textures[j]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+j,ft.__webglTexture,U,$)}}else if(p!==null&&U!==0){let $=qt.get(p.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,$.__webglTexture,U)}st=-1};function rt(p){let w=qt.get(p);return(w.__readFormat!==p.format||w.__readType!==p.type)&&(w.__readFormat=p.format,w.__readType=p.type,w.__formatReadable=re.textureFormatReadable(p.format),w.__typeReadable=re.textureTypeReadable(p.type)),w}this.readRenderTargetPixels=function(p,w,U,R,N,q,Q,$=0){if(!(p&&p.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let j=qt.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&Q!==void 0&&(j=j[Q]),Array.isArray(j)&&(j=j[0]),j){let ft=Et.getBoundFramebuffer(W.READ_FRAMEBUFFER);Et.bindFramebuffer(W.READ_FRAMEBUFFER,j);try{let mt=p.textures[$],Rt=mt.format,vt=mt.type;p.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+$);let ht=rt(mt);if(ht.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=p.width-R&&U>=0&&U<=p.height-N&&W.readPixels(w,U,R,N,yt.convert(Rt),yt.convert(vt),q)}finally{Et.bindFramebuffer(W.READ_FRAMEBUFFER,ft)}}},this.readRenderTargetPixelsAsync=async function(p,w,U,R,N,q,Q,$=0){if(!(p&&p.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let j=qt.get(p).__webglFramebuffer;if(p.isWebGLCubeRenderTarget&&Q!==void 0&&(j=j[Q]),Array.isArray(j)&&(j=j[0]),j)if(w>=0&&w<=p.width-R&&U>=0&&U<=p.height-N){let ft=Et.getBoundFramebuffer(W.READ_FRAMEBUFFER);Et.bindFramebuffer(W.READ_FRAMEBUFFER,j);let mt=p.textures[$],Rt=mt.format,vt=mt.type;p.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+$);let ht=rt(mt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Mt),W.bufferData(W.PIXEL_PACK_BUFFER,q.byteLength,W.STREAM_READ),W.readPixels(w,U,R,N,yt.convert(Rt),yt.convert(vt),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Et.bindFramebuffer(W.READ_FRAMEBUFFER,ft);let Dt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Zc(W,Dt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Mt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,q),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Mt),W.deleteSync(Dt),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(p,w=null,U=0){let R=Math.pow(2,-U),N=Math.floor(p.image.width*R),q=Math.floor(p.image.height*R),Q=w!==null?w.x:0,$=w!==null?w.y:0;ee.setTexture2D(p,0),Et.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,U,0,0,Q,$,N,q),Et.unbindTexture()},this.copyTextureToTexture=function(p,w,U=null,R=null,N=0,q=0){let Q,$,j,ft,mt,Rt,vt,ht,Mt,Dt=p.isCompressedTexture?p.mipmaps[q]:p.image;if(U!==null)Q=U.max.x-U.min.x,$=U.max.y-U.min.y,j=U.isBox3?U.max.z-U.min.z:1,ft=U.min.x,mt=U.min.y,Rt=U.isBox3?U.min.z:0;else{let Ut=Math.pow(2,-N);Q=Math.floor(p.width*Ut),$=Math.floor(p.height*Ut),p.isDataArrayTexture?j=Dt.depth:p.isData3DTexture?j=Math.floor(Dt.depth*Ut):j=1,ft=0,mt=0,Rt=0}R!==null?(vt=R.x,ht=R.y,Mt=R.z):(vt=0,ht=0,Mt=0);let Ot=yt.convert(w.format),Gt=yt.convert(w.type),At;w.isData3DTexture?(ee.setTexture3D(w,0),At=W.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(ee.setTexture2DArray(w,0),At=W.TEXTURE_2D_ARRAY):(ee.setTexture2D(w,0),At=W.TEXTURE_2D),Et.activeTexture(W.TEXTURE0),Et.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,w.flipY),Et.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),Et.pixelStorei(W.UNPACK_ALIGNMENT,w.unpackAlignment);let Yt=Et.getParameter(W.UNPACK_ROW_LENGTH),wt=Et.getParameter(W.UNPACK_IMAGE_HEIGHT),se=Et.getParameter(W.UNPACK_SKIP_PIXELS),oe=Et.getParameter(W.UNPACK_SKIP_ROWS),xe=Et.getParameter(W.UNPACK_SKIP_IMAGES);Et.pixelStorei(W.UNPACK_ROW_LENGTH,Dt.width),Et.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Dt.height),Et.pixelStorei(W.UNPACK_SKIP_PIXELS,ft),Et.pixelStorei(W.UNPACK_SKIP_ROWS,mt),Et.pixelStorei(W.UNPACK_SKIP_IMAGES,Rt);let Vt=p.isDataArrayTexture||p.isData3DTexture,ae=w.isDataArrayTexture||w.isData3DTexture;if(p.isDepthTexture){let Ut=qt.get(p),pe=qt.get(w),de=qt.get(Ut.__renderTarget),Wt=qt.get(pe.__renderTarget);Et.bindFramebuffer(W.READ_FRAMEBUFFER,de.__webglFramebuffer),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Kt=0;Kt<j;Kt++)Vt&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.get(p).__webglTexture,N,Rt+Kt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,q,Mt+Kt)),W.blitFramebuffer(ft,mt,ft+Q,mt+$,vt,ht,vt+Q,ht+$,W.DEPTH_BUFFER_BIT,W.NEAREST);Et.bindFramebuffer(W.READ_FRAMEBUFFER,null),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(N!==0||p.isRenderTargetTexture||qt.has(p)){let Ut=qt.get(p),pe=qt.get(w);Et.bindFramebuffer(W.READ_FRAMEBUFFER,Z),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,tt);for(let de=0;de<j;de++)Vt?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ut.__webglTexture,N,Rt+de):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ut.__webglTexture,N),ae?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,pe.__webglTexture,q,Mt+de):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,pe.__webglTexture,q),N!==0?W.blitFramebuffer(ft,mt,ft+Q,mt+$,vt,ht,vt+Q,ht+$,W.COLOR_BUFFER_BIT,W.NEAREST):ae?W.copyTexSubImage3D(At,q,vt,ht,Mt+de,ft,mt,Q,$):W.copyTexSubImage2D(At,q,vt,ht,ft,mt,Q,$);Et.bindFramebuffer(W.READ_FRAMEBUFFER,null),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else ae?p.isDataTexture||p.isData3DTexture?W.texSubImage3D(At,q,vt,ht,Mt,Q,$,j,Ot,Gt,Dt.data):w.isCompressedArrayTexture?W.compressedTexSubImage3D(At,q,vt,ht,Mt,Dt.width,Dt.height,j,Ot,Dt.data):W.texSubImage3D(At,q,vt,ht,Mt,Q,$,j,Ot,Gt,Dt):p.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,q,vt,ht,Q,$,Ot,Gt,Dt.data):p.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,q,vt,ht,Dt.width,Dt.height,Ot,Dt.data):W.texSubImage2D(W.TEXTURE_2D,q,vt,ht,Q,$,Ot,Gt,Dt);Et.pixelStorei(W.UNPACK_ROW_LENGTH,Yt),Et.pixelStorei(W.UNPACK_IMAGE_HEIGHT,wt),Et.pixelStorei(W.UNPACK_SKIP_PIXELS,se),Et.pixelStorei(W.UNPACK_SKIP_ROWS,oe),Et.pixelStorei(W.UNPACK_SKIP_IMAGES,xe),q===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&W.generateMipmap(At),Et.unbindTexture()},this.initRenderTarget=function(p){qt.get(p).__webglFramebuffer===void 0&&ee.setupRenderTarget(p)},this.initTexture=function(p){p.isCubeTexture?ee.setTextureCube(p,0):p.isData3DTexture?ee.setTexture3D(p,0):p.isDataArrayTexture||p.isCompressedArrayTexture?ee.setTexture2DArray(p,0):ee.setTexture2D(p,0),Et.unbindTexture()},this.resetState=function(){ot=0,et=0,dt=null,Et.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var co=qh(Dh()),Fh={F:[.35,.78,3.05],r:[.35,.78,3.05],b:[.35,.98,3.05],M:[.35,.92,3.35],V:[3,2.45,2.75]},b0={F:1.25,r:1.62,b:1.62,M:1.5,V:1.62},Ol=36,w0=1/3e4,Nh=.43,ao=(i,t)=>{t=Math.max(1,Math.round(t));let e=[],n=0;for(let s=-3*t;s<=3*t;s++){let r=Math.exp(-.5*(s/t)**2);e.push(r),n+=r}return i.map((s,r)=>i[0].map((a,o)=>{let l=0;for(let c=0;c<e.length;c++)l+=e[c]*i[Math.max(0,Math.min(i.length-1,r+c-3*t))][o];return l/n}))},ai,Si,We,sn,nn,ri={},lo={},Uh,Ul=0,oo=i=>new Promise((t,e)=>new Os().load(i,n=>{n.colorSpace=Je,t(n)},void 0,e));async function T0(i){let[t,e,n,s,r]=await Promise.all([fetch(i+"modelli.json?2").then(v=>v.json()),fetch(i+"modelli.bin?2").then(v=>v.arrayBuffer()),oo(i+"grafica.webp"),oo(i+"jeansF.webp"),oo(i+"jeansR.webp")]);ai=new io({antialias:!0,powerPreference:"low-power"}),ai.toneMapping=Ws,ai.toneMappingExposure=1.05,ai.shadowMap.enabled=!0,ai.shadowMap.type=ua,Si=new As,We=new $e(40,1,.05,80);for(let v of[s,r])v.wrapS=ts,v.anisotropy=4;n.anisotropy=4,Si.add(new zs("#a9c0ec","#8d7c6c",1.25)),sn=new Gs("#ffd6a0",5),sn.castShadow=!0,sn.shadow.mapSize.set(1024,1024),sn.shadow.radius=3,sn.shadow.bias=-5e-4,sn.shadow.normalBias=.004,Object.assign(sn.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.5,far:9}),Si.add(sn,sn.target);let a=v=>{let S=new Us({roughness:v.r,metalness:v.m*.75,side:Mn});return v.n==="grafica"?S.map=n:v.n==="jeansF"?S.map=s:v.n==="jeansR"?S.map=r:S.color.setRGB(...v.c),S},o=(v,S)=>{let m=new Int16Array(e,v,S*4),d=new Float32Array(S*3);for(let C=0;C<S;C++)for(let L=0;L<3;L++)d[C*3+L]=m[C*4+L]*w0;return d},l=v=>{let S=new On;S.molli=[];for(let m of t[v]){let d=new Cn,C=o(m.p,m.v),L=new Int8Array(e,m.no,m.v*4),I=m.w!==void 0;if(d.setIndex(new Ge(new Uint16Array(e,m.ix,m.i),1)),d.setAttribute("uv",new Ge(new Uint16Array(e,m.uv,m.v*2),2,!0)),I){let T=new Float32Array(m.v*3);for(let V=0;V<m.v;V++)for(let D=0;D<3;D++)T[V*3+D]=L[V*4+D]/127;let h=new Ge(new Float32Array(C),3),A=new Ge(new Float32Array(T),3);h.setUsage($a),A.setUsage($a),d.setAttribute("position",h),d.setAttribute("normal",A),S.molli.push({P:C,P2:m.p2===void 0?null:o(m.p2,m.v),N:T,W:new Uint8Array(e,m.w,m.v*4),pa:h,na:A,n:m.v})}else d.setAttribute("position",new Ge(C,3)),d.setAttribute("normal",new Ge(L,4,!0)),m.p2!==void 0&&(d.morphAttributes.position=[new Ge(o(m.p2,m.v),3)]);let P=new tn(d,a(m));P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1,S.add(P)}return Si.add(S),S};nn={};for(let v of["tav","tf","fr","re","gf","gr","presaD","presaS","appoggioD","appoggioS","av","om"])nn[v]=l(v);nn.tr=nn.tf.clone(),Si.add(nn.tr);let c=new Ns({color:"#0d0f22",opacity:.55}),u=new Ii({colorWrite:!1}),f=(v,S)=>{let m=new tn(S,c),d=new tn(S,u);return d.renderOrder=-.5,m.add(d),m.receiveShadow=!0,v.add(m),m},g=(v,S,m,d,C,L,I)=>f(v,new pi(S,m,d)).position.set(C,L,I);for(let v of"FrbMV"){let S=ri[v]=new On;Si.add(S);let m=f(S,new ni(24,14));m.rotation.x=-Math.PI/2,m.position.z=2}let x=f(ri.r,new Ds(.03,.03,2.4,16));x.rotation.z=Math.PI/2,x.position.y=.39;for(let v of[-.95,0,.95])g(ri.r,.045,.37,.045,v,.185,0);g(ri.b,1.9,.4,.8,0,.2,-.4),g(ri.M,1.84,.18,1.7,0,.09,0);{let v=co.default.Q,S=40,m=new ni(10.4,1,1,S),d=m.attributes.position;for(let C=0;C<=S;C++)for(let L=0;L<2;L++){let I=v.A*(1-C/S);d.setXYZ(C*2+L,(L-.5)*10.4,v.R*(1-Math.cos(I)),v.R*(Math.sin(v.A)-Math.sin(I)))}m.computeVertexNormals(),f(ri.V,m),g(ri.V,10.4,.04,1.5,0,1.58,-.75)}}async function A0(i,t){if(lo[i])return;let e=await oo(`${t}fondale-${i}.webp?2`),n=30,s=2*n*Math.tan(b0[i]/2),r=new tn(new ni(s,s),new Ii({map:e,toneMapped:!1,depthWrite:!1,depthTest:!1})),a=new K(...Fh[i]),o=new K(0,i==="V"?1.55:.42,0);r.renderOrder=-1,We.position.copy(a),We.lookAt(o),r.quaternion.copy(We.quaternion),r.position.copy(o).sub(a).normalize().multiplyScalar(n).add(a),Si.add(r),lo[i]=r}var Bl=new hn,Oh=new hn;function Mi(i,t,e,n=0,s=0){Bl.set(...i.q).slerp(Oh.set(...t.q),e);let{x:r,y:a,z:o,w:l}=Bl,c=[1-2*(a*a+o*o),2*(r*a-o*l),2*(r*o+a*l),0,2*(r*a+o*l),1-2*(r*r+o*o),2*(a*o-r*l),0,2*(r*o-a*l),2*(a*o+r*l),1-2*(r*r+a*a),0];for(let u=0;u<3;u++)c[u*4+3]=i.p[u]+(t.p[u]-i.p[u])*e-c[u*4+1]*n-c[u*4+2]*s;return c}function Fl(i,t,e){for(let{P:n,P2:s,N:r,W:a,pa:o,na:l,n:c}of i.molli){let u=o.array,f=l.array;for(let g=0;g<c;g++){let x=g*3,v=n[x],S=n[x+1],m=n[x+2];s&&e&&(v+=(s[x]-v)*e,S+=(s[x+1]-S)*e,m+=(s[x+2]-m)*e);let d=r[x],C=r[x+1],L=r[x+2],I=0,P=0,T=0,h=0,A=0,V=0;for(let D=0;D<t.length;D++){let H=a[g*4+D]/255;if(!H)continue;let X=t[D];I+=H*(X[0]*v+X[1]*S+X[2]*m+X[3]),P+=H*(X[4]*v+X[5]*S+X[6]*m+X[7]),T+=H*(X[8]*v+X[9]*S+X[10]*m+X[11]),h+=H*(X[0]*d+X[1]*C+X[2]*L),A+=H*(X[4]*d+X[5]*C+X[6]*L),V+=H*(X[8]*d+X[9]*C+X[10]*L)}u[x]=I,u[x+1]=P,u[x+2]=T,f[x]=h,f[x+1]=A,f[x+2]=V}o.needsUpdate=l.needsUpdate=!0}}function E0(i,t){let e=Ol/24,n=new K(...Fh[t]),s=ao(i.map(d=>d.tav.p),5*e),r=ao(s.map(d=>t==="V"?[d[0],d[1]+.1,d[2]]:[d[0],.19+(d[1]-.1)*.54,d[2]*.4]),3*e),a=t==="F"?1.1:t==="V"?1.22:1.16,o=ao(r.map(d=>[2*Math.atan(a/2/n.distanceTo(new K(...d)))]),6*e).map(d=>d[0]),l=i.map(d=>new K(0,-.165,0).applyQuaternion(new hn(...d.bu.q)).add(new K(...d.bu.p))),c=new K,u=new K,f=new K,g=d=>{We.position.copy(n),We.lookAt(...r[d]),We.updateMatrixWorld(),c.copy(l[d]).applyMatrix4(We.matrixWorldInverse);let C=-c.z*Math.tan(o[d]/2);return c.z<-.05?[c.x/C,c.y/C]:[9,9]},x=i.map((d,C)=>g(C)).filter(d=>Math.max(Math.abs(d[0]),Math.abs(d[1]))<1.05),v=([d,C])=>x.reduce((L,I)=>L+Math.max(0,1.05-I[d]*C),0)*(d?1:t==="V"?1.15:9),[S,m]=[[1,1],[0,1],[0,-1]].reduce((d,C)=>v(C)<v(d)?C:d);for(let d=0;d<12;d++){let C=i.map((P,T)=>{let h=g(T);return Math.max(Math.abs(h[0]),Math.abs(h[1]))>1.04?0:Math.max(0,1.05-h[S]*m)});if(Math.max(...C)<.005)break;let L=Math.round(7*e),I=ao(C.map((P,T)=>[Math.max(...C.slice(Math.max(0,T-L),T+L+1))]),3*e);for(let P=0;P<i.length;P++){We.position.copy(n),We.lookAt(...r[P]),We.updateMatrixWorld(),We.matrixWorld.extractBasis(u,f,c);let T=S?f:u,h=m*I[P][0]*n.distanceTo(c.set(...r[P]))*Math.tan(o[P]/2);r[P]=[r[P][0]-T.x*h,r[P][1]-T.y*h,r[P][2]-T.z*h]}}return{pos:n,T:r,Z:o}}async function R0(i,t,e="video/"){let n=++Ul;await(Uh||=T0(e).catch(L=>{throw Uh=null,L}));let s=co.default.film(t,Ol),r=s.s;if(await A0(r,e),n!==Ul||!i.isConnected)return null;for(let L in lo)lo[L].visible=L===r;for(let L in ri)ri[L].visible=L===r;let a=s.f,o=a.length,{pos:l,T:c,Z:u}=E0(a,r);sn.userData.d=new K(...r==="V"?[.42,.6,.62]:[-.55,.62,.56]).normalize();let f=Math.min(800,Math.round(i.clientWidth*Math.min(2,devicePixelRatio)));ai.setPixelRatio(1),ai.setSize(f,f,!1);let g=ai.domElement;g.style.cssText=`display:block;width:100%;height:100%;${s.specchio?"transform:scaleX(-1)":""}`,i.append(g);let x={vel:1,t:0,ferma:matchMedia("(prefers-reduced-motion:reduce)").matches,durata:s.durata,fasi:s.fasi},v=0;x.ferma&&(x.t=s.durata*.45);let S=(L,I,P,T)=>{L.position.set(...I.p.map((h,A)=>h+(P.p[A]-h)*T)),L.quaternion.copy(Bl.set(...I.q).slerp(Oh.set(...P.q),T))},m=(L,I,P)=>(L||0)+((I||0)-(L||0))*P,d=()=>{let L=Math.min(o-1.001,x.t*Ol),I=Math.floor(L),P=L-I,T=a[I],h=a[I+1];for(let D of["tav","tf","tr","fr","re"])S(nn[D],T[D],h[D],P);for(let D of["fr","re"])for(let H of nn[D].children)H.morphTargetInfluences&&(H.morphTargetInfluences[0]=m(T[D].f,h[D].f,P)/40);Fl(nn.gf,[Mi(T.of,h.of,P),Mi(T.sf,h.sf,P),Mi(T.cf,h.cf,P,Nh)],m(T.sf.f,h.sf.f,P)),Fl(nn.gr,[Mi(T.or,h.or,P),Mi(T.sr,h.sr,P),Mi(T.cr,h.cr,P,Nh)],m(T.sr.f,h.sr.f,P));let A=null;for(let D of["presa","appoggio"]){let H=T.mani.find(Z=>Z.tipo===D&&!Z.ferma),X=h.mani.find(Z=>Z.tipo===D&&!Z.ferma)||H,G=D[0];for(let Z of"DS"){let tt=nn[D+Z],ot=!!H&&!!T["pa"+G]&&!!H.dx==(Z==="D");if(tt.visible=ot,ot){let et=h["pa"+G]||T["pa"+G];Fl(tt,[Mi(H,X,P),Mi(T["pa"+G],et,P,D==="presa"?-.002:.018,D==="presa"?.034:-.028)],0),A||=G}}}nn.av.visible=nn.om.visible=!!A,A&&(S(nn.av,T["av"+A],h["av"+A]||T["av"+A],P),S(nn.om,T["om"+A],h["om"+A]||T["om"+A],P)),We.position.copy(l);let V=D=>c[I][D]+(c[I+1][D]-c[I][D])*P;We.lookAt(V(0),V(1),V(2)),We.fov=(u[I]+(u[I+1]-u[I])*P)*180/Math.PI,We.updateProjectionMatrix(),sn.target.position.copy(nn.tav.position),sn.target.position.y+=.15,sn.position.copy(sn.target.position).addScaledVector(sn.userData.d,4),ai.render(Si,We)},C=L=>{if(n!==Ul||!g.isConnected)return;let I=Math.min(.1,(L-(v||L))/1e3);v=L,!x.ferma&&!document.hidden&&(x.t+=I*x.vel,x.t>=s.durata+.25&&(x.t=0),d()),requestAnimationFrame(C)};return d(),requestAnimationFrame(C),x.disegna=d,x}var C0=co.default.film;return Yh(I0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
