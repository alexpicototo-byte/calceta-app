// Figuras de los dioses, dibujadas por piezas. Lienzo 240×280, cuerpo centrado en x=120.
(function(g){
const R=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,P=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`,C=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
// brazos: hombro, codo y mano
const IZQ={alto:['M91 124Q58 150 58 108',58,106],bajo:['M91 124Q66 150 72 184',72,186]},DER={alto:['M149 124Q186 146 184 98',184,96],bajo:['M149 124Q174 150 168 184',168,186],pecho:['M149 124Q182 158 150 164',148,164],lado:['M149 124Q172 152 184 150',186,150]};
const brazo=(a,s,m)=>L(a[0],s,14)+C(a[1],a[2],8.5,s)+(m?L(a[0].replace(/Q.*/,'')+(a[1]<120?'l-12 13':'l12 13'),m,19):'');
function cuerpo(o){const{piel,ropa,ropa2,borde,fem,corto,torso}=o,a=fem?0:5;let s='';
 if(corto){s+=L('M108 196V252M132 196V252',piel,14)+P('M99 250h17v12H94q0-8 5-12zM125 250h16q5 4 5 12h-21z',o.bota||borde)+L('M101 236h14M125 236h14',o.bota||borde,4);
  s+=P(`M${94-a} 116Q120 104 ${146+a} 116L142 160 156 214Q120 226 84 214L98 160Z`,ropa)+L('M108 172l-7 42M120 172v46M132 172l7 42',ropa2,3)}
 else{s+=P(`M${94-a} 116Q120 104 ${146+a} 116L141 160Q158 206 168 264H72Q82 206 99 160Z`,ropa)+L('M104 176q-8 44-12 86M120 176v86M136 176q8 44 12 86',ropa2,3.5)}
 if(torso==='desnudo')s+=P('M88 117Q120 103 152 117L144 164Q120 172 96 164Z',piel)+L('M100 134q10 8 19 1M121 135q9 7 19-1M120 138v22M110 149h20',o.sombra,2.2)+P('M94 160Q120 172 146 160L149 176Q120 186 91 176Z',ropa2);
 if(torso==='coraza')s+=P('M88 116Q120 104 152 116L146 168Q120 176 94 168Z',o.metal)+L('M99 132q11 9 20 1M121 133q9 8 20-1M120 138v26M109 150h22',o.metal2,2.4)+P(R(6,i=>`M${92+i*9.500} 168h8.500v24h-8.500z`),o.metal2)+P('M92 164h56v7H92z',borde);
 if(torso!=='coraza')s+=torso==='desnudo'?'':P('M98 157h44v8H98z',borde);
 if(o.manto)s+=P(torso==='desnudo'?'M88 117q14-9 22-9Q128 150 150 166l2 34Q104 172 88 117Z':'M90 118q12-9 22-10Q126 144 146 160l6 40Q106 170 90 118Z',o.manto)+L('M98 116Q114 154 148 176',o.manto2,2.5);
 return s}
const cabeza=o=>P('M111 92h18v20q-9 7-18 0z',o.sombra)+`<ellipse cx="120" cy="78" rx="17" ry="21" fill="${o.piel}"/>`+L('M112 77h4.500M123.500 77h4.500',o.ojos||o.sombra,3)+L('M120 79v7',o.sombra,2)+(o.barba?'':L('M116 91q4 2.500 8 0',o.sombra,2));
const barba=(c,l=0)=>P(`M103 80q3 10 8 8 9-4 18 0 5 2 8-8 3 22-6 ${30+l}-5 7-11 ${10+l/2}-6-${3+l/2}-11-${10+l/2}-9-${8} -6-${30+l}z`,c)+L('M115 93q5 2 10 0','#0003',2);
const corona=(c,h=16,y=62)=>P(`M100 ${y}l-3-${h} 11 ${h*.55} 12-${h*1.1} 12 ${h*1.1} 11-${h*.55}-3 ${h}Q120 ${y-5} 100 ${y}z`,c);
const laurel=c=>R(6,i=>`<ellipse cx="${101-Math.sin(i*.35)*2+i*2.500}" cy="${74-i*4.200}" rx="6" ry="2.600" transform="rotate(${-70+i*13} ${101+i*2.500} ${74-i*4.200})" fill="${c}"/><ellipse cx="${139-i*2.500}" cy="${74-i*4.200}" rx="6" ry="2.600" transform="rotate(${70-i*13} ${139-i*2.500} ${74-i*4.200})" fill="${c}"/>`);
const llamas=(x,y,s,a,b)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M0 0c-14 0-15-14-7-22 1 5 4 5 4 1 0-8 2-13 8-18-1 8 8 13 8 24 0 9-5 15-13 15z',a)}${P('M0 0c-7 0-8-7-3-12 1 3 3 2 4-3 5 4 6 15-1 15z',b)}</g>`;
const ala=(x,y,s,c,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})">${P('M0 0C4-14 18-20 34-18 28-13 28-11 30-9 24-6 22-4 24-2 14 2 6 4 0 0z',c)}</g>`;
const uva=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[[-5,0],[5,0],[0,1],[-3,7],[3,7],[0,13]].map(p=>C(p[0],p[1],4,'#7b3fa0')).join('')}${P('M0-3c-6-6-11-2-11 1 5 3 9 2 11-1zm0 0c6-6 11-2 11 1-5 3-9 2-11-1z','#6f9a4a')}</g>`;
const trigo=(x,y,r,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${L('M0 0V-44','#b9821c',2.5)}${R(4,i=>P(`M0 ${-20-i*7}c-9-1-9-8-8-10 6 1 8 5 8 10c0-5 2-9 8-10 1 2 1 9-8 10z`,'#ffd257'))}${P('M0-44c-4-5-2-10 0-13 2 3 4 8 0 13z','#ffd257')}</g>`;
const yelmo=(m,m2,cr,abierto)=>P('M88 62Q92 26 130 22 162 24 158 74 152 48 126 42 104 42 96 58z',cr)+L('M96 50Q108 32 130 32 148 36 152 56','#0002',3)+(abierto?P('M99 74Q97 48 120 46 143 48 141 74L136 66Q120 58 104 66Z',m)+L('M104 66Q120 58 136 66',m2,3):P('M99 98V74Q99 48 120 48T141 74V98L127 104V84H134V76H124.500V94H115.500V76H106V84H113V104Z',m)+L('M99 74Q99 48 120 48T141 74',m2,2.5));
const escudo=(x,y,r,a,b,d)=>C(x,y,r,b)+C(x,y,r-4,a)+`<g transform="translate(${x} ${y})">${d}</g>`;
const PLUMA=a=>`<g transform="translate(120 120) rotate(${a})">${L('M0-20V-92','#2fae8d',2)}${P('M0-74c-14-11-14-28 0-40 14 12 14 29 0 40z','#22a184')}<ellipse cy="-93" rx="7.500" ry="10" fill="#f3c04b"/><ellipse cy="-91" rx="5" ry="7" fill="#1b57b0"/><ellipse cy="-89.500" rx="2.300" ry="3.500" fill="#0d1f4a"/></g>`;
const pelo=c=>P('M101 84Q95 52 120 51T139 84Q140 70 132 64 120 70 108 64 100 70 101 84Z',c),melena=(c,y=128)=>P(`M100 74Q98 50 120 50T140 74Q148 100 146 ${y}Q136 ${y+6} 131 ${y-6}V88H109V${y-6}Q104 ${y+6} 94 ${y}Q92 100 100 74Z`,c);
const F=[
// Hermes
{piel:'#e9b48c',sombra:'#c98a62',ropa:'#f4f1e6',ropa2:'#cfd8d2',borde:'#d9a441',bota:'#d9a441',corto:1,manto:'#3aa39a',manto2:'#1f7a73',
 d:'',c:o=>pelo('#7a4a26')+P('M94 62Q120 34 146 62 120 54 94 62Z','#d9a441')+P('M86 63Q120 50 154 63 120 70 86 63Z','#b9821c')+ala(143,56,.85,'#fff')+ala(97,56,-.85,'#fff'),
 i:'alto',r:'bajo',m:L('M58 262V44','#d9a441',4.500)+C(58,42,6,'#ffd66b')+ala(58,56,.8,'#fff')+ala(58,56,-.8,'#fff')+L('M58 66c14 6 14 14 0 20s-14 14 0 20M58 66c-14 6-14 14 0 20s14 14 0 20','#4f9a5f',3.500),f:ala(140,252,.75,'#fff',-10)+ala(100,252,-.75,'#fff',10)+P('M156 180h28l3 22h-34z','#9a6236')+L('M160 180q10-14 20 0','#9a6236',3)},
// Deméter
{piel:'#d99f72',sombra:'#b0764a',ropa:'#6f9a4a',ropa2:'#4f7a33',borde:'#ffd257',fem:1,manto:'#e0a63a',manto2:'#b9821c',
 d:trigo(172,196,-14)+trigo(182,196,0,1.1)+trigo(192,198,14)+trigo(178,200,-4,.9),h:melena('#8a5a24',146),c:()=>pelo('#8a5a24')+trigo(106,62,-34,.42)+trigo(114,58,-14,.5)+trigo(126,58,14,.5)+trigo(134,62,34,.42)+L('M101 63Q120 54 139 63','#b9821c',4),
 i:'alto',r:'lado',m:L('M58 112V96','#7a4a26',6)+L('M58 96C30 84 34 44 70 44 50 56 48 78 60 92','#d5dbdd',5),f:P('M166 168h32l-4 -14h-24z','#b9821c')+L('M172 170l-3 22M180 170v24M190 170l4 22','#b9821c',3)},
// Dioniso
{piel:'#e2a884',sombra:'#bb7a58',ropa:'#744283',ropa2:'#54206b',borde:'#ffd257',manto:'#e0a63a',manto2:'#7a4a16',
 d:'',c:()=>[[101,72],[103,60],[112,53],[122,51],[132,54],[139,62],[140,74],[100,84],[141,86]].map(p=>C(p[0],p[1],8,'#3a2030')).join('')+uva(100,66,.8)+uva(141,66,.8)+[[108,54,-30],[120,49,0],[132,54,30]].map(p=>`<path transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})" d="M0-9 5-3 10-3 6 4 0 7-6 4-10-3-5-3z" fill="#5f9a4a"/>`).join(''),
 i:'alto',r:'lado',m:L('M58 262V58','#7a5a2c',5)+P('M58 22c12 8 14 24 8 36H50c-6-12-4-28 8-36z','#a8743a')+L('M50 38l16 10M66 38L50 48M54 28l8 6','#7a4a16',2)+L('M50 60q8 6 16 0M52 70q6 8 14 2','#5f9a4a',4),
 f:[[104,126],[110,140],[120,150],[131,160],[114,128],[124,140],[138,172]].map(p=>C(p[0],p[1],2.6,'#7a4a16')).join('')+P('M174 120h26q0 20-10 23v12h7v5h-20v-5h7v-12q-10-3-10-23z','#ffd257')+P('M177 120h20v5h-20z','#8a1f4a')},
// Hefesto
{piel:'#c98a62',sombra:'#9a5f3c',ropa:'#5a3426',ropa2:'#3b1d16',borde:'#d9a441',bota:'#2a1512',corto:1,barba:1,
 d:llamas(38,262,1.6,'#ff7a2f','#ffd35a')+llamas(206,262,1.3,'#ff7a2f','#ffd35a'),c:()=>barba('#5a2414',4)+pelo('#5a2414')+L('M102 66h36','#d9a441',5),
 i:'bajo',r:'alto',m:'',f:P('M100 120h40l4 84q-24 8-48 0z','#a8643a')+L('M100 122l-6-8M140 122l6-8','#a8643a',5)+L('M108 176h24','#6b3a20',3)+L('M184 122V52','#8a5a2c',6)+P('M160 34h50v24h-50z','#9aa0a8')+P('M160 34h9v24h-9zM201 34h9v24h-9z','#6f757e')+P('M36 214h62c-2 9-12 12-20 12v10l10 14H46l10-14v-10c-12 0-18-4-20-12z','#6f757e')+P('M52 206h30v8H52z','#ff9a3d')},
// Artemisa
{piel:'#e6b893',sombra:'#c08a66',ropa:'#dfe8ec',ropa2:'#a9bcc6',borde:'#7fa9b5',bota:'#6b4a34',corto:1,fem:1,
 d:P('M136 98l22-14 12 18-22 14z','#6b4a34')+L('M150 84l10-22M157 82l12-20M163 88l14-16','#d9a066',3)+P('M157 58l7 6-9 4zM166 58l7 7-9 3zM174 68l8 5-9 5z','#fff'),h:P('M134 60q28 4 24 40-2 18-14 28 4-24-4-38-4-14-10-22z','#5a3220'),c:()=>pelo('#5a3220')+P('M108 52a13 13 0 0 0 24 0 15 15 0 0 1-24 0z','#fff','transform="translate(0 -6)"'),
 i:'alto',r:'pecho',m:L('M52 28C84 60 84 152 52 184','#a8743a',6)+L('M52 28V184','#fff',1.500),f:L('M58 106H150','#d9a066',3)+P('M52 106l-14-0 12-7v14z','#dfe8ec','transform="translate(2 0)"')},
// Afrodita
{piel:'#f0c3a4',sombra:'#cf9474',ropa:'#f58fa0',ropa2:'#d9647c',borde:'#ffd98a',fem:1,manto:'#ffd3d8',manto2:'#e58fa0',
 d:'',h:P('M100 72Q96 48 120 48T140 72Q156 96 148 122 160 142 150 168 138 160 138 136L131 92H109L102 136Q102 160 90 168 80 142 92 122 84 96 100 72Z','#e0a13c'),c:()=>pelo('#e0a13c')+[[102,60],[111,53],[121,50],[131,53],[139,60]].map((p,i)=>C(p[0],p[1],5,i%2?'#fff':'#e0315f')).join(''),
 i:'alto',r:'lado',m:L('M58 110V84','#ffd98a',5)+C(58,62,21,'#ffd98a')+C(58,62,16,'#dff3f6')+L('M50 68l14-14M58 72l8-8','#fff',3),
 f:P('M176 140c-6-10 2-20 12-16 10-6 20 4 14 16-3 8-22 8-26 0z','#e0315f')+L('M184 134a5 5 0 1 1 6 5','#ffc4cf',2)+L('M188 146V178','#4f7d55',3)+[[40,130],[206,90],[28,206],[212,210],[196,48]].map((p,i)=>P('M0 0c5-6 11-4 11 1s-7 6-11-1z','#fff',`transform="translate(${p[0]} ${p[1]}) rotate(${i*60})"`)).join('')},
// Ares
{piel:'#c98a62',sombra:'#9a5f3c',ropa:'#7a1f22',ropa2:'#551418',borde:'#ffc24a',bota:'#8a5a2c',corto:1,torso:'coraza',metal:'#c98f3a',metal2:'#8f5f20',ojos:'#ff5a3c',
 d:P('M88 116Q58 170 56 256 84 244 98 252H142Q160 244 188 256 182 170 152 116Z','#b81f24'),c:()=>yelmo('#d9a441','#8f5f20','#d92a2a')+C(110,80,2.200,'#ff5a3c')+C(130,80,2.200,'#ff5a3c'),
 i:'alto',r:'bajo',m:L('M58 262V40','#6b3a20',5)+P('M58 8l11 34-11 8-11-8z','#dfe3e6'),f:escudo(176,186,34,'#b81f24','#ffc24a',L('M-15 14 0-18 15 14','#ffc24a',6))},
// Apolo
{piel:'#eebc8e',sombra:'#c98a5c',ropa:'#fff3d4',ropa2:'#e8cf96',borde:'#ff9a3d',manto:'#ff8a3c',manto2:'#d9601c',
 d:R(16,i=>P('M-6-34h12L0-56z','#ffd34d',`transform="translate(120 76) rotate(${i*22.5})"`))+C(120,76,33,'#ffd34d'),c:()=>pelo('#d98f2a')+laurel('#5f9a4a'),
 i:'bajo',r:'lado',m:'',f:L('M176 154C152 134 172 112 162 88M200 154c24-20 4-42 14-66','#d9a441',6)+L('M160 98h56M172 154h32','#d9a441',5)+L('M180 100v52M188 100v52M196 100v52','#fff',1.800)+L('M72 186V250','#d9a441',3)+P('M66 246h12l-6 14z','#ffd34d')},
// Atenea
{piel:'#e2b08a',sombra:'#ba8058',ropa:'#e8eef0',ropa2:'#b4c4cc',borde:'#d9a441',fem:1,torso:'coraza',metal:'#8fa9b8',metal2:'#5f7a8a',
 d:'',h:melena('#4a2e20',150),c:()=>yelmo('#d9a441','#9a6a1c','#2f6f8f',1),
 i:'alto',r:'bajo',m:L('M58 262V40','#7a5a2c',4.500)+P('M58 10l9 30-9 7-9-7z','#dfe3e6'),f:escudo(176,188,34,'#2f6f8f','#d9a441',P('M-14-16c3 3 8 4 14 4s11-1 14-4v18C14 13 8 18 0 18s-14-5-14-16z','#e8eef0')+C(-6,-3,5,'#d9a441')+C(6,-3,5,'#d9a441')+C(-6,-3,2.200,'#12323a')+C(6,-3,2.200,'#12323a')+P('M-2 2h4L0 7z','#d9a441'))},
// Hera
{piel:'#e9bd98',sombra:'#c48d68',ropa:'#1b57b0',ropa2:'#123c7c',borde:'#f3c04b',fem:1,manto:'#22a184',manto2:'#147a62',
 d:R(11,i=>PLUMA(-85+i*17)),h:P('M97 70Q100 42 120 42T143 70Q158 130 154 190L140 168V92H100V168L86 190Q82 130 97 70Z','#dff0ee','opacity=".92"')+melena('#3a2218',124),c:()=>pelo('#3a2218')+corona('#f3c04b',18,64)+C(120,54,3.500,'#d92a5a'),
 i:'alto',r:'pecho',m:L('M58 262V70','#f3c04b',5)+C(58,58,10,'#22a184')+C(58,58,5,'#f3c04b'),f:''},
// Poseidón
{piel:'#d9a27a',sombra:'#a8714c',ropa:'#1f86ad',ropa2:'#0f527c',borde:'#ffd66b',barba:1,torso:'desnudo',manto:'#2fae9a',manto2:'#147a6c',
 d:'',h:melena('#24404a',118),c:()=>barba('#24404a',8)+pelo('#24404a')+corona('#ffd66b',13,62)+C(120,56,3,'#1f86ad'),
 i:'alto',r:'lado',m:L('M58 262V58','#ffd66b',5.500)+L('M34 24v18q0 18 24 18t24-18V24M58 58V14','#ffd66b',5.500)+P('M58 4l8 14H50zM34 14l7 13H27zM82 14l7 13H75z','#ffd66b'),
 f:P('M0 280V244q15-16 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V280z','#3a9fd0')+P('M0 280V258q15-12 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0V280z','#0f527c')+L('M0 244q15-16 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0','#e9fbff',3)+L('M196 150q16-10 10-28t10-26','#8fdcf0',5)+C(214,84,6,'#8fdcf0')+C(198,106,4,'#8fdcf0')+C(222,112,3,'#8fdcf0')},
// Zeus
{piel:'#dba981',sombra:'#ac7850',ropa:'#f4f1fa',ropa2:'#b9add8',borde:'#ffd34d',barba:1,torso:'desnudo',manto:'#7a5cc8',manto2:'#54389c',ojos:'#ffd34d',
 d:L('M34 60l16 24-12 6 20 34M208 150l12 22-10 6 14 28','#ffd34d',3,'opacity=".7"'),h:melena('#e6e4ee',116),c:()=>barba('#f4f3f8',14)+pelo('#f4f3f8')+laurel('#ffd34d'),
 i:'bajo',r:'alto',m:'',f:P('M196 24 166 88h18l-18 60 50-76h-20l22-48z','#ffd34d')+L('M196 24 166 88h18l-18 60','#fff6d8',2.500)+C(184,96,8.5,'#dba981')+`<g fill="#fff">${C(60,262,20,'#fff')}${C(92,268,18,'#ece8f8')}${C(124,266,20,'#fff')}${C(158,268,19,'#ece8f8')}${C(186,262,18,'#fff')}${P('M40 262h166v18H40z','#fff')}</g>`},
// Hades
{piel:'#c9bcc8',sombra:'#8a7a8c',ropa:'#3b2340',ropa2:'#5e3a66',borde:'#2fb58e',barba:1,manto:'#5e2f58',manto2:'#8a4f84',ojos:'#7fe3c6',
 d:llamas(30,264,1.7,'#2fb58e','#b8ffe0')+llamas(210,264,1.7,'#2fb58e','#b8ffe0'),h:melena('#140a16',126),c:()=>barba('#140a16',6)+pelo('#140a16')+corona('#3a3a46',22,64)+C(120,54,3.500,'#7fe3c6'),
 i:'alto',r:'lado',m:L('M58 262V60','#8a8a98',5.500)+L('M40 22v20q0 18 18 18t18-18V22','#8a8a98',5.500)+P('M40 10l7 15H33zM76 10l7 15H69z','#8a8a98'),f:llamas(188,142,1.1,'#2fb58e','#b8ffe0')}];
function dibujo(i){const o=F[i],a=IZQ[o.i],b=DER[o.r],m=o.torso?'':o.ropa;
 return`${o.d}${o.h||''}${cuerpo(o)}${o.m}${brazo(a,o.piel,m)}${brazo(b,o.piel,m)}${cabeza(o)}${o.c(o)}${o.f}`}
// i: 0 a 11 en el orden de Camino.DIOSES, 12 es Hades. sombra: solo la silueta
let nid=0;const FILTRO=n=>`<filter id="so${n}" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .05 0 0 0 0 .04 0 0 0 0 .09 0 0 0 1 0"/></filter>`;
// de pie en el paisaje, a la izquierda de la montaña
function paisaje(i,sombra){const n=++nid;return`<g transform="translate(-2 163) scale(.6)"><g class="cu"${sombra?` filter="url(#so${n})"`:''}>${sombra?FILTRO(n):''}${dibujo(i)}</g></g>${i===10?'<path d="M-10 324q10-9 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0V352H-10z" fill="#3aa9cf"/><path d="M-10 324q10-9 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" stroke="#e9fbff" stroke-width="2"/>':''}`}
function figura(i,sombra){const n=++nid;return`<svg class="fg${sombra?' so':''}" viewBox="0 0 240 280" role="img" aria-label="${sombra?'Silueta de un dios por descubrir':'Figura del dios'}"><g class="ry2" fill="currentColor">${R(18,k=>`<path transform="translate(120 130) rotate(${k*20})" d="M-9-230h18L0 0z"/>`)}</g><g class="cu"${sombra?` filter="url(#so${n})"`:''}>${sombra?`<filter id="so${n}" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 .05 0 0 0 0 .04 0 0 0 0 .09 0 0 0 1 0"/></filter>`:''}${dibujo(i)}</g>${sombra?'<text x="120" y="172" text-anchor="middle" font-size="64" font-weight="700" fill="#fff3d4" font-family="Barlow Condensed,sans-serif">?</text>':''}</svg>`}
const retrato=i=>`<svg viewBox="78 30 84 84" aria-hidden="true">${dibujo(i)}</svg>`;
g.Figuras={u:{R,L,P,C,brazo,IZQ,DER,llamas,uva,trigo,ala,escudo},paisaje,figura,retrato,n:F.length};
})(typeof window==='undefined'?globalThis:window);
