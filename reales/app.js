{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hoy=()=>new Date().toLocaleDateString('sv'),{lee,real,n}=R;
const COL={Bs:'#c2302b',USDT:'#0a7363',USD:'#1f3fae',EUR:'#7a3b8f'},NM={USDT:'USDT',Bs:'Bs',BCV:'$ BCV',EUR:'€ BCV'},UN={Bs:'Bs',USDT:'USDT',USD:'$',EUR:'€'},UP={USD:'$',BCV:'$ BCV',Bs:'Bs',EUR:'€ BCV'};
const PAL=['#1f3fae','#c2302b','#0a7363','#b35c00','#7a3b8f','#3d6d8c','#8a5a2b'];
const DEF={cur:'USDT',cuentas:[{id:'bs',n:'Bolívares',m:'Bs'},{id:'usdt',n:'Binance',m:'USDT'},{id:'efe',n:'Dólares',m:'USD'},{id:'eur',n:'Euros',m:'EUR'}],
 sobres:[{id:'aho',n:'Ahorro',p:20,a:1},{id:'nec',n:'Comida y casa',p:40},{id:'tra',n:'Transporte',p:10},{id:'sal',n:'Salidas',p:15},{id:'est',n:'Estudio',p:15}],fuentes:[{id:'otr',n:'Ingresos varios'}]};
const FBA=[];
let A=structuredClone(DEF),movs=[],pagos=[],des=[],planes={},ano=0,yE=null,Y=null,W=null,J=null,fot=null,fotU='',AS=null,deseo=null,dEd=null,tasas=[R.BASE],listo=false,col=null,v='inicio',mes=hoy().slice(0,7),K,P,B,ed=null,k='gasto',sel={},pago=null,tocado=false,ctaEd=null,pEd=null,pT0='sub',pend=null,firma='',tt=0;
const f0=(x,d=2)=>{x=Math.abs(x)<.005?0:x;return new Intl.NumberFormat('es-VE',{minimumFractionDigits:d,maximumFractionDigits:d,useGrouping:'always'}).format(x)};
const con=(x,u,ex)=>f0(x,u==='Bs'&&Math.abs(x)>=1000&&(!ex||Number.isInteger(x))?0:2)+' '+u;
const T=()=>R.tasa(tasas,hoy()),ver=r=>con(R.de(r,A.cur,T()),NM[A.cur]);
// Todo monto en bolívares lleva su equivalente en dólares a tasa Binance (USDT).
const bin=r=>con(r,'$')+' a tasa Binance';
const dia=f=>R.fecha(f).toLocaleDateString('es',{day:'numeric',month:'short'}),largo=f=>R.fecha(f).toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'});
const dif=f=>Math.round((R.fecha(f)-R.fecha(hoy()))/864e5),cuando=f=>{const d=dif(f);return d<-1?`hace ${-d} días`:d===-1?'ayer':d===0?'hoy':d===1?'mañana':d<8?`en ${d} días`:'el '+dia(f)};
const cta=id=>A.cuentas.find(c=>c.id===id)||{id,n:'Cuenta quitada',m:'USDT'},nomS=id=>id==='_fijo'?'Pago fijo':(A.sobres.find(s=>s.id===id)||DEF.sobres.find(s=>s.id===id))?.n||'Categoría quitada';
const act=()=>A.cuentas.filter(c=>!c.x),nomF=id=>A.fuentes.find(f=>f.id===id)?.n||'Sin categoría',snapT=f=>{const t=R.tasa(tasas,f);return{f:t.f,usd:t.usd,eur:t.eur,usdt:t.usdt}};
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6),rep=()=>Object.fromEntries(A.sobres.map(s=>[s.id,s.p])),coma=x=>x==null?'':String(x).replace('.',',');

// Guardado
function toast(t,fn){clearTimeout(tt);$('toast').hidden=false;$('toast').textContent=t;if(fn){const b=document.createElement('button');b.type='button';b.textContent='Deshacer';b.onclick=()=>{$('toast').hidden=true;fn()};$('toast').append(b)}tt=setTimeout(()=>$('toast').hidden=true,6000)}
async function pon(id,d){if(!listo){toast('Todavía no puedo guardar. Espera a que carguen tus datos.');return false}
 try{await(d?col.doc(id).set(d):col.doc(id).delete());return true}catch(e){toast(e?.code==='quota_exceeded'?'No queda espacio para guardar.':'No se guardó. Revisa tu conexión e inténtalo otra vez.');return false}}
const ajus=()=>pon('ajustes',structuredClone(A));
function recibe(s){movs=[];pagos=[];des=[];planes={};const ts=[R.BASE];let aj=null;
 for(const d of s.docs){const x=d.data();
  if(d.id==='ajustes')aj=x;
  else if(/^t\d{4}-\d\d-\d\d$/.test(d.id)&&n(x.usd)>0&&n(x.eur)>0&&n(x.usdt)>0)ts.push({f:d.id.slice(1),usd:+x.usd,eur:+x.eur,usdt:+x.usdt});
  else if(d.id[0]==='m'&&x.k&&typeof x.f==='string')movs.push({...x,id:d.id,t:n(x.t?.usdt)>0?x.t:R.BASE});
  else if(d.id[0]==='p'&&/^\d{4}-\d\d-\d\d$/.test(x.f))pagos.push({...x,id:d.id});
  else if(d.id[0]==='w'&&x.n)des.push({...x,id:d.id});
  else if(/^y\d{4}$/.test(d.id)&&x.m&&typeof x.m==='object')planes[d.id.slice(1)]=x.m}
 const u={};ts.forEach(t=>u[t.f]=t);tasas=Object.values(u);A={...structuredClone(DEF),...(aj?structuredClone(aj):{})};
 movs.sort((a,b)=>a.f<b.f?1:a.f>b.f?-1:a.id<b.id?1:-1);dibuja()}

// Presupuesto: lo disponible sin ahorro ni pagos fijos, repartido por porcentaje.
function presu(){const li=A.sobres.filter(s=>!s.a),sp=li.reduce((a,s)=>a+s.p,0),gas=li.reduce((a,s)=>a+(K.gasM[s.id]||0),0),g=A.reglas||{},a=n((est1(hoy().slice(0,7))||g).a),x=n(g.x),falta=Math.max(0,a-K.aho),todo=K.libre-P.res-falta+gas,base=x>0?Math.min(todo,x):todo;
 return{libre:base-gas,sin:todo-gas,gas,a,x,falta,base,l:A.sobres.map((s,i)=>{const c=PAL[i%PAL.length];if(s.a)return{s,c,q:K.sob[s.id]||0};const g=K.gasM[s.id]||0,b=sp?base*s.p/sp:0;return{s,c,g,b,q:b-g,u:b>0?Math.min(100,g/b*100):g>0?100:0}})}}
const catH=x=>x.s.a?`<div class="cat" data-s="1" data-a="1"><div class="fila"><b>${E(x.s.n)} <span class="dim">${coma(x.s.p)} % de cada ingreso</span></b><span class="q">${ver(x.q)}</span></div><p class="dim">Guardado. No cuenta para gastar.</p></div>`
 :`<div class="cat" data-s="1" style="--c:${x.u>=80?'var(--bad)':x.c}"><div class="fila"><b>${E(x.s.n)} <span class="dim">${coma(x.s.p)} %</span></b><span class="q">${ver(x.g)}</span></div><div class="bar"><i style="width:${x.u}%"></i></div><p class="dim">${x.q<-.005?`<b class="bad">Te pasaste por ${ver(-x.q)}</b>. Tenías `:(x.u>=80?'Ya casi se acaba. ':'')+'Te quedan '+ver(x.q)+' de '}${ver(Math.max(0,x.b))}</p></div>`;
// Total gastado en el mes, encima de las categorías.
const totG=()=>{const f=K.gasM._fijo||0,b=Math.max(0,B.base),u=b>0?Math.min(100,B.gas/b*100):B.gas>0?100:0;return`<div class="res"><div class="fila"><b>Llevas gastado</b><b style="font-size:24px">${ver(B.gas)}</b></div><div class="bar" style="--c:${u>=80?'var(--bad)':'var(--blue)'}"><i style="width:${u}%"></i></div><p class="dim">Este mes, de ${ver(b)}.${f>.005?` Aparte pagaste ${ver(f)} en pagos fijos.`:''}</p></div>`};
const mP=p=>con(n(p.m),UP[p.mon]||'$',1)+(p.mon==='Bs'?` (${bin(n(p.m)/T().usdt)})`:''),nP=p=>p.t==='cashea'?'Cashea'+(p.n?' de '+p.n:''):p.n;
// Enlace a Google Calendar con la repetición: así el teléfono avisa con la app cerrada.
function cal(p,o,q){const d=o.f.replace(/-/g,''),dd=+p.f.slice(8),r=p.t==='cashea'?`FREQ=DAILY;INTERVAL=${n(p.cd)};COUNT=${q}`:dd>28?`FREQ=MONTHLY;BYMONTHDAY=${[28,29,30,31].filter(x=>x<=dd).join(',')};BYSETPOS=-1`:'FREQ=MONTHLY';
 return'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:'Pagar '+nP(p),details:'Monto: '+mP(p),dates:d+'T090000/'+d+'T091500',recur:'RRULE:'+r})}

const fila=m=>{const c=cta(m.c),u=UN[c.m];let a,b=c.n,x='',y;
 if(m.k==='cobrar'){a='Por cobrar, '+nomF(m.o);x=con(n(m.m),u,1)}else if(m.k==='gasto'){a=nomS(m.s);x='−'+con(n(m.m),u,1)}else if(m.k==='ingreso'){a=m.o?nomF(m.o):'Ingreso';x='+'+con(n(m.m),u,1)}else if(m.k==='inicial'){a='Saldo inicial';x=con(n(m.m),u,1)}
 else if(m.k==='cambio'){a='Cambio';b=c.n+' a '+cta(m.c2).n;x='−'+con(n(m.m),u,1);y='+'+con(n(m.m2),UN[cta(m.c2).m],1)}
 else if(m.k==='ajuste'){a='Corrección de saldo';x=(m.m<0?'−':'+')+con(Math.abs(n(m.m)),u,1)}
 else if(m.k==='mover'){const g=A.sobres.find(s=>s.id===m.s2)?.a;a=g?'Guardaste ahorro':'Sacaste ahorro';b='';x=con(n(m.m),'USDT')}else{a='Ajuste de ahorro';b=''}
 y??=c.m==='Bs'&&m.c?bin(Math.abs(n(m.m))/m.t.usdt):'';
 return`<button type="button" class="it" data-m="${E(m.id)}"><span><b>${E(m.n||a)}</b><span class="dim">${E([dia(m.f),m.n&&a,b].filter(Boolean).join(' · '))}</span></span><span><b>${E(x)}</b><span class="dim">${E(y)}</span></span></button>`};
const tri=M=>`<div class="tas nota"><span class="dim">Ingresos<b>${ver(M.ing)}</b></span><span class="dim">Gastos<b>${ver(M.egr)}</b></span><span class="dim">Ahorrado<b>${ver(M.aho)}</b></span></div>`;
// Ingresos por origen. "Grupo: parte" se junta bajo el mismo título. Lo que está por cobrar (k 'cobrar') no suma al total.
const deF=mm=>{const g={};for(const m of movs)if(m.k==='ingreso'&&m.f.slice(0,7)===mm){const q=nomF(m.o),i=q.indexOf(': '),a=i>0?q.slice(0,i):q,v=real(n(m.m),cta(m.c).m,m.t),e=g[a]=g[a]||{t:0,p:{}};e.t+=v;if(i>0)e.p[q.slice(i+2)]=(e.p[q.slice(i+2)]||0)+v}
 const l=Object.entries(g).sort((a,b)=>b[1].t-a[1].t);return l.map(([a,e])=>`<div class="cat" style="--c:var(--blue)"><div class="fila"><b>${E(a)}</b><span class="q">${ver(e.t)}</span></div><div class="bar"><i style="width:${e.t/l[0][1].t*100}%"></i></div>${Object.entries(e.p).map(([p,v])=>`<div class="fila dim"><span>${E(p[0].toUpperCase()+p.slice(1))}</span><span>${ver(v)}</span></div>`).join('')}</div>`).join('')};
const verIng=()=>{const pc=movs.filter(m=>m.k==='cobrar'),t=T();return`<h2>De dónde viene tu dinero</h2>${pc.length?`<div class="res"><div class="fila"><b>Por cobrar</b><b style="font-size:24px">${ver(pc.reduce((a,m)=>a+real(n(m.m),cta(m.c).m,t),0))}</b></div><p class="dim">Todavía no está sumado en tu total.</p></div>${pc.map(m=>`<div class="pg"><div class="fila"><b>${E(m.n||nomF(m.o))}</b><b>${con(n(m.m),UN[cta(m.c).m],1)}</b></div><p class="dim">${E([m.n&&nomF(m.o),'anotado '+cuando(m.f),cta(m.c).m==='Bs'&&bin(n(m.m)/t.usdt)].filter(Boolean).join(' · '))}</p><div class="ac"><button type="button" class="go" data-cob="${E(m.id)}">Ya lo cobré</button><button type="button" class="sec" data-m="${E(m.id)}">Editar</button></div></div>`).join('')}`:''}${deF(hoy().slice(0,7))||'<p class="dim">Este mes no has anotado ingresos.</p>'}<button type="button" class="sec" data-fe="1">Editar categorías de ingreso</button>`};
// Plan del año. En diciembre se abre ya el año que viene.
const est1=c=>planes[c.slice(0,4)]?.[c.slice(5)],anoIni=()=>+hoy().slice(0,4)+(hoy().slice(5,7)==='12'?1:0),solo=c=>{const x=new Date(c+'-15T12:00').toLocaleDateString('es',{month:'long'});return x[0].toUpperCase()+x.slice(1)};
function verAno(ah){ano=ano||anoIni();const y=String(ano),p=planes[y];Y=R.anual(y,p,movs,A.cuentas,T(),ah,hoy());$('ynom').textContent=y;
 const alt=Math.max(1,...Y.f.map(m=>Math.max(n(m.e?.i),m.i))),med=(t,r,e)=>`<div class="cat" style="--c:var(--blue)"><div class="fila"><b>${t}</b><span class="q">${ver(r)}</span></div><div class="bar"><i style="width:${e>0?Math.min(100,Math.max(0,r/e*100)):0}%"></i></div><p class="dim">${e>0?`El ${Math.round(r/e*100)} % de ${ver(e)}`:'Sin estimar'}</p></div>`,
  va=(x,t)=>Math.abs(x)<.5?`${t} como lo estimaste`:`${t} ${ver(Math.abs(x))} ${x>0?'más':'menos'} de lo estimado`,dm={};if(W?.ok)for(const x of W.l)if(x.mes)(dm[x.mes]=dm[x.mes]||[]).push(x.w.n);
 $('yres').innerHTML=!p?`<p class="nota">Pon lo que piensas ganar, gastar y ahorrar en ${y}. Cada mes verás si se va cumpliendo, y la lista de deseos usará estos números.</p><div class="acts"><button type="button" class="i" data-yt="1" style="grid-column:1/-1">Estimar ${y}</button></div>`
 :`<div class="res" style="margin-top:14px"><div class="fila"><span>Piensas ganar</span><b>${ver(Y.ei)}</b></div><div class="fila"><span>Piensas gastar</span><b>${ver(Y.eg)}</b></div><div class="fila fin"><span>Piensas ahorrar</span><span>${ver(Y.ea)}</span></div></div>
 <h2>Cómo va</h2>${med('Has ganado',Y.ri,Y.ei)}${med('Has ahorrado',Y.ra,Y.ea)}<p class="nota">${Y.cer?`En los meses que ya terminaron ${va(Y.ci,'ganaste')} y ${va(Y.ca,'ahorraste')}. Si sigues el plan, cierras el año con ${ver(Y.fin)} ahorrados.`:'Cuando termine el primer mes te digo si vas por encima o por debajo.'}</p>
 <div class="cols" aria-hidden="true">${Y.f.map(m=>{const h=Math.max(n(m.e?.i),m.i)/alt*122,r=m.i/alt*122;return`<span><i style="height:${h}px"><u style="height:${r}px"></u></i>${solo(m.c)[0]}</span>`}).join('')}</div><p class="ley"><span><i></i>Ganado</span><span><i></i>Estimado</span></p>
 <h2>Mes por mes</h2>${Y.f.map(m=>{const e=m.e||{},ya=m.pas||m.act;return`<button type="button" class="it" data-ym="${m.c}"><span><b>${solo(m.c)}${m.act?', este mes':''}</b><span class="dim">Ahorro ${ya?ver(m.a)+' de ':''}${ver(n(e.a))}${dm[m.c]?'<br>Deseo: '+E(dm[m.c].join(', ')):''}</span></span><span><b>${ver(ya?m.i:n(e.i))}</b><span class="dim">${ya?'de '+ver(n(e.i)):'estimado'}</span></span></button>`}).join('')}<p class="dim" style="margin-top:10px">Toca un mes para cambiar su estimado, por ejemplo si en diciembre ganas más.</p><button type="button" class="sec" data-yt="1">Cambiar todo el año</button>`}
function anoD(c){if(!carga())return;yE=c||null;const p=planes[ano]||{},g=A.reglas||{},e=c?p[c.slice(5)]||{}:p['12']&&p[hoy().slice(0,4)===String(ano)?hoy().slice(5,7):'01']||g;
 $('tano').textContent=c?solo(c)+' de '+ano:'Tu '+ano;$('hano').textContent=c?'En USDT. Cambia solo este mes.':`En USDT, por mes. ${hoy().slice(0,4)===String(ano)&&planes[ano]?'Cambia este mes y los que faltan.':'Se pone igual en los 12 meses y luego ajustas el que quieras.'}`;
 $('ai').value=coma(e.i);$('ag').value=coma(e.g);$('aa').value=coma(e.a);$('eano').textContent='';avP();abre('d-ano')}
const leeA=()=>({i:lee($('ai').value)||0,g:lee($('ag').value)||0,a:lee($('aa').value)||0});
function avP(){const e=leeA(),c=yE||ano+'-06',fi=W?.fij?.[c]||0,q=e.i-e.g-e.a-fi;$('av1').hidden=!(e.i>0);$('av1').textContent=(yE?'':`En 12 meses son ${con(e.i*12,'USDT')} ganados y ${con(e.a*12,'USDT')} ahorrados. `)+(q<-.005?`Ojo: te faltarían ${con(-q,'USDT')} al mes.`:`Te sobrarían ${con(q,'USDT')} al mes${fi?', ya sin los pagos fijos':''}.`)}

// Fotos de los deseos: se achican en el teléfono (así pierden también la ubicación) y se guardan aparte; el deseo solo lleva su id.
const fid=x=>/^\w[\w-]{15,63}$/.test(x||'')?x:'',imgD=w=>fid(w.f)?`<img class="wf" src="_blob/${fid(w.f)}" alt="${E(w.n)}" loading="lazy">`:'';
async function achica(b){const u=URL.createObjectURL(b);try{const i=new Image();i.src=u;await i.decode();const e=Math.min(1,900/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*e));c.height=Math.max(1,Math.round(i.naturalHeight*e));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);const o=await new Promise(z=>c.toBlob(z,'image/jpeg',.82));if(!o)throw 0;return o}finally{URL.revokeObjectURL(u)}}
// fot: null = sin cambios, false = quitar, Blob = foto nueva.
function verF(){if(fotU)URL.revokeObjectURL(fotU);fotU=fot?URL.createObjectURL(fot):'';const a=fot===null&&fid(des.find(w=>w.id===dEd)?.f),s=fotU||(a?'_blob/'+a:'');$('wfi').hidden=!s;if(s)$('wfi').src=s;$('wfq').hidden=!s;$('wfb').textContent=s?'Cambiar la foto':'Agregar una foto';$('wfo').hidden=!AS}
async function ponF(b){if(!b||!AS)return;$('edes').textContent='';try{fot=await achica(b);verF()}catch{$('edes').textContent='Esa imagen no se pudo abrir. Prueba con otra o con una captura de pantalla.'}}
const borF=id=>{if(AS&&fid(id))AS.delete(id).catch(()=>{})};
$('wfb').onclick=()=>$('wff').click();$('wff').onchange=()=>{ponF($('wff').files[0]);$('wff').value=''};$('wfq').onclick=()=>{fot=false;verF()};
$('fdes').addEventListener('paste',e=>{const f=[...e.clipboardData?.files||[]].find(f=>f.type.startsWith('image/'));if(f){e.preventDefault();ponF(f)}});
document.addEventListener('error',e=>{if(e.target.className==='wf')e.target.hidden=true},true);

// Deseos
const nomMes=c=>{const x=new Date(c+'-15T12:00');return x.toLocaleDateString('es',{month:'long'})+(c.slice(0,4)===hoy().slice(0,4)?'':' de '+c.slice(0,4))};
const liga=s=>{const m=String(s||'').trim().match(/https?:\/\/\S+/i),u=m?m[0]:/^(www\.|amazon\.|a\.co\/)/i.test(String(s).trim())?'https://'+String(s).trim():'';try{const x=new URL(u);x.protocol='https:';return x.href}catch{return''}};
const amz=u=>{try{return/(^|\.)(amazon\.[a-z.]+|a\.co|amzn\.[a-z]+)$/.test(new URL(u).hostname)}catch{return false}};
// Historial y alertas gratis en CamelCamelCamel, que sí sigue los precios de Amazon.
const camel=u=>{const a=u.match(/\/(?:dp|gp\/product|gp\/aw\/d)\/([A-Z0-9]{10})/i),d=(u.match(/amazon\.([a-z.]+)/i)||[])[1],p={es:'es.','co.uk':'uk.',de:'de.',fr:'fr.',it:'it.',ca:'ca.'}[d]||'';return`https://${p}camelcamelcamel.com/`+(a?'product/'+a[1].toUpperCase():'search?sq='+encodeURIComponent(u))};
const OFE={5:'En junio de 2026 fue el Prime Day. Quizás convenga esperar un mes.',9:'En octubre suele haber ofertas de Prime. Quizás convenga esperar un mes.',10:'En noviembre es Black Friday. Quizás convenga esperar un mes.'};
const linea=h=>{if(h.length<2)return'';const v=h.map(x=>n(x.m)),a=Math.min(...v),b=Math.max(...v),q=v.map((x,i)=>`${4+i*292/(v.length-1)},${b>a?38-(x-a)/(b-a)*32:22}`);return`<svg viewBox="0 0 300 44" preserveAspectRatio="none" aria-hidden="true"><polyline points="${q.join(' ')}" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`};
function precio(w){const h=w.h||[];if(h.length<2)return h.length&&-dif(h[0].f)>=14?'Revisa el precio: lo anotaste '+cuando(h[0].f)+'.':'';const a=n(h[0].m),b=n(h[h.length-1].m),p=a?(b/a-1)*100:0,min=Math.min(...h.map(x=>n(x.m)));
 return(Math.abs(p)<.5?'Sigue igual':`${p>0?'Subió':'Bajó'} ${f0(Math.abs(p),0)} %`)+` desde el ${dia(h[0].f)}.`+(b<=min&&p<-.5?' Es el precio más bajo que has anotado.':'')+(-dif(h[h.length-1].f)>=14?' Toca revisarlo otra vez.':'')}
// Día sugerido: el del último ingreso anotado, que es cuando suele haber dinero.
const diaC=c=>Math.min(28,+(movs.find(m=>m.k==='ingreso')?.f.slice(8)||1)),motivo=()=>B.x>0&&B.gas>=B.x*.8?`Llevas ${ver(B.gas)} de tu máximo de ${ver(B.x)}.`:'Ya no te queda para gastar sin tocar tu ahorro o tus pagos fijos.';
function verCon(){const g=A.reglas||{},w=W.l.find(x=>x.k===0),w2=W.l.find(x=>x.k>0),wn=w?E(w.w.n):'',tx=(b,t)=>`<div class="av con"><b>${b}</b><p>${t}</p></div>`;
 if(!(B.a>0||B.x>0||n(g.i)>0))return'<p class="nota">Pon tu ahorro fijo y tu máximo del mes, y te digo si conviene comprar, esperar o ahorrar más.</p><button type="button" class="sec" id="regl2">Poner mis reglas</button>';
 const so=J.mas>=1?ver(J.mas):'',fa=J.falta>.005?`Te faltan ${ver(J.falta)} para tu ahorro del mes, ${ver(B.a)}. `:'';
 if(J.q==='no')return tx('Este mes mejor no',`${motivo()} ${fa}${so?`Te sobran ${so}: mejor guárdalos.`:'Mejor vamos a ahorrar.'}${w2?` ${E(w2.w.n)} puede esperar al ${diaC()} de ${nomMes(w2.mes)}.`:''}`);
 if(J.q==='falta')return tx('Primero tu ahorro',`${fa}Ya los separé de lo que puedes gastar. Pásalos al ahorro en Categorías.${so?` Después de eso todavía te sobran ${so}.`:''}`);
 if(J.q==='mas')return tx('Este mes tienes más',`${B.a>0?`Tu ahorro del mes, ${ver(B.a)}, ya está. `:''}Te sobran ${so}: puedes ahorrar más${w?`, o comprarte ${wn}, que ya cabe en tus reglas`:B.x>0?'':', o gastar un poco más'}.${B.x>0?` Tu máximo para gastar sigue en ${ver(B.x)}.`:''}`);
 return tx('Vas bien',`${B.a>0?'Llevas el ahorro al día. ':''}${w?`Ya puedes comprarte ${wn} sin romper tus reglas.`:`Puedes gastar ${ver(B.libre)} más este mes.`}`)}
function verDeseos(){const com=new Set(movs.filter(m=>m.w).map(m=>m.w)),g=A.reglas,gas=movs.filter(m=>m.w&&m.f.slice(0,7)===hoy().slice(0,7)).reduce((a,m)=>a+real(n(m.m),cta(m.c).m,m.t),0);
 J=R.consejo({ing:K.ing,gas:B.gas,aho:K.aho,i:(est1(hoy().slice(0,7))||g||{}).i,a:B.a,x:B.x,libre:B.libre,sin:B.sin});W=R.deseos(des.filter(w=>!com.has(w.id)),g,J.q==='no'?0:B.libre,gas,pagos,movs,hoy(),T(),est1);
 $('dsr').innerHTML=W.ok?J.q==='no'?`<p>${motivo()} Este mes mejor no compres gustos. Vamos a ahorrar.</p>`:`<p>Este mes puedes usar hasta <b>${ver(W.cabe)}</b> en gustos, sin tocar tu ahorro ni tus pagos fijos.</p>`:'<p>Pon en tus reglas cuánto te entra y tu máximo para gustos, y te digo cuándo te conviene comprar cada cosa.</p>';
 const it=x=>{const w=x.w,u=liga(w.u),am=u&&amz(u),mm=x.mes&&+x.mes.slice(5);return`<div class="pg">${imgD(w)}<div class="fila"><b>${E(w.n)}</b><b>${mP(w)}</b></div>${W.ok?`<span class="cu">${x.mes?x.k?'Mejor el '+diaC(x.mes)+' de '+nomMes(x.mes):'Ya lo puedes comprar':'Con tus reglas no alcanza en 2 años'}</span>`:''}<p class="dim">${E([n(w.e)>0?`Con envío son ${con(n(w.m)+n(w.e),UP[w.mon]||'$',1)}.`:'',W.ok&&x.k!==0&&x.v<=W.cabe?'Hoy te alcanza, pero retrasaría lo que quieres más.':'',am&&W.ok&&mm&&OFE[mm]||'',precio(w)].filter(Boolean).join(' '))}</p>${linea(w.h||[])}<div class="ac"><button type="button" class="go" data-comp="${E(w.id)}">Ya lo compré</button><button type="button" class="sec" data-ed="${E(w.id)}">Precio y datos</button>${u?`<a href="${E(u)}" target="_blank" rel="noopener">Ver en ${am?'Amazon':'la tienda'}</a>`:''}${am?`<a href="${E(camel(u))}" target="_blank" rel="noopener">Seguir el precio</a>`:''}</div></div>`};
 const ya=des.filter(w=>com.has(w.id));
 $('dsl').innerHTML=(W.l.map(it).join('')||'<p class="nota">Todavía no hay nada. Agrega lo que quieras comprar, con su enlace si lo tienes.</p>')+(des.some(w=>amz(liga(w.u)))?'<p class="nota">"Seguir el precio" abre CamelCamelCamel, una página gratis que muestra el historial en Amazon. Pon ahí tu correo y el precio que quieres, y te avisa cuando baje.</p>':'')+(ya.length?'<h2>Ya comprados</h2>'+ya.map(w=>`<div class="pg fila"><span>${E(w.n)}</span><button type="button" class="sec" data-qd="${E(w.id)}">Quitar</button></div>`).join(''):'')}
function desD(w){if(!carga())return;dEd=w?.id||null;$('tdes').textContent=w?'Editar deseo':'Nuevo deseo';$('wn').value=w?.n||'';$('wu').value=w?.u||'';$('wm').value=coma(w?.m);$('wo').value=w?.mon||'USD';$('we').value=w?.e?coma(w.e):'';$('wp').value=w?.pr||2;$('bdes').hidden=!w;$('edes').textContent='';fot=null;verF();abre('d-des')}
async function quitaD(id){const w=des.find(w=>w.id===id);if(!w)return;const{id:_,...d}=w;if(await pon(id,null)){$('d-des').close();toast('Quitado.',()=>pon(id,d));if(d.f)setTimeout(()=>{if(listo&&!des.some(w=>w.f===d.f))borF(d.f)},9000)}}
function regD(){if(!carga())return;const g=A.reglas||{};$('ri').value=coma(g.i);$('rg').value=coma(g.g);$('ra').value=coma(g.a);$('rt').value=coma(g.t);$('rx').value=coma(g.x);$('ereg').textContent='';rvP();abre('d-reg')}
const leeR=()=>({i:lee($('ri').value)||0,g:lee($('rg').value)||0,a:lee($('ra').value)||0,t:lee($('rt').value)||0,x:lee($('rx').value)||0});
function rvP(){const g=leeR(),fi=pagos.filter(p=>p.t!=='cashea').reduce((a,p)=>a+R.vale(n(p.m),p.mon,T()),0),q=g.i-g.g-g.a-fi;$('rv').hidden=!(g.i>0);$('rv').textContent=q<=0?`No queda nada para gustos: te faltan ${con(-q,'USDT')} al mes. Baja el ahorro o los gastos.`:`Después de gastos, ahorro y ${con(fi,'USDT')} de suscripciones te sobran ${con(q,'USDT')} al mes.${g.t>q?' Tu máximo es mayor que eso, así que uso lo que sobra.':''}`}

// Meses ya terminados y seguidos en que faltó ahorro. El mes en que se empezó a usar la app no cuenta; lo que se ahorre de más este mes paga la deuda.
function multaD(ah){const f0=movs.reduce((a,m)=>m.f<a?m.f:a,hoy()).slice(0,7),d=new Date(hoy().slice(0,7)+'-15T12:00');let n1=0,de=0;const fi=c=>n(A.reglas?.a)||n(est1(c)?.a),aF=fi(hoy().slice(0,7));
 for(;n1<24;n1++){d.setMonth(d.getMonth()-1);const c=d.toLocaleDateString('sv').slice(0,7),a=fi(c);if(c<=f0||!(a>0))break;const x=a-R.calcula(movs,A.cuentas,T(),c,ah).aho;if(x<.005)break;de+=x}
 const q=Math.max(0,de-Math.max(0,K.aho-aF));return{n:q>.005?n1:0,deuda:q,a:aF,falta:Math.max(0,aF-K.aho)}}
function dibuja(){
 const t=T(),h=hoy(),ah=new Set(A.sobres.filter(s=>s.a).map(s=>s.id)),hay=movs.length>0,cs=act();
 K=R.calcula(movs,A.cuentas,t,h.slice(0,7),ah);P=R.pagos(pagos,movs,h,t);B=presu();verDeseos();verAno(ah);
 $('hoyes').textContent=largo(h);$('cab').hidden=v!=='inicio';$('tot').textContent=ver(K.total);
 $('uni').innerHTML=Object.keys(NM).map(m=>`<button type="button" data-cur="${m}" aria-pressed="${A.cur===m}">${NM[m]}</button>`).join('');
 $('vac').hidden=hay||!listo;
 const fi=JSON.stringify(cs);if(fi!==firma){firma=fi;$('vacc').innerHTML=cs.map(c=>`<label>${E(c.n)} (${UN[c.m]})<input id="i-${E(c.id)}" inputmode="decimal" autocomplete="off" placeholder="0,00"></label>`).join('')}
 // recordatorios: vencidos y los que tocan en 3 días o menos
 $('avs').innerHTML=P.l.filter(x=>x.sig&&dif(x.sig.f)<=3).map(x=>`<div class="av"><b>Acuérdate, mi crack: ${dif(x.sig.f)<0?'se te pasó':'tienes que pagar'} ${E(nP(x.p))}</b><p>${mP(x.p)}, ${dif(x.sig.f)<0?'tocaba':'toca'} ${cuando(x.sig.f)}.</p><button type="button" data-pagar="${E(x.p.id)}">Ya lo pagué</button></div>`).join('');
 $('ini').innerHTML=hay?`<h2>En qué lo tienes</h2><div class="bil">${cs.map(c=>`<button type="button" class="b" data-mo="${E(c.m)}" data-c="${E(c.id)}" style="--c:${COL[c.m]||'#444'}"><span>${E(c.n)}</span><div><strong>${con(K.sal[c.id]||0,UN[c.m])}</strong><small>${c.m==='Bs'?bin(K.val[c.id]):c.m==='EUR'?con(K.val[c.id],'USDT'):K.total>0?Math.round(K.val[c.id]/K.total*100)+' % del total':''}</small></div></button>`).join('')}</div>
 <h2>Lo que puedes gastar</h2><div class="res"><div class="fila"><span>Tienes</span><span>${ver(K.total)}</span></div><div class="fila"><span>Pagos fijos hasta el ${dia(P.lim)}</span><span>−${ver(P.res)}</span></div><div class="fila"><b>Me queda</b><b>${ver(K.total-P.res)}</b></div><div class="fila"><span>Ahorro, no se toca</span><span>−${ver(K.apartado+B.falta)}</span></div>${B.sin-B.libre>.005?`<div class="fila"><span>Pasa de tu máximo de ${ver(B.x)}</span><span>−${ver(B.sin-B.libre)}</span></div>`:''}<div class="fila fin"><span>Puedo gastar</span><span class="${B.libre<-.005?'bad':''}">${ver(B.libre)}</span></div></div>
 ${Math.abs(K.bs)>=.01?`<p class="nota">Tus bolívares han ${K.bs<0?'perdido':'ganado'} ${con(Math.abs(K.bs),'USDT')} de valor desde que te entraron, por el cambio de la tasa.</p>`:''}
 <h2>El consejo del mes</h2>${verCon()}<h2>Por categoría</h2>${totG()}${B.l.map(catH).join('')}${verIng()}<h2>Lo último</h2>${movs.slice(0,4).map(fila).join('')}<button type="button" class="sec" data-v="hist">Ver todo el historial</button>`:'';
 $('cts').innerHTML=`<p class="dim">Este mes tienes ${ver(Math.max(0,B.base))} para repartir, ya sin el ahorro ni los pagos fijos.</p>`+totG()+B.l.map(catH).join('');
 $('pgs').innerHTML=pagos.length?`<div class="res" style="margin-top:18px"><div class="fila"><span>Por pagar hasta el ${dia(P.lim)}</span><b style="font-size:22px">${ver(P.res)}</b></div></div>`+P.l.map(x=>{const p=x.p,o=x.sig;return`<div class="pg"><div class="fila"><b>${E(nP(p))}</b><b>${mP(p)}</b></div><p class="${o&&dif(o.f)<0?'bad':'dim'}">${o?`${p.t==='cashea'?`Cuota ${o.i} de ${n(p.ya)+n(p.nq)}, `:'Cada mes, '}${dif(o.f)<0?'tocaba':'toca'} ${cuando(o.f)}${Math.abs(dif(o.f))<8?' ('+dia(o.f)+')':''}`:'Terminaste de pagarlo'}</p><div class="ac">${o?`<button type="button" class="go" data-pagar="${E(p.id)}">Ya lo pagué</button><a href="${E(cal(p,o,x.quedan))}" target="_blank" rel="noopener">Avisarme en el teléfono</a>`:''}<button type="button" class="sec" data-ep="${E(p.id)}">${o?'Editar':'Quitar'}</button></div></div>`}).join('')+'<p class="nota">"Avisarme en el teléfono" abre Google Calendar con el recordatorio listo, a las 9:00 a. m. Solo tienes que guardarlo. La app también te lo recuerda en Inicio desde 3 días antes.</p>'
  :'<p class="nota">Agrega lo que pagas todos los meses, como Claude o el gimnasio, y tus compras con Cashea.</p>';
 const M=R.calcula(movs,A.cuentas,t,mes,ah),nm=new Date(mes+'-15T12:00').toLocaleDateString('es',{month:'long',year:'numeric'}),cc=Object.entries(M.gasM).sort((a,b)=>b[1]-a[1]);
 $('mnom').textContent=nm[0].toUpperCase()+nm.slice(1);$('msig').disabled=mes>=h.slice(0,7);$('msig').style.opacity=$('msig').disabled?.35:1;
 $('mres').innerHTML=tri(M)+(deF(mes)&&'<h2>De dónde vino</h2>'+deF(mes))+(cc.length?'<h2>En qué se fue</h2>'+cc.map(([c,x],i)=>`<div style="--c:${PAL[i%PAL.length]}"><div class="fila"><span>${E(nomS(c))}</span><b>${ver(x)}</b></div><div class="bar"><i style="width:${x/cc[0][1]*100}%"></i></div></div>`).join(''):'');
 lista();
 $('tas').innerHTML=`<div class="tas"><span class="dim">Dólar BCV<b>${f0(t.usd)}</b></span><span class="dim">Euro BCV<b>${f0(t.eur)}</b></span><span class="dim">USDT<b>${f0(t.usdt)}</b></span></div><div class="fila"><span class="dim">Del ${dia(t.f)}${t.f<h?'. Ya hay que actualizarlas':''}</span><button type="button" class="sec" id="actt">Actualizar</button></div><div class="fila"><span class="dim">Se leen solas al abrir la app.</span><button type="button" class="sec" id="acttm">Escribirlas a mano</button></div>`;
 for(const s of ['inicio','cats','pagos','deseos','ano','hist','mas'])$('v-'+s).hidden=v!==s;
 document.querySelectorAll('[data-v]').forEach(b=>b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const ba=A.tema!=='am';document.documentElement.classList.toggle('ba',ba);document.querySelectorAll('[data-tm]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.tm==='ba')===ba));if(ba)window.TEMA?.({J,multa:multaD(ah),ver});
 pagar()}
function lista(){const q=$('bus').value.trim().toLowerCase(),l=movs.filter(m=>m.f.slice(0,7)===mes&&(!q||[m.n,m.k,m.s?nomS(m.s):'',m.o?nomF(m.o):'',cta(m.c).n].join(' ').toLowerCase().includes(q)));$('mlis').innerHTML=l.map(fila).join('')||'<p class="nota">No hay movimientos aquí.</p>'}
function pagar(){const p=lee($('pp').value),t=T();if(!(p>0)){$('pres').innerHTML='<p class="nota">Escribe un precio.</p>';return}
 const x=R.paga(p,$('pm').value,t,lee($('pe').value)),ig=Math.abs(x.dif)<.01;
 $('pres').innerHTML=`<div class="av"><b>${ig?'Da lo mismo':x.dif>0?'Paga en bolívares':'Paga en efectivo'}</b><p>${ig?'Las dos formas te cuestan igual.':`Te ahorras ${con(Math.abs(x.dif),'USDT')}.`}</p></div><div class="op"><span>En bolívares<br><span class="dim">Son ${bin(x.usdt)}</span></span><b>${con(x.bs,'Bs')}</b></div><div class="op"><span>En efectivo</span><b>${con(x.dolar,'$')}</b></div>`}

// Anotar
const eqs=()=>{const l=[['cs',ctaEd?cta(ctaEd).m:$('cm').value],['wm',$('wo').value],['gm',$('go2').value],...act().map(c=>['i-'+c.id,c.m])];
 for(const[i,m]of l){const e=$(i);if(!e)continue;let h=e.nextElementSibling;const x=lee(e.value);if(!h?.classList.contains('eq')){h=document.createElement('span');h.className='dim eq';h.setAttribute('role','status');e.after(h)}h.textContent=m==='Bs'&&x>0?'Son '+bin(x/T().usdt):''}};
document.addEventListener('input',eqs);
const abre=d=>{const x=$(d);if(!x.open)x.showModal();eqs()},carga=()=>{if(!listo)toast('Espera a que carguen tus datos.');return listo};
const chips=(q,l,s,g)=>{$(q).innerHTML=l.map(o=>`<button type="button" data-g="${g}" data-i="${E(o.id)}" aria-pressed="${o.id===s}" style="--c:${o.c}">${E(o.n)}</button>`).join('')};
function pinta(){const l=A.cuentas.filter(c=>!c.x||c.id===sel.c||c.id===sel.c2).map(c=>({id:c.id,n:c.n+' ('+UN[c.m]+')',c:COL[c.m]}));chips('cc',l,sel.c,'c');chips('cc2',l,sel.c2,'c2');chips('cs1',A.sobres.map((s,i)=>({id:s.id,n:s.n,c:PAL[i%PAL.length]})),sel.s,'s');chips('co1',A.fuentes.filter(f=>!f.x||f.id===sel.o).map((f,i)=>({id:f.id,n:f.n,c:PAL[i%PAL.length]})),sel.o,'o');chips('cq',[{id:'si',n:'Ya lo cobré',c:COL.USDT},{id:'no',n:'Todavía no',c:COL.Bs}],sel.q,'q');$('lah').hidden=sel.q==='no';previa()}
function anotar(kk,m,p,w,cob){if(!carga())return;deseo=w||null;ed=m?.id||null;k=m?.k==='cobrar'?'ingreso':m?.k||kk;pago=p||(m?.p?{id:m.p,key:m.pk}:null);tocado=!!m;
 let c0;try{c0=localStorage.getItem('reales-c')}catch{}
 const a=act();sel={c:m?.c||(a.some(c=>c.id===c0)?c0:a[0]?.id),c2:m?.c2||a[1]?.id,s:m?.s||(A.sobres.find(s=>!s.a)||A.sobres[0]).id,o:m?m.o:A.fuentes.find(f=>!f.x)?.id,q:m?.k==='cobrar'&&!cob?'no':'si'};if(!m&&k==='cambio'){sel.c=a.find(c=>c.m==='USDT')?.id||a[0].id;sel.c2=a.find(c=>c.m==='Bs'&&c.id!==sel.c)?.id||a.find(c=>c.id!==sel.c)?.id}
 if(w&&A.sobres.some(s=>s.id==='sal'))sel.s='sal';
 $('tmov').textContent=w?'Compraste '+w.n:pago?'Pagar '+(p?nP(p.p):m.n):{gasto:m?'Editar gasto':'¿Qué gastaste?',ingreso:cob?'¡Ya lo cobraste!':m?'Editar ingreso':'¿Qué te entró?',cambio:m?'Editar cambio':'Cambio de moneda'}[k];
 $('lm').textContent=k==='cambio'?'¿Cuánto entregaste?':'¿Cuánto?';$('gcam').hidden=k!=='cambio';$('ggas').hidden=k!=='gasto'||!!pago;$('ging').hidden=k!=='ingreso';$('borra').hidden=!m;$('emov').textContent='';
 const ahs=A.sobres.filter(s=>s.a);$('fah').checked=!!(m?.rep&&ahs.some(s=>n(m.rep[s.id])===100));
 $('fm').value=coma(m?.m);$('fm2').value=coma(m?.m2);$('ff').max=hoy();$('ff').value=cob?hoy():m?.f||hoy();$('lfn').textContent=k==='ingreso'?'Concepto (opcional)':'Nota (opcional)';$('fn').placeholder=k==='ingreso'?'De qué fue':'';$('fn').value=m?.n||(p?nP(p.p)+(p.o.i?`, cuota ${p.o.i}`:''):w?w.n:'');autoP();pinta();abre('d-mov');if(!m&&!p&&!w)$('fm').focus()}
function autoP(){const q=pago?.p||deseo;if(!q||tocado)return;const x=R.aCuenta(n(q.m)+(deseo?n(q.e):0),q.mon,cta(sel.c).m,tMov());$('fm').value=coma(Math.round(x*100)/100)}
const viejo=()=>ed&&movs.find(m=>m.id===ed),tMov=()=>{const f=$('ff').value||hoy(),o=viejo();return o&&o.f===f?o.t:snapT(f)};
function previa(){const M=lee($('fm').value),c=cta(sel.c),t=tMov();let s='';
 if(M>0){const r=real(M,c.m,t);
  if(k!=='cambio'){s=`${con(M,UN[c.m],1)} son ${c.m==='Bs'?bin(r):con(r*t.usdt,'Bs')+' a tasa USDT'}.`;
   if(k==='ingreso'&&sel.q==='no')s+=' Se suma a tu total cuando lo cobres.';else if(k==='ingreso'){const p=$('fah').checked?100:A.sobres.filter(s=>s.a).reduce((a,s)=>a+s.p,0);if(p)s+=` Van ${con(M*p/100,UN[c.m],0)} al ahorro.`}}
  else{const c2=cta(sel.c2),m2=lee($('fm2').value);if(m2>0){const d=real(m2,c2.m,t)-r,i=c.m==='Bs'&&c2.m!=='Bs'?M/m2:c2.m==='Bs'&&c.m!=='Bs'?m2/M:0;s=(i?`Cambiaste a ${con(i,'Bs')}. `:'')+(Math.abs(d)<.01?'Quedaste igual':`${d>0?'Ganas':'Pierdes'} ${con(Math.abs(d),'USDT')}`)+` frente a la tasa del ${dia(t.f)}.`}else s=`Deberías recibir cerca de ${con(c2.m==='Bs'?r*t.usdt:c2.m==='EUR'?r*t.usd/t.eur:r,UN[c2.m])}.`}
  if(k!=='ingreso'){const o=viejo(),q=(K.sal[c.id]||0)+(o&&o.c===c.id?n(o.m):0);if(M>q+.005)s+=` Ojo: en ${c.n} tienes ${con(q,UN[c.m])}.`}}
 $('prev').textContent=s;$('prev').hidden=!s}
$('fmov').addEventListener('click',e=>{const d=e.target.dataset;if(d.g){sel[d.g]=d.i;if(d.g==='c')autoP();pinta();document.querySelector(`#d-mov [data-g="${d.g}"][aria-pressed=true]`)?.focus()}});
$('fmov').addEventListener('input',e=>{if(e.target.id==='fm')tocado=true;if(e.target.id==='ff')autoP();previa()});
let ocup=false;const una=fn=>async e=>{e.preventDefault();if(ocup)return;ocup=true;try{await fn(e)}finally{ocup=false}};
$('fmov').addEventListener('submit',una(async()=>{const M=lee($('fm').value),o=viejo(),f=$('ff').value,er=x=>{$('emov').textContent=x};
 if(!(M>0))return er('Escribe un monto mayor que cero.');if(!f||f>hoy())return er('Elige una fecha de hoy o anterior.');
 const d={k,m:M,c:sel.c,f,t:{...tMov()},n:$('fn').value.trim()};
 if(k==='gasto'){d.s=pago?'_fijo':sel.s;if(pago){d.p=pago.id;d.pk=pago.key}if(o?.cat)d.cat=o.cat;if(deseo||o?.w)d.w=deseo?.id||o.w}
 if(k==='ingreso'){const a=A.sobres.find(s=>s.a),era=a&&o&&n(o.rep?.[a.id])===100;if(sel.o)d.o=sel.o;if(sel.q==='no')d.k='cobrar';else d.rep=$('fah').checked&&a?{[a.id]:100}:o?.rep&&!era?{...o.rep}:rep()}
 if(k==='cambio'){d.c2=sel.c2;d.m2=lee($('fm2').value);if(!(d.m2>0))return er('Escribe cuánto recibiste.');if(d.c===d.c2)return er('Elige dos monedas distintas.')}
 if(await pon(ed||uid('m'),d)){try{localStorage.setItem('reales-c',d.c)}catch{}$('d-mov').close();toast(d.k==='cobrar'?'Anotado por cobrar.':o?.k==='cobrar'?'Cobrado. Ya está en tu total.':o?'Cambios guardados.':deseo?'¡Que lo disfrutes! Ya está descontado.':pago?'Pagado. Uno menos.':'Anotado.')}}));
async function borrar(m){const{id,...d}=m;if(await pon(id,null)){$('d-mov').close();toast('Borrado.',()=>pon(id,d))}}
$('borra').onclick=()=>{const m=viejo();if(m)borrar(m)};

// Pagos fijos
function pagD(t,p){if(!carga())return;pEd=p?.id||null;pT0=p?.t||t;const c=pT0==='cashea',x=p&&P.l.find(z=>z.p.id===p.id);
 $('tpag').textContent=p?'Editar':c?'Compra con Cashea':'Suscripción o pago mensual';$('hpag').textContent=c?'Anota solo las cuotas. La inicial va aparte, como un gasto normal.':'Se repite todos los meses el mismo día.';
 $('lgn').textContent=c?'¿Qué compraste o en qué tienda?':'Nombre';$('gn').placeholder=c?'':'Claude, internet, gimnasio…';$('lgm').textContent=c?'Monto de cada cuota':'Monto';$('gcq').hidden=!c;
 $('gn').value=p?.n||'';$('gm').value=coma(p?.m);$('go2').value=p?.mon||(c?'BCV':'USD');$('gq').value=x?x.quedan:3;$('gd').value=p?.cd||14;$('gf').value=x?.sig?.f||(p?.f)||R.suma(hoy(),c?14:0);$('bpag').hidden=!p;$('epag').textContent='';pvP();abre('d-pag')}
const leeP=()=>({t:pT0,n:$('gn').value.trim(),m:lee($('gm').value),mon:$('go2').value,f:$('gf').value,...(pT0==='cashea'?{nq:Math.round(lee($('gq').value)),cd:Math.round(lee($('gd').value))}:{})});
function pvP(){const p=leeP();let s='';if(p.m>0&&p.f&&(pT0!=='cashea'||p.nq>0&&p.nq<=60&&p.cd>0)){const v=R.vale(p.m,p.mon,T());s=p.t==='cashea'?`Pagas el ${R.fechas(p,'').slice(0,6).map(o=>dia(o.f)).join(', ')}${p.nq>6?'…':''}. En total ${con(p.m*p.nq,UP[p.mon])}, unos ${con(v*p.nq,'USDT')} de hoy.`:`Pagas el día ${+p.f.slice(8)} de cada mes. En un año son ${con(p.m*12,UP[p.mon])}.`}$('pv').textContent=s;$('pv').hidden=!s}
$('fpag').addEventListener('input',pvP);
$('fpag').addEventListener('submit',una(async()=>{const p=leeP(),er=x=>{$('epag').textContent=x},c=p.t==='cashea',x=pEd&&P.l.find(z=>z.p.id===pEd);if(!p.n)return er('Ponle un nombre.');if(!(p.m>0))return er('Escribe el monto.');if(!p.f)return er('Elige la fecha.');if(c&&!(p.nq>0&&p.nq<=60&&p.cd>0&&p.cd<=365))return er('Revisa las cuotas y los días.');
 if(c)p.ya=x?(x.sig?x.sig.i-1:n(x.p.ya)+n(x.p.nq)):0;
 if(await pon(pEd||uid('p'),p)){$('d-pag').close();toast('Guardado. Ya está descontado si toca antes del '+dia(P.lim)+'.')}}));
async function quitaP(id){const p=pagos.find(p=>p.id===id);if(!p)return;const{id:_,...d}=p;if(await pon(id,null)){$('d-pag').close();toast('Quitado.',()=>pon(id,d))}}
$('bpag').onclick=()=>quitaP(pEd);

// Guardar deseos y reglas
$('fdes').addEventListener('submit',una(async()=>{const er=x=>{$('edes').textContent=x},nom=$('wn').value.trim(),M=lee($('wm').value),tx=$('wu').value.trim(),u=liga(tx),o=des.find(w=>w.id===dEd);if(!nom)return er('Escribe qué quieres.');if(!(M>0))return er('Escribe el precio.');if(tx&&!u)return er('Ese enlace no se entiende. Cópialo otra vez o déjalo vacío.');
 const mon=$('wo').value;let h=o&&o.mon===mon?[...(o.h||[])]:[];if(!h.length||n(h[h.length-1].m)!==M||h[h.length-1].f!==hoy()){h=h.filter(x=>x.f!==hoy());h.push({f:hoy(),m:M})}
 let f=fot===null?fid(o?.f):'';if(fot){er('Guardando la foto…');try{f=(await AS.upload(fot,{type:'image/jpeg'})).id;er('')}catch(e){return er(e?.code==='quota_or_state'?'No queda espacio para más fotos. Quita alguna.':'La foto no se guardó. Inténtalo otra vez o quítala.')}}
 const ok=await pon(dEd||uid('w'),{...(f?{f}:{}),n:nom,u,m:M,mon,e:lee($('we').value)||0,pr:+$('wp').value,h:h.slice(-120)});if(!ok&&fot)borF(f);if(ok){if(o?.f&&o.f!==f)borF(o.f);$('d-des').close();toast('Guardado.')}}));
$('bdes').onclick=()=>quitaD(dEd);$('regl').onclick=regD;$('freg').addEventListener('input',rvP);
$('freg').addEventListener('submit',una(async()=>{const g=leeR();if(!(g.a>0||g.x>0||g.t>0&&(g.i>0||Object.keys(planes).length))){$('ereg').textContent='Pon al menos tu ahorro o tu máximo del mes.';return}A.reglas=g;if(await ajus()){$('d-reg').close();toast('Reglas guardadas.')}}));

$('fano').addEventListener('input',avP);
$('fano').addEventListener('submit',una(async()=>{const e=leeA();if(!(e.i>0||e.a>0||e.g>0)){$('eano').textContent='Escribe al menos un monto.';return}
 const v0=planes[ano],p=structuredClone(v0||{}),ya=hoy().slice(0,4)===String(ano)&&v0?hoy().slice(5,7):'01';if(yE)p[yE.slice(5)]=e;else for(let i=1;i<=12;i++){const m=String(i).padStart(2,'0');if(m>=ya)p[m]={...e}}
 if(await pon('y'+ano,{m:p})){$('d-ano').close();toast('Plan guardado.')}}));
$('yant').onclick=()=>{ano--;dibuja()};$('ysig').onclick=()=>{ano++;dibuja()};

// Tasas
function tasD(){const t=T();$('tf').value=$('tf').max=hoy();$('tu').value=f0(t.usd);$('te').value=f0(t.eur);$('tb').value=f0(t.usdt);$('etas').textContent='';pvT();abre('d-tas')}
const leeT=()=>{const t=R.tasa(tasas,$('tf').value||hoy());return{usd:lee($('tu').value,t.usd),eur:lee($('te').value,t.eur),usdt:lee($('tb').value,t.usdt)}};
function pvT(){const x=leeT();$('pt').textContent=x.usd>0&&x.eur>0&&x.usdt>0?`Se guardará ${f0(x.usd)} por dólar, ${f0(x.eur)} por euro y ${f0(x.usdt)} por USDT.`:'Faltan datos.'}
$('ftas').addEventListener('input',pvT);
$('ftas').addEventListener('submit',una(async()=>{const x=leeT(),f=$('tf').value;if(!(x.usd>0&&x.eur>0&&x.usdt>0)||!f||f>hoy()){$('etas').textContent='Completa las tres tasas y una fecha de hoy o anterior.';return}if(await pon('t'+f,x)){$('d-tas').close();toast('Tasas guardadas.')}}));

// Cuentas
function ctaD(c){if(!carga())return;ctaEd=c?.id||null;$('tcta').textContent=c?'Corregir '+c.n:'Nueva cuenta';$('cn').value=c?.n||'';$('gcm').hidden=!!c;$('cs').value=c?f0(K.sal[c.id]||0):'';$('qcta').hidden=!c;$('ecta').textContent='';abre('d-cta')}
$('fcta').addEventListener('submit',una(async()=>{const nom=$('cn').value.trim(),tx=$('cs').value.trim(),er=x=>{$('ecta').textContent=x};if(!nom)return er('Ponle un nombre.');
 let s=tx?lee(tx):0;if(/^[-−]/.test(tx))s=-s;if(!Number.isFinite(s))return er('Ese monto no se entiende.');
 const c=ctaEd&&A.cuentas.find(x=>x.id===ctaEd),base={f:hoy(),t:snapT(hoy()),n:''};let ok=true;
 if(c){const d=s-(K.sal[c.id]||0);if(c.n!==nom){c.n=nom;ok=await ajus()}if(ok&&tx&&Math.abs(d)>=.005)ok=await pon(uid('m'),{k:'ajuste',c:c.id,m:Math.round(d*1e6)/1e6,...base})}
 else{const id=uid('c');A.cuentas.push({id,n:nom,m:$('cm').value});ok=await ajus();if(ok&&s>0)ok=await pon(uid('m'),{k:'inicial',c:id,m:s,rep:rep(),...base})}
 if(ok){$('d-cta').close();toast('Guardado.')}}));
$('qcta').onclick=una(async()=>{const c=A.cuentas.find(x=>x.id===ctaEd),er=x=>{$('ecta').textContent=x};if(Math.abs(K.sal[c.id]||0)>=.005)return er('Todavía tiene saldo. Pásalo a otra moneda o déjalo en 0.');if(act().length<2)return er('Necesitas al menos una cuenta.');c.x=1;if(await ajus()){$('d-cta').close();toast('Quitada.')}});
$('vac').addEventListener('submit',una(async()=>{const l=act().map(c=>({c,x:lee($('i-'+c.id).value)})).filter(o=>o.x>0);if(!l.length){toast('Pon al menos un monto.');return}
 for(const o of l)if(!await pon(uid('m'),{k:'inicial',c:o.c.id,m:o.x,f:hoy(),t:snapT(hoy()),rep:rep(),n:''}))return;toast('Listo. Ya puedes anotar.');scrollTo(0,0)}));

// Categorías
const filS=s=>`<div class="pct" data-s="${E(s.id)}"${s.a?' data-a="1"':''}><input class="sn" aria-label="Nombre" maxlength="30" value="${E(s.n)}"><input class="sp" aria-label="Porcentaje" inputmode="decimal" value="${coma(s.p)}">${s.a?'<span class="dim">fijo</span>':'<button type="button" class="sq" aria-label="Quitar categoría">×</button>'}</div>`;
const leeS=()=>[...$('lsob').children].map(d=>({id:d.dataset.s,n:d.querySelector('.sn').value.trim(),p:lee(d.querySelector('.sp').value)||0,...(d.dataset.a?{a:1}:{})}));
function sumS(){const t=Math.round(leeS().reduce((a,s)=>a+s.p,0)*100)/100;$('sums').textContent=t===100?'Suman 100 %. Está bien.':`Suman ${coma(t)} %. ${t<100?'Faltan':'Sobran'} ${coma(Math.round(Math.abs(100-t)*100)/100)}.`;return t}
$('edsob').onclick=()=>{if(!carga())return;$('lsob').innerHTML=A.sobres.map(filS).join('');$('rere').checked=!movs.some(m=>m.k==='gasto'||m.k==='mover');$('esob').textContent='';sumS();abre('d-sob')};
$('sbal').onclick=()=>{const l=leeS(),a=l.find(s=>s.a)||{id:'aho',n:'Ahorro',p:20,a:1},q=100-a.p,ps=[.25,.2,.2,.175].map(x=>Math.round(q*x)),B1=['Salidas','Ropa','Comida en la calle','Caprichos','Belleza'],ids=['sal','rop','cal','cap','bel'];ps.push(Math.round((q-ps.reduce((x,y)=>x+y,0))*100)/100);$('lsob').innerHTML=[a,...B1.map((x,i)=>({id:ids[i],n:x,p:ps[i]}))].map(filS).join('');sumS()};
$('mass').onclick=()=>{$('lsob').insertAdjacentHTML('beforeend',filS({id:uid('s'),n:'',p:0}));sumS();$('lsob').lastElementChild.querySelector('.sn').focus()};
$('lsob').addEventListener('click',e=>{if(e.target.className==='sq'){e.target.closest('[data-s]').remove();sumS()}});
$('fsob').addEventListener('input',sumS);
$('fsob').addEventListener('submit',una(async()=>{const l=leeS(),er=x=>{$('esob').textContent=x};if(sumS()!==100)return er('Los porcentajes tienen que sumar 100.');if(l.some(s=>!s.n))return er('A una categoría le falta el nombre.');if(!l.some(s=>!s.a&&s.p>0))return er('Deja al menos una categoría para gastar.');
 const d={};for(const s of l)if(s.a)d[s.id]=K.total*s.p/100-(K.sob[s.id]||0);const re=$('rere').checked&&movs.length&&Object.values(d).some(x=>Math.abs(x)>.005);A.sobres=l;
 if(await ajus()&&(!re||await pon(uid('m'),{k:'reparto',d,f:hoy(),t:snapT(hoy()),n:''}))){$('d-sob').close();toast('Categorías guardadas.')}}));
$('pasar').onclick=()=>{if(!carga())return;const a=A.sobres.find(s=>s.a);if(!a){toast('No tienes una categoría de ahorro.');return}$('hpas').textContent='Tienes guardado '+con(K.sob[a.id]||0,'USDT')+'.';$('qm').value='';$('epas').textContent='';abre('d-pas')};
const mover=g=>una(async()=>{const M=lee($('qm').value),a=A.sobres.find(s=>s.a).id;if(!(M>0)){$('epas').textContent='Escribe un monto.';return}if(!g&&M>(K.sob[a]||0)+.005){$('epas').textContent='No tienes tanto guardado.';return}if(await pon(uid('m'),{k:'mover',m:M,s:g?'_libre':a,s2:g?a:'_libre',f:hoy(),t:snapT(hoy()),n:''})){$('d-pas').close();toast(g?'Guardado en el ahorro.':'Sacado del ahorro.')}});
$('fpas').addEventListener('submit',mover(true));$('saca').onclick=mover(false);

// Categorías de ingreso. Las quitadas quedan ocultas (x) para que el historial conserve su nombre.
const filF=f=>`<div class="pct pf" data-f="${E(f.id)}"><input class="sn" aria-label="Nombre" maxlength="40" value="${E(f.n)}"><button type="button" class="sq" aria-label="Quitar categoría">×</button></div>`;
const leeF=()=>[...$('lfue').children].map(d=>({id:d.dataset.f,n:d.querySelector('.sn').value.trim()})),masF=q=>$('lfue').insertAdjacentHTML('beforeend',filF({id:uid('f'),n:q})),verB=()=>{const l=leeF().map(f=>f.n);$('fbal').hidden=FBA.every(x=>l.includes(x))};
function fueD(){if(!carga())return;$('lfue').innerHTML=A.fuentes.filter(f=>!f.x).map(filF).join('');$('efue').textContent='';verB();abre('d-fue')}
$('mfue').onclick=()=>{masF('');$('lfue').lastElementChild.querySelector('.sn').focus()};
$('fbal').onclick=()=>{const l=leeF().map(f=>f.n);FBA.filter(x=>!l.includes(x)).forEach(masF);verB()};
$('lfue').addEventListener('click',e=>{if(e.target.className==='sq'){e.target.closest('[data-f]').remove();verB()}});
$('ffue').addEventListener('submit',una(async()=>{const l=leeF(),er=x=>{$('efue').textContent=x};if(!l.length)return er('Deja al menos una categoría.');if(l.some(f=>!f.n))return er('A una categoría le falta el nombre.');
 A.fuentes=[...l,...A.fuentes.filter(f=>!l.some(x=>x.id===f.id)).map(f=>({...f,x:1}))];if(await ajus()){$('d-fue').close();if($('d-mov').open){if(!l.some(f=>f.id===sel.o))sel.o=l[0].id;pinta()}toast('Categorías guardadas.')}}));

// Copia
$('copiar').onclick=async()=>{if(!carga())return;const o={ajustes:A};movs.forEach(({id,...d})=>o[id]=d);pagos.concat(des).forEach(({id,...d})=>o[id]=d);tasas.forEach(({f,...d})=>o['t'+f]=d);for(const y in planes)o['y'+y]={m:planes[y]};const s=JSON.stringify({app:'mis-reales',docs:o});try{await navigator.clipboard.writeText(s);toast('Copiado. Pégalo en una nota privada.')}catch{$('pegar').value=s;$('pegar').select();toast('Selecciona y copia el texto del recuadro.')}};
$('recup').onclick=una(async()=>{let j;try{j=JSON.parse($('pegar').value);const o=x=>x&&typeof x==='object'&&!Array.isArray(x),fe=x=>/^\d{4}-\d\d-\d\d$/.test(x);if(j.app!=='mis-reales'||!o(j.docs)||!Object.entries(j.docs).every(([i,d])=>o(d)&&(i==='ajustes'?['cuentas','sobres'].every(q=>Array.isArray(d[q])&&d[q].length):/^t\d{4}-\d\d-\d\d$/.test(i)||/^y\d{4}$/.test(i)&&o(d.m)&&Object.values(d.m).every(o)||/^w\w+$/.test(i)&&typeof d.n==='string'&&(d.h==null||Array.isArray(d.h)&&d.h.every(x=>o(x)&&fe(x.f)))||/^[mp]\w+$/.test(i)&&fe(d.f)&&(i[0]==='p'||typeof d.k==='string'))))throw 0}catch{toast('Ese texto no es una copia de esta app. No cambié nada.');return}
 for(const[i,d]of Object.entries(j.docs))if(!await pon(i,d))return;$('pegar').value='';toast('Copia recuperada.')});

// Toques
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if('x'in d)b.closest('dialog').close();
 else if(d.v){v=d.v;dibuja();scrollTo(0,0)}
 else if(d.cur){A.cur=d.cur;dibuja();if(listo)ajus()}
 else if(d.a)anotar(d.a);
 else if(d.np)pagD(d.np);
 else if(d.tm){if(!carga())return;A.tema=d.tm;dibuja();ajus()}
 else if(d.nd)desD();
 else if(d.cob){const m=movs.find(x=>x.id===d.cob);if(m)anotar('ingreso',m,null,null,true)}
 else if(d.fe)fueD();
 else if(d.yt)anoD();
 else if(d.ym)anoD(d.ym);
 else if(d.ed)desD(des.find(w=>w.id===d.ed));
 else if(d.qd)quitaD(d.qd);
 else if(d.comp)anotar('gasto',null,null,des.find(w=>w.id===d.comp));
 else if(d.ep){const x=P.l.find(z=>z.p.id===d.ep);if(x)x.sig?pagD(x.p.t,x.p):quitaP(d.ep)}
 else if(d.pagar){const x=P.l.find(z=>z.p.id===d.pagar);if(x?.sig)anotar('gasto',null,{id:x.p.id,key:x.sig.key,p:x.p,o:x.sig})}
 else if(d.c&&b.className==='b')ctaD(cta(d.c));
 else if(d.m){const m=movs.find(x=>x.id===d.m);if(!m)return;if(['gasto','ingreso','cambio','cobrar'].includes(m.k))anotar(m.k,m);else if(d.ya)borrar(m);else{d.ya=1;b.lastElementChild.innerHTML='<b class="bad">Toca otra vez para borrar</b>'}}
 else if(b.id==='acttm')tasD();
 else if(b.id==='regl2')regD()});
$('nuevac').onclick=()=>ctaD();
const mueve=i=>{const d=new Date(mes+'-15T12:00');d.setMonth(d.getMonth()+i);mes=d.toLocaleDateString('sv').slice(0,7);dibuja()};
$('mant').onclick=()=>mueve(-1);$('msig').onclick=()=>mueve(1);$('bus').addEventListener('input',lista);
for(const i of['pp','pm','pe'])$(i).addEventListener('input',pagar);

// Conserva lo que se está escribiendo si la página se actualiza
const CAM={'d-mov':['fm','fm2','ff','fn'],'d-tas':['tf','tu','te','tb'],'d-pas':['qm'],'d-cta':['cn','cm','cs'],'d-des':['wn','wu','wm','wo','we','wp'],'d-ano':['ai','ag','aa'],'d-reg':['ri','rg','ra','rt','rx'],'d-pag':['gn','gm','go2','gq','gd','gf']};
const H=window.claude?.hot;
H?.snapshot?.(()=>{const d=Object.keys(CAM).find(x=>$(x).open),o={v,mes,pp:$('pp').value,pm:$('pm').value,pe:$('pe').value,ini:Object.fromEntries([...$('vacc').querySelectorAll('input')].map(i=>[i.id,i.value]))};return d?{...o,d,k,ed,ctaEd,pEd,pT0,sel,dEd,yE,ano,ds:deseo?.id,pg:pago?.p?pago.id:null,c:Object.fromEntries(CAM[d].map(i=>[i,$(i).value]))}:o});
function repone(){const p=pend;pend=null;if(!p)return;for(const i in p.ini||{})if($(i))$(i).value=p.ini[i];if(!p.d||!CAM[p.d])return;
 if(p.d==='d-mov'){const x=p.pg&&P.l.find(z=>z.p.id===p.pg);if(p.pg&&!x?.sig)return;anotar(p.k,movs.find(m=>m.id===p.ed),x&&{id:x.p.id,key:x.sig.key,p:x.p,o:x.sig},des.find(w=>w.id===p.ds))}else if(p.d==='d-des')desD(des.find(w=>w.id===p.dEd));else if(p.d==='d-reg')regD();else if(p.d==='d-ano')anoD(p.yE);else if(p.d==='d-tas')tasD();else if(p.d==='d-pas')$('pasar').click();else if(p.d==='d-pag')pagD(p.pT0,pagos.find(x=>x.id===p.pEd));else ctaD(A.cuentas.find(c=>c.id===p.ctaEd));
 for(const i in p.c)if($(i))$(i).value=p.c[i];if(p.d==='d-mov'){sel=p.sel||sel;tocado=true;pinta()}if(p.d==='d-pag')pvP();if(p.d==='d-tas')pvT();if(p.d==='d-reg')rvP();if(p.d==='d-ano')avP()}
const est=t=>{$('est').hidden=!t;$('est').textContent=t||''};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&K)dibuja()});
async function inicia(d){if(d?.v){v=$('v-'+d.v)?d.v:'inicio';mes=d.mes||mes;ano=d.ano||0;for(const i of['pp','pm','pe'])if(d[i]!=null)$(i).value=d[i];pend=d}
 dibuja();const lento=setTimeout(()=>est('Tus datos están tardando en cargar.'),10000);
 window.claude?.use?.('assets').then(a=>{AS=a||null;verF()}).catch(()=>{});
 const[db,us]=window.claude?.use?await Promise.all([claude.use('db'),claude.use('user')]):[null,null],id=await us?.id?.();
 if(!db||!id){clearTimeout(lento);est('Este navegador no permite guardar. Sal del modo privado y vuelve a abrir la app.');return}
 col=db.collection('data/users/'+id);
 col.onSnapshot(s=>{if(!s.metadata.fromCache){listo=true;clearTimeout(lento);est('')}recibe(s);if(listo)repone()},()=>{listo=false;clearTimeout(lento);est('Se perdió la conexión con tus datos. Cierra la app y ábrela otra vez.')})}
H?.ready?H.ready(inicia):inicia(H?.data);
}
