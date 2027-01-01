// esame di tutte le combo: truck giusto, capo del pop, versi dei giri, piedi fuori dalla tavola
const M=require(process.argv[2]),[,,,part,tot]=process.argv,qv=M.qv,T=M.T,G180=['fs180','bs180','fsflip','bsflip','fsheel','bsheel','bigspin','bigflip','fs360','bs360'],SL=['board','lip','nose','tail','blunt','nb'];
const vm=require('vm'),c=vm.createContext({});vm.runInContext(require('fs').readFileSync('/home/user/cemento/dati.js','utf8')+';this.o={GIRA180,sopraIn,USCITE,ENTRATE,GRIND}',c);const {sopraIn,USCITE,ENTRATE,GRIND}=c.o;
const K=[];for(const s of 'rfns')for(const i of Object.keys(ENTRATE)){for(const m of ['manual','nmanual'])for(const o of Object.keys(USCITE))K.push([s,i,m,'',o]);for(const g of Object.keys(GRIND))for(const b of 'rb')for(const l of 'fb')for(const o of Object.keys(USCITE))K.push([s,i,b+g,l,o])}
let n=0;const err={},es={};const bad=(t,k)=>{err[t]=(err[t]||0)+1;(es[t]??=[]).length<6&&es[t].push(k)};
const T0=Date.now(),MAN_=process.argv[5]==='man',Z=K.filter(a=>a[2].includes('manual')===MAN_).map((a,i)=>[(i*7919)%10007,a]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);let tutti=0;Z.forEach((a,ix)=>{if(ix%tot!=part)return;tutti++;if(Date.now()-T0>80000)return;const k=a.join('-'),[s,i,g0,l,o]=a,g=g0.includes('manual')?g0:g0.slice(1);n++;let F;try{F=M.film(k,24)}catch(e){return bad('errore '+e.message.slice(0,60),k)}
 const f=F.f,N=f.length,t=(x)=>F.fasi.find(y=>y.n===x)?.t,at=(x)=>f[Math.max(0,Math.min(N-1,Math.round(x*24)))],P=(q,v)=>qv(q.tav.q,v).map((e,j)=>e+q.tav.p[j]),dir=Math.sign(f[N-1].tav.p[0]-f[0].tav.p[0]);
 const su=sopraIn(s,i,g0),q=at((t('sopra')+t('esci'))/2+.06),yA=P(q,[T.asse,-T.y,0]),yB=P(q,[-T.asse,-T.y,0]);
 if(['manual','nmanual','50','ng'].includes(g)){const giu=yA[1]<yB[1]?yA:yB,av=Math.sign(giu[0]-q.tav.p[0])===dir,vuole=(['nmanual','ng'].includes(g))!==(su==='f');if(Math.abs(yA[1]-yB[1])<.03)bad('piatto',k);else if(av!==vuole)bad('truck sbagliato',k)}
 if(['nose','tail','blunt','nb'].includes(g)){const z=g0[0]==='r'?0:0,capA=P(q,[.33,0,0]),capB=P(q,[-.33,0,0]),d=(w)=>Math.abs(w[2]-z),cap=d(capA)<d(capB)?capA:capB,D=(x)=>Math.hypot(...x.p.map((e,j)=>e-cap[j])),vic=D(q.fr)<D(q.re)?'fr':'re',davanti=su==='s'&&s!=='s'||s==='s'&&su==='r'?'re':'fr';const nose=['nose','nb'].includes(g);if((vic===davanti)!==nose)bad('capo sbagliato',k)}
 const c0=(x)=>{let m=0;for(let u=x-.03;u<x+.16;u+=1/48){const r=at(u),d=P(r,[.4,0,0])[1]-P(r,[-.4,0,0])[1];if(Math.abs(d)>Math.abs(m)){m=d;c0.q=r}}return Math.sign(P(c0.q,[m>0?-.4:.4,0,0])[0]-c0.q.tav.p[0])===dir?'davanti':'dietro'};
 if(c0(t('stacca')+.12)!==({r:'dietro',s:'dietro',f:'davanti',n:'davanti'}[s]))bad('pop in entrata',k);
 if(o!=='roll'&&['manual','nmanual','50','ng'].includes(g)){const w=(['nmanual','ng'].includes(g))!==(su==='f')?'davanti':'dietro';if(c0(t('esci')+.08)!==w)bad('pop in uscita',k)}
 for(const x of ['fr','re']){let p=0;f.forEach((r,j)=>{if(j)p=Math.max(p,Math.hypot(...[0,1,2].map(e=>r[x].p[e]-f[j-1][x].p[e])))});if(p>.34)bad('piede che salta',k+' '+p.toFixed(2));if(Math.max(...f.map(r=>M.dentro(r[x],r,[r.tf,r.tr])))>.008)bad('piede dentro la tavola',k)}
 if(!f.every(r=>Object.values(r).every(y=>!y||!y.q||[...y.p,...y.q].every(isFinite))))bad('numeri',k);
});
console.log(JSON.stringify({n,tutti,err,es}));
