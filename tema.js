// Colores de toda la app según el dios. Calcula tonos claros y oscuros y corrige hasta que el texto se lea bien.
(function(g){
const H=h=>{h=h.replace('#','');if(h.length===3)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))},X=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const p=H(a),q=H(b);return X(p.map((v,i)=>v+(q[i]-v)*t))};
const lum=h=>{const[r,g,b]=H(h).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b};
const con=(a,b)=>{const p=lum(a),q=lum(b);return(Math.max(p,q)+.05)/(Math.min(p,q)+.05)};
const hasta=(c,fin,ok)=>{for(let t=0;t<=1;t+=.04){const x=mix(c,fin,t);if(ok(x))return x}return fin};
// c: [cielo, tinta, cerros, montaña, sombra, nubes]; a: color de los botones
function tonos(c,a){const[,,h1,h2,h3]=c,W='#ffffff',B='#08080a';
 const f=(()=>{const bg=mix(W,h1,.07),sel=mix(W,h1,.26),ink=hasta(mix(h3,B,.35),B,x=>con(x,sel)>=9);
  return{bg,sel,ink,soft:hasta(mix(ink,bg,.35),ink,x=>con(x,sel)>=4.6&&con(x,bg)>=4.6),line:mix(h2,bg,.7),ln:hasta(h2,B,x=>con(x,bg)>=4.6&&con(x,sel)>=3.5),red:hasta(a,B,x=>con(x,W)>=4.6),onred:W,ok:hasta(h2,B,x=>con(x,W)>=4.6)}})();
 const o=(()=>{const bg=hasta(mix(h3,B,.5),B,x=>lum(x)<=.012),sel=hasta(mix(bg,h2,.4),bg,x=>con(x,W)>=9),ink=mix(W,h1,.1);
  return{bg,sel,ink,soft:hasta(mix(ink,bg,.35),ink,x=>con(x,sel)>=4.6),line:mix(h2,bg,.5),ln:hasta(h1,W,x=>con(x,bg)>=4.6&&con(x,sel)>=3.5),red:hasta(mix(a,W,.2),W,x=>con(x,bg)>=5&&con(x,'#120608')>=5.2),onred:'#120608',ok:hasta(h2,B,x=>con(x,W)>=4.6)}})();
 return{f,o}}
function css(c,a){if(!c)return'';const{f,o}=tonos(c,a);return Object.keys(f).map(k=>`--${k}:light-dark(${f[k]},${o[k]})`).join(';')+`;--sky:${c[0]};--h1:${c[2]};--h2:${c[3]};--h3:${c[4]}`}
g.Tema={css,tonos,con,mix};
})(typeof window==='undefined'?globalThis:window);
