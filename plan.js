// Plan de entrenamiento Reto La Calceta. Sin DOM: lo usan index.html y las pruebas.
(function(g){
// id: [nombre, técnica, para qué obstáculo, se anota kg]
const EX={
dom:['Dominadas','Usa el agarre que menos moleste en las muñecas. Baja controlado. Si no completas la serie, termina con banda elástica.','Trepar mecate, paredes y mallas',0],
neg:['Dominadas negativas','Sube con un salto y baja contando 5 segundos.','Ganar tus próximas dominadas',0],
remo:['Remo con mancuerna','Espalda plana, codo hacia la cadera. Repeticiones por lado.','Halón de troncos y pesca de caucho',1],
colg:['Colgarse de la barra','Hombros activos, lejos de las orejas. Suéltate antes de que se abra la mano.','Pasamanos, multigrip y monkey step',0],
toalla:['Colgarse de una toalla','Pasa dos toallas por la barra y agárralas como si fueran un mecate.','Trepar mecate',0],
mecate:['Trepar mecate','Aprende a bloquear la cuerda con los pies. Sin cuerda: dominadas agarrando toallas, 4 por serie.','Trepar mecate y mallas',0],
pasa:['Pasamanos','Avanza con balanceo, un brazo a la vez. Sin pasamanos: colgado, cambia el peso de un brazo al otro.','Pasamanos y puente tibetano',0],
granj:['Paseo del granjero','Una mancuerna pesada en cada mano, pasos cortos, tronco firme.','Carga de sacos y Atlas',1],
plan:['Plancha','Glúteos apretados. Apóyate en los antebrazos.','Alambre de púas y equilibrio',0],
rod:['Rodillas al pecho colgado','Sin balancearte. Cuenta también como trabajo de agarre.','Subir paredes y cuerdas',0],
sent:['Sentadilla','Baja hasta donde mantengas la espalda firme.','Subidas empinadas',1],
rdl:['Peso muerto rumano','Cadera atrás, barra pegada a las piernas.','Levantar sacos y bajar sin perder el control',1],
pm:['Peso muerto','Espalda firme antes de despegar la barra del suelo.','Atlas, sacos y volteo de caucho',1],
zan:['Zancadas caminando','Paso largo, rodilla de atrás casi al suelo. Por pierna.','Subidas empinadas',1],
zsaco:['Zancadas con saco','Saco sobre los hombros o abrazado al pecho. Por pierna.','Cargar en subida',1],
caj:['Subidas al cajón','Empuja con la pierna de arriba, sin impulso de la de abajo. Por pierna.','Subidas empinadas y paredes',1],
baj:['Bajadas lentas del cajón','Baja en 3 segundos, rodilla alineada con el pie. Por pierna.','Cuidar las rodillas en las bajadas',0],
salto:['Saltos al cajón','Cae suave y baja caminando.','Paredes y zanjas',0],
gem:['Elevación de talones','Arriba 1 segundo, baja lento.','Barro, cuestas y tobillos fuertes',1],
lat:['Plancha lateral','Cuerpo en línea recta. Por lado.','Equilibrio y terreno irregular',0],
flex:['Flexiones','Si molestan las muñecas, apóyate en mancuernas o en los puños.','Muros y arrastre',0],
press:['Press de hombro con mancuernas','Abdomen firme, sin arquear la espalda.','Pasar paredes y cargar',1],
inv:['Remo invertido','Cuerpo recto, pecho a la barra.','Mallas y mecate',0],
saco:['Carga de saco','Abrázalo al pecho o llévalo al hombro. Cambia de lado a mitad.','Carga de sacos y troncos',1],
hom:['Saco del suelo al hombro','Levanta con las piernas. Alterna el hombro.','Atlas y troncos',1],
arr:['Arrastre de trineo','Caminando hacia atrás o con cuerda. Sin trineo: arrastra un disco sobre una toalla.','Halón de troncos',1],
vol:['Volteo de caucho','Empuja con las piernas, no con la espalda. Sin caucho: peso muerto ligero y empuje al frente.','Volteo de caucho',0],
oso:['Gateo de oso','Rodillas a un palmo del suelo, espalda plana.','Alambre de púas y malla',0],
equi:['Equilibrio en un pie','Descalzo. Cuando sea fácil, cierra los ojos. Por pie.','Equilibrio y rodillos',0],
burp:['Burpee con salto al frente','A ritmo que puedas sostener.','Levantarte y seguir, cansado',0],
jal:['Jalón al pecho','Lleva la barra a la parte alta del pecho, sin echarte hacia atrás.','Ganar espalda para tus dominadas',1],
curl:['Curl de bíceps','Codos pegados al cuerpo, baja lento. Con mancuernas suele molestar menos en las muñecas.','Trepar y cerrar las dominadas',1],
mart:['Curl martillo','Palmas mirándose, sin balancear el cuerpo.','Bíceps y antebrazo para el agarre',1],
pren:['Prensa de piernas','Baja hasta donde la espalda baja no se despegue del respaldo.','Subidas empinadas',1],
fem:['Curl femoral en máquina','Sube con fuerza y baja en 2 segundos.','Bajadas y sprints sin lesiones',1],
banca:['Press de banca con barra','Muñecas rectas, pies firmes, la barra baja al pecho. Usa los topes de seguridad o pide que alguien te cuide.','Empujarte sobre muros',1],
incl:['Press inclinado con mancuernas','Banco a unos 30 grados, codos sin abrirse del todo.','Empujarte sobre muros',1],
tri:['Tríceps en polea','Codos quietos, estira del todo.','Terminar el empuje en paredes',1],
mun:['Curl de muñeca','Sentado, antebrazo sobre el muslo y palma hacia arriba. Sube y baja solo la mano, lento y con poco peso. Si te molesta la muñeca, sáltalo.','Antebrazos y agarre',1],
mui:['Curl de muñeca inverso','Igual, con la palma hacia abajo y menos peso. Si te molesta la muñeca, sáltalo.','Antebrazos equilibrados y muñecas firmes',1],
trote:['Trote','Suave, para llegar al siguiente ejercicio con aire.','Correr entre obstáculos',0]
};
const FASES=[
{n:'Base',de:1,a:12,t:'Volver al gimnasio sin lesionarte y trotar cada semana un poco más.'},
{n:'Fuerza y cuestas',de:13,a:24,t:'Más peso, más dominadas y primeras cuestas. Pasas de los 7 km.'},
{n:'Montaña',de:25,a:36,t:'Tirada larga por tierra o en inclinación. Llegas a los 10 km y los superas.'},
{n:'Obstáculos',de:37,a:46,t:'Correr y cargar en la misma sesión, con cuatro simulacros de carrera.'},
{n:'Afinar',de:47,a:48,t:'Entrenas menos para llegar descansado a la salida.'}];
const TEST=[1,12,24,36,44];
const suave=w=>w<=46&&w%4===0;
// Tirada larga: ninguna supera en más de 10 % la mayor de los 30 días previos.
const LARGA=[0];{let pico=0;for(let w=1;w<=36;w++){
 if(suave(w))LARGA[w]=Math.round(pico*7)/10;
 else{pico=w===1?2.5:Math.min(13,Math.floor(pico*10.8+1e-6)/10);LARGA[w]=pico}}
 Object.assign(LARGA,{37:12,38:6,39:13,40:8,41:8,42:13,43:10,44:8,45:10,46:10})}
const SIM={38:1,41:2,43:3,45:4};
const DOM=['5×2','6×2','5×3','6×3','5×4','6×4','5×5','6×5','5×6','5×6','5×6','4×5'];
const COL=['3×15 s','3×20 s','3×25 s','3×30 s','3×35 s','3×40 s','4×40 s','3×50 s','3×55 s','3×60 s','3×60 s','2×60 s'];
const GYM={
A:[['dom*','neg:2×3','remo:3×10','jal:3×10','colg*','granj:3×30 m','curl:3×12','plan:3×30 s'],
   ['dom*','remo:4×8','jal:3×10','colg*','toalla:3×15 s','granj:4×40 m','curl:3×10','rod:3×8'],
   ['dom*','mecate:4×1 subida','remo:3×8','jal:3×8','colg*','granj:4×50 m','mart:3×10','rod:3×12'],
   ['dom*','mecate:5×1 subida','pasa:4×1 pasada','jal:2×8','colg*','granj:3×60 m','mart:2×10','rod:3×12']],
B:[['sent:3×8','rdl:3×8','zan:3×10','pren:3×12','fem:3×12','gem:3×12','lat:3×25 s'],
   ['sent:4×6','pm:3×5','caj:3×10','pren:3×10','fem:3×12','gem:4×12','lat:3×35 s','equi:2×40 s'],
   ['sent:4×5','rdl:3×8','zsaco:3×12','baj:3×10','fem:3×10','gem:4×15'],
   ['sent:3×5','caj:3×12','salto:4×5','baj:3×10','fem:2×10','gem:3×15']],
C:[['banca:3×8','flex:3×8','press:3×10','tri:3×12','inv:3×8','saco:3×40 m','oso:3×10 m','equi:2×40 s'],
   ['banca:4×6','incl:3×10','flex:2×12','press:3×8','tri:3×12','hom:4×6','arr:4×20 m','oso:3×15 m'],
   ['banca:4×6','flex:3×12','press:3×8','tri:3×12','vol:4×6','hom:4×8','arr:4×30 m','oso:3×20 m'],
   ['banca:3×5','tri:2×12','trote:400 m','saco:60 m','flex:12','colg:30 s','arr:30 m','oso:20 m','burp:8']]};
const MUSC=['jal','curl','pren','fem','banca','incl','tri'];
const TIT={A:'Gimnasio A: espalda, bíceps y agarre',B:'Gimnasio B: piernas',C:'Gimnasio C: pecho, tríceps y carga'};
const BAJA=d=>d.replace(/^(\d+)×/,(m,s)=>Math.max(2,s-1)+'×');
function gym(L,w){
 const p=w<=12?0:w<=24?1:w<=36?2:3,b=Math.min(11,Math.floor((w-1)/4)),s=suave(w),circ=L==='C'&&p===3;
 let items=GYM[L][p].map(x=>{const star=x.endsWith('*'),[id,d]=star?[x.slice(0,-1)]:x.split(':');
  let dose=star?(id==='dom'?DOM:COL)[b]:d;return{id,dose:s||w<=2&&MUSC.includes(id)?BAJA(dose):dose}});

 // antebrazos directos: miércoles al final, desde febrero, nunca al fallo y sin ellos en semana suave (tuvo tendinitis de muñeca)
 const ante=L==='B'&&!s&&w>=5&&w<=44;if(ante)items.push({id:'mun',dose:'2×15'},{id:'mui',dose:'2×15'});
 const test=L==='A'&&TEST.includes(w);
 if(test)items=[{id:'dom',dose:'1 serie, todas las que puedas'},{id:'colg',dose:'1 vez, todo lo que aguantes'},...items.filter(i=>!['dom','neg','colg','mecate','toalla','pasa'].includes(i.id))];
 // última serie al fallo: solo aislamiento, desde febrero (semana 5), nunca en semana suave ni en las dos previas a afinar
 if(!s&&w>=5&&w<=44)for(const i of items)if(['curl','mart','tri'].includes(i.id)||i.id==='fem'&&w<=36)i.fallo=true;
 const alF=items.filter(i=>i.fallo).map(i=>EX[i.id][0].toLowerCase());
 const rondas=s?2:w<41?3:4;
 return{tipo:'gym',titulo:TIT[L]+(ante?' y antebrazos':''),min:(s?50:test?55:p===3||p===0?65:75)+(ante?5:0),test,items,
  meta:circ?`Primero el press de banca y el tríceps, con su descanso. Luego un circuito con lo demás: ${rondas} rondas seguidas, 2 min de descanso entre rondas.`:
   test?'Hoy mides dominadas y agarre. Calienta bien, haz las dos pruebas y luego el resto con calma.':
   s?'Semana suave: misma técnica, una serie menos y nada al fallo.':
   w<=2?'Vuelves de una pausa: usa cerca de la mitad del peso que movías en diciembre.':
   'Elige un peso con el que termines cada serie pudiendo hacer 2 más. Descansa de 90 s a 2 min.',
  fallo:s||w<5||circ&&!alF.length?'':alF.length?`Al fallo hoy: solo la última serie de ${alF.join(' y ')}.`:'',
  calienta:'Calienta 8 min: bicicleta o remo suave, círculos de muñecas y hombros, y una serie ligera del primer ejercicio.',
  corta:circ?'2 rondas del circuito.':L==='C'?p?'Press de banca, saco al hombro y arrastre.':'Press de banca, carga de saco y gateo.':'Los 3 primeros ejercicios.'}}
const km=n=>String(n).replace('.',',')+' km';
const metodo=w=>w<=4?'Trota 2 min y camina 1 min, hasta completar la distancia.':w<=8?'Trota 4 min y camina 1 min.':w<=12?'Trota 8 min y camina 1 min si lo necesitas.':'Trote continuo. Debes poder hablar en frases completas.';
const descanso=(meta,extra)=>({tipo:'rest',titulo:'Descanso',min:0,items:[],meta:meta||'Descansar también cuenta. Camina un rato y duerme bien.',...extra});
function carrera(titulo,k,meta,o){return{tipo:'run',titulo,km:k,min:Math.round(k*(k>7?10:8)/5)*5+5,items:[],meta,calienta:'Empieza con 5 min caminando rápido.',corta:'20 min de trote suave.',...o}}
function sesion(w,dow){ // dow 0 = lunes
 const L=LARGA[w],s=suave(w);
 if(dow===0)return gym('A',w); if(dow===2)return gym('B',w); if(dow===4)return gym('C',w);
 if(dow===6)return descanso(w>=25&&!s?'Descanso completo. Revisa los pies y prepara la semana.':'');
 if(dow===1){
  if(TEST.includes(w))return carrera('Prueba de 2 km',2,w===1?'Trota 2 km a un ritmo cómodo y anota el tiempo. Camina si hace falta: es solo tu punto de partida.':'Calienta 10 min trotando suave. Luego 2 km a ritmo fuerte pero parejo, y anota el tiempo.',{test:true,min:w===1?25:35,corta:'Solo la prueba de 2 km.'});
  const k=Math.min(6,Math.max(2,Math.round(L*(w<=12?.8:.65)*10)/10));
  return carrera('Carrera suave',k,metodo(w))}
 if(dow===3){
  if(w<=12)return descanso('Descanso activo: camina 20 a 30 min o estira. Si estás cargado de estudio, descansa del todo.');
  if(s)return{tipo:'run',titulo:'Natación suave',min:30,items:[],meta:'Nada 20 a 30 min sin prisa. En el reto hubo piscina y cruce de río. Sin piscina: descansa.',corta:'Descansa.'};
  if(w<=24){const n=w<=16?6:w<=20?8:10;return{tipo:'run',titulo:'Cuestas cortas',min:35,items:[],meta:`${n} subidas de 30 s a ritmo fuerte. Baja caminando entre una y otra.`,calienta:'Trota suave 10 min antes y 5 min después.',corta:'4 subidas.',nota:'En caminadora: inclinación de 6 a 8 %.'}}
  if(w<=36){const c=w%2,n=w<=28?4:w<=32?5:6;return c?{tipo:'run',titulo:'Cuestas largas',min:50,items:[],meta:`${n} subidas de 3 min a paso firme. Si es muy empinado, camina con las manos en los muslos: en la carrera harás lo mismo.`,calienta:'Trota suave 10 min antes y 5 min después.',corta:'3 subidas.',nota:'En caminadora: inclinación de 10 a 12 %, caminando rápido.'}
   :{tipo:'run',titulo:'Ritmo sostenido',min:45,items:[],meta:`${n-1} tramos de 5 min a ritmo en el que solo puedas decir frases cortas, con 2 min suaves en medio.`,calienta:'Trota suave 10 min antes y 5 min después.',corta:'2 tramos.'}}
  const n=w<=39?4:5;return{tipo:'run',titulo:'Carrera con fuerza',min:55,items:[],meta:`${n} vueltas de 800 m. Al terminar cada una: 10 burpees, 15 sentadillas con salto y 20 s de plancha.`,calienta:'Trota suave 10 min antes.',corta:'2 vueltas.'}}
 // sábado
 if(SIM[w])return carrera(`Simulacro ${SIM[w]} de 4`,L,'Corre 1 km y haz una estación. Alterna: 10 burpees, 60 m cargando saco, 20 m de gateo, 30 s colgado, 5 dominadas repartidas y 20 zancadas.',{sim:true,min:[0,75,100,120,130][SIM[w]],nota:w===45?'Ensayo general: usa los zapatos, la ropa y la comida que usarás en el reto. Mójate los zapatos antes de salir.':'Hazlo por tierra y con cuestas si puedes.',corta:'La mitad de la distancia, con 3 estaciones.'});
 return carrera('Tirada larga',L,w<=12?metodo(w):w<=24?'Ritmo de conversación de principio a fin.':'Por tierra y con subidas si puedes. Camina las cuestas fuertes y trota lo demás.',
  {min:Math.round(L*(w<=24?8:10)/5)*5+5,nota:w>=25?'Lleva agua. Si pasa de 75 min, lleva también algo de comer.':'',corta:'La mitad de la distancia.'})}
function afinar(dow){return[
 ()=>{const g=gym('A',44);return{...g,test:false,titulo:'Gimnasio A: ligero',min:35,items:[{id:'dom',dose:'3×4'},{id:'colg',dose:'2×30 s'},{id:'remo',dose:'2×8'},{id:'granj',dose:'2×40 m'}],meta:'Mitad del trabajo habitual. Sal con ganas de más.'}},
 ()=>carrera('Carrera suave',5,metodo(47)),
 ()=>({...gym('B',47),titulo:'Gimnasio B: ligero',min:35,items:[{id:'sent',dose:'2×5'},{id:'caj',dose:'2×8'},{id:'gem',dose:'2×12'},{id:'lat',dose:'2×30 s'}],meta:'Última sesión de piernas. Nada de llegar al límite.'}),
 ()=>carrera('Ritmo corto',4,'3 km suaves con 6 aceleraciones de 20 s y 1 km final muy suave.'),
 ()=>({...gym('C',36),test:false,titulo:'Gimnasio C: ligero',min:30,items:[{id:'banca',dose:'2×5'},{id:'saco',dose:'3×40 m'},{id:'oso',dose:'2×15 m'},{id:'flex',dose:'2×10'},{id:'equi',dose:'2×40 s'}],meta:'Movimientos sueltos y con poco peso.',corta:'Press de banca, carga de saco y gateo.'}),
 ()=>carrera('Tirada corta',6,'Suave, por tierra si puedes.'),
 ()=>descanso()][dow]()}
function final(f){return[
 {tipo:'race',titulo:'Reto La Calceta',min:240,km:10,items:[],meta:'Sal más lento de lo que te pida el cuerpo. Camina las subidas, trota el resto y respira antes de cada obstáculo.',nota:'Calculo entre 2 h 30 min y 4 h para una primera vez.'},
 {tipo:'run',titulo:'Caminata y equipo',min:15,items:[],meta:'Camina 15 min. Deja listos zapatos, ropa, agua y comida. Acuéstate temprano.'},
 descanso('Descanso completo. Come normal y toma agua.'),
 carrera('Activación',2,'2 km suaves con 4 aceleraciones de 15 s.'),
 {tipo:'gym',titulo:'Toque de barra',min:15,items:[{id:'dom',dose:'3×3'},{id:'colg',dose:'2×20 s'},{id:'equi',dose:'2×40 s'}],meta:'Sirve cualquier barra, no necesitas gimnasio.'},
 carrera('Trote suave',3,'Muy cómodo.'),
 {tipo:'gym',titulo:'Cuerpo completo ligero',min:20,items:[{id:'flex',dose:'2×10'},{id:'lat',dose:'2×30 s'},{id:'equi',dose:'2×40 s'}],meta:'Solo con tu peso. No necesitas gimnasio.'}][f]}
const D=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const dif=(a,b)=>Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);
function crear(ini,car){const a=D(ini),r=dif(a,D(car)),out=[];
 for(let i=0;i<=r;i++){const f=new Date(a.getFullYear(),a.getMonth(),a.getDate()+i),dow=(f.getDay()+6)%7,sem=Math.floor(i/7)+1,q=r-i;
  const w=sem<=46?sem:43+(sem-47)%4;
  const x=q<7?final(q):q<14?afinar(dow):sesion(w,dow);
  out.push({...x,n:i+1,sem,fecha:f,dow,suave:q>=14&&suave(w),fase:q<14?4:sem<=12?0:sem<=24?1:sem<=36?2:3})}
 return out}
// Guardias. gu: lista de [día con guardia, día de descanso que recibe la sesión o 0 si se pierde], en orden.
const fijo=x=>({n:x.n,sem:x.sem,fecha:x.fecha,dow:x.dow,suave:x.suave,fase:x.fase});
function cambiar(dias,gu){for(const[a,b]of gu||[]){const x=dias[a-1],y=b?dias[b-1]:null;
  if(!x||x.tipo==='rest'||x.tipo==='race'||b&&(!y||y.tipo!=='rest'||y.sem!==x.sem))continue;
  if(y)dias[b-1]={...x,...fijo(y),suave:x.suave,viene:a};
  dias[a-1]={...descanso('Hoy tu trabajo es la guardia. Come, toma agua y duerme cuando puedas.'),...fijo(x),titulo:'Descanso por guardia',guardia:b,era:x.titulo}}
 return dias}
// días de descanso de esa semana que pueden recibir la sesión de n; nunca en los 7 días antes de la carrera
function destinos(dias,n,hoy,hecho){const x=dias[n-1],l=dias.filter(y=>y.sem===x.sem&&y.n!==n&&y.tipo==='rest'&&y.guardia==null&&y.n>=hoy&&y.n<=dias.length-7&&!hecho(y.n));
 const d=l.filter(y=>y.n>n);return d.length?d:l.reverse()}
g.Plan={cambiar,destinos,EX,FASES,TEST,LARGA,crear,km,dif,INI:'2027-01-04',CAR:'2027-12-05'};
})(typeof window==='undefined'?globalThis:window);
