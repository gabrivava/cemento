// quanto le scarpe si allontanano dalla tavola quando dovrebbero starci sopra
const M=require('./moto.js'),K=require('fs').readFileSync('ch.txt','utf8').trim().split('\n').filter(k=>process.argv[2]?k.includes(process.argv[2]):1);
const alt=(q,n)=>{const iq=[-q.tav.q[0],-q.tav.q[1],-q.tav.q[2],q.tav.q[3]],p=M.qv(iq,[0,1,2].map(c=>q[n].p[c]-q.tav.p[c]));return p[1]};
const R=[];for(const k of K){const f=M.film(k),fa=f.fasi,T=(n)=>(fa.find(x=>x.n===n)||{}).t;const so=T('sopra'),es=T('esci'),at=T('atterra');let m=0,w='';f.f.forEach((q,i)=>{const t=i/24;const su=(so!==undefined&&t>so+.15&&t<(es??at??9)-.02)||(at!==undefined&&t>at+.12);const roll=/-roll$/.test(k)&&es!==undefined&&t>es;if(su||roll)for(const n of ['fr','re']){const a=alt(q,n);if(a>m){m=a;w=n+i+(roll?'uscita':'')}}});R.push([m,k,w])}
R.sort((a,b)=>b[0]-a[0]);console.log(R.length,R.slice(0,22).map(([m,k,w])=>k+' '+(m*1000).toFixed(0)+'mm '+w).join('\n'))
