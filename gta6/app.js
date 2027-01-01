import { h, render } from './preact.js';
import { vista } from './vista.js';
import { R, T, VR, Q, C, A, LUG, CAT, CIU, SIN, AUTOS, SUMA, BAN } from './datos.js';
import { COMP } from './compendio.js';

const CLAVE = 'gta6-app';
// Nombres fijos de cada lista: si algún día cambia el orden, el avance no se mueve de sitio
const planos = (l) => l.flatMap(([, x]) => x.map((t) => t.n));
const NOMBRES = { v: R.map((r) => r[1]), t: planos(T), n: planos(T), c: planos(C), a: planos(A) };
const LIBRES = ['robado', 'sumado', 'mio', 'capas', 'visto'];
const aTexto = (s) => { const o = { app: CLAVE, version: 1 };
  for (const k in NOMBRES) o[k] = Object.fromEntries(Object.entries(s[k]).map(([i, x]) => [NOMBRES[k][i], x]));
  for (const k of LIBRES) if (s[k]) o[k] = s[k];
  return JSON.stringify(o); };
const deTexto = (t) => { const o = JSON.parse(t), s = {};
  if (!o || o.app !== CLAVE) throw Error('otra app');
  for (const k in NOMBRES) { s[k] = {}; for (const [n, x] of Object.entries(o[k] || {})) { const i = NOMBRES[k].indexOf(n); if (i >= 0 && (typeof x === 'boolean' || Number.isFinite(x))) s[k][i] = x; } }
  for (const k of LIBRES) s[k] = o[k] && typeof o[k] === 'object' ? Object.fromEntries(Object.entries(o[k]).map(([n, x]) => [n, !!x])) : k === 'capas' ? null : {};
  // Avance de antes de unir el mapa con el 100 %: lo ya marcado pasa a contar, sin sumar dos veces lo escrito a mano
  if (!o.sumado) { const n = {}; for (const i in SUMA) if (s.robado[idLug(i)]) { n[SUMA[i]] = (n[SUMA[i]] || 0) + 1; s.sumado[idLug(i)] = true; } for (const r in n) s.v[r] = Math.max(s.v[r] || 0, n[r]); }
  return s; };

class Base {
  props = {};
  mapa = { w: 390, h: 600 };
  scrolls = {};
  iniciar(raiz) {
    this.raiz = raiz;
    try { const t = localStorage.getItem(CLAVE); if (t) Object.assign(this.state, deTexto(t)); } catch (e) { console.warn('No se pudo leer el avance', e); }
    this.guardado = aTexto(this.state);
    history.replaceState({ n: 0 }, '');
    this.nivel = 0;
    addEventListener('popstate', (e) => { this.nivel = e.state?.n || 0; if (this.propio) { this.propio = false; return; }
      const s = this.state; this.setState(this.nivel === 1 && s.desde ? { ver: s.desde, tab: s.desdeTab, lug: null, punto: null, desde: null } : { ver: null, lug: null, punto: null, desde: null }); });
    addEventListener('resize', () => this.pintar());
    addEventListener('storage', (e) => { if (e.key === CLAVE && e.newValue) try { Object.assign(this.state, deTexto(e.newValue)); this.guardado = e.newValue; this.pintar(); } catch {} });
    raiz.addEventListener('scroll', (e) => { if (e.target === this.lista()) this.scrolls[this.pantalla] = e.target.scrollTop; }, true);
    this.pintar();
  }
  lista() { return this.raiz.querySelector('[style*="overflow-y"]:not(section)'); }
  setState(o) { Object.assign(this.state, typeof o === 'function' ? o(this.state) : o); this.guardar(); this.pedir(); }
  guardar() { const t = aTexto(this.state); if (t === this.guardado) return;
    try { localStorage.setItem(CLAVE, t); this.guardado = t; navigator.storage?.persist?.(); }
    catch { this.state.aviso = 'Este navegador no deja guardar. Sal del modo privado y abre la app otra vez.'; } }
  pedir() { if (!this.cuadro) this.cuadro = requestAnimationFrame(() => { this.cuadro = 0; this.pintar(); }); }
  pintar() {
    render(h('div', { style: 'height:100%' }, vista(this.renderVals())), this.raiz);
    const m = this.raiz.querySelector('[data-mapa]');
    if (m && m.clientHeight && (m.clientWidth !== this.mapa.w || m.clientHeight !== this.mapa.h)) { this.mapa = { w: m.clientWidth, h: m.clientHeight }; this.fijo = null; return this.pintar(); }
    // Niveles para el botón Atrás del teléfono: 1 = detalle o lugar abierto, 2 = lugar abierto desde una lista
    const s = this.state, abierto = s.lug != null || !!s.punto, nivel = abierto && s.desde ? 2 : s.ver != null || abierto ? 1 : 0, d = nivel - this.nivel;
    while (this.nivel < nivel) history.pushState({ n: ++this.nivel }, '');
    if (d < 0) { this.nivel = nivel; this.propio = true; history.go(d); }
    const pantalla = [s.tab, s.ver, s.clase].join('|');
    if (pantalla !== this.pantalla) { this.pantalla = pantalla; const l = this.lista(); if (l) l.scrollTop = s.ver == null || this.desde === s.ver ? this.scrolls[pantalla] || 0 : 0; }
    this.desde = s.desde;
  }
  // El dibujo ocupa el doble de la pantalla para poder arrastrarlo sin rehacerlo en cada cuadro
  lienzo(cam, w, h) {
    const f = this.fijo; let k = 1, x = 0, y = 0;
    if (f) { k = f.w / cam.w; x = (f.x - cam.x) / cam.w * w; y = (f.y - cam.y) / cam.w * w; }
    if (!f || k < .62 || k > 3 || Math.abs(x) > w * (k - .52) || Math.abs(y) > h * (k - .52)) { this.fijo = cam; k = 1; x = y = 0; }
    else if (k !== 1 || x || y) { clearTimeout(this.reposo); this.reposo = setTimeout(() => { this.fijo = null; this.pedir(); }, 160); }
    const g = this.fijo, n = (v) => Math.round(v * 100) / 100, mueve = k !== 1 || x || y;
    return { vb: [g.x - g.w, g.y - g.w * h / w, g.w * 2, g.w * 2 * h / w].map(n).join(' '),
      estiloMapa: `position:absolute;left:${-w / 2}px;top:${-h / 2}px;width:${w * 2}px;height:${h * 2}px;pointer-events:none;transform:translate(${n(x)}px,${n(y)}px) scale(${Math.round(k * 1e4) / 1e4})${mueve ? ';will-change:transform' : ''}` };
  }
  sacarCopia() {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([aTexto(this.state)], { type: 'application/json' }));
    a.download = 'leonida-100-' + new Date().toLocaleDateString('sv') + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    this.setState({ aviso: 'Copia descargada. Guárdala en tu correo o en la nube.' });
  }
  ponerCopia() {
    const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
    i.onchange = async () => { try { const s = deTexto(await i.files[0].text());
      const hay = Object.values(this.state.v).some(Boolean) || Object.values(this.state.t).some(Boolean) || Object.values(this.state.robado).some(Boolean);
      if (hay && !confirm('La copia reemplaza el avance que tienes ahora. ¿Seguir?')) return;
      this.setState({ ...s, aviso: 'Avance recuperado.' }); } catch { this.setState({ aviso: 'Ese archivo no es una copia de esta app.' }); } };
    i.click();
  }
}
const arrancar = (App) => { const app = new App(); app.iniciar(document.getElementById('app')); if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch((e) => console.warn(e)); };

const LISTAS = { 2: 'Guaridas', 3: 'Bancos', 4: 'Locales de préstamos', 5: 'Joyerías y empeños', 6: 'Tiendas y licorerías', 20: 'Relojes de lujo' };
const idLug = (i) => LUG[i] ? LUG[i][3] + ',' + LUG[i][4] + ',' + CAT[LUG[i][0]][0] : '';
// Compara nombres sin acentos, orden, ni palabras sueltas; el dictado los escribe como suenan
const FICHA = { 32: 'Vehículos por tipo', 33: 'Armas por tipo', 34: 'Animales por tipo', 10: 'Las bóvedas', 12: 'Los 7 tesoros', 13: 'Cartas por set', 14: 'Lugares por tipo', 15: 'Los 33 descubrimientos', 16: 'Lo que hay para leer', 17: 'Las 18 meditaciones', 18: 'Flamencos por zona', 19: 'Las playlists', 20: 'Tatuajes, pelo y maquillaje', 21: 'Carreras por serie', 22: 'Los 13 desafíos', 23: 'Las galerías', 24: 'Los videojuegos', 25: 'Los 7 rivales', 26: 'Los 3 locales', 27: 'Canastas por zona', 28: 'Los contrarrelojes', 29: 'Acrobacias por tipo', 30: 'Desafíos por tipo', 31: 'Los 15 mazos', eq: 'Equipo', co: 'Contactos' };
const DICTAR = [32, 33, 34, 13, 14, 15, 16, 21, 30];
// Listas del compendio que el juego no pide para el 100 %
const EXTRAS = { eq: ['Equipo', 'Son las herramientas del juego y cuándo te las dan. No cuentan aparte para el 100 %, pero varias hacen falta para los robos.'], co: ['Contactos', 'Son las personas que te dan trabajos. Marca con quién ya terminaste. No cuentan aparte para el 100 %, salvo lo que diga cada una.'] };
const SECCIONES = [['Vehículos', [32]], ['Armas', [33]], ['Animales', [34]], ['Equipo', ['eq']], ['Colecciones', [18, 13, 14, 16, 15, 12, 20, 19]], ['Actividades', [21, 22, 28, 29, 27, 23, 17, 25, 26, 24, 31]], ['Contactos', ['co']], ['Bandas', [2]], ['Robos', [3, 4, 5, 6, 10]], ['Desafíos', [30]]];
// Qué hay que hacer, en una línea
const HAZ = { 32: 'Escanea 200 modelos de 277', 33: 'Consigue 50 armas de 66', 34: 'Mira 100 animales con los prismáticos', 18: 'Destruye 100 de 125', 13: 'Completa 15 sets de 18', 14: 'Escanea 100 lugares de 108 con el teléfono', 16: 'Encuentra 30 de 34', 15: 'Encuentra los 33 buceando', 12: 'Completa 5 tesoros de 7', 20: 'Encuentra 70 de 79', 19: 'Escanea los carteles de las 2',
21: 'Gana 30 carreras distintas de 40', 22: 'Saca oro en 10 desafíos de 13', 23: 'Saca los 42 oros en las galerías', 24: 'Juega los 4 al menos una vez', 25: 'Gánales a 5 rivales de 7', 26: 'Juega en 2 locales de 3', 27: 'Mete una canasta en 90 aros de 100', 28: 'Completa las 42 con el dron', 29: 'Haz 300 de 397 entre saltos, puentes y vuelos', 17: 'Medita en 15 lugares de 18', 31: 'Entrega los 15 encargos de caza, con Jason',
2: 'Haz las 39', 3: 'Roba los 22', 4: 'Roba los 7', 5: 'Roba 34 de 35', 6: 'Roba 50 de 91 tiendas', 10: 'Asalta las 8', 30: 'Cumple 70 de 80', eq: 'No cuenta aparte para el 100 %', co: 'No cuenta aparte para el 100 %' };
// Cada cosa del compendio: nombre, tipo, dónde, puntos, nota y la llave con que se guarda
const cosasDe = (k) => { const q = COMP[k]; return q ? q[1].map(([t, l, zz, zt]) => ({ t, zz: zz || [], zt: zt || '', l: l.map((m) => { const a = typeof m === 'string' ? [m] : m; return { n: a[0], t, sub: a[1] || '', propios: !!(a[2] && a[2].length), pts: a[2] && a[2].length ? a[2] : zz || [], nota: a[3] || (a[2] && a[2].length ? '' : zt || ''), id: k + '|' + (q[0] === 'sets' ? t + '|' : '') + a[0] }; }) })) : []; };
const piezas = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter((p) => p && !['del', 'el', 'la', 'los', 'las', 'de', 'y', 'tengo'].includes(p));
const dist = (a, b) => { let f = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const g = [i]; for (let j = 1; j <= b.length; j++) g[j] = Math.min(f[j] + 1, g[j - 1] + 1, f[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); f = g; } return f[b.length]; };
const parecido = (a, b) => 1 - dist(a, b) / Math.max(a.length, b.length, 1);
const hallar = (dicho, nombres) => { const p = piezas(dicho), junto = p.join(''), orden = [...p].sort().join(' '); if (!junto) return null;
const igual = nombres.find((n) => piezas(n).sort().join(' ') === orden); if (igual) return igual;
const cola = nombres.filter((n) => piezas(n).slice(1).join('') === junto); if (cola.length === 1) return cola[0];
const mejor = nombres.map((n) => { const q = piezas(n), k = q.slice(1).join(''); return [Math.max(parecido(junto, q.join('')), k.length > 3 && p.length > 1 ? parecido(p.slice(1).join(''), k) * .93 : 0), n]; }).sort((a, b) => b[0] - a[0]);
return mejor[0][0] >= .68 && mejor[0][0] - (mejor[1] ? mejor[1][0] : 0) > .04 ? mejor[0][1] : null; };
export class App extends Base {
state = { cam: null, capas: null, lug: undefined, claves: {}, sinv: {}, robado: {}, sumado: {}, visto: {}, clase: 0, mio: {}, tab: null, ver: undefined, filtro: 'todo', v: {}, t: {}, n: {}, c: {}, a: {} };
renderVals() {
const TOPE = { 17: 18, 13: 18, 21: 40, 22: 13, 29: 397, 30: 80 };
const GR = [['Misiones y encargos', '#ffb56b'], ['Exploración y actividades', '#ff8fab'], ['Compendio', '#7fd8be']];
const GC = { Platino: '#c9e4ff', Oro: '#ffd873', Plata: '#d5dcdf', Bronce: '#e8a478' };
const P0 = this.dedos = this.dedos || {};
const S = this.state, set = (o) => this.setState(o);
const mil = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const yt = (v, l, n, e) => ({ hayEs: !!e, videoEs: e ? 'https://www.youtube.com/watch?v=' + e : '#', hayVideo: !!v, video: v ? 'https://www.youtube.com/watch?v=' + v : '#', idioma: (l === 'es' ? 'en español' : 'en inglés') + (n ? ', ' + n + ' vistas' : '') });
const busca = (q) => 'https://www.youtube.com/results?search_query=' + encodeURIComponent('GTA 6 ' + q + ' español');
const faltan = (n, u) => n <= 0 ? 'Completo' : (n === 1 ? 'Falta ' : 'Te faltan ') + mil(n) + u;
const pasos = (u, val, poner) => (u === ' $' ? [-10000, -1000, 1000, 10000] : [-10, -1, 1, 10]).map((p) => ({ t: (p < 0 ? '−' : '+') + mil(Math.abs(p)), dar: () => poner(val + p) }));
const items = R.map((r, i) => {
const [g, n, meta, ej, tip, abre, u] = r, val = S.v[i] ?? ej, uni = i === 0 ? ' %' : u ? ' $' : '';
const poner = (x) => this.setState((s) => ({ v: { ...s.v, [i]: Math.max(0, Math.min(TOPE[i] || meta, x)) } }));
const ok = val >= meta;
return { i, g, n, val, poner, ok, tip, abre, uni, metaN: meta, meta: mil(meta) + uni, v: mil(val), pct: Math.min(100, Math.floor(val / meta * 100)), r: Math.min(1, val / meta),
falta: faltan(meta - val, uni), luz: ok ? '#ffd873' : '#2b4a55',
elegir: (e) => e.target.select(), escribir: (e) => poner(parseInt(e.target.value.replace(/\D/g, '') || '0', 10)), abrir: () => set({ ver: 'r' + i }) };
});
const hechas = items.filter((x) => x.ok).length;
const total = Math.floor(items.reduce((a, x) => a + x.r, 0) / 35 * 100);
const marca = (on, c) => ({ on, b: c, f: on ? c : 'none', k: on ? '#10222b' : 'none' });
let k = 0;
const todosT = [];
const trofeos = T.map(([n, l]) => ({ n, items: l.map((t) => {
const id = k++, num = t.m !== null, unido = typeof t.r === 'number' ? items[t.r] : null;
const val = !num ? 0 : t.r === 'todo' ? hechas : unido ? unido.val : (S.n[id] ?? t.ej);
const auto = false, on = num ? val >= t.m : (S.t[id] ?? auto);
const poner = t.r === 'todo' ? () => set({ tab: 'lista', ver: null }) : unido ? unido.poner : (x) => this.setState((s) => ({ n: { ...s.n, [id]: Math.max(0, Math.min(t.m, x)) } }));
const alternar = num ? () => (on && !unido && t.r !== 'todo' ? poner(0) : on ? set({ ver: 't' + id }) : poner(t.m)) : () => this.setState((s) => ({ t: { ...s.t, [id]: !on } }));
const x = { n: t.n, titulo: t.es || t.n, ingles: t.es ? t.n : '', al: [t.n, t.es || '', ...(t.al || [])], d: t.d, g: t.g, ...marca(on, GC[t.g]), id, num, val, meta: t.m, u: t.u, tip: t.tip, vid: t.v, l: t.l, es: typeof t.r === 'number' && t.l !== 'es' && VR[t.r] ? VR[t.r][3] : null, grupo: n, todo: t.r === 'todo', poner, marcar: alternar,
frac: num ? (t.u ? mil(Math.min(val, t.m) / 1000) + '/' + mil(t.m / 1000) + ' mil $' : Math.min(val, t.m) + '/' + t.m) : '', lab: (on ? 'Conseguido: ' : 'Marcar como conseguido: ') + (t.es || t.n), abrir: () => set({ ver: 't' + id }) };
todosT.push(x); return x; }) }));
const trofHechos = todosT.filter((t) => t.on).length;
// Marcar varios: una lista pegada, un nombre por línea (o separados por punto). Solo agrega, nunca quita.
const llano = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const pegados = [], sinNombre = [];
if (S.varios && S.pega) { const lineas = S.pega.split(/[\n;]+/).flatMap((l) => todosT.some((t) => t.al.some((a) => a && llano(a) === llano(l))) ? [l] : l.split(/\.+/)).map((l) => l.trim()).filter((l) => llano(l));
lineas.forEach((l) => { const x = todosT.find((t) => t.al.some((a) => a && llano(a) === llano(l))); if (!x || x.todo) sinNombre.push(l + (x ? ' (sale solo al llegar al 100 %)' : '')); else if (!pegados.includes(x)) pegados.push(x); }); }
const nuevosT = pegados.filter((t) => !t.on);
const marcarVarios = () => { if (!nuevosT.length) return; this.setState((s) => { const o = { t: { ...s.t }, n: { ...s.n }, v: { ...s.v }, varios: sinNombre.length > 0, pega: sinNombre.join('\n'), avisoT: nuevosT.length === 1 ? 'Listo, marqué 1 trofeo.' : 'Listo, marqué ' + nuevosT.length + ' trofeos.' };
nuevosT.forEach((x) => { const r = T.flatMap((g) => g[1])[x.id].r; if (!x.num) o.t[x.id] = true; else if (typeof r === 'number') o.v[r] = Math.max(x.val, x.meta); else o.n[x.id] = x.meta; }); return o; }); };
const armar = (datos, letra, color) => { let q = 0; const todas = []; const grupos = datos.map(([n, l]) => ({ n, items: l.map((t) => { const id = q++, on = !!S[letra][id];
const x = { n: t.n, d: t.d, w: t.w, vid: t.v, l: t.l, grupo: n, ...marca(on, color), lab: (on ? 'Marcada: ' : 'Marcar: ') + t.n, marcar: () => this.setState((s) => ({ [letra]: { ...s[letra], [id]: !on } })), abrir: () => set({ ver: letra + id }) };
todas.push(x); return x; }) })); return [grupos, todas]; };
const [curiosidades, todasC] = armar(C, 'c', '#7fd8be');
const [antes, todasA] = armar(A, 'a', '#ffd873');
const antesHechas = todasA.filter((t) => t.on).length;
const curVistas = todasC.filter((t) => t.on).length;
const tab = S.tab ?? this.props.inicio ?? 'inicio';
const ver = S.ver !== undefined ? S.ver : (this.props.ver ?? null);
const en = (t) => ver === null && tab === t;
const activa = (id) => tab === id || (id === 'lista' && (tab === 'copiar' || tab === 'compendio')) || (id === 'mapa' && (tab === 'garaje' || tab === 'claves'));
const boton = (on, si, no) => ({ boton: on ? si : no, bbg: on ? '#224553' : '#ffd873', bfg: on ? '#fdf3e3' : '#10222b' });
const idx = ver === null ? 0 : Number(String(ver).slice(1)), clase = ver === null ? 'r' : String(ver)[0];
const marcarLugar = (i) => this.setState((s) => { const id = idLug(i), q = SUMA[i], si = !s.robado[id], o = { robado: { ...s.robado, [id]: si } };
if (q !== undefined) { const max = TOPE[q] || items[q].metaN, era = s.v[q] ?? R[q][3], va = si ? era < max : !!s.sumado[id]; o.sumado = { ...s.sumado, [id]: si && va }; if (va) o.v = { ...s.v, [q]: Math.max(0, era + (si ? 1 : -1)) }; } return o; });
const robados = (k, s) => LUG.reduce((a, l, i) => a + (SUMA[i] === k && s.robado[idLug(i)] ? 1 : 0), 0);
// Cuántos llevas según lo marcado: cosas sueltas (y lugares del mapa), o sets completos
const contar = (k, s) => { const G = cosasDe(k); return COMP[k][0] === 'sets' ? G.filter((g) => g.l.every((m) => s.visto[m.id])).length : G.reduce((a, g) => a + g.l.filter((m) => s.visto[m.id]).length, 0) + robados(k, s); };
// Marcar lo que ya estaba contado a mano no suma dos veces: el número solo sube cuando los marcados lo superan
const marcarVisto = (k, cambios, extra) => this.setState((s) => { const o = { robado: s.robado, visto: { ...s.visto, ...cambios }, ...extra }; if (COMP[k][0] === 'libre') return o;
const max = TOPE[k] || items[k].metaN, antes = contar(k, s), hay = contar(k, o), era = s.v[k] ?? R[k][3];
return { ...o, v: { ...s.v, [k]: Math.min(max, hay > era || (antes > 0 && era === Math.min(antes, max)) ? hay : era) } }; });
const verPunto = (k, t, id) => this.setState((s) => { const g = cosasDe(k).find((q) => q.t === t), m = id && g.l.find((q) => q.id === id), pts = m ? m.pts : g.zz.length ? g.zz : g.l.flatMap((q) => q.pts); if (!pts.length) return {}; P0.arrastro = false;
const x0 = Math.min(...pts.map((p) => p[0] - (p[2] || 0))), x1 = Math.max(...pts.map((p) => p[0] + (p[2] || 0))), y0 = Math.min(...pts.map((p) => p[1] - (p[2] || 0))), y1 = Math.max(...pts.map((p) => p[1] + (p[2] || 0)));
const w = Math.max(400, (x1 - x0) * 1.6, (y1 - y0) * AW / (AH * .38)); return { ver: null, tab: 'mapa', lug: null, punto: { k, t, id: id || null }, desde: s.punto ? s.desde : ver, desdeTab: s.punto ? s.desdeTab : tab, cam: enc({ x: (x0 + x1) / 2 + w * .06, y: (y0 + y1) / 2 + AH * .22 * w / AW, w }) }; });
const compendio = (x) => { const k = x.i; if (!COMP[k]) return { hayComp: false }; const modo = COMP[k][0], G = cosasDe(k), todos = G.flatMap((g) => g.l), hechos = todos.filter((m) => S.visto[m.id]).length, van = contar(k, S), bien = Object.fromEntries(todos.map((m) => [m.n, m]));
const dichos = S.dicta === k && S.dictado ? S.dictado.split(/[\n;,]+|\.\s+|\.$|\s+y\s+(?:el|la)\s+/).map((l) => l.trim()).filter((l) => piezas(l).length) : [];
const hall = [], nada = [], elegir = [], orden = (t) => piezas(t).sort().join(' ');
dichos.forEach((l) => { if (modo !== 'sets') { const n = hallar(l, todos.map((m) => m.n)); if (!n) nada.push(l); else if (!hall.some((h) => h[0] === n)) hall.push([n, l]); return; }
// Cartas: cada color es otra carta. Si no se dijo el color, se pregunta
const justa = todos.filter((m) => orden(m.n) === orden(l)), base = (m) => m.n.replace(/ \([^)]*\)$/, ''), b = justa.length ? null : hallar(l, [...new Set(todos.map(base))]), v = justa.length ? justa : todos.filter((m) => base(m) === b);
if (!v.length) nada.push(l); else if (v.length === 1) { if (!hall.some((h) => h[0] === v[0].n)) hall.push([v[0].n, l]); } else if (!elegir.some((e) => e.n === b)) elegir.push({ n: b || l, v }); });
const ya = (n) => !!S.visto[bien[n].id], nuevos = hall.filter(([n]) => !ya(n)), mapa = todos.some((m) => m.pts.length);
return { hayComp: true, compT: FICHA[k], compN: hechos + '/' + todos.length,
compAyuda: (mapa ? 'Toca el círculo para marcar y el nombre para verlo en el mapa.' : 'Toca lo que ya tengas.') + (modo === 'sets' ? ' El número de arriba sube al completar un set.' : modo === 'libre' ? (k === 23 ? ' Esto no cambia el número de arriba: cada galería tiene varios oros.' : '') : ' Para completar esto te bastan ' + x.meta + '.') + (k === 28 ? ' El mapa tiene 41 de las 42: la otra súmala a mano.' : ''),
compDescuadre: modo !== 'libre' && todos.length >= x.metaN && van > 0 && x.val > van, compDescuadreT: 'Tienes ' + mil(x.val) + ' anotados y ' + van + (modo === 'sets' ? ' sets completos' : ' marcados') + ' en la lista. Cuando termines de marcar los tuyos, usa solo los marcados.', compIgualar: () => x.poner(van),
hayDicta: DICTAR.includes(k), dicta: S.dicta === k, dictaT: S.dicta === k ? 'Cerrar el dictado' : 'Dictar o pegar una lista', abrirDicta: () => set({ dicta: S.dicta === k ? null : k, dictado: '' }), dictado: S.dictado || '', dictar: (e) => set({ dictado: e.target.value }),
hayHall: hall.length > 0, hall: hall.map(([n, l]) => ({ n, l: piezas(l).sort().join() === piezas(n).sort().join() ? '' : 'Dijiste: ' + l, e: ya(n) ? 'Ya lo tenías' : 'Nuevo', c: ya(n) ? '#a9c0c2' : '#ffd873' })), hayNada: nada.length > 0, nadaT: 'No reconozco: ' + nada.join('; '),
hayElegir: elegir.length > 0, elegir: elegir.map((e) => { const varios = new Set(e.v.map((m) => m.t)).size > 1; return { n: e.n, t: varios ? 'Sale en más de un set. ¿Cuál tienes?' : e.v[0].t + '. ¿Qué color tienes?', ops: e.v.map((m) => { const on = !!S.visto[m.id], co = (m.n.match(/\(([^)]*)\)$/) || ['', 'Única'])[1]; return { n: (on ? '✓ ' : '') + co + (varios ? ', ' + m.t : ''), on, bg: on ? '#7fd8be' : '#224553', fg: on ? '#10222b' : '#fdf3e3', marcar: () => marcarVisto(k, { [m.id]: !on }) }; }) }; }),
hayNuevos: nuevos.length > 0, nuevosT: 'Marcar ' + nuevos.length, marcarNuevos: () => marcarVisto(k, Object.fromEntries(nuevos.map(([n]) => [bien[n].id, true])), { dictado: [...nada, ...elegir.map((e) => e.n)].join('\n'), dicta: nada.length || elegir.length ? k : null }),
tipos: G.map((g) => { const h = g.l.filter((m) => S.visto[m.id]).length, yo = k + '|' + g.t, ab = S.tipo === yo || (G.length === 1 && S.tipo !== yo + '|no'), lleno = h === g.l.length; return { n: g.t, h: h + '/' + g.l.length, ab, giro: ab ? 'rotate(180deg)' : 'none', c: lleno ? '#7fd8be' : '#fdf3e3', abrir: () => set({ tipo: ab ? yo + '|no' : yo }),
todoT: lleno ? 'Desmarcar todos' : 'Marcar todos', todo: () => marcarVisto(k, Object.fromEntries(g.l.map((m) => [m.id, !lleno]))),
hayMapa: g.zz.length > 0 || (g.l.filter((m) => m.propios).length > 1 && !g.l.some((m) => m.pts.some((p) => p[2]))), mapaT: k === 33 ? 'Ver las armerías' : g.zz.length ? 'Ver dónde salen' : 'Ver todos en el mapa', mapa: () => verPunto(k, g.t),
cosas: ab ? g.l.map((m) => { const on = !!S.visto[m.id], marcar = () => marcarVisto(k, { [m.id]: !on }), hay = m.pts.length > 0; return { n: m.n, z: m.sub, hayZ: !!m.sub, on, ...marca(on, '#7fd8be'), op: on ? '.7' : '1', lab: (on ? 'Marcado: ' : 'Marcar: ') + m.n, marcar, hay, ir: hay ? () => verPunto(k, g.t, m.id) : marcar }; }) : [] }; }) }; };
let d; const tit = { titulo: clase === 'x' ? 'Para qué sirve' : clase === 'c' ? 'Cómo verla' : 'Qué hay que hacer', ord: clase === 'c' || clase === 'a' ? 1 : 0 };
if (clase === 't') { const x = todosT[idx] || todosT[0];
d = { ...yt(x.vid, x.l, '', x.es), buscar: busca('trofeo ' + x.n), num: x.num, c: x.b, grupo: 'Trofeo de ' + x.g.toLowerCase(), n: x.titulo, v: mil(x.val), meta: x.num ? mil(x.meta) + x.u : '', falta: x.num ? faltan(x.meta - x.val, x.u) : '', pasos: x.num && !x.todo ? pasos(x.u, x.val, x.poner) : [], tip: x.d + '. ' + x.tip + (x.ingles ? ' En inglés se llama ' + x.ingles.replace(/[.!…]+$/, '') + '.' : ''), abre: '', completar: x.marcar, ...(x.todo ? boton(false, '', 'Ver la lista del 100 %') : boton(x.on, 'Conseguido', 'Ya lo tengo')) };
} else if (clase === 'c') { const x = todasC[idx] || todasC[0];
d = { ...yt(x.vid, x.l), buscar: busca(x.n + ' easter egg'), num: false, c: '#7fd8be', grupo: x.grupo, n: x.n, pasos: [], tip: x.d + '. ' + x.w, abre: '', completar: x.marcar, ...boton(x.on, 'Ya la has visto', 'Marcar como vista') };
} else if (clase === 'a') { const x = todasA[idx] || todasA[0];
d = { ayuda: false, hayVideo: false, hayEs: false, videoEs: '#', video: '#', idioma: '', buscar: '#', num: false, c: '#ffd873', grupo: x.grupo, n: x.n, pasos: [], tip: x.d + '. ' + x.w, abre: '', completar: x.marcar, ...boton(x.on, 'Hecho', 'Marcar como hecho') };
} else if (clase === 'x') { const k = String(ver).slice(1), e = EXTRAS[k] || EXTRAS.eq;
d = { ayuda: false, conBoton: false, hayVideo: false, hayEs: false, videoEs: '#', video: '#', idioma: '', buscar: '#', num: false, c: '#7fd8be', grupo: 'Compendio', n: e[0], pasos: [], tip: e[1], abre: '', completar: () => {}, ...boton(false, '', ''), ...compendio({ i: EXTRAS[k] ? k : 'eq' }) };
} else { const x = items[idx] || items[0], w = VR[x.i] || [null, 'en'];
const suyos = LUG.map((l, i) => i).filter((i) => SUMA[i] === x.i).sort((a, b) => x.i === 2 ? (BAN[a] || 'zz').localeCompare(BAN[b] || 'zz') || a - b : a - b), hechos = suyos.filter((i) => S.robado[idLug(i)]).length, corta = suyos.length > 10 && S.todas !== ver;
const lugares = { hayLugares: suyos.length > 0, lugaresT: LISTAS[x.i] || '', lugaresN: hechos + '/' + suyos.length, faltaMapa: suyos.length && !COMP[x.i] && suyos.length < x.metaN ? 'El mapa tiene ' + suyos.length + ' de los ' + x.metaN + '. El resto súmalo a mano.' : '',
descuadre: !COMP[x.i] && !x.ok && hechos > 0 && x.val > hechos, descuadreT: 'Tienes ' + mil(x.val) + ' anotados y ' + hechos + ' marcados aquí. Si ya marcaste todos los que hiciste, usa solo los marcados.', igualar: () => x.poner(hechos),
hayMas: corta, masT: 'Ver los ' + suyos.length, verMas: () => set({ todas: ver }),
lugares: (corta ? suyos.slice(0, 8) : suyos).map((i) => { const on = !!S.robado[idLug(i)], l = LUG[i]; return { n: l[1].replace(/^(M7|San4San|PTT Youngin\$|Kingfishers): /, ''), z: x.i === 2 ? (BAN[i] || 'Banda sin confirmar') + ', ' + l[2] : l[2], ...marca(on, GR[x.g][1]), lab: (on ? 'Hecho: ' : 'Marcar como hecho: ') + l[1], raya: on ? 'line-through' : 'none', op: on ? '.65' : '1', marcar: () => marcarLugar(i), ir: () => { P0.arrastro = false; abrirLugar(i, 400, ver); } }; }) };
d = { ...lugares, ...compendio(x), ...yt(w[0], w[1], w[2], w[3]), buscar: busca(Q[x.i]), num: true, c: GR[x.g][1], grupo: GR[x.g][0], n: x.n, v: x.v, meta: x.meta, falta: x.falta, pasos: pasos(x.uni, x.val, x.poner), tip: x.tip, abre: x.abre, completar: () => x.ok || x.poner(x.metaN), ...boton(x.ok, 'Completo', 'Ya lo tengo completo') };
}
// Mapa: la cámara es el centro (x, y) y el ancho visible (w), en unidades del dibujo
const { w: AW, h: AH } = this.mapa, WMAX = Math.max(3400, 4900 * AW / AH), WMIN = 60, lim = (v, a, b) => Math.max(a, Math.min(b, v));
const lug = S.lug !== undefined ? S.lug : (this.props.lugar != null ? Number(this.props.lugar) : null);
const cam = S.cam ?? (lug !== null ? { x: LUG[lug][3], y: LUG[lug][4] + AH * .36 * 400 / AW, w: 400 } : { x: -900, y: -180, w: WMAX });
const enc = (c) => { const w = lim(c.w, WMIN, WMAX); return { x: lim(c.x, -2500, 700), y: lim(c.y, -2450, 2150), w }; };
const mover = (f) => this.setState((s) => ({ cam: enc(f(s.cam ?? cam)) }));
const zoom = (k, px = AW / 2, py = AH / 2) => mover((c) => { const w = lim(c.w * k, WMIN, WMAX), dx = (px - AW / 2) / AW, dy = (py - AH / 2) / AW; return { x: c.x + dx * (c.w - w), y: c.y + dy * (c.w - w), w }; });
const caja = (e) => e.currentTarget.getBoundingClientRect();
const P = this.dedos = this.dedos || {};
const capas = S.capas ?? Object.fromEntries(CAT.map((c) => [c[0], !!c[4]]));
const enPx = (x, y) => [(x - cam.x) / cam.w * AW + AW / 2, (y - cam.y) / cam.w * AW + AH / 2];
const abrirLugar = (i, w, desde) => this.setState((s) => { const c = s.cam ?? cam, a = w ?? Math.min(c.w, 700); return { lug: i, punto: null, tab: 'mapa', ver: null, desde: desde ?? (s.lug != null ? s.desde : null), desdeTab: desde ? s.tab : s.desdeTab, cam: enc({ x: LUG[i][3], y: LUG[i][4] + AH * .36 * a / AW, w: a }) }; });
const visibles = LUG.map((l, i) => [l, i]).filter(([l, i]) => i === lug || capas[CAT[l[0]][0]] || (l[6] && capas.clave));
const grupos = new Map(), celda = 58 * cam.w / AW;
visibles.forEach(([l, i]) => { const [x, y] = enPx(l[3], l[4]); if (x < -20 || x > AW + 20 || y < -20 || y > AH + 20) return;
const k = i === lug ? 'sel' : Math.floor(l[3] / celda) + ',' + Math.floor(l[4] / celda); (grupos.get(k) || grupos.set(k, []).get(k)).push([x, y, i]); });
const pt = S.punto && lug === null ? S.punto : null, pg = pt && cosasDe(pt.k).find((g) => g.t === pt.t), pm = pg && pt.id ? pg.l.find((m) => m.id === pt.id) : null;
const pc = pt && pt.k !== 'eq' && pt.k !== 'co' && items[pt.k].g === 1 ? '#ff8fab' : pt && pt.k === 10 ? '#ffb56b' : '#7fd8be', nx = (n) => Math.round(n * 10) / 10;
const sitios = !pg ? [] : (pm ? pm.pts.map((p) => [p, pm]) : pg.zz.length ? pg.zz.map((p) => [p, null]) : pg.l.flatMap((m) => m.pts.map((p) => [p, m]))).map(([p, m]) => { const [x, y] = enPx(p[0], p[1]); return { x, y, r: p[2] ? p[2] / cam.w * AW : 0, m }; }).filter((p) => p.x > -p.r - 20 && p.x < AW + p.r + 20 && p.y > -p.r - 20 && p.y < AH + p.r + 20);
const zonasMapa = sitios.filter((p) => p.r > 12).map((p) => ({ x: nx(p.x - p.r), y: nx(p.y - p.r), l: nx(p.r * 2), c: pc }));
const pines = pt ? sitios.filter((p) => p.r <= 12).map((p) => { const on = !!(p.m && S.visto[p.m.id]); return { x: nx(p.x), y: nx(p.y), z: 3, r: pm ? 17 : 13, c: on && !pm ? '#8fa3a8' : pc, borde: '#10222b', g: pm ? 3.5 : 2.5, i: on ? 'M5 13l4 4 10-11' : 'M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8', t: '', lab: p.m ? p.m.n : pt.t, tocar: () => { if (!P.arrastro && p.m && !pm) verPunto(pt.k, pt.t, p.m.id); } }; }) : [...grupos].map(([k, g]) => { const i = g[0][2], l = LUG[i], c = CAT[l[0]], uno = g.length === 1, sel = k === 'sel', hecho = !!S.robado[idLug(i)];
const x = g.reduce((a, p) => a + p[0], 0) / g.length, y = g.reduce((a, p) => a + p[1], 0) / g.length;
const mismo = g.every((p) => Math.hypot(p[0] - g[0][0], p[1] - g[0][1]) * cam.w / WMIN < 46);
return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, z: sel ? 4 : uno ? 3 : 2, r: sel ? 19 : uno ? 14 : Math.min(20, 14 + g.length / 12), c: uno ? (hecho ? '#8fa3a8' : c[2]) : '#fdf3e3', borde: uno && l[6] ? '#c8102e' : '#10222b', g: sel ? 4 : 2.5, i: uno ? (hecho ? 'M5 13l4 4 10-11' : c[3]) : 'M0 0', t: uno ? '' : String(g.length),
lab: uno ? l[1] + ', ' + l[2] : g.length + ' lugares, acercar', tocar: () => { if (P.arrastro) return; if (uno) return abrirLugar(i, cam.w); if (mismo) { this.vuelta = (this.vuelta || 0) + 1; return abrirLugar(g[this.vuelta % g.length][2], cam.w); } mover((q) => ({ x: q.x + (x - AW / 2) * q.w / AW, y: q.y + (y - AH / 2) * q.w / AW, w: q.w / 2.6 })); } }; });
const fl = LUG[lug ?? 0], fc = CAT[fl[0]], visto = !!S.claves[lug], cambia = fl[6] === 'Cambia en cada partida', rob = !!S.robado[idLug(lug)], coche = fc[0] === 'unico';
const abiertos = fc[0] === 'hosp' || (fc[0] === 'poli' && !fl[6]);
const sr = lug === null ? undefined : SUMA[lug], it = sr === undefined ? null : items[sr];
const f = pt ? { n: pm ? pm.n : pt.t, cat: pm ? pt.t : FICHA[pt.k], zona: pm ? (pm.propios && pm.sub ? pm.sub : pt.k === 33 ? 'armerías' : 'zonas probables') : pg.zz.length ? (pt.k === 33 ? 'armerías' : 'zonas probables') : pg.l.length + ' en total', c: pc, d: pm ? pm.nota : pg.zt || 'Toca un punto para ver cuál es. Los grises ya los marcaste.', consejo: '', hayClave: false, aprox: false, haySuma: false, conMarca: !!pm, hecho: !!(pm && S.visto[pm.id]), bg: pm && S.visto[pm.id] ? '#3a5f3a' : '#224553', boton: pm && S.visto[pm.id] ? 'Marcado, tocar para desmarcar' : 'Marcar', marcar: () => pm && marcarVisto(pt.k, { [pm.id]: !S.visto[pm.id] }) } : { conMarca: true, n: fl[1], haySuma: !!it, suma: it ? (rob ? 'Cuenta en ' : 'Suma 1 a ') + it.n + ': llevas ' + it.v + '/' + it.meta : '', cat: fc[1], zona: fl[2], c: fc[2], d: fl[5] || '', consejo: fl[5] ? '' : fc[5], hayClave: !!fl[6], tapada: !visto, abierta: visto, clave: fl[6] || '', tam: (fl[6] || '').length > 8 ? 20 : 36, esp: (fl[6] || '').length > 8 ? '0' : '4px', pista: fl[7] || '', aprox: fl.length > 8 && !fl[8],
revelar: () => this.setState((s) => ({ claves: { ...s.claves, [lug]: true } })), ocultar: () => this.setState((s) => ({ claves: { ...s.claves, [lug]: false } })),
hecho: rob, bg: rob ? '#3a5f3a' : '#224553', boton: rob ? (coche ? 'Ya lo tienes' : 'Hecho, tocar para desmarcar') : coche ? 'Ya lo tengo' : abiertos ? 'Marcar como visto' : 'Marcar como vaciado', marcar: () => marcarLugar(lug) };
const conClave = LUG.map((l, i) => [l, i]).filter(([l]) => l[6]);
const vistaMapa = tab === 'garaje' || tab === 'claves' ? tab : 'mapa';
const claseA = AUTOS[S.clase] || AUTOS[0];
const pasa = (z) => S.filtro === 'todo' || (S.filtro === 'listo') === z.ok;
return {
enInicio: en('inicio'), enLista: en('lista'), enCopiar: en('copiar'), enPlatino: en('platino'), enCurioso: en('curioso'), enDetalle: ver !== null, enComp: en('compendio'), secciones: SECCIONES.map(([n, l]) => ({ n, items: l.map((k) => { const x = items[k], q = !x && cosasDe(k).flatMap((g) => g.l); return x ? { ...x, haz: HAZ[k] } : { haz: HAZ[k], n: EXTRAS[k][0], v: q.filter((m) => S.visto[m.id]).length, meta: q.length, pct: Math.round(q.filter((m) => S.visto[m.id]).length / q.length * 100), luz: q.every((m) => S.visto[m.id]) ? '#ffd873' : '#2b4a55', abrir: () => set({ ver: 'x' + k }) }; }) })), irComp: () => set({ tab: 'compendio' }),
d: { ayuda: true, conBoton: true, hayDicta: false, hayComp: false, tipos: [], hall: [], elegir: [], hayLugares: false, lugares: [], hayMas: false, descuadre: false, faltaMapa: '', ...d, ...tit },
total, hechas, solY: 306 - total * 1.3, historia: items[0].val, faltaHistoria: !items[0].ok, abrirHistoria: items[0].abrir,
ventanas: Array.from({ length: 35 }, (_, i) => ({ c: 34 - i < hechas ? '#ffb01f' : '#234652' })), ventanasTexto: hechas + ' de 35 ventanas encendidas',
cerca: items.filter((z) => !z.ok && z.i).sort((a, b) => b.r - a.r).slice(0, 3),
accesos: [{ v: conClave.filter(([, i]) => S.robado[idLug(i)]).length + '/' + conClave.length, n: 'Cajas con clave', c: '#ffd873', ir: () => set({ tab: 'mapa' }) }, { v: Object.values(S.mio).filter(Boolean).length + '/' + AUTOS.reduce((a, c) => a + c[1].length, 0), n: 'Carros y motos', c: '#ffb56b', ir: () => set({ tab: 'garaje' }) }, { v: trofHechos + '/54', n: 'Platino', c: '#c9e4ff', ir: () => set({ tab: 'platino' }) }, { v: curVistas + '/' + todasC.length, n: 'Curiosidades', c: '#7fd8be', ir: () => set({ tab: 'curioso' }) }],
grupos: GR.map(([n, c], g) => { const l = items.filter((z) => z.g === g); return { n, c, t: l.length, h: l.filter((z) => z.ok).length, p: Math.round(l.reduce((a, z) => a + z.r, 0) / l.length * 100) }; }),
filtros: [['todo', 'Todo'], ['falta', 'Me falta'], ['listo', 'Listo']].map(([id, n]) => ({ n, on: S.filtro === id, bg: S.filtro === id ? '#ff8fab' : '#224553', fg: S.filtro === id ? '#10222b' : '#fdf3e3', poner: () => set({ filtro: id }) })),
lista: GR.map(([n, c], g) => ({ n, c, items: items.filter((z) => z.g === g && pasa(z)) })).filter((g) => g.items.length),
copia: items, irCopiar: () => set({ tab: 'copiar' }), irLista: () => set({ tab: 'lista' }),
varios: !!S.varios, pega: S.pega || '', avisoT: S.avisoT || '', hayAvisoT: !!S.avisoT, variosT: S.varios ? 'Cerrar' : 'Marcar varios de una vez', abrirVarios: () => set({ varios: !S.varios, avisoT: '' }), pegar: (e) => set({ pega: e.target.value, avisoT: '' }), marcarVarios,
pegadosLista: pegados.map((t) => ({ n: t.titulo, e: t.on ? 'Ya lo tenías' : 'Nuevo', c: t.on ? '#a9c0c2' : '#ffd873' })), hayPegados: pegados.length > 0, haySinNombre: sinNombre.length > 0, sinNombreT: 'No reconozco: ' + sinNombre.join('; '), hayNuevosT: nuevosT.length > 0, marcarVariosT: 'Marcar ' + nuevosT.length + (nuevosT.length === 1 ? ' trofeo' : ' trofeos'), todosYa: pegados.length > 0 && !nuevosT.length,
trofeos, trofHechos, trofPct: Math.floor(trofHechos / 54 * 100),
antes, antesHechas, antesTotal: todasA.length, irCurioso: () => set({ tab: 'curioso' }), curiosidades, curVistas, curTotal: todasC.length,
sorpresa: () => { const f = todasC.filter((z) => !z.on), l = f.length ? f : todasC; l[Math.floor(Math.random() * l.length)].abrir(); },
volver: () => set({ ver: null }), avisoCopia: S.aviso || "", sacarCopia: () => this.sacarCopia(), ponerCopia: () => this.ponerCopia(),
enMapa: ver === null && ['mapa', 'garaje', 'claves'].includes(tab), enLugares: vistaMapa === 'mapa', enClaves: vistaMapa === 'claves', enGaraje: vistaMapa === 'garaje', mapaTitulo: { mapa: 'Mapa', claves: 'Claves', garaje: 'Garaje' }[vistaMapa],
vistas: [['mapa', 'Mapa'], ['claves', 'Claves'], ['garaje', 'Garaje']].map(([id, n]) => ({ n, on: vistaMapa === id, bg: vistaMapa === id ? '#ff8fab' : 'transparent', fg: vistaMapa === id ? '#10222b' : '#fdf3e3', ir: () => set({ tab: id, lug: null, punto: null, desde: null }) })),
capas: CAT.map(([id, n, c, i]) => ({ n, c, i, on: capas[id], bg: capas[id] ? '#fdf3e3' : '#1c3a47', fg: capas[id] ? '#10222b' : '#c3d5d6', alternar: () => this.setState((s) => { const q = s.capas ?? capas; return { capas: { ...q, [id]: !q[id] }, lug: null, punto: null, cam: s.cam ?? cam }; }) })),
...this.lienzo(cam, AW, AH),
ciudades: CIU.filter((c) => cam.w < 700 ? true : cam.w < 1800 ? c[3] < 3 : c[3] < 2).map((c) => { const [x, y] = enPx(c[1], c[2]); const libre = [-8, 16, -32, 30].find((d) => !pines.some((p) => Math.abs(p.x - x) < 56 && p.y > y + d - 14 && p.y < y + d + 30)); return { n: c[0], x: Math.round(x), y: libre === undefined ? -99 : Math.round(y + libre) }; }).filter((c) => c.x > -40 && c.x < AW + 40 && c.y > -10 && c.y < AH).filter((c, i, l) => !l.slice(0, i).some((o) => Math.abs(o.x - c.x) < 90 && Math.abs(o.y - c.y) < 18)),
pines, sinPines: !pt && !pines.length, sinPinesTexto: visibles.length ? 'Aquí no hay nada de lo que elegiste. Aleja el mapa o activa más grupos.' : 'Activa un grupo de arriba para ver lugares.',
zooms: [{ lab: 'Acercar', i: 'M12 5v14M5 12h14', dar: () => zoom(0.55) }, { lab: 'Alejar', i: 'M5 12h14', dar: () => zoom(1 / 0.55) }, { lab: 'Ver todo el mapa', i: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', dar: () => set(S.punto ? { cam: { x: -900, y: -180, w: WMAX } } : { cam: null, lug: null }) }],
mapaBaja: (e) => { if (!Object.keys(P.p || {}).length) P.arrastro = false; P.p = { ...(P.p || {}), [e.pointerId]: [e.clientX, e.clientY] }; P.m = 0; },
mapaMueve: (e) => { const a = P.p && P.p[e.pointerId]; if (!a) return; const b = [e.clientX, e.clientY], esc = caja(e).width / AW, otro = Object.keys(P.p).find((k) => k !== String(e.pointerId));
P.m += Math.hypot(b[0] - a[0], b[1] - a[1]); if (P.m > 7 && !P.arrastro) { P.arrastro = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} } if (!P.arrastro) return; const r = caja(e);
if (otro) { const o = P.p[otro], d0 = Math.hypot(a[0] - o[0], a[1] - o[1]), d1 = Math.hypot(b[0] - o[0], b[1] - o[1]); if (d1 > 5) zoom(d0 / d1, ((b[0] + o[0]) / 2 - r.left) / esc, ((b[1] + o[1]) / 2 - r.top) / esc); mover((c) => ({ ...c, x: c.x - (b[0] - a[0]) / 2 / esc * c.w / AW, y: c.y - (b[1] - a[1]) / 2 / esc * c.w / AW })); }
else mover((c) => ({ ...c, x: c.x - (b[0] - a[0]) / esc * c.w / AW, y: c.y - (b[1] - a[1]) / esc * c.w / AW })); P.p[e.pointerId] = b; },
mapaSube: (e) => { if (P.p) delete P.p[e.pointerId]; },
mapaRueda: (e) => { const r = caja(e), esc = r.width / AW; zoom(e.deltaY > 0 ? 1.2 : 1 / 1.2, (e.clientX - r.left) / esc, (e.clientY - r.top) / esc); },
parar: (e) => e.stopPropagation(), hayFicha: lug !== null || !!pt, zonasMapa, f, cerrarFicha: () => set({ lug: null, punto: null, desde: null, cam }), hayDesde: (lug !== null || !!pt) && !!S.desde, volverLista: () => set({ ver: S.desde, tab: S.desdeTab, lug: null, punto: null, desde: null }),
listaClaves: conClave.map(([l, i]) => ({ n: l[1], z: l[2], c: CAT[l[0]][2], e: S.robado[idLug(i)] ? 'Hecho' : '', ir: () => { P.arrastro = false; abrirLugar(i, 400); } })),
sinPunto: SIN.map(([n, z, k, d], i) => { const on = !!S.sinv[i]; return { n, z, d, on, t: on ? k : 'Ver la clave', bg: on ? '#ffd873' : '#224553', fg: on ? '#10222b' : '#fdf3e3', ver: () => this.setState((s) => ({ sinv: { ...s.sinv, [i]: !on } })) }; }),
clases: AUTOS.map(([n], i) => ({ n, on: S.clase === i, bg: S.clase === i ? '#ff8fab' : '#1c3a47', fg: S.clase === i ? '#10222b' : '#fdf3e3', poner: () => set({ clase: i }) })),
carros: claseA[1].map(([n, v, d, t, p]) => { const on = !!S.mio[n]; return { n, v: v ? String(v).replace('.', ',') + (v % 1 ? '' : ',0') : '?', p: v * 10, d, t, on, b: on ? 'Conseguido' : 'Ya lo tengo', bg: on ? '#ffd873' : '#224553', fg: on ? '#10222b' : '#fdf3e3', hay: !!p, marcar: () => this.setState((s) => ({ mio: { ...s.mio, [n]: !on } })),
ir: () => { if (!p) return; abrirLugar(LUG.findIndex((l) => CAT[l[0]][0] === 'unico' && l[1] === n), 400); } }; }),
tabs: [['inicio', 'Inicio', 'M3 11l9-8 9 8v10h-6v-6H9v6H3z'], ['lista', '100 %', 'M4 6h2M10 6h10M4 12h2M10 12h10M4 18h2M10 18h10'], ['platino', 'Platino', 'M7 4h10v6a5 5 0 0 1-10 0zM7 6H3c0 4 2 5 4 5M17 6h4c0 4-2 5-4 5M12 15v5M8 20h8'], ['mapa', 'Mapa', 'M9 4L3 7v13l6-3 6 3 6-3V4l-6 3zM9 4v13M15 7v13'], ['curioso', 'Curiosidades', 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 17v.01']].map(([id, n, i]) => ({ n, i, cur: activa(id) ? 'page' : 'false', fg: activa(id) ? '#ffd873' : '#a9c0c2', ir: () => set({ tab: id, ver: null, lug: null, punto: null, desde: null }) })),
};
}
}

arrancar(App);
