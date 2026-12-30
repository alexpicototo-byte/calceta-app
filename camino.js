// Textos y cálculos de la sección Camino. Sin DOM: lo usan index.html y las pruebas.
(function(g){
// los 26 obstáculos de la edición 2023; se superan uno a uno según los días completados
const OBS=['El pozo','Malla','Paredes','Carga de sacos','Rodillos','Tobogán','Puente tibetano','Potrero','Rampeo','Volteo de caucho','Atlas','Halón de troncos','Prisionero','Malla tipo A','Romp Climb','Pesca de caucho','Monkey Step','Multigrip','Tomahawk','Equilibrio','Kung Fu Panda','Bolas criollas','Malla de caucho','Balance','Paint Ball','Pool Rafting'];
const MSG={
gym:['¡Eso fue fuerza de verdad! Un día menos para La Calceta.','Sesión hecha. Cada serie de hoy te sube un muro en diciembre.','¡Bien ahí! Ese peso ya no te asusta tanto.','Cumpliste. El mecate de La Calceta empieza a temblar.','¡Listo el gimnasio! Ahora come bien y descansa.','Un ladrillo más. Así se construye un cuerpo que aguanta 10 km de montaña.','¡Vas muy bien! La constancia pesa más que cualquier mancuerna.','Hoy sumaste. Mañana lo vas a notar, y en diciembre todavía más.'],
run:['¡Buenas piernas! Un día menos y un tramo más arriba.','Kilómetros en el bolsillo. La montaña se hace más pequeña.','¡Lo lograste! El que corre hoy, sube mañana.','Respira, que ya está hecho. ¡Qué buen trabajo!','Paso a paso se llega a la cima. Hoy diste unos cuantos.','¡Vas perfecto! Tu corazón también está entrenando.','Otra carrera completada. Bejuma está un poco más cerca.','Hoy le ganaste a la flojera. Eso también entrena.'],
rest:['Descansar también es entrenar. ¡Día completado!','Hoy crecen los músculos. Bien hecho.','Pausa cumplida. Mañana vuelves con más energía.','Tu cuerpo te lo agradece. Un día menos.','Recuperar es parte del plan, y lo estás siguiendo.','Buen descanso. La montaña sigue ahí, y tú también.'],
test:['¡Prueba superada! Anota tu marca y compárala con la próxima.','Hoy mediste de qué estás hecho. ¡Bien!','Este número es tu punto de partida para ir a más.'],
sim:['¡Simulacro completado! Ya sabes a qué sabe La Calceta.','Correr, cargar y seguir. Eso mismo harás en diciembre.','¡Qué nivel! Lo que hoy costó, en la carrera te va a sonar conocido.','Ensayo general superado. ¡Ya casi!'],
race:['¡LLEGASTE A LA CIMA! Completaste el Reto La Calceta. Todo ese año valió la pena.']};
const FASE=['¡Terminaste la fase Base! Ya tienes los cimientos.','¡Terminaste Fuerza y cuestas! La mitad del camino es tuya.','¡Terminaste Montaña! Los 10 km ya no son un misterio.','¡Terminaste Obstáculos! Ahora toca afinar y llegar con energía.'];
const HITO=[[25,'¡Un cuarto del camino! Mira hacia abajo todo lo que subiste.'],[50,'¡La mitad de la montaña! Lo que falta es menos de lo que ya hiciste.'],[75,'¡75 %! La cima ya se ve desde aquí.']];
const pct=(h,N)=>Math.round(h/N*1000)/10;
const sup=(h,N)=>Math.min(26,Math.floor(h*26/N+1e-9)),falta=(k,N)=>Math.ceil(k*N/26-1e-9); // días para superar el obstáculo k (1 a 26)
// hechos: conjunto de números de día ya completados, con el de hoy incluido
function mensaje(x,dias,hechos){const N=dias.length,h=hechos.size,a=pct(h-1,N),b=pct(h,N);
 const tipo=x.tipo==='race'?'race':x.sim?'sim':x.test?'test':x.tipo,L=MSG[tipo];
 const igual=dias.filter(y=>hechos.has(y.n)&&(y.tipo==='race'?'race':y.sim?'sim':y.test?'test':y.tipo)===tipo).length;
 let r=0;for(let n=x.n;hechos.has(n);n--)r++;
 const o=sup(h,N)>sup(h-1,N)?OBS[sup(h,N)-1]:'',hito=HITO.find(z=>a<z[0]&&b>=z[0]);
 const ult=x.fase<4&&dias.filter(y=>y.fase===x.fase).every(y=>hechos.has(y.n));
 const t=x.tipo==='race'?L[0]:h===1?'¡Primer día completado! Así empieza el camino a La Calceta.':ult?FASE[x.fase]:hito?hito[1]:L[(igual-1)%L.length];
 return{t,de:a,a:b,racha:r,obs:o}}
g.Camino={OBS,pct,sup,falta,mensaje};
})(typeof window==='undefined'?globalThis:window);
