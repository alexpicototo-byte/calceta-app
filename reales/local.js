// Versión instalable: guarda en este teléfono con la misma interfaz que usa la app en Claude.
{
const K='mis-reales',FT='fotos-reales',$=i=>document.getElementById(i),lee=()=>JSON.parse(localStorage.getItem(K)||'{}');
let avisa=()=>{};
const pone=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){throw Object.assign(e,{code:'quota_exceeded'})}avisa()};
const snap=()=>{const o=lee();return{docs:Object.entries(o).map(([id,d])=>({id,data:()=>d})),metadata:{fromCache:false}}};
const ruta=id=>new URL('_blob/'+id,document.baseURI).href;
const fotos={
 upload:async b=>{const id='f'+crypto.randomUUID();await(await caches.open(FT)).put(ruta(id),new Response(b,{headers:{'content-type':b.type||'image/jpeg'}}));return{id}},
 delete:async id=>(await caches.open(FT)).delete(ruta(id))};
window.claude={use:async n=>n==='user'?{id:async()=>'yo'}:n==='assets'?('caches'in window&&'serviceWorker'in navigator?fotos:null):{collection:()=>({
 doc:id=>({set:async d=>{const o=lee();o[id]=d;pone(o)},delete:async()=>{const o=lee();delete o[id];pone(o)}}),
 onSnapshot:f=>{avisa=()=>f(snap());avisa()}})}};
navigator.storage?.persist?.().catch(()=>{});
addEventListener('storage',e=>{if(e.key===K)avisa()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});

let tm=0;const di=t=>{const q=$('toast');clearTimeout(tm);q.hidden=false;q.textContent=t;tm=setTimeout(()=>q.hidden=true,6000)};

// Tasas: BCV por dolarapi.com y USDT de Binance P2P por criptoya.com. Las escritas a mano hoy no se tocan solas.
const hoy=()=>new Date().toLocaleDateString('sv'),json=u=>fetch(u,{signal:AbortSignal.timeout(12000),cache:'no-store',referrerPolicy:'no-referrer'}).then(r=>{if(!r.ok)throw 0;return r.json()});
let ult=0,va=null;
const trae=async()=>{const[b,c]=await Promise.all([json('https://ve.dolarapi.com/v1/cotizaciones'),json('https://criptoya.com/api/binancep2p/usdt/ves/1')]);
 const q=m=>b.find(x=>x.moneda===m&&x.fuente==='oficial'),r=x=>Math.round(x*1e4)/1e4,h=hoy();
 const t={usd:r(q('USD').promedio),eur:r(q('EUR').promedio),usdt:r((c.ask+c.bid)/2)};
 // El BCV anuncia de tarde la tasa del día siguiente: hasta entonces vale la última guardada.
 if(String(q('USD').fechaActualizacion).slice(0,10)>h){const o=lee(),f=Object.keys(o).filter(i=>/^t\d{4}-\d\d-\d\d$/.test(i)&&i.slice(1)<=h).sort().pop();if(f){t.usd=o[f].usd;t.eur=o[f].eur}}
 if(!['usd','eur','usdt'].every(k=>Number.isFinite(t[k])&&t[k]>0)||t.usdt/t.usd>5||t.usdt/t.usd<.2)throw 0;
 return t};
const tasas=mano=>va||(va=(async()=>{const id='t'+hoy(),y=lee()[id];if(!mano&&(y&&!y.auto||Date.now()-ult<18e5))return;
 try{const t=await trae(),o=lee();if(!mano&&o[id]&&!o[id].auto)return;o[id]={...t,auto:1};pone(o);ult=Date.now();if(mano)di('Tasas actualizadas.')}
 catch{if(mano)di('No pude leer las tasas. Prueba más tarde o escríbelas a mano.')}})().finally(()=>va=null));
addEventListener('load',()=>tasas());addEventListener('online',()=>tasas());
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tasas()});

// Copia en un archivo, con las fotos.
const a64=b=>new Promise((s,n)=>{const r=new FileReader();r.onload=()=>s(r.result);r.onerror=n;r.readAsDataURL(b)});
const saca=async()=>{const docs=lee(),ft={};if('caches'in window){const c=await caches.open(FT);for(const d of Object.values(docs))if(d.f&&d.n&&/^f[\w-]{15,63}$/.test(d.f)){const r=await c.match(ruta(d.f));if(r)ft[d.f]=await a64(await r.blob())}}
 return new File([JSON.stringify({app:K,docs,fotos:ft})],'mis-reales-'+hoy()+'.json',{type:'application/json'})};
document.addEventListener('click',async e=>{
 if(e.target.id==='actt')return tasas(true);
 if(e.target.id!=='sacar')return;
 const f=await saca();
 if(navigator.canShare?.({files:[f]})&&/Android|iPhone|iPad/.test(navigator.userAgent)){try{await navigator.share({files:[f]});di('Copia lista.');return}catch(x){if(x.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);di('Copia descargada.')});
document.addEventListener('change',async e=>{
 if(e.target.id!=='poner'||!e.target.files[0])return;
 try{const j=JSON.parse(await e.target.files[0].text());if(j.app!==K)throw 0;
  if('caches'in window){const c=await caches.open(FT);for(const[id,u]of Object.entries(j.fotos||{}))if(/^f[\w-]{15,63}$/.test(id)&&/^data:image\/(jpeg|png|webp);base64,/.test(u))await c.put(ruta(id),await(async()=>{const[h,d]=u.split(',');return new Response(Uint8Array.from(atob(d),x=>x.charCodeAt(0)),{headers:{'content-type':h.slice(5,-7)}})})())}
  $('pegar').value=JSON.stringify({app:j.app,docs:j.docs});$('recup').click()}
 catch{di('Ese archivo no es una copia de esta app. No cambié nada.')}
 e.target.value=''});

// Instalar: solo se ve mientras la app está abierta como página.
const abierta=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone,ios=/iPhone|iPad/.test(navigator.userAgent);
let pide=null;const caja=document.createElement('div');caja.id='ins';caja.className='in';caja.hidden=true;
caja.innerHTML='<button class="go" type="button" style="width:100%;margin-block:12px">Instalar en este teléfono</button><p role="status" class="dim"></p>';
document.body.prepend(caja);const[b,t]=caja.children;
const manual=ios?'En Safari, toca Compartir y luego "Agregar a inicio".':'Abre los tres puntos de Chrome y toca "Agregar a la pantalla principal".';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pide=e;t.textContent=''});
addEventListener('appinstalled',()=>{b.hidden=true;t.textContent='Lista. Ábrela desde su icono.'});
b.addEventListener('click',async()=>{if(!pide){t.textContent=manual;return}const p=pide;pide=null;await p.prompt();if((await p.userChoice).outcome!=='accepted')t.textContent=manual});
caja.hidden=!!abierta();
}
