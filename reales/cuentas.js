// Cálculos de la app, sin pantalla. "real" = valor en USDT; 1 $ en efectivo se cuenta como 1 USDT.
const R=(()=>{
const BASE={f:'2026-12-30',usd:950.6469,eur:1014.4258,usdt:1115.39};
const n=x=>Number.isFinite(+x)?+x:0;
// Acepta 1.300,50 · 1300.50 · 1.300. "cerca" resuelve la duda de 1.115 (tasa) eligiendo lo más parecido.
function lee(s,cerca){s=String(s??'').replace(/[^\d.,]/g,'');if(!/\d/.test(s))return NaN;
 const p=s.lastIndexOf('.'),c=s.lastIndexOf(',');
 if(p>=0&&c>=0)return c>p?+s.replace(/\./g,'').replace(',','.'):+s.replace(/,/g,'');
 if(c>=0)return s.indexOf(',')!==c?+s.replace(/,/g,''):+s.replace(',','.');
 if(p<0)return +s;
 if(s.indexOf('.')!==p)return +s.replace(/\./g,'');
 const dec=+s,mil=+s.replace('.','');
 if(cerca)return Math.abs(Math.log(dec/cerca))<=Math.abs(Math.log(mil/cerca))?dec:mil;
 return /^[1-9]\d{0,2}\.\d{3}$/.test(s)?mil:dec}
const real=(m,mon,t)=>mon==='Bs'?m/t.usdt:mon==='EUR'?m*t.eur/t.usd:m;
const de=(r,mon,t)=>mon==='Bs'?r*t.usdt:mon==='BCV'?r*t.usdt/t.usd:mon==='EUR'?r*t.usdt/t.eur:r;
function tasa(ts,f){let a=null;for(const t of ts)if(t.f<=f&&(!a||t.f>a.f))a=t;return a||[...ts].sort((x,y)=>x.f<y.f?-1:1)[0]}
function calcula(movs,cuentas,ahora,mes,ahorro){
 const mon=Object.fromEntries(cuentas.map(c=>[c.id,c.m])),sal={},flu={},sob={},gasM={},cat={};
 let ing=0,egr=0,aho=0;const mas=(o,k,v)=>{o[k]=(o[k]||0)+v};
 for(const m of movs){const M=n(m.m),r=real(M,mon[m.c],m.t),es=m.f.slice(0,7)===mes;
  const cta=(id,q,v)=>{mas(sal,id,q);mas(flu,id,v)};
  const sb=(id,v,cuenta)=>{mas(sob,id,v);if(cuenta&&es&&ahorro.has(id))aho+=v};
  if(m.k==='inicial'||m.k==='ingreso'){cta(m.c,M,r);for(const k in m.rep)sb(k,r*n(m.rep[k])/100,m.k==='ingreso');if(m.k==='ingreso'&&es)ing+=r}
  else if(m.k==='gasto'){cta(m.c,-M,-r);sb(m.s,-r,true);if(es){egr+=r;mas(gasM,m.s,r);mas(cat,m.cat,r)}}
  else if(m.k==='cambio'){cta(m.c,-M,-r);cta(m.c2,n(m.m2),real(n(m.m2),mon[m.c2],m.t))}
  else if(m.k==='ajuste')cta(m.c,M,r);
  else if(m.k==='mover'){sb(m.s,-M,true);sb(m.s2,M,true)}
  else if(m.k==='reparto')for(const k in m.d)sb(k,n(m.d[k]))}
 let total=0,bs=0;const val={};
 for(const c of cuentas){val[c.id]=real(sal[c.id]||0,c.m,ahora);total+=val[c.id];if(c.m==='Bs')bs+=val[c.id]-(flu[c.id]||0)}
 const suma=Object.values(sob).reduce((a,b)=>a+b,0),apartado=[...ahorro].reduce((a,k)=>a+(sob[k]||0),0);
 return{sal,val,total,sob,gasM,cat,ing,egr,aho,bs,resto:total-suma,apartado,libre:total-apartado}}
// Precio p en moneda mon; ef = precio en efectivo si es distinto.
function paga(p,mon,t,ef){const bs=mon==='Bs'?p:mon==='BCV'?p*t.usd:mon==='EUR'?p*t.eur:p*t.usd;
 const dolar=ef>0?ef:mon==='USDT'?p:bs/t.usd;return{bs,usdt:bs/t.usdt,dolar,dif:dolar-bs/t.usdt}}
// Pagos fijos. t: 'sub' (cada mes) o 'cashea' (nq cuotas cada cd días desde f). mon: BCV, USD, Bs o EUR.
const iso=d=>d.toLocaleDateString('sv'),fecha=f=>new Date(f+'T12:00'),suma=(f,k)=>{const d=fecha(f);d.setDate(d.getDate()+k);return iso(d)};
const vale=(m,mon,t)=>mon==='Bs'?m/t.usdt:mon==='BCV'?m*t.usd/t.usdt:mon==='EUR'?m*t.eur/t.usdt:m;
const aCuenta=(m,mon,cm,t)=>cm==='USD'&&mon==='BCV'||cm==='EUR'&&mon==='EUR'?m:cm==='EUR'?vale(m,mon,t)*t.usd/t.eur:cm==='Bs'&&mon!=='Bs'?(mon==='BCV'?m*t.usd:mon==='EUR'?m*t.eur:m*t.usdt):vale(m,mon,t);
function fechas(p,hasta){const l=[];
 if(p.t==='cashea'){for(let i=0;i<n(p.nq);i++){const f=suma(p.f,i*n(p.cd));l.push({f,key:f,i:n(p.ya)+i+1})}return l}
 const y=+p.f.slice(0,4),m=+p.f.slice(5,7)-1,d=+p.f.slice(8);
 for(let i=0;i<600;i++){const u=new Date(y,m+i+1,0,12).getDate(),f=iso(new Date(y,m+i,Math.min(d,u),12));l.push({f,key:f.slice(0,7)});if(f>hasta)break}return l}
// Hasta fin de mes; en la última semana, hasta el fin del mes siguiente.
function limite(h){const d=fecha(h),u=new Date(d.getFullYear(),d.getMonth()+1,0,12);return iso(u.getDate()-d.getDate()>=7?u:new Date(d.getFullYear(),d.getMonth()+2,0,12))}
function pagos(ps,movs,h,t){const lim=limite(h),ya=new Set(movs.filter(m=>m.p).map(m=>m.p+'|'+m.pk));let res=0;
 const l=ps.map(p=>{const pen=fechas(p,lim).filter(o=>!ya.has(p.id+'|'+o.key)),den=pen.filter(o=>o.f<=lim),v=vale(n(p.m),p.mon,t);res+=v*den.length;return{p,sig:pen[0]||null,quedan:pen.length,v,den:den.length}});
 l.sort((a,b)=>(a.sig?.f||'9')<(b.sig?.f||'9')?-1:1);return{l,res,lim}}
// Deseos: cada mes se aparta hasta el tope, sin tocar ahorro, gastos normales ni fijos. Se compran en orden de prioridad.
// g = {i: ingreso al mes, g: gastos normales, a: ahorro, t: tope para gustos}, en USDT.
// gm(mes) da lo estimado en el plan del año para ese mes, si existe.
function deseos(ws,g,libre,comprado,ps,movs,h,t,gm){g=g||{};const de=c=>gm&&gm(c)||g;const y=+h.slice(0,4),m0=+h.slice(5,7)-1,lim=limite(h),ya=new Set(movs.filter(m=>m.p).map(m=>m.p+'|'+m.pk)),fij={},fin=iso(new Date(y,m0+25,0,12));
 for(const p of ps)for(const o of fechas(p,fin))if(o.f>lim&&!ya.has(p.id+'|'+o.key))fij[o.f.slice(0,7)]=(fij[o.f.slice(0,7)]||0)+vale(n(p.m),p.mon,t);
 const l=ws.map(w=>({w,v:vale(n(w.m)+n(w.e),w.mon,t),mes:null})).sort((a,b)=>n(b.w.pr)-n(a.w.pr)||(a.w.id<b.w.id?-1:1)),ok=n(g.t)>0&&(n(g.i)>0||!!gm&&[0,1,2].some(k=>gm(iso(new Date(y,m0+k,1,12)).slice(0,7))));
 if(!ok)return{l,ok:false,cabe:0,fij};
 let ac=0,j=0,cabe=0,sig=0;for(let k=0;k<24;k++){const c=iso(new Date(y,m0+k,1,12)).slice(0,7),x=k?Math.max(0,Math.min(n(g.t),n(de(c).i)-n(de(c).g)-n(de(c).a)-(fij[c]||0))):Math.max(0,Math.min(n(g.t)-comprado,libre));if(!k)cabe=x;if(k===1)sig=x;ac+=x;while(j<l.length&&l[j].v<=ac+1e-9){ac-=l[j].v;l[j].mes=c;l[j].k=k;j++}}
 return{l,ok,cabe,sig,fij}}
// Resumen del año: estimado y real por mes. Compara solo meses terminados.
function anual(y,plan,movs,cs,t,ah,h){const f=[];let ei=0,eg=0,ea=0,ri=0,ra=0,ci=0,ca=0,fin=0,cer=0;
 for(let k=1;k<=12;k++){const mm=String(k).padStart(2,'0'),c=y+'-'+mm,e=plan&&plan[mm]||null,pas=c<h.slice(0,7),act=c===h.slice(0,7),r=calcula(movs,cs,t,c,ah),hay=pas||act;ei+=n(e?.i);eg+=n(e?.g);ea+=n(e?.a);if(hay){ri+=r.ing;ra+=r.aho}if(pas&&e){ci+=r.ing-n(e.i);ca+=r.aho-n(e.a);cer++}fin+=pas?r.aho:act?Math.max(r.aho,n(e?.a)):n(e?.a);f.push({c,mm,e,pas,act,i:r.ing,g:r.egr,a:r.aho})}
 return{f,ei,eg,ea,ri,ra,ci,ca,fin,cer}}
// Consejo del mes. gas = gastado sin pagos fijos; a = ahorro fijo; x = máximo para gastar; i = ingreso normal; sin = libre antes del máximo.
function consejo({ing,gas,aho,i,a,x,libre,sin}){const falta=Math.max(0,n(a)-aho),mas=n(x)>0?Math.max(0,sin-Math.max(0,libre)):n(i)>0?Math.max(0,Math.min(ing-i,libre)):0;
 return{falta,mas,q:n(x)>0&&gas>=x*.8||libre<=.005?'no':falta>.005?'falta':mas>=1?'mas':'bien'}}
return{consejo,anual,deseos,pagos,fechas,limite,vale,aCuenta,suma,fecha,BASE,lee,real,de,tasa,calcula,paga,n}})();
if(typeof module!=='undefined')module.exports=R;
