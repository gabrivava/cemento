var DIRETTA=(()=>{var _u=Object.create;var kr=Object.defineProperty;var xu=Object.getOwnPropertyDescriptor;var vu=Object.getOwnPropertyNames;var yu=Object.getPrototypeOf,Mu=Object.prototype.hasOwnProperty;var Su=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},bu=(i,t)=>{for(var e in t)kr(i,e,{get:t[e],enumerable:!0})},vc=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of vu(t))!Mu.call(i,s)&&s!==e&&kr(i,s,{get:()=>t[s],enumerable:!(n=xu(t,s))||n.enumerable});return i};var wu=(i,t,e)=>(e=i!=null?_u(yu(i)):{},vc(t||!i||!i.__esModule?kr(e,"default",{value:i,enumerable:!0}):e,i)),Tu=i=>vc(kr({},"__esModule",{value:!0}),i);var fu=Su((uu,dc)=>{(function(i,t){typeof dc=="object"?dc.exports=t():i.MOTO=t()})(uu,function(){let i=Math.PI,t=i/180,e=h=>Math.max(0,Math.min(1,h)),n=h=>(h=e(h),h*h*(3-2*h)),s=(h,u)=>[h[3]*u[0]+h[0]*u[3]+h[1]*u[2]-h[2]*u[1],h[3]*u[1]-h[0]*u[2]+h[1]*u[3]+h[2]*u[0],h[3]*u[2]+h[0]*u[1]-h[1]*u[0]+h[2]*u[3],h[3]*u[3]-h[0]*u[0]-h[1]*u[1]-h[2]*u[2]],r=(h,u)=>{let x=[0,0,0,Math.cos(u*t/2)];return x[h]=Math.sin(u*t/2),x},a=h=>[-h[0],-h[1],-h[2],h[3]],o=(h,u)=>{let x=s(s(h,[u[0],u[1],u[2],0]),a(h));return[x[0],x[1],x[2]]},l=(h,u)=>[h[0]+u[0],h[1]+u[1],h[2]+u[2]],c=(h,u)=>[h[0]*u,h[1]*u,h[2]*u],p=(h,u,x)=>{let C=h[0]*u[0]+h[1]*u[1]+h[2]*u[2]+h[3]*u[3];C<0&&(u=u.map(L=>-L),C=-C);let b=h.map((L,V)=>L+(u[V]-L)*x),N=Math.hypot(...b);return b.map(L=>L/N)},d={asse:.19,ruota:.088,truck:.0695,sotto:.0058,mezza:.405,sopra:.007,r:.0275,y:.0605,perno:.042,alfa:45},g=6,v=h=>g*h*h/8,y=4.3,w=h=>y*h*h/8,_={r:.42,b:.4,M:.18},f={R:2.2,H:1.6};f.A=Math.acos(1-f.H/f.R),f.L=f.R*f.A,f.cop=1.625;let R=h=>{if(h<=f.L){let u=f.A-Math.max(0,h)/f.R;return{p:[0,f.R*(1-Math.cos(u)),f.R*(Math.sin(f.A)-Math.sin(u))],t:u/t}}return{p:[0,0,f.R*Math.sin(f.A)+h-f.L],t:0}},U={tf:0,tr:0,ax:0,ay:0,az:0,cx:0,cy:-d.ruota,cz:0,tilt:0,yaw:0,pit:0,lean:0,ox:0,oy:0,oz:0,rul:0,gi:0,pa:0,pb:0,spin:0,flip:0,wrap:0,vert:0,lift:0,fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0,fw:0,fX:0,fY:0,fZ:0,fA:0,bw:0,bX:0,bY:0,bZ:0,bA:0,h:0,hx:0,hz:.1,hy:0,k:0,kX:0,kY:0,kZ:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0},I=Object.keys(U);function P(h){let u=[],x={...U},C=0;return{K:u,base:h,F:[{n:"prepara",t:0}],segna(b,N=0){return this.F[this.F.length-1].n!==b&&this.F.push({n:b,t:Math.max(0,C+N)}),this},get t(){return C},get c(){return x},k(b,N={},L=0){return C+=b,x={...x,...N},u.push({t:C,arco:L,...x}),this}}}function A(h,u){let x=h.K,C=x.length;if(u<=x[0].t)return{...x[0]};if(u>=x[C-1].t)return{...x[C-1]};let b=0;for(;x[b+1].t<u;)b++;let N=x[b],L=x[b+1],V=L.t-N.t||1e-6,$=(u-N.t)/V,X={};for(let st of I){if(!((L[st]-N[st])/V)){X[st]=N[st];continue}let B=bt=>{if(bt<=0)return(x[1][st]-x[0][st])/(x[1].t-x[0].t||1e-6);if(bt>=C-1)return(x[C-1][st]-x[C-2][st])/(x[C-1].t-x[C-2].t||1e-6);let wt=x[bt].t-x[bt-1].t||1e-6,It=x[bt+1].t-x[bt].t||1e-6,Ht=(x[bt][st]-x[bt-1][st])/wt,jt=(x[bt+1][st]-x[bt][st])/It;return Ht*jt<=0?0:3*(wt+It)/((2*It+wt)/Ht+(It+2*wt)/jt)},ft=B(b),tt=B(b+1),it=$*$,K=it*$;X[st]=(2*K-3*it+1)*N[st]+(K-2*it+$)*V*ft+(3*it-2*K)*L[st]+(K-it)*V*tt}return L.arco&&(X.ay=N.ay+(L.ay-N.ay)*$+4*L.arco*$*(1-$)),X}let m=(h,u)=>{let x=Math.abs(h)-.235;return(x<=0?0:x<.035?.36*x*x/.07:.36*(x-.0175))+.0065*(u/.103)**2*(1-Math.min(1,Math.max(0,x)/.08))},T=h=>{let u=Math.abs(h);return u<.3?.103:u>=.405?0:.103*Math.sqrt(Math.max(0,1-((u-.3)/.105)**2.5))},k=[];for(let h of[0,.06,.12,.16,.22,.25,.28,.31,.34,.37,.395])for(let u of h?[1,-1]:[1])for(let x of[-1,-.66,-.33,0,.33,.66,1])k.push([u*h,m(h,x*T(h))-d.sotto,x*T(h),h>.24?u>0?"nose":"tail":"legno"]);let D=[[0,-.052,0,.018],[0,-.054,.011,.0155],[0,-.054,-.011,.0155],[0,-.056,.022,.013],[0,-.056,-.022,.013],[0,-.0583,.036,.0112],[0,-.0583,-.036,.0112],[0,-.0605,.05,.0095],[0,-.0605,-.05,.0095],[0,-.0605,.066,.0085],[0,-.0605,-.066,.0085]].map(([h,u,x,C])=>[h,u+d.perno,x,C]),H=[];for(let h of[-1,1])for(let u of[.0755,.0895,.1035])for(let x=0;x<16;x++){let C=x*i/8,b=u===.0895?.0275:.026;H.push([Math.cos(C)*b,-d.y+d.perno+Math.sin(C)*b,h*u])}let W={r:1.2,b:.95,M:.92};function z(h,u){if(h==="V"){let C=Math.hypot(u[2]+.004,u[1]-f.H)-.026;if(u[2]<0)return Math.min(C,u[1]-f.H);let b=f.R*Math.sin(f.A);return u[2]>b?u[1]:u[1]>f.H?Math.min(C,1):Math.min(C,f.R-Math.hypot(b-u[2],f.R-u[1]))}let x=u[1];if(h==="b"&&Math.abs(u[0])<W.b){let C=u[1]-.4,b=Math.max(u[2],-.8-u[2]),N=Math.abs(u[0])-W.b,L=Math.max(C,b,N);x=Math.min(x,C>0&&b>0?Math.hypot(C,b):L)}return h==="M"&&Math.abs(u[0])<W.M&&(x=Math.min(x,Math.max(u[1]-_.M,Math.abs(u[0])-W.M))),h==="r"&&Math.abs(u[0])<W.r&&(x=Math.min(x,Math.hypot(u[2],u[1]-.39)-.03)),x}let Z=(h,u)=>{if(h==="V"&&u[2]>.02&&u[1]<f.H+.05){let x=f.R*Math.sin(f.A),C=Math.hypot(f.R-u[1],x-u[2]);return u[2]>x?[0,1,0]:[0,(f.R-u[1])/C,(x-u[2])/C]}return[0,1,0]};function nt(h,u,x){let C=o(a(h),x),b=d.alfa*t,N=Math.atan2(C[2],Math.cos(b)*C[1]-u*Math.sin(b)*C[0])/t;return Math.max(-20,Math.min(20,Math.abs(N)>90?0:N))}function ht(h,u,x,C){let b=d.alfa*t,N=C*t/2,L=Math.sin(N),V=[Math.cos(b)*L,x*Math.sin(b)*L,0,Math.cos(N)],$=s(u,V);return{p:l(h,o(u,[x*d.asse,-d.perno,0])),q:x<0?s($,[0,1,0,0]):$}}let Q=(h,u)=>l(h.p,o(h.q,u)),pt=(h,u,x,C=0)=>{let b=9;for(let N of x)b=Math.min(b,z(h,Q(u,N))-(C?N[3]:0));return b};function rt(h,u,x=0,C=0,b=0){return[1,-1].map((N,L)=>{let V=ht(u.p,u.q,N,0),$=Math.min(pt(h,V,H),pt(h,V,D,1)),X=b||1-n(($-.012)/.05);if(X<=0)return V;let st=Z(h,V.p),at=L?C:x;if(at){let B=o(u.q,[1,0,0]),ft=Math.hypot(B[0],B[2])||1,tt=at*t/2;st=o([B[0]/ft*Math.sin(tt),0,B[2]/ft*Math.sin(tt),Math.cos(tt)],st)}return ht(u.p,u.q,N,nt(u.q,N,st)*X)})}let mt=(h,u,x)=>{let C={tf:pt(h,x[0],D,1),tr:pt(h,x[1],D,1),rf:pt(h,x[0],H),rr:pt(h,x[1],H),legno:9,nose:9,tail:9};for(let b of k)C[b[3]]=Math.min(C[b[3]],z(h,Q(u,b)));return C},Wt=h=>Math.min(...Object.values(h)),Yt={};function ve(h,u,x,C,b,[N,L],V){let $=JSON.stringify([h,u,x,C,b,N,L]);if(Yt[$])return Yt[$];let X=B=>{let ft=s(s(s(s(r(1,u),r(2,x.tilt||0)),r(1,x.yaw)),r(2,B)),r(0,x.lean||0)),tt=[x.cx,-.03,x.cz||0],it={q:ft,p:[0,0,0]},K=V+.16,bt,wt,It=()=>{it.p=l([0,K,0],c(o(ft,tt),-1)),bt=rt(h,it,x.tf,x.tr,1),wt=mt(h,it,bt)};for(let Ht=0;Ht<26;Ht++){It();let jt=Math.min(...C.map(me=>wt[me]));if(Math.abs(jt)<2e-4)break;K-=jt>.03?jt*.7:jt*.9}return{pit:B,y:K,tv:it,l:wt,tk:bt}},st;if(!b)st=X(N);else{let B=it=>{let K=X(it);return[Math.min(...b.map(bt=>K.l[bt])),K]},ft=B(N),tt=B(L);if(ft[0]*tt[0]>0)st=Math.abs(ft[0])<Math.abs(tt[0])?ft[1]:tt[1];else for(let it=0;it<24;it++){let K=(N+L)/2,bt=B(K);if(st=bt[1],Math.abs(bt[0])<3e-4)break;bt[0]*ft[0]>0?(N=K,ft=bt):L=K}}let at=o(a(st.tv.q),l([0,V,0],c(st.tv.p,-1)));return Yt[$]={yaw:x.yaw,pit:st.pit,lean:x.lean||0,cx:at[0],cy:at[1],cz:at[2],tf:x.tf||0,tr:x.tr||0,luci:st.l}}function ut(h,u){let x=A(h,u),C=s(s(s(s(r(1,h.base),r(2,x.tilt)),r(1,x.yaw)),r(2,x.pit)),r(0,x.lean)),b=l([x.ax,x.ay,x.az],c(o(C,[x.cx,x.cy,x.cz]),-1)),N=x.gi?s(s(s(s(r(1,h.base),r(2,x.tilt)),r(1,x.yaw)),r(2,x.pa)),r(0,x.lean)):C,L=s(s(s(s(N,s(r(0,x.rul),r(2,x.vert))),r(1,x.spin)),r(2,x.gi?x.pb:0)),r(0,x.flip)),V=l(b,l(o(C,[x.ox,-.025+x.oy,x.oz]),c(o(L,[0,-.025,0]),-1)));if(x.wrap){let at=r(2,x.wrap),B=[-.2,.05,0];L=s(C,at),V=l(b,o(C,l(B,c(o(at,B),-1))))}let $=[0,0,.062],X=(at,B,ft,tt,it,K,bt,wt,It,Ht,jt=0,me=0,ce=0)=>{let St=l(b,o(C,[at,d.sopra+x.lift+ft+Vt(at),B+.012])),kt=s(s(C,r(1,Ht+tt)),r(2,0)),Xt=Math.sign(at)*20*n((Math.abs(at)-.25)/.05)*(1-n((x.lift+ft)/.07));if(Xt&&(kt=s(s(C,r(2,Xt)),r(1,Ht+tt))),it>0&&(St=l(c(St,1-it),c([K,bt,wt],it)),kt=p(kt,s(r(1,h.base+It),r(1,Ht)),it)),jt||me){let se=s(s(kt,r(2,me)),r(0,jt));St=l(St,l(o(kt,$),c(o(se,$),-1))),kt=se}return{p:St,q:kt,f:ce}},st={t:u,tav:{p:V,q:L},tau:[x.tf,x.tr],fr:X(x.fx,x.fz,x.fy,h.nollie?x.fr*.35:x.fr,x.fw,x.fX,x.fY,x.fZ,x.fA,h.nollie?-7:22,x.fp,x.fq,x.ff),re:X(x.bx,x.bz,x.by,x.br,x.bw,x.bX,x.bY,x.bZ,x.bA,h.nollie?-24:4,x.bp,x.bq,x.bf),mani:[]};if(x.h>.02){let at=[x.hx,0,x.hz],B=l(b,o(C,at)),ft=Math.hypot((x.hx>.3||x.hx<-.3,0),x.hz)>.05?[0,0,Math.sign(x.hz)]:[Math.sign(x.hx),0,0],tt=o(C,[ft[0]*.25,.4,ft[2]*.25]),it=s(C,r(1,ft[2]>0?0:ft[2]<0?180:ft[0]>0?90:-90));st.mani.push({p:B,q:it,s:1,chiude:n(x.h),dx:x.hx>.3?!!h.crail:x.hx<-.3?!0:x.hz<0?x.hx<0:x.hx<=.03,tipo:"presa"})}return x.k>.02&&st.mani.push({p:l([x.kX,x.kY,x.kZ],[0,.45*(1-n(x.k)),.2*(1-n(x.k))]),q:r(1,0),s:n(x.k*1.7-.55),tipo:"appoggio"}),h.due&&x.k>.02&&st.mani.push({p:[x.kX+.42,x.kY+.45*(1-n(x.k)),.02],q:r(1,0),s:n(x.k*1.7-.55),tipo:"presa",ferma:1}),st}let Vt=h=>{let u=Math.abs(h)-.255;return u>0?u*.36:0},Qt=h=>Math.abs(h)>.27?Math.sign(h)*20:0,Jt={ollie:[0,0,0],shove:[0,-180,0],fshove:[0,180,0],fs180:[180,0,0],bs180:[-180,0,0],kick:[0,0,-360],heel:[0,0,360],varial:[0,-180,-360],shove3:[0,-360,0],tre:[0,-360,-360],fsflip:[180,0,-360],bsflip:[-180,0,-360],fsheel:[180,0,360],bsheel:[-180,0,360],hard:[0,180,-360,1],bigspin:[-180,-180,0],bigflip:[-180,-180,-360],fs360:[360,0,0],bs360:[-360,0,0],vheel:[0,180,360],inward:[0,-180,360],double:[0,0,-720],laser:[0,360,360],roll:[0,0,0]},Nt={fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0},_e=h=>u=>{if(u<=h[0][0])return h[0][1];let x=h.length;if(u>=h[x-1][0])return h[x-1][1];let C=0;for(;h[C+1][0]<u;)C++;let[b,N]=[h[C],h[C+1]],L=N[0]-b[0],V=(u-b[0])/L,$=at=>{if(at<=0||at>=x-1)return 0;let B=(h[at][1]-h[at-1][1])/(h[at][0]-h[at-1][0]),ft=(h[at+1][1]-h[at][1])/(h[at+1][0]-h[at][0]);return B*ft<=0?0:2*B*ft/(B+ft)},X=V*V,st=X*V;return(2*st-3*X+1)*b[1]+(st-2*X+V)*L*$(C)+(3*X-2*st)*N[1]+(st-X)*L*$(C+1)},Re={ollie:{fx:[[0,.05],[.07,.11],[.16,.235],[.24,.285],[.36,.27],[.56,.2],[.8,.175],[1,.17]],fz:[[0,-.008],[.16,-.016],[.4,0]],fy:[[0,0],[1,0]],fr:[[0,16],[.1,20],[.24,10],[.5,0]],fp:[[0,3],[.08,13],[.2,9],[.36,0],[.85,2],[.97,0]],fq:[[0,-12],[.06,-30],[.15,-32],[.26,-6],[.36,2],[.5,0]],ff:[[0,0],[.08,12],[.22,0],[.3,6],[.44,0]],bx:[[0,-.325],[.1,-.305],[.26,-.25],[.5,-.208],[1,-.2]],bz:[[0,0],[1,0]],by:[[0,0],[.05,.01],[.13,.05],[.24,.035],[.36,0]],br:[[0,0],[1,0]],bp:[[0,30],[.08,34],[.22,16],[.38,0]],bq:[[0,0],[.07,-10],[.17,-14],[.34,0]],bf:[[0,26],[.07,22],[.2,4],[.3,0]]},kick:{fx:[[0,.055],[.06,.11],[.13,.225],[.195,.335],[.27,.355],[.38,.28],[.5,.205],[.6,.17]],fz:[[0,-.012],[.09,-.03],[.145,-.075],[.2,-.2],[.28,-.235],[.4,-.11],[.53,-.012],[.6,0]],fy:[[0,0],[.1,.002],[.15,.03],[.2,.105],[.3,.215],[.42,.235],[.52,.175],[.595,.055],[.64,.008],[.7,0]],fr:[[0,26],[.1,20],[.2,40],[.32,24],[.52,4],[.62,0]],fp:[[0,4],[.07,18],[.145,36],[.2,52],[.29,28],[.42,-8],[.56,8],[.66,0]],fq:[[0,-12],[.05,-32],[.13,-38],[.2,-20],[.32,2],[.44,0]],ff:[[0,0],[.07,14],[.16,0],[.57,0],[.62,9],[.72,0]],bx:[[0,-.325],[.05,-.32],[.18,-.27],[.36,-.218],[.6,-.2]],bz:[[0,0],[.2,.03],[.45,.006],[.6,0]],by:[[0,0],[.035,.012],[.12,.105],[.26,.2],[.42,.215],[.53,.14],[.6,.03],[.65,0]],br:[[0,0],[.25,-10],[.5,0]],bp:[[0,30],[.05,38],[.16,30],[.32,6],[.5,10],[.64,0]],bq:[[0,0],[.05,-12],[.13,-22],[.26,-8],[.38,0]],bf:[[0,26],[.05,20],[.13,0],[.57,0],[.62,10],[.72,0]]}};Re.heel={...Re.kick,fx:[[0,.07],[.06,.115],[.13,.215],[.195,.31],[.27,.335],[.38,.27],[.5,.2],[.6,.17]],fz:[[0,.022],[.09,.035],[.145,.075],[.2,.175],[.28,.215],[.4,.1],[.53,.012],[.6,0]],fr:[[0,4],[.1,0],[.2,-18],[.32,-12],[.52,-2],[.62,0]],fp:[[0,0],[.07,3],[.145,-10],[.2,-26],[.3,-12],[.45,-4],[.56,6],[.66,0]],fq:[[0,-6],[.05,-18],[.13,-22],[.2,10],[.3,14],[.44,0]]},Re.shove={fx:[[0,.1],[.1,.12],[.25,.15],[.5,.172],[1,.17]],fz:[[0,-.01],[.25,.008],[.5,0]],fy:[[0,0],[.05,.012],[.13,.075],[.26,.135],[.42,.135],[.53,.08],[.6,.012],[.66,0]],fr:[[0,10],[.2,6],[.5,0]],fp:[[0,3],[.1,18],[.28,8],[.46,-4],[.58,6],[.66,0]],fq:[[0,-6],[.1,-10],[.28,0]],ff:[[0,0],[.08,14],[.17,0],[.55,0],[.61,8],[.7,0]],bx:[[0,-.325],[.07,-.322],[.16,-.285],[.34,-.222],[.58,-.2]],bz:[[0,0],[.05,.05],[.12,.13],[.2,.115],[.34,.035],[.5,0]],by:[[0,0],[.05,.006],[.12,.03],[.24,.125],[.42,.145],[.53,.085],[.6,.012],[.65,0]],br:[[0,0],[.1,24],[.28,10],[.5,0]],bp:[[0,28],[.08,38],[.18,24],[.36,2],[.54,8],[.64,0]],bq:[[0,0],[.08,14],[.18,8],[.34,0]],bf:[[0,24],[.07,28],[.15,4],[.22,0],[.56,0],[.61,9],[.7,0]]},Re.shove3={...Re.shove,fy:[[0,0],[.04,.02],[.11,.11],[.24,.2],[.42,.205],[.54,.13],[.61,.018],[.67,0]],fx:[[0,.115],[.12,.135],[.3,.16],[.5,.172],[1,.17]],bx:[[0,-.33],[.06,-.335],[.13,-.315],[.22,-.255],[.36,-.205],[.58,-.2]],bz:[[0,-.012],[.04,.05],[.1,.165],[.17,.225],[.27,.15],[.4,.04],[.54,0]],by:[[0,0],[.05,.004],[.11,.025],[.2,.11],[.32,.2],[.45,.19],[.55,.1],[.615,.014],[.67,0]],br:[[0,0],[.1,40],[.2,46],[.36,14],[.55,0]],bp:[[0,26],[.07,44],[.16,36],[.3,8],[.5,8],[.64,0]],bq:[[0,0],[.07,20],[.16,16],[.34,0]]},Re.tre={...Re.shove3,fx:[[0,.025],[.05,.05],[.1,.105],[.155,.165],[.22,.205],[.32,.215],[.45,.19],[.58,.17]],fz:[[0,-.022],[.06,-.035],[.11,-.075],[.17,-.135],[.24,-.155],[.34,-.1],[.47,-.02],[.57,0]],fy:[[0,0],[.06,.004],[.1,.03],[.16,.13],[.24,.215],[.34,.245],[.44,.22],[.52,.13],[.58,.03],[.62,0]],fr:[[0,32],[.1,30],[.18,40],[.3,22],[.5,4],[.6,0]],fp:[[0,3],[.07,16],[.13,32],[.2,30],[.32,6],[.46,-6],[.56,7],[.63,0]],fq:[[0,-8],[.06,-20],[.13,-26],[.22,-6],[.34,0]],ff:[[0,0],[.06,12],[.14,0],[.55,0],[.6,9],[.68,0]],bx:[[0,-.33],[.05,-.338],[.11,-.325],[.19,-.275],[.32,-.215],[.58,-.2]],bz:[[0,-.02],[.04,.045],[.09,.16],[.15,.235],[.24,.18],[.38,.05],[.54,0]],by:[[0,0],[.04,.003],[.09,.03],[.16,.12],[.26,.215],[.38,.24],[.48,.2],[.57,.09],[.64,.016],[.69,0]],br:[[0,0],[.08,34],[.17,44],[.34,14],[.54,0]]};for(let h of Object.values(Re))for(let u in h)h[u]=_e(h[u]);function ne(h,u,x,C,b,{dopo:N={},presto:L=1,segno:V=0,largo:$=0}={}){let X={...h.c},[st,at,B,ft]=Jt[x]||Jt.ollie,tt=at*(V||1),it=tt||B,K={...X,tf:0,tr:0,...u},bt=X.yaw,wt=u.yaw??X.yaw+st,It=X.spin+tt,Ht=Math.cos(X.spin*t)<0?-1:1,jt=X.flip+B*Ht,me=ee=>({ax:X.ax+(K.ax-X.ax)*ee,az:X.az+(K.az-X.az)*Math.min(1,ee/L)+$*Math.sin(i*ee),tf:0,tr:0}),ce=ee=>X.ay+(K.ay-X.ay)*ee+4*C*ee*(1-ee),St=ee=>bt+(wt-bt)*n(ee/L),kt=ee=>X.tilt+(K.tilt-X.tilt)*n(ee),Xt=(ee,Ct,te)=>ee+(Ct-ee)*n(te/L),se=it?.15:0,Pe=B<0?-1:B>0?1:0,re=32,Ne=Math.abs(tt)>=360?Re.shove3:Re.shove,Se=Math.abs(tt)>=360,Ue=x==="roll"?null:ft?Re.kick:B?Se?Re.tre:Re[B<0?"kick":"heel"]:tt?Se?Re.shove3:Ne:Re.ollie,yt=X.fx>.28&&X.bx>-.16,Tt=["fx","fz","fy","fr","fp","fq","ff"],qt=["bx","bz","by","br","bp","bq","bf"],ae={...Nt,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,...N},Fe=ee=>{let Ct={},te=n(ee/.07),Oe=n((ee-.36)/.3);if(!Ue){for(let ze of[...Tt,...qt])Ct[ze]=X[ze]+(ae[ze]-X[ze])*n(ee);return Ct}for(let[ze,He]of[[Tt,qt],[qt,Tt]])ze.forEach((xe,ke)=>{let Be=Ue[yt?He[ke]:xe](ee);if(yt&&(ke===0||ke===3||ke===5)&&(Be=-Be),ze===(yt?Tt:qt)&&tt&&(ke===1||ke===3))if(Se&&B)Be*=Math.sign(tt)*(V<0&&yt?-1:1);else{let xn=Ne[xe](ee);B?Be+=Ne[(yt?He:ze)[ke]](ee)*Math.sign(tt)*(Se?0:.85):Be*=Math.sign(tt)*(V<0&&yt?-1:1)}let fn=X[xe]+(Be-X[xe])*te;Ct[xe]=fn+(ae[xe]-fn)*Oe});return ft&&(Ct.fz=Math.min(Ct.fz,0)*1.25-.05*Math.sin(i*e(ee/.8)),Ct.fy+=.03*Math.sin(i*e(ee/.85))),Ct};for(let ee=1;ee<=re;ee++){let Ct=ee/re,te=ds=>ds*.88+n(ds)*.12,Oe=te(e((Ct-.02)/(Se?.57:.51))),ze=te(e(tt&&B&&!ft?(Ct-.075)/(Se?.515:.47):(Ct-.125)/.455)),He=it?ft?.5:B?Se?.5:.52:Se?.36:.24:.3,xe=it&&!B?0:5*Math.exp(-(((Ct-.05)/.04)**2))*Math.sign(X.pit||1),ke=(X.pit+xe)*(1-n(Ct/He))+K.pit*n(e((Ct-.4)/(L-.4))),Be=tt&&!ft,fn=Math.sign(X.pit||1),xn=fn*(B?Se?17:15:Se?6:4),hn=n(Ct/(B?.17:.13)),Bn=((X.pit+3*fn*Math.exp(-(((Ct-.04)/.03)**2)))*(1-hn)+xn*hn)*(1-n((Ct-.47)/.15)),si=K.pit*n(e((Ct-.45)/(L-.45))),zn=ft?66*Math.sin(i*e((Ct-.06)/.56)):0,Cn=Math.sin(i*e(Ct/.58))**1.2,an=tt*Oe*t,xi=yt?-1:1,kn=tt?xi*(B?.035:Se?.06:.07)*(1-n((Ct-.12)/.42)):0,dn=kn*(1-Math.cos(an)),In=kn*Math.sin(an),Ki=Math.min(L,it?.8:.72),ri=Math.abs(wt-bt)>60?n(e((Ct+.03)/(Ki+.03))):n(Ct/L);h.k(b/re,{...me(Ct),ay:ce(Ct),cx:Xt(X.cx,K.cx,Ct),cy:Xt(X.cy,K.cy,Ct),cz:Xt(X.cz,K.cz,Ct),tilt:kt(Ct),yaw:bt+(wt-bt)*ri,pit:ke,vert:zn,lean:Xt(X.lean,K.lean,Ct),spin:X.spin+tt*Oe,flip:X.flip+B*Ht*ze,ox:dn,oz:In,oy:it?-(tt&&!B?Se?.05:.035:.03)*Cn:0,gi:Be&&ee<re?1:0,pa:Be?si:0,pb:Be?Bn*Ht:0,rul:tt?-Math.sign(tt)*(B?5:Se?9:6)*Math.sin(i*e(Ct/.42))*(B&&!Se?.4:1):0,lift:0,...Fe(Ct),...ee===re?{...Nt,lift:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,flip:jt,spin:It,yaw:wt,pit:K.pit,tf:K.tf,tr:K.tr,ox:0,oy:0,oz:0,rul:0,vert:0,...N}:{}})}return h}let Le=(h,u)=>{let[,x,C,b]=Jt[u]||Jt.ollie;return h.pronto=!0,Object.assign(h.c,{bx:-.318,bp:8,bf:8},b?{fx:.05,fz:-.02,fr:24}:x&&C?{fx:.03,fz:-.022,fr:32,bz:.016,br:5}:C<0?{fx:.06,fz:-.012,fr:26}:C>0?{fx:.075,fz:.02,fr:4}:x?{fx:.1,fz:-.004,fr:10,bz:.01,br:5}:{fx:.05,fz:-.008,fr:16}),h},Xe=(h,u)=>{Le(h,u);let x={...h.c};return Object.assign(h.c,{fx:-x.bx,bx:-Math.max(x.fx,.05),fz:x.bz,bz:x.fz,fr:2-x.br,br:3-.35*x.fr,fp:x.bp,ff:x.bf,bp:0,bf:0}),h},Ae=h=>({...h,yaw:-h.yaw,pit:-h.pit,cx:-h.cx,tf:h.tr||0,tr:h.tf||0}),nn=h=>h&&{...h.bx===void 0?{}:{fx:-h.bx},...h.fx===void 0?{}:{bx:-h.fx}},We=(h,u,x=.16,C=je,b=!1,N=0)=>{h.segna("stacca");let L=h.c,V=b?-1:1;return h.k(x*.72,{ax:L.ax+u*x*.72,az:L.az+N*x*.72,...h.pronto?b?{fp:26,ff:24,bp:3,bq:9}:{bp:26,bf:24,fp:3,fq:-9}:{fx:b?.33:.06,bx:b?-.1:-.325,...b?{fp:26,ff:24}:{fr:22,fq:-10,fp:3,fz:-.01,bp:26,bf:24}}}),h.k(x*.28,{ax:h.c.ax+u*x*.28,az:h.c.az+N*x*.28,pit:h.c.pit+V*C,cx:h.c.cx}),h},_n=1.5,De=(h,u,x=.8,C=3,b=0)=>{h.segna("atterra",-.06);let N=h.c.yaw,L=Math.round(x/.05),V=Math.cos((h.base+N)*t)*u<0?-1:1;for(let $=1;$<=L;$++){let X=$*x/L,st=$/L,at=b*(1-n(st)),B=b*.55*4*n(st)*(1-n(st))*V;h.k(x/L,{ax:h.c.ax+u*x/L*Math.cos(at*t),az:h.c.az+Math.abs(u)*x/L*Math.sin(Math.abs(at)*t),yaw:N-b*n(st),lean:C*Math.exp(-X*7)*Math.sin(X*26)+B})}return h},Rn=(h,u,x,C=0)=>{let b=h.c,N=s(s(s(s(r(1,h.base),r(2,b.tilt)),r(1,b.yaw)),r(2,b.pit)),r(0,b.lean)),L=o(N,[u-b.cx,x-b.cy,C-b.cz]);return h.k(1e-4,{cx:u,cy:x,cz:C,ax:b.ax+L[0],ay:b.ay+L[1],az:b.az+L[2]})},qe=(h,u=-1)=>Rn(h,d.asse*u,-d.y),Ke=h=>Rn(h,0,-d.ruota),je=(()=>{let h=10,u=45;for(let x=0;x<30;x++){let C=(h+u)/2,b=r(2,C),N=l([0,d.r,0],c(o(b,[-d.asse,-d.y,0]),-1));Math.min(...k.filter(L=>L[3]==="tail").map(L=>l(N,o(b,L))[1]))>0?h=C:u=C}return h})();function sn(h,u){let x=P(0),C=.9*(h==="f"?-1:1),b=Jt[u],N=u==="double"?.8:Math.abs(b[1])>=360||Math.abs(b[0])>=360?.74:b[1]&&!b[2]?.6:.67,L=-C*(.55+.16+N/2);Le(x,u).k(0,{ax:L}),x.k(.55,{ax:L+C*.55}),qe(x),We(x,C),Ke(x);let V=Jt[u],$=Math.abs(V[1])+Math.abs(V[2])+Math.abs(V[0])>400;return x.segna("aria",.1),ne(x,{ax:x.c.ax+C*N-0,ay:0,pit:0},u,v(N),N),De(x,C,.62,$?5:3)}function G(h,u,x,C,b,N){let L=["i",h,u,x.yaw,x.tilt||0,C,b].join();if(Yt[L])return Yt[L];let V=.2,$=.36,X;for(let st=0;st<18;st++){let at=(V+$)/2;X=ve(h,u,{...x,cx:C*at},[C>0?"nose":"tail","legno"],null,[b,0],N),Math.min(X.luci[C>0?"rf":"rr"],X.luci[C>0?"tf":"tr"])<.002?V=at:$=at}return Yt[L]=X}function rn(h,u,x,C=u>0?180:0,b=x==="r"?.42:x==="b"?.4:f.cop){let N=x==="b",L=x==="V",V=!N&&!L,$=(B,ft,tt,it=[0,0])=>ve(x,C,B,ft,tt,it,b),X=N?-u*12:0,st=N?-u*5:0,at=(B,ft,tt,it,K)=>{let bt=10,wt=34,It;for(let Ht=0;Ht<12;Ht++){let jt=(bt+wt)/2;It=$({...ft,yaw:B*jt},tt,it,K),Math.min(It.luci.rf,It.luci.tf)>.015?wt=jt:bt=jt}return It};switch(h){case"5050":return $({yaw:0,lean:st,cx:0,tf:X,tr:X},["tf","tr","rf","rr"]);case"50":return $({yaw:0,lean:st,cx:-d.asse,tr:X},["tr","rr"],null,[15,0]);case"ng":return $({yaw:0,lean:st,cx:d.asse,tf:X},["tf","rf"],null,[-14,0]);case"crook":return $({yaw:-u*24,lean:-u*13,cx:d.asse,cz:u*.05,tf:-u*(V?24:16)},["tf","rf"],["nose","legno"],[-34,-4]);case"over":return $({yaw:u*24,lean:u*13,cx:d.asse,cz:-u*.05,tf:u*(V?24:10)},["tf","rf"],["nose","legno"],[V?-34:-24,-4]);case"smith":return at(u,{lean:-u*10,cx:-d.asse,cz:u*.016,tr:N?-u*6:0},["tr","rr"],["legno"],[-32,-4]);case"feeble":return V?at(-u,{lean:u*7,cx:-d.asse,cz:-u*.016},["tr","rr"],["legno"],[-32,-4]):$({yaw:-u*21,lean:0,cx:-d.asse,tr:N?-u*8:0},["tr","rr"],["rf"],[-6,12]);case"board":return V?$({yaw:-u*90,cx:0},["legno"],null,[1.5,0]):$({yaw:-u*90,cx:-.09},["legno"],["rf"],[2,26]);case"lip":return V?$({yaw:u*90,cx:0},["legno"],null,[-1.5,0]):$({yaw:u*90,cx:.09},["legno"],["rr"],[-26,-2]);case"nose":return G(x,C,{yaw:-u*90},1,-13,b);case"tail":return G(x,C,{yaw:u*90},-1,13,b);case"blunt":return G(x,C,{yaw:-u*90},-1,54,b);case"nb":return G(x,C,{yaw:u*90},1,-54,b)}}let ye={50:{bx:-.28},ng:{fx:.28},crook:{fx:.3},over:{fx:.3},smith:{bx:-.24,fx:.2},nose:{fx:.32,bx:-.12},tail:{bx:-.33,fx:.1},blunt:{bx:-.33,fx:.1},nb:{fx:.33,bx:-.1}},Ye=["board","lip","nose","tail","blunt","nb"];function Ut(h,u,x,C,b,N){let L=b==="f"?1:-1,V=Ye.includes(x),$=h==="n",X=Jt[u],st=$?-1:1;if($&&["bigspin","bigflip"].includes(u)&&(X=[-X[0],...X.slice(1)]),V&&X[0]){let xe={fs180:"ollie",bs180:"ollie",fs360:"ollie",bs360:"ollie",fsflip:"kick",bsflip:"kick",fsheel:"heel",bsheel:"heel",bigspin:rn(x,L,C).yaw>0!==$?"fshove":"shove",bigflip:rn(x,L,C).yaw>0!==$?"hard":"varial"}[u];X=Jt[xe],u=xe}let at=P((L>0?180:0)-X[0]),B=_[C],ft=Math.round(Math.cos(at.base*t)),tt=_n*1.1*ft*(h==="f"?-1:1),it=h!=="f"&&Math.abs(X[0])===180,K=it?Ae(rn(x,L,C)):{...rn(x,L,C)},bt=it?nn(ye[x]):ye[x],wt=B,It=0;delete K.luci;let Ht=.42,jt=Math.max(Math.abs(X[0]),Math.abs(X[1]))>=360?.7:X[1]||X[2]||["nb","blunt","lip"].includes(x)?.64:.56,me=.78,ce=.5,St=["feeble","smith"].includes(x)?.72:.78,kt=-(ce-It)/(Ht+.16+jt*St),Xt=Math.atan2(-kt,Math.abs(tt))/t*-L*(h==="f"?-1:1)*(Math.abs(X[0])===180?-1:1),se=W[C]+(N!=="roll"?-.28:x==="5050"?.2:V?.115:.03),Pe=Math.sign(tt)*(se-.02)-tt*(Ht+.16+jt+me*.9);($?Xe:Le)(at,u).k(0,{ax:Pe,az:ce,yaw:Xt}),at.k(Ht,{ax:Pe+tt*Ht,az:ce+kt*Ht}),qe(at,$?1:-1),We(at,tt,.16,je,$,kt),Ke(at),at.segna("aria",.1);let re=X[0]+K.yaw;ne(at,{ax:at.c.ax+tt*jt,ay:wt,az:It,...K,yaw:re},u,v(jt),jt,{dopo:bt||{},presto:St,segno:st});let Ne=Math.abs(K.cx)>.15?K.cx>0:it,Se=Ne?-1:1;at.segna("sopra",-.08);let Ue=at.c.ax,yt=xe=>Ue+tt*(xe-.1*xe*xe/me),Tt=at.c;for(let xe=1;xe<=12;xe++){let ke=me*xe/12,Be=Math.exp(-ke*8)*Math.sin(ke*34);at.k(me/12,{ax:yt(ke),lean:Tt.lean+1.6*Be+.7*Math.sin(ke*9+1)*e(ke*4),yaw:re+2.2*Be+(V?1.6*Math.sin(ke*7):.6*Math.sin(ke*8))*e(ke*4),...N!=="roll"&&!ye[x]&&xe>4?{bx:Tt.bx+((Ne?-.07:-.315)-Tt.bx)*n((xe-4)/7),fx:Tt.fx+((Ne?.315:.07)-Tt.fx)*n((xe-4)/7)}:{}})}let qt=tt*.8;at.segna("esci");let ae=[...Jt[N]];["bigspin","bigflip"].includes(N)?ae[0]*=Se:it&&(ae[0]*=-1);let Fe=at.c.yaw-K.yaw,ee=Fe+ae[0];if(V&&N==="bs180"&&(ee=Fe+Math.sign(K.yaw)*180),V&&(N==="bigspin"||N==="bigflip")){let xe=Math.sign(K.yaw);ee=Fe+xe*180,N=N==="bigspin"?xe*Se>0?"fshove":"shove":xe*Se>0?"hard":"varial"}N!=="roll"&&at.k(.07,{ax:at.c.ax+qt*.07,...Ne?{fx:.33,bx:-.08}:{bx:-.33,fx:.08},pit:at.c.pit+(Math.abs(K.pit)>30?0:13*Se)});let Ct=N==="roll"&&["ng","crook","over","smith","nose","nb"].includes(x),te=N==="roll"?Ct?.5:.4:Math.abs(Jt[N][1])>=360?.68:.62,Oe=13,ze=Math.abs(((ee-Fe)%360+360)%360-180)<90,He=Oe*L*(h==="f"?-1:1)*(Math.abs(X[0])===180?-1:1)*(ze?-1:1);return ne(at,{ax:at.c.ax+qt*te,ay:0,az:It+Math.tan(Oe*t)*Math.abs(qt)*te+(It?.1:.08),yaw:ee+He,pit:0,lean:0,cx:0,cy:-d.ruota,cz:0},N,v(te),te,{segno:Se}),De(at,qt,.55,3,He)}function tn(h,u,x,C){let b=h==="n",N=Jt[u];b&&["bigspin","bigflip"].includes(u)&&(N=[-N[0],...N.slice(1)]);let L=h!=="f"&&Math.abs(N[0])===180,V=P(-N[0]),$=Math.round(Math.cos(V.base*t)),X=_n*1.1*$*(h==="f"?-1:1),st=(x==="manual"?1:-1)*(L?-1:1),at=.5,B=Math.max(Math.abs(N[0]),Math.abs(N[1]))>=360?.68:N[1]||N[2]?.58:.5,ft=1.05,tt=Math.sign(X)*(W.M+(C==="roll"?.02:-.3))-X*(at+.16+B+ft)-st*d.asse*0;(b?Xe:Le)(V,u).k(0,{ax:tt}),V.k(at,{ax:tt+X*at}),qe(V,b?1:-1),We(V,X,.16,je,b),Ke(V),V.segna("aria",.1),ne(V,{ax:V.c.ax+X*B,ay:_.M+d.r,pit:st*13,cx:-st*d.asse,cy:-d.y,yaw:V.c.yaw+N[0]},u,v(B),B,{segno:b?-1:1,presto:.8,dopo:st>0?{bx:-.3}:{fx:.3}}),V.segna("sopra",-.08);let it=V.c.ax,K=V.c.yaw;for(let It=1;It<=16;It++){let Ht=It/16,jt=Ht*ft;V.k(ft/16,{ax:it+X*ft*Ht,pit:st*(13+(3.4*Math.exp(-jt*7)*Math.sin(jt*26)-1.7*Math.sin(jt*11)+1.1*Math.sin(jt*17+1))*n((1-Ht)*6)),lean:1.3*Math.sin(jt*8+.6)*n(Ht*5)*n((1-Ht)*5),yaw:K+1.2*Math.sin(jt*6)*n((1-Ht)*5)})}V.segna("esci"),C!=="roll"&&V.k(.06,{ax:V.c.ax+X*.06,pit:st*29,...st>0?{bx:-.33,fx:.07}:{fx:.33,bx:-.07}});let bt=[...Jt[C]];["bigspin","bigflip"].includes(C)?bt[0]*=st:L&&(bt[0]*=-1);let wt=C==="roll"?.34:Math.abs(bt[1])>=360?.64:.58;return ne(V,{ax:V.c.ax+X*wt,ay:0,pit:0,cx:0,cy:-d.ruota,yaw:V.c.yaw+bt[0]},C,v(wt),wt,{segno:st}),De(V,X,.6)}let he={vheel:()=>sn("r","vheel"),inward:()=>sn("r","inward"),double:()=>sn("r","double"),laser:()=>sn("r","laser"),imposs(){let h=sn("r","ollie"),u=h.K,x=u.findIndex(b=>b.pit===je)+2,C=15;for(let b=x;b<x+C;b++){let N=e((b-x)/11);u[b].wrap=360*(N*.7+n(N)*.3),N>0&&N<1&&(u[b].lift=.02,u[b].fx=.17+.1*Math.sin(i*N),u[b].fy=.28*Math.sin(i*Math.min(1,N*1.1)),u[b].fz=-.14*Math.sin(i*N),u[b].by=.03,u[b].ay+=.1*Math.sin(i*N),u[b].pit*=1-N)}for(let b=x+C;b<u.length;b++)u[b].wrap=360;return h},onefoot(){let h=P(0),u=.95,x=-u*1.7;return h.k(0,{ax:x}),h.k(.6,{ax:x+u*.6,bx:-.3}),qe(h),h.k(.35,{ax:h.c.ax+u*.35,pit:13}),h.k(.3,{ax:h.c.ax+u*.3,pit:14}),h.k(.35,{ax:h.c.ax+u*.35,pit:12,fx:.3,fy:.12,fz:.08}),h.k(.9,{ax:h.c.ax+u*.9,pit:14,fx:.33,fy:.14}),h.k(.35,{ax:h.c.ax+u*.35,pit:13,fx:.17,fy:0,fz:0}),h.k(.25,{ax:h.c.ax+u*.25,pit:0}),Ke(h),De(h,u,.6)},nocomply(){let h=P(0),u=.95,x=-u*1.55;h.k(0,{ax:x}),h.k(.7,{ax:x+u*.7});let C=h.c.ax+.42;h.k(.16,{ax:h.c.ax+u*.16,bx:-.33,fw:.5,fX:C,fY:.1,fZ:.2}),qe(h),h.k(.14,{ax:h.c.ax+u*.14,pit:je,fw:1,fX:C,fY:0,fZ:.22}),Ke(h);let b=h.c;for(let N=1;N<=10;N++){let L=N/10;h.k(.075,{ax:b.ax+u*.75*L,ay:b.ay*(1-L)+4*.24*L*(1-L),pit:je*(1-n(L*1.4)),spin:-180*n(L*1.15),lift:.13*Math.sin(i*e(L*1.1)),bx:-.33+.13*L,bz:-.1*Math.sin(i*L),fw:1-n(e((L-.45)/.5)),fY:.3*n(e((L-.35)/.5))})}return h.k(.03,{spin:-180,lift:0,fw:0,ax:h.c.ax+u*.03}),De(h,u,.85)},boneless(){let h=P(0),u=.8,x=-u*1.5;h.k(0,{ax:x}),h.k(.6,{ax:x+u*.6});let C=h.c.ax+.5;h.k(.3,{ax:h.c.ax+u*.3,h:1,hx:.02,hz:.1,fw:.6,fX:C,fY:.06,fZ:.24}),qe(h),h.k(.2,{ax:h.c.ax+u*.2,pit:22,fw:1,fY:0}),Ke(h);let b=h.c;for(let N=1;N<=12;N++){let L=N/12;h.k(.085,{ax:b.ax+u*1.02*L,ay:b.ay*(1-L)+4*.5*L*(1-L),pit:22*(1-n(L*1.4)),lean:24*Math.sin(i*L),fw:1-n(e((L-.25)/.4)),fY:.45*n(e((L-.12)/.5)),h:1-n(e((L-.7)/.25))})}return De(h,u,.85)},fastplant(){let h=P(0),u=.8,x=-u*1.9;h.k(0,{ax:x}),h.k(.6,{ax:x+u*.6}),qe(h),We(h,u),Ke(h);let C=h.c,b=C.ax+u*.85-.12;for(let N=1;N<=20;N++){let L=N/20,V=n(e((L-.16)/.22))*(1-n(e((L-.58)/.2)));h.k(.08,{ax:C.ax+u*1.6*L,ay:C.ay*(1-L)+.36*Math.sin(i*L)+.08*Math.sin(3*i*L)*-1,pit:je*(1-n(L*4))+8*V,lean:16*V,bx:-.33+.13*n(L*2),h:n(e((L-.08)/.14))*(1-n(e((L-.78)/.15))),hx:.02,hz:.1,bw:V,bX:b,bY:0,bZ:.24})}return h.k(.06,{...Nt,ax:h.c.ax+u*.06}),De(h,u,.8)},casper(){let h=P(0),u=.55,x=-.75;h.k(0,{ax:x}),h.k(.55,{ax:x+=u*.55}),qe(h),We(h,u),Ke(h);let C=h.c;for(let N=1;N<=10;N++){let L=N/10;h.k(.07,{ax:C.ax+u*.7*L,ay:C.ay*(1-L)+.22*4*L*(1-L)*.8,cy:-d.ruota+(d.ruota-.045)*L,pit:je*(1-L)+19*L,flip:-180*n(L*1.1),lift:.1*Math.sin(i*L),cx:-.36*L})}h.k(.12,{fx:.12,fy:-0,lift:.012,bx:-.3}),h.k(1.2,{ax:h.c.ax+.1,pit:21});let b=h.c;for(let N=1;N<=9;N++){let L=N/9;h.k(.075,{ax:b.ax+u*.7*L+.3*L,ay:.3*4*L*(1-L),cy:-.043-(d.ruota-.043)*L,pit:21*(1-L),flip:-180-180*n(L*1.15),lift:.14*Math.sin(i*L),cx:-.36*(1-L)})}return h.k(.03,{flip:-360,lift:0,...Nt}),De(h,u*1.4,.8)},primo(){let h=P(0),u=.6,x=-.75;h.k(0,{ax:x}),h.k(.55,{ax:x+=u*.55});for(let b=1;b<=9;b++){let N=b/9;h.k(.07,{ax:x+u*.4*N,ay:.3*N*(1-N)*4*.8,cy:-d.ruota*(1-N),cz:.104*N*0,flip:-90*n(N),lift:.03+.1*Math.sin(i*N)+.068*N,fz:-0})}h.K.slice(-9).forEach((b,N)=>{b.ay+=.108*(N+1)/9}),h.k(.05,{ay:.108,lift:.1}),h.k(1.2,{ax:h.c.ax+.08,ay:.108});let C=h.c;for(let b=1;b<=9;b++){let N=b/9;h.k(.08,{ax:C.ax+u*.72*N+.25*N,ay:.108*(1-N)+.28*4*N*(1-N),cy:-d.ruota*N,flip:-90-270*n(N*1.1),lift:.1*(1-N)+.1*Math.sin(i*N)})}return h.k(.03,{flip:-360,lift:0,...Nt}),De(h,u*1.5,.8)}},oe=(h,u,x)=>Math.atan2(x?h:-h,Math.max(.05,u))/t;function E(h,u,x,C,b={}){let N=x<u,L=R(Math.min(u,x)).p[1],V=b.v??.6,$=b.vx||0,X=h.c,st=It=>Math.sqrt(V*V+2*y*Math.max(0,L-R(It).p[1])),at=[u],B=u,ft=.01;for(;N?B>x:B<x;)B+=(N?-1:1)*st(B)*ft,at.push(B);at[at.length-1]=x;let tt=at.length-1,it=tt*ft,K=Math.max(6,Math.round(it/.04)),bt=b.yaw0??b.yaw??0,wt=b.yaw??bt;for(let It=h.K.length?1:0;It<=K;It++){let Ht=It/K,jt=Ht*tt,me=Math.min(tt-1,Math.floor(jt)),ce=at[me]+(at[me+1]-at[me])*(jt-me),St=R(ce),kt=bt+(wt-bt)*n(e((Ht-(b.da||0))/((b.a||1)-(b.da||0))));h.k(It?it/K:0,{ax:N?C-$*it*(1-Ht):C+$*it*Ht,ay:St.p[1],az:St.p[2],tilt:St.t,yaw:kt+oe($,st(ce),!N),pit:0,lean:0,cx:0,cy:-d.ruota,cz:0,tf:0,tr:0})}return h}let M={};function Y(h,u){if(M[h+u])return M[h+u];let x=u*90,C=$=>{let X=rn($,u,"V");return{...X,yaw:x+X.yaw}},b=($,X,st,at)=>ve("V",90,$,X,st,at,f.cop),N=($,X,st)=>G("V",90,{yaw:$},X,st,f.cop),L=($,X)=>({...G("V",90,{yaw:$,tilt:62},X,0,f.cop),tilt:62}),V={...{rock:()=>b({yaw:0,cx:-.08},["legno"],["rf"],[2,26]),axle:()=>C("5050"),5050:()=>C("5050"),50:()=>C("50"),ng:()=>C("ng"),smith:()=>C("smith"),feeble:()=>C("feeble"),crook:()=>C("crook"),lip:()=>C("lip"),disaster:()=>C("lip"),tail_:()=>C("tail"),blunt_:()=>L(u*9,-1),nb_:()=>L(u*171,1),feeblef:()=>b({yaw:x*.5,cx:-d.asse},["tr","rr"],["rf"],[-6,14]),tail:()=>N(u*180,-1,13),nose:()=>N(0,1,-13),pick:()=>b({yaw:0,cx:d.asse},["tf","rf"],null,[-12,0]),pivot:()=>b({yaw:u*180,cx:-d.asse},["tr","rr"],null,[15,0]),blunt:()=>N(0,-1,63),nb:()=>N(u*180,1,-63)}[h]()};return delete V.luci,!V.lean&&Math.abs(Math.sin(V.yaw*t))<.01&&(V.tilt=(V.tilt||0)+Math.cos(V.yaw*t)*V.pit,V.pit=0),M[h+u]=V}let _t={50:ye[50],ng:ye.ng,crook:ye.crook,tail_:ye.tail,blunt_:ye.blunt,nb_:ye.nb,tail:ye.tail,blunt:ye.blunt,nb:ye.nb,nose:ye.nose,pick:ye.ng,pivot:{bx:-.28},smith:ye.smith},dt=["5050","50","ng","smith","feeble","crook","lip","tail_","blunt_","nb_"],Pt=(h,u)=>{let x=s(s(s(s(r(1,90),r(2,h.tilt)),r(1,h.yaw)),r(2,h.pit)),r(0,h.lean));return l([h.ax,h.ay,h.az],o(x,[u*d.asse-h.cx,-d.y-h.cy,-h.cz]))},Lt=h=>{let u=R(Math.max(0,h)),x=u.t*t;return[0,u.p[1]+Math.cos(x)*d.r,u.p[2]+Math.sin(x)*d.r]},ct=(h,u,x)=>{let C=R(h);return{ax:x,ay:C.p[1],az:C.p[2],tilt:C.t,yaw:u,pit:0,lean:0,cx:0,cy:-d.ruota,cz:0,tf:0,tr:0}},lt=h=>h**1.75,Rt=h=>1-(1-h)**1.6;function Ft(h,u,x,C,{gira:b=n,va:N=n,salta:L=0,alza:V=0,su_:$=0,dopo:X=Nt,via:st=null,vx:at=0}={}){let B={...h.c},ft={...B,...u},tt=Pt(B,x),it=Pt(ft,x),K=Math.max(8,Math.round(C/.03)),bt={...Nt,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,...X};for(let wt=1;wt<=K;wt++){let It=wt/K,Ht=b(It),jt=N(It),me=Math.sin(i*It),ce=4*It*(1-It)*n(It/.22+.12),St=st?st(It,tt,it):[0,1,2].map(se=>tt[se]+(it[se]-tt[se])*jt),kt=se=>B[se]+(ft[se]-B[se])*Ht,Xt={};for(let se in bt)Xt[se]=B[se]+(bt[se]-B[se])*n(It);wt===K?h.k(C/K,{...u,...bt}):h.k(C/K,{ax:St[0],ay:St[1]+.55*L*ce,az:St[2]+L*ce*.8,cx:x*d.asse,cy:-d.y,cz:0,tilt:kt("tilt")+$*me,yaw:kt("yaw"),pit:kt("pit")+V*me,lean:kt("lean"),tf:0,tr:0,...Xt})}return h}let F=(h,u,x=1)=>(C,b,N)=>{let L=e(C/x),V=Lt(h+(u-h)*L);return x<1&&L>=1?[0,1,2].map($=>V[$]+(N[$]-V[$])*n((C-x)/(1-x))+0).map(($,X)=>X?$:b[0]+(N[0]-b[0])*C):[b[0]+(N[0]-b[0])*C,V[1],V[2]]},ot={rock:.3,tail:.235,nose:.235,pick:.235,blunt:.27,feeblef:.27,pivot:.27};function vt(h,u,x,C,b){let N=ot[u]??.25,L=d.asse,V=$=>({...x,ax:h.c.ax+b*$});if(u==="rock"&&Math.abs(x.yaw-h.c.yaw)>90)return Ft(h,x,-1,.62,{gira:$=>n($),va:n,salta:.09,alza:17,dopo:C});if(u==="rock"){let $=h.c,X={...$,tilt:R(.17).t+5},st=Lt(.2),at={cx:-L,cy:-d.y,ay:st[1],az:st[2]};return Ft(h,{...X,...at},-1,.2,{via:F(N+L,.2),gira:n}),Ft(h,x,-1,.3,{gira:lt,va:lt,dopo:C})}return u==="tail"||u==="nose"||u==="pick"?Ft(h,x,u==="tail"?-1:1,.4,{gira:$=>n($)*.55+lt($)*.45,va:Rt,salta:u==="pick"?.05:.012,dopo:C}):u==="blunt"?Ft(h,x,-1,.46,{gira:n,va:$=>n($),salta:.13,su_:7,dopo:C}):u==="pivot"?Ft(h,x,-1,.6,{gira:n,va:n,salta:.13,alza:12,dopo:C}):u==="ng"||u==="crook"?Ft(h,V(.5),1,.5,{va:Rt,salta:.07,alza:-9,dopo:C}):Ft(h,V(.48),-1,.48,{gira:$=>n($/.92),va:u==="feeblef"?n:Rt,salta:u==="feeblef"?.12:.055,alza:u==="pivot"?6:15,dopo:C})}let Et={rock:.42,lip:.42,disaster:.42,tail:.3,tail_:.3,nose:.3,pick:.36,blunt:.46,blunt_:.46,nb:.46,nb_:.46,pivot:.3};function Dt(h,u,x,C){let b=Et[u]??.42,N=d.asse,L=C?oe(C*.8,1.2,!0):0,V=X=>ct(b,x+L,h.c.ax+C*X*.6),$=Math.abs(x-h.c.yaw);if(["rock","lip","disaster"].includes(u)&&$<60){let X=u==="rock"?-1:1,st=Lt(.2),at=Math.cos(h.c.yaw*t)>0?1:-1;return Ft(h,{...h.c,tilt:R(.17).t+4,yaw:h.c.yaw,pit:0,lean:0,tf:0,tr:0,cx:X*N,cy:-d.y,cz:0,ax:h.c.ax+C*.1,ay:st[1],az:st[2]},X,.36,{gira:n,va:B=>n(B*1.25),dopo:u==="rock"?{bx:-.29}:{fx:.2,bx:-.28}}),Ft(h,V(.2),X,.2,{via:F(.2,b+N),gira:Rt}),b}return["rock","lip","disaster"].includes(u)?(Ft(h,V(.56),-1,.56,{gira:X=>n(X),va:X=>n(X),alza:20,salta:.05,dopo:{bx:-.24}}),b):["tail","tail_","nose","pivot"].includes(u)?(Ft(h,V(.38),u==="nose"?1:-1,.38,{gira:lt,va:lt,salta:u==="pivot"?.07:0}),b):u==="pick"?(Ft(h,V(.44),1,.44,{gira:n,salta:.12}),b):/^(blunt|nb)/.test(u)?(Ft(h,V(.48),/^nb/.test(u)?1:-1,.48,{gira:n,va:X=>.5*X+.5*n(X),salta:.17,su_:9}),b):u==="ng"||u==="crook"?(Ft(h,V(.52),1,.52,{gira:X=>n(X),va:X=>lt(X),salta:.07,alza:-8}),b):(Ft(h,V(.52),-1,.52,{gira:X=>n(X*1.02),va:X=>n((X-.22)/.78),salta:u==="feeblef"?.09:.035,alza:11}),b)}function Mt({c:h,sd:u=-1,fakie:x=!1,en:C="ollie",out:b="roll",fine:N,revert:L=0,pop:V=!1,gir:$=0,poi:X=null,mano:st=null,tieni:at=.62}){let B=P(90),ft=x?180*($?-Math.sign($):u):0,tt=Y(h,u),it=dt.includes(h),K=it?-u*.95:0,bt=C!=="ollie"||V,wt=it?.95:at,It=(it?.55+wt+.45:0)*K,Ht=-It/2,jt=bt?.34:ot[h]??.25;if(delete tt.luci,E(B,1.6,jt,Ht,{yaw:ft,v:bt?1:.6,vx:K}),bt){let Tt=B.c;B.k(.1,{fx:.08,bx:-.33,pit:0,ax:Tt.ax,ay:Tt.ay+.02}),B.k(.06,{pit:22,ay:Tt.ay+.06})}B.segna("centro",C==="ollie"?.1:0);let ce=Jt[C],St=bt?.66:.37,kt=tt.yaw;x&&!["tail"].includes(h)&&(kt=ft+($||0),(it||h==="axle")&&(kt=tt.yaw+Math.round((ft-tt.yaw)/360)*360)),ce[0]&&(kt=tt.yaw),bt?ne(B,{ax:Ht+K*St*.7,ay:f.cop,az:0,tilt:0,...tt,yaw:kt},C==="bigspin"?kt-ft>0?"fshove":"shove":C==="bigflip"?"varial":C,w(St)+(ce[1]||ce[2]?.06:0),St,{dopo:_t[h]||{},largo:ce[1]||ce[2]?.2:.09}):vt(B,h,{ay:f.cop,az:0,tilt:0,...tt,yaw:kt},_t[h]||{},K*.7),st&&(B.K[B.K.length-1].h=0);let Xt=B.c.ax;if(it?(B.k(wt*.5,{ax:Xt+K*wt*.5,pit:B.c.pit+1.5}),B.k(wt*.5,{ax:Xt+K*wt,pit:tt.pit})):(B.k(wt*.5,{pit:tt.pit+(h==="rock"?-3:1)}),B.k(wt*.5,{pit:tt.pit})),X){let Tt=Y(X,u),qt=Tt.yaw;B.k(.34,{tilt:0,...Tt,yaw:X==="tail"?u*180:qt,ax:B.c.ax+K*.15,..._t[X]||{}}),B.k(.5,{ax:B.c.ax})}B.segna("rientra");let se=Jt[b],Pe=N??u*180,re=Pe,Ne=b!=="roll",Se=Ne?.71:h==="blunt_"||h==="nb_"?.61:.42,Ue=R(Ne?.62:.42);Ne&&B.k(.12,{bx:-.33,fx:.08,pit:B.c.pit+(Math.abs(B.c.pit)>30||Math.abs(B.c.tilt)>30?0:12)});let yt=.62;if(Ne?ne(B,{ax:B.c.ax+K*Se*.6,ay:Ue.p[1],az:Ue.p[2],tilt:Ue.t,yaw:re+oe(K*.8,1.2,!0),pit:0,lean:0,cx:0,cy:-d.ruota,cz:0},b==="bigspin"?"shove":b,.36,Se,{largo:/^(blunt|nb)/.test(h)?.2:.12}):yt=Dt(B,X||h,re,K),E(B,yt,L?2.2:1.7,B.c.ax,{yaw0:re,yaw:re+(L?Math.sign(re||u)*180:0),da:.08,a:.62,v:Ne?1.2:1,vx:K*.8}),K){let Tt=B.K.map(ae=>ae.ax),qt=(Math.min(...Tt)+Math.max(...Tt))/2;B.K.forEach(ae=>{ae.ax-=qt})}return B}let xt=h=>{let{corpo:u=0,en:x="ollie",fakie:C=!1,alto:b=.7,presa:N=null,piega:L={},piedi:V=null,revert:$=0,lato:X=-1,sulTail:st=null,dx:at=.5}=h,B=P(90),ft=C?180*(u?-Math.sign(u):1):0,tt=-Math.sign(u||0)*at,it=Math.sqrt(8*b/y),K=Math.sqrt(2*y*b)/.96,bt=-tt*it/2,wt=Jt[x];E(B,1.6,.225,bt,{yaw:ft,v:K,vx:tt});let It=B.c.yaw-ft,Ht=B.c,jt=26,me=.26,ce=R(me),St=(C?-1:1)*(N?13:24),kt={bx:-.32,fx:.06};B.k(.07,{...kt,ay:Ht.ay+.05,az:Ht.az+.004,ax:Ht.ax+tt*.07}),B.k(.06,{pit:Math.abs(St),ay:Ht.ay+.125,az:Ht.az+.025,ax:Ht.ax+tt*.13});let Xt=B.c;B.segna("centro");for(let Pe=1;Pe<=jt;Pe++){let re=Pe/jt,Ne=Math.sin(i*re),Se=e((re-.04)/(N?.42:.7)),Ue=wt[1]||wt[2]?n(e((re-.03)/.1))*(1-n(e((re-(N?.36:.62))/.1))):0,yt=Math.sin(i*e(re/(N?.42:.62))),Tt=N?n(e((re-(wt[1]||wt[2]?.4:.1))/.14))*(1-n(e((re-.78)/.14))):0,qt=n(e((re-.18)/.25))*(1-n(e((re-.62)/.25))),ae=Math.sign(wt[2]),Fe={ax:Xt.ax+tt*it*re,ay:Xt.ay+(ce.p[1]-Xt.ay)*re+4*b*re*(1-re),az:Xt.az+(ce.p[2]-Xt.az)*re+.13*Ne,tilt:Xt.tilt+(ce.t-Xt.tilt)*re-(h.piano??9)*Ne,yaw:ft+It*(1-re)+oe(tt,K,!0)*re+u*(re*.5+n(re)*.5),pit:Xt.pit*(1-n(re*2.5))+(L.pit||0)*qt,lean:(L.lean||0)*qt,spin:wt[1]*(Se*.9+n(Se)*.1),flip:wt[2]*(Se*.9+n(Se)*.1),...wt[1]&&Pe<jt?{gi:1,pa:(L.pit||0)*qt,pb:(wt[2]?15:5)*n(re/.12)*(1-n((Se-.8)/.2))}:{gi:0,pa:0,pb:0},lift:.16*Ue,fx:.1+.07*n(re*3)+(ae?.1*yt*Ue:0),fz:ae*.16*yt*Ue,fy:0,bx:-.3+.1*n(re*3),bz:wt[1]?-.1*yt*Ue:0,h:Tt,hx:N?N[0]:0,hz:N?N[1]:.1};h.giu&&(Fe.tilt+=h.giu*n(re)),V&&Object.assign(Fe,V(qt,Fe)),Pe===jt&&Object.assign(Fe,Nt,{lift:0,h:0,pit:0,lean:0,spin:wt[1],flip:wt[2]}),B.k(it/jt,Fe)}if(h.giu&&B.K.slice(-1)[0].tilt,B.segna("rientra",-.18),st)return B;let se=ft+u;return E(B,me,$?2.2:1.7,B.c.ax,{yaw0:se,yaw:se+($?Math.sign(u)*180:0),da:.12,a:.62,v:K,vx:tt}),h.giu&&B.K.forEach((Pe,re)=>{re>B.K.length-14&&(Pe.tilt+=h.giu)}),B},gt=(h,u,x,C=-1,b=0,N={})=>{let L=xt({...h,sulTail:!0}),V=L.K.length,$=Y(u,C),X=L.c.yaw,st=Math.floor(V-11),at=L.K[st],B=L.K[V-1].t-at.t;for(let K=st+1;K<V;K++){let bt=(L.K[K].t-at.t)/B,wt=n(bt),It=L.K[K],Ht=(me,ce)=>me+(ce-me)*wt,jt=$.yaw+Math.round((X-$.yaw)/360)*360;It.tilt=Ht(It.tilt,$.tilt||0),It.pit=Ht(It.pit,$.pit),It.lean=Ht(It.lean,$.lean||0),It.yaw=Ht(It.yaw,jt),It.cx=Ht(0,$.cx),It.cy=Ht(-d.ruota,$.cy),It.ax=It.ax,It.ay=Ht(It.ay,f.cop),It.az=Ht(It.az,0),K===V-1&&Object.assign(It,_t[u]||{},N)}Object.assign(L.c,L.K[V-1]),delete L.c.arco,delete L.c.t;let ft=Math.round(L.c.yaw/180)*180;L.k(.3,{pit:$.pit-2}),L.k(.3,{pit:$.pit});let tt=x??ft,it=Dt(L,u,tt,0);return E(L,it,1.7,L.c.ax,{yaw0:tt,yaw:b?tt-180:tt,da:.1,a:.6,v:1.1}),L},le=({sd:h=-1,presa:u=[.05,-.1],fine:x=null,piega:C=0,unPiede:b=!1,fakie:N=!1,giro:L=180,duePrese:V=!1})=>{let $=P(90),X=N?180:0,st=30;E($,1.6,.16,0,{yaw:X,v:1.1}),$.segna("centro");let at=$.c,B=R(.3),ft=x??h*L;for(let tt=1;tt<=st;tt++){let it=tt/st,K=n(e(it/.4))*(1-n(e((it-.62)/.38))),bt=n(e((it-.04)/.14))*(1-n(e((it-.84)/.12)));$.k(1.65/st,{ax:-h*.12*K,ay:at.ay+(B.p[1]-at.ay)*it+1*K,az:at.az+(B.p[2]-at.az)*it-.06*K+.1*Math.sin(i*it),tilt:at.tilt+88*K,pit:C*K,yaw:X+ft*n(e((it-.3)/.45))-0,h:bt,hx:u[0],hz:u[1],k:n(e((it-.1)/.12))*(1-n(e((it-.8)/.1))),kX:h*.1,kY:f.cop+.01,kZ:0,...b?{fy:.22*K,fx:.17+.16*K}:{}})}return $.segna("rientra",-.3),E($,.3,1.7,0,{yaw:$.c.yaw,v:1}),$},Zt=({corpo:h=-180,piede:u="f",presa:x=[.02,.1],alto:C=.42,su_:b=null,fine:N,arco:L=0})=>{let V=P(90),$=24,X=u+"w",st=u+"X",at=u+"Y",B=u+"Z";E(V,1.6,.3,0,{yaw:0,v:.9});let ft=V.c,tt=R(.34),it=b?Y(b,-1):null;V.k(1e-4,{[st]:.16,[at]:f.H+.012,[B]:-.2}),V.segna("centro");let K=it?it.yaw:h;for(let bt=1;bt<=$;bt++){let wt=bt/$,It=n(e((wt-.04)/.2))*(1-n(e((wt-.5)/.28))),Ht=Math.sin(i*wt),jt=n(e((wt-.55)/.45)),me=it?[0,f.cop,0]:tt.p;V.k(1.36/$,{ax:-.05*Ht,ay:ft.ay+(me[1]-ft.ay)*wt+C*Ht+.1*Ht,az:ft.az+(me[2]-ft.az)*wt+.26*Ht,tilt:ft.tilt+((it?it.tilt||0:tt.t)-ft.tilt)*jt-12*Ht,yaw:K*n(e((wt-.22)/.6)),pit:it?it.pit*jt:0,lean:L*Ht,cx:it?it.cx*jt:0,cy:it?-d.ruota+(it.cy+d.ruota)*jt:-d.ruota,[X]:It,h:n(e((wt-.03)/.14))*(1-n(e((wt-.8)/.15))),hx:x[0],hz:x[1],...bt===$&&it?_t[b]||{}:{}})}if(V.segna("rientra",it?.5:-.3),it){V.k(.28,{pit:it.pit-2}),V.k(.28,{pit:it.pit});let bt=Dt(V,b,N??K,0);E(V,bt,2.2,0,{yaw:V.c.yaw,v:1.1})}else E(V,.34,2.2,0,{yaw:V.c.yaw,v:1.1});return V},At=[0,.1],de=[.1,.1],Ge=[.02,-.1],un=[.1,-.1],cs=[-.08,-.1],Ni=[-.4,0],Xn=[.4,0],Xs={"v-pump":()=>{let h=P(90);return E(h,3.1,.75,0,{yaw:0,v:.2}),h.segna("rientra"),E(h,.75,3.1,0,{yaw:0,v:.2}),h},"v-kickturn-b":()=>ei(-1),"v-kickturn-f":()=>ei(1),"sp-dropin":()=>{let h=P(90),u=Y("tail",1);h.k(0,{ay:f.cop,...u,...ye.tail,fx:.1,fy:0}),h.k(.7,{tilt:u.tilt-2}),h.segna("centro"),h.k(.25,{fx:.17,tilt:u.tilt-3}),h.segna("rientra",.1);let x=Dt(h,"tail",h.c.yaw,0);return E(h,x,4,0,{yaw:h.c.yaw,v:1}),h},"v-tail":()=>Mt({c:"tail",sd:1,fakie:!0,fine:180}),"sp-rock":()=>Mt({c:"rock",fine:0}),"sp-axle":()=>Mt({c:"axle"}),"v-nose":()=>Mt({c:"nose",fine:0}),"v-pivot":()=>Mt({c:"pivot"}),"v-rnr-b":()=>Mt({c:"rock",fine:-180}),"v-rnr-f":()=>Mt({c:"rock",fine:180}),"v-fakierock":()=>Mt({c:"rock",fakie:!0,gir:-180,fine:0,sd:-1,frk:1}),"v-slash-f":()=>hs(1),"v-slash-b":()=>hs(-1),"v-feeblefakie":()=>Mt({c:"feeblef",sd:1,fine:0}),"v-ollietofakie":()=>xt({alto:.34}),"v-fakieollie":()=>xt({fakie:!0,alto:.34}),"v-boneless":()=>Zt({}),"sp-qblunt":()=>Mt({c:"blunt",fine:0}),"v-noseblunt":()=>Mt({c:"nb",sd:1,pop:!0,fine:180}),"v-ollie-f":()=>xt({corpo:180,alto:.42}),"v-ollie-b":()=>xt({corpo:-180,alto:.42}),"v-air-f":()=>xt({corpo:180,presa:[-.04,.1],alto:.75}),"v-air-b":()=>xt({corpo:-180,presa:Ge,alto:.75}),"v-texas":()=>Zt({corpo:180,piede:"b",presa:Ni,alto:.34}),"v-sweeper":()=>Zt({corpo:-180,piede:"b",presa:Xn,alto:.4,su_:"tail",arco:34}),"v-nosepick":()=>{let h=Mt({c:"pick",fine:0,tieni:.9});return qs(h,Xn,.8,2.7),h},"v-indy":()=>xt({corpo:-180,presa:At,alto:.8}),"v-mute":()=>xt({corpo:-180,presa:de,alto:.8}),"v-lien":()=>xt({corpo:180,presa:un,alto:.8,piega:{pit:14}}),"v-method":()=>xt({corpo:-180,presa:Ge,alto:.85,piega:{lean:62,pit:8}}),"v-stale":()=>xt({corpo:180,presa:cs,alto:.82}),"v-japan":()=>xt({corpo:-180,presa:de,alto:.85,piega:{lean:55,pit:-10}}),"sp-handplant":()=>le({}),"v-invert-tuck":()=>le({presa:de,piega:26}),"v-invert-fakie":()=>le({fine:0}),"v-invert-onefoot":()=>le({unPiede:!0}),"v-invert-f":()=>le({sd:1,presa:At}),"v-eggplant":()=>le({sd:-1,presa:At}),"v-andrecht":()=>le({sd:-1,presa:Ge,piega:-14}),"v-hohoplant":()=>{let h=le({fine:0,piega:10});return h.due=1,h.K.forEach(u=>{u.h=0}),h},"v-elguerial":()=>le({fakie:!0,fine:-360}),"v-miller":()=>le({sd:1,presa:At,fine:360}),"v-nocomply":()=>{let h=Mt({c:"tail",en:"shove",sd:1,fine:180}),u=.72;return h.K.forEach(x=>{x.fw=n(e((x.t-u)/.16))*(1-n(e((x.t-u-.52)/.24))),x.fX=.2,x.fY=f.H+.012+.16*n(e((x.t-u-.46)/.2)),x.fZ=-.24,x.fA=0}),h},"v-halfcab-b":()=>xt({fakie:!0,corpo:-180,alto:.4}),"v-halfcab-f":()=>xt({fakie:!0,corpo:180,alto:.4}),"v-fastplant":()=>Zt({piede:"b",presa:At,alto:.5}),"v-tailgrab":()=>xt({corpo:-180,presa:Ni,alto:.8,piega:{pit:14}}),"v-nosegrab":()=>xt({corpo:-180,presa:Xn,alto:.8,piega:{pit:-14}}),"v-crailair":()=>xt({corpo:180,presa:Xn,alto:.8,piega:{pit:-10,lean:14}}),"v-roast":()=>xt({corpo:180,presa:[-.02,-.1],alto:.82,piega:{lean:-10}}),"v-bigspin":()=>xt({corpo:-180,en:"shove",alto:.5}),"v-fsflip":()=>xt({corpo:180,en:"kick",alto:.52}),"v-bsflip":()=>xt({corpo:-180,en:"kick",alto:.52}),"v-lien-tail":()=>gt({corpo:180,presa:un,alto:.75},"tail",180,1),"v-air-tail":()=>gt({corpo:-180,presa:Ge,alto:.75},"tail"),"v-bodyjar":()=>gt({corpo:-180,presa:Xn,alto:.7,piega:{pit:14}},"tail"),"v-madonna":()=>gt({corpo:180,presa:un,alto:.8,piedi:h=>({fy:-.12*h,fz:.3*h,fx:.2})},"tail",180,1),"v-air-disaster":()=>gt({corpo:-180,presa:Ge,alto:.75},"disaster"),"v-indy-disaster":()=>gt({corpo:-180,presa:At,alto:.75},"disaster"),"v-boneless-disaster":()=>Zt({su_:"disaster"}),"v-boneless-tail":()=>Zt({su_:"tail"}),"v-boneless-axle":()=>Zt({su_:"axle",fine:-180}),"v-sweeper-disaster":()=>Zt({piede:"b",presa:Xn,su_:"disaster",arco:34}),"v-fastplant-disaster":()=>Zt({piede:"b",presa:At,su_:"disaster",alto:.5}),"v-kick-indy":()=>xt({corpo:-180,en:"kick",presa:At,alto:.9}),"v-heel-indy":()=>xt({corpo:-180,en:"heel",presa:At,alto:.9}),"v-varial-indy":()=>xt({corpo:-180,en:"varial",presa:At,alto:.95}),"v-tre-indy":()=>xt({corpo:-180,en:"tre",presa:At,alto:1}),"v-kick-melon":()=>xt({corpo:-180,en:"kick",presa:Ge,alto:.9}),"v-indy-360":()=>xt({corpo:-360,presa:At,alto:.95}),"v-cab-indy":()=>xt({fakie:!0,corpo:-360,presa:At,alto:.95}),"v-stale-360":()=>xt({corpo:360,presa:cs,alto:.95}),"v-540-tailgrab":()=>xt({corpo:-540,presa:Ni,alto:1.1}),"v-540-stale":()=>xt({corpo:540,presa:cs,alto:1.1}),"v-540-varial":()=>xt({corpo:-540,en:"shove",presa:At,alto:1.15,giu:0,piega:{lean:50}}),"v-540-kick":()=>xt({corpo:-540,en:"kick",presa:de,alto:1.2,piega:{lean:50}}),"v-720-varial":()=>xt({corpo:-720,en:"shove",presa:At,alto:1.25}),"v-judo":()=>xt({corpo:-180,presa:Ge,alto:.85,piedi:h=>({fx:.17+.28*h,fz:.12*h,fy:.06*h})}),"v-airwalk":()=>xt({corpo:-180,presa:Xn,alto:.95,piedi:h=>({fx:.17+.16*h,fz:-.26*h,fy:.02*h,bx:-.2-.1*h,bz:.28*h,by:.02*h})}),"v-benihana":()=>xt({corpo:-180,presa:Ni,alto:.9,piedi:h=>({bz:-.12*h,by:-.3*h,bx:-.22+.02*h})}),"v-bsvarial":()=>xt({corpo:-180,en:"shove",presa:null,alto:.75}),"v-saranwrap":()=>xt({corpo:-180,presa:Xn,alto:.9,piedi:(h,u)=>({fx:.2+.3*Math.sin(h*i),fz:.22*Math.sin(h*i*2),fy:.16*Math.sin(h*i)})}),"v-cab":()=>xt({fakie:!0,corpo:-360,alto:.75}),"v-fscab":()=>xt({fakie:!0,corpo:360,alto:.75}),"v-360-f":()=>xt({corpo:360,alto:.75}),"v-360-b":()=>xt({corpo:-360,alto:.75}),"v-fs540":()=>xt({corpo:540,presa:[-.04,.1],alto:1.1}),"v-rodeo":()=>xt({corpo:540,presa:un,alto:1.2,piega:{lean:-110}}),"v-540":()=>xt({corpo:-540,presa:de,alto:1.15,piega:{lean:100}}),"v-720":()=>xt({corpo:-720,presa:de,alto:1.3,piega:{lean:40}}),"v-900":()=>xt({corpo:-900,presa:At,alto:1.45,piega:{lean:60}}),"v-1080":()=>xt({corpo:-1080,presa:de,alto:1.6,piega:{lean:30}}),"v-crail":()=>{let h=Mt({c:"tail_",sd:-1,pop:!0});return qs(h,Xn,1.1,2.9),h},"v-5050-tail":()=>Mt({c:"5050",sd:-1,poi:"tail",fine:-180}),"v-smith-tail":()=>Mt({c:"smith",sd:1,poi:"tail",fine:180}),"v-5050-50":()=>Mt({c:"5050",sd:1,poi:"50",fine:180}),"v-halfcab-disaster":()=>Mt({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-blunt":()=>Mt({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-axle":()=>Mt({c:"axle",fakie:!0,gir:-180,pop:!0,fine:180}),"v-halfcab-smith":()=>Mt({c:"smith",sd:1,fakie:!0,gir:180,pop:!0,fine:-180}),"v-ollie-f-revert":()=>xt({corpo:180,alto:.42,revert:1}),"v-ollie-b-revert":()=>xt({corpo:-180,alto:.42,revert:1}),"v-air-f-revert":()=>xt({corpo:180,presa:[-.04,.1],alto:.75,revert:1}),"v-air-b-revert":()=>xt({corpo:-180,presa:Ge,alto:.75,revert:1}),"v-indy-revert":()=>xt({corpo:-180,presa:At,alto:.8,revert:1}),"v-halfcab-disaster-revert":()=>Mt({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0,revert:1}),"v-halfcab-blunt-shove":()=>Mt({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"shove"}),"v-halfcab-blunt-kick":()=>Mt({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"kick"})};function qs(h,u,x,C){h.K.forEach(b=>{b.h=n(e((b.t-x)/.2))*(1-n(e((b.t-C+.2)/.2))),b.hx=u[0],b.hz=u[1]})}function ei(h){let u=P(90),x=-h*.35;E(u,3,.8,0,{yaw:0,v:.35,vx:x}),u.segna("centro"),qe(u);let C={...u.c},b=16,N=h*180+oe(x,.5,!0);for(let L=1;L<=b;L++){let V=L/b;u.k(.85/b,{ax:C.ax+x*.2*V,yaw:C.yaw+(N-C.yaw)*n(V),pit:13*Math.sin(i*V)**.7,bx:-.2-.1*Math.sin(i*V)})}return Ke(u),u.segna("rientra",-.1),E(u,.8+2*d.asse,3,u.c.ax,{yaw:h*180,v:.5,vx:x}),u}function hs(h){let u=P(90),x=-h*1.15;E(u,2.6,.42,-x*.62,{yaw:0,v:1.3,vx:x}),u.segna("centro");let C=Y("50",h),b=u.c;return Ft(u,{...C,tilt:24,yaw:h*92,pit:15,lean:h*-4,tf:0,tr:0,cx:-d.asse,cy:-d.y,cz:0,ax:b.ax+x*.5+h*0,ay:f.cop+.035,az:.01},-1,.5,{gira:N=>.55*N+.45*n(N),va:Rt,salta:.05,alza:4,dopo:{bx:-.29}}),u.k(.07,{ax:u.c.ax+x*.07,yaw:h*100}),u.segna("rientra",-.05),Ft(u,ct(.55,h*180+oe(x,1.3,!0),u.c.ax+x*.45),-1,.48,{gira:N=>.5*N+.5*n(N),va:N=>N**1.4,salta:.03,alza:3}),E(u,.55,2.7,u.c.ax,{yaw:h*180,v:1.4,vx:x}),u}let Ur={rock:["rock",-1,0],axle:["axle",-1],5050:["5050",1],"5050b":["5050",-1],50:["50",1],tail:["tail",1,180],nose:["nose",-1,0],blunt:["blunt",-1,0],nb:["nb",1,180],disaster:["disaster",-1],disasterf:["disaster",1],feeble:["feeble",-1],smith:["smith",1],lipslide:["lip",-1],nosegrindf:["ng",1],nosegrind:["ng",-1],tailslidef:["tail_",1],tailslide:["tail_",-1]},Fr=(h,u)=>h[2]??u*180;function us(h){if(Xs[h])return Xs[h]();let u=h.slice(2),x=u.match(/^(5050|50|smith|feeble|lipslide|nosegrind|tailslide|crook|disaster|bluntslide|nbslide)-([fb])$/);if(x){let ft={lipslide:"lip",nosegrind:"ng",tailslide:"tail_",bluntslide:"blunt_",nbslide:"nb_"}[x[1]]||x[1],tt=x[2]==="f"?1:-1;return Mt({c:ft,sd:tt,pop:["lip","tail_","disaster","blunt_","nb_"].includes(ft)})}let C=u.match(/^(kick|heel|varial|tre|hard|shove)fakie$/);if(C)return xt({en:C[1],alto:.5});let b=u.split("-"),N="ollie",L="roll",V=0,$=["shove","kick","heel","varial","bigspin","bigflip","tre"];$.includes(b[0])&&(N=b.shift()),b[b.length-1]==="revert"?(V=1,b.pop()):$.includes(b[b.length-1])&&b.length>1&&(L=b.pop());let X=Ur[b.join("-")];if(!X)throw new Error("rampa sconosciuta: "+h);let[st,at]=X,B=Fr(X,at);return Mt({c:st,sd:at,en:N,out:L,fine:L==="bigspin"?B+(B?Math.sign(B):-1)*180:B,revert:V,fakie:st==="tail"&&N==="ollie",pop:["lip","tail_","disaster","nb"].includes(st)})}let Ys=h=>{if(/^v-/.test(h)||["sp-dropin","sp-rock","sp-axle","sp-qblunt","sp-handplant"].includes(h))return"V";if(/^sp-/.test(h))return"F";let u=h.split("-");return u.length<4?u[2]?"M":"F":/manual/.test(u[2])?"M":u[2][0]};function fs(h){let u=h.split("-"),x={fs180:"bs180",bs180:"fs180",fs360:"bs360",bs360:"fs360",fsflip:"bsflip",bsflip:"fsflip",fsheel:"bsheel",bsheel:"fsheel"};if(u[0]==="s"){let b=ni(h);return b.P.nollie=!0,b}if(u[0]!=="n"||u[2])return ni(h);let C=ni("n-"+(x[u[1]]||u[1]));return C.P.nollie=!0,C}function ni(h){let u=Ys(h);if(u==="V")return{P:us(h),s:u};if(/^sp-/.test(h)){let $=he[h.slice(3)](),X=$.F;if(!X.some(st=>st.n==="aria")){let st=X.findIndex(at=>at.n==="atterra");X.splice(st,0,{n:"aria",t:Math.min(X[st].t-.4,X[st-1].t+.3+(st<2?.3:0))})}return{P:$,s:u}}let[x,C,b,N,L="roll"]=h.split("-"),V=x==="s"||x==="n"&&!b;return x={r:"r",s:"r",f:"f",n:b?"n":"f"}[x],b?/manual/.test(b)?(N&&N!=="f"&&N!=="b"&&(L=N),{P:tn(x,C,b,L),s:u,specchio:V}):{P:Ut(x,C,b.slice(1),b[0],N,L),s:u,specchio:V}:{P:sn(x,C),s:u,specchio:V}}function Wo(h,u){let x=rt(h,u.tav,...u.tau),C=0,b=null,N=(X,st,at)=>{for(let B of st){let ft=Q(X,B),tt=z(h,ft)-(at?B[3]:0);tt<C&&(C=tt,b=ft)}};N(u.tav,k);for(let X of x)N(X,H),N(X,D,1);if(C>-.001)return null;let L=.002,V=[0,1,2].map(X=>{let st=[...b],at=[...b];return st[X]+=L,at[X]-=L,z(h,st)-z(h,at)}),$=Math.hypot(...V)||1;return c(V,-C/$)}let ii=[-1,-.97,-.86,-.62,-.36,-.12,.14,.4,.64,.84,.95,1.04].map(h=>h*.148),Or=[.0165,.0285,.0375,.041,.0405,.043,.048,.052,.052,.0435,.0305,.008],Xo=[.03,.055,.078,.086,.088,.08,.064,.052,.045,.039,.032,.024],Br=(h,u)=>{let x=0;for(;x<ii.length-2&&ii[x+1]<u;)x++;return h[x]+(h[x+1]-h[x])*e((u-ii[x])/(ii[x+1]-ii[x]))},zr=[];for(let h=-20;h<=20;h++)for(let u=-4;u<=4;u++){let x=h*.0202,C=u/4*T(x);zr.push([x,m(x,C)+.0066,C],[x,m(x,C)-d.sotto,C])}function $i(h,u,x){let C=a(h.q),b=o(h.q,[0,1,0]),N=o(u.tav.q,[0,1,0]),L=.006*n((.985-Math.abs(b[0]*N[0]+b[1]*N[1]+b[2]*N[2]))/.06),V=Math.tan((h.f||0)*t),$=0,X=0,st=9,at=0,B=ft=>{let tt=o(C,l(ft,c(h.p,-1)));if(tt[2]<ii[0]||tt[2]>ii[11])return;let it=Br(Or,tt[2]),K=Math.max(0,tt[2]-.055)*V-L,bt=Br(Xo,tt[2]);Math.abs(tt[0])>=it||tt[1]<=K+5e-4||tt[1]>=K+bt||($=Math.max($,tt[1]-K),X=Math.max(X,K+bt-tt[1]))};for(let ft of zr)B(Q(u.tav,ft));for(let ft of x){for(let tt of H)B(Q(ft,tt));for(let tt of D)B(Q(ft,tt))}return $}let S=.43,O=h=>{let u=Math.hypot(...h)||1;return c(h,1/u)},et=(h,u)=>[h[1]*u[2]-h[2]*u[1],h[2]*u[0]-h[0]*u[2],h[0]*u[1]-h[1]*u[0]],q=(h,u)=>h[0]*u[0]+h[1]*u[1]+h[2]*u[2];function J(h,u){h=O(h);let x=O(et(h,u)),C=et(x,h),b=[x,h,C],N=x[0]+h[1]+C[2],L;if(N>0){let V=Math.sqrt(N+1)*2;L=[(h[2]-C[1])/V,(C[0]-x[2])/V,(x[1]-h[0])/V,V/4]}else if(x[0]>h[1]&&x[0]>C[2]){let V=Math.sqrt(1+x[0]-h[1]-C[2])*2;L=[V/4,(h[0]+x[1])/V,(C[0]+x[2])/V,(h[2]-C[1])/V]}else if(h[1]>C[2]){let V=Math.sqrt(1+h[1]-x[0]-C[2])*2;L=[(h[0]+x[1])/V,V/4,(C[1]+h[2])/V,(C[0]-x[2])/V]}else{let V=Math.sqrt(1+C[2]-x[0]-h[1])*2;L=[(C[0]+x[2])/V,(C[1]+h[2])/V,V/4,(x[1]-h[0])/V]}return L}function Ot(h,u,x,C){let b=[0,.082,-.08],N=h.length,L=h.map(yt=>[Q(yt.fr,b),Q(yt.re,b)]),V=C?yt=>yt:yt=>[yt[0],0,yt[2]],$=h.map(yt=>[V(o(yt.fr.q,[0,0,1])),V(o(yt.re.q,[0,0,1]))]),X=(yt,Tt)=>{let qt=Math.max(.6,Tt*u),ae=Math.ceil(qt*2.5);return yt.map((Fe,ee)=>{let Ct=0,te=yt[0].map(()=>0);for(let Oe=-ae;Oe<=ae;Oe++){let ze=Math.exp(-.5*(Oe/qt)**2),He=yt[Math.max(0,Math.min(N-1,ee+Oe))];Ct+=ze;for(let xe=0;xe<te.length;xe++)te[xe]+=He[xe]*ze}return te.map(Oe=>Oe/Ct)})},st=L.map(([yt,Tt])=>c(l(yt,Tt),.5)),at=C?1:.6,B=X(st,.085*at),ft=X($.map(([yt,Tt])=>l(O(yt),O(Tt))),.06*at).map(O),tt=X(L.map(([yt,Tt])=>V(l(yt,c(Tt,-1)))),.06*at),it=[0,1].map(yt=>X($.map(Tt=>O(Tt[yt])),.05)),K=st[0][1],bt=C?X(X(h.map(yt=>O(l(l(o(yt.fr.q,[0,.5,0]),o(yt.re.q,[0,.5,0])),[0,.42,0]))),.1).map(O),.05).map(O):h.map(()=>[0,1,0]),wt=(x.find(yt=>yt.n==="stacca")||{t:.5}).t,It=(x.find(yt=>yt.n==="atterra")||{t:9}).t,Ht=C?99:(x.find(yt=>yt.n==="sopra")||{t:99}).t,jt=C?99:(x.find(yt=>yt.n==="esci")||{t:99}).t,me=(yt,Tt,qt,ae)=>Math.exp(-(((yt-Tt)/(yt<Tt?qt:ae))**2)),ce=[];ft.forEach((yt,Tt)=>{let qt=Math.atan2(yt[2],yt[0]);if(Tt){let ae=ce[Tt-1];for(;qt-ae>i;)qt-=2*i;for(;qt-ae<-i;)qt+=2*i}ce.push(qt)});let St=yt=>ce[Math.max(0,Math.min(N-1,Math.round(yt*u)))],kt=[wt+.16,jt+.06].filter(yt=>yt<50),Xt=(yt,Tt)=>Math.max(-Tt,Math.min(Tt,yt)),se=C?ft:ft.map((yt,Tt)=>{let qt=Tt/u,ae=Xt(St(qt+.075)-ce[Tt],.6);for(let Ct of kt)ae+=-Xt(.17*(St(Ct+.62)-St(Ct)),.5)*me(qt,Ct-.03,.26,.09);let Fe=Math.cos(ae),ee=Math.sin(ae);return[yt[0]*Fe-yt[2]*ee,yt[1],yt[0]*ee+yt[2]*Fe]}),Pe=yt=>yt<-.03?0:n((yt+.03)/.11)*Math.exp(-Math.max(0,yt-.09)*6.2)*Math.cos(Math.max(0,yt-.09)*9),re=yt=>{let Tt=h[Math.max(0,Math.min(N-1,Math.round(yt*u)))];return o(Tt.tav.q,[1,0,0])[1]*(o(Tt.tav.q,[0,1,0])[1]<0?-1:1)},Se=(C?null:h.map((yt,Tt)=>{let qt=Tt/u,ae=B[Tt][1]-K,Fe=.15*Pe(qt-It)+.125*Pe(qt-Ht)+.005*Math.sin(qt*7.1),ee=0,Ct=O(tt[Tt]),te=n((qt-Ht-.02)/.12)*(1-n((qt-jt+.02)/.1));for(let Be of kt){Fe+=.155*me(qt,Be-.05,.24,.075)-.05*me(qt,Be+.07,.05,.11);let fn=Math.sign(L[Math.min(N-1,Math.round((Be+.03)*u))][0][1]-L[Math.min(N-1,Math.round((Be+.03)*u))][1][1])||1;ee+=fn*(.075*me(qt,Be-.01,.2,.1)-.03*me(qt,Be+.2,.1,.16))}let Oe=(L[Tt][0][1]-L[Tt][1][1])/.37;ee+=te*Xt(Oe,.5)*.3;let ze=te*(.016*Math.sin(qt*11)+.011*Math.sin(qt*17+1)),He=h[Math.min(N-1,Tt+1)].tav.p[0]-h[Math.max(0,Tt-1)].tav.p[0],xe=-Math.sign(He)*.06*te*Math.abs(Ct[2]),ke=.125+Fe*.42;return[B[Tt][0]-se[Tt][0]*ke-Ct[0]*(ee+ze)+xe,K+.775-Fe+ae*.58,B[Tt][2]-se[Tt][2]*ke-Ct[2]*(ee+ze)]}))||h.map((yt,Tt)=>{let qt=Tt/u,ae=B[Tt][1]-K,Fe=qt-It,ee=.092*me(qt,wt+.03,.24,.1)-.025*me(qt,wt+.24,.08,.12)+(Fe>-.1?.122*Math.exp(-Math.max(0,Fe-.13)*5.2)*Math.cos(Math.max(0,Fe-.13)*7.5)*n((Fe+.02)/.15):0)+.004*Math.sin(qt*7.1),Ct=O(tt[Tt]),te=.055*me(qt,wt+.1,.2,.16)-.03*me(qt,It+.1,.12,.25);if(C){let Oe=.7-ee*.8;return l(l(B[Tt],c(bt[Tt],Oe)),l(c(se[Tt],-(.125+ee*.35)),c(Ct,-te)))}return[B[Tt][0]-se[Tt][0]*(.125+ee*.35)-Ct[0]*te,K+.765-ee+ae*.6,B[Tt][2]-se[Tt][2]*(.125+ee*.35)-Ct[2]*te]}),Ue=[0,1].map(yt=>{let Tt=L[0][yt],qt=[0,0,0],ae=8,Fe=1/u/ae,ee=[[0,0,0]];qt=c(l(L[Math.min(1,N-1)][yt],c(L[0][yt],-1)),u);for(let Ct=1;Ct<N;Ct++){for(let te=1;te<=ae;te++){let Oe=l(c(L[Ct-1][yt],1-te/ae),c(L[Ct][yt],te/ae)),ze=c(l(L[Ct][yt],c(L[Ct-1][yt],-1)),u);for(let He=0;He<3;He++)qt[He]+=(520*(Oe[He]-Tt[He])+20*(ze[He]-qt[He]))*Fe,Tt=Tt.slice(),Tt[He]+=qt[He]*Fe}ee.push(l(Tt,c(L[Ct][yt],-1)))}return ee});h.forEach((yt,Tt)=>{let qt=se[Tt],ae=O(tt[Tt]),Fe=Tt/u,ee=.035*me(Fe,wt+.36,.12,.22),Ct=O(l(l(bt[Tt],c(qt,.26)),c(ae,ee*-4)));yt.bu={p:l(Se[Tt],c(bt[Tt],.02)),q:J(Ct,O(l(qt,c(Ct,-q(qt,Ct)))))};for(let te of yt.mani){if(te.ferma||yt["av"+te.tipo[0]])continue;let Oe=te.tipo==="presa",ze=Oe?te.dx?-1:1:q(l(te.p,c(Se[Tt],-1)),ae)>=0?1:-1,He=l(l(l(Se[Tt],c(Ct,.45)),c(ae,ze*.17)),c(qt,.09)),xe=.3,ke=Oe?[0,-.002,.034]:[0,.018,-.028],Be=Oe?[0,.05,.104]:[0,.052,.03],fn=O(l(Be,c(ke,-1))),xn=Math.hypot(...l(Be,c(ke,-1)));if(Oe||(te.dx=ze<0),te.chiude<1){let kn=l(l(l(Se[Tt],c(ae,ze*.34)),c(Ct,.1)),c(qt,.2)),dn=te.chiude;te.p=l(l(c(kn,1-dn),c(te.p,dn)),c(qt,.1*Math.sin(i*dn)))}let hn=[0,0,0,1],Bn,si,zn,Cn,an;for(let kn=0;kn<4;kn++){Bn=l(te.p,o(te.q,l(ke,c(o(hn,fn),xn)))),zn=l(He,c(Bn,-1));let dn=Math.hypot(...zn);dn>xe*1.97&&(zn=c(zn,xe*1.97/dn),dn=xe*1.97);let In=c(zn,1/dn);Cn=l(c(ae,ze),c(qt,.35)),Cn=O(l(Cn,c(In,-q(Cn,In)))),si=l(Bn,l(c(zn,.5),c(Cn,Math.sqrt(Math.max(0,xe*xe-dn*dn/4))))),an=O(l(si,c(Bn,-1)));let Ki=o(a(te.q),an),ri=et(fn,Ki),ds=Math.hypot(...ri),gu=Math.atan2(ds,q(fn,Ki)),xc=Math.min(gu*.85,52*t);if(ds>1e-4){let qo=Math.sin(xc/2)/ds;hn=[ri[0]*qo,ri[1]*qo,ri[2]*qo,Math.cos(xc/2)]}}let xi=O(l(l(Bn,zn),c(si,-1)));yt["pa"+te.tipo[0]]={p:l(te.p,o(te.q,ke)),q:s(te.q,hn),s:te.s},yt["av"+te.tipo[0]]={p:Bn,q:J(an,O(l(Cn,c(an,-q(Cn,an))))),s:te.s},yt["om"+te.tipo[0]]={p:si,q:J(xi,O(l(Cn,c(xi,-q(Cn,xi))))),s:te.s}}[["fr","sf","cf","of",1],["re","sr","cr","or",-1]].forEach(([te,Oe,ze,He,xe],ke)=>{let Be=L[Tt][ke],fn=l(l(Se[Tt],c(ae,xe*.1)),c(bt[Tt],xe*ee)),xn=l(fn,c(Be,-1)),hn=Math.hypot(...xn),Bn=S*2*.988,si=.34;hn>Bn&&(xn=c(xn,Bn/hn),fn=l(Be,xn),hn=Bn),hn<si&&(xn=c(xn,si/hn),fn=l(Be,xn),hn=si);let zn=c(xn,1/hn),Cn=1-hn/(S*2),an=l(l(c(it[ke][Tt],.75),c(qt,.5)),c(ae,xe*(.2+Cn*.9)));an=O(l(an,c(zn,-q(an,zn))));let xi=l(Be,l(c(xn,.5),c(an,Math.sqrt(Math.max(0,S*S-hn*hn/4))))),kn=O(l(xi,c(Be,-1)));yt[Oe]={p:Be,q:J(kn,O(l(an,c(kn,-q(an,kn))))),f:Math.min(1,Math.max(0,(Cn-.02)/.32))};let dn=O(l(fn,c(xi,-1)));yt[ze]={p:xi,q:J(dn,O(l(an,c(dn,-q(an,dn)))))};let In=Ue[ke][Tt],Ki=Math.hypot(...In);Ki>.03&&(In=c(In,.03/Ki)),In=[In[0],In[1]*.5,In[2]];let ri=O(l(kn,c(In,-5)));yt[He]={p:l(Be,In),q:J(ri,O(l(an,c(ri,-q(an,ri)))))}})})}function $t(h,u=24,x){let{P:C,s:b,specchio:N}=fs(h),L=C.K[C.K.length-1].t,V=b==="r"||b==="b"||b==="M"?.2:0,$=Math.round((L-V*1.5)*u),X=[];for(let B=0;B<=$;B++)X.push(ut(C,V+B/u));let st=Math.round(u/6);for(let B=0;B<12;B++){let ft=X.map(tt=>Wo(b,tt));if(ft.every(tt=>!tt))break;X.forEach((tt,it)=>{let K=0,bt=null;for(let wt=-st;wt<=st;wt++)if(ft[it+wt]){let It=.5+.5*Math.cos(i*wt/(st+1)),Ht=Math.hypot(...ft[it+wt])*It;Ht>K&&(K=Ht,bt=c(ft[it+wt],It))}if(bt)for(let wt of[tt.tav,tt.fr,tt.re,...tt.mani.filter(It=>It.tipo==="presa"&&!It.ferma)])wt.p=l(wt.p,bt)})}for(let B of X)[B.tf,B.tr]=rt(b,B.tav,...B.tau),delete B.tau;for(let B of["fr","re"])for(let ft=0;ft<6;ft++){let tt=X.map(K=>$i(K[B],K,[K.tf,K.tr]));if(x&&x(B,ft,tt),Math.max(...tt)<.0015)break;let it=Math.max(1,Math.round(u/14));X.forEach((K,bt)=>{let wt=0;for(let It=-it;It<=it;It++)tt[bt+It]>8e-4&&(wt=Math.max(wt,tt[bt+It]*(.5+.5*Math.cos(i*It/(it+1)))));wt&&(K[B].p=l(K[B].p,c(o(K[B].q,[0,1,0]),wt)))})}for(let B of["fr","re"])for(let ft=0;ft<8;ft++){let tt=X.map(ce=>$i(ce[B],ce,[ce.tf,ce.tr])),it=tt.map((ce,St)=>ce>.006?St:-1).filter(ce=>ce>=0);if(!it.length)break;let K=it[0],bt=it.filter((ce,St)=>ce-K<=St+2),wt=null;for(let ce of[[0,0,1],[0,0,-1],[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,.7,.7],[0,.7,-.7],[.7,.7,0],[-.7,.7,0],[0,-.7,.7],[0,-.7,-.7]]){let St=0;for(let kt of bt){let Xt=X[kt],se=o(Xt.tav.q,ce),Pe=.005;for(;Pe<.3&&$i({...Xt[B],p:l(Xt[B].p,c(se,Pe))},Xt,[Xt.tf,Xt.tr])>.001;)Pe+=.005;St=Math.max(St,Pe)}(!wt||St<wt[0])&&(wt=[St,ce])}let It=Math.max(2,Math.round(u/9)),[Ht,jt]=wt,me=bt[bt.length-1];X.forEach((ce,St)=>{let kt=St<K?K-St:St>me?St-me:0;kt<=It&&(ce[B].p=l(ce[B].p,c(o(ce.tav.q,jt),Ht*(.5+.5*Math.cos(i*kt/(It+1))))))}),x&&x(B,"lato "+jt+" "+Ht.toFixed(3)+" fot "+K+"-"+me,tt)}let at=C.F.map(B=>({...B,t:Math.max(0,B.t-V)}));return Ot(X,u,at,b==="V"),{k:h,s:b,specchio:!!N,fps:u,durata:$/u,fasi:at,f:X}}let Bt=h=>{let{P:u,s:x,specchio:C}=fs(h),b=x==="r"||x==="b"||x==="M"?.2:0;return{s:x,specchio:!!C,durata:u.K[u.K.length-1].t-b*1.5,fasi:u.F.map(N=>({...N,t:Math.max(0,N.t-b)})),fakie:Math.round(u.c.yaw/180)%2===0}},zt={m:.93,o:1.04,S:2.6,z:.64,c:6,p:90},ie=.234,ue={F:[.35,.47,3.05],r:[.35,.47,3.05],b:[.35,.68,3.05],M:[.35,.58,3.35],V:[3,2.45,2.75]},we=(h,u)=>h.map((x,C)=>{let b=0,N=0;for(let L=-3*u;L<=3*u;L++){let V=Math.exp(-L*L/(2*u*u));b+=V*h[Math.max(0,Math.min(h.length-1,C+L))],N+=V}return b/N});function Kt(h,u,x){let C=h.length,b=(st,at,B)=>at>B?(at+B)/2:Math.max(at,Math.min(B,st)),N=h.slice(),L=u.slice(),V=h.map((st,at)=>b((st+u[at])/2,st,u[at])),$,X=st=>st.map((at,B)=>Math.max(...st.slice(Math.max(0,B-4),B+5)));for(let st=0;st<9;st++){for(let it=0;it<2400;it++)for(let K=it&1;K<C;K+=2)V[K]=b((V[Math.max(0,K-1)]+V[Math.min(C-1,K+1)])/2,N[K],L[K]);$=we(V,x);let at=$.map((it,K)=>Math.max(0,Math.min(h[K],(h[K]+Math.max(h[K],u[K]))/2)-it)),B=$.map((it,K)=>Math.max(0,it-Math.max(u[K],h[K])));if(Math.max(...at,...B)<.004)break;let ft=X(at),tt=X(B);N=N.map((it,K)=>it+ft[K]*.8),L=L.map((it,K)=>it-tt[K]*.8)}return $}function Me(h,u,x){let C=ue[u],b=x/24,N=h.map(St=>{let kt=[];for(let Xt of[-.4,.4])kt.push(l(St.tav.p,o(St.tav.q,[Xt,.02,0])));for(let Xt of["fr","re"])for(let se of[-.1,.11])kt.push(l(St[Xt].p,o(St[Xt].q,[0,.09,se])));return kt}),L=h.map(St=>[l(St.bu.p,o(St.bu.q,[0,-.165,0])),...["cf","cr"].flatMap(kt=>[-.07,.07].map(Xt=>l(St[kt].p,o(St[kt].q,[Xt,ie,0]))))]);if(u!=="V"){let St=u==="F"?.6:.67,kt=Math.hypot(C[2],C[1]-.4),Xt=h.map((Ue,yt)=>{let Tt=N[yt].map(ae=>ae[0]),qt=N[yt].map(ae=>ae[1]);return[Math.min(...Tt),Math.max(...Tt),Math.max(...qt),Math.min(...L[yt].map(ae=>ae[1]))]}),se=Math.round(5*b),Pe={F:[-1.9,1.65],b:[-2.12,1.81],r:[-2.13,2.06],M:[-2.75,2.62]}[u],re=Ue=>Math.min(Pe[1],Math.max(Pe[0],Ue)),Ne=Kt(Xt.map(Ue=>re(Ue[1]-St*.93)),Xt.map(Ue=>re(Ue[0]+St*.93)),se),Se=Kt(Xt.map(Ue=>Ue[2]-St*.9),Xt.map(Ue=>Math.max(Ue[2]-St*.9,Ue[3]-St*(u==="F"?1.06:1.13))),se);return{pos:C,T:Ne.map((Ue,yt)=>[Ue,Se[yt],0]),Z:Ne.map(()=>2*Math.atan(St/kt))}}let V=h.map(St=>St.tav.p),$=we(V.map(St=>Math.hypot(...St.map((kt,Xt)=>kt-C[Xt]))),Math.round(9*b)),X=$.map(St=>2*Math.atan(zt.z/St)),st=St=>{let kt=St.map((Xt,se)=>Xt-C[se]);return[Math.atan2(kt[0],-kt[2]),Math.atan2(kt[1],Math.hypot(kt[0],kt[2]))]},at=h.length,B=[0,1,2,3].flatMap(St=>[0,1,2,3].map(kt=>[St,kt])),ft=B.map((St,kt)=>kt),tt=h.map((St,kt)=>{let Xt=X[kt]/2,se=N[kt].map(st),Pe=L[kt].map(st),re=se.reduce((Ct,te)=>Ct+te[1],0)/se.length,Ne=Xt/Math.cos(re),Se=se.map(Ct=>Ct[0]),Ue=se.map(Ct=>Ct[1]),yt=Pe.map(Ct=>Ct[0]),Tt=Pe.map(Ct=>Ct[1]),qt=zt.m,ae=zt.o,Fe=[Math.max(...Se)-Ne*qt,Math.min(...Se)+Ne*qt,Math.max(...Ue)-Xt*qt,Math.min(...Ue)+Xt*qt],ee=(Ct,te,Oe)=>{let ze=yt.slice(1+Oe*2,3+Oe*2),He=Tt.slice(1+Oe*2,3+Oe*2);return Ct=Ct.slice(),te===0?Ct[3]=Math.min(Ct[3],Math.min(...He)-Xt*ae):te===1?Ct[0]=Math.max(Ct[0],Math.max(...ze)+Ne*ae):te===2?Ct[1]=Math.min(Ct[1],Math.min(...ze)-Ne*ae):Ct[2]=Math.max(Ct[2],Math.max(...He)+Xt*ae),Ct};return{h:Xt,k:Ne,v:B.map(([Ct,te])=>ee(ee(Fe,Ct,0),te,1))}}),it=(St,kt)=>{let Xt=tt[St].v[kt],se=Math.max(0,(Xt[0]-Xt[1])/tt[St].k)+Math.max(0,(Xt[2]-Xt[3])/tt[St].h);return se*40+se*se*400+(B[kt].includes(3)?.5:0)},K=(St,kt,Xt)=>{if(kt===Xt)return 0;let se=tt[St].v[kt],Pe=tt[St].v[Xt],re=Math.max(se[0],Pe[0])-Math.min(se[1],Pe[1]),Ne=Math.max(se[2],Pe[2])-Math.min(se[3],Pe[3]);return zt.c+zt.p*(Math.max(0,re/tt[St].k)+Math.max(0,Ne/tt[St].h))},bt=ft.map(St=>it(0,St)),wt=[];for(let St=1;St<at;St++){let kt=ft.map(Xt=>{let se=1e9,Pe=0;for(let re=0;re<16;re++){let Ne=bt[re]+K(St,re,Xt);Ne<se&&(se=Ne,Pe=re)}return[se+it(St,Xt),Pe]});wt.push(kt.map(Xt=>Xt[1])),bt=kt.map(Xt=>Xt[0])}let It=[bt.indexOf(Math.min(...bt))];for(let St=wt.length-1;St>=0;St--)It.unshift(wt[St][It[0]]);let Ht=Math.round(zt.S*b),jt=It.map((St,kt)=>tt[kt].v[St]),me=Kt(jt.map(St=>St[0]),jt.map(St=>St[1]),Ht),ce=Kt(jt.map(St=>St[2]),jt.map(St=>St[3]),Ht);return{pos:C,via:It,T:me.map((St,kt)=>[C[0]+Math.sin(St)*Math.cos(ce[kt])*3,C[1]+Math.sin(ce[kt])*3,C[2]-Math.cos(St)*Math.cos(ce[kt])*3]),Z:X}}return{ripresa:Me,dentro:$i,film:$t,passi:Bt,fuori:z,luci:mt,trucks:rt,appoggia:ve,GR:rn,COP:Y,LEGNO:k,pista:fs,posa:ut,T:d,Q:f,H:_,GIRI:Jt,scena:Ys,qm:s,qa:r,qv:o}})});var hg={};bu(hg,{film:()=>cg,mostra:()=>lg});var Yc=0,wl=1,Zc=2;var yr=1,qa=2,zs=3,Xi=0,Tn=1,Hn=2,ss=0,ks=1,Tl=2,Al=3,El=4,Jc=5;var rs=100,$c=101,Kc=102,Qc=103,jc=104,th=200,eh=201,nh=202,ih=203,Rl=204,Cl=205,sh=206,rh=207,ah=208,oh=209,lh=210,ch=211,hh=212,uh=213,fh=214,ma=0,ga=1,_a=2,Cs=3,xa=4,va=5,ya=6,Ma=7,Il=0,dh=1,ph=2,pi=0,Pl=1,Ll=2,Dl=3,Nl=4,Ul=5,Mr=6,Fl=7;var Ol=300,Ci=301,qi=302,Sr=303,br=304,Is=1e3,li=1001,Sa=1002,Qe=1003,Ya=1004;var Bl=1005;var Sn=1006,mh=1007;var as=1008;var Ln=1009,zl=1010,kl=1011,Vs=1012,Za=1013,Qn=1014,Wn=1015,jn=1016,Ja=1017,$a=1018,os=1020,Vl=35902,Gl=35899,Hl=1021,Wl=1022,ti=1023,ui=1026,mi=1027,Xl=1028,Ka=1029,Yi=1030,Qa=1031;var ja=1033,wr=33776,Tr=33777,Ar=33778,Er=33779,to=35840,eo=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37488,lo=37489,Rr=37490,co=37491,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,xo=37815,vo=37816,yo=37817,Mo=37818,So=37819,bo=37820,wo=37821,To=36492,Ao=36494,Eo=36495,Ro=36283,Co=36284,Cr=36285,Io=36286;var Qs=2300,ba=2301,fa=2302,_l=2303,xl=2400,vl=2401,yl=2402;var gh=3200;var Po=0,_h=1,Ii="",vn="srgb",js="srgb-linear",tr="linear",Ve="srgb";var da=7680;var xh=519,vh=512,yh=513,Mh=514,ql=515,Sh=516,bh=517,Yl=518,Zl=519,wh=35044,Lo=35048;var Jl="300 es",Gn=2e3,Ps=2001;function Au(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Eu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Eu.Float16Array=Float16Array);function Ru(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){let i=Ls("canvas");return i.style.display="block",i}var yc={},Ds=null;function $l(...i){let t="THREE."+i.shift();Ds?Ds("log",t,...i):console.log(t,...i)}function Ah(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=Ah(i);let t="THREE."+i.shift();if(Ds)Ds("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function fe(...i){i=Ah(i);let t="THREE."+i.shift();if(Ds)Ds("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ci(...i){let t=i.join(" ");t in yc||(yc[t]=!0,pe(...i))}function Eh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rh={[ma]:ma,[_a]:ya,[xa]:xa,[Cs]:va,[ga]:ga,[ya]:_a,[Ma]:Ma,[va]:Cs},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yo=Math.PI/180,wa=180/Math.PI;function Ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[t&255]+pn[t>>8&255]+"-"+pn[t>>16&15|64]+pn[t>>24&255]+"-"+pn[e&63|128]+pn[e>>8&255]+"-"+pn[e>>16&255]+pn[e>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function Cu(i,t){return(i%t+t)%t}function Zo(i,t,e){return(1-e)*i+e*t}function Do(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Te=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],p=n[s+2],d=n[s+3],g=r[a+0],v=r[a+1],y=r[a+2],w=r[a+3];if(d!==w||l!==g||c!==v||p!==y){let _=l*g+c*v+p*y+d*w;_<0&&(g=-g,v=-v,y=-y,w=-w,_=-_);let f=1-o;if(_<.9995){let R=Math.acos(_),U=Math.sin(R);f=Math.sin(f*R)/U,o=Math.sin(o*R)/U,l=l*f+g*o,c=c*f+v*o,p=p*f+y*o,d=d*f+w*o}else{l=l*f+g*o,c=c*f+v*o,p=p*f+y*o,d=d*f+w*o;let R=1/Math.sqrt(l*l+c*c+p*p+d*d);l*=R,c*=R,p*=R,d*=R}}t[e]=l,t[e+1]=c,t[e+2]=p,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],p=n[s+3],d=r[a],g=r[a+1],v=r[a+2],y=r[a+3];return t[e]=o*y+p*d+l*v-c*g,t[e+1]=l*y+p*g+c*d-o*v,t[e+2]=c*y+p*v+o*g-l*d,t[e+3]=p*y-o*d-l*g-c*v,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),p=o(s/2),d=o(r/2),g=l(n/2),v=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=g*p*d+c*v*y,this._y=c*v*d-g*p*y,this._z=c*p*y+g*v*d,this._w=c*p*d-g*v*y;break;case"YXZ":this._x=g*p*d+c*v*y,this._y=c*v*d-g*p*y,this._z=c*p*y-g*v*d,this._w=c*p*d+g*v*y;break;case"ZXY":this._x=g*p*d-c*v*y,this._y=c*v*d+g*p*y,this._z=c*p*y+g*v*d,this._w=c*p*d-g*v*y;break;case"ZYX":this._x=g*p*d-c*v*y,this._y=c*v*d+g*p*y,this._z=c*p*y-g*v*d,this._w=c*p*d+g*v*y;break;case"YZX":this._x=g*p*d+c*v*y,this._y=c*v*d+g*p*y,this._z=c*p*y-g*v*d,this._w=c*p*d-g*v*y;break;case"XZY":this._x=g*p*d-c*v*y,this._y=c*v*d-g*p*y,this._z=c*p*y+g*v*d,this._w=c*p*d+g*v*y;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],p=e[6],d=e[10],g=n+o+d;if(g>0){let v=.5/Math.sqrt(g+1);this._w=.25/v,this._x=(p-l)*v,this._y=(r-c)*v,this._z=(a-s)*v}else if(n>o&&n>d){let v=2*Math.sqrt(1+n-o-d);this._w=(p-l)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+c)/v}else if(o>d){let v=2*Math.sqrt(1+o-n-d);this._w=(r-c)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(l+p)/v}else{let v=2*Math.sqrt(1+d-n-o);this._w=(a-s)/v,this._x=(r+c)/v,this._y=(l+p)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,p=e._w;return this._x=n*p+a*o+s*c-r*l,this._y=s*p+a*l+r*o-n*c,this._z=r*p+a*c+n*l-s*o,this._w=a*p-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),p=Math.sin(c);l=Math.sin(l*c)/p,e=Math.sin(e*c)/p,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),p=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*p,this.y=n+l*p+o*c-r*d,this.z=s+l*d+r*p-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Jo.copy(this).projectOnVector(t),this.sub(Jo)}reflect(t){return this.sub(Jo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new j,Mc=new Un,ge=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let p=this.elements;return p[0]=t,p[1]=s,p[2]=o,p[3]=e,p[4]=r,p[5]=l,p[6]=n,p[7]=a,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],p=n[4],d=n[7],g=n[2],v=n[5],y=n[8],w=s[0],_=s[3],f=s[6],R=s[1],U=s[4],I=s[7],P=s[2],A=s[5],m=s[8];return r[0]=a*w+o*R+l*P,r[3]=a*_+o*U+l*A,r[6]=a*f+o*I+l*m,r[1]=c*w+p*R+d*P,r[4]=c*_+p*U+d*A,r[7]=c*f+p*I+d*m,r[2]=g*w+v*R+y*P,r[5]=g*_+v*U+y*A,r[8]=g*f+v*I+y*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],p=t[8];return e*a*p-e*o*c-n*r*p+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],p=t[8],d=p*a-o*c,g=o*l-p*r,v=c*r-a*l,y=e*d+n*g+s*v;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/y;return t[0]=d*w,t[1]=(s*c-p*n)*w,t[2]=(o*n-s*a)*w,t[3]=g*w,t[4]=(p*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=v*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($o.makeScale(t,e)),this}rotate(t){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($o.makeRotation(-t)),this}translate(t,e){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$o=new ge,Sc=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let i={enabled:!0,workingColorSpace:js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[js]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:Sc,fromXYZ:bc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),i}var Ce=Lu();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ps,Ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ps===void 0&&(ps=Ls("canvas")),ps.width=t.width,ps.height=t.height;let s=ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ls("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wi(e[n]/255)*255):e[n]=wi(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Du=0,Ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ko(s[a].image)):r.push(Ko(s[a]))}else r=Ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ta.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var Nu=0,Qo=new j,bn=class i extends fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,r=Sn,a=as,o=ti,l=Ln,c=i.DEFAULT_ANISOTROPY,p=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ir(),this.name="",this.source=new Ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qo).x}get height(){return this.source.getSize(Qo).y}get depth(){return this.source.getSize(Qo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Ol;bn.DEFAULT_ANISOTROPY=1;var Ze=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],p=l[4],d=l[8],g=l[1],v=l[5],y=l[9],w=l[2],_=l[6],f=l[10];if(Math.abs(p-g)<.01&&Math.abs(d-w)<.01&&Math.abs(y-_)<.01){if(Math.abs(p+g)<.1&&Math.abs(d+w)<.1&&Math.abs(y+_)<.1&&Math.abs(c+v+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let U=(c+1)/2,I=(v+1)/2,P=(f+1)/2,A=(p+g)/4,m=(d+w)/4,T=(y+_)/4;return U>I&&U>P?U<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(U),s=A/n,r=m/n):I>P?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=A/s,r=T/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=m/r,s=T/r),this.set(n,s,r,e),this}let R=Math.sqrt((_-y)*(_-y)+(d-w)*(d-w)+(g-p)*(g-p));return Math.abs(R)<.001&&(R=1),this.x=(_-y)/R,this.y=(d-w)/R,this.z=(g-p)/R,this.w=Math.acos((c+v+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ns(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},er=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $e=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,p,d,g,v,y,w,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,p,d,g,v,y,w,_)}set(t,e,n,s,r,a,o,l,c,p,d,g,v,y,w,_){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=p,f[10]=d,f[14]=g,f[3]=v,f[7]=y,f[11]=w,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),p=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let g=a*p,v=a*d,y=o*p,w=o*d;e[0]=l*p,e[4]=-l*d,e[8]=c,e[1]=v+y*c,e[5]=g-w*c,e[9]=-o*l,e[2]=w-g*c,e[6]=y+v*c,e[10]=a*l}else if(t.order==="YXZ"){let g=l*p,v=l*d,y=c*p,w=c*d;e[0]=g+w*o,e[4]=y*o-v,e[8]=a*c,e[1]=a*d,e[5]=a*p,e[9]=-o,e[2]=v*o-y,e[6]=w+g*o,e[10]=a*l}else if(t.order==="ZXY"){let g=l*p,v=l*d,y=c*p,w=c*d;e[0]=g-w*o,e[4]=-a*d,e[8]=y+v*o,e[1]=v+y*o,e[5]=a*p,e[9]=w-g*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let g=a*p,v=a*d,y=o*p,w=o*d;e[0]=l*p,e[4]=y*c-v,e[8]=g*c+w,e[1]=l*d,e[5]=w*c+g,e[9]=v*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let g=a*l,v=a*c,y=o*l,w=o*c;e[0]=l*p,e[4]=w-g*d,e[8]=y*d+v,e[1]=d,e[5]=a*p,e[9]=-o*p,e[2]=-c*p,e[6]=v*d+y,e[10]=g-w*d}else if(t.order==="XZY"){let g=a*l,v=a*c,y=o*l,w=o*c;e[0]=l*p,e[4]=-d,e[8]=c*p,e[1]=g*d+w,e[5]=a*p,e[9]=v*d-y,e[2]=y*d-v,e[6]=o*p,e[10]=w*d+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Uu,t,Fu)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ui.crossVectors(n,Dn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ui.crossVectors(n,Dn)),Ui.normalize(),Vr.crossVectors(Dn,Ui),s[0]=Ui.x,s[4]=Vr.x,s[8]=Dn.x,s[1]=Ui.y,s[5]=Vr.y,s[9]=Dn.y,s[2]=Ui.z,s[6]=Vr.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],p=n[1],d=n[5],g=n[9],v=n[13],y=n[2],w=n[6],_=n[10],f=n[14],R=n[3],U=n[7],I=n[11],P=n[15],A=s[0],m=s[4],T=s[8],k=s[12],D=s[1],H=s[5],W=s[9],z=s[13],Z=s[2],nt=s[6],ht=s[10],Q=s[14],pt=s[3],rt=s[7],mt=s[11],Wt=s[15];return r[0]=a*A+o*D+l*Z+c*pt,r[4]=a*m+o*H+l*nt+c*rt,r[8]=a*T+o*W+l*ht+c*mt,r[12]=a*k+o*z+l*Q+c*Wt,r[1]=p*A+d*D+g*Z+v*pt,r[5]=p*m+d*H+g*nt+v*rt,r[9]=p*T+d*W+g*ht+v*mt,r[13]=p*k+d*z+g*Q+v*Wt,r[2]=y*A+w*D+_*Z+f*pt,r[6]=y*m+w*H+_*nt+f*rt,r[10]=y*T+w*W+_*ht+f*mt,r[14]=y*k+w*z+_*Q+f*Wt,r[3]=R*A+U*D+I*Z+P*pt,r[7]=R*m+U*H+I*nt+P*rt,r[11]=R*T+U*W+I*ht+P*mt,r[15]=R*k+U*z+I*Q+P*Wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],p=t[2],d=t[6],g=t[10],v=t[14],y=t[3],w=t[7],_=t[11],f=t[15],R=l*v-c*g,U=o*v-c*d,I=o*g-l*d,P=a*v-c*p,A=a*g-l*p,m=a*d-o*p;return e*(w*R-_*U+f*I)-n*(y*R-_*P+f*A)+s*(y*U-w*P+f*m)-r*(y*I-w*A+_*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],p=t[10];return e*(a*p-o*c)-n*(r*p-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],p=t[8],d=t[9],g=t[10],v=t[11],y=t[12],w=t[13],_=t[14],f=t[15],R=e*o-n*a,U=e*l-s*a,I=e*c-r*a,P=n*l-s*o,A=n*c-r*o,m=s*c-r*l,T=p*w-d*y,k=p*_-g*y,D=p*f-v*y,H=d*_-g*w,W=d*f-v*w,z=g*f-v*_,Z=R*z-U*W+I*H+P*D-A*k+m*T;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/Z;return t[0]=(o*z-l*W+c*H)*nt,t[1]=(s*W-n*z-r*H)*nt,t[2]=(w*m-_*A+f*P)*nt,t[3]=(g*A-d*m-v*P)*nt,t[4]=(l*D-a*z-c*k)*nt,t[5]=(e*z-s*D+r*k)*nt,t[6]=(_*I-y*m-f*U)*nt,t[7]=(p*m-g*I+v*U)*nt,t[8]=(a*W-o*D+c*T)*nt,t[9]=(n*D-e*W-r*T)*nt,t[10]=(y*A-w*I+f*R)*nt,t[11]=(d*I-p*A-v*R)*nt,t[12]=(o*k-a*H-l*T)*nt,t[13]=(e*H-n*k+s*T)*nt,t[14]=(w*U-y*P-_*R)*nt,t[15]=(p*P-d*U+g*R)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,p=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,p*o+n,p*l-s*a,0,c*l-s*o,p*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,p=a+a,d=o+o,g=r*c,v=r*p,y=r*d,w=a*p,_=a*d,f=o*d,R=l*c,U=l*p,I=l*d,P=n.x,A=n.y,m=n.z;return s[0]=(1-(w+f))*P,s[1]=(v+I)*P,s[2]=(y-U)*P,s[3]=0,s[4]=(v-I)*A,s[5]=(1-(g+f))*A,s[6]=(_+R)*A,s[7]=0,s[8]=(y+U)*m,s[9]=(_-R)*m,s[10]=(1-(g+w))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),l=ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,p=1/o,d=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=p,qn.elements[5]*=p,qn.elements[6]*=p,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,e.setFromRotationMatrix(qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,p=2*r/(e-t),d=2*r/(n-s),g=(e+t)/(e-t),v=(n+s)/(n-s),y,w;if(l)y=r/(a-r),w=a*r/(a-r);else if(o===Gn)y=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===Ps)y=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=g,c[12]=0,c[1]=0,c[5]=d,c[9]=v,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Gn,l=!1){let c=this.elements,p=2/(e-t),d=2/(n-s),g=-(e+t)/(e-t),v=-(n+s)/(n-s),y,w;if(l)y=1/(a-r),w=a/(a-r);else if(o===Gn)y=-2/(a-r),w=-(a+r)/(a-r);else if(o===Ps)y=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=p,c[4]=0,c[8]=0,c[12]=g,c[1]=0,c[5]=d,c[9]=0,c[13]=v,c[2]=0,c[6]=0,c[10]=y,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new j,qn=new $e,Uu=new j(0,0,0),Fu=new j(1,1,1),Ui=new j,Vr=new j,Dn=new j,wc=new $e,Tc=new Un,Ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],p=s[9],d=s[2],g=s[6],v=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-d,v),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(g,v),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,v),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tc.setFromEuler(this),this.setFromQuaternion(Tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ou=0,Ac=new j,gs=new Un,vi=new $e,Gr=new j,Zs=new j,Bu=new j,zu=new Un,Ec=new j(1,0,0),Rc=new j(0,1,0),Cc=new j(0,0,1),Ic={type:"added"},ku={type:"removed"},_s={type:"childadded",child:null},jo={type:"childremoved",child:null},tl=!0,el=!0,Pn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new j,e=new Ti,n=new Un,s=new j(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new ge}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Rc,t)}rotateZ(t){return this.rotateOnAxis(Cc,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Rc,t)}translateZ(t){return this.translateOnAxis(Cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Zs,Gr,this.up):vi.lookAt(Gr,Zs,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(vi),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ic),_s.child=t,this.dispatchEvent(_s),_s.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ku),jo.child=t,this.dispatchEvent(jo),jo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ic),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Bu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,zu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),p=a(t.images),d=a(t.shapes),g=a(t.skeletons),v=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),d.length>0&&(n.shapes=d),g.length>0&&(n.skeletons=g),v.length>0&&(n.animations=v),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let p=o[c];delete p.metadata,l.push(p)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=t}};Pn.DEFAULT_UP=new j(0,1,0);var hi=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let _=e.getJointPose(w,n),f=this._getHandJoint(c,w);_!==null&&(f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius),f.visible=_!==null}let p=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],g=p.position.distanceTo(d.position),v=.02,y=.005;c.inputState.pinching&&g>v+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&g<=v-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ch={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function nl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Cu(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=nl(a,r,t+1/3),this.g=nl(a,r,t),this.b=nl(a,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Ch[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return Ce.workingToColorSpace(mn.copy(this),t),Math.round(Ie(mn.r*255,0,255))*65536+Math.round(Ie(mn.g*255,0,255))*256+Math.round(Ie(mn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(mn.copy(this),e);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,p=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=p<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=p,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(mn.copy(this),e),t.r=mn.r,t.g=mn.g,t.b=mn.b,t}getStyle(t=vn){Ce.workingToColorSpace(mn.copy(this),t);let e=mn.r,n=mn.g,s=mn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(Qi),Yn.s===0&&(Yn.h=Qi.h),Qi.s===0&&(Qi.h=Yn.h);let n=Zo(Yn.h,Qi.h,e),s=Zo(Yn.s,Qi.s,e),r=Zo(Yn.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ee;Ee.NAMES=Ch;var ir=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zn=new j,yi=new j,il=new j,Mi=new j,xs=new j,vs=new j,Pc=new j,sl=new j,rl=new j,al=new j,ol=new Ze,ll=new Ze,cl=new Ze,sr=class i{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zn.subVectors(t,e),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zn.subVectors(s,e),yi.subVectors(n,e),il.subVectors(t,e);let a=Zn.dot(Zn),o=Zn.dot(yi),l=Zn.dot(il),c=yi.dot(yi),p=yi.dot(il),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let g=1/d,v=(c*l-o*p)*g,y=(a*p-o*l)*g;return r.set(1-v-y,y,v)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),cl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ol,r.x),a.addScaledVector(ll,r.y),a.addScaledVector(cl,r.z),a}static isFrontFacing(t,e,n,s){return Zn.subVectors(n,e),yi.subVectors(t,e),Zn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Zn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),vs.subVectors(r,n),sl.subVectors(t,n);let l=xs.dot(sl),c=vs.dot(sl);if(l<=0&&c<=0)return e.copy(n);rl.subVectors(t,s);let p=xs.dot(rl),d=vs.dot(rl);if(p>=0&&d<=p)return e.copy(s);let g=l*d-p*c;if(g<=0&&l>=0&&p<=0&&l-p>0)return a=l/(l-p),e.copy(n).addScaledVector(xs,a);al.subVectors(t,r);let v=xs.dot(al),y=vs.dot(al);if(y>=0&&v<=y)return e.copy(r);let w=v*c-l*y;if(w<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(vs,o);let _=p*y-v*d;if(_<=0&&d-p>=0&&v-y>=0)return Pc.subVectors(r,s),o=(d-p)/(d-p+(v-y)),e.copy(s).addScaledVector(Pc,o);let f=1/(_+w+g);return a=w*f,o=g*f,e.copy(n).addScaledVector(xs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hr.copy(n.boundingBox)),Hr.applyMatrix4(t.matrixWorld),this.union(Hr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),Wr.subVectors(this.max,Js),ys.subVectors(t.a,Js),Ms.subVectors(t.b,Js),Ss.subVectors(t.c,Js),!hl(Gu,ys,Ms,Ss,Wr)))return!1;Fi.subVectors(Ms,ys),Oi.subVectors(Ss,Ms),ji.subVectors(ys,Ss);let e=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-ji.z,ji.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,ji.z,0,-ji.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-ji.y,ji.x,0];return hl(e,ys,Ms,Ss,Wr)?(Xr.crossVectors(Fi,Oi),e=[Xr.x,Xr.y,Xr.z],hl(e,ys,Ms,Ss,Wr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new j,new j,new j,new j,new j,new j,new j,new j],Jn=new j,Hr=new zi,ys=new j,Ms=new j,Ss=new j,Fi=new j,Oi=new j,ji=new j,Js=new j,Wr=new j,Xr=new j,ts=new j,Gu=[1,0,0,0,1,0,0,0,1];function hl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),l=t.dot(ts),c=e.dot(ts),p=n.dot(ts);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>o)return!1}return!0}var en=new j,qr=new Te,Hu=0,cn=class extends fi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=wh,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?Kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qr.fromBufferAttribute(this,e),qr.applyMatrix3(t),this.setXY(e,qr.x,qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix3(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Iu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pu(t,this.array)}};var rr=class extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ar=class extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Mn=class extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=new zi,$s=new j,ul=new j,Fs=class{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(ul)),this.expandByPoint($s.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xu=0,Vn=new $e,fl=new Pn,bs=new j,Nn=new zi,Ks=new zi,ai=new j,Yr=new j,Zr=new j,Kn=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Au(t)?ar:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,Nn.min),Zr.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Yr),this.boundingBox.expandByPoint(Zr)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Yr.addVectors(Nn.min,Ks.min),Zr.addVectors(Nn.max,Ks.max),Nn.expandByPoint(Yr),Nn.expandByPoint(Zr)):(Nn.expandByPoint(Ks.min),Nn.expandByPoint(Ks.max))}Nn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,p=o.count;c<p;c++)ai.fromBufferAttribute(o,c),l&&(bs.fromBufferAttribute(t,c),ai.add(bs)),s=Math.max(s,n.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new j,l[k]=new j;let p=new j,d=new j,g=new j,v=new Te,y=new Te,w=new Te,_=new j,f=new j;function R(k,D,H){c[k]=c[D]=c[H]=1,p.fromBufferAttribute(n,k),d.fromBufferAttribute(n,D),g.fromBufferAttribute(n,H),v.fromBufferAttribute(r,k),y.fromBufferAttribute(r,D),w.fromBufferAttribute(r,H),d.sub(p),g.sub(p),y.sub(v),w.sub(v);let W=1/(y.x*w.y-w.x*y.y);isFinite(W)&&(_.copy(d).multiplyScalar(w.y).addScaledVector(g,-y.y).multiplyScalar(W),f.copy(g).multiplyScalar(y.x).addScaledVector(d,-w.x).multiplyScalar(W),o[k].add(_),o[D].add(_),o[H].add(_),l[k].add(f),l[D].add(f),l[H].add(f))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let k=0,D=U.length;k<D;++k){let H=U[k],W=H.start,z=H.count;for(let Z=W,nt=Math.min(t.count,W+z);Z<nt;Z+=3)R(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let I=new j,P=new j,A=new j,m=new j;function T(k){A.fromBufferAttribute(s,k),m.copy(A);let D=o[k];I.copy(D),I.sub(A.multiplyScalar(A.dot(D))).normalize(),I.lengthSq()===0&&(Math.abs(m.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(m,I).normalize()),P.crossVectors(m,D);let W=P.dot(l[k])<0?-1:1;a.setXYZW(k,I.x,I.y,I.z,W)}for(let k=0,D=n.count;k<D;++k)c[k]&&T(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,v=n.count;g<v;g++)n.setXYZ(g,0,0,0);let s=new j,r=new j,a=new j,o=new j,l=new j,c=new j,p=new j,d=new j;if(t)for(let g=0,v=t.count;g<v;g+=3){let y=t.getX(g+0),w=t.getX(g+1),_=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,_),p.subVectors(a,r),d.subVectors(s,r),p.cross(d),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,_),o.add(p),l.add(p),c.add(p),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let g=0,v=e.count;g<v;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),p.subVectors(a,r),d.subVectors(s,r),p.cross(d),n.setXYZ(g+0,p.x,p.y,p.z),n.setXYZ(g+1,p.x,p.y,p.z),n.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,l){let c=o.array,p=o.itemSize,d=o.normalized,g=new c.constructor(l.length*p),v=0,y=0;for(let w=0,_=l.length;w<_;w++){o.isInterleavedBufferAttribute?v=l[w]*o.data.stride+o.offset:v=l[w]*p;for(let f=0;f<p;f++)g[y++]=c[v++]}return new cn(g,p,d)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let p=0,d=c.length;p<d;p++){let g=c[p],v=t(g,n);l.push(v)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],p=[];for(let d=0,g=c.length;d<g;d++){let v=c[d];p.push(v.toJSON(t.data))}p.length>0&&(s[l]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let p=s[c];this.setAttribute(c,p.clone(e))}let r=t.morphAttributes;for(let c in r){let p=[],d=r[c];for(let g=0,v=d.length;g<v;g++)p.push(d[g].clone(e));this.morphAttributes[c]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,p=a.length;c<p;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var dl=new j,qu=new j,Yu=new ge,$n=class{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=dl.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(dl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zu=0,Ai=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=ks,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rl,this.blendDst=Cl,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $n().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var bi=new j,pl=new j,Jr=new j,$r=new j,Ra=class{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){pl.copy(t).add(e).multiplyScalar(.5),Jr.copy(e).sub(t).normalize(),$r.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Jr),o=$r.dot(this.direction),l=-$r.dot(Jr),c=$r.lengthSq(),p=Math.abs(1-a*a),d,g,v,y;if(p>0)if(d=a*l-o,g=a*o-l,y=r*p,d>=0)if(g>=-y)if(g<=y){let w=1/p;d*=w,g*=w,v=d*(d+a*g+2*o)+g*(a*d+g+2*l)+c}else g=r,d=Math.max(0,-(a*g+o)),v=-d*d+g*(g+2*l)+c;else g=-r,d=Math.max(0,-(a*g+o)),v=-d*d+g*(g+2*l)+c;else g<=-y?(d=Math.max(0,-(-a*r+o)),g=d>0?-r:Math.min(Math.max(-r,-l),r),v=-d*d+g*(g+2*l)+c):g<=y?(d=0,g=Math.min(Math.max(-r,-l),r),v=g*(g+2*l)+c):(d=Math.max(0,-(a*r+o)),g=d>0?r:Math.min(Math.max(-r,-l),r),v=-d*d+g*(g+2*l)+c);else g=a>0?-r:r,d=Math.max(0,-(a*g+o)),v=-d*d+g*(g+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pl).addScaledVector(Jr,g),v}intersectSphere(t,e){if(t.radius<0)return null;bi.subVectors(t.center,this.origin);let n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,p=1/this.direction.y,d=1/this.direction.z,g=this.origin;return c>=0?(n=(t.min.x-g.x)*c,s=(t.max.x-g.x)*c):(n=(t.max.x-g.x)*c,s=(t.min.x-g.x)*c),p>=0?(r=(t.min.y-g.y)*p,a=(t.max.y-g.y)*p):(r=(t.max.y-g.y)*p,a=(t.min.y-g.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-g.z)*d,l=(t.max.z-g.z)*d):(o=(t.max.z-g.z)*d,l=(t.min.z-g.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,p=o.z,d=t.x-a.x,g=t.y-a.y,v=t.z-a.z,y=e.x-a.x,w=e.y-a.y,_=e.z-a.z,f=n.x-a.x,R=n.y-a.y,U=n.z-a.z,I=Math.abs(l),P=Math.abs(c),A=Math.abs(p),m,T,k,D,H,W,z,Z,nt,ht,Q,pt;if(I>=P&&I>=A?(k=l,W=d,nt=y,pt=f,l>=0?(m=c,T=p,D=g,H=v,z=w,Z=_,ht=R,Q=U):(m=p,T=c,D=v,H=g,z=_,Z=w,ht=U,Q=R)):P>=A?(k=c,W=g,nt=w,pt=R,c>=0?(m=p,T=l,D=v,H=d,z=_,Z=y,ht=U,Q=f):(m=l,T=p,D=d,H=v,z=y,Z=_,ht=f,Q=U)):(k=p,W=v,nt=_,pt=U,p>=0?(m=l,T=c,D=d,H=g,z=y,Z=w,ht=f,Q=R):(m=c,T=l,D=g,H=d,z=w,Z=y,ht=R,Q=f)),k===0)return null;let rt=m/k,mt=T/k,Wt=1/k,Yt=D-rt*W,ve=H-mt*W,ut=z-rt*nt,Vt=Z-mt*nt,Qt=ht-rt*pt,Jt=Q-mt*pt,Nt=Qt*Vt-Jt*ut,_e=Yt*Jt-ve*Qt,Re=ut*ve-Vt*Yt;if(s){if(Nt<0||_e<0||Re<0)return null}else if((Nt<0||_e<0||Re<0)&&(Nt>0||_e>0||Re>0))return null;let ne=Nt+_e+Re;if(ne===0)return null;let Le=Wt*(Nt*W+_e*nt+Re*pt);return(ne>0?Le<0:Le>0)?null:this.at(Le/ne,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},is=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Lc=new $e,es=new Ra,Kr=new Fs,Dc=new j,Qr=new j,jr=new j,ta=new j,Nc=new j,Uc=new j,Fc=new j,ea=new Te,na=new Te,ia=new Te,ml=new Ze,sa=new Ze,Oc=new j,ra=new j,wn=class extends Pn{constructor(t=new Kn,e=new is){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){sa.setScalar(0);for(let c=0,p=a.length;c<p;c++){let d=l[c];d!==0&&(ml.fromBufferAttribute(a[c],e),o?sa.addScaledVector(ml,d):sa.addScaledVector(ml.sub(n),d))}n.add(sa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Kr.containsPoint(es.origin)===!1&&(es.intersectSphere(Kr,Dc)===null||es.origin.distanceToSquared(Dc)>(t.far-t.near)**2))&&(Lc.copy(r).invert(),es.copy(t.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,d=r.attributes.normal,g=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,w=g.length;y<w;y++){let _=g[y],f=a[_.materialIndex],R=Math.max(_.start,v.start),U=Math.min(o.count,Math.min(_.start+_.count,v.start+v.count));for(let I=R,P=U;I<P;I+=3){let A=o.getX(I),m=o.getX(I+1),T=o.getX(I+2);s=aa(this,f,t,n,c,p,d,A,m,T),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,v.start),w=Math.min(o.count,v.start+v.count);for(let _=y,f=w;_<f;_+=3){let R=o.getX(_),U=o.getX(_+1),I=o.getX(_+2);s=aa(this,a,t,n,c,p,d,R,U,I),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,w=g.length;y<w;y++){let _=g[y],f=a[_.materialIndex],R=Math.max(_.start,v.start),U=Math.min(l.count,Math.min(_.start+_.count,v.start+v.count));for(let I=R,P=U;I<P;I+=3){let A=I,m=I+1,T=I+2;s=aa(this,f,t,n,c,p,d,A,m,T),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let y=Math.max(0,v.start),w=Math.min(l.count,v.start+v.count);for(let _=y,f=w;_<f;_+=3){let R=_,U=_+1,I=_+2;s=aa(this,a,t,n,c,p,d,R,U,I),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Ju(i,t,e,n,s,r,a,o){let l;if(t.side===Tn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xi,o),l===null)return null;ra.copy(o),ra.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ra);return c<e.near||c>e.far?null:{distance:c,point:ra.clone(),object:i}}function aa(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Qr),i.getVertexAttribute("position",l,jr),i.getVertexAttribute("position",c,ta);let p=Ju(i,t,e,n,Qr,jr,ta,Oc);if(p){let d=new j;sr.getBarycoord(Oc,Qr,jr,ta,d),s&&(i.getVertexAttribute("uv",o,ea),i.getVertexAttribute("uv",l,na),i.getVertexAttribute("uv",c,ia),p.uv=new Te().addScaledVector(ea,d.x).addScaledVector(na,d.y).addScaledVector(ia,d.z)),r&&(i.getVertexAttribute("uv1",o,ea),i.getVertexAttribute("uv1",l,na),i.getVertexAttribute("uv1",c,ia),p.uv1=new Te().addScaledVector(ea,d.x).addScaledVector(na,d.y).addScaledVector(ia,d.z)),a&&(i.getVertexAttribute("normal",o,Nc),i.getVertexAttribute("normal",l,Uc),i.getVertexAttribute("normal",c,Fc),p.normal=new j().addScaledVector(Nc,d.x).addScaledVector(Uc,d.y).addScaledVector(Fc,d.z),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let g={a:o,b:l,c,normal:new j,materialIndex:0};sr.getNormal(Qr,jr,ta,g.normal),p.face=g,p.barycoord=d}return p}var Ca=class extends bn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Qe,p=Qe,d,g){super(null,a,o,l,c,p,s,r,d,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=new Fs,$u=new Te(.5,.5),oa=new j,ki=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,a=new $n){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],p=r[4],d=r[5],g=r[6],v=r[7],y=r[8],w=r[9],_=r[10],f=r[11],R=r[12],U=r[13],I=r[14],P=r[15];if(s[0].setComponents(c-a,v-p,f-y,P-R).normalize(),s[1].setComponents(c+a,v+p,f+y,P+R).normalize(),s[2].setComponents(c+o,v+d,f+w,P+U).normalize(),s[3].setComponents(c-o,v-d,f-w,P-U).normalize(),n)s[4].setComponents(l,g,_,I).normalize(),s[5].setComponents(c-l,v-g,f-_,P-I).normalize();else if(s[4].setComponents(c-l,v-g,f-_,P-I).normalize(),e===Gn)s[5].setComponents(c+l,v+g,f+_,P+I).normalize();else if(e===Ps)s[5].setComponents(l,g,_,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=$u.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bc=new $e,Ia=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Bc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ki),n[s].setFromProjectionMatrix(Bc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var or=class extends bn{constructor(t=[],e=Ci,n,s,r,a,o,l,c,p){super(t,e,n,s,r,a,o,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ei=class extends bn{constructor(t,e,n=Qn,s,r,a,o=Qe,l=Qe,c,p=ui,d=1){if(p!==ui&&p!==mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:d};super(g,s,r,a,o,l,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lr=class extends Ei{constructor(t,e=Qn,n=Ci,s,r,a=Qe,o=Qe,l,c=ui){let p={width:t,height:t,depth:1},d=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},cr=class extends bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vi=class i extends Kn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],p=[],d=[],g=0,v=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mn(c,3)),this.setAttribute("normal",new Mn(p,3)),this.setAttribute("uv",new Mn(d,2));function y(w,_,f,R,U,I,P,A,m,T,k){let D=I/m,H=P/T,W=I/2,z=P/2,Z=A/2,nt=m+1,ht=T+1,Q=0,pt=0,rt=new j;for(let mt=0;mt<ht;mt++){let Wt=mt*H-z;for(let Yt=0;Yt<nt;Yt++){let ve=Yt*D-W;rt[w]=ve*R,rt[_]=Wt*U,rt[f]=Z,c.push(rt.x,rt.y,rt.z),rt[w]=0,rt[_]=0,rt[f]=A>0?1:-1,p.push(rt.x,rt.y,rt.z),d.push(Yt/m),d.push(1-mt/T),Q+=1}}for(let mt=0;mt<T;mt++)for(let Wt=0;Wt<m;Wt++){let Yt=g+Wt+nt*mt,ve=g+Wt+nt*(mt+1),ut=g+(Wt+1)+nt*(mt+1),Vt=g+(Wt+1)+nt*mt;l.push(Yt,ve,Vt),l.push(ve,ut,Vt),pt+=6}o.addGroup(v,pt,k),v+=pt,g+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hr=class i extends Kn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let p=[],d=[],g=[],v=[],y=0,w=[],_=n/2,f=0;R(),a===!1&&(t>0&&U(!0),e>0&&U(!1)),this.setIndex(p),this.setAttribute("position",new Mn(d,3)),this.setAttribute("normal",new Mn(g,3)),this.setAttribute("uv",new Mn(v,2));function R(){let I=new j,P=new j,A=0,m=(e-t)/n;for(let T=0;T<=r;T++){let k=[],D=T/r,H=D*(e-t)+t;for(let W=0;W<=s;W++){let z=W/s,Z=z*l+o,nt=Math.sin(Z),ht=Math.cos(Z);P.x=H*nt,P.y=-D*n+_,P.z=H*ht,d.push(P.x,P.y,P.z),I.set(nt,m,ht).normalize(),g.push(I.x,I.y,I.z),v.push(z,1-D),k.push(y++)}w.push(k)}for(let T=0;T<s;T++)for(let k=0;k<r;k++){let D=w[k][T],H=w[k+1][T],W=w[k+1][T+1],z=w[k][T+1];(t>0||k!==0)&&(p.push(D,H,z),A+=3),(e>0||k!==r-1)&&(p.push(H,W,z),A+=3)}c.addGroup(f,A,0),f+=A}function U(I){let P=y,A=new Te,m=new j,T=0,k=I===!0?t:e,D=I===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,_*D,0),g.push(0,D,0),v.push(.5,.5),y++;let H=y;for(let W=0;W<=s;W++){let Z=W/s*l+o,nt=Math.cos(Z),ht=Math.sin(Z);m.x=k*ht,m.y=_*D,m.z=k*nt,d.push(m.x,m.y,m.z),g.push(0,D,0),A.x=nt*.5+.5,A.y=ht*.5*D+.5,v.push(A.x,A.y),y++}for(let W=0;W<s;W++){let z=P+W,Z=H+W;I===!0?p.push(Z,Z+1,z):p.push(Z+1,Z,z),T+=3}c.addGroup(f,T,I===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ri=class i extends Kn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,p=l+1,d=t/o,g=e/l,v=[],y=[],w=[],_=[];for(let f=0;f<p;f++){let R=f*g-a;for(let U=0;U<c;U++){let I=U*d-r;y.push(I,-R,0),w.push(0,0,1),_.push(U/o),_.push(1-f/l)}}for(let f=0;f<l;f++)for(let R=0;R<o;R++){let U=R+c*f,I=R+c*(f+1),P=R+1+c*(f+1),A=R+1+c*f;v.push(U,I,A),v.push(I,P,A)}this.setIndex(v),this.setAttribute("position",new Mn(y,3)),this.setAttribute("normal",new Mn(w,3)),this.setAttribute("uv",new Mn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class extends Ai{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ee(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zc(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function zc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ku(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Ih={clone:ls,merge:gn},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Ku(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Pa=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fr=class extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var La=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends Gi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vl:r=t,o=2*e-n;break;case yl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vl:a=t,l=2*n-e;break;case yl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,p=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=this._offsetPrev,d=this._offsetNext,g=this._weightPrev,v=this._weightNext,y=(n-e)/(s-e),w=y*y,_=w*y,f=-g*_+2*g*w-g*y,R=(1+g)*_+(-1.5-2*g)*w+(-.5+g)*y+1,U=(-1-v)*_+(1.5+v)*w+.5*y,I=v*_-v*w;for(let P=0;P!==o;++P)r[P]=f*a[p+P]+R*a[c+P]+U*a[l+P]+I*a[d+P];return r}},Ua=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=(n-e)/(s-e),d=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*d+a[l+g]*p;return r}},Fa=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends Gi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,p=this.inTangents,d=this.outTangents;if(!p||!d){let y=(n-e)/(s-e),w=1-y;for(let _=0;_!==o;++_)r[_]=a[c+_]*w+a[l+_]*y;return r}let g=o*2,v=t-1;for(let y=0;y!==o;++y){let w=a[c+y],_=a[l+y],f=v*g+y*2,R=d[f],U=d[f+1],I=t*g+y*2,P=p[I],A=p[I+1],m=ef(n,e,R,P,s);r[y]=Ph(m,w,U,A,_)}return r}};function Ph(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function ef(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ph(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=tf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),la(t.settings)&&(n.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case _l:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return _l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;la(this.settings)&&(kc(this.settings.inTangents,t),kc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;la(this.settings)&&(Vc(this.settings.inTangents,t),Vc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){fe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ru(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],p=t[o+1];if(c!==p&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,g=d-n,v=d+n;for(let y=0;y!==n;++y){let w=e[d+y];if(w!==e[g+y]||w!==e[v+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,g=a*n;for(let v=0;v!==n;++v)e[g+v]=e[d+v]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=ba;var Hi=class extends On{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Qs;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends Gi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let p=c+o;c!==p;c+=4)Un.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends On{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends On{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Qs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends On{constructor(t,e,n,s){super(t,e,n,s)}};Va.prototype.ValueTypeName="vector";var pa={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Gc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Gc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ga=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),l?l(p):p},this.setURLModifier=function(p){return l=p,this},this.addHandler=function(p,d){return c.push(p,d),this},this.removeHandler=function(p){let d=c.indexOf(p);return d!==-1&&c.splice(d,2),this},this.getHandler=function(p){for(let d=0,g=c.length;d<g;d+=2){let v=c[d],y=c[d+1];if(v.global&&(v.lastIndex=0),v.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lh=new Ga,Os=class{constructor(t){this.manager=t!==void 0?t:Lh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Os.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,Ha=class extends Os{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=pa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ts.get(a);d===void 0&&(d=[],Ts.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Ls("img");function l(){p(),e&&e(this);let d=Ts.get(this)||[];for(let g=0;g<d.length;g++){let v=d[g];v.onLoad&&v.onLoad(this)}Ts.delete(this),r.manager.itemEnd(t)}function c(d){p(),s&&s(d),pa.remove(`image:${t}`);let g=Ts.get(this)||[];for(let v=0;v<g.length;v++){let y=g[v];y.onError&&y.onError(d)}Ts.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function p(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var pr=class extends Os{constructor(t){super(t)}load(t,e,n,s){let r=new bn,a=new Ha(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},mr=class extends Pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gr=class extends mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},gl=new $e,Hc=new j,Wc=new j,Wa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ki,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){gl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(gl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ps||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ca=new j,ha=new Un,oi=new j,_r=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,oi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ca,ha,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,oi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bi=new j,Xc=new Te,qc=new Te,yn=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Xc,qc),e.subVectors(qc,Xc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xr=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=p*this.view.offsetY,l=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ml=class extends Wa{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Ml}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=-90,Es=1,Bs=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(As,Es,t,e);s.layers=this.layers,this.add(s);let r=new yn(As,Es,t,e);r.layers=this.layers,this.add(r);let a=new yn(As,Es,t,e);a.layers=this.layers,this.add(a);let o=new yn(As,Es,t,e);o.layers=this.layers,this.add(o);let l=new yn(As,Es,t,e);l.layers=this.layers,this.add(l);let c=new yn(As,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,p]=this.children,d=t.getRenderTarget(),g=t.getActiveCubeFace(),v=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(d,g,v),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Xa=class extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jl="\\[\\]\\.:\\/",nf=new RegExp("["+jl+"]","g"),tc="[^"+jl+"]",sf="[^"+jl.replace("\\.","")+"]",rf=/((?:WC+[\/:])*)/.source.replace("WC",tc),af=/(WCOD+)?/.source.replace("WCOD",sf),of=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),cf=new RegExp("^"+rf+af+of+lf+"$"),hf=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],Sl=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nf,"")}static parseTrackName(t){let e=cf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(e.objectIndex)||ua.includes(s)||ua.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===c){c=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=Sl;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);var bl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ec(i,t,e,n){let s=uf(n);switch(e){case Hl:return i*t;case Xl:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case Yi:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case Wl:return i*t*3/s.components*s.byteLength;case ti:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case wr:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eo:case io:return Math.max(i,16)*Math.max(t,8)/4;case to:case no:return Math.max(i,8)*Math.max(t,8)/2;case so:case ro:case oo:case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ao:case Rr:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case To:case Ao:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ro:case Co:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cr:case Io:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function uf(i){switch(i){case Ln:case zl:return{byteLength:1,components:1};case Vs:case kl:case jn:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case Qn:case Za:case Wn:return{byteLength:4,components:1};case Vl:case Gl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function df(i){let t=new WeakMap;function e(l,c){let p=l.array,d=l.usage,g=p.byteLength,v=i.createBuffer();i.bindBuffer(c,v),i.bufferData(c,p,d),l.onUploadCallback();let y;if(p instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=i.HALF_FLOAT;else if(p instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=i.SHORT;else if(p instanceof Uint32Array)y=i.UNSIGNED_INT;else if(p instanceof Int32Array)y=i.INT;else if(p instanceof Int8Array)y=i.BYTE;else if(p instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:v,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,c,p){let d=c.array,g=c.updateRanges;if(i.bindBuffer(p,l),g.length===0)i.bufferSubData(p,0,d);else{g.sort(s);let v=0;for(let y=1;y<g.length;y++){let w=g[v],_=g[y];_.start<=w.start+w.count+1?w.count=Math.max(w.count,_.start+_.count-w.start):(++v,g[v]=_)}g.length=v+1;for(let y=0,w=g.length;y<w;y++){let _=g[y];i.bufferSubData(p,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let p=t.get(l);if(p===void 0)t.set(l,e(l,c));else if(p.version<l.version){if(p.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(p.buffer,l,c),p.version=l.version}}return{get:r,remove:a,update:o}}var pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mf=`#ifdef USE_ALPHAHASH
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
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yf=`#ifdef USE_AOMAP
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
#endif`,Mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Af=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Rf=`#ifdef USE_BUMPMAP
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Of=`#define PI 3.141592653589793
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
} // validated`,Bf=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,$f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,td=`#ifdef USE_GRADIENTMAP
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
}`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sd=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rd=`#ifdef USE_ANISOTROPY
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
#endif`,ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hd=`PhysicalMaterial material;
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
#endif`,ud=`uniform sampler2D dfgLUT;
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
}`,fd=`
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
#endif`,dd=`#if defined( RE_IndirectDiffuse )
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
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_d=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bd=`#if defined( USE_POINTS_UV )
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
#endif`,wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Td=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ad=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ed=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cd=`#ifdef USE_MORPHTARGETS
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
#endif`,Id=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fd=`#ifdef USE_NORMALMAP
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
#endif`,Od=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qd=`float getShadowMask() {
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
}`,jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,np=`#ifdef USE_SKINNING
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
#endif`,ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ap=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#ifdef USE_TRANSMISSION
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pp=`uniform sampler2D t2D;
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform float backgroundBlurriness;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,yp=`#if DEPTH_PACKING == 3200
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
}`,Mp=`#define DISTANCE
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
}`,Sp=`#define DISTANCE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Ip=`#define LAMBERT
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define MATCAP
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
}`,Dp=`#define NORMAL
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
}`,Np=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,Fp=`#define PHONG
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
}`,Op=`#define STANDARD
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
}`,Bp=`#define STANDARD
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
}`,zp=`#define TOON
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
}`,kp=`#define TOON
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
}`,Vp=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Wp=`uniform vec3 color;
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
}`,Xp=`uniform float rotation;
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
}`,qp=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:pf,alphahash_pars_fragment:mf,alphamap_fragment:gf,alphamap_pars_fragment:_f,alphatest_fragment:xf,alphatest_pars_fragment:vf,aomap_fragment:yf,aomap_pars_fragment:Mf,batching_pars_vertex:Sf,batching_vertex:bf,begin_vertex:wf,beginnormal_vertex:Tf,bsdfs:Af,iridescence_fragment:Ef,bumpmap_pars_fragment:Rf,clipping_planes_fragment:Cf,clipping_planes_pars_fragment:If,clipping_planes_pars_vertex:Pf,clipping_planes_vertex:Lf,color_fragment:Df,color_pars_fragment:Nf,color_pars_vertex:Uf,color_vertex:Ff,common:Of,defaultnormal_vertex:Bf,displacementmap_pars_vertex:zf,displacementmap_vertex:kf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Gf,colorspace_fragment:Hf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:rd,envmap_vertex:Jf,fog_vertex:$f,fog_pars_vertex:Kf,fog_fragment:Qf,fog_pars_fragment:jf,gradientmap_pars_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:sd,lights_toon_fragment:ad,lights_toon_pars_fragment:od,lights_phong_fragment:ld,lights_phong_pars_fragment:cd,lights_physical_fragment:hd,lights_physical_pars_fragment:ud,lights_fragment_begin:fd,lights_fragment_maps:dd,lights_fragment_end:pd,lightprobes_pars_fragment:md,logdepthbuf_fragment:gd,logdepthbuf_pars_fragment:_d,logdepthbuf_pars_vertex:xd,logdepthbuf_vertex:vd,map_fragment:yd,map_pars_fragment:Md,map_particle_fragment:Sd,map_particle_pars_fragment:bd,metalnessmap_fragment:wd,metalnessmap_pars_fragment:Td,morphinstance_vertex:Ad,morphcolor_vertex:Ed,morphnormal_vertex:Rd,morphtarget_pars_vertex:Cd,morphtarget_vertex:Id,normal_fragment_begin:Pd,normal_fragment_maps:Ld,normal_pars_fragment:Dd,normal_pars_vertex:Nd,normal_vertex:Ud,normalmap_pars_fragment:Fd,clearcoat_normal_fragment_begin:Od,clearcoat_normal_fragment_maps:Bd,clearcoat_pars_fragment:zd,iridescence_pars_fragment:kd,opaque_fragment:Vd,packing:Gd,premultiplied_alpha_fragment:Hd,project_vertex:Wd,dithering_fragment:Xd,dithering_pars_fragment:qd,roughnessmap_fragment:Yd,roughnessmap_pars_fragment:Zd,shadowmap_pars_fragment:Jd,shadowmap_pars_vertex:$d,shadowmap_vertex:Kd,shadowmask_pars_fragment:Qd,skinbase_vertex:jd,skinning_pars_vertex:tp,skinning_vertex:ep,skinnormal_vertex:np,specularmap_fragment:ip,specularmap_pars_fragment:sp,tonemapping_fragment:rp,tonemapping_pars_fragment:ap,transmission_fragment:op,transmission_pars_fragment:lp,uv_pars_fragment:cp,uv_pars_vertex:hp,uv_vertex:up,worldpos_vertex:fp,background_vert:dp,background_frag:pp,backgroundCube_vert:mp,backgroundCube_frag:gp,cube_vert:_p,cube_frag:xp,depth_vert:vp,depth_frag:yp,distance_vert:Mp,distance_frag:Sp,equirect_vert:bp,equirect_frag:wp,linedashed_vert:Tp,linedashed_frag:Ap,meshbasic_vert:Ep,meshbasic_frag:Rp,meshlambert_vert:Cp,meshlambert_frag:Ip,meshmatcap_vert:Pp,meshmatcap_frag:Lp,meshnormal_vert:Dp,meshnormal_frag:Np,meshphong_vert:Up,meshphong_frag:Fp,meshphysical_vert:Op,meshphysical_frag:Bp,meshtoon_vert:zp,meshtoon_frag:kp,points_vert:Vp,points_frag:Gp,shadow_vert:Hp,shadow_frag:Wp,sprite_vert:Xp,sprite_frag:qp},Dr=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new or(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vi(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:ss});r.uniforms.tEquirect.value=e;let a=new wn(s,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=Sn),new Bs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Fo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Bs(1,10,null),this._boxMesh=new wn(new Vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oo(i,t,e){return new Dr(i,{minFilter:as,generateMipmaps:t,type:jn,colorSpace:js,depthBuffer:e})}function Hs(i,t,e){return new di({name:i,uniforms:t,vertexShader:be.cube_vert,fragmentShader:e,side:Tn,blending:ss,depthTest:!1,depthWrite:!1})}function Dh(i){return Hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nh(i){return Hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yp=256,Uh=256,Zp=512,sc=class{constructor(t){this._cubeMapGenerator=new Fo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Do(6/r),16),Yp),o=Math.min(2*a,Uh),l=2/o,c=2/a,p=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oo(a,!1,!1),n.texture.minFilter=Sn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jp());let g=this._blurMaterial.uniforms;return g.envMap.value=d.texture,g.falloff.value=-.5/(p*p),g.level.value=Math.log2(d.width/o),g.sourceSize.value=o,g.radius.value=a>16?Math.ceil(4*p/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===qi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Do(s),Uh),Zp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jp(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},_i={basic:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:gn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:gn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Ee(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:gn([Gt.points,Gt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:gn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:gn([Gt.common,Gt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:gn([Gt.sprite,Gt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:gn([Gt.common,Gt.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:gn([Gt.lights,Gt.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};_i.physical={uniforms:gn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var No={r:0,b:0,g:0},$p=new $e,eu=new ge;eu.set(-1,0,0,0,1,0,0,0,1);function Kp(i,t,e,n,s,r){let a=new Ee(0),o=s===!0?0:1,l,c,p=null,d=0,g=null,v=new WeakMap,y=null;function w(P){let A=P.isScene===!0?P.background:null;if(A&&A.isTexture){let m=A.mapping;(m===Ci||m===qi||m===Sr||m===br)&&P.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=_(P):A=t.get(A)}return A}function _(P){let A=P.background,m=v.get(P);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},v.set(P,m));let T=P.backgroundBlurriness;if(m.texture!==A||m.version!==A.pmremVersion||m.blurriness!==T){let k=A.image;if(!(k&&(A.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;y===null&&(y=new sc(i)),m.renderTarget=y.fromTexture(A,T,m.renderTarget),m.texture!==A&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),A.addEventListener("dispose",m.onTextureDispose),m.texture=A),m.version=A.pmremVersion,m.blurriness=T}return m.renderTarget.texture}function f(P){let A=!1,m=w(P);m===null?U(a,o):m&&m.isColor&&(U(m,1),A=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(P,A){let m=w(A);m&&m.isCubeTexture?(c===void 0&&(c=new wn(new Vi(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:ls(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,k,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($p.makeRotationFromEuler(A.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(eu),c.material.toneMapped=Ce.getTransfer(m.colorSpace)!==Ve,(p!==m||d!==m.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,p=m,d=m.version,g=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new wn(new Ri(2,2),new di({name:"BackgroundMaterial",uniforms:ls(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(m.colorSpace)!==Ve,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(p!==m||d!==m.version||g!==i.toneMapping)&&(l.material.needsUpdate=!0,p=m,d=m.version,g=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function U(P,A){P.getRGB(No,Ql(i)),e.buffers.color.setClear(No.r,No.g,No.b,A,r)}function I(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),v=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(P,A=1){a.set(P),o=A,U(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,U(a,o)},render:f,addToRenderList:R,dispose:I}}function Qp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function o(H,W,z,Z,nt){let ht=!1,Q=d(H,Z,z,W);r!==Q&&(r=Q,c(r.object)),ht=v(H,Z,z,nt),ht&&y(H,Z,z,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ht||a)&&(a=!1,I(H,W,z,Z),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function p(H){return i.deleteVertexArray(H)}function d(H,W,z,Z){let nt=Z.wireframe===!0,ht=n[W.id];ht===void 0&&(ht={},n[W.id]=ht);let Q=H.isInstancedMesh===!0?H.id:0,pt=ht[Q];pt===void 0&&(pt={},ht[Q]=pt);let rt=pt[z.id];rt===void 0&&(rt={},pt[z.id]=rt);let mt=rt[nt];return mt===void 0&&(mt=g(l()),rt[nt]=mt),mt}function g(H){let W=[],z=[],Z=[];for(let nt=0;nt<e;nt++)W[nt]=0,z[nt]=0,Z[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:z,attributeDivisors:Z,object:H,attributes:{},index:null}}function v(H,W,z,Z){let nt=r.attributes,ht=W.attributes,Q=0,pt=z.getAttributes();for(let rt in pt)if(pt[rt].location>=0){let Wt=nt[rt],Yt=ht[rt];if(Yt===void 0&&(rt==="instanceMatrix"&&H.instanceMatrix&&(Yt=H.instanceMatrix),rt==="instanceColor"&&H.instanceColor&&(Yt=H.instanceColor)),Wt===void 0||Wt.attribute!==Yt||Yt&&Wt.data!==Yt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==Z}function y(H,W,z,Z){let nt={},ht=W.attributes,Q=0,pt=z.getAttributes();for(let rt in pt)if(pt[rt].location>=0){let Wt=ht[rt];Wt===void 0&&(rt==="instanceMatrix"&&H.instanceMatrix&&(Wt=H.instanceMatrix),rt==="instanceColor"&&H.instanceColor&&(Wt=H.instanceColor));let Yt={};Yt.attribute=Wt,Wt&&Wt.data&&(Yt.data=Wt.data),nt[rt]=Yt,Q++}r.attributes=nt,r.attributesNum=Q,r.index=Z}function w(){let H=r.newAttributes;for(let W=0,z=H.length;W<z;W++)H[W]=0}function _(H){f(H,0)}function f(H,W){let z=r.newAttributes,Z=r.enabledAttributes,nt=r.attributeDivisors;z[H]=1,Z[H]===0&&(i.enableVertexAttribArray(H),Z[H]=1),nt[H]!==W&&(i.vertexAttribDivisor(H,W),nt[H]=W)}function R(){let H=r.newAttributes,W=r.enabledAttributes;for(let z=0,Z=W.length;z<Z;z++)W[z]!==H[z]&&(i.disableVertexAttribArray(z),W[z]=0)}function U(H,W,z,Z,nt,ht,Q){Q===!0?i.vertexAttribIPointer(H,W,z,nt,ht):i.vertexAttribPointer(H,W,z,Z,nt,ht)}function I(H,W,z,Z){w();let nt=Z.attributes,ht=z.getAttributes(),Q=W.defaultAttributeValues;for(let pt in ht){let rt=ht[pt];if(rt.location>=0){let mt=nt[pt];if(mt===void 0&&(pt==="instanceMatrix"&&H.instanceMatrix&&(mt=H.instanceMatrix),pt==="instanceColor"&&H.instanceColor&&(mt=H.instanceColor)),mt!==void 0){let Wt=mt.normalized,Yt=mt.itemSize,ve=t.get(mt);if(ve===void 0)continue;let ut=ve.buffer,Vt=ve.type,Qt=ve.bytesPerElement,Jt=Vt===i.INT||Vt===i.UNSIGNED_INT||mt.gpuType===Za;if(mt.isInterleavedBufferAttribute){let Nt=mt.data,_e=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,Re=mt.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let ne=0;ne<rt.locationSize;ne++)f(rt.location+ne,Nt.meshPerAttribute);H.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let ne=0;ne<rt.locationSize;ne++)_(rt.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let ne=0;ne<rt.locationSize;ne++)U(rt.location+ne,Yt/rt.locationSize,Vt,Wt,_e*Qt,(Re+Yt/rt.locationSize*ne)*Qt,Jt)}else{if(mt.isInstancedBufferAttribute){for(let Nt=0;Nt<rt.locationSize;Nt++)f(rt.location+Nt,mt.meshPerAttribute);H.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Nt=0;Nt<rt.locationSize;Nt++)_(rt.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Nt=0;Nt<rt.locationSize;Nt++)U(rt.location+Nt,Yt/rt.locationSize,Vt,Wt,Yt*Qt,Yt/rt.locationSize*Nt*Qt,Jt)}}else if(Q!==void 0){let Wt=Q[pt];if(Wt!==void 0)switch(Wt.length){case 2:i.vertexAttrib2fv(rt.location,Wt);break;case 3:i.vertexAttrib3fv(rt.location,Wt);break;case 4:i.vertexAttrib4fv(rt.location,Wt);break;default:i.vertexAttrib1fv(rt.location,Wt)}}}}R()}function P(){k();for(let H in n){let W=n[H];for(let z in W){let Z=W[z];for(let nt in Z){let ht=Z[nt];for(let Q in ht)p(ht[Q].object),delete ht[Q];delete Z[nt]}}delete n[H]}}function A(H){if(n[H.id]===void 0)return;let W=n[H.id];for(let z in W){let Z=W[z];for(let nt in Z){let ht=Z[nt];for(let Q in ht)p(ht[Q].object),delete ht[Q];delete Z[nt]}}delete n[H.id]}function m(H){for(let W in n){let z=n[W];for(let Z in z){let nt=z[Z];if(nt[H.id]===void 0)continue;let ht=nt[H.id];for(let Q in ht)p(ht[Q].object),delete ht[Q];delete nt[H.id]}}}function T(H){for(let W in n){let z=n[W],Z=H.isInstancedMesh===!0?H.id:0,nt=z[Z];if(nt!==void 0){for(let ht in nt){let Q=nt[ht];for(let pt in Q)p(Q[pt].object),delete Q[pt];delete nt[ht]}delete z[Z],Object.keys(z).length===0&&delete n[W]}}}function k(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:T,releaseStatesOfProgram:m,initAttributes:w,enableAttribute:_,disableUnusedAttributes:R}}function jp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,p){p!==0&&(i.drawArraysInstanced(n,l,c,p),e.update(c,n,p))}function o(l,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,p);let g=0;for(let v=0;v<p;v++)g+=c[v];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==ti&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let T=m===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Ln&&m!==Wn&&!T&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",p=l(c);p!==c&&(pe("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:g,reversedDepthBuffer:d,maxTextures:v,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:_,maxAttributes:f,maxVertexUniforms:R,maxVaryings:U,maxFragmentUniforms:I,maxSamples:P,samples:A}}function em(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $n,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,g){let v=d.length!==0||g||n!==0||s;return s=g,n=d.length,v},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,g){e=p(d,g,0)},this.setState=function(d,g,v){let y=d.clippingPlanes,w=d.clipIntersection,_=d.clipShadows,f=i.get(d);if(!s||y===null||y.length===0||r&&!_)r?p(null):c();else{let R=r?0:n,U=R*4,I=f.clippingState||null;l.value=I,I=p(y,g,U,v);for(let P=0;P!==U;++P)I[P]=e[P];f.clippingState=I,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(d,g,v,y){let w=d!==null?d.length:0,_=null;if(w!==0){if(_=l.value,y!==!0||_===null){let f=v+w*4,R=g.matrixWorldInverse;o.getNormalMatrix(R),(_===null||_.length<f)&&(_=new Float32Array(f));for(let U=0,I=v;U!==w;++U,I+=4)a.copy(d[U]).applyMatrix4(R,o),a.normal.toArray(_,I),_[I+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,_}}var Fh=256,nm=3,im=20,nu=256,iu=16,sm=3,rm=new j,am=new Ee,Bo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=rm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,g=l.autoClearColor,v=l.autoClearDepth,y=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(am));let _=new Bs(n,s,p);return _.position.copy(o),_.update(l,t),l.autoClear=d,l.autoClearColor=g,l.autoClearDepth=v,l.autoClearStencil=y,t.background=w,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fh,Do(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===qi?this._setSize(t.image.length===0?Fh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Oo(t,!1,!1),n=Math.log2(t)-nm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=om(),this._integrationMaterial=lm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/iu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-sm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(nu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function om(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nu}u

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
	`)}function lm(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iu}},`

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
	`)}function cm(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${im}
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
	`)}function hm(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,v=!1){return g==null?null:v?a(g):r(g)}function r(g){if(g&&g.isTexture){let v=g.mapping;if(v===Sr||v===br)if(t.has(g)){let y=t.get(g).texture;return o(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let w=new Dr(y.height);return w.fromEquirectangularTexture(i,g),t.set(g,w),g.addEventListener("dispose",c),o(w.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let v=g.mapping,y=v===Sr||v===br,w=v===Ci||v===qi;if(y||w){let _=e.get(g),f=_!==void 0?_.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==f)return n===null&&(n=new Bo(i)),_=y?n.fromEquirectangular(g,_):n.fromCubemap(g,_),_.texture.pmremVersion=g.pmremVersion,e.set(g,_),_.texture;if(_!==void 0)return _.texture;{let R=g.image;return y&&R&&R.height>0||w&&R&&l(R)?(n===null&&(n=new Bo(i)),_=y?n.fromEquirectangular(g):n.fromCubemap(g),_.texture.pmremVersion=g.pmremVersion,e.set(g,_),g.addEventListener("dispose",p),_.texture):null}}}return g}function o(g,v){return v===Sr?g.mapping=Ci:v===br&&(g.mapping=qi),g}function l(g){let v=0,y=6;for(let w=0;w<y;w++)g[w]!==void 0&&v++;return v===y}function c(g){let v=g.target;v.removeEventListener("dispose",c);let y=t.get(v);y!==void 0&&(t.delete(v),y.dispose())}function p(g){let v=g.target;v.removeEventListener("dispose",p);let y=e.get(v);y!==void 0&&(e.delete(v),y.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function um(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function fm(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let _ in y.attributes)t.remove(y.attributes[_]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let w=r.get(y);w&&(t.remove(w),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function p(y){let w=y.attributes;for(let _ in w)t.update(w[_],i.ARRAY_BUFFER)}function d(y){let w=y.index,_=y.attributes.position,f=0;if(_===void 0)return;let R=w!==null?w.count:_.count-1,U=_.count>=65535?ar:rr,I=new U(Math.ceil(R/3)*6,1),P=I.array;if(w!==null){let m=w.array;f=w.version;for(let T=0,k=0;T<R;T+=3){let D=m[T+0],H=m[T+1],W=m[T+2];P[k++]=D,P[k++]=H,P[k++]=H,P[k++]=W,P[k++]=W,P[k++]=D}}else{f=_.version;for(let m=0,T=0;m<R;m+=3){let k=m+0,D=m+1,H=m+2;P[T++]=k,P[T++]=D,P[T++]=D,P[T++]=H,P[T++]=H,P[T++]=k}}I.version=f;let A=r.get(y);A&&t.remove(A),r.set(y,I)}function g(y){let w=r.get(y);if(w){let _=y.index;_!==null&&w.version<_.version&&d(y)}else d(y);return r.get(y)}function v(){for(let y in s){let w=s[y].deref();w!==void 0&&l(w)}}return{get:c,update:p,getWireframeAttribute:g,dispose:v}}function dm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,g){i.drawElements(n,g,r,d*a),e.update(g,n,1)}function c(d,g,v){v!==0&&(i.drawElementsInstanced(n,g,r,d*a,v),e.update(g,n,v))}function p(d,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,d,0,v);let w=0;for(let _=0;_<v;_++)w+=g[_];e.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=p}function pm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,t,e){let n=new WeakMap,s=new Ze;function r(a,o,l){let c=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=p!==void 0?p.length:0,g=n.get(o);if(g===void 0||g.count!==d){let k=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",k)};g!==void 0&&g.texture.dispose();let v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],U=0;v===!0&&(U=1),y===!0&&(U=2),w===!0&&(U=3);let I=o.attributes.position.count*U,P=1;I>t.maxTextureSize&&(P=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let A=new Float32Array(I*P*4*d),m=new er(A,I,P,d);m.type=Wn,m.needsUpdate=!0;let T=U*4;for(let D=0;D<d;D++){let H=_[D],W=f[D],z=R[D],Z=I*P*4*D;for(let nt=0;nt<H.count;nt++){let ht=nt*T;v===!0&&(s.fromBufferAttribute(H,nt),A[Z+ht+0]=s.x,A[Z+ht+1]=s.y,A[Z+ht+2]=s.z,A[Z+ht+3]=0),y===!0&&(s.fromBufferAttribute(W,nt),A[Z+ht+4]=s.x,A[Z+ht+5]=s.y,A[Z+ht+6]=s.z,A[Z+ht+7]=0),w===!0&&(s.fromBufferAttribute(z,nt),A[Z+ht+8]=s.x,A[Z+ht+9]=s.y,A[Z+ht+10]=s.z,A[Z+ht+11]=z.itemSize===4?s.w:1)}}g={count:d,texture:m,size:new Te(I,P)},n.set(o,g),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let v=0;for(let w=0;w<c.length;w++)v+=c[w];let y=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function gm(i,t,e,n,s){let r=new WeakMap;function a(c){let p=s.render.frame,d=c.geometry,g=t.get(c,d);if(r.get(g)!==p&&(t.update(g),r.set(g,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==p&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,p))),c.isSkinnedMesh){let v=c.skeleton;r.get(v)!==p&&(v.update(),r.set(v,p))}return g}function o(){r=new WeakMap}function l(c){let p=c.target;p.removeEventListener("dispose",l),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:o}}var _m={[Pl]:"LINEAR_TONE_MAPPING",[Ll]:"REINHARD_TONE_MAPPING",[Dl]:"CINEON_TONE_MAPPING",[Nl]:"ACES_FILMIC_TONE_MAPPING",[Mr]:"AGX_TONE_MAPPING",[Fl]:"NEUTRAL_TONE_MAPPING",[Ul]:"CUSTOM_TONE_MAPPING"};function xm(i,t,e,n,s,r){let a=new Fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,p=new Kn;p.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Mn([0,2,0,0,2,0],2));let d=new Pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new wn(p,d),v=new xr(-1,1,1,-1,0,1),y=null,w=null,_=!1,f,R=null,U=[],I=!1,P=performance.now();this.setSize=function(A,m){a.setSize(A,m),o!==null&&o.setSize(A,m),l!==null&&l.setSize(A,m);for(let T=0;T<U.length;T++){let k=U[T];k.setSize&&k.setSize(A,m)}},this.setEffects=function(A){U=A,I=U.length>0&&U[0].isRenderPass===!0;let m=a.width,T=a.height;U.length>0&&o===null&&(o=new Fn(m,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(m,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&U.some(D=>D.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new Ei(m,T),r===!0&&(c.format=mi,c.type=os)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let D=0;D<U.length;D++){let H=U[D];H.setSize&&H.setSize(m,T),k&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(A,m){if(_||A.toneMapping===pi&&U.length===0)return!1;if(R=m,m!==null){let T=m.width,k=m.height;(a.width!==T||a.height!==k)&&this.setSize(T,k)}return I===!1&&A.setRenderTarget(a),f=A.toneMapping,A.toneMapping=pi,!0},this.hasRenderPass=function(){return I},this.end=function(A){A.toneMapping=f,_=!0;let m=performance.now(),T=(m-P)/1e3;P=m;let k=a,D=o;for(let H=0;H<U.length;H++){let W=U[H];W.enabled!==!1&&(W.render(A,D,k,T),W.needsSwap!==!1&&(k=D,D=D===o?l:o))}if(y!==A.outputColorSpace||w!==A.toneMapping){y=A.outputColorSpace,w=A.toneMapping,d.defines={},Ce.getTransfer(y)===Ve&&(d.defines.SRGB_TRANSFER="");let H=_m[w];H&&(d.defines[H]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=k.texture,A.setRenderTarget(R),A.render(g,v),R=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),p.dispose(),d.dispose()}}var su=new bn,ru=new Ei(1,1),au=new lr(1),ou=new er,lu=new Ea,cu=new or,Oh=[],Bh=[],zh=new Float32Array(16),kh=new Float32Array(9),Vh=new Float32Array(4);function Ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=Bh[t];e===void 0&&(e=new Int32Array(t),Bh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),ln(e,n)}}function wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),ln(e,n)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),ln(e,n)}}function Am(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function Im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Vo(i){return i.version===0&&(i.compareFunction=Zl,i.needsUpdate=!0),i}function Nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vo(ru):r=su,e.setTexture2D(t||r,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||lu,s)}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vo(au):r=cu,e.setTextureCube(t||r,s)}function Om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ou,s)}function Bm(i){switch(i){case 5126:return vm;case 35664:return ym;case 35665:return Mm;case 35666:return Sm;case 35674:return bm;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Em;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Im;case 36294:return Pm;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Om}}function zm(i,t){i.uniform1fv(this.addr,t)}function km(i,t){let e=Ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Vm(i,t){let e=Ws(t,this.size,3);i.uniform3fv(this.addr,e)}function Gm(i,t){let e=Ws(t,this.size,4);i.uniform4fv(this.addr,e)}function Hm(i,t){let e=Ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wm(i,t){let e=Ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xm(i,t){let e=Ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qm(i,t){i.uniform1iv(this.addr,t)}function Ym(i,t){i.uniform2iv(this.addr,t)}function Zm(i,t){i.uniform3iv(this.addr,t)}function Jm(i,t){i.uniform4iv(this.addr,t)}function $m(i,t){i.uniform1uiv(this.addr,t)}function Km(i,t){i.uniform2uiv(this.addr,t)}function Qm(i,t){i.uniform3uiv(this.addr,t)}function jm(i,t){i.uniform4uiv(this.addr,t)}function t0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vo(ru):a=su;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function e0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lu,r[a])}function n0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vo(au):a=cu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function i0(i,t,e){let n=this.cache,s=t.length,r=ko(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ou,r[a])}function s0(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Vm;case 35666:return Gm;case 35674:return Hm;case 35675:return Wm;case 35676:return Xm;case 5124:case 35670:return qm;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return Jm;case 5125:return $m;case 36294:return Km;case 36295:return Qm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}var rc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bm(e.type)}},ac=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s0(e.type)}},oc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},nc=/(\w+)(\])?(\[|\.)?/g;function Gh(i,t){i.seq.push(t),i.map[t.id]=t}function r0(i,t,e){let n=i.name,s=n.length;for(nc.lastIndex=0;;){let r=nc.exec(n),a=nc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gh(e,c===void 0?new rc(o,i,t):new ac(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new oc(o),Gh(e,d)),e=d}}}var Gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);r0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var a0=37297,o0=0;function l0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Wh=new ge;function c0(i){Ce._getMatrix(Wh,Ce.workingColorSpace,i);let t=`mat3( ${Wh.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case tr:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+l0(i.getShaderSource(t),o)}else return r}function h0(i,t){let e=c0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u0={[Pl]:"Linear",[Ll]:"Reinhard",[Dl]:"Cineon",[Nl]:"ACESFilmic",[Mr]:"AgX",[Fl]:"Neutral",[Ul]:"Custom"};function f0(i,t){let e=u0[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new j;function d0(){Ce.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function m0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function g0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Lr(i){return i!==""}function qh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Yh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(_0,x0)}function x0(i,t){let e=be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return lc(e)}var v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(i){return i.replace(v0,y0)}function y0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var M0={[yr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function S0(i){return M0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b0={[qi]:"ENVMAP_MODE_REFRACTION"};function w0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":b0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T0={[Il]:"ENVMAP_BLENDING_MULTIPLY",[dh]:"ENVMAP_BLENDING_MIX",[ph]:"ENVMAP_BLENDING_ADD"};function A0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T0[i.combine]||"ENVMAP_BLENDING_NONE"}function E0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=S0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=w0(e),d=A0(e),g=p0(e),v=m0(r),y=s.createProgram(),w,_,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Lr).join(`
`),w.length>0&&(w+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Lr).join(`
`),_.length>0&&(_+=`
`)):(w=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),_=[Jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?be.tonemapping_pars_fragment:"",e.toneMapping!==pi?f0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,h0("linearToOutputTexel",e.outputColorSpace),d0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=lc(a),a=qh(a,e),a=Yh(a,e),o=lc(o),o=qh(o,e),o=Yh(o,e),a=Zh(a),o=Zh(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,w=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,_=["#define varying in",e.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let R=f+w+a,U=f+_+o,I=Hh(s,s.VERTEX_SHADER,R),P=Hh(s,s.FRAGMENT_SHADER,U);s.attachShader(y,I),s.attachShader(y,P),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(D){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y)||"",W=s.getShaderInfoLog(I)||"",z=s.getShaderInfoLog(P)||"",Z=H.trim(),nt=W.trim(),ht=z.trim(),Q=!0,pt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,P);else{let rt=Xh(s,I,"vertex"),mt=Xh(s,P,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+Z+`
`+rt+`
`+mt)}else Z!==""?pe("WebGLProgram: Program Info Log:",Z):(nt===""||ht==="")&&(pt=!1);pt&&(D.diagnostics={runnable:Q,programLog:Z,vertexShader:{log:nt,prefix:w},fragmentShader:{log:ht,prefix:_}})}s.deleteShader(I),s.deleteShader(P),m=new Gs(s,y),T=g0(s,y)}let m;this.getUniforms=function(){return m===void 0&&A(this),m};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(y,a0)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=P,this}var R0=0,cc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hc(t),e.set(t,n)),n}},hc=class{constructor(t){this.id=R0++,this.code=t,this.usedTimes=0}};function C0(i){return i===Yi||i===Rr||i===Cr}function I0(i,t,e,n,s,r){let a=new nr,o=new cc,l=new Set,c=[],p=new Map,d=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(m){return l.add(m),m===0?"uv":`uv${m}`}function y(m,T,k,D,H,W){let z=D.fog,Z=H.geometry,nt=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,ht=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Q=t.get(m.envMap||nt,ht),pt=g[m.type],rt=n.precision;m.precision!==null&&(rt=n.getMaxPrecision(m.precision),rt!==m.precision&&pe("WebGLProgram.getParameters:",m.precision,"not supported, using",rt,"instead."));let mt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Wt=mt!==void 0?mt.length:0,Yt=0;Z.morphAttributes.position!==void 0&&(Yt=1),Z.morphAttributes.normal!==void 0&&(Yt=2),Z.morphAttributes.color!==void 0&&(Yt=3);let ve,ut,Vt,Qt;if(pt){let At=_i[pt];ve=At.vertexShader,ut=At.fragmentShader}else{ve=m.vertexShader,ut=m.fragmentShader;let At=o.getVertexShaderStage(m),de=o.getFragmentShaderStage(m);o.update(m,At,de),Vt=At.id,Qt=de.id}let Jt=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),_e=H.isInstancedMesh===!0,Re=H.isBatchedMesh===!0,ne=!!m.map,Le=!!m.matcap,Xe=!!Q,Ae=Xe&&Q.isPMREMTexture===!0,nn=!!m.aoMap,We=!!m.lightMap,_n=!!m.bumpMap&&m.wireframe===!1,De=!!m.normalMap,Rn=!!m.displacementMap,qe=!!m.emissiveMap,Ke=!!m.metalnessMap,je=!!m.roughnessMap,sn=m.anisotropy>0,G=m.clearcoat>0,rn=m.diffuseRoughness>0,ye=m.dispersion>0,Ye=m.retroreflectivity>0,Ut=m.iridescence>0,tn=m.sheen>0,he=m.transmission>0,oe=sn&&!!m.anisotropyMap,E=G&&!!m.clearcoatMap,M=G&&!!m.clearcoatNormalMap,Y=G&&!!m.clearcoatRoughnessMap,_t=rn&&!!m.diffuseRoughnessMap,dt=Ut&&!!m.iridescenceMap,Pt=Ut&&!!m.iridescenceThicknessMap,Lt=tn&&!!m.sheenColorMap,ct=tn&&!!m.sheenRoughnessMap,lt=!!m.specularMap,Rt=!!m.specularColorMap,Ft=!!m.specularIntensityMap,F=he&&!!m.transmissionMap,ot=he&&!!m.thicknessMap,vt=!!m.gradientMap,Et=!!m.alphaMap,Dt=m.alphaTest>0,Mt=!!m.alphaHash,xt=!!m.extensions,gt=pi;m.toneMapped&&(Jt===null||Jt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let le=Ae?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Zt={shaderID:pt,shaderType:m.type,shaderName:m.name,vertexShader:ve,fragmentShader:ut,defines:m.defines,customVertexShaderID:Vt,customFragmentShaderID:Qt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:rt,batching:Re,batchingColor:Re&&H._colorsTexture!==null,instancing:_e,instancingColor:_e&&H.instanceColor!==null,instancingMorph:_e&&H.morphTexture!==null,outputColorSpace:Jt===null?i.outputColorSpace:Jt.isXRRenderTarget===!0?Jt.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ne,matcap:Le,envMap:Xe,envMapMode:Xe&&Q.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?le.length-1:null,envMapSize:Ae?le[0].width:null,aoMap:nn,lightMap:We,bumpMap:_n,normalMap:De,displacementMap:Rn,emissiveMap:qe,normalMapObjectSpace:De&&m.normalMapType===_h,normalMapTangentSpace:De&&m.normalMapType===Po,packedNormalMap:De&&m.normalMapType===Po&&C0(m.normalMap.format),metalnessMap:Ke,roughnessMap:je,anisotropy:sn,anisotropyMap:oe,clearcoat:G,clearcoatMap:E,clearcoatNormalMap:M,clearcoatRoughnessMap:Y,diffuseRoughness:rn,diffuseRoughnessMap:_t,dispersion:ye,retroreflection:Ye,iridescence:Ut,iridescenceMap:dt,iridescenceThicknessMap:Pt,sheen:tn,sheenColorMap:Lt,sheenRoughnessMap:ct,specularMap:lt,specularColorMap:Rt,specularIntensityMap:Ft,transmission:he,transmissionMap:F,thicknessMap:ot,gradientMap:vt,opaque:m.transparent===!1&&m.blending===ks&&m.alphaToCoverage===!1,alphaMap:Et,alphaTest:Dt,alphaHash:Mt,combine:m.combine,mapUv:ne&&v(m.map.channel),aoMapUv:nn&&v(m.aoMap.channel),lightMapUv:We&&v(m.lightMap.channel),bumpMapUv:_n&&v(m.bumpMap.channel),normalMapUv:De&&v(m.normalMap.channel),displacementMapUv:Rn&&v(m.displacementMap.channel),emissiveMapUv:qe&&v(m.emissiveMap.channel),metalnessMapUv:Ke&&v(m.metalnessMap.channel),roughnessMapUv:je&&v(m.roughnessMap.channel),anisotropyMapUv:oe&&v(m.anisotropyMap.channel),clearcoatMapUv:E&&v(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&v(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&v(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&v(m.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&v(m.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&v(m.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&v(m.sheenColorMap.channel),sheenRoughnessMapUv:ct&&v(m.sheenRoughnessMap.channel),specularMapUv:lt&&v(m.specularMap.channel),specularColorMapUv:Rt&&v(m.specularColorMap.channel),specularIntensityMapUv:Ft&&v(m.specularIntensityMap.channel),transmissionMapUv:F&&v(m.transmissionMap.channel),thicknessMapUv:ot&&v(m.thicknessMap.channel),alphaMapUv:Et&&v(m.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(De||sn),vertexNormals:!!Z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Z.attributes.uv&&(ne||Et),fog:!!z,useFog:m.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||Z.attributes.normal===void 0&&De===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Nt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Wt,morphTextureStride:Yt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:ne&&m.map.isVideoTexture===!0&&Ce.getTransfer(m.map.colorSpace)===Ve,decodeVideoTextureEmissive:qe&&m.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(m.emissiveMap.colorSpace)===Ve,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Hn,flipSided:m.side===Tn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:xt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&m.extensions.multiDraw===!0||Re)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function w(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let k in m.defines)T.push(k),T.push(m.defines[k]);return m.isRawShaderMaterial===!1&&(_(T,m),f(T,m)),T.push(m.customProgramCacheKey),T.join()}function _(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapPMREM),m.push(T.envMapMaxLod),m.push(T.envMapSize),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.diffuseRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.numSunLights),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numSunLightShadows),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbeGrids),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function f(m,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function R(m){let T=g[m.type],k;if(T){let D=_i[T];k=Ih.clone(D.uniforms)}else k=m.uniforms;return k}function U(m,T){let k=p.get(T);return k!==void 0?++k.usedTimes:(k=new E0(i,T,m,s),c.push(k),p.set(T,k)),k}function I(m){if(--m.usedTimes===0){let T=c.indexOf(m);c[T]=c[c.length-1],c.pop(),p.delete(m.cacheKey),m.destroy()}}function P(m){o.remove(m)}function A(){o.dispose()}return{getParameters:y,getProgramCacheKey:w,getUniforms:R,acquireProgram:U,releaseProgram:I,releaseShaderCache:P,programs:c,dispose:A}}function P0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function L0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let v=0;return g.isInstancedMesh&&(v+=2),g.isSkinnedMesh&&(v+=1),v}function o(g,v,y,w,_,f){let R=i[t];return R===void 0?(R={id:g.id,object:g,geometry:v,material:y,materialVariant:a(g),groupOrder:w,renderOrder:g.renderOrder,z:_,group:f},i[t]=R):(R.id=g.id,R.object=g,R.geometry=v,R.material=y,R.materialVariant=a(g),R.groupOrder=w,R.renderOrder=g.renderOrder,R.z=_,R.group=f),t++,R}function l(g,v,y,w,_,f,R){R.reversedDepth===!0&&(_=-_);let U=o(g,v,y,w,_,f);y.transmission>0?n.push(U):y.transparent===!0?s.push(U):e.push(U)}function c(g,v,y,w,_,f){let R=o(g,v,y,w,_,f);y.transmission>0?n.unshift(R):y.transparent===!0?s.unshift(R):e.unshift(R)}function p(g,v){e.length>1&&e.sort(g||L0),n.length>1&&n.sort(v||$h),s.length>1&&s.sort(v||$h)}function d(){for(let g=t,v=i.length;g<v;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:p}}function D0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kh,i.set(n,[a])):s>=r.length?(a=new Kh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function N0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new j,color:new Ee};break;case"SpotLight":e={position:new j,direction:new j,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":e={color:new Ee,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function U0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var F0=0;function O0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function B0(i){let t=new N0,e=U0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new $e,a=new $e;function o(c){let p=0,d=0,g=0,v=0,y=0,w=0,_=0,f=0,R=0,U=0,I=0,P=0,A=0,m=0,T=0,k=0;c.sort(O0);for(let H=0,W=c.length;H<W;H++){let z=c[H],Z=z.color,nt=z.intensity,ht=z.distance,Q=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Yi?Q=z.shadow.map.texture:Q=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)p+=Z.r*nt,d+=Z.g*nt,g+=Z.b*nt;else if(z.isSunLight){let pt=t.get(z);if(pt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let rt=z.shadow,mt=e.get(z);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[y]=mt,n.sunShadowMap[y]=Q;let Wt=rt.getViewportCount();for(let Yt=0;Yt<Wt;Yt++)n.sunShadowMatrix[w+Yt]=rt.getMatrix(Yt),n.sunShadowCascade[w+Yt]=rt._cascadeData[Yt];w+=Wt,y++}n.sun[v]=pt,v++}else if(z.isDirectionalLight){let pt=t.get(z);if(pt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let rt=z.shadow,mt=e.get(z);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,n.directionalShadow[_]=mt,n.directionalShadowMap[_]=Q,n.directionalShadowMatrix[_]=z.shadow.matrix,P++}n.directional[_]=pt,_++}else if(z.isSpotLight){let pt=t.get(z);pt.position.setFromMatrixPosition(z.matrixWorld),pt.color.copy(Z).multiplyScalar(nt),pt.distance=ht,pt.coneCos=Math.cos(z.angle),pt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),pt.decay=z.decay,n.spot[R]=pt;let rt=z.shadow;if(z.map&&(n.spotLightMap[T]=z.map,T++,rt.updateMatrices(z),z.castShadow&&k++),n.spotLightMatrix[R]=rt.matrix,z.castShadow){let mt=e.get(z);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,n.spotShadow[R]=mt,n.spotShadowMap[R]=Q,m++}R++}else if(z.isRectAreaLight){let pt=t.get(z);pt.color.copy(Z).multiplyScalar(nt),pt.halfWidth.set(z.width*.5,0,0),pt.halfHeight.set(0,z.height*.5,0),n.rectArea[U]=pt,U++}else if(z.isPointLight){let pt=t.get(z);if(pt.color.copy(z.color).multiplyScalar(z.intensity),pt.distance=z.distance,pt.decay=z.decay,z.castShadow){let rt=z.shadow,mt=e.get(z);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,mt.shadowCameraNear=rt.camera.near,mt.shadowCameraFar=rt.camera.far,n.pointShadow[f]=mt,n.pointShadowMap[f]=Q,n.pointShadowMatrix[f]=z.shadow.matrix,A++}n.point[f]=pt,f++}else if(z.isHemisphereLight){let pt=t.get(z);pt.skyColor.copy(z.color).multiplyScalar(nt),pt.groundColor.copy(z.groundColor).multiplyScalar(nt),n.hemi[I]=pt,I++}}U>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=d,n.ambient[2]=g;let D=n.hash;(D.sunLength!==v||D.directionalLength!==_||D.pointLength!==f||D.spotLength!==R||D.rectAreaLength!==U||D.hemiLength!==I||D.numSunShadows!==y||D.numDirectionalShadows!==P||D.numPointShadows!==A||D.numSpotShadows!==m||D.numSpotMaps!==T)&&(n.sun.length=v,n.directional.length=_,n.spot.length=R,n.rectArea.length=U,n.point.length=f,n.hemi.length=I,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+T-k,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=k,D.sunLength=v,D.directionalLength=_,D.pointLength=f,D.spotLength=R,D.rectAreaLength=U,D.hemiLength=I,D.numSunShadows=y,D.numDirectionalShadows=P,D.numPointShadows=A,D.numSpotShadows=m,D.numSpotMaps=T,n.version=F0++)}function l(c,p){let d=0,g=0,v=0,y=0,w=0,_=0,f=p.matrixWorldInverse;for(let R=0,U=c.length;R<U;R++){let I=c[R];if(I.isSunLight){let P=n.sun[d];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(f),d++}else if(I.isDirectionalLight){let P=n.directional[g];P.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),g++}else if(I.isSpotLight){let P=n.spot[y];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(f),P.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(f),y++}else if(I.isRectAreaLight){let P=n.rectArea[w];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(f),a.identity(),r.copy(I.matrixWorld),r.premultiply(f),a.extractRotation(r),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),w++}else if(I.isPointLight){let P=n.point[v];P.position.setFromMatrixPosition(I.matrixWorld),P.position.applyMatrix4(f),v++}else if(I.isHemisphereLight){let P=n.hemi[_];P.direction.setFromMatrixPosition(I.matrixWorld),P.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function Qh(i){let t=new B0(i),e=[],n=[],s=[];function r(d){p.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,g)=>d.priority-g.priority||d.id-g.id)}function c(d){t.setupView(e,d)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function z0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Qh(i),t.set(s,[o])):r>=a.length?(o=new Qh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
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
}`,G0=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],H0=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],jh=new $e,Pr=new j,ic=new j;function W0(i,t,e){let n=new ki,s=new Te,r=new Te,a=new Ze,o=new La,l=new Da,c={},p=e.maxTextureSize,d={[Xi]:Tn,[Tn]:Xi,[Hn]:Hn},g=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:k0,fragmentShader:V0}),v=g.clone();v.defines.HORIZONTAL_PASS=1;let y=new Kn;y.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new wn(y,g),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let f=this.type;this.render=function(A,m,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||A.length===0)return;this.type===qa&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let k=i.getRenderTarget(),D=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ss),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=f!==this.type;z&&m.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(nt=>nt.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,nt=A.length;Z<nt;Z++){let ht=A[Z],Q=ht.shadow;if(Q===void 0){pe("WebGLShadowMap:",ht,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let pt=Q.getFrameExtents();s.multiply(pt),r.copy(Q.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/pt.x),s.x=r.x*pt.x,Q.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/pt.y),s.y=r.y*pt.y,Q.mapSize.y=r.y));let rt=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=rt,Q.map===null||z===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===zs){if(ht.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Fn(s.x,s.y,{format:Yi,type:jn,minFilter:Sn,magFilter:Sn,generateMipmaps:!1}),Q.map.texture.name=ht.name+".shadowMap",Q.map.depthTexture=new Ei(s.x,s.y,Wn),Q.map.depthTexture.name=ht.name+".shadowMapDepth",Q.map.depthTexture.format=ui,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Qe,Q.map.depthTexture.magFilter=Qe}else ht.isPointLight?(Q.map=new Dr(s.x),Q.map.depthTexture=new lr(s.x,Qn)):(Q.map=new Fn(s.x,s.y),Q.map.depthTexture=new Ei(s.x,s.y,Qn)),Q.map.depthTexture.name=ht.name+".shadowMap",Q.map.depthTexture.format=ui,this.type===yr?(Q.map.depthTexture.compareFunction=rt?Yl:ql,Q.map.depthTexture.minFilter=Sn,Q.map.depthTexture.magFilter=Sn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Qe,Q.map.depthTexture.magFilter=Qe);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let mt=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ht.isPointLight!==!0&&Q.updateMatrices(ht,T);let Wt=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:T.layers;for(let Yt=0;Yt<mt;Yt++){let ve=Q.getCamera(Yt);if(ht.isPointLight){let ut=Q.camera,Vt=Q.matrix,Qt=ht.distance||ut.far;Qt!==ut.far&&(ut.far=Qt,ut.updateProjectionMatrix()),Pr.setFromMatrixPosition(ht.matrixWorld),ut.position.copy(Pr),ic.copy(ut.position),ic.add(G0[Yt]),ut.up.copy(H0[Yt]),ut.lookAt(ic),ut.updateMatrixWorld(),Vt.makeTranslation(-Pr.x,-Pr.y,-Pr.z),jh.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(jh,ut.coordinateSystem,ut.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,Yt),i.clear();else{Yt===0&&(i.setRenderTarget(Q.map),i.clear());let ut=Q.getViewport(Yt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),W.viewport(a)}n=Q.getFrustum(Yt),I(m,T,ve,ht,Wt,this.type)}Q.isPointLightShadow!==!0&&this.type===zs&&R(Q,T),Q.needsUpdate=!1}f=this.type,_.needsUpdate=!1,i.setRenderTarget(k,D,H)};function R(A,m){let T=t.update(w);g.defines.VSM_SAMPLES!==A.blurSamples&&(g.defines.VSM_SAMPLES=A.blurSamples,v.defines.VSM_SAMPLES=A.blurSamples,g.needsUpdate=!0,v.needsUpdate=!0),A.mapPass===null?A.mapPass=new Fn(s.x,s.y,{format:Yi,type:jn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),g.uniforms.shadow_pass.value=A.map.depthTexture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(m,null,T,g,w,null),v.uniforms.shadow_pass.value=A.mapPass.texture,v.uniforms.resolution.value.set(A.map.width,A.map.height),v.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(m,null,T,v,w,null)}function U(A,m,T,k){let D=null,H=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(H!==void 0)D=H;else if(D=T.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let W=D.uuid,z=m.uuid,Z=c[W];Z===void 0&&(Z={},c[W]=Z);let nt=Z[z];nt===void 0&&(nt=D.clone(),Z[z]=nt,m.addEventListener("dispose",P)),D=nt}if(D.visible=m.visible,D.wireframe=m.wireframe,k===zs?D.side=m.shadowSide!==null?m.shadowSide:m.side:D.side=m.shadowSide!==null?m.shadowSide:d[m.side],D.alphaMap=m.alphaMap,D.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,D.map=m.map,D.clipShadows=m.clipShadows,D.clippingPlanes=m.clippingPlanes,D.clipIntersection=m.clipIntersection,D.displacementMap=m.displacementMap,D.displacementScale=m.displacementScale,D.displacementBias=m.displacementBias,D.wireframeLinewidth=m.wireframeLinewidth,D.linewidth=m.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let W=i.properties.get(D);W.light=T}return D}function I(A,m,T,k,D,H){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&H===zs)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let Z=t.update(A),nt=A.material;if(Array.isArray(nt)){let ht=Z.groups;for(let Q=0,pt=ht.length;Q<pt;Q++){let rt=ht[Q],mt=nt[rt.materialIndex];if(mt&&mt.visible){let Wt=U(A,mt,k,H);A.onBeforeShadow(i,A,m,T,Z,Wt,rt),i.renderBufferDirect(T,null,Z,Wt,A,rt),A.onAfterShadow(i,A,m,T,Z,Wt,rt)}}}else if(nt.visible){let ht=U(A,nt,k,H);A.onBeforeShadow(i,A,m,T,Z,ht,null),i.renderBufferDirect(T,null,Z,ht,A,null),A.onAfterShadow(i,A,m,T,Z,ht,null)}}let z=A.children;for(let Z=0,nt=z.length;Z<nt;Z++)I(z[Z],m,T,k,D,H)}function P(A){A.target.removeEventListener("dispose",P);for(let T in c){let k=c[T],D=A.target.uuid;D in k&&(k[D].dispose(),delete k[D])}}}function X0(i,t){function e(){let F=!1,ot=new Ze,vt=null,Et=new Ze(0,0,0,0);return{setMask:function(Dt){vt!==Dt&&!F&&(i.colorMask(Dt,Dt,Dt,Dt),vt=Dt)},setLocked:function(Dt){F=Dt},setClear:function(Dt,Mt,xt,gt,le){le===!0&&(Dt*=gt,Mt*=gt,xt*=gt),ot.set(Dt,Mt,xt,gt),Et.equals(ot)===!1&&(i.clearColor(Dt,Mt,xt,gt),Et.copy(ot))},reset:function(){F=!1,vt=null,Et.set(-1,0,0,0)}}}function n(){let F=!1,ot=!1,vt=null,Et=null,Dt=null;return{setReversed:function(Mt){if(ot!==Mt){let xt=t.get("EXT_clip_control");Mt?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),ot=Mt;let gt=Dt;Dt=null,this.setClear(gt)}},getReversed:function(){return ot},setTest:function(Mt){Mt?Nt(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Mt){vt!==Mt&&!F&&(i.depthMask(Mt),vt=Mt)},setFunc:function(Mt){if(ot&&(Mt=Rh[Mt]),Et!==Mt){switch(Mt){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Mt}},setLocked:function(Mt){F=Mt},setClear:function(Mt){Dt!==Mt&&(Dt=Mt,ot&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){F=!1,vt=null,Et=null,Dt=null,ot=!1}}}function s(){let F=!1,ot=null,vt=null,Et=null,Dt=null,Mt=null,xt=null,gt=null,le=null;return{setTest:function(Zt){F||(Zt?Nt(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Zt){ot!==Zt&&!F&&(i.stencilMask(Zt),ot=Zt)},setFunc:function(Zt,At,de){(vt!==Zt||Et!==At||Dt!==de)&&(i.stencilFunc(Zt,At,de),vt=Zt,Et=At,Dt=de)},setOp:function(Zt,At,de){(Mt!==Zt||xt!==At||gt!==de)&&(i.stencilOp(Zt,At,de),Mt=Zt,xt=At,gt=de)},setLocked:function(Zt){F=Zt},setClear:function(Zt){le!==Zt&&(i.clearStencil(Zt),le=Zt)},reset:function(){F=!1,ot=null,vt=null,Et=null,Dt=null,Mt=null,xt=null,gt=null,le=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,p={},d={},g={},v=new WeakMap,y=[],w=null,_=!1,f=null,R=null,U=null,I=null,P=null,A=null,m=null,T=new Ee(0,0,0),k=0,D=!1,H=null,W=null,z=null,Z=null,nt=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,pt=0,rt=i.getParameter(i.VERSION);rt.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(rt)[1]),Q=pt>=1):rt.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),Q=pt>=2);let mt=null,Wt={},Yt=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),ut=new Ze().fromArray(Yt),Vt=new Ze().fromArray(ve);function Qt(F,ot,vt,Et){let Dt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(F,Mt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xt=0;xt<vt;xt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(ot+xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Mt}let Jt={};Jt[i.TEXTURE_2D]=Qt(i.TEXTURE_2D,i.TEXTURE_2D,1),Jt[i.TEXTURE_CUBE_MAP]=Qt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Jt[i.TEXTURE_2D_ARRAY]=Qt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Jt[i.TEXTURE_3D]=Qt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Nt(i.DEPTH_TEST),a.setFunc(Cs),De(!1),Rn(wl),Nt(i.CULL_FACE),We(ss);function Nt(F){p[F]!==!0&&(i.enable(F),p[F]=!0)}function _e(F){p[F]!==!1&&(i.disable(F),p[F]=!1)}function Re(F,ot){return F===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===ot&&g[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),g[i.DRAW_FRAMEBUFFER]=ot,g[i.READ_FRAMEBUFFER]=ot,!0):g[F]===ot?!1:(i.bindFramebuffer(F,ot),g[F]=ot,!0)}function ne(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),g[F]||null}function Le(F,ot){let vt=y,Et=!1;if(F){vt=v.get(ot),vt===void 0&&(vt=[],v.set(ot,vt));let Dt=F.textures;if(vt.length!==Dt.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,xt=Dt.length;Mt<xt;Mt++)vt[Mt]=i.COLOR_ATTACHMENT0+Mt;vt.length=Dt.length,Et=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(vt)}function Xe(F){return w!==F?(i.useProgram(F),w=F,!0):!1}let Ae={[rs]:i.FUNC_ADD,[$c]:i.FUNC_SUBTRACT,[Kc]:i.FUNC_REVERSE_SUBTRACT};Ae[Qc]=i.MIN,Ae[jc]=i.MAX;let nn={[th]:i.ZERO,[eh]:i.ONE,[nh]:i.SRC_COLOR,[Rl]:i.SRC_ALPHA,[lh]:i.SRC_ALPHA_SATURATE,[ah]:i.DST_COLOR,[sh]:i.DST_ALPHA,[ih]:i.ONE_MINUS_SRC_COLOR,[Cl]:i.ONE_MINUS_SRC_ALPHA,[oh]:i.ONE_MINUS_DST_COLOR,[rh]:i.ONE_MINUS_DST_ALPHA,[ch]:i.CONSTANT_COLOR,[hh]:i.ONE_MINUS_CONSTANT_COLOR,[uh]:i.CONSTANT_ALPHA,[fh]:i.ONE_MINUS_CONSTANT_ALPHA};function We(F,ot,vt,Et,Dt,Mt,xt,gt,le,Zt){if(F===ss){_===!0&&(_e(i.BLEND),_=!1);return}if(_===!1&&(Nt(i.BLEND),_=!0),F!==Jc){if(F!==f||Zt!==D){if((R!==rs||P!==rs)&&(i.blendEquation(i.FUNC_ADD),R=rs,P=rs),Zt)switch(F){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:fe("WebGLState: Invalid blending: ",F);break}else switch(F){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",F);break}U=null,I=null,A=null,m=null,T.set(0,0,0),k=0,f=F,D=Zt}return}Dt=Dt||ot,Mt=Mt||vt,xt=xt||Et,(ot!==R||Dt!==P)&&(i.blendEquationSeparate(Ae[ot],Ae[Dt]),R=ot,P=Dt),(vt!==U||Et!==I||Mt!==A||xt!==m)&&(i.blendFuncSeparate(nn[vt],nn[Et],nn[Mt],nn[xt]),U=vt,I=Et,A=Mt,m=xt),(gt.equals(T)===!1||le!==k)&&(i.blendColor(gt.r,gt.g,gt.b,le),T.copy(gt),k=le),f=F,D=!1}function _n(F,ot){F.side===Hn?_e(i.CULL_FACE):Nt(i.CULL_FACE);let vt=F.side===Tn;ot&&(vt=!vt),De(vt),F.blending===ks&&F.transparent===!1?We(ss):We(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Et=F.stencilWrite;o.setTest(Et),Et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ke(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Nt(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(F){H!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),H=F)}function Rn(F){F!==Yc?(Nt(i.CULL_FACE),F!==W&&(F===wl?i.cullFace(i.BACK):F===Zc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),W=F}function qe(F){F!==z&&(Q&&i.lineWidth(F),z=F)}function Ke(F,ot,vt){F?(Nt(i.POLYGON_OFFSET_FILL),(Z!==ot||nt!==vt)&&(Z=ot,nt=vt,a.getReversed()&&(ot=-ot,vt=-vt),i.polygonOffset(ot,vt))):_e(i.POLYGON_OFFSET_FILL)}function je(F){F?Nt(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function sn(F){F===void 0&&(F=i.TEXTURE0+ht-1),mt!==F&&(i.activeTexture(F),mt=F)}function G(F,ot,vt){vt===void 0&&(mt===null?vt=i.TEXTURE0+ht-1:vt=mt);let Et=Wt[vt];Et===void 0&&(Et={type:void 0,texture:void 0},Wt[vt]=Et),(Et.type!==F||Et.texture!==ot)&&(mt!==vt&&(i.activeTexture(vt),mt=vt),i.bindTexture(F,ot||Jt[F]),Et.type=F,Et.texture=ot)}function rn(){let F=Wt[mt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function Ut(){try{i.texSubImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function tn(){try{i.texSubImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function he(){try{i.compressedTexSubImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function E(){try{i.texStorage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function Y(){try{i.texImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function _t(){try{i.texImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function dt(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function Pt(F,ot){d[F]!==ot&&(i.pixelStorei(F,ot),d[F]=ot)}function Lt(F){ut.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ut.copy(F))}function ct(F){Vt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Vt.copy(F))}function lt(F,ot){let vt=c.get(ot);vt===void 0&&(vt=new WeakMap,c.set(ot,vt));let Et=vt.get(F);Et===void 0&&(Et=i.getUniformBlockIndex(ot,F.name),i.uniformBlockBinding(ot,Et,Et),vt.set(F,Et))}function Rt(F,ot,vt){let Dt=c.get(ot).get(F);l[Dt]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,vt),l[Dt]=vt)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},d={},mt=null,Wt={},g={},l={},v=new WeakMap,y=[],w=null,_=!1,f=null,R=null,U=null,I=null,P=null,A=null,m=null,T=new Ee(0,0,0),k=0,D=!1,H=null,W=null,z=null,Z=null,nt=null,ut.set(0,0,i.canvas.width,i.canvas.height),Vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Nt,disable:_e,bindFramebuffer:Re,getBoundFramebuffer:ne,drawBuffers:Le,useProgram:Xe,setBlending:We,setMaterial:_n,setFlipSided:De,setCullFace:Rn,setLineWidth:qe,setPolygonOffset:Ke,setScissorTest:je,activeTexture:sn,bindTexture:G,unbindTexture:rn,compressedTexImage2D:ye,compressedTexImage3D:Ye,texImage2D:Y,texImage3D:_t,pixelStorei:Pt,getParameter:dt,updateUBOMapping:lt,uniformBlockBinding:Rt,texStorage2D:E,texStorage3D:M,texSubImage2D:Ut,texSubImage3D:tn,compressedTexSubImage2D:he,compressedTexSubImage3D:oe,scissor:Lt,viewport:ct,reset:Ft}}function q0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,p=new WeakMap,d=new Set,g,v=new WeakMap,y=new Set,w=new FinalizationRegistry(E=>y.delete(E)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,M){return _?new OffscreenCanvas(E,M):Ls("canvas")}function R(E,M,Y){let _t=1,dt=oe(E);if((dt.width>Y||dt.height>Y)&&(_t=Y/Math.max(dt.width,dt.height)),_t<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Pt=Math.floor(_t*dt.width),Lt=Math.floor(_t*dt.height);g===void 0&&(g=f(Pt,Lt));let ct=M?f(Pt,Lt):g;return ct.width=Pt,ct.height=Lt,ct.getContext("2d").drawImage(E,0,0,Pt,Lt),pe("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Pt+"x"+Lt+")."),ct}else return"data"in E&&pe("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),E;return E}function U(E){return E.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function I(E){i.generateMipmap(E)}function P(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(E,M,Y,_t,dt,Pt=!1){if(E!==null){if(i[E]!==void 0)return i[E];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Lt;_t&&(Lt=t.get("EXT_texture_norm16"),Lt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=M;if(M===i.RED&&(Y===i.FLOAT&&(ct=i.R32F),Y===i.HALF_FLOAT&&(ct=i.R16F),Y===i.UNSIGNED_BYTE&&(ct=i.R8),Y===i.UNSIGNED_SHORT&&Lt&&(ct=Lt.R16_EXT),Y===i.SHORT&&Lt&&(ct=Lt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.R8UI),Y===i.UNSIGNED_SHORT&&(ct=i.R16UI),Y===i.UNSIGNED_INT&&(ct=i.R32UI),Y===i.BYTE&&(ct=i.R8I),Y===i.SHORT&&(ct=i.R16I),Y===i.INT&&(ct=i.R32I)),M===i.RG&&(Y===i.FLOAT&&(ct=i.RG32F),Y===i.HALF_FLOAT&&(ct=i.RG16F),Y===i.UNSIGNED_BYTE&&(ct=i.RG8),Y===i.UNSIGNED_SHORT&&Lt&&(ct=Lt.RG16_EXT),Y===i.SHORT&&Lt&&(ct=Lt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RG16UI),Y===i.UNSIGNED_INT&&(ct=i.RG32UI),Y===i.BYTE&&(ct=i.RG8I),Y===i.SHORT&&(ct=i.RG16I),Y===i.INT&&(ct=i.RG32I)),M===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),Y===i.UNSIGNED_INT&&(ct=i.RGB32UI),Y===i.BYTE&&(ct=i.RGB8I),Y===i.SHORT&&(ct=i.RGB16I),Y===i.INT&&(ct=i.RGB32I)),M===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ct=i.RGBA32UI),Y===i.BYTE&&(ct=i.RGBA8I),Y===i.SHORT&&(ct=i.RGBA16I),Y===i.INT&&(ct=i.RGBA32I)),M===i.RGB&&(Y===i.UNSIGNED_SHORT&&Lt&&(ct=Lt.RGB16_EXT),Y===i.SHORT&&Lt&&(ct=Lt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),M===i.RGBA){let lt=Pt?tr:Ce.getTransfer(dt);Y===i.FLOAT&&(ct=i.RGBA32F),Y===i.HALF_FLOAT&&(ct=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ct=lt===Ve?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Lt&&(ct=Lt.RGBA16_EXT),Y===i.SHORT&&Lt&&(ct=Lt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function m(E,M){let Y;return E?M===null||M===Qn||M===os?Y=i.DEPTH24_STENCIL8:M===Wn?Y=i.DEPTH32F_STENCIL8:M===Vs&&(Y=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qn||M===os?Y=i.DEPTH_COMPONENT24:M===Wn?Y=i.DEPTH_COMPONENT32F:M===Vs&&(Y=i.DEPTH_COMPONENT16),Y}function T(E,M){return U(E)===!0||E.isFramebufferTexture&&E.minFilter!==Qe&&E.minFilter!==Sn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function k(E){let M=new WeakRef(E);n.get(E).__ref=M,y.add(M),w.register(E,M,M)}function D(E){let M=n.get(E).__ref;M!==void 0&&(y.delete(M),w.unregister(M))}function H(E){z(E.target)}function W(E){Z(E.target)}function z(E){E.removeEventListener("dispose",H),D(E),ht(E),E.isVideoTexture&&p.delete(E),E.isHTMLTexture&&d.delete(E)}function Z(E){E.removeEventListener("dispose",W),D(E),pt(E)}function nt(){for(let E of y){let M=E.deref();M!==void 0&&(M.isRenderTarget===!0?Z(M):z(M))}y.clear(),d.clear()}function ht(E){let M=n.get(E);if(M.__webglInit===void 0)return;let Y=E.source,_t=v.get(Y);if(_t){let dt=_t[M.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&Q(E),Object.keys(_t).length===0&&v.delete(Y)}n.remove(E)}function Q(E){let M=n.get(E);i.deleteTexture(M.__webglTexture);let Y=E.source,_t=v.get(Y);delete _t[M.__cacheKey],a.memory.textures--}function pt(E){let M=n.get(E);M.__depthDisposeCallback&&M.__depthDisposeCallback();let Y=E.depthTexture;if(Y&&Y.renderTarget===E&&z(Y),E.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(M.__webglFramebuffer[dt]))for(let Pt=0;Pt<M.__webglFramebuffer[dt].length;Pt++)i.deleteFramebuffer(M.__webglFramebuffer[dt][Pt]);else i.deleteFramebuffer(M.__webglFramebuffer[dt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[dt])}else{if(Array.isArray(M.__webglFramebuffer))for(let dt=0;dt<M.__webglFramebuffer.length;dt++)i.deleteFramebuffer(M.__webglFramebuffer[dt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let dt=0;dt<M.__webglColorRenderbuffer.length;dt++)M.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[dt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let _t=E.textures;for(let dt=0,Pt=_t.length;dt<Pt;dt++){let Lt=n.get(_t[dt]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),a.memory.textures--),n.remove(_t[dt])}n.remove(E)}let rt=0;function mt(){rt=0}function Wt(){return rt}function Yt(E){rt=E}function ve(){let E=rt;return E>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),rt+=1,E}function ut(E){let M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.mipmapsAutoUpdate),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Vt(E,M){let Y=n.get(E);if(E.isVideoTexture&&tn(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&Y.__version!==E.version){let _t=E.image;if(_t===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{We(Y,E,M);return}}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+M)}function Qt(E,M){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){We(Y,E,M);return}else E.isExternalTexture&&(Y.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+M)}function Jt(E,M){let Y=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Y.__version!==E.version){We(Y,E,M);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+M)}function Nt(E,M){let Y=n.get(E);if(E.version>0&&Y.__version!==E.version){_n(Y,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+M)}let _e={[Is]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},Re={[Qe]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[Bl]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[mh]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},ne={[vh]:i.NEVER,[Zl]:i.ALWAYS,[yh]:i.LESS,[ql]:i.LEQUAL,[Mh]:i.EQUAL,[Yl]:i.GEQUAL,[Sh]:i.GREATER,[bh]:i.NOTEQUAL};function Le(E,M){let Y=M.magFilter,_t=M.minFilter;if(M.type===Wn&&M.format!==ui&&M.format!==mi&&t.has("OES_texture_float_linear")===!1&&((Y!==Qe||_t!==Qe&&_t!==Ya)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Qe,_t=_t!==Qe&&_t!==Sn&&M.mipmaps.length>0?Ya:Qe),i.texParameteri(E,i.TEXTURE_WRAP_S,_e[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,_e[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,_e[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Re[Y]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Re[_t]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,ne[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qe||M.minFilter!==Bl&&M.minFilter!==as||M.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(E,M){let Y=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",H),k(M));let _t=M.source,dt=v.get(_t);dt===void 0&&(dt={},v.set(_t,dt));let Pt=ut(M);if(Pt!==E.__cacheKey){dt[Pt]===void 0&&(dt[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),dt[Pt].usedTimes++;let Lt=dt[E.__cacheKey];Lt!==void 0&&(dt[E.__cacheKey].usedTimes--,Lt.usedTimes===0&&Q(M)),E.__cacheKey=Pt,E.__webglTexture=dt[Pt].texture}return Y}function Ae(E,M,Y){return Math.floor(Math.floor(E/Y)/M)}function nn(E,M,Y,_t){let Pt=E.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,Y,_t,M.data);else{Pt.sort((Ft,F)=>Ft.start-F.start);let Lt=0;for(let Ft=1;Ft<Pt.length;Ft++){let F=Pt[Lt],ot=Pt[Ft],vt=F.start+F.count,Et=Ae(ot.start,M.width,4),Dt=Ae(F.start,M.width,4);ot.start<=vt+1&&Et===Dt&&Ae(ot.start+ot.count-1,M.width,4)===Et?F.count=Math.max(F.count,ot.start+ot.count-F.start):(++Lt,Pt[Lt]=ot)}Pt.length=Lt+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Ft=0,F=Pt.length;Ft<F;Ft++){let ot=Pt[Ft],vt=Math.floor(ot.start/4),Et=Math.ceil(ot.count/4),Dt=vt%M.width,Mt=Math.floor(vt/M.width),xt=Et,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,Dt,Mt,xt,gt,Y,_t,M.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function We(E,M,Y){let _t=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(_t=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(_t=i.TEXTURE_3D);let dt=Xe(E,M),Pt=M.source;e.bindTexture(_t,E.__webglTexture,i.TEXTURE0+Y);let Lt=n.get(Pt);if(Pt.version!==Lt.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let gt=Ce.getPrimaries(Ce.workingColorSpace),le=M.colorSpace===Ii?null:Ce.getPrimaries(M.colorSpace),Zt=M.colorSpace===Ii||gt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let lt=R(M.image,!1,s.maxTextureSize);lt=he(M,lt);let Rt=r.convert(M.format,M.colorSpace),Ft=r.convert(M.type),F=A(M.internalFormat,Rt,Ft,M.normalized,M.colorSpace,M.isVideoTexture);Le(_t,M);let ot,vt=M.mipmaps,Et=M.isVideoTexture!==!0,Dt=Lt.__version===void 0||dt===!0,Mt=Pt.dataReady,xt=T(M,lt);if(M.isDepthTexture)F=m(M.format===mi,M.type),Dt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,F,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,F,lt.width,lt.height,0,Rt,Ft,null));else if(M.isDataTexture)if(vt.length>0){Et&&Dt&&e.texStorage2D(i.TEXTURE_2D,xt,F,vt[0].width,vt[0].height);for(let gt=0,le=vt.length;gt<le;gt++)ot=vt[gt],Et?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ot.width,ot.height,Rt,Ft,ot.data):e.texImage2D(i.TEXTURE_2D,gt,F,ot.width,ot.height,0,Rt,Ft,ot.data);M.generateMipmaps=!1}else Et?(Dt&&e.texStorage2D(i.TEXTURE_2D,xt,F,lt.width,lt.height),Mt&&nn(M,lt,Rt,Ft)):e.texImage2D(i.TEXTURE_2D,0,F,lt.width,lt.height,0,Rt,Ft,lt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Et&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,F,vt[0].width,vt[0].height,lt.depth);for(let gt=0,le=vt.length;gt<le;gt++)if(ot=vt[gt],M.format!==ti)if(Rt!==null)if(Et){if(Mt)if(M.layerUpdates.size>0){let Zt=ec(ot.width,ot.height,M.format,M.type);for(let At of M.layerUpdates){let de=ot.data.subarray(At*Zt/ot.data.BYTES_PER_ELEMENT,(At+1)*Zt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,At,ot.width,ot.height,1,Rt,de)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ot.width,ot.height,lt.depth,Rt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,F,ot.width,ot.height,lt.depth,0,ot.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,ot.width,ot.height,lt.depth,Rt,Ft,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,F,ot.width,ot.height,lt.depth,0,Rt,Ft,ot.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Et&&Dt&&e.texStorage2D(i.TEXTURE_2D,xt,F,vt[0].width,vt[0].height);for(let gt=0,le=vt.length;gt<le;gt++)ot=vt[gt],M.format!==ti?Rt!==null?Et?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,ot.width,ot.height,Rt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,F,ot.width,ot.height,0,ot.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,ot.width,ot.height,Rt,Ft,ot.data):e.texImage2D(i.TEXTURE_2D,gt,F,ot.width,ot.height,0,Rt,Ft,ot.data)}else if(M.isDataArrayTexture)if(Et){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,xt,F,lt.width,lt.height,lt.depth),Mt)if(M.layerUpdates.size>0){let gt=ec(lt.width,lt.height,M.format,M.type);for(let le of M.layerUpdates){let Zt=lt.data.subarray(le*gt/lt.data.BYTES_PER_ELEMENT,(le+1)*gt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,lt.width,lt.height,1,Rt,Ft,Zt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Rt,Ft,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,lt.width,lt.height,lt.depth,0,Rt,Ft,lt.data);else if(M.isData3DTexture)Et?(Dt&&e.texStorage3D(i.TEXTURE_3D,xt,F,lt.width,lt.height,lt.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Rt,Ft,lt.data)):e.texImage3D(i.TEXTURE_3D,0,F,lt.width,lt.height,lt.depth,0,Rt,Ft,lt.data);else if(M.isFramebufferTexture){if(Dt)if(Et)e.texStorage2D(i.TEXTURE_2D,xt,F,lt.width,lt.height);else{let gt=lt.width,le=lt.height;for(let Zt=0;Zt<xt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,F,gt,le,0,Rt,Ft,null),gt>>=1,le>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==gt){gt.appendChild(lt),d.add(M),gt.onpaint=de=>{let Ge=de.changedElements;for(let un of d)Ge.includes(un.image)&&(un.needsUpdate=!0)},gt.requestPaint();return}let le;try{le=gt.getElementImageDefaultSize(lt)}catch(de){if(de.name!=="InvalidStateError")throw de;gt.requestPaint();return}let Zt=Math.ceil(le.width),At=Math.ceil(le.height);if(Zt===0||At===0)return;(Dt||E.__width!==Zt||E.__height!==At)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Zt,At,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Zt,E.__height=At),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:Zt,height:At}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Et&&Dt){let gt=oe(vt[0]);e.texStorage2D(i.TEXTURE_2D,xt,F,gt.width,gt.height)}for(let gt=0,le=vt.length;gt<le;gt++)ot=vt[gt],Et?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Rt,Ft,ot):e.texImage2D(i.TEXTURE_2D,gt,F,Rt,Ft,ot);M.generateMipmaps=!1}else if(Et){if(Dt){let gt=oe(lt);e.texStorage2D(i.TEXTURE_2D,xt,F,gt.width,gt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Ft,lt)}else e.texImage2D(i.TEXTURE_2D,0,F,Rt,Ft,lt);U(M)&&M.mipmapsAutoUpdate===!0&&I(_t),Lt.__version=Pt.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function _n(E,M,Y){if(M.image.length!==6)return;let _t=Xe(E,M),dt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+Y);let Pt=n.get(dt);if(dt.version!==Pt.__version||_t===!0){e.activeTexture(i.TEXTURE0+Y);let Lt=Ce.getPrimaries(Ce.workingColorSpace),ct=M.colorSpace===Ii?null:Ce.getPrimaries(M.colorSpace),lt=M.colorSpace===Ii||Lt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Rt=M.isCompressedTexture||M.image[0].isCompressedTexture,Ft=M.image[0]&&M.image[0].isDataTexture,F=[];for(let At=0;At<6;At++)!Rt&&!Ft?F[At]=R(M.image[At],!0,s.maxCubemapSize):F[At]=Ft?M.image[At].image:M.image[At],F[At]=he(M,F[At]);let ot=F[0],vt=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),Dt=A(M.internalFormat,vt,Et,M.normalized,M.colorSpace),Mt=M.isVideoTexture!==!0,xt=Pt.__version===void 0||_t===!0,gt=dt.dataReady,le=T(M,ot);Le(i.TEXTURE_CUBE_MAP,M);let Zt;if(M.isDepthTexture){if(Dt=m(M.format===mi,M.type),xt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,ot.width,ot.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Dt,ot.width,ot.height,0,vt,Et,null)}else if(Rt){Mt&&xt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Dt,ot.width,ot.height);for(let At=0;At<6;At++){Zt=F[At].mipmaps;for(let de=0;de<Zt.length;de++){let Ge=Zt[de];M.format!==ti?vt!==null?Mt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,0,0,Ge.width,Ge.height,vt,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,Dt,Ge.width,Ge.height,0,Ge.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,0,0,Ge.width,Ge.height,vt,Et,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de,Dt,Ge.width,Ge.height,0,vt,Et,Ge.data)}}}else{if(Zt=M.mipmaps,Mt&&xt){Zt.length>0&&le++;let At=oe(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Dt,At.width,At.height)}for(let At=0;At<6;At++)if(Ft){Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,F[At].width,F[At].height,vt,Et,F[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Dt,F[At].width,F[At].height,0,vt,Et,F[At].data);for(let de=0;de<Zt.length;de++){let un=Zt[de].image[At].image;Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,0,0,un.width,un.height,vt,Et,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,Dt,un.width,un.height,0,vt,Et,un.data)}}else{Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,vt,Et,F[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Dt,vt,Et,F[At]);for(let de=0;de<Zt.length;de++){let Ge=Zt[de];Mt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,0,0,vt,Et,Ge.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,de+1,Dt,vt,Et,Ge.image[At])}}}U(M)&&M.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Pt.__version=dt.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function De(E,M,Y,_t,dt,Pt){let Lt=r.convert(Y.format,Y.colorSpace),ct=r.convert(Y.type),lt=A(Y.internalFormat,Lt,ct,Y.normalized,Y.colorSpace),Rt=n.get(M),Ft=n.get(Y);if(Ft.__renderTarget=M,!Rt.__hasExternalTextures){let F=Math.max(1,M.width>>Pt),ot=Math.max(1,M.height>>Pt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Pt,lt,F,ot,M.depth,0,Lt,ct,null):e.texImage2D(dt,Pt,lt,F,ot,0,Lt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,dt,Ft.__webglTexture,0,Ye(M)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_t,dt,Ft.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Rn(E,M,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){let _t=M.depthTexture,dt=_t&&_t.isDepthTexture?_t.type:null,Pt=m(M.stencilBuffer,dt),Lt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ut(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(M),Pt,M.width,M.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(M),Pt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,E)}else{let _t=M.textures;for(let dt=0;dt<_t.length;dt++){let Pt=_t[dt],Lt=r.convert(Pt.format,Pt.colorSpace),ct=r.convert(Pt.type),lt=A(Pt.internalFormat,Lt,ct,Pt.normalized,Pt.colorSpace);Ut(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye(M),lt,M.width,M.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye(M),lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(E,M,Y){let _t=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(M.depthTexture);dt.__renderTarget=M;let Pt=_t?M.depthTexture.image[0]:M.depthTexture.image;(!dt.__webglTexture||Pt.width!==M.width||Pt.height!==M.height)&&(Pt.width=M.width,Pt.height=M.height,M.depthTexture.needsUpdate=!0),_t?Nt(M.depthTexture,0):Vt(M.depthTexture,0);let Lt=dt.__webglTexture,ct=Ye(M),lt=_t?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Rt=M.depthTexture.format===mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ui)Ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,lt,Lt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,lt,Lt,0);else if(M.depthTexture.format===mi)Ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,lt,Lt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,lt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(E){let M=n.get(E),Y=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){let _t=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),_t){let dt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,_t.removeEventListener("dispose",dt)};_t.addEventListener("dispose",dt),M.__depthDisposeCallback=dt}M.__boundDepthTexture=_t}if(E.depthTexture&&!M.__autoAllocateDepthBuffer)if(Y)for(let _t=0;_t<6;_t++)qe(M.__webglFramebuffer[_t],E,_t);else E.texture.mipmaps.length>0?qe(M.__webglFramebuffer[0],E,0):qe(M.__webglFramebuffer,E,0);else if(Y){M.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[_t]),M.__webglDepthbuffer[_t]===void 0)M.__webglDepthbuffer[_t]=i.createRenderbuffer(),Rn(M.__webglDepthbuffer[_t],E,!1);else{let dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=M.__webglDepthbuffer[_t];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Pt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Rn(M.__webglDepthbuffer,E,!1);else{let dt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function je(E,M,Y){let _t=n.get(E);M!==void 0&&De(_t.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ke(E)}function sn(E){let M=E.texture,Y=n.get(E),_t=n.get(M);E.addEventListener("dispose",W),k(E);let dt=E.textures,Pt=E.isWebGLCubeRenderTarget===!0,Lt=dt.length>1;if(Lt||(_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture()),_t.__version=M.version,a.memory.textures++),Pt){Y.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(M.mipmaps.length>0){Y.__webglFramebuffer[ct]=[];for(let lt=0;lt<M.mipmaps.length;lt++)Y.__webglFramebuffer[ct][lt]=i.createFramebuffer()}else Y.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ct=0;ct<M.mipmaps.length;ct++)Y.__webglFramebuffer[ct]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let ct=0,lt=dt.length;ct<lt;ct++){let Rt=n.get(dt[ct]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Ut(E)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ct=0;ct<dt.length;ct++){let lt=dt[ct];Y.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ct]);let Rt=r.convert(lt.format,lt.colorSpace),Ft=r.convert(lt.type),F=A(lt.internalFormat,Rt,Ft,lt.normalized,lt.colorSpace,E.isXRRenderTarget===!0),ot=Ye(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,F,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Rn(Y.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,_t.__webglTexture),Le(i.TEXTURE_CUBE_MAP,M);for(let ct=0;ct<6;ct++)if(M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)De(Y.__webglFramebuffer[ct][lt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,lt);else De(Y.__webglFramebuffer[ct],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);U(M)?I(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let ct=0,lt=dt.length;ct<lt;ct++){let Rt=dt[ct],Ft=n.get(Rt),F=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Ft.__webglTexture),Le(F,Rt),De(Y.__webglFramebuffer,E,Rt,i.COLOR_ATTACHMENT0+ct,F,0),U(Rt)&&I(F)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,_t.__webglTexture),Le(ct,M),M.mipmaps.length>0)for(let lt=0;lt<M.mipmaps.length;lt++)De(Y.__webglFramebuffer[lt],E,M,i.COLOR_ATTACHMENT0,ct,lt);else De(Y.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,ct,0);U(M)?I(ct):M.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Ke(E)}function G(E){let M=E.textures;for(let Y=0,_t=M.length;Y<_t;Y++){let dt=M[Y];if(U(dt)&&dt.mipmapsAutoUpdate===!0){let Pt=P(E),Lt=n.get(dt).__webglTexture;e.bindTexture(Pt,Lt),I(Pt),e.unbindTexture()}}}let rn=[];function ye(E){if(E.samples>0){if(Ut(E)===!1){let M=E.textures,Y=E.width,_t=E.height,dt=i.COLOR_BUFFER_BIT,Pt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(E),ct=M.length>1;if(ct)for(let Rt=0;Rt<M.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Rt=0;Rt<M.length;Rt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let Ft=n.get(M[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,Y,_t,0,0,Y,_t,dt,i.NEAREST),l===!0&&(rn.length=0,rn.push(i.COLOR_ATTACHMENT0+Rt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&rn.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Rt=0;Rt<M.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Rt]);let Ft=n.get(M[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Ye(E){return Math.min(s.maxSamples,E.samples)}function Ut(E){let M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function tn(E){let M=a.render.frame;p.get(E)!==M&&(p.set(E,M),E.update())}function he(E,M){let Y=E.colorSpace,_t=E.format,dt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||Y!==js&&Y!==Ii&&(Ce.getTransfer(Y)===Ve?(_t!==ti||dt!==Ln)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",Y)),M}function oe(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ve,this.resetTextureUnits=mt,this.getTextureUnits=Wt,this.setTextureUnits=Yt,this.setTexture2D=Vt,this.setTexture2DArray=Qt,this.setTexture3D=Jt,this.setTextureCube=Nt,this.rebindTextures=je,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Ut,this.dispose=nt}function Y0(i,t){function e(n,s=Ii){let r,a=Ce.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zl)return i.BYTE;if(n===kl)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Za)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===jn)return i.HALF_FLOAT;if(n===Hl)return i.ALPHA;if(n===Wl)return i.RGB;if(n===ti)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===Xl)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===wr||n===Tr||n===Ar||n===Er)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===eo||n===no||n===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===so||n===ro||n===ao||n===oo||n===lo||n===Rr||n===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===so||n===ro)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ao)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oo)return r.COMPRESSED_R11_EAC;if(n===lo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Ao||n===Eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Co||n===Cr||n===Io)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J0=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new di({vertexShader:Z0,fragmentShader:J0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wn(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,p=null,d=null,g=null,v=null,y=null,w=typeof XRWebGLBinding<"u",_=new uc,f={},R=e.getContextAttributes(),U=null,I=null,P=[],A=[],m=new Te,T=null,k=null,D=new yn;D.viewport=new Ze;let H=new yn;H.viewport=new Ze;let W=[D,H],z=new Xa,Z=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Vt=P[ut];return Vt===void 0&&(Vt=new Us,P[ut]=Vt),Vt.getTargetRaySpace()},this.getControllerGrip=function(ut){let Vt=P[ut];return Vt===void 0&&(Vt=new Us,P[ut]=Vt),Vt.getGripSpace()},this.getHand=function(ut){let Vt=P[ut];return Vt===void 0&&(Vt=new Us,P[ut]=Vt),Vt.getHandSpace()};function ht(ut){let Vt=A.indexOf(ut.inputSource);if(Vt===-1)return;let Qt=P[Vt];Qt!==void 0&&(Qt.update(ut.inputSource,ut.frame,c||a),Qt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function Q(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",pt);for(let ut=0;ut<P.length;ut++){let Vt=A[ut];Vt!==null&&(A[ut]=null,P[ut].disconnect(Vt))}Z=null,nt=null,_.reset();for(let ut in f)delete f[ut];if(t.setRenderTarget(U),v=null,g=null,d=null,s=null,I=null,ve.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(m.width,m.height,!1),k!==null){let ut=k.camera;ut.fov=k.fov,ut.zoom=k.zoom,ut.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return g!==null?g:v},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(U=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",pt),R.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(m),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Qt=null,Jt=null,Nt=null;R.depth&&(Nt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Qt=R.stencil?mi:ui,Jt=R.stencil?os:Qn);let _e={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};d=this.getBinding(),g=d.createProjectionLayer(_e),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),I=new Fn(g.textureWidth,g.textureHeight,{format:ti,type:Ln,depthTexture:new Ei(g.textureWidth,g.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,Qt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Qt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,e,Qt),s.updateRenderState({baseLayer:v}),t.setPixelRatio(1),t.setSize(v.framebufferWidth,v.framebufferHeight,!1),I=new Fn(v.framebufferWidth,v.framebufferHeight,{format:ti,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function pt(ut){for(let Vt=0;Vt<ut.removed.length;Vt++){let Qt=ut.removed[Vt],Jt=A.indexOf(Qt);Jt>=0&&(A[Jt]=null,P[Jt].disconnect(Qt))}for(let Vt=0;Vt<ut.added.length;Vt++){let Qt=ut.added[Vt],Jt=A.indexOf(Qt);if(Jt===-1){for(let _e=0;_e<P.length;_e++)if(_e>=A.length){A.push(Qt),Jt=_e;break}else if(A[_e]===null){A[_e]=Qt,Jt=_e;break}if(Jt===-1)break}let Nt=P[Jt];Nt&&Nt.connect(Qt)}}function rt(ut,Vt){Vt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Vt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let Vt=ut.near,Qt=ut.far;_.texture!==null&&(_.depthNear>0&&(Vt=_.depthNear),_.depthFar>0&&(Qt=_.depthFar)),z.near=H.near=D.near=Vt,z.far=H.far=D.far=Qt,(Z!==z.near||nt!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),Z=z.near,nt=z.far),z.layers.mask=ut.layers.mask|6,D.layers.mask=z.layers.mask&-5,H.layers.mask=z.layers.mask&-3;let Jt=ut.parent,Nt=z.cameras;rt(z,Jt);for(let _e=0;_e<Nt.length;_e++)rt(Nt[_e],Jt);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),k===null&&ut.isPerspectiveCamera&&(k={camera:ut,fov:ut.fov,zoom:ut.zoom}),mt(ut,z,Jt)};function mt(ut,Vt,Qt){Qt===null?ut.matrix.copy(Vt.matrixWorld):(ut.matrix.copy(Qt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Vt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Vt.projectionMatrix),ut.projectionMatrixInverse.copy(Vt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=wa*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(g===null&&v===null))return l},this.setFoveation=function(ut){l=ut,g!==null&&(g.fixedFoveation=ut),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=ut)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(ut){return f[ut]};let Wt=null;function Yt(ut,Vt){if(p=Vt.getViewerPose(c||a),y=Vt,p!==null){let Qt=p.views;v!==null&&(t.setRenderTargetFramebuffer(I,v.framebuffer),t.setRenderTarget(I));let Jt=!1;Qt.length!==z.cameras.length&&(z.cameras.length=0,Jt=!0);for(let ne=0;ne<Qt.length;ne++){let Le=Qt[ne],Xe=null;if(v!==null)Xe=v.getViewport(Le);else{let nn=d.getViewSubImage(g,Le);Xe=nn.viewport,ne===0&&(t.setRenderTargetTextures(I,nn.colorTexture,nn.depthStencilTexture),t.setRenderTarget(I))}let Ae=W[ne];Ae===void 0&&(Ae=new yn,Ae.layers.enable(ne),Ae.viewport=new Ze,W[ne]=Ae),Ae.matrix.fromArray(Le.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Le.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ne===0&&(z.matrix.copy(Ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Jt===!0&&z.cameras.push(Ae)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){d=n.getBinding();let ne=d.getDepthInformation(Qt[0]);ne&&ne.isValid&&ne.texture&&_.init(ne,s.renderState)}if(Nt&&Nt.includes("camera-access")&&w){t.state.unbindTexture(),d=n.getBinding();for(let ne=0;ne<Qt.length;ne++){let Le=Qt[ne].camera;if(Le){let Xe=f[Le];Xe||(Xe=new cr,f[Le]=Xe);let Ae=d.getCameraImage(Le);Xe.sourceTexture=Ae}}}}for(let Qt=0;Qt<P.length;Qt++){let Jt=A[Qt],Nt=P[Qt];Jt!==null&&Nt!==void 0&&Nt.update(Jt,Vt,c||a)}Wt&&Wt(ut,Vt),Vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Vt}),y=null}let ve=new tu;ve.setAnimationLoop(Yt),this.setAnimationLoop=function(ut){Wt=ut},this.dispose=function(){}}},$0=new $e,hu=new ge;hu.set(-1,0,0,0,1,0,0,0,1);function K0(i,t){function e(_,f){_.matrixAutoUpdate===!0&&_.updateMatrix(),f.value.copy(_.matrix)}function n(_,f){f.color.getRGB(_.fogColor.value,Ql(i)),f.isFog?(_.fogNear.value=f.near,_.fogFar.value=f.far):f.isFogExp2&&(_.fogDensity.value=f.density)}function s(_,f,R,U,I){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(_,f):f.isMeshLambertMaterial?(r(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(_,f),d(_,f)):f.isMeshPhongMaterial?(r(_,f),p(_,f),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(_,f),g(_,f),f.isMeshPhysicalMaterial&&v(_,f,I)):f.isMeshMatcapMaterial?(r(_,f),y(_,f)):f.isMeshDepthMaterial?r(_,f):f.isMeshDistanceMaterial?(r(_,f),w(_,f)):f.isMeshNormalMaterial?r(_,f):f.isLineBasicMaterial?(a(_,f),f.isLineDashedMaterial&&o(_,f)):f.isPointsMaterial?l(_,f,R,U):f.isSpriteMaterial?c(_,f):f.isShadowMaterial?(_.color.value.copy(f.color),_.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(_,f){_.opacity.value=f.opacity,f.color&&_.diffuse.value.copy(f.color),f.emissive&&_.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.bumpMap&&(_.bumpMap.value=f.bumpMap,e(f.bumpMap,_.bumpMapTransform),_.bumpScale.value=f.bumpScale,f.side===Tn&&(_.bumpScale.value*=-1)),f.normalMap&&(_.normalMap.value=f.normalMap,e(f.normalMap,_.normalMapTransform),_.normalScale.value.copy(f.normalScale),f.side===Tn&&_.normalScale.value.negate()),f.displacementMap&&(_.displacementMap.value=f.displacementMap,e(f.displacementMap,_.displacementMapTransform),_.displacementScale.value=f.displacementScale,_.displacementBias.value=f.displacementBias),f.emissiveMap&&(_.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,_.emissiveMapTransform)),f.specularMap&&(_.specularMap.value=f.specularMap,e(f.specularMap,_.specularMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest);let R=t.get(f),U=R.envMap,I=R.envMapRotation;U&&(_.envMap.value=U,_.envMapRotation.value.setFromMatrix4($0.makeRotationFromEuler(I)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(hu),_.reflectivity.value=f.reflectivity,_.ior.value=f.ior,_.refractionRatio.value=f.refractionRatio),f.lightMap&&(_.lightMap.value=f.lightMap,_.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,_.lightMapTransform)),f.aoMap&&(_.aoMap.value=f.aoMap,_.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,_.aoMapTransform))}function a(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform))}function o(_,f){_.dashSize.value=f.dashSize,_.totalSize.value=f.dashSize+f.gapSize,_.scale.value=f.scale}function l(_,f,R,U){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.size.value=f.size*R,_.scale.value=U*.5,f.map&&(_.map.value=f.map,e(f.map,_.uvTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function c(_,f){_.diffuse.value.copy(f.color),_.opacity.value=f.opacity,_.rotation.value=f.rotation,f.map&&(_.map.value=f.map,e(f.map,_.mapTransform)),f.alphaMap&&(_.alphaMap.value=f.alphaMap,e(f.alphaMap,_.alphaMapTransform)),f.alphaTest>0&&(_.alphaTest.value=f.alphaTest)}function p(_,f){_.specular.value.copy(f.specular),_.shininess.value=Math.max(f.shininess,1e-4)}function d(_,f){f.gradientMap&&(_.gradientMap.value=f.gradientMap)}function g(_,f){_.metalness.value=f.metalness,f.metalnessMap&&(_.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,_.metalnessMapTransform)),_.roughness.value=f.roughness,f.roughnessMap&&(_.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,_.roughnessMapTransform)),f.envMap&&(_.envMapIntensity.value=f.envMapIntensity)}function v(_,f,R){_.ior.value=f.ior,f.diffuseRoughness>0&&(_.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),f.sheen>0&&(_.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),_.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(_.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,_.sheenColorMapTransform)),f.sheenRoughnessMap&&(_.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,_.sheenRoughnessMapTransform))),f.clearcoat>0&&(_.clearcoat.value=f.clearcoat,_.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(_.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,_.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(_.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Tn&&_.clearcoatNormalScale.value.negate())),f.dispersion>0&&(_.dispersion.value=f.dispersion),f.retroreflectivity>0&&(_.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(_.iridescence.value=f.iridescence,_.iridescenceIOR.value=f.iridescenceIOR,_.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(_.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,_.iridescenceMapTransform)),f.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),f.transmission>0&&(_.transmission.value=f.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),f.transmissionMap&&(_.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,_.transmissionMapTransform)),_.thickness.value=f.thickness,f.thicknessMap&&(_.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=f.attenuationDistance,_.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(_.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(_.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=f.specularIntensity,_.specularColor.value.copy(f.specularColor),f.specularColorMap&&(_.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,_.specularColorMapTransform)),f.specularIntensityMap&&(_.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,_.specularIntensityMapTransform))}function y(_,f){f.matcap&&(_.matcap.value=f.matcap)}function w(_,f){let R=t.get(f).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q0(i,t,e,n){let s={},r={};function a(R,U){let I=U.program;n.uniformBlockBinding(R,I,s[R.id])}function o(R,U){let I=s[R.id];I===void 0&&(y(R),I=l(R),s[R.id]=I,R.addEventListener("dispose",_));let P=U.program;n.updateUBOMapping(R,P);let A=t.render.frame;r[R.id]!==A&&(c(R),r[R.id]=A)}function l(R){let U=i.createBuffer(),I=R.__size,P=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,U),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),U}function c(R){let U=s[R.id],I=R.uniforms,P=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let A=0,m=I.length;A<m;A++){let T=I[A];if(Array.isArray(T))for(let k=0,D=T.length;k<D;k++)p(T[k],A,k,P);else p(T,A,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(R,U,I,P){if(g(R,U,I,P)===!0){let A=R.__offset,m=R.value;if(Array.isArray(m)){let T=0;for(let k=0;k<m.length;k++){let D=m[k],H=w(D,!0);d(D,R.__data,T),T+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,R.__data)}}function d(R,U,I){typeof R=="number"||typeof R=="boolean"?U[I]=R:R.isMatrix3?(U[I]=R.elements[0],U[I+1]=R.elements[1],U[I+2]=R.elements[2],U[I+3]=0,U[I+4]=R.elements[3],U[I+5]=R.elements[4],U[I+6]=R.elements[5],U[I+7]=0,U[I+8]=R.elements[6],U[I+9]=R.elements[7],U[I+10]=R.elements[8],U[I+11]=0):ArrayBuffer.isView(R)?U.set(R.subarray(0,U.length-I),I):R.toArray(U,I)}function g(R,U,I,P){let A=R.value,m=U+"_"+I;if(Array.isArray(A)){P[m]===void 0&&(P[m]=[]);let T=P[m],k=!1;for(let D=0;D<A.length;D++)v(A[D],T,D)===!0&&(k=!0);return k}return v(A,P,m)}function v(R,U,I){if(U[I]===void 0)return typeof R=="number"||typeof R=="boolean"?U[I]=R:ArrayBuffer.isView(R)?U[I]=R.slice():U[I]=R.clone(),!0;{let P=U[I];if(typeof R=="number"||typeof R=="boolean"){if(P!==R)return U[I]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(P.equals(R)===!1)return P.copy(R),!0}}return!1}function y(R){let U=R.uniforms,I=0,P=16;for(let m=0,T=U.length;m<T;m++){let k=Array.isArray(U[m])?U[m]:[U[m]];for(let D=0,H=k.length;D<H;D++){let W=k[D],z=Array.isArray(W.value)?W.value:[W.value],Z=Array.isArray(U[m])||Array.isArray(W.value),nt=I;for(let Q=0,pt=z.length;Q<pt;Q++){let rt=z[Q],mt=w(rt,Z),Wt=I%P,Yt=Wt%mt.boundary,ve=Wt+Yt;I+=Yt,ve!==0&&P-ve<mt.storage&&(I+=P-ve),Q===0&&(nt=I),I+=mt.storage}let ht=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ht((I-nt)/Float32Array.BYTES_PER_ELEMENT),W.__offset=nt}}let A=I%P;return A>0&&(I+=P-A),R.__size=I,R.__cache={},this}function w(R,U){let I={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(I.boundary=4,I.storage=4):R.isVector2?(I.boundary=8,I.storage=8):R.isVector3||R.isColor?(I.boundary=16,I.storage=12):R.isVector4?(I.boundary=16,I.storage=16):R.isMatrix3?(I.boundary=16,I.storage=48):R.isMatrix4?(I.boundary=16,I.storage=64):R.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(I.boundary=16,I.storage=R.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",R),U===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function _(R){let U=R.target;U.removeEventListener("dispose",_),i.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function f(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:o,dispose:f}}var j0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function tg(){return gi===null&&(gi=new Ca(j0,16,16,Yi,jn),gi.name="DFG_LUT",gi.minFilter=Sn,gi.magFilter=Sn,gi.wrapS=li,gi.wrapT=li,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var zo=class{constructor(t={}){let{canvas:e=Th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:g=!1,outputBufferType:v=Ln}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let w=v,_=new Set([ja,Qa,Ka]),f=new Set([Ln,Qn,Vs,os,Ja,$a]),R=new Uint32Array(4),U=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,A=null,m=[],T=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,H=!1,W=null,z=null,Z=null,nt=null;this._outputColorSpace=vn;let ht=0,Q=0,pt=null,rt=-1,mt=null,Wt=new Ze,Yt=new Ze,ve=null,ut=new Ee(0),Vt=0,Qt=e.width,Jt=e.height,Nt=1,_e=null,Re=null,ne=new Ze(0,0,Qt,Jt),Le=new Ze(0,0,Qt,Jt),Xe=!1,Ae=new ki,nn=new Ia,We=!1,_n=!1,De=new $e,Rn=new j,qe=new Ze,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function sn(){return pt===null?Nt:1}let G=n;function rn(S,O){return e.getContext(S,O)}let ye,Ye,Ut,tn,he,oe,E,M,Y,_t,dt,Pt,Lt,ct,lt,Rt,Ft,F,ot,vt,Et,Dt,Mt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",At,!1),G===null){let O="webgl2";if(G=rn(O,S),G===null)throw rn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(S){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),fe("WebGLRenderer: "+S.message),S}function xt(){ye=new um(G),ye.init(),Et=new Y0(G,ye),Ye=new tm(G,ye,t,Et),Ut=new X0(G,ye),Ye.reversedDepthBuffer&&g&&Ut.buffers.depth.setReversed(!0),z=G.createFramebuffer(),Z=G.createFramebuffer(),nt=G.createFramebuffer(),tn=new pm(G),he=new P0,oe=new q0(G,ye,Ut,he,Ye,Et,tn),E=new hm(D),M=new df(G),Dt=new Qp(G,M),Y=new fm(G,M,tn,Dt),_t=new gm(G,Y,M,Dt,tn),F=new mm(G,Ye,oe),lt=new em(he),dt=new I0(D,E,ye,Ye,Dt,lt),Pt=new K0(D,he),Lt=new D0,ct=new z0(ye),Ft=new Kp(D,E,Ut,_t,y,l),Rt=new W0(D,_t,Ye),Mt=new Q0(G,tn,Ye,Ut),ot=new jp(G,ye,tn),vt=new dm(G,ye,tn),tn.programs=dt.programs,D.capabilities=Ye,D.extensions=ye,D.properties=he,D.renderLists=Lt,D.shadowMap=Rt,D.state=Ut,D.info=tn}w!==Ln&&(k=new xm(w,e.width,e.height,o,s,r));let gt=new fc(D,G);this.xr=gt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=ye.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ye.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(S){S===void 0||S===Nt||(Nt=S,this.setSize(Qt,Jt,!1))},this.getSize=function(S){return S.set(Qt,Jt)},this.setSize=function(S,O,et=!0){if(gt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}Qt=S,Jt=O,e.width=Math.floor(S*Nt),e.height=Math.floor(O*Nt),et===!0&&(e.style.width=S+"px",e.style.height=O+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Qt*Nt,Jt*Nt).floor()},this.setDrawingBufferSize=function(S,O,et){Qt=S,Jt=O,Nt=et,e.width=Math.floor(S*et),e.height=Math.floor(O*et),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(w===Ln){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Wt)},this.getViewport=function(S){return S.copy(ne)},this.setViewport=function(S,O,et,q){S.isVector4?ne.set(S.x,S.y,S.z,S.w):ne.set(S,O,et,q),Ut.viewport(Wt.copy(ne).multiplyScalar(sn()).round())},this.getScissor=function(S){return S.copy(Le)},this.setScissor=function(S,O,et,q){S.isVector4?Le.set(S.x,S.y,S.z,S.w):Le.set(S,O,et,q),Ut.scissor(Yt.copy(Le).multiplyScalar(sn()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(S){Ut.setScissorTest(Xe=S)},this.setOpaqueSort=function(S){_e=S},this.setTransparentSort=function(S){Re=S},this.getClearColor=function(S){return S.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,et=!0){let q=0;if(S){let J=!1;if(pt!==null){let Ot=pt.texture.format;J=_.has(Ot)}if(J){let Ot=pt.texture.type,$t=f.has(Ot),Bt=Ft.getClearColor(),zt=Ft.getClearAlpha(),ie=Bt.r,ue=Bt.g,we=Bt.b;$t?(R[0]=ie,R[1]=ue,R[2]=we,R[3]=zt,G.clearBufferuiv(G.COLOR,0,R)):(U[0]=ie,U[1]=ue,U[2]=we,U[3]=zt,G.clearBufferiv(G.COLOR,0,U))}else q|=G.COLOR_BUFFER_BIT}O&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),W=S},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),k!==null&&k.dispose(),Ft.dispose(),Lt.dispose(),ct.dispose(),oe.dispose(),he.dispose(),E.dispose(),_t.dispose(),Y.dispose(),Dt.dispose(),Mt.dispose(),dt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Xs),gt.removeEventListener("sessionend",qs),ei.stop()};function le(S){S.preventDefault(),$l("WebGLRenderer: Context Lost."),H=!0}function Zt(){$l("WebGLRenderer: Context Restored."),H=!1;let S=tn.autoReset,O=Rt.enabled,et=Rt.autoUpdate,q=Rt.needsUpdate,J=Rt.type;xt(),tn.autoReset=S,Rt.enabled=O,Rt.autoUpdate=et,Rt.needsUpdate=q,Rt.type=J}function At(S){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function de(S){let O=S.target;O.removeEventListener("dispose",de),Ge(O)}function Ge(S){un(S),he.remove(S)}function un(S){let O=he.get(S).programs;O!==void 0&&(O.forEach(function(et){dt.releaseProgram(et)}),(S.isShaderMaterial||S.isNodeMaterial)&&dt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,et,q,J,Ot){O===null&&(O=Ke);let $t=J.isMesh&&J.matrixWorld.determinantAffine()<0,Bt=Xo(S,O,et,q,J);Ut.setMaterial(q,$t);let zt=et.index,ie=1;if(q.wireframe===!0){if(zt=Y.getWireframeAttribute(et),zt===void 0)return;ie=2}let ue=et.drawRange,we=et.attributes.position,Kt=ue.start*ie,Me=(ue.start+ue.count)*ie;Ot!==null&&(Kt=Math.max(Kt,Ot.start*ie),Me=Math.min(Me,(Ot.start+Ot.count)*ie)),zt!==null?(Kt=Math.max(Kt,0),Me=Math.min(Me,zt.count)):we!=null&&(Kt=Math.max(Kt,0),Me=Math.min(Me,we.count));let h=Me-Kt;if(h<0||h===1/0)return;Dt.setup(J,q,Bt,et,zt);let u,x=ot;if(zt!==null&&(u=M.get(zt),x=vt,x.setIndex(u)),J.isMesh)q.wireframe===!0?(Ut.setLineWidth(q.wireframeLinewidth*sn()),x.setMode(G.LINES)):x.setMode(G.TRIANGLES);else if(J.isLine){let C=q.linewidth;C===void 0&&(C=1),Ut.setLineWidth(C*sn()),J.isLineSegments?x.setMode(G.LINES):J.isLineLoop?x.setMode(G.LINE_LOOP):x.setMode(G.LINE_STRIP)}else J.isPoints?x.setMode(G.POINTS):J.isSprite&&x.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))x.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let C=J._multiDrawStarts,b=J._multiDrawCounts,N=J._multiDrawCount,L=zt?M.get(zt).bytesPerElement:1,V=he.get(q).currentProgram.getUniforms();for(let $=0;$<N;$++)V.setValue(G,"_gl_DrawID",$),x.render(C[$]/L,b[$])}else if(J.isInstancedMesh)x.renderInstances(Kt,h,J.count);else if(et.isInstancedBufferGeometry){let C=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,b=Math.min(et.instanceCount,C);x.renderInstances(Kt,h,b)}else x.render(Kt,h)};function cs(S,O,et,q){W!==null&&S.isNodeMaterial&&W.setObject(q,S),We===!0&&lt.setState(S,et,!1),S.transparent===!0&&S.side===Hn&&S.forceSinglePass===!1?(S.side=Tn,S.needsUpdate=!0,ni(S,O,q),S.side=Xi,S.needsUpdate=!0,ni(S,O,q),S.side=Hn):ni(S,O,q)}this.compile=function(S,O,et=null){et===null&&(et=S),W!==null&&W.renderStart(S,O,et),A=ct.get(et),A.init(O),T.push(A),et.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),S!==et&&S.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),A.setupLights(),W!==null&&W.updateLights(A.state.lightsArray),_n=this.localClippingEnabled,We=lt.init(this.clippingPlanes,_n),We===!0&&lt.setGlobalState(this.clippingPlanes,O),W!==null&&Rt.render(A.state.shadowsArray,et,O);let q=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ot=J.material;if(Ot)if(Array.isArray(Ot))for(let $t=0;$t<Ot.length;$t++){let Bt=Ot[$t];cs(Bt,et,O,J),q.add(Bt)}else cs(Ot,et,O,J),q.add(Ot)}),A=T.pop(),W!==null&&W.renderEnd(),q},this.compileAsync=function(S,O,et=null){let q=this.compile(S,O,et);return new Promise(J=>{function Ot(){if(q.forEach(function($t){let zt=he.get($t).currentProgram;(zt===void 0||zt.isReady())&&q.delete($t)}),q.size===0){J(S);return}setTimeout(Ot,10)}ye.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Ni=null;function Xn(S){Ni&&Ni(S)}function Xs(){ei.stop()}function qs(){ei.start()}let ei=new tu;ei.setAnimationLoop(Xn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(S){Ni=S,gt.setAnimationLoop(S),S===null?ei.stop():ei.start()},gt.addEventListener("sessionstart",Xs),gt.addEventListener("sessionend",qs),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;W!==null&&W.renderStart(S,O);let et=gt.enabled===!0&&gt.isPresenting===!0,q=k!==null&&(pt===null||et)&&k.begin(D,pt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(O),O=gt.getCamera()),S.isScene===!0&&S.onBeforeRender(D,S,O,pt),A=ct.get(S,T.length),A.init(O),A.state.textureUnits=oe.getTextureUnits(),T.push(A),De.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?nn.setFromArrayCamera(O):Ae.setFromProjectionMatrix(De,Gn,O.reversedDepth),_n=this.localClippingEnabled,We=lt.init(this.clippingPlanes,_n),P=Lt.get(S,m.length),P.init(),m.push(P),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let $t=D.xr.getDepthSensingMesh();$t!==null&&hs($t,O,-1/0,D.sortObjects)}hs(S,O,0,D.sortObjects),P.finish(),W!==null&&W.updateLights(A.state.lightsArray),D.sortObjects===!0&&P.sort(_e,Re),je=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,je&&Ft.addToRenderList(P,S),this.info.autoReset===!0&&this.info.reset(),We===!0&&lt.beginShadows();let J=A.state.shadowsArray;if(Rt.render(J,S,O),We===!0&&lt.endShadows(),(q&&k.hasRenderPass())===!1){let $t=P.opaque,Bt=P.transmissive;if(A.setupLights(),O.isArrayCamera){let zt=O.cameras;if(Bt.length>0)for(let ie=0,ue=zt.length;ie<ue;ie++){let we=zt[ie];Fr($t,Bt,S,we)}je&&Ft.render(S);for(let ie=0,ue=zt.length;ie<ue;ie++){let we=zt[ie];Ur(P,S,we,we.viewport)}}else Bt.length>0&&Fr($t,Bt,S,O),je&&Ft.render(S),Ur(P,S,O)}pt!==null&&Q===0&&(oe.updateMultisampleRenderTarget(pt),oe.updateRenderTargetMipmap(pt)),q&&k.end(D),S.isScene===!0&&S.onAfterRender(D,S,O),Dt.resetDefaultState(),rt=-1,mt=null,T.pop(),T.length>0?(A=T[T.length-1],oe.setTextureUnits(A.state.textureUnits),We===!0&&lt.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,m.pop(),m.length>0?P=m[m.length-1]:P=null,W!==null&&W.renderEnd()};function hs(S,O,et,q){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)et=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let $t=O.isArrayCamera?nn:Ae;if(!S.frustumCulled||S.intersectsFrustum($t)){q&&qe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(De);let Bt=_t.update(S),zt=S.material;zt.visible&&P.push(S,Bt,zt,et,qe.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let $t=O.isArrayCamera?nn:Ae;if(!S.frustumCulled||S.intersectsFrustum($t)){let Bt=_t.update(S),zt=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),qe.copy(S.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),qe.copy(Bt.boundingSphere.center)),qe.applyMatrix4(S.matrixWorld).applyMatrix4(De)),Array.isArray(zt)){let ie=Bt.groups;for(let ue=0,we=ie.length;ue<we;ue++){let Kt=ie[ue],Me=zt[Kt.materialIndex];Me&&Me.visible&&P.push(S,Bt,Me,et,qe.z,Kt,O)}}else zt.visible&&P.push(S,Bt,zt,et,qe.z,null,O)}}}let Ot=S.children;for(let $t=0,Bt=Ot.length;$t<Bt;$t++)hs(Ot[$t],O,et,q)}function Ur(S,O,et,q){let{opaque:J,transmissive:Ot,transparent:$t}=S;A.setupLightsView(et),We===!0&&lt.setGlobalState(D.clippingPlanes,et),q&&Ut.viewport(Wt.copy(q)),J.length>0&&us(J,O,et),Ot.length>0&&us(Ot,O,et),$t.length>0&&us($t,O,et),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Fr(S,O,et,q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let Kt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new Fn(1,1,{generateMipmaps:!0,type:Kt?jn:Ln,minFilter:as,samples:Math.max(4,Ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let Ot=A.state.transmissionRenderTarget[q.id],$t=q.viewport||Wt;Ot.setSize($t.z*D.transmissionResolutionScale,$t.w*D.transmissionResolutionScale);let Bt=D.getRenderTarget(),zt=D.getActiveCubeFace(),ie=D.getActiveMipmapLevel();D.setRenderTarget(Ot),D.getClearColor(ut),Vt=D.getClearAlpha(),Vt<1&&D.setClearColor(16777215,.5),D.clear(),je&&Ft.render(et);let ue=D.toneMapping;D.toneMapping=pi;let we=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),We===!0&&lt.setGlobalState(D.clippingPlanes,q),us(S,et,q),oe.updateMultisampleRenderTarget(Ot),oe.updateRenderTargetMipmap(Ot),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Me=0,h=O.length;Me<h;Me++){let u=O[Me],{object:x,geometry:C,material:b,group:N}=u;if(b.side===Hn&&x.layers.test(q.layers)){let L=b.side;b.side=Tn,b.needsUpdate=!0,Ys(x,et,q,C,b,N),b.side=L,b.needsUpdate=!0,Kt=!0}}Kt===!0&&(oe.updateMultisampleRenderTarget(Ot),oe.updateRenderTargetMipmap(Ot))}D.setRenderTarget(Bt,zt,ie),D.setClearColor(ut,Vt),we!==void 0&&(q.viewport=we),D.toneMapping=ue}function us(S,O,et){let q=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Ot=S.length;J<Ot;J++){let $t=S[J],{object:Bt,geometry:zt,group:ie}=$t,ue=$t.material;ue.allowOverride===!0&&q!==null&&(ue=q),Bt.layers.test(et.layers)&&Ys(Bt,O,et,zt,ue,ie)}}function Ys(S,O,et,q,J,Ot){W!==null&&J.isNodeMaterial&&W.setObject(S,J),S.onBeforeRender(D,O,et,q,J,Ot),S.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(D,O,et,q,S,Ot),J.transparent===!0&&J.side===Hn&&J.forceSinglePass===!1?(J.side=Tn,J.needsUpdate=!0,D.renderBufferDirect(et,O,q,J,S,Ot),J.side=Xi,J.needsUpdate=!0,D.renderBufferDirect(et,O,q,J,S,Ot),J.side=Hn):D.renderBufferDirect(et,O,q,J,S,Ot),S.onAfterRender(D,O,et,q,J,Ot)}function fs(S){let O=0;for(let et of S)et.texture!==null&&O++;return O}function ni(S,O,et){O.isScene!==!0&&(O=Ke);let q=he.get(S),J=A.state.lights,Ot=A.state.shadowsArray,$t=J.state.version,Bt=dt.getParameters(S,J.state,Ot,O,et,A.state.lightProbeGridArray),zt=dt.getProgramCacheKey(Bt),ie=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let ue=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=E.get(S.envMap||q.environment,ue),q.envMapRotation=q.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,ie===void 0&&(S.addEventListener("dispose",de),ie=new Map,q.programs=ie,q.programVariants=new Map);let we=ie.get(zt);if(we!==void 0){if(q.currentProgram===we&&q.lightsStateVersion===$t)return Or(S,Bt),we}else Bt.uniforms=dt.getUniforms(S),W!==null&&S.isNodeMaterial&&W.build(S,et,Bt),S.onBeforeCompile(Bt,D),we=dt.acquireProgram(Bt,zt),ie.set(zt,we),q.uniforms=Bt.uniforms;let Kt=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Kt.clippingPlanes=lt.uniform),Or(S,Bt),q.needsLights=zr(S),q.lightsStateVersion=$t,q.needsLights&&(Kt.ambientLightColor.value=J.state.ambient,Kt.sunLights.value=J.state.sun,Kt.sunLightShadows.value=J.state.sunShadow,Kt.directionalLights.value=J.state.directional,Kt.directionalLightShadows.value=J.state.directionalShadow,Kt.spotLights.value=J.state.spot,Kt.spotLightShadows.value=J.state.spotShadow,Kt.rectAreaLights.value=J.state.rectArea,Kt.ltc_1.value=J.state.rectAreaLTC1,Kt.ltc_2.value=J.state.rectAreaLTC2,Kt.pointLights.value=J.state.point,Kt.pointLightShadows.value=J.state.pointShadow,Kt.hemisphereLights.value=J.state.hemi,Kt.sunShadowMatrix.value=J.state.sunShadowMatrix,Kt.sunShadowCascade.value=J.state.sunShadowCascade,Kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Kt.spotLightMatrix.value=J.state.spotLightMatrix,Kt.spotLightMap.value=J.state.spotLightMap,Kt.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=fs(A.state.lightProbeGridArray),q.currentProgram=we,q.uniformsList=null,we}function Wo(S,O,et,q,J){let Ot=he.get(S),$t=Ot.currentProgram.id+","+q+","+J,Bt=Ot.programVariants.get($t);return Bt===void 0?(Bt=ni(S,O,et),Ot.programVariants.set($t,Bt)):(Ot.currentProgram=Bt,Ot.uniformsList=null,Ot.outputColorSpace=q,Ot.toneMapping=J),Bt}function ii(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Gs.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Or(S,O){let et=he.get(S);et.outputColorSpace=O.outputColorSpace,et.batching=O.batching,et.batchingColor=O.batchingColor,et.instancing=O.instancing,et.instancingColor=O.instancingColor,et.instancingMorph=O.instancingMorph,et.skinning=O.skinning,et.morphTargets=O.morphTargets,et.morphNormals=O.morphNormals,et.morphColors=O.morphColors,et.morphTargetsCount=O.morphTargetsCount,et.numClippingPlanes=O.numClippingPlanes,et.numIntersection=O.numClipIntersection,et.vertexAlphas=O.vertexAlphas,et.vertexTangents=O.vertexTangents,et.toneMapping=O.toneMapping}function Xo(S,O,et,q,J){O.isScene!==!0&&(O=Ke),oe.resetTextureUnits();let Ot=O.fog,$t=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Bt=pt===null?D.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Ce.workingColorSpace,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,ie=E.get(q.envMap||$t,zt),ue=q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,we=!!et.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Kt=!!et.morphAttributes.position,Me=!!et.morphAttributes.normal,h=!!et.morphAttributes.color,u=pi;q.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(u=D.toneMapping);let x=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,C=x!==void 0?x.length:0,b=he.get(q),N=A.state.lights;if(We===!0&&(_n===!0||S!==mt)){let it=S===mt&&q.id===rt;lt.setState(q,S,it)}let L=!1,V=!1;q.version===b.__version?b.needsLights&&b.lightsStateVersion!==N.state.version||J.isBatchedMesh&&b.batching===!1||!J.isBatchedMesh&&b.batching===!0||J.isBatchedMesh&&b.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&b.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&b.instancing===!1||!J.isInstancedMesh&&b.instancing===!0||J.isSkinnedMesh&&b.skinning===!1||!J.isSkinnedMesh&&b.skinning===!0||J.isInstancedMesh&&b.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&b.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&b.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&b.instancingMorph===!1&&J.morphTexture!==null||b.envMap!==ie||q.fog===!0&&b.fog!==Ot||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==lt.numPlanes||b.numIntersection!==lt.numIntersection)||b.vertexAlphas!==ue||b.vertexTangents!==we||b.morphTargets!==Kt||b.morphNormals!==Me||b.morphColors!==h||b.morphTargetsCount!==C||b.numLightProbeGrids!==fs(A.state.lightProbeGridArray)?L=!0:(b.outputColorSpace!==Bt||b.toneMapping!==u)&&(V=!0):(L=!0,b.__version=q.version);let $=b.currentProgram;(L===!0||V===!0)&&($=V===!0?Wo(q,O,J,Bt,u):ni(q,O,J),W&&q.isNodeMaterial&&W.onUpdateProgram(q,$,b));let X=!1,st=!1,at=!1,B=$.getUniforms(),ft=b.uniforms;if(Ut.useProgram($.program)&&(X=!0,st=!0,at=!0),q.id!==rt&&(rt=q.id,st=!0),X||mt!==S){Ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),B.setValue(G,"projectionMatrix",S.projectionMatrix),B.setValue(G,"viewMatrix",S.matrixWorldInverse);let K=B.map.cameraPosition;K!==void 0&&K.setValue(G,Rn.setFromMatrixPosition(S.matrixWorld)),Ye.logarithmicDepthBuffer&&B.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&B.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),mt!==S&&(mt=S,st=!0,at=!0)}if(b.needsLights&&(N.state.sunShadowMap.length>0&&B.setValue(G,"sunShadowMap",N.state.sunShadowMap,oe),N.state.directionalShadowMap.length>0&&B.setValue(G,"directionalShadowMap",N.state.directionalShadowMap,oe),N.state.spotShadowMap.length>0&&B.setValue(G,"spotShadowMap",N.state.spotShadowMap,oe),N.state.pointShadowMap.length>0&&B.setValue(G,"pointShadowMap",N.state.pointShadowMap,oe)),J.isSkinnedMesh){B.setOptional(G,J,"bindMatrix"),B.setOptional(G,J,"bindMatrixInverse");let it=J.skeleton;it&&(it.boneTexture===null&&it.computeBoneTexture(),B.setValue(G,"boneTexture",it.boneTexture,oe))}J.isBatchedMesh&&(B.setOptional(G,J,"batchingTexture"),B.setValue(G,"batchingTexture",J._matricesTexture,oe),B.setOptional(G,J,"batchingIdTexture"),B.setValue(G,"batchingIdTexture",J._indirectTexture,oe),B.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&B.setValue(G,"batchingColorTexture",J._colorsTexture,oe));let tt=et.morphAttributes;if((tt.position!==void 0||tt.normal!==void 0||tt.color!==void 0)&&F.update(J,et,$),(st||b.receiveShadow!==J.receiveShadow)&&(b.receiveShadow=J.receiveShadow,B.setValue(G,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(ft.envMapIntensity.value=O.environmentIntensity),ft.dfgLUT!==void 0&&(ft.dfgLUT.value=tg()),st){if(B.setValue(G,"toneMappingExposure",D.toneMappingExposure),b.needsLights&&Br(ft,at),Ot&&q.fog===!0&&Pt.refreshFogUniforms(ft,Ot),Pt.refreshMaterialUniforms(ft,q,Nt,Jt,A.state.transmissionRenderTarget[S.id]),b.needsLights&&b.numLightProbeGrids>0){let it=I,K=0;for(let bt of A.state.lightProbeGridArray)bt.texture!==null&&(it.textures[K]=bt.texture,it.min[K]=bt.boundingBox.min,it.max[K]=bt.boundingBox.max,it.resolution[K]=bt.resolution,it.intensity[K]=bt.intensity,K++);for(let bt in it)it[bt].length=K;ft.probesSH.value=it.textures,ft.probesMin.value=it.min,ft.probesMax.value=it.max,ft.probesResolution.value=it.resolution,ft.probesIntensity.value=it.intensity}Gs.upload(G,ii(b),ft,oe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Gs.upload(G,ii(b),ft,oe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&B.setValue(G,"center",J.center),B.setValue(G,"modelViewMatrix",J.modelViewMatrix),B.setValue(G,"normalMatrix",J.normalMatrix),B.setValue(G,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let it=q.uniformsGroups;for(let K=0,bt=it.length;K<bt;K++){let wt=it[K];Mt.update(wt,$),Mt.bind(wt,$)}}return $}function Br(S,O){S.ambientLightColor.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function zr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(S,O,et){let q=he.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),he.get(S.texture).__webglTexture=O,he.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:et,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let et=he.get(S);et.__webglFramebuffer=O,et.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,et=0){pt=S,ht=O,Q=et;let q=null,J=!1,Ot=!1;if(S){let Bt=he.get(S);if(Bt.__useDefaultFramebuffer!==void 0){Ut.bindFramebuffer(G.FRAMEBUFFER,Bt.__webglFramebuffer),Wt.copy(S.viewport),Yt.copy(S.scissor),ve=S.scissorTest,Ut.viewport(Wt),Ut.scissor(Yt),Ut.setScissorTest(ve),rt=-1;return}else if(Bt.__webglFramebuffer===void 0)oe.setupRenderTarget(S);else if(Bt.__hasExternalTextures)oe.rebindTextures(S,he.get(S.texture).__webglTexture,he.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ue=S.depthTexture;if(Bt.__boundDepthTexture!==ue){if(ue!==null&&he.has(ue)&&(S.width!==ue.image.width||S.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(S)}}let zt=S.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ot=!0);let ie=he.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ie[O])?q=ie[O][et]:q=ie[O],J=!0):S.samples>0&&oe.useMultisampledRTT(S)===!1?q=he.get(S).__webglMultisampledFramebuffer:Array.isArray(ie)?q=ie[et]:q=ie,Wt.copy(S.viewport),Yt.copy(S.scissor),ve=S.scissorTest}else Wt.copy(ne).multiplyScalar(Nt).round(),Yt.copy(Le).multiplyScalar(Nt).round(),ve=Xe;if(et!==0&&(q=z),Ut.bindFramebuffer(G.FRAMEBUFFER,q)&&Ut.drawBuffers(S,q),Ut.viewport(Wt),Ut.scissor(Yt),Ut.setScissorTest(ve),J){let Bt=he.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,Bt.__webglTexture,et)}else if(Ot){let Bt=O;for(let zt=0;zt<S.textures.length;zt++){let ie=he.get(S.textures[zt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+zt,ie.__webglTexture,et,Bt)}}else if(S!==null&&et!==0){let Bt=he.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Bt.__webglTexture,et)}rt=-1};function $i(S){let O=he.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=Ye.textureFormatReadable(S.format),O.__typeReadable=Ye.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,et,q,J,Ot,$t,Bt=0){if(!(S&&S.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=he.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&$t!==void 0&&(zt=zt[$t]),Array.isArray(zt)&&(zt=zt[0]),zt){let ie=Ut.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,zt);try{let ue=S.textures[Bt],we=ue.format,Kt=ue.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Bt);let Me=$i(ue);if(Me.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-q&&et>=0&&et<=S.height-J&&G.readPixels(O,et,q,J,Et.convert(we),Et.convert(Kt),Ot)}finally{Ut.bindFramebuffer(G.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(S,O,et,q,J,Ot,$t,Bt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=he.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&$t!==void 0&&(zt=zt[$t]),Array.isArray(zt)&&(zt=zt[0]),zt)if(O>=0&&O<=S.width-q&&et>=0&&et<=S.height-J){let ie=Ut.getBoundFramebuffer(G.READ_FRAMEBUFFER);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,zt);let ue=S.textures[Bt],we=ue.format,Kt=ue.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Bt);let Me=$i(ue);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let h=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,h),G.bufferData(G.PIXEL_PACK_BUFFER,Ot.byteLength,G.STREAM_READ),G.readPixels(O,et,q,J,Et.convert(we),Et.convert(Kt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Ut.bindFramebuffer(G.READ_FRAMEBUFFER,ie);let u=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Eh(G,u,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,h),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ot),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(h),G.deleteSync(u),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,et=0){let q=Math.pow(2,-et),J=Math.floor(S.image.width*q),Ot=Math.floor(S.image.height*q),$t=O!==null?O.x:0,Bt=O!==null?O.y:0;oe.setTexture2D(S,0),Ut.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,$t,Bt,J,Ot),Ut.unbindTexture()},this.copyTextureToTexture=function(S,O,et=null,q=null,J=0,Ot=0){let $t,Bt,zt,ie,ue,we,Kt,Me,h,u=S.isCompressedTexture?S.mipmaps[Ot]:S.image;if(et!==null)$t=et.max.x-et.min.x,Bt=et.max.y-et.min.y,zt=et.isBox3?et.max.z-et.min.z:1,ie=et.min.x,ue=et.min.y,we=et.isBox3?et.min.z:0;else{let B=Math.pow(2,-J);$t=Math.floor(S.width*B),Bt=Math.floor(S.height*B),S.isDataArrayTexture?zt=u.depth:S.isData3DTexture?zt=Math.floor(u.depth*B):zt=1,ie=0,ue=0,we=0}q!==null?(Kt=q.x,Me=q.y,h=q.z):(Kt=0,Me=0,h=0);let x=Et.convert(O.format),C=Et.convert(O.type),b;O.isData3DTexture?(oe.setTexture3D(O,0),b=G.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(oe.setTexture2DArray(O,0),b=G.TEXTURE_2D_ARRAY):(oe.setTexture2D(O,0),b=G.TEXTURE_2D),Ut.activeTexture(G.TEXTURE0),Ut.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,O.flipY),Ut.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Ut.pixelStorei(G.UNPACK_ALIGNMENT,O.unpackAlignment);let N=Ut.getParameter(G.UNPACK_ROW_LENGTH),L=Ut.getParameter(G.UNPACK_IMAGE_HEIGHT),V=Ut.getParameter(G.UNPACK_SKIP_PIXELS),$=Ut.getParameter(G.UNPACK_SKIP_ROWS),X=Ut.getParameter(G.UNPACK_SKIP_IMAGES);Ut.pixelStorei(G.UNPACK_ROW_LENGTH,u.width),Ut.pixelStorei(G.UNPACK_IMAGE_HEIGHT,u.height),Ut.pixelStorei(G.UNPACK_SKIP_PIXELS,ie),Ut.pixelStorei(G.UNPACK_SKIP_ROWS,ue),Ut.pixelStorei(G.UNPACK_SKIP_IMAGES,we);let st=S.isDataArrayTexture||S.isData3DTexture,at=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let B=he.get(S),ft=he.get(O),tt=he.get(B.__renderTarget),it=he.get(ft.__renderTarget);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,tt.__webglFramebuffer),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let K=0;K<zt;K++)st&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,he.get(S).__webglTexture,J,we+K),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,he.get(O).__webglTexture,Ot,h+K)),G.blitFramebuffer(ie,ue,ie+$t,ue+Bt,Kt,Me,Kt+$t,Me+Bt,G.DEPTH_BUFFER_BIT,G.NEAREST);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||S.isRenderTargetTexture||he.has(S)){let B=he.get(S),ft=he.get(O);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,Z),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,nt);for(let tt=0;tt<zt;tt++)st?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,B.__webglTexture,J,we+tt):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,B.__webglTexture,J),at?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.__webglTexture,Ot,h+tt):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ft.__webglTexture,Ot),J!==0?G.blitFramebuffer(ie,ue,ie+$t,ue+Bt,Kt,Me,Kt+$t,Me+Bt,G.COLOR_BUFFER_BIT,G.NEAREST):at?G.copyTexSubImage3D(b,Ot,Kt,Me,h+tt,ie,ue,$t,Bt):G.copyTexSubImage2D(b,Ot,Kt,Me,ie,ue,$t,Bt);Ut.bindFramebuffer(G.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else at?S.isDataTexture||S.isData3DTexture?G.texSubImage3D(b,Ot,Kt,Me,h,$t,Bt,zt,x,C,u.data):O.isCompressedArrayTexture?G.compressedTexSubImage3D(b,Ot,Kt,Me,h,u.width,u.height,zt,x,u.data):G.texSubImage3D(b,Ot,Kt,Me,h,$t,Bt,zt,x,C,u):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ot,Kt,Me,$t,Bt,x,C,u.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ot,Kt,Me,u.width,u.height,x,u.data):G.texSubImage2D(G.TEXTURE_2D,Ot,Kt,Me,$t,Bt,x,C,u);Ut.pixelStorei(G.UNPACK_ROW_LENGTH,N),Ut.pixelStorei(G.UNPACK_IMAGE_HEIGHT,L),Ut.pixelStorei(G.UNPACK_SKIP_PIXELS,V),Ut.pixelStorei(G.UNPACK_SKIP_ROWS,$),Ut.pixelStorei(G.UNPACK_SKIP_IMAGES,X),Ot===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&G.generateMipmap(b),Ut.unbindTexture()},this.initRenderTarget=function(S){he.get(S).__webglFramebuffer===void 0&&oe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?oe.setTextureCube(S,0):S.isData3DTexture?oe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?oe.setTexture2DArray(S,0):oe.setTexture2D(S,0),Ut.unbindTexture()},this.resetState=function(){ht=0,Q=0,pt=null,Ut.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Nr=wu(fu()),eg={F:[.35,.47,3.05],r:[.35,.47,3.05],b:[.35,.68,3.05],M:[.35,.58,3.35],V:[3,2.45,2.75]},ng={F:1.46,r:1.7,b:1.62,M:1.78,V:1.62},ig={M:[.1,.42,0],V:[-1,.1,0],r:[.1,.6,0]},gc=36,sg=1/3e4,du=.43;var Li,Ji,Di,En,An,Pi={},Ho={},pu,pc=0,Go=i=>new Promise((t,e)=>new pr().load(i,n=>{n.colorSpace=vn,t(n)},void 0,e));async function rg(i){let[t,e,n,s,r]=await Promise.all([fetch(i+"modelli.json?2").then(y=>y.json()),fetch(i+"modelli.bin?2").then(y=>y.arrayBuffer()),Go(i+"grafica.webp"),Go(i+"jeansF.webp"),Go(i+"jeansR.webp")]);Li=new zo({antialias:!0,powerPreference:"low-power"}),Li.toneMapping=Mr,Li.toneMappingExposure=1.05,Li.shadowMap.enabled=!0,Li.shadowMap.type=qa,Ji=new ir,Di=new yn(40,1,.05,80);for(let y of[s,r])y.wrapS=Is,y.anisotropy=4;n.anisotropy=4,Ji.add(new gr("#a9c0ec","#8d7c6c",1.25)),En=new vr("#ffd6a0",5),En.castShadow=!0,En.shadow.mapSize.set(1024,1024),En.shadow.radius=3,En.shadow.bias=-5e-4,En.shadow.normalBias=.004,Object.assign(En.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.5,far:9}),Ji.add(En,En.target);let a=y=>{let w=new fr({roughness:y.r,metalness:y.m*.75,side:Hn});return y.n==="grafica"?w.map=n:y.n==="jeansF"?w.map=s:y.n==="jeansR"?w.map=r:w.color.setRGB(...y.c),w},o=(y,w)=>{let _=new Int16Array(e,y,w*4),f=new Float32Array(w*3);for(let R=0;R<w;R++)for(let U=0;U<3;U++)f[R*3+U]=_[R*4+U]*sg;return f},l=y=>{let w=new hi;w.molli=[];for(let _ of t[y]){let f=new Kn,R=o(_.p,_.v),U=new Int8Array(e,_.no,_.v*4),I=_.w!==void 0;if(f.setIndex(new cn(new Uint16Array(e,_.ix,_.i),1)),f.setAttribute("uv",new cn(new Uint16Array(e,_.uv,_.v*2),2,!0)),I){let A=new Float32Array(_.v*3);for(let k=0;k<_.v;k++)for(let D=0;D<3;D++)A[k*3+D]=U[k*4+D]/127;let m=new cn(new Float32Array(R),3),T=new cn(new Float32Array(A),3);m.setUsage(Lo),T.setUsage(Lo),f.setAttribute("position",m),f.setAttribute("normal",T),w.molli.push({P:R,P2:_.p2===void 0?null:o(_.p2,_.v),N:A,W:new Uint8Array(e,_.w,_.v*4),pa:m,na:T,n:_.v})}else f.setAttribute("position",new cn(R,3)),f.setAttribute("normal",new cn(U,4,!0)),_.p2!==void 0&&(f.morphAttributes.position=[new cn(o(_.p2,_.v),3)]);let P=new wn(f,a(_));P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1,w.add(P)}return Ji.add(w),w};An={};for(let y of["tav","tf","fr","re","gf","gr","presaD","presaS","appoggioD","appoggioS","av","om"])An[y]=l(y);An.tr=An.tf.clone(),Ji.add(An.tr);let c=new ur({color:"#0d0f22",opacity:.55}),p=new is({colorWrite:!1}),d=(y,w)=>{let _=new wn(w,c),f=new wn(w,p);return f.renderOrder=-.5,_.add(f),_.receiveShadow=!0,y.add(_),_},g=(y,w,_,f,R,U,I)=>d(y,new Vi(w,_,f)).position.set(R,U,I);for(let y of"FrbMV"){let w=Pi[y]=new hi;Ji.add(w);let _=d(w,new Ri(24,14));_.rotation.x=-Math.PI/2,_.position.z=2}let v=d(Pi.r,new hr(.03,.03,2.4,16));v.rotation.z=Math.PI/2,v.position.y=.39;for(let y of[-.95,0,.95])g(Pi.r,.045,.37,.045,y,.185,0);g(Pi.b,1.9,.4,.8,0,.2,-.4),g(Pi.M,1.84,.18,1.7,0,.09,0);{let y=Nr.default.Q,w=40,_=new Ri(10.4,1,1,w),f=_.attributes.position;for(let R=0;R<=w;R++)for(let U=0;U<2;U++){let I=y.A*(1-R/w);f.setXYZ(R*2+U,(U-.5)*10.4,y.R*(1-Math.cos(I)),y.R*(Math.sin(y.A)-Math.sin(I)))}_.computeVertexNormals(),d(Pi.V,_),g(Pi.V,10.4,.04,1.5,0,1.58,-.75)}}async function ag(i,t){if(Ho[i])return;let e=await Go(`${t}fondale-${i}.webp?3`),n=30,s=2*n*Math.tan(ng[i]/2),r=new wn(new Ri(s,s),new is({map:e,toneMapped:!1,depthWrite:!1,depthTest:!1})),a=new j(...eg[i]),o=new j(...ig[i]||[0,.42,0]);r.renderOrder=-1,Di.position.copy(a),Di.lookAt(o),r.quaternion.copy(Di.quaternion),r.position.copy(o).sub(a).normalize().multiplyScalar(n).add(a),Ji.add(r),Ho[i]=r}var _c=new Un,mu=new Un;function Zi(i,t,e,n=0,s=0){_c.set(...i.q).slerp(mu.set(...t.q),e);let{x:r,y:a,z:o,w:l}=_c,c=[1-2*(a*a+o*o),2*(r*a-o*l),2*(r*o+a*l),0,2*(r*a+o*l),1-2*(r*r+o*o),2*(a*o-r*l),0,2*(r*o-a*l),2*(a*o+r*l),1-2*(r*r+a*a),0];for(let p=0;p<3;p++)c[p*4+3]=i.p[p]+(t.p[p]-i.p[p])*e-c[p*4+1]*n-c[p*4+2]*s;return c}function mc(i,t,e){for(let{P:n,P2:s,N:r,W:a,pa:o,na:l,n:c}of i.molli){let p=o.array,d=l.array;for(let g=0;g<c;g++){let v=g*3,y=n[v],w=n[v+1],_=n[v+2];s&&e&&(y+=(s[v]-y)*e,w+=(s[v+1]-w)*e,_+=(s[v+2]-_)*e);let f=r[v],R=r[v+1],U=r[v+2],I=0,P=0,A=0,m=0,T=0,k=0;for(let D=0;D<t.length;D++){let H=a[g*4+D]/255;if(!H)continue;let W=t[D];I+=H*(W[0]*y+W[1]*w+W[2]*_+W[3]),P+=H*(W[4]*y+W[5]*w+W[6]*_+W[7]),A+=H*(W[8]*y+W[9]*w+W[10]*_+W[11]),m+=H*(W[0]*f+W[1]*R+W[2]*U),T+=H*(W[4]*f+W[5]*R+W[6]*U),k+=H*(W[8]*f+W[9]*R+W[10]*U)}p[v]=I,p[v+1]=P,p[v+2]=A,d[v]=m,d[v+1]=T,d[v+2]=k}o.needsUpdate=l.needsUpdate=!0}}var og=(i,t)=>{let e=Nr.default.ripresa(i,t,gc);return{pos:new j(...e.pos),T:e.T,Z:e.Z}};async function lg(i,t,e="video/"){let n=++pc;await(pu||=rg(e).catch(U=>{throw pu=null,U}));let s=Nr.default.film(t,gc),r=s.s;if(await ag(r,e),n!==pc||!i.isConnected)return null;for(let U in Ho)Ho[U].visible=U===r;for(let U in Pi)Pi[U].visible=U===r;let a=s.f,o=a.length,{pos:l,T:c,Z:p}=og(a,r,t);En.userData.d=new j(...r==="V"?[.42,.6,.62]:[-.55,.62,.56]).normalize();let d=Math.min(800,Math.round(i.clientWidth*Math.min(2,devicePixelRatio)));Li.setPixelRatio(1),Li.setSize(d,d,!1);let g=Li.domElement;g.style.cssText=`display:block;width:100%;height:100%;${s.specchio?"transform:scaleX(-1)":""}`,i.append(g);let v={vel:1,t:0,ferma:matchMedia("(prefers-reduced-motion:reduce)").matches,durata:s.durata,fasi:s.fasi},y=0;v.ferma&&(v.t=s.durata*.45);let w=(U,I,P,A)=>{U.position.set(...I.p.map((m,T)=>m+(P.p[T]-m)*A)),U.quaternion.copy(_c.set(...I.q).slerp(mu.set(...P.q),A))},_=(U,I,P)=>(U||0)+((I||0)-(U||0))*P,f=()=>{let U=Math.min(o-1.001,v.t*gc),I=Math.floor(U),P=U-I,A=a[I],m=a[I+1];for(let D of["tav","tf","tr","fr","re"])w(An[D],A[D],m[D],P);for(let D of["fr","re"])for(let H of An[D].children)H.morphTargetInfluences&&(H.morphTargetInfluences[0]=_(A[D].f,m[D].f,P)/40);mc(An.gf,[Zi(A.of,m.of,P),Zi(A.sf,m.sf,P),Zi(A.cf,m.cf,P,du)],_(A.sf.f,m.sf.f,P)),mc(An.gr,[Zi(A.or,m.or,P),Zi(A.sr,m.sr,P),Zi(A.cr,m.cr,P,du)],_(A.sr.f,m.sr.f,P));let T=null;for(let D of["presa","appoggio"]){let H=A.mani.find(Z=>Z.tipo===D&&!Z.ferma),W=m.mani.find(Z=>Z.tipo===D&&!Z.ferma)||H,z=D[0];for(let Z of"DS"){let nt=An[D+Z],ht=!!H&&!!A["pa"+z]&&!!H.dx==(Z==="D");if(nt.visible=ht,ht){let Q=m["pa"+z]||A["pa"+z];mc(nt,[Zi(H,W,P),Zi(A["pa"+z],Q,P,D==="presa"?-.002:.018,D==="presa"?.034:-.028)],0),T||=z}}}An.av.visible=An.om.visible=!!T,T&&(w(An.av,A["av"+T],m["av"+T]||A["av"+T],P),w(An.om,A["om"+T],m["om"+T]||A["om"+T],P)),Di.position.copy(l);let k=D=>c[I][D]+(c[I+1][D]-c[I][D])*P;Di.lookAt(k(0),k(1),k(2)),Di.fov=(p[I]+(p[I+1]-p[I])*P)*180/Math.PI,Di.updateProjectionMatrix(),En.target.position.copy(An.tav.position),En.target.position.y+=.15,En.position.copy(En.target.position).addScaledVector(En.userData.d,4),Li.render(Ji,Di)},R=U=>{if(n!==pc||!g.isConnected)return;let I=Math.min(.1,(U-(y||U))/1e3);y=U,!v.ferma&&!document.hidden&&(v.t+=I*v.vel,v.t>=s.durata+.25&&(v.t=0),f()),requestAnimationFrame(R)};return f(),requestAnimationFrame(R),v.disegna=f,v}var cg=Nr.default.film;return Tu(hg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
