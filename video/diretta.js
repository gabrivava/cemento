var DIRETTA=(()=>{var zh=Object.create;var ar=Object.defineProperty;var kh=Object.getOwnPropertyDescriptor;var Vh=Object.getOwnPropertyNames;var Gh=Object.getPrototypeOf,Hh=Object.prototype.hasOwnProperty;var Wh=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Xh=(i,t)=>{for(var e in t)ar(i,e,{get:t[e],enumerable:!0})},kl=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vh(t))!Hh.call(i,s)&&s!==e&&ar(i,s,{get:()=>t[s],enumerable:!(n=kh(t,s))||n.enumerable});return i};var qh=(i,t,e)=>(e=i!=null?zh(Gh(i)):{},kl(t||!i||!i.__esModule?ar(e,"default",{value:i,enumerable:!0}):e,i)),Yh=i=>kl(ar({},"__esModule",{value:!0}),i);var Dh=Wh((Lh,Nl)=>{(function(i,t){typeof Nl=="object"?Nl.exports=t():i.MOTO=t()})(Lh,function(){let i=Math.PI,t=i/180,e=g=>Math.max(0,Math.min(1,g)),n=g=>(g=e(g),g*g*(3-2*g)),s=(g,M)=>[g[3]*M[0]+g[0]*M[3]+g[1]*M[2]-g[2]*M[1],g[3]*M[1]-g[0]*M[2]+g[1]*M[3]+g[2]*M[0],g[3]*M[2]+g[0]*M[1]-g[1]*M[0]+g[2]*M[3],g[3]*M[3]-g[0]*M[0]-g[1]*M[1]-g[2]*M[2]],r=(g,M)=>{let S=[0,0,0,Math.cos(M*t/2)];return S[g]=Math.sin(M*t/2),S},a=g=>[-g[0],-g[1],-g[2],g[3]],o=(g,M)=>{let S=s(s(g,[M[0],M[1],M[2],0]),a(g));return[S[0],S[1],S[2]]},l=(g,M)=>[g[0]+M[0],g[1]+M[1],g[2]+M[2]],c=(g,M)=>[g[0]*M,g[1]*M,g[2]*M],h=(g,M,S)=>{let z=g[0]*M[0]+g[1]*M[1]+g[2]*M[2]+g[3]*M[3];z<0&&(M=M.map(H=>-H),z=-z);let B=g.map((H,$)=>H+(M[$]-H)*S),k=Math.hypot(...B);return B.map(H=>H/k)},f={asse:.19,ruota:.088,truck:.0695,sotto:.0058,mezza:.405,sopra:.007,r:.0275,y:.0605,perno:.042,alfa:45},p=3.6,x=g=>p*g*g/8,y={r:.42,b:.4,M:.18},b={R:2.2,H:1.6};b.A=Math.acos(1-b.H/b.R),b.L=b.R*b.A,b.cop=1.625;let m=g=>{if(g<=b.L){let M=b.A-Math.max(0,g)/b.R;return{p:[0,b.R*(1-Math.cos(M)),b.R*(Math.sin(b.A)-Math.sin(M))],t:M/t}}return{p:[0,0,b.R*Math.sin(b.A)+g-b.L],t:0}},_={tf:0,tr:0,ax:0,ay:0,az:0,cx:0,cy:-f.ruota,cz:0,tilt:0,yaw:0,pit:0,lean:0,spin:0,flip:0,wrap:0,vert:0,lift:0,fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0,fw:0,fX:0,fY:0,fZ:0,fA:0,bw:0,bX:0,bY:0,bZ:0,bA:0,h:0,hx:0,hz:.1,hy:0,k:0,kX:0,kY:0,kZ:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0},E=Object.keys(_);function P(g){let M=[],S={..._},z=0;return{K:M,base:g,F:[{n:"prepara",t:0}],segna(B,k=0){return this.F[this.F.length-1].n!==B&&this.F.push({n:B,t:Math.max(0,z+k)}),this},get t(){return z},get c(){return S},k(B,k={},H=0){return z+=B,S={...S,...k},M.push({t:z,arco:H,...S}),this}}}function I(g,M){let S=g.K,z=S.length;if(M<=S[0].t)return{...S[0]};if(M>=S[z-1].t)return{...S[z-1]};let B=0;for(;S[B+1].t<M;)B++;let k=S[B],H=S[B+1],$=H.t-k.t||1e-6,rt=(M-k.t)/$,d={};for(let w of E){if(!((H[w]-k[w])/$)){d[w]=k[w];continue}let C=et=>{if(et<=0)return(S[1][w]-S[0][w])/(S[1].t-S[0].t||1e-6);if(et>=z-1)return(S[z-1][w]-S[z-2][w])/(S[z-1].t-S[z-2].t||1e-6);let pt=S[et].t-S[et-1].t||1e-6,gt=S[et+1].t-S[et].t||1e-6,wt=(S[et][w]-S[et-1][w])/pt,dt=(S[et+1][w]-S[et][w])/gt;return wt*dt<=0?0:3*(pt+gt)/((2*gt+pt)/wt+(gt+2*pt)/dt)},N=C(B),Y=C(B+1),j=rt*rt,J=j*rt;d[w]=(2*J-3*j+1)*k[w]+(J-2*j+rt)*$*N+(3*j-2*J)*H[w]+(J-j)*$*Y}return H.arco&&(d.ay=k.ay+(H.ay-k.ay)*rt+4*H.arco*rt*(1-rt)),d}let D=(g,M)=>{let S=Math.abs(g)-.235;return(S<=0?0:S<.035?.36*S*S/.07:.36*(S-.0175))+.0065*(M/.103)**2*(1-Math.min(1,Math.max(0,S)/.08))},T=g=>{let M=Math.abs(g);return M<.3?.103:M>=.405?0:.103*Math.sqrt(Math.max(0,1-((M-.3)/.105)**2.5))},u=[];for(let g of[0,.06,.12,.16,.22,.25,.28,.31,.34,.37,.395])for(let M of g?[1,-1]:[1])for(let S of[-1,-.66,-.33,0,.33,.66,1])u.push([M*g,D(g,S*T(g))-f.sotto,S*T(g),g>.24?M>0?"nose":"tail":"legno"]);let A=[[0,-.052,0,.018],[0,-.054,.011,.0155],[0,-.054,-.011,.0155],[0,-.056,.022,.013],[0,-.056,-.022,.013],[0,-.0583,.036,.0112],[0,-.0583,-.036,.0112],[0,-.0605,.05,.0095],[0,-.0605,-.05,.0095],[0,-.0605,.066,.0085],[0,-.0605,-.066,.0085]].map(([g,M,S,z])=>[g,M+f.perno,S,z]),G=[];for(let g of[-1,1])for(let M of[.0755,.0895,.1035])for(let S=0;S<16;S++){let z=S*i/8,B=M===.0895?.0275:.026;G.push([Math.cos(z)*B,-f.y+f.perno+Math.sin(z)*B,g*M])}let L={r:1.2,b:.95,M:.92};function V(g,M){if(g==="V"){let z=Math.hypot(M[2]+.004,M[1]-b.H)-.026;if(M[2]<0)return Math.min(z,M[1]-b.H);let B=b.R*Math.sin(b.A);return M[2]>B?M[1]:M[1]>b.H?Math.min(z,1):Math.min(z,b.R-Math.hypot(B-M[2],b.R-M[1]))}let S=M[1];if(g==="b"&&Math.abs(M[0])<L.b){let z=M[1]-.4,B=Math.max(M[2],-.8-M[2]),k=Math.abs(M[0])-L.b,H=Math.max(z,B,k);S=Math.min(S,z>0&&B>0?Math.hypot(z,B):H)}return g==="M"&&Math.abs(M[0])<L.M&&(S=Math.min(S,Math.max(M[1]-y.M,Math.abs(M[0])-L.M))),g==="r"&&Math.abs(M[0])<L.r&&(S=Math.min(S,Math.hypot(M[2],M[1]-.39)-.03)),S}let W=(g,M)=>{if(g==="V"&&M[2]>.02&&M[1]<b.H+.05){let S=b.R*Math.sin(b.A),z=Math.hypot(b.R-M[1],S-M[2]);return M[2]>S?[0,1,0]:[0,(b.R-M[1])/z,(S-M[2])/z]}return[0,1,0]};function O(g,M,S){let z=o(a(g),S),B=f.alfa*t,k=Math.atan2(z[2],Math.cos(B)*z[1]-M*Math.sin(B)*z[0])/t;return Math.max(-20,Math.min(20,Math.abs(k)>90?0:k))}function X(g,M,S,z){let B=f.alfa*t,k=z*t/2,H=Math.sin(k),$=[Math.cos(B)*H,S*Math.sin(B)*H,0,Math.cos(k)],rt=s(M,$);return{p:l(g,o(M,[S*f.asse,-f.perno,0])),q:S<0?s(rt,[0,1,0,0]):rt}}let Z=(g,M)=>l(g.p,o(g.q,M)),nt=(g,M,S,z=0)=>{let B=9;for(let k of S)B=Math.min(B,V(g,Z(M,k))-(z?k[3]:0));return B};function Q(g,M,S=0,z=0,B=0){return[1,-1].map((k,H)=>{let $=X(M.p,M.q,k,0),rt=Math.min(nt(g,$,G),nt(g,$,A,1)),d=B||1-n((rt-.012)/.05);if(d<=0)return $;let w=W(g,$.p),U=H?z:S;if(U){let C=o(M.q,[1,0,0]),N=Math.hypot(C[0],C[2])||1,Y=U*t/2;w=o([C[0]/N*Math.sin(Y),0,C[2]/N*Math.sin(Y),Math.cos(Y)],w)}return X(M.p,M.q,k,O(M.q,k,w)*d)})}let ft=(g,M,S)=>{let z={tf:nt(g,S[0],A,1),tr:nt(g,S[1],A,1),rf:nt(g,S[0],G),rr:nt(g,S[1],G),legno:9,nose:9,tail:9};for(let B of u)z[B[3]]=Math.min(z[B[3]],V(g,Z(M,B)));return z},it=g=>Math.min(...Object.values(g)),ut={};function Nt(g,M,S,z,B,[k,H],$){let rt=JSON.stringify([g,M,S,z,B,k,H]);if(ut[rt])return ut[rt];let d=C=>{let N=s(s(s(r(1,M),r(1,S.yaw)),r(2,C)),r(0,S.lean||0)),Y=[S.cx,-.03,S.cz||0],j={q:N,p:[0,0,0]},J=$+.16,et,pt,gt=()=>{j.p=l([0,J,0],c(o(N,Y),-1)),et=Q(g,j,S.tf,S.tr,1),pt=ft(g,j,et)};for(let wt=0;wt<26;wt++){gt();let dt=Math.min(...z.map(ot=>pt[ot]));if(Math.abs(dt)<2e-4)break;J-=dt>.03?dt*.7:dt*.9}return{pit:C,y:J,tv:j,l:pt,tk:et}},w;if(!B)w=d(k);else{let C=j=>{let J=d(j);return[Math.min(...B.map(et=>J.l[et])),J]},N=C(k),Y=C(H);if(N[0]*Y[0]>0)w=Math.abs(N[0])<Math.abs(Y[0])?N[1]:Y[1];else for(let j=0;j<24;j++){let J=(k+H)/2,et=C(J);if(w=et[1],Math.abs(et[0])<3e-4)break;et[0]*N[0]>0?(k=J,N=et):H=J}}let U=o(a(w.tv.q),l([0,$,0],c(w.tv.p,-1)));return ut[rt]={yaw:S.yaw,pit:w.pit,lean:S.lean||0,cx:U[0],cy:U[1],cz:U[2],tf:S.tf||0,tr:S.tr||0,luci:w.l}}function Vt(g,M){let S=I(g,M),z=s(s(s(s(r(1,g.base),r(2,S.tilt)),r(1,S.yaw)),r(2,S.pit)),r(0,S.lean)),B=l([S.ax,S.ay,S.az],c(o(z,[S.cx,S.cy,S.cz]),-1)),k=s(s(s(z,r(2,S.vert)),r(1,S.spin)),r(0,S.flip)),H=l(B,l(o(z,[0,-.025,0]),c(o(k,[0,-.025,0]),-1)));if(S.wrap){let w=r(2,S.wrap),U=[-.2,.05,0];k=s(z,w),H=l(B,o(z,l(U,c(o(w,U),-1))))}let $=[0,0,.062],rt=(w,U,C,N,Y,j,J,et,pt,gt,wt=0,dt=0,ot=0)=>{let yt=l(B,o(z,[w,f.sopra+S.lift+C+ce(w),U+.012])),Ct=s(s(z,r(1,gt+N)),r(2,0)),Ut=Math.sign(w)*20*n((Math.abs(w)-.25)/.05)*(1-n((S.lift+C)/.07));if(Ut&&(Ct=s(s(z,r(2,Ut)),r(1,gt+N))),Y>0&&(yt=l(c(yt,1-Y),c([j,J,et],Y)),Ct=h(Ct,s(r(1,g.base+pt),r(1,gt)),Y)),wt||dt){let zt=s(s(Ct,r(2,dt)),r(0,wt));yt=l(yt,l(o(Ct,$),c(o(zt,$),-1))),Ct=zt}return{p:yt,q:Ct,f:ot}},d={t:M,tav:{p:H,q:k},tau:[S.tf,S.tr],fr:rt(S.fx,S.fz,S.fy,S.fr,S.fw,S.fX,S.fY,S.fZ,S.fA,22,S.fp,S.fq,S.ff),re:rt(S.bx,S.bz,S.by,S.br,S.bw,S.bX,S.bY,S.bZ,S.bA,4,S.bp,S.bq,S.bf),mani:[]};if(S.h>.02){let w=[S.hx,0,S.hz],U=l(B,o(z,w)),C=Math.hypot((S.hx>.3||S.hx<-.3,0),S.hz)>.05?[0,0,Math.sign(S.hz)]:[Math.sign(S.hx),0,0],N=o(z,[C[0]*.25,.4,C[2]*.25]),Y=s(z,r(1,C[2]>0?0:C[2]<0?180:C[0]>0?90:-90));d.mani.push({p:U,q:Y,s:1,chiude:n(S.h),dx:S.hx>.3?!!g.crail:S.hx<-.3?!0:S.hz<0?S.hx<0:S.hx<=.03,tipo:"presa"})}return S.k>.02&&d.mani.push({p:l([S.kX,S.kY,S.kZ],[0,.45*(1-n(S.k)),.2*(1-n(S.k))]),q:r(1,0),s:n(S.k*1.7-.55),tipo:"appoggio"}),g.due&&S.k>.02&&d.mani.push({p:[S.kX+.42,S.kY+.45*(1-n(S.k)),.02],q:r(1,0),s:n(S.k*1.7-.55),tipo:"presa",ferma:1}),d}let ce=g=>{let M=Math.abs(g)-.255;return M>0?M*.36:0},ht=g=>Math.abs(g)>.27?Math.sign(g)*20:0,St={ollie:[0,0,0],shove:[0,-180,0],fshove:[0,180,0],fs180:[180,0,0],bs180:[-180,0,0],kick:[0,0,-360],heel:[0,0,360],varial:[0,-180,-360],shove3:[0,-360,0],tre:[0,-360,-360],fsflip:[180,0,-360],bsflip:[-180,0,-360],fsheel:[180,0,360],bsheel:[-180,0,360],hard:[0,180,-360,1],bigspin:[-180,-180,0],bigflip:[-180,-180,-360],fs360:[360,0,0],bs360:[-360,0,0],vheel:[0,180,360],inward:[0,-180,360],double:[0,0,-720],laser:[0,360,360],roll:[0,0,0]},Bt={fx:.17,fz:0,fy:0,fr:0,bx:-.2,bz:0,by:0,br:0},Zt=g=>M=>{if(M<=g[0][0])return g[0][1];let S=g.length;if(M>=g[S-1][0])return g[S-1][1];let z=0;for(;g[z+1][0]<M;)z++;let[B,k]=[g[z],g[z+1]],H=k[0]-B[0],$=(M-B[0])/H,rt=U=>{if(U<=0||U>=S-1)return 0;let C=(g[U][1]-g[U-1][1])/(g[U][0]-g[U-1][0]),N=(g[U+1][1]-g[U][1])/(g[U+1][0]-g[U][0]);return C*N<=0?0:2*C*N/(C+N)},d=$*$,w=d*$;return(2*w-3*d+1)*B[1]+(w-2*d+$)*H*rt(z)+(3*d-2*w)*k[1]+(w-d)*H*rt(z+1)},It={kick:{fx:[[0,.06],[.1,.15],[.2,.255],[.29,.33],[.42,.285],[.58,.205],[.76,.17]],fz:[[0,-.012],[.12,-.03],[.2,-.075],[.29,-.185],[.4,-.15],[.56,-.03],[.72,0]],fy:[[0,0],[.15,0],[.23,.03],[.33,.125],[.47,.195],[.6,.19],[.72,.12],[.8,.012],[.86,0]],fr:[[0,26],[.14,20],[.29,34],[.48,14],[.76,0]],fp:[[0,4],[.12,14],[.22,30],[.3,40],[.44,20],[.6,-6],[.74,7],[.84,0]],fq:[[0,-10],[.1,-30],[.19,-34],[.3,-14],[.46,0]],ff:[[0,0],[.1,10],[.24,0],[.72,0],[.78,7],[.88,0]],bx:[[0,-.325],[.1,-.315],[.3,-.255],[.55,-.21],[.76,-.2]],bz:[[0,0],[.3,.02],[.6,.005],[.76,0]],by:[[0,0],[.05,.01],[.2,.1],[.42,.185],[.58,.185],[.7,.11],[.77,.012],[.83,0]],br:[[0,0],[.4,-6],[.76,0]],bp:[[0,26],[.12,32],[.3,22],[.5,4],[.68,10],[.82,0]],bq:[[0,0],[.08,-8],[.2,-17],[.34,-9],[.5,0]],bf:[[0,24],[.08,14],[.2,0],[.7,0],[.76,8],[.86,0]]}};It.heel={...It.kick,fz:[[0,.02],[.12,.03],[.2,.07],[.29,.17],[.4,.14],[.56,.03],[.72,0]],fr:[[0,4],[.14,0],[.29,-12],[.48,-4],[.76,0]],fp:[[0,0],[.12,2],[.22,-8],[.3,-20],[.44,-8],[.6,-4],[.74,7],[.84,0]],fq:[[0,-4],[.1,-16],[.19,-18],[.3,-6],[.46,0]]},It.ollie={fx:[[0,.06],[.12,.15],[.24,.25],[.34,.275],[.55,.22],[.8,.175],[1,.17]],fz:[[0,-.01],[.2,-.012],[.5,0]],fy:[[0,0],[.4,0],[1,0]],fr:[[0,16],[.18,15],[.36,8],[.7,0]],fp:[[0,3],[.14,9],[.28,5],[.45,0],[.8,3],[.95,0]],fq:[[0,-10],[.1,-28],[.22,-27],[.34,-8],[.46,0]],ff:[[0,0],[.12,9],[.3,0]],bx:[[0,-.325],[.14,-.31],[.35,-.255],[.6,-.21],[1,-.2]],bz:[[0,0],[1,0]],by:[[0,0],[.06,.004],[.16,.02],[.28,.012],[.4,0]],br:[[0,0],[1,0]],bp:[[0,26],[.12,26],[.3,12],[.48,0]],bq:[[0,0],[.1,-7],[.22,-9],[.4,0]],bf:[[0,24],[.12,20],[.3,6],[.45,0]]},It.shove={fx:[[0,.1],[.12,.115],[.3,.15],[.6,.175],[1,.17]],fz:[[0,-.01],[.3,.006],[.6,0]],fy:[[0,0],[.06,.01],[.16,.085],[.32,.165],[.55,.165],[.7,.1],[.8,.012],[.87,0]],fr:[[0,10],[.25,8],[.6,2],[.8,0]],fp:[[0,3],[.15,16],[.35,10],[.6,-4],[.74,6],[.85,0]],fq:[[0,-8],[.15,-10],[.35,0]],ff:[[0,0],[.1,12],[.22,0],[.72,0],[.78,7],[.88,0]],bx:[[0,-.325],[.1,-.32],[.22,-.285],[.45,-.225],[.76,-.2]],bz:[[0,0],[.08,.045],[.18,.115],[.28,.1],[.46,.035],[.66,0]],by:[[0,0],[.06,.004],[.15,.035],[.3,.15],[.52,.172],[.68,.11],[.78,.012],[.84,0]],br:[[0,0],[.16,20],[.4,8],[.7,0]],bp:[[0,26],[.12,34],[.26,24],[.5,2],[.7,8],[.83,0]],bq:[[0,0],[.12,10],[.26,6],[.45,0]],bf:[[0,24],[.1,26],[.2,4],[.3,0],[.72,0],[.77,8],[.87,0]]};for(let g of Object.values(It))for(let M in g)g[M]=Zt(g[M]);function Jt(g,M,S,z,B,{dopo:k={},presto:H=1}={}){let $={...g.c},[rt,d,w,U]=St[S]||St.ollie,C=d||w,N={...$,tf:0,tr:0,...M},Y=$.yaw,j=M.yaw??$.yaw+rt,J=$.spin+d,et=$.flip+w,pt=Gt=>({ax:$.ax+(N.ax-$.ax)*Gt,az:$.az+(N.az-$.az)*Math.min(1,Gt/H),tf:0,tr:0}),gt=Gt=>$.ay+(N.ay-$.ay)*Gt+4*z*Gt*(1-Gt),wt=Gt=>Y+(j-Y)*n(Gt/H),dt=Gt=>$.tilt+(N.tilt-$.tilt)*n(Gt),ot=(Gt,ae,Ft)=>Gt+(ae-Gt)*n(Ft/H),yt=C?.15:0,Ct=w<0?-1:w>0?1:0,Ut=32,zt=It.shove,Et=S==="roll"?null:U?It.kick:w?It[w<0?"kick":"heel"]:d?zt:It.ollie,Yt=$.fx>.28&&$.bx>-.16,Tt=["fx","fz","fy","fr","fp","fq","ff"],se=["bx","bz","by","br","bp","bq","bf"],oe={...Bt,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,...k},_e=Gt=>{let ae={},Ft=n(Gt/.16),pe=n((Gt-.6)/.4);if(!Et){for(let de of[...Tt,...se])ae[de]=$[de]+(oe[de]-$[de])*n(Gt);return ae}for(let[de,Wt]of[[Tt,se],[se,Tt]])de.forEach((Kt,Me)=>{let Oe=Et[Yt?Wt[Me]:Kt](Gt);if(Yt&&(Me===0||Me===3||Me===5)&&(Oe=-Oe),de===(Yt?Tt:se)&&d&&(Me===1||Me===3)){let Ge=zt[Kt](Gt);w?Oe+=zt[(Yt?Wt:de)[Me]](Gt)*Math.sign(d)*.8:Oe*=Math.sign(d)}let Ze=$[Kt]+(Oe-$[Kt])*Ft;ae[Kt]=Ze+(oe[Kt]-Ze)*pe});return U&&(ae.fz=Math.min(ae.fz,0)*1.25-.05*Math.sin(i*e(Gt/.8)),ae.fy+=.03*Math.sin(i*e(Gt/.85))),ae};for(let Gt=1;Gt<=Ut;Gt++){let Ft=Gt/Ut,pe=e(w&&!U?(Ft-.15)/.6:(Ft-.1)/.66),de=e(Ft/.32),Wt=C?n(e((Ft-.06)/.2))*(1-n(e((Ft-.7)/.16))):0,Kt=Math.sin(i*e((Ft-.08)/.5)),Me=$.pit*(1-n(Ft*(w&&!U?2.1:1.6)))+N.pit*n(e((Ft-.4)/(H-.4))),Oe=U?66*Math.sin(i*e((Ft-.06)/.66)):0;g.k(B/Ut,{...pt(Ft),ay:gt(Ft),cx:ot($.cx,N.cx,Ft),cy:ot($.cy,N.cy,Ft),cz:ot($.cz,N.cz,Ft),tilt:dt(Ft),yaw:wt(Ft),pit:Me,vert:Oe,lean:ot($.lean,N.lean,Ft),spin:$.spin+d*(pe*.86+n(pe)*.14),flip:$.flip+w*(pe*.88+n(pe)*.12),lift:yt*Wt+(U?.1*Wt:0),fx:ot($.fx,Gt===Ut?Bt.fx:.2,de)+(Ct?.1*Kt:0),fz:(U?-.2:Ct*.17)*Kt+(d&&!Ct?.1*Kt*Math.sign(d)*-1*.6:0),fy:(U?.16:.05)*Kt*(C?1:0),bx:ot($.bx,Bt.bx,e((Ft-.2)/.5)),bz:d?-Math.sign(-d)*.12*Kt:0,by:U?.1*Kt:0,lift:0,..._e(Ft),...Gt===Ut?{...Bt,lift:0,fp:0,fq:0,ff:0,bp:0,bq:0,bf:0,flip:et,spin:J,yaw:j,pit:N.pit,tf:N.tf,tr:N.tr,...k}:{}})}return g}let Le=(g,M)=>{let[,S,z,B]=St[M]||St.ollie;return g.pronto=!0,Object.assign(g.c,{bx:-.318,bp:8,bf:8},B?{fx:.05,fz:-.02,fr:24}:z<0?{fx:.06,fz:-.012,fr:26}:z>0?{fx:.075,fz:.02,fr:4}:S?{fx:.1,fz:-.004,fr:10,bz:.01,br:5}:{fx:.05,fz:-.008,fr:16}),g},Xt=(g,M,S=.16,z=Be,B=!1,k=0)=>{g.segna("stacca");let H=g.c,$=B?-1:1;return g.k(S*.55,{ax:H.ax+M*S*.55,az:H.az+k*S*.55,...g.pronto?{bp:26,bf:24,fp:3,fq:-9}:{fx:B?.33:.06,bx:B?-.1:-.325,...B?{fp:26,ff:24}:{fr:22,fq:-10,fp:3,fz:-.01,bp:26,bf:24}}}),g.k(S*.45,{ax:g.c.ax+M*S*.45,az:g.c.az+k*S*.45,pit:g.c.pit+$*z,cx:g.c.cx}),g},ve=1.05,xe=(g,M,S=.8,z=3,B=0)=>{g.segna("atterra",-.06);let k=g.c.yaw,H=Math.round(S/.05),$=Math.cos((g.base+k)*t)*M<0?-1:1;for(let rt=1;rt<=H;rt++){let d=rt*S/H,w=rt/H,U=B*(1-n(w)),C=B*.55*4*n(w)*(1-n(w))*$;g.k(S/H,{ax:g.c.ax+M*S/H*Math.cos(U*t),az:g.c.az+Math.abs(M)*S/H*Math.sin(Math.abs(U)*t),yaw:k-B*n(w),lean:z*Math.exp(-d*7)*Math.sin(d*26)+C})}return g},he=(g,M,S,z=0)=>{let B=g.c,k=s(s(s(s(r(1,g.base),r(2,B.tilt)),r(1,B.yaw)),r(2,B.pit)),r(0,B.lean)),H=o(k,[M-B.cx,S-B.cy,z-B.cz]);return g.k(1e-4,{cx:M,cy:S,cz:z,ax:B.ax+H[0],ay:B.ay+H[1],az:B.az+H[2]})},Ee=(g,M=-1)=>he(g,f.asse*M,-f.y),ye=g=>he(g,0,-f.ruota),Be=(()=>{let g=10,M=45;for(let S=0;S<30;S++){let z=(g+M)/2,B=r(2,z),k=l([0,f.r,0],c(o(B,[-f.asse,-f.y,0]),-1));Math.min(...u.filter(H=>H[3]==="tail").map(H=>l(k,o(B,H))[1]))>0?g=z:M=z}return g})();function Se(g,M){let S=P(0),z=ve*(g==="f"?-1:1),B=M==="double"?1.05:.92,k=-z*(.55+.16+B/2);Le(S,M).k(0,{ax:k}),S.k(.55,{ax:k+z*.55}),Ee(S),Xt(S,z),ye(S);let H=St[M],$=Math.abs(H[1])+Math.abs(H[2])+Math.abs(H[0])>400;return S.segna("aria",.1),Jt(S,{ax:S.c.ax+z*B-0,ay:0,pit:0},M,x(B),B),xe(S,z,.65,$?5:3)}function We(g,M,S,z,B,k){let H=["i",g,M,S.yaw,z,B].join();if(ut[H])return ut[H];let $=.2,rt=.36,d;for(let w=0;w<18;w++){let U=($+rt)/2;d=Nt(g,M,{...S,cx:z*U},[z>0?"nose":"tail","legno"],null,[B,0],k),Math.min(d.luci[z>0?"rf":"rr"],d.luci[z>0?"tf":"tr"])<.002?$=U:rt=U}return ut[H]=d}function Ne(g,M,S,z=M>0?180:0,B=S==="r"?.42:S==="b"?.4:b.cop){let k=S==="b",H=S==="V",$=!k&&!H,rt=(C,N,Y,j=[0,0])=>Nt(S,z,C,N,Y,j,B),d=k?-M*12:0,w=k?-M*5:0,U=(C,N,Y,j,J)=>{let et=10,pt=34,gt;for(let wt=0;wt<12;wt++){let dt=(et+pt)/2;gt=rt({...N,yaw:C*dt},Y,j,J),Math.min(gt.luci.rf,gt.luci.tf)>.015?pt=dt:et=dt}return gt};switch(g){case"5050":return rt({yaw:0,lean:w,cx:0,tf:d,tr:d},["tf","tr","rf","rr"]);case"50":return rt({yaw:0,lean:w,cx:-f.asse,tr:d},["tr","rr"],null,[15,0]);case"ng":return rt({yaw:0,lean:w,cx:f.asse,tf:d},["tf","rf"],null,[-14,0]);case"crook":return rt({yaw:-M*24,lean:-M*13,cx:f.asse,cz:M*.05,tf:-M*($?24:16)},["tf","rf"],["nose","legno"],[-34,-4]);case"over":return rt({yaw:M*24,lean:M*13,cx:f.asse,cz:-M*.05,tf:M*($?24:10)},["tf","rf"],["nose","legno"],[$?-34:-24,-4]);case"smith":return U(M,{lean:-M*10,cx:-f.asse,cz:M*.016,tr:k?-M*6:0},["tr","rr"],["legno"],[-32,-4]);case"feeble":return $?U(-M,{lean:M*7,cx:-f.asse,cz:-M*.016},["tr","rr"],["legno"],[-32,-4]):rt({yaw:-M*21,lean:0,cx:-f.asse,tr:k?-M*8:0},["tr","rr"],["rf"],[-6,12]);case"board":return $?rt({yaw:-M*90,cx:0},["legno"],null,[1.5,0]):rt({yaw:-M*90,cx:-.09},["legno"],["rf"],[2,26]);case"lip":return $?rt({yaw:M*90,cx:0},["legno"],null,[-1.5,0]):rt({yaw:M*90,cx:.09},["legno"],["rr"],[-26,-2]);case"nose":return We(S,z,{yaw:-M*90},1,-13,B);case"tail":return We(S,z,{yaw:M*90},-1,13,B);case"blunt":return We(S,z,{yaw:-M*90},-1,54,B);case"nb":return We(S,z,{yaw:M*90},1,-54,B)}}let Te={50:{bx:-.28},ng:{fx:.28},crook:{fx:.3},over:{fx:.3},smith:{bx:-.24,fx:.2},nose:{fx:.32,bx:-.12},tail:{bx:-.33,fx:.1},blunt:{bx:-.33,fx:.1},nb:{fx:.33,bx:-.1}},an=["board","lip","nose","tail","blunt","nb"];function on(g,M,S,z,B,k){let H=B==="f"?1:-1,$=an.includes(S),rt=St[M];if($&&rt[0]){let Wt={fs180:"ollie",bs180:"ollie",fs360:"ollie",bs360:"ollie",fsflip:"kick",bsflip:"kick",fsheel:"heel",bsheel:"heel",bigspin:Ne(S,H,z).yaw>0?"fshove":"shove",bigflip:Ne(S,H,z).yaw>0?"hard":"varial"}[M];rt=St[Wt],M=Wt}let d=P((H>0?180:0)-rt[0]),w=y[z],U=Math.round(Math.cos(d.base*t)),C=ve*1.1*U*(g==="f"?-1:1),N={...Ne(S,H,z)},Y=w,j=0;delete N.luci;let J=.42,et=rt[1]||rt[2]||["nb","blunt","lip"].includes(S)?.86:.74,pt=.95,gt=.5,wt=["feeble","smith"].includes(S)?.72:.8,dt=-(gt-j)/(J+.16+et*wt),ot=Math.atan2(-dt,Math.abs(C))/t*-H*(g==="f"?-1:1)*(Math.abs(rt[0])===180?-1:1),yt=L[z]+(k!=="roll"?-.28:S==="5050"?.2:$?.115:.03),Ct=Math.sign(C)*(yt-.02)-C*(J+.16+et+pt*.9);Le(d,M).k(0,{ax:Ct,az:gt,yaw:ot}),d.k(J,{ax:Ct+C*J,az:gt+dt*J}),Ee(d),Xt(d,C,.16,Be,!1,dt),ye(d),d.segna("aria",.1);let Ut=rt[0]+N.yaw;Jt(d,{ax:d.c.ax+C*et,ay:Y,az:j,...N,yaw:Ut},M,x(et),et,{dopo:Te[S]||{},presto:wt}),d.segna("sopra",-.08);let zt=d.c.ax,Et=Wt=>zt+C*(Wt-.1*Wt*Wt/pt),Yt=d.c;for(let Wt=1;Wt<=8;Wt++){let Kt=pt*Wt/8,Me=Math.exp(-Kt*6)*Math.sin(Kt*22);d.k(pt/8,{ax:Et(Kt),lean:Yt.lean+.5*Me,yaw:Ut+.3*Me,...k!=="roll"&&!Te[S]&&Wt>2?{bx:Yt.bx+(-.315-Yt.bx)*n((Wt-2)/5),fx:Yt.fx+(.07-Yt.fx)*n((Wt-2)/5)}:{}})}let Tt=C*.8;d.segna("esci");let se=St[k],oe=d.c.yaw-N.yaw,_e=oe+se[0];$&&k==="bs180"&&(_e=oe+Math.sign(N.yaw)*180),$&&N.yaw>0&&(k==="bigspin"||k==="bigflip")&&(_e=oe+180,k=k==="bigspin"?"fshove":"hard"),k!=="roll"&&d.k(.1,{ax:d.c.ax+Tt*.1,bx:-.33,fx:.08,pit:d.c.pit+(Math.abs(N.pit)>30?0:13)});let Gt=k==="roll"&&["ng","crook","over","smith","nose","nb"].includes(S),ae=k==="roll"?Gt?.66:.5:.84,Ft=13,pe=Math.abs(((_e-oe)%360+360)%360-180)<90,de=Ft*H*(g==="f"?-1:1)*(Math.abs(rt[0])===180?-1:1)*(pe?-1:1);return Jt(d,{ax:d.c.ax+Tt*ae,ay:0,az:j+Math.tan(Ft*t)*Math.abs(Tt)*ae+(j?.1:.08),yaw:_e+de,pit:0,lean:0,cx:0,cy:-f.ruota,cz:0},k,x(ae),ae),xe(d,Tt,.55,3,de)}function q(g,M,S,z){let B=St[M],k=P(-B[0]),H=Math.round(Math.cos(k.base*t)),$=ve*1.1*H*(g==="f"?-1:1),rt=S==="manual"?1:-1,d=.55,w=.66,U=1.25,C=Math.sign($)*(L.M+(z==="roll"?.02:-.3))-$*(d+.16+w+U)-rt*f.asse*0;Le(k,M).k(0,{ax:C}),k.k(d,{ax:C+$*d}),Ee(k),Xt(k,$),ye(k),k.segna("aria",.1),Jt(k,{ax:k.c.ax+$*w,ay:y.M+f.r,pit:rt*13,cx:-rt*f.asse,cy:-f.y},M,x(w),w,{presto:.85,dopo:rt>0?{bx:-.3}:{fx:.3}}),k.segna("sopra",-.08);let N=k.c.ax;for(let j=1;j<=6;j++)k.k(U/6,{ax:N+$*U*j/6,pit:rt*(13+[1.5,-1.5,1,-1,.5,0][j-1])});k.segna("esci"),z!=="roll"&&k.k(.1,{ax:k.c.ax+$*.1,pit:rt*13+15,bx:-.33});let Y=z==="roll"?.42:.76;return Jt(k,{ax:k.c.ax+$*Y,ay:0,pit:0,cx:0,cy:-f.ruota,yaw:k.c.yaw+St[z][0]},z,x(Y),Y),xe(k,$,.62)}let ln={vheel:()=>Se("r","vheel"),inward:()=>Se("r","inward"),double:()=>Se("r","double"),laser:()=>Se("r","laser"),imposs(){let g=Se("r","ollie"),M=g.K,S=M.findIndex(B=>B.pit===Be)+2,z=15;for(let B=S;B<S+z;B++){let k=e((B-S)/11);M[B].wrap=360*(k*.7+n(k)*.3),k>0&&k<1&&(M[B].lift=.02,M[B].fx=.17+.1*Math.sin(i*k),M[B].fy=.28*Math.sin(i*Math.min(1,k*1.1)),M[B].fz=-.14*Math.sin(i*k),M[B].by=.03,M[B].ay+=.1*Math.sin(i*k),M[B].pit*=1-k)}for(let B=S+z;B<M.length;B++)M[B].wrap=360;return g},onefoot(){let g=P(0),M=.95,S=-M*1.7;return g.k(0,{ax:S}),g.k(.6,{ax:S+M*.6,bx:-.3}),Ee(g),g.k(.35,{ax:g.c.ax+M*.35,pit:13}),g.k(.3,{ax:g.c.ax+M*.3,pit:14}),g.k(.35,{ax:g.c.ax+M*.35,pit:12,fx:.3,fy:.12,fz:.08}),g.k(.9,{ax:g.c.ax+M*.9,pit:14,fx:.33,fy:.14}),g.k(.35,{ax:g.c.ax+M*.35,pit:13,fx:.17,fy:0,fz:0}),g.k(.25,{ax:g.c.ax+M*.25,pit:0}),ye(g),xe(g,M,.6)},nocomply(){let g=P(0),M=.95,S=-M*1.55;g.k(0,{ax:S}),g.k(.7,{ax:S+M*.7});let z=g.c.ax+.42;g.k(.16,{ax:g.c.ax+M*.16,bx:-.33,fw:.5,fX:z,fY:.1,fZ:.2}),Ee(g),g.k(.14,{ax:g.c.ax+M*.14,pit:Be,fw:1,fX:z,fY:0,fZ:.22}),ye(g);let B=g.c;for(let k=1;k<=10;k++){let H=k/10;g.k(.075,{ax:B.ax+M*.75*H,ay:B.ay*(1-H)+4*.24*H*(1-H),pit:Be*(1-n(H*1.4)),spin:-180*n(H*1.15),lift:.13*Math.sin(i*e(H*1.1)),bx:-.33+.13*H,bz:-.1*Math.sin(i*H),fw:1-n(e((H-.45)/.5)),fY:.3*n(e((H-.35)/.5))})}return g.k(.03,{spin:-180,lift:0,fw:0,ax:g.c.ax+M*.03}),xe(g,M,.85)},boneless(){let g=P(0),M=.8,S=-M*1.5;g.k(0,{ax:S}),g.k(.6,{ax:S+M*.6});let z=g.c.ax+.5;g.k(.3,{ax:g.c.ax+M*.3,h:1,hx:.02,hz:.1,fw:.6,fX:z,fY:.06,fZ:.24}),Ee(g),g.k(.2,{ax:g.c.ax+M*.2,pit:22,fw:1,fY:0}),ye(g);let B=g.c;for(let k=1;k<=12;k++){let H=k/12;g.k(.085,{ax:B.ax+M*1.02*H,ay:B.ay*(1-H)+4*.5*H*(1-H),pit:22*(1-n(H*1.4)),lean:24*Math.sin(i*H),fw:1-n(e((H-.25)/.4)),fY:.45*n(e((H-.12)/.5)),h:1-n(e((H-.7)/.25))})}return xe(g,M,.85)},fastplant(){let g=P(0),M=.8,S=-M*1.9;g.k(0,{ax:S}),g.k(.6,{ax:S+M*.6}),Ee(g),Xt(g,M),ye(g);let z=g.c,B=z.ax+M*.85-.12;for(let k=1;k<=20;k++){let H=k/20,$=n(e((H-.16)/.22))*(1-n(e((H-.58)/.2)));g.k(.08,{ax:z.ax+M*1.6*H,ay:z.ay*(1-H)+.36*Math.sin(i*H)+.08*Math.sin(3*i*H)*-1,pit:Be*(1-n(H*4))+8*$,lean:16*$,bx:-.33+.13*n(H*2),h:n(e((H-.08)/.14))*(1-n(e((H-.78)/.15))),hx:.02,hz:.1,bw:$,bX:B,bY:0,bZ:.24})}return g.k(.06,{...Bt,ax:g.c.ax+M*.06}),xe(g,M,.8)},casper(){let g=P(0),M=.55,S=-.75;g.k(0,{ax:S}),g.k(.55,{ax:S+=M*.55}),Ee(g),Xt(g,M),ye(g);let z=g.c;for(let k=1;k<=10;k++){let H=k/10;g.k(.07,{ax:z.ax+M*.7*H,ay:z.ay*(1-H)+.22*4*H*(1-H)*.8,cy:-f.ruota+(f.ruota-.045)*H,pit:Be*(1-H)+19*H,flip:-180*n(H*1.1),lift:.1*Math.sin(i*H),cx:-.36*H})}g.k(.12,{fx:.12,fy:-0,lift:.012,bx:-.3}),g.k(1.2,{ax:g.c.ax+.1,pit:21});let B=g.c;for(let k=1;k<=9;k++){let H=k/9;g.k(.075,{ax:B.ax+M*.7*H+.3*H,ay:.3*4*H*(1-H),cy:-.043-(f.ruota-.043)*H,pit:21*(1-H),flip:-180-180*n(H*1.15),lift:.14*Math.sin(i*H),cx:-.36*(1-H)})}return g.k(.03,{flip:-360,lift:0,...Bt}),xe(g,M*1.4,.8)},primo(){let g=P(0),M=.6,S=-.75;g.k(0,{ax:S}),g.k(.55,{ax:S+=M*.55});for(let B=1;B<=9;B++){let k=B/9;g.k(.07,{ax:S+M*.4*k,ay:.3*k*(1-k)*4*.8,cy:-f.ruota*(1-k),cz:.104*k*0,flip:-90*n(k),lift:.03+.1*Math.sin(i*k)+.068*k,fz:-0})}g.K.slice(-9).forEach((B,k)=>{B.ay+=.108*(k+1)/9}),g.k(.05,{ay:.108,lift:.1}),g.k(1.2,{ax:g.c.ax+.08,ay:.108});let z=g.c;for(let B=1;B<=9;B++){let k=B/9;g.k(.08,{ax:z.ax+M*.72*k+.25*k,ay:.108*(1-k)+.28*4*k*(1-k),cy:-f.ruota*k,flip:-90-270*n(k*1.1),lift:.1*(1-k)+.1*Math.sin(i*k)})}return g.k(.03,{flip:-360,lift:0,...Bt}),xe(g,M*1.5,.8)}},be=(g,M,S)=>Math.atan2(S?g:-g,Math.max(.05,M))/t;function re(g,M,S,z,B={}){let k=S<M,H=m(Math.min(M,S)).p[1],$=B.v??.6,rt=B.vx||0,d=g.c,w=gt=>Math.sqrt($*$+2*p*Math.max(0,H-m(gt).p[1])),U=[M],C=M,N=.01;for(;k?C>S:C<S;)C+=(k?-1:1)*w(C)*N,U.push(C);U[U.length-1]=S;let Y=U.length-1,j=Y*N,J=Math.max(6,Math.round(j/.04)),et=B.yaw0??B.yaw??0,pt=B.yaw??et;for(let gt=g.K.length?1:0;gt<=J;gt++){let wt=gt/J,dt=wt*Y,ot=Math.min(Y-1,Math.floor(dt)),yt=U[ot]+(U[ot+1]-U[ot])*(dt-ot),Ct=m(yt),Ut=et+(pt-et)*n(e((wt-(B.da||0))/((B.a||1)-(B.da||0))));g.k(gt?j/J:0,{ax:k?z-rt*j*(1-wt):z+rt*j*wt,ay:Ct.p[1],az:Ct.p[2],tilt:Ct.t,yaw:Ut+be(rt,w(yt),!k),pit:0,lean:0,cx:0,cy:-f.ruota,cz:0,tf:0,tr:0})}return g}let Rt={};function Re(g,M){if(Rt[g+M])return Rt[g+M];let S=M*90,z=$=>{let rt=Ne($,M,"V");return{...rt,yaw:S+rt.yaw}},B=($,rt,d,w)=>Nt("V",90,$,rt,d,w,b.cop),k=($,rt,d)=>We("V",90,{yaw:$},rt,d,b.cop),H={...{rock:()=>B({yaw:0,cx:-.08},["legno"],["rf"],[2,26]),axle:()=>z("5050"),5050:()=>z("5050"),50:()=>z("50"),ng:()=>z("ng"),smith:()=>z("smith"),feeble:()=>z("feeble"),crook:()=>z("crook"),lip:()=>z("lip"),disaster:()=>z("lip"),tail_:()=>z("tail"),blunt_:()=>k(M*12,-1,62),nb_:()=>k(M*168,1,-62),feeblef:()=>B({yaw:S*.5,cx:-f.asse},["tr","rr"],["rf"],[-6,14]),tail:()=>k(M*180,-1,13),nose:()=>k(0,1,-13),pick:()=>B({yaw:0,cx:f.asse},["tf","rf"],null,[-12,0]),pivot:()=>B({yaw:M*180,cx:-f.asse},["tr","rr"],null,[15,0]),blunt:()=>k(0,-1,63),nb:()=>k(M*180,1,-63)}[g]()};return delete H.luci,Rt[g+M]=H}let qt={50:Te[50],ng:Te.ng,crook:Te.crook,tail_:Te.tail,blunt_:Te.blunt,nb_:Te.nb,tail:Te.tail,blunt:Te.blunt,nb:Te.nb,nose:Te.nose,pick:Te.ng,pivot:{bx:-.28},smith:Te.smith},ee=["5050","50","ng","smith","feeble","crook","lip","tail_","blunt_","nb_"];function R({c:g,sd:M=-1,fakie:S=!1,en:z="ollie",out:B="roll",fine:k,revert:H=0,pop:$=!1,gir:rt=0,poi:d=null,mano:w=null,tieni:U=.62}){let C=P(90),N=S?180*(rt?-Math.sign(rt):M):0,Y=Re(g,M),j=ee.includes(g),J=j?-M*.95:0,et=z!=="ollie"||$,pt=j?.95:U,gt=(j?.55+pt+.45:0)*J,wt=-gt/2,dt=et?.34:.16;if(delete Y.luci,re(C,2.1,dt,wt,{yaw:N,v:et?1:.6,vx:J}),et){let Gt=C.c;C.k(.1,{fx:.08,bx:-.33,pit:0,ax:Gt.ax,ay:Gt.ay+.02}),C.k(.06,{pit:22,ay:Gt.ay+.06})}C.segna("centro",z==="ollie"?.1:0);let yt=St[z],Ct=et?.72:.4,Ut=Y.yaw;S&&!["tail"].includes(g)&&(Ut=N+(rt||0),(j||g==="axle")&&(Ut=Y.yaw+Math.round((N-Y.yaw)/360)*360)),yt[0]&&(Ut=Y.yaw),Jt(C,{ax:wt+J*Ct*.7,ay:b.cop,az:0,tilt:0,...Y,yaw:Ut},z==="bigspin"?Ut-N>0?"fshove":"shove":z==="bigflip"?"varial":z,et?x(Ct):g==="blunt"?.12:.06,Ct,{dopo:qt[g]||{}}),w&&(C.K[C.K.length-1].h=0);let zt=C.c.ax;if(j?(C.k(pt*.5,{ax:zt+J*pt*.5,pit:C.c.pit+1.5}),C.k(pt*.5,{ax:zt+J*pt,pit:Y.pit})):(C.k(pt*.5,{pit:Y.pit+(g==="rock"?-3:1)}),C.k(pt*.5,{pit:Y.pit})),d){let Gt=Re(d,M),ae=Gt.yaw;C.k(.34,{...Gt,yaw:d==="tail"?M*180:ae,ax:C.c.ax+J*.15,...qt[d]||{}}),C.k(.5,{ax:C.c.ax})}C.segna("rientra");let Et=St[B],Yt=k??M*180,Tt=Yt,se=B!=="roll",oe=se?.78:g==="blunt_"||g==="nb_"?.66:.46,_e=m(se?.62:.42);if(se&&C.k(.12,{bx:-.33,fx:.08,pit:C.c.pit+(Math.abs(C.c.pit)>30?0:12)}),Jt(C,{ax:C.c.ax+J*oe*.6,ay:_e.p[1],az:_e.p[2],tilt:_e.t,yaw:Tt+be(J*.8,1.2,!0),pit:0,lean:0,cx:0,cy:-f.ruota,cz:0},B==="bigspin"?"shove":B,se?.34:["rock","lip","disaster","feeblef","frock"].includes(g)?.1:g==="blunt_"||g==="nb_"?.2:.06,oe),re(C,se?.62:.42,H?2.6:2.2,C.c.ax,{yaw0:Tt,yaw:Tt+(H?Math.sign(Tt||M)*180:0),da:.08,a:.62,v:1.2,vx:J*.8}),J){let Gt=C.K.map(Ft=>Ft.ax),ae=(Math.min(...Gt)+Math.max(...Gt))/2;C.K.forEach(Ft=>{Ft.ax-=ae})}return C}let v=g=>{let{corpo:M=0,en:S="ollie",fakie:z=!1,alto:B=.7,presa:k=null,piega:H={},piedi:$=null,revert:rt=0,lato:d=-1,sulTail:w=null,dx:U=.5}=g,C=P(90),N=z?180*(M?-Math.sign(M):1):0,Y=-Math.sign(M||0)*U,j=Math.sqrt(8*B/p),J=Math.sqrt(2*p*B)/.96,et=-Y*j/2,pt=St[S];re(C,2.1,.1,et,{yaw:N,v:J,vx:Y});let gt=C.c.yaw-N,wt=C.c,dt=26,ot=m(.12);C.k(.05,{bx:-.3,fx:.1,pit:6,ay:wt.ay+.06});let yt=C.c;C.segna("centro");for(let Ut=1;Ut<=dt;Ut++){let zt=Ut/dt,Et=Math.sin(i*zt),Yt=e((zt-.04)/(k?.42:.7)),Tt=pt[1]||pt[2]?n(e((zt-.03)/.1))*(1-n(e((zt-(k?.36:.62))/.1))):0,se=Math.sin(i*e(zt/(k?.42:.62))),oe=k?n(e((zt-(pt[1]||pt[2]?.4:.1))/.14))*(1-n(e((zt-.78)/.14))):0,_e=n(e((zt-.18)/.25))*(1-n(e((zt-.62)/.25))),Gt=Math.sign(pt[2]),ae={ax:yt.ax+Y*j*zt,ay:yt.ay+(ot.p[1]-yt.ay)*zt+4*B*zt*(1-zt),az:yt.az+(ot.p[2]-yt.az)*zt+.24*Et,tilt:yt.tilt+(ot.t-yt.tilt)*zt-(g.piano??18)*Et,yaw:N+gt*(1-zt)+be(Y,J,!0)*zt+M*(zt*.5+n(zt)*.5),pit:6*(1-n(zt*4))+(H.pit||0)*_e,lean:(H.lean||0)*_e,spin:pt[1]*(Yt*.86+n(Yt)*.14),flip:pt[2]*(Yt*.88+n(Yt)*.12),lift:.16*Tt,fx:.1+.07*n(zt*3)+(Gt?.1*se*Tt:0),fz:Gt*.16*se*Tt,fy:0,bx:-.3+.1*n(zt*3),bz:pt[1]?-.1*se*Tt:0,h:oe,hx:k?k[0]:0,hz:k?k[1]:.1};g.giu&&(ae.tilt+=g.giu*n(zt)),$&&Object.assign(ae,$(_e,ae)),Ut===dt&&Object.assign(ae,Bt,{lift:0,h:0,pit:0,lean:0,spin:pt[1],flip:pt[2]}),C.k(j/dt,ae)}if(g.giu&&C.K.slice(-1)[0].tilt,C.segna("rientra",-.18),w)return C;let Ct=N+M;return re(C,.12,rt?2.7:2.2,C.c.ax,{yaw0:Ct,yaw:Ct+(rt?Math.sign(M)*180:0),da:.12,a:.62,v:J,vx:Y}),g.giu&&C.K.forEach((Ut,zt)=>{zt>C.K.length-14&&(Ut.tilt+=g.giu)}),C},K=(g,M,S,z=-1,B=0,k={})=>{let H=v({...g,sulTail:!0}),$=H.K.length,rt=Re(M,z),d=H.c.yaw,w=Math.floor($-11),U=H.K[w],C=H.K[$-1].t-U.t;for(let J=w+1;J<$;J++){let et=(H.K[J].t-U.t)/C,pt=n(et),gt=H.K[J],wt=(ot,yt)=>ot+(yt-ot)*pt,dt=rt.yaw+Math.round((d-rt.yaw)/360)*360;gt.tilt=wt(gt.tilt,0),gt.pit=wt(gt.pit,rt.pit),gt.lean=wt(gt.lean,rt.lean||0),gt.yaw=wt(gt.yaw,dt),gt.cx=wt(0,rt.cx),gt.cy=wt(-f.ruota,rt.cy),gt.ax=gt.ax,gt.ay=wt(gt.ay,b.cop),gt.az=wt(gt.az,0),J===$-1&&Object.assign(gt,qt[M]||{},k)}Object.assign(H.c,H.K[$-1]),delete H.c.arco,delete H.c.t;let N=Math.round(H.c.yaw/180)*180;H.k(.3,{pit:rt.pit-2}),H.k(.3,{pit:rt.pit});let Y=m(.42),j=S??N;return Jt(H,{ay:Y.p[1],az:Y.p[2],tilt:Y.t,yaw:j,pit:0,lean:0,cx:0,cy:-f.ruota,cz:0},"roll",.1,.46),re(H,.42,2.2,H.c.ax,{yaw0:j,yaw:B?j-180:j,da:.1,a:.6,v:1.1}),H},mt=({sd:g=-1,presa:M=[.05,-.1],fine:S=null,piega:z=0,unPiede:B=!1,fakie:k=!1,giro:H=180,duePrese:$=!1})=>{let rt=P(90),d=k?180:0,w=30;re(rt,2.1,.16,0,{yaw:d,v:1.1}),rt.segna("centro");let U=rt.c,C=m(.3),N=S??g*H;for(let Y=1;Y<=w;Y++){let j=Y/w,J=n(e(j/.4))*(1-n(e((j-.62)/.38))),et=n(e((j-.04)/.14))*(1-n(e((j-.84)/.12)));rt.k(1.9/w,{ax:-g*.12*J,ay:U.ay+(C.p[1]-U.ay)*j+1*J,az:U.az+(C.p[2]-U.az)*j-.06*J+.1*Math.sin(i*j),tilt:U.tilt+88*J,pit:z*J,yaw:d+N*n(e((j-.3)/.45))-0,h:et,hx:M[0],hz:M[1],k:n(e((j-.1)/.12))*(1-n(e((j-.8)/.1))),kX:g*.1,kY:b.cop+.01,kZ:0,...B?{fy:.22*J,fx:.17+.16*J}:{}})}return rt.segna("rientra",-.3),re(rt,.3,2.2,0,{yaw:rt.c.yaw,v:1}),rt},ct=({corpo:g=-180,piede:M="f",presa:S=[.02,.1],alto:z=.42,su_:B=null,fine:k,arco:H=0})=>{let $=P(90),rt=24,d=M+"w",w=M+"X",U=M+"Y",C=M+"Z";re($,2.1,.3,0,{yaw:0,v:.9});let N=$.c,Y=m(.34),j=B?Re(B,-1):null;$.k(1e-4,{[w]:.16,[U]:b.H+.012,[C]:-.2}),$.segna("centro");let J=j?j.yaw:g;for(let et=1;et<=rt;et++){let pt=et/rt,gt=n(e((pt-.04)/.2))*(1-n(e((pt-.5)/.28))),wt=Math.sin(i*pt),dt=n(e((pt-.55)/.45)),ot=j?[0,b.cop,0]:Y.p;$.k(1.55/rt,{ax:-.05*wt,ay:N.ay+(ot[1]-N.ay)*pt+z*wt+.1*wt,az:N.az+(ot[2]-N.az)*pt+.26*wt,tilt:N.tilt+((j?0:Y.t)-N.tilt)*dt-12*wt,yaw:J*n(e((pt-.22)/.6)),pit:j?j.pit*dt:0,lean:H*wt,cx:j?j.cx*dt:0,cy:j?-f.ruota+(j.cy+f.ruota)*dt:-f.ruota,[d]:gt,h:n(e((pt-.03)/.14))*(1-n(e((pt-.8)/.15))),hx:S[0],hz:S[1],...et===rt&&j?qt[B]||{}:{}})}if($.segna("rientra",j?.5:-.3),j){$.k(.28,{pit:j.pit-2}),$.k(.28,{pit:j.pit});let et=m(.42);Jt($,{ay:et.p[1],az:et.p[2],tilt:et.t,yaw:k??J,pit:0,lean:0,cx:0,cy:-f.ruota,cz:0},"roll",.1,.46),re($,.42,2.2,0,{yaw:$.c.yaw,v:1.1})}else re($,.34,2.2,0,{yaw:$.c.yaw,v:1.1});return $},vt=[0,.1],bt=[.1,.1],st=[.02,-.1],lt=[.1,-.1],At=[-.08,-.1],kt=[-.4,0],F=[.4,0],at={"v-pump":()=>{let g=P(90);return re(g,3.1,.75,0,{yaw:0,v:.2}),g.segna("rientra"),re(g,.75,3.1,0,{yaw:0,v:.2}),g},"v-kickturn-b":()=>Mt(-1),"v-kickturn-f":()=>Mt(1),"sp-dropin":()=>{let g=P(90),M=Re("tail",1);g.k(0,{ay:b.cop,...M,...Te.tail,fx:.1,fy:0}),g.k(.7,{pit:M.pit+2}),g.segna("centro"),g.k(.25,{fx:.17,pit:M.pit+3});let S=g.c,z=m(.45);for(let B=1;B<=9;B++){let k=B/9;g.k(.05,{ay:S.ay+(z.p[1]-S.ay)*k*k,az:z.p[2]*k,tilt:z.t*n(k),pit:S.pit*(1-k),cx:S.cx*(1-n(k)),cy:S.cy+(-f.ruota-S.cy)*n(k),bx:-.33+.13*k})}return g.segna("rientra"),re(g,.45,4,0,{yaw:g.c.yaw,v:1.1}),g},"v-tail":()=>R({c:"tail",sd:1,fakie:!0,fine:180}),"sp-rock":()=>R({c:"rock",fine:0}),"sp-axle":()=>R({c:"axle"}),"v-nose":()=>R({c:"nose",fine:0}),"v-pivot":()=>R({c:"pivot"}),"v-rnr-b":()=>R({c:"rock",fine:-180}),"v-rnr-f":()=>R({c:"rock",fine:180}),"v-fakierock":()=>R({c:"rock",fakie:!0,gir:-180,fine:0,sd:-1,frk:1}),"v-slash-f":()=>Pt(1),"v-slash-b":()=>Pt(-1),"v-feeblefakie":()=>R({c:"feeblef",sd:1,fine:0}),"v-ollietofakie":()=>v({alto:.34}),"v-fakieollie":()=>v({fakie:!0,alto:.34}),"v-boneless":()=>ct({}),"sp-qblunt":()=>R({c:"blunt",fine:0}),"v-noseblunt":()=>R({c:"nb",sd:1,pop:!0,fine:180}),"v-ollie-f":()=>v({corpo:180,alto:.42}),"v-ollie-b":()=>v({corpo:-180,alto:.42}),"v-air-f":()=>v({corpo:180,presa:[-.04,.1],alto:.75}),"v-air-b":()=>v({corpo:-180,presa:st,alto:.75}),"v-texas":()=>ct({corpo:180,piede:"b",presa:kt,alto:.34}),"v-sweeper":()=>ct({corpo:-180,piede:"b",presa:F,alto:.4,su_:"tail",arco:34}),"v-nosepick":()=>{let g=R({c:"pick",fine:0,tieni:.9});return _t(g,F,.8,2.7),g},"v-indy":()=>v({corpo:-180,presa:vt,alto:.8}),"v-mute":()=>v({corpo:-180,presa:bt,alto:.8}),"v-lien":()=>v({corpo:180,presa:lt,alto:.8,piega:{pit:14}}),"v-method":()=>v({corpo:-180,presa:st,alto:.85,piega:{lean:62,pit:8}}),"v-stale":()=>v({corpo:180,presa:At,alto:.82}),"v-japan":()=>v({corpo:-180,presa:bt,alto:.85,piega:{lean:55,pit:-10}}),"sp-handplant":()=>mt({}),"v-invert-tuck":()=>mt({presa:bt,piega:26}),"v-invert-fakie":()=>mt({fine:0}),"v-invert-onefoot":()=>mt({unPiede:!0}),"v-invert-f":()=>mt({sd:1,presa:vt}),"v-eggplant":()=>mt({sd:-1,presa:vt}),"v-andrecht":()=>mt({sd:-1,presa:st,piega:-14}),"v-hohoplant":()=>{let g=mt({fine:0,piega:10});return g.due=1,g.K.forEach(M=>{M.h=0}),g},"v-elguerial":()=>mt({fakie:!0,fine:-360}),"v-miller":()=>mt({sd:1,presa:vt,fine:360}),"v-nocomply":()=>{let g=R({c:"tail",en:"shove",sd:1,fine:180}),M=.72;return g.K.forEach(S=>{S.fw=n(e((S.t-M)/.16))*(1-n(e((S.t-M-.52)/.24))),S.fX=.2,S.fY=b.H+.012+.16*n(e((S.t-M-.46)/.2)),S.fZ=-.24,S.fA=0}),g},"v-halfcab-b":()=>v({fakie:!0,corpo:-180,alto:.4}),"v-halfcab-f":()=>v({fakie:!0,corpo:180,alto:.4}),"v-fastplant":()=>ct({piede:"b",presa:vt,alto:.5}),"v-tailgrab":()=>v({corpo:-180,presa:kt,alto:.8,piega:{pit:14}}),"v-nosegrab":()=>v({corpo:-180,presa:F,alto:.8,piega:{pit:-14}}),"v-crailair":()=>v({corpo:180,presa:F,alto:.8,piega:{pit:-10,lean:14}}),"v-roast":()=>v({corpo:180,presa:[-.02,-.1],alto:.82,piega:{lean:-10}}),"v-bigspin":()=>v({corpo:-180,en:"shove",alto:.5}),"v-fsflip":()=>v({corpo:180,en:"kick",alto:.52}),"v-bsflip":()=>v({corpo:-180,en:"kick",alto:.52}),"v-lien-tail":()=>K({corpo:180,presa:lt,alto:.75},"tail",180,1),"v-air-tail":()=>K({corpo:-180,presa:st,alto:.75},"tail"),"v-bodyjar":()=>K({corpo:-180,presa:F,alto:.7,piega:{pit:14}},"tail"),"v-madonna":()=>K({corpo:180,presa:lt,alto:.8,piedi:g=>({fy:-.12*g,fz:.3*g,fx:.2})},"tail",180,1),"v-air-disaster":()=>K({corpo:-180,presa:st,alto:.75},"disaster"),"v-indy-disaster":()=>K({corpo:-180,presa:vt,alto:.75},"disaster"),"v-boneless-disaster":()=>ct({su_:"disaster"}),"v-boneless-tail":()=>ct({su_:"tail"}),"v-boneless-axle":()=>ct({su_:"axle",fine:-180}),"v-sweeper-disaster":()=>ct({piede:"b",presa:F,su_:"disaster",arco:34}),"v-fastplant-disaster":()=>ct({piede:"b",presa:vt,su_:"disaster",alto:.5}),"v-kick-indy":()=>v({corpo:-180,en:"kick",presa:vt,alto:.9}),"v-heel-indy":()=>v({corpo:-180,en:"heel",presa:vt,alto:.9}),"v-varial-indy":()=>v({corpo:-180,en:"varial",presa:vt,alto:.95}),"v-tre-indy":()=>v({corpo:-180,en:"tre",presa:vt,alto:1}),"v-kick-melon":()=>v({corpo:-180,en:"kick",presa:st,alto:.9}),"v-indy-360":()=>v({corpo:-360,presa:vt,alto:.95}),"v-cab-indy":()=>v({fakie:!0,corpo:-360,presa:vt,alto:.95}),"v-stale-360":()=>v({corpo:360,presa:At,alto:.95}),"v-540-tailgrab":()=>v({corpo:-540,presa:kt,alto:1.1}),"v-540-stale":()=>v({corpo:540,presa:At,alto:1.1}),"v-540-varial":()=>v({corpo:-540,en:"shove",presa:vt,alto:1.15,giu:0,piega:{lean:50}}),"v-540-kick":()=>v({corpo:-540,en:"kick",presa:bt,alto:1.2,piega:{lean:50}}),"v-720-varial":()=>v({corpo:-720,en:"shove",presa:vt,alto:1.25}),"v-judo":()=>v({corpo:-180,presa:st,alto:.85,piedi:g=>({fx:.17+.28*g,fz:.12*g,fy:.06*g})}),"v-airwalk":()=>v({corpo:-180,presa:F,alto:.95,piedi:g=>({fx:.17+.16*g,fz:-.26*g,fy:.02*g,bx:-.2-.1*g,bz:.28*g,by:.02*g})}),"v-benihana":()=>v({corpo:-180,presa:kt,alto:.9,piedi:g=>({bz:-.12*g,by:-.3*g,bx:-.22+.02*g})}),"v-bsvarial":()=>v({corpo:-180,en:"shove",presa:null,alto:.75}),"v-saranwrap":()=>v({corpo:-180,presa:F,alto:.9,piedi:(g,M)=>({fx:.2+.3*Math.sin(g*i),fz:.22*Math.sin(g*i*2),fy:.16*Math.sin(g*i)})}),"v-cab":()=>v({fakie:!0,corpo:-360,alto:.75}),"v-fscab":()=>v({fakie:!0,corpo:360,alto:.75}),"v-360-f":()=>v({corpo:360,alto:.75}),"v-360-b":()=>v({corpo:-360,alto:.75}),"v-fs540":()=>v({corpo:540,presa:[-.04,.1],alto:1.1}),"v-rodeo":()=>v({corpo:540,presa:lt,alto:1.2,piega:{lean:-110}}),"v-540":()=>v({corpo:-540,presa:bt,alto:1.15,piega:{lean:100}}),"v-720":()=>v({corpo:-720,presa:bt,alto:1.3,piega:{lean:40}}),"v-900":()=>v({corpo:-900,presa:vt,alto:1.45,piega:{lean:60}}),"v-1080":()=>v({corpo:-1080,presa:bt,alto:1.6,piega:{lean:30}}),"v-crail":()=>{let g=R({c:"tail_",sd:-1,pop:!0});return _t(g,F,1.1,2.9),g},"v-5050-tail":()=>R({c:"5050",sd:-1,poi:"tail",fine:-180}),"v-smith-tail":()=>R({c:"smith",sd:1,poi:"tail",fine:180}),"v-5050-50":()=>R({c:"5050",sd:1,poi:"50",fine:180}),"v-halfcab-disaster":()=>R({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-blunt":()=>R({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0}),"v-halfcab-axle":()=>R({c:"axle",fakie:!0,gir:-180,pop:!0,fine:180}),"v-halfcab-smith":()=>R({c:"smith",sd:1,fakie:!0,gir:180,pop:!0,fine:-180}),"v-ollie-f-revert":()=>v({corpo:180,alto:.42,revert:1}),"v-ollie-b-revert":()=>v({corpo:-180,alto:.42,revert:1}),"v-air-f-revert":()=>v({corpo:180,presa:[-.04,.1],alto:.75,revert:1}),"v-air-b-revert":()=>v({corpo:-180,presa:st,alto:.75,revert:1}),"v-indy-revert":()=>v({corpo:-180,presa:vt,alto:.8,revert:1}),"v-halfcab-disaster-revert":()=>R({c:"rock",fakie:!0,gir:-180,pop:!0,fine:0,revert:1}),"v-halfcab-blunt-shove":()=>R({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"shove"}),"v-halfcab-blunt-kick":()=>R({c:"blunt",fakie:!0,gir:-180,pop:!0,fine:0,out:"kick"})};function _t(g,M,S,z){g.K.forEach(B=>{B.h=n(e((B.t-S)/.2))*(1-n(e((B.t-z+.2)/.2))),B.hx=M[0],B.hz=M[1]})}function Mt(g){let M=P(90),S=-g*.35;re(M,3,.8,0,{yaw:0,v:.35,vx:S}),M.segna("centro"),Ee(M);let z={...M.c},B=16,k=g*180+be(S,.5,!0);for(let H=1;H<=B;H++){let $=H/B;M.k(.85/B,{ax:z.ax+S*.2*$,yaw:z.yaw+(k-z.yaw)*n($),pit:13*Math.sin(i*$)**.7,bx:-.2-.1*Math.sin(i*$)})}return ye(M),M.segna("rientra",-.1),re(M,.8+2*f.asse,3,M.c.ax,{yaw:g*180,v:.5,vx:S}),M}function Pt(g){let M=P(90),S=-g*1.15,z=18;re(M,2.6,.45,-S*.5,{yaw:0,v:1.5,vx:S}),M.segna("centro"),Ee(M);let B={...M.c},k=g*180+be(S,1.4,!0),H=Re("50",g),$=m(.45+2*f.asse*.8);for(let rt=1;rt<=z;rt++){let d=rt/z,w=n(e(d/.42))*(1-n(e((d-.62)/.38))),U=(C,N)=>C+(N-C)*d;M.k(1/z,{ax:B.ax+S*d,ay:U(B.ay,$.p[1]+f.r)+(b.cop+.06-U(B.ay,$.p[1]+f.r))*w*.92,az:U(B.az,$.p[2])*(1-.97*w),tilt:U(B.tilt,$.t)*(1-.55*w),yaw:B.yaw+(k-B.yaw)*(d*.5+n(d)*.5),pit:16*w,lean:g*-4*w,bx:-.2-.1*w})}return ye(M),M.segna("rientra",-.1),re(M,.55,2.7,M.c.ax,{yaw:g*180,v:1.5,vx:S}),M}let Lt={rock:["rock",-1,0],axle:["axle",-1],5050:["5050",1],"5050b":["5050",-1],50:["50",1],tail:["tail",1,180],nose:["nose",-1,0],blunt:["blunt",-1,0],nb:["nb",1,180],disaster:["disaster",-1],disasterf:["disaster",1],feeble:["feeble",-1],smith:["smith",1],lipslide:["lip",-1],nosegrindf:["ng",1],nosegrind:["ng",-1],tailslidef:["tail_",1],tailslide:["tail_",-1]},$t=(g,M)=>g[2]??M*180;function xt(g){if(at[g])return at[g]();let M=g.slice(2),S=M.match(/^(5050|50|smith|feeble|lipslide|nosegrind|tailslide|crook|disaster|bluntslide|nbslide)-([fb])$/);if(S){let N={lipslide:"lip",nosegrind:"ng",tailslide:"tail_",bluntslide:"blunt_",nbslide:"nb_"}[S[1]]||S[1],Y=S[2]==="f"?1:-1;return R({c:N,sd:Y,pop:["lip","tail_","disaster","blunt_","nb_"].includes(N)})}let z=M.match(/^(kick|heel|varial|tre|hard|shove)fakie$/);if(z)return v({en:z[1],alto:.5});let B=M.split("-"),k="ollie",H="roll",$=0,rt=["shove","kick","heel","varial","bigspin","bigflip","tre"];rt.includes(B[0])&&(k=B.shift()),B[B.length-1]==="revert"?($=1,B.pop()):rt.includes(B[B.length-1])&&B.length>1&&(H=B.pop());let d=Lt[B.join("-")];if(!d)throw new Error("rampa sconosciuta: "+g);let[w,U]=d,C=$t(d,U);return R({c:w,sd:U,en:k,out:H,fine:H==="bigspin"?C+(C?Math.sign(C):-1)*180:C,revert:$,fakie:w==="tail"&&k==="ollie",pop:["lip","tail_","disaster","nb"].includes(w)})}let ie=g=>{if(/^v-/.test(g)||["sp-dropin","sp-rock","sp-axle","sp-qblunt","sp-handplant"].includes(g))return"V";if(/^sp-/.test(g))return"F";let M=g.split("-");return M.length<4?M[2]?"M":"F":/manual/.test(M[2])?"M":M[2][0]};function Ht(g){let M=ie(g);if(M==="V")return{P:xt(g),s:M};if(/^sp-/.test(g)){let rt=ln[g.slice(3)](),d=rt.F;if(!d.some(w=>w.n==="aria")){let w=d.findIndex(U=>U.n==="atterra");d.splice(w,0,{n:"aria",t:Math.min(d[w].t-.4,d[w-1].t+.3+(w<2?.3:0))})}return{P:rt,s:M}}let[S,z,B,k,H="roll"]=g.split("-"),$=S==="s"||S==="n";return S={r:"r",s:"r",f:"f",n:"f"}[S],B?/manual/.test(B)?(k&&k!=="f"&&k!=="b"&&(H=k),{P:q(S,z,B,H),s:M,specchio:$}):{P:on(S,z,B.slice(1),B[0],k,H),s:M,specchio:$}:{P:Se(S,z),s:M,specchio:$}}function Dt(g,M){let S=Q(g,M.tav,...M.tau),z=0,B=null,k=(d,w,U)=>{for(let C of w){let N=Z(d,C),Y=V(g,N)-(U?C[3]:0);Y<z&&(z=Y,B=N)}};k(M.tav,u);for(let d of S)k(d,G),k(d,A,1);if(z>-.001)return null;let H=.002,$=[0,1,2].map(d=>{let w=[...B],U=[...B];return w[d]+=H,U[d]-=H,V(g,w)-V(g,U)}),rt=Math.hypot(...$)||1;return c($,-z/rt)}let jt=[-1,-.97,-.86,-.62,-.36,-.12,.14,.4,.64,.84,.95,1.04].map(g=>g*.148),Fe=[.0165,.0285,.0375,.041,.0405,.043,.048,.052,.052,.0435,.0305,.008],dn=[.03,.055,.078,.086,.088,.08,.064,.052,.045,.039,.032,.024],_s=(g,M)=>{let S=0;for(;S<jt.length-2&&jt[S+1]<M;)S++;return g[S]+(g[S+1]-g[S])*e((M-jt[S])/(jt[S+1]-jt[S]))},Fi=[];for(let g=-20;g<=20;g++)for(let M=-4;M<=4;M++){let S=g*.0202,z=M/4*T(S);Fi.push([S,D(S,z)+.0066,z],[S,D(S,z)-f.sotto,z])}function Oi(g,M,S){let z=a(g.q),B=o(g.q,[0,1,0]),k=o(M.tav.q,[0,1,0]),H=.006*n((.985-Math.abs(B[0]*k[0]+B[1]*k[1]+B[2]*k[2]))/.06),$=Math.tan((g.f||0)*t),rt=0,d=0,w=9,U=0,C=N=>{let Y=o(z,l(N,c(g.p,-1)));if(Y[2]<jt[0]||Y[2]>jt[11])return;let j=_s(Fe,Y[2]),J=Math.max(0,Y[2]-.055)*$-H,et=_s(dn,Y[2]);Math.abs(Y[0])>=j||Y[1]<=J+5e-4||Y[1]>=J+et||(rt=Math.max(rt,Y[1]-J),d=Math.max(d,J+et-Y[1]))};for(let N of Fi)C(Z(M.tav,N));for(let N of S){for(let Y of G)C(Z(N,Y));for(let Y of A)C(Z(N,Y))}return rt}let bi=.43,Ae=g=>{let M=Math.hypot(...g)||1;return c(g,1/M)},bn=(g,M)=>[g[1]*M[2]-g[2]*M[1],g[2]*M[0]-g[0]*M[2],g[0]*M[1]-g[1]*M[0]],cn=(g,M)=>g[0]*M[0]+g[1]*M[1]+g[2]*M[2];function Xn(g,M){g=Ae(g);let S=Ae(bn(g,M)),z=bn(S,g),B=[S,g,z],k=S[0]+g[1]+z[2],H;if(k>0){let $=Math.sqrt(k+1)*2;H=[(g[2]-z[1])/$,(z[0]-S[2])/$,(S[1]-g[0])/$,$/4]}else if(S[0]>g[1]&&S[0]>z[2]){let $=Math.sqrt(1+S[0]-g[1]-z[2])*2;H=[$/4,(g[0]+S[1])/$,(z[0]+S[2])/$,(g[2]-z[1])/$]}else if(g[1]>z[2]){let $=Math.sqrt(1+g[1]-S[0]-z[2])*2;H=[(g[0]+S[1])/$,$/4,(z[1]+g[2])/$,(z[0]-S[2])/$]}else{let $=Math.sqrt(1+z[2]-S[0]-g[1])*2;H=[(z[0]+S[2])/$,(z[1]+g[2])/$,$/4,(S[1]-g[0])/$]}return H}function rr(g,M,S,z){let B=[0,.082,-.08],k=g.length,H=g.map(ot=>[Z(ot.fr,B),Z(ot.re,B)]),$=z?ot=>ot:ot=>[ot[0],0,ot[2]],rt=g.map(ot=>[$(o(ot.fr.q,[0,0,1])),$(o(ot.re.q,[0,0,1]))]),d=(ot,yt)=>{let Ct=Math.max(.6,yt*M),Ut=Math.ceil(Ct*2.5);return ot.map((zt,Et)=>{let Yt=0,Tt=ot[0].map(()=>0);for(let se=-Ut;se<=Ut;se++){let oe=Math.exp(-.5*(se/Ct)**2),_e=ot[Math.max(0,Math.min(k-1,Et+se))];Yt+=oe;for(let Gt=0;Gt<Tt.length;Gt++)Tt[Gt]+=_e[Gt]*oe}return Tt.map(se=>se/Yt)})},w=H.map(([ot,yt])=>c(l(ot,yt),.5)),U=d(w,.085),C=d(rt.map(([ot,yt])=>l(Ae(ot),Ae(yt))),.06).map(Ae),N=d(H.map(([ot,yt])=>$(l(ot,c(yt,-1)))),.06),Y=[0,1].map(ot=>d(rt.map(yt=>Ae(yt[ot])),.05)),j=w[0][1],J=z?d(d(g.map(ot=>Ae(l(l(o(ot.fr.q,[0,.5,0]),o(ot.re.q,[0,.5,0])),[0,.42,0]))),.1).map(Ae),.05).map(Ae):g.map(()=>[0,1,0]),et=(S.find(ot=>ot.n==="stacca")||{t:.5}).t,pt=(S.find(ot=>ot.n==="atterra")||{t:9}).t,gt=(ot,yt,Ct,Ut)=>Math.exp(-(((ot-yt)/(ot<yt?Ct:Ut))**2)),wt=g.map((ot,yt)=>{let Ct=yt/M,Ut=U[yt][1]-j,zt=Ct-pt,Et=.092*gt(Ct,et+.03,.24,.1)-.025*gt(Ct,et+.24,.08,.12)+(zt>-.1?.122*Math.exp(-Math.max(0,zt-.13)*5.2)*Math.cos(Math.max(0,zt-.13)*7.5)*n((zt+.02)/.15):0)+.004*Math.sin(Ct*7.1),Yt=Ae(N[yt]),Tt=.055*gt(Ct,et+.1,.2,.16)-.03*gt(Ct,pt+.1,.12,.25);if(z){let se=.7-Et*.8;return l(l(U[yt],c(J[yt],se)),l(c(C[yt],-(.125+Et*.35)),c(Yt,-Tt)))}return[U[yt][0]-C[yt][0]*(.125+Et*.35)-Yt[0]*Tt,j+.765-Et+Ut*.6,U[yt][2]-C[yt][2]*(.125+Et*.35)-Yt[2]*Tt]}),dt=[0,1].map(ot=>{let yt=H[0][ot],Ct=[0,0,0],Ut=8,zt=1/M/Ut,Et=[[0,0,0]];Ct=c(l(H[Math.min(1,k-1)][ot],c(H[0][ot],-1)),M);for(let Yt=1;Yt<k;Yt++){for(let Tt=1;Tt<=Ut;Tt++){let se=l(c(H[Yt-1][ot],1-Tt/Ut),c(H[Yt][ot],Tt/Ut)),oe=c(l(H[Yt][ot],c(H[Yt-1][ot],-1)),M);for(let _e=0;_e<3;_e++)Ct[_e]+=(520*(se[_e]-yt[_e])+20*(oe[_e]-Ct[_e]))*zt,yt=yt.slice(),yt[_e]+=Ct[_e]*zt}Et.push(l(yt,c(H[Yt][ot],-1)))}return Et});g.forEach((ot,yt)=>{let Ct=C[yt],Ut=Ae(N[yt]),zt=yt/M,Et=.035*gt(zt,et+.36,.12,.22),Yt=Ae(l(l(J[yt],c(Ct,.26)),c(Ut,Et*-4)));ot.bu={p:l(wt[yt],c(J[yt],.02)),q:Xn(Yt,Ae(l(Ct,c(Yt,-cn(Ct,Yt)))))};for(let Tt of ot.mani){if(Tt.ferma||ot["av"+Tt.tipo[0]])continue;let se=Tt.tipo==="presa",oe=se?Tt.dx?-1:1:cn(l(Tt.p,c(wt[yt],-1)),Ut)>=0?1:-1,_e=l(l(l(wt[yt],c(Yt,.45)),c(Ut,oe*.17)),c(Ct,.09)),Gt=.3,ae=se?[0,-.002,.034]:[0,.018,-.028],Ft=se?[0,.05,.104]:[0,.052,.03],pe=Ae(l(Ft,c(ae,-1))),de=Math.hypot(...l(Ft,c(ae,-1)));if(se||(Tt.dx=oe<0),Tt.chiude<1){let qn=l(l(l(wt[yt],c(Ut,oe*.34)),c(Yt,.1)),c(Ct,.2)),hn=Tt.chiude;Tt.p=l(l(c(qn,1-hn),c(Tt.p,hn)),c(Ct,.1*Math.sin(i*hn)))}let Wt=[0,0,0,1],Kt,Me,Oe,Ze,Ge;for(let qn=0;qn<4;qn++){Kt=l(Tt.p,o(Tt.q,l(ae,c(o(Wt,pe),de)))),Oe=l(_e,c(Kt,-1));let hn=Math.hypot(...Oe);hn>Gt*1.97&&(Oe=c(Oe,Gt*1.97/hn),hn=Gt*1.97);let xn=c(Oe,1/hn);Ze=l(c(Ut,oe),c(Ct,.35)),Ze=Ae(l(Ze,c(xn,-cn(Ze,xn)))),Me=l(Kt,l(c(Oe,.5),c(Ze,Math.sqrt(Math.max(0,Gt*Gt-hn*hn/4))))),Ge=Ae(l(Me,c(Kt,-1)));let xs=o(a(Tt.q),Ge),oi=bn(pe,xs),uo=Math.hypot(...oi),Bh=Math.atan2(uo,cn(pe,xs)),zl=Math.min(Bh*.85,52*t);if(uo>1e-4){let fo=Math.sin(zl/2)/uo;Wt=[oi[0]*fo,oi[1]*fo,oi[2]*fo,Math.cos(zl/2)]}}let wi=Ae(l(l(Kt,Oe),c(Me,-1)));ot["pa"+Tt.tipo[0]]={p:l(Tt.p,o(Tt.q,ae)),q:s(Tt.q,Wt),s:Tt.s},ot["av"+Tt.tipo[0]]={p:Kt,q:Xn(Ge,Ae(l(Ze,c(Ge,-cn(Ze,Ge))))),s:Tt.s},ot["om"+Tt.tipo[0]]={p:Me,q:Xn(wi,Ae(l(Ze,c(wi,-cn(Ze,wi))))),s:Tt.s}}[["fr","sf","cf","of",1],["re","sr","cr","or",-1]].forEach(([Tt,se,oe,_e,Gt],ae)=>{let Ft=H[yt][ae],pe=l(l(wt[yt],c(Ut,Gt*.1)),c(J[yt],Gt*Et)),de=l(pe,c(Ft,-1)),Wt=Math.hypot(...de),Kt=bi*2*.988,Me=.34;Wt>Kt&&(de=c(de,Kt/Wt),pe=l(Ft,de),Wt=Kt),Wt<Me&&(de=c(de,Me/Wt),pe=l(Ft,de),Wt=Me);let Oe=c(de,1/Wt),Ze=1-Wt/(bi*2),Ge=l(l(c(Y[ae][yt],.75),c(Ct,.5)),c(Ut,Gt*(.2+Ze*.9)));Ge=Ae(l(Ge,c(Oe,-cn(Ge,Oe))));let wi=l(Ft,l(c(de,.5),c(Ge,Math.sqrt(Math.max(0,bi*bi-Wt*Wt/4))))),qn=Ae(l(wi,c(Ft,-1)));ot[se]={p:Ft,q:Xn(qn,Ae(l(Ge,c(qn,-cn(Ge,qn))))),f:Math.min(1,Math.max(0,(Ze-.02)/.32))};let hn=Ae(l(pe,c(wi,-1)));ot[oe]={p:wi,q:Xn(hn,Ae(l(Ge,c(hn,-cn(Ge,hn)))))};let xn=dt[ae][yt],xs=Math.hypot(...xn);xs>.03&&(xn=c(xn,.03/xs)),xn=[xn[0],xn[1]*.5,xn[2]];let oi=Ae(l(qn,c(xn,-5)));ot[_e]={p:l(Ft,xn),q:Xn(oi,Ae(l(Ge,c(oi,-cn(Ge,oi)))))}})})}function Bi(g,M=24,S){let{P:z,s:B,specchio:k}=Ht(g),H=z.K[z.K.length-1].t,$=Math.round(H*M),rt=[];for(let w=0;w<=$;w++)rt.push(Vt(z,w/M));let d=Math.round(M/6);for(let w=0;w<12;w++){let U=rt.map(C=>Dt(B,C));if(U.every(C=>!C))break;rt.forEach((C,N)=>{let Y=0,j=null;for(let J=-d;J<=d;J++)if(U[N+J]){let et=.5+.5*Math.cos(i*J/(d+1)),pt=Math.hypot(...U[N+J])*et;pt>Y&&(Y=pt,j=c(U[N+J],et))}if(j)for(let J of[C.tav,C.fr,C.re,...C.mani.filter(et=>et.tipo==="presa"&&!et.ferma)])J.p=l(J.p,j)})}for(let w of rt)[w.tf,w.tr]=Q(B,w.tav,...w.tau),delete w.tau;for(let w of["fr","re"])for(let U=0;U<6;U++){let C=rt.map(Y=>Oi(Y[w],Y,[Y.tf,Y.tr]));if(S&&S(w,U,C),Math.max(...C)<.0015)break;let N=Math.max(1,Math.round(M/14));rt.forEach((Y,j)=>{let J=0;for(let et=-N;et<=N;et++)C[j+et]>8e-4&&(J=Math.max(J,C[j+et]*(.5+.5*Math.cos(i*et/(N+1)))));J&&(Y[w].p=l(Y[w].p,c(o(Y[w].q,[0,1,0]),J)))})}for(let w of["fr","re"])for(let U=0;U<8;U++){let C=rt.map(dt=>Oi(dt[w],dt,[dt.tf,dt.tr])),N=C.map((dt,ot)=>dt>.006?ot:-1).filter(dt=>dt>=0);if(!N.length)break;let Y=N[0],j=N.filter((dt,ot)=>dt-Y<=ot+2),J=null;for(let dt of[[0,0,1],[0,0,-1],[0,1,0],[0,-1,0],[1,0,0],[-1,0,0],[0,.7,.7],[0,.7,-.7],[.7,.7,0],[-.7,.7,0],[0,-.7,.7],[0,-.7,-.7]]){let ot=0;for(let yt of j){let Ct=rt[yt],Ut=o(Ct.tav.q,dt),zt=.005;for(;zt<.3&&Oi({...Ct[w],p:l(Ct[w].p,c(Ut,zt))},Ct,[Ct.tf,Ct.tr])>.001;)zt+=.005;ot=Math.max(ot,zt)}(!J||ot<J[0])&&(J=[ot,dt])}let et=Math.max(2,Math.round(M/9)),[pt,gt]=J,wt=j[j.length-1];rt.forEach((dt,ot)=>{let yt=ot<Y?Y-ot:ot>wt?ot-wt:0;yt<=et&&(dt[w].p=l(dt[w].p,c(o(dt.tav.q,gt),pt*(.5+.5*Math.cos(i*yt/(et+1))))))}),S&&S(w,"lato "+gt+" "+pt.toFixed(3)+" fot "+Y+"-"+wt,C)}return rr(rt,M,z.F,B==="V"),{k:g,s:B,specchio:!!k,fps:M,durata:H,fasi:z.F,f:rt}}return{dentro:Oi,film:Bi,passi:g=>{let{P:M,s:S,specchio:z}=Ht(g);return{s:S,specchio:!!z,durata:M.K[M.K.length-1].t,fasi:M.F,fakie:Math.round(M.c.yaw/180)%2===0}},fuori:V,luci:ft,trucks:Q,appoggia:Nt,GR:Ne,COP:Re,LEGNO:u,pista:Ht,posa:Vt,T:f,Q:b,H:y,GIRI:St,scena:ie,qm:s,qa:r,qv:o}})});var P0={};Xh(P0,{film:()=>I0,mostra:()=>C0});var pc=0,Xo=1,mc=2;var Xs=1,fa=2,hs=3,xi=0,nn=1,Mn=2,Pi=0,us=1,qo=2,Yo=3,Zo=4,gc=5;var Li=100,_c=101,xc=102,vc=103,yc=104,Mc=200,Sc=201,bc=202,wc=203,Jo=204,$o=205,Tc=206,Ac=207,Ec=208,Rc=209,Cc=210,Ic=211,Pc=212,Lc=213,Dc=214,Ur=0,Fr=1,Or=2,ts=3,Br=4,zr=5,kr=6,Vr=7,Ko=0,Nc=1,Uc=2,Vn=0,Qo=1,jo=2,tl=3,el=4,nl=5,qs=6,il=7;var sl=300,ii=301,vi=302,Ys=303,Zs=304,es=1e3,Un=1001,Gr=1002,Ue=1003,da=1004;var rl=1005;var Qe=1006,Fc=1007;var Di=1008;var fn=1009,al=1010,ol=1011,fs=1012,pa=1013,In=1014,Sn=1015,Pn=1016,ma=1017,ga=1018,Ni=1020,ll=35902,cl=35899,hl=1021,ul=1022,Ln=1023,Bn=1026,Gn=1027,fl=1028,_a=1029,yi=1030,xa=1031;var va=1033,Js=33776,$s=33777,Ks=33778,Qs=33779,ya=35840,Ma=35841,Sa=35842,ba=35843,wa=36196,Ta=37492,Aa=37496,Ea=37488,Ra=37489,js=37490,Ca=37491,Ia=37808,Pa=37809,La=37810,Da=37811,Na=37812,Ua=37813,Fa=37814,Oa=37815,Ba=37816,za=37817,ka=37818,Va=37819,Ga=37820,Ha=37821,Wa=36492,Xa=36494,qa=36495,Ya=36283,Za=36284,tr=36285,Ja=36286;var bs=2300,Hr=2301,Lr=2302,Bo=2303,zo=2400,ko=2401,Vo=2402;var Oc=3200;var $a=0,Bc=1,si="",Je="srgb",ws="srgb-linear",Ts="linear",we="srgb";var Dr=7680;var zc=519,kc=512,Vc=513,Gc=514,dl=515,Hc=516,Wc=517,pl=518,ml=519,Xc=35044,Ka=35048;var gl="300 es",yn=2e3,ns=2001;function Zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jh={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jh.Float16Array=Float16Array);function $h(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function is(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qc(){let i=is("canvas");return i.style.display="block",i}var Vl={},ss=null;function _l(...i){let t="THREE."+i.shift();ss?ss("log",t,...i):console.log(t,...i)}function Yc(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function te(...i){i=Yc(i);let t="THREE."+i.shift();if(ss)ss("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Qt(...i){i=Yc(i);let t="THREE."+i.shift();if(ss)ss("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fn(...i){let t=i.join(" ");t in Vl||(Vl[t]=!0,te(...i))}function Zc(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jc={[Ur]:Ur,[Or]:kr,[Br]:Br,[ts]:zr,[Fr]:Fr,[kr]:Or,[Vr]:Vr,[zr]:ts},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var po=Math.PI/180,Wr=180/Math.PI;function er(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Kh(i,t){return(i%t+t)%t}function mo(i,t,e){return(1-e)*i+e*t}function Qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ue=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],p=r[a+0],x=r[a+1],y=r[a+2],b=r[a+3];if(f!==b||l!==p||c!==x||h!==y){let m=l*p+c*x+h*y+f*b;m<0&&(p=-p,x=-x,y=-y,b=-b,m=-m);let _=1-o;if(m<.9995){let E=Math.acos(m),P=Math.sin(E);_=Math.sin(_*E)/P,o=Math.sin(o*E)/P,l=l*_+p*o,c=c*_+x*o,h=h*_+y*o,f=f*_+b*o}else{l=l*_+p*o,c=c*_+x*o,h=h*_+y*o,f=f*_+b*o;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],p=r[a+1],x=r[a+2],y=r[a+3];return t[e]=o*y+h*f+l*x-c*p,t[e+1]=l*y+h*p+c*f-o*x,t[e+2]=c*y+h*x+o*p-l*f,t[e+3]=h*y-o*f-l*p-c*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),p=l(n/2),x=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*x*y,this._y=c*x*f-p*h*y,this._z=c*h*y+p*x*f,this._w=c*h*f-p*x*y;break;case"YXZ":this._x=p*h*f+c*x*y,this._y=c*x*f-p*h*y,this._z=c*h*y-p*x*f,this._w=c*h*f+p*x*y;break;case"ZXY":this._x=p*h*f-c*x*y,this._y=c*x*f+p*h*y,this._z=c*h*y+p*x*f,this._w=c*h*f-p*x*y;break;case"ZYX":this._x=p*h*f-c*x*y,this._y=c*x*f+p*h*y,this._z=c*h*y-p*x*f,this._w=c*h*f+p*x*y;break;case"YZX":this._x=p*h*f+c*x*y,this._y=c*x*f+p*h*y,this._z=c*h*y-p*x*f,this._w=c*h*f-p*x*y;break;case"XZY":this._x=p*h*f-c*x*y,this._y=c*x*f-p*h*y,this._z=c*h*y+p*x*f,this._w=c*h*f+p*x*y;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=n+o+f;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(h-l)*x,this._y=(r-c)*x,this._z=(a-s)*x}else if(n>o&&n>f){let x=2*Math.sqrt(1+n-o-f);this._w=(h-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+c)/x}else if(o>f){let x=2*Math.sqrt(1+o-n-f);this._w=(r-c)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+h)/x}else{let x=2*Math.sqrt(1+f-n-o);this._w=(a-s)/x,this._x=(r+c)/x,this._y=(l+h)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},go=new tt,Gl=new je,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],p=n[2],x=n[5],y=n[8],b=s[0],m=s[3],_=s[6],E=s[1],P=s[4],I=s[7],D=s[2],T=s[5],u=s[8];return r[0]=a*b+o*E+l*D,r[3]=a*m+o*P+l*T,r[6]=a*_+o*I+l*u,r[1]=c*b+h*E+f*D,r[4]=c*m+h*P+f*T,r[7]=c*_+h*I+f*u,r[2]=p*b+x*E+y*D,r[5]=p*m+x*P+y*T,r[8]=p*_+x*I+y*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,p=o*l-h*r,x=c*r-a*l,y=e*f+n*p+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=f*b,t[1]=(s*c-h*n)*b,t[2]=(o*n-s*a)*b,t[3]=p*b,t[4]=(h*e-s*l)*b,t[5]=(s*r-o*e)*b,t[6]=x*b,t[7]=(n*l-c*e)*b,t[8]=(a*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_o.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_o.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_o.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_o=new ne,Hl=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tu(){let i={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===we&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===we&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ws]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:we,toXYZ:Hl,fromXYZ:Wl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var me=tu();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zi,Xr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zi===void 0&&(zi=is("canvas")),zi.width=t.width,zi.height=t.height;let s=zi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},eu=0,rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xo(s[a].image)):r.push(xo(s[a]))}else r=xo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var nu=0,vo=new tt,tn=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Un,s=Un,r=Qe,a=Di,o=Ln,l=fn,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=er(),this.name="",this.source=new rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case Un:t.x=t.x<0?0:1;break;case Gr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case Un:t.y=t.y<0?0:1;break;case Gr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=sl;tn.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],x=l[5],y=l[9],b=l[2],m=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-b)<.01&&Math.abs(y-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+b)<.1&&Math.abs(y+m)<.1&&Math.abs(c+x+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,I=(x+1)/2,D=(_+1)/2,T=(h+p)/4,u=(f+b)/4,A=(y+m)/4;return P>I&&P>D?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=T/n,r=u/n):I>D?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=T/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=u/r,s=A/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-y)*(m-y)+(f-b)*(f-b)+(p-h)*(p-h));return Math.abs(E)<.001&&(E=1),this.x=(m-y)/E,this.y=(f-b)/E,this.z=(p-h)/E,this.w=Math.acos((c+x+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qr=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},As=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yr=class extends tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var De=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,p,x,y,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,p,x,y,b,m)}set(t,e,n,s,r,a,o,l,c,h,f,p,x,y,b,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=f,_[14]=p,_[3]=x,_[7]=y,_[11]=b,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ki.setFromMatrixColumn(t,0).length(),r=1/ki.setFromMatrixColumn(t,1).length(),a=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=a*h,x=a*f,y=o*h,b=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=x+y*c,e[5]=p-b*c,e[9]=-o*l,e[2]=b-p*c,e[6]=y+x*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,x=l*f,y=c*h,b=c*f;e[0]=p+b*o,e[4]=y*o-x,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=x*o-y,e[6]=b+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,x=l*f,y=c*h,b=c*f;e[0]=p-b*o,e[4]=-a*f,e[8]=y+x*o,e[1]=x+y*o,e[5]=a*h,e[9]=b-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,x=a*f,y=o*h,b=o*f;e[0]=l*h,e[4]=y*c-x,e[8]=p*c+b,e[1]=l*f,e[5]=b*c+p,e[9]=x*c-y,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,x=a*c,y=o*l,b=o*c;e[0]=l*h,e[4]=b-p*f,e[8]=y*f+x,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=x*f+y,e[10]=p-b*f}else if(t.order==="XZY"){let p=a*l,x=a*c,y=o*l,b=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+b,e[5]=a*h,e[9]=x*f-y,e[2]=y*f-x,e[6]=o*h,e[10]=b*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(iu,t,su)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),li.crossVectors(n,pn),li.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),li.crossVectors(n,pn)),li.normalize(),or.crossVectors(pn,li),s[0]=li.x,s[4]=or.x,s[8]=pn.x,s[1]=li.y,s[5]=or.y,s[9]=pn.y,s[2]=li.z,s[6]=or.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],p=n[9],x=n[13],y=n[2],b=n[6],m=n[10],_=n[14],E=n[3],P=n[7],I=n[11],D=n[15],T=s[0],u=s[4],A=s[8],G=s[12],L=s[1],V=s[5],W=s[9],O=s[13],X=s[2],Z=s[6],nt=s[10],Q=s[14],ft=s[3],it=s[7],ut=s[11],Nt=s[15];return r[0]=a*T+o*L+l*X+c*ft,r[4]=a*u+o*V+l*Z+c*it,r[8]=a*A+o*W+l*nt+c*ut,r[12]=a*G+o*O+l*Q+c*Nt,r[1]=h*T+f*L+p*X+x*ft,r[5]=h*u+f*V+p*Z+x*it,r[9]=h*A+f*W+p*nt+x*ut,r[13]=h*G+f*O+p*Q+x*Nt,r[2]=y*T+b*L+m*X+_*ft,r[6]=y*u+b*V+m*Z+_*it,r[10]=y*A+b*W+m*nt+_*ut,r[14]=y*G+b*O+m*Q+_*Nt,r[3]=E*T+P*L+I*X+D*ft,r[7]=E*u+P*V+I*Z+D*it,r[11]=E*A+P*W+I*nt+D*ut,r[15]=E*G+P*O+I*Q+D*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],x=t[14],y=t[3],b=t[7],m=t[11],_=t[15],E=l*x-c*p,P=o*x-c*f,I=o*p-l*f,D=a*x-c*h,T=a*p-l*h,u=a*f-o*h;return e*(b*E-m*P+_*I)-n*(y*E-m*D+_*T)+s*(y*P-b*D+_*u)-r*(y*I-b*T+m*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],x=t[11],y=t[12],b=t[13],m=t[14],_=t[15],E=e*o-n*a,P=e*l-s*a,I=e*c-r*a,D=n*l-s*o,T=n*c-r*o,u=s*c-r*l,A=h*b-f*y,G=h*m-p*y,L=h*_-x*y,V=f*m-p*b,W=f*_-x*b,O=p*_-x*m,X=E*O-P*W+I*V+D*L-T*G+u*A;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/X;return t[0]=(o*O-l*W+c*V)*Z,t[1]=(s*W-n*O-r*V)*Z,t[2]=(b*u-m*T+_*D)*Z,t[3]=(p*T-f*u-x*D)*Z,t[4]=(l*L-a*O-c*G)*Z,t[5]=(e*O-s*L+r*G)*Z,t[6]=(m*I-y*u-_*P)*Z,t[7]=(h*u-p*I+x*P)*Z,t[8]=(a*W-o*L+c*A)*Z,t[9]=(n*L-e*W-r*A)*Z,t[10]=(y*T-b*I+_*E)*Z,t[11]=(f*I-h*T-x*E)*Z,t[12]=(o*G-a*V-l*A)*Z,t[13]=(e*V-n*G+s*A)*Z,t[14]=(b*P-y*D-m*E)*Z,t[15]=(h*D-f*P+p*E)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,p=r*c,x=r*h,y=r*f,b=a*h,m=a*f,_=o*f,E=l*c,P=l*h,I=l*f,D=n.x,T=n.y,u=n.z;return s[0]=(1-(b+_))*D,s[1]=(x+I)*D,s[2]=(y-P)*D,s[3]=0,s[4]=(x-I)*T,s[5]=(1-(p+_))*T,s[6]=(m+E)*T,s[7]=0,s[8]=(y+P)*u,s[9]=(m-E)*u,s[10]=(1-(p+b))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ki.set(s[0],s[1],s[2]).length(),o=ki.set(s[4],s[5],s[6]).length(),l=ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wn.copy(this);let c=1/a,h=1/o,f=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=yn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),p=(e+t)/(e-t),x=(n+s)/(n-s),y,b;if(l)y=r/(a-r),b=a*r/(a-r);else if(o===yn)y=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ns)y=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=yn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),p=-(e+t)/(e-t),x=-(n+s)/(n-s),y,b;if(l)y=1/(a-r),b=a/(a-r);else if(o===yn)y=-2/(a-r),b=-(a+r)/(a-r);else if(o===ns)y=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=y,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ki=new tt,wn=new De,iu=new tt(0,0,0),su=new tt(1,1,1),li=new tt,or=new tt,pn=new tt,Xl=new De,ql=new je,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,x),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ql.setFromEuler(this),this.setFromQuaternion(ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ru=0,Yl=new tt,Vi=new je,Yn=new De,lr=new tt,vs=new tt,au=new tt,ou=new je,Zl=new tt(1,0,0),Jl=new tt(0,1,0),$l=new tt(0,0,1),Kl={type:"added"},lu={type:"removed"},Gi={type:"childadded",child:null},yo={type:"childremoved",child:null},Mo=!0,So=!0,un=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new tt,e=new jn,n=new je,s=new tt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new ne}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Mo,this.matrixWorldAutoUpdate=So,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Zl,t)}rotateY(t){return this.rotateOnAxis(Jl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zl,t)}translateY(t){return this.translateOnAxis(Jl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lr.copy(t):lr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(vs,lr,this.up):Yn.lookAt(lr,vs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lu),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),p=a(t.skeletons),x=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),So=t}};un.DEFAULT_UP=new tt(0,1,0);var On=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},cu={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,n),_=this._getHandJoint(c,b);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),x=.02,y=.005;c.inputState.pinching&&p>x+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=x-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cu)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Ti={h:0,s:0,l:0};function bo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var fe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=Kh(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bo(a,r,t+1/3),this.g=bo(a,r,t),this.b=bo(a,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=$c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return me.workingToColorSpace(qe.copy(this),t),Math.round(ge(qe.r*255,0,255))*65536+Math.round(ge(qe.g*255,0,255))*256+Math.round(ge(qe.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Je){me.workingToColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(Ti),Tn.s===0&&(Tn.h=Ti.h),Ti.s===0&&(Ti.h=Tn.h);let n=mo(Tn.h,Ti.h,e),s=mo(Tn.s,Ti.s,e),r=mo(Tn.l,Ti.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new fe;fe.NAMES=$c;var Rs=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},An=new tt,Zn=new tt,wo=new tt,Jn=new tt,Hi=new tt,Wi=new tt,Ql=new tt,To=new tt,Ao=new tt,Eo=new tt,Ro=new Ie,Co=new Ie,Io=new Ie,Cs=class i{constructor(t=new tt,e=new tt,n=new tt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Zn.subVectors(n,e),wo.subVectors(t,e);let a=An.dot(An),o=An.dot(Zn),l=An.dot(wo),c=Zn.dot(Zn),h=Zn.dot(wo),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let p=1/f,x=(c*l-o*h)*p,y=(a*h-o*l)*p;return r.set(1-x-y,y,x)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ro.setScalar(0),Co.setScalar(0),Io.setScalar(0),Ro.fromBufferAttribute(t,e),Co.fromBufferAttribute(t,n),Io.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ro,r.x),a.addScaledVector(Co,r.y),a.addScaledVector(Io,r.z),a}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Zn.subVectors(t,e),An.cross(Zn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hi.subVectors(s,n),Wi.subVectors(r,n),To.subVectors(t,n);let l=Hi.dot(To),c=Wi.dot(To);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,s);let h=Hi.dot(Ao),f=Wi.dot(Ao);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hi,a);Eo.subVectors(t,r);let x=Hi.dot(Eo),y=Wi.dot(Eo);if(y>=0&&x<=y)return e.copy(r);let b=x*c-l*y;if(b<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(n).addScaledVector(Wi,o);let m=h*y-x*f;if(m<=0&&f-h>=0&&x-y>=0)return Ql.subVectors(r,s),o=(f-h)/(f-h+(x-y)),e.copy(s).addScaledVector(Ql,o);let _=1/(m+b+p);return a=b*_,o=p*_,e.copy(n).addScaledVector(Hi,a).addScaledVector(Wi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new tt(1/0,1/0,1/0),e=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(t.matrixWorld),this.union(cr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ys),hr.subVectors(this.max,ys),Xi.subVectors(t.a,ys),qi.subVectors(t.b,ys),Yi.subVectors(t.c,ys),!Po(hu,Xi,qi,Yi,hr)))return!1;ci.subVectors(qi,Xi),hi.subVectors(Yi,qi),Ai.subVectors(Xi,Yi);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ai.z,Ai.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ai.z,0,-Ai.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ai.y,Ai.x,0];return Po(e,Xi,qi,Yi,hr)?(ur.crossVectors(ci,hi),e=[ur.x,ur.y,ur.z],Po(e,Xi,qi,Yi,hr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],En=new tt,cr=new fi,Xi=new tt,qi=new tt,Yi=new tt,ci=new tt,hi=new tt,Ai=new tt,ys=new tt,hr=new tt,ur=new tt,Ei=new tt,hu=[1,0,0,0,1,0,0,0,1];function Po(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ei.fromArray(i,r);let o=s.x*Math.abs(Ei.x)+s.y*Math.abs(Ei.y)+s.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ze=new tt,fr=new ue,uu=0,He=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.array)}};var Is=class extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ps=class extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ke=class extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}},fu=new fi,Ms=new tt,Lo=new tt,os=class{constructor(t=new tt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);let e=Ms.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ms,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Lo)),this.expandByPoint(Ms.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},du=0,vn=new De,Do=new un,Zi=new tt,mn=new fi,Ss=new fi,Dn=new tt,dr=new tt,pr=new tt,Cn=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?Ps:Is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return Do.lookAt(t),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(dr.addVectors(this.boundingBox.min,mn.min),pr.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(dr),this.boundingBox.expandByPoint(pr)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(dr.addVectors(mn.min,Ss.min),pr.addVectors(mn.max,Ss.max),mn.expandByPoint(dr),mn.expandByPoint(pr)):(mn.expandByPoint(Ss.min),mn.expandByPoint(Ss.max))}mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Dn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dn.fromBufferAttribute(o,c),l&&(Zi.fromBufferAttribute(t,c),Dn.add(Zi)),s=Math.max(s,n.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new tt,l[G]=new tt;let h=new tt,f=new tt,p=new tt,x=new ue,y=new ue,b=new ue,m=new tt,_=new tt;function E(G,L,V){c[G]=c[L]=c[V]=1,h.fromBufferAttribute(n,G),f.fromBufferAttribute(n,L),p.fromBufferAttribute(n,V),x.fromBufferAttribute(r,G),y.fromBufferAttribute(r,L),b.fromBufferAttribute(r,V),f.sub(h),p.sub(h),y.sub(x),b.sub(x);let W=1/(y.x*b.y-b.x*y.y);isFinite(W)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(p,-y.y).multiplyScalar(W),_.copy(p).multiplyScalar(y.x).addScaledVector(f,-b.x).multiplyScalar(W),o[G].add(m),o[L].add(m),o[V].add(m),l[G].add(_),l[L].add(_),l[V].add(_))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let G=0,L=P.length;G<L;++G){let V=P[G],W=V.start,O=V.count;for(let X=W,Z=Math.min(t.count,W+O);X<Z;X+=3)E(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let I=new tt,D=new tt,T=new tt,u=new tt;function A(G){T.fromBufferAttribute(s,G),u.copy(T);let L=o[G];I.copy(L),I.sub(T.multiplyScalar(T.dot(L))).normalize(),I.lengthSq()===0&&(Math.abs(u.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(u,I).normalize()),D.crossVectors(u,L);let W=D.dot(l[G])<0?-1:1;a.setXYZW(G,I.x,I.y,I.z,W)}for(let G=0,L=n.count;G<L;++G)c[G]&&A(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let s=new tt,r=new tt,a=new tt,o=new tt,l=new tt,c=new tt,h=new tt,f=new tt;if(t)for(let p=0,x=t.count;p<x;p+=3){let y=t.getX(p+0),b=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,x=e.count;p<x;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Dn.fromBufferAttribute(t,e),Dn.normalize(),t.setXYZ(e,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),x=0,y=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?x=l[b]*o.data.stride+o.offset:x=l[b]*h;for(let _=0;_<h;_++)p[y++]=c[x++]}return new He(p,h,f)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],x=t(p,n);l.push(x)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let x=c[f];h.push(x.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,x=f.length;p<x;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var No=new tt,pu=new tt,mu=new ne,Rn=class{constructor(t=new tt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=No.subVectors(n,e).cross(pu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(No),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mu.getNormalMatrix(t),s=this.coplanarPoint(No).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gu=0,ti=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=er(),this.name="",this.type="Material",this.blending=us,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jo,this.blendDst=$o,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dr,this.stencilZFail=Dr,this.stencilZPass=Dr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Rn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kn=new tt,Uo=new tt,mr=new tt,gr=new tt,Zr=class{constructor(t=new tt,e=new tt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uo.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),gr.copy(this.origin).sub(Uo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mr),o=gr.dot(this.direction),l=-gr.dot(mr),c=gr.lengthSq(),h=Math.abs(1-a*a),f,p,x,y;if(h>0)if(f=a*l-o,p=a*o-l,y=r*h,f>=0)if(p>=-y)if(p<=y){let b=1/h;f*=b,p*=b,x=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),x=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),x=-f*f+p*(p+2*l)+c;else p<=-y?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),x=-f*f+p*(p+2*l)+c):p<=y?(f=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),x=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),x=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uo).addScaledVector(mr,p),x}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let n=Kn.dot(this.direction),s=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,p=t.y-a.y,x=t.z-a.z,y=e.x-a.x,b=e.y-a.y,m=e.z-a.z,_=n.x-a.x,E=n.y-a.y,P=n.z-a.z,I=Math.abs(l),D=Math.abs(c),T=Math.abs(h),u,A,G,L,V,W,O,X,Z,nt,Q,ft;if(I>=D&&I>=T?(G=l,W=f,Z=y,ft=_,l>=0?(u=c,A=h,L=p,V=x,O=b,X=m,nt=E,Q=P):(u=h,A=c,L=x,V=p,O=m,X=b,nt=P,Q=E)):D>=T?(G=c,W=p,Z=b,ft=E,c>=0?(u=h,A=l,L=x,V=f,O=m,X=y,nt=P,Q=_):(u=l,A=h,L=f,V=x,O=y,X=m,nt=_,Q=P)):(G=h,W=x,Z=m,ft=P,h>=0?(u=l,A=c,L=f,V=p,O=y,X=b,nt=_,Q=E):(u=c,A=l,L=p,V=f,O=b,X=y,nt=E,Q=_)),G===0)return null;let it=u/G,ut=A/G,Nt=1/G,Vt=L-it*W,ce=V-ut*W,ht=O-it*Z,St=X-ut*Z,Bt=nt-it*ft,Zt=Q-ut*ft,It=Bt*St-Zt*ht,Jt=Vt*Zt-ce*Bt,Le=ht*ce-St*Vt;if(s){if(It<0||Jt<0||Le<0)return null}else if((It<0||Jt<0||Le<0)&&(It>0||Jt>0||Le>0))return null;let Xt=It+Jt+Le;if(Xt===0)return null;let ve=Nt*(It*W+Jt*Z+Le*ft);return(Xt>0?ve<0:ve>0)?null:this.at(ve/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ii=class extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},jl=new De,Ri=new Zr,_r=new os,tc=new tt,xr=new tt,vr=new tt,yr=new tt,ec=new tt,nc=new tt,ic=new tt,Mr=new ue,Sr=new ue,br=new ue,Fo=new Ie,wr=new Ie,sc=new tt,Tr=new tt,en=class extends un{constructor(t=new Cn,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){wr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Fo.fromBufferAttribute(a[c],e),o?wr.addScaledVector(Fo,f):wr.addScaledVector(Fo.sub(n),f))}n.add(wr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(_r.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(_r,tc)===null||Ri.origin.distanceToSquared(tc)>(t.far-t.near)**2))&&(jl.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(jl),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,b=p.length;y<b;y++){let m=p[y],_=a[m.materialIndex],E=Math.max(m.start,x.start),P=Math.min(o.count,Math.min(m.start+m.count,x.start+x.count));for(let I=E,D=P;I<D;I+=3){let T=o.getX(I),u=o.getX(I+1),A=o.getX(I+2);s=Ar(this,_,t,n,c,h,f,T,u,A),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(o.count,x.start+x.count);for(let m=y,_=b;m<_;m+=3){let E=o.getX(m),P=o.getX(m+1),I=o.getX(m+2);s=Ar(this,a,t,n,c,h,f,E,P,I),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,b=p.length;y<b;y++){let m=p[y],_=a[m.materialIndex],E=Math.max(m.start,x.start),P=Math.min(l.count,Math.min(m.start+m.count,x.start+x.count));for(let I=E,D=P;I<D;I+=3){let T=I,u=I+1,A=I+2;s=Ar(this,_,t,n,c,h,f,T,u,A),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(l.count,x.start+x.count);for(let m=y,_=b;m<_;m+=3){let E=m,P=m+1,I=m+2;s=Ar(this,a,t,n,c,h,f,E,P,I),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function _u(i,t,e,n,s,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===xi,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Tr);return c<e.near||c>e.far?null:{distance:c,point:Tr.clone(),object:i}}function Ar(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,xr),i.getVertexAttribute("position",l,vr),i.getVertexAttribute("position",c,yr);let h=_u(i,t,e,n,xr,vr,yr,sc);if(h){let f=new tt;Cs.getBarycoord(sc,xr,vr,yr,f),s&&(i.getVertexAttribute("uv",o,Mr),i.getVertexAttribute("uv",l,Sr),i.getVertexAttribute("uv",c,br),h.uv=new ue().addScaledVector(Mr,f.x).addScaledVector(Sr,f.y).addScaledVector(br,f.z)),r&&(i.getVertexAttribute("uv1",o,Mr),i.getVertexAttribute("uv1",l,Sr),i.getVertexAttribute("uv1",c,br),h.uv1=new ue().addScaledVector(Mr,f.x).addScaledVector(Sr,f.y).addScaledVector(br,f.z)),a&&(i.getVertexAttribute("normal",o,ec),i.getVertexAttribute("normal",l,nc),i.getVertexAttribute("normal",c,ic),h.normal=new tt().addScaledVector(ec,f.x).addScaledVector(nc,f.y).addScaledVector(ic,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new tt,materialIndex:0};Cs.getNormal(xr,vr,yr,p.normal),h.face=p,h.barycoord=f}return h}var Jr=class extends tn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ue,h=Ue,f,p){super(null,a,o,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ci=new os,xu=new ue(.5,.5),Er=new tt,di=class{constructor(t=new Rn,e=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],x=r[7],y=r[8],b=r[9],m=r[10],_=r[11],E=r[12],P=r[13],I=r[14],D=r[15];if(s[0].setComponents(c-a,x-h,_-y,D-E).normalize(),s[1].setComponents(c+a,x+h,_+y,D+E).normalize(),s[2].setComponents(c+o,x+f,_+b,D+P).normalize(),s[3].setComponents(c-o,x-f,_-b,D-P).normalize(),n)s[4].setComponents(l,p,m,I).normalize(),s[5].setComponents(c-l,x-p,_-m,D-I).normalize();else if(s[4].setComponents(c-l,x-p,_-m,D-I).normalize(),e===yn)s[5].setComponents(c+l,x+p,_+m,D+I).normalize();else if(e===ns)s[5].setComponents(l,p,m,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){Ci.center.set(0,0,0);let e=xu.distanceTo(t.center);return Ci.radius=.7071067811865476+e,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Er.x=s.normal.x>0?t.max.x:t.min.x,Er.y=s.normal.y>0?t.max.y:t.min.y,Er.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rc=new De,$r=class i{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new di),n[s].setFromProjectionMatrix(rc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new di),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ls=class extends tn{constructor(t=[],e=ii,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ei=class extends tn{constructor(t,e,n=In,s,r,a,o=Ue,l=Ue,c,h=Bn,f=1){if(h!==Bn&&h!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ds=class extends ei{constructor(t,e=In,n=ii,s,r,a=Ue,o=Ue,l,c=Bn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ns=class extends tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class i extends Cn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],p=0,x=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function y(b,m,_,E,P,I,D,T,u,A,G){let L=I/u,V=D/A,W=I/2,O=D/2,X=T/2,Z=u+1,nt=A+1,Q=0,ft=0,it=new tt;for(let ut=0;ut<nt;ut++){let Nt=ut*V-O;for(let Vt=0;Vt<Z;Vt++){let ce=Vt*L-W;it[b]=ce*E,it[m]=Nt*P,it[_]=X,c.push(it.x,it.y,it.z),it[b]=0,it[m]=0,it[_]=T>0?1:-1,h.push(it.x,it.y,it.z),f.push(Vt/u),f.push(1-ut/A),Q+=1}}for(let ut=0;ut<A;ut++)for(let Nt=0;Nt<u;Nt++){let Vt=p+Nt+Z*ut,ce=p+Nt+Z*(ut+1),ht=p+(Nt+1)+Z*(ut+1),St=p+(Nt+1)+Z*ut;l.push(Vt,ce,St),l.push(ce,ht,St),ft+=6}o.addGroup(x,ft,G),x+=ft,p+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Us=class i extends Cn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],x=[],y=0,b=[],m=n/2,_=0;E(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(p,3)),this.setAttribute("uv",new Ke(x,2));function E(){let I=new tt,D=new tt,T=0,u=(e-t)/n;for(let A=0;A<=r;A++){let G=[],L=A/r,V=L*(e-t)+t;for(let W=0;W<=s;W++){let O=W/s,X=O*l+o,Z=Math.sin(X),nt=Math.cos(X);D.x=V*Z,D.y=-L*n+m,D.z=V*nt,f.push(D.x,D.y,D.z),I.set(Z,u,nt).normalize(),p.push(I.x,I.y,I.z),x.push(O,1-L),G.push(y++)}b.push(G)}for(let A=0;A<s;A++)for(let G=0;G<r;G++){let L=b[G][A],V=b[G+1][A],W=b[G+1][A+1],O=b[G][A+1];(t>0||G!==0)&&(h.push(L,V,O),T+=3),(e>0||G!==r-1)&&(h.push(V,W,O),T+=3)}c.addGroup(_,T,0),_+=T}function P(I){let D=y,T=new ue,u=new tt,A=0,G=I===!0?t:e,L=I===!0?1:-1;for(let W=1;W<=s;W++)f.push(0,m*L,0),p.push(0,L,0),x.push(.5,.5),y++;let V=y;for(let W=0;W<=s;W++){let X=W/s*l+o,Z=Math.cos(X),nt=Math.sin(X);u.x=G*nt,u.y=m*L,u.z=G*Z,f.push(u.x,u.y,u.z),p.push(0,L,0),T.x=Z*.5+.5,T.y=nt*.5*L+.5,x.push(T.x,T.y),y++}for(let W=0;W<s;W++){let O=D+W,X=V+W;I===!0?h.push(X,X+1,O):h.push(X+1,X,O),A+=3}c.addGroup(_,A,I===!0?1:2),_+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ni=class i extends Cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,p=e/l,x=[],y=[],b=[],m=[];for(let _=0;_<h;_++){let E=_*p-a;for(let P=0;P<c;P++){let I=P*f-r;y.push(I,-E,0),b.push(0,0,1),m.push(P/o),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let E=0;E<o;E++){let P=E+c*_,I=E+c*(_+1),D=E+1+c*(_+1),T=E+1+c*_;x.push(P,I,T),x.push(I,D,T)}this.setIndex(x),this.setAttribute("position",new Ke(y,3)),this.setAttribute("normal",new Ke(b,3)),this.setAttribute("uv",new Ke(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fs=class extends ti{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new fe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Ui(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ac(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ac(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Ui(i[e]);for(let s in n)t[s]=n[s]}return t}function ac(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Kc={clone:Ui,merge:Ye},yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yu,this.fragmentShader=Mu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new De().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kr=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Os=class extends ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$a,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Qr=class extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Oc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jr=class extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ji(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var mi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ta=class extends mi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zo,endingEnd:zo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ko:r=t,o=2*e-n;break;case Vo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ko:a=t,l=2*n-e;break;case Vo:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,x=this._weightNext,y=(n-e)/(s-e),b=y*y,m=b*y,_=-p*m+2*p*b-p*y,E=(1+p)*m+(-1.5-2*p)*b+(-.5+p)*y+1,P=(-1-x)*m+(1.5+x)*b+.5*y,I=x*m-x*b;for(let D=0;D!==o;++D)r[D]=_*a[h+D]+E*a[c+D]+P*a[l+D]+I*a[f+D];return r}},ea=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*f+a[l+p]*h;return r}},na=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ia=class extends mi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let y=(n-e)/(s-e),b=1-y;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*y;return r}let p=o*2,x=t-1;for(let y=0;y!==o;++y){let b=a[c+y],m=a[l+y],_=x*p+y*2,E=f[_],P=f[_+1],I=t*p+y*2,D=h[I],T=h[I+1],u=bu(n,e,E,D,s);r[y]=Qc(u,b,P,T,m)}return r}};function Qc(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Su(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function bu(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Qc(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Su(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var _n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ji(e,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ji(t.times,Array),values:Ji(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Rr(t.settings)&&(n.settings={inTangents:Ji(t.settings.inTangents,Array),outTangents:Ji(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ia(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bs:e=this.InterpolantFactoryMethodDiscrete;break;case Hr:e=this.InterpolantFactoryMethodLinear;break;case Lr:e=this.InterpolantFactoryMethodSmooth;break;case Bo:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return Hr;case this.InterpolantFactoryMethodSmooth:return Lr;case this.InterpolantFactoryMethodBezier:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Rr(this.settings)&&(oc(this.settings.inTangents,t),oc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Rr(this.settings)&&(lc(this.settings.inTangents,t),lc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&$h(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,p=f-n,x=f+n;for(let y=0;y!==n;++y){let b=e[f+y];if(b!==e[p+y]||b!==e[x+y]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,p=a*n;for(let x=0;x!==n;++x)e[p+x]=e[f+x]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Rr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function oc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function lc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Hr;var gi=class extends _n{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=bs;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="color";var ra=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ra.prototype.ValueTypeName="number";var aa=class extends mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)je.slerpFlat(r,0,a,c-o,a,c,l);return r}},Bs=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new aa(this.times,this.values,this.getValueSize(),t)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends _n{constructor(t,e,n){super(t,e,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=bs;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="vector";var Nr={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(cc(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!cc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function cc(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var la=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let x=c[f],y=c[f+1];if(x.global&&(x.lastIndex=0),x.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jc=new la,ls=class{constructor(t){this.manager=t!==void 0?t:jc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var $i=new WeakMap,ca=class extends ls{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Nr.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let f=$i.get(a);f===void 0&&(f=[],$i.set(a,f)),f.push({onLoad:e,onError:s})}return a}let o=is("img");function l(){h(),e&&e(this);let f=$i.get(this)||[];for(let p=0;p<f.length;p++){let x=f[p];x.onLoad&&x.onLoad(this)}$i.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),Nr.remove(`image:${t}`);let p=$i.get(this)||[];for(let x=0;x<p.length;x++){let y=p[x];y.onError&&y.onError(f)}$i.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Nr.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var zs=class extends ls{constructor(t){super(t)}load(t,e,n,s){let r=new tn,a=new ca(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ks=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vs=class extends ks{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Oo=new De,hc=new tt,uc=new tt,ha=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;hc.setFromMatrixPosition(t.matrixWorld),e.position.copy(hc),uc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Oo,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ns||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Cr=new tt,Ir=new je,Nn=new tt,Gs=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cr,Ir,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cr,Ir,Nn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Cr,Ir,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cr,Ir,Nn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ui=new tt,fc=new ue,dc=new ue,$e=class extends Gs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,fc,dc),e.subVectors(dc,fc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Hs=class extends Gs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Go=class extends ha{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends ks{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Go}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ki=-90,Qi=1,cs=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Ki,Qi,t,e);s.layers=this.layers,this.add(s);let r=new $e(Ki,Qi,t,e);r.layers=this.layers,this.add(r);let a=new $e(Ki,Qi,t,e);a.layers=this.layers,this.add(a);let o=new $e(Ki,Qi,t,e);o.layers=this.layers,this.add(o);let l=new $e(Ki,Qi,t,e);l.layers=this.layers,this.add(l);let c=new $e(Ki,Qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=b,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,x),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},ua=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yl="\\[\\]\\.:\\/",wu=new RegExp("["+yl+"]","g"),Ml="[^"+yl+"]",Tu="[^"+yl.replace("\\.","")+"]",Au=/((?:WC+[\/:])*)/.source.replace("WC",Ml),Eu=/(WCOD+)?/.source.replace("WCOD",Tu),Ru=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),Cu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),Iu=new RegExp("^"+Au+Eu+Ru+Cu+"$"),Pu=["material","materials","bones","map"],Pr=["__proto__","constructor","prototype"],Ho=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wu,"")}static parseTrackName(t){let e=Iu.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pr.includes(n)||Pr.includes(e.objectIndex)||Pr.includes(s)||Pr.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Ho;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D0=new Float32Array(1);var Wo=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Sl(i,t,e,n){let s=Lu(n);switch(e){case hl:return i*t;case fl:return i*t/s.components*s.byteLength;case _a:return i*t/s.components*s.byteLength;case yi:return i*t*2/s.components*s.byteLength;case xa:return i*t*2/s.components*s.byteLength;case ul:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case va:return i*t*4/s.components*s.byteLength;case Js:case $s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ks:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ma:case ba:return Math.max(i,16)*Math.max(t,8)/4;case ya:case Sa:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Ta:case Ea:case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Aa:case js:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ga:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wa:case Xa:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ya:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tr:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lu(i){switch(i){case fn:case al:return{byteLength:1,components:1};case fs:case ol:case Pn:return{byteLength:2,components:1};case ma:case ga:return{byteLength:2,components:4};case In:case pa:case Sn:return{byteLength:4,components:1};case ll:case cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nu(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,x=i.createBuffer();i.bindBuffer(c,x),i.bufferData(c,h,f),l.onUploadCallback();let y;if(h instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=i.HALF_FLOAT;else if(h instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=i.SHORT;else if(h instanceof Uint32Array)y=i.UNSIGNED_INT;else if(h instanceof Int32Array)y=i.INT;else if(h instanceof Int8Array)y=i.BYTE;else if(h instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:x,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let f=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,f);else{p.sort(s);let x=0;for(let y=1;y<p.length;y++){let b=p[x],m=p[y];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++x,p[x]=m)}p.length=x+1;for(let y=0,b=p.length;y<b;y++){let m=p[y];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Uu=`#ifdef USE_ALPHAHASH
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
}`,le={alphahash_fragment:Uu,alphahash_pars_fragment:Fu,alphamap_fragment:Ou,alphamap_pars_fragment:Bu,alphatest_fragment:zu,alphatest_pars_fragment:ku,aomap_fragment:Vu,aomap_pars_fragment:Gu,batching_pars_vertex:Hu,batching_vertex:Wu,begin_vertex:Xu,beginnormal_vertex:qu,bsdfs:Yu,iridescence_fragment:Zu,bumpmap_pars_fragment:Ju,clipping_planes_fragment:$u,clipping_planes_pars_fragment:Ku,clipping_planes_pars_vertex:Qu,clipping_planes_vertex:ju,color_fragment:tf,color_pars_fragment:ef,color_pars_vertex:nf,color_vertex:sf,common:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:lf,emissivemap_fragment:cf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:ff,envmap_fragment:df,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Ef,envmap_vertex:_f,fog_vertex:xf,fog_pars_vertex:vf,fog_fragment:yf,fog_pars_fragment:Mf,gradientmap_pars_fragment:Sf,lightmap_pars_fragment:bf,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:Rf,lights_toon_pars_fragment:Cf,lights_phong_fragment:If,lights_phong_pars_fragment:Pf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Df,lights_fragment_begin:Nf,lights_fragment_maps:Uf,lights_fragment_end:Ff,lightprobes_pars_fragment:Of,logdepthbuf_fragment:Bf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:kf,logdepthbuf_vertex:Vf,map_fragment:Gf,map_pars_fragment:Hf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:Zf,morphcolor_vertex:Jf,morphnormal_vertex:$f,morphtarget_pars_vertex:Kf,morphtarget_vertex:Qf,normal_fragment_begin:jf,normal_fragment_maps:td,normal_pars_fragment:ed,normal_pars_vertex:nd,normal_vertex:id,normalmap_pars_fragment:sd,clearcoat_normal_fragment_begin:rd,clearcoat_normal_fragment_maps:ad,clearcoat_pars_fragment:od,iridescence_pars_fragment:ld,opaque_fragment:cd,packing:hd,premultiplied_alpha_fragment:ud,project_vertex:fd,dithering_fragment:dd,dithering_pars_fragment:pd,roughnessmap_fragment:md,roughnessmap_pars_fragment:gd,shadowmap_pars_fragment:_d,shadowmap_pars_vertex:xd,shadowmap_vertex:vd,shadowmask_pars_fragment:yd,skinbase_vertex:Md,skinning_pars_vertex:Sd,skinning_vertex:bd,skinnormal_vertex:wd,specularmap_fragment:Td,specularmap_pars_fragment:Ad,tonemapping_fragment:Ed,tonemapping_pars_fragment:Rd,transmission_fragment:Cd,transmission_pars_fragment:Id,uv_pars_fragment:Pd,uv_pars_vertex:Ld,uv_vertex:Dd,worldpos_vertex:Nd,background_vert:Ud,background_frag:Fd,backgroundCube_vert:Od,backgroundCube_frag:Bd,cube_vert:zd,cube_frag:kd,depth_vert:Vd,depth_frag:Gd,distance_vert:Hd,distance_frag:Wd,equirect_vert:Xd,equirect_frag:qd,linedashed_vert:Yd,linedashed_frag:Zd,meshbasic_vert:Jd,meshbasic_frag:$d,meshlambert_vert:Kd,meshlambert_frag:Qd,meshmatcap_vert:jd,meshmatcap_frag:tp,meshnormal_vert:ep,meshnormal_frag:np,meshphong_vert:ip,meshphong_frag:sp,meshphysical_vert:rp,meshphysical_frag:ap,meshtoon_vert:op,meshtoon_frag:lp,points_vert:cp,points_frag:hp,shadow_vert:up,shadow_frag:fp,sprite_vert:dp,sprite_frag:pp},sr=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ls(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pi(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Ui(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Pi});r.uniforms.tEquirect.value=e;let a=new en(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Qe),new cs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},eo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new cs(1,10,null),this._boxMesh=new en(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ii||t.mapping===vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=th(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function no(i,t,e){return new sr(i,{minFilter:Di,generateMipmaps:t,type:Pn,colorSpace:ws,depthBuffer:e})}function ps(i,t,e){return new kn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:nn,blending:Pi,depthTest:!1,depthWrite:!1})}function th(i){return ps(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function eh(i){return ps(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mp=256,nh=256,gp=512,Tl=class{constructor(t){this._cubeMapGenerator=new eo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Qa(6/r),16),mp),o=Math.min(2*a,nh),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=no(a,!1,!1),n.texture.minFilter=Qe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_p());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ii||t.mapping===vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Qa(s),nh),gp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=no(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _p(){return ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ot={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Wn={basic:{uniforms:Ye([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Ye([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Ye([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Ye([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Ye([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new fe(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Ye([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Ye([Ot.points,Ot.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Ye([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Ye([Ot.common,Ot.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Ye([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Ye([Ot.sprite,Ot.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:Ye([Ot.common,Ot.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:Ye([Ot.lights,Ot.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Wn.physical={uniforms:Ye([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var ja={r:0,b:0,g:0},xp=new De,Sh=new ne;Sh.set(-1,0,0,0,1,0,0,0,1);function vp(i,t,e,n,s,r){let a=new fe(0),o=s===!0?0:1,l,c,h=null,f=0,p=null,x=new WeakMap,y=null;function b(D){let T=D.isScene===!0?D.background:null;if(T&&T.isTexture){let u=T.mapping;(u===ii||u===vi||u===Ys||u===Zs)&&D.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(D):T=t.get(T)}return T}function m(D){let T=D.background,u=x.get(D);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},x.set(D,u));let A=D.backgroundBlurriness;if(u.texture!==T||u.version!==T.pmremVersion||u.blurriness!==A){let G=T.image;if(!(G&&(T.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;y===null&&(y=new Tl(i)),u.renderTarget=y.fromTexture(T,A,u.renderTarget),u.texture!==T&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),T.addEventListener("dispose",u.onTextureDispose),u.texture=T),u.version=T.pmremVersion,u.blurriness=A}return u.renderTarget.texture}function _(D){let T=!1,u=b(D);u===null?P(a,o):u&&u.isColor&&(P(u,1),T=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(D,T){let u=b(T);u&&u.isCubeTexture?(c===void 0&&(c=new en(new pi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Ui(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,G,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xp.makeRotationFromEuler(T.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Sh),c.material.toneMapped=me.getTransfer(u.colorSpace)!==we,(h!==u||f!==u.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,f=u.version,p=i.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new en(new ni(2,2),new kn({name:"BackgroundMaterial",uniforms:Ui(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=me.getTransfer(u.colorSpace)!==we,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||f!==u.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,f=u.version,p=i.toneMapping),l.layers.enableAll(),D.unshift(l,l.geometry,l.material,0,0,null))}function P(D,T){D.getRGB(ja,vl(i)),e.buffers.color.setClear(ja.r,ja.g,ja.b,T,r)}function I(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(D,T=1){a.set(D),o=T,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(D){o=D,P(a,o)},render:_,addToRenderList:E,dispose:I}}function yp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(V,W,O,X,Z){let nt=!1,Q=f(V,X,O,W);r!==Q&&(r=Q,c(r.object)),nt=x(V,X,O,Z),nt&&y(V,X,O,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(nt||a)&&(a=!1,I(V,W,O,X),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function f(V,W,O,X){let Z=X.wireframe===!0,nt=n[W.id];nt===void 0&&(nt={},n[W.id]=nt);let Q=V.isInstancedMesh===!0?V.id:0,ft=nt[Q];ft===void 0&&(ft={},nt[Q]=ft);let it=ft[O.id];it===void 0&&(it={},ft[O.id]=it);let ut=it[Z];return ut===void 0&&(ut=p(l()),it[Z]=ut),ut}function p(V){let W=[],O=[],X=[];for(let Z=0;Z<e;Z++)W[Z]=0,O[Z]=0,X[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:O,attributeDivisors:X,object:V,attributes:{},index:null}}function x(V,W,O,X){let Z=r.attributes,nt=W.attributes,Q=0,ft=O.getAttributes();for(let it in ft)if(ft[it].location>=0){let Nt=Z[it],Vt=nt[it];if(Vt===void 0&&(it==="instanceMatrix"&&V.instanceMatrix&&(Vt=V.instanceMatrix),it==="instanceColor"&&V.instanceColor&&(Vt=V.instanceColor)),Nt===void 0||Nt.attribute!==Vt||Vt&&Nt.data!==Vt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==X}function y(V,W,O,X){let Z={},nt=W.attributes,Q=0,ft=O.getAttributes();for(let it in ft)if(ft[it].location>=0){let Nt=nt[it];Nt===void 0&&(it==="instanceMatrix"&&V.instanceMatrix&&(Nt=V.instanceMatrix),it==="instanceColor"&&V.instanceColor&&(Nt=V.instanceColor));let Vt={};Vt.attribute=Nt,Nt&&Nt.data&&(Vt.data=Nt.data),Z[it]=Vt,Q++}r.attributes=Z,r.attributesNum=Q,r.index=X}function b(){let V=r.newAttributes;for(let W=0,O=V.length;W<O;W++)V[W]=0}function m(V){_(V,0)}function _(V,W){let O=r.newAttributes,X=r.enabledAttributes,Z=r.attributeDivisors;O[V]=1,X[V]===0&&(i.enableVertexAttribArray(V),X[V]=1),Z[V]!==W&&(i.vertexAttribDivisor(V,W),Z[V]=W)}function E(){let V=r.newAttributes,W=r.enabledAttributes;for(let O=0,X=W.length;O<X;O++)W[O]!==V[O]&&(i.disableVertexAttribArray(O),W[O]=0)}function P(V,W,O,X,Z,nt,Q){Q===!0?i.vertexAttribIPointer(V,W,O,Z,nt):i.vertexAttribPointer(V,W,O,X,Z,nt)}function I(V,W,O,X){b();let Z=X.attributes,nt=O.getAttributes(),Q=W.defaultAttributeValues;for(let ft in nt){let it=nt[ft];if(it.location>=0){let ut=Z[ft];if(ut===void 0&&(ft==="instanceMatrix"&&V.instanceMatrix&&(ut=V.instanceMatrix),ft==="instanceColor"&&V.instanceColor&&(ut=V.instanceColor)),ut!==void 0){let Nt=ut.normalized,Vt=ut.itemSize,ce=t.get(ut);if(ce===void 0)continue;let ht=ce.buffer,St=ce.type,Bt=ce.bytesPerElement,Zt=St===i.INT||St===i.UNSIGNED_INT||ut.gpuType===pa;if(ut.isInterleavedBufferAttribute){let It=ut.data,Jt=It.isInterleavedBuffer===!0?It.stride:It.itemSize,Le=ut.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let Xt=0;Xt<it.locationSize;Xt++)_(it.location+Xt,It.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Xt=0;Xt<it.locationSize;Xt++)m(it.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Xt=0;Xt<it.locationSize;Xt++)P(it.location+Xt,Vt/it.locationSize,St,Nt,Jt*Bt,(Le+Vt/it.locationSize*Xt)*Bt,Zt)}else{if(ut.isInstancedBufferAttribute){for(let It=0;It<it.locationSize;It++)_(it.location+It,ut.meshPerAttribute);V.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let It=0;It<it.locationSize;It++)m(it.location+It);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let It=0;It<it.locationSize;It++)P(it.location+It,Vt/it.locationSize,St,Nt,Vt*Bt,Vt/it.locationSize*It*Bt,Zt)}}else if(Q!==void 0){let Nt=Q[ft];if(Nt!==void 0)switch(Nt.length){case 2:i.vertexAttrib2fv(it.location,Nt);break;case 3:i.vertexAttrib3fv(it.location,Nt);break;case 4:i.vertexAttrib4fv(it.location,Nt);break;default:i.vertexAttrib1fv(it.location,Nt)}}}}E()}function D(){G();for(let V in n){let W=n[V];for(let O in W){let X=W[O];for(let Z in X){let nt=X[Z];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete X[Z]}}delete n[V]}}function T(V){if(n[V.id]===void 0)return;let W=n[V.id];for(let O in W){let X=W[O];for(let Z in X){let nt=X[Z];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete X[Z]}}delete n[V.id]}function u(V){for(let W in n){let O=n[W];for(let X in O){let Z=O[X];if(Z[V.id]===void 0)continue;let nt=Z[V.id];for(let Q in nt)h(nt[Q].object),delete nt[Q];delete Z[V.id]}}}function A(V){for(let W in n){let O=n[W],X=V.isInstancedMesh===!0?V.id:0,Z=O[X];if(Z!==void 0){for(let nt in Z){let Q=Z[nt];for(let ft in Q)h(Q[ft].object),delete Q[ft];delete Z[nt]}delete O[X],Object.keys(O).length===0&&delete n[W]}}}function G(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:L,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:u,initAttributes:b,enableAttribute:m,disableUnusedAttributes:E}}function Mp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let x=0;x<h;x++)p+=c[x];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==Ln&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let A=u===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==fn&&u!==Sn&&!A&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:E,maxVaryings:P,maxFragmentUniforms:I,maxSamples:D,samples:T}}function bp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Rn,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let x=f.length!==0||p||n!==0||s;return s=p,n=f.length,x},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,x){let y=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,_=i.get(f);if(!s||y===null||y.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,P=E*4,I=_.clippingState||null;l.value=I,I=h(y,p,P,x);for(let D=0;D!==P;++D)I[D]=e[D];_.clippingState=I,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,p,x,y){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,y!==!0||m===null){let _=x+b*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<_)&&(m=new Float32Array(_));for(let P=0,I=x;P!==b;++P,I+=4)a.copy(f[P]).applyMatrix4(E,o),a.normal.toArray(m,I),m[I+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var ih=256,wp=3,Tp=20,bh=256,wh=16,Ap=3,Ep=new tt,Rp=new fe,io=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new eo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ep}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,y=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Rp));let m=new cs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=y,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ih,Qa(t))}_fromTexture(t,e){t.mapping===ii||t.mapping===vi?this._setSize(t.image.length===0?ih:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=no(t,!1,!1),n=Math.log2(t)-wp;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=no(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cp(),this._integrationMaterial=Ip());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ap)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(bh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Pp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Cp(){return ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Ip(){return ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wh}},`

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
	`)}function Pp(){return ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Lp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,x=!1){return p==null?null:x?a(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Ys||x===Zs)if(t.has(p)){let y=t.get(p).texture;return o(y,p.mapping)}else{let y=p.image;if(y&&y.height>0){let b=new sr(y.height);return b.fromEquirectangularTexture(i,p),t.set(p,b),p.addEventListener("dispose",c),o(b.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,y=x===Ys||x===Zs,b=x===ii||x===vi;if(y||b){let m=e.get(p),_=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new io(i)),m=y?n.fromEquirectangular(p,m):n.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let E=p.image;return y&&E&&E.height>0||b&&E&&l(E)?(n===null&&(n=new io(i)),m=y?n.fromEquirectangular(p):n.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function o(p,x){return x===Ys?p.mapping=ii:x===Zs&&(p.mapping=vi),p}function l(p){let x=0,y=6;for(let b=0;b<y;b++)p[b]!==void 0&&x++;return x===y}function c(p){let x=p.target;x.removeEventListener("dispose",c);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function h(p){let x=p.target;x.removeEventListener("dispose",h);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Dp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function Np(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&t.remove(y.index);for(let m in y.attributes)t.remove(y.attributes[m]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let b=r.get(y);b&&(t.remove(b),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function c(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(y){let b=y.attributes;for(let m in b)t.update(b[m],i.ARRAY_BUFFER)}function f(y){let b=y.index,m=y.attributes.position,_=0;if(m===void 0)return;let E=b!==null?b.count:m.count-1,P=m.count>=65535?Ps:Is,I=new P(Math.ceil(E/3)*6,1),D=I.array;if(b!==null){let u=b.array;_=b.version;for(let A=0,G=0;A<E;A+=3){let L=u[A+0],V=u[A+1],W=u[A+2];D[G++]=L,D[G++]=V,D[G++]=V,D[G++]=W,D[G++]=W,D[G++]=L}}else{_=m.version;for(let u=0,A=0;u<E;u+=3){let G=u+0,L=u+1,V=u+2;D[A++]=G,D[A++]=L,D[A++]=L,D[A++]=V,D[A++]=V,D[A++]=G}}I.version=_;let T=r.get(y);T&&t.remove(T),r.set(y,I)}function p(y){let b=r.get(y);if(b){let m=y.index;m!==null&&b.version<m.version&&f(y)}else f(y);return r.get(y)}function x(){for(let y in s){let b=s[y].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:p,dispose:x}}function Up(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*a,x),e.update(p,n,x))}function h(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let b=0;for(let m=0;m<x;m++)b+=p[m];e.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Op(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==f){let G=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",G)};p!==void 0&&p.texture.dispose();let x=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],P=0;x===!0&&(P=1),y===!0&&(P=2),b===!0&&(P=3);let I=o.attributes.position.count*P,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let T=new Float32Array(I*D*4*f),u=new As(T,I,D,f);u.type=Sn,u.needsUpdate=!0;let A=P*4;for(let L=0;L<f;L++){let V=m[L],W=_[L],O=E[L],X=I*D*4*L;for(let Z=0;Z<V.count;Z++){let nt=Z*A;x===!0&&(s.fromBufferAttribute(V,Z),T[X+nt+0]=s.x,T[X+nt+1]=s.y,T[X+nt+2]=s.z,T[X+nt+3]=0),y===!0&&(s.fromBufferAttribute(W,Z),T[X+nt+4]=s.x,T[X+nt+5]=s.y,T[X+nt+6]=s.z,T[X+nt+7]=0),b===!0&&(s.fromBufferAttribute(O,Z),T[X+nt+8]=s.x,T[X+nt+9]=s.y,T[X+nt+10]=s.z,T[X+nt+11]=O.itemSize===4?s.w:1)}}p={count:f,texture:u,size:new ue(I,D)},n.set(o,p),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let x=0;for(let b=0;b<c.length;b++)x+=c[b];let y=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Bp(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let x=c.skeleton;r.get(x)!==h&&(x.update(),r.set(x,h))}return p}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var zp={[Qo]:"LINEAR_TONE_MAPPING",[jo]:"REINHARD_TONE_MAPPING",[tl]:"CINEON_TONE_MAPPING",[el]:"ACES_FILMIC_TONE_MAPPING",[qs]:"AGX_TONE_MAPPING",[il]:"NEUTRAL_TONE_MAPPING",[nl]:"CUSTOM_TONE_MAPPING"};function kp(i,t,e,n,s,r){let a=new gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Cn;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let f=new Kr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new en(h,f),x=new Hs(-1,1,1,-1,0,1),y=null,b=null,m=!1,_,E=null,P=[],I=!1,D=performance.now();this.setSize=function(T,u){a.setSize(T,u),o!==null&&o.setSize(T,u),l!==null&&l.setSize(T,u);for(let A=0;A<P.length;A++){let G=P[A];G.setSize&&G.setSize(T,u)}},this.setEffects=function(T){P=T,I=P.length>0&&P[0].isRenderPass===!0;let u=a.width,A=a.height;P.length>0&&o===null&&(o=new gn(u,A,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new gn(u,A,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&P.some(L=>L.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&c===null&&(c=new ei(u,A),r===!0&&(c.format=Gn,c.type=Ni)),a.dispose(),a.depthTexture=G?c:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let L=0;L<P.length;L++){let V=P[L];V.setSize&&V.setSize(u,A),G&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(T,u){if(m||T.toneMapping===Vn&&P.length===0)return!1;if(E=u,u!==null){let A=u.width,G=u.height;(a.width!==A||a.height!==G)&&this.setSize(A,G)}return I===!1&&T.setRenderTarget(a),_=T.toneMapping,T.toneMapping=Vn,!0},this.hasRenderPass=function(){return I},this.end=function(T){T.toneMapping=_,m=!0;let u=performance.now(),A=(u-D)/1e3;D=u;let G=a,L=o;for(let V=0;V<P.length;V++){let W=P[V];W.enabled!==!1&&(W.render(T,L,G,A),W.needsSwap!==!1&&(G=L,L=L===o?l:o))}if(y!==T.outputColorSpace||b!==T.toneMapping){y=T.outputColorSpace,b=T.toneMapping,f.defines={},me.getTransfer(y)===we&&(f.defines.SRGB_TRANSFER="");let V=zp[b];V&&(f.defines[V]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=G.texture,T.setRenderTarget(E),T.render(p,x),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Th=new tn,Ah=new ei(1,1),Eh=new Ds(1),Rh=new As,Ch=new Yr,Ih=new Ls,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function ms(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ro(i,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Wp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Xp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;lh.set(n),i.uniformMatrix2fv(this.addr,!1,lh),Ve(e,n)}}function qp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),Ve(e,n)}}function Yp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),Ve(e,n)}}function Zp(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function ao(i){return i.version===0&&(i.compareFunction=ml,i.needsUpdate=!0),i}function nm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ao(Ah):r=Th,e.setTexture2D(t||r,s)}function im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ch,s)}function sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ao(Eh):r=Ih,e.setTextureCube(t||r,s)}function rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rh,s)}function am(i){switch(i){case 5126:return Vp;case 35664:return Gp;case 35665:return Hp;case 35666:return Wp;case 35674:return Xp;case 35675:return qp;case 35676:return Yp;case 5124:case 35670:return Zp;case 35667:case 35671:return Jp;case 35668:case 35672:return $p;case 35669:case 35673:return Kp;case 5125:return Qp;case 36294:return jp;case 36295:return tm;case 36296:return em;case 35678:case 36198:case 36298:case 36306:case 35682:return nm;case 35679:case 36299:case 36307:return im;case 35680:case 36300:case 36308:case 36293:return sm;case 36289:case 36303:case 36311:case 36292:return rm}}function om(i,t){i.uniform1fv(this.addr,t)}function lm(i,t){let e=ms(t,this.size,2);i.uniform2fv(this.addr,e)}function cm(i,t){let e=ms(t,this.size,3);i.uniform3fv(this.addr,e)}function hm(i,t){let e=ms(t,this.size,4);i.uniform4fv(this.addr,e)}function um(i,t){let e=ms(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fm(i,t){let e=ms(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function dm(i,t){let e=ms(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function pm(i,t){i.uniform1iv(this.addr,t)}function mm(i,t){i.uniform2iv(this.addr,t)}function gm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function xm(i,t){i.uniform1uiv(this.addr,t)}function vm(i,t){i.uniform2uiv(this.addr,t)}function ym(i,t){i.uniform3uiv(this.addr,t)}function Mm(i,t){i.uniform4uiv(this.addr,t)}function Sm(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ao(Ah):a=Th;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function bm(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ch,r[a])}function wm(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ao(Eh):a=Ih;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Tm(i,t,e){let n=this.cache,s=t.length,r=ro(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rh,r[a])}function Am(i){switch(i){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return fm;case 35676:return dm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return vm;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Tm}}var Al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=am(e.type)}},El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Am(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function ch(i,t){i.seq.push(t),i.map[t.id]=t}function Em(i,t,e){let n=i.name,s=n.length;for(bl.lastIndex=0;;){let r=bl.exec(n),a=bl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ch(e,c===void 0?new Al(o,i,t):new El(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Rl(o),ch(e,f)),e=f}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Em(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Rm=37297,Cm=0;function Im(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var uh=new ne;function Pm(i){me._getMatrix(uh,me.workingColorSpace,i);let t=`mat3( ${uh.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Im(i.getShaderSource(t),o)}else return r}function Lm(i,t){let e=Pm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dm={[Qo]:"Linear",[jo]:"Reinhard",[tl]:"Cineon",[el]:"ACESFilmic",[qs]:"AgX",[il]:"Neutral",[nl]:"Custom"};function Nm(i,t){let e=Dm[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var to=new tt;function Um(){me.getLuminanceCoefficients(to);let i=to.x.toFixed(4),t=to.y.toFixed(4),e=to.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ir).join(`
`)}function Om(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ir(i){return i!==""}function dh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(i){return i.replace(zm,km)}function km(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Cl(e)}var Vm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(Vm,Gm)}function Gm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Hm={[Xs]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function Wm(i){return Hm[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xm={[vi]:"ENVMAP_MODE_REFRACTION"};function qm(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xm[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ym={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Nc]:"ENVMAP_BLENDING_MIX",[Uc]:"ENVMAP_BLENDING_ADD"};function Zm(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ym[i.combine]||"ENVMAP_BLENDING_NONE"}function Jm(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wm(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qm(e),f=Zm(e),p=Fm(e),x=Om(r),y=s.createProgram(),b,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ir).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ir).join(`
`),m.length>0&&(m+=`
`)):(b=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ir).join(`
`),m=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vn?"#define TONE_MAPPING":"",e.toneMapping!==Vn?le.tonemapping_pars_fragment:"",e.toneMapping!==Vn?Nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Lm("linearToOutputTexel",e.outputColorSpace),Um(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ir).join(`
`)),a=Cl(a),a=dh(a,e),a=ph(a,e),o=Cl(o),o=dh(o,e),o=ph(o,e),a=mh(a),o=mh(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,b=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=_+b+a,P=_+m+o,I=hh(s,s.VERTEX_SHADER,E),D=hh(s,s.FRAGMENT_SHADER,P);s.attachShader(y,I),s.attachShader(y,D),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function T(L){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(y)||"",W=s.getShaderInfoLog(I)||"",O=s.getShaderInfoLog(D)||"",X=V.trim(),Z=W.trim(),nt=O.trim(),Q=!0,ft=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,D);else{let it=fh(s,I,"vertex"),ut=fh(s,D,"fragment");Qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+X+`
`+it+`
`+ut)}else X!==""?te("WebGLProgram: Program Info Log:",X):(Z===""||nt==="")&&(ft=!1);ft&&(L.diagnostics={runnable:Q,programLog:X,vertexShader:{log:Z,prefix:b},fragmentShader:{log:nt,prefix:m}})}s.deleteShader(I),s.deleteShader(D),u=new ds(s,y),A=Bm(s,y)}let u;this.getUniforms=function(){return u===void 0&&T(this),u};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(y,Rm)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cm++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=D,this}var $m=0,Il=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pl(t),e.set(t,n)),n}},Pl=class{constructor(t){this.id=$m++,this.code=t,this.usedTimes=0}};function Km(i){return i===yi||i===js||i===tr}function Qm(i,t,e,n,s,r){let a=new Es,o=new Il,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(u){return l.add(u),u===0?"uv":`uv${u}`}function y(u,A,G,L,V,W){let O=L.fog,X=V.geometry,Z=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?L.environment:null,nt=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,Q=t.get(u.envMap||Z,nt),ft=p[u.type],it=n.precision;u.precision!==null&&(it=n.getMaxPrecision(u.precision),it!==u.precision&&te("WebGLProgram.getParameters:",u.precision,"not supported, using",it,"instead."));let ut=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Nt=ut!==void 0?ut.length:0,Vt=0;X.morphAttributes.position!==void 0&&(Vt=1),X.morphAttributes.normal!==void 0&&(Vt=2),X.morphAttributes.color!==void 0&&(Vt=3);let ce,ht,St,Bt;if(ft){let Dt=Wn[ft];ce=Dt.vertexShader,ht=Dt.fragmentShader}else{ce=u.vertexShader,ht=u.fragmentShader;let Dt=o.getVertexShaderStage(u),jt=o.getFragmentShaderStage(u);o.update(u,Dt,jt),St=Dt.id,Bt=jt.id}let Zt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Jt=V.isInstancedMesh===!0,Le=V.isBatchedMesh===!0,Xt=!!u.map,ve=!!u.matcap,xe=!!Q,he=xe&&Q.isPMREMTexture===!0,Ee=!!u.aoMap,ye=!!u.lightMap,Be=!!u.bumpMap&&u.wireframe===!1,Se=!!u.normalMap,We=!!u.displacementMap,Ne=!!u.emissiveMap,Te=!!u.metalnessMap,an=!!u.roughnessMap,on=u.anisotropy>0,q=u.clearcoat>0,ln=u.diffuseRoughness>0,be=u.dispersion>0,re=u.retroreflectivity>0,Rt=u.iridescence>0,Re=u.sheen>0,qt=u.transmission>0,ee=on&&!!u.anisotropyMap,R=q&&!!u.clearcoatMap,v=q&&!!u.clearcoatNormalMap,K=q&&!!u.clearcoatRoughnessMap,mt=ln&&!!u.diffuseRoughnessMap,ct=Rt&&!!u.iridescenceMap,vt=Rt&&!!u.iridescenceThicknessMap,bt=Re&&!!u.sheenColorMap,st=Re&&!!u.sheenRoughnessMap,lt=!!u.specularMap,At=!!u.specularColorMap,kt=!!u.specularIntensityMap,F=qt&&!!u.transmissionMap,at=qt&&!!u.thicknessMap,_t=!!u.gradientMap,Mt=!!u.alphaMap,Pt=u.alphaTest>0,Lt=!!u.alphaHash,$t=!!u.extensions,xt=Vn;u.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(xt=i.toneMapping);let ie=he?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Ht={shaderID:ft,shaderType:u.type,shaderName:u.name,vertexShader:ce,fragmentShader:ht,defines:u.defines,customVertexShaderID:St,customFragmentShaderID:Bt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:it,batching:Le,batchingColor:Le&&V._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&V.instanceColor!==null,instancingMorph:Jt&&V.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Xt,matcap:ve,envMap:xe,envMapMode:xe&&Q.mapping,envMapPMREM:he,envMapMaxLod:he?ie.length-1:null,envMapSize:he?ie[0].width:null,aoMap:Ee,lightMap:ye,bumpMap:Be,normalMap:Se,displacementMap:We,emissiveMap:Ne,normalMapObjectSpace:Se&&u.normalMapType===Bc,normalMapTangentSpace:Se&&u.normalMapType===$a,packedNormalMap:Se&&u.normalMapType===$a&&Km(u.normalMap.format),metalnessMap:Te,roughnessMap:an,anisotropy:on,anisotropyMap:ee,clearcoat:q,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:K,diffuseRoughness:ln,diffuseRoughnessMap:mt,dispersion:be,retroreflection:re,iridescence:Rt,iridescenceMap:ct,iridescenceThicknessMap:vt,sheen:Re,sheenColorMap:bt,sheenRoughnessMap:st,specularMap:lt,specularColorMap:At,specularIntensityMap:kt,transmission:qt,transmissionMap:F,thicknessMap:at,gradientMap:_t,opaque:u.transparent===!1&&u.blending===us&&u.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Pt,alphaHash:Lt,combine:u.combine,mapUv:Xt&&x(u.map.channel),aoMapUv:Ee&&x(u.aoMap.channel),lightMapUv:ye&&x(u.lightMap.channel),bumpMapUv:Be&&x(u.bumpMap.channel),normalMapUv:Se&&x(u.normalMap.channel),displacementMapUv:We&&x(u.displacementMap.channel),emissiveMapUv:Ne&&x(u.emissiveMap.channel),metalnessMapUv:Te&&x(u.metalnessMap.channel),roughnessMapUv:an&&x(u.roughnessMap.channel),anisotropyMapUv:ee&&x(u.anisotropyMap.channel),clearcoatMapUv:R&&x(u.clearcoatMap.channel),clearcoatNormalMapUv:v&&x(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&x(u.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&x(u.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&x(u.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&x(u.sheenColorMap.channel),sheenRoughnessMapUv:st&&x(u.sheenRoughnessMap.channel),specularMapUv:lt&&x(u.specularMap.channel),specularColorMapUv:At&&x(u.specularColorMap.channel),specularIntensityMapUv:kt&&x(u.specularIntensityMap.channel),transmissionMapUv:F&&x(u.transmissionMap.channel),thicknessMapUv:at&&x(u.thicknessMap.channel),alphaMapUv:Mt&&x(u.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Se||on),vertexNormals:!!X.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!X.attributes.uv&&(Xt||Mt),fog:!!O,useFog:u.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||X.attributes.normal===void 0&&Se===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:It,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:Vt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:Xt&&u.map.isVideoTexture===!0&&me.getTransfer(u.map.colorSpace)===we,decodeVideoTextureEmissive:Ne&&u.emissiveMap.isVideoTexture===!0&&me.getTransfer(u.emissiveMap.colorSpace)===we,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Mn,flipSided:u.side===nn,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:$t&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&u.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function b(u){let A=[];if(u.shaderID?A.push(u.shaderID):(A.push(u.customVertexShaderID),A.push(u.customFragmentShaderID)),u.defines!==void 0)for(let G in u.defines)A.push(G),A.push(u.defines[G]);return u.isRawShaderMaterial===!1&&(m(A,u),_(A,u)),A.push(u.customProgramCacheKey),A.join()}function m(u,A){u.push(A.precision),u.push(A.outputColorSpace),u.push(A.envMapMode),u.push(A.envMapPMREM),u.push(A.envMapMaxLod),u.push(A.envMapSize),u.push(A.mapUv),u.push(A.alphaMapUv),u.push(A.lightMapUv),u.push(A.aoMapUv),u.push(A.bumpMapUv),u.push(A.normalMapUv),u.push(A.displacementMapUv),u.push(A.emissiveMapUv),u.push(A.metalnessMapUv),u.push(A.roughnessMapUv),u.push(A.anisotropyMapUv),u.push(A.clearcoatMapUv),u.push(A.clearcoatNormalMapUv),u.push(A.clearcoatRoughnessMapUv),u.push(A.diffuseRoughnessMapUv),u.push(A.iridescenceMapUv),u.push(A.iridescenceThicknessMapUv),u.push(A.sheenColorMapUv),u.push(A.sheenRoughnessMapUv),u.push(A.specularMapUv),u.push(A.specularColorMapUv),u.push(A.specularIntensityMapUv),u.push(A.transmissionMapUv),u.push(A.thicknessMapUv),u.push(A.combine),u.push(A.fogExp2),u.push(A.sizeAttenuation),u.push(A.morphTargetsCount),u.push(A.numSunLights),u.push(A.numDirLights),u.push(A.numPointLights),u.push(A.numSpotLights),u.push(A.numSpotLightMaps),u.push(A.numHemiLights),u.push(A.numRectAreaLights),u.push(A.numSunLightShadows),u.push(A.numDirLightShadows),u.push(A.numPointLightShadows),u.push(A.numSpotLightShadows),u.push(A.numSpotLightShadowsWithMaps),u.push(A.numLightProbeGrids),u.push(A.shadowMapType),u.push(A.toneMapping),u.push(A.numClippingPlanes),u.push(A.numClipIntersection),u.push(A.depthPacking)}function _(u,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function E(u){let A=p[u.type],G;if(A){let L=Wn[A];G=Kc.clone(L.uniforms)}else G=u.uniforms;return G}function P(u,A){let G=h.get(A);return G!==void 0?++G.usedTimes:(G=new Jm(i,A,u,s),c.push(G),h.set(A,G)),G}function I(u){if(--u.usedTimes===0){let A=c.indexOf(u);c[A]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function D(u){o.remove(u)}function T(){o.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:E,acquireProgram:P,releaseProgram:I,releaseShaderCache:D,programs:c,dispose:T}}function jm(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function t0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function o(p,x,y,b,m,_){let E=i[t];return E===void 0?(E={id:p.id,object:p,geometry:x,material:y,materialVariant:a(p),groupOrder:b,renderOrder:p.renderOrder,z:m,group:_},i[t]=E):(E.id=p.id,E.object=p,E.geometry=x,E.material=y,E.materialVariant=a(p),E.groupOrder=b,E.renderOrder=p.renderOrder,E.z=m,E.group=_),t++,E}function l(p,x,y,b,m,_,E){E.reversedDepth===!0&&(m=-m);let P=o(p,x,y,b,m,_);y.transmission>0?n.push(P):y.transparent===!0?s.push(P):e.push(P)}function c(p,x,y,b,m,_){let E=o(p,x,y,b,m,_);y.transmission>0?n.unshift(E):y.transparent===!0?s.unshift(E):e.unshift(E)}function h(p,x){e.length>1&&e.sort(p||t0),n.length>1&&n.sort(x||_h),s.length>1&&s.sort(x||_h)}function f(){for(let p=t,x=i.length;p<x;p++){let y=i[p];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function e0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new xh,i.set(n,[a])):s>=r.length?(a=new xh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function n0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new tt,color:new fe};break;case"SpotLight":e={position:new tt,direction:new tt,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new tt,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new tt,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return i[t.id]=e,e}}}function i0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var s0=0;function r0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function a0(i){let t=new n0,e=i0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new tt,r=new De,a=new De;function o(c){let h=0,f=0,p=0,x=0,y=0,b=0,m=0,_=0,E=0,P=0,I=0,D=0,T=0,u=0,A=0,G=0;c.sort(r0);for(let V=0,W=c.length;V<W;V++){let O=c[V],X=O.color,Z=O.intensity,nt=O.distance,Q=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===yi?Q=O.shadow.map.texture:Q=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=X.r*Z,f+=X.g*Z,p+=X.b*Z;else if(O.isSunLight){let ft=t.get(O);if(ft.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let it=O.shadow,ut=e.get(O);ut.shadowIntensity=it.intensity,ut.shadowBias=it.bias,ut.shadowNormalBias=it.normalBias,ut.shadowRadius=it.radius,ut.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[y]=ut,n.sunShadowMap[y]=Q;let Nt=it.getViewportCount();for(let Vt=0;Vt<Nt;Vt++)n.sunShadowMatrix[b+Vt]=it.getMatrix(Vt),n.sunShadowCascade[b+Vt]=it._cascadeData[Vt];b+=Nt,y++}n.sun[x]=ft,x++}else if(O.isDirectionalLight){let ft=t.get(O);if(ft.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let it=O.shadow,ut=e.get(O);ut.shadowIntensity=it.intensity,ut.shadowBias=it.bias,ut.shadowNormalBias=it.normalBias,ut.shadowRadius=it.radius,ut.shadowMapSize=it.mapSize,n.directionalShadow[m]=ut,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=O.shadow.matrix,D++}n.directional[m]=ft,m++}else if(O.isSpotLight){let ft=t.get(O);ft.position.setFromMatrixPosition(O.matrixWorld),ft.color.copy(X).multiplyScalar(Z),ft.distance=nt,ft.coneCos=Math.cos(O.angle),ft.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ft.decay=O.decay,n.spot[E]=ft;let it=O.shadow;if(O.map&&(n.spotLightMap[A]=O.map,A++,it.updateMatrices(O),O.castShadow&&G++),n.spotLightMatrix[E]=it.matrix,O.castShadow){let ut=e.get(O);ut.shadowIntensity=it.intensity,ut.shadowBias=it.bias,ut.shadowNormalBias=it.normalBias,ut.shadowRadius=it.radius,ut.shadowMapSize=it.mapSize,n.spotShadow[E]=ut,n.spotShadowMap[E]=Q,u++}E++}else if(O.isRectAreaLight){let ft=t.get(O);ft.color.copy(X).multiplyScalar(Z),ft.halfWidth.set(O.width*.5,0,0),ft.halfHeight.set(0,O.height*.5,0),n.rectArea[P]=ft,P++}else if(O.isPointLight){let ft=t.get(O);if(ft.color.copy(O.color).multiplyScalar(O.intensity),ft.distance=O.distance,ft.decay=O.decay,O.castShadow){let it=O.shadow,ut=e.get(O);ut.shadowIntensity=it.intensity,ut.shadowBias=it.bias,ut.shadowNormalBias=it.normalBias,ut.shadowRadius=it.radius,ut.shadowMapSize=it.mapSize,ut.shadowCameraNear=it.camera.near,ut.shadowCameraFar=it.camera.far,n.pointShadow[_]=ut,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=O.shadow.matrix,T++}n.point[_]=ft,_++}else if(O.isHemisphereLight){let ft=t.get(O);ft.skyColor.copy(O.color).multiplyScalar(Z),ft.groundColor.copy(O.groundColor).multiplyScalar(Z),n.hemi[I]=ft,I++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=p;let L=n.hash;(L.sunLength!==x||L.directionalLength!==m||L.pointLength!==_||L.spotLength!==E||L.rectAreaLength!==P||L.hemiLength!==I||L.numSunShadows!==y||L.numDirectionalShadows!==D||L.numPointShadows!==T||L.numSpotShadows!==u||L.numSpotMaps!==A)&&(n.sun.length=x,n.directional.length=m,n.spot.length=E,n.rectArea.length=P,n.point.length=_,n.hemi.length=I,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+A-G,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=G,L.sunLength=x,L.directionalLength=m,L.pointLength=_,L.spotLength=E,L.rectAreaLength=P,L.hemiLength=I,L.numSunShadows=y,L.numDirectionalShadows=D,L.numPointShadows=T,L.numSpotShadows=u,L.numSpotMaps=A,n.version=s0++)}function l(c,h){let f=0,p=0,x=0,y=0,b=0,m=0,_=h.matrixWorldInverse;for(let E=0,P=c.length;E<P;E++){let I=c[E];if(I.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(_),f++}else if(I.isDirectionalLight){let D=n.directional[p];D.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(_),p++}else if(I.isSpotLight){let D=n.spot[y];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),D.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(_),y++}else if(I.isRectAreaLight){let D=n.rectArea[b];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),a.identity(),r.copy(I.matrixWorld),r.premultiply(_),a.extractRotation(r),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),b++}else if(I.isPointLight){let D=n.point[x];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(_),x++}else if(I.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(_),m++}}}return{setup:o,setupView:l,state:n}}function vh(i){let t=new a0(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vh(i),t.set(s,[o])):r>=a.length?(o=new vh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var l0=`void main() {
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
}`,h0=[new tt(1,0,0),new tt(-1,0,0),new tt(0,1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1)],u0=[new tt(0,-1,0),new tt(0,-1,0),new tt(0,0,1),new tt(0,0,-1),new tt(0,-1,0),new tt(0,-1,0)],yh=new De,nr=new tt,wl=new tt;function f0(i,t,e){let n=new di,s=new ue,r=new ue,a=new Ie,o=new Qr,l=new jr,c={},h=e.maxTextureSize,f={[xi]:nn,[nn]:xi,[Mn]:Mn},p=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:l0,fragmentShader:c0}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let y=new Cn;y.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new en(y,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let _=this.type;this.render=function(T,u,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===fa&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let G=i.getRenderTarget(),L=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Pi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let O=_!==this.type;O&&u.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(Z=>Z.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,Z=T.length;X<Z;X++){let nt=T[X],Q=nt.shadow;if(Q===void 0){te("WebGLShadowMap:",nt,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ft=Q.getFrameExtents();s.multiply(ft),r.copy(Q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,Q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,Q.mapSize.y=r.y));let it=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=it,Q.map===null||O===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===hs){if(nt.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new gn(s.x,s.y,{format:yi,type:Pn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),Q.map.texture.name=nt.name+".shadowMap",Q.map.depthTexture=new ei(s.x,s.y,Sn),Q.map.depthTexture.name=nt.name+".shadowMapDepth",Q.map.depthTexture.format=Bn,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ue,Q.map.depthTexture.magFilter=Ue}else nt.isPointLight?(Q.map=new sr(s.x),Q.map.depthTexture=new Ds(s.x,In)):(Q.map=new gn(s.x,s.y),Q.map.depthTexture=new ei(s.x,s.y,In)),Q.map.depthTexture.name=nt.name+".shadowMap",Q.map.depthTexture.format=Bn,this.type===Xs?(Q.map.depthTexture.compareFunction=it?pl:dl,Q.map.depthTexture.minFilter=Qe,Q.map.depthTexture.magFilter=Qe):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Ue,Q.map.depthTexture.magFilter=Ue);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let ut=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();nt.isPointLight!==!0&&Q.updateMatrices(nt,A);let Nt=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:A.layers;for(let Vt=0;Vt<ut;Vt++){let ce=Q.getCamera(Vt);if(nt.isPointLight){let ht=Q.camera,St=Q.matrix,Bt=nt.distance||ht.far;Bt!==ht.far&&(ht.far=Bt,ht.updateProjectionMatrix()),nr.setFromMatrixPosition(nt.matrixWorld),ht.position.copy(nr),wl.copy(ht.position),wl.add(h0[Vt]),ht.up.copy(u0[Vt]),ht.lookAt(wl),ht.updateMatrixWorld(),St.makeTranslation(-nr.x,-nr.y,-nr.z),yh.multiplyMatrices(ht.projectionMatrix,ht.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(yh,ht.coordinateSystem,ht.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,Vt),i.clear();else{Vt===0&&(i.setRenderTarget(Q.map),i.clear());let ht=Q.getViewport(Vt);a.set(r.x*ht.x,r.y*ht.y,r.x*ht.z,r.y*ht.w),W.viewport(a)}n=Q.getFrustum(Vt),I(u,A,ce,nt,Nt,this.type)}Q.isPointLightShadow!==!0&&this.type===hs&&E(Q,A),Q.needsUpdate=!1}_=this.type,m.needsUpdate=!1,i.setRenderTarget(G,L,V)};function E(T,u){let A=t.update(b);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,x.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),T.mapPass===null?T.mapPass=new gn(s.x,s.y,{format:yi,type:Pn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(u,null,A,p,b,null),x.uniforms.shadow_pass.value=T.mapPass.texture,x.uniforms.resolution.value.set(T.map.width,T.map.height),x.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(u,null,A,x,b,null)}function P(T,u,A,G){let L=null,V=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(V!==void 0)L=V;else if(L=A.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let W=L.uuid,O=u.uuid,X=c[W];X===void 0&&(X={},c[W]=X);let Z=X[O];Z===void 0&&(Z=L.clone(),X[O]=Z,u.addEventListener("dispose",D)),L=Z}if(L.visible=u.visible,L.wireframe=u.wireframe,G===hs?L.side=u.shadowSide!==null?u.shadowSide:u.side:L.side=u.shadowSide!==null?u.shadowSide:f[u.side],L.alphaMap=u.alphaMap,L.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,L.map=u.map,L.clipShadows=u.clipShadows,L.clippingPlanes=u.clippingPlanes,L.clipIntersection=u.clipIntersection,L.displacementMap=u.displacementMap,L.displacementScale=u.displacementScale,L.displacementBias=u.displacementBias,L.wireframeLinewidth=u.wireframeLinewidth,L.linewidth=u.linewidth,A.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let W=i.properties.get(L);W.light=A}return L}function I(T,u,A,G,L,V){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&V===hs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let X=t.update(T),Z=T.material;if(Array.isArray(Z)){let nt=X.groups;for(let Q=0,ft=nt.length;Q<ft;Q++){let it=nt[Q],ut=Z[it.materialIndex];if(ut&&ut.visible){let Nt=P(T,ut,G,V);T.onBeforeShadow(i,T,u,A,X,Nt,it),i.renderBufferDirect(A,null,X,Nt,T,it),T.onAfterShadow(i,T,u,A,X,Nt,it)}}}else if(Z.visible){let nt=P(T,Z,G,V);T.onBeforeShadow(i,T,u,A,X,nt,null),i.renderBufferDirect(A,null,X,nt,T,null),T.onAfterShadow(i,T,u,A,X,nt,null)}}let O=T.children;for(let X=0,Z=O.length;X<Z;X++)I(O[X],u,A,G,L,V)}function D(T){T.target.removeEventListener("dispose",D);for(let A in c){let G=c[A],L=T.target.uuid;L in G&&(G[L].dispose(),delete G[L])}}}function d0(i,t){function e(){let F=!1,at=new Ie,_t=null,Mt=new Ie(0,0,0,0);return{setMask:function(Pt){_t!==Pt&&!F&&(i.colorMask(Pt,Pt,Pt,Pt),_t=Pt)},setLocked:function(Pt){F=Pt},setClear:function(Pt,Lt,$t,xt,ie){ie===!0&&(Pt*=xt,Lt*=xt,$t*=xt),at.set(Pt,Lt,$t,xt),Mt.equals(at)===!1&&(i.clearColor(Pt,Lt,$t,xt),Mt.copy(at))},reset:function(){F=!1,_t=null,Mt.set(-1,0,0,0)}}}function n(){let F=!1,at=!1,_t=null,Mt=null,Pt=null;return{setReversed:function(Lt){if(at!==Lt){let $t=t.get("EXT_clip_control");Lt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),at=Lt;let xt=Pt;Pt=null,this.setClear(xt)}},getReversed:function(){return at},setTest:function(Lt){Lt?It(i.DEPTH_TEST):Jt(i.DEPTH_TEST)},setMask:function(Lt){_t!==Lt&&!F&&(i.depthMask(Lt),_t=Lt)},setFunc:function(Lt){if(at&&(Lt=Jc[Lt]),Mt!==Lt){switch(Lt){case Ur:i.depthFunc(i.NEVER);break;case Fr:i.depthFunc(i.ALWAYS);break;case Or:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Br:i.depthFunc(i.EQUAL);break;case zr:i.depthFunc(i.GEQUAL);break;case kr:i.depthFunc(i.GREATER);break;case Vr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){Pt!==Lt&&(Pt=Lt,at&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){F=!1,_t=null,Mt=null,Pt=null,at=!1}}}function s(){let F=!1,at=null,_t=null,Mt=null,Pt=null,Lt=null,$t=null,xt=null,ie=null;return{setTest:function(Ht){F||(Ht?It(i.STENCIL_TEST):Jt(i.STENCIL_TEST))},setMask:function(Ht){at!==Ht&&!F&&(i.stencilMask(Ht),at=Ht)},setFunc:function(Ht,Dt,jt){(_t!==Ht||Mt!==Dt||Pt!==jt)&&(i.stencilFunc(Ht,Dt,jt),_t=Ht,Mt=Dt,Pt=jt)},setOp:function(Ht,Dt,jt){(Lt!==Ht||$t!==Dt||xt!==jt)&&(i.stencilOp(Ht,Dt,jt),Lt=Ht,$t=Dt,xt=jt)},setLocked:function(Ht){F=Ht},setClear:function(Ht){ie!==Ht&&(i.clearStencil(Ht),ie=Ht)},reset:function(){F=!1,at=null,_t=null,Mt=null,Pt=null,Lt=null,$t=null,xt=null,ie=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},p={},x=new WeakMap,y=[],b=null,m=!1,_=null,E=null,P=null,I=null,D=null,T=null,u=null,A=new fe(0,0,0),G=0,L=!1,V=null,W=null,O=null,X=null,Z=null,nt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ft=0,it=i.getParameter(i.VERSION);it.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(it)[1]),Q=ft>=1):it.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),Q=ft>=2);let ut=null,Nt={},Vt=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),ht=new Ie().fromArray(Vt),St=new Ie().fromArray(ce);function Bt(F,at,_t,Mt){let Pt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(F,Lt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<_t;$t++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(at,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(at+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Lt}let Zt={};Zt[i.TEXTURE_2D]=Bt(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),It(i.DEPTH_TEST),a.setFunc(ts),Se(!1),We(Xo),It(i.CULL_FACE),ye(Pi);function It(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Jt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Le(F,at){return F===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===at&&p[i.READ_FRAMEBUFFER]===at?!1:(i.bindFramebuffer(i.FRAMEBUFFER,at),p[i.DRAW_FRAMEBUFFER]=at,p[i.READ_FRAMEBUFFER]=at,!0):p[F]===at?!1:(i.bindFramebuffer(F,at),p[F]=at,!0)}function Xt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),p[F]||null}function ve(F,at){let _t=y,Mt=!1;if(F){_t=x.get(at),_t===void 0&&(_t=[],x.set(at,_t));let Pt=F.textures;if(_t.length!==Pt.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,$t=Pt.length;Lt<$t;Lt++)_t[Lt]=i.COLOR_ATTACHMENT0+Lt;_t.length=Pt.length,Mt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(_t)}function xe(F){return b!==F?(i.useProgram(F),b=F,!0):!1}let he={[Li]:i.FUNC_ADD,[_c]:i.FUNC_SUBTRACT,[xc]:i.FUNC_REVERSE_SUBTRACT};he[vc]=i.MIN,he[yc]=i.MAX;let Ee={[Mc]:i.ZERO,[Sc]:i.ONE,[bc]:i.SRC_COLOR,[Jo]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Ec]:i.DST_COLOR,[Tc]:i.DST_ALPHA,[wc]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[Rc]:i.ONE_MINUS_DST_COLOR,[Ac]:i.ONE_MINUS_DST_ALPHA,[Ic]:i.CONSTANT_COLOR,[Pc]:i.ONE_MINUS_CONSTANT_COLOR,[Lc]:i.CONSTANT_ALPHA,[Dc]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(F,at,_t,Mt,Pt,Lt,$t,xt,ie,Ht){if(F===Pi){m===!0&&(Jt(i.BLEND),m=!1);return}if(m===!1&&(It(i.BLEND),m=!0),F!==gc){if(F!==_||Ht!==L){if((E!==Li||D!==Li)&&(i.blendEquation(i.FUNC_ADD),E=Li,D=Li),Ht)switch(F){case us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case Yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qt("WebGLState: Invalid blending: ",F);break}else switch(F){case us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yo:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",F);break}P=null,I=null,T=null,u=null,A.set(0,0,0),G=0,_=F,L=Ht}return}Pt=Pt||at,Lt=Lt||_t,$t=$t||Mt,(at!==E||Pt!==D)&&(i.blendEquationSeparate(he[at],he[Pt]),E=at,D=Pt),(_t!==P||Mt!==I||Lt!==T||$t!==u)&&(i.blendFuncSeparate(Ee[_t],Ee[Mt],Ee[Lt],Ee[$t]),P=_t,I=Mt,T=Lt,u=$t),(xt.equals(A)===!1||ie!==G)&&(i.blendColor(xt.r,xt.g,xt.b,ie),A.copy(xt),G=ie),_=F,L=!1}function Be(F,at){F.side===Mn?Jt(i.CULL_FACE):It(i.CULL_FACE);let _t=F.side===nn;at&&(_t=!_t),Se(_t),F.blending===us&&F.transparent===!1?ye(Pi):ye(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Mt=F.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Jt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(F){V!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),V=F)}function We(F){F!==pc?(It(i.CULL_FACE),F!==W&&(F===Xo?i.cullFace(i.BACK):F===mc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Jt(i.CULL_FACE),W=F}function Ne(F){F!==O&&(Q&&i.lineWidth(F),O=F)}function Te(F,at,_t){F?(It(i.POLYGON_OFFSET_FILL),(X!==at||Z!==_t)&&(X=at,Z=_t,a.getReversed()&&(at=-at,_t=-_t),i.polygonOffset(at,_t))):Jt(i.POLYGON_OFFSET_FILL)}function an(F){F?It(i.SCISSOR_TEST):Jt(i.SCISSOR_TEST)}function on(F){F===void 0&&(F=i.TEXTURE0+nt-1),ut!==F&&(i.activeTexture(F),ut=F)}function q(F,at,_t){_t===void 0&&(ut===null?_t=i.TEXTURE0+nt-1:_t=ut);let Mt=Nt[_t];Mt===void 0&&(Mt={type:void 0,texture:void 0},Nt[_t]=Mt),(Mt.type!==F||Mt.texture!==at)&&(ut!==_t&&(i.activeTexture(_t),ut=_t),i.bindTexture(F,at||Zt[F]),Mt.type=F,Mt.texture=at)}function ln(){let F=Nt[ut];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function Re(){try{i.texSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function qt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function R(){try{i.texStorage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function v(){try{i.texStorage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function K(){try{i.texImage2D(...arguments)}catch(F){Qt("WebGLState:",F)}}function mt(){try{i.texImage3D(...arguments)}catch(F){Qt("WebGLState:",F)}}function ct(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function vt(F,at){f[F]!==at&&(i.pixelStorei(F,at),f[F]=at)}function bt(F){ht.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ht.copy(F))}function st(F){St.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),St.copy(F))}function lt(F,at){let _t=c.get(at);_t===void 0&&(_t=new WeakMap,c.set(at,_t));let Mt=_t.get(F);Mt===void 0&&(Mt=i.getUniformBlockIndex(at,F.name),i.uniformBlockBinding(at,Mt,Mt),_t.set(F,Mt))}function At(F,at,_t){let Pt=c.get(at).get(F);l[Pt]!==_t&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,_t),l[Pt]=_t)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ut=null,Nt={},p={},l={},x=new WeakMap,y=[],b=null,m=!1,_=null,E=null,P=null,I=null,D=null,T=null,u=null,A=new fe(0,0,0),G=0,L=!1,V=null,W=null,O=null,X=null,Z=null,ht.set(0,0,i.canvas.width,i.canvas.height),St.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:It,disable:Jt,bindFramebuffer:Le,getBoundFramebuffer:Xt,drawBuffers:ve,useProgram:xe,setBlending:ye,setMaterial:Be,setFlipSided:Se,setCullFace:We,setLineWidth:Ne,setPolygonOffset:Te,setScissorTest:an,activeTexture:on,bindTexture:q,unbindTexture:ln,compressedTexImage2D:be,compressedTexImage3D:re,texImage2D:K,texImage3D:mt,pixelStorei:vt,getParameter:ct,updateUBOMapping:lt,uniformBlockBinding:At,texStorage2D:R,texStorage3D:v,texSubImage2D:Rt,texSubImage3D:Re,compressedTexSubImage2D:qt,compressedTexSubImage3D:ee,scissor:bt,viewport:st,reset:kt}}function p0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,f=new Set,p,x=new WeakMap,y=new Set,b=new FinalizationRegistry(R=>y.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,v){return m?new OffscreenCanvas(R,v):is("canvas")}function E(R,v,K){let mt=1,ct=ee(R);if((ct.width>K||ct.height>K)&&(mt=K/Math.max(ct.width,ct.height)),mt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let vt=Math.floor(mt*ct.width),bt=Math.floor(mt*ct.height);p===void 0&&(p=_(vt,bt));let st=v?_(vt,bt):p;return st.width=vt,st.height=bt,st.getContext("2d").drawImage(R,0,0,vt,bt),te("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+vt+"x"+bt+")."),st}else return"data"in R&&te("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),R;return R}function P(R){return R.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function I(R){i.generateMipmap(R)}function D(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(R,v,K,mt,ct,vt=!1){if(R!==null){if(i[R]!==void 0)return i[R];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let bt;mt&&(bt=t.get("EXT_texture_norm16"),bt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=v;if(v===i.RED&&(K===i.FLOAT&&(st=i.R32F),K===i.HALF_FLOAT&&(st=i.R16F),K===i.UNSIGNED_BYTE&&(st=i.R8),K===i.UNSIGNED_SHORT&&bt&&(st=bt.R16_EXT),K===i.SHORT&&bt&&(st=bt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(st=i.R8UI),K===i.UNSIGNED_SHORT&&(st=i.R16UI),K===i.UNSIGNED_INT&&(st=i.R32UI),K===i.BYTE&&(st=i.R8I),K===i.SHORT&&(st=i.R16I),K===i.INT&&(st=i.R32I)),v===i.RG&&(K===i.FLOAT&&(st=i.RG32F),K===i.HALF_FLOAT&&(st=i.RG16F),K===i.UNSIGNED_BYTE&&(st=i.RG8),K===i.UNSIGNED_SHORT&&bt&&(st=bt.RG16_EXT),K===i.SHORT&&bt&&(st=bt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(st=i.RG8UI),K===i.UNSIGNED_SHORT&&(st=i.RG16UI),K===i.UNSIGNED_INT&&(st=i.RG32UI),K===i.BYTE&&(st=i.RG8I),K===i.SHORT&&(st=i.RG16I),K===i.INT&&(st=i.RG32I)),v===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(st=i.RGB8UI),K===i.UNSIGNED_SHORT&&(st=i.RGB16UI),K===i.UNSIGNED_INT&&(st=i.RGB32UI),K===i.BYTE&&(st=i.RGB8I),K===i.SHORT&&(st=i.RGB16I),K===i.INT&&(st=i.RGB32I)),v===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),K===i.UNSIGNED_INT&&(st=i.RGBA32UI),K===i.BYTE&&(st=i.RGBA8I),K===i.SHORT&&(st=i.RGBA16I),K===i.INT&&(st=i.RGBA32I)),v===i.RGB&&(K===i.UNSIGNED_SHORT&&bt&&(st=bt.RGB16_EXT),K===i.SHORT&&bt&&(st=bt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),v===i.RGBA){let lt=vt?Ts:me.getTransfer(ct);K===i.FLOAT&&(st=i.RGBA32F),K===i.HALF_FLOAT&&(st=i.RGBA16F),K===i.UNSIGNED_BYTE&&(st=lt===we?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&bt&&(st=bt.RGBA16_EXT),K===i.SHORT&&bt&&(st=bt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function u(R,v){let K;return R?v===null||v===In||v===Ni?K=i.DEPTH24_STENCIL8:v===Sn?K=i.DEPTH32F_STENCIL8:v===fs&&(K=i.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===In||v===Ni?K=i.DEPTH_COMPONENT24:v===Sn?K=i.DEPTH_COMPONENT32F:v===fs&&(K=i.DEPTH_COMPONENT16),K}function A(R,v){return P(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ue&&R.minFilter!==Qe?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function G(R){let v=new WeakRef(R);n.get(R).__ref=v,y.add(v),b.register(R,v,v)}function L(R){let v=n.get(R).__ref;v!==void 0&&(y.delete(v),b.unregister(v))}function V(R){O(R.target)}function W(R){X(R.target)}function O(R){R.removeEventListener("dispose",V),L(R),nt(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function X(R){R.removeEventListener("dispose",W),L(R),ft(R)}function Z(){for(let R of y){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?X(v):O(v))}y.clear(),f.clear()}function nt(R){let v=n.get(R);if(v.__webglInit===void 0)return;let K=R.source,mt=x.get(K);if(mt){let ct=mt[v.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&Q(R),Object.keys(mt).length===0&&x.delete(K)}n.remove(R)}function Q(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let K=R.source,mt=x.get(K);delete mt[v.__cacheKey],a.memory.textures--}function ft(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&O(K),R.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(v.__webglFramebuffer[ct]))for(let vt=0;vt<v.__webglFramebuffer[ct].length;vt++)i.deleteFramebuffer(v.__webglFramebuffer[ct][vt]);else i.deleteFramebuffer(v.__webglFramebuffer[ct]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ct])}else{if(Array.isArray(v.__webglFramebuffer))for(let ct=0;ct<v.__webglFramebuffer.length;ct++)i.deleteFramebuffer(v.__webglFramebuffer[ct]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ct=0;ct<v.__webglColorRenderbuffer.length;ct++)v.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ct]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let mt=R.textures;for(let ct=0,vt=mt.length;ct<vt;ct++){let bt=n.get(mt[ct]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(mt[ct])}n.remove(R)}let it=0;function ut(){it=0}function Nt(){return it}function Vt(R){it=R}function ce(){let R=it;return R>=s.maxTextures&&te("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,R}function ht(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function St(R,v){let K=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let mt=R.image;if(mt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(K,R,v);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+v)}function Bt(R,v){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){ye(K,R,v);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+v)}function Zt(R,v){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){ye(K,R,v);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+v)}function It(R,v){let K=n.get(R);if(R.version>0&&K.__version!==R.version){Be(K,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+v)}let Jt={[es]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Gr]:i.MIRRORED_REPEAT},Le={[Ue]:i.NEAREST,[da]:i.NEAREST_MIPMAP_NEAREST,[rl]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Fc]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Xt={[kc]:i.NEVER,[ml]:i.ALWAYS,[Vc]:i.LESS,[dl]:i.LEQUAL,[Gc]:i.EQUAL,[pl]:i.GEQUAL,[Hc]:i.GREATER,[Wc]:i.NOTEQUAL};function ve(R,v){let K=v.magFilter,mt=v.minFilter;if(v.type===Sn&&v.format!==Bn&&v.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((K!==Ue||mt!==Ue&&mt!==da)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Ue,mt=mt!==Ue&&mt!==Qe&&v.mipmaps.length>0?da:Ue),i.texParameteri(R,i.TEXTURE_WRAP_S,Jt[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Jt[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Jt[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Le[K]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Le[mt]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ue||v.minFilter!==rl&&v.minFilter!==Di||v.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function xe(R,v){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",V),G(v));let mt=v.source,ct=x.get(mt);ct===void 0&&(ct={},x.set(mt,ct));let vt=ht(v);if(vt!==R.__cacheKey){ct[vt]===void 0&&(ct[vt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ct[vt].usedTimes++;let bt=ct[R.__cacheKey];bt!==void 0&&(ct[R.__cacheKey].usedTimes--,bt.usedTimes===0&&Q(v)),R.__cacheKey=vt,R.__webglTexture=ct[vt].texture}return K}function he(R,v,K){return Math.floor(Math.floor(R/K)/v)}function Ee(R,v,K,mt){let vt=R.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,K,mt,v.data);else{vt.sort((kt,F)=>kt.start-F.start);let bt=0;for(let kt=1;kt<vt.length;kt++){let F=vt[bt],at=vt[kt],_t=F.start+F.count,Mt=he(at.start,v.width,4),Pt=he(F.start,v.width,4);at.start<=_t+1&&Mt===Pt&&he(at.start+at.count-1,v.width,4)===Mt?F.count=Math.max(F.count,at.start+at.count-F.start):(++bt,vt[bt]=at)}vt.length=bt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),At=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let kt=0,F=vt.length;kt<F;kt++){let at=vt[kt],_t=Math.floor(at.start/4),Mt=Math.ceil(at.count/4),Pt=_t%v.width,Lt=Math.floor(_t/v.width),$t=Mt,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Lt,$t,xt,K,mt,v.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,At)}}function ye(R,v,K){let mt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(mt=i.TEXTURE_3D);let ct=xe(R,v),vt=v.source;e.bindTexture(mt,R.__webglTexture,i.TEXTURE0+K);let bt=n.get(vt);if(vt.version!==bt.__version||ct===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let xt=me.getPrimaries(me.workingColorSpace),ie=v.colorSpace===si?null:me.getPrimaries(v.colorSpace),Ht=v.colorSpace===si||xt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let lt=E(v.image,!1,s.maxTextureSize);lt=qt(v,lt);let At=r.convert(v.format,v.colorSpace),kt=r.convert(v.type),F=T(v.internalFormat,At,kt,v.normalized,v.colorSpace,v.isVideoTexture);ve(mt,v);let at,_t=v.mipmaps,Mt=v.isVideoTexture!==!0,Pt=bt.__version===void 0||ct===!0,Lt=vt.dataReady,$t=A(v,lt);if(v.isDepthTexture)F=u(v.format===Gn,v.type),Pt&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,F,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,F,lt.width,lt.height,0,At,kt,null));else if(v.isDataTexture)if(_t.length>0){Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,$t,F,_t[0].width,_t[0].height);for(let xt=0,ie=_t.length;xt<ie;xt++)at=_t[xt],Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,at.width,at.height,At,kt,at.data):e.texImage2D(i.TEXTURE_2D,xt,F,at.width,at.height,0,At,kt,at.data);v.generateMipmaps=!1}else Mt?(Pt&&e.texStorage2D(i.TEXTURE_2D,$t,F,lt.width,lt.height),Lt&&Ee(v,lt,At,kt)):e.texImage2D(i.TEXTURE_2D,0,F,lt.width,lt.height,0,At,kt,lt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Mt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,F,_t[0].width,_t[0].height,lt.depth);for(let xt=0,ie=_t.length;xt<ie;xt++)if(at=_t[xt],v.format!==Ln)if(At!==null)if(Mt){if(Lt)if(v.layerUpdates.size>0){let Ht=Sl(at.width,at.height,v.format,v.type);for(let Dt of v.layerUpdates){let jt=at.data.subarray(Dt*Ht/at.data.BYTES_PER_ELEMENT,(Dt+1)*Ht/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Dt,at.width,at.height,1,At,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,at.width,at.height,lt.depth,At,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,F,at.width,at.height,lt.depth,0,at.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,at.width,at.height,lt.depth,At,kt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,F,at.width,at.height,lt.depth,0,At,kt,at.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Mt&&Pt&&e.texStorage2D(i.TEXTURE_2D,$t,F,_t[0].width,_t[0].height);for(let xt=0,ie=_t.length;xt<ie;xt++)at=_t[xt],v.format!==Ln?At!==null?Mt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,at.width,at.height,At,at.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,F,at.width,at.height,0,at.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,at.width,at.height,At,kt,at.data):e.texImage2D(i.TEXTURE_2D,xt,F,at.width,at.height,0,At,kt,at.data)}else if(v.isDataArrayTexture)if(Mt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,F,lt.width,lt.height,lt.depth),Lt)if(v.layerUpdates.size>0){let xt=Sl(lt.width,lt.height,v.format,v.type);for(let ie of v.layerUpdates){let Ht=lt.data.subarray(ie*xt/lt.data.BYTES_PER_ELEMENT,(ie+1)*xt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,lt.width,lt.height,1,At,kt,Ht)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,At,kt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,lt.width,lt.height,lt.depth,0,At,kt,lt.data);else if(v.isData3DTexture)Mt?(Pt&&e.texStorage3D(i.TEXTURE_3D,$t,F,lt.width,lt.height,lt.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,At,kt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,F,lt.width,lt.height,lt.depth,0,At,kt,lt.data);else if(v.isFramebufferTexture){if(Pt)if(Mt)e.texStorage2D(i.TEXTURE_2D,$t,F,lt.width,lt.height);else{let xt=lt.width,ie=lt.height;for(let Ht=0;Ht<$t;Ht++)e.texImage2D(i.TEXTURE_2D,Ht,F,xt,ie,0,At,kt,null),xt>>=1,ie>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==xt){xt.appendChild(lt),f.add(v),xt.onpaint=jt=>{let Fe=jt.changedElements;for(let dn of f)Fe.includes(dn.image)&&(dn.needsUpdate=!0)},xt.requestPaint();return}let ie;try{ie=xt.getElementImageDefaultSize(lt)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;xt.requestPaint();return}let Ht=Math.ceil(ie.width),Dt=Math.ceil(ie.height);if(Ht===0||Dt===0)return;(Pt||R.__width!==Ht||R.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ht,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ht,R.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,lt,{width:Ht,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Mt&&Pt){let xt=ee(_t[0]);e.texStorage2D(i.TEXTURE_2D,$t,F,xt.width,xt.height)}for(let xt=0,ie=_t.length;xt<ie;xt++)at=_t[xt],Mt?Lt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,At,kt,at):e.texImage2D(i.TEXTURE_2D,xt,F,At,kt,at);v.generateMipmaps=!1}else if(Mt){if(Pt){let xt=ee(lt);e.texStorage2D(i.TEXTURE_2D,$t,F,xt.width,xt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,kt,lt)}else e.texImage2D(i.TEXTURE_2D,0,F,At,kt,lt);P(v)&&v.mipmapsAutoUpdate===!0&&I(mt),bt.__version=vt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Be(R,v,K){if(v.image.length!==6)return;let mt=xe(R,v),ct=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let vt=n.get(ct);if(ct.version!==vt.__version||mt===!0){e.activeTexture(i.TEXTURE0+K);let bt=me.getPrimaries(me.workingColorSpace),st=v.colorSpace===si?null:me.getPrimaries(v.colorSpace),lt=v.colorSpace===si||bt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let At=v.isCompressedTexture||v.image[0].isCompressedTexture,kt=v.image[0]&&v.image[0].isDataTexture,F=[];for(let Dt=0;Dt<6;Dt++)!At&&!kt?F[Dt]=E(v.image[Dt],!0,s.maxCubemapSize):F[Dt]=kt?v.image[Dt].image:v.image[Dt],F[Dt]=qt(v,F[Dt]);let at=F[0],_t=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),Pt=T(v.internalFormat,_t,Mt,v.normalized,v.colorSpace),Lt=v.isVideoTexture!==!0,$t=vt.__version===void 0||mt===!0,xt=ct.dataReady,ie=A(v,at);ve(i.TEXTURE_CUBE_MAP,v);let Ht;if(v.isDepthTexture){if(Pt=u(v.format===Gn,v.type),$t)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,at.width,at.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,at.width,at.height,0,_t,Mt,null)}else if(At){Lt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Pt,at.width,at.height);for(let Dt=0;Dt<6;Dt++){Ht=F[Dt].mipmaps;for(let jt=0;jt<Ht.length;jt++){let Fe=Ht[jt];v.format!==Ln?_t!==null?Lt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt,0,0,Fe.width,Fe.height,_t,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt,Pt,Fe.width,Fe.height,0,Fe.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt,0,0,Fe.width,Fe.height,_t,Mt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt,Pt,Fe.width,Fe.height,0,_t,Mt,Fe.data)}}}else{if(Ht=v.mipmaps,Lt&&$t){Ht.length>0&&ie++;let Dt=ee(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Pt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(kt){Lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,F[Dt].width,F[Dt].height,_t,Mt,F[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,F[Dt].width,F[Dt].height,0,_t,Mt,F[Dt].data);for(let jt=0;jt<Ht.length;jt++){let dn=Ht[jt].image[Dt].image;Lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt+1,0,0,dn.width,dn.height,_t,Mt,dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt+1,Pt,dn.width,dn.height,0,_t,Mt,dn.data)}}else{Lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,_t,Mt,F[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,_t,Mt,F[Dt]);for(let jt=0;jt<Ht.length;jt++){let Fe=Ht[jt];Lt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt+1,0,0,_t,Mt,Fe.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,jt+1,Pt,_t,Mt,Fe.image[Dt])}}}P(v)&&v.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),vt.__version=ct.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Se(R,v,K,mt,ct,vt){let bt=r.convert(K.format,K.colorSpace),st=r.convert(K.type),lt=T(K.internalFormat,bt,st,K.normalized,K.colorSpace),At=n.get(v),kt=n.get(K);if(kt.__renderTarget=v,!At.__hasExternalTextures){let F=Math.max(1,v.width>>vt),at=Math.max(1,v.height>>vt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,vt,lt,F,at,v.depth,0,bt,st,null):e.texImage2D(ct,vt,lt,F,at,0,bt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ct,kt.__webglTexture,0,re(v)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ct,kt.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function We(R,v,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let mt=v.depthTexture,ct=mt&&mt.isDepthTexture?mt.type:null,vt=u(v.stencilBuffer,ct),bt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(v),vt,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(v),vt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,vt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,R)}else{let mt=v.textures;for(let ct=0;ct<mt.length;ct++){let vt=mt[ct],bt=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),lt=T(vt.internalFormat,bt,st,vt.normalized,vt.colorSpace);Rt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(v),lt,v.width,v.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ne(R,v,K){let mt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=n.get(v.depthTexture);ct.__renderTarget=v;let vt=mt?v.depthTexture.image[0]:v.depthTexture.image;(!ct.__webglTexture||vt.width!==v.width||vt.height!==v.height)&&(vt.width=v.width,vt.height=v.height,v.depthTexture.needsUpdate=!0),mt?It(v.depthTexture,0):St(v.depthTexture,0);let bt=ct.__webglTexture,st=re(v),lt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,At=v.depthTexture.format===Gn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Bn)Rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,lt,bt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,At,lt,bt,0);else if(v.depthTexture.format===Gn)Rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,At,lt,bt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,At,lt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(R){let v=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let mt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),mt){let ct=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,mt.removeEventListener("dispose",ct)};mt.addEventListener("dispose",ct),v.__depthDisposeCallback=ct}v.__boundDepthTexture=mt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(K)for(let mt=0;mt<6;mt++)Ne(v.__webglFramebuffer[mt],R,mt);else R.texture.mipmaps.length>0?Ne(v.__webglFramebuffer[0],R,0):Ne(v.__webglFramebuffer,R,0);else if(K){v.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[mt]),v.__webglDepthbuffer[mt]===void 0)v.__webglDepthbuffer[mt]=i.createRenderbuffer(),We(v.__webglDepthbuffer[mt],R,!1);else{let ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,vt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),We(v.__webglDepthbuffer,R,!1);else{let ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function an(R,v,K){let mt=n.get(R);v!==void 0&&Se(mt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Te(R)}function on(R){let v=R.texture,K=n.get(R),mt=n.get(v);R.addEventListener("dispose",W),G(R);let ct=R.textures,vt=R.isWebGLCubeRenderTarget===!0,bt=ct.length>1;if(bt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=v.version,a.memory.textures++),vt){K.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps.length>0){K.__webglFramebuffer[st]=[];for(let lt=0;lt<v.mipmaps.length;lt++)K.__webglFramebuffer[st][lt]=i.createFramebuffer()}else K.__webglFramebuffer[st]=i.createFramebuffer()}else{if(v.mipmaps.length>0){K.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)K.__webglFramebuffer[st]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(bt)for(let st=0,lt=ct.length;st<lt;st++){let At=n.get(ct[st]);At.__webglTexture===void 0&&(At.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Rt(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let st=0;st<ct.length;st++){let lt=ct[st];K.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[st]);let At=r.convert(lt.format,lt.colorSpace),kt=r.convert(lt.type),F=T(lt.internalFormat,At,kt,lt.normalized,lt.colorSpace,R.isXRRenderTarget===!0),at=re(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,F,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,K.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),We(K.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),ve(i.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)Se(K.__webglFramebuffer[st][lt],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,lt);else Se(K.__webglFramebuffer[st],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);P(v)?I(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let st=0,lt=ct.length;st<lt;st++){let At=ct[st],kt=n.get(At),F=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(F=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,kt.__webglTexture),ve(F,At),Se(K.__webglFramebuffer,R,At,i.COLOR_ATTACHMENT0+st,F,0),P(At)&&I(F)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,mt.__webglTexture),ve(st,v),v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)Se(K.__webglFramebuffer[lt],R,v,i.COLOR_ATTACHMENT0,st,lt);else Se(K.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,st,0);P(v)?I(st):v.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Te(R)}function q(R){let v=R.textures;for(let K=0,mt=v.length;K<mt;K++){let ct=v[K];if(P(ct)&&ct.mipmapsAutoUpdate===!0){let vt=D(R),bt=n.get(ct).__webglTexture;e.bindTexture(vt,bt),I(vt),e.unbindTexture()}}}let ln=[];function be(R){if(R.samples>0){if(Rt(R)===!1){let v=R.textures,K=R.width,mt=R.height,ct=i.COLOR_BUFFER_BIT,vt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(R),st=v.length>1;if(st)for(let At=0;At<v.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let At=0;At<v.length;At++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[At]);let kt=n.get(v[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,K,mt,0,0,K,mt,ct,i.NEAREST),l===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+At),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ln.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let At=0;At<v.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,bt.__webglColorRenderbuffer[At]);let kt=n.get(v[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function re(R){return Math.min(s.maxSamples,R.samples)}function Rt(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function qt(R,v){let K=R.colorSpace,mt=R.format,ct=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==ws&&K!==si&&(me.getTransfer(K)===we?(mt!==Ln||ct!==fn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",K)),v}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=ut,this.getTextureUnits=Nt,this.setTextureUnits=Vt,this.setTexture2D=St,this.setTexture2DArray=Bt,this.setTexture3D=Zt,this.setTextureCube=It,this.rebindTextures=an,this.setupRenderTarget=on,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Rt,this.dispose=Z}function m0(i,t){function e(n,s=si){let r,a=me.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===ma)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ga)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ll)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===al)return i.BYTE;if(n===ol)return i.SHORT;if(n===fs)return i.UNSIGNED_SHORT;if(n===pa)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===hl)return i.ALPHA;if(n===ul)return i.RGB;if(n===Ln)return i.RGBA;if(n===Bn)return i.DEPTH_COMPONENT;if(n===Gn)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===_a)return i.RED_INTEGER;if(n===yi)return i.RG;if(n===xa)return i.RG_INTEGER;if(n===va)return i.RGBA_INTEGER;if(n===Js||n===$s||n===Ks||n===Qs)if(a===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Js)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Js)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ya||n===Ma||n===Sa||n===ba)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ya)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ba)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Ta||n===Aa||n===Ea||n===Ra||n===js||n===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Ta)return a===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Aa)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ea)return r.COMPRESSED_R11_EAC;if(n===Ra)return r.COMPRESSED_SIGNED_R11_EAC;if(n===js)return r.COMPRESSED_RG11_EAC;if(n===Ca)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ia||n===Pa||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Oa||n===Ba||n===za||n===ka||n===Va||n===Ga||n===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ia)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===La)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fa)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oa)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ga)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return a===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wa||n===Xa||n===qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wa)return a===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ya||n===Za||n===tr||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ya)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var g0=`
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

}`,Ll=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ns(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:g0,fragmentShader:_0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new en(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dl=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,x=null,y=null,b=typeof XRWebGLBinding<"u",m=new Ll,_={},E=e.getContextAttributes(),P=null,I=null,D=[],T=[],u=new ue,A=null,G=null,L=new $e;L.viewport=new Ie;let V=new $e;V.viewport=new Ie;let W=[L,V],O=new ua,X=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ht){let St=D[ht];return St===void 0&&(St=new as,D[ht]=St),St.getTargetRaySpace()},this.getControllerGrip=function(ht){let St=D[ht];return St===void 0&&(St=new as,D[ht]=St),St.getGripSpace()},this.getHand=function(ht){let St=D[ht];return St===void 0&&(St=new as,D[ht]=St),St.getHandSpace()};function nt(ht){let St=T.indexOf(ht.inputSource);if(St===-1)return;let Bt=D[St];Bt!==void 0&&(Bt.update(ht.inputSource,ht.frame,c||a),Bt.dispatchEvent({type:ht.type,data:ht.inputSource}))}function Q(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ft);for(let ht=0;ht<D.length;ht++){let St=T[ht];St!==null&&(T[ht]=null,D[ht].disconnect(St))}X=null,Z=null,m.reset();for(let ht in _)delete _[ht];if(t.setRenderTarget(P),x=null,p=null,f=null,s=null,I=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(u.width,u.height,!1),G!==null){let ht=G.camera;ht.fov=G.fov,ht.zoom=G.zoom,ht.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ht){r=ht,n.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ht){o=ht,n.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ht){c=ht},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ht){if(s=ht,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ft),E.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(u),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Zt=null,It=null;E.depth&&(It=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=E.stencil?Gn:Bn,Zt=E.stencil?Ni:In);let Jt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Jt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),I=new gn(p.textureWidth,p.textureHeight,{format:Ln,type:fn,depthTexture:new ei(p.textureWidth,p.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Bt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new gn(x.framebufferWidth,x.framebufferHeight,{format:Ln,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ft(ht){for(let St=0;St<ht.removed.length;St++){let Bt=ht.removed[St],Zt=T.indexOf(Bt);Zt>=0&&(T[Zt]=null,D[Zt].disconnect(Bt))}for(let St=0;St<ht.added.length;St++){let Bt=ht.added[St],Zt=T.indexOf(Bt);if(Zt===-1){for(let Jt=0;Jt<D.length;Jt++)if(Jt>=T.length){T.push(Bt),Zt=Jt;break}else if(T[Jt]===null){T[Jt]=Bt,Zt=Jt;break}if(Zt===-1)break}let It=D[Zt];It&&It.connect(Bt)}}function it(ht,St){St===null?ht.matrixWorld.copy(ht.matrix):ht.matrixWorld.multiplyMatrices(St.matrixWorld,ht.matrix),ht.matrixWorldInverse.copy(ht.matrixWorld).invert()}this.updateCamera=function(ht){if(s===null)return;let St=ht.near,Bt=ht.far;m.texture!==null&&(m.depthNear>0&&(St=m.depthNear),m.depthFar>0&&(Bt=m.depthFar)),O.near=V.near=L.near=St,O.far=V.far=L.far=Bt,(X!==O.near||Z!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,Z=O.far),O.layers.mask=ht.layers.mask|6,L.layers.mask=O.layers.mask&-5,V.layers.mask=O.layers.mask&-3;let Zt=ht.parent,It=O.cameras;it(O,Zt);for(let Jt=0;Jt<It.length;Jt++)it(It[Jt],Zt);O.projectionMatrix.copy(L.projectionMatrix),O.projectionMatrixInverse.copy(L.projectionMatrixInverse),G===null&&ht.isPerspectiveCamera&&(G={camera:ht,fov:ht.fov,zoom:ht.zoom}),ut(ht,O,Zt)};function ut(ht,St,Bt){Bt===null?ht.matrix.copy(St.matrixWorld):(ht.matrix.copy(Bt.matrixWorld),ht.matrix.invert(),ht.matrix.multiply(St.matrixWorld)),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.updateMatrixWorld(!0),ht.projectionMatrix.copy(St.projectionMatrix),ht.projectionMatrixInverse.copy(St.projectionMatrixInverse),ht.isPerspectiveCamera&&(ht.fov=Wr*2*Math.atan(1/ht.projectionMatrix.elements[5]),ht.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function(ht){l=ht,p!==null&&(p.fixedFoveation=ht),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ht)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(ht){return _[ht]};let Nt=null;function Vt(ht,St){if(h=St.getViewerPose(c||a),y=St,h!==null){let Bt=h.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let Zt=!1;Bt.length!==O.cameras.length&&(O.cameras.length=0,Zt=!0);for(let Xt=0;Xt<Bt.length;Xt++){let ve=Bt[Xt],xe=null;if(x!==null)xe=x.getViewport(ve);else{let Ee=f.getViewSubImage(p,ve);xe=Ee.viewport,Xt===0&&(t.setRenderTargetTextures(I,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(I))}let he=W[Xt];he===void 0&&(he=new $e,he.layers.enable(Xt),he.viewport=new Ie,W[Xt]=he),he.matrix.fromArray(ve.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(ve.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(xe.x,xe.y,xe.width,xe.height),Xt===0&&(O.matrix.copy(he.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Zt===!0&&O.cameras.push(he)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Xt=f.getDepthInformation(Bt[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,s.renderState)}if(It&&It.includes("camera-access")&&b){t.state.unbindTexture(),f=n.getBinding();for(let Xt=0;Xt<Bt.length;Xt++){let ve=Bt[Xt].camera;if(ve){let xe=_[ve];xe||(xe=new Ns,_[ve]=xe);let he=f.getCameraImage(ve);xe.sourceTexture=he}}}}for(let Bt=0;Bt<D.length;Bt++){let Zt=T[Bt],It=D[Bt];Zt!==null&&It!==void 0&&It.update(Zt,St,c||a)}Nt&&Nt(ht,St),St.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:St}),y=null}let ce=new Mh;ce.setAnimationLoop(Vt),this.setAnimationLoop=function(ht){Nt=ht},this.dispose=function(){}}},x0=new De,Ph=new ne;Ph.set(-1,0,0,0,1,0,0,0,1);function v0(i,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,vl(i)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function s(m,_,E,P,I){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),f(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),p(m,_),_.isMeshPhysicalMaterial&&x(m,_,I)):_.isMeshMatcapMaterial?(r(m,_),y(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),b(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(a(m,_),_.isLineDashedMaterial&&o(m,_)):_.isPointsMaterial?l(m,_,E,P):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===nn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===nn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let E=t.get(_),P=E.envMap,I=E.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(x0.makeRotationFromEuler(I)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ph),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function a(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function o(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,E,P){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*E,m.scale.value=P*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function f(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function p(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function x(m,_,E){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===nn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function y(m,_){_.matcap&&(m.matcap.value=_.matcap)}function b(m,_){let E=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y0(i,t,e,n){let s={},r={};function a(E,P){let I=P.program;n.uniformBlockBinding(E,I,s[E.id])}function o(E,P){let I=s[E.id];I===void 0&&(y(E),I=l(E),s[E.id]=I,E.addEventListener("dispose",m));let D=P.program;n.updateUBOMapping(E,D);let T=t.render.frame;r[E.id]!==T&&(c(E),r[E.id]=T)}function l(E){let P=i.createBuffer(),I=E.__size,D=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,I,D),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(E){let P=s[E.id],I=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let T=0,u=I.length;T<u;T++){let A=I[T];if(Array.isArray(A))for(let G=0,L=A.length;G<L;G++)h(A[G],T,G,D);else h(A,T,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,P,I,D){if(p(E,P,I,D)===!0){let T=E.__offset,u=E.value;if(Array.isArray(u)){let A=0;for(let G=0;G<u.length;G++){let L=u[G],V=b(L,!0);f(L,E.__data,A),A+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else f(u,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,E.__data)}}function f(E,P,I){typeof E=="number"||typeof E=="boolean"?P[I]=E:E.isMatrix3?(P[I]=E.elements[0],P[I+1]=E.elements[1],P[I+2]=E.elements[2],P[I+3]=0,P[I+4]=E.elements[3],P[I+5]=E.elements[4],P[I+6]=E.elements[5],P[I+7]=0,P[I+8]=E.elements[6],P[I+9]=E.elements[7],P[I+10]=E.elements[8],P[I+11]=0):ArrayBuffer.isView(E)?P.set(E.subarray(0,P.length-I),I):E.toArray(P,I)}function p(E,P,I,D){let T=E.value,u=P+"_"+I;if(Array.isArray(T)){D[u]===void 0&&(D[u]=[]);let A=D[u],G=!1;for(let L=0;L<T.length;L++)x(T[L],A,L)===!0&&(G=!0);return G}return x(T,D,u)}function x(E,P,I){if(P[I]===void 0)return typeof E=="number"||typeof E=="boolean"?P[I]=E:ArrayBuffer.isView(E)?P[I]=E.slice():P[I]=E.clone(),!0;{let D=P[I];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return P[I]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(D.equals(E)===!1)return D.copy(E),!0}}return!1}function y(E){let P=E.uniforms,I=0,D=16;for(let u=0,A=P.length;u<A;u++){let G=Array.isArray(P[u])?P[u]:[P[u]];for(let L=0,V=G.length;L<V;L++){let W=G[L],O=Array.isArray(W.value)?W.value:[W.value],X=Array.isArray(P[u])||Array.isArray(W.value),Z=I;for(let Q=0,ft=O.length;Q<ft;Q++){let it=O[Q],ut=b(it,X),Nt=I%D,Vt=Nt%ut.boundary,ce=Nt+Vt;I+=Vt,ce!==0&&D-ce<ut.storage&&(I+=D-ce),Q===0&&(Z=I),I+=ut.storage}let nt=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new nt((I-Z)/Float32Array.BYTES_PER_ELEMENT),W.__offset=Z}}let T=I%D;return T>0&&(I+=D-T),E.__size=I,E.__cache={},this}function b(E,P){let I={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(I.boundary=4,I.storage=4):E.isVector2?(I.boundary=8,I.storage=8):E.isVector3||E.isColor?(I.boundary=16,I.storage=12):E.isVector4?(I.boundary=16,I.storage=16):E.isMatrix3?(I.boundary=16,I.storage=48):E.isMatrix4?(I.boundary=16,I.storage=64):E.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(I.boundary=16,I.storage=E.byteLength):te("WebGLRenderer: Unsupported uniform value type.",E),P===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function m(E){let P=E.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function _(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:_}}var M0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function S0(){return Hn===null&&(Hn=new Jr(M0,16,16,yi,Pn),Hn.name="DFG_LUT",Hn.minFilter=Qe,Hn.magFilter=Qe,Hn.wrapS=Un,Hn.wrapT=Un,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var so=class{constructor(t={}){let{canvas:e=qc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:x=fn}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let b=x,m=new Set([va,xa,_a]),_=new Set([fn,In,fs,Ni,ma,ga]),E=new Uint32Array(4),P=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,T=null,u=[],A=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,V=!1,W=null,O=null,X=null,Z=null;this._outputColorSpace=Je;let nt=0,Q=0,ft=null,it=-1,ut=null,Nt=new Ie,Vt=new Ie,ce=null,ht=new fe(0),St=0,Bt=e.width,Zt=e.height,It=1,Jt=null,Le=null,Xt=new Ie(0,0,Bt,Zt),ve=new Ie(0,0,Bt,Zt),xe=!1,he=new di,Ee=new $r,ye=!1,Be=!1,Se=new De,We=new tt,Ne=new Ie,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function on(){return ft===null?It:1}let q=n;function ln(d,w){return e.getContext(d,w)}let be,re,Rt,Re,qt,ee,R,v,K,mt,ct,vt,bt,st,lt,At,kt,F,at,_t,Mt,Pt,Lt;try{let d={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),q===null){let w="webgl2";if(q=ln(w,d),q===null)throw ln(w)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(d){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Qt("WebGLRenderer: "+d.message),d}function $t(){be=new Dp(q),be.init(),Mt=new m0(q,be),re=new Sp(q,be,t,Mt),Rt=new d0(q,be),re.reversedDepthBuffer&&p&&Rt.buffers.depth.setReversed(!0),O=q.createFramebuffer(),X=q.createFramebuffer(),Z=q.createFramebuffer(),Re=new Fp(q),qt=new jm,ee=new p0(q,be,Rt,qt,re,Mt,Re),R=new Lp(L),v=new Nu(q),Pt=new yp(q,v),K=new Np(q,v,Re,Pt),mt=new Bp(q,K,v,Pt,Re),F=new Op(q,re,ee),lt=new bp(qt),ct=new Qm(L,R,be,re,Pt,lt),vt=new v0(L,qt),bt=new e0,st=new o0(be),kt=new vp(L,R,Rt,mt,y,l),At=new f0(L,mt,re),Lt=new y0(q,Re,re,Rt),at=new Mp(q,be,Re),_t=new Up(q,be,Re),Re.programs=ct.programs,L.capabilities=re,L.extensions=be,L.properties=qt,L.renderLists=bt,L.shadowMap=At,L.state=Rt,L.info=Re}b!==fn&&(G=new kp(b,e.width,e.height,o,s,r));let xt=new Dl(L,q);this.xr=xt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let d=be.get("WEBGL_lose_context");d&&d.loseContext()},this.forceContextRestore=function(){let d=be.get("WEBGL_lose_context");d&&d.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(d){d===void 0||d===It||(It=d,this.setSize(Bt,Zt,!1))},this.getSize=function(d){return d.set(Bt,Zt)},this.setSize=function(d,w,U=!0){if(xt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Bt=d,Zt=w,e.width=Math.floor(d*It),e.height=Math.floor(w*It),U===!0&&(e.style.width=d+"px",e.style.height=w+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,d,w)},this.getDrawingBufferSize=function(d){return d.set(Bt*It,Zt*It).floor()},this.setDrawingBufferSize=function(d,w,U){Bt=d,Zt=w,It=U,e.width=Math.floor(d*U),e.height=Math.floor(w*U),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,d,w)},this.setEffects=function(d){if(b===fn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(d){for(let w=0;w<d.length;w++)if(d[w].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(d||[])},this.getCurrentViewport=function(d){return d.copy(Nt)},this.getViewport=function(d){return d.copy(Xt)},this.setViewport=function(d,w,U,C){d.isVector4?Xt.set(d.x,d.y,d.z,d.w):Xt.set(d,w,U,C),Rt.viewport(Nt.copy(Xt).multiplyScalar(on()).round())},this.getScissor=function(d){return d.copy(ve)},this.setScissor=function(d,w,U,C){d.isVector4?ve.set(d.x,d.y,d.z,d.w):ve.set(d,w,U,C),Rt.scissor(Vt.copy(ve).multiplyScalar(on()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(d){Rt.setScissorTest(xe=d)},this.setOpaqueSort=function(d){Jt=d},this.setTransparentSort=function(d){Le=d},this.getClearColor=function(d){return d.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(d=!0,w=!0,U=!0){let C=0;if(d){let N=!1;if(ft!==null){let Y=ft.texture.format;N=m.has(Y)}if(N){let Y=ft.texture.type,j=_.has(Y),J=kt.getClearColor(),et=kt.getClearAlpha(),pt=J.r,gt=J.g,wt=J.b;j?(E[0]=pt,E[1]=gt,E[2]=wt,E[3]=et,q.clearBufferuiv(q.COLOR,0,E)):(P[0]=pt,P[1]=gt,P[2]=wt,P[3]=et,q.clearBufferiv(q.COLOR,0,P))}else C|=q.COLOR_BUFFER_BIT}w&&(C|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(C|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&q.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(d){d.setRenderer(this),W=d},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),G!==null&&G.dispose(),kt.dispose(),bt.dispose(),st.dispose(),ee.dispose(),qt.dispose(),R.dispose(),mt.dispose(),K.dispose(),Pt.dispose(),Lt.dispose(),ct.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",bi),xt.removeEventListener("sessionend",Ae),bn.stop()};function ie(d){d.preventDefault(),_l("WebGLRenderer: Context Lost."),V=!0}function Ht(){_l("WebGLRenderer: Context Restored."),V=!1;let d=Re.autoReset,w=At.enabled,U=At.autoUpdate,C=At.needsUpdate,N=At.type;$t(),Re.autoReset=d,At.enabled=w,At.autoUpdate=U,At.needsUpdate=C,At.type=N}function Dt(d){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",d.statusMessage)}function jt(d){let w=d.target;w.removeEventListener("dispose",jt),Fe(w)}function Fe(d){dn(d),qt.remove(d)}function dn(d){let w=qt.get(d).programs;w!==void 0&&(w.forEach(function(U){ct.releaseProgram(U)}),(d.isShaderMaterial||d.isNodeMaterial)&&ct.releaseShaderCache(d))}this.renderBufferDirect=function(d,w,U,C,N,Y){w===null&&(w=Te);let j=N.isMesh&&N.matrixWorld.determinantAffine()<0,J=k(d,w,U,C,N);Rt.setMaterial(C,j);let et=U.index,pt=1;if(C.wireframe===!0){if(et=K.getWireframeAttribute(U),et===void 0)return;pt=2}let gt=U.drawRange,wt=U.attributes.position,dt=gt.start*pt,ot=(gt.start+gt.count)*pt;Y!==null&&(dt=Math.max(dt,Y.start*pt),ot=Math.min(ot,(Y.start+Y.count)*pt)),et!==null?(dt=Math.max(dt,0),ot=Math.min(ot,et.count)):wt!=null&&(dt=Math.max(dt,0),ot=Math.min(ot,wt.count));let yt=ot-dt;if(yt<0||yt===1/0)return;Pt.setup(N,C,J,U,et);let Ct,Ut=at;if(et!==null&&(Ct=v.get(et),Ut=_t,Ut.setIndex(Ct)),N.isMesh)C.wireframe===!0?(Rt.setLineWidth(C.wireframeLinewidth*on()),Ut.setMode(q.LINES)):Ut.setMode(q.TRIANGLES);else if(N.isLine){let zt=C.linewidth;zt===void 0&&(zt=1),Rt.setLineWidth(zt*on()),N.isLineSegments?Ut.setMode(q.LINES):N.isLineLoop?Ut.setMode(q.LINE_LOOP):Ut.setMode(q.LINE_STRIP)}else N.isPoints?Ut.setMode(q.POINTS):N.isSprite&&Ut.setMode(q.TRIANGLES);if(N.isBatchedMesh)if(be.get("WEBGL_multi_draw"))Ut.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let zt=N._multiDrawStarts,Et=N._multiDrawCounts,Yt=N._multiDrawCount,Tt=et?v.get(et).bytesPerElement:1,se=qt.get(C).currentProgram.getUniforms();for(let oe=0;oe<Yt;oe++)se.setValue(q,"_gl_DrawID",oe),Ut.render(zt[oe]/Tt,Et[oe])}else if(N.isInstancedMesh)Ut.renderInstances(dt,yt,N.count);else if(U.isInstancedBufferGeometry){let zt=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Et=Math.min(U.instanceCount,zt);Ut.renderInstances(dt,yt,Et)}else Ut.render(dt,yt)};function _s(d,w,U,C){W!==null&&d.isNodeMaterial&&W.setObject(C,d),ye===!0&&lt.setState(d,U,!1),d.transparent===!0&&d.side===Mn&&d.forceSinglePass===!1?(d.side=nn,d.needsUpdate=!0,M(d,w,C),d.side=xi,d.needsUpdate=!0,M(d,w,C),d.side=Mn):M(d,w,C)}this.compile=function(d,w,U=null){U===null&&(U=d),W!==null&&W.renderStart(d,w,U),T=st.get(U),T.init(w),A.push(T),U.traverseVisible(function(N){N.isLight&&N.layers.test(w.layers)&&(T.pushLight(N),N.castShadow&&T.pushShadow(N))}),d!==U&&d.traverseVisible(function(N){N.isLight&&N.layers.test(w.layers)&&(T.pushLight(N),N.castShadow&&T.pushShadow(N))}),T.setupLights(),W!==null&&W.updateLights(T.state.lightsArray),Be=this.localClippingEnabled,ye=lt.init(this.clippingPlanes,Be),ye===!0&&lt.setGlobalState(this.clippingPlanes,w),W!==null&&At.render(T.state.shadowsArray,U,w);let C=new Set;return d.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let Y=N.material;if(Y)if(Array.isArray(Y))for(let j=0;j<Y.length;j++){let J=Y[j];_s(J,U,w,N),C.add(J)}else _s(Y,U,w,N),C.add(Y)}),T=A.pop(),W!==null&&W.renderEnd(),C},this.compileAsync=function(d,w,U=null){let C=this.compile(d,w,U);return new Promise(N=>{function Y(){if(C.forEach(function(j){let et=qt.get(j).currentProgram;(et===void 0||et.isReady())&&C.delete(j)}),C.size===0){N(d);return}setTimeout(Y,10)}be.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let Fi=null;function Oi(d){Fi&&Fi(d)}function bi(){bn.stop()}function Ae(){bn.start()}let bn=new Mh;bn.setAnimationLoop(Oi),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(d){Fi=d,xt.setAnimationLoop(d),d===null?bn.stop():bn.start()},xt.addEventListener("sessionstart",bi),xt.addEventListener("sessionend",Ae),this.render=function(d,w){if(w!==void 0&&w.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;W!==null&&W.renderStart(d,w);let U=xt.enabled===!0&&xt.isPresenting===!0,C=G!==null&&(ft===null||U)&&G.begin(L,ft);if(d.matrixWorldAutoUpdate===!0&&d.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(w),w=xt.getCamera()),d.isScene===!0&&d.onBeforeRender(L,d,w,ft),T=st.get(d,A.length),T.init(w),T.state.textureUnits=ee.getTextureUnits(),A.push(T),Se.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),w.isArrayCamera?Ee.setFromArrayCamera(w):he.setFromProjectionMatrix(Se,yn,w.reversedDepth),Be=this.localClippingEnabled,ye=lt.init(this.clippingPlanes,Be),D=bt.get(d,u.length),D.init(),u.push(D),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let j=L.xr.getDepthSensingMesh();j!==null&&cn(j,w,-1/0,L.sortObjects)}cn(d,w,0,L.sortObjects),D.finish(),W!==null&&W.updateLights(T.state.lightsArray),L.sortObjects===!0&&D.sort(Jt,Le),an=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,an&&kt.addToRenderList(D,d),this.info.autoReset===!0&&this.info.reset(),ye===!0&&lt.beginShadows();let N=T.state.shadowsArray;if(At.render(N,d,w),ye===!0&&lt.endShadows(),(C&&G.hasRenderPass())===!1){let j=D.opaque,J=D.transmissive;if(T.setupLights(),w.isArrayCamera){let et=w.cameras;if(J.length>0)for(let pt=0,gt=et.length;pt<gt;pt++){let wt=et[pt];rr(j,J,d,wt)}an&&kt.render(d);for(let pt=0,gt=et.length;pt<gt;pt++){let wt=et[pt];Xn(D,d,wt,wt.viewport)}}else J.length>0&&rr(j,J,d,w),an&&kt.render(d),Xn(D,d,w)}ft!==null&&Q===0&&(ee.updateMultisampleRenderTarget(ft),ee.updateRenderTargetMipmap(ft)),C&&G.end(L),d.isScene===!0&&d.onAfterRender(L,d,w),Pt.resetDefaultState(),it=-1,ut=null,A.pop(),A.length>0?(T=A[A.length-1],ee.setTextureUnits(T.state.textureUnits),ye===!0&&lt.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,u.pop(),u.length>0?D=u[u.length-1]:D=null,W!==null&&W.renderEnd()};function cn(d,w,U,C){if(d.visible===!1)return;if(d.layers.test(w.layers)){if(d.isGroup)U=d.renderOrder;else if(d.isLOD)d.autoUpdate===!0&&d.update(w);else if(d.isLight)T.pushLight(d),d.castShadow&&T.pushShadow(d);else if(d.isSprite){let j=w.isArrayCamera?Ee:he;if(!d.frustumCulled||d.intersectsFrustum(j)){C&&Ne.setFromMatrixPosition(d.matrixWorld).applyMatrix4(Se);let J=mt.update(d),et=d.material;et.visible&&D.push(d,J,et,U,Ne.z,null,w)}}else if(d.isMesh||d.isLine||d.isPoints){let j=w.isArrayCamera?Ee:he;if(!d.frustumCulled||d.intersectsFrustum(j)){let J=mt.update(d),et=d.material;if(C&&(d.boundingSphere!==void 0?(d.boundingSphere===null&&d.computeBoundingSphere(),Ne.copy(d.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),Ne.copy(J.boundingSphere.center)),Ne.applyMatrix4(d.matrixWorld).applyMatrix4(Se)),Array.isArray(et)){let pt=J.groups;for(let gt=0,wt=pt.length;gt<wt;gt++){let dt=pt[gt],ot=et[dt.materialIndex];ot&&ot.visible&&D.push(d,J,ot,U,Ne.z,dt,w)}}else et.visible&&D.push(d,J,et,U,Ne.z,null,w)}}}let Y=d.children;for(let j=0,J=Y.length;j<J;j++)cn(Y[j],w,U,C)}function Xn(d,w,U,C){let{opaque:N,transmissive:Y,transparent:j}=d;T.setupLightsView(U),ye===!0&&lt.setGlobalState(L.clippingPlanes,U),C&&Rt.viewport(Nt.copy(C)),N.length>0&&Bi(N,w,U),Y.length>0&&Bi(Y,w,U),j.length>0&&Bi(j,w,U),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function rr(d,w,U,C){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[C.id]===void 0){let dt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[C.id]=new gn(1,1,{generateMipmaps:!0,type:dt?Pn:fn,minFilter:Di,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let Y=T.state.transmissionRenderTarget[C.id],j=C.viewport||Nt;Y.setSize(j.z*L.transmissionResolutionScale,j.w*L.transmissionResolutionScale);let J=L.getRenderTarget(),et=L.getActiveCubeFace(),pt=L.getActiveMipmapLevel();L.setRenderTarget(Y),L.getClearColor(ht),St=L.getClearAlpha(),St<1&&L.setClearColor(16777215,.5),L.clear(),an&&kt.render(U);let gt=L.toneMapping;L.toneMapping=Vn;let wt=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),T.setupLightsView(C),ye===!0&&lt.setGlobalState(L.clippingPlanes,C),Bi(d,U,C),ee.updateMultisampleRenderTarget(Y),ee.updateRenderTargetMipmap(Y),be.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let ot=0,yt=w.length;ot<yt;ot++){let Ct=w[ot],{object:Ut,geometry:zt,material:Et,group:Yt}=Ct;if(Et.side===Mn&&Ut.layers.test(C.layers)){let Tt=Et.side;Et.side=nn,Et.needsUpdate=!0,ho(Ut,U,C,zt,Et,Yt),Et.side=Tt,Et.needsUpdate=!0,dt=!0}}dt===!0&&(ee.updateMultisampleRenderTarget(Y),ee.updateRenderTargetMipmap(Y))}L.setRenderTarget(J,et,pt),L.setClearColor(ht,St),wt!==void 0&&(C.viewport=wt),L.toneMapping=gt}function Bi(d,w,U){let C=w.isScene===!0?w.overrideMaterial:null;for(let N=0,Y=d.length;N<Y;N++){let j=d[N],{object:J,geometry:et,group:pt}=j,gt=j.material;gt.allowOverride===!0&&C!==null&&(gt=C),J.layers.test(U.layers)&&ho(J,w,U,et,gt,pt)}}function ho(d,w,U,C,N,Y){W!==null&&N.isNodeMaterial&&W.setObject(d,N),d.onBeforeRender(L,w,U,C,N,Y),d.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,d.matrixWorld),d.normalMatrix.getNormalMatrix(d.modelViewMatrix),N.onBeforeRender(L,w,U,C,d,Y),N.transparent===!0&&N.side===Mn&&N.forceSinglePass===!1?(N.side=nn,N.needsUpdate=!0,L.renderBufferDirect(U,w,C,N,d,Y),N.side=xi,N.needsUpdate=!0,L.renderBufferDirect(U,w,C,N,d,Y),N.side=Mn):L.renderBufferDirect(U,w,C,N,d,Y),d.onAfterRender(L,w,U,C,N,Y)}function g(d){let w=0;for(let U of d)U.texture!==null&&w++;return w}function M(d,w,U){w.isScene!==!0&&(w=Te);let C=qt.get(d),N=T.state.lights,Y=T.state.shadowsArray,j=N.state.version,J=ct.getParameters(d,N.state,Y,w,U,T.state.lightProbeGridArray),et=ct.getProgramCacheKey(J),pt=C.programs;C.environment=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?w.environment:null,C.fog=w.fog;let gt=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap;C.envMap=R.get(d.envMap||C.environment,gt),C.envMapRotation=C.environment!==null&&d.envMap===null?w.environmentRotation:d.envMapRotation,pt===void 0&&(d.addEventListener("dispose",jt),pt=new Map,C.programs=pt,C.programVariants=new Map);let wt=pt.get(et);if(wt!==void 0){if(C.currentProgram===wt&&C.lightsStateVersion===j)return B(d,J),wt}else J.uniforms=ct.getUniforms(d),W!==null&&d.isNodeMaterial&&W.build(d,U,J),d.onBeforeCompile(J,L),wt=ct.acquireProgram(J,et),pt.set(et,wt),C.uniforms=J.uniforms;let dt=C.uniforms;return(!d.isShaderMaterial&&!d.isRawShaderMaterial||d.clipping===!0)&&(dt.clippingPlanes=lt.uniform),B(d,J),C.needsLights=$(d),C.lightsStateVersion=j,C.needsLights&&(dt.ambientLightColor.value=N.state.ambient,dt.sunLights.value=N.state.sun,dt.sunLightShadows.value=N.state.sunShadow,dt.directionalLights.value=N.state.directional,dt.directionalLightShadows.value=N.state.directionalShadow,dt.spotLights.value=N.state.spot,dt.spotLightShadows.value=N.state.spotShadow,dt.rectAreaLights.value=N.state.rectArea,dt.ltc_1.value=N.state.rectAreaLTC1,dt.ltc_2.value=N.state.rectAreaLTC2,dt.pointLights.value=N.state.point,dt.pointLightShadows.value=N.state.pointShadow,dt.hemisphereLights.value=N.state.hemi,dt.sunShadowMatrix.value=N.state.sunShadowMatrix,dt.sunShadowCascade.value=N.state.sunShadowCascade,dt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,dt.spotLightMatrix.value=N.state.spotLightMatrix,dt.spotLightMap.value=N.state.spotLightMap,dt.pointShadowMatrix.value=N.state.pointShadowMatrix),C.numLightProbeGrids=g(T.state.lightProbeGridArray),C.currentProgram=wt,C.uniformsList=null,wt}function S(d,w,U,C,N){let Y=qt.get(d),j=Y.currentProgram.id+","+C+","+N,J=Y.programVariants.get(j);return J===void 0?(J=M(d,w,U),Y.programVariants.set(j,J)):(Y.currentProgram=J,Y.uniformsList=null,Y.outputColorSpace=C,Y.toneMapping=N),J}function z(d){if(d.uniformsList===null){let w=d.currentProgram.getUniforms();d.uniformsList=ds.seqWithValue(w.seq,d.uniforms)}return d.uniformsList}function B(d,w){let U=qt.get(d);U.outputColorSpace=w.outputColorSpace,U.batching=w.batching,U.batchingColor=w.batchingColor,U.instancing=w.instancing,U.instancingColor=w.instancingColor,U.instancingMorph=w.instancingMorph,U.skinning=w.skinning,U.morphTargets=w.morphTargets,U.morphNormals=w.morphNormals,U.morphColors=w.morphColors,U.morphTargetsCount=w.morphTargetsCount,U.numClippingPlanes=w.numClippingPlanes,U.numIntersection=w.numClipIntersection,U.vertexAlphas=w.vertexAlphas,U.vertexTangents=w.vertexTangents,U.toneMapping=w.toneMapping}function k(d,w,U,C,N){w.isScene!==!0&&(w=Te),ee.resetTextureUnits();let Y=w.fog,j=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?w.environment:null,J=ft===null?L.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:me.workingColorSpace,et=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,pt=R.get(C.envMap||j,et),gt=C.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,wt=!!U.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),dt=!!U.morphAttributes.position,ot=!!U.morphAttributes.normal,yt=!!U.morphAttributes.color,Ct=Vn;C.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(Ct=L.toneMapping);let Ut=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,zt=Ut!==void 0?Ut.length:0,Et=qt.get(C),Yt=T.state.lights;if(ye===!0&&(Be===!0||d!==ut)){let Wt=d===ut&&C.id===it;lt.setState(C,d,Wt)}let Tt=!1,se=!1;C.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Yt.state.version||N.isBatchedMesh&&Et.batching===!1||!N.isBatchedMesh&&Et.batching===!0||N.isBatchedMesh&&Et.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&Et.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&Et.instancing===!1||!N.isInstancedMesh&&Et.instancing===!0||N.isSkinnedMesh&&Et.skinning===!1||!N.isSkinnedMesh&&Et.skinning===!0||N.isInstancedMesh&&Et.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Et.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Et.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Et.instancingMorph===!1&&N.morphTexture!==null||Et.envMap!==pt||C.fog===!0&&Et.fog!==Y||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==lt.numPlanes||Et.numIntersection!==lt.numIntersection)||Et.vertexAlphas!==gt||Et.vertexTangents!==wt||Et.morphTargets!==dt||Et.morphNormals!==ot||Et.morphColors!==yt||Et.morphTargetsCount!==zt||Et.numLightProbeGrids!==g(T.state.lightProbeGridArray)?Tt=!0:(Et.outputColorSpace!==J||Et.toneMapping!==Ct)&&(se=!0):(Tt=!0,Et.__version=C.version);let oe=Et.currentProgram;(Tt===!0||se===!0)&&(oe=se===!0?S(C,w,N,J,Ct):M(C,w,N),W&&C.isNodeMaterial&&W.onUpdateProgram(C,oe,Et));let _e=!1,Gt=!1,ae=!1,Ft=oe.getUniforms(),pe=Et.uniforms;if(Rt.useProgram(oe.program)&&(_e=!0,Gt=!0,ae=!0),C.id!==it&&(it=C.id,Gt=!0),_e||ut!==d){Rt.buffers.depth.getReversed()&&d.reversedDepth!==!0&&(d._reversedDepth=!0,d.updateProjectionMatrix()),Ft.setValue(q,"projectionMatrix",d.projectionMatrix),Ft.setValue(q,"viewMatrix",d.matrixWorldInverse);let Kt=Ft.map.cameraPosition;Kt!==void 0&&Kt.setValue(q,We.setFromMatrixPosition(d.matrixWorld)),re.logarithmicDepthBuffer&&Ft.setValue(q,"logDepthBufFC",2/(Math.log(d.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Ft.setValue(q,"isOrthographic",d.isOrthographicCamera===!0),ut!==d&&(ut=d,Gt=!0,ae=!0)}if(Et.needsLights&&(Yt.state.sunShadowMap.length>0&&Ft.setValue(q,"sunShadowMap",Yt.state.sunShadowMap,ee),Yt.state.directionalShadowMap.length>0&&Ft.setValue(q,"directionalShadowMap",Yt.state.directionalShadowMap,ee),Yt.state.spotShadowMap.length>0&&Ft.setValue(q,"spotShadowMap",Yt.state.spotShadowMap,ee),Yt.state.pointShadowMap.length>0&&Ft.setValue(q,"pointShadowMap",Yt.state.pointShadowMap,ee)),N.isSkinnedMesh){Ft.setOptional(q,N,"bindMatrix"),Ft.setOptional(q,N,"bindMatrixInverse");let Wt=N.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Ft.setValue(q,"boneTexture",Wt.boneTexture,ee))}N.isBatchedMesh&&(Ft.setOptional(q,N,"batchingTexture"),Ft.setValue(q,"batchingTexture",N._matricesTexture,ee),Ft.setOptional(q,N,"batchingIdTexture"),Ft.setValue(q,"batchingIdTexture",N._indirectTexture,ee),Ft.setOptional(q,N,"batchingColorTexture"),N._colorsTexture!==null&&Ft.setValue(q,"batchingColorTexture",N._colorsTexture,ee));let de=U.morphAttributes;if((de.position!==void 0||de.normal!==void 0||de.color!==void 0)&&F.update(N,U,oe),(Gt||Et.receiveShadow!==N.receiveShadow)&&(Et.receiveShadow=N.receiveShadow,Ft.setValue(q,"receiveShadow",N.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&w.environment!==null&&(pe.envMapIntensity.value=w.environmentIntensity),pe.dfgLUT!==void 0&&(pe.dfgLUT.value=S0()),Gt){if(Ft.setValue(q,"toneMappingExposure",L.toneMappingExposure),Et.needsLights&&H(pe,ae),Y&&C.fog===!0&&vt.refreshFogUniforms(pe,Y),vt.refreshMaterialUniforms(pe,C,It,Zt,T.state.transmissionRenderTarget[d.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Wt=I,Kt=0;for(let Me of T.state.lightProbeGridArray)Me.texture!==null&&(Wt.textures[Kt]=Me.texture,Wt.min[Kt]=Me.boundingBox.min,Wt.max[Kt]=Me.boundingBox.max,Wt.resolution[Kt]=Me.resolution,Wt.intensity[Kt]=Me.intensity,Kt++);for(let Me in Wt)Wt[Me].length=Kt;pe.probesSH.value=Wt.textures,pe.probesMin.value=Wt.min,pe.probesMax.value=Wt.max,pe.probesResolution.value=Wt.resolution,pe.probesIntensity.value=Wt.intensity}ds.upload(q,z(Et),pe,ee)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(ds.upload(q,z(Et),pe,ee),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Ft.setValue(q,"center",N.center),Ft.setValue(q,"modelViewMatrix",N.modelViewMatrix),Ft.setValue(q,"normalMatrix",N.normalMatrix),Ft.setValue(q,"modelMatrix",N.matrixWorld),C.uniformsGroups!==void 0){let Wt=C.uniformsGroups;for(let Kt=0,Me=Wt.length;Kt<Me;Kt++){let Oe=Wt[Kt];Lt.update(Oe,oe),Lt.bind(Oe,oe)}}return oe}function H(d,w){d.ambientLightColor.needsUpdate=w,d.sunLights.needsUpdate=w,d.sunLightShadows.needsUpdate=w,d.directionalLights.needsUpdate=w,d.directionalLightShadows.needsUpdate=w,d.pointLights.needsUpdate=w,d.pointLightShadows.needsUpdate=w,d.spotLights.needsUpdate=w,d.spotLightShadows.needsUpdate=w,d.rectAreaLights.needsUpdate=w,d.hemisphereLights.needsUpdate=w}function $(d){return d.isMeshLambertMaterial||d.isMeshToonMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isShadowMaterial||d.isShaderMaterial&&d.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ft},this.setRenderTargetTextures=function(d,w,U){let C=qt.get(d);C.__autoAllocateDepthBuffer=d.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),qt.get(d.texture).__webglTexture=w,qt.get(d.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:U,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(d,w){let U=qt.get(d);U.__webglFramebuffer=w,U.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(d,w=0,U=0){ft=d,nt=w,Q=U;let C=null,N=!1,Y=!1;if(d){let J=qt.get(d);if(J.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(q.FRAMEBUFFER,J.__webglFramebuffer),Nt.copy(d.viewport),Vt.copy(d.scissor),ce=d.scissorTest,Rt.viewport(Nt),Rt.scissor(Vt),Rt.setScissorTest(ce),it=-1;return}else if(J.__webglFramebuffer===void 0)ee.setupRenderTarget(d);else if(J.__hasExternalTextures)ee.rebindTextures(d,qt.get(d.texture).__webglTexture,qt.get(d.depthTexture).__webglTexture);else if(d.depthBuffer){let gt=d.depthTexture;if(J.__boundDepthTexture!==gt){if(gt!==null&&qt.has(gt)&&(d.width!==gt.image.width||d.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(d)}}let et=d.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Y=!0);let pt=qt.get(d).__webglFramebuffer;d.isWebGLCubeRenderTarget?(Array.isArray(pt[w])?C=pt[w][U]:C=pt[w],N=!0):d.samples>0&&ee.useMultisampledRTT(d)===!1?C=qt.get(d).__webglMultisampledFramebuffer:Array.isArray(pt)?C=pt[U]:C=pt,Nt.copy(d.viewport),Vt.copy(d.scissor),ce=d.scissorTest}else Nt.copy(Xt).multiplyScalar(It).round(),Vt.copy(ve).multiplyScalar(It).round(),ce=xe;if(U!==0&&(C=O),Rt.bindFramebuffer(q.FRAMEBUFFER,C)&&Rt.drawBuffers(d,C),Rt.viewport(Nt),Rt.scissor(Vt),Rt.setScissorTest(ce),N){let J=qt.get(d.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+w,J.__webglTexture,U)}else if(Y){let J=w;for(let et=0;et<d.textures.length;et++){let pt=qt.get(d.textures[et]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+et,pt.__webglTexture,U,J)}}else if(d!==null&&U!==0){let J=qt.get(d.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,J.__webglTexture,U)}it=-1};function rt(d){let w=qt.get(d);return(w.__readFormat!==d.format||w.__readType!==d.type)&&(w.__readFormat=d.format,w.__readType=d.type,w.__formatReadable=re.textureFormatReadable(d.format),w.__typeReadable=re.textureTypeReadable(d.type)),w}this.readRenderTargetPixels=function(d,w,U,C,N,Y,j,J=0){if(!(d&&d.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let et=qt.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&j!==void 0&&(et=et[j]),Array.isArray(et)&&(et=et[0]),et){let pt=Rt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,et);try{let gt=d.textures[J],wt=gt.format,dt=gt.type;d.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+J);let ot=rt(gt);if(ot.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ot.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=d.width-C&&U>=0&&U<=d.height-N&&q.readPixels(w,U,C,N,Mt.convert(wt),Mt.convert(dt),Y)}finally{Rt.bindFramebuffer(q.READ_FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(d,w,U,C,N,Y,j,J=0){if(!(d&&d.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let et=qt.get(d).__webglFramebuffer;if(d.isWebGLCubeRenderTarget&&j!==void 0&&(et=et[j]),Array.isArray(et)&&(et=et[0]),et)if(w>=0&&w<=d.width-C&&U>=0&&U<=d.height-N){let pt=Rt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,et);let gt=d.textures[J],wt=gt.format,dt=gt.type;d.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+J);let ot=rt(gt);if(ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,yt),q.bufferData(q.PIXEL_PACK_BUFFER,Y.byteLength,q.STREAM_READ),q.readPixels(w,U,C,N,Mt.convert(wt),Mt.convert(dt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(q.READ_FRAMEBUFFER,pt);let Ct=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Zc(q,Ct,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,yt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Y),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(yt),q.deleteSync(Ct),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(d,w=null,U=0){let C=Math.pow(2,-U),N=Math.floor(d.image.width*C),Y=Math.floor(d.image.height*C),j=w!==null?w.x:0,J=w!==null?w.y:0;ee.setTexture2D(d,0),Rt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,U,0,0,j,J,N,Y),Rt.unbindTexture()},this.copyTextureToTexture=function(d,w,U=null,C=null,N=0,Y=0){let j,J,et,pt,gt,wt,dt,ot,yt,Ct=d.isCompressedTexture?d.mipmaps[Y]:d.image;if(U!==null)j=U.max.x-U.min.x,J=U.max.y-U.min.y,et=U.isBox3?U.max.z-U.min.z:1,pt=U.min.x,gt=U.min.y,wt=U.isBox3?U.min.z:0;else{let Ft=Math.pow(2,-N);j=Math.floor(d.width*Ft),J=Math.floor(d.height*Ft),d.isDataArrayTexture?et=Ct.depth:d.isData3DTexture?et=Math.floor(Ct.depth*Ft):et=1,pt=0,gt=0,wt=0}C!==null?(dt=C.x,ot=C.y,yt=C.z):(dt=0,ot=0,yt=0);let Ut=Mt.convert(w.format),zt=Mt.convert(w.type),Et;w.isData3DTexture?(ee.setTexture3D(w,0),Et=q.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(ee.setTexture2DArray(w,0),Et=q.TEXTURE_2D_ARRAY):(ee.setTexture2D(w,0),Et=q.TEXTURE_2D),Rt.activeTexture(q.TEXTURE0),Rt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,w.flipY),Rt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),Rt.pixelStorei(q.UNPACK_ALIGNMENT,w.unpackAlignment);let Yt=Rt.getParameter(q.UNPACK_ROW_LENGTH),Tt=Rt.getParameter(q.UNPACK_IMAGE_HEIGHT),se=Rt.getParameter(q.UNPACK_SKIP_PIXELS),oe=Rt.getParameter(q.UNPACK_SKIP_ROWS),_e=Rt.getParameter(q.UNPACK_SKIP_IMAGES);Rt.pixelStorei(q.UNPACK_ROW_LENGTH,Ct.width),Rt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ct.height),Rt.pixelStorei(q.UNPACK_SKIP_PIXELS,pt),Rt.pixelStorei(q.UNPACK_SKIP_ROWS,gt),Rt.pixelStorei(q.UNPACK_SKIP_IMAGES,wt);let Gt=d.isDataArrayTexture||d.isData3DTexture,ae=w.isDataArrayTexture||w.isData3DTexture;if(d.isDepthTexture){let Ft=qt.get(d),pe=qt.get(w),de=qt.get(Ft.__renderTarget),Wt=qt.get(pe.__renderTarget);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,de.__webglFramebuffer),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let Kt=0;Kt<et;Kt++)Gt&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(d).__webglTexture,N,wt+Kt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,Y,yt+Kt)),q.blitFramebuffer(pt,gt,pt+j,gt+J,dt,ot,dt+j,ot+J,q.DEPTH_BUFFER_BIT,q.NEAREST);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(N!==0||d.isRenderTargetTexture||qt.has(d)){let Ft=qt.get(d),pe=qt.get(w);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,X),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Z);for(let de=0;de<et;de++)Gt?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ft.__webglTexture,N,wt+de):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ft.__webglTexture,N),ae?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pe.__webglTexture,Y,yt+de):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,pe.__webglTexture,Y),N!==0?q.blitFramebuffer(pt,gt,pt+j,gt+J,dt,ot,dt+j,ot+J,q.COLOR_BUFFER_BIT,q.NEAREST):ae?q.copyTexSubImage3D(Et,Y,dt,ot,yt+de,pt,gt,j,J):q.copyTexSubImage2D(Et,Y,dt,ot,pt,gt,j,J);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else ae?d.isDataTexture||d.isData3DTexture?q.texSubImage3D(Et,Y,dt,ot,yt,j,J,et,Ut,zt,Ct.data):w.isCompressedArrayTexture?q.compressedTexSubImage3D(Et,Y,dt,ot,yt,Ct.width,Ct.height,et,Ut,Ct.data):q.texSubImage3D(Et,Y,dt,ot,yt,j,J,et,Ut,zt,Ct):d.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Y,dt,ot,j,J,Ut,zt,Ct.data):d.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Y,dt,ot,Ct.width,Ct.height,Ut,Ct.data):q.texSubImage2D(q.TEXTURE_2D,Y,dt,ot,j,J,Ut,zt,Ct);Rt.pixelStorei(q.UNPACK_ROW_LENGTH,Yt),Rt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Tt),Rt.pixelStorei(q.UNPACK_SKIP_PIXELS,se),Rt.pixelStorei(q.UNPACK_SKIP_ROWS,oe),Rt.pixelStorei(q.UNPACK_SKIP_IMAGES,_e),Y===0&&w.generateMipmaps===!0&&w.mipmapsAutoUpdate===!0&&q.generateMipmap(Et),Rt.unbindTexture()},this.initRenderTarget=function(d){qt.get(d).__webglFramebuffer===void 0&&ee.setupRenderTarget(d)},this.initTexture=function(d){d.isCubeTexture?ee.setTextureCube(d,0):d.isData3DTexture?ee.setTexture3D(d,0):d.isDataArrayTexture||d.isCompressedArrayTexture?ee.setTexture2DArray(d,0):ee.setTexture2D(d,0),Rt.unbindTexture()},this.resetState=function(){nt=0,Q=0,ft=null,Rt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var co=qh(Dh()),Fh={F:[.35,.78,3.05],r:[.35,.78,3.05],b:[.35,.98,3.05],M:[.35,.92,3.35],V:[3,2.45,2.75]},b0={F:1.46,r:1.7,b:1.62,M:1.5,V:1.62},w0={V:[-1,.1,0],r:[.1,.6,0]},Ol=36,T0=1/3e4,Nh=.43,gs=(i,t)=>{t=Math.max(1,Math.round(t));let e=[],n=0;for(let s=-3*t;s<=3*t;s++){let r=Math.exp(-.5*(s/t)**2);e.push(r),n+=r}return i.map((s,r)=>i[0].map((a,o)=>{let l=0;for(let c=0;c<e.length;c++)l+=e[c]*i[Math.max(0,Math.min(i.length-1,r+c-3*t))][o];return l/n}))},ai,Si,Ce,rn,sn,ri={},lo={},Uh,Ul=0,oo=i=>new Promise((t,e)=>new zs().load(i,n=>{n.colorSpace=Je,t(n)},void 0,e));async function A0(i){let[t,e,n,s,r]=await Promise.all([fetch(i+"modelli.json?5").then(y=>y.json()),fetch(i+"modelli.bin?5").then(y=>y.arrayBuffer()),oo(i+"grafica.webp"),oo(i+"jeansF.webp"),oo(i+"jeansR.webp")]);ai=new so({antialias:!0,powerPreference:"low-power"}),ai.toneMapping=qs,ai.toneMappingExposure=1.05,ai.shadowMap.enabled=!0,ai.shadowMap.type=fa,Si=new Rs,Ce=new $e(40,1,.05,80);for(let y of[s,r])y.wrapS=es,y.anisotropy=4;n.anisotropy=4,Si.add(new Vs("#a9c0ec","#8d7c6c",1.25)),rn=new Ws("#ffd6a0",5),rn.castShadow=!0,rn.shadow.mapSize.set(1024,1024),rn.shadow.radius=3,rn.shadow.bias=-5e-4,rn.shadow.normalBias=.004,Object.assign(rn.shadow.camera,{left:-1.25,right:1.25,top:1.25,bottom:-1.25,near:.5,far:9}),Si.add(rn,rn.target);let a=y=>{let b=new Os({roughness:y.r,metalness:y.m*.75,side:Mn});return y.n==="grafica"?b.map=n:y.n==="jeansF"?b.map=s:y.n==="jeansR"?b.map=r:b.color.setRGB(...y.c),b},o=(y,b)=>{let m=new Int16Array(e,y,b*4),_=new Float32Array(b*3);for(let E=0;E<b;E++)for(let P=0;P<3;P++)_[E*3+P]=m[E*4+P]*T0;return _},l=y=>{let b=new On;b.molli=[];for(let m of t[y]){let _=new Cn,E=o(m.p,m.v),P=new Int8Array(e,m.no,m.v*4),I=m.w!==void 0;if(_.setIndex(new He(new Uint16Array(e,m.ix,m.i),1)),_.setAttribute("uv",new He(new Uint16Array(e,m.uv,m.v*2),2,!0)),I){let T=new Float32Array(m.v*3);for(let G=0;G<m.v;G++)for(let L=0;L<3;L++)T[G*3+L]=P[G*4+L]/127;let u=new He(new Float32Array(E),3),A=new He(new Float32Array(T),3);u.setUsage(Ka),A.setUsage(Ka),_.setAttribute("position",u),_.setAttribute("normal",A),b.molli.push({P:E,P2:m.p2===void 0?null:o(m.p2,m.v),N:T,W:new Uint8Array(e,m.w,m.v*4),pa:u,na:A,n:m.v})}else _.setAttribute("position",new He(E,3)),_.setAttribute("normal",new He(P,4,!0)),m.p2!==void 0&&(_.morphAttributes.position=[new He(o(m.p2,m.v),3)]);let D=new en(_,a(m));D.castShadow=D.receiveShadow=!0,D.frustumCulled=!1,b.add(D)}return Si.add(b),b};sn={};for(let y of["tav","tf","fr","re","gf","gr","presaD","presaS","appoggioD","appoggioS","av","om"])sn[y]=l(y);sn.tr=sn.tf.clone(),Si.add(sn.tr);let c=new Fs({color:"#0d0f22",opacity:.55}),h=new Ii({colorWrite:!1}),f=(y,b)=>{let m=new en(b,c),_=new en(b,h);return _.renderOrder=-.5,m.add(_),m.receiveShadow=!0,y.add(m),m},p=(y,b,m,_,E,P,I)=>f(y,new pi(b,m,_)).position.set(E,P,I);for(let y of"FrbMV"){let b=ri[y]=new On;Si.add(b);let m=f(b,new ni(24,14));m.rotation.x=-Math.PI/2,m.position.z=2}let x=f(ri.r,new Us(.03,.03,2.4,16));x.rotation.z=Math.PI/2,x.position.y=.39;for(let y of[-.95,0,.95])p(ri.r,.045,.37,.045,y,.185,0);p(ri.b,1.9,.4,.8,0,.2,-.4),p(ri.M,1.84,.18,1.7,0,.09,0);{let y=co.default.Q,b=40,m=new ni(10.4,1,1,b),_=m.attributes.position;for(let E=0;E<=b;E++)for(let P=0;P<2;P++){let I=y.A*(1-E/b);_.setXYZ(E*2+P,(P-.5)*10.4,y.R*(1-Math.cos(I)),y.R*(Math.sin(y.A)-Math.sin(I)))}m.computeVertexNormals(),f(ri.V,m),p(ri.V,10.4,.04,1.5,0,1.58,-.75)}}async function E0(i,t){if(lo[i])return;let e=await oo(`${t}fondale-${i}.webp?5`),n=30,s=2*n*Math.tan(b0[i]/2),r=new en(new ni(s,s),new Ii({map:e,toneMapped:!1,depthWrite:!1,depthTest:!1})),a=new tt(...Fh[i]),o=new tt(...w0[i]||[0,.42,0]);r.renderOrder=-1,Ce.position.copy(a),Ce.lookAt(o),r.quaternion.copy(Ce.quaternion),r.position.copy(o).sub(a).normalize().multiplyScalar(n).add(a),Si.add(r),lo[i]=r}var Bl=new je,Oh=new je;function Mi(i,t,e,n=0,s=0){Bl.set(...i.q).slerp(Oh.set(...t.q),e);let{x:r,y:a,z:o,w:l}=Bl,c=[1-2*(a*a+o*o),2*(r*a-o*l),2*(r*o+a*l),0,2*(r*a+o*l),1-2*(r*r+o*o),2*(a*o-r*l),0,2*(r*o-a*l),2*(a*o+r*l),1-2*(r*r+a*a),0];for(let h=0;h<3;h++)c[h*4+3]=i.p[h]+(t.p[h]-i.p[h])*e-c[h*4+1]*n-c[h*4+2]*s;return c}function Fl(i,t,e){for(let{P:n,P2:s,N:r,W:a,pa:o,na:l,n:c}of i.molli){let h=o.array,f=l.array;for(let p=0;p<c;p++){let x=p*3,y=n[x],b=n[x+1],m=n[x+2];s&&e&&(y+=(s[x]-y)*e,b+=(s[x+1]-b)*e,m+=(s[x+2]-m)*e);let _=r[x],E=r[x+1],P=r[x+2],I=0,D=0,T=0,u=0,A=0,G=0;for(let L=0;L<t.length;L++){let V=a[p*4+L]/255;if(!V)continue;let W=t[L];I+=V*(W[0]*y+W[1]*b+W[2]*m+W[3]),D+=V*(W[4]*y+W[5]*b+W[6]*m+W[7]),T+=V*(W[8]*y+W[9]*b+W[10]*m+W[11]),u+=V*(W[0]*_+W[1]*E+W[2]*P),A+=V*(W[4]*_+W[5]*E+W[6]*P),G+=V*(W[8]*_+W[9]*E+W[10]*P)}h[x]=I,h[x+1]=D,h[x+2]=T,f[x]=u,f[x+1]=A,f[x+2]=G}o.needsUpdate=l.needsUpdate=!0}}function R0(i,t,e){let n=Ol/24,s=new tt(...Fh[t]),r=gs(i.map(E=>E.tav.p),5*n),a=gs(r.map(E=>t==="V"?[E[0],E[1]+.1,E[2]]:[E[0],.19+(E[1]-.1)*.54,E[2]*.4]),3*n),o=t==="F"?1.1:t==="V"?1.22:1.16,l=gs(a.map(E=>[2*Math.atan(o/2/s.distanceTo(new tt(...E)))]),6*n).map(E=>E[0]),c=i.map(E=>new tt(0,-.165,0).applyQuaternion(new je(...E.bu.q)).add(new tt(...E.bu.p))),h=new tt,f=new tt,p=new tt,x=E=>{Ce.position.copy(s),Ce.lookAt(...a[E]),Ce.updateMatrixWorld(),h.copy(c[E]).applyMatrix4(Ce.matrixWorldInverse);let P=-h.z*Math.tan(l[E]/2);return h.z<-.05?[h.x/P,h.y/P]:[9,9]},y=i.map((E,P)=>x(P)).filter(E=>Math.max(Math.abs(E[0]),Math.abs(E[1]))<1.05),b=([E,P])=>y.reduce((I,D)=>I+Math.max(0,1.05-D[E]*P),0)*(E?1:t==="V"?1.15:9),[m,_]=[[1,1],[0,1],[0,-1]].reduce((E,P)=>b(P)<b(E)?P:E);if(t==="V"){let E=[[1,1],[1,-1],[0,1],[0,-1]],P=L=>Math.max(Math.abs(L[0]),Math.abs(L[1]))>1.04,I=i.map(L=>["fr","re"].map(V=>new tt(0,.04,0).applyQuaternion(new je(...L[V].q)).add(new tt(...L[V].p)))),D=i.map((L,V)=>{let W=x(V),O=I[V].map(X=>{h.copy(X).applyMatrix4(Ce.matrixWorldInverse);let Z=-h.z*Math.tan(l[V]/2);return[h.x/Z,h.y/Z]});return E.map(([X,Z])=>{let nt=P(W)?0:Math.max(0,1.05-W[X]*Z);return nt*nt+60*Math.max(0,...O.map(Q=>(Q[X]+Z*nt)*Z-.82))**2})}),T=D[0].slice(),u=[];for(let L=1;L<i.length;L++){let V=E.map((W,O)=>E.reduce((X,Z,nt)=>T[nt]+(nt===O?0:1)<T[X]+(X===O?0:1)?nt:X,O));T=V.map((W,O)=>T[W]+(W===O?0:1)+D[L][O]),u.push(V)}let A=[T.indexOf(Math.min(...T))];for(let L of u.reverse())A.push(L[A[A.length-1]]);A.reverse();let G=Math.round(3*n);for(let L=0;L<16;L++){let V=i.map((O,X)=>{let Z=x(X),[nt,Q]=E[A[X]];return P(Z)?0:Math.max(0,1.05-Z[nt]*Q)});if(Math.max(...V)<.005)break;let W=E.map((O,X)=>{let Z=V.map((nt,Q)=>A[Q]===X?nt:0);return gs(Z.map((nt,Q)=>[Math.max(...Z.slice(Math.max(0,Q-G),Q+G+1))]),3*n)});for(let O=0;O<i.length;O++){Ce.position.copy(s),Ce.lookAt(...a[O]),Ce.updateMatrixWorld(),Ce.matrixWorld.extractBasis(f,p,h);let X=s.distanceTo(h.set(...a[O]))*Math.tan(l[O]/2);a[O]=a[O].map((Z,nt)=>Z-E.reduce((Q,[ft,it],ut)=>Q+(ft?p:f).getComponent(nt)*it*W[ut][O][0]*X,0))}}for(let L=0;L<10;L++){let V=i.map((O,X)=>{x(X);let Z=[0,0];for(let nt of I[X]){h.copy(nt).applyMatrix4(Ce.matrixWorldInverse);let Q=-h.z*Math.tan(l[X]/2);[h.x/Q,h.y/Q].forEach((ft,it)=>{let ut=Math.abs(ft)>.9?ft-Math.sign(ft)*.88:0;Math.abs(ut)>Math.abs(Z[it])&&(Z[it]=ut)})}return Z});if(Math.max(...V.flat().map(Math.abs))<.03)break;let W=gs(V.map((O,X)=>[0,1].map(Z=>V.slice(Math.max(0,X-G),X+G+1).reduce((nt,Q)=>Math.abs(Q[Z])>Math.abs(nt)?Q[Z]:nt,0))),2*n);for(let O=0;O<i.length;O++){Ce.position.copy(s),Ce.lookAt(...a[O]),Ce.updateMatrixWorld(),Ce.matrixWorld.extractBasis(f,p,h);let X=s.distanceTo(h.set(...a[O]))*Math.tan(l[O]/2);a[O]=a[O].map((Z,nt)=>Z+(f.getComponent(nt)*W[O][0]+p.getComponent(nt)*W[O][1])*X)}}return{pos:s,T:a,Z:l}}for(let E=0;E<12;E++){let P=i.map((T,u)=>{let A=x(u);return Math.max(Math.abs(A[0]),Math.abs(A[1]))>1.04?0:Math.max(0,1.05-A[m]*_)});if(Math.max(...P)<.005)break;let I=Math.round(7*n),D=gs(P.map((T,u)=>[Math.max(...P.slice(Math.max(0,u-I),u+I+1))]),3*n);for(let T=0;T<i.length;T++){Ce.position.copy(s),Ce.lookAt(...a[T]),Ce.updateMatrixWorld(),Ce.matrixWorld.extractBasis(f,p,h);let u=m?p:f,A=_*D[T][0]*s.distanceTo(h.set(...a[T]))*Math.tan(l[T]/2);a[T]=[a[T][0]-u.x*A,a[T][1]-u.y*A,a[T][2]-u.z*A]}}return{pos:s,T:a,Z:l}}async function C0(i,t,e="video/"){let n=++Ul;await(Uh||=A0(e).catch(P=>{throw Uh=null,P}));let s=co.default.film(t,Ol),r=s.s;if(await E0(r,e),n!==Ul||!i.isConnected)return null;for(let P in lo)lo[P].visible=P===r;for(let P in ri)ri[P].visible=P===r;let a=s.f,o=a.length,{pos:l,T:c,Z:h}=R0(a,r,t);rn.userData.d=new tt(...r==="V"?[.42,.6,.62]:[-.55,.62,.56]).normalize();let f=Math.min(800,Math.round(i.clientWidth*Math.min(2,devicePixelRatio)));ai.setPixelRatio(1),ai.setSize(f,f,!1);let p=ai.domElement;p.style.cssText=`display:block;width:100%;height:100%;${s.specchio?"transform:scaleX(-1)":""}`,i.append(p);let x={vel:1,t:0,ferma:matchMedia("(prefers-reduced-motion:reduce)").matches,durata:s.durata,fasi:s.fasi},y=0;x.ferma&&(x.t=s.durata*.45);let b=(P,I,D,T)=>{P.position.set(...I.p.map((u,A)=>u+(D.p[A]-u)*T)),P.quaternion.copy(Bl.set(...I.q).slerp(Oh.set(...D.q),T))},m=(P,I,D)=>(P||0)+((I||0)-(P||0))*D,_=()=>{let P=Math.min(o-1.001,x.t*Ol),I=Math.floor(P),D=P-I,T=a[I],u=a[I+1];for(let L of["tav","tf","tr","fr","re"])b(sn[L],T[L],u[L],D);for(let L of["fr","re"])for(let V of sn[L].children)V.morphTargetInfluences&&(V.morphTargetInfluences[0]=m(T[L].f,u[L].f,D)/40);Fl(sn.gf,[Mi(T.of,u.of,D),Mi(T.sf,u.sf,D),Mi(T.cf,u.cf,D,Nh)],m(T.sf.f,u.sf.f,D)),Fl(sn.gr,[Mi(T.or,u.or,D),Mi(T.sr,u.sr,D),Mi(T.cr,u.cr,D,Nh)],m(T.sr.f,u.sr.f,D));let A=null;for(let L of["presa","appoggio"]){let V=T.mani.find(X=>X.tipo===L&&!X.ferma),W=u.mani.find(X=>X.tipo===L&&!X.ferma)||V,O=L[0];for(let X of"DS"){let Z=sn[L+X],nt=!!V&&!!T["pa"+O]&&!!V.dx==(X==="D");if(Z.visible=nt,nt){let Q=u["pa"+O]||T["pa"+O];Fl(Z,[Mi(V,W,D),Mi(T["pa"+O],Q,D,L==="presa"?-.002:.018,L==="presa"?.034:-.028)],0),A||=O}}}sn.av.visible=sn.om.visible=!!A,A&&(b(sn.av,T["av"+A],u["av"+A]||T["av"+A],D),b(sn.om,T["om"+A],u["om"+A]||T["om"+A],D)),Ce.position.copy(l);let G=L=>c[I][L]+(c[I+1][L]-c[I][L])*D;Ce.lookAt(G(0),G(1),G(2)),Ce.fov=(h[I]+(h[I+1]-h[I])*D)*180/Math.PI,Ce.updateProjectionMatrix(),rn.target.position.copy(sn.tav.position),rn.target.position.y+=.15,rn.position.copy(rn.target.position).addScaledVector(rn.userData.d,4),ai.render(Si,Ce)},E=P=>{if(n!==Ul||!p.isConnected)return;let I=Math.min(.1,(P-(y||P))/1e3);y=P,!x.ferma&&!document.hidden&&(x.t+=I*x.vel,x.t>=s.durata+.25&&(x.t=0),_()),requestAnimationFrame(E)};return _(),requestAnimationFrame(E),x.disegna=_,x}var I0=co.default.film;return Yh(P0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
