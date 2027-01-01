var DIRETTA=(()=>{var au=Object.create;var Er=Object.defineProperty;var ou=Object.getOwnPropertyDescriptor;var lu=Object.getOwnPropertyNames;var cu=Object.getPrototypeOf,hu=Object.prototype.hasOwnProperty;var uu=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},fu=(i,t)=>{for(var e in t)Er(i,e,{get:t[e],enumerable:!0})},lc=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of lu(t))!hu.call(i,s)&&s!==e&&Er(i,s,{get:()=>t[s],enumerable:!(n=ou(t,s))||n.enumerable});return i};var du=(i,t,e)=>(e=i!=null?au(cu(i)):{},lc(t||!i||!i.__esModule?Er(e,"default",{value:i,enumerable:!0}):e,i)),pu=i=>lc(Er({},"__esModule",{value:!0}),i);var eu=uu((tu,nc)=>{(function(i,t){typeof nc=="object"?nc.exports=t():i.MOTO=t()})(tu,function(){let i=Math.PI,t=i/180,e=l=>Math.max(0,Math.min(1,l)),n=l=>(l=e(l),l*l*(3-2*l)),s=(l,u)=>[l[3]*u[0]+l[0]*u[3]+l[1]*u[2]-l[2]*u[1],l[3]*u[1]-l[0]*u[2]+l[1]*u[3]+l[2]*u[0],l[3]*u[2]+l[0]*u[1]-l[1]*u[0]+l[2]*u[3],l[3]*u[3]-l[0]*u[0]-l[1]*u[1]-l[2]*u[2]],r=(l,u)=>{let x=[0,0,0,Math.cos(u*t/2)];return x[l]=Math.sin(u*t/2),x},a=l=>[-l[0],-l[1],-l[2],l[3]],o=(l,u)=>{let x=s(s(l,[u[0],u[1],u[2],0]),a(l));return[x[0],x[1],x[2]]},c=(l,u)=>[l[0]+u[0],l[1]+u[1],l[2]+u[2]],h=(l,u)=>[l[0]*u,l[1]*u,l[2]*u],d=(l,u,x)=>{let E=l[0]*u[0]+l[1]*u[1]+l[2]*u[2]+l[3]*u[3];E<0&&(u=u.map(L=>-L),E=-E);let b=l.map((L,O)=>L+(u[O]-L)*x),R=Math.hypot(...b);return b.map(L=>L/R)},p={asse:.19,ruota:.088,truck:.0695,sotto:.0058,mezza:.405,sopra:.007,r:.0275,y:.0605,perno:.042,alfa:45},g=6,v=l=>g*l*l/8,y=4.3,w=l=>y*l*l/8,_={r:.42,b:.4,M:.18},f={R:2.2,H:1.6};f.A=Math.acos(1-f.H/f.R),f.L=f.R*f.A,f.cop=1.625;let I=l=>{if(l<=f.L){let u=f.A-Math.max(0,l)/f.R;return{p:[0,f.R*(1-Math.cos(u)),f.R*(Math.sin(f.A)-Math.sin(u))],t:u/t}}return{p:[0,0,f.R*Math.sin(f.A)+l-f.L],t:0}},U={tf:0,tr:0,ax:0,ay:0,az:0,cx:0,cy:-p.ruota,cz:0,tilt:0,yaw:0,pit:0,lean:0,ox:0,oy:0,oz:0,rul:0,gi:0,pa:0,pb:0,spin:0,flip:0,wrap:0,vert:0,lift:0,fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0,fw:0,fX:0,fY:0,fZ:0,fA:0,bw:0,bX:0,bY:0,bZ:0,bA:0,h:0,hx:0,hz:.1,hy:0,k:0,kX:0,kY:0,kZ:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0},P=Object.keys(U);function D(l){let u=[],x={...U},E=0;return{K:u,base:l,F:[{n:"prepara",t:0}],segna(b,R=0){return this.F[this.F.length-1].n!==b&&this.F.push({n:b,t:Math.max(0,E+R)}),this},get t(){return E},get c(){return x},k(b,R={},L=0){return E+=b,x={...x,...R},u.push({t:E,arco:L,...x}),this}}}function A(l,u){let x=l.K,E=x.length;if(u<=x[0].t)return{...x[0]};if(u>=x[E-1].t)return{...x[E-1]};let b=0;for(;x[b+1].t<u;)b++;let R=x[b],L=x[b+1],O=L.t-R.t||1e-6,W=(u-R.t)/O,X={};for(let $ of P){if(!((L[$]-R[$])/O)){X[$]=R[$];continue}let V=pt=>{if(pt<=0)return(x[1][$]-x[0][$])/(x[1].t-x[0].t||1e-6);if(pt>=E-1)return(x[E-1][$]-x[E-2][$])/(x[E-1].t-x[E-2].t||1e-6);let Tt=x[pt].t-x[pt-1].t||1e-6,bt=x[pt+1].t-x[pt].t||1e-6,kt=(x[pt][$]-x[pt-1][$])/Tt,Gt=(x[pt+1][$]-x[pt][$])/bt;return kt*Gt<=0?0:3*(Tt+bt)/((2*bt+Tt)/kt+(bt+2*Tt)/Gt)},nt=V(b),ot=V(b+1),Y=W*W,rt=Y*W;X[$]=(2*rt-3*Y+1)*R[$]+(rt-2*Y+W)*O*nt+(3*Y-2*rt)*L[$]+(rt-Y)*O*ot}return L.arco&&(X.ay=R.ay+(L.ay-R.ay)*W+4*L.arco*W*(1-W)),X}let m=(l,u)=>{let x=Math.abs(l)-.235;return(x<=0?0:x<.035?.36*x*x/.07:.36*(x-.0175))+.0065*(u/.103)**2*(1-Math.min(1,Math.max(0,x)/.08))},T=l=>{let u=Math.abs(l);return u<.3?.103:u>=.405?0:.103*Math.sqrt(Math.max(0,1-((u-.3)/.105)**2.5))},k=[];for(let l of[0,.06,.12,.16,.22,.25,.28,.31,.34,.37,.395])for(let u of l?[1,-1]:[1])for(let x of[-1,-.66,-.33,0,.33,.66,1])k.push([u*l,m(l,x*T(l))-p.sotto,x*T(l),l>.24?u>0?"nose":"tail":"legno"]);let N=[[0,-.052,0,.018],[0,-.054,.011,.0155],[0,-.054,-.011,.0155],[0,-.056,.022,.013],[0,-.056,-.022,.013],[0,-.0583,.036,.0112],[0,-.0583,-.036,.0112],[0,-.0605,.05,.0095],[0,-.0605,-.05,.0095],[0,-.0605,.066,.0085],[0,-.0605,-.066,.0085]].map(([l,u,x,E])=>[l,u+p.perno,x,E]),H=[];for(let l of[-1,1])for(let u of[.0755,.0895,.1035])for(let x=0;x<16;x++){let E=x*i/8,b=u===.0895?.0275:.026;H.push([Math.cos(E)*b,-p.y+p.perno+Math.sin(E)*b,l*u])}let q={r:1.2,b:.95,M:.92};function z(l,u){if(l==="V"){let E=Math.hypot(u[2]+.004,u[1]-f.H)-.026;if(u[2]<0)return Math.min(E,u[1]-f.H);let b=f.R*Math.sin(f.A);return u[2]>b?u[1]:u[1]>f.H?Math.min(E,1):Math.min(E,f.R-Math.hypot(b-u[2],f.R-u[1]))}let x=u[1];if(l==="b"&&Math.abs(u[0])<q.b){let E=u[1]-.4,b=Math.max(u[2],-.8-u[2]),R=Math.abs(u[0])-q.b,L=Math.max(E,b,R);x=Math.min(x,E>0&&b>0?Math.hypot(E,b):L)}return l==="M"&&Math.abs(u[0])<q.M&&(x=Math.min(x,Math.max(u[1]-_.M,Math.abs(u[0])-q.M))),l==="r"&&Math.abs(u[0])<q.r&&(x=Math.min(x,Math.hypot(u[2],u[1]-.39)-.03)),x}let J=(l,u)=>{if(l==="V"&&u[2]>.02&&u[1]<f.H+.05){let x=f.R*Math.sin(f.A),E=Math.hypot(f.R-u[1],x-u[2]);return u[2]>x?[0,1,0]:[0,(f.R-u[1])/E,(x-u[2])/E]}return[0,1,0]};function et(l,u,x){let E=o(a(l),x),b=p.alfa*t,R=Math.atan2(E[2],Math.cos(b)*E[1]-u*Math.sin(b)*E[0])/t;return Math.max(-20,Math.min(20,Math.abs(R)>90?0:R))}function ht(l,u,x,E){let b=p.alfa*t,R=E*t/2,L=Math.sin(R),O=[Math.cos(b)*L,x*Math.sin(b)*L,0,Math.cos(R)],W=s(u,O);return{p:c(l,o(u,[x*p.asse,-p.perno,0])),q:x<0?s(W,[0,1,0,0]):W}}let Q=(l,u)=>c(l.p,o(l.q,u)),mt=(l,u,x,E=0)=>{let b=9;for(let R of x)b=Math.min(b,z(l,Q(u,R))-(E?R[3]:0));return b};function lt(l,u,x=0,E=0,b=0){return[1,-1].map((R,L)=>{let O=ht(u.p,u.q,R,0),W=Math.min(mt(l,O,H),mt(l,O,N,1)),X=b||1-n((W-.012)/.05);if(X<=0)return O;let $=J(l,O.p),K=L?E:x;if(K){let V=o(u.q,[1,0,0]),nt=Math.hypot(V[0],V[2])||1,ot=K*t/2;$=o([V[0]/nt*Math.sin(ot),0,V[2]/nt*Math.sin(ot),Math.cos(ot)],$)}return ht(u.p,u.q,R,et(u.q,R,$)*X)})}let gt=(l,u,x)=>{let E={tf:mt(l,x[0],N,1),tr:mt(l,x[1],N,1),rf:mt(l,x[0],H),rr:mt(l,x[1],H),legno:9,nose:9,tail:9};for(let b of k)E[b[3]]=Math.min(E[b[3]],z(l,Q(u,b)));return E},Bt=l=>Math.min(...Object.values(l)),zt={};function ue(l,u,x,E,b,[R,L],O){let W=JSON.stringify([l,u,x,E,b,R,L]);if(zt[W])return zt[W];let X=V=>{let nt=s(s(s(r(1,u),r(1,x.yaw)),r(2,V)),r(0,x.lean||0)),ot=[x.cx,-.03,x.cz||0],Y={q:nt,p:[0,0,0]},rt=O+.16,pt,Tt,bt=()=>{Y.p=c([0,rt,0],h(o(nt,ot),-1)),pt=lt(l,Y,x.tf,x.tr,1),Tt=gt(l,Y,pt)};for(let kt=0;kt<26;kt++){bt();let Gt=Math.min(...E.map(jt=>Tt[jt]));if(Math.abs(Gt)<2e-4)break;rt-=Gt>.03?Gt*.7:Gt*.9}return{pit:V,y:rt,tv:Y,l:Tt,tk:pt}},$;if(!b)$=X(R);else{let V=Y=>{let rt=X(Y);return[Math.min(...b.map(pt=>rt.l[pt])),rt]},nt=V(R),ot=V(L);if(nt[0]*ot[0]>0)$=Math.abs(nt[0])<Math.abs(ot[0])?nt[1]:ot[1];else for(let Y=0;Y<24;Y++){let rt=(R+L)/2,pt=V(rt);if($=pt[1],Math.abs(pt[0])<3e-4)break;pt[0]*nt[0]>0?(R=rt,nt=pt):L=rt}}let K=o(a($.tv.q),c([0,O,0],h($.tv.p,-1)));return zt[W]={yaw:x.yaw,pit:$.pit,lean:x.lean||0,cx:K[0],cy:K[1],cz:K[2],tf:x.tf||0,tr:x.tr||0,luci:$.l}}function ut(l,u){let x=A(l,u),E=s(s(s(s(r(1,l.base),r(2,x.tilt)),r(1,x.yaw)),r(2,x.pit)),r(0,x.lean)),b=c([x.ax,x.ay,x.az],h(o(E,[x.cx,x.cy,x.cz]),-1)),R=x.gi?s(s(s(s(r(1,l.base),r(2,x.tilt)),r(1,x.yaw)),r(2,x.pa)),r(0,x.lean)):E,L=s(s(s(s(R,s(r(0,x.rul),r(2,x.vert))),r(1,x.spin)),r(2,x.gi?x.pb:0)),r(0,x.flip)),O=c(b,c(o(E,[x.ox,-.025+x.oy,x.oz]),h(o(L,[0,-.025,0]),-1)));if(x.wrap){let K=r(2,x.wrap),V=[-.2,.05,0];L=s(E,K),O=c(b,o(E,c(V,h(o(K,V),-1))))}let W=[0,0,.062],X=(K,V,nt,ot,Y,rt,pt,Tt,bt,kt,Gt=0,jt=0,Dt=0)=>{let dt=c(b,o(E,[K,p.sopra+x.lift+nt+Ft(K),V+.012])),Rt=s(s(E,r(1,kt+ot)),r(2,0)),xt=Math.sign(K)*20*n((Math.abs(K)-.25)/.05)*(1-n((x.lift+nt)/.07));if(xt&&(Rt=s(s(E,r(2,xt)),r(1,kt+ot))),Y>0&&(dt=c(h(dt,1-Y),h([rt,pt,Tt],Y)),Rt=d(Rt,s(r(1,l.base+bt),r(1,kt)),Y)),Gt||jt){let qt=s(s(Rt,r(2,jt)),r(0,Gt));dt=c(dt,c(o(Rt,W),h(o(qt,W),-1))),Rt=qt}return{p:dt,q:Rt,f:Dt}},$={t:u,tav:{p:O,q:L},tau:[x.tf,x.tr],fr:X(x.fx,x.fz,x.fy,l.nollie?x.fr*.35:x.fr,x.fw,x.fX,x.fY,x.fZ,x.fA,l.nollie?-7:22,x.fp,x.fq,x.ff),re:X(x.bx,x.bz,x.by,x.br,x.bw,x.bX,x.bY,x.bZ,x.bA,l.nollie?-24:4,x.bp,x.bq,x.bf),mani:[]};if(x.h>.02){let K=[x.hx,0,x.hz],V=c(b,o(E,K)),nt=Math.hypot((x.hx>.3||x.hx<-.3,0),x.hz)>.05?[0,0,Math.sign(x.hz)]:[Math.sign(x.hx),0,0],ot=o(E,[nt[0]*.25,.4,nt[2]*.25]),Y=s(E,r(1,nt[2]>0?0:nt[2]<0?180:nt[0]>0?90:-90));$.mani.push({p:V,q:Y,s:1,chiude:n(x.h),dx:x.hx>.3?!!l.crail:x.hx<-.3?!0:x.hz<0?x.hx<0:x.hx<=.03,tipo:"presa"})}return x.k>.02&&$.mani.push({p:c([x.kX,x.kY,x.kZ],[0,.45*(1-n(x.k)),.2*(1-n(x.k))]),q:r(1,0),s:n(x.k*1.7-.55),tipo:"appoggio"}),l.due&&x.k>.02&&$.mani.push({p:[x.kX+.42,x.kY+.45*(1-n(x.k)),.02],q:r(1,0),s:n(x.k*1.7-.55),tipo:"presa",ferma:1}),$}let Ft=l=>{let u=Math.abs(l)-.255;return u>0?u*.36:0},Wt=l=>Math.abs(l)>.27?Math.sign(l)*20:0,Vt={ollie:[0,0,0],shove:[0,-180,0],fshove:[0,180,0],fs180:[180,0,0],bs180:[-180,0,0],kick:[0,0,-360],heel:[0,0,360],varial:[0,-180,-360],shove3:[0,-360,0],tre:[0,-360,-360],fsflip:[180,0,-360],bsflip:[-180,0,-360],fsheel:[180,0,360],bsheel:[-180,0,360],hard:[0,180,-360,1],bigspin:[-180,-180,0],bigflip:[-180,-180,-360],fs360:[360,0,0],bs360:[-360,0,0],vheel:[0,180,360],inward:[0,-180,360],double:[0,0,-720],laser:[0,360,360],roll:[0,0,0]},Nt={fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0},ae=l=>u=>{if(u<=l[0][0])return l[0][1];let x=l.length;if(u>=l[x-1][0])return l[x-1][1];let E=0;for(;l[E+1][0]<u;)E++;let[b,R]=[l[E],l[E+1]],L=R[0]-b[0],O=(u-b[0])/L,W=K=>{if(K<=0||K>=x-1)return 0;let V=(l[K][1]-l[K-1][1])/(l[K][0]-l[K-1][0]),nt=(l[K+1][1]-l[K][1])/(l[K+1][0]-l[K][0]);return V*nt<=0?0:2*V*nt/(V+nt)},X=O*O,$=X*O;return(2*$-3*X+1)*b[1]+($-2*X+O)*L*W(E)+(3*X-2*$)*R[1]+($-X)*L*W(E+1)},ye={ollie:{fx:[[0,.05],[.07,.11],[.16,.235],[.24,.285],[.36,.27],[.56,.2],[.8,.175],[1,.17]],fz:[[0,-.008],[.16,-.016],[.4,0]],fy:[[0,0],[1,0]],fr:[[0,16],[.1,20],[.24,10],[.5,0]],fp:[[0,3],[.08,13],[.2,9],[.36,0],[.85,2],[.97,0]],fq:[[0,-12],[.06,-30],[.15,-32],[.26,-6],[.36,2],[.5,0]],ff:[[0,0],[.08,12],[.22,0],[.3,6],[.44,0]],bx:[[0,-.325],[.1,-.305],[.26,-.25],[.5,-.208],[1,-.2]],bz:[[0,0],[1,0]],by:[[0,0],[.05,.01],[.13,.05],[.24,.035],[.36,0]],br:[[0,0],[1,0]],bp:[[0,30],[.08,34],[.22,16],[.38,0]],bq:[[0,0],[.07,-10],[.17,-14],[.34,0]],bf:[[0,26],[.07,22],[.2,4],[.3,0]]},kick:{fx:[[0,.055],[.06,.11],[.13,.225],[.195,.335],[.27,.355],[.38,.28],[.5,.205],[.6,.17]],fz:[[0,-.012],[.09,-.03],[.145,-.075],[.2,-.2],[.28,-.235],[.4,-.11],[.53,-.012],[.6,0]],fy:[[0,0],[.1,.002],[.15,.03],[.2,.105],[.3,.215],[.42,.235],[.52,.175],[.595,.055],[.64,.008],[.7,0]],fr:[[0,26],[.1,20],[.2,40],[.32,24],[.52,4],[.62,0]],fp:[[0,4],[.07,18],[.145,36],[.2,52],[.29,28],[.42,-8],[.56,8],[.66,0]],fq:[[0,-12],[.05,-32],[.13,-38],[.2,-20],[.32,2],[.44,0]],ff:[[0,0],[.07,14],[.16,0],[.57,0],[.62,9],[.72,0]],bx:[[0,-.325],[.05,-.32],[.18,-.27],[.36,-.218],[.6,-.2]],bz:[[0,0],[.2,.03],[.45,.006],[.6,0]],by:[[0,0],[.035,.012],[.12,.105],[.26,.2],[.42,.215],[.53,.14],[.6,.03],[.65,0]],br:[[0,0],[.25,-10],[.5,0]],bp:[[0,30],[.05,38],[.16,30],[.32,6],[.5,10],[.64,0]],bq:[[0,0],[.05,-12],[.13,-22],[.26,-8],[.38,0]],bf:[[0,26],[.05,20],[.13,0],[.57,0],[.62,10],[.72,0]]}};ye.heel={...ye.kick,fx:[[0,.07],[.06,.115],[.13,.215],[.195,.31],[.27,.335],[.38,.27],[.5,.2],[.6,.17]],fz:[[0,.022],[.09,.035],[.145,.075],[.2,.175],[.28,.215],[.4,.1],[.53,.012],[.6,0]],fr:[[0,4],[.1,0],[.2,-18],[.32,-12],[.52,-2],[.62,0]],fp:[[0,0],[.07,3],[.145,-10],[.2,-26],[.3,-12],[.45,-4],[.56,6],[.66,0]],fq:[[0,-6],[.05,-18],[.13,-22],[.2,10],[.3,14],[.44,0]]},ye.shove={fx:[[0,.1],[.1,.12],[.25,.15],[.5,.172],[1,.17]],fz:[[0,-.01],[.25,.008],[.5,0]],fy:[[0,0],[.05,.012],[.13,.075],[.26,.135],[.42,.135],[.53,.08],[.6,.012],[.66,0]],fr:[[0,10],[.2,6],[.5,0]],fp:[[0,3],[.1,18],[.28,8],[.46,-4],[.58,6],[.66,0]],fq:[[0,-6],[.1,-10],[.28,0]],ff:[[0,0],[.08,14],[.17,0],[.55,0],[.61,8],[.7,0]],bx:[[0,-.325],[.07,-.322],[.16,-.285],[.34,-.222],[.58,-.2]],bz:[[0,0],[.05,.05],[.12,.13],[.2,.115],[.34,.035],[.5,0]],by:[[0,0],[.05,.006],[.12,.03],[.24,.125],[.42,.145],[.53,.085],[.6,.012],[.65,0]],br:[[0,0],[.1,24],[.28,10],[.5,0]],bp:[[0,28],[.08,38],[.18,24],[.36,2],[.54,8],[.64,0]],bq:[[0,0],[.08,14],[.18,8],[.34,0]],bf:[[0,24],[.07,28],[.15,4],[.22,0],[.56,0],[.61,9],[.7,0]]},ye.shove3={...ye.shove,fy:[[0,0],[.04,.02],[.11,.11],[.24,.2],[.42,.205],[.54,.13],[.61,.018],[.67,0]],fx:[[0,.115],[.12,.135],[.3,.16],[.5,.172],[1,.17]],bx:[[0,-.33],[.06,-.335],[.13,-.315],[.22,-.255],[.36,-.205],[.58,-.2]],bz:[[0,-.012],[.04,.05],[.1,.165],[.17,.225],[.27,.15],[.4,.04],[.54,0]],by:[[0,0],[.05,.004],[.11,.025],[.2,.11],[.32,.2],[.45,.19],[.55,.1],[.615,.014],[.67,0]],br:[[0,0],[.1,40],[.2,46],[.36,14],[.55,0]],bp:[[0,26],[.07,44],[.16,36],[.3,8],[.5,8],[.64,0]],bq:[[0,0],[.07,20],[.16,16],[.34,0]]},ye.tre={...ye.shove3,fx:[[0,.025],[.05,.05],[.1,.105],[.155,.165],[.22,.205],[.32,.215],[.45,.19],[.58,.17]],fz:[[0,-.022],[.06,-.035],[.11,-.075],[.17,-.135],[.24,-.155],[.34,-.1],[.47,-.02],[.57,0]],fy:[[0,0],[.06,.004],[.1,.03],[.16,.13],[.24,.215],[.34,.245],[.44,.22],[.52,.13],[.58,.03],[.62,0]],fr:[[0,32],[.1,30],[.18,40],[.3,22],[.5,4],[.6,0]],fp:[[0,3],[.07,16],[.13,32],[.2,30],[.32,6],[.46,-6],[.56,7],[.63,0]],fq:[[0,-8],[.06,-20],[.13,-26],[.22,-6],[.34,0]],ff:[[0,0],[.06,12],[.14,0],[.55,0],[.6,9],[.68,0]],bx:[[0,-.33],[.05,-.338],[.11,-.325],[.19,-.275],[.32,-.215],[.58,-.2]],bz:[[0,-.02],[.04,.045],[.09,.16],[.15,.235],[.24,.18],[.38,.05],[.54,0]],by:[[0,0],[.04,.003],[.09,.03],[.16,.12],[.26,.215],[.38,.24],[.48,.2],[.57,.09],[.64,.016],[.69,0]],br:[[0,0],[.08,34],[.17,44],[.34,14],[.54,0]]};for(let l of Object.values(ye))for(let u in l)l[u]=ae(l[u]);function Jt(l,u,x,E,b,{dopo:R={},presto:L=1,segno:O=0}={}){let W={...l.c},[X,$,K,V]=Vt[x]||Vt.ollie,nt=$*(O||1),ot=nt||K,Y={...W,tf:0,tr:0,...u},rt=W.yaw,pt=u.yaw??W.yaw+X,Tt=W.spin+nt,bt=Math.cos(W.spin*t)<0?-1:1,kt=W.flip+K*bt,Gt=Kt=>({ax:W.ax+(Y.ax-W.ax)*Kt,az:W.az+(Y.az-W.az)*Math.min(1,Kt/L),tf:0,tr:0}),jt=Kt=>W.ay+(Y.ay-W.ay)*Kt+4*E*Kt*(1-Kt),Dt=Kt=>rt+(pt-rt)*n(Kt/L),dt=Kt=>W.tilt+(Y.tilt-W.tilt)*n(Kt),Rt=(Kt,Xt,Zt)=>Kt+(Xt-Kt)*n(Zt/L),xt=ot?.15:0,qt=K<0?-1:K>0?1:0,ne=32,Te=Math.abs(nt)>=360?ye.shove3:ye.shove,ce=Math.abs(nt)>=360,ze=x==="roll"?null:V?ye.kick:K?ce?ye.tre:ye[K<0?"kick":"heel"]:nt?ce?ye.shove3:Te:ye.ollie,ve=W.fx>.28&&W.bx>-.16,Mt=["fx","fz","fy","fr","fp","fq","ff"],wt=["bx","bz","by","br","bp","bq","bf"],Ht={...Nt,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,...R},oe=Kt=>{let Xt={},Zt=n(Kt/.07),$t=n((Kt-.36)/.3);if(!ze){for(let _e of[...Mt,...wt])Xt[_e]=W[_e]+(Ht[_e]-W[_e])*n(Kt);return Xt}for(let[_e,Fe]of[[Mt,wt],[wt,Mt]])_e.forEach((Ae,he)=>{let Ee=ze[ve?Fe[he]:Ae](Kt);if(ve&&(he===0||he===3||he===5)&&(Ee=-Ee),_e===(ve?Mt:wt)&&nt&&(he===1||he===3))if(ce&&K)Ee*=Math.sign(nt)*(O<0&&ve?-1:1);else{let vn=Te[Ae](Kt);K?Ee+=Te[(ve?Fe:_e)[he]](Kt)*Math.sign(nt)*(ce?0:.85):Ee*=Math.sign(nt)*(O<0&&ve?-1:1)}let Ne=W[Ae]+(Ee-W[Ae])*Zt;Xt[Ae]=Ne+(Ht[Ae]-Ne)*$t});return V&&(Xt.fz=Math.min(Xt.fz,0)*1.25-.05*Math.sin(i*e(Kt/.8)),Xt.fy+=.03*Math.sin(i*e(Kt/.85))),Xt};for(let Kt=1;Kt<=ne;Kt++){let Xt=Kt/ne,Zt=Fn=>Fn*.88+n(Fn)*.12,$t=Zt(e((Xt-.02)/(ce?.57:.51))),_e=Zt(e(nt&&K&&!V?(Xt-.075)/(ce?.515:.47):(Xt-.125)/.455)),Fe=ot?V?.5:K?ce?.5:.52:ce?.36:.24:.3,Ae=ot&&!K?0:5*Math.exp(-(((Xt-.05)/.04)**2))*Math.sign(W.pit||1),he=(W.pit+Ae)*(1-n(Xt/Fe))+Y.pit*n(e((Xt-.4)/(L-.4))),Ee=nt&&!V,Ne=Math.sign(W.pit||1),vn=Ne*(K?ce?17:15:ce?6:4),yn=n(Xt/(K?.17:.13)),tn=((W.pit+3*Ne*Math.exp(-(((Xt-.04)/.03)**2)))*(1-yn)+vn*yn)*(1-n((Xt-.47)/.15)),Cn=Y.pit*n(e((Xt-.45)/(L-.45))),Yn=V?66*Math.sin(i*e((Xt-.06)/.56)):0,In=Math.sin(i*e(Xt/.58))**1.2,on=nt*$t*t,Ke=ve?-1:1,Zn=nt?Ke*(K?.035:ce?.06:.07)*(1-n((Xt-.12)/.42)):0,Un=Zn*(1-Math.cos(on)),en=Zn*Math.sin(on),Mn=Math.min(L,ot?.8:.72),Hi=Math.abs(pt-rt)>60?n(e((Xt+.03)/(Mn+.03))):n(Xt/L);l.k(b/ne,{...Gt(Xt),ay:jt(Xt),cx:Rt(W.cx,Y.cx,Xt),cy:Rt(W.cy,Y.cy,Xt),cz:Rt(W.cz,Y.cz,Xt),tilt:dt(Xt),yaw:rt+(pt-rt)*Hi,pit:he,vert:Yn,lean:Rt(W.lean,Y.lean,Xt),spin:W.spin+nt*$t,flip:W.flip+K*bt*_e,ox:Un,oz:en,oy:ot?-(nt&&!K?ce?.05:.035:.03)*In:0,gi:Ee&&Kt<ne?1:0,pa:Ee?Cn:0,pb:Ee?tn*bt:0,rul:nt?-Math.sign(nt)*(K?5:ce?9:6)*Math.sin(i*e(Xt/.42))*(K&&!ce?.4:1):0,lift:0,...oe(Xt),...Kt===ne?{...Nt,lift:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,flip:kt,spin:Tt,yaw:pt,pit:Y.pit,tf:Y.tf,tr:Y.tr,ox:0,oy:0,oz:0,rul:0,vert:0,...R}:{}})}return l}let be=(l,u)=>{let[,x,E,b]=Vt[u]||Vt.ollie;return l.pronto=!0,Object.assign(l.c,{bx:-.318,bp:8,bf:8},b?{fx:.05,fz:-.02,fr:24}:x&&E?{fx:.03,fz:-.022,fr:32,bz:.016,br:5}:E<0?{fx:.06,fz:-.012,fr:26}:E>0?{fx:.075,fz:.02,fr:4}:x?{fx:.1,fz:-.004,fr:10,bz:.01,br:5}:{fx:.05,fz:-.008,fr:16}),l},Le=(l,u)=>{be(l,u);let x={...l.c};return Object.assign(l.c,{fx:-x.bx,bx:-Math.max(x.fx,.05),fz:x.bz,bz:x.fz,fr:2-x.br,br:3-.35*x.fr,fp:x.bp,ff:x.bf,bp:0,bf:0}),l},ge=l=>({...l,yaw:-l.yaw,pit:-l.pit,cx:-l.cx,tf:l.tr||0,tr:l.tf||0}),qe=l=>l&&{...l.bx===void 0?{}:{fx:-l.bx},...l.fx===void 0?{}:{bx:-l.fx}},Ie=(l,u,x=.16,E=He,b=!1,R=0)=>{l.segna("stacca");let L=l.c,O=b?-1:1;return l.k(x*.72,{ax:L.ax+u*x*.72,az:L.az+R*x*.72,...l.pronto?b?{fp:26,ff:24,bp:3,bq:9}:{bp:26,bf:24,fp:3,fq:-9}:{fx:b?.33:.06,bx:b?-.1:-.325,...b?{fp:26,ff:24}:{fr:22,fq:-10,fp:3,fz:-.01,bp:26,bf:24}}}),l.k(x*.28,{ax:l.c.ax+u*x*.28,az:l.c.az+R*x*.28,pit:l.c.pit+O*E,cx:l.c.cx}),l},an=1.5,we=(l,u,x=.8,E=3,b=0)=>{l.segna("atterra",-.06);let R=l.c.yaw,L=Math.round(x/.05),O=Math.cos((l.base+R)*t)*u<0?-1:1;for(let W=1;W<=L;W++){let X=W*x/L,$=W/L,K=b*(1-n($)),V=b*.55*4*n($)*(1-n($))*O;l.k(x/L,{ax:l.c.ax+u*x/L*Math.cos(K*t),az:l.c.az+Math.abs(u)*x/L*Math.sin(Math.abs(K)*t),yaw:R-b*n($),lean:E*Math.exp(-X*7)*Math.sin(X*26)+V})}return l},_n=(l,u,x,E=0)=>{let b=l.c,R=s(s(s(s(r(1,l.base),r(2,b.tilt)),r(1,b.yaw)),r(2,b.pit)),r(0,b.lean)),L=o(R,[u-b.cx,x-b.cy,E-b.cz]);return l.k(1e-4,{cx:u,cy:x,cz:E,ax:b.ax+L[0],ay:b.ay+L[1],az:b.az+L[2]})},Pe=(l,u=-1)=>_n(l,p.asse*u,-p.y),Be=l=>_n(l,0,-p.ruota),He=(()=>{let l=10,u=45;for(let x=0;x<30;x++){let E=(l+u)/2,b=r(2,E),R=c([0,p.r,0],h(o(b,[-p.asse,-p.y,0]),-1));Math.min(...k.filter(L=>L[3]==="tail").map(L=>c(R,o(b,L))[1]))>0?l=E:u=E}return l})();function Ye(l,u){let x=D(0),E=.9*(l==="f"?-1:1),b=Vt[u],R=u==="double"?.8:Math.abs(b[1])>=360||Math.abs(b[0])>=360?.74:b[1]&&!b[2]?.6:.67,L=-E*(.55+.16+R/2);be(x,u).k(0,{ax:L}),x.k(.55,{ax:L+E*.55}),Pe(x),Ie(x,E),Be(x);let O=Vt[u],W=Math.abs(O[1])+Math.abs(O[2])+Math.abs(O[0])>400;return x.segna("aria",.1),Jt(x,{ax:x.c.ax+E*R-0,ay:0,pit:0},u,v(R),R),we(x,E,.62,W?5:3)}function G(l,u,x,E,b,R){let L=["i",l,u,x.yaw,E,b].join();if(zt[L])return zt[L];let O=.2,W=.36,X;for(let $=0;$<18;$++){let K=(O+W)/2;X=ue(l,u,{...x,cx:E*K},[E>0?"nose":"tail","legno"],null,[b,0],R),Math.min(X.luci[E>0?"rf":"rr"],X.luci[E>0?"tf":"tr"])<.002?O=K:W=K}return zt[L]=X}function Ze(l,u,x,E=u>0?180:0,b=x==="r"?.42:x==="b"?.4:f.cop){let R=x==="b",L=x==="V",O=!R&&!L,W=(V,nt,ot,Y=[0,0])=>ue(x,E,V,nt,ot,Y,b),X=R?-u*12:0,$=R?-u*5:0,K=(V,nt,ot,Y,rt)=>{let pt=10,Tt=34,bt;for(let kt=0;kt<12;kt++){let Gt=(pt+Tt)/2;bt=W({...nt,yaw:V*Gt},ot,Y,rt),Math.min(bt.luci.rf,bt.luci.tf)>.015?Tt=Gt:pt=Gt}return bt};switch(l){case"5050":return W({yaw:0,lean:$,cx:0,tf:X,tr:X},["tf","tr","rf","rr"]);case"50":return W({yaw:0,lean:$,cx:-p.asse,tr:X},["tr","rr"],null,[15,0]);case"ng":return W({yaw:0,lean:$,cx:p.asse,tf:X},["tf","rf"],null,[-14,0]);case"crook":return W({yaw:-u*24,lean:-u*13,cx:p.asse,cz:u*.05,tf:-u*(O?24:16)},["tf","rf"],["nose","legno"],[-34,-4]);case"over":return W({yaw:u*24,lean:u*13,cx:p.asse,cz:-u*.05,tf:u*(O?24:10)},["tf","rf"],["nose","legno"],[O?-34:-24,-4]);case"smith":return K(u,{lean:-u*10,cx:-p.asse,cz:u*.016,tr:R?-u*6:0},["tr","rr"],["legno"],[-32,-4]);case"feeble":return O?K(-u,{lean:u*7,cx:-p.asse,cz:-u*.016},["tr","rr"],["legno"],[-32,-4]):W({yaw:-u*21,lean:0,cx:-p.asse,tr:R?-u*8:0},["tr","rr"],["rf"],[-6,12]);case"board":return O?W({yaw:-u*90,cx:0},["legno"],null,[1.5,0]):W({yaw:-u*90,cx:-.09},["legno"],["rf"],[2,26]);case"lip":return O?W({yaw:u*90,cx:0},["legno"],null,[-1.5,0]):W({yaw:u*90,cx:.09},["legno"],["rr"],[-26,-2]);case"nose":return G(x,E,{yaw:-u*90},1,-13,b);case"tail":return G(x,E,{yaw:u*90},-1,13,b);case"blunt":return G(x,E,{yaw:-u*90},-1,54,b);case"nb":return G(x,E,{yaw:u*90},1,-54,b)}}let de={50:{bx:-.28},ng:{fx:.28},crook:{fx:.3},over:{fx:.3},smith:{bx:-.24,fx:.2},nose:{fx:.32,bx:-.12},tail:{bx:-.33,fx:.1},blunt:{bx:-.33,fx:.1},nb:{fx:.33,bx:-.1}},De=["board","lip","nose","tail","blunt","nb"];function Pt(l,u,x,E,b,R){let L=b==="f"?1:-1,O=De.includes(x),W=l==="n",X=Vt[u],$=W?-1:1;if(W&&["bigspin","bigflip"].includes(u)&&(X=[-X[0],...X.slice(1)]),O&&X[0]){let he={fs180:"ollie",bs180:"ollie",fs360:"ollie",bs360:"ollie",fsflip:"kick",bsflip:"kick",fsheel:"heel",bsheel:"heel",bigspin:Ze(x,L,E).yaw>0!==W?"fshove":"shove",bigflip:Ze(x,L,E).yaw>0!==W?"hard":"varial"}[u];X=Vt[he],u=he}let K=D((L>0?180:0)-X[0]),V=_[E],nt=Math.round(Math.cos(K.base*t)),ot=an*1.1*nt*(l==="f"?-1:1),Y=l!=="f"&&Math.abs(X[0])===180,rt=Y?ge(Ze(x,L,E)):{...Ze(x,L,E)},pt=Y?qe(de[x]):de[x],Tt=V,bt=0;delete rt.luci;let kt=.42,Gt=Math.max(Math.abs(X[0]),Math.abs(X[1]))>=360?.7:X[1]||X[2]||["nb","blunt","lip"].includes(x)?.64:.56,jt=.78,Dt=.5,dt=["feeble","smith"].includes(x)?.72:.78,Rt=-(Dt-bt)/(kt+.16+Gt*dt),xt=Math.atan2(-Rt,Math.abs(ot))/t*-L*(l==="f"?-1:1)*(Math.abs(X[0])===180?-1:1),qt=q[E]+(R!=="roll"?-.28:x==="5050"?.2:O?.115:.03),ne=Math.sign(ot)*(qt-.02)-ot*(kt+.16+Gt+jt*.9);(W?Le:be)(K,u).k(0,{ax:ne,az:Dt,yaw:xt}),K.k(kt,{ax:ne+ot*kt,az:Dt+Rt*kt}),Pe(K,W?1:-1),Ie(K,ot,.16,He,W,Rt),Be(K),K.segna("aria",.1);let Te=X[0]+rt.yaw;Jt(K,{ax:K.c.ax+ot*Gt,ay:Tt,az:bt,...rt,yaw:Te},u,v(Gt),Gt,{dopo:pt||{},presto:dt,segno:$});let ce=Math.abs(rt.cx)>.15?rt.cx>0:Y,ze=ce?-1:1;K.segna("sopra",-.08);let ve=K.c.ax,Mt=he=>ve+ot*(he-.1*he*he/jt),wt=K.c;for(let he=1;he<=12;he++){let Ee=jt*he/12,Ne=Math.exp(-Ee*8)*Math.sin(Ee*34);K.k(jt/12,{ax:Mt(Ee),lean:wt.lean+1.6*Ne+.7*Math.sin(Ee*9+1)*e(Ee*4),yaw:Te+2.2*Ne+(O?1.6*Math.sin(Ee*7):.6*Math.sin(Ee*8))*e(Ee*4),...R!=="roll"&&!de[x]&&he>4?{bx:wt.bx+((ce?-.07:-.315)-wt.bx)*n((he-4)/7),fx:wt.fx+((ce?.315:.07)-wt.fx)*n((he-4)/7)}:{}})}let Ht=ot*.8;K.segna("esci");let oe=[...Vt[R]];["bigspin","bigflip"].includes(R)?oe[0]*=ze:Y&&(oe[0]*=-1);let Kt=K.c.yaw-rt.yaw,Xt=Kt+oe[0];if(O&&R==="bs180"&&(Xt=Kt+Math.sign(rt.yaw)*180),O&&(R==="bigspin"||R==="bigflip")){let he=Math.sign(rt.yaw);Xt=Kt+he*180,R=R==="bigspin"?he*ze>0?"fshove":"shove":he*ze>0?"hard":"varial"}R!=="roll"&&K.k(.07,{ax:K.c.ax+Ht*.07,...ce?{fx:.33,bx:-.08}:{bx:-.33,fx:.08},pit:K.c.pit+(Math.abs(rt.pit)>30?0:13*ze)});let Zt=R==="roll"&&["ng","crook","over","smith","nose","nb"].includes(x),$t=R==="roll"?Zt?.5:.4:Math.abs(Vt[R][1])>=360?.68:.62,_e=13,Fe=Math.abs(((Xt-Kt)%360+360)%360-180)<90,Ae=_e*L*(l==="f"?-1:1)*(Math.abs(X[0])===180?-1:1)*(Fe?-1:1);return Jt(K,{ax:K.c.ax+Ht*$t,ay:0,az:bt+Math.tan(_e*t)*Math.abs(Ht)*$t+(bt?.1:.08),yaw:Xt+Ae,pit:0,lean:0,cx:0,cy:-p.ruota,cz:0},R,v($t),$t,{segno:ze}),we(K,Ht,.55,3,Ae)}function We(l,u,x,E){let b=l==="n",R=Vt[u];b&&["bigspin","bigflip"].includes(u)&&(R=[-R[0],...R.slice(1)]);let L=l!=="f"&&Math.abs(R[0])===180,O=D(-R[0]),W=Math.round(Math.cos(O.base*t)),X=an*1.1*W*(l==="f"?-1:1),$=(x==="manual"?1:-1)*(L?-1:1),K=.5,V=Math.max(Math.abs(R[0]),Math.abs(R[1]))>=360?.68:R[1]||R[2]?.58:.5,nt=1.05,ot=Math.sign(X)*(q.M+(E==="roll"?.02:-.3))-X*(K+.16+V+nt)-$*p.asse*0;(b?Le:be)(O,u).k(0,{ax:ot}),O.k(K,{ax:ot+X*K}),Pe(O,b?1:-1),Ie(O,X,.16,He,b),Be(O),O.segna("aria",.1),Jt(O,{ax:O.c.ax+X*V,ay:_.M+p.r,pit:$*13,cx:-$*p.asse,cy:-p.y,yaw:O.c.yaw+R[0]},u,v(V),V,{segno:b?-1:1,presto:.8,dopo:$>0?{bx:-.3}:{fx:.3}}),O.segna("sopra",-.08);let Y=O.c.ax,rt=O.c.yaw;for(let bt=1;bt<=16;bt++){let kt=bt/16,Gt=kt*nt;O.k(nt/16,{ax:Y+X*nt*kt,pit:$*(13+(3.4*Math.exp(-Gt*7)*Math.sin(Gt*26)-1.7*Math.sin(Gt*11)+1.1*Math.sin(Gt*17+1))*n((1-kt)*6)),lean:1.3*Math.sin(Gt*8+.6)*n(kt*5)*n((1-kt)*5),yaw:rt+1.2*Math.sin(Gt*6)*n((1-kt)*5)})}O.segna("esci"),E!=="roll"&&O.k(.06,{ax:O.c.ax+X*.06,pit:$*29,...$>0?{bx:-.33,fx:.07}:{fx:.33,bx:-.07}});let pt=[...Vt[E]];["bigspin","bigflip"].includes(E)?pt[0]*=$:L&&(pt[0]*=-1);let Tt=E==="roll"?.34:Math.abs(pt[1])>=360?.64:.58;return Jt(O,{ax:O.c.ax+X*Tt,ay:0,pit:0,cx:0,cy:-p.ruota,yaw:O.c.yaw+pt[0]},E,v(Tt),Tt,{segno:$}),we(O,X,.6)}let te={vheel:()=>Ye("r","vheel"),inward:()=>Ye("r","inward"),double:()=>Ye("r","double"),laser:()=>Ye("r","laser"),imposs(){let l=Ye("r","ollie"),u=l.K,x=u.findIndex(b=>b.pit===He)+2,E=15;for(let b=x;b<x+E;b++){let R=e((b-x)/11);u[b].wrap=360*(R*.7+n(R)*.3),R>0&&R<1&&(u[b].lift=.02,u[b].fx=.17+.1*Math.sin(i*R),u[b].fy=.28*Math.sin(i*Math.min(1,R*1.1)),u[b].fz=-.14*Math.sin(i*R),u[b].by=.03,u[b].ay+=.1*Math.sin(i*R),u[b].pit*=1-R)}for(let b=x+E;b<u.length;b++)u[b].wrap=360;return l},onefoot(){let l=D(0),u=.95,x=-u*1.7;return l.k(0,{ax:x}),l.k(.6,{ax:x+u*.6,bx:-.3}),Pe(l),l.k(.35,{ax:l.c.ax+u*.35,pit:13}),l.k(.3,{ax:l.c.ax+u*.3,pit:14}),l.k(.35,{ax:l.c.ax+u*.35,pit:12,fx:.3,fy:.12,fz:.08}),l.k(.9,{ax:l.c.ax+u*.9,pit:14,fx:.33,fy:.14}),l.k(.35,{ax:l.c.ax+u*.35,pit:13,fx:.17,fy:0,fz:0}),l.k(.25,{ax:l.c.ax+u*.25,pit:0}),Be(l),we(l,u,.6)},nocomply(){let l=D(0),u=.95,x=-u*1.55;l.k(0,{ax:x}),l.k(.7,{ax:x+u*.7});let E=l.c.ax+.42;l.k(.16,{ax:l.c.ax+u*.16,bx:-.33,fw:.5,fX:E,fY:.1,fZ:.2}),Pe(l),l.k(.14,{ax:l.c.ax+u*.14,pit:He,fw:1,fX:E,fY:0,fZ:.22}),Be(l);let b=l.c;for(let R=1;R<=10;R++){let L=R/10;l.k(.075,{ax:b.ax+u*.75*L,ay:b.ay*(1-L)+4*.24*L*(1-L),pit:He*(1-n(L*1.4)),spin:-180*n(L*1.15),lift:.13*Math.sin(i*e(L*1.1)),bx:-.33+.13*L,bz:-.1*Math.sin(i*L),fw:1-n(e((L-.45)/.5)),fY:.3*n(e((L-.35)/.5))})}return l.k(.03,{spin:-180,lift:0,fw:0,ax:l.c.ax+u*.03}),we(l,u,.85)},boneless(){let l=D(0),u=.8,x=-u*1.5;l.k(0,{ax:x}),l.k(.6,{ax:x+u*.6});let E=l.c.ax+.5;l.k(.3,{ax:l.c.ax+u*.3,h:1,hx:.02,hz:.1,fw:.6,fX:E,fY:.06,fZ:.24}),Pe(l),l.k(.2,{ax:l.c.ax+u*.2,pit:22,fw:1,fY:0}),Be(l);let b=l.c;for(let R=1;R<=12;R++){let L=R/12;l.k(.085,{ax:b.ax+u*1.02*L,ay:b.ay*(1-L)+4*.5*L*(1-L),pit:22*(1-n(L*1.4)),lean:24*Math.sin(i*L),fw:1-n(e((L-.25)/.4)),fY:.45*n(e((L-.12)/.5)),h:1-n(e((L-.7)/.25))})}return we(l,u,.85)},fastplant(){let l=D(0),u=.8,x=-u*1.9;l.k(0,{ax:x}),l.k(.6,{ax:x+u*.6}),Pe(l),Ie(l,u),Be(l);let E=l.c,b=E.ax+u*.85-.12;for(let R=1;R<=20;R++){let L=R/20,O=n(e((L-.16)/.22))*(1-n(e((L-.58)/.2)));l.k(.08,{ax:E.ax+u*1.6*L,ay:E.ay*(1-L)+.36*Math.sin(i*L)+.08*Math.sin(3*i*L)*-1,pit:He*(1-n(L*4))+8*O,lean:16*O,bx:-.33+.13*n(L*2),h:n(e((L-.08)/.14))*(1-n(e((L-.78)/.15))),hx:.02,hz:.1,bw:O,bX:b,bY:0,bZ:.24})}return l.k(.06,{...Nt,ax:l.c.ax+u*.06}),we(l,u,.8)},casper(){let l=D(0),u=.55,x=-.75;l.k(0,{ax:x}),l.k(.55,{ax:x+=u*.55}),Pe(l),Ie(l,u),Be(l);let E=l.c;for(let R=1;R<=10;R++){let L=R/10;l.k(.07,{ax:E.ax+u*.7*L,ay:E.ay*(1-L)+.22*4*L*(1-L)*.8,cy:-p.ruota+(p.ruota-.045)*L,pit:He*(1-L)+19*L,flip:-180*n(L*1.1),lift:.1*Math.sin(i*L),cx:-.36*L})}l.k(.12,{fx:.12,fy:-0,lift:.012,bx:-.3}),l.k(1.2,{ax:l.c.ax+.1,pit:21});let b=l.c;for(let R=1;R<=9;R++){let L=R/9;l.k(.075,{ax:b.ax+u*.7*L+.3*L,ay:.3*4*L*(1-L),cy:-.043-(p.ruota-.043)*L,pit:21*(1-L),flip:-180-180*n(L*1.15),lift:.14*Math.sin(i*L),cx:-.36*(1-L)})}return l.k(.03,{flip:-360,lift:0,...Nt}),we(l,u*1.4,.8)},primo(){let l=D(0),u=.6,x=-.75;l.k(0,{ax:x}),l.k(.55,{ax:x+=u*.55});for(let b=1;b<=9;b++){let R=b/9;l.k(.07,{ax:x+u*.4*R,ay:.3*R*(1-R)*4*.8,cy:-p.ruota*(1-R),cz:.104*R*0,flip:-90*n(R),lift:.03+.1*Math.sin(i*R)+.068*R,fz:-0})}l.K.slice(-9).forEach((b,R)=>{b.ay+=.108*(R+1)/9}),l.k(.05,{ay:.108,lift:.1}),l.k(1.2,{ax:l.c.ax+.08,ay:.108});let E=l.c;for(let b=1;b<=9;b++){let R=b/9;l.k(.08,{ax:E.ax+u*.72*R+.25*R,ay:.108*(1-R)+.28*4*R*(1-R),cy:-p.ruota*R,flip:-90-270*n(R*1.1),lift:.1*(1-R)+.1*Math.sin(i*R)})}return l.k(.03,{flip:-360,lift:0,...Nt}),we(l,u*1.5,.8)}},ee=(l,u,x)=>Math.atan2(x?l:-l,Math.max(.05,u))/t;function C(l,u,x,E,b={}){let R=x<u,L=I(Math.min(u,x)).p[1],O=b.v??.6,W=b.vx||0,X=l.c,$=bt=>Math.sqrt(O*O+2*y*Math.max(0,L-I(bt).p[1])),K=[u],V=u,nt=.01;for(;R?V>x:V<x;)V+=(R?-1:1)*$(V)*nt,K.push(V);K[K.length-1]=x;let ot=K.length-1,Y=ot*nt,rt=Math.max(6,Math.round(Y/.04)),pt=b.yaw0??b.yaw??0,Tt=b.yaw??pt;for(let bt=l.K.length?1:0;bt<=rt;bt++){let kt=bt/rt,Gt=kt*ot,jt=Math.min(ot-1,Math.floor(Gt)),Dt=K[jt]+(K[jt+1]-K[jt])*(Gt-jt),dt=I(Dt),Rt=pt+(Tt-pt)*n(e((kt-(b.da||0))/((b.a||1)-(b.da||0))));l.k(bt?Y/rt:0,{ax:R?E-W*Y*(1-kt):E+W*Y*kt,ay:dt.p[1],az:dt.p[2],tilt:dt.t,yaw:Rt+ee(W,$(Dt),!R),pit:0,lean:0,cx:0,cy:-p.ruota,cz:0,tf:0,tr:0})}return l}let M={};function Z(l,u){if(M[l+u])return M[l+u];let x=u*90,E=O=>{let W=Ze(O,u,"V");return{...W,yaw:x+W.yaw}},b=(O,W,X,$)=>ue("V",90,O,W,X,$,f.cop),R=(O,W,X)=>G("V",90,{yaw:O},W,X,f.cop),L={...{rock:()=>b({yaw:0,cx:-.08},["legno"],["rf"],[2,26]),axle:()=>E("5050"),5050:()=>E("5050"),50:()=>E("50"),ng:()=>E("ng"),smith:()=>E("smith"),feeble:()=>E("feeble"),crook:()=>E("crook"),lip:()=>E("lip"),disaster:()=>E("lip"),tail_:()=>E("tail"),blunt_:()=>R(u*12,-1,62),nb_:()=>R(u*168,1,-62),feeblef:()=>b({yaw:x*.5,cx:-p.asse},["tr","rr"],["rf"],[-6,14]),tail:()=>R(u*180,-1,13),nose:()=>R(0,1,-13),pick:()=>b({yaw:0,cx:p.asse},["tf","rf"],null,[-12,0]),pivot:()=>b({yaw:u*180,cx:-p.asse},["tr","rr"],null,[15,0]),blunt:()=>R(0,-1,63),nb:()=>R(u*180,1,-63)}[l]()};return delete L.luci,M[l+u]=L}let vt={50:de[50],ng:de.ng,crook:de.crook,tail_:de.tail,blunt_:de.blunt,nb_:de.nb,tail:de.tail,blunt:de.blunt,nb:de.nb,nose:de.nose,pick:de.ng,pivot:{bx:-.28},smith:de.smith},ft=["5050","50","ng","smith","feeble","crook","lip","tail_","blunt_","nb_"];function _t({c:l,sd:u=-1,fakie:x=!1,en:E="ollie",out:b="roll",fine:R,revert:L=0,pop:O=!1,gir:W=0,poi:X=null,mano:$=null,tieni:K=.62}){let V=D(90),nt=x?180*(W?-Math.sign(W):u):0,ot=Z(l,u),Y=ft.includes(l),rt=Y?-u*.95:0,pt=E!=="ollie"||O,Tt=Y?.95:K,bt=(Y?.55+Tt+.45:0)*rt,kt=-bt/2,Gt=pt?.34:.16;if(delete ot.luci,C(V,1.6,Gt,kt,{yaw:nt,v:pt?1:.6,vx:rt}),pt){let Mt=V.c;V.k(.1,{fx:.08,bx:-.33,pit:0,ax:Mt.ax,ay:Mt.ay+.02}),V.k(.06,{pit:22,ay:Mt.ay+.06})}V.segna("centro",E==="ollie"?.1:0);let Dt=Vt[E],dt=pt?.66:.37,Rt=ot.yaw;x&&!["tail"].includes(l)&&(Rt=nt+(W||0),(Y||l==="axle")&&(Rt=ot.yaw+Math.round((nt-ot.yaw)/360)*360)),Dt[0]&&(Rt=ot.yaw),Jt(V,{ax:kt+rt*dt*.7,ay:f.cop,az:0,tilt:0,...ot,yaw:Rt},E==="bigspin"?Rt-nt>0?"fshove":"shove":E==="bigflip"?"varial":E,pt?w(dt):l==="blunt"?.12:.06,dt,{dopo:vt[l]||{}}),$&&(V.K[V.K.length-1].h=0);let xt=V.c.ax;if(Y?(V.k(Tt*.5,{ax:xt+rt*Tt*.5,pit:V.c.pit+1.5}),V.k(Tt*.5,{ax:xt+rt*Tt,pit:ot.pit})):(V.k(Tt*.5,{pit:ot.pit+(l==="rock"?-3:1)}),V.k(Tt*.5,{pit:ot.pit})),X){let Mt=Z(X,u),wt=Mt.yaw;V.k(.34,{...Mt,yaw:X==="tail"?u*180:wt,ax:V.c.ax+rt*.15,...vt[X]||{}}),V.k(.5,{ax:V.c.ax})}V.segna("rientra");let qt=Vt[b],ne=R??u*180,Te=ne,ce=b!=="roll",ze=ce?.71:l==="blunt_"||l==="nb_"?.61:.42,ve=I(ce?.62:.42);if(ce&&V.k(.12,{bx:-.33,fx:.08,pit:V.c.pit+(Math.abs(V.c.pit)>30?0:12)}),Jt(V,{ax:V.c.ax+rt*ze*.6,ay:ve.p[1],az:ve.p[2],tilt:ve.t,yaw:Te+ee(rt*.8,1.2,!0),pit:0,lean:0,cx:0,cy:-p.ruota,cz:0},b==="bigspin"?"shove":b,ce?.34:["rock","lip","disaster","feeblef","frock"].includes(l)?.1:l==="blunt_"||l==="nb_"?.2:.06,ze),C(V,ce?.62:.42,L?2.2:1.7,V.c.ax,{yaw0:Te,yaw:Te+(L?Math.sign(Te||u)*180:0),da:.08,a:.62,v:1.2,vx:rt*.8}),rt){let Mt=V.K.map(Ht=>Ht.ax),wt=(Math.min(...Mt)+Math.max(...Mt))/2;V.K.forEach(Ht=>{Ht.ax-=wt})}return V}let st=l=>{let{corpo:u=0,en:x="ollie",fakie:E=!1,alto:b=.7,presa:R=null,piega:L={},piedi:O=null,revert:W=0,lato:X=-1,sulTail:$=null,dx:K=.5}=l,V=D(90),nt=E?180*(u?-Math.sign(u):1):0,ot=-Math.sign(u||0)*K,Y=Math.sqrt(8*b/y),rt=Math.sqrt(2*y*b)/.96,pt=-ot*Y/2,Tt=Vt[x];C(V,1.6,.1,pt,{yaw:nt,v:rt,vx:ot});let bt=V.c.yaw-nt,kt=V.c,Gt=26,jt=I(.12);V.k(.05,{bx:-.3,fx:.1,pit:6,ay:kt.ay+.06});let Dt=V.c;V.segna("centro");for(let Rt=1;Rt<=Gt;Rt++){let xt=Rt/Gt,qt=Math.sin(i*xt),ne=e((xt-.04)/(R?.42:.7)),Te=Tt[1]||Tt[2]?n(e((xt-.03)/.1))*(1-n(e((xt-(R?.36:.62))/.1))):0,ce=Math.sin(i*e(xt/(R?.42:.62))),ze=R?n(e((xt-(Tt[1]||Tt[2]?.4:.1))/.14))*(1-n(e((xt-.78)/.14))):0,ve=n(e((xt-.18)/.25))*(1-n(e((xt-.62)/.25))),Mt=Math.sign(Tt[2]),wt={ax:Dt.ax+ot*Y*xt,ay:Dt.ay+(jt.p[1]-Dt.ay)*xt+4*b*xt*(1-xt),az:Dt.az+(jt.p[2]-Dt.az)*xt+.24*qt,tilt:Dt.tilt+(jt.t-Dt.tilt)*xt-(l.piano??18)*qt,yaw:nt+bt*(1-xt)+ee(ot,rt,!0)*xt+u*(xt*.5+n(xt)*.5),pit:6*(1-n(xt*4))+(L.pit||0)*ve,lean:(L.lean||0)*ve,spin:Tt[1]*(ne*.9+n(ne)*.1),flip:Tt[2]*(ne*.9+n(ne)*.1),...Tt[1]&&Rt<Gt?{gi:1,pa:(L.pit||0)*ve,pb:(Tt[2]?15:5)*n(xt/.12)*(1-n((ne-.8)/.2))}:{gi:0,pa:0,pb:0},lift:.16*Te,fx:.1+.07*n(xt*3)+(Mt?.1*ce*Te:0),fz:Mt*.16*ce*Te,fy:0,bx:-.3+.1*n(xt*3),bz:Tt[1]?-.1*ce*Te:0,h:ze,hx:R?R[0]:0,hz:R?R[1]:.1};l.giu&&(wt.tilt+=l.giu*n(xt)),O&&Object.assign(wt,O(ve,wt)),Rt===Gt&&Object.assign(wt,Nt,{lift:0,h:0,pit:0,lean:0,spin:Tt[1],flip:Tt[2]}),V.k(Y/Gt,wt)}if(l.giu&&V.K.slice(-1)[0].tilt,V.segna("rientra",-.18),$)return V;let dt=nt+u;return C(V,.12,W?2.2:1.7,V.c.ax,{yaw0:dt,yaw:dt+(W?Math.sign(u)*180:0),da:.12,a:.62,v:rt,vx:ot}),l.giu&&V.K.forEach((Rt,xt)=>{xt>V.K.length-14&&(Rt.tilt+=l.giu)}),V},ct=(l,u,x,E=-1,b=0,R={})=>{let L=st({...l,sulTail:!0}),O=L.K.length,W=Z(u,E),X=L.c.yaw,$=Math.floor(O-11),K=L.K[$],V=L.K[O-1].t-K.t;for(let rt=$+1;rt<O;rt++){let pt=(L.K[rt].t-K.t)/V,Tt=n(pt),bt=L.K[rt],kt=(jt,Dt)=>jt+(Dt-jt)*Tt,Gt=W.yaw+Math.round((X-W.yaw)/360)*360;bt.tilt=kt(bt.tilt,0),bt.pit=kt(bt.pit,W.pit),bt.lean=kt(bt.lean,W.lean||0),bt.yaw=kt(bt.yaw,Gt),bt.cx=kt(0,W.cx),bt.cy=kt(-p.ruota,W.cy),bt.ax=bt.ax,bt.ay=kt(bt.ay,f.cop),bt.az=kt(bt.az,0),rt===O-1&&Object.assign(bt,vt[u]||{},R)}Object.assign(L.c,L.K[O-1]),delete L.c.arco,delete L.c.t;let nt=Math.round(L.c.yaw/180)*180;L.k(.3,{pit:W.pit-2}),L.k(.3,{pit:W.pit});let ot=I(.42),Y=x??nt;return Jt(L,{ay:ot.p[1],az:ot.p[2],tilt:ot.t,yaw:Y,pit:0,lean:0,cx:0,cy:-p.ruota,cz:0},"roll",.1,.46),C(L,.42,1.7,L.c.ax,{yaw0:Y,yaw:b?Y-180:Y,da:.1,a:.6,v:1.1}),L},at=({sd:l=-1,presa:u=[.05,-.1],fine:x=null,piega:E=0,unPiede:b=!1,fakie:R=!1,giro:L=180,duePrese:O=!1})=>{let W=D(90),X=R?180:0,$=30;C(W,1.6,.16,0,{yaw:X,v:1.1}),W.segna("centro");let K=W.c,V=I(.3),nt=x??l*L;for(let ot=1;ot<=$;ot++){let Y=ot/$,rt=n(e(Y/.4))*(1-n(e((Y-.62)/.38))),pt=n(e((Y-.04)/.14))*(1-n(e((Y-.84)/.12)));W.k(1.65/$,{ax:-l*.12*rt,ay:K.ay+(V.p[1]-K.ay)*Y+1*rt,az:K.az+(V.p[2]-K.az)*Y-.06*rt+.1*Math.sin(i*Y),tilt:K.tilt+88*rt,pit:E*rt,yaw:X+nt*n(e((Y-.3)/.45))-0,h:pt,hx:u[0],hz:u[1],k:n(e((Y-.1)/.12))*(1-n(e((Y-.8)/.1))),kX:l*.1,kY:f.cop+.01,kZ:0,...b?{fy:.22*rt,fx:.17+.16*rt}:{}})}return W.segna("rientra",-.3),C(W,.3,1.7,0,{yaw:W.c.yaw,v:1}),W},At=({corpo:l=-180,piede:u="f",presa:x=[.02,.1],alto:E=.42,su_:b=null,fine:R,arco:L=0})=>{let O=D(90),W=24,X=u+"w",$=u+"X",K=u+"Y",V=u+"Z";C(O,1.6,.3,0,{yaw:0,v:.9});let nt=O.c,ot=I(.34),Y=b?Z(b,-1):null;O.k(1e-4,{[$]:.16,[K]:f.H+.012,[V]:-.2}),O.segna("centro");let rt=Y?Y.yaw:l;for(let pt=1;pt<=W;pt++){let Tt=pt/W,bt=n(e((Tt-.04)/.2))*(1-n(e((Tt-.5)/.28))),kt=Math.sin(i*Tt),Gt=n(e((Tt-.55)/.45)),jt=Y?[0,f.cop,0]:ot.p;O.k(1.36/W,{ax:-.05*kt,ay:nt.ay+(jt[1]-nt.ay)*Tt+E*kt+.1*kt,az:nt.az+(jt[2]-nt.az)*Tt+.26*kt,tilt:nt.tilt+((Y?0:ot.t)-nt.tilt)*Gt-12*kt,yaw:rt*n(e((Tt-.22)/.6)),pit:Y?Y.pit*Gt:0,lean:L*kt,cx:Y?Y.cx*Gt:0,cy:Y?-p.ruota+(Y.cy+p.ruota)*Gt:-p.ruota,[X]:bt,h:n(e((Tt-.03)/.14))*(1-n(e((Tt-.8)/.15))),hx:x[0],hz:x[1],...pt===W&&Y?vt[b]||{}:{}})}if(O.segna("rientra",Y?.5:-.3),Y){O.k(.28,{pit:Y.pit-2}),O.k(.28,{pit:Y.pit});let pt=I(.42);Jt(O,{ay:pt.p[1],az:pt.p[2],tilt:pt.t,yaw:R??rt,pit:0,lean:0,cx:0,cy:-p.ruota,cz:0},"roll",.1,.46),C(O,.42,2.2,0,{yaw:O.c.yaw,v:1.1})}else C(O,.34,2.2,0,{yaw:O.c.yaw,v:1.1});return O},Lt=[0,.1],F=[.1,.1],it=[.02,-.1],yt=[.1,-.1],Et=[-.08,-.1],It=[-.4,0],Ct=[.4,0],Qt={"v-pump":()=>{let l=D(90);return C(l,3.1,.75,0,{yaw:0,v:.2}),l.segna("rientra"),C(l,.75,3.1,0,{yaw:0,v:.2}),l},"v-kickturn-b":()=>le(-1),"v-kickturn-f":()=>le(1),"sp-dropin":()=>{let l=D(90),u=Z("tail",1);l.k(0,{ay:f.cop,...u,...de.tail,fx:.1,fy:0}),l.k(.7,{pit:u.pit+2}),l.segna("centro"),l.k(.25,{fx:.17,pit:u.pit+3});let x=l.c,E=I(.45);for(let b=1;b<=9;b++){let R=b/9;l.k(.05,{ay:x.ay+(E.p[1]-x.ay)*R*R,az:E.p[2]*R,tilt:E.t*n(R),pit:x.pit*(1-R),cx:x.cx*(1-n(R)),cy:x.cy+(-p.ruota-x.cy)*n(R),bx:-.33+.13*R})}return l.segna("rientra"),C(l,.45,4,0,{yaw:l.c.yaw,v:1.1}),l},"v-tail":()=>_t({c:"tail",sd:1,fakie:!0,fine:180}),"sp-rock":()=>_t({c:"rock",fine:0}),"sp-axle":()=>_t({c:"axle"}),"v-nose":()=>_t({c:"nose",fine:0}),"v-pivot":()=>_t({c:"pivot"}),"v-rnr-b":()=>_t({c:"rock",fine:-180}),"v-rnr-f":()=>_t({c:"rock",fine:180}),"v-fakierock":()=>_t({c:"rock",fakie:!0,gir:-180,fine:0,sd:-1,frk:1}),"v-slash-f":()=>Yt(1),"v-slash-b":()=>Yt(-1),"v-feeblefakie":()=>_t({c:"feeblef",sd:1,fine:0}),"v-ollietofakie":()=>st({alto:.34}),"v-fakieollie":()=>st({fakie:!0,alto:.34}),"v-boneless":()=>At({}),"sp-qblunt":()=>_t({c:"blunt",fine:0}),"v-noseblunt":()=>_t({c:"nb",sd:1,pop:!0,fine:180}),"v-ollie-f":()=>st({corpo:180,alto:.42}),"v-ollie-b":()=>st({corpo:-180,alto:.42}),"v-air-f":()=>st({corpo:180,presa:[-.04,.1],alto:.75}),"v-air-b":()=>st({corpo:-180,presa:it,alto:.75}),"v-texas":()=>At({corpo:180,piede:"b",presa:It,alto:.34}),"v-sweeper":()=>At({corpo:-180,piede:"b",presa:Ct,alto:.4,su_:"tail",arco:34}),"v-nosepick":()=>{let l=_t({c:"pick",fine:0,tieni:.9});return St(l,Ct,.8,2.7),l},"v-indy":()=>st({corpo:-180,presa:Lt,alto:.8}),"v-mute":()=>st({corpo:-180,presa:F,alto:.8}),"v-lien":()=>st({corpo:180,presa:yt,alto:.8,piega:{pit:14}}),"v-method":()=>st({corpo:-180,presa:it,alto:.85,piega:{lean:62,pit:8}}),"v-stale":()=>st({corpo:180,presa:Et,alto:.82}),"v-japan":()=>st({corpo:-180,presa:F,alto:.85,piega:{lean:55,pit:-10}}),"sp-handplant":()=>at({}),"v-invert-tuck":()=>at({presa:F,piega:26}),"v-invert-fakie":()=>at({fine:0}),"v-invert-onefoot":()=>at({unPiede:!0}),"v-invert-f":()=>at({sd:1,presa:Lt}),"v-eggplant":()=>at({sd:-1,presa:Lt}),"v-andrecht":()=>at({sd:-1,presa:it,piega:-14}),"v-hohoplant":()=>{let l=at({fine:0,piega:10});return l.due=1,l.K.forEach(u=>{u.h=0}),l},"v-elguerial":()=>at({fakie:!0,fine:-360}),"v-miller":()=>at({sd:1,presa:Lt,fine:360}),"v-nocomply":()=>{let l=_t({c:"tail",en:"shove",sd:1,fine:180}),u=.72;return l.K.forEach(x=>{x.fw=n(e((x.t-u)/.16))*(1-n(e((x.t-u-.52)/.24))),x.fX=.2,x.fY=f.H+.012+.16*n(e((x.t-u-.46)/.2)),x.fZ=-.24,x.fA=0}),l},"v-halfcab-b":()=>st({fakie:!0,corpo:-180,alto:.4}),"v-halfcab-f":()=>st({fakie:!0,corpo:180,alto:.4}),"v-fastplant":()=>At({piede:"b",presa:Lt,alto:.5}),"v-tailgrab":()=>st({corpo:-180,presa:It,alto:.8,piega:{pit:14}}),"v-nosegrab":()=>st({corpo:-180,presa:Ct,alto:.8,piega:{pit:-14}}),"v-crailair":()=>st({corpo:180,presa:Ct,alto:.8,piega:{pit:-10,lean:14}}),"v-roast":()=>st({corpo:180,presa:[-.02,-.1],alto:.82,piega:{lean:-10}}),"v-bigspin":()=>st({corpo:-180,en:"shove",alto:.5}),"v-fsflip":()=>st({corpo:180,en:"kick",alto:.52}),"v-bsflip":()=>st({corpo:-180,en:"kick",alto:.52}),"v-lien-tail":()=>ct({corpo:180,presa:yt,alto:.75},"tail",180,1),"v-air-tail":()=>ct({corpo:-180,presa:it,alto:.75},"tail"),"v-bodyjar":()=>ct({corpo:-180,presa:Ct,alto:.7,piega:{pit:14}},"tail"),"v-madonna":()=>ct({corpo:180,presa:yt,alto:.8,piedi:l=>({fy:-.12*l,fz:.3*l,fx:.2})},"tail",180,1),"v-air-disaster":()=>ct({corpo:-180,presa:it,alto:.75},"disaster"),"v-indy-disaster":()=>ct({corpo:-180,presa:Lt,alto:.75},"disaster"),"v-boneless-disaster":()=>At({su_:"disaster"}),"v-boneless-tail":()=>At({su_:"tail"}),"v-boneless-axle":()=>At({su_:"axle",fine:-180}),"v-sweeper-disaster":()=>At({piede:"b",presa:Ct,su_:"disaster",arco:34}),"v-fastplant-disaster":()=>At({piede:"b",presa:Lt,su_:"disaster",alto:.5}),"v-kick-indy":()=>st({corpo:-180,en:"kick",presa:Lt,alto:.9}),"v-heel-indy":()=>st({corpo:-180,en:"heel",presa:Lt,alto:.9}),"v-varial-indy":()=>st({corpo:-180,en:"varial",presa:Lt,alto:.95}),"v-tre-indy":()=>st({corpo:-180,en:"tre",presa:Lt,alto:1}),"v-kick-melon":()=>st({corpo:-180,en:"kick",presa:it,alto:.9}),"v-indy-360":()=>st({corpo:-360,presa:Lt,alto:.95}),"v-cab-indy":()=>st({fakie:!0,corpo:-360,presa:Lt,alto:.95}),"v-stale-360":()=>st({corpo:360,presa:Et,alto:.95}),"v-540-tailgrab":()=>st({corpo:-540,presa:It,alto:1.1}),"v-540-stale":()=>st({corpo:540,presa:Et,alto:1.1}),"v-540-varial":()=>st({corpo:-540,en:"shove",presa:Lt,alto:1.15,giu:0,piega:{lean:50}}),"v-540-kick":()=>st({corpo:-540,en:"kick",presa:F,alto:1.2,piega:{lean:50}}),"v-720-varial":()=>st({corpo:-720,en:"shove",presa:Lt,alto:1.25}),"v-judo":()=>st({corpo:-180,presa:it,alto:.85,piedi:l=>({fx:.17+.28*l,fz:.12*l,fy:.06*l})}),"v-airwalk":()=>st({corpo:-180,presa:Ct,alto:.95,piedi:l=>({fx:.17+.16*l,fz:-.26*l,fy:.02*l,bx:-.2-.1*l,bz:.28*l,by:.02*l})}),"v-benihana":()=>st({corpo:-180,presa:It,alto:.9,piedi:l=>({bz:-.12*l,by:-.3*l,bx:-.22+.02*l})}),"v-bsvarial":()=>st({corpo:-180,en:"shove",presa:null,alto:.75}),"v-saranwrap":()=>st({corpo:-180,presa:Ct,alto:.9,piedi:(l,u)=>({fx:.2+.3*Math.sin(l*i),fz:.22*Math.sin(l*i*2),fy:.16*Math.sin(l*i)})}),"v-cab":()=>st({fakie:!0,corpo:-360,alto:.75}),"v-fscab":()=>st({fakie:!0,corpo:360,alto:.75}),"v-360-f":()=>st({corpo:360,alto:.75}),"v-360-b":()=>st({corpo:-360,alto:.75}),"v-fs540":()=>st({corpo:540,presa:[-.04,.1],alto:1.1}),"v-rodeo":()=>st({corpo:540,presa:yt,alto:1.2,piega:{lean:-110}}),"v-540":()=>st({corpo:-540,presa:F,alto:1.15,piega:{lean:100}}),"v-720":()=>st({corpo:-720,presa:F,alto:1.3,piega:{lean:40}}),"v-900":()=>st({corpo:-900,presa:Lt,alto:1.45,piega:{lean:60}}),"v-1080":()=>st({corpo:-1080,presa:F,alto:1.6,piega:{lean:30}}),"v-crail":()=>{let l=_t({c:"tail_",sd:-1,pop:!0});return St(l,Ct,1.1,2.9),l},"v-5050-tail":()=>_t({c:"5050",sd:-1,poi:"tail",fine:-180}),"v-smith-tail":()=>_t({c:"smith",sd:1,poi:"tail",fine:180}),"v-5050-50":()=>_t({c:"5050",sd:1,poi:"50",fine:180}),"v-halfcab-disaster":()=>_t({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-blunt":()=>_t({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-axle":()=>_t({c:"axle",fakie:!0,gir:-180,pop:!0,fine:180}),"v-halfcab-smith":()=>_t({c:"smith",sd:1,fakie:!0,gir:180,pop:!0,fine:-180}),"v-ollie-f-revert":()=>st({corpo:180,alto:.42,revert:1}),"v-ollie-b-revert":()=>st({corpo:-180,alto:.42,revert:1}),"v-air-f-revert":()=>st({corpo:180,presa:[-.04,.1],alto:.75,revert:1}),"v-air-b-revert":()=>st({corpo:-180,presa:it,alto:.75,revert:1}),"v-indy-revert":()=>st({corpo:-180,presa:Lt,alto:.8,revert:1}),"v-halfcab-disaster-revert":()=>_t({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0,revert:1}),"v-halfcab-blunt-shove":()=>_t({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"shove"}),"v-halfcab-blunt-kick":()=>_t({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"kick"})};function St(l,u,x,E){l.K.forEach(b=>{b.h=n(e((b.t-x)/.2))*(1-n(e((b.t-E+.2)/.2))),b.hx=u[0],b.hz=u[1]})}function le(l){let u=D(90),x=-l*.35;C(u,3,.8,0,{yaw:0,v:.35,vx:x}),u.segna("centro"),Pe(u);let E={...u.c},b=16,R=l*180+ee(x,.5,!0);for(let L=1;L<=b;L++){let O=L/b;u.k(.85/b,{ax:E.ax+x*.2*O,yaw:E.yaw+(R-E.yaw)*n(O),pit:13*Math.sin(i*O)**.7,bx:-.2-.1*Math.sin(i*O)})}return Be(u),u.segna("rientra",-.1),C(u,.8+2*p.asse,3,u.c.ax,{yaw:l*180,v:.5,vx:x}),u}function Yt(l){let u=D(90),x=-l*1.15,E=18;C(u,2.6,.45,-x*.5,{yaw:0,v:1.5,vx:x}),u.segna("centro"),Pe(u);let b={...u.c},R=l*180+ee(x,1.4,!0),L=Z("50",l),O=I(.45+2*p.asse*.8);for(let W=1;W<=E;W++){let X=W/E,$=n(e(X/.42))*(1-n(e((X-.62)/.38))),K=(V,nt)=>V+(nt-V)*X;u.k(1/E,{ax:b.ax+x*X,ay:K(b.ay,O.p[1]+p.r)+(f.cop+.06-K(b.ay,O.p[1]+p.r))*$*.92,az:K(b.az,O.p[2])*(1-.97*$),tilt:K(b.tilt,O.t)*(1-.55*$),yaw:b.yaw+(R-b.yaw)*(X*.5+n(X)*.5),pit:16*$,lean:l*-4*$,bx:-.2-.1*$})}return Be(u),u.segna("rientra",-.1),C(u,.55,2.7,u.c.ax,{yaw:l*180,v:1.5,vx:x}),u}let Ut={rock:["rock",-1,0],axle:["axle",-1],5050:["5050",1],"5050b":["5050",-1],50:["50",1],tail:["tail",1,180],nose:["nose",-1,0],blunt:["blunt",-1,0],nb:["nb",1,180],disaster:["disaster",-1],disasterf:["disaster",1],feeble:["feeble",-1],smith:["smith",1],lipslide:["lip",-1],nosegrindf:["ng",1],nosegrind:["ng",-1],tailslidef:["tail_",1],tailslide:["tail_",-1]},fe=(l,u)=>l[2]??u*180;function Ge(l){if(Qt[l])return Qt[l]();let u=l.slice(2),x=u.match(/^(5050|50|smith|feeble|lipslide|nosegrind|tailslide|crook|disaster|bluntslide|nbslide)-([fb])$/);if(x){let nt={lipslide:"lip",nosegrind:"ng",tailslide:"tail_",bluntslide:"blunt_",nbslide:"nb_"}[x[1]]||x[1],ot=x[2]==="f"?1:-1;return _t({c:nt,sd:ot,pop:["lip","tail_","disaster","blunt_","nb_"].includes(nt)})}let E=u.match(/^(kick|heel|varial|tre|hard|shove)fakie$/);if(E)return st({en:E[1],alto:.5});let b=u.split("-"),R="ollie",L="roll",O=0,W=["shove","kick","heel","varial","bigspin","bigflip","tre"];W.includes(b[0])&&(R=b.shift()),b[b.length-1]==="revert"?(O=1,b.pop()):W.includes(b[b.length-1])&&b.length>1&&(L=b.pop());let X=Ut[b.join("-")];if(!X)throw new Error("rampa sconosciuta: "+l);let[$,K]=X,V=fe(X,K);return _t({c:$,sd:K,en:R,out:L,fine:L==="bigspin"?V+(V?Math.sign(V):-1)*180:V,revert:O,fakie:$==="tail"&&R==="ollie",pop:["lip","tail_","disaster","nb"].includes($)})}let xn=l=>{if(/^v-/.test(l)||["sp-dropin","sp-rock","sp-axle","sp-qblunt","sp-handplant"].includes(l))return"V";if(/^sp-/.test(l))return"F";let u=l.split("-");return u.length<4?u[2]?"M":"F":/manual/.test(u[2])?"M":u[2][0]};function es(l){let u=l.split("-"),x={fs180:"bs180",bs180:"fs180",fs360:"bs360",bs360:"fs360",fsflip:"bsflip",bsflip:"fsflip",fsheel:"bsheel",bsheel:"fsheel"};if(u[0]==="s"){let b=wi(l);return b.P.nollie=!0,b}if(u[0]!=="n"||u[2])return wi(l);let E=wi("n-"+(x[u[1]]||u[1]));return E.P.nollie=!0,E}function wi(l){let u=xn(l);if(u==="V")return{P:Ge(l),s:u};if(/^sp-/.test(l)){let W=te[l.slice(3)](),X=W.F;if(!X.some($=>$.n==="aria")){let $=X.findIndex(K=>K.n==="atterra");X.splice($,0,{n:"aria",t:Math.min(X[$].t-.4,X[$-1].t+.3+($<2?.3:0))})}return{P:W,s:u}}let[x,E,b,R,L="roll"]=l.split("-"),O=x==="s"||x==="n"&&!b;return x={r:"r",s:"r",f:"f",n:b?"n":"f"}[x],b?/manual/.test(b)?(R&&R!=="f"&&R!=="b"&&(L=R),{P:We(x,E,b,L),s:u,specchio:O}):{P:Pt(x,E,b.slice(1),b[0],R,L),s:u,specchio:O}:{P:Ye(x,E),s:u,specchio:O}}function Po(l,u){let x=lt(l,u.tav,...u.tau),E=0,b=null,R=(X,$,K)=>{for(let V of $){let nt=Q(X,V),ot=z(l,nt)-(K?V[3]:0);ot<E&&(E=ot,b=nt)}};R(u.tav,k);for(let X of x)R(X,H),R(X,N,1);if(E>-.001)return null;let L=.002,O=[0,1,2].map(X=>{let $=[...b],K=[...b];return $[X]+=L,K[X]-=L,z(l,$)-z(l,K)}),W=Math.hypot(...O)||1;return h(O,-E/W)}let qn=[-1,-.97,-.86,-.62,-.36,-.12,.14,.4,.64,.84,.95,1.04].map(l=>l*.148),br=[.0165,.0285,.0375,.041,.0405,.043,.048,.052,.052,.0435,.0305,.008],oi=[.03,.055,.078,.086,.088,.08,.064,.052,.045,.039,.032,.024],ns=(l,u)=>{let x=0;for(;x<qn.length-2&&qn[x+1]<u;)x++;return l[x]+(l[x+1]-l[x])*e((u-qn[x])/(qn[x+1]-qn[x]))},Us=[];for(let l=-20;l<=20;l++)for(let u=-4;u<=4;u++){let x=l*.0202,E=u/4*T(x);Us.push([x,m(x,E)+.0066,E],[x,m(x,E)-p.sotto,E])}function Gi(l,u,x){let E=a(l.q),b=o(l.q,[0,1,0]),R=o(u.tav.q,[0,1,0]),L=.006*n((.985-Math.abs(b[0]*R[0]+b[1]*R[1]+b[2]*R[2]))/.06),O=Math.tan((l.f||0)*t),W=0,X=0,$=9,K=0,V=nt=>{let ot=o(E,c(nt,h(l.p,-1)));if(ot[2]<qn[0]||ot[2]>qn[11])return;let Y=ns(br,ot[2]),rt=Math.max(0,ot[2]-.055)*O-L,pt=ns(oi,ot[2]);Math.abs(ot[0])>=Y||ot[1]<=rt+5e-4||ot[1]>=rt+pt||(W=Math.max(W,ot[1]-rt),X=Math.max(X,rt+pt-ot[1]))};for(let nt of Us)V(Q(u.tav,nt));for(let nt of x){for(let ot of H)V(Q(nt,ot));for(let ot of N)V(Q(nt,ot))}return W}let li=.43,Re=l=>{let u=Math.hypot(...l)||1;return h(l,1/u)},is=(l,u)=>[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],je=(l,u)=>l[0]*u[0]+l[1]*u[1]+l[2]*u[2];function Ti(l,u){l=Re(l);let x=Re(is(l,u)),E=is(x,l),b=[x,l,E],R=x[0]+l[1]+E[2],L;if(R>0){let O=Math.sqrt(R+1)*2;L=[(l[2]-E[1])/O,(E[0]-x[2])/O,(x[1]-l[0])/O,O/4]}else if(x[0]>l[1]&&x[0]>E[2]){let O=Math.sqrt(1+x[0]-l[1]-E[2])*2;L=[O/4,(l[0]+x[1])/O,(E[0]+x[2])/O,(l[2]-E[1])/O]}else if(l[1]>E[2]){let O=Math.sqrt(1+l[1]-x[0]-E[2])*2;L=[(l[0]+x[1])/O,O/4,(E[1]+l[2])/O,(E[0]-x[2])/O]}else{let O=Math.sqrt(1+E[2]-x[0]-l[1])*2;L=[(E[0]+x[2])/O,(E[1]+l[2])/O,O/4,(x[1]-l[0])/O]}return L}function wr(l,u,x,E){let b=[0,.082,-.08],R=l.length,L=l.map(Mt=>[Q(Mt.fr,b),Q(Mt.re,b)]),O=E?Mt=>Mt:Mt=>[Mt[0],0,Mt[2]],W=l.map(Mt=>[O(o(Mt.fr.q,[0,0,1])),O(o(Mt.re.q,[0,0,1]))]),X=(Mt,wt)=>{let Ht=Math.max(.6,wt*u),oe=Math.ceil(Ht*2.5);return Mt.map((Kt,Xt)=>{let Zt=0,$t=Mt[0].map(()=>0);for(let _e=-oe;_e<=oe;_e++){let Fe=Math.exp(-.5*(_e/Ht)**2),Ae=Mt[Math.max(0,Math.min(R-1,Xt+_e))];Zt+=Fe;for(let he=0;he<$t.length;he++)$t[he]+=Ae[he]*Fe}return $t.map(_e=>_e/Zt)})},$=L.map(([Mt,wt])=>h(c(Mt,wt),.5)),K=E?1:.6,V=X($,.085*K),nt=X(W.map(([Mt,wt])=>c(Re(Mt),Re(wt))),.06*K).map(Re),ot=X(L.map(([Mt,wt])=>O(c(Mt,h(wt,-1)))),.06*K),Y=[0,1].map(Mt=>X(W.map(wt=>Re(wt[Mt])),.05)),rt=$[0][1],pt=E?X(X(l.map(Mt=>Re(c(c(o(Mt.fr.q,[0,.5,0]),o(Mt.re.q,[0,.5,0])),[0,.42,0]))),.1).map(Re),.05).map(Re):l.map(()=>[0,1,0]),Tt=(x.find(Mt=>Mt.n==="stacca")||{t:.5}).t,bt=(x.find(Mt=>Mt.n==="atterra")||{t:9}).t,kt=E?99:(x.find(Mt=>Mt.n==="sopra")||{t:99}).t,Gt=E?99:(x.find(Mt=>Mt.n==="esci")||{t:99}).t,jt=(Mt,wt,Ht,oe)=>Math.exp(-(((Mt-wt)/(Mt<wt?Ht:oe))**2)),Dt=[];nt.forEach((Mt,wt)=>{let Ht=Math.atan2(Mt[2],Mt[0]);if(wt){let oe=Dt[wt-1];for(;Ht-oe>i;)Ht-=2*i;for(;Ht-oe<-i;)Ht+=2*i}Dt.push(Ht)});let dt=Mt=>Dt[Math.max(0,Math.min(R-1,Math.round(Mt*u)))],Rt=[Tt+.16,Gt+.06].filter(Mt=>Mt<50),xt=(Mt,wt)=>Math.max(-wt,Math.min(wt,Mt)),qt=E?nt:nt.map((Mt,wt)=>{let Ht=wt/u,oe=xt(dt(Ht+.075)-Dt[wt],.6);for(let Zt of Rt)oe+=-xt(.17*(dt(Zt+.62)-dt(Zt)),.5)*jt(Ht,Zt-.03,.26,.09);let Kt=Math.cos(oe),Xt=Math.sin(oe);return[Mt[0]*Kt-Mt[2]*Xt,Mt[1],Mt[0]*Xt+Mt[2]*Kt]}),ne=Mt=>Mt<-.03?0:n((Mt+.03)/.11)*Math.exp(-Math.max(0,Mt-.09)*6.2)*Math.cos(Math.max(0,Mt-.09)*9),Te=Mt=>{let wt=l[Math.max(0,Math.min(R-1,Math.round(Mt*u)))];return o(wt.tav.q,[1,0,0])[1]*(o(wt.tav.q,[0,1,0])[1]<0?-1:1)},ze=(E?null:l.map((Mt,wt)=>{let Ht=wt/u,oe=V[wt][1]-rt,Kt=.15*ne(Ht-bt)+.125*ne(Ht-kt)+.005*Math.sin(Ht*7.1),Xt=0,Zt=Re(ot[wt]),$t=n((Ht-kt-.02)/.12)*(1-n((Ht-Gt+.02)/.1));for(let Ne of Rt){Kt+=.155*jt(Ht,Ne-.05,.24,.075)-.05*jt(Ht,Ne+.07,.05,.11);let vn=Math.sign(L[Math.min(R-1,Math.round((Ne+.03)*u))][0][1]-L[Math.min(R-1,Math.round((Ne+.03)*u))][1][1])||1;Xt+=vn*(.075*jt(Ht,Ne-.01,.2,.1)-.03*jt(Ht,Ne+.2,.1,.16))}let _e=(L[wt][0][1]-L[wt][1][1])/.37;Xt+=$t*xt(_e,.5)*.3;let Fe=$t*(.016*Math.sin(Ht*11)+.011*Math.sin(Ht*17+1)),Ae=l[Math.min(R-1,wt+1)].tav.p[0]-l[Math.max(0,wt-1)].tav.p[0],he=-Math.sign(Ae)*.06*$t*Math.abs(Zt[2]),Ee=.125+Kt*.42;return[V[wt][0]-qt[wt][0]*Ee-Zt[0]*(Xt+Fe)+he,rt+.775-Kt+oe*.58,V[wt][2]-qt[wt][2]*Ee-Zt[2]*(Xt+Fe)]}))||l.map((Mt,wt)=>{let Ht=wt/u,oe=V[wt][1]-rt,Kt=Ht-bt,Xt=.092*jt(Ht,Tt+.03,.24,.1)-.025*jt(Ht,Tt+.24,.08,.12)+(Kt>-.1?.122*Math.exp(-Math.max(0,Kt-.13)*5.2)*Math.cos(Math.max(0,Kt-.13)*7.5)*n((Kt+.02)/.15):0)+.004*Math.sin(Ht*7.1),Zt=Re(ot[wt]),$t=.055*jt(Ht,Tt+.1,.2,.16)-.03*jt(Ht,bt+.1,.12,.25);if(E){let _e=.7-Xt*.8;return c(c(V[wt],h(pt[wt],_e)),c(h(qt[wt],-(.125+Xt*.35)),h(Zt,-$t)))}return[V[wt][0]-qt[wt][0]*(.125+Xt*.35)-Zt[0]*$t,rt+.765-Xt+oe*.6,V[wt][2]-qt[wt][2]*(.125+Xt*.35)-Zt[2]*$t]}),ve=[0,1].map(Mt=>{let wt=L[0][Mt],Ht=[0,0,0],oe=8,Kt=1/u/oe,Xt=[[0,0,0]];Ht=h(c(L[Math.min(1,R-1)][Mt],h(L[0][Mt],-1)),u);for(let Zt=1;Zt<R;Zt++){for(let $t=1;$t<=oe;$t++){let _e=c(h(L[Zt-1][Mt],1-$t/oe),h(L[Zt][Mt],$t/oe)),Fe=h(c(L[Zt][Mt],h(L[Zt-1][Mt],-1)),u);for(let Ae=0;Ae<3;Ae++)Ht[Ae]+=(520*(_e[Ae]-wt[Ae])+20*(Fe[Ae]-Ht[Ae]))*Kt,wt=wt.slice(),wt[Ae]+=Ht[Ae]*Kt}Xt.push(c(wt,h(L[Zt][Mt],-1)))}return Xt});l.forEach((Mt,wt)=>{let Ht=qt[wt],oe=Re(ot[wt]),Kt=wt/u,Xt=.035*jt(Kt,Tt+.36,.12,.22),Zt=Re(c(c(pt[wt],h(Ht,.26)),h(oe,Xt*-4)));Mt.bu={p:c(ze[wt],h(pt[wt],.02)),q:Ti(Zt,Re(c(Ht,h(Zt,-je(Ht,Zt)))))};for(let $t of Mt.mani){if($t.ferma||Mt["av"+$t.tipo[0]])continue;let _e=$t.tipo==="presa",Fe=_e?$t.dx?-1:1:je(c($t.p,h(ze[wt],-1)),oe)>=0?1:-1,Ae=c(c(c(ze[wt],h(Zt,.45)),h(oe,Fe*.17)),h(Ht,.09)),he=.3,Ee=_e?[0,-.002,.034]:[0,.018,-.028],Ne=_e?[0,.05,.104]:[0,.052,.03],vn=Re(c(Ne,h(Ee,-1))),yn=Math.hypot(...c(Ne,h(Ee,-1)));if(_e||($t.dx=Fe<0),$t.chiude<1){let Un=c(c(c(ze[wt],h(oe,Fe*.34)),h(Zt,.1)),h(Ht,.2)),en=$t.chiude;$t.p=c(c(h(Un,1-en),h($t.p,en)),h(Ht,.1*Math.sin(i*en)))}let tn=[0,0,0,1],Cn,Yn,In,on,Ke;for(let Un=0;Un<4;Un++){Cn=c($t.p,o($t.q,c(Ee,h(o(tn,vn),yn)))),In=c(Ae,h(Cn,-1));let en=Math.hypot(...In);en>he*1.97&&(In=h(In,he*1.97/en),en=he*1.97);let Mn=h(In,1/en);on=c(h(oe,Fe),h(Ht,.35)),on=Re(c(on,h(Mn,-je(on,Mn)))),Yn=c(Cn,c(h(In,.5),h(on,Math.sqrt(Math.max(0,he*he-en*en/4))))),Ke=Re(c(Yn,h(Cn,-1)));let Hi=o(a($t.q),Ke),Fn=is(vn,Hi),No=Math.hypot(...Fn),ru=Math.atan2(No,je(vn,Hi)),oc=Math.min(ru*.85,52*t);if(No>1e-4){let Uo=Math.sin(oc/2)/No;tn=[Fn[0]*Uo,Fn[1]*Uo,Fn[2]*Uo,Math.cos(oc/2)]}}let Zn=Re(c(c(Cn,In),h(Yn,-1)));Mt["pa"+$t.tipo[0]]={p:c($t.p,o($t.q,Ee)),q:s($t.q,tn),s:$t.s},Mt["av"+$t.tipo[0]]={p:Cn,q:Ti(Ke,Re(c(on,h(Ke,-je(on,Ke))))),s:$t.s},Mt["om"+$t.tipo[0]]={p:Yn,q:Ti(Zn,Re(c(on,h(Zn,-je(on,Zn))))),s:$t.s}}[["fr","sf","cf","of",1],["re","sr","cr","or",-1]].forEach(([$t,_e,Fe,Ae,he],Ee)=>{let Ne=L[wt][Ee],vn=c(c(ze[wt],h(oe,he*.1)),h(pt[wt],he*Xt)),yn=c(vn,h(Ne,-1)),tn=Math.hypot(...yn),Cn=li*2*.988,Yn=.34;tn>Cn&&(yn=h(yn,Cn/tn),vn=c(Ne,yn),tn=Cn),tn<Yn&&(yn=h(yn,Yn/tn),vn=c(Ne,yn),tn=Yn);let In=h(yn,1/tn),on=1-tn/(li*2),Ke=c(c(h(Y[Ee][wt],.75),h(Ht,.5)),h(oe,he*(.2+on*.9)));Ke=Re(c(Ke,h(In,-je(Ke,In))));let Zn=c(Ne,c(h(yn,.5),h(Ke,Math.sqrt(Math.max(0,li*li-tn*tn/4))))),Un=Re(c(Zn,h(Ne,-1)));Mt[_e]={p:Ne,q:Ti(Un,Re(c(Ke,h(Un,-je(Ke,Un))))),f:Math.min(1,Math.max(0,(on-.02)/.32))};let en=Re(c(vn,h(Zn,-1)));Mt[Fe]={p:Zn,q:Ti(en,Re(c(Ke,h(en,-je(Ke,en)))))};let Mn=ve[Ee][wt],Hi=Math.hypot(...Mn);Hi>.03&&(Mn=h(Mn,.03/Hi)),Mn=[Mn[0],Mn[1]*.5,Mn[2]];let Fn=Re(c(Un,h(Mn,-5)));Mt[Ae]={p:c(Ne,Mn),q:Ti(Fn,Re(c(Ke,h(Fn,-je(Ke,Fn)))))}})})}function Tr(l,u=24,x){let{P:E,s:b,specchio:R}=es(l),L=E.K[E.K.length-1].t,O=b==="r"||b==="b"||b==="M"?.2:0,W=Math.round((L-O*1.5)*u),X=[];for(let V=0;V<=W;V++)X.push(ut(E,O+V/u));let $=Math.round(u/6);for(let V=0;V<12;V++){let nt=X.map(ot=>Po(b,ot));if(nt.every(ot=>!ot))break;X.forEach((ot,Y)=>{let rt=0,pt=null;for(let Tt=-$;Tt<=$;Tt++)if(nt[Y+Tt]){let bt=.5+.5*Math.cos(i*Tt/($+1)),kt=Math.hypot(...nt[Y+Tt])*bt;kt>rt&&(rt=kt,pt=h(nt[Y+Tt],bt))}if(pt)for(let Tt of[ot.tav,ot.fr,ot.re,...ot.mani.filter(bt=>bt.tipo==="presa"&&!bt.ferma)])Tt.p=c(Tt.p,pt)})}for(let V of X)[V.tf,V.tr]=lt(b,V.tav,...V.tau),delete V.tau;for(let V of["fr","re"])for(let nt=0;nt<6;nt++){let ot=X.map(rt=>Gi(rt[V],rt,[rt.tf,rt.tr]));if(x&&x(V,nt,ot),Math.max(...ot)<.0015)break;let Y=Math.max(1,Math.round(u/14));X.forEach((rt,pt)=>{let Tt=0;for(let bt=-Y;bt<=Y;bt++)ot[pt+bt]>8e-4&&(Tt=Math.max(Tt,ot[pt+bt]*(.5+.5*Math.cos(i*bt/(Y+1)))));Tt&&(rt[V].p=c(rt[V].p,h(o(rt[V].q,[0,1,0]),Tt)))})}for(let V of["fr","re"])for(let nt=0;nt<8;nt++){let ot=X.map(Dt=>Gi(Dt[V],Dt,[Dt.tf,Dt.tr])),Y=ot.map((Dt,dt)=>Dt>.006?dt:-1).filter(Dt=>Dt>=0);if(!Y.length)break;let rt=Y[0],pt=Y.filter((Dt,dt)=>Dt-rt<=dt+2),Tt=null;for(let Dt of[[0,0,1],[0,0,-1],[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,.7,.7],[0,.7,-.7],[.7,.7,0],[-.7,.7,0],[0,-.7,.7],[0,-.7,-.7]]){let dt=0;for(let Rt of pt){let xt=X[Rt],qt=o(xt.tav.q,Dt),ne=.005;for(;ne<.3&&Gi({...xt[V],p:c(xt[V].p,h(qt,ne))},xt,[xt.tf,xt.tr])>.001;)ne+=.005;dt=Math.max(dt,ne)}(!Tt||dt<Tt[0])&&(Tt=[dt,Dt])}let bt=Math.max(2,Math.round(u/9)),[kt,Gt]=Tt,jt=pt[pt.length-1];X.forEach((Dt,dt)=>{let Rt=dt<rt?rt-dt:dt>jt?dt-jt:0;Rt<=bt&&(Dt[V].p=c(Dt[V].p,h(o(Dt.tav.q,Gt),kt*(.5+.5*Math.cos(i*Rt/(bt+1))))))}),x&&x(V,"lato "+Gt+" "+kt.toFixed(3)+" fot "+rt+"-"+jt,ot)}let K=E.F.map(V=>({...V,t:Math.max(0,V.t-O)}));return wr(X,u,K,b==="V"),{k:l,s:b,specchio:!!R,fps:u,durata:W/u,fasi:K,f:X}}let Lo=l=>{let{P:u,s:x,specchio:E}=es(l),b=x==="r"||x==="b"||x==="M"?.2:0;return{s:x,specchio:!!E,durata:u.K[u.K.length-1].t-b*1.5,fasi:u.F.map(R=>({...R,t:Math.max(0,R.t-b)})),fakie:Math.round(u.c.yaw/180)%2===0}},Ai={m:.93,o:1.04,S:2.6,z:.64,c:6,p:90},Do=.234,Ar={F:[.35,.47,3.05],r:[.35,.47,3.05],b:[.35,.68,3.05],M:[.35,.58,3.35],V:[3,2.45,2.75]},S=(l,u)=>l.map((x,E)=>{let b=0,R=0;for(let L=-3*u;L<=3*u;L++){let O=Math.exp(-L*L/(2*u*u));b+=O*l[Math.max(0,Math.min(l.length-1,E+L))],R+=O}return b/R});function B(l,u,x){let E=l.length,b=($,K,V)=>K>V?(K+V)/2:Math.max(K,Math.min(V,$)),R=l.slice(),L=u.slice(),O=l.map(($,K)=>b(($+u[K])/2,$,u[K])),W,X=$=>$.map((K,V)=>Math.max(...$.slice(Math.max(0,V-4),V+5)));for(let $=0;$<9;$++){for(let Y=0;Y<2400;Y++)for(let rt=Y&1;rt<E;rt+=2)O[rt]=b((O[Math.max(0,rt-1)]+O[Math.min(E-1,rt+1)])/2,R[rt],L[rt]);W=S(O,x);let K=W.map((Y,rt)=>Math.max(0,Math.min(l[rt],(l[rt]+Math.max(l[rt],u[rt]))/2)-Y)),V=W.map((Y,rt)=>Math.max(0,Y-Math.max(u[rt],l[rt])));if(Math.max(...K,...V)<.004)break;let nt=X(K),ot=X(V);R=R.map((Y,rt)=>Y+nt[rt]*.8),L=L.map((Y,rt)=>Y-ot[rt]*.8)}return W}function tt(l,u,x){let E=Ar[u],b=x/24,R=l.map(dt=>{let Rt=[];for(let xt of[-.4,.4])Rt.push(c(dt.tav.p,o(dt.tav.q,[xt,.02,0])));for(let xt of["fr","re"])for(let qt of[-.1,.11])Rt.push(c(dt[xt].p,o(dt[xt].q,[0,.09,qt])));return Rt}),L=l.map(dt=>[c(dt.bu.p,o(dt.bu.q,[0,-.165,0])),...["cf","cr"].flatMap(Rt=>[-.07,.07].map(xt=>c(dt[Rt].p,o(dt[Rt].q,[xt,Do,0]))))]);if(u!=="V"){let dt=u==="F"?.6:.67,Rt=Math.hypot(E[2],E[1]-.4),xt=l.map((ve,Mt)=>{let wt=R[Mt].map(oe=>oe[0]),Ht=R[Mt].map(oe=>oe[1]);return[Math.min(...wt),Math.max(...wt),Math.max(...Ht),Math.min(...L[Mt].map(oe=>oe[1]))]}),qt=Math.round(5*b),ne={F:[-1.9,1.65],b:[-2.12,1.81],r:[-2.13,2.06],M:[-2.75,2.62]}[u],Te=ve=>Math.min(ne[1],Math.max(ne[0],ve)),ce=B(xt.map(ve=>Te(ve[1]-dt*.93)),xt.map(ve=>Te(ve[0]+dt*.93)),qt),ze=B(xt.map(ve=>ve[2]-dt*.9),xt.map(ve=>Math.max(ve[2]-dt*.9,ve[3]-dt*(u==="F"?1.06:1.13))),qt);return{pos:E,T:ce.map((ve,Mt)=>[ve,ze[Mt],0]),Z:ce.map(()=>2*Math.atan(dt/Rt))}}let O=l.map(dt=>dt.tav.p),W=S(O.map(dt=>Math.hypot(...dt.map((Rt,xt)=>Rt-E[xt]))),Math.round(9*b)),X=W.map(dt=>2*Math.atan(Ai.z/dt)),$=dt=>{let Rt=dt.map((xt,qt)=>xt-E[qt]);return[Math.atan2(Rt[0],-Rt[2]),Math.atan2(Rt[1],Math.hypot(Rt[0],Rt[2]))]},K=l.length,V=[0,1,2,3].flatMap(dt=>[0,1,2,3].map(Rt=>[dt,Rt])),nt=V.map((dt,Rt)=>Rt),ot=l.map((dt,Rt)=>{let xt=X[Rt]/2,qt=R[Rt].map($),ne=L[Rt].map($),Te=qt.reduce((Zt,$t)=>Zt+$t[1],0)/qt.length,ce=xt/Math.cos(Te),ze=qt.map(Zt=>Zt[0]),ve=qt.map(Zt=>Zt[1]),Mt=ne.map(Zt=>Zt[0]),wt=ne.map(Zt=>Zt[1]),Ht=Ai.m,oe=Ai.o,Kt=[Math.max(...ze)-ce*Ht,Math.min(...ze)+ce*Ht,Math.max(...ve)-xt*Ht,Math.min(...ve)+xt*Ht],Xt=(Zt,$t,_e)=>{let Fe=Mt.slice(1+_e*2,3+_e*2),Ae=wt.slice(1+_e*2,3+_e*2);return Zt=Zt.slice(),$t===0?Zt[3]=Math.min(Zt[3],Math.min(...Ae)-xt*oe):$t===1?Zt[0]=Math.max(Zt[0],Math.max(...Fe)+ce*oe):$t===2?Zt[1]=Math.min(Zt[1],Math.min(...Fe)-ce*oe):Zt[2]=Math.max(Zt[2],Math.max(...Ae)+xt*oe),Zt};return{h:xt,k:ce,v:V.map(([Zt,$t])=>Xt(Xt(Kt,Zt,0),$t,1))}}),Y=(dt,Rt)=>{let xt=ot[dt].v[Rt],qt=Math.max(0,(xt[0]-xt[1])/ot[dt].k)+Math.max(0,(xt[2]-xt[3])/ot[dt].h);return qt*40+qt*qt*400+(V[Rt].includes(3)?.5:0)},rt=(dt,Rt,xt)=>{if(Rt===xt)return 0;let qt=ot[dt].v[Rt],ne=ot[dt].v[xt],Te=Math.max(qt[0],ne[0])-Math.min(qt[1],ne[1]),ce=Math.max(qt[2],ne[2])-Math.min(qt[3],ne[3]);return Ai.c+Ai.p*(Math.max(0,Te/ot[dt].k)+Math.max(0,ce/ot[dt].h))},pt=nt.map(dt=>Y(0,dt)),Tt=[];for(let dt=1;dt<K;dt++){let Rt=nt.map(xt=>{let qt=1e9,ne=0;for(let Te=0;Te<16;Te++){let ce=pt[Te]+rt(dt,Te,xt);ce<qt&&(qt=ce,ne=Te)}return[qt+Y(dt,xt),ne]});Tt.push(Rt.map(xt=>xt[1])),pt=Rt.map(xt=>xt[0])}let bt=[pt.indexOf(Math.min(...pt))];for(let dt=Tt.length-1;dt>=0;dt--)bt.unshift(Tt[dt][bt[0]]);let kt=Math.round(Ai.S*b),Gt=bt.map((dt,Rt)=>ot[Rt].v[dt]),jt=B(Gt.map(dt=>dt[0]),Gt.map(dt=>dt[1]),kt),Dt=B(Gt.map(dt=>dt[2]),Gt.map(dt=>dt[3]),kt);return{pos:E,via:bt,T:jt.map((dt,Rt)=>[E[0]+Math.sin(dt)*Math.cos(Dt[Rt])*3,E[1]+Math.sin(Dt[Rt])*3,E[2]-Math.cos(dt)*Math.cos(Dt[Rt])*3]),Z:X}}return{ripresa:tt,dentro:Gi,film:Tr,passi:Lo,fuori:z,luci:gt,trucks:lt,appoggia:ue,GR:Ze,COP:Z,LEGNO:k,pista:es,posa:ut,T:p,Q:f,H:_,GIRI:Vt,scena:xn,qm:s,qa:r,qv:o}})});var j0={};fu(j0,{film:()=>Q0,mostra:()=>K0});var Fc=0,dl=1,Oc=2;var lr=1,Da=2,Cs=3,Oi=0,pn=1,Dn=2,$i=0,Is=1,pl=2,ml=3,gl=4,Bc=5;var Ki=100,zc=101,kc=102,Vc=103,Gc=104,Hc=200,Wc=201,Xc=202,qc=203,_l=204,xl=205,Yc=206,Zc=207,Jc=208,$c=209,Kc=210,Qc=211,jc=212,th=213,eh=214,na=0,ia=1,sa=2,vs=3,ra=4,aa=5,oa=6,la=7,vl=0,nh=1,ih=2,ii=0,yl=1,Ml=2,Sl=3,bl=4,wl=5,cr=6,Tl=7;var Al=300,vi=301,Bi=302,hr=303,ur=304,ys=1e3,Kn=1001,ca=1002,Ve=1003,Na=1004;var El=1005;var un=1006,sh=1007;var Qi=1008;var bn=1009,Rl=1010,Cl=1011,Ps=1012,Ua=1013,Hn=1014,Nn=1015,Wn=1016,Fa=1017,Oa=1018,ji=1020,Il=35902,Pl=35899,Ll=1021,Dl=1022,Xn=1023,ti=1026,si=1027,Nl=1028,Ba=1029,zi=1030,za=1031;var ka=1033,fr=33776,dr=33777,pr=33778,mr=33779,Va=35840,Ga=35841,Ha=35842,Wa=35843,Xa=36196,qa=37492,Ya=37496,Za=37488,Ja=37489,gr=37490,$a=37491,Ka=37808,Qa=37809,ja=37810,to=37811,eo=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,lo=37819,co=37820,ho=37821,uo=36492,fo=36494,po=36495,mo=36283,go=36284,_r=36285,_o=36286;var ks=2300,ha=2301,jr=2302,al=2303,ol=2400,ll=2401,cl=2402;var rh=3200;var xo=0,ah=1,yi="",ln="srgb",Vs="srgb-linear",Gs="linear",Ce="srgb";var ta=7680;var oh=519,lh=512,ch=513,hh=514,Ul=515,uh=516,fh=517,Fl=518,Ol=519,dh=35044,vo=35048;var Bl="300 es",Ln=2e3,Ms=2001;function mu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gu.Float16Array=Float16Array);function _u(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ph(){let i=Ss("canvas");return i.style.display="block",i}var cc={},bs=null;function zl(...i){let t="THREE."+i.shift();bs?bs("log",t,...i):console.log(t,...i)}function mh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=mh(i);let t="THREE."+i.shift();if(bs)bs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=mh(i);let t="THREE."+i.shift();if(bs)bs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in cc||(cc[t]=!0,se(...i))}function gh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _h={[na]:na,[sa]:oa,[ra]:ra,[vs]:aa,[ia]:ia,[oa]:sa,[la]:la,[aa]:vs},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,ua=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function xu(i,t){return(i%t+t)%t}function Oo(i,t,e){return(1-e)*i+e*t}function yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var me=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},An=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],d=n[s+2],p=n[s+3],g=r[a+0],v=r[a+1],y=r[a+2],w=r[a+3];if(p!==w||c!==g||h!==v||d!==y){let _=c*g+h*v+d*y+p*w;_<0&&(g=-g,v=-v,y=-y,w=-w,_=-_);let f=1-o;if(_<.9995){let I=Math.acos(_),U=Math.sin(I);f=Math.sin(f*I)/U,o=Math.sin(o*I)/U,c=c*f+g*o,h=h*f+v*o,d=d*f+y*o,p=p*f+w*o}else{c=c*f+g*o,h=h*f+v*o,d=d*f+y*o,p=p*f+w*o;let I=1/Math.sqrt(c*c+h*h+d*d+p*p);c*=I,h*=I,d*=I,p*=I}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],d=n[s+3],p=r[a],g=r[a+1],v=r[a+2],y=r[a+3];return t[e]=o*y+d*p+c*v-h*g,t[e+1]=c*y+d*g+h*p-o*v,t[e+2]=h*y+d*v+o*g-c*p,t[e+3]=d*y-o*p-c*g-h*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),d=o(s/2),p=o(r/2),g=c(n/2),v=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=g*d*p+h*v*y,this._y=h*v*p-g*d*y,this._z=h*d*y+g*v*p,this._w=h*d*p-g*v*y;break;case"YXZ":this._x=g*d*p+h*v*y,this._y=h*v*p-g*d*y,this._z=h*d*y-g*v*p,this._w=h*d*p+g*v*y;break;case"ZXY":this._x=g*d*p-h*v*y,this._y=h*v*p+g*d*y,this._z=h*d*y+g*v*p,this._w=h*d*p-g*v*y;break;case"ZYX":this._x=g*d*p-h*v*y,this._y=h*v*p+g*d*y,this._z=h*d*y-g*v*p,this._w=h*d*p+g*v*y;break;case"YZX":this._x=g*d*p+h*v*y,this._y=h*v*p+g*d*y,this._z=h*d*y-g*v*p,this._w=h*d*p-g*v*y;break;case"XZY":this._x=g*d*p-h*v*y,this._y=h*v*p-g*d*y,this._z=h*d*y+g*v*p,this._w=h*d*p+g*v*y;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],d=e[6],p=e[10],g=n+o+p;if(g>0){let v=.5/Math.sqrt(g+1);this._w=.25/v,this._x=(d-c)*v,this._y=(r-h)*v,this._z=(a-s)*v}else if(n>o&&n>p){let v=2*Math.sqrt(1+n-o-p);this._w=(d-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+h)/v}else if(o>p){let v=2*Math.sqrt(1+o-n-p);this._w=(r-h)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+d)/v}else{let v=2*Math.sqrt(1+p-n-o);this._w=(a-s)/v,this._x=(r+h)/v,this._y=(c+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+a*o+s*h-r*c,this._y=s*d+a*c+r*o-n*h,this._z=r*d+a*h+n*c-s*o,this._w=a*d-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);c=Math.sin(c*h)/d,e=Math.sin(e*h)/d,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),d=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+c*h+a*p-o*d,this.y=n+c*d+o*h-r*p,this.z=s+c*p+r*d-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new j,hc=new An,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],d=n[4],p=n[7],g=n[2],v=n[5],y=n[8],w=s[0],_=s[3],f=s[6],I=s[1],U=s[4],P=s[7],D=s[2],A=s[5],m=s[8];return r[0]=a*w+o*I+c*D,r[3]=a*_+o*U+c*A,r[6]=a*f+o*P+c*m,r[1]=h*w+d*I+p*D,r[4]=h*_+d*U+p*A,r[7]=h*f+d*P+p*m,r[2]=g*w+v*I+y*D,r[5]=g*_+v*U+y*A,r[8]=g*f+v*P+y*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8];return e*a*d-e*o*h-n*r*d+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8],p=d*a-o*h,g=o*c-d*r,v=h*r-a*c,y=e*p+n*g+s*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/y;return t[0]=p*w,t[1]=(s*h-d*n)*w,t[2]=(o*n-s*a)*w,t[3]=g*w,t[4]=(d*e-s*c)*w,t[5]=(s*r-o*e)*w,t[6]=v*w,t[7]=(n*c-h*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zo.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zo.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zo=new re,uc=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fc=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mu(){let i={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=pi(s.r),s.g=pi(s.g),s.b=pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yi?Gs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vs]:{primaries:t,whitePoint:n,transfer:Gs,toXYZ:uc,fromXYZ:fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:uc,fromXYZ:fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Me=Mu();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ss,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=Ss("canvas")),ss.width=t.width,ss.height=t.height;let s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=pi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pi(e[n]/255)*255):e[n]=pi(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Su=0,ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=xr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ko(s[a].image)):r.push(ko(s[a]))}else r=ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var bu=0,Vo=new j,fn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=un,a=Qi,o=Xn,c=bn,h=i.DEFAULT_ANISOTROPY,d=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=xr(),this.name="",this.source=new ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Al;fn.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],d=c[4],p=c[8],g=c[1],v=c[5],y=c[9],w=c[2],_=c[6],f=c[10];if(Math.abs(d-g)<.01&&Math.abs(p-w)<.01&&Math.abs(y-_)<.01){if(Math.abs(d+g)<.1&&Math.abs(p+w)<.1&&Math.abs(y+_)<.1&&Math.abs(h+v+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let U=(h+1)/2,P=(v+1)/2,D=(f+1)/2,A=(d+g)/4,m=(p+w)/4,T=(y+_)/4;return U>P&&U>D?U<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(U),s=A/n,r=m/n):P>D?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=A/s,r=T/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=m/r,s=T/r),this.set(n,s,r,e),this}let I=Math.sqrt((_-y)*(_-y)+(p-w)*(p-w)+(g-d)*(g-d));return Math.abs(I)<.001&&(I=1),this.x=(_-y)/I,this.y=(p-w)/I,this.z=(g-d)/I,this.w=Math.acos((h+v+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},En=class extends da{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hs=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ke=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,h,d,p,g,v,y,w,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,d,p,g,v,y,w,_)}set(t,e,n,s,r,a,o,c,h,d,p,g,v,y,w,_){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=h,f[6]=d,f[10]=p,f[14]=g,f[3]=v,f[7]=y,f[11]=w,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let g=a*d,v=a*p,y=o*d,w=o*p;e[0]=c*d,e[4]=-c*p,e[8]=h,e[1]=v+y*h,e[5]=g-w*h,e[9]=-o*c,e[2]=w-g*h,e[6]=y+v*h,e[10]=a*c}else if(t.order==="YXZ"){let g=c*d,v=c*p,y=h*d,w=h*p;e[0]=g+w*o,e[4]=y*o-v,e[8]=a*h,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=v*o-y,e[6]=w+g*o,e[10]=a*c}else if(t.order==="ZXY"){let g=c*d,v=c*p,y=h*d,w=h*p;e[0]=g-w*o,e[4]=-a*p,e[8]=y+v*o,e[1]=v+y*o,e[5]=a*d,e[9]=w-g*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let g=a*d,v=a*p,y=o*d,w=o*p;e[0]=c*d,e[4]=y*h-v,e[8]=g*h+w,e[1]=c*p,e[5]=w*h+g,e[9]=v*h-y,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let g=a*c,v=a*h,y=o*c,w=o*h;e[0]=c*d,e[4]=w-g*p,e[8]=y*p+v,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-h*d,e[6]=v*p+y,e[10]=g-w*p}else if(t.order==="XZY"){let g=a*c,v=a*h,y=o*c,w=o*h;e[0]=c*d,e[4]=-p,e[8]=h*d,e[1]=g*p+w,e[5]=a*d,e[9]=v*p-y,e[2]=y*p-v,e[6]=o*d,e[10]=w*p+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wu,t,Tu)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ei.crossVectors(n,wn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ei.crossVectors(n,wn)),Ei.normalize(),Rr.crossVectors(wn,Ei),s[0]=Ei.x,s[4]=Rr.x,s[8]=wn.x,s[1]=Ei.y,s[5]=Rr.y,s[9]=wn.y,s[2]=Ei.z,s[6]=Rr.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],d=n[1],p=n[5],g=n[9],v=n[13],y=n[2],w=n[6],_=n[10],f=n[14],I=n[3],U=n[7],P=n[11],D=n[15],A=s[0],m=s[4],T=s[8],k=s[12],N=s[1],H=s[5],q=s[9],z=s[13],J=s[2],et=s[6],ht=s[10],Q=s[14],mt=s[3],lt=s[7],gt=s[11],Bt=s[15];return r[0]=a*A+o*N+c*J+h*mt,r[4]=a*m+o*H+c*et+h*lt,r[8]=a*T+o*q+c*ht+h*gt,r[12]=a*k+o*z+c*Q+h*Bt,r[1]=d*A+p*N+g*J+v*mt,r[5]=d*m+p*H+g*et+v*lt,r[9]=d*T+p*q+g*ht+v*gt,r[13]=d*k+p*z+g*Q+v*Bt,r[2]=y*A+w*N+_*J+f*mt,r[6]=y*m+w*H+_*et+f*lt,r[10]=y*T+w*q+_*ht+f*gt,r[14]=y*k+w*z+_*Q+f*Bt,r[3]=I*A+U*N+P*J+D*mt,r[7]=I*m+U*H+P*et+D*lt,r[11]=I*T+U*q+P*ht+D*gt,r[15]=I*k+U*z+P*Q+D*Bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],d=t[2],p=t[6],g=t[10],v=t[14],y=t[3],w=t[7],_=t[11],f=t[15],I=c*v-h*g,U=o*v-h*p,P=o*g-c*p,D=a*v-h*d,A=a*g-c*d,m=a*p-o*d;return e*(w*I-_*U+f*P)-n*(y*I-_*D+f*A)+s*(y*U-w*D+f*m)-r*(y*P-w*A+_*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],d=t[10];return e*(a*d-o*h)-n*(r*d-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],d=t[8],p=t[9],g=t[10],v=t[11],y=t[12],w=t[13],_=t[14],f=t[15],I=e*o-n*a,U=e*c-s*a,P=e*h-r*a,D=n*c-s*o,A=n*h-r*o,m=s*h-r*c,T=d*w-p*y,k=d*_-g*y,N=d*f-v*y,H=p*_-g*w,q=p*f-v*w,z=g*f-v*_,J=I*z-U*q+P*H+D*N-A*k+m*T;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/J;return t[0]=(o*z-c*q+h*H)*et,t[1]=(s*q-n*z-r*H)*et,t[2]=(w*m-_*A+f*D)*et,t[3]=(g*A-p*m-v*D)*et,t[4]=(c*N-a*z-h*k)*et,t[5]=(e*z-s*N+r*k)*et,t[6]=(_*P-y*m-f*U)*et,t[7]=(d*m-g*P+v*U)*et,t[8]=(a*q-o*N+h*T)*et,t[9]=(n*N-e*q-r*T)*et,t[10]=(y*A-w*P+f*I)*et,t[11]=(p*P-d*A-v*I)*et,t[12]=(o*k-a*H-c*T)*et,t[13]=(e*H-n*k+s*T)*et,t[14]=(w*U-y*D-_*I)*et,t[15]=(d*D-p*U+g*I)*et,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,d=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,d*o+n,d*c-s*a,0,h*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,d=a+a,p=o+o,g=r*h,v=r*d,y=r*p,w=a*d,_=a*p,f=o*p,I=c*h,U=c*d,P=c*p,D=n.x,A=n.y,m=n.z;return s[0]=(1-(w+f))*D,s[1]=(v+P)*D,s[2]=(y-U)*D,s[3]=0,s[4]=(v-P)*A,s[5]=(1-(g+f))*A,s[6]=(_+I)*A,s[7]=0,s[8]=(y+U)*m,s[9]=(_-I)*m,s[10]=(1-(g+w))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rs.set(s[0],s[1],s[2]).length(),o=rs.set(s[4],s[5],s[6]).length(),c=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),On.copy(this);let h=1/a,d=1/o,p=1/c;return On.elements[0]*=h,On.elements[1]*=h,On.elements[2]*=h,On.elements[4]*=d,On.elements[5]*=d,On.elements[6]*=d,On.elements[8]*=p,On.elements[9]*=p,On.elements[10]*=p,e.setFromRotationMatrix(On),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Ln,c=!1){let h=this.elements,d=2*r/(e-t),p=2*r/(n-s),g=(e+t)/(e-t),v=(n+s)/(n-s),y,w;if(c)y=r/(a-r),w=a*r/(a-r);else if(o===Ln)y=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Ms)y=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=p,h[9]=v,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ln,c=!1){let h=this.elements,d=2/(e-t),p=2/(n-s),g=-(e+t)/(e-t),v=-(n+s)/(n-s),y,w;if(c)y=1/(a-r),w=a/(a-r);else if(o===Ln)y=-2/(a-r),w=-(a+r)/(a-r);else if(o===Ms)y=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=p,h[9]=0,h[13]=v,h[2]=0,h[6]=0,h[10]=y,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},rs=new j,On=new ke,wu=new j(0,0,0),Tu=new j(1,1,1),Ei=new j,Rr=new j,wn=new j,dc=new ke,pc=new An,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],d=s[9],p=s[2],g=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-p,v),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(g,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Au=0,mc=new j,as=new An,ci=new ke,Cr=new j,Fs=new j,Eu=new j,Ru=new An,gc=new j(1,0,0),_c=new j(0,1,0),xc=new j(0,0,1),vc={type:"added"},Cu={type:"removed"},os={type:"childadded",child:null},Go={type:"childremoved",child:null},Ho=!0,Wo=!0,Sn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new mi,n=new An,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new re}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Ho,this.matrixWorldAutoUpdate=Wo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(_c,t)}rotateZ(t){return this.rotateOnAxis(xc,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(_c,t)}translateZ(t){return this.translateOnAxis(xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Fs,Cr,this.up):ci.lookAt(Cr,Fs,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),as.setFromRotationMatrix(ci),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vc),os.child=t,this.dispatchEvent(os),os.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cu),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vc),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,Eu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,Ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){let p=c[h];r(t.shapes,p)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),d=a(t.images),p=a(t.shapes),g=a(t.skeletons),v=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),g.length>0&&(n.skeletons=g),v.length>0&&(n.animations=v),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let h in o){let d=o[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ho=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wo=t}};Sn.DEFAULT_UP=new j(0,1,0);var jn=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iu={type:"move"},Ts=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let w of t.hand.values()){let _=e.getJointPose(w,n),f=this._getHandJoint(h,w);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let d=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],g=d.position.distanceTo(p.position),v=.02,y=.005;h.inputState.pinching&&g>v+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&g<=v-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Iu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function Xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var xe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=xu(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xo(a,r,t+1/3),this.g=Xo(a,r,t),this.b=Xo(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=xh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Me.workingToColorSpace(sn.copy(this),t),Math.round(Se(sn.r*255,0,255))*65536+Math.round(Se(sn.g*255,0,255))*256+Math.round(Se(sn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(sn.copy(this),e);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,d=(o+a)/2;if(o===a)c=0,h=0;else{let p=a-o;switch(h=d<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=ln){Me.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,s=sn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Wi),Bn.s===0&&(Bn.h=Wi.h),Wi.s===0&&(Wi.h=Bn.h);let n=Oo(Bn.h,Wi.h,e),s=Oo(Bn.s,Wi.s,e),r=Oo(Bn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new xe;xe.NAMES=xh;var Xs=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},zn=new j,hi=new j,qo=new j,ui=new j,ls=new j,cs=new j,yc=new j,Yo=new j,Zo=new j,Jo=new j,$o=new Ue,Ko=new Ue,Qo=new Ue,qs=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),hi.subVectors(n,e),qo.subVectors(t,e);let a=zn.dot(zn),o=zn.dot(hi),c=zn.dot(qo),h=hi.dot(hi),d=hi.dot(qo),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let g=1/p,v=(h*c-o*d)*g,y=(a*d-o*c)*g;return r.set(1-v-y,y,v)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return $o.setScalar(0),Ko.setScalar(0),Qo.setScalar(0),$o.fromBufferAttribute(t,e),Ko.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector($o,r.x),a.addScaledVector(Ko,r.y),a.addScaledVector(Qo,r.z),a}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),hi.subVectors(t,e),zn.cross(hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),zn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ls.subVectors(s,n),cs.subVectors(r,n),Yo.subVectors(t,n);let c=ls.dot(Yo),h=cs.dot(Yo);if(c<=0&&h<=0)return e.copy(n);Zo.subVectors(t,s);let d=ls.dot(Zo),p=cs.dot(Zo);if(d>=0&&p<=d)return e.copy(s);let g=c*p-d*h;if(g<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),e.copy(n).addScaledVector(ls,a);Jo.subVectors(t,r);let v=ls.dot(Jo),y=cs.dot(Jo);if(y>=0&&v<=y)return e.copy(r);let w=v*h-c*y;if(w<=0&&h>=0&&y<=0)return o=h/(h-y),e.copy(n).addScaledVector(cs,o);let _=d*y-v*p;if(_<=0&&p-d>=0&&v-y>=0)return yc.subVectors(r,s),o=(p-d)/(p-d+(v-y)),e.copy(s).addScaledVector(yc,o);let f=1/(_+w+g);return a=w*f,o=g*f,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(t.matrixWorld),this.union(Ir)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Os),Pr.subVectors(this.max,Os),hs.subVectors(t.a,Os),us.subVectors(t.b,Os),fs.subVectors(t.c,Os),!jo(Pu,hs,us,fs,Pr)))return!1;Ri.subVectors(us,hs),Ci.subVectors(fs,us),Xi.subVectors(hs,fs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return jo(e,hs,us,fs,Pr)?(Lr.crossVectors(Ri,Ci),e=[Lr.x,Lr.y,Lr.z],jo(e,hs,us,fs,Pr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new j,new j,new j,new j,new j,new j,new j,new j],kn=new j,Ir=new Pi,hs=new j,us=new j,fs=new j,Ri=new j,Ci=new j,Xi=new j,Os=new j,Pr=new j,Lr=new j,qi=new j,Pu=[1,0,0,0,1,0,0,0,1];function jo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qi.fromArray(i,r);let o=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),c=t.dot(qi),h=e.dot(qi),d=n.dot(qi);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>o)return!1}return!0}var Xe=new j,Dr=new me,Lu=0,Qe=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=Nn,this.version=0,this._normalizationScale=t!==void 0?kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yu(t,this.array)}};var Ys=class extends Qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Zs=class extends Qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var hn=class extends Qe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Du=new Pi,Bs=new j,tl=new j,As=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Du.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(tl)),this.expandByPoint(Bs.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nu=0,Pn=new ke,el=new Sn,ds=new j,Tn=new Pi,zs=new Pi,Jn=new j,Nr=new j,Ur=new j,Gn=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mu(t)?Zs:Ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,n){return Pn.makeTranslation(t,e,n),this.applyMatrix4(Pn),this}scale(t,e,n){return Pn.makeScale(t,e,n),this.applyMatrix4(Pn),this}lookAt(t){return el.lookAt(t),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new hn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nr.addVectors(this.boundingBox.min,Tn.min),Ur.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Nr),this.boundingBox.expandByPoint(Ur)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Nr.addVectors(Tn.min,zs.min),Ur.addVectors(Tn.max,zs.max),Tn.expandByPoint(Nr),Tn.expandByPoint(Ur)):(Tn.expandByPoint(zs.min),Tn.expandByPoint(zs.max))}Tn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Jn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Jn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)Jn.fromBufferAttribute(o,h),c&&(ds.fromBufferAttribute(t,h),Jn.add(ds)),s=Math.max(s,n.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new j,c[k]=new j;let d=new j,p=new j,g=new j,v=new me,y=new me,w=new me,_=new j,f=new j;function I(k,N,H){h[k]=h[N]=h[H]=1,d.fromBufferAttribute(n,k),p.fromBufferAttribute(n,N),g.fromBufferAttribute(n,H),v.fromBufferAttribute(r,k),y.fromBufferAttribute(r,N),w.fromBufferAttribute(r,H),p.sub(d),g.sub(d),y.sub(v),w.sub(v);let q=1/(y.x*w.y-w.x*y.y);isFinite(q)&&(_.copy(p).multiplyScalar(w.y).addScaledVector(g,-y.y).multiplyScalar(q),f.copy(g).multiplyScalar(y.x).addScaledVector(p,-w.x).multiplyScalar(q),o[k].add(_),o[N].add(_),o[H].add(_),c[k].add(f),c[N].add(f),c[H].add(f))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let k=0,N=U.length;k<N;++k){let H=U[k],q=H.start,z=H.count;for(let J=q,et=Math.min(t.count,q+z);J<et;J+=3)I(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let P=new j,D=new j,A=new j,m=new j;function T(k){A.fromBufferAttribute(s,k),m.copy(A);let N=o[k];P.copy(N),P.sub(A.multiplyScalar(A.dot(N))).normalize(),P.lengthSq()===0&&(Math.abs(m.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(m,P).normalize()),D.crossVectors(m,N);let q=D.dot(c[k])<0?-1:1;a.setXYZW(k,P.x,P.y,P.z,q)}for(let k=0,N=n.count;k<N;++k)h[k]&&T(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,v=n.count;g<v;g++)n.setXYZ(g,0,0,0);let s=new j,r=new j,a=new j,o=new j,c=new j,h=new j,d=new j,p=new j;if(t)for(let g=0,v=t.count;g<v;g+=3){let y=t.getX(g+0),w=t.getX(g+1),_=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,_),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,_),o.add(d),c.add(d),h.add(d),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(_,h.x,h.y,h.z)}else for(let g=0,v=e.count;g<v;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(g+0,d.x,d.y,d.z),n.setXYZ(g+1,d.x,d.y,d.z),n.setXYZ(g+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(o,c){let h=o.array,d=o.itemSize,p=o.normalized,g=new h.constructor(c.length*d),v=0,y=0;for(let w=0,_=c.length;w<_;w++){o.isInterleavedBufferAttribute?v=c[w]*o.data.stride+o.offset:v=c[w]*d;for(let f=0;f<d;f++)g[y++]=h[v++]}return new Qe(g,d,p)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let d=0,p=h.length;d<p;d++){let g=h[d],v=t(g,n);c.push(v)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],d=[];for(let p=0,g=h.length;p<g;p++){let v=h[p];d.push(v.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],p=r[h];for(let g=0,v=p.length;g<v;g++)d.push(p[g].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,d=a.length;h<d;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var nl=new j,Uu=new j,Fu=new re,Vn=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=nl.subVectors(n,e).cross(Uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fu.getNormalMatrix(t),s=this.coplanarPoint(nl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ou=0,gi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Is,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_l,this.blendDst=xl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ta,this.stencilZFail=ta,this.stencilZPass=ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new me().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var di=new j,il=new j,Fr=new j,Or=new j,ma=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(di.copy(this.origin).addScaledVector(this.direction,e),di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){il.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Or.copy(this.origin).sub(il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fr),o=Or.dot(this.direction),c=-Or.dot(Fr),h=Or.lengthSq(),d=Math.abs(1-a*a),p,g,v,y;if(d>0)if(p=a*c-o,g=a*o-c,y=r*d,p>=0)if(g>=-y)if(g<=y){let w=1/d;p*=w,g*=w,v=p*(p+a*g+2*o)+g*(a*p+g+2*c)+h}else g=r,p=Math.max(0,-(a*g+o)),v=-p*p+g*(g+2*c)+h;else g=-r,p=Math.max(0,-(a*g+o)),v=-p*p+g*(g+2*c)+h;else g<=-y?(p=Math.max(0,-(-a*r+o)),g=p>0?-r:Math.min(Math.max(-r,-c),r),v=-p*p+g*(g+2*c)+h):g<=y?(p=0,g=Math.min(Math.max(-r,-c),r),v=g*(g+2*c)+h):(p=Math.max(0,-(a*r+o)),g=p>0?r:Math.min(Math.max(-r,-c),r),v=-p*p+g*(g+2*c)+h);else g=a>0?-r:r,p=Math.max(0,-(a*g+o)),v=-p*p+g*(g+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(il).addScaledVector(Fr,g),v}intersectSphere(t,e){if(t.radius<0)return null;di.subVectors(t.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,g=this.origin;return h>=0?(n=(t.min.x-g.x)*h,s=(t.max.x-g.x)*h):(n=(t.max.x-g.x)*h,s=(t.min.x-g.x)*h),d>=0?(r=(t.min.y-g.y)*d,a=(t.max.y-g.y)*d):(r=(t.max.y-g.y)*d,a=(t.min.y-g.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-g.z)*p,c=(t.max.z-g.z)*p):(o=(t.max.z-g.z)*p,c=(t.min.z-g.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,di)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,d=o.z,p=t.x-a.x,g=t.y-a.y,v=t.z-a.z,y=e.x-a.x,w=e.y-a.y,_=e.z-a.z,f=n.x-a.x,I=n.y-a.y,U=n.z-a.z,P=Math.abs(c),D=Math.abs(h),A=Math.abs(d),m,T,k,N,H,q,z,J,et,ht,Q,mt;if(P>=D&&P>=A?(k=c,q=p,et=y,mt=f,c>=0?(m=h,T=d,N=g,H=v,z=w,J=_,ht=I,Q=U):(m=d,T=h,N=v,H=g,z=_,J=w,ht=U,Q=I)):D>=A?(k=h,q=g,et=w,mt=I,h>=0?(m=d,T=c,N=v,H=p,z=_,J=y,ht=U,Q=f):(m=c,T=d,N=p,H=v,z=y,J=_,ht=f,Q=U)):(k=d,q=v,et=_,mt=U,d>=0?(m=c,T=h,N=p,H=g,z=y,J=w,ht=f,Q=I):(m=h,T=c,N=g,H=p,z=w,J=y,ht=I,Q=f)),k===0)return null;let lt=m/k,gt=T/k,Bt=1/k,zt=N-lt*q,ue=H-gt*q,ut=z-lt*et,Ft=J-gt*et,Wt=ht-lt*mt,Vt=Q-gt*mt,Nt=Wt*Ft-Vt*ut,ae=zt*Vt-ue*Wt,ye=ut*ue-Ft*zt;if(s){if(Nt<0||ae<0||ye<0)return null}else if((Nt<0||ae<0||ye<0)&&(Nt>0||ae>0||ye>0))return null;let Jt=Nt+ae+ye;if(Jt===0)return null;let be=Bt*(Nt*q+ae*et+ye*mt);return(Jt>0?be<0:be>0)?null:this.at(be/Jt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mc=new ke,Yi=new ma,Br=new As,Sc=new j,zr=new j,kr=new j,Vr=new j,bc=new j,wc=new j,Tc=new j,Gr=new me,Hr=new me,Wr=new me,sl=new Ue,Xr=new Ue,Ac=new j,qr=new j,dn=class extends Sn{constructor(t=new Gn,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){Xr.setScalar(0);for(let h=0,d=a.length;h<d;h++){let p=c[h];p!==0&&(sl.fromBufferAttribute(a[h],e),o?Xr.addScaledVector(sl,p):Xr.addScaledVector(sl.sub(n),p))}n.add(Xr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(Br.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Br,Sc)===null||Yi.origin.distanceToSquared(Sc)>(t.far-t.near)**2))&&(Mc.copy(r).invert(),Yi.copy(t.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,g=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,w=g.length;y<w;y++){let _=g[y],f=a[_.materialIndex],I=Math.max(_.start,v.start),U=Math.min(o.count,Math.min(_.start+_.count,v.start+v.count));for(let P=I,D=U;P<D;P+=3){let A=o.getX(P),m=o.getX(P+1),T=o.getX(P+2);s=Yr(this,f,t,n,h,d,p,A,m,T),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,v.start),w=Math.min(o.count,v.start+v.count);for(let _=y,f=w;_<f;_+=3){let I=o.getX(_),U=o.getX(_+1),P=o.getX(_+2);s=Yr(this,a,t,n,h,d,p,I,U,P),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,w=g.length;y<w;y++){let _=g[y],f=a[_.materialIndex],I=Math.max(_.start,v.start),U=Math.min(c.count,Math.min(_.start+_.count,v.start+v.count));for(let P=I,D=U;P<D;P+=3){let A=P,m=P+1,T=P+2;s=Yr(this,f,t,n,h,d,p,A,m,T),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,v.start),w=Math.min(c.count,v.start+v.count);for(let _=y,f=w;_<f;_+=3){let I=_,U=_+1,P=_+2;s=Yr(this,a,t,n,h,d,p,I,U,P),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Bu(i,t,e,n,s,r,a,o){let c;if(t.side===pn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Oi,o),c===null)return null;qr.copy(o),qr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(qr);return h<e.near||h>e.far?null:{distance:h,point:qr.clone(),object:i}}function Yr(i,t,e,n,s,r,a,o,c,h){i.getVertexAttribute("position",o,zr),i.getVertexAttribute("position",c,kr),i.getVertexAttribute("position",h,Vr);let d=Bu(i,t,e,n,zr,kr,Vr,Ac);if(d){let p=new j;qs.getBarycoord(Ac,zr,kr,Vr,p),s&&(i.getVertexAttribute("uv",o,Gr),i.getVertexAttribute("uv",c,Hr),i.getVertexAttribute("uv",h,Wr),d.uv=new me().addScaledVector(Gr,p.x).addScaledVector(Hr,p.y).addScaledVector(Wr,p.z)),r&&(i.getVertexAttribute("uv1",o,Gr),i.getVertexAttribute("uv1",c,Hr),i.getVertexAttribute("uv1",h,Wr),d.uv1=new me().addScaledVector(Gr,p.x).addScaledVector(Hr,p.y).addScaledVector(Wr,p.z)),a&&(i.getVertexAttribute("normal",o,bc),i.getVertexAttribute("normal",c,wc),i.getVertexAttribute("normal",h,Tc),d.normal=new j().addScaledVector(bc,p.x).addScaledVector(wc,p.y).addScaledVector(Tc,p.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let g={a:o,b:c,c:h,normal:new j,materialIndex:0};qs.getNormal(zr,kr,Vr,g.normal),d.face=g,d.barycoord=p}return d}var ga=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Ve,d=Ve,p,g){super(null,a,o,c,h,d,s,r,p,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=new As,zu=new me(.5,.5),Zr=new j,Li=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,a=new Vn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ln,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],d=r[4],p=r[5],g=r[6],v=r[7],y=r[8],w=r[9],_=r[10],f=r[11],I=r[12],U=r[13],P=r[14],D=r[15];if(s[0].setComponents(h-a,v-d,f-y,D-I).normalize(),s[1].setComponents(h+a,v+d,f+y,D+I).normalize(),s[2].setComponents(h+o,v+p,f+w,D+U).normalize(),s[3].setComponents(h-o,v-p,f-w,D-U).normalize(),n)s[4].setComponents(c,g,_,P).normalize(),s[5].setComponents(h-c,v-g,f-_,D-P).normalize();else if(s[4].setComponents(h-c,v-g,f-_,D-P).normalize(),e===Ln)s[5].setComponents(h+c,v+g,f+_,D+P).normalize();else if(e===Ms)s[5].setComponents(c,g,_,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=zu.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ec=new ke,_a=class i{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ec.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(Ec,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Li),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Js=class extends fn{constructor(t=[],e=vi,n,s,r,a,o,c,h,d){super(t,e,n,s,r,a,o,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var _i=class extends fn{constructor(t,e,n=Hn,s,r,a,o=Ve,c=Ve,h,d=ti,p=1){if(d!==ti&&d!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:p};super(g,s,r,a,o,c,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$s=class extends _i{constructor(t,e=Hn,n=vi,s,r,a=Ve,o=Ve,c,h=ti){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,c,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ks=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class i extends Gn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],d=[],p=[],g=0,v=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new hn(h,3)),this.setAttribute("normal",new hn(d,3)),this.setAttribute("uv",new hn(p,2));function y(w,_,f,I,U,P,D,A,m,T,k){let N=P/m,H=D/T,q=P/2,z=D/2,J=A/2,et=m+1,ht=T+1,Q=0,mt=0,lt=new j;for(let gt=0;gt<ht;gt++){let Bt=gt*H-z;for(let zt=0;zt<et;zt++){let ue=zt*N-q;lt[w]=ue*I,lt[_]=Bt*U,lt[f]=J,h.push(lt.x,lt.y,lt.z),lt[w]=0,lt[_]=0,lt[f]=A>0?1:-1,d.push(lt.x,lt.y,lt.z),p.push(zt/m),p.push(1-gt/T),Q+=1}}for(let gt=0;gt<T;gt++)for(let Bt=0;Bt<m;Bt++){let zt=g+Bt+et*gt,ue=g+Bt+et*(gt+1),ut=g+(Bt+1)+et*(gt+1),Ft=g+(Bt+1)+et*gt;c.push(zt,ue,Ft),c.push(ue,ut,Ft),mt+=6}o.addGroup(v,mt,k),v+=mt,g+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qs=class i extends Gn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],g=[],v=[],y=0,w=[],_=n/2,f=0;I(),a===!1&&(t>0&&U(!0),e>0&&U(!1)),this.setIndex(d),this.setAttribute("position",new hn(p,3)),this.setAttribute("normal",new hn(g,3)),this.setAttribute("uv",new hn(v,2));function I(){let P=new j,D=new j,A=0,m=(e-t)/n;for(let T=0;T<=r;T++){let k=[],N=T/r,H=N*(e-t)+t;for(let q=0;q<=s;q++){let z=q/s,J=z*c+o,et=Math.sin(J),ht=Math.cos(J);D.x=H*et,D.y=-N*n+_,D.z=H*ht,p.push(D.x,D.y,D.z),P.set(et,m,ht).normalize(),g.push(P.x,P.y,P.z),v.push(z,1-N),k.push(y++)}w.push(k)}for(let T=0;T<s;T++)for(let k=0;k<r;k++){let N=w[k][T],H=w[k+1][T],q=w[k+1][T+1],z=w[k][T+1];(t>0||k!==0)&&(d.push(N,H,z),A+=3),(e>0||k!==r-1)&&(d.push(H,q,z),A+=3)}h.addGroup(f,A,0),f+=A}function U(P){let D=y,A=new me,m=new j,T=0,k=P===!0?t:e,N=P===!0?1:-1;for(let q=1;q<=s;q++)p.push(0,_*N,0),g.push(0,N,0),v.push(.5,.5),y++;let H=y;for(let q=0;q<=s;q++){let J=q/s*c+o,et=Math.cos(J),ht=Math.sin(J);m.x=k*ht,m.y=_*N,m.z=k*et,p.push(m.x,m.y,m.z),g.push(0,N,0),A.x=et*.5+.5,A.y=ht*.5*N+.5,v.push(A.x,A.y),y++}for(let q=0;q<s;q++){let z=D+q,J=H+q;P===!0?d.push(J,J+1,z):d.push(J+1,J,z),T+=3}h.addGroup(f,T,P===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var xi=class i extends Gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,d=c+1,p=t/o,g=e/c,v=[],y=[],w=[],_=[];for(let f=0;f<d;f++){let I=f*g-a;for(let U=0;U<h;U++){let P=U*p-r;y.push(P,-I,0),w.push(0,0,1),_.push(U/o),_.push(1-f/c)}}for(let f=0;f<c;f++)for(let I=0;I<o;I++){let U=I+h*f,P=I+h*(f+1),D=I+1+h*(f+1),A=I+1+h*f;v.push(U,P,A),v.push(P,D,A)}this.setIndex(v),this.setAttribute("position",new hn(y,3)),this.setAttribute("normal",new hn(w,3)),this.setAttribute("uv",new hn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var js=class extends gi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new xe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Rc(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Rc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function rn(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Rc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ku(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var vh={clone:ts,merge:rn},Vu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vu,this.fragmentShader=Gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new re().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},xa=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tr=class extends gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xo,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var va=class extends gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ya=class extends gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ps(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ma=class extends Ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ol,endingEnd:ol}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ll:r=t,o=2*e-n;break;case cl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ll:a=t,c=2*n-e;break;case cl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=this._offsetPrev,p=this._offsetNext,g=this._weightPrev,v=this._weightNext,y=(n-e)/(s-e),w=y*y,_=w*y,f=-g*_+2*g*w-g*y,I=(1+g)*_+(-1.5-2*g)*w+(-.5+g)*y+1,U=(-1-v)*_+(1.5+v)*w+.5*y,P=v*_-v*w;for(let D=0;D!==o;++D)r[D]=f*a[d+D]+I*a[h+D]+U*a[c+D]+P*a[p+D];return r}},Sa=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=(n-e)/(s-e),p=1-d;for(let g=0;g!==o;++g)r[g]=a[h+g]*p+a[c+g]*d;return r}},ba=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wa=class extends Ni{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let y=(n-e)/(s-e),w=1-y;for(let _=0;_!==o;++_)r[_]=a[h+_]*w+a[c+_]*y;return r}let g=o*2,v=t-1;for(let y=0;y!==o;++y){let w=a[h+y],_=a[c+y],f=v*g+y*2,I=p[f],U=p[f+1],P=t*g+y*2,D=d[P],A=d[P+1],m=Wu(n,e,I,D,s);r[y]=yh(m,w,U,A,_)}return r}};function yh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Hu(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Hu(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Rn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ps(e,this.TimeBufferType),this.values=ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ps(t.times,Array),values:ps(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Jr(t.settings)&&(n.settings={inTangents:ps(t.settings.inTangents,Array),outTangents:ps(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case ha:e=this.InterpolantFactoryMethodLinear;break;case jr:e=this.InterpolantFactoryMethodSmooth;break;case al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return jr;case this.InterpolantFactoryMethodBezier:return al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Jr(this.settings)&&(Cc(this.settings.inTangents,t),Cc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Jr(this.settings)&&(Ic(this.settings.inTangents,t),Ic(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ie("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){ie("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&_u(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){ie("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],d=t[o+1];if(h!==d&&(o!==1||h!==t[0]))if(s)c=!0;else{let p=o*n,g=p-n,v=p+n;for(let y=0;y!==n;++y){let w=e[p+y];if(w!==e[g+y]||w!==e[v+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let p=o*n,g=a*n;for(let v=0;v!==n;++v)e[g+v]=e[p+v]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ic(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ha;var Ui=class extends Rn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=ks;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="color";var Aa=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Aa.prototype.ValueTypeName="number";var Ea=class extends Ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let d=h+o;h!==d;h+=4)An.slerpFlat(r,0,a,h-o,a,h,c);return r}},er=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}};er.prototype.ValueTypeName="quaternion";er.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Rn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=ks;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ra=class extends Rn{constructor(t,e,n,s){super(t,e,n,s)}};Ra.prototype.ValueTypeName="vector";var ea={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Pc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Pc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Pc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ca=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,p){return h.push(d,p),this},this.removeHandler=function(d){let p=h.indexOf(d);return p!==-1&&h.splice(p,2),this},this.getHandler=function(d){for(let p=0,g=h.length;p<g;p+=2){let v=h[p],y=h[p+1];if(v.global&&(v.lastIndex=0),v.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mh=new Ca,Es=class{constructor(t){this.manager=t!==void 0?t:Mh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=new WeakMap,Ia=class extends Es{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ea.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let p=ms.get(a);p===void 0&&(p=[],ms.set(a,p)),p.push({onLoad:e,onError:s})}return a}let o=Ss("img");function c(){d(),e&&e(this);let p=ms.get(this)||[];for(let g=0;g<p.length;g++){let v=p[g];v.onLoad&&v.onLoad(this)}ms.delete(this),r.manager.itemEnd(t)}function h(p){d(),s&&s(p),ea.remove(`image:${t}`);let g=ms.get(this)||[];for(let v=0;v<g.length;v++){let y=g[v];y.onError&&y.onError(p)}ms.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ea.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var nr=class extends Es{constructor(t){super(t)}load(t,e,n,s){let r=new fn,a=new Ia(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ir=class extends Sn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sr=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rl=new ke,Lc=new j,Dc=new j,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lc),Dc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Ms||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$r=new j,Kr=new An,$n=new j,rr=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($r,Kr,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Kr,$n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose($r,Kr,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($r,Kr,$n.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new j,Nc=new me,Uc=new me,cn=class extends rr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ua*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,Nc,Uc),e.subVectors(Uc,Nc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ar=class extends rr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hl=class extends Pa{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new hl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var gs=-90,_s=1,Rs=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(gs,_s,t,e);s.layers=this.layers,this.add(s);let r=new cn(gs,_s,t,e);r.layers=this.layers,this.add(r);let a=new cn(gs,_s,t,e);a.layers=this.layers,this.add(a);let o=new cn(gs,_s,t,e);o.layers=this.layers,this.add(o);let c=new cn(gs,_s,t,e);c.layers=this.layers,this.add(c);let h=new cn(gs,_s,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,d]=this.children,p=t.getRenderTarget(),g=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,g,v),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},La=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gl="\\[\\]\\.:\\/",Xu=new RegExp("["+Gl+"]","g"),Hl="[^"+Gl+"]",qu="[^"+Gl.replace("\\.","")+"]",Yu=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Zu=/(WCOD+)?/.source.replace("WCOD",qu),Ju=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),$u=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Ku=new RegExp("^"+Yu+Zu+Ju+$u+"$"),Qu=["material","materials","bones","map"],Qr=["__proto__","constructor","prototype"],ul=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xu,"")}static parseTrackName(t){let e=Ku.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qr.includes(n)||Qr.includes(e.objectIndex)||Qr.includes(s)||Qr.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=ul;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eg=new Float32Array(1);var fl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Wl(i,t,e,n){let s=ju(n);switch(e){case Ll:return i*t;case Nl:return i*t/s.components*s.byteLength;case Ba:return i*t/s.components*s.byteLength;case zi:return i*t*2/s.components*s.byteLength;case za:return i*t*2/s.components*s.byteLength;case Dl:return i*t*3/s.components*s.byteLength;case Xn:return i*t*4/s.components*s.byteLength;case ka:return i*t*4/s.components*s.byteLength;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Wa:return Math.max(i,16)*Math.max(t,8)/4;case Va:case Ha:return Math.max(i,8)*Math.max(t,8)/2;case Xa:case qa:case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ya:case gr:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uo:case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _r:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ju(i){switch(i){case bn:case Rl:return{byteLength:1,components:1};case Ps:case Cl:case Wn:return{byteLength:2,components:1};case Fa:case Oa:return{byteLength:2,components:4};case Hn:case Ua:case Nn:return{byteLength:4,components:1};case Il:case Pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ef(i){let t=new WeakMap;function e(c,h){let d=c.array,p=c.usage,g=d.byteLength,v=i.createBuffer();i.bindBuffer(h,v),i.bufferData(h,d,p),c.onUploadCallback();let y;if(d instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)y=i.HALF_FLOAT;else if(d instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=i.SHORT;else if(d instanceof Uint32Array)y=i.UNSIGNED_INT;else if(d instanceof Int32Array)y=i.INT;else if(d instanceof Int8Array)y=i.BYTE;else if(d instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:g}}function n(c,h,d){let p=h.array,g=h.updateRanges;if(i.bindBuffer(d,c),g.length===0)i.bufferSubData(d,0,p);else{g.sort(s);let v=0;for(let y=1;y<g.length;y++){let w=g[v],_=g[y];_.start<=w.start+w.count+1?w.count=Math.max(w.count,_.start+_.count-w.start):(++v,g[v]=_)}g.length=v+1;for(let y=0,w=g.length;y<w;y++){let _=g[y];i.bufferSubData(d,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(c,h){return c.start-h.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=t.get(c);h&&(i.deleteBuffer(h.buffer),t.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=t.get(c);(!p||p.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=t.get(c);if(d===void 0)t.set(c,e(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,h),d.version=c.version}}return{get:r,remove:a,update:o}}var nf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sf=`#ifdef USE_ALPHAHASH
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
#endif`,rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,of=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cf=`#ifdef USE_AOMAP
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
#endif`,hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uf=`#ifdef USE_BATCHING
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
#endif`,ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,df=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gf=`#ifdef USE_IRIDESCENCE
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
#endif`,_f=`#ifdef USE_BUMPMAP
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
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Af=`#define PI 3.141592653589793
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
} // validated`,Ef=`vec3 transformedNormal = objectNormal;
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
#endif`,Rf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,If=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Df=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zf=`#ifdef USE_ANISOTROPY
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
#endif`,Jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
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
#endif`,td=`uniform sampler2D dfgLUT;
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
}`,ed=`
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
#endif`,nd=`#if defined( RE_IndirectDiffuse )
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
#endif`,id=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sd=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ad=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,od=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fd=`#if defined( USE_POINTS_UV )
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
#endif`,dd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,md=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gd=`#if defined( USE_MORPHCOLORS )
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
#endif`,_d=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`#ifdef USE_MORPHTARGETS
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
#endif`,vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Md=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Td=`#ifdef USE_NORMALMAP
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
#endif`,Ad=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ed=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Id=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ld=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ud=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vd=`float getShadowMask() {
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
}`,Gd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hd=`#ifdef USE_SKINNING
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
#endif`,Wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xd=`#ifdef USE_SKINNING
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
#endif`,qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$d=`#ifdef USE_TRANSMISSION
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
#endif`,Kd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform float backgroundBlurriness;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,hp=`#define DISTANCE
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
}`,up=`#define DISTANCE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,_p=`uniform vec3 diffuse;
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
}`,xp=`#define LAMBERT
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
}`,vp=`#define LAMBERT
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
}`,yp=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,bp=`#define NORMAL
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
}`,wp=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define STANDARD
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
}`,Ep=`#define STANDARD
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
}`,Rp=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,Up=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:nf,alphahash_pars_fragment:sf,alphamap_fragment:rf,alphamap_pars_fragment:af,alphatest_fragment:of,alphatest_pars_fragment:lf,aomap_fragment:cf,aomap_pars_fragment:hf,batching_pars_vertex:uf,batching_vertex:ff,begin_vertex:df,beginnormal_vertex:pf,bsdfs:mf,iridescence_fragment:gf,bumpmap_pars_fragment:_f,clipping_planes_fragment:xf,clipping_planes_pars_fragment:vf,clipping_planes_pars_vertex:yf,clipping_planes_vertex:Mf,color_fragment:Sf,color_pars_fragment:bf,color_pars_vertex:wf,color_vertex:Tf,common:Af,defaultnormal_vertex:Ef,displacementmap_pars_vertex:Rf,displacementmap_vertex:Cf,emissivemap_fragment:If,emissivemap_pars_fragment:Pf,colorspace_fragment:Lf,colorspace_pars_fragment:Df,envmap_fragment:Nf,envmap_common_pars_fragment:Uf,envmap_pars_fragment:Ff,envmap_pars_vertex:Of,envmap_physical_pars_fragment:Zf,envmap_vertex:Bf,fog_vertex:zf,fog_pars_vertex:kf,fog_fragment:Vf,fog_pars_fragment:Gf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Wf,lights_lambert_fragment:Xf,lights_lambert_pars_fragment:qf,lights_pars_begin:Yf,lights_toon_fragment:Jf,lights_toon_pars_fragment:$f,lights_phong_fragment:Kf,lights_phong_pars_fragment:Qf,lights_physical_fragment:jf,lights_physical_pars_fragment:td,lights_fragment_begin:ed,lights_fragment_maps:nd,lights_fragment_end:id,lightprobes_pars_fragment:sd,logdepthbuf_fragment:rd,logdepthbuf_pars_fragment:ad,logdepthbuf_pars_vertex:od,logdepthbuf_vertex:ld,map_fragment:cd,map_pars_fragment:hd,map_particle_fragment:ud,map_particle_pars_fragment:fd,metalnessmap_fragment:dd,metalnessmap_pars_fragment:pd,morphinstance_vertex:md,morphcolor_vertex:gd,morphnormal_vertex:_d,morphtarget_pars_vertex:xd,morphtarget_vertex:vd,normal_fragment_begin:yd,normal_fragment_maps:Md,normal_pars_fragment:Sd,normal_pars_vertex:bd,normal_vertex:wd,normalmap_pars_fragment:Td,clearcoat_normal_fragment_begin:Ad,clearcoat_normal_fragment_maps:Ed,clearcoat_pars_fragment:Rd,iridescence_pars_fragment:Cd,opaque_fragment:Id,packing:Pd,premultiplied_alpha_fragment:Ld,project_vertex:Dd,dithering_fragment:Nd,dithering_pars_fragment:Ud,roughnessmap_fragment:Fd,roughnessmap_pars_fragment:Od,shadowmap_pars_fragment:Bd,shadowmap_pars_vertex:zd,shadowmap_vertex:kd,shadowmask_pars_fragment:Vd,skinbase_vertex:Gd,skinning_pars_vertex:Hd,skinning_vertex:Wd,skinnormal_vertex:Xd,specularmap_fragment:qd,specularmap_pars_fragment:Yd,tonemapping_fragment:Zd,tonemapping_pars_fragment:Jd,transmission_fragment:$d,transmission_pars_fragment:Kd,uv_pars_fragment:Qd,uv_pars_vertex:jd,uv_vertex:tp,worldpos_vertex:ep,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distance_vert:hp,distance_frag:up,equirect_vert:fp,equirect_frag:dp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:_p,meshlambert_vert:xp,meshlambert_frag:vp,meshmatcap_vert:yp,meshmatcap_frag:Mp,meshnormal_vert:Sp,meshnormal_frag:bp,meshphong_vert:wp,meshphong_frag:Tp,meshphysical_vert:Ap,meshphysical_frag:Ep,meshtoon_vert:Rp,meshtoon_frag:Cp,points_vert:Ip,points_frag:Pp,shadow_vert:Lp,shadow_frag:Dp,sprite_vert:Np,sprite_frag:Up},Mr=class extends En{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:$i});r.uniforms.tEquirect.value=e;let a=new dn(s,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=un),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new dn(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vi||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wo(i,t,e){return new Mr(i,{minFilter:Qi,generateMipmaps:t,type:Wn,colorSpace:Vs,depthBuffer:e})}function Ds(i,t,e){return new ni({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:pn,blending:$i,depthTest:!1,depthWrite:!1})}function Sh(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bh(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fp=256,wh=256,Op=512,Yl=class{constructor(t){this._cubeMapGenerator=new bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yo(6/r),16),Fp),o=Math.min(2*a,wh),c=2/o,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-c*c/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wo(a,!1,!1),n.texture.minFilter=un);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bp());let g=this._blurMaterial.uniforms;return g.envMap.value=p.texture,g.falloff.value=-.5/(d*d),g.level.value=Math.log2(p.width/o),g.sourceSize.value=o,g.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vi||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yo(s),wh),Op);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bp(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ai={basic:{uniforms:rn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:rn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:rn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:rn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:rn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new xe(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:rn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:rn([Ot.points,Ot.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:rn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:rn([Ot.common,Ot.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:rn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:rn([Ot.sprite,Ot.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:rn([Ot.common,Ot.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:rn([Ot.lights,Ot.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ai.physical={uniforms:rn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Mo={r:0,b:0,g:0},zp=new ke,Wh=new re;Wh.set(-1,0,0,0,1,0,0,0,1);function kp(i,t,e,n,s,r){let a=new xe(0),o=s===!0?0:1,c,h,d=null,p=0,g=null,v=new WeakMap,y=null;function w(D){let A=D.isScene===!0?D.background:null;if(A&&A.isTexture){let m=A.mapping;(m===vi||m===Bi||m===hr||m===ur)&&D.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=_(D):A=t.get(A)}return A}function _(D){let A=D.background,m=v.get(D);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},v.set(D,m));let T=D.backgroundBlurriness;if(m.texture!==A||m.version!==A.pmremVersion||m.blurriness!==T){let k=A.image;if(!(k&&(A.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;y===null&&(y=new Yl(i)),m.renderTarget=y.fromTexture(A,T,m.renderTarget),m.texture!==A&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),A.addEventListener("dispose",m.onTextureDispose),m.texture=A),m.version=A.pmremVersion,m.blurriness=T}return m.renderTarget.texture}function f(D){let A=!1,m=w(D);m===null?U(a,o):m&&m.isColor&&(U(m,1),A=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(D,A){let m=w(A);m&&m.isCubeTexture?(h===void 0&&(h=new dn(new Di(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:ts(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,k,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zp.makeRotationFromEuler(A.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Wh),h.material.toneMapped=Me.getTransfer(m.colorSpace)!==Ce,(d!==m||p!==m.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,d=m,p=m.version,g=i.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new dn(new xi(2,2),new ni({name:"BackgroundMaterial",uniforms:ts(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=Me.getTransfer(m.colorSpace)!==Ce,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||p!==m.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,d=m,p=m.version,g=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null))}function U(D,A){D.getRGB(Mo,Vl(i)),e.buffers.color.setClear(Mo.r,Mo.g,Mo.b,A,r)}function P(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(D,A=1){a.set(D),o=A,U(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,U(a,o)},render:f,addToRenderList:I,dispose:P}}function Vp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function o(H,q,z,J,et){let ht=!1,Q=p(H,J,z,q);r!==Q&&(r=Q,h(r.object)),ht=v(H,J,z,et),ht&&y(H,J,z,et),et!==null&&t.update(et,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,P(H,q,z,J),et!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function c(){return i.createVertexArray()}function h(H){return i.bindVertexArray(H)}function d(H){return i.deleteVertexArray(H)}function p(H,q,z,J){let et=J.wireframe===!0,ht=n[q.id];ht===void 0&&(ht={},n[q.id]=ht);let Q=H.isInstancedMesh===!0?H.id:0,mt=ht[Q];mt===void 0&&(mt={},ht[Q]=mt);let lt=mt[z.id];lt===void 0&&(lt={},mt[z.id]=lt);let gt=lt[et];return gt===void 0&&(gt=g(c()),lt[et]=gt),gt}function g(H){let q=[],z=[],J=[];for(let et=0;et<e;et++)q[et]=0,z[et]=0,J[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:z,attributeDivisors:J,object:H,attributes:{},index:null}}function v(H,q,z,J){let et=r.attributes,ht=q.attributes,Q=0,mt=z.getAttributes();for(let lt in mt)if(mt[lt].location>=0){let Bt=et[lt],zt=ht[lt];if(zt===void 0&&(lt==="instanceMatrix"&&H.instanceMatrix&&(zt=H.instanceMatrix),lt==="instanceColor"&&H.instanceColor&&(zt=H.instanceColor)),Bt===void 0||Bt.attribute!==zt||zt&&Bt.data!==zt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==J}function y(H,q,z,J){let et={},ht=q.attributes,Q=0,mt=z.getAttributes();for(let lt in mt)if(mt[lt].location>=0){let Bt=ht[lt];Bt===void 0&&(lt==="instanceMatrix"&&H.instanceMatrix&&(Bt=H.instanceMatrix),lt==="instanceColor"&&H.instanceColor&&(Bt=H.instanceColor));let zt={};zt.attribute=Bt,Bt&&Bt.data&&(zt.data=Bt.data),et[lt]=zt,Q++}r.attributes=et,r.attributesNum=Q,r.index=J}function w(){let H=r.newAttributes;for(let q=0,z=H.length;q<z;q++)H[q]=0}function _(H){f(H,0)}function f(H,q){let z=r.newAttributes,J=r.enabledAttributes,et=r.attributeDivisors;z[H]=1,J[H]===0&&(i.enableVertexAttribArray(H),J[H]=1),et[H]!==q&&(i.vertexAttribDivisor(H,q),et[H]=q)}function I(){let H=r.newAttributes,q=r.enabledAttributes;for(let z=0,J=q.length;z<J;z++)q[z]!==H[z]&&(i.disableVertexAttribArray(z),q[z]=0)}function U(H,q,z,J,et,ht,Q){Q===!0?i.vertexAttribIPointer(H,q,z,et,ht):i.vertexAttribPointer(H,q,z,J,et,ht)}function P(H,q,z,J){w();let et=J.attributes,ht=z.getAttributes(),Q=q.defaultAttributeValues;for(let mt in ht){let lt=ht[mt];if(lt.location>=0){let gt=et[mt];if(gt===void 0&&(mt==="instanceMatrix"&&H.instanceMatrix&&(gt=H.instanceMatrix),mt==="instanceColor"&&H.instanceColor&&(gt=H.instanceColor)),gt!==void 0){let Bt=gt.normalized,zt=gt.itemSize,ue=t.get(gt);if(ue===void 0)continue;let ut=ue.buffer,Ft=ue.type,Wt=ue.bytesPerElement,Vt=Ft===i.INT||Ft===i.UNSIGNED_INT||gt.gpuType===Ua;if(gt.isInterleavedBufferAttribute){let Nt=gt.data,ae=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,ye=gt.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let Jt=0;Jt<lt.locationSize;Jt++)f(lt.location+Jt,Nt.meshPerAttribute);H.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let Jt=0;Jt<lt.locationSize;Jt++)_(lt.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Jt=0;Jt<lt.locationSize;Jt++)U(lt.location+Jt,zt/lt.locationSize,Ft,Bt,ae*Wt,(ye+zt/lt.locationSize*Jt)*Wt,Vt)}else{if(gt.isInstancedBufferAttribute){for(let Nt=0;Nt<lt.locationSize;Nt++)f(lt.location+Nt,gt.meshPerAttribute);H.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Nt=0;Nt<lt.locationSize;Nt++)_(lt.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Nt=0;Nt<lt.locationSize;Nt++)U(lt.location+Nt,zt/lt.locationSize,Ft,Bt,zt*Wt,zt/lt.locationSize*Nt*Wt,Vt)}}else if(Q!==void 0){let Bt=Q[mt];if(Bt!==void 0)switch(Bt.length){case 2:i.vertexAttrib2fv(lt.location,Bt);break;case 3:i.vertexAttrib3fv(lt.location,Bt);break;case 4:i.vertexAttrib4fv(lt.location,Bt);break;default:i.vertexAttrib1fv(lt.location,Bt)}}}}I()}function D(){k();for(let H in n){let q=n[H];for(let z in q){let J=q[z];for(let et in J){let ht=J[et];for(let Q in ht)d(ht[Q].object),delete ht[Q];delete J[et]}}delete n[H]}}function A(H){if(n[H.id]===void 0)return;let q=n[H.id];for(let z in q){let J=q[z];for(let et in J){let ht=J[et];for(let Q in ht)d(ht[Q].object),delete ht[Q];delete J[et]}}delete n[H.id]}function m(H){for(let q in n){let z=n[q];for(let J in z){let et=z[J];if(et[H.id]===void 0)continue;let ht=et[H.id];for(let Q in ht)d(ht[Q].object),delete ht[Q];delete et[H.id]}}}function T(H){for(let q in n){let z=n[q],J=H.isInstancedMesh===!0?H.id:0,et=z[J];if(et!==void 0){for(let ht in et){let Q=et[ht];for(let mt in Q)d(Q[mt].object),delete Q[mt];delete et[ht]}delete z[J],Object.keys(z).length===0&&delete n[q]}}}function k(){N(),a=!0,r!==s&&(r=s,h(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:N,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:m,initAttributes:w,enableAttribute:_,disableUnusedAttributes:I}}function Gp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Hp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Xn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let T=m===Wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==bn&&m!==Nn&&!T&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=c(h);d!==h&&(se("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:p,maxTextures:v,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:I,maxVaryings:U,maxFragmentUniforms:P,maxSamples:D,samples:A}}function Wp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Vn,o=new re,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,g){let v=p.length!==0||g||n!==0||s;return s=g,n=p.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,g){e=d(p,g,0)},this.setState=function(p,g,v){let y=p.clippingPlanes,w=p.clipIntersection,_=p.clipShadows,f=i.get(p);if(!s||y===null||y.length===0||r&&!_)r?d(null):h();else{let I=r?0:n,U=I*4,P=f.clippingState||null;c.value=P,P=d(y,g,U,v);for(let D=0;D!==U;++D)P[D]=e[D];f.clippingState=P,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,g,v,y){let w=p!==null?p.length:0,_=null;if(w!==0){if(_=c.value,y!==!0||_===null){let f=v+w*4,I=g.matrixWorldInverse;o.getNormalMatrix(I),(_===null||_.length<f)&&(_=new Float32Array(f));for(let U=0,P=v;U!==w;++U,P+=4)a.copy(p[U]).applyMatrix4(I,o),a.normal.toArray(_,P),_[P+3]=a.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,_}}var Th=256,Xp=3,qp=20,Xh=256,qh=16,Yp=3,Zp=new j,Jp=new xe,To=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zp}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,g=c.autoClearColor,v=c.autoClearDepth,y=c.autoClearStencil,w=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,w===null&&(t.background=c.getClearColor(Jp));let _=new Rs(n,s,d);return _.position.copy(o),_.update(c,t),c.autoClear=p,c.autoClearColor=g,c.autoClearDepth=v,c.autoClearStencil=y,t.background=w,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Th,yo(t))}_fromTexture(t,e){t.mapping===vi||t.mapping===Bi?this._setSize(t.image.length===0?Th:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=wo(t,!1,!1),n=Math.log2(t)-Xp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$p(),this._integrationMaterial=Kp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yp)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Xh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function $p(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xh}u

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
	`)}function Kp(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qh}},`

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
	`)}function Qp(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qp}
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
	`)}function jp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,v=!1){return g==null?null:v?a(g):r(g)}function r(g){if(g&&g.isTexture){let v=g.mapping;if(v===hr||v===ur)if(t.has(g)){let y=t.get(g).texture;return o(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let w=new Mr(y.height);return w.fromEquirectangularTexture(i,g),t.set(g,w),g.addEventListener("dispose",h),o(w.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let v=g.mapping,y=v===hr||v===ur,w=v===vi||v===Bi;if(y||w){let _=e.get(g),f=_!==void 0?_.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==f)return n===null&&(n=new To(i)),_=y?n.fromEquirectangular(g,_):n.fromCubemap(g,_),_.texture.pmremVersion=g.pmremVersion,e.set(g,_),_.texture;if(_!==void 0)return _.texture;{let I=g.image;return y&&I&&I.height>0||w&&I&&c(I)?(n===null&&(n=new To(i)),_=y?n.fromEquirectangular(g):n.fromCubemap(g),_.texture.pmremVersion=g.pmremVersion,e.set(g,_),g.addEventListener("dispose",d),_.texture):null}}}return g}function o(g,v){return v===hr?g.mapping=vi:v===ur&&(g.mapping=Bi),g}function c(g){let v=0,y=6;for(let w=0;w<y;w++)g[w]!==void 0&&v++;return v===y}function h(g){let v=g.target;v.removeEventListener("dispose",h);let y=t.get(v);y!==void 0&&(t.delete(v),y.dispose())}function d(g){let v=g.target;v.removeEventListener("dispose",d);let y=e.get(v);y!==void 0&&(e.delete(v),y.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function tm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function em(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){c(y.target)}function c(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let w=r.get(y);w&&(t.remove(w),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function h(y,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function d(y){let w=y.attributes;for(let _ in w)t.update(w[_],i.ARRAY_BUFFER)}function p(y){let w=y.index,_=y.attributes.position,f=0;if(_===void 0)return;let I=w!==null?w.count:_.count-1,U=_.count>=65535?Zs:Ys,P=new U(Math.ceil(I/3)*6,1),D=P.array;if(w!==null){let m=w.array;f=w.version;for(let T=0,k=0;T<I;T+=3){let N=m[T+0],H=m[T+1],q=m[T+2];D[k++]=N,D[k++]=H,D[k++]=H,D[k++]=q,D[k++]=q,D[k++]=N}}else{f=_.version;for(let m=0,T=0;m<I;m+=3){let k=m+0,N=m+1,H=m+2;D[T++]=k,D[T++]=N,D[T++]=N,D[T++]=H,D[T++]=H,D[T++]=k}}P.version=f;let A=r.get(y);A&&t.remove(A),r.set(y,P)}function g(y){let w=r.get(y);if(w){let _=y.index;_!==null&&w.version<_.version&&p(y)}else p(y);return r.get(y)}function v(){for(let y in s){let w=s[y].deref();w!==void 0&&c(w)}}return{get:h,update:d,getWireframeAttribute:g,dispose:v}}function nm(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,g){i.drawElements(n,g,r,p*a),e.update(g,n,1)}function h(p,g,v){v!==0&&(i.drawElementsInstanced(n,g,r,p*a,v),e.update(g,n,v))}function d(p,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,p,0,v);let w=0;for(let _=0;_<v;_++)w+=g[_];e.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function im(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sm(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,c){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,g=n.get(o);if(g===void 0||g.count!==p){let k=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",k)};g!==void 0&&g.texture.dispose();let v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],U=0;v===!0&&(U=1),y===!0&&(U=2),w===!0&&(U=3);let P=o.attributes.position.count*U,D=1;P>t.maxTextureSize&&(D=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let A=new Float32Array(P*D*4*p),m=new Hs(A,P,D,p);m.type=Nn,m.needsUpdate=!0;let T=U*4;for(let N=0;N<p;N++){let H=_[N],q=f[N],z=I[N],J=P*D*4*N;for(let et=0;et<H.count;et++){let ht=et*T;v===!0&&(s.fromBufferAttribute(H,et),A[J+ht+0]=s.x,A[J+ht+1]=s.y,A[J+ht+2]=s.z,A[J+ht+3]=0),y===!0&&(s.fromBufferAttribute(q,et),A[J+ht+4]=s.x,A[J+ht+5]=s.y,A[J+ht+6]=s.z,A[J+ht+7]=0),w===!0&&(s.fromBufferAttribute(z,et),A[J+ht+8]=s.x,A[J+ht+9]=s.y,A[J+ht+10]=s.z,A[J+ht+11]=z.itemSize===4?s.w:1)}}g={count:p,texture:m,size:new me(P,D)},n.set(o,g),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let w=0;w<h.length;w++)v+=h[w];let y=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function rm(i,t,e,n,s){let r=new WeakMap;function a(h){let d=s.render.frame,p=h.geometry,g=t.get(h,p);if(r.get(g)!==d&&(t.update(g),r.set(g,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let v=h.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return g}function o(){r=new WeakMap}function c(h){let d=h.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var am={[yl]:"LINEAR_TONE_MAPPING",[Ml]:"REINHARD_TONE_MAPPING",[Sl]:"CINEON_TONE_MAPPING",[bl]:"ACES_FILMIC_TONE_MAPPING",[cr]:"AGX_TONE_MAPPING",[Tl]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function om(i,t,e,n,s,r){let a=new En(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,d=new Gn;d.setAttribute("position",new hn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new hn([0,2,0,0,2,0],2));let p=new xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new dn(d,p),v=new ar(-1,1,1,-1,0,1),y=null,w=null,_=!1,f,I=null,U=[],P=!1,D=performance.now();this.setSize=function(A,m){a.setSize(A,m),o!==null&&o.setSize(A,m),c!==null&&c.setSize(A,m);for(let T=0;T<U.length;T++){let k=U[T];k.setSize&&k.setSize(A,m)}},this.setEffects=function(A){U=A,P=U.length>0&&U[0].isRenderPass===!0;let m=a.width,T=a.height;U.length>0&&o===null&&(o=new En(m,T,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),c=new En(m,T,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&U.some(N=>N.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&h===null&&(h=new _i(m,T),r===!0&&(h.format=si,h.type=ji)),a.dispose(),a.depthTexture=k?h:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let N=0;N<U.length;N++){let H=U[N];H.setSize&&H.setSize(m,T),k&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(h)}},this.begin=function(A,m){if(_||A.toneMapping===ii&&U.length===0)return!1;if(I=m,m!==null){let T=m.width,k=m.height;(a.width!==T||a.height!==k)&&this.setSize(T,k)}return P===!1&&A.setRenderTarget(a),f=A.toneMapping,A.toneMapping=ii,!0},this.hasRenderPass=function(){return P},this.end=function(A){A.toneMapping=f,_=!0;let m=performance.now(),T=(m-D)/1e3;D=m;let k=a,N=o;for(let H=0;H<U.length;H++){let q=U[H];q.enabled!==!1&&(q.render(A,N,k,T),q.needsSwap!==!1&&(k=N,N=N===o?c:o))}if(y!==A.outputColorSpace||w!==A.toneMapping){y=A.outputColorSpace,w=A.toneMapping,p.defines={},Me.getTransfer(y)===Ce&&(p.defines.SRGB_TRANSFER="");let H=am[w];H&&(p.defines[H]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=k.texture,A.setRenderTarget(I),A.render(g,v),I=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),d.dispose(),p.dispose()}}var Yh=new fn,Zh=new _i(1,1),Jh=new $s(1),$h=new Hs,Kh=new pa,Qh=new Js,Ah=[],Eh=[],Rh=new Float32Array(16),Ch=new Float32Array(9),Ih=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function $e(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eo(i,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),$e(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),$e(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),$e(e,t)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Ih.set(n),i.uniformMatrix2fv(this.addr,!1,Ih),$e(e,n)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Ch.set(n),i.uniformMatrix3fv(this.addr,!1,Ch),$e(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,n))return;Rh.set(n),i.uniformMatrix4fv(this.addr,!1,Rh),$e(e,n)}}function mm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),$e(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),$e(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),$e(e,t)}}function vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),$e(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),$e(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),$e(e,t)}}function Ro(i){return i.version===0&&(i.compareFunction=Ol,i.needsUpdate=!0),i}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ro(Zh):r=Yh,e.setTexture2D(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kh,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ro(Jh):r=Qh,e.setTextureCube(t||r,s)}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$h,s)}function Em(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return vm;case 36294:return ym;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Am}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function Im(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function Pm(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Um(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function zm(i,t){i.uniform1uiv(this.addr,t)}function km(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Gm(i,t){i.uniform4uiv(this.addr,t)}function Hm(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ro(Zh):a=Yh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Wm(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kh,r[a])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ro(Jh):a=Qh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function qm(i,t,e){let n=this.cache,s=t.length,r=Eo(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),$e(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$h,r[a])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return zm;case 36294:return km;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var Zl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Em(e.type)}},Jl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Xl=/(\w+)(\])?(\[|\.)?/g;function Ph(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){let n=i.name,s=n.length;for(Xl.lastIndex=0;;){let r=Xl.exec(n),a=Xl.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Ph(e,h===void 0?new Zl(o,i,t):new Jl(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new $l(o),Ph(e,p)),e=p}}}var Ls=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Zm(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jm=37297,$m=0;function Km(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dh=new re;function Qm(i){Me._getMatrix(Dh,Me.workingColorSpace,i);let t=`mat3( ${Dh.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Gs:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Km(i.getShaderSource(t),o)}else return r}function jm(i,t){let e=Qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t0={[yl]:"Linear",[Ml]:"Reinhard",[Sl]:"Cineon",[bl]:"ACESFilmic",[cr]:"AgX",[Tl]:"Neutral",[wl]:"Custom"};function e0(i,t){let e=t0[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var So=new j;function n0(){Me.getLuminanceCoefficients(So);let i=So.x.toFixed(4),t=So.y.toFixed(4),e=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function s0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function yr(i){return i!==""}function Uh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Fh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var a0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Kl(i){return i.replace(a0,o0)}function o0(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Kl(e)}var l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oh(i){return i.replace(l0,c0)}function c0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var h0={[lr]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function u0(i){return h0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f0={[Bi]:"ENVMAP_MODE_REFRACTION"};function d0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p0={[vl]:"ENVMAP_BLENDING_MULTIPLY",[nh]:"ENVMAP_BLENDING_MIX",[ih]:"ENVMAP_BLENDING_ADD"};function m0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p0[i.combine]||"ENVMAP_BLENDING_NONE"}function g0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=u0(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=d0(e),p=m0(e),g=i0(e),v=s0(r),y=s.createProgram(),w,_,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(yr).join(`
`),w.length>0&&(w+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(yr).join(`
`),_.length>0&&(_+=`
`)):(w=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),_=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?pe.tonemapping_pars_fragment:"",e.toneMapping!==ii?e0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,jm("linearToOutputTexel",e.outputColorSpace),n0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=Kl(a),a=Uh(a,e),a=Fh(a,e),o=Kl(o),o=Uh(o,e),o=Fh(o,e),a=Oh(a),o=Oh(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,w=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,_=["#define varying in",e.glslVersion===Bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let I=f+w+a,U=f+_+o,P=Lh(s,s.VERTEX_SHADER,I),D=Lh(s,s.FRAGMENT_SHADER,U);s.attachShader(y,P),s.attachShader(y,D),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(N){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y)||"",q=s.getShaderInfoLog(P)||"",z=s.getShaderInfoLog(D)||"",J=H.trim(),et=q.trim(),ht=z.trim(),Q=!0,mt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,P,D);else{let lt=Nh(s,P,"vertex"),gt=Nh(s,D,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+J+`
`+lt+`
`+gt)}else J!==""?se("WebGLProgram: Program Info Log:",J):(et===""||ht==="")&&(mt=!1);mt&&(N.diagnostics={runnable:Q,programLog:J,vertexShader:{log:et,prefix:w},fragmentShader:{log:ht,prefix:_}})}s.deleteShader(P),s.deleteShader(D),m=new Ls(s,y),T=r0(s,y)}let m;this.getUniforms=function(){return m===void 0&&A(this),m};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(y,Jm)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=P,this.fragmentShader=D,this}var _0=0,Ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jl(t),e.set(t,n)),n}},jl=class{constructor(t){this.id=_0++,this.code=t,this.usedTimes=0}};function x0(i){return i===zi||i===gr||i===_r}function v0(i,t,e,n,s,r){let a=new Ws,o=new Ql,c=new Set,h=[],d=new Map,p=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return c.add(m),m===0?"uv":`uv${m}`}function y(m,T,k,N,H,q){let z=N.fog,J=H.geometry,et=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?N.environment:null,ht=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Q=t.get(m.envMap||et,ht),mt=g[m.type],lt=n.precision;m.precision!==null&&(lt=n.getMaxPrecision(m.precision),lt!==m.precision&&se("WebGLProgram.getParameters:",m.precision,"not supported, using",lt,"instead."));let gt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Bt=gt!==void 0?gt.length:0,zt=0;J.morphAttributes.position!==void 0&&(zt=1),J.morphAttributes.normal!==void 0&&(zt=2),J.morphAttributes.color!==void 0&&(zt=3);let ue,ut,Ft,Wt;if(mt){let Ut=ai[mt];ue=Ut.vertexShader,ut=Ut.fragmentShader}else{ue=m.vertexShader,ut=m.fragmentShader;let Ut=o.getVertexShaderStage(m),fe=o.getFragmentShaderStage(m);o.update(m,Ut,fe),Ft=Ut.id,Wt=fe.id}let Vt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),ae=H.isInstancedMesh===!0,ye=H.isBatchedMesh===!0,Jt=!!m.map,be=!!m.matcap,Le=!!Q,ge=Le&&Q.isPMREMTexture===!0,qe=!!m.aoMap,Ie=!!m.lightMap,an=!!m.bumpMap&&m.wireframe===!1,we=!!m.normalMap,_n=!!m.displacementMap,Pe=!!m.emissiveMap,Be=!!m.metalnessMap,He=!!m.roughnessMap,Ye=m.anisotropy>0,G=m.clearcoat>0,Ze=m.diffuseRoughness>0,de=m.dispersion>0,De=m.retroreflectivity>0,Pt=m.iridescence>0,We=m.sheen>0,te=m.transmission>0,ee=Ye&&!!m.anisotropyMap,C=G&&!!m.clearcoatMap,M=G&&!!m.clearcoatNormalMap,Z=G&&!!m.clearcoatRoughnessMap,vt=Ze&&!!m.diffuseRoughnessMap,ft=Pt&&!!m.iridescenceMap,_t=Pt&&!!m.iridescenceThicknessMap,st=We&&!!m.sheenColorMap,ct=We&&!!m.sheenRoughnessMap,at=!!m.specularMap,At=!!m.specularColorMap,Lt=!!m.specularIntensityMap,F=te&&!!m.transmissionMap,it=te&&!!m.thicknessMap,yt=!!m.gradientMap,Et=!!m.alphaMap,It=m.alphaTest>0,Ct=!!m.alphaHash,Qt=!!m.extensions,St=ii;m.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(St=i.toneMapping);let le=ge?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Yt={shaderID:mt,shaderType:m.type,shaderName:m.name,vertexShader:ue,fragmentShader:ut,defines:m.defines,customVertexShaderID:Ft,customFragmentShaderID:Wt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:lt,batching:ye,batchingColor:ye&&H._colorsTexture!==null,instancing:ae,instancingColor:ae&&H.instanceColor!==null,instancingMorph:ae&&H.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Jt,matcap:be,envMap:Le,envMapMode:Le&&Q.mapping,envMapPMREM:ge,envMapMaxLod:ge?le.length-1:null,envMapSize:ge?le[0].width:null,aoMap:qe,lightMap:Ie,bumpMap:an,normalMap:we,displacementMap:_n,emissiveMap:Pe,normalMapObjectSpace:we&&m.normalMapType===ah,normalMapTangentSpace:we&&m.normalMapType===xo,packedNormalMap:we&&m.normalMapType===xo&&x0(m.normalMap.format),metalnessMap:Be,roughnessMap:He,anisotropy:Ye,anisotropyMap:ee,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:Z,diffuseRoughness:Ze,diffuseRoughnessMap:vt,dispersion:de,retroreflection:De,iridescence:Pt,iridescenceMap:ft,iridescenceThicknessMap:_t,sheen:We,sheenColorMap:st,sheenRoughnessMap:ct,specularMap:at,specularColorMap:At,specularIntensityMap:Lt,transmission:te,transmissionMap:F,thicknessMap:it,gradientMap:yt,opaque:m.transparent===!1&&m.blending===Is&&m.alphaToCoverage===!1,alphaMap:Et,alphaTest:It,alphaHash:Ct,combine:m.combine,mapUv:Jt&&v(m.map.channel),aoMapUv:qe&&v(m.aoMap.channel),lightMapUv:Ie&&v(m.lightMap.channel),bumpMapUv:an&&v(m.bumpMap.channel),normalMapUv:we&&v(m.normalMap.channel),displacementMapUv:_n&&v(m.displacementMap.channel),emissiveMapUv:Pe&&v(m.emissiveMap.channel),metalnessMapUv:Be&&v(m.metalnessMap.channel),roughnessMapUv:He&&v(m.roughnessMap.channel),anisotropyMapUv:ee&&v(m.anisotropyMap.channel),clearcoatMapUv:C&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&v(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&v(m.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:st&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ct&&v(m.sheenRoughnessMap.channel),specularMapUv:at&&v(m.specularMap.channel),specularColorMapUv:At&&v(m.specularColorMap.channel),specularIntensityMapUv:Lt&&v(m.specularIntensityMap.channel),transmissionMapUv:F&&v(m.transmissionMap.channel),thicknessMapUv:it&&v(m.thicknessMap.channel),alphaMapUv:Et&&v(m.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(we||Ye),vertexNormals:!!J.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!J.attributes.uv&&(Jt||Et),fog:!!z,useFog:m.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||J.attributes.normal===void 0&&we===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Nt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:Bt,morphTextureStride:zt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:St,decodeVideoTexture:Jt&&m.map.isVideoTexture===!0&&Me.getTransfer(m.map.colorSpace)===Ce,decodeVideoTextureEmissive:Pe&&m.emissiveMap.isVideoTexture===!0&&Me.getTransfer(m.emissiveMap.colorSpace)===Ce,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Dn,flipSided:m.side===pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Qt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&m.extensions.multiDraw===!0||ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Yt.vertexUv1s=c.has(1),Yt.vertexUv2s=c.has(2),Yt.vertexUv3s=c.has(3),c.clear(),Yt}function w(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let k in m.defines)T.push(k),T.push(m.defines[k]);return m.isRawShaderMaterial===!1&&(_(T,m),f(T,m)),T.push(m.customProgramCacheKey),T.join()}function _(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapPMREM),m.push(T.envMapMaxLod),m.push(T.envMapSize),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.diffuseRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.numSunLights),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numSunLightShadows),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbeGrids),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function f(m,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function I(m){let T=g[m.type],k;if(T){let N=ai[T];k=vh.clone(N.uniforms)}else k=m.uniforms;return k}function U(m,T){let k=d.get(T);return k!==void 0?++k.usedTimes:(k=new g0(i,T,m,s),h.push(k),d.set(T,k)),k}function P(m){if(--m.usedTimes===0){let T=h.indexOf(m);h[T]=h[h.length-1],h.pop(),d.delete(m.cacheKey),m.destroy()}}function D(m){o.remove(m)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:w,getUniforms:I,acquireProgram:U,releaseProgram:P,releaseShaderCache:D,programs:h,dispose:A}}function y0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function M0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let v=0;return g.isInstancedMesh&&(v+=2),g.isSkinnedMesh&&(v+=1),v}function o(g,v,y,w,_,f){let I=i[t];return I===void 0?(I={id:g.id,object:g,geometry:v,material:y,materialVariant:a(g),groupOrder:w,renderOrder:g.renderOrder,z:_,group:f},i[t]=I):(I.id=g.id,I.object=g,I.geometry=v,I.material=y,I.materialVariant=a(g),I.groupOrder=w,I.renderOrder=g.renderOrder,I.z=_,I.group=f),t++,I}function c(g,v,y,w,_,f,I){I.reversedDepth===!0&&(_=-_);let U=o(g,v,y,w,_,f);y.transmission>0?n.push(U):y.transparent===!0?s.push(U):e.push(U)}function h(g,v,y,w,_,f){let I=o(g,v,y,w,_,f);y.transmission>0?n.unshift(I):y.transparent===!0?s.unshift(I):e.unshift(I)}function d(g,v){e.length>1&&e.sort(g||M0),n.length>1&&n.sort(v||zh),s.length>1&&s.sort(v||zh)}function p(){for(let g=t,v=i.length;g<v;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:p,sort:d}}function S0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kh,i.set(n,[a])):s>=r.length?(a=new kh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function b0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new xe};break;case"SpotLight":e={position:new j,direction:new j,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function w0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var T0=0;function A0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E0(i){let t=new b0,e=w0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new ke,a=new ke;function o(h){let d=0,p=0,g=0,v=0,y=0,w=0,_=0,f=0,I=0,U=0,P=0,D=0,A=0,m=0,T=0,k=0;h.sort(A0);for(let H=0,q=h.length;H<q;H++){let z=h[H],J=z.color,et=z.intensity,ht=z.distance,Q=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===zi?Q=z.shadow.map.texture:Q=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)d+=J.r*et,p+=J.g*et,g+=J.b*et;else if(z.isSunLight){let mt=t.get(z);if(mt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let lt=z.shadow,gt=e.get(z);gt.shadowIntensity=lt.intensity,gt.shadowBias=lt.bias,gt.shadowNormalBias=lt.normalBias,gt.shadowRadius=lt.radius,gt.shadowMapSize.copy(lt.mapSize).multiply(lt.getFrameExtents()),n.sunShadow[y]=gt,n.sunShadowMap[y]=Q;let Bt=lt.getViewportCount();for(let zt=0;zt<Bt;zt++)n.sunShadowMatrix[w+zt]=lt.getMatrix(zt),n.sunShadowCascade[w+zt]=lt._cascadeData[zt];w+=Bt,y++}n.sun[v]=mt,v++}else if(z.isDirectionalLight){let mt=t.get(z);if(mt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let lt=z.shadow,gt=e.get(z);gt.shadowIntensity=lt.intensity,gt.shadowBias=lt.bias,gt.shadowNormalBias=lt.normalBias,gt.shadowRadius=lt.radius,gt.shadowMapSize=lt.mapSize,n.directionalShadow[_]=gt,n.directionalShadowMap[_]=Q,n.directionalShadowMatrix[_]=z.shadow.matrix,D++}n.directional[_]=mt,_++}else if(z.isSpotLight){let mt=t.get(z);mt.position.setFromMatrixPosition(z.matrixWorld),mt.color.copy(J).multiplyScalar(et),mt.distance=ht,mt.coneCos=Math.cos(z.angle),mt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),mt.decay=z.decay,n.spot[I]=mt;let lt=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,lt.updateMatrices(z),z.castShadow&&k++),n.spotLightMatrix[I]=lt.matrix,z.castShadow){let gt=e.get(z);gt.shadowIntensity=lt.intensity,gt.shadowBias=lt.bias,gt.shadowNormalBias=lt.normalBias,gt.shadowRadius=lt.radius,gt.shadowMapSize=lt.mapSize,n.spotShadow[I]=gt,n.spotShadowMap[I]=Q,m++}I++}else if(z.isRectAreaLight){let mt=t.get(z);mt.color.copy(J).multiplyScalar(et),mt.halfWidth.set(z.width*.5,0,0),mt.halfHeight.set(0,z.height*.5,0),n.rectArea[U]=mt,U++}else if(z.isPointLight){let mt=t.get(z);if(mt.color.copy(z.color).multiplyScalar(z.intensity),mt.distance=z.distance,mt.decay=z.decay,z.castShadow){let lt=z.shadow,gt=e.get(z);gt.shadowIntensity=lt.intensity,gt.shadowBias=lt.bias,gt.shadowNormalBias=lt.normalBias,gt.shadowRadius=lt.radius,gt.shadowMapSize=lt.mapSize,gt.shadowCameraNear=lt.camera.near,gt.shadowCameraFar=lt.camera.far,n.pointShadow[f]=gt,n.pointShadowMap[f]=Q,n.pointShadowMatrix[f]=z.shadow.matrix,A++}n.point[f]=mt,f++}else if(z.isHemisphereLight){let mt=t.get(z);mt.skyColor.copy(z.color).multiplyScalar(et),mt.groundColor.copy(z.groundColor).multiplyScalar(et),n.hemi[P]=mt,P++}}U>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=g;let N=n.hash;(N.sunLength!==v||N.directionalLength!==_||N.pointLength!==f||N.spotLength!==I||N.rectAreaLength!==U||N.hemiLength!==P||N.numSunShadows!==y||N.numDirectionalShadows!==D||N.numPointShadows!==A||N.numSpotShadows!==m||N.numSpotMaps!==T)&&(n.sun.length=v,n.directional.length=_,n.spot.length=I,n.rectArea.length=U,n.point.length=f,n.hemi.length=P,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+T-k,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=k,N.sunLength=v,N.directionalLength=_,N.pointLength=f,N.spotLength=I,N.rectAreaLength=U,N.hemiLength=P,N.numSunShadows=y,N.numDirectionalShadows=D,N.numPointShadows=A,N.numSpotShadows=m,N.numSpotMaps=T,n.version=T0++)}function c(h,d){let p=0,g=0,v=0,y=0,w=0,_=0,f=d.matrixWorldInverse;for(let I=0,U=h.length;I<U;I++){let P=h[I];if(P.isSunLight){let D=n.sun[p];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(f),p++}else if(P.isDirectionalLight){let D=n.directional[g];D.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(f),g++}else if(P.isSpotLight){let D=n.spot[y];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(f),D.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(f),y++}else if(P.isRectAreaLight){let D=n.rectArea[w];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(f),a.identity(),r.copy(P.matrixWorld),r.premultiply(f),a.extractRotation(r),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),w++}else if(P.isPointLight){let D=n.point[v];D.position.setFromMatrixPosition(P.matrixWorld),D.position.applyMatrix4(f),v++}else if(P.isHemisphereLight){let D=n.hemi[_];D.direction.setFromMatrixPosition(P.matrixWorld),D.direction.transformDirection(f),_++}}}return{setup:o,setupView:c,state:n}}function Vh(i){let t=new E0(i),e=[],n=[],s=[];function r(p){d.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function c(){t.setup(e),s.sort((p,g)=>p.priority-g.priority||p.id-g.id)}function h(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function R0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Vh(i),t.set(s,[o])):r>=a.length?(o=new Vh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var C0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I0=`uniform sampler2D shadow_pass;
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
}`,P0=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],L0=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Gh=new ke,vr=new j,ql=new j;function D0(i,t,e){let n=new Li,s=new me,r=new me,a=new Ue,o=new va,c=new ya,h={},d=e.maxTextureSize,p={[Oi]:pn,[pn]:Oi,[Dn]:Dn},g=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:C0,fragmentShader:I0}),v=g.clone();v.defines.HORIZONTAL_PASS=1;let y=new Gn;y.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new dn(y,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let f=this.type;this.render=function(A,m,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===Da&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let k=i.getRenderTarget(),N=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),q=i.state;q.setBlending($i),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let z=f!==this.type;z&&m.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(et=>et.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,et=A.length;J<et;J++){let ht=A[J],Q=ht.shadow;if(Q===void 0){se("WebGLShadowMap:",ht,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let mt=Q.getFrameExtents();s.multiply(mt),r.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/mt.x),s.x=r.x*mt.x,Q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/mt.y),s.y=r.y*mt.y,Q.mapSize.y=r.y));let lt=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=lt,Q.map===null||z===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Cs){if(ht.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new En(s.x,s.y,{format:zi,type:Wn,minFilter:un,magFilter:un,generateMipmaps:!1}),Q.map.texture.name=ht.name+".shadowMap",Q.map.depthTexture=new _i(s.x,s.y,Nn),Q.map.depthTexture.name=ht.name+".shadowMapDepth",Q.map.depthTexture.format=ti,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ve,Q.map.depthTexture.magFilter=Ve}else ht.isPointLight?(Q.map=new Mr(s.x),Q.map.depthTexture=new $s(s.x,Hn)):(Q.map=new En(s.x,s.y),Q.map.depthTexture=new _i(s.x,s.y,Hn)),Q.map.depthTexture.name=ht.name+".shadowMap",Q.map.depthTexture.format=ti,this.type===lr?(Q.map.depthTexture.compareFunction=lt?Fl:Ul,Q.map.depthTexture.minFilter=un,Q.map.depthTexture.magFilter=un):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ve,Q.map.depthTexture.magFilter=Ve);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let gt=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ht.isPointLight!==!0&&Q.updateMatrices(ht,T);let Bt=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:T.layers;for(let zt=0;zt<gt;zt++){let ue=Q.getCamera(zt);if(ht.isPointLight){let ut=Q.camera,Ft=Q.matrix,Wt=ht.distance||ut.far;Wt!==ut.far&&(ut.far=Wt,ut.updateProjectionMatrix()),vr.setFromMatrixPosition(ht.matrixWorld),ut.position.copy(vr),ql.copy(ut.position),ql.add(P0[zt]),ut.up.copy(L0[zt]),ut.lookAt(ql),ut.updateMatrixWorld(),Ft.makeTranslation(-vr.x,-vr.y,-vr.z),Gh.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Gh,ut.coordinateSystem,ut.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,zt),i.clear();else{zt===0&&(i.setRenderTarget(Q.map),i.clear());let ut=Q.getViewport(zt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),q.viewport(a)}n=Q.getFrustum(zt),P(m,T,ue,ht,Bt,this.type)}Q.isPointLightShadow!==!0&&this.type===Cs&&I(Q,T),Q.needsUpdate=!1}f=this.type,_.needsUpdate=!1,i.setRenderTarget(k,N,H)};function I(A,m){let T=t.update(w);g.defines.VSM_SAMPLES!==A.blurSamples&&(g.defines.VSM_SAMPLES=A.blurSamples,v.defines.VSM_SAMPLES=A.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),A.mapPass===null?A.mapPass=new En(s.x,s.y,{format:zi,type:Wn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),g.uniforms.shadow_pass.value=A.map.depthTexture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(m,null,T,g,w,null),v.uniforms.shadow_pass.value=A.mapPass.texture,v.uniforms.resolution.value.set(A.map.width,A.map.height),v.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(m,null,T,v,w,null)}function U(A,m,T,k){let N=null,H=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(H!==void 0)N=H;else if(N=T.isPointLight===!0?c:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let q=N.uuid,z=m.uuid,J=h[q];J===void 0&&(J={},h[q]=J);let et=J[z];et===void 0&&(et=N.clone(),J[z]=et,m.addEventListener("dispose",D)),N=et}if(N.visible=m.visible,N.wireframe=m.wireframe,k===Cs?N.side=m.shadowSide!==null?m.shadowSide:m.side:N.side=m.shadowSide!==null?m.shadowSide:p[m.side],N.alphaMap=m.alphaMap,N.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,N.map=m.map,N.clipShadows=m.clipShadows,N.clippingPlanes=m.clippingPlanes,N.clipIntersection=m.clipIntersection,N.displacementMap=m.displacementMap,N.displacementScale=m.displacementScale,N.displacementBias=m.displacementBias,N.wireframeLinewidth=m.wireframeLinewidth,N.linewidth=m.linewidth,T.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let q=i.properties.get(N);q.light=T}return N}function P(A,m,T,k,N,H){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&H===Cs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let J=t.update(A),et=A.material;if(Array.isArray(et)){let ht=J.groups;for(let Q=0,mt=ht.length;Q<mt;Q++){let lt=ht[Q],gt=et[lt.materialIndex];if(gt&&gt.visible){let Bt=U(A,gt,k,H);A.onBeforeShadow(i,A,m,T,J,Bt,lt),i.renderBufferDirect(T,null,J,Bt,A,lt),A.onAfterShadow(i,A,m,T,J,Bt,lt)}}}else if(et.visible){let ht=U(A,et,k,H);A.onBeforeShadow(i,A,m,T,J,ht,null),i.renderBufferDirect(T,null,J,ht,A,null),A.onAfterShadow(i,A,m,T,J,ht,null)}}let z=A.children;for(let J=0,et=z.length;J<et;J++)P(z[J],m,T,k,N,H)}function D(A){A.target.removeEventListener("dispose",D);for(let T in h){let k=h[T],N=A.target.uuid;N in k&&(k[N].dispose(),delete k[N])}}}function N0(i,t){function e(){let F=!1,it=new Ue,yt=null,Et=new Ue(0,0,0,0);return{setMask:function(It){yt!==It&&!F&&(i.colorMask(It,It,It,It),yt=It)},setLocked:function(It){F=It},setClear:function(It,Ct,Qt,St,le){le===!0&&(It*=St,Ct*=St,Qt*=St),it.set(It,Ct,Qt,St),Et.equals(it)===!1&&(i.clearColor(It,Ct,Qt,St),Et.copy(it))},reset:function(){F=!1,yt=null,Et.set(-1,0,0,0)}}}function n(){let F=!1,it=!1,yt=null,Et=null,It=null;return{setReversed:function(Ct){if(it!==Ct){let Qt=t.get("EXT_clip_control");Ct?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),it=Ct;let St=It;It=null,this.setClear(St)}},getReversed:function(){return it},setTest:function(Ct){Ct?Nt(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Ct){yt!==Ct&&!F&&(i.depthMask(Ct),yt=Ct)},setFunc:function(Ct){if(it&&(Ct=_h[Ct]),Et!==Ct){switch(Ct){case na:i.depthFunc(i.NEVER);break;case ia:i.depthFunc(i.ALWAYS);break;case sa:i.depthFunc(i.LESS);break;case vs:i.depthFunc(i.LEQUAL);break;case ra:i.depthFunc(i.EQUAL);break;case aa:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case la:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Ct}},setLocked:function(Ct){F=Ct},setClear:function(Ct){It!==Ct&&(It=Ct,it&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){F=!1,yt=null,Et=null,It=null,it=!1}}}function s(){let F=!1,it=null,yt=null,Et=null,It=null,Ct=null,Qt=null,St=null,le=null;return{setTest:function(Yt){F||(Yt?Nt(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!F&&(i.stencilMask(Yt),it=Yt)},setFunc:function(Yt,Ut,fe){(yt!==Yt||Et!==Ut||It!==fe)&&(i.stencilFunc(Yt,Ut,fe),yt=Yt,Et=Ut,It=fe)},setOp:function(Yt,Ut,fe){(Ct!==Yt||Qt!==Ut||St!==fe)&&(i.stencilOp(Yt,Ut,fe),Ct=Yt,Qt=Ut,St=fe)},setLocked:function(Yt){F=Yt},setClear:function(Yt){le!==Yt&&(i.clearStencil(Yt),le=Yt)},reset:function(){F=!1,it=null,yt=null,Et=null,It=null,Ct=null,Qt=null,St=null,le=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,d={},p={},g={},v=new WeakMap,y=[],w=null,_=!1,f=null,I=null,U=null,P=null,D=null,A=null,m=null,T=new xe(0,0,0),k=0,N=!1,H=null,q=null,z=null,J=null,et=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,mt=0,lt=i.getParameter(i.VERSION);lt.indexOf("WebGL")!==-1?(mt=parseFloat(/^WebGL (\d)/.exec(lt)[1]),Q=mt>=1):lt.indexOf("OpenGL ES")!==-1&&(mt=parseFloat(/^OpenGL ES (\d)/.exec(lt)[1]),Q=mt>=2);let gt=null,Bt={},zt=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),ut=new Ue().fromArray(zt),Ft=new Ue().fromArray(ue);function Wt(F,it,yt,Et){let It=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(F,Ct),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<yt;Qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(it+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ct}let Vt={};Vt[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Nt(i.DEPTH_TEST),a.setFunc(vs),we(!1),_n(dl),Nt(i.CULL_FACE),Ie($i);function Nt(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function ae(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function ye(F,it){return F===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===it&&g[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),g[i.DRAW_FRAMEBUFFER]=it,g[i.READ_FRAMEBUFFER]=it,!0):g[F]===it?!1:(i.bindFramebuffer(F,it),g[F]=it,!0)}function Jt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),g[F]||null}function be(F,it){let yt=y,Et=!1;if(F){yt=v.get(it),yt===void 0&&(yt=[],v.set(it,yt));let It=F.textures;if(yt.length!==It.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Qt=It.length;Ct<Qt;Ct++)yt[Ct]=i.COLOR_ATTACHMENT0+Ct;yt.length=It.length,Et=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(yt)}function Le(F){return w!==F?(i.useProgram(F),w=F,!0):!1}let ge={[Ki]:i.FUNC_ADD,[zc]:i.FUNC_SUBTRACT,[kc]:i.FUNC_REVERSE_SUBTRACT};ge[Vc]=i.MIN,ge[Gc]=i.MAX;let qe={[Hc]:i.ZERO,[Wc]:i.ONE,[Xc]:i.SRC_COLOR,[_l]:i.SRC_ALPHA,[Kc]:i.SRC_ALPHA_SATURATE,[Jc]:i.DST_COLOR,[Yc]:i.DST_ALPHA,[qc]:i.ONE_MINUS_SRC_COLOR,[xl]:i.ONE_MINUS_SRC_ALPHA,[$c]:i.ONE_MINUS_DST_COLOR,[Zc]:i.ONE_MINUS_DST_ALPHA,[Qc]:i.CONSTANT_COLOR,[jc]:i.ONE_MINUS_CONSTANT_COLOR,[th]:i.CONSTANT_ALPHA,[eh]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(F,it,yt,Et,It,Ct,Qt,St,le,Yt){if(F===$i){_===!0&&(ae(i.BLEND),_=!1);return}if(_===!1&&(Nt(i.BLEND),_=!0),F!==Bc){if(F!==f||Yt!==N){if((I!==Ki||D!==Ki)&&(i.blendEquation(i.FUNC_ADD),I=Ki,D=Ki),Yt)switch(F){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",F);break}else switch(F){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ml:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",F);break}U=null,P=null,A=null,m=null,T.set(0,0,0),k=0,f=F,N=Yt}return}It=It||it,Ct=Ct||yt,Qt=Qt||Et,(it!==I||It!==D)&&(i.blendEquationSeparate(ge[it],ge[It]),I=it,D=It),(yt!==U||Et!==P||Ct!==A||Qt!==m)&&(i.blendFuncSeparate(qe[yt],qe[Et],qe[Ct],qe[Qt]),U=yt,P=Et,A=Ct,m=Qt),(St.equals(T)===!1||le!==k)&&(i.blendColor(St.r,St.g,St.b,le),T.copy(St),k=le),f=F,N=!1}function an(F,it){F.side===Dn?ae(i.CULL_FACE):Nt(i.CULL_FACE);let yt=F.side===pn;it&&(yt=!yt),we(yt),F.blending===Is&&F.transparent===!1?Ie($i):Ie(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Et=F.stencilWrite;o.setTest(Et),Et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Be(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Nt(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(F){H!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),H=F)}function _n(F){F!==Fc?(Nt(i.CULL_FACE),F!==q&&(F===dl?i.cullFace(i.BACK):F===Oc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),q=F}function Pe(F){F!==z&&(Q&&i.lineWidth(F),z=F)}function Be(F,it,yt){F?(Nt(i.POLYGON_OFFSET_FILL),(J!==it||et!==yt)&&(J=it,et=yt,a.getReversed()&&(it=-it,yt=-yt),i.polygonOffset(it,yt))):ae(i.POLYGON_OFFSET_FILL)}function He(F){F?Nt(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Ye(F){F===void 0&&(F=i.TEXTURE0+ht-1),gt!==F&&(i.activeTexture(F),gt=F)}function G(F,it,yt){yt===void 0&&(gt===null?yt=i.TEXTURE0+ht-1:yt=gt);let Et=Bt[yt];Et===void 0&&(Et={type:void 0,texture:void 0},Bt[yt]=Et),(Et.type!==F||Et.texture!==it)&&(gt!==yt&&(i.activeTexture(yt),gt=yt),i.bindTexture(F,it||Vt[F]),Et.type=F,Et.texture=it)}function Ze(){let F=Bt[gt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function de(){try{i.compressedTexImage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function De(){try{i.compressedTexImage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function We(){try{i.texSubImage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function C(){try{i.texStorage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function Z(){try{i.texImage2D(...arguments)}catch(F){ie("WebGLState:",F)}}function vt(){try{i.texImage3D(...arguments)}catch(F){ie("WebGLState:",F)}}function ft(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function _t(F,it){p[F]!==it&&(i.pixelStorei(F,it),p[F]=it)}function st(F){ut.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ut.copy(F))}function ct(F){Ft.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ft.copy(F))}function at(F,it){let yt=h.get(it);yt===void 0&&(yt=new WeakMap,h.set(it,yt));let Et=yt.get(F);Et===void 0&&(Et=i.getUniformBlockIndex(it,F.name),i.uniformBlockBinding(it,Et,Et),yt.set(F,Et))}function At(F,it,yt){let It=h.get(it).get(F);c[It]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,yt),c[It]=yt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},gt=null,Bt={},g={},c={},v=new WeakMap,y=[],w=null,_=!1,f=null,I=null,U=null,P=null,D=null,A=null,m=null,T=new xe(0,0,0),k=0,N=!1,H=null,q=null,z=null,J=null,et=null,ut.set(0,0,i.canvas.width,i.canvas.height),Ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Nt,disable:ae,bindFramebuffer:ye,getBoundFramebuffer:Jt,drawBuffers:be,useProgram:Le,setBlending:Ie,setMaterial:an,setFlipSided:we,setCullFace:_n,setLineWidth:Pe,setPolygonOffset:Be,setScissorTest:He,activeTexture:Ye,bindTexture:G,unbindTexture:Ze,compressedTexImage2D:de,compressedTexImage3D:De,texImage2D:Z,texImage3D:vt,pixelStorei:_t,getParameter:ft,updateUBOMapping:at,uniformBlockBinding:At,texStorage2D:C,texStorage3D:M,texSubImage2D:Pt,texSubImage3D:We,compressedTexSubImage2D:te,compressedTexSubImage3D:ee,scissor:st,viewport:ct,reset:Lt}}function U0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new me,d=new WeakMap,p=new Set,g,v=new WeakMap,y=new Set,w=new FinalizationRegistry(C=>y.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,M){return _?new OffscreenCanvas(C,M):Ss("canvas")}function I(C,M,Z){let vt=1,ft=ee(C);if((ft.width>Z||ft.height>Z)&&(vt=Z/Math.max(ft.width,ft.height)),vt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let _t=Math.floor(vt*ft.width),st=Math.floor(vt*ft.height);g===void 0&&(g=f(_t,st));let ct=M?f(_t,st):g;return ct.width=_t,ct.height=st,ct.getContext("2d").drawImage(C,0,0,_t,st),se("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+_t+"x"+st+")."),ct}else return"data"in C&&se("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),C;return C}function U(C){return C.type===Nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function P(C){i.generateMipmap(C)}function D(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(C,M,Z,vt,ft,_t=!1){if(C!==null){if(i[C]!==void 0)return i[C];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st;vt&&(st=t.get("EXT_texture_norm16"),st||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=M;if(M===i.RED&&(Z===i.FLOAT&&(ct=i.R32F),Z===i.HALF_FLOAT&&(ct=i.R16F),Z===i.UNSIGNED_BYTE&&(ct=i.R8),Z===i.UNSIGNED_SHORT&&st&&(ct=st.R16_EXT),Z===i.SHORT&&st&&(ct=st.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ct=i.R8UI),Z===i.UNSIGNED_SHORT&&(ct=i.R16UI),Z===i.UNSIGNED_INT&&(ct=i.R32UI),Z===i.BYTE&&(ct=i.R8I),Z===i.SHORT&&(ct=i.R16I),Z===i.INT&&(ct=i.R32I)),M===i.RG&&(Z===i.FLOAT&&(ct=i.RG32F),Z===i.HALF_FLOAT&&(ct=i.RG16F),Z===i.UNSIGNED_BYTE&&(ct=i.RG8),Z===i.UNSIGNED_SHORT&&st&&(ct=st.RG16_EXT),Z===i.SHORT&&st&&(ct=st.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ct=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ct=i.RG16UI),Z===i.UNSIGNED_INT&&(ct=i.RG32UI),Z===i.BYTE&&(ct=i.RG8I),Z===i.SHORT&&(ct=i.RG16I),Z===i.INT&&(ct=i.RG32I)),M===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),Z===i.UNSIGNED_INT&&(ct=i.RGB32UI),Z===i.BYTE&&(ct=i.RGB8I),Z===i.SHORT&&(ct=i.RGB16I),Z===i.INT&&(ct=i.RGB32I)),M===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ct=i.RGBA32UI),Z===i.BYTE&&(ct=i.RGBA8I),Z===i.SHORT&&(ct=i.RGBA16I),Z===i.INT&&(ct=i.RGBA32I)),M===i.RGB&&(Z===i.UNSIGNED_SHORT&&st&&(ct=st.RGB16_EXT),Z===i.SHORT&&st&&(ct=st.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),M===i.RGBA){let at=_t?Gs:Me.getTransfer(ft);Z===i.FLOAT&&(ct=i.RGBA32F),Z===i.HALF_FLOAT&&(ct=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ct=at===Ce?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&st&&(ct=st.RGBA16_EXT),Z===i.SHORT&&st&&(ct=st.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function m(C,M){let Z;return C?M===null||M===Hn||M===ji?Z=i.DEPTH24_STENCIL8:M===Nn?Z=i.DEPTH32F_STENCIL8:M===Ps&&(Z=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Hn||M===ji?Z=i.DEPTH_COMPONENT24:M===Nn?Z=i.DEPTH_COMPONENT32F:M===Ps&&(Z=i.DEPTH_COMPONENT16),Z}function T(C,M){return U(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ve&&C.minFilter!==un?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function k(C){let M=new WeakRef(C);n.get(C).__ref=M,y.add(M),w.register(C,M,M)}function N(C){let M=n.get(C).__ref;M!==void 0&&(y.delete(M),w.unregister(M))}function H(C){z(C.target)}function q(C){J(C.target)}function z(C){C.removeEventListener("dispose",H),N(C),ht(C),C.isVideoTexture&&d.delete(C),C.isHTMLTexture&&p.delete(C)}function J(C){C.removeEventListener("dispose",q),N(C),mt(C)}function et(){for(let C of y){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?J(M):z(M))}y.clear(),p.clear()}function ht(C){let M=n.get(C);if(M.__webglInit===void 0)return;let Z=C.source,vt=v.get(Z);if(vt){let ft=vt[M.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&Q(C),Object.keys(vt).length===0&&v.delete(Z)}n.remove(C)}function Q(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let Z=C.source,vt=v.get(Z);delete vt[M.__cacheKey],a.memory.textures--}function mt(C){let M=n.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Z=C.depthTexture;if(Z&&Z.renderTarget===C&&z(Z),C.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(M.__webglFramebuffer[ft]))for(let _t=0;_t<M.__webglFramebuffer[ft].length;_t++)i.deleteFramebuffer(M.__webglFramebuffer[ft][_t]);else i.deleteFramebuffer(M.__webglFramebuffer[ft]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ft])}else{if(Array.isArray(M.__webglFramebuffer))for(let ft=0;ft<M.__webglFramebuffer.length;ft++)i.deleteFramebuffer(M.__webglFramebuffer[ft]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ft=0;ft<M.__webglColorRenderbuffer.length;ft++)M.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ft]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let vt=C.textures;for(let ft=0,_t=vt.length;ft<_t;ft++){let st=n.get(vt[ft]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(vt[ft])}n.remove(C)}let lt=0;function gt(){lt=0}function Bt(){return lt}function zt(C){lt=C}function ue(){let C=lt;return C>=s.maxTextures&&se("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),lt+=1,C}function ut(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Ft(C,M){let Z=n.get(C);if(C.isVideoTexture&&We(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){let vt=C.image;if(vt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(Z,C,M);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+M)}function Wt(C,M){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){Ie(Z,C,M);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+M)}function Vt(C,M){let Z=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){Ie(Z,C,M);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+M)}function Nt(C,M){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){an(Z,C,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+M)}let ae={[ys]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},ye={[Ve]:i.NEAREST,[Na]:i.NEAREST_MIPMAP_NEAREST,[El]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[sh]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},Jt={[lh]:i.NEVER,[Ol]:i.ALWAYS,[ch]:i.LESS,[Ul]:i.LEQUAL,[hh]:i.EQUAL,[Fl]:i.GEQUAL,[uh]:i.GREATER,[fh]:i.NOTEQUAL};function be(C,M){let Z=M.magFilter,vt=M.minFilter;if(M.type===Nn&&M.format!==ti&&M.format!==si&&t.has("OES_texture_float_linear")===!1&&((Z!==Ve||vt!==Ve&&vt!==Na)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ve,vt=vt!==Ve&&vt!==un&&M.mipmaps.length>0?Na:Ve),i.texParameteri(C,i.TEXTURE_WRAP_S,ae[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ae[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ae[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ye[Z]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ye[vt]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Jt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ve||M.minFilter!==El&&M.minFilter!==Qi||M.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Le(C,M){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",H),k(M));let vt=M.source,ft=v.get(vt);ft===void 0&&(ft={},v.set(vt,ft));let _t=ut(M);if(_t!==C.__cacheKey){ft[_t]===void 0&&(ft[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ft[_t].usedTimes++;let st=ft[C.__cacheKey];st!==void 0&&(ft[C.__cacheKey].usedTimes--,st.usedTimes===0&&Q(M)),C.__cacheKey=_t,C.__webglTexture=ft[_t].texture}return Z}function ge(C,M,Z){return Math.floor(Math.floor(C/Z)/M)}function qe(C,M,Z,vt){let _t=C.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Z,vt,M.data);else{_t.sort((Lt,F)=>Lt.start-F.start);let st=0;for(let Lt=1;Lt<_t.length;Lt++){let F=_t[st],it=_t[Lt],yt=F.start+F.count,Et=ge(it.start,M.width,4),It=ge(F.start,M.width,4);it.start<=yt+1&&Et===It&&ge(it.start+it.count-1,M.width,4)===Et?F.count=Math.max(F.count,it.start+it.count-F.start):(++st,_t[st]=it)}_t.length=st+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),at=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Lt=0,F=_t.length;Lt<F;Lt++){let it=_t[Lt],yt=Math.floor(it.start/4),Et=Math.ceil(it.count/4),It=yt%M.width,Ct=Math.floor(yt/M.width),Qt=Et,St=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,It,Ct,Qt,St,Z,vt,M.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,at),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function Ie(C,M,Z){let vt=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(vt=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(vt=i.TEXTURE_3D);let ft=Le(C,M),_t=M.source;e.bindTexture(vt,C.__webglTexture,i.TEXTURE0+Z);let st=n.get(_t);if(_t.version!==st.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let St=Me.getPrimaries(Me.workingColorSpace),le=M.colorSpace===yi?null:Me.getPrimaries(M.colorSpace),Yt=M.colorSpace===yi||St===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let at=I(M.image,!1,s.maxTextureSize);at=te(M,at);let At=r.convert(M.format,M.colorSpace),Lt=r.convert(M.type),F=A(M.internalFormat,At,Lt,M.normalized,M.colorSpace,M.isVideoTexture);be(vt,M);let it,yt=M.mipmaps,Et=M.isVideoTexture!==!0,It=st.__version===void 0||ft===!0,Ct=_t.dataReady,Qt=T(M,at);if(M.isDepthTexture)F=m(M.format===si,M.type),It&&(Et?e.texStorage2D(i.TEXTURE_2D,1,F,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,F,at.width,at.height,0,At,Lt,null));else if(M.isDataTexture)if(yt.length>0){Et&&It&&e.texStorage2D(i.TEXTURE_2D,Qt,F,yt[0].width,yt[0].height);for(let St=0,le=yt.length;St<le;St++)it=yt[St],Et?Ct&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,it.width,it.height,At,Lt,it.data):e.texImage2D(i.TEXTURE_2D,St,F,it.width,it.height,0,At,Lt,it.data);M.generateMipmaps=!1}else Et?(It&&e.texStorage2D(i.TEXTURE_2D,Qt,F,at.width,at.height),Ct&&qe(M,at,At,Lt)):e.texImage2D(i.TEXTURE_2D,0,F,at.width,at.height,0,At,Lt,at.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Et&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,F,yt[0].width,yt[0].height,at.depth);for(let St=0,le=yt.length;St<le;St++)if(it=yt[St],M.format!==Xn)if(At!==null)if(Et){if(Ct)if(M.layerUpdates.size>0){let Yt=Wl(it.width,it.height,M.format,M.type);for(let Ut of M.layerUpdates){let fe=it.data.subarray(Ut*Yt/it.data.BYTES_PER_ELEMENT,(Ut+1)*Yt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,Ut,it.width,it.height,1,At,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,it.width,it.height,at.depth,At,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,St,F,it.width,it.height,at.depth,0,it.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,St,0,0,0,it.width,it.height,at.depth,At,Lt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,St,F,it.width,it.height,at.depth,0,At,Lt,it.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Et&&It&&e.texStorage2D(i.TEXTURE_2D,Qt,F,yt[0].width,yt[0].height);for(let St=0,le=yt.length;St<le;St++)it=yt[St],M.format!==Xn?At!==null?Et?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,St,0,0,it.width,it.height,At,it.data):e.compressedTexImage2D(i.TEXTURE_2D,St,F,it.width,it.height,0,it.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Ct&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,it.width,it.height,At,Lt,it.data):e.texImage2D(i.TEXTURE_2D,St,F,it.width,it.height,0,At,Lt,it.data)}else if(M.isDataArrayTexture)if(Et){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,F,at.width,at.height,at.depth),Ct)if(M.layerUpdates.size>0){let St=Wl(at.width,at.height,M.format,M.type);for(let le of M.layerUpdates){let Yt=at.data.subarray(le*St/at.data.BYTES_PER_ELEMENT,(le+1)*St/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,at.width,at.height,1,At,Lt,Yt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,At,Lt,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,at.width,at.height,at.depth,0,At,Lt,at.data);else if(M.isData3DTexture)Et?(It&&e.texStorage3D(i.TEXTURE_3D,Qt,F,at.width,at.height,at.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,At,Lt,at.data)):e.texImage3D(i.TEXTURE_3D,0,F,at.width,at.height,at.depth,0,At,Lt,at.data);else if(M.isFramebufferTexture){if(It)if(Et)e.texStorage2D(i.TEXTURE_2D,Qt,F,at.width,at.height);else{let St=at.width,le=at.height;for(let Yt=0;Yt<Qt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,F,St,le,0,At,Lt,null),St>>=1,le>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let St=i.canvas;if(St.getAttribute("content")!=="drawable"&&St.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==St){St.appendChild(at),p.add(M),St.onpaint=fe=>{let Ge=fe.changedElements;for(let xn of p)Ge.includes(xn.image)&&(xn.needsUpdate=!0)},St.requestPaint();return}let le;try{le=St.getElementImageDefaultSize(at)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;St.requestPaint();return}let Yt=Math.ceil(le.width),Ut=Math.ceil(le.height);if(Yt===0||Ut===0)return;(It||C.__width!==Yt||C.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Yt,C.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,at,{width:Yt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Et&&It){let St=ee(yt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,F,St.width,St.height)}for(let St=0,le=yt.length;St<le;St++)it=yt[St],Et?Ct&&e.texSubImage2D(i.TEXTURE_2D,St,0,0,At,Lt,it):e.texImage2D(i.TEXTURE_2D,St,F,At,Lt,it);M.generateMipmaps=!1}else if(Et){if(It){let St=ee(at);e.texStorage2D(i.TEXTURE_2D,Qt,F,St.width,St.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Lt,at)}else e.texImage2D(i.TEXTURE_2D,0,F,At,Lt,at);U(M)&&M.mipmapsAutoUpdate===!0&&P(vt),st.__version=_t.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function an(C,M,Z){if(M.image.length!==6)return;let vt=Le(C,M),ft=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let _t=n.get(ft);if(ft.version!==_t.__version||vt===!0){e.activeTexture(i.TEXTURE0+Z);let st=Me.getPrimaries(Me.workingColorSpace),ct=M.colorSpace===yi?null:Me.getPrimaries(M.colorSpace),at=M.colorSpace===yi||st===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let At=M.isCompressedTexture||M.image[0].isCompressedTexture,Lt=M.image[0]&&M.image[0].isDataTexture,F=[];for(let Ut=0;Ut<6;Ut++)!At&&!Lt?F[Ut]=I(M.image[Ut],!0,s.maxCubemapSize):F[Ut]=Lt?M.image[Ut].image:M.image[Ut],F[Ut]=te(M,F[Ut]);let it=F[0],yt=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),It=A(M.internalFormat,yt,Et,M.normalized,M.colorSpace),Ct=M.isVideoTexture!==!0,Qt=_t.__version===void 0||vt===!0,St=ft.dataReady,le=T(M,it);be(i.TEXTURE_CUBE_MAP,M);let Yt;if(M.isDepthTexture){if(It=m(M.format===si,M.type),Qt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,it.width,it.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,It,it.width,it.height,0,yt,Et,null)}else if(At){Ct&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,It,it.width,it.height);for(let Ut=0;Ut<6;Ut++){Yt=F[Ut].mipmaps;for(let fe=0;fe<Yt.length;fe++){let Ge=Yt[fe];M.format!==Xn?yt!==null?Ct?St&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe,0,0,Ge.width,Ge.height,yt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe,It,Ge.width,Ge.height,0,Ge.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe,0,0,Ge.width,Ge.height,yt,Et,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe,It,Ge.width,Ge.height,0,yt,Et,Ge.data)}}}else{if(Yt=M.mipmaps,Ct&&Qt){Yt.length>0&&le++;let Ut=ee(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,It,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Lt){Ct?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,F[Ut].width,F[Ut].height,yt,Et,F[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,It,F[Ut].width,F[Ut].height,0,yt,Et,F[Ut].data);for(let fe=0;fe<Yt.length;fe++){let xn=Yt[fe].image[Ut].image;Ct?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe+1,0,0,xn.width,xn.height,yt,Et,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe+1,It,xn.width,xn.height,0,yt,Et,xn.data)}}else{Ct?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,yt,Et,F[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,It,yt,Et,F[Ut]);for(let fe=0;fe<Yt.length;fe++){let Ge=Yt[fe];Ct?St&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe+1,0,0,yt,Et,Ge.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,fe+1,It,yt,Et,Ge.image[Ut])}}}U(M)&&M.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),_t.__version=ft.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function we(C,M,Z,vt,ft,_t){let st=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),at=A(Z.internalFormat,st,ct,Z.normalized,Z.colorSpace),At=n.get(M),Lt=n.get(Z);if(Lt.__renderTarget=M,!At.__hasExternalTextures){let F=Math.max(1,M.width>>_t),it=Math.max(1,M.height>>_t);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,_t,at,F,it,M.depth,0,st,ct,null):e.texImage2D(ft,_t,at,F,it,0,st,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,ft,Lt.__webglTexture,0,De(M)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,vt,ft,Lt.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(C,M,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let vt=M.depthTexture,ft=vt&&vt.isDepthTexture?vt.type:null,_t=m(M.stencilBuffer,ft),st=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Pt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(M),_t,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(M),_t,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_t,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,C)}else{let vt=M.textures;for(let ft=0;ft<vt.length;ft++){let _t=vt[ft],st=r.convert(_t.format,_t.colorSpace),ct=r.convert(_t.type),at=A(_t.internalFormat,st,ct,_t.normalized,_t.colorSpace);Pt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De(M),at,M.width,M.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,De(M),at,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,at,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(C,M,Z){let vt=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(M.depthTexture);ft.__renderTarget=M;let _t=vt?M.depthTexture.image[0]:M.depthTexture.image;(!ft.__webglTexture||_t.width!==M.width||_t.height!==M.height)&&(_t.width=M.width,_t.height=M.height,M.depthTexture.needsUpdate=!0),vt?Nt(M.depthTexture,0):Ft(M.depthTexture,0);let st=ft.__webglTexture,ct=De(M),at=vt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,At=M.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ti)Pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,at,st,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,At,at,st,0);else if(M.depthTexture.format===si)Pt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,at,st,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,At,at,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(C){let M=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let vt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),vt){let ft=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,vt.removeEventListener("dispose",ft)};vt.addEventListener("dispose",ft),M.__depthDisposeCallback=ft}M.__boundDepthTexture=vt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(Z)for(let vt=0;vt<6;vt++)Pe(M.__webglFramebuffer[vt],C,vt);else C.texture.mipmaps.length>0?Pe(M.__webglFramebuffer[0],C,0):Pe(M.__webglFramebuffer,C,0);else if(Z){M.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[vt]),M.__webglDepthbuffer[vt]===void 0)M.__webglDepthbuffer[vt]=i.createRenderbuffer(),_n(M.__webglDepthbuffer[vt],C,!1);else{let ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=M.__webglDepthbuffer[vt];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,_t)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),_n(M.__webglDepthbuffer,C,!1);else{let ft=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(C,M,Z){let vt=n.get(C);M!==void 0&&we(vt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Be(C)}function Ye(C){let M=C.texture,Z=n.get(C),vt=n.get(M);C.addEventListener("dispose",q),k(C);let ft=C.textures,_t=C.isWebGLCubeRenderTarget===!0,st=ft.length>1;if(st||(vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture()),vt.__version=M.version,a.memory.textures++),_t){Z.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps.length>0){Z.__webglFramebuffer[ct]=[];for(let at=0;at<M.mipmaps.length;at++)Z.__webglFramebuffer[ct][at]=i.createFramebuffer()}else Z.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)Z.__webglFramebuffer[ct]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(st)for(let ct=0,at=ft.length;ct<at;ct++){let At=n.get(ft[ct]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Pt(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ct=0;ct<ft.length;ct++){let at=ft[ct];Z.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ct]);let At=r.convert(at.format,at.colorSpace),Lt=r.convert(at.type),F=A(at.internalFormat,At,Lt,at.normalized,at.colorSpace,C.isXRRenderTarget===!0),it=De(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),_n(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,vt.__webglTexture),be(i.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps.length>0)for(let at=0;at<M.mipmaps.length;at++)we(Z.__webglFramebuffer[ct][at],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,at);else we(Z.__webglFramebuffer[ct],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);U(M)?P(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(st){for(let ct=0,at=ft.length;ct<at;ct++){let At=ft[ct],Lt=n.get(At),F=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Lt.__webglTexture),be(F,At),we(Z.__webglFramebuffer,C,At,i.COLOR_ATTACHMENT0+ct,F,0),U(At)&&P(F)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ct=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,vt.__webglTexture),be(ct,M),M.mipmaps.length>0)for(let at=0;at<M.mipmaps.length;at++)we(Z.__webglFramebuffer[at],C,M,i.COLOR_ATTACHMENT0,ct,at);else we(Z.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,ct,0);U(M)?P(ct):M.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Be(C)}function G(C){let M=C.textures;for(let Z=0,vt=M.length;Z<vt;Z++){let ft=M[Z];if(U(ft)&&ft.mipmapsAutoUpdate===!0){let _t=D(C),st=n.get(ft).__webglTexture;e.bindTexture(_t,st),P(_t),e.unbindTexture()}}}let Ze=[];function de(C){if(C.samples>0){if(Pt(C)===!1){let M=C.textures,Z=C.width,vt=C.height,ft=i.COLOR_BUFFER_BIT,_t=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(C),ct=M.length>1;if(ct)for(let At=0;At<M.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let At=0;At<M.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[At]);let Lt=n.get(M[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Lt,0)}i.blitFramebuffer(0,0,Z,vt,0,0,Z,vt,ft,i.NEAREST),c===!0&&(Ze.length=0,Ze.push(i.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ze.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ze))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let At=0;At<M.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,st.__webglColorRenderbuffer[At]);let Lt=n.get(M[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function De(C){return Math.min(s.maxSamples,C.samples)}function Pt(C){let M=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function We(C){let M=a.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function te(C,M){let Z=C.colorSpace,vt=C.format,ft=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==Vs&&Z!==yi&&(Me.getTransfer(Z)===Ce?(vt!==Xn||ft!==bn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",Z)),M}function ee(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=ue,this.resetTextureUnits=gt,this.getTextureUnits=Bt,this.setTextureUnits=zt,this.setTexture2D=Ft,this.setTexture2DArray=Wt,this.setTexture3D=Vt,this.setTextureCube=Nt,this.rebindTextures=He,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Pt,this.dispose=et}function F0(i,t){function e(n,s=yi){let r,a=Me.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rl)return i.BYTE;if(n===Cl)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===Ua)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Dl)return i.RGB;if(n===Xn)return i.RGBA;if(n===ti)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Ba)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===za)return i.RG_INTEGER;if(n===ka)return i.RGBA_INTEGER;if(n===fr||n===dr||n===pr||n===mr)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Va||n===Ga||n===Ha||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===gr||n===$a)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===qa)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ya)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Za)return r.COMPRESSED_R11_EAC;if(n===Ja)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gr)return r.COMPRESSED_RG11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ka||n===Qa||n===ja||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ka)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qa)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ja)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ho)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uo||n===fo||n===po)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uo)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===po)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mo||n===go||n===_r||n===_o)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_r)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B0=`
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

}`,tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ni({vertexShader:O0,fragmentShader:B0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dn(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ec=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,d=null,p=null,g=null,v=null,y=null,w=typeof XRWebGLBinding<"u",_=new tc,f={},I=e.getContextAttributes(),U=null,P=null,D=[],A=[],m=new me,T=null,k=null,N=new cn;N.viewport=new Ue;let H=new cn;H.viewport=new Ue;let q=[N,H],z=new La,J=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Ft=D[ut];return Ft===void 0&&(Ft=new Ts,D[ut]=Ft),Ft.getTargetRaySpace()},this.getControllerGrip=function(ut){let Ft=D[ut];return Ft===void 0&&(Ft=new Ts,D[ut]=Ft),Ft.getGripSpace()},this.getHand=function(ut){let Ft=D[ut];return Ft===void 0&&(Ft=new Ts,D[ut]=Ft),Ft.getHandSpace()};function ht(ut){let Ft=A.indexOf(ut.inputSource);if(Ft===-1)return;let Wt=D[Ft];Wt!==void 0&&(Wt.update(ut.inputSource,ut.frame,h||a),Wt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function Q(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",mt);for(let ut=0;ut<D.length;ut++){let Ft=A[ut];Ft!==null&&(A[ut]=null,D[ut].disconnect(Ft))}J=null,et=null,_.reset();for(let ut in f)delete f[ut];if(t.setRenderTarget(U),v=null,g=null,p=null,s=null,P=null,ue.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(m.width,m.height,!1),k!==null){let ut=k.camera;ut.fov=k.fov,ut.zoom=k.zoom,ut.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ut){h=ut},this.getBaseLayer=function(){return g!==null?g:v},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(U=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",mt),I.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(m),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Wt=null,Vt=null,Nt=null;I.depth&&(Nt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Wt=I.stencil?si:ti,Vt=I.stencil?ji:Hn);let ae={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};p=this.getBinding(),g=p.createProjectionLayer(ae),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),P=new En(g.textureWidth,g.textureHeight,{format:Xn,type:bn,depthTexture:new _i(g.textureWidth,g.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Wt),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Wt={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,e,Wt),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),P=new En(v.framebufferWidth,v.framebufferHeight,{format:Xn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function mt(ut){for(let Ft=0;Ft<ut.removed.length;Ft++){let Wt=ut.removed[Ft],Vt=A.indexOf(Wt);Vt>=0&&(A[Vt]=null,D[Vt].disconnect(Wt))}for(let Ft=0;Ft<ut.added.length;Ft++){let Wt=ut.added[Ft],Vt=A.indexOf(Wt);if(Vt===-1){for(let ae=0;ae<D.length;ae++)if(ae>=A.length){A.push(Wt),Vt=ae;break}else if(A[ae]===null){A[ae]=Wt,Vt=ae;break}if(Vt===-1)break}let Nt=D[Vt];Nt&&Nt.connect(Wt)}}function lt(ut,Ft){Ft===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Ft.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let Ft=ut.near,Wt=ut.far;_.texture!==null&&(_.depthNear>0&&(Ft=_.depthNear),_.depthFar>0&&(Wt=_.depthFar)),z.near=H.near=N.near=Ft,z.far=H.far=N.far=Wt,(J!==z.near||et!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),J=z.near,et=z.far),z.layers.mask=ut.layers.mask|6,N.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let Vt=ut.parent,Nt=z.cameras;lt(z,Vt);for(let ae=0;ae<Nt.length;ae++)lt(Nt[ae],Vt);z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),k===null&&ut.isPerspectiveCamera&&(k={camera:ut,fov:ut.fov,zoom:ut.zoom}),gt(ut,z,Vt)};function gt(ut,Ft,Wt){Wt===null?ut.matrix.copy(Ft.matrixWorld):(ut.matrix.copy(Wt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Ft.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Ft.projectionMatrix),ut.projectionMatrixInverse.copy(Ft.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=ua*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(g===null&&v===null))return c},this.setFoveation=function(ut){c=ut,g!==null&&(g.fixedFoveation=ut),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ut)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(ut){return f[ut]};let Bt=null;function zt(ut,Ft){if(d=Ft.getViewerPose(h||a),y=Ft,d!==null){let Wt=d.views;v!==null&&(t.setRenderTargetFramebuffer(P,v.framebuffer),t.setRenderTarget(P));let Vt=!1;Wt.length!==z.cameras.length&&(z.cameras.length=0,Vt=!0);for(let Jt=0;Jt<Wt.length;Jt++){let be=Wt[Jt],Le=null;if(v!==null)Le=v.getViewport(be);else{let qe=p.getViewSubImage(g,be);Le=qe.viewport,Jt===0&&(t.setRenderTargetTextures(P,qe.colorTexture,qe.depthStencilTexture),t.setRenderTarget(P))}let ge=q[Jt];ge===void 0&&(ge=new cn,ge.layers.enable(Jt),ge.viewport=new Ue,q[Jt]=ge),ge.matrix.fromArray(be.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(be.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(Le.x,Le.y,Le.width,Le.height),Jt===0&&(z.matrix.copy(ge.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Vt===!0&&z.cameras.push(ge)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){p=n.getBinding();let Jt=p.getDepthInformation(Wt[0]);Jt&&Jt.isValid&&Jt.texture&&_.init(Jt,s.renderState)}if(Nt&&Nt.includes("camera-access")&&w){t.state.unbindTexture(),p=n.getBinding();for(let Jt=0;Jt<Wt.length;Jt++){let be=Wt[Jt].camera;if(be){let Le=f[be];Le||(Le=new Ks,f[be]=Le);let ge=p.getCameraImage(be);Le.sourceTexture=ge}}}}for(let Wt=0;Wt<D.length;Wt++){let Vt=A[Wt],Nt=D[Wt];Vt!==null&&Nt!==void 0&&Nt.update(Vt,Ft,h||a)}Bt&&Bt(ut,Ft),Ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ft}),y=null}let ue=new Hh;ue.setAnimationLoop(zt),this.setAnimationLoop=function(ut){Bt=ut},this.dispose=function(){}}},z0=new ke,jh=new re;jh.set(-1,0,0,0,1,0,0,0,1);function k0(i,t){function e(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function n(_,f){f.color.getRGB(_.fogColor.value,Vl(i)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function s(_,f,I,U,P){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(_,f):f.isMeshLambertMaterial?(r(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(_,f),p(_,f)):f.isMeshPhongMaterial?(r(_,f),d(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(_,f),g(_,f),f.isMeshPhysicalMaterial&&v(_,f,P)):f.isMeshMatcapMaterial?(r(_,f),y(_,f)):f.isMeshDepthMaterial?r(_,f):f.isMeshDistanceMaterial?(r(_,f),w(_,f)):f.isMeshNormalMaterial?r(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?c(_,f,I,U):f.isSpriteMaterial?h(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,e(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===pn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,e(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===pn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,e(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,e(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let I=t.get(f),U=I.envMap,P=I.envMapRotation;U&&(_.envMap.value=U,_.envMapRotation.value.setFromMatrix4(z0.makeRotationFromEuler(P)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(jh),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function c(_,f,I,U){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*I,_.scale.value=U*.5,f.map&&(_.map.value=f.map,e(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function h(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function d(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function p(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function g(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function v(_,f,I){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===pn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=I.texture,_.transmissionSamplerSize.value.set(I.width,I.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,f){f.matcap&&(_.matcap.value=f.matcap)}function w(_,f){let I=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(I.matrixWorld),_.nearDistance.value=I.shadow.camera.near,_.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V0(i,t,e,n){let s={},r={};function a(I,U){let P=U.program;n.uniformBlockBinding(I,P,s[I.id])}function o(I,U){let P=s[I.id];P===void 0&&(y(I),P=c(I),s[I.id]=P,I.addEventListener("dispose",_));let D=U.program;n.updateUBOMapping(I,D);let A=t.render.frame;r[I.id]!==A&&(h(I),r[I.id]=A)}function c(I){let U=i.createBuffer(),P=I.__size,D=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,U),i.bufferData(i.UNIFORM_BUFFER,P,D),i.bindBuffer(i.UNIFORM_BUFFER,null),U}function h(I){let U=s[I.id],P=I.uniforms,D=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let A=0,m=P.length;A<m;A++){let T=P[A];if(Array.isArray(T))for(let k=0,N=T.length;k<N;k++)d(T[k],A,k,D);else d(T,A,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(I,U,P,D){if(g(I,U,P,D)===!0){let A=I.__offset,m=I.value;if(Array.isArray(m)){let T=0;for(let k=0;k<m.length;k++){let N=m[k],H=w(N,!0);p(N,I.__data,T),T+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,I.__data)}}function p(I,U,P){typeof I=="number"||typeof I=="boolean"?U[P]=I:I.isMatrix3?(U[P]=I.elements[0],U[P+1]=I.elements[1],U[P+2]=I.elements[2],U[P+3]=0,U[P+4]=I.elements[3],U[P+5]=I.elements[4],U[P+6]=I.elements[5],U[P+7]=0,U[P+8]=I.elements[6],U[P+9]=I.elements[7],U[P+10]=I.elements[8],U[P+11]=0):ArrayBuffer.isView(I)?U.set(I.subarray(0,U.length-P),P):I.toArray(U,P)}function g(I,U,P,D){let A=I.value,m=U+"_"+P;if(Array.isArray(A)){D[m]===void 0&&(D[m]=[]);let T=D[m],k=!1;for(let N=0;N<A.length;N++)v(A[N],T,N)===!0&&(k=!0);return k}return v(A,D,m)}function v(I,U,P){if(U[P]===void 0)return typeof I=="number"||typeof I=="boolean"?U[P]=I:ArrayBuffer.isView(I)?U[P]=I.slice():U[P]=I.clone(),!0;{let D=U[P];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return U[P]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(D.equals(I)===!1)return D.copy(I),!0}}return!1}function y(I){let U=I.uniforms,P=0,D=16;for(let m=0,T=U.length;m<T;m++){let k=Array.isArray(U[m])?U[m]:[U[m]];for(let N=0,H=k.length;N<H;N++){let q=k[N],z=Array.isArray(q.value)?q.value:[q.value],J=Array.isArray(U[m])||Array.isArray(q.value),et=P;for(let Q=0,mt=z.length;Q<mt;Q++){let lt=z[Q],gt=w(lt,J),Bt=P%D,zt=Bt%gt.boundary,ue=Bt+zt;P+=zt,ue!==0&&D-ue<gt.storage&&(P+=D-ue),Q===0&&(et=P),P+=gt.storage}let ht=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new ht((P-et)/Float32Array.BYTES_PER_ELEMENT),q.__offset=et}}let A=P%D;return A>0&&(P+=D-A),I.__size=P,I.__cache={},this}function w(I,U){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=16,P.storage=48):I.isMatrix4?(P.boundary=16,P.storage=64):I.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(P.boundary=16,P.storage=I.byteLength):se("WebGLRenderer: Unsupported uniform value type.",I),U===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function _(I){let U=I.target;U.removeEventListener("dispose",_),i.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function f(){for(let I in s)i.deleteBuffer(s[I]);s={},r={}}return{bind:a,update:o,dispose:f}}var G0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function H0(){return ri===null&&(ri=new ga(G0,16,16,zi,Wn),ri.name="DFG_LUT",ri.minFilter=un,ri.magFilter=un,ri.wrapS=Kn,ri.wrapT=Kn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Ao=class{constructor(t={}){let{canvas:e=ph(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:g=!1,outputBufferType:v=bn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let w=v,_=new Set([ka,za,Ba]),f=new Set([bn,Hn,Ps,ji,Fa,Oa]),I=new Uint32Array(4),U=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,m=[],T=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,H=!1,q=null,z=null,J=null,et=null;this._outputColorSpace=ln;let ht=0,Q=0,mt=null,lt=-1,gt=null,Bt=new Ue,zt=new Ue,ue=null,ut=new xe(0),Ft=0,Wt=e.width,Vt=e.height,Nt=1,ae=null,ye=null,Jt=new Ue(0,0,Wt,Vt),be=new Ue(0,0,Wt,Vt),Le=!1,ge=new Li,qe=new _a,Ie=!1,an=!1,we=new ke,_n=new j,Pe=new Ue,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ye(){return mt===null?Nt:1}let G=n;function Ze(S,B){return e.getContext(S,B)}let de,De,Pt,We,te,ee,C,M,Z,vt,ft,_t,st,ct,at,At,Lt,F,it,yt,Et,It,Ct;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),G===null){let B="webgl2";if(G=Ze(B,S),G===null)throw Ze(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(S){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ie("WebGLRenderer: "+S.message),S}function Qt(){de=new tm(G),de.init(),Et=new F0(G,de),De=new Hp(G,de,t,Et),Pt=new N0(G,de),De.reversedDepthBuffer&&g&&Pt.buffers.depth.setReversed(!0),z=G.createFramebuffer(),J=G.createFramebuffer(),et=G.createFramebuffer(),We=new im(G),te=new y0,ee=new U0(G,de,Pt,te,De,Et,We),C=new jp(N),M=new ef(G),It=new Vp(G,M),Z=new em(G,M,We,It),vt=new rm(G,Z,M,It,We),F=new sm(G,De,ee),at=new Wp(te),ft=new v0(N,C,de,De,It,at),_t=new k0(N,te),st=new S0,ct=new R0(de),Lt=new kp(N,C,Pt,vt,y,c),At=new D0(N,vt,De),Ct=new V0(G,We,De,Pt),it=new Gp(G,de,We),yt=new nm(G,de,We),We.programs=ft.programs,N.capabilities=De,N.extensions=de,N.properties=te,N.renderLists=st,N.shadowMap=At,N.state=Pt,N.info=We}w!==bn&&(k=new om(w,e.width,e.height,o,s,r));let St=new ec(N,G);this.xr=St,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=de.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=de.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(S){S===void 0||S===Nt||(Nt=S,this.setSize(Wt,Vt,!1))},this.getSize=function(S){return S.set(Wt,Vt)},this.setSize=function(S,B,tt=!0){if(St.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=S,Vt=B,e.width=Math.floor(S*Nt),e.height=Math.floor(B*Nt),tt===!0&&(e.style.width=S+"px",e.style.height=B+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.getDrawingBufferSize=function(S){return S.set(Wt*Nt,Vt*Nt).floor()},this.setDrawingBufferSize=function(S,B,tt){Wt=S,Vt=B,Nt=tt,e.width=Math.floor(S*tt),e.height=Math.floor(B*tt),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,B)},this.setEffects=function(S){if(w===bn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let B=0;B<S.length;B++)if(S[B].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Bt)},this.getViewport=function(S){return S.copy(Jt)},this.setViewport=function(S,B,tt,l){S.isVector4?Jt.set(S.x,S.y,S.z,S.w):Jt.set(S,B,tt,l),Pt.viewport(Bt.copy(Jt).multiplyScalar(Ye()).round())},this.getScissor=function(S){return S.copy(be)},this.setScissor=function(S,B,tt,l){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,B,tt,l),Pt.scissor(zt.copy(be).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(S){Pt.setScissorTest(Le=S)},this.setOpaqueSort=function(S){ae=S},this.setTransparentSort=function(S){ye=S},this.getClearColor=function(S){return S.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(S=!0,B=!0,tt=!0){let l=0;if(S){let u=!1;if(mt!==null){let x=mt.texture.format;u=_.has(x)}if(u){let x=mt.texture.type,E=f.has(x),b=Lt.getClearColor(),R=Lt.getClearAlpha(),L=b.r,O=b.g,W=b.b;E?(I[0]=L,I[1]=O,I[2]=W,I[3]=R,G.clearBufferuiv(G.COLOR,0,I)):(U[0]=L,U[1]=O,U[2]=W,U[3]=R,G.clearBufferiv(G.COLOR,0,U))}else l|=G.COLOR_BUFFER_BIT}B&&(l|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(l|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),l!==0&&G.clear(l)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),q=S},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),k!==null&&k.dispose(),Lt.dispose(),st.dispose(),ct.dispose(),ee.dispose(),te.dispose(),C.dispose(),vt.dispose(),Z.dispose(),It.dispose(),Ct.dispose(),ft.dispose(),St.dispose(),St.removeEventListener("sessionstart",qn),St.removeEventListener("sessionend",br),oi.stop()};function le(S){S.preventDefault(),zl("WebGLRenderer: Context Lost."),H=!0}function Yt(){zl("WebGLRenderer: Context Restored."),H=!1;let S=We.autoReset,B=At.enabled,tt=At.autoUpdate,l=At.needsUpdate,u=At.type;Qt(),We.autoReset=S,At.enabled=B,At.autoUpdate=tt,At.needsUpdate=l,At.type=u}function Ut(S){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function fe(S){let B=S.target;B.removeEventListener("dispose",fe),Ge(B)}function Ge(S){xn(S),te.remove(S)}function xn(S){let B=te.get(S).programs;B!==void 0&&(B.forEach(function(tt){ft.releaseProgram(tt)}),(S.isShaderMaterial||S.isNodeMaterial)&&ft.releaseShaderCache(S))}this.renderBufferDirect=function(S,B,tt,l,u,x){B===null&&(B=Be);let E=u.isMesh&&u.matrixWorld.determinantAffine()<0,b=Lo(S,B,tt,l,u);Pt.setMaterial(l,E);let R=tt.index,L=1;if(l.wireframe===!0){if(R=Z.getWireframeAttribute(tt),R===void 0)return;L=2}let O=tt.drawRange,W=tt.attributes.position,X=O.start*L,$=(O.start+O.count)*L;x!==null&&(X=Math.max(X,x.start*L),$=Math.min($,(x.start+x.count)*L)),R!==null?(X=Math.max(X,0),$=Math.min($,R.count)):W!=null&&(X=Math.max(X,0),$=Math.min($,W.count));let K=$-X;if(K<0||K===1/0)return;It.setup(u,l,b,tt,R);let V,nt=it;if(R!==null&&(V=M.get(R),nt=yt,nt.setIndex(V)),u.isMesh)l.wireframe===!0?(Pt.setLineWidth(l.wireframeLinewidth*Ye()),nt.setMode(G.LINES)):nt.setMode(G.TRIANGLES);else if(u.isLine){let ot=l.linewidth;ot===void 0&&(ot=1),Pt.setLineWidth(ot*Ye()),u.isLineSegments?nt.setMode(G.LINES):u.isLineLoop?nt.setMode(G.LINE_LOOP):nt.setMode(G.LINE_STRIP)}else u.isPoints?nt.setMode(G.POINTS):u.isSprite&&nt.setMode(G.TRIANGLES);if(u.isBatchedMesh)if(de.get("WEBGL_multi_draw"))nt.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else{let ot=u._multiDrawStarts,Y=u._multiDrawCounts,rt=u._multiDrawCount,pt=R?M.get(R).bytesPerElement:1,Tt=te.get(l).currentProgram.getUniforms();for(let bt=0;bt<rt;bt++)Tt.setValue(G,"_gl_DrawID",bt),nt.render(ot[bt]/pt,Y[bt])}else if(u.isInstancedMesh)nt.renderInstances(X,K,u.count);else if(tt.isInstancedBufferGeometry){let ot=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Y=Math.min(tt.instanceCount,ot);nt.renderInstances(X,K,Y)}else nt.render(X,K)};function es(S,B,tt,l){q!==null&&S.isNodeMaterial&&q.setObject(l,S),Ie===!0&&at.setState(S,tt,!1),S.transparent===!0&&S.side===Dn&&S.forceSinglePass===!1?(S.side=pn,S.needsUpdate=!0,je(S,B,l),S.side=Oi,S.needsUpdate=!0,je(S,B,l),S.side=Dn):je(S,B,l)}this.compile=function(S,B,tt=null){tt===null&&(tt=S),q!==null&&q.renderStart(S,B,tt),A=ct.get(tt),A.init(B),T.push(A),tt.traverseVisible(function(u){u.isLight&&u.layers.test(B.layers)&&(A.pushLight(u),u.castShadow&&A.pushShadow(u))}),S!==tt&&S.traverseVisible(function(u){u.isLight&&u.layers.test(B.layers)&&(A.pushLight(u),u.castShadow&&A.pushShadow(u))}),A.setupLights(),q!==null&&q.updateLights(A.state.lightsArray),an=this.localClippingEnabled,Ie=at.init(this.clippingPlanes,an),Ie===!0&&at.setGlobalState(this.clippingPlanes,B),q!==null&&At.render(A.state.shadowsArray,tt,B);let l=new Set;return S.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let x=u.material;if(x)if(Array.isArray(x))for(let E=0;E<x.length;E++){let b=x[E];es(b,tt,B,u),l.add(b)}else es(x,tt,B,u),l.add(x)}),A=T.pop(),q!==null&&q.renderEnd(),l},this.compileAsync=function(S,B,tt=null){let l=this.compile(S,B,tt);return new Promise(u=>{function x(){if(l.forEach(function(E){let R=te.get(E).currentProgram;(R===void 0||R.isReady())&&l.delete(E)}),l.size===0){u(S);return}setTimeout(x,10)}de.get("KHR_parallel_shader_compile")!==null?x():setTimeout(x,10)})};let wi=null;function Po(S){wi&&wi(S)}function qn(){oi.stop()}function br(){oi.start()}let oi=new Hh;oi.setAnimationLoop(Po),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(S){wi=S,St.setAnimationLoop(S),S===null?oi.stop():oi.start()},St.addEventListener("sessionstart",qn),St.addEventListener("sessionend",br),this.render=function(S,B){if(B!==void 0&&B.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;q!==null&&q.renderStart(S,B);let tt=St.enabled===!0&&St.isPresenting===!0,l=k!==null&&(mt===null||tt)&&k.begin(N,mt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(B),B=St.getCamera()),S.isScene===!0&&S.onBeforeRender(N,S,B,mt),A=ct.get(S,T.length),A.init(B),A.state.textureUnits=ee.getTextureUnits(),T.push(A),we.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?qe.setFromArrayCamera(B):ge.setFromProjectionMatrix(we,Ln,B.reversedDepth),an=this.localClippingEnabled,Ie=at.init(this.clippingPlanes,an),D=st.get(S,m.length),D.init(),m.push(D),this.info.render.frame++,St.enabled===!0&&St.isPresenting===!0){let E=N.xr.getDepthSensingMesh();E!==null&&ns(E,B,-1/0,N.sortObjects)}ns(S,B,0,N.sortObjects),D.finish(),q!==null&&q.updateLights(A.state.lightsArray),N.sortObjects===!0&&D.sort(ae,ye),He=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,He&&Lt.addToRenderList(D,S),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&at.beginShadows();let u=A.state.shadowsArray;if(At.render(u,S,B),Ie===!0&&at.endShadows(),(l&&k.hasRenderPass())===!1){let E=D.opaque,b=D.transmissive;if(A.setupLights(),B.isArrayCamera){let R=B.cameras;if(b.length>0)for(let L=0,O=R.length;L<O;L++){let W=R[L];Gi(E,b,S,W)}He&&Lt.render(S);for(let L=0,O=R.length;L<O;L++){let W=R[L];Us(D,S,W,W.viewport)}}else b.length>0&&Gi(E,b,S,B),He&&Lt.render(S),Us(D,S,B)}mt!==null&&Q===0&&(ee.updateMultisampleRenderTarget(mt),ee.updateRenderTargetMipmap(mt)),l&&k.end(N),S.isScene===!0&&S.onAfterRender(N,S,B),It.resetDefaultState(),lt=-1,gt=null,T.pop(),T.length>0?(A=T[T.length-1],ee.setTextureUnits(A.state.textureUnits),Ie===!0&&at.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,m.pop(),m.length>0?D=m[m.length-1]:D=null,q!==null&&q.renderEnd()};function ns(S,B,tt,l){if(S.visible===!1)return;if(S.layers.test(B.layers)){if(S.isGroup)tt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(B);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let E=B.isArrayCamera?qe:ge;if(!S.frustumCulled||S.intersectsFrustum(E)){l&&Pe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(we);let b=vt.update(S),R=S.material;R.visible&&D.push(S,b,R,tt,Pe.z,null,B)}}else if(S.isMesh||S.isLine||S.isPoints){let E=B.isArrayCamera?qe:ge;if(!S.frustumCulled||S.intersectsFrustum(E)){let b=vt.update(S),R=S.material;if(l&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Pe.copy(S.boundingSphere.center)):(b.boundingSphere===null&&b.computeBoundingSphere(),Pe.copy(b.boundingSphere.center)),Pe.applyMatrix4(S.matrixWorld).applyMatrix4(we)),Array.isArray(R)){let L=b.groups;for(let O=0,W=L.length;O<W;O++){let X=L[O],$=R[X.materialIndex];$&&$.visible&&D.push(S,b,$,tt,Pe.z,X,B)}}else R.visible&&D.push(S,b,R,tt,Pe.z,null,B)}}}let x=S.children;for(let E=0,b=x.length;E<b;E++)ns(x[E],B,tt,l)}function Us(S,B,tt,l){let{opaque:u,transmissive:x,transparent:E}=S;A.setupLightsView(tt),Ie===!0&&at.setGlobalState(N.clippingPlanes,tt),l&&Pt.viewport(Bt.copy(l)),u.length>0&&li(u,B,tt),x.length>0&&li(x,B,tt),E.length>0&&li(E,B,tt),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Gi(S,B,tt,l){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[l.id]===void 0){let X=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[l.id]=new En(1,1,{generateMipmaps:!0,type:X?Wn:bn,minFilter:Qi,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let x=A.state.transmissionRenderTarget[l.id],E=l.viewport||Bt;x.setSize(E.z*N.transmissionResolutionScale,E.w*N.transmissionResolutionScale);let b=N.getRenderTarget(),R=N.getActiveCubeFace(),L=N.getActiveMipmapLevel();N.setRenderTarget(x),N.getClearColor(ut),Ft=N.getClearAlpha(),Ft<1&&N.setClearColor(16777215,.5),N.clear(),He&&Lt.render(tt);let O=N.toneMapping;N.toneMapping=ii;let W=l.viewport;if(l.viewport!==void 0&&(l.viewport=void 0),A.setupLightsView(l),Ie===!0&&at.setGlobalState(N.clippingPlanes,l),li(S,tt,l),ee.updateMultisampleRenderTarget(x),ee.updateRenderTargetMipmap(x),de.has("WEBGL_multisampled_render_to_texture")===!1){let X=!1;for(let $=0,K=B.length;$<K;$++){let V=B[$],{object:nt,geometry:ot,material:Y,group:rt}=V;if(Y.side===Dn&&nt.layers.test(l.layers)){let pt=Y.side;Y.side=pn,Y.needsUpdate=!0,Re(nt,tt,l,ot,Y,rt),Y.side=pt,Y.needsUpdate=!0,X=!0}}X===!0&&(ee.updateMultisampleRenderTarget(x),ee.updateRenderTargetMipmap(x))}N.setRenderTarget(b,R,L),N.setClearColor(ut,Ft),W!==void 0&&(l.viewport=W),N.toneMapping=O}function li(S,B,tt){let l=B.isScene===!0?B.overrideMaterial:null;for(let u=0,x=S.length;u<x;u++){let E=S[u],{object:b,geometry:R,group:L}=E,O=E.material;O.allowOverride===!0&&l!==null&&(O=l),b.layers.test(tt.layers)&&Re(b,B,tt,R,O,L)}}function Re(S,B,tt,l,u,x){q!==null&&u.isNodeMaterial&&q.setObject(S,u),S.onBeforeRender(N,B,tt,l,u,x),S.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),u.onBeforeRender(N,B,tt,l,S,x),u.transparent===!0&&u.side===Dn&&u.forceSinglePass===!1?(u.side=pn,u.needsUpdate=!0,N.renderBufferDirect(tt,B,l,u,S,x),u.side=Oi,u.needsUpdate=!0,N.renderBufferDirect(tt,B,l,u,S,x),u.side=Dn):N.renderBufferDirect(tt,B,l,u,S,x),S.onAfterRender(N,B,tt,l,u,x)}function is(S){let B=0;for(let tt of S)tt.texture!==null&&B++;return B}function je(S,B,tt){B.isScene!==!0&&(B=Be);let l=te.get(S),u=A.state.lights,x=A.state.shadowsArray,E=u.state.version,b=ft.getParameters(S,u.state,x,B,tt,A.state.lightProbeGridArray),R=ft.getProgramCacheKey(b),L=l.programs;l.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,l.fog=B.fog;let O=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;l.envMap=C.get(S.envMap||l.environment,O),l.envMapRotation=l.environment!==null&&S.envMap===null?B.environmentRotation:S.envMapRotation,L===void 0&&(S.addEventListener("dispose",fe),L=new Map,l.programs=L,l.programVariants=new Map);let W=L.get(R);if(W!==void 0){if(l.currentProgram===W&&l.lightsStateVersion===E)return Tr(S,b),W}else b.uniforms=ft.getUniforms(S),q!==null&&S.isNodeMaterial&&q.build(S,tt,b),S.onBeforeCompile(b,N),W=ft.acquireProgram(b,R),L.set(R,W),l.uniforms=b.uniforms;let X=l.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(X.clippingPlanes=at.uniform),Tr(S,b),l.needsLights=Do(S),l.lightsStateVersion=E,l.needsLights&&(X.ambientLightColor.value=u.state.ambient,X.sunLights.value=u.state.sun,X.sunLightShadows.value=u.state.sunShadow,X.directionalLights.value=u.state.directional,X.directionalLightShadows.value=u.state.directionalShadow,X.spotLights.value=u.state.spot,X.spotLightShadows.value=u.state.spotShadow,X.rectAreaLights.value=u.state.rectArea,X.ltc_1.value=u.state.rectAreaLTC1,X.ltc_2.value=u.state.rectAreaLTC2,X.pointLights.value=u.state.point,X.pointLightShadows.value=u.state.pointShadow,X.hemisphereLights.value=u.state.hemi,X.sunShadowMatrix.value=u.state.sunShadowMatrix,X.sunShadowCascade.value=u.state.sunShadowCascade,X.directionalShadowMatrix.value=u.state.directionalShadowMatrix,X.spotLightMatrix.value=u.state.spotLightMatrix,X.spotLightMap.value=u.state.spotLightMap,X.pointShadowMatrix.value=u.state.pointShadowMatrix),l.numLightProbeGrids=is(A.state.lightProbeGridArray),l.currentProgram=W,l.uniformsList=null,W}function Ti(S,B,tt,l,u){let x=te.get(S),E=x.currentProgram.id+","+l+","+u,b=x.programVariants.get(E);return b===void 0?(b=je(S,B,tt),x.programVariants.set(E,b)):(x.currentProgram=b,x.uniformsList=null,x.outputColorSpace=l,x.toneMapping=u),b}function wr(S){if(S.uniformsList===null){let B=S.currentProgram.getUniforms();S.uniformsList=Ls.seqWithValue(B.seq,S.uniforms)}return S.uniformsList}function Tr(S,B){let tt=te.get(S);tt.outputColorSpace=B.outputColorSpace,tt.batching=B.batching,tt.batchingColor=B.batchingColor,tt.instancing=B.instancing,tt.instancingColor=B.instancingColor,tt.instancingMorph=B.instancingMorph,tt.skinning=B.skinning,tt.morphTargets=B.morphTargets,tt.morphNormals=B.morphNormals,tt.morphColors=B.morphColors,tt.morphTargetsCount=B.morphTargetsCount,tt.numClippingPlanes=B.numClippingPlanes,tt.numIntersection=B.numClipIntersection,tt.vertexAlphas=B.vertexAlphas,tt.vertexTangents=B.vertexTangents,tt.toneMapping=B.toneMapping}function Lo(S,B,tt,l,u){B.isScene!==!0&&(B=Be),ee.resetTextureUnits();let x=B.fog,E=l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial?B.environment:null,b=mt===null?N.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:Me.workingColorSpace,R=l.isMeshStandardMaterial||l.isMeshLambertMaterial&&!l.envMap||l.isMeshPhongMaterial&&!l.envMap,L=C.get(l.envMap||E,R),O=l.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,W=!!tt.attributes.tangent&&(!!l.normalMap||l.anisotropy>0),X=!!tt.morphAttributes.position,$=!!tt.morphAttributes.normal,K=!!tt.morphAttributes.color,V=ii;l.toneMapped&&(mt===null||mt.isXRRenderTarget===!0)&&(V=N.toneMapping);let nt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ot=nt!==void 0?nt.length:0,Y=te.get(l),rt=A.state.lights;if(Ie===!0&&(an===!0||S!==gt)){let xt=S===gt&&l.id===lt;at.setState(l,S,xt)}let pt=!1,Tt=!1;l.version===Y.__version?Y.needsLights&&Y.lightsStateVersion!==rt.state.version||u.isBatchedMesh&&Y.batching===!1||!u.isBatchedMesh&&Y.batching===!0||u.isBatchedMesh&&Y.batchingColor===!0&&u._colorsTexture===null||u.isBatchedMesh&&Y.batchingColor===!1&&u._colorsTexture!==null||u.isInstancedMesh&&Y.instancing===!1||!u.isInstancedMesh&&Y.instancing===!0||u.isSkinnedMesh&&Y.skinning===!1||!u.isSkinnedMesh&&Y.skinning===!0||u.isInstancedMesh&&Y.instancingColor===!0&&u.instanceColor===null||u.isInstancedMesh&&Y.instancingColor===!1&&u.instanceColor!==null||u.isInstancedMesh&&Y.instancingMorph===!0&&u.morphTexture===null||u.isInstancedMesh&&Y.instancingMorph===!1&&u.morphTexture!==null||Y.envMap!==L||l.fog===!0&&Y.fog!==x||Y.numClippingPlanes!==void 0&&(Y.numClippingPlanes!==at.numPlanes||Y.numIntersection!==at.numIntersection)||Y.vertexAlphas!==O||Y.vertexTangents!==W||Y.morphTargets!==X||Y.morphNormals!==$||Y.morphColors!==K||Y.morphTargetsCount!==ot||Y.numLightProbeGrids!==is(A.state.lightProbeGridArray)?pt=!0:(Y.outputColorSpace!==b||Y.toneMapping!==V)&&(Tt=!0):(pt=!0,Y.__version=l.version);let bt=Y.currentProgram;(pt===!0||Tt===!0)&&(bt=Tt===!0?Ti(l,B,u,b,V):je(l,B,u),q&&l.isNodeMaterial&&q.onUpdateProgram(l,bt,Y));let kt=!1,Gt=!1,jt=!1,Dt=bt.getUniforms(),dt=Y.uniforms;if(Pt.useProgram(bt.program)&&(kt=!0,Gt=!0,jt=!0),l.id!==lt&&(lt=l.id,Gt=!0),kt||gt!==S){Pt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Dt.setValue(G,"projectionMatrix",S.projectionMatrix),Dt.setValue(G,"viewMatrix",S.matrixWorldInverse);let qt=Dt.map.cameraPosition;qt!==void 0&&qt.setValue(G,_n.setFromMatrixPosition(S.matrixWorld)),De.logarithmicDepthBuffer&&Dt.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(l.isMeshPhongMaterial||l.isMeshToonMaterial||l.isMeshLambertMaterial||l.isMeshBasicMaterial||l.isMeshStandardMaterial||l.isShaderMaterial)&&Dt.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),gt!==S&&(gt=S,Gt=!0,jt=!0)}if(Y.needsLights&&(rt.state.sunShadowMap.length>0&&Dt.setValue(G,"sunShadowMap",rt.state.sunShadowMap,ee),rt.state.directionalShadowMap.length>0&&Dt.setValue(G,"directionalShadowMap",rt.state.directionalShadowMap,ee),rt.state.spotShadowMap.length>0&&Dt.setValue(G,"spotShadowMap",rt.state.spotShadowMap,ee),rt.state.pointShadowMap.length>0&&Dt.setValue(G,"pointShadowMap",rt.state.pointShadowMap,ee)),u.isSkinnedMesh){Dt.setOptional(G,u,"bindMatrix"),Dt.setOptional(G,u,"bindMatrixInverse");let xt=u.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),Dt.setValue(G,"boneTexture",xt.boneTexture,ee))}u.isBatchedMesh&&(Dt.setOptional(G,u,"batchingTexture"),Dt.setValue(G,"batchingTexture",u._matricesTexture,ee),Dt.setOptional(G,u,"batchingIdTexture"),Dt.setValue(G,"batchingIdTexture",u._indirectTexture,ee),Dt.setOptional(G,u,"batchingColorTexture"),u._colorsTexture!==null&&Dt.setValue(G,"batchingColorTexture",u._colorsTexture,ee));let Rt=tt.morphAttributes;if((Rt.position!==void 0||Rt.normal!==void 0||Rt.color!==void 0)&&F.update(u,tt,bt),(Gt||Y.receiveShadow!==u.receiveShadow)&&(Y.receiveShadow=u.receiveShadow,Dt.setValue(G,"receiveShadow",u.receiveShadow)),(l.isMeshStandardMaterial||l.isMeshLambertMaterial||l.isMeshPhongMaterial)&&l.envMap===null&&B.environment!==null&&(dt.envMapIntensity.value=B.environmentIntensity),dt.dfgLUT!==void 0&&(dt.dfgLUT.value=H0()),Gt){if(Dt.setValue(G,"toneMappingExposure",N.toneMappingExposure),Y.needsLights&&Ai(dt,jt),x&&l.fog===!0&&_t.refreshFogUniforms(dt,x),_t.refreshMaterialUniforms(dt,l,Nt,Vt,A.state.transmissionRenderTarget[S.id]),Y.needsLights&&Y.numLightProbeGrids>0){let xt=P,qt=0;for(let ne of A.state.lightProbeGridArray)ne.texture!==null&&(xt.textures[qt]=ne.texture,xt.min[qt]=ne.boundingBox.min,xt.max[qt]=ne.boundingBox.max,xt.resolution[qt]=ne.resolution,xt.intensity[qt]=ne.intensity,qt++);for(let ne in xt)xt[ne].length=qt;dt.probesSH.value=xt.textures,dt.probesMin.value=xt.min,dt.probesMax.value=xt.max,dt.probesResolution.value=xt.resolution,dt.probesIntensity.value=xt.intensity}Ls.upload(G,wr(Y),dt,ee)}if(l.isShaderMaterial&&l.uniformsNeedUpdate===!0&&(Ls.upload(G,wr(Y),dt,ee),l.uniformsNeedUpdate=!1),l.isSpriteMaterial&&Dt.setValue(G,"center",u.center),Dt.setValue(G,"modelViewMatrix",u.modelViewMatrix),Dt.setValue(G,"normalMatrix",u.normalMatrix),Dt.setValue(G,"modelMatrix",u.matrixWorld),l.uniformsGroups!==void 0){let xt=l.uniformsGroups;for(let qt=0,ne=xt.length;qt<ne;qt++){let Te=xt[qt];Ct.update(Te,bt),Ct.bind(Te,bt)}}return bt}function Ai(S,B){S.ambientLightColor.needsUpdate=B,S.sunLights.needsUpdate=B,S.sunLightShadows.needsUpdate=B,S.directionalLights.needsUpdate=B,S.directionalLightShadows.needsUpdate=B,S.pointLights.needsUpdate=B,S.pointLightShadows.needsUpdate=B,S.spotLights.needsUpdate=B,S.spotLightShadows.needsUpdate=B,S.rectAreaLights.needsUpdate=B,S.hemisphereLights.needsUpdate=B}function Do(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return mt},this.setRenderTargetTextures=function(S,B,tt){let l=te.get(S);l.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,l.__autoAllocateDepthBuffer===!1&&(l.__useRenderToTexture=!1),te.get(S.texture).__webglTexture=B,te.get(S.depthTexture).__webglTexture=l.__autoAllocateDepthBuffer?void 0:tt,l.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,B){let tt=te.get(S);tt.__webglFramebuffer=B,tt.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(S,B=0,tt=0){mt=S,ht=B,Q=tt;let l=null,u=!1,x=!1;if(S){let b=te.get(S);if(b.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(G.FRAMEBUFFER,b.__webglFramebuffer),Bt.copy(S.viewport),zt.copy(S.scissor),ue=S.scissorTest,Pt.viewport(Bt),Pt.scissor(zt),Pt.setScissorTest(ue),lt=-1;return}else if(b.__webglFramebuffer===void 0)ee.setupRenderTarget(S);else if(b.__hasExternalTextures)ee.rebindTextures(S,te.get(S.texture).__webglTexture,te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let O=S.depthTexture;if(b.__boundDepthTexture!==O){if(O!==null&&te.has(O)&&(S.width!==O.image.width||S.height!==O.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(S)}}let R=S.texture;(R.isData3DTexture||R.isDataArrayTexture||R.isCompressedArrayTexture)&&(x=!0);let L=te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(L[B])?l=L[B][tt]:l=L[B],u=!0):S.samples>0&&ee.useMultisampledRTT(S)===!1?l=te.get(S).__webglMultisampledFramebuffer:Array.isArray(L)?l=L[tt]:l=L,Bt.copy(S.viewport),zt.copy(S.scissor),ue=S.scissorTest}else Bt.copy(Jt).multiplyScalar(Nt).round(),zt.copy(be).multiplyScalar(Nt).round(),ue=Le;if(tt!==0&&(l=z),Pt.bindFramebuffer(G.FRAMEBUFFER,l)&&Pt.drawBuffers(S,l),Pt.viewport(Bt),Pt.scissor(zt),Pt.setScissorTest(ue),u){let b=te.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,b.__webglTexture,tt)}else if(x){let b=B;for(let R=0;R<S.textures.length;R++){let L=te.get(S.textures[R]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+R,L.__webglTexture,tt,b)}}else if(S!==null&&tt!==0){let b=te.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,b.__webglTexture,tt)}lt=-1};function Ar(S){let B=te.get(S);return(B.__readFormat!==S.format||B.__readType!==S.type)&&(B.__readFormat=S.format,B.__readType=S.type,B.__formatReadable=De.textureFormatReadable(S.format),B.__typeReadable=De.textureTypeReadable(S.type)),B}this.readRenderTargetPixels=function(S,B,tt,l,u,x,E,b=0){if(!(S&&S.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let R=te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&E!==void 0&&(R=R[E]),Array.isArray(R)&&(R=R[0]),R){let L=Pt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,R);try{let O=S.textures[b],W=O.format,X=O.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+b);let $=Ar(O);if($.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=S.width-l&&tt>=0&&tt<=S.height-u&&G.readPixels(B,tt,l,u,Et.convert(W),Et.convert(X),x)}finally{Pt.bindFramebuffer(G.READ_FRAMEBUFFER,L)}}},this.readRenderTargetPixelsAsync=async function(S,B,tt,l,u,x,E,b=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let R=te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&E!==void 0&&(R=R[E]),Array.isArray(R)&&(R=R[0]),R)if(B>=0&&B<=S.width-l&&tt>=0&&tt<=S.height-u){let L=Pt.getBoundFramebuffer(G.READ_FRAMEBUFFER);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,R);let O=S.textures[b],W=O.format,X=O.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+b);let $=Ar(O);if($.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let K=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,K),G.bufferData(G.PIXEL_PACK_BUFFER,x.byteLength,G.STREAM_READ),G.readPixels(B,tt,l,u,Et.convert(W),Et.convert(X),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Pt.bindFramebuffer(G.READ_FRAMEBUFFER,L);let V=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await gh(G,V,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,K),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,x),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(K),G.deleteSync(V),x}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,B=null,tt=0){let l=Math.pow(2,-tt),u=Math.floor(S.image.width*l),x=Math.floor(S.image.height*l),E=B!==null?B.x:0,b=B!==null?B.y:0;ee.setTexture2D(S,0),Pt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,E,b,u,x),Pt.unbindTexture()},this.copyTextureToTexture=function(S,B,tt=null,l=null,u=0,x=0){let E,b,R,L,O,W,X,$,K,V=S.isCompressedTexture?S.mipmaps[x]:S.image;if(tt!==null)E=tt.max.x-tt.min.x,b=tt.max.y-tt.min.y,R=tt.isBox3?tt.max.z-tt.min.z:1,L=tt.min.x,O=tt.min.y,W=tt.isBox3?tt.min.z:0;else{let Dt=Math.pow(2,-u);E=Math.floor(S.width*Dt),b=Math.floor(S.height*Dt),S.isDataArrayTexture?R=V.depth:S.isData3DTexture?R=Math.floor(V.depth*Dt):R=1,L=0,O=0,W=0}l!==null?(X=l.x,$=l.y,K=l.z):(X=0,$=0,K=0);let nt=Et.convert(B.format),ot=Et.convert(B.type),Y;B.isData3DTexture?(ee.setTexture3D(B,0),Y=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ee.setTexture2DArray(B,0),Y=G.TEXTURE_2D_ARRAY):(ee.setTexture2D(B,0),Y=G.TEXTURE_2D),Pt.activeTexture(G.TEXTURE0),Pt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),Pt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Pt.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let rt=Pt.getParameter(G.UNPACK_ROW_LENGTH),pt=Pt.getParameter(G.UNPACK_IMAGE_HEIGHT),Tt=Pt.getParameter(G.UNPACK_SKIP_PIXELS),bt=Pt.getParameter(G.UNPACK_SKIP_ROWS),kt=Pt.getParameter(G.UNPACK_SKIP_IMAGES);Pt.pixelStorei(G.UNPACK_ROW_LENGTH,V.width),Pt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,V.height),Pt.pixelStorei(G.UNPACK_SKIP_PIXELS,L),Pt.pixelStorei(G.UNPACK_SKIP_ROWS,O),Pt.pixelStorei(G.UNPACK_SKIP_IMAGES,W);let Gt=S.isDataArrayTexture||S.isData3DTexture,jt=B.isDataArrayTexture||B.isData3DTexture;if(S.isDepthTexture){let Dt=te.get(S),dt=te.get(B),Rt=te.get(Dt.__renderTarget),xt=te.get(dt.__renderTarget);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,Rt.__webglFramebuffer),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let qt=0;qt<R;qt++)Gt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.get(S).__webglTexture,u,W+qt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.get(B).__webglTexture,x,K+qt)),G.blitFramebuffer(L,O,L+E,O+b,X,$,X+E,$+b,G.DEPTH_BUFFER_BIT,G.NEAREST);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(u!==0||S.isRenderTargetTexture||te.has(S)){let Dt=te.get(S),dt=te.get(B);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,J),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,et);for(let Rt=0;Rt<R;Rt++)Gt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dt.__webglTexture,u,W+Rt):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dt.__webglTexture,u),jt?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dt.__webglTexture,x,K+Rt):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,dt.__webglTexture,x),u!==0?G.blitFramebuffer(L,O,L+E,O+b,X,$,X+E,$+b,G.COLOR_BUFFER_BIT,G.NEAREST):jt?G.copyTexSubImage3D(Y,x,X,$,K+Rt,L,O,E,b):G.copyTexSubImage2D(Y,x,X,$,L,O,E,b);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else jt?S.isDataTexture||S.isData3DTexture?G.texSubImage3D(Y,x,X,$,K,E,b,R,nt,ot,V.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Y,x,X,$,K,V.width,V.height,R,nt,V.data):G.texSubImage3D(Y,x,X,$,K,E,b,R,nt,ot,V):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,x,X,$,E,b,nt,ot,V.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,x,X,$,V.width,V.height,nt,V.data):G.texSubImage2D(G.TEXTURE_2D,x,X,$,E,b,nt,ot,V);Pt.pixelStorei(G.UNPACK_ROW_LENGTH,rt),Pt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,pt),Pt.pixelStorei(G.UNPACK_SKIP_PIXELS,Tt),Pt.pixelStorei(G.UNPACK_SKIP_ROWS,bt),Pt.pixelStorei(G.UNPACK_SKIP_IMAGES,kt),x===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Y),Pt.unbindTexture()},this.initRenderTarget=function(S){te.get(S).__webglFramebuffer===void 0&&ee.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ee.setTextureCube(S,0):S.isData3DTexture?ee.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ee.setTexture2DArray(S,0):ee.setTexture2D(S,0),Pt.unbindTexture()},this.resetState=function(){ht=0,Q=0,mt=null,Pt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Sr=du(eu()),W0={F:[.35,.47,3.05],r:[.35,.47,3.05],b:[.35,.68,3.05],M:[.35,.58,3.35],V:[3,2.45,2.75]},X0={F:1.46,r:1.7,b:1.62,M:1.78,V:1.62},q0={M:[.1,.42,0],V:[-1,.1,0],r:[.1,.6,0]},rc=36,Y0=1/3e4,nu=.43;var Si,Vi,bi,gn,mn,Mi={},Io={},iu,ic=0,Co=i=>new Promise((t,e)=>new nr().load(i,n=>{n.colorSpace=ln,t(n)},void 0,e));async function Z0(i){let[t,e,n,s,r]=await Promise.all([fetch(i+"modelli.json?2").then(y=>y.json()),fetch(i+"modelli.bin?2").then(y=>y.arrayBuffer()),Co(i+"grafica.webp"),Co(i+"jeansF.webp"),Co(i+"jeansR.webp")]);Si=new Ao({antialias:!0,powerPreference:"low-power"}),Si.toneMapping=cr,Si.toneMappingExposure=1.05,Si.shadowMap.enabled=!0,Si.shadowMap.type=Da,Vi=new Xs,bi=new cn(40,1,.05,80);for(let y of[s,r])y.wrapS=ys,y.anisotropy=4;n.anisotropy=4,Vi.add(new sr("#a9c0ec","#8d7c6c",1.25)),gn=new or("#ffd6a0",5),gn.castShadow=!0,gn.shadow.mapSize.set(1024,1024),gn.shadow.radius=3,gn.shadow.bias=-5e-4,gn.shadow.normalBias=.004,Object.assign(gn.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.5,far:9}),Vi.add(gn,gn.target);let a=y=>{let w=new tr({roughness:y.r,metalness:y.m*.75,side:Dn});return y.n==="grafica"?w.map=n:y.n==="jeansF"?w.map=s:y.n==="jeansR"?w.map=r:w.color.setRGB(...y.c),w},o=(y,w)=>{let _=new Int16Array(e,y,w*4),f=new Float32Array(w*3);for(let I=0;I<w;I++)for(let U=0;U<3;U++)f[I*3+U]=_[I*4+U]*Y0;return f},c=y=>{let w=new jn;w.molli=[];for(let _ of t[y]){let f=new Gn,I=o(_.p,_.v),U=new Int8Array(e,_.no,_.v*4),P=_.w!==void 0;if(f.setIndex(new Qe(new Uint16Array(e,_.ix,_.i),1)),f.setAttribute("uv",new Qe(new Uint16Array(e,_.uv,_.v*2),2,!0)),P){let A=new Float32Array(_.v*3);for(let k=0;k<_.v;k++)for(let N=0;N<3;N++)A[k*3+N]=U[k*4+N]/127;let m=new Qe(new Float32Array(I),3),T=new Qe(new Float32Array(A),3);m.setUsage(vo),T.setUsage(vo),f.setAttribute("position",m),f.setAttribute("normal",T),w.molli.push({P:I,P2:_.p2===void 0?null:o(_.p2,_.v),N:A,W:new Uint8Array(e,_.w,_.v*4),pa:m,na:T,n:_.v})}else f.setAttribute("position",new Qe(I,3)),f.setAttribute("normal",new Qe(U,4,!0)),_.p2!==void 0&&(f.morphAttributes.position=[new Qe(o(_.p2,_.v),3)]);let D=new dn(f,a(_));D.castShadow=D.receiveShadow=!0,D.frustumCulled=!1,w.add(D)}return Vi.add(w),w};mn={};for(let y of["tav","tf","fr","re","gf","gr","presaD","presaS","appoggioD","appoggioS","av","om"])mn[y]=c(y);mn.tr=mn.tf.clone(),Vi.add(mn.tr);let h=new js({color:"#0d0f22",opacity:.55}),d=new Ji({colorWrite:!1}),p=(y,w)=>{let _=new dn(w,h),f=new dn(w,d);return f.renderOrder=-.5,_.add(f),_.receiveShadow=!0,y.add(_),_},g=(y,w,_,f,I,U,P)=>p(y,new Di(w,_,f)).position.set(I,U,P);for(let y of"FrbMV"){let w=Mi[y]=new jn;Vi.add(w);let _=p(w,new xi(24,14));_.rotation.x=-Math.PI/2,_.position.z=2}let v=p(Mi.r,new Qs(.03,.03,2.4,16));v.rotation.z=Math.PI/2,v.position.y=.39;for(let y of[-.95,0,.95])g(Mi.r,.045,.37,.045,y,.185,0);g(Mi.b,1.9,.4,.8,0,.2,-.4),g(Mi.M,1.84,.18,1.7,0,.09,0);{let y=Sr.default.Q,w=40,_=new xi(10.4,1,1,w),f=_.attributes.position;for(let I=0;I<=w;I++)for(let U=0;U<2;U++){let P=y.A*(1-I/w);f.setXYZ(I*2+U,(U-.5)*10.4,y.R*(1-Math.cos(P)),y.R*(Math.sin(y.A)-Math.sin(P)))}_.computeVertexNormals(),p(Mi.V,_),g(Mi.V,10.4,.04,1.5,0,1.58,-.75)}}async function J0(i,t){if(Io[i])return;let e=await Co(`${t}fondale-${i}.webp?3`),n=30,s=2*n*Math.tan(X0[i]/2),r=new dn(new xi(s,s),new Ji({map:e,toneMapped:!1,depthWrite:!1,depthTest:!1})),a=new j(...W0[i]),o=new j(...q0[i]||[0,.42,0]);r.renderOrder=-1,bi.position.copy(a),bi.lookAt(o),r.quaternion.copy(bi.quaternion),r.position.copy(o).sub(a).normalize().multiplyScalar(n).add(a),Vi.add(r),Io[i]=r}var ac=new An,su=new An;function ki(i,t,e,n=0,s=0){ac.set(...i.q).slerp(su.set(...t.q),e);let{x:r,y:a,z:o,w:c}=ac,h=[1-2*(a*a+o*o),2*(r*a-o*c),2*(r*o+a*c),0,2*(r*a+o*c),1-2*(r*r+o*o),2*(a*o-r*c),0,2*(r*o-a*c),2*(a*o+r*c),1-2*(r*r+a*a),0];for(let d=0;d<3;d++)h[d*4+3]=i.p[d]+(t.p[d]-i.p[d])*e-h[d*4+1]*n-h[d*4+2]*s;return h}function sc(i,t,e){for(let{P:n,P2:s,N:r,W:a,pa:o,na:c,n:h}of i.molli){let d=o.array,p=c.array;for(let g=0;g<h;g++){let v=g*3,y=n[v],w=n[v+1],_=n[v+2];s&&e&&(y+=(s[v]-y)*e,w+=(s[v+1]-w)*e,_+=(s[v+2]-_)*e);let f=r[v],I=r[v+1],U=r[v+2],P=0,D=0,A=0,m=0,T=0,k=0;for(let N=0;N<t.length;N++){let H=a[g*4+N]/255;if(!H)continue;let q=t[N];P+=H*(q[0]*y+q[1]*w+q[2]*_+q[3]),D+=H*(q[4]*y+q[5]*w+q[6]*_+q[7]),A+=H*(q[8]*y+q[9]*w+q[10]*_+q[11]),m+=H*(q[0]*f+q[1]*I+q[2]*U),T+=H*(q[4]*f+q[5]*I+q[6]*U),k+=H*(q[8]*f+q[9]*I+q[10]*U)}d[v]=P,d[v+1]=D,d[v+2]=A,p[v]=m,p[v+1]=T,p[v+2]=k}o.needsUpdate=c.needsUpdate=!0}}var $0=(i,t)=>{let e=Sr.default.ripresa(i,t,rc);return{pos:new j(...e.pos),T:e.T,Z:e.Z}};async function K0(i,t,e="video/"){let n=++ic;await(iu||=Z0(e).catch(U=>{throw iu=null,U}));let s=Sr.default.film(t,rc),r=s.s;if(await J0(r,e),n!==ic||!i.isConnected)return null;for(let U in Io)Io[U].visible=U===r;for(let U in Mi)Mi[U].visible=U===r;let a=s.f,o=a.length,{pos:c,T:h,Z:d}=$0(a,r,t);gn.userData.d=new j(...r==="V"?[.42,.6,.62]:[-.55,.62,.56]).normalize();let p=Math.min(800,Math.round(i.clientWidth*Math.min(2,devicePixelRatio)));Si.setPixelRatio(1),Si.setSize(p,p,!1);let g=Si.domElement;g.style.cssText=`display:block;width:100%;height:100%;${s.specchio?"transform:scaleX(-1)":""}`,i.append(g);let v={vel:1,t:0,ferma:matchMedia("(prefers-reduced-motion:reduce)").matches,durata:s.durata,fasi:s.fasi},y=0;v.ferma&&(v.t=s.durata*.45);let w=(U,P,D,A)=>{U.position.set(...P.p.map((m,T)=>m+(D.p[T]-m)*A)),U.quaternion.copy(ac.set(...P.q).slerp(su.set(...D.q),A))},_=(U,P,D)=>(U||0)+((P||0)-(U||0))*D,f=()=>{let U=Math.min(o-1.001,v.t*rc),P=Math.floor(U),D=U-P,A=a[P],m=a[P+1];for(let N of["tav","tf","tr","fr","re"])w(mn[N],A[N],m[N],D);for(let N of["fr","re"])for(let H of mn[N].children)H.morphTargetInfluences&&(H.morphTargetInfluences[0]=_(A[N].f,m[N].f,D)/40);sc(mn.gf,[ki(A.of,m.of,D),ki(A.sf,m.sf,D),ki(A.cf,m.cf,D,nu)],_(A.sf.f,m.sf.f,D)),sc(mn.gr,[ki(A.or,m.or,D),ki(A.sr,m.sr,D),ki(A.cr,m.cr,D,nu)],_(A.sr.f,m.sr.f,D));let T=null;for(let N of["presa","appoggio"]){let H=A.mani.find(J=>J.tipo===N&&!J.ferma),q=m.mani.find(J=>J.tipo===N&&!J.ferma)||H,z=N[0];for(let J of"DS"){let et=mn[N+J],ht=!!H&&!!A["pa"+z]&&!!H.dx==(J==="D");if(et.visible=ht,ht){let Q=m["pa"+z]||A["pa"+z];sc(et,[ki(H,q,D),ki(A["pa"+z],Q,D,N==="presa"?-.002:.018,N==="presa"?.034:-.028)],0),T||=z}}}mn.av.visible=mn.om.visible=!!T,T&&(w(mn.av,A["av"+T],m["av"+T]||A["av"+T],D),w(mn.om,A["om"+T],m["om"+T]||A["om"+T],D)),bi.position.copy(c);let k=N=>h[P][N]+(h[P+1][N]-h[P][N])*D;bi.lookAt(k(0),k(1),k(2)),bi.fov=(d[P]+(d[P+1]-d[P])*D)*180/Math.PI,bi.updateProjectionMatrix(),gn.target.position.copy(mn.tav.position),gn.target.position.y+=.15,gn.position.copy(gn.target.position).addScaledVector(gn.userData.d,4),Si.render(Vi,bi)},I=U=>{if(n!==ic||!g.isConnected)return;let P=Math.min(.1,(U-(y||U))/1e3);y=U,!v.ferma&&!document.hidden&&(v.t+=P*v.vel,v.t>=s.durata+.25&&(v.t=0),f()),requestAnimationFrame(I)};return f(),requestAnimationFrame(I),v.disegna=f,v}var Q0=Sr.default.film;return pu(j0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
