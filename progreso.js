// Recomendación por ejercicio según lo anotado antes. Sin DOM: lo usan index.html y las pruebas.
(function(g){
// subida normal en kg cuando toca subir
const INC={sent:5,pm:5,rdl:5,pren:10,gem:5,zsaco:5,saco:5,hom:5,arr:5,banca:2.5,jal:2.5,fem:2.5,tri:2.5,remo:2,press:2,incl:2,zan:2,caj:2,granj:2,curl:1,mart:1,mun:1,mui:1};
const MANC=['remo','press','incl','zan','caj','granj','curl','mart','mun','mui'];
const REP=['dom','flex','inv','rod'],SEG=['colg','toalla','plan','lat'];
const num=s=>{const n=parseFloat(String(s??'').replace(',','.'));return n>0&&n<1000?n:0};
const co=n=>String(Math.round(n*10)/10).replace('.',',');
const reps=d=>+(/×(\d+)/.exec(d)||[])[1]||0,series=d=>+(/^(\d+)×/.exec(d)||[])[1]||0;
// qué se anota hoy: 'kg', 'rep', 'seg' o '' (en el circuito no se cuentan repeticiones)
function tipo(id,x,dose){if(INC[id])return'kg';const t=REP.includes(id)?'rep':SEG.includes(id)?'seg':'';return t&&(series(dose)||x.test)?t:''}
const esTest=(x,dose)=>!!x.test&&!series(dose);
const meta=(t,dose)=>t==='rep'?series(dose)*reps(dose):reps(dose);
function hist(id,n,dias,est){const o=[];
 for(let i=n-1;i>0;i--){const e=est(i),x=dias[i-1],it=x?.items.find(y=>y.id===id),dose=it?.dose||'';
  if(INC[id]){const k=num(e.kg?.[id]);if(k)o.push({n:i,x,dose,kg:k,s:e.s?.[id]})}
  else{const r=num(e.r?.[id]);if(r&&it)o.push({n:i,x,dose,r,test:esTest(x,dose)})}}
 return o}
function sug(id,x,dose,dias,est){
 const t=tipo(id,x,dose);if(!t)return null;const H=hist(id,x.n,dias,est);
 if(t==='kg'){const a=H[0],b=H[1];if(!a)return{t:'Primera vez que lo anotas. Elige un peso con el que al final de cada serie podrías hacer 2 repeticiones más.'};
  const k=a.kg,vuelta=x.sem<=4,paso=INC[id]>=2.5?2.5:1,red=n=>Math.max(paso,Math.round(n/paso)*paso),inc=red(Math.min(INC[id]*(vuelta?2:1),k*(vuelta?.2:.1))),baja=Math.max(paso,k-red(k*.1)),r=(kg,q)=>({kg,q,t:q,ant:a,dir:Math.sign(kg-k)});
  if(x.n-a.n>16)return r(baja,'Pasaron más de dos semanas desde la última vez. Empieza un poco más bajo.');
  if(x.suave)return r(k,'Es semana suave: mismo peso y menos series.');
  if(a.s==null)return r(k,'Repite el peso y anota cómo te fue, para decirte si toca subir.');
  if(a.s<0)return b&&b.s<0&&b.kg<=k?r(baja,'Dos veces seguidas no llegaste. Baja un poco y vuelve a subir.'):r(k,'La última vez no llegaste a todas. Repite el mismo peso.');
  if(series(a.dose)&&reps(dose)>=reps(a.dose)+2)return r(k,'Hoy son más repeticiones por serie. Mantén el peso.');
  if(a.s>0)return r(k+inc,`Te quedó fácil. Sube ${co(inc)} kg.`);
  return b&&b.s>=0&&b.kg===k?r(k+inc,`Ya van dos veces bien con ${co(k)} kg. Sube ${co(inc)} kg.`):r(k,'Te quedó justo. Repítelo una vez más antes de subir.')}
 const test=esTest(x,dose),u=t==='seg'?' s':'',mas=t==='seg'?5:1,a=H.find(h=>h.test===test);
 if(test)return a?{r:a.r+mas,ant:a,t:`En la última prueba hiciste ${a.r}${u}. Hoy busca ${a.r+mas}${u}.`}:{t:'Primera prueba. Anota lo que hagas hoy: será tu punto de partida.'};
 const T=meta(t,dose),q=t==='rep'?'en total':'por serie';
 if(!a)return{t:t==='rep'?`Suma las repeticiones de todas las series. Hoy el total es ${T}.`:`Anota tu mejor serie. Hoy la meta es ${T} s.`};
 const A=meta(t,a.dose),m=x.suave?T:a.r>=A?Math.max(T,a.r+mas):Math.min(T,a.r+mas);
 return{r:m,ant:a,t:x.suave?`Es semana suave: haz ${m}${u} ${q} y no más.`:a.r>=A?`La última vez hiciste ${a.r}${u} y cumpliste la meta. Hoy busca ${m}${u} ${q}.`:`La última vez hiciste ${a.r}${u} de ${A}${u}. Hoy busca ${m}${u} ${q}.`}}
g.Progreso={sug,hist,tipo,esTest,num,co,MANC,INC,REP,SEG};
})(typeof window==='undefined'?globalThis:window);
