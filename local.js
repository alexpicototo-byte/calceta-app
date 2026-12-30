// Sustituye el guardado de claude.ai por el del propio teléfono, con la misma interfaz.
{
const K='calceta',lee=()=>JSON.parse(localStorage.getItem(K)||'{}'),pone=o=>localStorage.setItem(K,JSON.stringify(o));
let avisa=()=>{};
const snap=()=>({docs:Object.entries(lee()).map(([id,d])=>({id,data:()=>d})),metadata:{fromCache:false}});
window.claude={use:async n=>n==='user'?{id:async()=>'yo'}:{collection:()=>({
 doc:id=>({set:async d=>{const o=lee();o[id]=d;pone(o)}}),
 onSnapshot:f=>{avisa=()=>f(snap());avisa()}})}};
navigator.storage?.persist?.().catch(()=>{});
addEventListener('storage',e=>{if(e.key===K)avisa()});
const valida=o=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.entries(o).every(([k,d])=>/^([dc]\d{1,3}|m\d{4}-\d\d-\d\d|marcas|ajustes|menu)$/.test(k)&&d&&typeof d==='object'&&!Array.isArray(d));
const di=t=>{const p=document.getElementById('cop');if(p)p.textContent=t};
document.addEventListener('click',async e=>{
 if(e.target.id!=='sacar')return;
 const f=new File([JSON.stringify({app:K,datos:lee()})],'avance-calceta-'+new Date().toLocaleDateString('sv')+'.json',{type:'application/json'});
 if(navigator.canShare?.({files:[f]})&&/Android|iPhone|iPad/.test(navigator.userAgent)){try{await navigator.share({files:[f]});di('Copia lista.');return}catch(x){if(x.name==='AbortError')return}}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);di('Copia descargada.')});
document.addEventListener('change',async e=>{
 if(e.target.id!=='poner'||!e.target.files[0])return;
 try{const j=JSON.parse(await e.target.files[0].text());if(j.app!==K||!valida(j.datos))throw 0;
  localStorage.setItem(K+'-anterior',localStorage.getItem(K)||'{}');pone(Object.keys(j.datos).join()==='menu'?{...lee(),...j.datos}:j.datos);location.reload()}
 catch(x){di('Ese archivo no es una copia de esta app. No cambié nada.')}});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
