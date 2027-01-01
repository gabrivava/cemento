var DIRETTA=(()=>{var Hh=Object.create;var lr=Object.defineProperty;var Wh=Object.getOwnPropertyDescriptor;var Xh=Object.getOwnPropertyNames;var qh=Object.getPrototypeOf,Yh=Object.prototype.hasOwnProperty;var Zh=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Jh=(i,t)=>{for(var e in t)lr(i,e,{get:t[e],enumerable:!0})},Wl=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Xh(t))!Yh.call(i,s)&&s!==e&&lr(i,s,{get:()=>t[s],enumerable:!(n=Wh(t,s))||n.enumerable});return i};var $h=(i,t,e)=>(e=i!=null?Hh(qh(i)):{},Wl(t||!i||!i.__esModule?lr(e,"default",{value:i,enumerable:!0}):e,i)),Kh=i=>Wl(lr({},"__esModule",{value:!0}),i);var Oh=Zh((Fh,Bl)=>{(function(i,t){typeof Bl=="object"?Bl.exports=t():i.MOTO=t()})(Fh,function(){let i=Math.PI,t=i/180,e=d=>Math.max(0,Math.min(1,d)),n=d=>(d=e(d),d*d*(3-2*d)),s=(d,y)=>[d[3]*y[0]+d[0]*y[3]+d[1]*y[2]-d[2]*y[1],d[3]*y[1]-d[0]*y[2]+d[1]*y[3]+d[2]*y[0],d[3]*y[2]+d[0]*y[1]-d[1]*y[0]+d[2]*y[3],d[3]*y[3]-d[0]*y[0]-d[1]*y[1]-d[2]*y[2]],r=(d,y)=>{let S=[0,0,0,Math.cos(y*t/2)];return S[d]=Math.sin(y*t/2),S},a=d=>[-d[0],-d[1],-d[2],d[3]],o=(d,y)=>{let S=s(s(d,[y[0],y[1],y[2],0]),a(d));return[S[0],S[1],S[2]]},l=(d,y)=>[d[0]+y[0],d[1]+y[1],d[2]+y[2]],c=(d,y)=>[d[0]*y,d[1]*y,d[2]*y],u=(d,y,S)=>{let z=d[0]*y[0]+d[1]*y[1]+d[2]*y[2]+d[3]*y[3];z<0&&(y=y.map(M=>-M),z=-z);let O=d.map((M,C)=>M+(y[C]-M)*S),h=Math.hypot(...O);return O.map(M=>M/h)},p={asse:.19,ruota:.088,truck:.0695,sotto:.0058,mezza:.405,sopra:.007,r:.0275,y:.0605,perno:.042,alfa:45},m=3.6,x=d=>m*d*d/8,v={r:.42,b:.4,M:.18},w={R:2.2,H:1.6};w.A=Math.acos(1-w.H/w.R),w.L=w.R*w.A,w.cop=1.625;let g=d=>{if(d<=w.L){let y=w.A-Math.max(0,d)/w.R;return{p:[0,w.R*(1-Math.cos(y)),w.R*(Math.sin(w.A)-Math.sin(y))],t:y/t}}return{p:[0,0,w.R*Math.sin(w.A)+d-w.L],t:0}},_={tf:0,tr:0,ax:0,ay:0,az:0,cx:0,cy:-p.ruota,cz:0,tilt:0,yaw:0,pit:0,lean:0,spin:0,flip:0,wrap:0,vert:0,lift:0,fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0,fw:0,fX:0,fY:0,fZ:0,fA:0,bw:0,bX:0,bY:0,bZ:0,bA:0,h:0,hx:0,hz:.1,hy:0,k:0,kX:0,kY:0,kZ:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0},E=Object.keys(_);function L(d){let y=[],S={..._},z=0;return{K:y,base:d,F:[{n:"prepara",t:0}],segna(O,h=0){return this.F[this.F.length-1].n!==O&&this.F.push({n:O,t:Math.max(0,z+h)}),this},get t(){return z},get c(){return S},k(O,h={},M=0){return z+=O,S={...S,...h},y.push({t:z,arco:M,...S}),this}}}function P(d,y){let S=d.K,z=S.length;if(y<=S[0].t)return{...S[0]};if(y>=S[z-1].t)return{...S[z-1]};let O=0;for(;S[O+1].t<y;)O++;let h=S[O],M=S[O+1],C=M.t-h.t||1e-6,R=(y-h.t)/C,N={};for(let V of E){if(!((M[V]-h[V])/C)){N[V]=h[V];continue}let k=st=>{if(st<=0)return(S[1][V]-S[0][V])/(S[1].t-S[0].t||1e-6);if(st>=z-1)return(S[z-1][V]-S[z-2][V])/(S[z-1].t-S[z-2].t||1e-6);let _t=S[st].t-S[st-1].t||1e-6,wt=S[st+1].t-S[st].t||1e-6,Rt=(S[st][V]-S[st-1][V])/_t,bt=(S[st+1][V]-S[st][V])/wt;return Rt*bt<=0?0:3*(_t+wt)/((2*wt+_t)/Rt+(wt+2*_t)/bt)},$=k(O),j=k(O+1),nt=R*R,at=nt*R;N[V]=(2*at-3*nt+1)*h[V]+(at-2*nt+R)*C*$+(3*nt-2*at)*M[V]+(at-nt)*C*j}return M.arco&&(N.ay=h.ay+(M.ay-h.ay)*R+4*M.arco*R*(1-R)),N}let U=(d,y)=>{let S=Math.abs(d)-.235;return(S<=0?0:S<.035?.36*S*S/.07:.36*(S-.0175))+.0065*(y/.103)**2*(1-Math.min(1,Math.max(0,S)/.08))},T=d=>{let y=Math.abs(d);return y<.3?.103:y>=.405?0:.103*Math.sqrt(Math.max(0,1-((y-.3)/.105)**2.5))},f=[];for(let d of[0,.06,.12,.16,.22,.25,.28,.31,.34,.37,.395])for(let y of d?[1,-1]:[1])for(let S of[-1,-.66,-.33,0,.33,.66,1])f.push([y*d,U(d,S*T(d))-p.sotto,S*T(d),d>.24?y>0?"nose":"tail":"legno"]);let A=[[0,-.052,0,.018],[0,-.054,.011,.0155],[0,-.054,-.011,.0155],[0,-.056,.022,.013],[0,-.056,-.022,.013],[0,-.0583,.036,.0112],[0,-.0583,-.036,.0112],[0,-.0605,.05,.0095],[0,-.0605,-.05,.0095],[0,-.0605,.066,.0085],[0,-.0605,-.066,.0085]].map(([d,y,S,z])=>[d,y+p.perno,S,z]),W=[];for(let d of[-1,1])for(let y of[.0755,.0895,.1035])for(let S=0;S<16;S++){let z=S*i/8,O=y===.0895?.0275:.026;W.push([Math.cos(z)*O,-p.y+p.perno+Math.sin(z)*O,d*y])}let D={r:1.2,b:.95,M:.92};function G(d,y){if(d==="V"){let z=Math.hypot(y[2]+.004,y[1]-w.H)-.026;if(y[2]<0)return Math.min(z,y[1]-w.H);let O=w.R*Math.sin(w.A);return y[2]>O?y[1]:y[1]>w.H?Math.min(z,1):Math.min(z,w.R-Math.hypot(O-y[2],w.R-y[1]))}let S=y[1];if(d==="b"&&Math.abs(y[0])<D.b){let z=y[1]-.4,O=Math.max(y[2],-.8-y[2]),h=Math.abs(y[0])-D.b,M=Math.max(z,O,h);S=Math.min(S,z>0&&O>0?Math.hypot(z,O):M)}return d==="M"&&Math.abs(y[0])<D.M&&(S=Math.min(S,Math.max(y[1]-v.M,Math.abs(y[0])-D.M))),d==="r"&&Math.abs(y[0])<D.r&&(S=Math.min(S,Math.hypot(y[2],y[1]-.39)-.03)),S}let X=(d,y)=>{if(d==="V"&&y[2]>.02&&y[1]<w.H+.05){let S=w.R*Math.sin(w.A),z=Math.hypot(w.R-y[1],S-y[2]);return y[2]>S?[0,1,0]:[0,(w.R-y[1])/z,(S-y[2])/z]}return[0,1,0]};function B(d,y,S){let z=o(a(d),S),O=p.alfa*t,h=Math.atan2(z[2],Math.cos(O)*z[1]-y*Math.sin(O)*z[0])/t;return Math.max(-20,Math.min(20,Math.abs(h)>90?0:h))}function q(d,y,S,z){let O=p.alfa*t,h=z*t/2,M=Math.sin(h),C=[Math.cos(O)*M,S*Math.sin(O)*M,0,Math.cos(h)],R=s(y,C);return{p:l(d,o(y,[S*p.asse,-p.perno,0])),q:S<0?s(R,[0,1,0,0]):R}}let Z=(d,y)=>l(d.p,o(d.q,y)),et=(d,y,S,z=0)=>{let O=9;for(let h of S)O=Math.min(O,G(d,Z(y,h))-(z?h[3]:0));return O};function K(d,y,S=0,z=0,O=0){return[1,-1].map((h,M)=>{let C=q(y.p,y.q,h,0),R=Math.min(et(d,C,W),et(d,C,A,1)),N=O||1-n((R-.012)/.05);if(N<=0)return C;let V=X(d,C.p),Y=M?z:S;if(Y){let k=o(y.q,[1,0,0]),$=Math.hypot(k[0],k[2])||1,j=Y*t/2;V=o([k[0]/$*Math.sin(j),0,k[2]/$*Math.sin(j),Math.cos(j)],V)}return q(y.p,y.q,h,B(y.q,h,V)*N)})}let dt=(d,y,S)=>{let z={tf:et(d,S[0],A,1),tr:et(d,S[1],A,1),rf:et(d,S[0],W),rr:et(d,S[1],W),legno:9,nose:9,tail:9};for(let O of f)z[O[3]]=Math.min(z[O[3]],G(d,Z(y,O)));return z},ot=d=>Math.min(...Object.values(d)),ft={};function Pt(d,y,S,z,O,[h,M],C){let R=JSON.stringify([d,y,S,z,O,h,M]);if(ft[R])return ft[R];let N=k=>{let $=s(s(s(r(1,y),r(1,S.yaw)),r(2,k)),r(0,S.lean||0)),j=[S.cx,-.03,S.cz||0],nt={q:$,p:[0,0,0]},at=C+.16,st,_t,wt=()=>{nt.p=l([0,at,0],c(o($,j),-1)),st=K(d,nt,S.tf,S.tr,1),_t=dt(d,nt,st)};for(let Rt=0;Rt<26;Rt++){wt();let bt=Math.min(...z.map(pt=>_t[pt]));if(Math.abs(bt)<2e-4)break;at-=bt>.03?bt*.7:bt*.9}return{pit:k,y:at,tv:nt,l:_t,tk:st}},V;if(!O)V=N(h);else{let k=nt=>{let at=N(nt);return[Math.min(...O.map(st=>at.l[st])),at]},$=k(h),j=k(M);if($[0]*j[0]>0)V=Math.abs($[0])<Math.abs(j[0])?$[1]:j[1];else for(let nt=0;nt<24;nt++){let at=(h+M)/2,st=k(at);if(V=st[1],Math.abs(st[0])<3e-4)break;st[0]*$[0]>0?(h=at,$=st):M=at}}let Y=o(a(V.tv.q),l([0,C,0],c(V.tv.p,-1)));return ft[R]={yaw:S.yaw,pit:V.pit,lean:S.lean||0,cx:Y[0],cy:Y[1],cz:Y[2],tf:S.tf||0,tr:S.tr||0,luci:V.l}}function Bt(d,y){let S=P(d,y),z=s(s(s(s(r(1,d.base),r(2,S.tilt)),r(1,S.yaw)),r(2,S.pit)),r(0,S.lean)),O=l([S.ax,S.ay,S.az],c(o(z,[S.cx,S.cy,S.cz]),-1)),h=s(s(s(z,r(2,S.vert)),r(1,S.spin)),r(0,S.flip)),M=l(O,l(o(z,[0,-.025,0]),c(o(h,[0,-.025,0]),-1)));if(S.wrap){let V=r(2,S.wrap),Y=[-.2,.05,0];h=s(z,V),M=l(O,o(z,l(Y,c(o(V,Y),-1))))}let C=[0,0,.062],R=(V,Y,k,$,j,nt,at,st,_t,wt,Rt=0,bt=0,pt=0)=>{let rt=l(O,o(z,[V,p.sopra+S.lift+k+le(V),Y+.012])),Lt=s(s(z,r(1,wt+$)),r(2,0)),Dt=Math.sign(V)*20*n((Math.abs(V)-.25)/.05)*(1-n((S.lift+k)/.07));if(Dt&&(Lt=s(s(z,r(2,Dt)),r(1,wt+$))),j>0&&(rt=l(c(rt,1-j),c([nt,at,st],j)),Lt=u(Lt,s(r(1,d.base+_t),r(1,wt)),j)),Rt||bt){let Vt=s(s(Lt,r(2,bt)),r(0,Rt));rt=l(rt,l(o(Lt,C),c(o(Vt,C),-1))),Lt=Vt}return{p:rt,q:Lt,f:pt}},N={t:y,tav:{p:M,q:h},tau:[S.tf,S.tr],fr:R(S.fx,S.fz,S.fy,d.nollie||d.switch?S.fr*.35:S.fr,S.fw,S.fX,S.fY,S.fZ,S.fA,d.nollie?-7:d.switch?27:22,S.fp,S.fq,S.ff),re:R(S.bx,S.bz,S.by,S.br,S.bw,S.bX,S.bY,S.bZ,S.bA,d.nollie?-24:d.switch?17:4,S.bp,S.bq,S.bf),mani:[]};if(S.h>.02){let V=[S.hx,0,S.hz],Y=l(O,o(z,V)),k=Math.hypot((S.hx>.3||S.hx<-.3,0),S.hz)>.05?[0,0,Math.sign(S.hz)]:[Math.sign(S.hx),0,0],$=o(z,[k[0]*.25,.4,k[2]*.25]),j=s(z,r(1,k[2]>0?0:k[2]<0?180:k[0]>0?90:-90));N.mani.push({p:Y,q:j,s:1,chiude:n(S.h),dx:S.hx>.3?!!d.crail:S.hx<-.3?!0:S.hz<0?S.hx<0:S.hx<=.03,tipo:"presa"})}return S.k>.02&&N.mani.push({p:l([S.kX,S.kY,S.kZ],[0,.45*(1-n(S.k)),.2*(1-n(S.k))]),q:r(1,0),s:n(S.k*1.7-.55),tipo:"appoggio"}),d.due&&S.k>.02&&N.mani.push({p:[S.kX+.42,S.kY+.45*(1-n(S.k)),.02],q:r(1,0),s:n(S.k*1.7-.55),tipo:"presa",ferma:1}),N}let le=d=>{let y=Math.abs(d)-.255;return y>0?y*.36:0},ut=d=>Math.abs(d)>.27?Math.sign(d)*20:0,St={ollie:[0,0,0],shove:[0,-180,0],fshove:[0,180,0],fs180:[180,0,0],bs180:[-180,0,0],kick:[0,0,-360],heel:[0,0,360],varial:[0,-180,-360],shove3:[0,-360,0],tre:[0,-360,-360],fsflip:[180,0,-360],bsflip:[-180,0,-360],fsheel:[180,0,360],bsheel:[-180,0,360],hard:[0,180,-360,1],bigspin:[-180,-180,0],bigflip:[-180,-180,-360],fs360:[360,0,0],bs360:[-360,0,0],vheel:[0,180,360],inward:[0,-180,360],double:[0,0,-720],laser:[0,360,360],roll:[0,0,0]},Ft={fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0},Wt=d=>y=>{if(y<=d[0][0])return d[0][1];let S=d.length;if(y>=d[S-1][0])return d[S-1][1];let z=0;for(;d[z+1][0]<y;)z++;let[O,h]=[d[z],d[z+1]],M=h[0]-O[0],C=(y-O[0])/M,R=Y=>{if(Y<=0||Y>=S-1)return 0;let k=(d[Y][1]-d[Y-1][1])/(d[Y][0]-d[Y-1][0]),$=(d[Y+1][1]-d[Y][1])/(d[Y+1][0]-d[Y][0]);return k*$<=0?0:2*k*$/(k+$)},N=C*C,V=N*C;return(2*V-3*N+1)*O[1]+(V-2*N+C)*M*R(z)+(3*N-2*V)*h[1]+(V-N)*M*R(z+1)},Tt={kick:{fx:[[0,.06],[.1,.15],[.2,.255],[.29,.33],[.42,.285],[.58,.205],[.76,.17]],fz:[[0,-.012],[.12,-.03],[.2,-.075],[.29,-.185],[.4,-.15],[.56,-.03],[.72,0]],fy:[[0,0],[.15,0],[.23,.03],[.33,.125],[.47,.195],[.6,.19],[.72,.12],[.8,.012],[.86,0]],fr:[[0,26],[.14,20],[.29,34],[.48,14],[.76,0]],fp:[[0,4],[.12,14],[.22,30],[.3,40],[.44,20],[.6,-6],[.74,7],[.84,0]],fq:[[0,-10],[.1,-30],[.19,-34],[.3,-14],[.46,0]],ff:[[0,0],[.1,10],[.24,0],[.72,0],[.78,7],[.88,0]],bx:[[0,-.325],[.1,-.315],[.3,-.255],[.55,-.21],[.76,-.2]],bz:[[0,0],[.3,.02],[.6,.005],[.76,0]],by:[[0,0],[.05,.01],[.2,.1],[.42,.185],[.58,.185],[.7,.11],[.77,.012],[.83,0]],br:[[0,0],[.4,-6],[.76,0]],bp:[[0,26],[.12,32],[.3,22],[.5,4],[.68,10],[.82,0]],bq:[[0,0],[.08,-8],[.2,-17],[.34,-9],[.5,0]],bf:[[0,24],[.08,14],[.2,0],[.7,0],[.76,8],[.86,0]]}};Tt.heel={...Tt.kick,fz:[[0,.02],[.12,.03],[.2,.07],[.29,.17],[.4,.14],[.56,.03],[.72,0]],fr:[[0,4],[.14,0],[.29,-12],[.48,-4],[.76,0]],fp:[[0,0],[.12,2],[.22,-8],[.3,-20],[.44,-8],[.6,-4],[.74,7],[.84,0]],fq:[[0,-4],[.1,-16],[.19,-18],[.3,-6],[.46,0]]},Tt.ollie={fx:[[0,.06],[.12,.15],[.24,.25],[.34,.275],[.55,.22],[.8,.175],[1,.17]],fz:[[0,-.01],[.2,-.012],[.5,0]],fy:[[0,0],[.4,0],[1,0]],fr:[[0,16],[.18,15],[.36,8],[.7,0]],fp:[[0,3],[.14,9],[.28,5],[.45,0],[.8,3],[.95,0]],fq:[[0,-10],[.1,-28],[.22,-27],[.34,-8],[.46,0]],ff:[[0,0],[.12,9],[.3,0]],bx:[[0,-.325],[.14,-.31],[.35,-.255],[.6,-.21],[1,-.2]],bz:[[0,0],[1,0]],by:[[0,0],[.06,.004],[.16,.02],[.28,.012],[.4,0]],br:[[0,0],[1,0]],bp:[[0,26],[.12,26],[.3,12],[.48,0]],bq:[[0,0],[.1,-7],[.22,-9],[.4,0]],bf:[[0,24],[.12,20],[.3,6],[.45,0]]},Tt.shove={fx:[[0,.1],[.12,.115],[.3,.15],[.6,.175],[1,.17]],fz:[[0,-.01],[.3,.006],[.6,0]],fy:[[0,0],[.06,.01],[.16,.085],[.32,.165],[.55,.165],[.7,.1],[.8,.012],[.87,0]],fr:[[0,10],[.25,8],[.6,2],[.8,0]],fp:[[0,3],[.15,16],[.35,10],[.6,-4],[.74,6],[.85,0]],fq:[[0,-8],[.15,-10],[.35,0]],ff:[[0,0],[.1,12],[.22,0],[.72,0],[.78,7],[.88,0]],bx:[[0,-.325],[.1,-.32],[.22,-.285],[.45,-.225],[.76,-.2]],bz:[[0,0],[.08,.045],[.18,.115],[.28,.1],[.46,.035],[.66,0]],by:[[0,0],[.06,.004],[.15,.035],[.3,.15],[.52,.172],[.68,.11],[.78,.012],[.84,0]],br:[[0,0],[.16,20],[.4,8],[.7,0]],bp:[[0,26],[.12,34],[.26,24],[.5,2],[.7,8],[.83,0]],bq:[[0,0],[.12,10],[.26,6],[.45,0]],bf:[[0,24],[.1,26],[.2,4],[.3,0],[.72,0],[.77,8],[.87,0]]};for(let d of Object.values(Tt))for(let y in d)d[y]=Wt(d[y]);function Xt(d,y,S,z,O,{dopo:h={},presto:M=1,segno:C=0}={}){let R={...d.c},[N,V,Y,k]=St[S]||St.ollie,$=V*(C||1),j=$||Y,nt={...R,tf:0,tr:0,...y},at=R.yaw,st=y.yaw??R.yaw+N,_t=R.spin+$,wt=R.flip+Y,Rt=Ot=>({ax:R.ax+(nt.ax-R.ax)*Ot,az:R.az+(nt.az-R.az)*Math.min(1,Ot/M),tf:0,tr:0}),bt=Ot=>R.ay+(nt.ay-R.ay)*Ot+4*z*Ot*(1-Ot),pt=Ot=>at+(st-at)*n(Ot/M),rt=Ot=>R.tilt+(nt.tilt-R.tilt)*n(Ot),Lt=(Ot,me,se)=>Ot+(me-Ot)*n(se/M),Dt=j?.15:0,Vt=Y<0?-1:Y>0?1:0,ae=32,ce=Tt.shove,Gt=S==="roll"?null:k?Tt.kick:Y?Tt[Y<0?"kick":"heel"]:$?ce:Tt.ollie,jt=R.fx>.28&&R.bx>-.16,Ht=["fx","fz","fy","fr","fp","fq","ff"],Jt=["bx","bz","by","br","bp","bq","bf"],ee={...Ft,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,...h},Zt=Ot=>{let me={},se=n(Ot/.16),Re=n((Ot-.6)/.4);if(!Gt){for(let Fe of[...Ht,...Jt])me[Fe]=R[Fe]+(ee[Fe]-R[Fe])*n(Ot);return me}for(let[Fe,Ve]of[[Ht,Jt],[Jt,Ht]])Fe.forEach((ye,Ne)=>{let Se=Gt[jt?Ve[Ne]:ye](Ot);if(jt&&(Ne===0||Ne===3||Ne===5)&&(Se=-Se),Fe===(jt?Ht:Jt)&&$&&(Ne===1||Ne===3)){let tn=ce[ye](Ot);Y?Se+=ce[(jt?Ve:Fe)[Ne]](Ot)*Math.sign($)*.8:Se*=Math.sign($)*(C<0&&jt?-1:1)}let Me=R[ye]+(Se-R[ye])*se;me[ye]=Me+(ee[ye]-Me)*Re});return k&&(me.fz=Math.min(me.fz,0)*1.25-.05*Math.sin(i*e(Ot/.8)),me.fy+=.03*Math.sin(i*e(Ot/.85))),me};for(let Ot=1;Ot<=ae;Ot++){let se=Ot/ae,Re=e(Y&&!k?(se-.15)/.6:(se-.1)/.66),Fe=e(se/.32),Ve=j?n(e((se-.06)/.2))*(1-n(e((se-.7)/.16))):0,ye=Math.sin(i*e((se-.08)/.5)),Ne=R.pit*(1-n(se*(Y&&!k?2.1:1.6)))+nt.pit*n(e((se-.4)/(M-.4))),Se=k?66*Math.sin(i*e((se-.06)/.66)):0;d.k(O/ae,{...Rt(se),ay:bt(se),cx:Lt(R.cx,nt.cx,se),cy:Lt(R.cy,nt.cy,se),cz:Lt(R.cz,nt.cz,se),tilt:rt(se),yaw:pt(se),pit:Ne,vert:Se,lean:Lt(R.lean,nt.lean,se),spin:R.spin+$*(Re*.86+n(Re)*.14),flip:R.flip+Y*(Re*.88+n(Re)*.12),lift:Dt*Ve+(k?.1*Ve:0),fx:Lt(R.fx,Ot===ae?Ft.fx:.2,Fe)+(Vt?.1*ye:0),fz:(k?-.2:Vt*.17)*ye+($&&!Vt?.1*ye*Math.sign($)*-1*.6:0),fy:(k?.16:.05)*ye*(j?1:0),bx:Lt(R.bx,Ft.bx,e((se-.2)/.5)),bz:$?-Math.sign(-$)*.12*ye:0,by:k?.1*ye:0,lift:0,...Zt(se),...Ot===ae?{...Ft,lift:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,flip:wt,spin:_t,yaw:st,pit:nt.pit,tf:nt.tf,tr:nt.tr,...h}:{}})}return d}let Ie=(d,y)=>{let[,S,z,O]=St[y]||St.ollie;return d.pronto=!0,Object.assign(d.c,{bx:-.318,bp:8,bf:8},O?{fx:.05,fz:-.02,fr:24}:z<0?{fx:.06,fz:-.012,fr:26}:z>0?{fx:.075,fz:.02,fr:4}:S?{fx:.1,fz:-.004,fr:10,bz:.01,br:5}:{fx:.05,fz:-.008,fr:16}),d},qt=(d,y)=>{Ie(d,y);let S={...d.c};return Object.assign(d.c,{fx:-S.bx,bx:-Math.max(S.fx,.05),fz:S.bz,bz:S.fz,fr:2-S.br,br:3-.35*S.fr,fp:S.bp,ff:S.bf,bp:0,bf:0}),d},_e=d=>({...d,yaw:-d.yaw,pit:-d.pit,cx:-d.cx,tf:d.tr||0,tr:d.tf||0}),we=d=>d&&{...d.bx===void 0?{}:{fx:-d.bx},...d.fx===void 0?{}:{bx:-d.fx}},re=(d,y,S=.16,z=Te,O=!1,h=0)=>{d.segna("stacca");let M=d.c,C=O?-1:1;return d.k(S*.55,{ax:M.ax+y*S*.55,az:M.az+h*S*.55,...d.pronto?O?{fp:26,ff:24,bp:3,bq:9}:{bp:26,bf:24,fp:3,fq:-9}:{fx:O?.33:.06,bx:O?-.1:-.325,...O?{fp:26,ff:24}:{fr:22,fq:-10,fp:3,fz:-.01,bp:26,bf:24}}}),d.k(S*.45,{ax:d.c.ax+y*S*.45,az:d.c.az+h*S*.45,pit:d.c.pit+C*z,cx:d.c.cx}),d},ze=1.05,ge=(d,y,S=.8,z=3,O=0)=>{d.segna("atterra",-.06);let h=d.c.yaw,M=Math.round(S/.05),C=Math.cos((d.base+h)*t)*y<0?-1:1;for(let R=1;R<=M;R++){let N=R*S/M,V=R/M,Y=O*(1-n(V)),k=O*.55*4*n(V)*(1-n(V))*C;d.k(S/M,{ax:d.c.ax+y*S/M*Math.cos(Y*t),az:d.c.az+Math.abs(y)*S/M*Math.sin(Math.abs(Y)*t),yaw:h-O*n(V),lean:z*Math.exp(-N*7)*Math.sin(N*26)+k})}return d},je=(d,y,S,z=0)=>{let O=d.c,h=s(s(s(s(r(1,d.base),r(2,O.tilt)),r(1,O.yaw)),r(2,O.pit)),r(0,O.lean)),M=o(h,[y-O.cx,S-O.cy,z-O.cz]);return d.k(1e-4,{cx:y,cy:S,cz:z,ax:O.ax+M[0],ay:O.ay+M[1],az:O.az+M[2]})},pe=(d,y=-1)=>je(d,p.asse*y,-p.y),Be=d=>je(d,0,-p.ruota),Te=(()=>{let d=10,y=45;for(let S=0;S<30;S++){let z=(d+y)/2,O=r(2,z),h=l([0,p.r,0],c(o(O,[-p.asse,-p.y,0]),-1));Math.min(...f.filter(M=>M[3]==="tail").map(M=>l(h,o(O,M))[1]))>0?d=z:y=z}return d})();function ke(d,y){let S=L(0),z=ze*(d==="f"?-1:1),O=y==="double"?1.05:.92,h=-z*(.55+.16+O/2);Ie(S,y).k(0,{ax:h}),S.k(.55,{ax:h+z*.55}),pe(S),re(S,z),Be(S);let M=St[y],C=Math.abs(M[1])+Math.abs(M[2])+Math.abs(M[0])>400;return S.segna("aria",.1),Xt(S,{ax:S.c.ax+z*O-0,ay:0,pit:0},y,x(O),O),ge(S,z,.65,C?5:3)}function qe(d,y,S,z,O,h){let M=["i",d,y,S.yaw,z,O].join();if(ft[M])return ft[M];let C=.2,R=.36,N;for(let V=0;V<18;V++){let Y=(C+R)/2;N=Pt(d,y,{...S,cx:z*Y},[z>0?"nose":"tail","legno"],null,[O,0],h),Math.min(N.luci[z>0?"rf":"rr"],N.luci[z>0?"tf":"tr"])<.002?C=Y:R=Y}return ft[M]=N}function He(d,y,S,z=y>0?180:0,O=S==="r"?.42:S==="b"?.4:w.cop){let h=S==="b",M=S==="V",C=!h&&!M,R=(k,$,j,nt=[0,0])=>Pt(S,z,k,$,j,nt,O),N=h?-y*12:0,V=h?-y*5:0,Y=(k,$,j,nt,at)=>{let st=10,_t=34,wt;for(let Rt=0;Rt<12;Rt++){let bt=(st+_t)/2;wt=R({...$,yaw:k*bt},j,nt,at),Math.min(wt.luci.rf,wt.luci.tf)>.015?_t=bt:st=bt}return wt};switch(d){case"5050":return R({yaw:0,lean:V,cx:0,tf:N,tr:N},["tf","tr","rf","rr"]);case"50":return R({yaw:0,lean:V,cx:-p.asse,tr:N},["tr","rr"],null,[15,0]);case"ng":return R({yaw:0,lean:V,cx:p.asse,tf:N},["tf","rf"],null,[-14,0]);case"crook":return R({yaw:-y*24,lean:-y*13,cx:p.asse,cz:y*.05,tf:-y*(C?24:16)},["tf","rf"],["nose","legno"],[-34,-4]);case"over":return R({yaw:y*24,lean:y*13,cx:p.asse,cz:-y*.05,tf:y*(C?24:10)},["tf","rf"],["nose","legno"],[C?-34:-24,-4]);case"smith":return Y(y,{lean:-y*10,cx:-p.asse,cz:y*.016,tr:h?-y*6:0},["tr","rr"],["legno"],[-32,-4]);case"feeble":return C?Y(-y,{lean:y*7,cx:-p.asse,cz:-y*.016},["tr","rr"],["legno"],[-32,-4]):R({yaw:-y*21,lean:0,cx:-p.asse,tr:h?-y*8:0},["tr","rr"],["rf"],[-6,12]);case"board":return C?R({yaw:-y*90,cx:0},["legno"],null,[1.5,0]):R({yaw:-y*90,cx:-.09},["legno"],["rf"],[2,26]);case"lip":return C?R({yaw:y*90,cx:0},["legno"],null,[-1.5,0]):R({yaw:y*90,cx:.09},["legno"],["rr"],[-26,-2]);case"nose":return qe(S,z,{yaw:-y*90},1,-13,O);case"tail":return qe(S,z,{yaw:y*90},-1,13,O);case"blunt":return qe(S,z,{yaw:-y*90},-1,54,O);case"nb":return qe(S,z,{yaw:y*90},1,-54,O)}}let H={50:{bx:-.28},ng:{fx:.28},crook:{fx:.3},over:{fx:.3},smith:{bx:-.24,fx:.2},nose:{fx:.32,bx:-.12},tail:{bx:-.33,fx:.1},blunt:{bx:-.33,fx:.1},nb:{fx:.33,bx:-.1}},fn=["board","lip","nose","tail","blunt","nb"];function Ae(d,y,S,z,O,h){let M=O==="f"?1:-1,C=fn.includes(S),R=d==="n",N=St[y],V=R?-1:1;if(R&&["bigspin","bigflip"].includes(y)&&(N=[-N[0],...N.slice(1)]),C&&N[0]){let Me={fs180:"ollie",bs180:"ollie",fs360:"ollie",bs360:"ollie",fsflip:"kick",bsflip:"kick",fsheel:"heel",bsheel:"heel",bigspin:He(S,M,z).yaw>0!==R?"fshove":"shove",bigflip:He(S,M,z).yaw>0!==R?"hard":"varial"}[y];N=St[Me],y=Me}let Y=L((M>0?180:0)-N[0]),k=v[z],$=Math.round(Math.cos(Y.base*t)),j=ze*1.1*$*(d==="f"?-1:1),nt=d!=="f"&&Math.abs(N[0])===180,at=nt?_e(He(S,M,z)):{...He(S,M,z)},st=nt?we(H[S]):H[S],_t=k,wt=0;delete at.luci;let Rt=.42,bt=N[1]||N[2]||["nb","blunt","lip"].includes(S)?.86:.74,pt=.95,rt=.5,Lt=["feeble","smith"].includes(S)?.72:.8,Dt=-(rt-wt)/(Rt+.16+bt*Lt),Vt=Math.atan2(-Dt,Math.abs(j))/t*-M*(d==="f"?-1:1)*(Math.abs(N[0])===180?-1:1),ae=D[z]+(h!=="roll"?-.28:S==="5050"?.2:C?.115:.03),ce=Math.sign(j)*(ae-.02)-j*(Rt+.16+bt+pt*.9);(R?qt:Ie)(Y,y).k(0,{ax:ce,az:rt,yaw:Vt}),Y.k(Rt,{ax:ce+j*Rt,az:rt+Dt*Rt}),pe(Y,R?1:-1),re(Y,j,.16,Te,R,Dt),Be(Y),Y.segna("aria",.1);let Gt=N[0]+at.yaw;Xt(Y,{ax:Y.c.ax+j*bt,ay:_t,az:wt,...at,yaw:Gt},y,x(bt),bt,{dopo:st||{},presto:Lt,segno:V});let jt=Math.abs(at.cx)>.15?at.cx>0:nt,Ht=jt?-1:1;Y.segna("sopra",-.08);let Jt=Y.c.ax,ee=Me=>Jt+j*(Me-.1*Me*Me/pt),Zt=Y.c;for(let Me=1;Me<=8;Me++){let tn=pt*Me/8,Ze=Math.exp(-tn*6)*Math.sin(tn*22);Y.k(pt/8,{ax:ee(tn),lean:Zt.lean+.5*Ze,yaw:Gt+.3*Ze,...h!=="roll"&&!H[S]&&Me>2?{bx:Zt.bx+((jt?-.07:-.315)-Zt.bx)*n((Me-2)/5),fx:Zt.fx+((jt?.315:.07)-Zt.fx)*n((Me-2)/5)}:{}})}let Ot=j*.8;Y.segna("esci");let me=[...St[h]];["bigspin","bigflip"].includes(h)?me[0]*=Ht:nt&&(me[0]*=-1);let se=Y.c.yaw-at.yaw,Re=se+me[0];if(C&&h==="bs180"&&(Re=se+Math.sign(at.yaw)*180),C&&(h==="bigspin"||h==="bigflip")){let Me=Math.sign(at.yaw);Re=se+Me*180,h=h==="bigspin"?Me*Ht>0?"fshove":"shove":Me*Ht>0?"hard":"varial"}h!=="roll"&&Y.k(.1,{ax:Y.c.ax+Ot*.1,...jt?{fx:.33,bx:-.08}:{bx:-.33,fx:.08},pit:Y.c.pit+(Math.abs(at.pit)>30?0:13*Ht)});let Fe=h==="roll"&&["ng","crook","over","smith","nose","nb"].includes(S),Ve=h==="roll"?Fe?.66:.5:.84,ye=13,Ne=Math.abs(((Re-se)%360+360)%360-180)<90,Se=ye*M*(d==="f"?-1:1)*(Math.abs(N[0])===180?-1:1)*(Ne?-1:1);return Xt(Y,{ax:Y.c.ax+Ot*Ve,ay:0,az:wt+Math.tan(ye*t)*Math.abs(Ot)*Ve+(wt?.1:.08),yaw:Re+Se,pit:0,lean:0,cx:0,cy:-p.ruota,cz:0},h,x(Ve),Ve,{segno:Ht}),ge(Y,Ot,.55,3,Se)}function Ee(d,y,S,z){let O=d==="n",h=St[y];O&&["bigspin","bigflip"].includes(y)&&(h=[-h[0],...h.slice(1)]);let M=d!=="f"&&Math.abs(h[0])===180,C=L(-h[0]),R=Math.round(Math.cos(C.base*t)),N=ze*1.1*R*(d==="f"?-1:1),V=(S==="manual"?1:-1)*(M?-1:1),Y=.55,k=.66,$=1.25,j=Math.sign(N)*(D.M+(z==="roll"?.02:-.3))-N*(Y+.16+k+$)-V*p.asse*0;(O?qt:Ie)(C,y).k(0,{ax:j}),C.k(Y,{ax:j+N*Y}),pe(C,O?1:-1),re(C,N,.16,Te,O),Be(C),C.segna("aria",.1),Xt(C,{ax:C.c.ax+N*k,ay:v.M+p.r,pit:V*13,cx:-V*p.asse,cy:-p.y,yaw:C.c.yaw+h[0]},y,x(k),k,{segno:O?-1:1,presto:.85,dopo:V>0?{bx:-.3}:{fx:.3}}),C.segna("sopra",-.08);let nt=C.c.ax;for(let _t=1;_t<=6;_t++)C.k($/6,{ax:nt+N*$*_t/6,pit:V*(13+[1.5,-1.5,1,-1,.5,0][_t-1])});C.segna("esci"),z!=="roll"&&C.k(.1,{ax:C.c.ax+N*.1,pit:V*28,...V>0?{bx:-.33,fx:.07}:{fx:.33,bx:-.07}});let at=[...St[z]];["bigspin","bigflip"].includes(z)?at[0]*=V:M&&(at[0]*=-1);let st=z==="roll"?.42:.76;return Xt(C,{ax:C.c.ax+N*st,ay:0,pit:0,cx:0,cy:-p.ruota,yaw:C.c.yaw+at[0]},z,x(st),st,{segno:V}),ge(C,N,.62)}let At={vheel:()=>ke("r","vheel"),inward:()=>ke("r","inward"),double:()=>ke("r","double"),laser:()=>ke("r","laser"),imposs(){let d=ke("r","ollie"),y=d.K,S=y.findIndex(O=>O.pit===Te)+2,z=15;for(let O=S;O<S+z;O++){let h=e((O-S)/11);y[O].wrap=360*(h*.7+n(h)*.3),h>0&&h<1&&(y[O].lift=.02,y[O].fx=.17+.1*Math.sin(i*h),y[O].fy=.28*Math.sin(i*Math.min(1,h*1.1)),y[O].fz=-.14*Math.sin(i*h),y[O].by=.03,y[O].ay+=.1*Math.sin(i*h),y[O].pit*=1-h)}for(let O=S+z;O<y.length;O++)y[O].wrap=360;return d},onefoot(){let d=L(0),y=.95,S=-y*1.7;return d.k(0,{ax:S}),d.k(.6,{ax:S+y*.6,bx:-.3}),pe(d),d.k(.35,{ax:d.c.ax+y*.35,pit:13}),d.k(.3,{ax:d.c.ax+y*.3,pit:14}),d.k(.35,{ax:d.c.ax+y*.35,pit:12,fx:.3,fy:.12,fz:.08}),d.k(.9,{ax:d.c.ax+y*.9,pit:14,fx:.33,fy:.14}),d.k(.35,{ax:d.c.ax+y*.35,pit:13,fx:.17,fy:0,fz:0}),d.k(.25,{ax:d.c.ax+y*.25,pit:0}),Be(d),ge(d,y,.6)},nocomply(){let d=L(0),y=.95,S=-y*1.55;d.k(0,{ax:S}),d.k(.7,{ax:S+y*.7});let z=d.c.ax+.42;d.k(.16,{ax:d.c.ax+y*.16,bx:-.33,fw:.5,fX:z,fY:.1,fZ:.2}),pe(d),d.k(.14,{ax:d.c.ax+y*.14,pit:Te,fw:1,fX:z,fY:0,fZ:.22}),Be(d);let O=d.c;for(let h=1;h<=10;h++){let M=h/10;d.k(.075,{ax:O.ax+y*.75*M,ay:O.ay*(1-M)+4*.24*M*(1-M),pit:Te*(1-n(M*1.4)),spin:-180*n(M*1.15),lift:.13*Math.sin(i*e(M*1.1)),bx:-.33+.13*M,bz:-.1*Math.sin(i*M),fw:1-n(e((M-.45)/.5)),fY:.3*n(e((M-.35)/.5))})}return d.k(.03,{spin:-180,lift:0,fw:0,ax:d.c.ax+y*.03}),ge(d,y,.85)},boneless(){let d=L(0),y=.8,S=-y*1.5;d.k(0,{ax:S}),d.k(.6,{ax:S+y*.6});let z=d.c.ax+.5;d.k(.3,{ax:d.c.ax+y*.3,h:1,hx:.02,hz:.1,fw:.6,fX:z,fY:.06,fZ:.24}),pe(d),d.k(.2,{ax:d.c.ax+y*.2,pit:22,fw:1,fY:0}),Be(d);let O=d.c;for(let h=1;h<=12;h++){let M=h/12;d.k(.085,{ax:O.ax+y*1.02*M,ay:O.ay*(1-M)+4*.5*M*(1-M),pit:22*(1-n(M*1.4)),lean:24*Math.sin(i*M),fw:1-n(e((M-.25)/.4)),fY:.45*n(e((M-.12)/.5)),h:1-n(e((M-.7)/.25))})}return ge(d,y,.85)},fastplant(){let d=L(0),y=.8,S=-y*1.9;d.k(0,{ax:S}),d.k(.6,{ax:S+y*.6}),pe(d),re(d,y),Be(d);let z=d.c,O=z.ax+y*.85-.12;for(let h=1;h<=20;h++){let M=h/20,C=n(e((M-.16)/.22))*(1-n(e((M-.58)/.2)));d.k(.08,{ax:z.ax+y*1.6*M,ay:z.ay*(1-M)+.36*Math.sin(i*M)+.08*Math.sin(3*i*M)*-1,pit:Te*(1-n(M*4))+8*C,lean:16*C,bx:-.33+.13*n(M*2),h:n(e((M-.08)/.14))*(1-n(e((M-.78)/.15))),hx:.02,hz:.1,bw:C,bX:O,bY:0,bZ:.24})}return d.k(.06,{...Ft,ax:d.c.ax+y*.06}),ge(d,y,.8)},casper(){let d=L(0),y=.55,S=-.75;d.k(0,{ax:S}),d.k(.55,{ax:S+=y*.55}),pe(d),re(d,y),Be(d);let z=d.c;for(let h=1;h<=10;h++){let M=h/10;d.k(.07,{ax:z.ax+y*.7*M,ay:z.ay*(1-M)+.22*4*M*(1-M)*.8,cy:-p.ruota+(p.ruota-.045)*M,pit:Te*(1-M)+19*M,flip:-180*n(M*1.1),lift:.1*Math.sin(i*M),cx:-.36*M})}d.k(.12,{fx:.12,fy:-0,lift:.012,bx:-.3}),d.k(1.2,{ax:d.c.ax+.1,pit:21});let O=d.c;for(let h=1;h<=9;h++){let M=h/9;d.k(.075,{ax:O.ax+y*.7*M+.3*M,ay:.3*4*M*(1-M),cy:-.043-(p.ruota-.043)*M,pit:21*(1-M),flip:-180-180*n(M*1.15),lift:.14*Math.sin(i*M),cx:-.36*(1-M)})}return d.k(.03,{flip:-360,lift:0,...Ft}),ge(d,y*1.4,.8)},primo(){let d=L(0),y=.6,S=-.75;d.k(0,{ax:S}),d.k(.55,{ax:S+=y*.55});for(let O=1;O<=9;O++){let h=O/9;d.k(.07,{ax:S+y*.4*h,ay:.3*h*(1-h)*4*.8,cy:-p.ruota*(1-h),cz:.104*h*0,flip:-90*n(h),lift:.03+.1*Math.sin(i*h)+.068*h,fz:-0})}d.K.slice(-9).forEach((O,h)=>{O.ay+=.108*(h+1)/9}),d.k(.05,{ay:.108,lift:.1}),d.k(1.2,{ax:d.c.ax+.08,ay:.108});let z=d.c;for(let O=1;O<=9;O++){let h=O/9;d.k(.08,{ax:z.ax+y*.72*h+.25*h,ay:.108*(1-h)+.28*4*h*(1-h),cy:-p.ruota*h,flip:-90-270*n(h*1.1),lift:.1*(1-h)+.1*Math.sin(i*h)})}return d.k(.03,{flip:-360,lift:0,...Ft}),ge(d,y*1.5,.8)}},Pe=(d,y,S)=>Math.atan2(S?d:-d,Math.max(.05,y))/t;function zt(d,y,S,z,O={}){let h=S<y,M=g(Math.min(y,S)).p[1],C=O.v??.6,R=O.vx||0,N=d.c,V=wt=>Math.sqrt(C*C+2*m*Math.max(0,M-g(wt).p[1])),Y=[y],k=y,$=.01;for(;h?k>S:k<S;)k+=(h?-1:1)*V(k)*$,Y.push(k);Y[Y.length-1]=S;let j=Y.length-1,nt=j*$,at=Math.max(6,Math.round(nt/.04)),st=O.yaw0??O.yaw??0,_t=O.yaw??st;for(let wt=d.K.length?1:0;wt<=at;wt++){let Rt=wt/at,bt=Rt*j,pt=Math.min(j-1,Math.floor(bt)),rt=Y[pt]+(Y[pt+1]-Y[pt])*(bt-pt),Lt=g(rt),Dt=st+(_t-st)*n(e((Rt-(O.da||0))/((O.a||1)-(O.da||0))));d.k(wt?nt/at:0,{ax:h?z-R*nt*(1-Rt):z+R*nt*Rt,ay:Lt.p[1],az:Lt.p[2],tilt:Lt.t,yaw:Dt+Pe(R,V(rt),!h),pit:0,lean:0,cx:0,cy:-p.ruota,cz:0,tf:0,tr:0})}return d}let $t={};function I(d,y){if($t[d+y])return $t[d+y];let S=y*90,z=C=>{let R=He(C,y,"V");return{...R,yaw:S+R.yaw}},O=(C,R,N,V)=>Pt("V",90,C,R,N,V,w.cop),h=(C,R,N)=>qe("V",90,{yaw:C},R,N,w.cop),M={...{rock:()=>O({yaw:0,cx:-.08},["legno"],["rf"],[2,26]),axle:()=>z("5050"),5050:()=>z("5050"),50:()=>z("50"),ng:()=>z("ng"),smith:()=>z("smith"),feeble:()=>z("feeble"),crook:()=>z("crook"),lip:()=>z("lip"),disaster:()=>z("lip"),tail_:()=>z("tail"),blunt_:()=>h(y*12,-1,62),nb_:()=>h(y*168,1,-62),feeblef:()=>O({yaw:S*.5,cx:-p.asse},["tr","rr"],["rf"],[-6,14]),tail:()=>h(y*180,-1,13),nose:()=>h(0,1,-13),pick:()=>O({yaw:0,cx:p.asse},["tf","rf"],null,[-12,0]),pivot:()=>O({yaw:y*180,cx:-p.asse},["tr","rr"],null,[15,0]),blunt:()=>h(0,-1,63),nb:()=>h(y*180,1,-63)}[d]()};return delete M.luci,$t[d+y]=M}let b={50:H[50],ng:H.ng,crook:H.crook,tail_:H.tail,blunt_:H.blunt,nb_:H.nb,tail:H.tail,blunt:H.blunt,nb:H.nb,nose:H.nose,pick:H.ng,pivot:{bx:-.28},smith:H.smith},Q=["5050","50","ng","smith","feeble","crook","lip","tail_","blunt_","nb_"];function ht({c:d,sd:y=-1,fakie:S=!1,en:z="ollie",out:O="roll",fine:h,revert:M=0,pop:C=!1,gir:R=0,poi:N=null,mano:V=null,tieni:Y=.62}){let k=L(90),$=S?180*(R?-Math.sign(R):y):0,j=I(d,y),nt=Q.includes(d),at=nt?-y*.95:0,st=z!=="ollie"||C,_t=nt?.95:Y,wt=(nt?.55+_t+.45:0)*at,Rt=-wt/2,bt=st?.34:.16;if(delete j.luci,zt(k,2.1,bt,Rt,{yaw:$,v:st?1:.6,vx:at}),st){let ee=k.c;k.k(.1,{fx:.08,bx:-.33,pit:0,ax:ee.ax,ay:ee.ay+.02}),k.k(.06,{pit:22,ay:ee.ay+.06})}k.segna("centro",z==="ollie"?.1:0);let rt=St[z],Lt=st?.72:.4,Dt=j.yaw;S&&!["tail"].includes(d)&&(Dt=$+(R||0),(nt||d==="axle")&&(Dt=j.yaw+Math.round(($-j.yaw)/360)*360)),rt[0]&&(Dt=j.yaw),Xt(k,{ax:Rt+at*Lt*.7,ay:w.cop,az:0,tilt:0,...j,yaw:Dt},z==="bigspin"?Dt-$>0?"fshove":"shove":z==="bigflip"?"varial":z,st?x(Lt):d==="blunt"?.12:.06,Lt,{dopo:b[d]||{}}),V&&(k.K[k.K.length-1].h=0);let Vt=k.c.ax;if(nt?(k.k(_t*.5,{ax:Vt+at*_t*.5,pit:k.c.pit+1.5}),k.k(_t*.5,{ax:Vt+at*_t,pit:j.pit})):(k.k(_t*.5,{pit:j.pit+(d==="rock"?-3:1)}),k.k(_t*.5,{pit:j.pit})),N){let ee=I(N,y),Zt=ee.yaw;k.k(.34,{...ee,yaw:N==="tail"?y*180:Zt,ax:k.c.ax+at*.15,...b[N]||{}}),k.k(.5,{ax:k.c.ax})}k.segna("rientra");let ae=St[O],ce=h??y*180,Gt=ce,jt=O!=="roll",Ht=jt?.78:d==="blunt_"||d==="nb_"?.66:.46,Jt=g(jt?.62:.42);if(jt&&k.k(.12,{bx:-.33,fx:.08,pit:k.c.pit+(Math.abs(k.c.pit)>30?0:12)}),Xt(k,{ax:k.c.ax+at*Ht*.6,ay:Jt.p[1],az:Jt.p[2],tilt:Jt.t,yaw:Gt+Pe(at*.8,1.2,!0),pit:0,lean:0,cx:0,cy:-p.ruota,cz:0},O==="bigspin"?"shove":O,jt?.34:["rock","lip","disaster","feeblef","frock"].includes(d)?.1:d==="blunt_"||d==="nb_"?.2:.06,Ht),zt(k,jt?.62:.42,M?2.6:2.2,k.c.ax,{yaw0:Gt,yaw:Gt+(M?Math.sign(Gt||y)*180:0),da:.08,a:.62,v:1.2,vx:at*.8}),at){let ee=k.K.map(Ot=>Ot.ax),Zt=(Math.min(...ee)+Math.max(...ee))/2;k.K.forEach(Ot=>{Ot.ax-=Zt})}return k}let J=d=>{let{corpo:y=0,en:S="ollie",fakie:z=!1,alto:O=.7,presa:h=null,piega:M={},piedi:C=null,revert:R=0,lato:N=-1,sulTail:V=null,dx:Y=.5}=d,k=L(90),$=z?180*(y?-Math.sign(y):1):0,j=-Math.sign(y||0)*Y,nt=Math.sqrt(8*O/m),at=Math.sqrt(2*m*O)/.96,st=-j*nt/2,_t=St[S];zt(k,2.1,.1,st,{yaw:$,v:at,vx:j});let wt=k.c.yaw-$,Rt=k.c,bt=26,pt=g(.12);k.k(.05,{bx:-.3,fx:.1,pit:6,ay:Rt.ay+.06});let rt=k.c;k.segna("centro");for(let Dt=1;Dt<=bt;Dt++){let Vt=Dt/bt,ae=Math.sin(i*Vt),ce=e((Vt-.04)/(h?.42:.7)),Gt=_t[1]||_t[2]?n(e((Vt-.03)/.1))*(1-n(e((Vt-(h?.36:.62))/.1))):0,jt=Math.sin(i*e(Vt/(h?.42:.62))),Ht=h?n(e((Vt-(_t[1]||_t[2]?.4:.1))/.14))*(1-n(e((Vt-.78)/.14))):0,Jt=n(e((Vt-.18)/.25))*(1-n(e((Vt-.62)/.25))),ee=Math.sign(_t[2]),Zt={ax:rt.ax+j*nt*Vt,ay:rt.ay+(pt.p[1]-rt.ay)*Vt+4*O*Vt*(1-Vt),az:rt.az+(pt.p[2]-rt.az)*Vt+.24*ae,tilt:rt.tilt+(pt.t-rt.tilt)*Vt-(d.piano??18)*ae,yaw:$+wt*(1-Vt)+Pe(j,at,!0)*Vt+y*(Vt*.5+n(Vt)*.5),pit:6*(1-n(Vt*4))+(M.pit||0)*Jt,lean:(M.lean||0)*Jt,spin:_t[1]*(ce*.86+n(ce)*.14),flip:_t[2]*(ce*.88+n(ce)*.12),lift:.16*Gt,fx:.1+.07*n(Vt*3)+(ee?.1*jt*Gt:0),fz:ee*.16*jt*Gt,fy:0,bx:-.3+.1*n(Vt*3),bz:_t[1]?-.1*jt*Gt:0,h:Ht,hx:h?h[0]:0,hz:h?h[1]:.1};d.giu&&(Zt.tilt+=d.giu*n(Vt)),C&&Object.assign(Zt,C(Jt,Zt)),Dt===bt&&Object.assign(Zt,Ft,{lift:0,h:0,pit:0,lean:0,spin:_t[1],flip:_t[2]}),k.k(nt/bt,Zt)}if(d.giu&&k.K.slice(-1)[0].tilt,k.segna("rientra",-.18),V)return k;let Lt=$+y;return zt(k,.12,R?2.7:2.2,k.c.ax,{yaw0:Lt,yaw:Lt+(R?Math.sign(y)*180:0),da:.12,a:.62,v:at,vx:j}),d.giu&&k.K.forEach((Dt,Vt)=>{Vt>k.K.length-14&&(Dt.tilt+=d.giu)}),k},yt=(d,y,S,z=-1,O=0,h={})=>{let M=J({...d,sulTail:!0}),C=M.K.length,R=I(y,z),N=M.c.yaw,V=Math.floor(C-11),Y=M.K[V],k=M.K[C-1].t-Y.t;for(let at=V+1;at<C;at++){let st=(M.K[at].t-Y.t)/k,_t=n(st),wt=M.K[at],Rt=(pt,rt)=>pt+(rt-pt)*_t,bt=R.yaw+Math.round((N-R.yaw)/360)*360;wt.tilt=Rt(wt.tilt,0),wt.pit=Rt(wt.pit,R.pit),wt.lean=Rt(wt.lean,R.lean||0),wt.yaw=Rt(wt.yaw,bt),wt.cx=Rt(0,R.cx),wt.cy=Rt(-p.ruota,R.cy),wt.ax=wt.ax,wt.ay=Rt(wt.ay,w.cop),wt.az=Rt(wt.az,0),at===C-1&&Object.assign(wt,b[y]||{},h)}Object.assign(M.c,M.K[C-1]),delete M.c.arco,delete M.c.t;let $=Math.round(M.c.yaw/180)*180;M.k(.3,{pit:R.pit-2}),M.k(.3,{pit:R.pit});let j=g(.42),nt=S??$;return Xt(M,{ay:j.p[1],az:j.p[2],tilt:j.t,yaw:nt,pit:0,lean:0,cx:0,cy:-p.ruota,cz:0},"roll",.1,.46),zt(M,.42,2.2,M.c.ax,{yaw0:nt,yaw:O?nt-180:nt,da:.1,a:.6,v:1.1}),M},vt=({sd:d=-1,presa:y=[.05,-.1],fine:S=null,piega:z=0,unPiede:O=!1,fakie:h=!1,giro:M=180,duePrese:C=!1})=>{let R=L(90),N=h?180:0,V=30;zt(R,2.1,.16,0,{yaw:N,v:1.1}),R.segna("centro");let Y=R.c,k=g(.3),$=S??d*M;for(let j=1;j<=V;j++){let nt=j/V,at=n(e(nt/.4))*(1-n(e((nt-.62)/.38))),st=n(e((nt-.04)/.14))*(1-n(e((nt-.84)/.12)));R.k(1.9/V,{ax:-d*.12*at,ay:Y.ay+(k.p[1]-Y.ay)*nt+1*at,az:Y.az+(k.p[2]-Y.az)*nt-.06*at+.1*Math.sin(i*nt),tilt:Y.tilt+88*at,pit:z*at,yaw:N+$*n(e((nt-.3)/.45))-0,h:st,hx:y[0],hz:y[1],k:n(e((nt-.1)/.12))*(1-n(e((nt-.8)/.1))),kX:d*.1,kY:w.cop+.01,kZ:0,...O?{fy:.22*at,fx:.17+.16*at}:{}})}return R.segna("rientra",-.3),zt(R,.3,2.2,0,{yaw:R.c.yaw,v:1}),R},lt=({corpo:d=-180,piede:y="f",presa:S=[.02,.1],alto:z=.42,su_:O=null,fine:h,arco:M=0})=>{let C=L(90),R=24,N=y+"w",V=y+"X",Y=y+"Y",k=y+"Z";zt(C,2.1,.3,0,{yaw:0,v:.9});let $=C.c,j=g(.34),nt=O?I(O,-1):null;C.k(1e-4,{[V]:.16,[Y]:w.H+.012,[k]:-.2}),C.segna("centro");let at=nt?nt.yaw:d;for(let st=1;st<=R;st++){let _t=st/R,wt=n(e((_t-.04)/.2))*(1-n(e((_t-.5)/.28))),Rt=Math.sin(i*_t),bt=n(e((_t-.55)/.45)),pt=nt?[0,w.cop,0]:j.p;C.k(1.55/R,{ax:-.05*Rt,ay:$.ay+(pt[1]-$.ay)*_t+z*Rt+.1*Rt,az:$.az+(pt[2]-$.az)*_t+.26*Rt,tilt:$.tilt+((nt?0:j.t)-$.tilt)*bt-12*Rt,yaw:at*n(e((_t-.22)/.6)),pit:nt?nt.pit*bt:0,lean:M*Rt,cx:nt?nt.cx*bt:0,cy:nt?-p.ruota+(nt.cy+p.ruota)*bt:-p.ruota,[N]:wt,h:n(e((_t-.03)/.14))*(1-n(e((_t-.8)/.15))),hx:S[0],hz:S[1],...st===R&&nt?b[O]||{}:{}})}if(C.segna("rientra",nt?.5:-.3),nt){C.k(.28,{pit:nt.pit-2}),C.k(.28,{pit:nt.pit});let st=g(.42);Xt(C,{ay:st.p[1],az:st.p[2],tilt:st.t,yaw:h??at,pit:0,lean:0,cx:0,cy:-p.ruota,cz:0},"roll",.1,.46),zt(C,.42,2.2,0,{yaw:C.c.yaw,v:1.1})}else zt(C,.34,2.2,0,{yaw:C.c.yaw,v:1.1});return C},it=[0,.1],Mt=[.1,.1],Ut=[.02,-.1],F=[.1,-.1],ct=[-.08,-.1],mt=[-.4,0],xt=[.4,0],Et={"v-pump":()=>{let d=L(90);return zt(d,3.1,.75,0,{yaw:0,v:.2}),d.segna("rientra"),zt(d,.75,3.1,0,{yaw:0,v:.2}),d},"v-kickturn-b":()=>Yt(-1),"v-kickturn-f":()=>Yt(1),"sp-dropin":()=>{let d=L(90),y=I("tail",1);d.k(0,{ay:w.cop,...y,...H.tail,fx:.1,fy:0}),d.k(.7,{pit:y.pit+2}),d.segna("centro"),d.k(.25,{fx:.17,pit:y.pit+3});let S=d.c,z=g(.45);for(let O=1;O<=9;O++){let h=O/9;d.k(.05,{ay:S.ay+(z.p[1]-S.ay)*h*h,az:z.p[2]*h,tilt:z.t*n(h),pit:S.pit*(1-h),cx:S.cx*(1-n(h)),cy:S.cy+(-p.ruota-S.cy)*n(h),bx:-.33+.13*h})}return d.segna("rientra"),zt(d,.45,4,0,{yaw:d.c.yaw,v:1.1}),d},"v-tail":()=>ht({c:"tail",sd:1,fakie:!0,fine:180}),"sp-rock":()=>ht({c:"rock",fine:0}),"sp-axle":()=>ht({c:"axle"}),"v-nose":()=>ht({c:"nose",fine:0}),"v-pivot":()=>ht({c:"pivot"}),"v-rnr-b":()=>ht({c:"rock",fine:-180}),"v-rnr-f":()=>ht({c:"rock",fine:180}),"v-fakierock":()=>ht({c:"rock",fakie:!0,gir:-180,fine:0,sd:-1,frk:1}),"v-slash-f":()=>gt(1),"v-slash-b":()=>gt(-1),"v-feeblefakie":()=>ht({c:"feeblef",sd:1,fine:0}),"v-ollietofakie":()=>J({alto:.34}),"v-fakieollie":()=>J({fakie:!0,alto:.34}),"v-boneless":()=>lt({}),"sp-qblunt":()=>ht({c:"blunt",fine:0}),"v-noseblunt":()=>ht({c:"nb",sd:1,pop:!0,fine:180}),"v-ollie-f":()=>J({corpo:180,alto:.42}),"v-ollie-b":()=>J({corpo:-180,alto:.42}),"v-air-f":()=>J({corpo:180,presa:[-.04,.1],alto:.75}),"v-air-b":()=>J({corpo:-180,presa:Ut,alto:.75}),"v-texas":()=>lt({corpo:180,piede:"b",presa:mt,alto:.34}),"v-sweeper":()=>lt({corpo:-180,piede:"b",presa:xt,alto:.4,su_:"tail",arco:34}),"v-nosepick":()=>{let d=ht({c:"pick",fine:0,tieni:.9});return Ct(d,xt,.8,2.7),d},"v-indy":()=>J({corpo:-180,presa:it,alto:.8}),"v-mute":()=>J({corpo:-180,presa:Mt,alto:.8}),"v-lien":()=>J({corpo:180,presa:F,alto:.8,piega:{pit:14}}),"v-method":()=>J({corpo:-180,presa:Ut,alto:.85,piega:{lean:62,pit:8}}),"v-stale":()=>J({corpo:180,presa:ct,alto:.82}),"v-japan":()=>J({corpo:-180,presa:Mt,alto:.85,piega:{lean:55,pit:-10}}),"sp-handplant":()=>vt({}),"v-invert-tuck":()=>vt({presa:Mt,piega:26}),"v-invert-fakie":()=>vt({fine:0}),"v-invert-onefoot":()=>vt({unPiede:!0}),"v-invert-f":()=>vt({sd:1,presa:it}),"v-eggplant":()=>vt({sd:-1,presa:it}),"v-andrecht":()=>vt({sd:-1,presa:Ut,piega:-14}),"v-hohoplant":()=>{let d=vt({fine:0,piega:10});return d.due=1,d.K.forEach(y=>{y.h=0}),d},"v-elguerial":()=>vt({fakie:!0,fine:-360}),"v-miller":()=>vt({sd:1,presa:it,fine:360}),"v-nocomply":()=>{let d=ht({c:"tail",en:"shove",sd:1,fine:180}),y=.72;return d.K.forEach(S=>{S.fw=n(e((S.t-y)/.16))*(1-n(e((S.t-y-.52)/.24))),S.fX=.2,S.fY=w.H+.012+.16*n(e((S.t-y-.46)/.2)),S.fZ=-.24,S.fA=0}),d},"v-halfcab-b":()=>J({fakie:!0,corpo:-180,alto:.4}),"v-halfcab-f":()=>J({fakie:!0,corpo:180,alto:.4}),"v-fastplant":()=>lt({piede:"b",presa:it,alto:.5}),"v-tailgrab":()=>J({corpo:-180,presa:mt,alto:.8,piega:{pit:14}}),"v-nosegrab":()=>J({corpo:-180,presa:xt,alto:.8,piega:{pit:-14}}),"v-crailair":()=>J({corpo:180,presa:xt,alto:.8,piega:{pit:-10,lean:14}}),"v-roast":()=>J({corpo:180,presa:[-.02,-.1],alto:.82,piega:{lean:-10}}),"v-bigspin":()=>J({corpo:-180,en:"shove",alto:.5}),"v-fsflip":()=>J({corpo:180,en:"kick",alto:.52}),"v-bsflip":()=>J({corpo:-180,en:"kick",alto:.52}),"v-lien-tail":()=>yt({corpo:180,presa:F,alto:.75},"tail",180,1),"v-air-tail":()=>yt({corpo:-180,presa:Ut,alto:.75},"tail"),"v-bodyjar":()=>yt({corpo:-180,presa:xt,alto:.7,piega:{pit:14}},"tail"),"v-madonna":()=>yt({corpo:180,presa:F,alto:.8,piedi:d=>({fy:-.12*d,fz:.3*d,fx:.2})},"tail",180,1),"v-air-disaster":()=>yt({corpo:-180,presa:Ut,alto:.75},"disaster"),"v-indy-disaster":()=>yt({corpo:-180,presa:it,alto:.75},"disaster"),"v-boneless-disaster":()=>lt({su_:"disaster"}),"v-boneless-tail":()=>lt({su_:"tail"}),"v-boneless-axle":()=>lt({su_:"axle",fine:-180}),"v-sweeper-disaster":()=>lt({piede:"b",presa:xt,su_:"disaster",arco:34}),"v-fastplant-disaster":()=>lt({piede:"b",presa:it,su_:"disaster",alto:.5}),"v-kick-indy":()=>J({corpo:-180,en:"kick",presa:it,alto:.9}),"v-heel-indy":()=>J({corpo:-180,en:"heel",presa:it,alto:.9}),"v-varial-indy":()=>J({corpo:-180,en:"varial",presa:it,alto:.95}),"v-tre-indy":()=>J({corpo:-180,en:"tre",presa:it,alto:1}),"v-kick-melon":()=>J({corpo:-180,en:"kick",presa:Ut,alto:.9}),"v-indy-360":()=>J({corpo:-360,presa:it,alto:.95}),"v-cab-indy":()=>J({fakie:!0,corpo:-360,presa:it,alto:.95}),"v-stale-360":()=>J({corpo:360,presa:ct,alto:.95}),"v-540-tailgrab":()=>J({corpo:-540,presa:mt,alto:1.1}),"v-540-stale":()=>J({corpo:540,presa:ct,alto:1.1}),"v-540-varial":()=>J({corpo:-540,en:"shove",presa:it,alto:1.15,giu:0,piega:{lean:50}}),"v-540-kick":()=>J({corpo:-540,en:"kick",presa:Mt,alto:1.2,piega:{lean:50}}),"v-720-varial":()=>J({corpo:-720,en:"shove",presa:it,alto:1.25}),"v-judo":()=>J({corpo:-180,presa:Ut,alto:.85,piedi:d=>({fx:.17+.28*d,fz:.12*d,fy:.06*d})}),"v-airwalk":()=>J({corpo:-180,presa:xt,alto:.95,piedi:d=>({fx:.17+.16*d,fz:-.26*d,fy:.02*d,bx:-.2-.1*d,bz:.28*d,by:.02*d})}),"v-benihana":()=>J({corpo:-180,presa:mt,alto:.9,piedi:d=>({bz:-.12*d,by:-.3*d,bx:-.22+.02*d})}),"v-bsvarial":()=>J({corpo:-180,en:"shove",presa:null,alto:.75}),"v-saranwrap":()=>J({corpo:-180,presa:xt,alto:.9,piedi:(d,y)=>({fx:.2+.3*Math.sin(d*i),fz:.22*Math.sin(d*i*2),fy:.16*Math.sin(d*i)})}),"v-cab":()=>J({fakie:!0,corpo:-360,alto:.75}),"v-fscab":()=>J({fakie:!0,corpo:360,alto:.75}),"v-360-f":()=>J({corpo:360,alto:.75}),"v-360-b":()=>J({corpo:-360,alto:.75}),"v-fs540":()=>J({corpo:540,presa:[-.04,.1],alto:1.1}),"v-rodeo":()=>J({corpo:540,presa:F,alto:1.2,piega:{lean:-110}}),"v-540":()=>J({corpo:-540,presa:Mt,alto:1.15,piega:{lean:100}}),"v-720":()=>J({corpo:-720,presa:Mt,alto:1.3,piega:{lean:40}}),"v-900":()=>J({corpo:-900,presa:it,alto:1.45,piega:{lean:60}}),"v-1080":()=>J({corpo:-1080,presa:Mt,alto:1.6,piega:{lean:30}}),"v-crail":()=>{let d=ht({c:"tail_",sd:-1,pop:!0});return Ct(d,xt,1.1,2.9),d},"v-5050-tail":()=>ht({c:"5050",sd:-1,poi:"tail",fine:-180}),"v-smith-tail":()=>ht({c:"smith",sd:1,poi:"tail",fine:180}),"v-5050-50":()=>ht({c:"5050",sd:1,poi:"50",fine:180}),"v-halfcab-disaster":()=>ht({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-blunt":()=>ht({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-axle":()=>ht({c:"axle",fakie:!0,gir:-180,pop:!0,fine:180}),"v-halfcab-smith":()=>ht({c:"smith",sd:1,fakie:!0,gir:180,pop:!0,fine:-180}),"v-ollie-f-revert":()=>J({corpo:180,alto:.42,revert:1}),"v-ollie-b-revert":()=>J({corpo:-180,alto:.42,revert:1}),"v-air-f-revert":()=>J({corpo:180,presa:[-.04,.1],alto:.75,revert:1}),"v-air-b-revert":()=>J({corpo:-180,presa:Ut,alto:.75,revert:1}),"v-indy-revert":()=>J({corpo:-180,presa:it,alto:.8,revert:1}),"v-halfcab-disaster-revert":()=>ht({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0,revert:1}),"v-halfcab-blunt-shove":()=>ht({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"shove"}),"v-halfcab-blunt-kick":()=>ht({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"kick"})};function Ct(d,y,S,z){d.K.forEach(O=>{O.h=n(e((O.t-S)/.2))*(1-n(e((O.t-z+.2)/.2))),O.hx=y[0],O.hz=y[1]})}function Yt(d){let y=L(90),S=-d*.35;zt(y,3,.8,0,{yaw:0,v:.35,vx:S}),y.segna("centro"),pe(y);let z={...y.c},O=16,h=d*180+Pe(S,.5,!0);for(let M=1;M<=O;M++){let C=M/O;y.k(.85/O,{ax:z.ax+S*.2*C,yaw:z.yaw+(h-z.yaw)*n(C),pit:13*Math.sin(i*C)**.7,bx:-.2-.1*Math.sin(i*C)})}return Be(y),y.segna("rientra",-.1),zt(y,.8+2*p.asse,3,y.c.ax,{yaw:d*180,v:.5,vx:S}),y}function gt(d){let y=L(90),S=-d*1.15,z=18;zt(y,2.6,.45,-S*.5,{yaw:0,v:1.5,vx:S}),y.segna("centro"),pe(y);let O={...y.c},h=d*180+Pe(S,1.4,!0),M=I("50",d),C=g(.45+2*p.asse*.8);for(let R=1;R<=z;R++){let N=R/z,V=n(e(N/.42))*(1-n(e((N-.62)/.38))),Y=(k,$)=>k+($-k)*N;y.k(1/z,{ax:O.ax+S*N,ay:Y(O.ay,C.p[1]+p.r)+(w.cop+.06-Y(O.ay,C.p[1]+p.r))*V*.92,az:Y(O.az,C.p[2])*(1-.97*V),tilt:Y(O.tilt,C.t)*(1-.55*V),yaw:O.yaw+(h-O.yaw)*(N*.5+n(N)*.5),pit:16*V,lean:d*-4*V,bx:-.2-.1*V})}return Be(y),y.segna("rientra",-.1),zt(y,.55,2.7,y.c.ax,{yaw:d*180,v:1.5,vx:S}),y}let ne={rock:["rock",-1,0],axle:["axle",-1],5050:["5050",1],"5050b":["5050",-1],50:["50",1],tail:["tail",1,180],nose:["nose",-1,0],blunt:["blunt",-1,0],nb:["nb",1,180],disaster:["disaster",-1],disasterf:["disaster",1],feeble:["feeble",-1],smith:["smith",1],lipslide:["lip",-1],nosegrindf:["ng",1],nosegrind:["ng",-1],tailslidef:["tail_",1],tailslide:["tail_",-1]},kt=(d,y)=>d[2]??y*180;function It(d){if(Et[d])return Et[d]();let y=d.slice(2),S=y.match(/^(5050|50|smith|feeble|lipslide|nosegrind|tailslide|crook|disaster|bluntslide|nbslide)-([fb])$/);if(S){let $={lipslide:"lip",nosegrind:"ng",tailslide:"tail_",bluntslide:"blunt_",nbslide:"nb_"}[S[1]]||S[1],j=S[2]==="f"?1:-1;return ht({c:$,sd:j,pop:["lip","tail_","disaster","blunt_","nb_"].includes($)})}let z=y.match(/^(kick|heel|varial|tre|hard|shove)fakie$/);if(z)return J({en:z[1],alto:.5});let O=y.split("-"),h="ollie",M="roll",C=0,R=["shove","kick","heel","varial","bigspin","bigflip","tre"];R.includes(O[0])&&(h=O.shift()),O[O.length-1]==="revert"?(C=1,O.pop()):R.includes(O[O.length-1])&&O.length>1&&(M=O.pop());let N=ne[O.join("-")];if(!N)throw new Error("rampa sconosciuta: "+d);let[V,Y]=N,k=kt(N,Y);return ht({c:V,sd:Y,en:h,out:M,fine:M==="bigspin"?k+(k?Math.sign(k):-1)*180:k,revert:C,fakie:V==="tail"&&h==="ollie",pop:["lip","tail_","disaster","nb"].includes(V)})}let ie=d=>{if(/^v-/.test(d)||["sp-dropin","sp-rock","sp-axle","sp-qblunt","sp-handplant"].includes(d))return"V";if(/^sp-/.test(d))return"F";let y=d.split("-");return y.length<4?y[2]?"M":"F":/manual/.test(y[2])?"M":y[2][0]};function De(d){let y=d.split("-"),S={fs180:"bs180",bs180:"fs180",fs360:"bs360",bs360:"fs360",fsflip:"bsflip",bsflip:"fsflip",fsheel:"bsheel",bsheel:"fsheel"};if(y[0]==="s"){let O=Je(d);return O.P.switch=!0,O}if(y[0]!=="n"||y[2])return Je(d);let z=Je("n-"+(S[y[1]]||y[1]));return z.P.nollie=!0,z}function Je(d){let y=ie(d);if(y==="V")return{P:It(d),s:y};if(/^sp-/.test(d)){let R=At[d.slice(3)](),N=R.F;if(!N.some(V=>V.n==="aria")){let V=N.findIndex(Y=>Y.n==="atterra");N.splice(V,0,{n:"aria",t:Math.min(N[V].t-.4,N[V-1].t+.3+(V<2?.3:0))})}return{P:R,s:y}}let[S,z,O,h,M="roll"]=d.split("-"),C=S==="s"||S==="n"&&!O;return S={r:"r",s:"r",f:"f",n:O?"n":"f"}[S],O?/manual/.test(O)?(h&&h!=="f"&&h!=="b"&&(M=h),{P:Ee(S,z,O,M),s:y,specchio:C}):{P:Ae(S,z,O.slice(1),O[0],h,M),s:y,specchio:C}:{P:ke(S,z),s:y,specchio:C}}function ar(d,y){let S=K(d,y.tav,...y.tau),z=0,O=null,h=(N,V,Y)=>{for(let k of V){let $=Z(N,k),j=G(d,$)-(Y?k[3]:0);j<z&&(z=j,O=$)}};h(y.tav,f);for(let N of S)h(N,W),h(N,A,1);if(z>-.001)return null;let M=.002,C=[0,1,2].map(N=>{let V=[...O],Y=[...O];return V[N]+=M,Y[N]-=M,G(d,V)-G(d,Y)}),R=Math.hypot(...C)||1;return c(C,-z/R)}let Tn=[-1,-.97,-.86,-.62,-.36,-.12,.14,.4,.64,.84,.95,1.04].map(d=>d*.148),fo=[.0165,.0285,.0375,.041,.0405,.043,.048,.052,.052,.0435,.0305,.008],or=[.03,.055,.078,.086,.088,.08,.064,.052,.045,.039,.032,.024],xs=(d,y)=>{let S=0;for(;S<Tn.length-2&&Tn[S+1]<y;)S++;return d[S]+(d[S+1]-d[S])*e((y-Tn[S])/(Tn[S+1]-Tn[S]))},Un=[];for(let d=-20;d<=20;d++)for(let y=-4;y<=4;y++){let S=d*.0202,z=y/4*T(S);Un.push([S,U(S,z)+.0066,z],[S,U(S,z)-p.sotto,z])}function ci(d,y,S){let z=a(d.q),O=o(d.q,[0,1,0]),h=o(y.tav.q,[0,1,0]),M=.006*n((.985-Math.abs(O[0]*h[0]+O[1]*h[1]+O[2]*h[2]))/.06),C=Math.tan((d.f||0)*t),R=0,N=0,V=9,Y=0,k=$=>{let j=o(z,l($,c(d.p,-1)));if(j[2]<Tn[0]||j[2]>Tn[11])return;let nt=xs(fo,j[2]),at=Math.max(0,j[2]-.055)*C-M,st=xs(or,j[2]);Math.abs(j[0])>=nt||j[1]<=at+5e-4||j[1]>=at+st||(R=Math.max(R,j[1]-at),N=Math.max(N,at+st-j[1]))};for(let $ of Un)k(Z(y.tav,$));for(let $ of S){for(let j of W)k(Z($,j));for(let j of A)k(Z($,j))}return R}let Ei=.43,ve=d=>{let y=Math.hypot(...d)||1;return c(d,1/y)},hi=(d,y)=>[d[1]*y[2]-d[2]*y[1],d[2]*y[0]-d[0]*y[2],d[0]*y[1]-d[1]*y[0]],mn=(d,y)=>d[0]*y[0]+d[1]*y[1]+d[2]*y[2];function Zn(d,y){d=ve(d);let S=ve(hi(d,y)),z=hi(S,d),O=[S,d,z],h=S[0]+d[1]+z[2],M;if(h>0){let C=Math.sqrt(h+1)*2;M=[(d[2]-z[1])/C,(z[0]-S[2])/C,(S[1]-d[0])/C,C/4]}else if(S[0]>d[1]&&S[0]>z[2]){let C=Math.sqrt(1+S[0]-d[1]-z[2])*2;M=[C/4,(d[0]+S[1])/C,(z[0]+S[2])/C,(d[2]-z[1])/C]}else if(d[1]>z[2]){let C=Math.sqrt(1+d[1]-S[0]-z[2])*2;M=[(d[0]+S[1])/C,C/4,(z[1]+d[2])/C,(z[0]-S[2])/C]}else{let C=Math.sqrt(1+z[2]-S[0]-d[1])*2;M=[(z[0]+S[2])/C,(z[1]+d[2])/C,C/4,(S[1]-d[0])/C]}return M}function Ri(d,y,S,z){let O=[0,.082,-.08],h=d.length,M=d.map(pt=>[Z(pt.fr,O),Z(pt.re,O)]),C=z?pt=>pt:pt=>[pt[0],0,pt[2]],R=d.map(pt=>[C(o(pt.fr.q,[0,0,1])),C(o(pt.re.q,[0,0,1]))]),N=(pt,rt)=>{let Lt=Math.max(.6,rt*y),Dt=Math.ceil(Lt*2.5);return pt.map((Vt,ae)=>{let ce=0,Gt=pt[0].map(()=>0);for(let jt=-Dt;jt<=Dt;jt++){let Ht=Math.exp(-.5*(jt/Lt)**2),Jt=pt[Math.max(0,Math.min(h-1,ae+jt))];ce+=Ht;for(let ee=0;ee<Gt.length;ee++)Gt[ee]+=Jt[ee]*Ht}return Gt.map(jt=>jt/ce)})},V=M.map(([pt,rt])=>c(l(pt,rt),.5)),Y=N(V,.085),k=N(R.map(([pt,rt])=>l(ve(pt),ve(rt))),.06).map(ve),$=N(M.map(([pt,rt])=>C(l(pt,c(rt,-1)))),.06),j=[0,1].map(pt=>N(R.map(rt=>ve(rt[pt])),.05)),nt=V[0][1],at=z?N(N(d.map(pt=>ve(l(l(o(pt.fr.q,[0,.5,0]),o(pt.re.q,[0,.5,0])),[0,.42,0]))),.1).map(ve),.05).map(ve):d.map(()=>[0,1,0]),st=(S.find(pt=>pt.n==="stacca")||{t:.5}).t,_t=(S.find(pt=>pt.n==="atterra")||{t:9}).t,wt=(pt,rt,Lt,Dt)=>Math.exp(-(((pt-rt)/(pt<rt?Lt:Dt))**2)),Rt=d.map((pt,rt)=>{let Lt=rt/y,Dt=Y[rt][1]-nt,Vt=Lt-_t,ae=.092*wt(Lt,st+.03,.24,.1)-.025*wt(Lt,st+.24,.08,.12)+(Vt>-.1?.122*Math.exp(-Math.max(0,Vt-.13)*5.2)*Math.cos(Math.max(0,Vt-.13)*7.5)*n((Vt+.02)/.15):0)+.004*Math.sin(Lt*7.1),ce=ve($[rt]),Gt=.055*wt(Lt,st+.1,.2,.16)-.03*wt(Lt,_t+.1,.12,.25);if(z){let jt=.7-ae*.8;return l(l(Y[rt],c(at[rt],jt)),l(c(k[rt],-(.125+ae*.35)),c(ce,-Gt)))}return[Y[rt][0]-k[rt][0]*(.125+ae*.35)-ce[0]*Gt,nt+.765-ae+Dt*.6,Y[rt][2]-k[rt][2]*(.125+ae*.35)-ce[2]*Gt]}),bt=[0,1].map(pt=>{let rt=M[0][pt],Lt=[0,0,0],Dt=8,Vt=1/y/Dt,ae=[[0,0,0]];Lt=c(l(M[Math.min(1,h-1)][pt],c(M[0][pt],-1)),y);for(let ce=1;ce<h;ce++){for(let Gt=1;Gt<=Dt;Gt++){let jt=l(c(M[ce-1][pt],1-Gt/Dt),c(M[ce][pt],Gt/Dt)),Ht=c(l(M[ce][pt],c(M[ce-1][pt],-1)),y);for(let Jt=0;Jt<3;Jt++)Lt[Jt]+=(520*(jt[Jt]-rt[Jt])+20*(Ht[Jt]-Lt[Jt]))*Vt,rt=rt.slice(),rt[Jt]+=Lt[Jt]*Vt}ae.push(l(rt,c(M[ce][pt],-1)))}return ae});d.forEach((pt,rt)=>{let Lt=k[rt],Dt=ve($[rt]),Vt=rt/y,ae=.035*wt(Vt,st+.36,.12,.22),ce=ve(l(l(at[rt],c(Lt,.26)),c(Dt,ae*-4)));pt.bu={p:l(Rt[rt],c(at[rt],.02)),q:Zn(ce,ve(l(Lt,c(ce,-mn(Lt,ce)))))};for(let Gt of pt.mani){if(Gt.ferma||pt["av"+Gt.tipo[0]])continue;let jt=Gt.tipo==="presa",Ht=jt?Gt.dx?-1:1:mn(l(Gt.p,c(Rt[rt],-1)),Dt)>=0?1:-1,Jt=l(l(l(Rt[rt],c(ce,.45)),c(Dt,Ht*.17)),c(Lt,.09)),ee=.3,Zt=jt?[0,-.002,.034]:[0,.018,-.028],Ot=jt?[0,.05,.104]:[0,.052,.03],me=ve(l(Ot,c(Zt,-1))),se=Math.hypot(...l(Ot,c(Zt,-1)));if(jt||(Gt.dx=Ht<0),Gt.chiude<1){let tn=l(l(l(Rt[rt],c(Dt,Ht*.34)),c(ce,.1)),c(Lt,.2)),Ze=Gt.chiude;Gt.p=l(l(c(tn,1-Ze),c(Gt.p,Ze)),c(Lt,.1*Math.sin(i*Ze)))}let Re=[0,0,0,1],Fe,Ve,ye,Ne,Se;for(let tn=0;tn<4;tn++){Fe=l(Gt.p,o(Gt.q,l(Zt,c(o(Re,me),se)))),ye=l(Jt,c(Fe,-1));let Ze=Math.hypot(...ye);Ze>ee*1.97&&(ye=c(ye,ee*1.97/Ze),Ze=ee*1.97);let yn=c(ye,1/Ze);Ne=l(c(Dt,Ht),c(Lt,.35)),Ne=ve(l(Ne,c(yn,-mn(Ne,yn)))),Ve=l(Fe,l(c(ye,.5),c(Ne,Math.sqrt(Math.max(0,ee*ee-Ze*Ze/4))))),Se=ve(l(Ve,c(Fe,-1)));let vs=o(a(Gt.q),Se),ui=hi(me,vs),go=Math.hypot(...ui),Gh=Math.atan2(go,mn(me,vs)),Hl=Math.min(Gh*.85,52*t);if(go>1e-4){let _o=Math.sin(Hl/2)/go;Re=[ui[0]*_o,ui[1]*_o,ui[2]*_o,Math.cos(Hl/2)]}}let Me=ve(l(l(Fe,ye),c(Ve,-1)));pt["pa"+Gt.tipo[0]]={p:l(Gt.p,o(Gt.q,Zt)),q:s(Gt.q,Re),s:Gt.s},pt["av"+Gt.tipo[0]]={p:Fe,q:Zn(Se,ve(l(Ne,c(Se,-mn(Ne,Se))))),s:Gt.s},pt["om"+Gt.tipo[0]]={p:Ve,q:Zn(Me,ve(l(Ne,c(Me,-mn(Ne,Me))))),s:Gt.s}}[["fr","sf","cf","of",1],["re","sr","cr","or",-1]].forEach(([Gt,jt,Ht,Jt,ee],Zt)=>{let Ot=M[rt][Zt],me=l(l(Rt[rt],c(Dt,ee*.1)),c(at[rt],ee*ae)),se=l(me,c(Ot,-1)),Re=Math.hypot(...se),Fe=Ei*2*.988,Ve=.34;Re>Fe&&(se=c(se,Fe/Re),me=l(Ot,se),Re=Fe),Re<Ve&&(se=c(se,Ve/Re),me=l(Ot,se),Re=Ve);let ye=c(se,1/Re),Ne=1-Re/(Ei*2),Se=l(l(c(j[Zt][rt],.75),c(Lt,.5)),c(Dt,ee*(.2+Ne*.9)));Se=ve(l(Se,c(ye,-mn(Se,ye))));let Me=l(Ot,l(c(se,.5),c(Se,Math.sqrt(Math.max(0,Ei*Ei-Re*Re/4))))),tn=ve(l(Me,c(Ot,-1)));pt[jt]={p:Ot,q:Zn(tn,ve(l(Se,c(tn,-mn(Se,tn))))),f:Math.min(1,Math.max(0,(Ne-.02)/.32))};let Ze=ve(l(me,c(Me,-1)));pt[Ht]={p:Me,q:Zn(Ze,ve(l(Se,c(Ze,-mn(Se,Ze)))))};let yn=bt[Zt][rt],vs=Math.hypot(...yn);vs>.03&&(yn=c(yn,.03/vs)),yn=[yn[0],yn[1]*.5,yn[2]];let ui=ve(l(tn,c(yn,-5)));pt[Jt]={p:l(Ot,yn),q:Zn(ui,ve(l(Se,c(ui,-mn(Se,ui)))))}})})}function po(d,y=24,S){let{P:z,s:O,specchio:h}=De(d),M=z.K[z.K.length-1].t,C=Math.round(M*y),R=[];for(let V=0;V<=C;V++)R.push(Bt(z,V/y));let N=Math.round(y/6);for(let V=0;V<12;V++){let Y=R.map(k=>ar(O,k));if(Y.every(k=>!k))break;R.forEach((k,$)=>{let j=0,nt=null;for(let at=-N;at<=N;at++)if(Y[$+at]){let st=.5+.5*Math.cos(i*at/(N+1)),_t=Math.hypot(...Y[$+at])*st;_t>j&&(j=_t,nt=c(Y[$+at],st))}if(nt)for(let at of[k.tav,k.fr,k.re,...k.mani.filter(st=>st.tipo==="presa"&&!st.ferma)])at.p=l(at.p,nt)})}for(let V of R)[V.tf,V.tr]=K(O,V.tav,...V.tau),delete V.tau;for(let V of["fr","re"])for(let Y=0;Y<6;Y++){let k=R.map(j=>ci(j[V],j,[j.tf,j.tr]));if(S&&S(V,Y,k),Math.max(...k)<.0015)break;let $=Math.max(1,Math.round(y/14));R.forEach((j,nt)=>{let at=0;for(let st=-$;st<=$;st++)k[nt+st]>8e-4&&(at=Math.max(at,k[nt+st]*(.5+.5*Math.cos(i*st/($+1)))));at&&(j[V].p=l(j[V].p,c(o(j[V].q,[0,1,0]),at)))})}for(let V of["fr","re"])for(let Y=0;Y<8;Y++){let k=R.map(bt=>ci(bt[V],bt,[bt.tf,bt.tr])),$=k.map((bt,pt)=>bt>.006?pt:-1).filter(bt=>bt>=0);if(!$.length)break;let j=$[0],nt=$.filter((bt,pt)=>bt-j<=pt+2),at=null;for(let bt of[[0,0,1],[0,0,-1],[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,.7,.7],[0,.7,-.7],[.7,.7,0],[-.7,.7,0],[0,-.7,.7],[0,-.7,-.7]]){let pt=0;for(let rt of nt){let Lt=R[rt],Dt=o(Lt.tav.q,bt),Vt=.005;for(;Vt<.3&&ci({...Lt[V],p:l(Lt[V].p,c(Dt,Vt))},Lt,[Lt.tf,Lt.tr])>.001;)Vt+=.005;pt=Math.max(pt,Vt)}(!at||pt<at[0])&&(at=[pt,bt])}let st=Math.max(2,Math.round(y/9)),[_t,wt]=at,Rt=nt[nt.length-1];R.forEach((bt,pt)=>{let rt=pt<j?j-pt:pt>Rt?pt-Rt:0;rt<=st&&(bt[V].p=l(bt[V].p,c(o(bt.tav.q,wt),_t*(.5+.5*Math.cos(i*rt/(st+1))))))}),S&&S(V,"lato "+wt+" "+_t.toFixed(3)+" fot "+j+"-"+Rt,k)}return Ri(R,y,z.F,O==="V"),{k:d,s:O,specchio:!!h,fps:y,durata:M,fasi:z.F,f:R}}return{dentro:ci,film:po,passi:d=>{let{P:y,s:S,specchio:z}=De(d);return{s:S,specchio:!!z,durata:y.K[y.K.length-1].t,fasi:y.F,fakie:Math.round(y.c.yaw/180)%2===0}},fuori:G,luci:dt,trucks:K,appoggia:Pt,GR:He,COP:I,LEGNO:f,pista:De,posa:Bt,T:p,Q:w,H:v,GIRI:St,scena:ie,qm:s,qa:r,qv:o}})});var U0={};Jh(U0,{film:()=>N0,mostra:()=>D0});var xc=0,Jo=1,vc=2;var qs=1,pa=2,us=3,Si=0,cn=1,bn=2,Ui=0,fs=1,$o=2,Ko=3,Qo=4,yc=5;var Fi=100,Mc=101,Sc=102,bc=103,wc=104,Tc=200,Ac=201,Ec=202,Rc=203,jo=204,tl=205,Cc=206,Ic=207,Pc=208,Lc=209,Dc=210,Nc=211,Uc=212,Fc=213,Oc=214,Or=0,Br=1,zr=2,es=3,kr=4,Vr=5,Gr=6,Hr=7,el=0,Bc=1,zc=2,Wn=0,nl=1,il=2,sl=3,rl=4,al=5,Ys=6,ol=7;var ll=300,ri=301,bi=302,Zs=303,Js=304,ns=1e3,Bn=1001,Wr=1002,Oe=1003,ma=1004;var cl=1005;var rn=1006,kc=1007;var Oi=1008;var pn=1009,hl=1010,ul=1011,ds=1012,ga=1013,Ln=1014,wn=1015,Dn=1016,_a=1017,xa=1018,Bi=1020,fl=35902,dl=35899,pl=1021,ml=1022,Nn=1023,Vn=1026,Xn=1027,gl=1028,va=1029,wi=1030,ya=1031;var Ma=1033,$s=33776,Ks=33777,Qs=33778,js=33779,Sa=35840,ba=35841,wa=35842,Ta=35843,Aa=36196,Ea=37492,Ra=37496,Ca=37488,Ia=37489,tr=37490,Pa=37491,La=37808,Da=37809,Na=37810,Ua=37811,Fa=37812,Oa=37813,Ba=37814,za=37815,ka=37816,Va=37817,Ga=37818,Ha=37819,Wa=37820,Xa=37821,qa=36492,Ya=36494,Za=36495,Ja=36283,$a=36284,er=36285,Ka=36286;var ws=2300,Xr=2301,Nr=2302,Go=2303,Ho=2400,Wo=2401,Xo=2402;var Vc=3200;var Qa=0,Gc=1,ai="",en="srgb",Ts="srgb-linear",As="linear",xe="srgb";var Ur=7680;var Hc=519,Wc=512,Xc=513,qc=514,_l=515,Yc=516,Zc=517,xl=518,vl=519,Jc=35044,ja=35048;var yl="300 es",Sn=2e3,is=2001;function Qh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var jh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jh.Float16Array=Float16Array);function tu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $c(){let i=ss("canvas");return i.style.display="block",i}var Xl={},rs=null;function Ml(...i){let t="THREE."+i.shift();rs?rs("log",t,...i):console.log(t,...i)}function Kc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=Kc(i);let t="THREE."+i.shift();if(rs)rs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Kc(i);let t="THREE."+i.shift();if(rs)rs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){let t=i.join(" ");t in Xl||(Xl[t]=!0,Qt(...i))}function Qc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jc={[Or]:Or,[zr]:Gr,[kr]:kr,[es]:Vr,[Br]:Br,[Gr]:zr,[Hr]:Hr,[Vr]:es},Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},$e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xo=Math.PI/180,qr=180/Math.PI;function nr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function de(i,t,e){return Math.max(t,Math.min(e,i))}function eu(i,t){return(i%t+t)%t}function vo(i,t,e){return(1-e)*i+e*t}function to(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Sl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var he=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],m=r[a+0],x=r[a+1],v=r[a+2],w=r[a+3];if(p!==w||l!==m||c!==x||u!==v){let g=l*m+c*x+u*v+p*w;g<0&&(m=-m,x=-x,v=-v,w=-w,g=-g);let _=1-o;if(g<.9995){let E=Math.acos(g),L=Math.sin(E);_=Math.sin(_*E)/L,o=Math.sin(o*E)/L,l=l*_+m*o,c=c*_+x*o,u=u*_+v*o,p=p*_+w*o}else{l=l*_+m*o,c=c*_+x*o,u=u*_+v*o,p=p*_+w*o;let E=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=E,c*=E,u*=E,p*=E}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],m=r[a+1],x=r[a+2],v=r[a+3];return t[e]=o*v+u*p+l*x-c*m,t[e+1]=l*v+u*m+c*p-o*x,t[e+2]=c*v+u*x+o*m-l*p,t[e+3]=u*v-o*p-l*m-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),m=l(n/2),x=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=m*u*p+c*x*v,this._y=c*x*p-m*u*v,this._z=c*u*v+m*x*p,this._w=c*u*p-m*x*v;break;case"YXZ":this._x=m*u*p+c*x*v,this._y=c*x*p-m*u*v,this._z=c*u*v-m*x*p,this._w=c*u*p+m*x*v;break;case"ZXY":this._x=m*u*p-c*x*v,this._y=c*x*p+m*u*v,this._z=c*u*v+m*x*p,this._w=c*u*p-m*x*v;break;case"ZYX":this._x=m*u*p-c*x*v,this._y=c*x*p+m*u*v,this._z=c*u*v-m*x*p,this._w=c*u*p+m*x*v;break;case"YZX":this._x=m*u*p+c*x*v,this._y=c*x*p+m*u*v,this._z=c*u*v-m*x*p,this._w=c*u*p-m*x*v;break;case"XZY":this._x=m*u*p-c*x*v,this._y=c*x*p-m*u*v,this._z=c*u*v+m*x*p,this._w=c*u*p+m*x*v;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],p=e[10],m=n+o+p;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>p){let x=2*Math.sqrt(1+n-o-p);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>p){let x=2*Math.sqrt(1+o-n-p);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+p-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ql.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ql.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yo.copy(this).projectOnVector(t),this.sub(yo)}reflect(t){return this.sub(yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yo=new tt,ql=new an,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],m=n[2],x=n[5],v=n[8],w=s[0],g=s[3],_=s[6],E=s[1],L=s[4],P=s[7],U=s[2],T=s[5],f=s[8];return r[0]=a*w+o*E+l*U,r[3]=a*g+o*L+l*T,r[6]=a*_+o*P+l*f,r[1]=c*w+u*E+p*U,r[4]=c*g+u*L+p*T,r[7]=c*_+u*P+p*f,r[2]=m*w+x*E+v*U,r[5]=m*g+x*L+v*T,r[8]=m*_+x*P+v*f,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=u*a-o*c,m=o*l-u*r,x=c*r-a*l,v=e*p+n*m+s*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/v;return t[0]=p*w,t[1]=(s*c-u*n)*w,t[2]=(o*n-s*a)*w,t[3]=m*w,t[4]=(u*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=x*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mo.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mo.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Mo=new te,Yl=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zl=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function su(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?As:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:As,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Yl,fromXYZ:Zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var fe=su();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ki,Yr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ki===void 0&&(ki=ss("canvas")),ki.width=t.width,ki.height=t.height;let s=ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ti(e[n]/255)*255):e[n]=ti(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ru=0,as=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(So(s[a].image)):r.push(So(s[a]))}else r=So(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function So(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var au=0,bo=new tt,on=class i extends Gn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=rn,a=Oi,o=Nn,l=pn,c=i.DEFAULT_ANISOTROPY,u=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=nr(),this.name="",this.source=new as(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ll)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ns:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ns:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ll;on.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],p=l[8],m=l[1],x=l[5],v=l[9],w=l[2],g=l[6],_=l[10];if(Math.abs(u-m)<.01&&Math.abs(p-w)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+m)<.1&&Math.abs(p+w)<.1&&Math.abs(v+g)<.1&&Math.abs(c+x+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,P=(x+1)/2,U=(_+1)/2,T=(u+m)/4,f=(p+w)/4,A=(v+g)/4;return L>P&&L>U?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=T/n,r=f/n):P>U?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=T/s,r=A/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=f/r,s=A/r),this.set(n,s,r,e),this}let E=Math.sqrt((g-v)*(g-v)+(p-w)*(p-w)+(m-u)*(m-u));return Math.abs(E)<.001&&(E=1),this.x=(g-v)/E,this.y=(p-w)/E,this.z=(m-u)/E,this.w=Math.acos((c+x+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zr=class extends Gn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new as(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Zr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Es=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jr=class extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,p,m,x,v,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,p,m,x,v,w,g)}set(t,e,n,s,r,a,o,l,c,u,p,m,x,v,w,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=p,_[14]=m,_[3]=x,_[7]=v,_[11]=w,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*u,x=a*p,v=o*u,w=o*p;e[0]=l*u,e[4]=-l*p,e[8]=c,e[1]=x+v*c,e[5]=m-w*c,e[9]=-o*l,e[2]=w-m*c,e[6]=v+x*c,e[10]=a*l}else if(t.order==="YXZ"){let m=l*u,x=l*p,v=c*u,w=c*p;e[0]=m+w*o,e[4]=v*o-x,e[8]=a*c,e[1]=a*p,e[5]=a*u,e[9]=-o,e[2]=x*o-v,e[6]=w+m*o,e[10]=a*l}else if(t.order==="ZXY"){let m=l*u,x=l*p,v=c*u,w=c*p;e[0]=m-w*o,e[4]=-a*p,e[8]=v+x*o,e[1]=x+v*o,e[5]=a*u,e[9]=w-m*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let m=a*u,x=a*p,v=o*u,w=o*p;e[0]=l*u,e[4]=v*c-x,e[8]=m*c+w,e[1]=l*p,e[5]=w*c+m,e[9]=x*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let m=a*l,x=a*c,v=o*l,w=o*c;e[0]=l*u,e[4]=w-m*p,e[8]=v*p+x,e[1]=p,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=x*p+v,e[10]=m-w*p}else if(t.order==="XZY"){let m=a*l,x=a*c,v=o*l,w=o*c;e[0]=l*u,e[4]=-p,e[8]=c*u,e[1]=m*p+w,e[5]=a*u,e[9]=x*p-v,e[2]=v*p-x,e[6]=o*u,e[10]=w*p+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ou,t,lu)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),fi.crossVectors(n,gn),fi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),fi.crossVectors(n,gn)),fi.normalize(),cr.crossVectors(gn,fi),s[0]=fi.x,s[4]=cr.x,s[8]=gn.x,s[1]=fi.y,s[5]=cr.y,s[9]=gn.y,s[2]=fi.z,s[6]=cr.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],m=n[9],x=n[13],v=n[2],w=n[6],g=n[10],_=n[14],E=n[3],L=n[7],P=n[11],U=n[15],T=s[0],f=s[4],A=s[8],W=s[12],D=s[1],G=s[5],X=s[9],B=s[13],q=s[2],Z=s[6],et=s[10],K=s[14],dt=s[3],ot=s[7],ft=s[11],Pt=s[15];return r[0]=a*T+o*D+l*q+c*dt,r[4]=a*f+o*G+l*Z+c*ot,r[8]=a*A+o*X+l*et+c*ft,r[12]=a*W+o*B+l*K+c*Pt,r[1]=u*T+p*D+m*q+x*dt,r[5]=u*f+p*G+m*Z+x*ot,r[9]=u*A+p*X+m*et+x*ft,r[13]=u*W+p*B+m*K+x*Pt,r[2]=v*T+w*D+g*q+_*dt,r[6]=v*f+w*G+g*Z+_*ot,r[10]=v*A+w*X+g*et+_*ft,r[14]=v*W+w*B+g*K+_*Pt,r[3]=E*T+L*D+P*q+U*dt,r[7]=E*f+L*G+P*Z+U*ot,r[11]=E*A+L*X+P*et+U*ft,r[15]=E*W+L*B+P*K+U*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],p=t[6],m=t[10],x=t[14],v=t[3],w=t[7],g=t[11],_=t[15],E=l*x-c*m,L=o*x-c*p,P=o*m-l*p,U=a*x-c*u,T=a*m-l*u,f=a*p-o*u;return e*(w*E-g*L+_*P)-n*(v*E-g*U+_*T)+s*(v*L-w*U+_*f)-r*(v*P-w*T+g*f)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],p=t[9],m=t[10],x=t[11],v=t[12],w=t[13],g=t[14],_=t[15],E=e*o-n*a,L=e*l-s*a,P=e*c-r*a,U=n*l-s*o,T=n*c-r*o,f=s*c-r*l,A=u*w-p*v,W=u*g-m*v,D=u*_-x*v,G=p*g-m*w,X=p*_-x*w,B=m*_-x*g,q=E*B-L*X+P*G+U*D-T*W+f*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/q;return t[0]=(o*B-l*X+c*G)*Z,t[1]=(s*X-n*B-r*G)*Z,t[2]=(w*f-g*T+_*U)*Z,t[3]=(m*T-p*f-x*U)*Z,t[4]=(l*D-a*B-c*W)*Z,t[5]=(e*B-s*D+r*W)*Z,t[6]=(g*P-v*f-_*L)*Z,t[7]=(u*f-m*P+x*L)*Z,t[8]=(a*X-o*D+c*A)*Z,t[9]=(n*D-e*X-r*A)*Z,t[10]=(v*T-w*P+_*E)*Z,t[11]=(p*P-u*T-x*E)*Z,t[12]=(o*W-a*G-l*A)*Z,t[13]=(e*G-n*W+s*A)*Z,t[14]=(w*L-v*U-g*E)*Z,t[15]=(u*U-p*L+m*E)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,p=o+o,m=r*c,x=r*u,v=r*p,w=a*u,g=a*p,_=o*p,E=l*c,L=l*u,P=l*p,U=n.x,T=n.y,f=n.z;return s[0]=(1-(w+_))*U,s[1]=(x+P)*U,s[2]=(v-L)*U,s[3]=0,s[4]=(x-P)*T,s[5]=(1-(m+_))*T,s[6]=(g+E)*T,s[7]=0,s[8]=(v+L)*f,s[9]=(g-E)*f,s[10]=(1-(m+w))*f,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length(),o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);let c=1/a,u=1/o,p=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=p,An.elements[9]*=p,An.elements[10]*=p,e.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,u=2*r/(e-t),p=2*r/(n-s),m=(e+t)/(e-t),x=(n+s)/(n-s),v,w;if(l)v=r/(a-r),w=a*r/(a-r);else if(o===Sn)v=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===is)v=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=p,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Sn,l=!1){let c=this.elements,u=2/(e-t),p=2/(n-s),m=-(e+t)/(e-t),x=-(n+s)/(n-s),v,w;if(l)v=1/(a-r),w=a/(a-r);else if(o===Sn)v=-2/(a-r),w=-(a+r)/(a-r);else if(o===is)v=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=p,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vi=new tt,An=new Ue,ou=new tt(0,0,0),lu=new tt(1,1,1),fi=new tt,cr=new tt,gn=new tt,Jl=new Ue,$l=new an,ei=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],m=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $l.setFromEuler(this),this.setFromQuaternion($l,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cu=0,Kl=new tt,Gi=new an,Jn=new Ue,hr=new tt,ys=new tt,hu=new tt,uu=new an,Ql=new tt(1,0,0),jl=new tt(0,1,0),tc=new tt(0,0,1),ec={type:"added"},fu={type:"removed"},Hi={type:"childadded",child:null},wo={type:"childremoved",child:null},To=!0,Ao=!0,dn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cu++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new ei,n=new an,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new te}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=To,this.matrixWorldAutoUpdate=Ao,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(t,e){return Gi.setFromAxisAngle(t,e),this.quaternion.premultiply(Gi),this}rotateX(t){return this.rotateOnAxis(Ql,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(tc,t)}translateOnAxis(t,e){return Kl.copy(t).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ql,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(tc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(ys,hr,this.up):Jn.lookAt(hr,ys,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),Gi.setFromRotationMatrix(Jn),this.quaternion.premultiply(Gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ec),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fu),wo.child=t,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ec),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,hu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),p=a(t.shapes),m=a(t.skeletons),x=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),m.length>0&&(n.skeletons=m),x.length>0&&(n.animations=x),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),To}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),To=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ao}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ao=t}};dn.DEFAULT_UP=new tt(0,1,0);var kn=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},du={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let g=e.getJointPose(w,n),_=this._getHandJoint(c,w);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],m=u.position.distanceTo(p.position),x=.02,v=.005;c.inputState.pinching&&m>x+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=x-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(du)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},Ci={h:0,s:0,l:0};function Eo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=eu(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eo(a,r,t+1/3),this.g=Eo(a,r,t),this.b=Eo(a,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ti(t.r),this.g=ti(t.g),this.b=ti(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return fe.workingToColorSpace(Ke.copy(this),t),Math.round(de(Ke.r*255,0,255))*65536+Math.round(de(Ke.g*255,0,255))*256+Math.round(de(Ke.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(Ke.copy(this),e);let n=Ke.r,s=Ke.g,r=Ke.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=en){fe.workingToColorSpace(Ke.copy(this),t);let e=Ke.r,n=Ke.g,s=Ke.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(Ci),En.s===0&&(En.h=Ci.h),Ci.s===0&&(Ci.h=En.h);let n=vo(En.h,Ci.h,e),s=vo(En.s,Ci.s,e),r=vo(En.l,Ci.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new ue;ue.NAMES=th;var Cs=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rn=new tt,$n=new tt,Ro=new tt,Kn=new tt,Wi=new tt,Xi=new tt,nc=new tt,Co=new tt,Io=new tt,Po=new tt,Lo=new Ce,Do=new Ce,No=new Ce,Is=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),$n.subVectors(n,e),Ro.subVectors(t,e);let a=Rn.dot(Rn),o=Rn.dot($n),l=Rn.dot(Ro),c=$n.dot($n),u=$n.dot(Ro),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let m=1/p,x=(c*l-o*u)*m,v=(a*u-o*l)*m;return r.set(1-x-v,v,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lo.setScalar(0),Do.setScalar(0),No.setScalar(0),Lo.fromBufferAttribute(t,e),Do.fromBufferAttribute(t,n),No.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lo,r.x),a.addScaledVector(Do,r.y),a.addScaledVector(No,r.z),a}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),$n.subVectors(t,e),Rn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),Co.subVectors(t,n);let l=Wi.dot(Co),c=Xi.dot(Co);if(l<=0&&c<=0)return e.copy(n);Io.subVectors(t,s);let u=Wi.dot(Io),p=Xi.dot(Io);if(u>=0&&p<=u)return e.copy(s);let m=l*p-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Wi,a);Po.subVectors(t,r);let x=Wi.dot(Po),v=Xi.dot(Po);if(v>=0&&x<=v)return e.copy(r);let w=x*c-l*v;if(w<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Xi,o);let g=u*v-x*p;if(g<=0&&p-u>=0&&x-v>=0)return nc.subVectors(r,s),o=(p-u)/(p-u+(x-v)),e.copy(s).addScaledVector(nc,o);let _=1/(g+w+m);return a=w*_,o=m*_,e.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gi=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ms),fr.subVectors(this.max,Ms),qi.subVectors(t.a,Ms),Yi.subVectors(t.b,Ms),Zi.subVectors(t.c,Ms),!Uo(pu,qi,Yi,Zi,fr)))return!1;di.subVectors(Yi,qi),pi.subVectors(Zi,Yi),Ii.subVectors(qi,Zi);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ii.z,Ii.y,di.z,0,-di.x,pi.z,0,-pi.x,Ii.z,0,-Ii.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ii.y,Ii.x,0];return Uo(e,qi,Yi,Zi,fr)?(dr.crossVectors(di,pi),e=[dr.x,dr.y,dr.z],Uo(e,qi,Yi,Zi,fr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Qn=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Cn=new tt,ur=new gi,qi=new tt,Yi=new tt,Zi=new tt,di=new tt,pi=new tt,Ii=new tt,Ms=new tt,fr=new tt,dr=new tt,Pi=new tt,pu=[1,0,0,0,1,0,0,0,1];function Uo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),u=n.dot(Pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Ge=new tt,pr=new he,mu=0,Ye=class extends Gn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jc,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?Sl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.array)}};var Ps=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},gu=new gi,Ss=new tt,Fo=new tt,ls=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Fo)),this.expandByPoint(Ss.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},_u=0,Mn=new Ue,Oo=new dn,Ji=new tt,_n=new gi,bs=new gi,Fn=new tt,mr=new tt,gr=new tt,Pn=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qh(t)?Ls:Ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Oo.lookAt(t),Oo.updateMatrix(),this.applyMatrix4(Oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,_n.min),gr.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(mr),this.boundingBox.expandByPoint(gr)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];bs.setFromBufferAttribute(o),this.morphTargetsRelative?(mr.addVectors(_n.min,bs.min),gr.addVectors(_n.max,bs.max),_n.expandByPoint(mr),_n.expandByPoint(gr)):(_n.expandByPoint(bs.min),_n.expandByPoint(bs.max))}_n.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Fn.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(t,c),Fn.add(Ji)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let W=0;W<n.count;W++)o[W]=new tt,l[W]=new tt;let u=new tt,p=new tt,m=new tt,x=new he,v=new he,w=new he,g=new tt,_=new tt;function E(W,D,G){c[W]=c[D]=c[G]=1,u.fromBufferAttribute(n,W),p.fromBufferAttribute(n,D),m.fromBufferAttribute(n,G),x.fromBufferAttribute(r,W),v.fromBufferAttribute(r,D),w.fromBufferAttribute(r,G),p.sub(u),m.sub(u),v.sub(x),w.sub(x);let X=1/(v.x*w.y-w.x*v.y);isFinite(X)&&(g.copy(p).multiplyScalar(w.y).addScaledVector(m,-v.y).multiplyScalar(X),_.copy(m).multiplyScalar(v.x).addScaledVector(p,-w.x).multiplyScalar(X),o[W].add(g),o[D].add(g),o[G].add(g),l[W].add(_),l[D].add(_),l[G].add(_))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let W=0,D=L.length;W<D;++W){let G=L[W],X=G.start,B=G.count;for(let q=X,Z=Math.min(t.count,X+B);q<Z;q+=3)E(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let P=new tt,U=new tt,T=new tt,f=new tt;function A(W){T.fromBufferAttribute(s,W),f.copy(T);let D=o[W];P.copy(D),P.sub(T.multiplyScalar(T.dot(D))).normalize(),P.lengthSq()===0&&(Math.abs(f.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(f,P).normalize()),U.crossVectors(f,D);let X=U.dot(l[W])<0?-1:1;a.setXYZW(W,P.x,P.y,P.z,X)}for(let W=0,D=n.count;W<D;++W)c[W]&&A(W);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,x=n.count;m<x;m++)n.setXYZ(m,0,0,0);let s=new tt,r=new tt,a=new tt,o=new tt,l=new tt,c=new tt,u=new tt,p=new tt;if(t)for(let m=0,x=t.count;m<x;m+=3){let v=t.getX(m+0),w=t.getX(m+1),g=t.getX(m+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,g),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let m=0,x=e.count;m<x;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,p=o.normalized,m=new c.constructor(l.length*u),x=0,v=0;for(let w=0,g=l.length;w<g;w++){o.isInterleavedBufferAttribute?x=l[w]*o.data.stride+o.offset:x=l[w]*u;for(let _=0;_<u;_++)m[v++]=c[x++]}return new Ye(m,u,p)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let m=c[u],x=t(m,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,m=c.length;p<m;p++){let x=c[p];u.push(x.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],p=r[c];for(let m=0,x=p.length;m<x;m++)u.push(p[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bo=new tt,xu=new tt,vu=new te,In=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bo.subVectors(n,e).cross(xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vu.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yu=0,ni=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=fs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=tl,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new In().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var jn=new tt,zo=new tt,_r=new tt,xr=new tt,$r=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zo.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),xr.copy(this.origin).sub(zo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_r),o=xr.dot(this.direction),l=-xr.dot(_r),c=xr.lengthSq(),u=Math.abs(1-a*a),p,m,x,v;if(u>0)if(p=a*l-o,m=a*o-l,v=r*u,p>=0)if(m>=-v)if(m<=v){let w=1/u;p*=w,m*=w,x=p*(p+a*m+2*o)+m*(a*p+m+2*l)+c}else m=r,p=Math.max(0,-(a*m+o)),x=-p*p+m*(m+2*l)+c;else m=-r,p=Math.max(0,-(a*m+o)),x=-p*p+m*(m+2*l)+c;else m<=-v?(p=Math.max(0,-(-a*r+o)),m=p>0?-r:Math.min(Math.max(-r,-l),r),x=-p*p+m*(m+2*l)+c):m<=v?(p=0,m=Math.min(Math.max(-r,-l),r),x=m*(m+2*l)+c):(p=Math.max(0,-(a*r+o)),m=p>0?r:Math.min(Math.max(-r,-l),r),x=-p*p+m*(m+2*l)+c);else m=a>0?-r:r,p=Math.max(0,-(a*m+o)),x=-p*p+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(zo).addScaledVector(_r,m),x}intersectSphere(t,e){if(t.radius<0)return null;jn.subVectors(t.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(r=(t.min.y-m.y)*u,a=(t.max.y-m.y)*u):(r=(t.max.y-m.y)*u,a=(t.min.y-m.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-m.z)*p,l=(t.max.z-m.z)*p):(o=(t.max.z-m.z)*p,l=(t.min.z-m.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=t.x-a.x,m=t.y-a.y,x=t.z-a.z,v=e.x-a.x,w=e.y-a.y,g=e.z-a.z,_=n.x-a.x,E=n.y-a.y,L=n.z-a.z,P=Math.abs(l),U=Math.abs(c),T=Math.abs(u),f,A,W,D,G,X,B,q,Z,et,K,dt;if(P>=U&&P>=T?(W=l,X=p,Z=v,dt=_,l>=0?(f=c,A=u,D=m,G=x,B=w,q=g,et=E,K=L):(f=u,A=c,D=x,G=m,B=g,q=w,et=L,K=E)):U>=T?(W=c,X=m,Z=w,dt=E,c>=0?(f=u,A=l,D=x,G=p,B=g,q=v,et=L,K=_):(f=l,A=u,D=p,G=x,B=v,q=g,et=_,K=L)):(W=u,X=x,Z=g,dt=L,u>=0?(f=l,A=c,D=p,G=m,B=v,q=w,et=_,K=E):(f=c,A=l,D=m,G=p,B=w,q=v,et=E,K=_)),W===0)return null;let ot=f/W,ft=A/W,Pt=1/W,Bt=D-ot*X,le=G-ft*X,ut=B-ot*Z,St=q-ft*Z,Ft=et-ot*dt,Wt=K-ft*dt,Tt=Ft*St-Wt*ut,Xt=Bt*Wt-le*Ft,Ie=ut*le-St*Bt;if(s){if(Tt<0||Xt<0||Ie<0)return null}else if((Tt<0||Xt<0||Ie<0)&&(Tt>0||Xt>0||Ie>0))return null;let qt=Tt+Xt+Ie;if(qt===0)return null;let _e=Pt*(Tt*X+Xt*Z+Ie*dt);return(qt>0?_e<0:_e>0)?null:this.at(_e/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=el,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ic=new Ue,Li=new $r,vr=new ls,sc=new tt,yr=new tt,Mr=new tt,Sr=new tt,rc=new tt,ac=new tt,oc=new tt,br=new he,wr=new he,Tr=new he,ko=new Ce,Ar=new Ce,lc=new tt,Er=new tt,ln=class extends dn{constructor(t=new Pn,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ar.setScalar(0);for(let c=0,u=a.length;c<u;c++){let p=l[c];p!==0&&(ko.fromBufferAttribute(a[c],e),o?Ar.addScaledVector(ko,p):Ar.addScaledVector(ko.sub(n),p))}n.add(Ar)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!(vr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(vr,sc)===null||Li.origin.distanceToSquared(sc)>(t.far-t.near)**2))&&(ic.copy(r).invert(),Li.copy(t.ray).applyMatrix4(ic),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,m=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,w=m.length;v<w;v++){let g=m[v],_=a[g.materialIndex],E=Math.max(g.start,x.start),L=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let P=E,U=L;P<U;P+=3){let T=o.getX(P),f=o.getX(P+1),A=o.getX(P+2);s=Rr(this,_,t,n,c,u,p,T,f,A),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),w=Math.min(o.count,x.start+x.count);for(let g=v,_=w;g<_;g+=3){let E=o.getX(g),L=o.getX(g+1),P=o.getX(g+2);s=Rr(this,a,t,n,c,u,p,E,L,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,w=m.length;v<w;v++){let g=m[v],_=a[g.materialIndex],E=Math.max(g.start,x.start),L=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let P=E,U=L;P<U;P+=3){let T=P,f=P+1,A=P+2;s=Rr(this,_,t,n,c,u,p,T,f,A),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let v=Math.max(0,x.start),w=Math.min(l.count,x.start+x.count);for(let g=v,_=w;g<_;g+=3){let E=g,L=g+1,P=g+2;s=Rr(this,a,t,n,c,u,p,E,L,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Mu(i,t,e,n,s,r,a,o){let l;if(t.side===cn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Si,o),l===null)return null;Er.copy(o),Er.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Er);return c<e.near||c>e.far?null:{distance:c,point:Er.clone(),object:i}}function Rr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,yr),i.getVertexAttribute("position",l,Mr),i.getVertexAttribute("position",c,Sr);let u=Mu(i,t,e,n,yr,Mr,Sr,lc);if(u){let p=new tt;Is.getBarycoord(lc,yr,Mr,Sr,p),s&&(i.getVertexAttribute("uv",o,br),i.getVertexAttribute("uv",l,wr),i.getVertexAttribute("uv",c,Tr),u.uv=new he().addScaledVector(br,p.x).addScaledVector(wr,p.y).addScaledVector(Tr,p.z)),r&&(i.getVertexAttribute("uv1",o,br),i.getVertexAttribute("uv1",l,wr),i.getVertexAttribute("uv1",c,Tr),u.uv1=new he().addScaledVector(br,p.x).addScaledVector(wr,p.y).addScaledVector(Tr,p.z)),a&&(i.getVertexAttribute("normal",o,rc),i.getVertexAttribute("normal",l,ac),i.getVertexAttribute("normal",c,oc),u.normal=new tt().addScaledVector(rc,p.x).addScaledVector(ac,p.y).addScaledVector(oc,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a:o,b:l,c,normal:new tt,materialIndex:0};Is.getNormal(yr,Mr,Sr,m.normal),u.face=m,u.barycoord=p}return u}var Kr=class extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Oe,u=Oe,p,m){super(null,a,o,l,c,u,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=new ls,Su=new he(.5,.5),Cr=new tt,_i=class{constructor(t=new In,e=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],m=r[6],x=r[7],v=r[8],w=r[9],g=r[10],_=r[11],E=r[12],L=r[13],P=r[14],U=r[15];if(s[0].setComponents(c-a,x-u,_-v,U-E).normalize(),s[1].setComponents(c+a,x+u,_+v,U+E).normalize(),s[2].setComponents(c+o,x+p,_+w,U+L).normalize(),s[3].setComponents(c-o,x-p,_-w,U-L).normalize(),n)s[4].setComponents(l,m,g,P).normalize(),s[5].setComponents(c-l,x-m,_-g,U-P).normalize();else if(s[4].setComponents(c-l,x-m,_-g,U-P).normalize(),e===Sn)s[5].setComponents(c+l,x+m,_+g,U+P).normalize();else if(e===is)s[5].setComponents(l,m,g,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){Di.center.set(0,0,0);let e=Su.distanceTo(t.center);return Di.radius=.7071067811865476+e,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cr.x=s.normal.x>0?t.max.x:t.min.x,Cr.y=s.normal.y>0?t.max.y:t.min.y,Cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cc=new Ue,Qr=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];cc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(cc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ds=class extends on{constructor(t=[],e=ri,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ii=class extends on{constructor(t,e,n=Ln,s,r,a,o=Oe,l=Oe,c,u=Vn,p=1){if(u!==Vn&&u!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:p};super(m,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new as(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ns=class extends ii{constructor(t,e=Ln,n=ri,s,r,a=Oe,o=Oe,l,c=Vn){let u={width:t,height:t,depth:1},p=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Us=class extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},xi=class i extends Pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],m=0,x=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(p,2));function v(w,g,_,E,L,P,U,T,f,A,W){let D=P/f,G=U/A,X=P/2,B=U/2,q=T/2,Z=f+1,et=A+1,K=0,dt=0,ot=new tt;for(let ft=0;ft<et;ft++){let Pt=ft*G-B;for(let Bt=0;Bt<Z;Bt++){let le=Bt*D-X;ot[w]=le*E,ot[g]=Pt*L,ot[_]=q,c.push(ot.x,ot.y,ot.z),ot[w]=0,ot[g]=0,ot[_]=T>0?1:-1,u.push(ot.x,ot.y,ot.z),p.push(Bt/f),p.push(1-ft/A),K+=1}}for(let ft=0;ft<A;ft++)for(let Pt=0;Pt<f;Pt++){let Bt=m+Pt+Z*ft,le=m+Pt+Z*(ft+1),ut=m+(Pt+1)+Z*(ft+1),St=m+(Pt+1)+Z*ft;l.push(Bt,le,St),l.push(le,ut,St),dt+=6}o.addGroup(x,dt,W),x+=dt,m+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fs=class i extends Pn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],m=[],x=[],v=0,w=[],g=n/2,_=0;E(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(u),this.setAttribute("position",new sn(p,3)),this.setAttribute("normal",new sn(m,3)),this.setAttribute("uv",new sn(x,2));function E(){let P=new tt,U=new tt,T=0,f=(e-t)/n;for(let A=0;A<=r;A++){let W=[],D=A/r,G=D*(e-t)+t;for(let X=0;X<=s;X++){let B=X/s,q=B*l+o,Z=Math.sin(q),et=Math.cos(q);U.x=G*Z,U.y=-D*n+g,U.z=G*et,p.push(U.x,U.y,U.z),P.set(Z,f,et).normalize(),m.push(P.x,P.y,P.z),x.push(B,1-D),W.push(v++)}w.push(W)}for(let A=0;A<s;A++)for(let W=0;W<r;W++){let D=w[W][A],G=w[W+1][A],X=w[W+1][A+1],B=w[W][A+1];(t>0||W!==0)&&(u.push(D,G,B),T+=3),(e>0||W!==r-1)&&(u.push(G,X,B),T+=3)}c.addGroup(_,T,0),_+=T}function L(P){let U=v,T=new he,f=new tt,A=0,W=P===!0?t:e,D=P===!0?1:-1;for(let X=1;X<=s;X++)p.push(0,g*D,0),m.push(0,D,0),x.push(.5,.5),v++;let G=v;for(let X=0;X<=s;X++){let q=X/s*l+o,Z=Math.cos(q),et=Math.sin(q);f.x=W*et,f.y=g*D,f.z=W*Z,p.push(f.x,f.y,f.z),m.push(0,D,0),T.x=Z*.5+.5,T.y=et*.5*D+.5,x.push(T.x,T.y),v++}for(let X=0;X<s;X++){let B=U+X,q=G+X;P===!0?u.push(q,q+1,B):u.push(q+1,q,B),A+=3}c.addGroup(_,A,P===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var si=class i extends Pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=t/o,m=e/l,x=[],v=[],w=[],g=[];for(let _=0;_<u;_++){let E=_*m-a;for(let L=0;L<c;L++){let P=L*p-r;v.push(P,-E,0),w.push(0,0,1),g.push(L/o),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let E=0;E<o;E++){let L=E+c*_,P=E+c*(_+1),U=E+1+c*(_+1),T=E+1+c*_;x.push(L,P,T),x.push(P,U,T)}this.setIndex(x),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(w,3)),this.setAttribute("uv",new sn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Os=class extends ni{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ue(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function zi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hc(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Qe(i){let t={};for(let e=0;e<i.length;e++){let n=zi(i[e]);for(let s in n)t[s]=n[s]}return t}function hc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var eh={clone:zi,merge:Qe},wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wu,this.fragmentShader=Tu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zi(t.uniforms),this.uniformsGroups=bu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},jr=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bs=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qa,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ta=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ea=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $i(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},na=class extends vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ho,endingEnd:Ho}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wo:r=t,o=2*e-n;break;case Xo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wo:a=t,l=2*n-e;break;case Xo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,x=this._weightNext,v=(n-e)/(s-e),w=v*v,g=w*v,_=-m*g+2*m*w-m*v,E=(1+m)*g+(-1.5-2*m)*w+(-.5+m)*v+1,L=(-1-x)*g+(1.5+x)*w+.5*v,P=x*g-x*w;for(let U=0;U!==o;++U)r[U]=_*a[u+U]+E*a[c+U]+L*a[l+U]+P*a[p+U];return r}},ia=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),p=1-u;for(let m=0;m!==o;++m)r[m]=a[c+m]*p+a[l+m]*u;return r}},sa=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ra=class extends vi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let v=(n-e)/(s-e),w=1-v;for(let g=0;g!==o;++g)r[g]=a[c+g]*w+a[l+g]*v;return r}let m=o*2,x=t-1;for(let v=0;v!==o;++v){let w=a[c+v],g=a[l+v],_=x*m+v*2,E=p[_],L=p[_+1],P=t*m+v*2,U=u[P],T=u[P+1],f=Eu(n,e,E,U,s);r[v]=nh(f,w,L,T,g)}return r}};function nh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Au(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Eu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=nh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Au(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$i(e,this.TimeBufferType),this.values=$i(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$i(t.times,Array),values:$i(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ir(t.settings)&&(n.settings={inTangents:$i(t.settings.inTangents,Array),outTangents:$i(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ra(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case Xr:e=this.InterpolantFactoryMethodLinear;break;case Nr:e=this.InterpolantFactoryMethodSmooth;break;case Go:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return Xr;case this.InterpolantFactoryMethodSmooth:return Nr;case this.InterpolantFactoryMethodBezier:return Go}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ir(this.settings)&&(uc(this.settings.inTangents,t),uc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ir(this.settings)&&(fc(this.settings.inTangents,t),fc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&tu(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Nr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,m=p-n,x=p+n;for(let v=0;v!==n;++v){let w=e[p+v];if(w!==e[m+v]||w!==e[x+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,m=a*n;for(let x=0;x!==n;++x)e[m+x]=e[p+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Xr;var yi=class extends vn{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=ws;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};aa.prototype.ValueTypeName="color";var oa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="number";var la=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)an.slerpFlat(r,0,a,c-o,a,c,l);return r}},zs=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new la(this.times,this.values,this.getValueSize(),t)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mi=class extends vn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="string";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=ws;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};ca.prototype.ValueTypeName="vector";var Fr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(dc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!dc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function dc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ha=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,m=c.length;p<m;p+=2){let x=c[p],v=c[p+1];if(x.global&&(x.lastIndex=0),x.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ih=new ha,cs=class{constructor(t){this.manager=t!==void 0?t:ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki=new WeakMap,ua=class extends cs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Fr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=Ki.get(a);p===void 0&&(p=[],Ki.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=ss("img");function l(){u(),e&&e(this);let p=Ki.get(this)||[];for(let m=0;m<p.length;m++){let x=p[m];x.onLoad&&x.onLoad(this)}Ki.delete(this),r.manager.itemEnd(t)}function c(p){u(),s&&s(p),Fr.remove(`image:${t}`);let m=Ki.get(this)||[];for(let x=0;x<m.length;x++){let v=m[x];v.onError&&v.onError(p)}Ki.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ks=class extends cs{constructor(t){super(t)}load(t,e,n,s){let r=new on,a=new ua(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Vs=class extends dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gs=class extends Vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vo=new Ue,pc=new tt,mc=new tt,fa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pc.setFromMatrixPosition(t.matrixWorld),e.position.copy(pc),mc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===is||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Pr=new tt,Lr=new an,On=new tt,Hs=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Pr,Lr,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Lr,On.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Pr,Lr,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pr,Lr,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},mi=new tt,gc=new he,_c=new he,nn=class extends Hs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qr*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,gc,_c),e.subVectors(_c,gc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ws=class extends Hs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qo=class extends fa{constructor(){super(new Ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new qo}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qi=-90,ji=1,hs=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Qi,ji,t,e);s.layers=this.layers,this.add(s);let r=new nn(Qi,ji,t,e);r.layers=this.layers,this.add(r);let a=new nn(Qi,ji,t,e);a.layers=this.layers,this.add(a);let o=new nn(Qi,ji,t,e);o.layers=this.layers,this.add(o);let l=new nn(Qi,ji,t,e);l.layers=this.layers,this.add(l);let c=new nn(Qi,ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(p,m,x),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},da=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wl="\\[\\]\\.:\\/",Ru=new RegExp("["+wl+"]","g"),Tl="[^"+wl+"]",Cu="[^"+wl.replace("\\.","")+"]",Iu=/((?:WC+[\/:])*)/.source.replace("WC",Tl),Pu=/(WCOD+)?/.source.replace("WCOD",Cu),Lu=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),Du=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),Nu=new RegExp("^"+Iu+Pu+Lu+Du+"$"),Uu=["material","materials","bones","map"],Dr=["__proto__","constructor","prototype"],Yo=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ru,"")}static parseTrackName(t){let e=Nu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Uu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dr.includes(n)||Dr.includes(e.objectIndex)||Dr.includes(s)||Dr.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Yo;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var O0=new Float32Array(1);var Zo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Al(i,t,e,n){let s=Fu(n);switch(e){case pl:return i*t;case gl:return i*t/s.components*s.byteLength;case va:return i*t/s.components*s.byteLength;case wi:return i*t*2/s.components*s.byteLength;case ya:return i*t*2/s.components*s.byteLength;case ml:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Ma:return i*t*4/s.components*s.byteLength;case $s:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qs:case js:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ba:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case Sa:case wa:return Math.max(i,8)*Math.max(t,8)/2;case Aa:case Ea:case Ca:case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ra:case tr:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Na:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qa:case Ya:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ja:case $a:return Math.ceil(i/4)*Math.ceil(t/4)*8;case er:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Fu(i){switch(i){case pn:case hl:return{byteLength:1,components:1};case ds:case ul:case Dn:return{byteLength:2,components:1};case _a:case xa:return{byteLength:2,components:4};case Ln:case ga:case wn:return{byteLength:4,components:1};case fl:case dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Th(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bu(i){let t=new WeakMap;function e(l,c){let u=l.array,p=l.usage,m=u.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,u,p),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:m}}function n(l,c,u){let p=c.array,m=c.updateRanges;if(i.bindBuffer(u,l),m.length===0)i.bufferSubData(u,0,p);else{m.sort(s);let x=0;for(let v=1;v<m.length;v++){let w=m[x],g=m[v];g.start<=w.start+w.count+1?w.count=Math.max(w.count,g.start+g.count-w.start):(++x,m[x]=g)}m.length=x+1;for(let v=0,w=m.length;v<w;v++){let g=m[v];i.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ku=`#ifdef USE_ALPHAHASH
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
#endif`,Vu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xu=`#ifdef USE_AOMAP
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
#endif`,qu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yu=`#ifdef USE_BATCHING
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
#endif`,Zu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ju=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ku=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qu=`#ifdef USE_IRIDESCENCE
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
#endif`,ju=`#ifdef USE_BUMPMAP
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cf=`#define PI 3.141592653589793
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
} // validated`,hf=`vec3 transformedNormal = objectNormal;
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
#endif`,uf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mf="gl_FragColor = linearToOutputTexel( gl_FragColor );",gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Af=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,If=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pf=`#ifdef USE_ANISOTROPY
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
#endif`,Lf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ff=`PhysicalMaterial material;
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
#endif`,Of=`uniform sampler2D dfgLUT;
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
}`,Bf=`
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
#endif`,zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,$f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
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
#endif`,td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ed=`#ifdef USE_MORPHTARGETS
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
#endif`,nd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,od=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ld=`#ifdef USE_NORMALMAP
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
#endif`,cd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ud=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_d=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Md=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wd=`float getShadowMask() {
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
}`,Td=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ad=`#ifdef USE_SKINNING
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
#endif`,Ed=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rd=`#ifdef USE_SKINNING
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
#endif`,Cd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Id=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ld=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dd=`#ifdef USE_TRANSMISSION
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
#endif`,Nd=`#ifdef USE_TRANSMISSION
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
#endif`,Ud=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kd=`uniform sampler2D t2D;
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gd=`uniform float backgroundBlurriness;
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
}`,Hd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xd=`#include <common>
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
}`,qd=`#if DEPTH_PACKING == 3200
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
}`,Yd=`#define DISTANCE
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
}`,Zd=`#define DISTANCE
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$d=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kd=`uniform float scale;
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
}`,Qd=`uniform vec3 diffuse;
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
}`,jd=`#include <common>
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
}`,tp=`uniform vec3 diffuse;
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
}`,ep=`#define LAMBERT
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
}`,np=`#define LAMBERT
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
}`,ip=`#define MATCAP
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
}`,sp=`#define MATCAP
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
}`,rp=`#define NORMAL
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
}`,ap=`#define NORMAL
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
}`,op=`#define PHONG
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
}`,lp=`#define PHONG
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
}`,cp=`#define STANDARD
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
}`,hp=`#define STANDARD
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
}`,up=`#define TOON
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
}`,fp=`#define TOON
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
}`,dp=`uniform float size;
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#include <common>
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
}`,gp=`uniform vec3 color;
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
}`,_p=`uniform float rotation;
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
}`,xp=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:zu,alphahash_pars_fragment:ku,alphamap_fragment:Vu,alphamap_pars_fragment:Gu,alphatest_fragment:Hu,alphatest_pars_fragment:Wu,aomap_fragment:Xu,aomap_pars_fragment:qu,batching_pars_vertex:Yu,batching_vertex:Zu,begin_vertex:Ju,beginnormal_vertex:$u,bsdfs:Ku,iridescence_fragment:Qu,bumpmap_pars_fragment:ju,clipping_planes_fragment:tf,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:nf,clipping_planes_vertex:sf,color_fragment:rf,color_pars_fragment:af,color_pars_vertex:of,color_vertex:lf,common:cf,defaultnormal_vertex:hf,displacementmap_pars_vertex:uf,displacementmap_vertex:ff,emissivemap_fragment:df,emissivemap_pars_fragment:pf,colorspace_fragment:mf,colorspace_pars_fragment:gf,envmap_fragment:_f,envmap_common_pars_fragment:xf,envmap_pars_fragment:vf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Pf,envmap_vertex:Mf,fog_vertex:Sf,fog_pars_vertex:bf,fog_fragment:wf,fog_pars_fragment:Tf,gradientmap_pars_fragment:Af,lightmap_pars_fragment:Ef,lights_lambert_fragment:Rf,lights_lambert_pars_fragment:Cf,lights_pars_begin:If,lights_toon_fragment:Lf,lights_toon_pars_fragment:Df,lights_phong_fragment:Nf,lights_phong_pars_fragment:Uf,lights_physical_fragment:Ff,lights_physical_pars_fragment:Of,lights_fragment_begin:Bf,lights_fragment_maps:zf,lights_fragment_end:kf,lightprobes_pars_fragment:Vf,logdepthbuf_fragment:Gf,logdepthbuf_pars_fragment:Hf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:qf,map_pars_fragment:Yf,map_particle_fragment:Zf,map_particle_pars_fragment:Jf,metalnessmap_fragment:$f,metalnessmap_pars_fragment:Kf,morphinstance_vertex:Qf,morphcolor_vertex:jf,morphnormal_vertex:td,morphtarget_pars_vertex:ed,morphtarget_vertex:nd,normal_fragment_begin:id,normal_fragment_maps:sd,normal_pars_fragment:rd,normal_pars_vertex:ad,normal_vertex:od,normalmap_pars_fragment:ld,clearcoat_normal_fragment_begin:cd,clearcoat_normal_fragment_maps:hd,clearcoat_pars_fragment:ud,iridescence_pars_fragment:fd,opaque_fragment:dd,packing:pd,premultiplied_alpha_fragment:md,project_vertex:gd,dithering_fragment:_d,dithering_pars_fragment:xd,roughnessmap_fragment:vd,roughnessmap_pars_fragment:yd,shadowmap_pars_fragment:Md,shadowmap_pars_vertex:Sd,shadowmap_vertex:bd,shadowmask_pars_fragment:wd,skinbase_vertex:Td,skinning_pars_vertex:Ad,skinning_vertex:Ed,skinnormal_vertex:Rd,specularmap_fragment:Cd,specularmap_pars_fragment:Id,tonemapping_fragment:Pd,tonemapping_pars_fragment:Ld,transmission_fragment:Dd,transmission_pars_fragment:Nd,uv_pars_fragment:Ud,uv_pars_vertex:Fd,uv_vertex:Od,worldpos_vertex:Bd,background_vert:zd,background_frag:kd,backgroundCube_vert:Vd,backgroundCube_frag:Gd,cube_vert:Hd,cube_frag:Wd,depth_vert:Xd,depth_frag:qd,distance_vert:Yd,distance_frag:Zd,equirect_vert:Jd,equirect_frag:$d,linedashed_vert:Kd,linedashed_frag:Qd,meshbasic_vert:jd,meshbasic_frag:tp,meshlambert_vert:ep,meshlambert_frag:np,meshmatcap_vert:ip,meshmatcap_frag:sp,meshnormal_vert:rp,meshnormal_frag:ap,meshphong_vert:op,meshphong_frag:lp,meshphysical_vert:cp,meshphysical_frag:hp,meshtoon_vert:up,meshtoon_frag:fp,points_vert:dp,points_frag:pp,shadow_vert:mp,shadow_frag:gp,sprite_vert:_p,sprite_frag:xp},rr=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ds(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xi(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ui});r.uniforms.tEquirect.value=e;let a=new ln(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=rn),new hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},io=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hs(1,10,null),this._boxMesh=new ln(new xi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ri||t.mapping===bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function so(i,t,e){return new rr(i,{minFilter:Oi,generateMipmaps:t,type:Dn,colorSpace:Ts,depthBuffer:e})}function ms(i,t,e){return new Hn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:cn,blending:Ui,depthTest:!1,depthWrite:!1})}function sh(i){return ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rh(i){return ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vp=256,ah=256,yp=512,Cl=class{constructor(t){this._cubeMapGenerator=new io(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(to(6/r),16),vp),o=Math.min(2*a,ah),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=so(a,!1,!1),n.texture.minFilter=rn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Mp());let m=this._blurMaterial.uniforms;return m.envMap.value=p.texture,m.falloff.value=-.5/(u*u),m.level.value=Math.log2(p.width/o),m.sourceSize.value=o,m.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ri||t.mapping===bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(to(s),ah),yp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=so(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Mp(){return ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Nt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Yn={basic:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Qe([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Qe([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Qe([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ue(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Qe([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Qe([Nt.points,Nt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Qe([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Qe([Nt.common,Nt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Qe([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Qe([Nt.sprite,Nt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Qe([Nt.common,Nt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Qe([Nt.lights,Nt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Yn.physical={uniforms:Qe([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var eo={r:0,b:0,g:0},Sp=new Ue,Ah=new te;Ah.set(-1,0,0,0,1,0,0,0,1);function bp(i,t,e,n,s,r){let a=new ue(0),o=s===!0?0:1,l,c,u=null,p=0,m=null,x=new WeakMap,v=null;function w(U){let T=U.isScene===!0?U.background:null;if(T&&T.isTexture){let f=T.mapping;(f===ri||f===bi||f===Zs||f===Js)&&U.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(U):T=t.get(T)}return T}function g(U){let T=U.background,f=x.get(U);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},x.set(U,f));let A=U.backgroundBlurriness;if(f.texture!==T||f.version!==T.pmremVersion||f.blurriness!==A){let W=T.image;if(!(W&&(T.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;v===null&&(v=new Cl(i)),f.renderTarget=v.fromTexture(T,A,f.renderTarget),f.texture!==T&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),T.addEventListener("dispose",f.onTextureDispose),f.texture=T),f.version=T.pmremVersion,f.blurriness=A}return f.renderTarget.texture}function _(U){let T=!1,f=w(U);f===null?L(a,o):f&&f.isColor&&(L(f,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(U,T){let f=w(T);f&&f.isCubeTexture?(c===void 0&&(c=new ln(new xi(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:zi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,W,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sp.makeRotationFromEuler(T.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ah),c.material.toneMapped=fe.getTransfer(f.colorSpace)!==xe,(u!==f||p!==f.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,p=f.version,m=i.toneMapping),c.layers.enableAll(),U.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new ln(new si(2,2),new Hn({name:"BackgroundMaterial",uniforms:zi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=fe.getTransfer(f.colorSpace)!==xe,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||p!==f.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,p=f.version,m=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function L(U,T){U.getRGB(eo,bl(i)),e.buffers.color.setClear(eo.r,eo.g,eo.b,T,r)}function P(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(U,T=1){a.set(U),o=T,L(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(U){o=U,L(a,o)},render:_,addToRenderList:E,dispose:P}}function wp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(G,X,B,q,Z){let et=!1,K=p(G,q,B,X);r!==K&&(r=K,c(r.object)),et=x(G,q,B,Z),et&&v(G,q,B,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(et||a)&&(a=!1,P(G,X,B,q),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function u(G){return i.deleteVertexArray(G)}function p(G,X,B,q){let Z=q.wireframe===!0,et=n[X.id];et===void 0&&(et={},n[X.id]=et);let K=G.isInstancedMesh===!0?G.id:0,dt=et[K];dt===void 0&&(dt={},et[K]=dt);let ot=dt[B.id];ot===void 0&&(ot={},dt[B.id]=ot);let ft=ot[Z];return ft===void 0&&(ft=m(l()),ot[Z]=ft),ft}function m(G){let X=[],B=[],q=[];for(let Z=0;Z<e;Z++)X[Z]=0,B[Z]=0,q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:B,attributeDivisors:q,object:G,attributes:{},index:null}}function x(G,X,B,q){let Z=r.attributes,et=X.attributes,K=0,dt=B.getAttributes();for(let ot in dt)if(dt[ot].location>=0){let Pt=Z[ot],Bt=et[ot];if(Bt===void 0&&(ot==="instanceMatrix"&&G.instanceMatrix&&(Bt=G.instanceMatrix),ot==="instanceColor"&&G.instanceColor&&(Bt=G.instanceColor)),Pt===void 0||Pt.attribute!==Bt||Bt&&Pt.data!==Bt.data)return!0;K++}return r.attributesNum!==K||r.index!==q}function v(G,X,B,q){let Z={},et=X.attributes,K=0,dt=B.getAttributes();for(let ot in dt)if(dt[ot].location>=0){let Pt=et[ot];Pt===void 0&&(ot==="instanceMatrix"&&G.instanceMatrix&&(Pt=G.instanceMatrix),ot==="instanceColor"&&G.instanceColor&&(Pt=G.instanceColor));let Bt={};Bt.attribute=Pt,Pt&&Pt.data&&(Bt.data=Pt.data),Z[ot]=Bt,K++}r.attributes=Z,r.attributesNum=K,r.index=q}function w(){let G=r.newAttributes;for(let X=0,B=G.length;X<B;X++)G[X]=0}function g(G){_(G,0)}function _(G,X){let B=r.newAttributes,q=r.enabledAttributes,Z=r.attributeDivisors;B[G]=1,q[G]===0&&(i.enableVertexAttribArray(G),q[G]=1),Z[G]!==X&&(i.vertexAttribDivisor(G,X),Z[G]=X)}function E(){let G=r.newAttributes,X=r.enabledAttributes;for(let B=0,q=X.length;B<q;B++)X[B]!==G[B]&&(i.disableVertexAttribArray(B),X[B]=0)}function L(G,X,B,q,Z,et,K){K===!0?i.vertexAttribIPointer(G,X,B,Z,et):i.vertexAttribPointer(G,X,B,q,Z,et)}function P(G,X,B,q){w();let Z=q.attributes,et=B.getAttributes(),K=X.defaultAttributeValues;for(let dt in et){let ot=et[dt];if(ot.location>=0){let ft=Z[dt];if(ft===void 0&&(dt==="instanceMatrix"&&G.instanceMatrix&&(ft=G.instanceMatrix),dt==="instanceColor"&&G.instanceColor&&(ft=G.instanceColor)),ft!==void 0){let Pt=ft.normalized,Bt=ft.itemSize,le=t.get(ft);if(le===void 0)continue;let ut=le.buffer,St=le.type,Ft=le.bytesPerElement,Wt=St===i.INT||St===i.UNSIGNED_INT||ft.gpuType===ga;if(ft.isInterleavedBufferAttribute){let Tt=ft.data,Xt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Ie=ft.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let qt=0;qt<ot.locationSize;qt++)_(ot.location+qt,Tt.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let qt=0;qt<ot.locationSize;qt++)g(ot.location+qt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let qt=0;qt<ot.locationSize;qt++)L(ot.location+qt,Bt/ot.locationSize,St,Pt,Xt*Ft,(Ie+Bt/ot.locationSize*qt)*Ft,Wt)}else{if(ft.isInstancedBufferAttribute){for(let Tt=0;Tt<ot.locationSize;Tt++)_(ot.location+Tt,ft.meshPerAttribute);G.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Tt=0;Tt<ot.locationSize;Tt++)g(ot.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Tt=0;Tt<ot.locationSize;Tt++)L(ot.location+Tt,Bt/ot.locationSize,St,Pt,Bt*Ft,Bt/ot.locationSize*Tt*Ft,Wt)}}else if(K!==void 0){let Pt=K[dt];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(ot.location,Pt);break;case 3:i.vertexAttrib3fv(ot.location,Pt);break;case 4:i.vertexAttrib4fv(ot.location,Pt);break;default:i.vertexAttrib1fv(ot.location,Pt)}}}}E()}function U(){W();for(let G in n){let X=n[G];for(let B in X){let q=X[B];for(let Z in q){let et=q[Z];for(let K in et)u(et[K].object),delete et[K];delete q[Z]}}delete n[G]}}function T(G){if(n[G.id]===void 0)return;let X=n[G.id];for(let B in X){let q=X[B];for(let Z in q){let et=q[Z];for(let K in et)u(et[K].object),delete et[K];delete q[Z]}}delete n[G.id]}function f(G){for(let X in n){let B=n[X];for(let q in B){let Z=B[q];if(Z[G.id]===void 0)continue;let et=Z[G.id];for(let K in et)u(et[K].object),delete et[K];delete Z[G.id]}}}function A(G){for(let X in n){let B=n[X],q=G.isInstancedMesh===!0?G.id:0,Z=B[q];if(Z!==void 0){for(let et in Z){let K=Z[et];for(let dt in K)u(K[dt].object),delete K[dt];delete Z[et]}delete B[q],Object.keys(B).length===0&&delete n[X]}}}function W(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:W,resetDefaultState:D,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:f,initAttributes:w,enableAttribute:g,disableUnusedAttributes:E}}function Tp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let m=0;for(let x=0;x<u;x++)m+=c[x];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ap(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let f=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Nn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let A=f===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(f!==pn&&f!==wn&&!A&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Qt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:E,maxVaryings:L,maxFragmentUniforms:P,maxSamples:U,samples:T}}function Ep(i){let t=this,e=null,n=0,s=!1,r=!1,a=new In,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let x=p.length!==0||m||n!==0||s;return s=m,n=p.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){e=u(p,m,0)},this.setState=function(p,m,x){let v=p.clippingPlanes,w=p.clipIntersection,g=p.clipShadows,_=i.get(p);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{let E=r?0:n,L=E*4,P=_.clippingState||null;l.value=P,P=u(v,m,L,x);for(let U=0;U!==L;++U)P[U]=e[U];_.clippingState=P,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(p,m,x,v){let w=p!==null?p.length:0,g=null;if(w!==0){if(g=l.value,v!==!0||g===null){let _=x+w*4,E=m.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<_)&&(g=new Float32Array(_));for(let L=0,P=x;L!==w;++L,P+=4)a.copy(p[L]).applyMatrix4(E,o),a.normal.toArray(g,P),g[P+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,g}}var oh=256,Rp=3,Cp=20,Eh=256,Rh=16,Ip=3,Pp=new tt,Lp=new ue,ro=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new io(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Pp}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,m=l.autoClearColor,x=l.autoClearDepth,v=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(Lp));let g=new hs(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=m,l.autoClearDepth=x,l.autoClearStencil=v,t.background=w,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(oh,to(t))}_fromTexture(t,e){t.mapping===ri||t.mapping===bi?this._setSize(t.image.length===0?oh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=so(t,!1,!1),n=Math.log2(t)-Rp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=so(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Dp(),this._integrationMaterial=Np());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Rh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ip)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Eh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Up());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Dp(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eh}u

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
	`)}function Np(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rh}},`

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
	`)}function Up(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cp}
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
	`)}function Fp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,x=!1){return m==null?null:x?a(m):r(m)}function r(m){if(m&&m.isTexture){let x=m.mapping;if(x===Zs||x===Js)if(t.has(m)){let v=t.get(m).texture;return o(v,m.mapping)}else{let v=m.image;if(v&&v.height>0){let w=new rr(v.height);return w.fromEquirectangularTexture(i,m),t.set(m,w),m.addEventListener("dispose",c),o(w.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,v=x===Zs||x===Js,w=x===ri||x===bi;if(v||w){let g=e.get(m),_=g!==void 0?g.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==_)return n===null&&(n=new ro(i)),g=v?n.fromEquirectangular(m,g):n.fromCubemap(m,g),g.texture.pmremVersion=m.pmremVersion,e.set(m,g),g.texture;if(g!==void 0)return g.texture;{let E=m.image;return v&&E&&E.height>0||w&&E&&l(E)?(n===null&&(n=new ro(i)),g=v?n.fromEquirectangular(m):n.fromCubemap(m),g.texture.pmremVersion=m.pmremVersion,e.set(m,g),m.addEventListener("dispose",u),g.texture):null}}}return m}function o(m,x){return x===Zs?m.mapping=ri:x===Js&&(m.mapping=bi),m}function l(m){let x=0,v=6;for(let w=0;w<v;w++)m[w]!==void 0&&x++;return x===v}function c(m){let x=m.target;x.removeEventListener("dispose",c);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function u(m){let x=m.target;x.removeEventListener("dispose",u);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Op(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Bp(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let w=r.get(v);w&&(t.remove(w),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function u(v){let w=v.attributes;for(let g in w)t.update(w[g],i.ARRAY_BUFFER)}function p(v){let w=v.index,g=v.attributes.position,_=0;if(g===void 0)return;let E=w!==null?w.count:g.count-1,L=g.count>=65535?Ls:Ps,P=new L(Math.ceil(E/3)*6,1),U=P.array;if(w!==null){let f=w.array;_=w.version;for(let A=0,W=0;A<E;A+=3){let D=f[A+0],G=f[A+1],X=f[A+2];U[W++]=D,U[W++]=G,U[W++]=G,U[W++]=X,U[W++]=X,U[W++]=D}}else{_=g.version;for(let f=0,A=0;f<E;f+=3){let W=f+0,D=f+1,G=f+2;U[A++]=W,U[A++]=D,U[A++]=D,U[A++]=G,U[A++]=G,U[A++]=W}}P.version=_;let T=r.get(v);T&&t.remove(T),r.set(v,P)}function m(v){let w=r.get(v);if(w){let g=v.index;g!==null&&w.version<g.version&&p(v)}else p(v);return r.get(v)}function x(){for(let v in s){let w=s[v].deref();w!==void 0&&l(w)}}return{get:c,update:u,getWireframeAttribute:m,dispose:x}}function zp(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*a),e.update(m,n,1)}function c(p,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,p*a,x),e.update(m,n,x))}function u(p,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,x);let w=0;for(let g=0;g<x;g++)w+=m[g];e.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function kp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vp(i,t,e){let n=new WeakMap,s=new Ce;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,m=n.get(o);if(m===void 0||m.count!==p){let W=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",W)};m!==void 0&&m.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],L=0;x===!0&&(L=1),v===!0&&(L=2),w===!0&&(L=3);let P=o.attributes.position.count*L,U=1;P>t.maxTextureSize&&(U=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let T=new Float32Array(P*U*4*p),f=new Es(T,P,U,p);f.type=wn,f.needsUpdate=!0;let A=L*4;for(let D=0;D<p;D++){let G=g[D],X=_[D],B=E[D],q=P*U*4*D;for(let Z=0;Z<G.count;Z++){let et=Z*A;x===!0&&(s.fromBufferAttribute(G,Z),T[q+et+0]=s.x,T[q+et+1]=s.y,T[q+et+2]=s.z,T[q+et+3]=0),v===!0&&(s.fromBufferAttribute(X,Z),T[q+et+4]=s.x,T[q+et+5]=s.y,T[q+et+6]=s.z,T[q+et+7]=0),w===!0&&(s.fromBufferAttribute(B,Z),T[q+et+8]=s.x,T[q+et+9]=s.y,T[q+et+10]=s.z,T[q+et+11]=B.itemSize===4?s.w:1)}}m={count:p,texture:f,size:new he(P,U)},n.set(o,m),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let w=0;w<c.length;w++)x+=c[w];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Gp(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,m=t.get(c,p);if(r.get(m)!==u&&(t.update(m),r.set(m,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return m}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var Hp={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[rl]:"ACES_FILMIC_TONE_MAPPING",[Ys]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function Wp(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Pn;u.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new sn([0,2,0,0,2,0],2));let p=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ln(u,p),x=new Ws(-1,1,1,-1,0,1),v=null,w=null,g=!1,_,E=null,L=[],P=!1,U=performance.now();this.setSize=function(T,f){a.setSize(T,f),o!==null&&o.setSize(T,f),l!==null&&l.setSize(T,f);for(let A=0;A<L.length;A++){let W=L[A];W.setSize&&W.setSize(T,f)}},this.setEffects=function(T){L=T,P=L.length>0&&L[0].isRenderPass===!0;let f=a.width,A=a.height;L.length>0&&o===null&&(o=new xn(f,A,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(f,A,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let W=s===!0&&L.some(D=>D.needsDepthTexture===!0);W!==(a.depthTexture!==null)&&(W===!0&&c===null&&(c=new ii(f,A),r===!0&&(c.format=Xn,c.type=Bi)),a.dispose(),a.depthTexture=W?c:null,a.resolveDepthBuffer=W,a.storeMultisampledDepthBuffer=W);for(let D=0;D<L.length;D++){let G=L[D];G.setSize&&G.setSize(f,A),W&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(c)}},this.begin=function(T,f){if(g||T.toneMapping===Wn&&L.length===0)return!1;if(E=f,f!==null){let A=f.width,W=f.height;(a.width!==A||a.height!==W)&&this.setSize(A,W)}return P===!1&&T.setRenderTarget(a),_=T.toneMapping,T.toneMapping=Wn,!0},this.hasRenderPass=function(){return P},this.end=function(T){T.toneMapping=_,g=!0;let f=performance.now(),A=(f-U)/1e3;U=f;let W=a,D=o;for(let G=0;G<L.length;G++){let X=L[G];X.enabled!==!1&&(X.render(T,D,W,A),X.needsSwap!==!1&&(W=D,D=D===o?l:o))}if(v!==T.outputColorSpace||w!==T.toneMapping){v=T.outputColorSpace,w=T.toneMapping,p.defines={},fe.getTransfer(v)===xe&&(p.defines.SRGB_TRANSFER="");let G=Hp[w];G&&(p.defines[G]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=W.texture,T.setRenderTarget(E),T.render(m,x),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),p.dispose()}}var Ch=new on,Ih=new ii(1,1),Ph=new Ns(1),Lh=new Es,Dh=new Jr,Nh=new Ds,lh=[],ch=[],hh=new Float32Array(16),uh=new Float32Array(9),fh=new Float32Array(4);function gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=lh[s];if(r===void 0&&(r=new Float32Array(s),lh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oo(i,t){let e=ch[t];e===void 0&&(e=new Int32Array(t),ch[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function Jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),Xe(e,n)}}function $p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),Xe(e,n)}}function Kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;hh.set(n),i.uniformMatrix4fv(this.addr,!1,hh),Xe(e,n)}}function Qp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function lo(i){return i.version===0&&(i.compareFunction=vl,i.needsUpdate=!0),i}function am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lo(Ih):r=Ch,e.setTexture2D(t||r,s)}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Dh,s)}function lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lo(Ph):r=Nh,e.setTextureCube(t||r,s)}function cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Lh,s)}function hm(i){switch(i){case 5126:return Xp;case 35664:return qp;case 35665:return Yp;case 35666:return Zp;case 35674:return Jp;case 35675:return $p;case 35676:return Kp;case 5124:case 35670:return Qp;case 35667:case 35671:return jp;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return lm;case 36289:case 36303:case 36311:case 36292:return cm}}function um(i,t){i.uniform1fv(this.addr,t)}function fm(i,t){let e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function dm(i,t){let e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function pm(i,t){let e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function mm(i,t){let e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gm(i,t){let e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _m(i,t){let e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xm(i,t){i.uniform1iv(this.addr,t)}function vm(i,t){i.uniform2iv(this.addr,t)}function ym(i,t){i.uniform3iv(this.addr,t)}function Mm(i,t){i.uniform4iv(this.addr,t)}function Sm(i,t){i.uniform1uiv(this.addr,t)}function bm(i,t){i.uniform2uiv(this.addr,t)}function wm(i,t){i.uniform3uiv(this.addr,t)}function Tm(i,t){i.uniform4uiv(this.addr,t)}function Am(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lo(Ih):a=Ch;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Em(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Dh,r[a])}function Rm(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lo(Ph):a=Nh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Cm(i,t,e){let n=this.cache,s=t.length,r=oo(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Lh,r[a])}function Im(i){switch(i){case 5126:return um;case 35664:return fm;case 35665:return dm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return _m;case 5124:case 35670:return xm;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return Mm;case 5125:return Sm;case 36294:return bm;case 36295:return wm;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}var Il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hm(e.type)}},Pl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Im(e.type)}},Ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},El=/(\w+)(\])?(\[|\.)?/g;function dh(i,t){i.seq.push(t),i.map[t.id]=t}function Pm(i,t,e){let n=i.name,s=n.length;for(El.lastIndex=0;;){let r=El.exec(n),a=El.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dh(e,c===void 0?new Il(o,i,t):new Pl(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Ll(o),dh(e,p)),e=p}}}var ps=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Pm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ph(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lm=37297,Dm=0;function Nm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var mh=new te;function Um(i){fe._getMatrix(mh,fe.workingColorSpace,i);let t=`mat3( ${mh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case As:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function gh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Nm(i.getShaderSource(t),o)}else return r}function Fm(i,t){let e=Um(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Om={[nl]:"Linear",[il]:"Reinhard",[sl]:"Cineon",[rl]:"ACESFilmic",[Ys]:"AgX",[ol]:"Neutral",[al]:"Custom"};function Bm(i,t){let e=Om[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var no=new tt;function zm(){fe.getLuminanceCoefficients(no);let i=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function Vm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sr(i){return i!==""}function _h(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(Hm,Wm)}function Wm(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dl(e)}var Xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(Xm,qm)}function qm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ym={[qs]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function Zm(i){return Ym[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Jm={[bi]:"ENVMAP_MODE_REFRACTION"};function $m(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Km={[el]:"ENVMAP_BLENDING_MULTIPLY",[Bc]:"ENVMAP_BLENDING_MIX",[zc]:"ENVMAP_BLENDING_ADD"};function Qm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Km[i.combine]||"ENVMAP_BLENDING_NONE"}function jm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Zm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$m(e),p=Qm(e),m=km(e),x=Vm(r),v=s.createProgram(),w,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sr).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(sr).join(`
`),g.length>0&&(g+=`
`)):(w=[yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),g=[yh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Wn?Bm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Fm("linearToOutputTexel",e.outputColorSpace),zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),a=Dl(a),a=_h(a,e),a=xh(a,e),o=Dl(o),o=_h(o,e),o=xh(o,e),a=vh(a),o=vh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,w=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",e.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=_+w+a,L=_+g+o,P=ph(s,s.VERTEX_SHADER,E),U=ph(s,s.FRAGMENT_SHADER,L);s.attachShader(v,P),s.attachShader(v,U),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(D){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(v)||"",X=s.getShaderInfoLog(P)||"",B=s.getShaderInfoLog(U)||"",q=G.trim(),Z=X.trim(),et=B.trim(),K=!0,dt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,U);else{let ot=gh(s,P,"vertex"),ft=gh(s,U,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+ot+`
`+ft)}else q!==""?Qt("WebGLProgram: Program Info Log:",q):(Z===""||et==="")&&(dt=!1);dt&&(D.diagnostics={runnable:K,programLog:q,vertexShader:{log:Z,prefix:w},fragmentShader:{log:et,prefix:g}})}s.deleteShader(P),s.deleteShader(U),f=new ps(s,v),A=Gm(s,v)}let f;this.getUniforms=function(){return f===void 0&&T(this),f};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let W=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(v,Lm)),W},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=U,this}var t0=0,Nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ul(t),e.set(t,n)),n}},Ul=class{constructor(t){this.id=t0++,this.code=t,this.usedTimes=0}};function e0(i){return i===wi||i===tr||i===er}function n0(i,t,e,n,s,r){let a=new Rs,o=new Nl,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(f){return l.add(f),f===0?"uv":`uv${f}`}function v(f,A,W,D,G,X){let B=D.fog,q=G.geometry,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?D.environment:null,et=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,K=t.get(f.envMap||Z,et),dt=m[f.type],ot=n.precision;f.precision!==null&&(ot=n.getMaxPrecision(f.precision),ot!==f.precision&&Qt("WebGLProgram.getParameters:",f.precision,"not supported, using",ot,"instead."));let ft=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Pt=ft!==void 0?ft.length:0,Bt=0;q.morphAttributes.position!==void 0&&(Bt=1),q.morphAttributes.normal!==void 0&&(Bt=2),q.morphAttributes.color!==void 0&&(Bt=3);let le,ut,St,Ft;if(dt){let It=Yn[dt];le=It.vertexShader,ut=It.fragmentShader}else{le=f.vertexShader,ut=f.fragmentShader;let It=o.getVertexShaderStage(f),ie=o.getFragmentShaderStage(f);o.update(f,It,ie),St=It.id,Ft=ie.id}let Wt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Xt=G.isInstancedMesh===!0,Ie=G.isBatchedMesh===!0,qt=!!f.map,_e=!!f.matcap,we=!!K,re=we&&K.isPMREMTexture===!0,ze=!!f.aoMap,ge=!!f.lightMap,je=!!f.bumpMap&&f.wireframe===!1,pe=!!f.normalMap,Be=!!f.displacementMap,Te=!!f.emissiveMap,ke=!!f.metalnessMap,qe=!!f.roughnessMap,He=f.anisotropy>0,H=f.clearcoat>0,fn=f.diffuseRoughness>0,Ae=f.dispersion>0,Ee=f.retroreflectivity>0,At=f.iridescence>0,Pe=f.sheen>0,zt=f.transmission>0,$t=He&&!!f.anisotropyMap,I=H&&!!f.clearcoatMap,b=H&&!!f.clearcoatNormalMap,Q=H&&!!f.clearcoatRoughnessMap,ht=fn&&!!f.diffuseRoughnessMap,J=At&&!!f.iridescenceMap,yt=At&&!!f.iridescenceThicknessMap,vt=Pe&&!!f.sheenColorMap,lt=Pe&&!!f.sheenRoughnessMap,it=!!f.specularMap,Mt=!!f.specularColorMap,Ut=!!f.specularIntensityMap,F=zt&&!!f.transmissionMap,ct=zt&&!!f.thicknessMap,mt=!!f.gradientMap,xt=!!f.alphaMap,Et=f.alphaTest>0,Ct=!!f.alphaHash,Yt=!!f.extensions,gt=Wn;f.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let ne=re?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,kt={shaderID:dt,shaderType:f.type,shaderName:f.name,vertexShader:le,fragmentShader:ut,defines:f.defines,customVertexShaderID:St,customFragmentShaderID:Ft,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:ot,batching:Ie,batchingColor:Ie&&G._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&G.instanceColor!==null,instancingMorph:Xt&&G.morphTexture!==null,outputColorSpace:Wt===null?i.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:qt,matcap:_e,envMap:we,envMapMode:we&&K.mapping,envMapPMREM:re,envMapMaxLod:re?ne.length-1:null,envMapSize:re?ne[0].width:null,aoMap:ze,lightMap:ge,bumpMap:je,normalMap:pe,displacementMap:Be,emissiveMap:Te,normalMapObjectSpace:pe&&f.normalMapType===Gc,normalMapTangentSpace:pe&&f.normalMapType===Qa,packedNormalMap:pe&&f.normalMapType===Qa&&e0(f.normalMap.format),metalnessMap:ke,roughnessMap:qe,anisotropy:He,anisotropyMap:$t,clearcoat:H,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:Q,diffuseRoughness:fn,diffuseRoughnessMap:ht,dispersion:Ae,retroreflection:Ee,iridescence:At,iridescenceMap:J,iridescenceThicknessMap:yt,sheen:Pe,sheenColorMap:vt,sheenRoughnessMap:lt,specularMap:it,specularColorMap:Mt,specularIntensityMap:Ut,transmission:zt,transmissionMap:F,thicknessMap:ct,gradientMap:mt,opaque:f.transparent===!1&&f.blending===fs&&f.alphaToCoverage===!1,alphaMap:xt,alphaTest:Et,alphaHash:Ct,combine:f.combine,mapUv:qt&&x(f.map.channel),aoMapUv:ze&&x(f.aoMap.channel),lightMapUv:ge&&x(f.lightMap.channel),bumpMapUv:je&&x(f.bumpMap.channel),normalMapUv:pe&&x(f.normalMap.channel),displacementMapUv:Be&&x(f.displacementMap.channel),emissiveMapUv:Te&&x(f.emissiveMap.channel),metalnessMapUv:ke&&x(f.metalnessMap.channel),roughnessMapUv:qe&&x(f.roughnessMap.channel),anisotropyMapUv:$t&&x(f.anisotropyMap.channel),clearcoatMapUv:I&&x(f.clearcoatMap.channel),clearcoatNormalMapUv:b&&x(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&x(f.diffuseRoughnessMap.channel),iridescenceMapUv:J&&x(f.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&x(f.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&x(f.sheenColorMap.channel),sheenRoughnessMapUv:lt&&x(f.sheenRoughnessMap.channel),specularMapUv:it&&x(f.specularMap.channel),specularColorMapUv:Mt&&x(f.specularColorMap.channel),specularIntensityMapUv:Ut&&x(f.specularIntensityMap.channel),transmissionMapUv:F&&x(f.transmissionMap.channel),thicknessMapUv:ct&&x(f.thicknessMap.channel),alphaMapUv:xt&&x(f.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(pe||He),vertexNormals:!!q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!q.attributes.uv&&(qt||xt),fog:!!B,useFog:f.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||q.attributes.normal===void 0&&pe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Tt,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Bt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(It=>It.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&W.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:qt&&f.map.isVideoTexture===!0&&fe.getTransfer(f.map.colorSpace)===xe,decodeVideoTextureEmissive:Te&&f.emissiveMap.isVideoTexture===!0&&fe.getTransfer(f.emissiveMap.colorSpace)===xe,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===bn,flipSided:f.side===cn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Yt&&f.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&f.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt}function w(f){let A=[];if(f.shaderID?A.push(f.shaderID):(A.push(f.customVertexShaderID),A.push(f.customFragmentShaderID)),f.defines!==void 0)for(let W in f.defines)A.push(W),A.push(f.defines[W]);return f.isRawShaderMaterial===!1&&(g(A,f),_(A,f)),A.push(f.customProgramCacheKey),A.join()}function g(f,A){f.push(A.precision),f.push(A.outputColorSpace),f.push(A.envMapMode),f.push(A.envMapPMREM),f.push(A.envMapMaxLod),f.push(A.envMapSize),f.push(A.mapUv),f.push(A.alphaMapUv),f.push(A.lightMapUv),f.push(A.aoMapUv),f.push(A.bumpMapUv),f.push(A.normalMapUv),f.push(A.displacementMapUv),f.push(A.emissiveMapUv),f.push(A.metalnessMapUv),f.push(A.roughnessMapUv),f.push(A.anisotropyMapUv),f.push(A.clearcoatMapUv),f.push(A.clearcoatNormalMapUv),f.push(A.clearcoatRoughnessMapUv),f.push(A.diffuseRoughnessMapUv),f.push(A.iridescenceMapUv),f.push(A.iridescenceThicknessMapUv),f.push(A.sheenColorMapUv),f.push(A.sheenRoughnessMapUv),f.push(A.specularMapUv),f.push(A.specularColorMapUv),f.push(A.specularIntensityMapUv),f.push(A.transmissionMapUv),f.push(A.thicknessMapUv),f.push(A.combine),f.push(A.fogExp2),f.push(A.sizeAttenuation),f.push(A.morphTargetsCount),f.push(A.numSunLights),f.push(A.numDirLights),f.push(A.numPointLights),f.push(A.numSpotLights),f.push(A.numSpotLightMaps),f.push(A.numHemiLights),f.push(A.numRectAreaLights),f.push(A.numSunLightShadows),f.push(A.numDirLightShadows),f.push(A.numPointLightShadows),f.push(A.numSpotLightShadows),f.push(A.numSpotLightShadowsWithMaps),f.push(A.numLightProbeGrids),f.push(A.shadowMapType),f.push(A.toneMapping),f.push(A.numClippingPlanes),f.push(A.numClipIntersection),f.push(A.depthPacking)}function _(f,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function E(f){let A=m[f.type],W;if(A){let D=Yn[A];W=eh.clone(D.uniforms)}else W=f.uniforms;return W}function L(f,A){let W=u.get(A);return W!==void 0?++W.usedTimes:(W=new jm(i,A,f,s),c.push(W),u.set(A,W)),W}function P(f){if(--f.usedTimes===0){let A=c.indexOf(f);c[A]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function U(f){o.remove(f)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:w,getUniforms:E,acquireProgram:L,releaseProgram:P,releaseShaderCache:U,programs:c,dispose:T}}function i0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function s0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function o(m,x,v,w,g,_){let E=i[t];return E===void 0?(E={id:m.id,object:m,geometry:x,material:v,materialVariant:a(m),groupOrder:w,renderOrder:m.renderOrder,z:g,group:_},i[t]=E):(E.id=m.id,E.object=m,E.geometry=x,E.material=v,E.materialVariant=a(m),E.groupOrder=w,E.renderOrder=m.renderOrder,E.z=g,E.group=_),t++,E}function l(m,x,v,w,g,_,E){E.reversedDepth===!0&&(g=-g);let L=o(m,x,v,w,g,_);v.transmission>0?n.push(L):v.transparent===!0?s.push(L):e.push(L)}function c(m,x,v,w,g,_){let E=o(m,x,v,w,g,_);v.transmission>0?n.unshift(E):v.transparent===!0?s.unshift(E):e.unshift(E)}function u(m,x){e.length>1&&e.sort(m||s0),n.length>1&&n.sort(x||Mh),s.length>1&&s.sort(x||Mh)}function p(){for(let m=t,x=i.length;m<x;m++){let v=i[m];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function r0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Sh,i.set(n,[a])):s>=r.length?(a=new Sh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function a0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new ue};break;case"SpotLight":e={position:new tt,direction:new tt,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function o0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var l0=0;function c0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function h0(i){let t=new a0,e=o0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new Ue,a=new Ue;function o(c){let u=0,p=0,m=0,x=0,v=0,w=0,g=0,_=0,E=0,L=0,P=0,U=0,T=0,f=0,A=0,W=0;c.sort(c0);for(let G=0,X=c.length;G<X;G++){let B=c[G],q=B.color,Z=B.intensity,et=B.distance,K=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===wi?K=B.shadow.map.texture:K=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=q.r*Z,p+=q.g*Z,m+=q.b*Z;else if(B.isSunLight){let dt=t.get(B);if(dt.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ot=B.shadow,ft=e.get(B);ft.shadowIntensity=ot.intensity,ft.shadowBias=ot.bias,ft.shadowNormalBias=ot.normalBias,ft.shadowRadius=ot.radius,ft.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[v]=ft,n.sunShadowMap[v]=K;let Pt=ot.getViewportCount();for(let Bt=0;Bt<Pt;Bt++)n.sunShadowMatrix[w+Bt]=ot.getMatrix(Bt),n.sunShadowCascade[w+Bt]=ot._cascadeData[Bt];w+=Pt,v++}n.sun[x]=dt,x++}else if(B.isDirectionalLight){let dt=t.get(B);if(dt.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ot=B.shadow,ft=e.get(B);ft.shadowIntensity=ot.intensity,ft.shadowBias=ot.bias,ft.shadowNormalBias=ot.normalBias,ft.shadowRadius=ot.radius,ft.shadowMapSize=ot.mapSize,n.directionalShadow[g]=ft,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=B.shadow.matrix,U++}n.directional[g]=dt,g++}else if(B.isSpotLight){let dt=t.get(B);dt.position.setFromMatrixPosition(B.matrixWorld),dt.color.copy(q).multiplyScalar(Z),dt.distance=et,dt.coneCos=Math.cos(B.angle),dt.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),dt.decay=B.decay,n.spot[E]=dt;let ot=B.shadow;if(B.map&&(n.spotLightMap[A]=B.map,A++,ot.updateMatrices(B),B.castShadow&&W++),n.spotLightMatrix[E]=ot.matrix,B.castShadow){let ft=e.get(B);ft.shadowIntensity=ot.intensity,ft.shadowBias=ot.bias,ft.shadowNormalBias=ot.normalBias,ft.shadowRadius=ot.radius,ft.shadowMapSize=ot.mapSize,n.spotShadow[E]=ft,n.spotShadowMap[E]=K,f++}E++}else if(B.isRectAreaLight){let dt=t.get(B);dt.color.copy(q).multiplyScalar(Z),dt.halfWidth.set(B.width*.5,0,0),dt.halfHeight.set(0,B.height*.5,0),n.rectArea[L]=dt,L++}else if(B.isPointLight){let dt=t.get(B);if(dt.color.copy(B.color).multiplyScalar(B.intensity),dt.distance=B.distance,dt.decay=B.decay,B.castShadow){let ot=B.shadow,ft=e.get(B);ft.shadowIntensity=ot.intensity,ft.shadowBias=ot.bias,ft.shadowNormalBias=ot.normalBias,ft.shadowRadius=ot.radius,ft.shadowMapSize=ot.mapSize,ft.shadowCameraNear=ot.camera.near,ft.shadowCameraFar=ot.camera.far,n.pointShadow[_]=ft,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=B.shadow.matrix,T++}n.point[_]=dt,_++}else if(B.isHemisphereLight){let dt=t.get(B);dt.skyColor.copy(B.color).multiplyScalar(Z),dt.groundColor.copy(B.groundColor).multiplyScalar(Z),n.hemi[P]=dt,P++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=m;let D=n.hash;(D.sunLength!==x||D.directionalLength!==g||D.pointLength!==_||D.spotLength!==E||D.rectAreaLength!==L||D.hemiLength!==P||D.numSunShadows!==v||D.numDirectionalShadows!==U||D.numPointShadows!==T||D.numSpotShadows!==f||D.numSpotMaps!==A)&&(n.sun.length=x,n.directional.length=g,n.spot.length=E,n.rectArea.length=L,n.point.length=_,n.hemi.length=P,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+A-W,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=W,D.sunLength=x,D.directionalLength=g,D.pointLength=_,D.spotLength=E,D.rectAreaLength=L,D.hemiLength=P,D.numSunShadows=v,D.numDirectionalShadows=U,D.numPointShadows=T,D.numSpotShadows=f,D.numSpotMaps=A,n.version=l0++)}function l(c,u){let p=0,m=0,x=0,v=0,w=0,g=0,_=u.matrixWorldInverse;for(let E=0,L=c.length;E<L;E++){let P=c[E];if(P.isSunLight){let U=n.sun[p];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(_),p++}else if(P.isDirectionalLight){let U=n.directional[m];U.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(_),m++}else if(P.isSpotLight){let U=n.spot[v];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(_),U.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(_),v++}else if(P.isRectAreaLight){let U=n.rectArea[w];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(_),a.identity(),r.copy(P.matrixWorld),r.premultiply(_),a.extractRotation(r),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),w++}else if(P.isPointLight){let U=n.point[x];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(_),x++}else if(P.isHemisphereLight){let U=n.hemi[g];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function bh(i){let t=new h0(i),e=[],n=[],s=[];function r(p){u.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function c(p){t.setupView(e,p)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function u0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bh(i),t.set(s,[o])):r>=a.length?(o=new bh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var f0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`,p0=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],m0=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],wh=new Ue,ir=new tt,Rl=new tt;function g0(i,t,e){let n=new _i,s=new he,r=new he,a=new Ce,o=new ta,l=new ea,c={},u=e.maxTextureSize,p={[Si]:cn,[cn]:Si,[bn]:bn},m=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:f0,fragmentShader:d0}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let v=new Pn;v.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new ln(v,m),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let _=this.type;this.render=function(T,f,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===pa&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let W=i.getRenderTarget(),D=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Ui),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let B=_!==this.type;B&&f.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(Z=>Z.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,Z=T.length;q<Z;q++){let et=T[q],K=et.shadow;if(K===void 0){Qt("WebGLShadowMap:",et,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let dt=K.getFrameExtents();s.multiply(dt),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/dt.x),s.x=r.x*dt.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/dt.y),s.y=r.y*dt.y,K.mapSize.y=r.y));let ot=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ot,K.map===null||B===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===us){if(et.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new xn(s.x,s.y,{format:wi,type:Dn,minFilter:rn,magFilter:rn,generateMipmaps:!1}),K.map.texture.name=et.name+".shadowMap",K.map.depthTexture=new ii(s.x,s.y,wn),K.map.depthTexture.name=et.name+".shadowMapDepth",K.map.depthTexture.format=Vn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Oe,K.map.depthTexture.magFilter=Oe}else et.isPointLight?(K.map=new rr(s.x),K.map.depthTexture=new Ns(s.x,Ln)):(K.map=new xn(s.x,s.y),K.map.depthTexture=new ii(s.x,s.y,Ln)),K.map.depthTexture.name=et.name+".shadowMap",K.map.depthTexture.format=Vn,this.type===qs?(K.map.depthTexture.compareFunction=ot?xl:_l,K.map.depthTexture.minFilter=rn,K.map.depthTexture.magFilter=rn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Oe,K.map.depthTexture.magFilter=Oe);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let ft=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();et.isPointLight!==!0&&K.updateMatrices(et,A);let Pt=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let Bt=0;Bt<ft;Bt++){let le=K.getCamera(Bt);if(et.isPointLight){let ut=K.camera,St=K.matrix,Ft=et.distance||ut.far;Ft!==ut.far&&(ut.far=Ft,ut.updateProjectionMatrix()),ir.setFromMatrixPosition(et.matrixWorld),ut.position.copy(ir),Rl.copy(ut.position),Rl.add(p0[Bt]),ut.up.copy(m0[Bt]),ut.lookAt(Rl),ut.updateMatrixWorld(),St.makeTranslation(-ir.x,-ir.y,-ir.z),wh.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),K._frustum.setFromProjectionMatrix(wh,ut.coordinateSystem,ut.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Bt),i.clear();else{Bt===0&&(i.setRenderTarget(K.map),i.clear());let ut=K.getViewport(Bt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),X.viewport(a)}n=K.getFrustum(Bt),P(f,A,le,et,Pt,this.type)}K.isPointLightShadow!==!0&&this.type===us&&E(K,A),K.needsUpdate=!1}_=this.type,g.needsUpdate=!1,i.setRenderTarget(W,D,G)};function E(T,f){let A=t.update(w);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new xn(s.x,s.y,{format:wi,type:Dn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),m.uniforms.shadow_pass.value=T.map.depthTexture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(f,null,A,m,w,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(f,null,A,x,w,null)}function L(T,f,A,W){let D=null,G=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(G!==void 0)D=G;else if(D=A.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let X=D.uuid,B=f.uuid,q=c[X];q===void 0&&(q={},c[X]=q);let Z=q[B];Z===void 0&&(Z=D.clone(),q[B]=Z,f.addEventListener("dispose",U)),D=Z}if(D.visible=f.visible,D.wireframe=f.wireframe,W===us?D.side=f.shadowSide!==null?f.shadowSide:f.side:D.side=f.shadowSide!==null?f.shadowSide:p[f.side],D.alphaMap=f.alphaMap,D.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,D.map=f.map,D.clipShadows=f.clipShadows,D.clippingPlanes=f.clippingPlanes,D.clipIntersection=f.clipIntersection,D.displacementMap=f.displacementMap,D.displacementScale=f.displacementScale,D.displacementBias=f.displacementBias,D.wireframeLinewidth=f.wireframeLinewidth,D.linewidth=f.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let X=i.properties.get(D);X.light=A}return D}function P(T,f,A,W,D,G){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&G===us)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let q=t.update(T),Z=T.material;if(Array.isArray(Z)){let et=q.groups;for(let K=0,dt=et.length;K<dt;K++){let ot=et[K],ft=Z[ot.materialIndex];if(ft&&ft.visible){let Pt=L(T,ft,W,G);T.onBeforeShadow(i,T,f,A,q,Pt,ot),i.renderBufferDirect(A,null,q,Pt,T,ot),T.onAfterShadow(i,T,f,A,q,Pt,ot)}}}else if(Z.visible){let et=L(T,Z,W,G);T.onBeforeShadow(i,T,f,A,q,et,null),i.renderBufferDirect(A,null,q,et,T,null),T.onAfterShadow(i,T,f,A,q,et,null)}}let B=T.children;for(let q=0,Z=B.length;q<Z;q++)P(B[q],f,A,W,D,G)}function U(T){T.target.removeEventListener("dispose",U);for(let A in c){let W=c[A],D=T.target.uuid;D in W&&(W[D].dispose(),delete W[D])}}}function _0(i,t){function e(){let F=!1,ct=new Ce,mt=null,xt=new Ce(0,0,0,0);return{setMask:function(Et){mt!==Et&&!F&&(i.colorMask(Et,Et,Et,Et),mt=Et)},setLocked:function(Et){F=Et},setClear:function(Et,Ct,Yt,gt,ne){ne===!0&&(Et*=gt,Ct*=gt,Yt*=gt),ct.set(Et,Ct,Yt,gt),xt.equals(ct)===!1&&(i.clearColor(Et,Ct,Yt,gt),xt.copy(ct))},reset:function(){F=!1,mt=null,xt.set(-1,0,0,0)}}}function n(){let F=!1,ct=!1,mt=null,xt=null,Et=null;return{setReversed:function(Ct){if(ct!==Ct){let Yt=t.get("EXT_clip_control");Ct?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),ct=Ct;let gt=Et;Et=null,this.setClear(gt)}},getReversed:function(){return ct},setTest:function(Ct){Ct?Tt(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Ct){mt!==Ct&&!F&&(i.depthMask(Ct),mt=Ct)},setFunc:function(Ct){if(ct&&(Ct=jc[Ct]),xt!==Ct){switch(Ct){case Or:i.depthFunc(i.NEVER);break;case Br:i.depthFunc(i.ALWAYS);break;case zr:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case kr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Gr:i.depthFunc(i.GREATER);break;case Hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){Et!==Ct&&(Et=Ct,ct&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){F=!1,mt=null,xt=null,Et=null,ct=!1}}}function s(){let F=!1,ct=null,mt=null,xt=null,Et=null,Ct=null,Yt=null,gt=null,ne=null;return{setTest:function(kt){F||(kt?Tt(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(kt){ct!==kt&&!F&&(i.stencilMask(kt),ct=kt)},setFunc:function(kt,It,ie){(mt!==kt||xt!==It||Et!==ie)&&(i.stencilFunc(kt,It,ie),mt=kt,xt=It,Et=ie)},setOp:function(kt,It,ie){(Ct!==kt||Yt!==It||gt!==ie)&&(i.stencilOp(kt,It,ie),Ct=kt,Yt=It,gt=ie)},setLocked:function(kt){F=kt},setClear:function(kt){ne!==kt&&(i.clearStencil(kt),ne=kt)},reset:function(){F=!1,ct=null,mt=null,xt=null,Et=null,Ct=null,Yt=null,gt=null,ne=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},p={},m={},x=new WeakMap,v=[],w=null,g=!1,_=null,E=null,L=null,P=null,U=null,T=null,f=null,A=new ue(0,0,0),W=0,D=!1,G=null,X=null,B=null,q=null,Z=null,et=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,dt=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),K=dt>=1):ot.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),K=dt>=2);let ft=null,Pt={},Bt=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ut=new Ce().fromArray(Bt),St=new Ce().fromArray(le);function Ft(F,ct,mt,xt){let Et=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(F,Ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<mt;Yt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(ct+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Ct}let Wt={};Wt[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Wt[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Wt[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Tt(i.DEPTH_TEST),a.setFunc(es),pe(!1),Be(Jo),Tt(i.CULL_FACE),ge(Ui);function Tt(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function Xt(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function Ie(F,ct){return F===i.FRAMEBUFFER?m[i.DRAW_FRAMEBUFFER]===ct&&m[i.READ_FRAMEBUFFER]===ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ct),m[i.DRAW_FRAMEBUFFER]=ct,m[i.READ_FRAMEBUFFER]=ct,!0):m[F]===ct?!1:(i.bindFramebuffer(F,ct),m[F]=ct,!0)}function qt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),m[F]||null}function _e(F,ct){let mt=v,xt=!1;if(F){mt=x.get(ct),mt===void 0&&(mt=[],x.set(ct,mt));let Et=F.textures;if(mt.length!==Et.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Yt=Et.length;Ct<Yt;Ct++)mt[Ct]=i.COLOR_ATTACHMENT0+Ct;mt.length=Et.length,xt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(mt)}function we(F){return w!==F?(i.useProgram(F),w=F,!0):!1}let re={[Fi]:i.FUNC_ADD,[Mc]:i.FUNC_SUBTRACT,[Sc]:i.FUNC_REVERSE_SUBTRACT};re[bc]=i.MIN,re[wc]=i.MAX;let ze={[Tc]:i.ZERO,[Ac]:i.ONE,[Ec]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[Dc]:i.SRC_ALPHA_SATURATE,[Pc]:i.DST_COLOR,[Cc]:i.DST_ALPHA,[Rc]:i.ONE_MINUS_SRC_COLOR,[tl]:i.ONE_MINUS_SRC_ALPHA,[Lc]:i.ONE_MINUS_DST_COLOR,[Ic]:i.ONE_MINUS_DST_ALPHA,[Nc]:i.CONSTANT_COLOR,[Uc]:i.ONE_MINUS_CONSTANT_COLOR,[Fc]:i.CONSTANT_ALPHA,[Oc]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(F,ct,mt,xt,Et,Ct,Yt,gt,ne,kt){if(F===Ui){g===!0&&(Xt(i.BLEND),g=!1);return}if(g===!1&&(Tt(i.BLEND),g=!0),F!==yc){if(F!==_||kt!==D){if((E!==Fi||U!==Fi)&&(i.blendEquation(i.FUNC_ADD),E=Fi,U=Fi),kt)switch(F){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case Ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",F);break}else switch(F){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ko:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",F);break}L=null,P=null,T=null,f=null,A.set(0,0,0),W=0,_=F,D=kt}return}Et=Et||ct,Ct=Ct||mt,Yt=Yt||xt,(ct!==E||Et!==U)&&(i.blendEquationSeparate(re[ct],re[Et]),E=ct,U=Et),(mt!==L||xt!==P||Ct!==T||Yt!==f)&&(i.blendFuncSeparate(ze[mt],ze[xt],ze[Ct],ze[Yt]),L=mt,P=xt,T=Ct,f=Yt),(gt.equals(A)===!1||ne!==W)&&(i.blendColor(gt.r,gt.g,gt.b,ne),A.copy(gt),W=ne),_=F,D=!1}function je(F,ct){F.side===bn?Xt(i.CULL_FACE):Tt(i.CULL_FACE);let mt=F.side===cn;ct&&(mt=!mt),pe(mt),F.blending===fs&&F.transparent===!1?ge(Ui):ge(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let xt=F.stencilWrite;o.setTest(xt),xt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ke(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(F){G!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),G=F)}function Be(F){F!==xc?(Tt(i.CULL_FACE),F!==X&&(F===Jo?i.cullFace(i.BACK):F===vc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),X=F}function Te(F){F!==B&&(K&&i.lineWidth(F),B=F)}function ke(F,ct,mt){F?(Tt(i.POLYGON_OFFSET_FILL),(q!==ct||Z!==mt)&&(q=ct,Z=mt,a.getReversed()&&(ct=-ct,mt=-mt),i.polygonOffset(ct,mt))):Xt(i.POLYGON_OFFSET_FILL)}function qe(F){F?Tt(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function He(F){F===void 0&&(F=i.TEXTURE0+et-1),ft!==F&&(i.activeTexture(F),ft=F)}function H(F,ct,mt){mt===void 0&&(ft===null?mt=i.TEXTURE0+et-1:mt=ft);let xt=Pt[mt];xt===void 0&&(xt={type:void 0,texture:void 0},Pt[mt]=xt),(xt.type!==F||xt.texture!==ct)&&(ft!==mt&&(i.activeTexture(mt),ft=mt),i.bindTexture(F,ct||Wt[F]),xt.type=F,xt.texture=ct)}function fn(){let F=Pt[ft];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ae(){try{i.compressedTexImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function At(){try{i.texSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Pe(){try{i.texSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function b(){try{i.texStorage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function Q(){try{i.texImage2D(...arguments)}catch(F){Kt("WebGLState:",F)}}function ht(){try{i.texImage3D(...arguments)}catch(F){Kt("WebGLState:",F)}}function J(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function yt(F,ct){p[F]!==ct&&(i.pixelStorei(F,ct),p[F]=ct)}function vt(F){ut.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ut.copy(F))}function lt(F){St.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),St.copy(F))}function it(F,ct){let mt=c.get(ct);mt===void 0&&(mt=new WeakMap,c.set(ct,mt));let xt=mt.get(F);xt===void 0&&(xt=i.getUniformBlockIndex(ct,F.name),i.uniformBlockBinding(ct,xt,xt),mt.set(F,xt))}function Mt(F,ct,mt){let Et=c.get(ct).get(F);l[Et]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,mt),l[Et]=mt)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},ft=null,Pt={},m={},l={},x=new WeakMap,v=[],w=null,g=!1,_=null,E=null,L=null,P=null,U=null,T=null,f=null,A=new ue(0,0,0),W=0,D=!1,G=null,X=null,B=null,q=null,Z=null,ut.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Tt,disable:Xt,bindFramebuffer:Ie,getBoundFramebuffer:qt,drawBuffers:_e,useProgram:we,setBlending:ge,setMaterial:je,setFlipSided:pe,setCullFace:Be,setLineWidth:Te,setPolygonOffset:ke,setScissorTest:qe,activeTexture:He,bindTexture:H,unbindTexture:fn,compressedTexImage2D:Ae,compressedTexImage3D:Ee,texImage2D:Q,texImage3D:ht,pixelStorei:yt,getParameter:J,updateUBOMapping:it,uniformBlockBinding:Mt,texStorage2D:I,texStorage3D:b,texSubImage2D:At,texSubImage3D:Pe,compressedTexSubImage2D:zt,compressedTexSubImage3D:$t,scissor:vt,viewport:lt,reset:Ut}}function x0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,p=new Set,m,x=new WeakMap,v=new Set,w=new FinalizationRegistry(I=>v.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,b){return g?new OffscreenCanvas(I,b):ss("canvas")}function E(I,b,Q){let ht=1,J=$t(I);if((J.width>Q||J.height>Q)&&(ht=Q/Math.max(J.width,J.height)),ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let yt=Math.floor(ht*J.width),vt=Math.floor(ht*J.height);m===void 0&&(m=_(yt,vt));let lt=b?_(yt,vt):m;return lt.width=yt,lt.height=vt,lt.getContext("2d").drawImage(I,0,0,yt,vt),Qt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+yt+"x"+vt+")."),lt}else return"data"in I&&Qt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function L(I){return I.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function P(I){i.generateMipmap(I)}function U(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,b,Q,ht,J,yt=!1){if(I!==null){if(i[I]!==void 0)return i[I];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let vt;ht&&(vt=t.get("EXT_texture_norm16"),vt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=b;if(b===i.RED&&(Q===i.FLOAT&&(lt=i.R32F),Q===i.HALF_FLOAT&&(lt=i.R16F),Q===i.UNSIGNED_BYTE&&(lt=i.R8),Q===i.UNSIGNED_SHORT&&vt&&(lt=vt.R16_EXT),Q===i.SHORT&&vt&&(lt=vt.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.R8UI),Q===i.UNSIGNED_SHORT&&(lt=i.R16UI),Q===i.UNSIGNED_INT&&(lt=i.R32UI),Q===i.BYTE&&(lt=i.R8I),Q===i.SHORT&&(lt=i.R16I),Q===i.INT&&(lt=i.R32I)),b===i.RG&&(Q===i.FLOAT&&(lt=i.RG32F),Q===i.HALF_FLOAT&&(lt=i.RG16F),Q===i.UNSIGNED_BYTE&&(lt=i.RG8),Q===i.UNSIGNED_SHORT&&vt&&(lt=vt.RG16_EXT),Q===i.SHORT&&vt&&(lt=vt.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Q===i.UNSIGNED_INT&&(lt=i.RG32UI),Q===i.BYTE&&(lt=i.RG8I),Q===i.SHORT&&(lt=i.RG16I),Q===i.INT&&(lt=i.RG32I)),b===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),Q===i.UNSIGNED_INT&&(lt=i.RGB32UI),Q===i.BYTE&&(lt=i.RGB8I),Q===i.SHORT&&(lt=i.RGB16I),Q===i.INT&&(lt=i.RGB32I)),b===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(lt=i.RGBA32UI),Q===i.BYTE&&(lt=i.RGBA8I),Q===i.SHORT&&(lt=i.RGBA16I),Q===i.INT&&(lt=i.RGBA32I)),b===i.RGB&&(Q===i.UNSIGNED_SHORT&&vt&&(lt=vt.RGB16_EXT),Q===i.SHORT&&vt&&(lt=vt.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),b===i.RGBA){let it=yt?As:fe.getTransfer(J);Q===i.FLOAT&&(lt=i.RGBA32F),Q===i.HALF_FLOAT&&(lt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(lt=it===xe?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&vt&&(lt=vt.RGBA16_EXT),Q===i.SHORT&&vt&&(lt=vt.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function f(I,b){let Q;return I?b===null||b===Ln||b===Bi?Q=i.DEPTH24_STENCIL8:b===wn?Q=i.DEPTH32F_STENCIL8:b===ds&&(Q=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ln||b===Bi?Q=i.DEPTH_COMPONENT24:b===wn?Q=i.DEPTH_COMPONENT32F:b===ds&&(Q=i.DEPTH_COMPONENT16),Q}function A(I,b){return L(I)===!0||I.isFramebufferTexture&&I.minFilter!==Oe&&I.minFilter!==rn?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function W(I){let b=new WeakRef(I);n.get(I).__ref=b,v.add(b),w.register(I,b,b)}function D(I){let b=n.get(I).__ref;b!==void 0&&(v.delete(b),w.unregister(b))}function G(I){B(I.target)}function X(I){q(I.target)}function B(I){I.removeEventListener("dispose",G),D(I),et(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&p.delete(I)}function q(I){I.removeEventListener("dispose",X),D(I),dt(I)}function Z(){for(let I of v){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?q(b):B(b))}v.clear(),p.clear()}function et(I){let b=n.get(I);if(b.__webglInit===void 0)return;let Q=I.source,ht=x.get(Q);if(ht){let J=ht[b.__cacheKey];J.usedTimes--,J.usedTimes===0&&K(I),Object.keys(ht).length===0&&x.delete(Q)}n.remove(I)}function K(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let Q=I.source,ht=x.get(Q);delete ht[b.__cacheKey],a.memory.textures--}function dt(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let Q=I.depthTexture;if(Q&&Q.renderTarget===I&&B(Q),I.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(b.__webglFramebuffer[J]))for(let yt=0;yt<b.__webglFramebuffer[J].length;yt++)i.deleteFramebuffer(b.__webglFramebuffer[J][yt]);else i.deleteFramebuffer(b.__webglFramebuffer[J]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[J])}else{if(Array.isArray(b.__webglFramebuffer))for(let J=0;J<b.__webglFramebuffer.length;J++)i.deleteFramebuffer(b.__webglFramebuffer[J]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let J=0;J<b.__webglColorRenderbuffer.length;J++)b.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[J]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ht=I.textures;for(let J=0,yt=ht.length;J<yt;J++){let vt=n.get(ht[J]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),a.memory.textures--),n.remove(ht[J])}n.remove(I)}let ot=0;function ft(){ot=0}function Pt(){return ot}function Bt(I){ot=I}function le(){let I=ot;return I>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),ot+=1,I}function ut(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function St(I,b){let Q=n.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){let ht=I.image;if(ht===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(Q,I,b);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+b)}function Ft(I,b){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){ge(Q,I,b);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+b)}function Wt(I,b){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){ge(Q,I,b);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+b)}function Tt(I,b){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){je(Q,I,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+b)}let Xt={[ns]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Wr]:i.MIRRORED_REPEAT},Ie={[Oe]:i.NEAREST,[ma]:i.NEAREST_MIPMAP_NEAREST,[cl]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[kc]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},qt={[Wc]:i.NEVER,[vl]:i.ALWAYS,[Xc]:i.LESS,[_l]:i.LEQUAL,[qc]:i.EQUAL,[xl]:i.GEQUAL,[Yc]:i.GREATER,[Zc]:i.NOTEQUAL};function _e(I,b){let Q=b.magFilter,ht=b.minFilter;if(b.type===wn&&b.format!==Vn&&b.format!==Xn&&t.has("OES_texture_float_linear")===!1&&((Q!==Oe||ht!==Oe&&ht!==ma)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Oe,ht=ht!==Oe&&ht!==rn&&b.mipmaps.length>0?ma:Oe),i.texParameteri(I,i.TEXTURE_WRAP_S,Xt[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Xt[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Xt[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ie[Q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ie[ht]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,qt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oe||b.minFilter!==cl&&b.minFilter!==Oi||b.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function we(I,b){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",G),W(b));let ht=b.source,J=x.get(ht);J===void 0&&(J={},x.set(ht,J));let yt=ut(b);if(yt!==I.__cacheKey){J[yt]===void 0&&(J[yt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),J[yt].usedTimes++;let vt=J[I.__cacheKey];vt!==void 0&&(J[I.__cacheKey].usedTimes--,vt.usedTimes===0&&K(b)),I.__cacheKey=yt,I.__webglTexture=J[yt].texture}return Q}function re(I,b,Q){return Math.floor(Math.floor(I/Q)/b)}function ze(I,b,Q,ht){let yt=I.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Q,ht,b.data);else{yt.sort((Ut,F)=>Ut.start-F.start);let vt=0;for(let Ut=1;Ut<yt.length;Ut++){let F=yt[vt],ct=yt[Ut],mt=F.start+F.count,xt=re(ct.start,b.width,4),Et=re(F.start,b.width,4);ct.start<=mt+1&&xt===Et&&re(ct.start+ct.count-1,b.width,4)===xt?F.count=Math.max(F.count,ct.start+ct.count-F.start):(++vt,yt[vt]=ct)}yt.length=vt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Ut=0,F=yt.length;Ut<F;Ut++){let ct=yt[Ut],mt=Math.floor(ct.start/4),xt=Math.ceil(ct.count/4),Et=mt%b.width,Ct=Math.floor(mt/b.width),Yt=xt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Et,Ct,Yt,gt,Q,ht,b.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function ge(I,b,Q){let ht=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ht=i.TEXTURE_3D);let J=we(I,b),yt=b.source;e.bindTexture(ht,I.__webglTexture,i.TEXTURE0+Q);let vt=n.get(yt);if(yt.version!==vt.__version||J===!0){if(e.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let gt=fe.getPrimaries(fe.workingColorSpace),ne=b.colorSpace===ai?null:fe.getPrimaries(b.colorSpace),kt=b.colorSpace===ai||gt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let it=E(b.image,!1,s.maxTextureSize);it=zt(b,it);let Mt=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),F=T(b.internalFormat,Mt,Ut,b.normalized,b.colorSpace,b.isVideoTexture);_e(ht,b);let ct,mt=b.mipmaps,xt=b.isVideoTexture!==!0,Et=vt.__version===void 0||J===!0,Ct=yt.dataReady,Yt=A(b,it);if(b.isDepthTexture)F=f(b.format===Xn,b.type),Et&&(xt?e.texStorage2D(i.TEXTURE_2D,1,F,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,F,it.width,it.height,0,Mt,Ut,null));else if(b.isDataTexture)if(mt.length>0){xt&&Et&&e.texStorage2D(i.TEXTURE_2D,Yt,F,mt[0].width,mt[0].height);for(let gt=0,ne=mt.length;gt<ne;gt++)ct=mt[gt],xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ct.width,ct.height,Mt,Ut,ct.data):e.texImage2D(i.TEXTURE_2D,gt,F,ct.width,ct.height,0,Mt,Ut,ct.data);b.generateMipmaps=!1}else xt?(Et&&e.texStorage2D(i.TEXTURE_2D,Yt,F,it.width,it.height),Ct&&ze(b,it,Mt,Ut)):e.texImage2D(i.TEXTURE_2D,0,F,it.width,it.height,0,Mt,Ut,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xt&&Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,F,mt[0].width,mt[0].height,it.depth);for(let gt=0,ne=mt.length;gt<ne;gt++)if(ct=mt[gt],b.format!==Nn)if(Mt!==null)if(xt){if(Ct)if(b.layerUpdates.size>0){let kt=Al(ct.width,ct.height,b.format,b.type);for(let It of b.layerUpdates){let ie=ct.data.subarray(It*kt/ct.data.BYTES_PER_ELEMENT,(It+1)*kt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,It,ct.width,ct.height,1,Mt,ie)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ct.width,ct.height,it.depth,Mt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,F,ct.width,ct.height,it.depth,0,ct.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ct.width,ct.height,it.depth,Mt,Ut,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,F,ct.width,ct.height,it.depth,0,Mt,Ut,ct.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xt&&Et&&e.texStorage2D(i.TEXTURE_2D,Yt,F,mt[0].width,mt[0].height);for(let gt=0,ne=mt.length;gt<ne;gt++)ct=mt[gt],b.format!==Nn?Mt!==null?xt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,ct.width,ct.height,Mt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,F,ct.width,ct.height,0,ct.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ct.width,ct.height,Mt,Ut,ct.data):e.texImage2D(i.TEXTURE_2D,gt,F,ct.width,ct.height,0,Mt,Ut,ct.data)}else if(b.isDataArrayTexture)if(xt){if(Et&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,F,it.width,it.height,it.depth),Ct)if(b.layerUpdates.size>0){let gt=Al(it.width,it.height,b.format,b.type);for(let ne of b.layerUpdates){let kt=it.data.subarray(ne*gt/it.data.BYTES_PER_ELEMENT,(ne+1)*gt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,it.width,it.height,1,Mt,Ut,kt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Mt,Ut,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,it.width,it.height,it.depth,0,Mt,Ut,it.data);else if(b.isData3DTexture)xt?(Et&&e.texStorage3D(i.TEXTURE_3D,Yt,F,it.width,it.height,it.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Mt,Ut,it.data)):e.texImage3D(i.TEXTURE_3D,0,F,it.width,it.height,it.depth,0,Mt,Ut,it.data);else if(b.isFramebufferTexture){if(Et)if(xt)e.texStorage2D(i.TEXTURE_2D,Yt,F,it.width,it.height);else{let gt=it.width,ne=it.height;for(let kt=0;kt<Yt;kt++)e.texImage2D(i.TEXTURE_2D,kt,F,gt,ne,0,Mt,Ut,null),gt>>=1,ne>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==gt){gt.appendChild(it),p.add(b),gt.onpaint=ie=>{let De=ie.changedElements;for(let Je of p)De.includes(Je.image)&&(Je.needsUpdate=!0)},gt.requestPaint();return}let ne;try{ne=gt.getElementImageDefaultSize(it)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;gt.requestPaint();return}let kt=Math.ceil(ne.width),It=Math.ceil(ne.height);if(kt===0||It===0)return;(Et||I.__width!==kt||I.__height!==It)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,kt,It,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=kt,I.__height=It),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:kt,height:It}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(xt&&Et){let gt=$t(mt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,F,gt.width,gt.height)}for(let gt=0,ne=mt.length;gt<ne;gt++)ct=mt[gt],xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Mt,Ut,ct):e.texImage2D(i.TEXTURE_2D,gt,F,Mt,Ut,ct);b.generateMipmaps=!1}else if(xt){if(Et){let gt=$t(it);e.texStorage2D(i.TEXTURE_2D,Yt,F,gt.width,gt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ut,it)}else e.texImage2D(i.TEXTURE_2D,0,F,Mt,Ut,it);L(b)&&b.mipmapsAutoUpdate===!0&&P(ht),vt.__version=yt.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function je(I,b,Q){if(b.image.length!==6)return;let ht=we(I,b),J=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Q);let yt=n.get(J);if(J.version!==yt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Q);let vt=fe.getPrimaries(fe.workingColorSpace),lt=b.colorSpace===ai?null:fe.getPrimaries(b.colorSpace),it=b.colorSpace===ai||vt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Mt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ut=b.image[0]&&b.image[0].isDataTexture,F=[];for(let It=0;It<6;It++)!Mt&&!Ut?F[It]=E(b.image[It],!0,s.maxCubemapSize):F[It]=Ut?b.image[It].image:b.image[It],F[It]=zt(b,F[It]);let ct=F[0],mt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),Et=T(b.internalFormat,mt,xt,b.normalized,b.colorSpace),Ct=b.isVideoTexture!==!0,Yt=yt.__version===void 0||ht===!0,gt=J.dataReady,ne=A(b,ct);_e(i.TEXTURE_CUBE_MAP,b);let kt;if(b.isDepthTexture){if(Et=f(b.format===Xn,b.type),Yt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Et,ct.width,ct.height);else for(let It=0;It<6;It++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,ct.width,ct.height,0,mt,xt,null)}else if(Mt){Ct&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Et,ct.width,ct.height);for(let It=0;It<6;It++){kt=F[It].mipmaps;for(let ie=0;ie<kt.length;ie++){let De=kt[ie];b.format!==Nn?mt!==null?Ct?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ie,0,0,De.width,De.height,mt,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ie,Et,De.width,De.height,0,De.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ie,0,0,De.width,De.height,mt,xt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ie,Et,De.width,De.height,0,mt,xt,De.data)}}}else{if(kt=b.mipmaps,Ct&&Yt){kt.length>0&&ne++;let It=$t(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Et,It.width,It.height)}for(let It=0;It<6;It++)if(Ut){Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,F[It].width,F[It].height,mt,xt,F[It].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,F[It].width,F[It].height,0,mt,xt,F[It].data);for(let ie=0;ie<kt.length;ie++){let Je=kt[ie].image[It].image;Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ie+1,0,0,Je.width,Je.height,mt,xt,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ie+1,Et,Je.width,Je.height,0,mt,xt,Je.data)}}else{Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,0,0,mt,xt,F[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0,Et,mt,xt,F[It]);for(let ie=0;ie<kt.length;ie++){let De=kt[ie];Ct?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ie+1,0,0,mt,xt,De.image[It]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+It,ie+1,Et,mt,xt,De.image[It])}}}L(b)&&b.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),yt.__version=J.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function pe(I,b,Q,ht,J,yt){let vt=r.convert(Q.format,Q.colorSpace),lt=r.convert(Q.type),it=T(Q.internalFormat,vt,lt,Q.normalized,Q.colorSpace),Mt=n.get(b),Ut=n.get(Q);if(Ut.__renderTarget=b,!Mt.__hasExternalTextures){let F=Math.max(1,b.width>>yt),ct=Math.max(1,b.height>>yt);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,yt,it,F,ct,b.depth,0,vt,lt,null):e.texImage2D(J,yt,it,F,ct,0,vt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),At(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,J,Ut.__webglTexture,0,Ee(b)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,J,Ut.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(I,b,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let ht=b.depthTexture,J=ht&&ht.isDepthTexture?ht.type:null,yt=f(b.stencilBuffer,J),vt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;At(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(b),yt,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(b),yt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,yt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,I)}else{let ht=b.textures;for(let J=0;J<ht.length;J++){let yt=ht[J],vt=r.convert(yt.format,yt.colorSpace),lt=r.convert(yt.type),it=T(yt.internalFormat,vt,lt,yt.normalized,yt.colorSpace);At(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee(b),it,b.width,b.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee(b),it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(I,b,Q){let ht=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=n.get(b.depthTexture);J.__renderTarget=b;let yt=ht?b.depthTexture.image[0]:b.depthTexture.image;(!J.__webglTexture||yt.width!==b.width||yt.height!==b.height)&&(yt.width=b.width,yt.height=b.height,b.depthTexture.needsUpdate=!0),ht?Tt(b.depthTexture,0):St(b.depthTexture,0);let vt=J.__webglTexture,lt=Ee(b),it=ht?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,Mt=b.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Vn)At(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,it,vt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,it,vt,0);else if(b.depthTexture.format===Xn)At(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,it,vt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,it,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ke(I){let b=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let ht=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ht){let J=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ht.removeEventListener("dispose",J)};ht.addEventListener("dispose",J),b.__depthDisposeCallback=J}b.__boundDepthTexture=ht}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(Q)for(let ht=0;ht<6;ht++)Te(b.__webglFramebuffer[ht],I,ht);else I.texture.mipmaps.length>0?Te(b.__webglFramebuffer[0],I,0):Te(b.__webglFramebuffer,I,0);else if(Q){b.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ht]),b.__webglDepthbuffer[ht]===void 0)b.__webglDepthbuffer[ht]=i.createRenderbuffer(),Be(b.__webglDepthbuffer[ht],I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=b.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,yt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Be(b.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qe(I,b,Q){let ht=n.get(I);b!==void 0&&pe(ht.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ke(I)}function He(I){let b=I.texture,Q=n.get(I),ht=n.get(b);I.addEventListener("dispose",X),W(I);let J=I.textures,yt=I.isWebGLCubeRenderTarget===!0,vt=J.length>1;if(vt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=b.version,a.memory.textures++),yt){Q.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps.length>0){Q.__webglFramebuffer[lt]=[];for(let it=0;it<b.mipmaps.length;it++)Q.__webglFramebuffer[lt][it]=i.createFramebuffer()}else Q.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Q.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)Q.__webglFramebuffer[lt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(vt)for(let lt=0,it=J.length;lt<it;lt++){let Mt=n.get(J[lt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&At(I)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let lt=0;lt<J.length;lt++){let it=J[lt];Q.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[lt]);let Mt=r.convert(it.format,it.colorSpace),Ut=r.convert(it.type),F=T(it.internalFormat,Mt,Ut,it.normalized,it.colorSpace,I.isXRRenderTarget===!0),ct=Ee(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(Q.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),_e(i.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)pe(Q.__webglFramebuffer[lt][it],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,it);else pe(Q.__webglFramebuffer[lt],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);L(b)?P(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let lt=0,it=J.length;lt<it;lt++){let Mt=J[lt],Ut=n.get(Mt),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Ut.__webglTexture),_e(F,Mt),pe(Q.__webglFramebuffer,I,Mt,i.COLOR_ATTACHMENT0+lt,F,0),L(Mt)&&P(F)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(lt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,ht.__webglTexture),_e(lt,b),b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)pe(Q.__webglFramebuffer[it],I,b,i.COLOR_ATTACHMENT0,lt,it);else pe(Q.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,lt,0);L(b)?P(lt):b.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&ke(I)}function H(I){let b=I.textures;for(let Q=0,ht=b.length;Q<ht;Q++){let J=b[Q];if(L(J)&&J.mipmapsAutoUpdate===!0){let yt=U(I),vt=n.get(J).__webglTexture;e.bindTexture(yt,vt),P(yt),e.unbindTexture()}}}let fn=[];function Ae(I){if(I.samples>0){if(At(I)===!1){let b=I.textures,Q=I.width,ht=I.height,J=i.COLOR_BUFFER_BIT,yt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(I),lt=b.length>1;if(lt)for(let Mt=0;Mt<b.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Mt=0;Mt<b.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);let Ut=n.get(b[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,Q,ht,0,0,Q,ht,J,i.NEAREST),l===!0&&(fn.length=0,fn.push(i.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&fn.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Mt=0;Mt<b.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Mt]);let Ut=n.get(b[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ee(I){return Math.min(s.maxSamples,I.samples)}function At(I){let b=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pe(I){let b=a.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function zt(I,b){let Q=I.colorSpace,ht=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==Ts&&Q!==ai&&(fe.getTransfer(Q)===xe?(ht!==Nn||J!==pn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",Q)),b}function $t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=ft,this.getTextureUnits=Pt,this.setTextureUnits=Bt,this.setTexture2D=St,this.setTexture2DArray=Ft,this.setTexture3D=Wt,this.setTextureCube=Tt,this.rebindTextures=qe,this.setupRenderTarget=He,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=At,this.dispose=Z}function v0(i,t){function e(n,s=ai){let r,a=fe.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===ul)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===ga)return i.INT;if(n===Ln)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===pl)return i.ALPHA;if(n===ml)return i.RGB;if(n===Nn)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===va)return i.RED_INTEGER;if(n===wi)return i.RG;if(n===ya)return i.RG_INTEGER;if(n===Ma)return i.RGBA_INTEGER;if(n===$s||n===Ks||n===Qs||n===js)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$s)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$s)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Sa||n===ba||n===wa||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===Ea||n===Ra||n===Ca||n===Ia||n===tr||n===Pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===Ea)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ra)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ca)return r.COMPRESSED_R11_EAC;if(n===Ia)return r.COMPRESSED_SIGNED_R11_EAC;if(n===tr)return r.COMPRESSED_RG11_EAC;if(n===Pa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===La)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Na)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ua)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ba)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ha)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===Ya||n===Za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ja||n===$a||n===er||n===Ka)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ka)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M0=`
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

}`,Fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Us(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:y0,fragmentShader:M0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ln(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Gn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,m=null,x=null,v=null,w=typeof XRWebGLBinding<"u",g=new Fl,_={},E=e.getContextAttributes(),L=null,P=null,U=[],T=[],f=new he,A=null,W=null,D=new nn;D.viewport=new Ce;let G=new nn;G.viewport=new Ce;let X=[D,G],B=new da,q=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let St=U[ut];return St===void 0&&(St=new os,U[ut]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ut){let St=U[ut];return St===void 0&&(St=new os,U[ut]=St),St.getGripSpace()},this.getHand=function(ut){let St=U[ut];return St===void 0&&(St=new os,U[ut]=St),St.getHandSpace()};function et(ut){let St=T.indexOf(ut.inputSource);if(St===-1)return;let Ft=U[St];Ft!==void 0&&(Ft.update(ut.inputSource,ut.frame,c||a),Ft.dispatchEvent({type:ut.type,data:ut.inputSource}))}function K(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",dt);for(let ut=0;ut<U.length;ut++){let St=T[ut];St!==null&&(T[ut]=null,U[ut].disconnect(St))}q=null,Z=null,g.reset();for(let ut in _)delete _[ut];if(t.setRenderTarget(L),x=null,m=null,p=null,s=null,P=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(f.width,f.height,!1),W!==null){let ut=W.camera;ut.fov=W.fov,ut.zoom=W.zoom,ut.updateProjectionMatrix(),W=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",K),s.addEventListener("inputsourceschange",dt),E.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(f),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,Wt=null,Tt=null;E.depth&&(Tt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=E.stencil?Xn:Vn,Wt=E.stencil?Bi:Ln);let Xt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(Xt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),P=new xn(m.textureWidth,m.textureHeight,{format:Nn,type:pn,depthTexture:new ii(m.textureWidth,m.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Ft={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),P=new xn(x.framebufferWidth,x.framebufferHeight,{format:Nn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function dt(ut){for(let St=0;St<ut.removed.length;St++){let Ft=ut.removed[St],Wt=T.indexOf(Ft);Wt>=0&&(T[Wt]=null,U[Wt].disconnect(Ft))}for(let St=0;St<ut.added.length;St++){let Ft=ut.added[St],Wt=T.indexOf(Ft);if(Wt===-1){for(let Xt=0;Xt<U.length;Xt++)if(Xt>=T.length){T.push(Ft),Wt=Xt;break}else if(T[Xt]===null){T[Xt]=Ft,Wt=Xt;break}if(Wt===-1)break}let Tt=U[Wt];Tt&&Tt.connect(Ft)}}function ot(ut,St){St===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(St.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let St=ut.near,Ft=ut.far;g.texture!==null&&(g.depthNear>0&&(St=g.depthNear),g.depthFar>0&&(Ft=g.depthFar)),B.near=G.near=D.near=St,B.far=G.far=D.far=Ft,(q!==B.near||Z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),q=B.near,Z=B.far),B.layers.mask=ut.layers.mask|6,D.layers.mask=B.layers.mask&-5,G.layers.mask=B.layers.mask&-3;let Wt=ut.parent,Tt=B.cameras;ot(B,Wt);for(let Xt=0;Xt<Tt.length;Xt++)ot(Tt[Xt],Wt);B.projectionMatrix.copy(D.projectionMatrix),B.projectionMatrixInverse.copy(D.projectionMatrixInverse),W===null&&ut.isPerspectiveCamera&&(W={camera:ut,fov:ut.fov,zoom:ut.zoom}),ft(ut,B,Wt)};function ft(ut,St,Ft){Ft===null?ut.matrix.copy(St.matrixWorld):(ut.matrix.copy(Ft.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(St.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(St.projectionMatrix),ut.projectionMatrixInverse.copy(St.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=qr*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(m===null&&x===null))return l},this.setFoveation=function(ut){l=ut,m!==null&&(m.fixedFoveation=ut),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ut)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(ut){return _[ut]};let Pt=null;function Bt(ut,St){if(u=St.getViewerPose(c||a),v=St,u!==null){let Ft=u.views;x!==null&&(t.setRenderTargetFramebuffer(P,x.framebuffer),t.setRenderTarget(P));let Wt=!1;Ft.length!==B.cameras.length&&(B.cameras.length=0,Wt=!0);for(let qt=0;qt<Ft.length;qt++){let _e=Ft[qt],we=null;if(x!==null)we=x.getViewport(_e);else{let ze=p.getViewSubImage(m,_e);we=ze.viewport,qt===0&&(t.setRenderTargetTextures(P,ze.colorTexture,ze.depthStencilTexture),t.setRenderTarget(P))}let re=X[qt];re===void 0&&(re=new nn,re.layers.enable(qt),re.viewport=new Ce,X[qt]=re),re.matrix.fromArray(_e.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(_e.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(we.x,we.y,we.width,we.height),qt===0&&(B.matrix.copy(re.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Wt===!0&&B.cameras.push(re)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){p=n.getBinding();let qt=p.getDepthInformation(Ft[0]);qt&&qt.isValid&&qt.texture&&g.init(qt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&w){t.state.unbindTexture(),p=n.getBinding();for(let qt=0;qt<Ft.length;qt++){let _e=Ft[qt].camera;if(_e){let we=_[_e];we||(we=new Us,_[_e]=we);let re=p.getCameraImage(_e);we.sourceTexture=re}}}}for(let Ft=0;Ft<U.length;Ft++){let Wt=T[Ft],Tt=U[Ft];Wt!==null&&Tt!==void 0&&Tt.update(Wt,St,c||a)}Pt&&Pt(ut,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),v=null}let le=new Th;le.setAnimationLoop(Bt),this.setAnimationLoop=function(ut){Pt=ut},this.dispose=function(){}}},S0=new Ue,Uh=new te;Uh.set(-1,0,0,0,1,0,0,0,1);function b0(i,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function n(g,_){_.color.getRGB(g.fogColor.value,bl(i)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function s(g,_,E,L,P){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),p(g,_)):_.isMeshPhongMaterial?(r(g,_),u(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),m(g,_),_.isMeshPhysicalMaterial&&x(g,_,P)):_.isMeshMatcapMaterial?(r(g,_),v(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),w(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(a(g,_),_.isLineDashedMaterial&&o(g,_)):_.isPointsMaterial?l(g,_,E,L):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===cn&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===cn&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let E=t.get(_),L=E.envMap,P=E.envMapRotation;L&&(g.envMap.value=L,g.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(P)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Uh),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function a(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function o(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,E,L){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*E,g.scale.value=L*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function u(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function p(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function m(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function x(g,_,E){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===cn&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,_){_.matcap&&(g.matcap.value=_.matcap)}function w(g,_){let E=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function w0(i,t,e,n){let s={},r={};function a(E,L){let P=L.program;n.uniformBlockBinding(E,P,s[E.id])}function o(E,L){let P=s[E.id];P===void 0&&(v(E),P=l(E),s[E.id]=P,E.addEventListener("dispose",g));let U=L.program;n.updateUBOMapping(E,U);let T=t.render.frame;r[E.id]!==T&&(c(E),r[E.id]=T)}function l(E){let L=i.createBuffer(),P=E.__size,U=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,P,U),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(E){let L=s[E.id],P=E.uniforms,U=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let T=0,f=P.length;T<f;T++){let A=P[T];if(Array.isArray(A))for(let W=0,D=A.length;W<D;W++)u(A[W],T,W,U);else u(A,T,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(E,L,P,U){if(m(E,L,P,U)===!0){let T=E.__offset,f=E.value;if(Array.isArray(f)){let A=0;for(let W=0;W<f.length;W++){let D=f[W],G=w(D,!0);p(D,E.__data,A),A+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else p(f,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,E.__data)}}function p(E,L,P){typeof E=="number"||typeof E=="boolean"?L[P]=E:E.isMatrix3?(L[P]=E.elements[0],L[P+1]=E.elements[1],L[P+2]=E.elements[2],L[P+3]=0,L[P+4]=E.elements[3],L[P+5]=E.elements[4],L[P+6]=E.elements[5],L[P+7]=0,L[P+8]=E.elements[6],L[P+9]=E.elements[7],L[P+10]=E.elements[8],L[P+11]=0):ArrayBuffer.isView(E)?L.set(E.subarray(0,L.length-P),P):E.toArray(L,P)}function m(E,L,P,U){let T=E.value,f=L+"_"+P;if(Array.isArray(T)){U[f]===void 0&&(U[f]=[]);let A=U[f],W=!1;for(let D=0;D<T.length;D++)x(T[D],A,D)===!0&&(W=!0);return W}return x(T,U,f)}function x(E,L,P){if(L[P]===void 0)return typeof E=="number"||typeof E=="boolean"?L[P]=E:ArrayBuffer.isView(E)?L[P]=E.slice():L[P]=E.clone(),!0;{let U=L[P];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return L[P]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(U.equals(E)===!1)return U.copy(E),!0}}return!1}function v(E){let L=E.uniforms,P=0,U=16;for(let f=0,A=L.length;f<A;f++){let W=Array.isArray(L[f])?L[f]:[L[f]];for(let D=0,G=W.length;D<G;D++){let X=W[D],B=Array.isArray(X.value)?X.value:[X.value],q=Array.isArray(L[f])||Array.isArray(X.value),Z=P;for(let K=0,dt=B.length;K<dt;K++){let ot=B[K],ft=w(ot,q),Pt=P%U,Bt=Pt%ft.boundary,le=Pt+Bt;P+=Bt,le!==0&&U-le<ft.storage&&(P+=U-le),K===0&&(Z=P),P+=ft.storage}let et=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new et((P-Z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Z}}let T=P%U;return T>0&&(P+=U-T),E.__size=P,E.__cache={},this}function w(E,L){let P={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(P.boundary=4,P.storage=4):E.isVector2?(P.boundary=8,P.storage=8):E.isVector3||E.isColor?(P.boundary=16,P.storage=12):E.isVector4?(P.boundary=16,P.storage=16):E.isMatrix3?(P.boundary=16,P.storage=48):E.isMatrix4?(P.boundary=16,P.storage=64):E.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(P.boundary=16,P.storage=E.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",E),L===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function g(E){let L=E.target;L.removeEventListener("dispose",g),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function _(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:_}}var T0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function A0(){return qn===null&&(qn=new Kr(T0,16,16,wi,Dn),qn.name="DFG_LUT",qn.minFilter=rn,qn.magFilter=rn,qn.wrapS=Bn,qn.wrapT=Bn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var ao=class{constructor(t={}){let{canvas:e=$c(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:x=pn}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let w=x,g=new Set([Ma,ya,va]),_=new Set([pn,Ln,ds,Bi,_a,xa]),E=new Uint32Array(4),L=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,T=null,f=[],A=[],W=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,G=!1,X=null,B=null,q=null,Z=null;this._outputColorSpace=en;let et=0,K=0,dt=null,ot=-1,ft=null,Pt=new Ce,Bt=new Ce,le=null,ut=new ue(0),St=0,Ft=e.width,Wt=e.height,Tt=1,Xt=null,Ie=null,qt=new Ce(0,0,Ft,Wt),_e=new Ce(0,0,Ft,Wt),we=!1,re=new _i,ze=new Qr,ge=!1,je=!1,pe=new Ue,Be=new tt,Te=new Ce,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function He(){return dt===null?Tt:1}let H=n;function fn(h,M){return e.getContext(h,M)}let Ae,Ee,At,Pe,zt,$t,I,b,Q,ht,J,yt,vt,lt,it,Mt,Ut,F,ct,mt,xt,Et,Ct;try{let h={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",It,!1),H===null){let M="webgl2";if(H=fn(M,h),H===null)throw fn(M)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(h){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),Kt("WebGLRenderer: "+h.message),h}function Yt(){Ae=new Op(H),Ae.init(),xt=new v0(H,Ae),Ee=new Ap(H,Ae,t,xt),At=new _0(H,Ae),Ee.reversedDepthBuffer&&m&&At.buffers.depth.setReversed(!0),B=H.createFramebuffer(),q=H.createFramebuffer(),Z=H.createFramebuffer(),Pe=new kp(H),zt=new i0,$t=new x0(H,Ae,At,zt,Ee,xt,Pe),I=new Fp(D),b=new Bu(H),Et=new wp(H,b),Q=new Bp(H,b,Pe,Et),ht=new Gp(H,Q,b,Et,Pe),F=new Vp(H,Ee,$t),it=new Ep(zt),J=new n0(D,I,Ae,Ee,Et,it),yt=new b0(D,zt),vt=new r0,lt=new u0(Ae),Ut=new bp(D,I,At,ht,v,l),Mt=new g0(D,ht,Ee),Ct=new w0(H,Pe,Ee,At),ct=new Tp(H,Ae,Pe),mt=new zp(H,Ae,Pe),Pe.programs=J.programs,D.capabilities=Ee,D.extensions=Ae,D.properties=zt,D.renderLists=vt,D.shadowMap=Mt,D.state=At,D.info=Pe}w!==pn&&(W=new Wp(w,e.width,e.height,o,s,r));let gt=new Ol(D,H);this.xr=gt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let h=Ae.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){let h=Ae.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(h){h===void 0||h===Tt||(Tt=h,this.setSize(Ft,Wt,!1))},this.getSize=function(h){return h.set(Ft,Wt)},this.setSize=function(h,M,C=!0){if(gt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ft=h,Wt=M,e.width=Math.floor(h*Tt),e.height=Math.floor(M*Tt),C===!0&&(e.style.width=h+"px",e.style.height=M+"px"),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,h,M)},this.getDrawingBufferSize=function(h){return h.set(Ft*Tt,Wt*Tt).floor()},this.setDrawingBufferSize=function(h,M,C){Ft=h,Wt=M,Tt=C,e.width=Math.floor(h*C),e.height=Math.floor(M*C),W!==null&&W.setSize(e.width,e.height),this.setViewport(0,0,h,M)},this.setEffects=function(h){if(w===pn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let M=0;M<h.length;M++)if(h[M].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(Pt)},this.getViewport=function(h){return h.copy(qt)},this.setViewport=function(h,M,C,R){h.isVector4?qt.set(h.x,h.y,h.z,h.w):qt.set(h,M,C,R),At.viewport(Pt.copy(qt).multiplyScalar(He()).round())},this.getScissor=function(h){return h.copy(_e)},this.setScissor=function(h,M,C,R){h.isVector4?_e.set(h.x,h.y,h.z,h.w):_e.set(h,M,C,R),At.scissor(Bt.copy(_e).multiplyScalar(He()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(h){At.setScissorTest(we=h)},this.setOpaqueSort=function(h){Xt=h},this.setTransparentSort=function(h){Ie=h},this.getClearColor=function(h){return h.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(h=!0,M=!0,C=!0){let R=0;if(h){let N=!1;if(dt!==null){let V=dt.texture.format;N=g.has(V)}if(N){let V=dt.texture.type,Y=_.has(V),k=Ut.getClearColor(),$=Ut.getClearAlpha(),j=k.r,nt=k.g,at=k.b;Y?(E[0]=j,E[1]=nt,E[2]=at,E[3]=$,H.clearBufferuiv(H.COLOR,0,E)):(L[0]=j,L[1]=nt,L[2]=at,L[3]=$,H.clearBufferiv(H.COLOR,0,L))}else R|=H.COLOR_BUFFER_BIT}M&&(R|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),C&&(R|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&H.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),X=h},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),W!==null&&W.dispose(),Ut.dispose(),vt.dispose(),lt.dispose(),$t.dispose(),zt.dispose(),I.dispose(),ht.dispose(),Q.dispose(),Et.dispose(),Ct.dispose(),J.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",or),gt.removeEventListener("sessionend",xs),Un.stop()};function ne(h){h.preventDefault(),Ml("WebGLRenderer: Context Lost."),G=!0}function kt(){Ml("WebGLRenderer: Context Restored."),G=!1;let h=Pe.autoReset,M=Mt.enabled,C=Mt.autoUpdate,R=Mt.needsUpdate,N=Mt.type;Yt(),Pe.autoReset=h,Mt.enabled=M,Mt.autoUpdate=C,Mt.needsUpdate=R,Mt.type=N}function It(h){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function ie(h){let M=h.target;M.removeEventListener("dispose",ie),De(M)}function De(h){Je(h),zt.remove(h)}function Je(h){let M=zt.get(h).programs;M!==void 0&&(M.forEach(function(C){J.releaseProgram(C)}),(h.isShaderMaterial||h.isNodeMaterial)&&J.releaseShaderCache(h))}this.renderBufferDirect=function(h,M,C,R,N,V){M===null&&(M=ke);let Y=N.isMesh&&N.matrixWorld.determinantAffine()<0,k=y(h,M,C,R,N);At.setMaterial(R,Y);let $=C.index,j=1;if(R.wireframe===!0){if($=Q.getWireframeAttribute(C),$===void 0)return;j=2}let nt=C.drawRange,at=C.attributes.position,st=nt.start*j,_t=(nt.start+nt.count)*j;V!==null&&(st=Math.max(st,V.start*j),_t=Math.min(_t,(V.start+V.count)*j)),$!==null?(st=Math.max(st,0),_t=Math.min(_t,$.count)):at!=null&&(st=Math.max(st,0),_t=Math.min(_t,at.count));let wt=_t-st;if(wt<0||wt===1/0)return;Et.setup(N,R,k,C,$);let Rt,bt=ct;if($!==null&&(Rt=b.get($),bt=mt,bt.setIndex(Rt)),N.isMesh)R.wireframe===!0?(At.setLineWidth(R.wireframeLinewidth*He()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if(N.isLine){let pt=R.linewidth;pt===void 0&&(pt=1),At.setLineWidth(pt*He()),N.isLineSegments?bt.setMode(H.LINES):N.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else N.isPoints?bt.setMode(H.POINTS):N.isSprite&&bt.setMode(H.TRIANGLES);if(N.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))bt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let pt=N._multiDrawStarts,rt=N._multiDrawCounts,Lt=N._multiDrawCount,Dt=$?b.get($).bytesPerElement:1,Vt=zt.get(R).currentProgram.getUniforms();for(let ae=0;ae<Lt;ae++)Vt.setValue(H,"_gl_DrawID",ae),bt.render(pt[ae]/Dt,rt[ae])}else if(N.isInstancedMesh)bt.renderInstances(st,wt,N.count);else if(C.isInstancedBufferGeometry){let pt=C._maxInstanceCount!==void 0?C._maxInstanceCount:1/0,rt=Math.min(C.instanceCount,pt);bt.renderInstances(st,wt,rt)}else bt.render(st,wt)};function ar(h,M,C,R){X!==null&&h.isNodeMaterial&&X.setObject(R,h),ge===!0&&it.setState(h,C,!1),h.transparent===!0&&h.side===bn&&h.forceSinglePass===!1?(h.side=cn,h.needsUpdate=!0,Ri(h,M,R),h.side=Si,h.needsUpdate=!0,Ri(h,M,R),h.side=bn):Ri(h,M,R)}this.compile=function(h,M,C=null){C===null&&(C=h),X!==null&&X.renderStart(h,M,C),T=lt.get(C),T.init(M),A.push(T),C.traverseVisible(function(N){N.isLight&&N.layers.test(M.layers)&&(T.pushLight(N),N.castShadow&&T.pushShadow(N))}),h!==C&&h.traverseVisible(function(N){N.isLight&&N.layers.test(M.layers)&&(T.pushLight(N),N.castShadow&&T.pushShadow(N))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),je=this.localClippingEnabled,ge=it.init(this.clippingPlanes,je),ge===!0&&it.setGlobalState(this.clippingPlanes,M),X!==null&&Mt.render(T.state.shadowsArray,C,M);let R=new Set;return h.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let V=N.material;if(V)if(Array.isArray(V))for(let Y=0;Y<V.length;Y++){let k=V[Y];ar(k,C,M,N),R.add(k)}else ar(V,C,M,N),R.add(V)}),T=A.pop(),X!==null&&X.renderEnd(),R},this.compileAsync=function(h,M,C=null){let R=this.compile(h,M,C);return new Promise(N=>{function V(){if(R.forEach(function(Y){let $=zt.get(Y).currentProgram;($===void 0||$.isReady())&&R.delete(Y)}),R.size===0){N(h);return}setTimeout(V,10)}Ae.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let Tn=null;function fo(h){Tn&&Tn(h)}function or(){Un.stop()}function xs(){Un.start()}let Un=new Th;Un.setAnimationLoop(fo),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(h){Tn=h,gt.setAnimationLoop(h),h===null?Un.stop():Un.start()},gt.addEventListener("sessionstart",or),gt.addEventListener("sessionend",xs),this.render=function(h,M){if(M!==void 0&&M.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;X!==null&&X.renderStart(h,M);let C=gt.enabled===!0&&gt.isPresenting===!0,R=W!==null&&(dt===null||C)&&W.begin(D,dt);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),M.parent===null&&M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(M),M=gt.getCamera()),h.isScene===!0&&h.onBeforeRender(D,h,M,dt),T=lt.get(h,A.length),T.init(M),T.state.textureUnits=$t.getTextureUnits(),A.push(T),pe.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),M.isArrayCamera?ze.setFromArrayCamera(M):re.setFromProjectionMatrix(pe,Sn,M.reversedDepth),je=this.localClippingEnabled,ge=it.init(this.clippingPlanes,je),U=vt.get(h,f.length),U.init(),f.push(U),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Y=D.xr.getDepthSensingMesh();Y!==null&&ci(Y,M,-1/0,D.sortObjects)}ci(h,M,0,D.sortObjects),U.finish(),X!==null&&X.updateLights(T.state.lightsArray),D.sortObjects===!0&&U.sort(Xt,Ie),qe=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,qe&&Ut.addToRenderList(U,h),this.info.autoReset===!0&&this.info.reset(),ge===!0&&it.beginShadows();let N=T.state.shadowsArray;if(Mt.render(N,h,M),ge===!0&&it.endShadows(),(R&&W.hasRenderPass())===!1){let Y=U.opaque,k=U.transmissive;if(T.setupLights(),M.isArrayCamera){let $=M.cameras;if(k.length>0)for(let j=0,nt=$.length;j<nt;j++){let at=$[j];ve(Y,k,h,at)}qe&&Ut.render(h);for(let j=0,nt=$.length;j<nt;j++){let at=$[j];Ei(U,h,at,at.viewport)}}else k.length>0&&ve(Y,k,h,M),qe&&Ut.render(h),Ei(U,h,M)}dt!==null&&K===0&&($t.updateMultisampleRenderTarget(dt),$t.updateRenderTargetMipmap(dt)),R&&W.end(D),h.isScene===!0&&h.onAfterRender(D,h,M),Et.resetDefaultState(),ot=-1,ft=null,A.pop(),A.length>0?(T=A[A.length-1],$t.setTextureUnits(T.state.textureUnits),ge===!0&&it.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,f.pop(),f.length>0?U=f[f.length-1]:U=null,X!==null&&X.renderEnd()};function ci(h,M,C,R){if(h.visible===!1)return;if(h.layers.test(M.layers)){if(h.isGroup)C=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(M);else if(h.isLight)T.pushLight(h),h.castShadow&&T.pushShadow(h);else if(h.isSprite){let Y=M.isArrayCamera?ze:re;if(!h.frustumCulled||h.intersectsFrustum(Y)){R&&Te.setFromMatrixPosition(h.matrixWorld).applyMatrix4(pe);let k=ht.update(h),$=h.material;$.visible&&U.push(h,k,$,C,Te.z,null,M)}}else if(h.isMesh||h.isLine||h.isPoints){let Y=M.isArrayCamera?ze:re;if(!h.frustumCulled||h.intersectsFrustum(Y)){let k=ht.update(h),$=h.material;if(R&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),Te.copy(h.boundingSphere.center)):(k.boundingSphere===null&&k.computeBoundingSphere(),Te.copy(k.boundingSphere.center)),Te.applyMatrix4(h.matrixWorld).applyMatrix4(pe)),Array.isArray($)){let j=k.groups;for(let nt=0,at=j.length;nt<at;nt++){let st=j[nt],_t=$[st.materialIndex];_t&&_t.visible&&U.push(h,k,_t,C,Te.z,st,M)}}else $.visible&&U.push(h,k,$,C,Te.z,null,M)}}}let V=h.children;for(let Y=0,k=V.length;Y<k;Y++)ci(V[Y],M,C,R)}function Ei(h,M,C,R){let{opaque:N,transmissive:V,transparent:Y}=h;T.setupLightsView(C),ge===!0&&it.setGlobalState(D.clippingPlanes,C),R&&At.viewport(Pt.copy(R)),N.length>0&&hi(N,M,C),V.length>0&&hi(V,M,C),Y.length>0&&hi(Y,M,C),At.buffers.depth.setTest(!0),At.buffers.depth.setMask(!0),At.buffers.color.setMask(!0),At.setPolygonOffset(!1)}function ve(h,M,C,R){if((C.isScene===!0?C.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[R.id]===void 0){let st=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[R.id]=new xn(1,1,{generateMipmaps:!0,type:st?Dn:pn,minFilter:Oi,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let V=T.state.transmissionRenderTarget[R.id],Y=R.viewport||Pt;V.setSize(Y.z*D.transmissionResolutionScale,Y.w*D.transmissionResolutionScale);let k=D.getRenderTarget(),$=D.getActiveCubeFace(),j=D.getActiveMipmapLevel();D.setRenderTarget(V),D.getClearColor(ut),St=D.getClearAlpha(),St<1&&D.setClearColor(16777215,.5),D.clear(),qe&&Ut.render(C);let nt=D.toneMapping;D.toneMapping=Wn;let at=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),T.setupLightsView(R),ge===!0&&it.setGlobalState(D.clippingPlanes,R),hi(h,C,R),$t.updateMultisampleRenderTarget(V),$t.updateRenderTargetMipmap(V),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,wt=M.length;_t<wt;_t++){let Rt=M[_t],{object:bt,geometry:pt,material:rt,group:Lt}=Rt;if(rt.side===bn&&bt.layers.test(R.layers)){let Dt=rt.side;rt.side=cn,rt.needsUpdate=!0,mn(bt,C,R,pt,rt,Lt),rt.side=Dt,rt.needsUpdate=!0,st=!0}}st===!0&&($t.updateMultisampleRenderTarget(V),$t.updateRenderTargetMipmap(V))}D.setRenderTarget(k,$,j),D.setClearColor(ut,St),at!==void 0&&(R.viewport=at),D.toneMapping=nt}function hi(h,M,C){let R=M.isScene===!0?M.overrideMaterial:null;for(let N=0,V=h.length;N<V;N++){let Y=h[N],{object:k,geometry:$,group:j}=Y,nt=Y.material;nt.allowOverride===!0&&R!==null&&(nt=R),k.layers.test(C.layers)&&mn(k,M,C,$,nt,j)}}function mn(h,M,C,R,N,V){X!==null&&N.isNodeMaterial&&X.setObject(h,N),h.onBeforeRender(D,M,C,R,N,V),h.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),N.onBeforeRender(D,M,C,R,h,V),N.transparent===!0&&N.side===bn&&N.forceSinglePass===!1?(N.side=cn,N.needsUpdate=!0,D.renderBufferDirect(C,M,R,N,h,V),N.side=Si,N.needsUpdate=!0,D.renderBufferDirect(C,M,R,N,h,V),N.side=bn):D.renderBufferDirect(C,M,R,N,h,V),h.onAfterRender(D,M,C,R,N,V)}function Zn(h){let M=0;for(let C of h)C.texture!==null&&M++;return M}function Ri(h,M,C){M.isScene!==!0&&(M=ke);let R=zt.get(h),N=T.state.lights,V=T.state.shadowsArray,Y=N.state.version,k=J.getParameters(h,N.state,V,M,C,T.state.lightProbeGridArray),$=J.getProgramCacheKey(k),j=R.programs;R.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?M.environment:null,R.fog=M.fog;let nt=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;R.envMap=I.get(h.envMap||R.environment,nt),R.envMapRotation=R.environment!==null&&h.envMap===null?M.environmentRotation:h.envMapRotation,j===void 0&&(h.addEventListener("dispose",ie),j=new Map,R.programs=j,R.programVariants=new Map);let at=j.get($);if(at!==void 0){if(R.currentProgram===at&&R.lightsStateVersion===Y)return d(h,k),at}else k.uniforms=J.getUniforms(h),X!==null&&h.isNodeMaterial&&X.build(h,C,k),h.onBeforeCompile(k,D),at=J.acquireProgram(k,$),j.set($,at),R.uniforms=k.uniforms;let st=R.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(st.clippingPlanes=it.uniform),d(h,k),R.needsLights=z(h),R.lightsStateVersion=Y,R.needsLights&&(st.ambientLightColor.value=N.state.ambient,st.sunLights.value=N.state.sun,st.sunLightShadows.value=N.state.sunShadow,st.directionalLights.value=N.state.directional,st.directionalLightShadows.value=N.state.directionalShadow,st.spotLights.value=N.state.spot,st.spotLightShadows.value=N.state.spotShadow,st.rectAreaLights.value=N.state.rectArea,st.ltc_1.value=N.state.rectAreaLTC1,st.ltc_2.value=N.state.rectAreaLTC2,st.pointLights.value=N.state.point,st.pointLightShadows.value=N.state.pointShadow,st.hemisphereLights.value=N.state.hemi,st.sunShadowMatrix.value=N.state.sunShadowMatrix,st.sunShadowCascade.value=N.state.sunShadowCascade,st.directionalShadowMatrix.value=N.state.directionalShadowMatrix,st.spotLightMatrix.value=N.state.spotLightMatrix,st.spotLightMap.value=N.state.spotLightMap,st.pointShadowMatrix.value=N.state.pointShadowMatrix),R.numLightProbeGrids=Zn(T.state.lightProbeGridArray),R.currentProgram=at,R.uniformsList=null,at}function po(h,M,C,R,N){let V=zt.get(h),Y=V.currentProgram.id+","+R+","+N,k=V.programVariants.get(Y);return k===void 0?(k=Ri(h,M,C),V.programVariants.set(Y,k)):(V.currentProgram=k,V.uniformsList=null,V.outputColorSpace=R,V.toneMapping=N),k}function mo(h){if(h.uniformsList===null){let M=h.currentProgram.getUniforms();h.uniformsList=ps.seqWithValue(M.seq,h.uniforms)}return h.uniformsList}function d(h,M){let C=zt.get(h);C.outputColorSpace=M.outputColorSpace,C.batching=M.batching,C.batchingColor=M.batchingColor,C.instancing=M.instancing,C.instancingColor=M.instancingColor,C.instancingMorph=M.instancingMorph,C.skinning=M.skinning,C.morphTargets=M.morphTargets,C.morphNormals=M.morphNormals,C.morphColors=M.morphColors,C.morphTargetsCount=M.morphTargetsCount,C.numClippingPlanes=M.numClippingPlanes,C.numIntersection=M.numClipIntersection,C.vertexAlphas=M.vertexAlphas,C.vertexTangents=M.vertexTangents,C.toneMapping=M.toneMapping}function y(h,M,C,R,N){M.isScene!==!0&&(M=ke),$t.resetTextureUnits();let V=M.fog,Y=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?M.environment:null,k=dt===null?D.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:fe.workingColorSpace,$=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,j=I.get(R.envMap||Y,$),nt=R.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,at=!!C.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),st=!!C.morphAttributes.position,_t=!!C.morphAttributes.normal,wt=!!C.morphAttributes.color,Rt=Wn;R.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Rt=D.toneMapping);let bt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,pt=bt!==void 0?bt.length:0,rt=zt.get(R),Lt=T.state.lights;if(ge===!0&&(je===!0||h!==ft)){let Zt=h===ft&&R.id===ot;it.setState(R,h,Zt)}let Dt=!1,Vt=!1;R.version===rt.__version?rt.needsLights&&rt.lightsStateVersion!==Lt.state.version||N.isBatchedMesh&&rt.batching===!1||!N.isBatchedMesh&&rt.batching===!0||N.isBatchedMesh&&rt.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&rt.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&rt.instancing===!1||!N.isInstancedMesh&&rt.instancing===!0||N.isSkinnedMesh&&rt.skinning===!1||!N.isSkinnedMesh&&rt.skinning===!0||N.isInstancedMesh&&rt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&rt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&rt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&rt.instancingMorph===!1&&N.morphTexture!==null||rt.envMap!==j||R.fog===!0&&rt.fog!==V||rt.numClippingPlanes!==void 0&&(rt.numClippingPlanes!==it.numPlanes||rt.numIntersection!==it.numIntersection)||rt.vertexAlphas!==nt||rt.vertexTangents!==at||rt.morphTargets!==st||rt.morphNormals!==_t||rt.morphColors!==wt||rt.morphTargetsCount!==pt||rt.numLightProbeGrids!==Zn(T.state.lightProbeGridArray)?Dt=!0:(rt.outputColorSpace!==k||rt.toneMapping!==Rt)&&(Vt=!0):(Dt=!0,rt.__version=R.version);let ae=rt.currentProgram;(Dt===!0||Vt===!0)&&(ae=Vt===!0?po(R,M,N,k,Rt):Ri(R,M,N),X&&R.isNodeMaterial&&X.onUpdateProgram(R,ae,rt));let ce=!1,Gt=!1,jt=!1,Ht=ae.getUniforms(),Jt=rt.uniforms;if(At.useProgram(ae.program)&&(ce=!0,Gt=!0,jt=!0),R.id!==ot&&(ot=R.id,Gt=!0),ce||ft!==h){At.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),Ht.setValue(H,"projectionMatrix",h.projectionMatrix),Ht.setValue(H,"viewMatrix",h.matrixWorldInverse);let Ot=Ht.map.cameraPosition;Ot!==void 0&&Ot.setValue(H,Be.setFromMatrixPosition(h.matrixWorld)),Ee.logarithmicDepthBuffer&&Ht.setValue(H,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&Ht.setValue(H,"isOrthographic",h.isOrthographicCamera===!0),ft!==h&&(ft=h,Gt=!0,jt=!0)}if(rt.needsLights&&(Lt.state.sunShadowMap.length>0&&Ht.setValue(H,"sunShadowMap",Lt.state.sunShadowMap,$t),Lt.state.directionalShadowMap.length>0&&Ht.setValue(H,"directionalShadowMap",Lt.state.directionalShadowMap,$t),Lt.state.spotShadowMap.length>0&&Ht.setValue(H,"spotShadowMap",Lt.state.spotShadowMap,$t),Lt.state.pointShadowMap.length>0&&Ht.setValue(H,"pointShadowMap",Lt.state.pointShadowMap,$t)),N.isSkinnedMesh){Ht.setOptional(H,N,"bindMatrix"),Ht.setOptional(H,N,"bindMatrixInverse");let Zt=N.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Ht.setValue(H,"boneTexture",Zt.boneTexture,$t))}N.isBatchedMesh&&(Ht.setOptional(H,N,"batchingTexture"),Ht.setValue(H,"batchingTexture",N._matricesTexture,$t),Ht.setOptional(H,N,"batchingIdTexture"),Ht.setValue(H,"batchingIdTexture",N._indirectTexture,$t),Ht.setOptional(H,N,"batchingColorTexture"),N._colorsTexture!==null&&Ht.setValue(H,"batchingColorTexture",N._colorsTexture,$t));let ee=C.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&F.update(N,C,ae),(Gt||rt.receiveShadow!==N.receiveShadow)&&(rt.receiveShadow=N.receiveShadow,Ht.setValue(H,"receiveShadow",N.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&M.environment!==null&&(Jt.envMapIntensity.value=M.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=A0()),Gt){if(Ht.setValue(H,"toneMappingExposure",D.toneMappingExposure),rt.needsLights&&S(Jt,jt),V&&R.fog===!0&&yt.refreshFogUniforms(Jt,V),yt.refreshMaterialUniforms(Jt,R,Tt,Wt,T.state.transmissionRenderTarget[h.id]),rt.needsLights&&rt.numLightProbeGrids>0){let Zt=P,Ot=0;for(let me of T.state.lightProbeGridArray)me.texture!==null&&(Zt.textures[Ot]=me.texture,Zt.min[Ot]=me.boundingBox.min,Zt.max[Ot]=me.boundingBox.max,Zt.resolution[Ot]=me.resolution,Zt.intensity[Ot]=me.intensity,Ot++);for(let me in Zt)Zt[me].length=Ot;Jt.probesSH.value=Zt.textures,Jt.probesMin.value=Zt.min,Jt.probesMax.value=Zt.max,Jt.probesResolution.value=Zt.resolution,Jt.probesIntensity.value=Zt.intensity}ps.upload(H,mo(rt),Jt,$t)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(ps.upload(H,mo(rt),Jt,$t),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&Ht.setValue(H,"center",N.center),Ht.setValue(H,"modelViewMatrix",N.modelViewMatrix),Ht.setValue(H,"normalMatrix",N.normalMatrix),Ht.setValue(H,"modelMatrix",N.matrixWorld),R.uniformsGroups!==void 0){let Zt=R.uniformsGroups;for(let Ot=0,me=Zt.length;Ot<me;Ot++){let se=Zt[Ot];Ct.update(se,ae),Ct.bind(se,ae)}}return ae}function S(h,M){h.ambientLightColor.needsUpdate=M,h.sunLights.needsUpdate=M,h.sunLightShadows.needsUpdate=M,h.directionalLights.needsUpdate=M,h.directionalLightShadows.needsUpdate=M,h.pointLights.needsUpdate=M,h.pointLightShadows.needsUpdate=M,h.spotLights.needsUpdate=M,h.spotLightShadows.needsUpdate=M,h.rectAreaLights.needsUpdate=M,h.hemisphereLights.needsUpdate=M}function z(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(h,M,C){let R=zt.get(h);R.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),zt.get(h.texture).__webglTexture=M,zt.get(h.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:C,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,M){let C=zt.get(h);C.__webglFramebuffer=M,C.__useDefaultFramebuffer=M===void 0},this.setRenderTarget=function(h,M=0,C=0){dt=h,et=M,K=C;let R=null,N=!1,V=!1;if(h){let k=zt.get(h);if(k.__useDefaultFramebuffer!==void 0){At.bindFramebuffer(H.FRAMEBUFFER,k.__webglFramebuffer),Pt.copy(h.viewport),Bt.copy(h.scissor),le=h.scissorTest,At.viewport(Pt),At.scissor(Bt),At.setScissorTest(le),ot=-1;return}else if(k.__webglFramebuffer===void 0)$t.setupRenderTarget(h);else if(k.__hasExternalTextures)$t.rebindTextures(h,zt.get(h.texture).__webglTexture,zt.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){let nt=h.depthTexture;if(k.__boundDepthTexture!==nt){if(nt!==null&&zt.has(nt)&&(h.width!==nt.image.width||h.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(h)}}let $=h.texture;($.isData3DTexture||$.isDataArrayTexture||$.isCompressedArrayTexture)&&(V=!0);let j=zt.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(j[M])?R=j[M][C]:R=j[M],N=!0):h.samples>0&&$t.useMultisampledRTT(h)===!1?R=zt.get(h).__webglMultisampledFramebuffer:Array.isArray(j)?R=j[C]:R=j,Pt.copy(h.viewport),Bt.copy(h.scissor),le=h.scissorTest}else Pt.copy(qt).multiplyScalar(Tt).round(),Bt.copy(_e).multiplyScalar(Tt).round(),le=we;if(C!==0&&(R=B),At.bindFramebuffer(H.FRAMEBUFFER,R)&&At.drawBuffers(h,R),At.viewport(Pt),At.scissor(Bt),At.setScissorTest(le),N){let k=zt.get(h.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+M,k.__webglTexture,C)}else if(V){let k=M;for(let $=0;$<h.textures.length;$++){let j=zt.get(h.textures[$]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+$,j.__webglTexture,C,k)}}else if(h!==null&&C!==0){let k=zt.get(h.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,k.__webglTexture,C)}ot=-1};function O(h){let M=zt.get(h);return(M.__readFormat!==h.format||M.__readType!==h.type)&&(M.__readFormat=h.format,M.__readType=h.type,M.__formatReadable=Ee.textureFormatReadable(h.format),M.__typeReadable=Ee.textureTypeReadable(h.type)),M}this.readRenderTargetPixels=function(h,M,C,R,N,V,Y,k=0){if(!(h&&h.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $=zt.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Y!==void 0&&($=$[Y]),Array.isArray($)&&($=$[0]),$){let j=At.getBoundFramebuffer(H.READ_FRAMEBUFFER);At.bindFramebuffer(H.READ_FRAMEBUFFER,$);try{let nt=h.textures[k],at=nt.format,st=nt.type;h.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+k);let _t=O(nt);if(_t.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}M>=0&&M<=h.width-R&&C>=0&&C<=h.height-N&&H.readPixels(M,C,R,N,xt.convert(at),xt.convert(st),V)}finally{At.bindFramebuffer(H.READ_FRAMEBUFFER,j)}}},this.readRenderTargetPixelsAsync=async function(h,M,C,R,N,V,Y,k=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $=zt.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&Y!==void 0&&($=$[Y]),Array.isArray($)&&($=$[0]),$)if(M>=0&&M<=h.width-R&&C>=0&&C<=h.height-N){let j=At.getBoundFramebuffer(H.READ_FRAMEBUFFER);At.bindFramebuffer(H.READ_FRAMEBUFFER,$);let nt=h.textures[k],at=nt.format,st=nt.type;h.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+k);let _t=O(nt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,wt),H.bufferData(H.PIXEL_PACK_BUFFER,V.byteLength,H.STREAM_READ),H.readPixels(M,C,R,N,xt.convert(at),xt.convert(st),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),At.bindFramebuffer(H.READ_FRAMEBUFFER,j);let Rt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Qc(H,Rt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,wt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,V),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(wt),H.deleteSync(Rt),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,M=null,C=0){let R=Math.pow(2,-C),N=Math.floor(h.image.width*R),V=Math.floor(h.image.height*R),Y=M!==null?M.x:0,k=M!==null?M.y:0;$t.setTexture2D(h,0),At.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,C,0,0,Y,k,N,V),At.unbindTexture()},this.copyTextureToTexture=function(h,M,C=null,R=null,N=0,V=0){let Y,k,$,j,nt,at,st,_t,wt,Rt=h.isCompressedTexture?h.mipmaps[V]:h.image;if(C!==null)Y=C.max.x-C.min.x,k=C.max.y-C.min.y,$=C.isBox3?C.max.z-C.min.z:1,j=C.min.x,nt=C.min.y,at=C.isBox3?C.min.z:0;else{let Ht=Math.pow(2,-N);Y=Math.floor(h.width*Ht),k=Math.floor(h.height*Ht),h.isDataArrayTexture?$=Rt.depth:h.isData3DTexture?$=Math.floor(Rt.depth*Ht):$=1,j=0,nt=0,at=0}R!==null?(st=R.x,_t=R.y,wt=R.z):(st=0,_t=0,wt=0);let bt=xt.convert(M.format),pt=xt.convert(M.type),rt;M.isData3DTexture?($t.setTexture3D(M,0),rt=H.TEXTURE_3D):M.isDataArrayTexture||M.isCompressedArrayTexture?($t.setTexture2DArray(M,0),rt=H.TEXTURE_2D_ARRAY):($t.setTexture2D(M,0),rt=H.TEXTURE_2D),At.activeTexture(H.TEXTURE0),At.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,M.flipY),At.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),At.pixelStorei(H.UNPACK_ALIGNMENT,M.unpackAlignment);let Lt=At.getParameter(H.UNPACK_ROW_LENGTH),Dt=At.getParameter(H.UNPACK_IMAGE_HEIGHT),Vt=At.getParameter(H.UNPACK_SKIP_PIXELS),ae=At.getParameter(H.UNPACK_SKIP_ROWS),ce=At.getParameter(H.UNPACK_SKIP_IMAGES);At.pixelStorei(H.UNPACK_ROW_LENGTH,Rt.width),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Rt.height),At.pixelStorei(H.UNPACK_SKIP_PIXELS,j),At.pixelStorei(H.UNPACK_SKIP_ROWS,nt),At.pixelStorei(H.UNPACK_SKIP_IMAGES,at);let Gt=h.isDataArrayTexture||h.isData3DTexture,jt=M.isDataArrayTexture||M.isData3DTexture;if(h.isDepthTexture){let Ht=zt.get(h),Jt=zt.get(M),ee=zt.get(Ht.__renderTarget),Zt=zt.get(Jt.__renderTarget);At.bindFramebuffer(H.READ_FRAMEBUFFER,ee.__webglFramebuffer),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Ot=0;Ot<$;Ot++)Gt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.get(h).__webglTexture,N,at+Ot),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.get(M).__webglTexture,V,wt+Ot)),H.blitFramebuffer(j,nt,j+Y,nt+k,st,_t,st+Y,_t+k,H.DEPTH_BUFFER_BIT,H.NEAREST);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(N!==0||h.isRenderTargetTexture||zt.has(h)){let Ht=zt.get(h),Jt=zt.get(M);At.bindFramebuffer(H.READ_FRAMEBUFFER,q),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,Z);for(let ee=0;ee<$;ee++)Gt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ht.__webglTexture,N,at+ee):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ht.__webglTexture,N),jt?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Jt.__webglTexture,V,wt+ee):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Jt.__webglTexture,V),N!==0?H.blitFramebuffer(j,nt,j+Y,nt+k,st,_t,st+Y,_t+k,H.COLOR_BUFFER_BIT,H.NEAREST):jt?H.copyTexSubImage3D(rt,V,st,_t,wt+ee,j,nt,Y,k):H.copyTexSubImage2D(rt,V,st,_t,j,nt,Y,k);At.bindFramebuffer(H.READ_FRAMEBUFFER,null),At.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else jt?h.isDataTexture||h.isData3DTexture?H.texSubImage3D(rt,V,st,_t,wt,Y,k,$,bt,pt,Rt.data):M.isCompressedArrayTexture?H.compressedTexSubImage3D(rt,V,st,_t,wt,Rt.width,Rt.height,$,bt,Rt.data):H.texSubImage3D(rt,V,st,_t,wt,Y,k,$,bt,pt,Rt):h.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,V,st,_t,Y,k,bt,pt,Rt.data):h.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,V,st,_t,Rt.width,Rt.height,bt,Rt.data):H.texSubImage2D(H.TEXTURE_2D,V,st,_t,Y,k,bt,pt,Rt);At.pixelStorei(H.UNPACK_ROW_LENGTH,Lt),At.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Dt),At.pixelStorei(H.UNPACK_SKIP_PIXELS,Vt),At.pixelStorei(H.UNPACK_SKIP_ROWS,ae),At.pixelStorei(H.UNPACK_SKIP_IMAGES,ce),V===0&&M.generateMipmaps===!0&&M.mipmapsAutoUpdate===!0&&H.generateMipmap(rt),At.unbindTexture()},this.initRenderTarget=function(h){zt.get(h).__webglFramebuffer===void 0&&$t.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?$t.setTextureCube(h,0):h.isData3DTexture?$t.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?$t.setTexture2DArray(h,0):$t.setTexture2D(h,0),At.unbindTexture()},this.resetState=function(){et=0,K=0,dt=null,At.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var uo=$h(Oh()),kh={F:[.35,.78,3.05],r:[.35,.78,3.05],b:[.35,.98,3.05],M:[.35,.92,3.35],V:[3,2.45,2.75]},E0={F:1.46,r:1.7,b:1.62,M:1.5,V:1.62},R0={V:[-1,.1,0],r:[.1,.6,0]},Vl=36,C0=1/3e4,Bh=.43,_s=(i,t)=>{t=Math.max(1,Math.round(t));let e=[],n=0;for(let s=-3*t;s<=3*t;s++){let r=Math.exp(-.5*(s/t)**2);e.push(r),n+=r}return i.map((s,r)=>i[0].map((a,o)=>{let l=0;for(let c=0;c<e.length;c++)l+=e[c]*i[Math.max(0,Math.min(i.length-1,r+c-3*t))][o];return l/n}))},li,Ai,be,un,hn,oi={},ho={},zh,zl=0,co=i=>new Promise((t,e)=>new ks().load(i,n=>{n.colorSpace=en,t(n)},void 0,e));async function I0(i){let[t,e,n,s,r]=await Promise.all([fetch(i+"modelli.json?5").then(v=>v.json()),fetch(i+"modelli.bin?5").then(v=>v.arrayBuffer()),co(i+"grafica.webp"),co(i+"jeansF.webp"),co(i+"jeansR.webp")]);li=new ao({antialias:!0,powerPreference:"low-power"}),li.toneMapping=Ys,li.toneMappingExposure=1.05,li.shadowMap.enabled=!0,li.shadowMap.type=pa,Ai=new Cs,be=new nn(40,1,.05,80);for(let v of[s,r])v.wrapS=ns,v.anisotropy=4;n.anisotropy=4,Ai.add(new Gs("#a9c0ec","#8d7c6c",1.25)),un=new Xs("#ffd6a0",5),un.castShadow=!0,un.shadow.mapSize.set(1024,1024),un.shadow.radius=3,un.shadow.bias=-5e-4,un.shadow.normalBias=.004,Object.assign(un.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.5,far:9}),Ai.add(un,un.target);let a=v=>{let w=new Bs({roughness:v.r,metalness:v.m*.75,side:bn});return v.n==="grafica"?w.map=n:v.n==="jeansF"?w.map=s:v.n==="jeansR"?w.map=r:w.color.setRGB(...v.c),w},o=(v,w)=>{let g=new Int16Array(e,v,w*4),_=new Float32Array(w*3);for(let E=0;E<w;E++)for(let L=0;L<3;L++)_[E*3+L]=g[E*4+L]*C0;return _},l=v=>{let w=new kn;w.molli=[];for(let g of t[v]){let _=new Pn,E=o(g.p,g.v),L=new Int8Array(e,g.no,g.v*4),P=g.w!==void 0;if(_.setIndex(new Ye(new Uint16Array(e,g.ix,g.i),1)),_.setAttribute("uv",new Ye(new Uint16Array(e,g.uv,g.v*2),2,!0)),P){let T=new Float32Array(g.v*3);for(let W=0;W<g.v;W++)for(let D=0;D<3;D++)T[W*3+D]=L[W*4+D]/127;let f=new Ye(new Float32Array(E),3),A=new Ye(new Float32Array(T),3);f.setUsage(ja),A.setUsage(ja),_.setAttribute("position",f),_.setAttribute("normal",A),w.molli.push({P:E,P2:g.p2===void 0?null:o(g.p2,g.v),N:T,W:new Uint8Array(e,g.w,g.v*4),pa:f,na:A,n:g.v})}else _.setAttribute("position",new Ye(E,3)),_.setAttribute("normal",new Ye(L,4,!0)),g.p2!==void 0&&(_.morphAttributes.position=[new Ye(o(g.p2,g.v),3)]);let U=new ln(_,a(g));U.castShadow=U.receiveShadow=!0,U.frustumCulled=!1,w.add(U)}return Ai.add(w),w};hn={};for(let v of["tav","tf","fr","re","gf","gr","presaD","presaS","appoggioD","appoggioS","av","om"])hn[v]=l(v);hn.tr=hn.tf.clone(),Ai.add(hn.tr);let c=new Os({color:"#0d0f22",opacity:.55}),u=new Ni({colorWrite:!1}),p=(v,w)=>{let g=new ln(w,c),_=new ln(w,u);return _.renderOrder=-.5,g.add(_),g.receiveShadow=!0,v.add(g),g},m=(v,w,g,_,E,L,P)=>p(v,new xi(w,g,_)).position.set(E,L,P);for(let v of"FrbMV"){let w=oi[v]=new kn;Ai.add(w);let g=p(w,new si(24,14));g.rotation.x=-Math.PI/2,g.position.z=2}let x=p(oi.r,new Fs(.03,.03,2.4,16));x.rotation.z=Math.PI/2,x.position.y=.39;for(let v of[-.95,0,.95])m(oi.r,.045,.37,.045,v,.185,0);m(oi.b,1.9,.4,.8,0,.2,-.4),m(oi.M,1.84,.18,1.7,0,.09,0);{let v=uo.default.Q,w=40,g=new si(10.4,1,1,w),_=g.attributes.position;for(let E=0;E<=w;E++)for(let L=0;L<2;L++){let P=v.A*(1-E/w);_.setXYZ(E*2+L,(L-.5)*10.4,v.R*(1-Math.cos(P)),v.R*(Math.sin(v.A)-Math.sin(P)))}g.computeVertexNormals(),p(oi.V,g),m(oi.V,10.4,.04,1.5,0,1.58,-.75)}}async function P0(i,t){if(ho[i])return;let e=await co(`${t}fondale-${i}.webp?5`),n=30,s=2*n*Math.tan(E0[i]/2),r=new ln(new si(s,s),new Ni({map:e,toneMapped:!1,depthWrite:!1,depthTest:!1})),a=new tt(...kh[i]),o=new tt(...R0[i]||[0,.42,0]);r.renderOrder=-1,be.position.copy(a),be.lookAt(o),r.quaternion.copy(be.quaternion),r.position.copy(o).sub(a).normalize().multiplyScalar(n).add(a),Ai.add(r),ho[i]=r}var Gl=new an,Vh=new an;function Ti(i,t,e,n=0,s=0){Gl.set(...i.q).slerp(Vh.set(...t.q),e);let{x:r,y:a,z:o,w:l}=Gl,c=[1-2*(a*a+o*o),2*(r*a-o*l),2*(r*o+a*l),0,2*(r*a+o*l),1-2*(r*r+o*o),2*(a*o-r*l),0,2*(r*o-a*l),2*(a*o+r*l),1-2*(r*r+a*a),0];for(let u=0;u<3;u++)c[u*4+3]=i.p[u]+(t.p[u]-i.p[u])*e-c[u*4+1]*n-c[u*4+2]*s;return c}function kl(i,t,e){for(let{P:n,P2:s,N:r,W:a,pa:o,na:l,n:c}of i.molli){let u=o.array,p=l.array;for(let m=0;m<c;m++){let x=m*3,v=n[x],w=n[x+1],g=n[x+2];s&&e&&(v+=(s[x]-v)*e,w+=(s[x+1]-w)*e,g+=(s[x+2]-g)*e);let _=r[x],E=r[x+1],L=r[x+2],P=0,U=0,T=0,f=0,A=0,W=0;for(let D=0;D<t.length;D++){let G=a[m*4+D]/255;if(!G)continue;let X=t[D];P+=G*(X[0]*v+X[1]*w+X[2]*g+X[3]),U+=G*(X[4]*v+X[5]*w+X[6]*g+X[7]),T+=G*(X[8]*v+X[9]*w+X[10]*g+X[11]),f+=G*(X[0]*_+X[1]*E+X[2]*L),A+=G*(X[4]*_+X[5]*E+X[6]*L),W+=G*(X[8]*_+X[9]*E+X[10]*L)}u[x]=P,u[x+1]=U,u[x+2]=T,p[x]=f,p[x+1]=A,p[x+2]=W}o.needsUpdate=l.needsUpdate=!0}}function L0(i,t,e){let n=Vl/24,s=new tt(...kh[t]),r=_s(i.map(E=>E.tav.p),5*n),a=_s(r.map(E=>t==="V"?[E[0],E[1]+.1,E[2]]:[E[0],.19+(E[1]-.1)*.54,E[2]*.4]),3*n),o=t==="F"?1.1:t==="V"?1.22:1.16,l=_s(a.map(E=>[2*Math.atan(o/2/s.distanceTo(new tt(...E)))]),6*n).map(E=>E[0]),c=i.map(E=>new tt(0,-.165,0).applyQuaternion(new an(...E.bu.q)).add(new tt(...E.bu.p))),u=new tt,p=new tt,m=new tt,x=E=>{be.position.copy(s),be.lookAt(...a[E]),be.updateMatrixWorld(),u.copy(c[E]).applyMatrix4(be.matrixWorldInverse);let L=-u.z*Math.tan(l[E]/2);return u.z<-.05?[u.x/L,u.y/L]:[9,9]},v=i.map((E,L)=>x(L)).filter(E=>Math.max(Math.abs(E[0]),Math.abs(E[1]))<1.05),w=([E,L])=>v.reduce((P,U)=>P+Math.max(0,1.05-U[E]*L),0)*(E?1:t==="V"?1.15:9),[g,_]=[[1,1],[0,1],[0,-1]].reduce((E,L)=>w(L)<w(E)?L:E);if(t==="V"){let E=[[1,1],[1,-1],[0,1],[0,-1]],L=D=>Math.max(Math.abs(D[0]),Math.abs(D[1]))>1.04,P=i.map(D=>["fr","re"].map(G=>new tt(0,.04,0).applyQuaternion(new an(...D[G].q)).add(new tt(...D[G].p)))),U=i.map((D,G)=>{let X=x(G),B=P[G].map(q=>{u.copy(q).applyMatrix4(be.matrixWorldInverse);let Z=-u.z*Math.tan(l[G]/2);return[u.x/Z,u.y/Z]});return E.map(([q,Z])=>{let et=L(X)?0:Math.max(0,1.05-X[q]*Z);return et*et+60*Math.max(0,...B.map(K=>(K[q]+Z*et)*Z-.82))**2})}),T=U[0].slice(),f=[];for(let D=1;D<i.length;D++){let G=E.map((X,B)=>E.reduce((q,Z,et)=>T[et]+(et===B?0:1)<T[q]+(q===B?0:1)?et:q,B));T=G.map((X,B)=>T[X]+(X===B?0:1)+U[D][B]),f.push(G)}let A=[T.indexOf(Math.min(...T))];for(let D of f.reverse())A.push(D[A[A.length-1]]);A.reverse();let W=Math.round(3*n);for(let D=0;D<16;D++){let G=i.map((B,q)=>{let Z=x(q),[et,K]=E[A[q]];return L(Z)?0:Math.max(0,1.05-Z[et]*K)});if(Math.max(...G)<.005)break;let X=E.map((B,q)=>{let Z=G.map((et,K)=>A[K]===q?et:0);return _s(Z.map((et,K)=>[Math.max(...Z.slice(Math.max(0,K-W),K+W+1))]),3*n)});for(let B=0;B<i.length;B++){be.position.copy(s),be.lookAt(...a[B]),be.updateMatrixWorld(),be.matrixWorld.extractBasis(p,m,u);let q=s.distanceTo(u.set(...a[B]))*Math.tan(l[B]/2);a[B]=a[B].map((Z,et)=>Z-E.reduce((K,[dt,ot],ft)=>K+(dt?m:p).getComponent(et)*ot*X[ft][B][0]*q,0))}}for(let D=0;D<10;D++){let G=i.map((B,q)=>{x(q);let Z=[0,0];for(let et of P[q]){u.copy(et).applyMatrix4(be.matrixWorldInverse);let K=-u.z*Math.tan(l[q]/2);[u.x/K,u.y/K].forEach((dt,ot)=>{let ft=Math.abs(dt)>.9?dt-Math.sign(dt)*.88:0;Math.abs(ft)>Math.abs(Z[ot])&&(Z[ot]=ft)})}return Z});if(Math.max(...G.flat().map(Math.abs))<.03)break;let X=_s(G.map((B,q)=>[0,1].map(Z=>G.slice(Math.max(0,q-W),q+W+1).reduce((et,K)=>Math.abs(K[Z])>Math.abs(et)?K[Z]:et,0))),2*n);for(let B=0;B<i.length;B++){be.position.copy(s),be.lookAt(...a[B]),be.updateMatrixWorld(),be.matrixWorld.extractBasis(p,m,u);let q=s.distanceTo(u.set(...a[B]))*Math.tan(l[B]/2);a[B]=a[B].map((Z,et)=>Z+(p.getComponent(et)*X[B][0]+m.getComponent(et)*X[B][1])*q)}}return{pos:s,T:a,Z:l}}for(let E=0;E<12;E++){let L=i.map((T,f)=>{let A=x(f);return Math.max(Math.abs(A[0]),Math.abs(A[1]))>1.04?0:Math.max(0,1.05-A[g]*_)});if(Math.max(...L)<.005)break;let P=Math.round(7*n),U=_s(L.map((T,f)=>[Math.max(...L.slice(Math.max(0,f-P),f+P+1))]),3*n);for(let T=0;T<i.length;T++){be.position.copy(s),be.lookAt(...a[T]),be.updateMatrixWorld(),be.matrixWorld.extractBasis(p,m,u);let f=g?m:p,A=_*U[T][0]*s.distanceTo(u.set(...a[T]))*Math.tan(l[T]/2);a[T]=[a[T][0]-f.x*A,a[T][1]-f.y*A,a[T][2]-f.z*A]}}return{pos:s,T:a,Z:l}}async function D0(i,t,e="video/"){let n=++zl;await(zh||=I0(e).catch(L=>{throw zh=null,L}));let s=uo.default.film(t,Vl),r=s.s;if(await P0(r,e),n!==zl||!i.isConnected)return null;for(let L in ho)ho[L].visible=L===r;for(let L in oi)oi[L].visible=L===r;let a=s.f,o=a.length,{pos:l,T:c,Z:u}=L0(a,r,t);un.userData.d=new tt(...r==="V"?[.42,.6,.62]:[-.55,.62,.56]).normalize();let p=Math.min(800,Math.round(i.clientWidth*Math.min(2,devicePixelRatio)));li.setPixelRatio(1),li.setSize(p,p,!1);let m=li.domElement;m.style.cssText=`display:block;width:100%;height:100%;${s.specchio?"transform:scaleX(-1)":""}`,i.append(m);let x={vel:1,t:0,ferma:matchMedia("(prefers-reduced-motion:reduce)").matches,durata:s.durata,fasi:s.fasi},v=0;x.ferma&&(x.t=s.durata*.45);let w=(L,P,U,T)=>{L.position.set(...P.p.map((f,A)=>f+(U.p[A]-f)*T)),L.quaternion.copy(Gl.set(...P.q).slerp(Vh.set(...U.q),T))},g=(L,P,U)=>(L||0)+((P||0)-(L||0))*U,_=()=>{let L=Math.min(o-1.001,x.t*Vl),P=Math.floor(L),U=L-P,T=a[P],f=a[P+1];for(let D of["tav","tf","tr","fr","re"])w(hn[D],T[D],f[D],U);for(let D of["fr","re"])for(let G of hn[D].children)G.morphTargetInfluences&&(G.morphTargetInfluences[0]=g(T[D].f,f[D].f,U)/40);kl(hn.gf,[Ti(T.of,f.of,U),Ti(T.sf,f.sf,U),Ti(T.cf,f.cf,U,Bh)],g(T.sf.f,f.sf.f,U)),kl(hn.gr,[Ti(T.or,f.or,U),Ti(T.sr,f.sr,U),Ti(T.cr,f.cr,U,Bh)],g(T.sr.f,f.sr.f,U));let A=null;for(let D of["presa","appoggio"]){let G=T.mani.find(q=>q.tipo===D&&!q.ferma),X=f.mani.find(q=>q.tipo===D&&!q.ferma)||G,B=D[0];for(let q of"DS"){let Z=hn[D+q],et=!!G&&!!T["pa"+B]&&!!G.dx==(q==="D");if(Z.visible=et,et){let K=f["pa"+B]||T["pa"+B];kl(Z,[Ti(G,X,U),Ti(T["pa"+B],K,U,D==="presa"?-.002:.018,D==="presa"?.034:-.028)],0),A||=B}}}hn.av.visible=hn.om.visible=!!A,A&&(w(hn.av,T["av"+A],f["av"+A]||T["av"+A],U),w(hn.om,T["om"+A],f["om"+A]||T["om"+A],U)),be.position.copy(l);let W=D=>c[P][D]+(c[P+1][D]-c[P][D])*U;be.lookAt(W(0),W(1),W(2)),be.fov=(u[P]+(u[P+1]-u[P])*U)*180/Math.PI,be.updateProjectionMatrix(),un.target.position.copy(hn.tav.position),un.target.position.y+=.15,un.position.copy(un.target.position).addScaledVector(un.userData.d,4),li.render(Ai,be)},E=L=>{if(n!==zl||!m.isConnected)return;let P=Math.min(.1,(L-(v||L))/1e3);v=L,!x.ferma&&!document.hidden&&(x.t+=P*x.vel,x.t>=s.durata+.25&&(x.t=0),_()),requestAnimationFrame(E)};return _(),requestAnimationFrame(E),x.disegna=_,x}var N0=uo.default.film;return Kh(U0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
