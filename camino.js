// Textos y cálculos de la sección Camino. Sin DOM: lo usan index.html y las pruebas.
(function(g){
// los 26 obstáculos de la edición 2023; se superan uno a uno según los días completados
const OBS=['El pozo','Malla','Paredes','Carga de sacos','Rodillos','Tobogán','Puente tibetano','Potrero','Rampeo','Volteo de caucho','Atlas','Halón de troncos','Prisionero','Malla tipo A','Romp Climb','Pesca de caucho','Monkey Step','Multigrip','Tomahawk','Equilibrio','Kung Fu Panda','Bolas criollas','Malla de caucho','Balance','Paint Ball','Pool Rafting'];
// nombre mítico de cada obstáculo, en el mismo orden
const MITO=['La entrada al Laberinto','La red de Hefesto','Los muros de Troya','El jabalí de Erimanto','Las rocas que chocan','La caída al Tártaro','Escila y Caribdis','Los establos de Augías','La cueva de Polifemo','La rueda de Ixión','El peso del cielo','El remolque del Argo','Las cadenas de Prometeo','La tela de Aracne','El muro de lava','La captura de Cerbero','El vuelo de Blackjack','Las cabezas de la Hidra','El hacha del Minotauro','El hilo de Ariadna','El león de Nemea','La manzana de la discordia','Las serpientes de Medusa','Las alas de Ícaro','Captura la bandera','El cruce del Estigia'];
const MSG={
gym:['¡Eso fue fuerza de verdad! Un día menos para La Calceta.','Sesión hecha. Cada serie de hoy te sube un muro en diciembre.','¡Bien ahí! Ese peso ya no te asusta tanto.','Atlas carga el cielo. Tú hoy cargaste lo tuyo.','Hoy te ganaste comida azul.','Cumpliste. El mecate de La Calceta empieza a temblar.','Quirón te vio desde la arena y sonrió.','¡Listo el gimnasio! Ahora come bien y descansa.','Hércules tuvo doce trabajos. Hoy tú cumpliste el tuyo.','Clarisse ya quiere la revancha contigo.','Un ladrillo más. Así se construye un cuerpo que aguanta 10 km de montaña.','¡Vas muy bien! La constancia pesa más que cualquier mancuerna.','En la fragua de Hefesto ya se oye tu nombre.','Sesión hecha. Contracorriente ya volvió sola a tu bolsillo.','Hoy sumaste. Mañana lo vas a notar, y en diciembre todavía más.'],
run:['¡Buenas piernas! Un día menos y un tramo más arriba.','Kilómetros en el bolsillo. La montaña se hace más pequeña.','Aquiles, el de los pies ligeros, tiene competencia.','Corriste como si te persiguiera una Furia.','¡Lo lograste! El que corre hoy, sube mañana.','Respira, que ya está hecho. ¡Qué buen trabajo!','Hermes volteó a ver quién venía detrás.','Paso a paso se llega a la cima. Hoy diste unos cuantos.','Cruzaste la Colina Mestiza antes que el monstruo.','¡Vas perfecto! Tu corazón también está entrenando.','Hoy no te alcanzaba ni el Minotauro.','Blackjack dice que ya no lo necesitas, jefe.','Otra carrera completada. Bejuma está un poco más cerca.','Hoy le ganaste a la flojera. Eso también entrena.'],
rest:['Descansar también es entrenar. ¡Día completado!','Hasta los dioses duermen. ¡Bien hecho!','Hoy crecen los músculos. Bien hecho.','Un poco de néctar y ambrosía, y mañana a la arena.','Pausa cumplida. Mañana vuelves con más energía.','Ulises tardó diez años en volver a casa. Tú puedes descansar un día.','Tu cuerpo te lo agradece. Un día menos.','Noche de fogata en el campamento. Hoy solo tocaba descansar.','Recuperar es parte del plan, y lo estás siguiendo.','Buen descanso. La montaña sigue ahí, y tú también.'],
test:['¡Prueba superada! Anota tu marca y compárala con la próxima.','El oráculo tomó nota de tu marca.','Hoy mediste de qué estás hecho. ¡Bien!','Quirón anotó tu marca en la Casa Grande.','Este número es tu punto de partida para ir a más.'],
sim:['¡Simulacro completado! Ya sabes a qué sabe La Calceta.','Hoy saliste vivo del laberinto. Buen simulacro.','Correr, cargar y seguir. Eso mismo harás en diciembre.','Capturaste la bandera. ¡Gran simulacro!','¡Qué nivel! Lo que hoy costó, en la carrera te va a sonar conocido.','Ensayo general superado. ¡Ya casi!'],
guardia:['¡Guardia superada! Hasta Asclepio, dios de la medicina, te aplaude.','Cuidaste a otros. Ahora descansa tú: también cuenta.','Hoy fuiste la enfermería del campamento. Mañana, ambrosía para ti.','Guardia y plan, los dos en pie. Eso es de héroes.','Ni Heracles tenía guardias. Día completado.'],
race:['¡LLEGASTE A LA CIMA! Completaste el Reto La Calceta. Todo ese año valió la pena.']};
// un dios cada 28 días: [nombre, de qué, lo que dice, icono en 24×24]
const DIOSES=[
['Hermes','Dios de los caminos','Hermes te presta sus sandalias aladas. ¡A volar!','<path d="M12 8v13M12 9C9 3 5 3 2 4c1 4 5 6 10 5M12 9c3-6 7-6 10-5-1 4-5 6-10 5M9 13c5 1 6 2 3 3.500s-2 2.500 2 3"/><circle cx="12" cy="5" r="1.500"/>'],
['Deméter','Diosa de la cosecha','Deméter bendice tu comida: de ahí sale tu fuerza.','<path d="M12 22V6M12 10c-4 0-5-2-5-5 3 0 5 2 5 5c0-3 2-5 5-5 0 3-1 5-5 5M12 15c-4 0-5-2-5-5 3 0 5 2 5 5c0-3 2-5 5-5 0 3-1 5-5 5M12 20c-4 0-5-2-5-5 3 0 5 2 5 5c0-3 2-5 5-5 0 3-1 5-5 5M12 6V2"/>'],
['Dioniso','Dios de la fiesta','Dioniso brinda por ti. También hay que celebrar.','<circle cx="7.500" cy="10" r="2.500"/><circle cx="12.500" cy="10" r="2.500"/><circle cx="17.500" cy="10" r="2.500"/><circle cx="10" cy="14.500" r="2.500"/><circle cx="15" cy="14.500" r="2.500"/><circle cx="12.500" cy="19" r="2.500"/><path d="M12.500 7V3c2-1 4-1 5 1-2 1-3 1-5 0"/>'],
['Hefesto','Dios de la fragua','Hefesto forja tus músculos al rojo vivo.','<path d="M4 4h16v7H4zM12 11v11M8 4v7"/>'],
['Artemisa','Diosa del bosque','Artemisa te guía por el bosque y las cuestas.','<path d="M8 3c11 2 13 11 13 13M8 3l13 13M3 21 18 6M18 6h-5M18 6v5M3 21v-4M3 21h4"/>'],
['Afrodita','Diosa de la belleza','Afrodita aprueba lo que ves en el espejo.','<path d="M12 20C5 15 3 12 3 8.500 3 4 9.500 3 12 8c2.500-5 9-4 9 .500C21 12 19 15 12 20Z"/>'],
['Ares','Dios de la guerra','Ares ya te reconoce como guerrero.','<path d="M20 3 9 14M20 3h-4L7 12M20 3v4l-9 9M5 12l7 7M8 16l-5 5"/>'],
['Apolo','Dios del sol','Apolo llena de luz tu subida.','<circle cx="12" cy="12" r="4.500"/><path d="M12 1.500v3M12 19.500v3M1.500 12h3M19.500 12h3M4.500 4.500l2.200 2.200M17.300 17.300l2.200 2.200M19.500 4.500l-2.200 2.200M6.700 17.300l-2.200 2.200"/>'],
['Atenea','Diosa de la estrategia','Atenea te da su sabiduría: ya sabes cómo se gana esto.','<path d="M4 3c1 2 3 2 4 2h8c1 0 3 0 4-2v10c0 5-3 8-8 8s-8-3-8-8zM12 12l-1.500 2.500h3z"/><circle cx="8.500" cy="10" r="2.300"/><circle cx="15.500" cy="10" r="2.300"/>'],
['Hera','Reina del Olimpo','Hera te abre las puertas del Olimpo.','<path d="M3 7l4.500 5L12 4l4.500 8L21 7l-2 12H5zM5 15.500h14"/>'],
['Poseidón','Dios del mar','Poseidón calma las aguas para que pases. Ya solo falta Zeus.','<path d="M12 3v19M5 5v4c0 4 3 5 7 5s7-1 7-5V5M3 7l2-3 2 3M10 5l2-3 2 3M17 7l2-3 2 3"/>'],
['Zeus','Rey de los dioses','Zeus te entrega su rayo. ¡Llegaste a la cima del Olimpo!','<path d="M14 2 5 13.500h6L9 22l10-12.500h-6.500z"/>']];
// una misión por fase: [libro, monstruo, artículo]
const MISION=[['El ladrón del rayo','Minotauro','el'],['El mar de los monstruos','Polifemo',''],['La maldición del titán','Atlas',''],['La batalla del laberinto','Campe',''],['El último héroe del Olimpo','Cronos','']];
const quien=(i,p)=>{const[,n,a]=MISION[i];return a?(p==='a'?'al ':p==='de'?'del ':'El ')+n:(p?p+' ':'')+n};
// cabañas del campamento, por número: índice en DIOSES, 99 es Hades
const CABANA=[11,9,10,1,6,8,7,4,3,5,0,2,99];
const RANGO=[[12,'Olímpico'],[8,'Semidiós'],[4,'Héroe'],[1,'Espartano'],[0,'Mortal']];
const FASE=['¡Terminaste la fase Base! Ya tienes los cimientos.','¡Terminaste Fuerza y cuestas! La mitad del camino es tuya.','¡Terminaste Montaña! Los 10 km ya no son un misterio.','¡Terminaste Obstáculos! Ahora toca afinar y llegar con energía.'];
const HITO=[[25,'¡Un cuarto del camino! Mira hacia abajo todo lo que subiste.'],[50,'¡La mitad de la montaña! Lo que falta es menos de lo que ya hiciste.'],[75,'¡75 %! La cima ya se ve desde aquí.']];
const pct=(h,N)=>Math.round(h/N*1000)/10;
const sup=(h,N)=>Math.min(26,Math.floor(h*26/N+1e-9)),falta=(k,N)=>Math.ceil(k*N/26-1e-9),nd=(h,N)=>Math.min(12,Math.floor(h*12/N+1e-9)),fd=(k,N)=>Math.ceil(k*N/12-1e-9),rango=n=>RANGO.find(r=>n>=r[0])[1]; // días para superar el obstáculo k (1 a 26)
// hechos: conjunto de números de día ya completados, con el de hoy incluido
function mensaje(x,dias,hechos){const N=dias.length,h=hechos.size,a=pct(h-1,N),b=pct(h,N);
 const tipo=x.guardia!=null?'guardia':x.tipo==='race'?'race':x.sim?'sim':x.test?'test':x.tipo,L=MSG[tipo];
 const igual=dias.filter(y=>hechos.has(y.n)&&(y.guardia!=null?'guardia':y.tipo==='race'?'race':y.sim?'sim':y.test?'test':y.tipo)===tipo).length;
 let r=0;for(let n=x.n;hechos.has(n);n--)r++;
 const o=sup(h,N)>sup(h-1,N)?MITO[sup(h,N)-1]:'',hito=HITO.find(z=>a<z[0]&&b>=z[0]);
 const ult=x.fase<4&&dias.filter(y=>y.fase===x.fase).every(y=>hechos.has(y.n));
 const D=nd(h,N)>nd(h-1,N)?nd(h,N)-1:-1,esp=x.tipo==='race'?L[0]:h===1?'¡Primer día completado! Los dioses ya te vieron empezar a subir.':ult?FASE[x.fase]:hito?hito[1]:'';
 const t=esp||(D>=0?DIOSES[D][2]:L[(igual-1)%L.length]);
 return{t,de:a,a:b,racha:r,obs:o,dios:D,jefe:[x.fase,dias.filter(y=>y.fase===x.fase&&!hechos.has(y.n)).length],dt:D>=0&&esp?DIOSES[D][2]:'',rango:D>=0&&rango(D+1)!==rango(D)?rango(D+1):''}}
// entrenamientos seguidos sin completar antes de hoy; con 4 o más, el marcador baja con Hades
function faltas(dias,hechos,hoy){let r=0;if(hechos.has(hoy))return 0;for(let n=Math.min(hoy-1,dias.length);n>0&&!hechos.has(n);n--)if(dias[n-1].tipo!=='rest')r++;return r}
const HADES=['Hades','Rey del inframundo','<path d="M12 22V9M6 3v4c0 4 3 5 6 5s6-1 6-5V3M4 5l2-3 2 3M16 5l2-3 2 3M9 17h6"/>'];
g.Camino={MITO,MISION,quien,CABANA,faltas,HADES,OBS,DIOSES,nd,fd,rango,pct,sup,falta,mensaje};
})(typeof window==='undefined'?globalThis:window);
