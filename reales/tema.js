// Tema de ballet: se pone encima de la app sin tocar los datos. app.js llama a TEMA después de dibujar.
{
const cara=(k,b)=>`<i class="fc">${D.cara(D.ballet[k],b)}</i>`;
const CAR=[['casca','#fbd98f'],['giselle','#c6d9ad'],['clara','#f2a9b4'],['odile','#ecc9a0'],['odette','#c6d9ad'],['tendera','#f7bfc4']];
const DATOS=['Coppélia se estrenó el 25 de mayo de 1870 en la Ópera de París, con música de Léo Delibes.','En el estreno de Coppélia, a Franz, el galán, lo bailó una mujer: Eugénie Fiocre.','La primera Swanhilda de Coppélia, Giuseppina Bozzacchi, tenía solo 16 años.','Giselle se estrenó en París el 28 de junio de 1841. La primera Giselle fue Carlotta Grisi.','Las wilis de Giselle son novias que murieron antes de su boda. A medianoche hacen bailar a los hombres hasta morir.','El Cascanueces se estrenó el 18 de diciembre de 1892 en el Mariinski, la misma noche que la ópera Iolanta.','En El Cascanueces, el Rey Ratón tiene siete cabezas.','El lago de los cisnes se estrenó el 4 de marzo de 1877 en el Bolshói de Moscú, con música de Chaikovski.','Pierina Legnani fue la primera en hacer 32 fouettés seguidos en un escenario ruso, en 1893, en Cenicienta.','Una bailarina profesional puede gastar unas puntas nuevas en una sola función.'];
let nd=Math.random()*DATOS.length|0;
const COL={'Lo que puedes gastar':'rosa','El consejo del mes':'lila','¿Sabías que…?':'crema','Por categoría':'rosa','De dónde viene tu dinero':'menta','Tu ahorro':'cielo','Lo último':'durazno','Pagos fijos':'durazno','Lista de deseos':'lila','Historial':'crema','Diseño':'rosa','Tasas':'menta','¿Cómo me conviene pagar?':'lila','Tus monedas y cuentas':'durazno','Copia de tus datos':'cielo','Cómo se calcula':'crema'};
const SEC={'v-inicio':'','v-cats':'rosa','v-pagos':'durazno','v-deseos':'lila','v-ano':'cielo','v-hist':'crema','v-mas':'crema'};
const $=i=>document.getElementById(i),html=(h,c)=>{const d=document.createElement('div');d.className=c||'';d.innerHTML=h;return d};
const dibujo=(id,donde,f)=>{if(!$(id)){const d=html(f(),'il');d.id=id;donde(d)}};
const caso=(h,s)=>h.includes('<svg')?`<div class="vs">${h}<div>${s}</div></div>`:`<div class="res con2">${h}<div>${s}</div></div>`;
function castigo(m,ver){const t=(b,p)=>`<b>${b}</b><p>${p}</p>`;
 if(!(m.a>0||m.deuda>0))return caso(cara('odette','#c6d9ad'),t('Pon tu ahorro fijo','En "Deseos", "Mis reglas". Si un mes no lo cumples, vendrá Rothbart.'));
 if(m.n>=2)return caso(D.raton(),t('Te llevan al reino del Rey Ratón',`Llevas ${m.n} meses sin cumplir y faltan ${ver(m.deuda)}. Guárdalos, además del ahorro de este mes, y vuelves al Reino de los Dulces.`));
 if(m.n===1)return caso(D.rothbart(),t('Rothbart te convirtió en cisne',`El mes pasado faltaron ${ver(m.deuda)}. El hechizo se rompe cuando los guardes, además del ahorro de este mes.`));
 return m.falta>.005?caso(cara('odette','#c6d9ad'),t('Rothbart está mirando',`Te faltan ${ver(m.falta)} para el ahorro de este mes. Todavía hay tiempo.`)):caso(cara('hada','#fbd98f'),t('¡Ovación de pie!',`Ya guardaste los ${ver(m.a)} de este mes. El Hada de Azúcar te lanza flores.`))}
const bloques=()=>document.querySelectorAll('main h2').forEach(h=>{if(h.closest('.bl,#vac,.fila'))return;const d=html('','bl '+(COL[h.textContent.trim()]??SEC[h.closest('section')?.id]??''));h.before(d);let n=h;do{const x=n.nextSibling;d.append(n);n=x}while(n&&n.nodeName!=='H2')});
window.TEMA=({J,multa,ver})=>{
 dibujo('il-esc',d=>$('uni').after(d),D.escena);dibujo('il-tie',d=>$('v-deseos').prepend(d),D.zapateria);dibujo('il-ano',d=>$('v-ano').prepend(d),D.cajita);
 const ini=$('ini'),h2=t=>[...ini.querySelectorAll('h2')].find(h=>h.textContent===t);
 if(h2('En qué lo tienes')){h2('En qué lo tienes').before(html(D.opera(),'il'));
  const c=ini.querySelector('.con');if(c){const p=html(cara(...{no:['lila','#f7bfc4'],falta:['hada','#fbd98f'],mas:['tendera','#f7bfc4'],bien:['odette','#c6d9ad']}[J.q]),'res con2');c.replaceWith(p);p.append(html(c.innerHTML))}
  h2('Por categoría').insertAdjacentHTML('beforebegin',`<h2>¿Sabías que…?</h2><div class="res con2">${cara('clara','#f2a9b4')}<p id="dato">${DATOS[nd]}</p></div><button type="button" id="otrod">Otro dato</button>`);
  h2('Lo último').insertAdjacentHTML('beforebegin','<h2>Tu ahorro</h2>'+castigo(multa,ver))}
 document.querySelectorAll('#avs .av').forEach(a=>{const tb=a.querySelector('b');if(tb)tb.textContent=tb.textContent.replace('mi crack','bella');const d=html('');d.append(...a.childNodes);a.append(html(cara('lila','#f7bfc4'),'lf'),d)});
 for(const q of['ini','cts']){let i=0;$(q).querySelectorAll('.cat[data-s]').forEach(c=>{const f=c.dataset.a?['hada','#fbd98f']:CAR[i++%CAR.length],d=html('');d.append(...c.childNodes);c.append(html(cara(...f)),d);c.classList.add('cc')})}
 $('pgs').querySelectorAll('.pg').forEach((g,i)=>{const d=html('');d.append(...g.childNodes);g.append(html(D.icoP(i%2?['#fbe6d8','#e3bfa6','#fffaf5','#e9a9b8']:undefined),'zp'),d);g.classList.add('cz')});
 bloques()};
document.addEventListener('click',e=>{if(e.target.id==='otrod'){nd=(nd+1+Math.random()*(DATOS.length-1)|0)%DATOS.length;$('dato').textContent=DATOS[nd]}});
}
