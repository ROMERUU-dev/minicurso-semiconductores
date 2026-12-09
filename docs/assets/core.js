/* Núcleo: registro de contenido, progreso, utilidades y evaluador de expresiones. */
(function () {
  'use strict';

  // Mapa del curso (títulos cortos para el portal; el contenido vive en data/sNN.js)
  const MAPA = [
    { id: 's01', unidad: 'Unidad 1 · Cristales', titulo: 'Cristales y redes' },
    { id: 's02', unidad: 'Unidad 1 · Cristales', titulo: 'Crecimiento de cristales y aleaciones' },
    { id: 's03', unidad: 'Unidad 2 · Física moderna', titulo: 'Fundamentos cuánticos' },
    { id: 's04', unidad: 'Unidad 3 · Bandas y portadores', titulo: 'Enlaces y bandas de energía' },
    { id: 's05', unidad: 'Unidad 3 · Bandas y portadores', titulo: 'Portadores en equilibrio' },
    { id: 's06', unidad: 'Unidad 3 · Bandas y portadores', titulo: 'Deriva, movilidad y efecto Hall' },
    { id: 's07', unidad: 'Unidad 4 · Portadores en exceso', titulo: 'Luz, recombinación y cuasi-Fermi' },
    { id: 's08', unidad: 'Unidad 4 · Portadores en exceso', titulo: 'Difusión y continuidad' },
    { id: 's09', unidad: 'Unidad 5 · Uniones', titulo: 'Fabricación de uniones p-n' },
    { id: 's10', unidad: 'Unidad 5 · Uniones', titulo: 'La unión p-n en equilibrio' },
    { id: 's11', unidad: 'Unidad 5 · Uniones', titulo: 'Unión polarizada y diodo ideal' },
    { id: 's12', unidad: 'Unidad 5 · Uniones', titulo: 'Ruptura, capacitancia y contactos' }
  ];

  const SECCIONES = {};
  const FINALES = {};
  const GUIA = {};   // preguntas de la guía del final, por sección (data/guia_sNN.js)
  window.registrarSeccion = function (obj) { SECCIONES[obj.id] = obj; };
  window.registrarFinal = function (clave, obj) { FINALES[clave] = obj; };
  window.registrarGuia = function (id, obj) { GUIA[id] = obj; };
  const VIDEOS = {};  // videos de cada sección (data/videos.js)
  window.registrarVideos = function (id, lista) { VIDEOS[id] = lista; };

  // Mezcla la guía en la sección: test (lo que se califica solo), actividades y una práctica completa.
  function integrarGuia(sec) {
    const g = GUIA[sec.id];
    if (!g || sec._conGuia) return sec;
    sec._conGuia = true;
    const pq = g.preguntas || [];
    sec.test = Object.assign({}, sec.test, {
      banco: sec.test.banco.concat(pq.filter(q => q.tipo !== 'abierta' && !q.soloPractica))
    });
    sec.actividades = (sec.actividades || []).concat(g.actividades || []);
    if (pq.length) sec.actividades.push({ tipo: 'practica', titulo: 'Preguntas de la guía del final, corregidas', preguntas: pq });
    return sec;
  }
  // Preguntas de la guía para un ordinario: las vf al de falso o verdadero, el resto al escrito.
  function guiaParaFinal(clave) {
    const extra = [];
    MAPA.forEach(s => ((GUIA[s.id] || {}).preguntas || []).forEach(q => {
      if (q.soloPractica) return;
      if ((clave === 'vf') === (q.tipo === 'vf')) extra.push(Object.assign({ tema: s.id }, q));
    }));
    return extra;
  }

  // ---------- Almacenamiento ----------
  const CLAVE = 'semis.v1';
  function leer() {
    try { return Object.assign({ progreso: {}, lecturas: {}, finales: {}, ajustes: {} }, JSON.parse(localStorage.getItem(CLAVE) || '{}')); }
    catch (e) { return { progreso: {}, lecturas: {}, finales: {}, ajustes: {} }; }
  }
  // `silencioso`: no avisar a la cuenta (lo que llega de la nube no se vuelve a subir).
  function guardar(estado, silencioso) {
    localStorage.setItem(CLAVE, JSON.stringify(estado));
    if (!silencioso && window.Cuenta) window.Cuenta.cambio();
  }
  function borrarLocal() { localStorage.removeItem(CLAVE); }
  function modificar(fn) { const e = leer(); fn(e); guardar(e); return e; }

  function aprobada(id) { const p = leer().progreso[id]; return !!(p && p.aprobado); }
  function modoLibre() { return !!leer().ajustes.libre; }
  function desbloqueada(id) {
    if (modoLibre()) return true;
    const i = MAPA.findIndex(s => s.id === id);
    if (i <= 0) return true;
    return aprobada(MAPA[i - 1].id);
  }
  function todasAprobadas() { return MAPA.every(s => aprobada(s.id)); }
  function finalesDesbloqueados() { return modoLibre() || todasAprobadas(); }

  function registrarIntento(id, fraccion, umbral) {
    return modificar(e => {
      const p = e.progreso[id] || { intentos: 0, mejor: 0, aprobado: false };
      p.intentos += 1;
      p.mejor = Math.max(p.mejor, fraccion);
      p.ultimo = fraccion;
      p.fecha = new Date().toISOString();
      if (fraccion >= umbral) p.aprobado = true;
      e.progreso[id] = p;
    });
  }
  function registrarFinalIntento(clave, datos) {
    return modificar(e => {
      e.finales[clave] = e.finales[clave] || [];
      e.finales[clave].unshift(Object.assign({ fecha: new Date().toISOString() }, datos));
      e.finales[clave] = e.finales[clave].slice(0, 20);
    });
  }

  // ---------- Utilidades ----------
  function $(sel, raiz) { return (raiz || document).querySelector(sel); }
  function $$(sel, raiz) { return Array.from((raiz || document).querySelectorAll(sel)); }
  function el(tag, attrs, hijos) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === 'html') n.innerHTML = attrs[k];
      else if (k === 'text') n.textContent = attrs[k];
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== undefined && attrs[k] !== null && attrs[k] !== false) n.setAttribute(k, attrs[k]);
    }
    (hijos || []).forEach(h => h && n.appendChild(typeof h === 'string' ? document.createTextNode(h) : h));
    return n;
  }
  function barajar(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function pct(f) { return Math.round(f * 100) + ' %'; }
  function fecha(iso) {
    try { return new Date(iso).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
    catch (e) { return iso; }
  }
  function mate(nodo) {
    if (!nodo) return;
    const hacer = () => window.renderMathInElement(nodo, {
      delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
      throwOnError: false
    });
    if (window.renderMathInElement) hacer();
    else window.addEventListener('load', () => window.renderMathInElement && hacer(), { once: true });
  }
  function param(nombre) { return new URLSearchParams(location.search).get(nombre); }

  function cargarScripts(rutas) {
    return rutas.reduce((p, ruta) => p.then(() => new Promise((ok) => {
      const s = document.createElement('script');
      s.src = ruta; s.onload = ok;
      s.onerror = () => { console.warn('No se pudo cargar', ruta); ok(); };
      document.head.appendChild(s);
    })), Promise.resolve());
  }

  // ---------- Evaluador seguro (calculadora y respuestas numéricas) ----------
  const CONSTANTES = {
    pi: Math.PI, e: Math.E, q: 1.6e-19, k: 8.62e-5, kT: 0.0259, ni: 1.5e10,
    eps0: 8.85e-14, h: 4.136e-15, c: 3e10, NA: 6.022e23, me: 9.11e-31
  };
  const FUNCIONES = {
    sqrt: Math.sqrt, raiz: Math.sqrt, ln: Math.log, log: Math.log10, exp: Math.exp,
    sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs, asin: Math.asin, acos: Math.acos, atan: Math.atan
  };
  function normalizar(txt) {
    return String(txt)
      .replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/−|–/g, '-')
      .replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/ε0|ε₀/g, 'eps0')
      .replace(/(\d)\s*[xX]\s*10/g, '$1*10')            // 1.5x10^3
      .replace(/(\d),(\d)/g, '$1.$2')                    // coma decimal
      .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^(' + m.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, c => ({ '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-' })[c]) + ')')
      .replace(/\*\*/g, '^')
      .trim();
  }
  function tokenizar(s) {
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const num = /^(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/.exec(s.slice(i));
      if (num) { t.push({ t: 'n', v: parseFloat(num[0]) }); i += num[0].length; continue; }
      const id = /^[A-Za-z_][A-Za-z_0-9]*/.exec(s.slice(i));
      if (id) { t.push({ t: 'id', v: id[0] }); i += id[0].length; continue; }
      if ('+-*/^(),'.includes(c)) { t.push({ t: c }); i++; continue; }
      throw new Error('Símbolo no válido: ' + c);
    }
    return t;
  }
  function evaluar(txt, extra) {
    const vars = Object.assign({}, CONSTANTES, extra || {});
    const t = tokenizar(normalizar(txt)); let p = 0;
    const ver = () => t[p], tomar = (ty) => { if (!t[p] || (ty && t[p].t !== ty)) throw new Error('Expresión incompleta'); return t[p++]; };
    function expr() { let v = term(); while (ver() && (ver().t === '+' || ver().t === '-')) { const o = tomar().t; const w = term(); v = o === '+' ? v + w : v - w; } return v; }
    function term() {
      let v = unario();
      while (ver() && (ver().t === '*' || ver().t === '/' || ver().t === 'n' || ver().t === 'id' || ver().t === '(')) {
        const o = ver().t;
        if (o === '*' || o === '/') { tomar(); const w = unario(); v = o === '*' ? v * w : v / w; }
        else v = v * unario(); // multiplicación implícita: 2pi, 3(4)
      }
      return v;
    }
    function unario() { if (ver() && ver().t === '-') { tomar(); return -unario(); } if (ver() && ver().t === '+') { tomar(); return unario(); } return potencia(); }
    function potencia() { const b = atomo(); if (ver() && ver().t === '^') { tomar(); return Math.pow(b, unario()); } return b; }
    function atomo() {
      const tk = tomar();
      if (tk.t === 'n') return tk.v;
      if (tk.t === '(') { const v = expr(); tomar(')'); return v; }
      if (tk.t === 'id') {
        if (FUNCIONES[tk.v]) { tomar('('); const v = expr(); tomar(')'); return FUNCIONES[tk.v](v); }
        if (tk.v in vars) return vars[tk.v];
        throw new Error('No conozco «' + tk.v + '»');
      }
      throw new Error('Expresión no válida');
    }
    const v = expr();
    if (p < t.length) throw new Error('Sobra algo al final');
    return v;
  }
  function numeroDe(txt) {
    if (txt === null || txt === undefined || String(txt).trim() === '') return NaN;
    try { return evaluar(txt); } catch (e) { return NaN; }
  }
  function cerca(x, ref, tol) {
    tol = tol === undefined ? 0.03 : tol;
    if (!isFinite(x)) return false;
    if (ref === 0) return Math.abs(x) <= tol;
    return Math.abs(x - ref) <= Math.abs(ref) * tol;
  }
  function formatoNum(v) {
    if (!isFinite(v)) return String(v);
    if (v === 0) return '0';
    const a = Math.abs(v);
    if (a >= 1e-3 && a < 1e5) return String(+v.toPrecision(6));
    const [m, ex] = v.toExponential(4).split('e');
    return (+m) + '×10^' + (+ex);
  }

  // ---------- Cubo con planos (índices de Miller) ----------
  // f = { planos: [{ v: [[x,y,z],…], color, nombre }], marcas: [{ p: [x,y,z], t: '½', dx, dy }], flechas: [{ de, a, t }] }
  // Origen atrás-abajo-izquierda; x hacia el lector, y a la derecha, z arriba (como en Streetman y en la guía).
  const COLORES = ['#f59e0b', '#3b82f6', '#10b981', '#ef4444'];
  let nCubo = 0;
  function cubo(f) {
    f = f || {};
    const s = 120, ox = 104, oy = 178;
    const P = (v) => [ox - 0.543 * s * v[0] + s * v[1], oy + 0.371 * s * v[0] - s * v[2]];
    const r = n => Math.round(n * 10) / 10;
    const linea = (a, b, extra) => { const p = P(a), q = P(b); return '<line x1="' + r(p[0]) + '" y1="' + r(p[1]) + '" x2="' + r(q[0]) + '" y2="' + r(q[1]) + '" ' + extra + '/>'; };
    const texto = (p, t, extra) => '<text x="' + r(p[0]) + '" y="' + r(p[1]) + '" ' + (extra || '') + '>' + t + '</text>';
    const id = 'cb' + (++nCubo);
    let svg = '<svg viewBox="0 0 300 250" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" class="cubo-miller" role="img" aria-label="Cubo unitario con planos">';
    svg += '<defs><marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#16a34a"/></marker></defs>';
    // ejes
    [[1.42, 0, 0, 'x'], [0, 1.36, 0, 'y'], [0, 0, 1.38, 'z']].forEach(([x, y, z, n]) => {
      svg += linea([0, 0, 0], [x, y, z], 'stroke="#16a34a" stroke-width="1.3" marker-end="url(#' + id + ')"');
      const p = P([x, y, z]);
      svg += texto([p[0] + (n === 'x' ? -12 : n === 'y' ? 4 : 6), p[1] + (n === 'x' ? 4 : n === 'y' ? 14 : 4)], n, 'font-size="15" font-style="italic" fill="#16a34a"');
    });
    // aristas: las tres que salen del origen quedan ocultas (punteadas)
    const E = [];
    for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) {
      const va = [a & 1, (a >> 1) & 1, (a >> 2) & 1], vb = [b & 1, (b >> 1) & 1, (b >> 2) & 1];
      if (va.reduce((n, c, i) => n + (c !== vb[i]), 0) === 1) E.push([va, vb, a === 0]);
    }
    E.filter(e => e[2]).forEach(e => { svg += linea(e[0], e[1], 'stroke="#9ca3af" stroke-dasharray="4 3"'); });
    (f.planos || []).forEach((pl, i) => {
      const pts = pl.v.map(P);
      const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
      pts.sort((a, b) => Math.atan2(a[1] - cy, a[0] - cx) - Math.atan2(b[1] - cy, b[0] - cx));
      const col = pl.color || COLORES[i % COLORES.length];
      svg += '<polygon points="' + pts.map(p => r(p[0]) + ',' + r(p[1])).join(' ') + '" fill="' + col + '" fill-opacity="0.42" stroke="' + col + '" stroke-width="1.6" stroke-linejoin="round"/>';
      const pe = pl.en ? P(pl.en) : [cx, cy];
      if (pl.nombre) svg += texto([pe[0] - 5, pe[1] + 5], pl.nombre, 'font-size="15" font-weight="bold" fill="#1f2937"');
    });
    E.filter(e => !e[2]).forEach(e => { svg += linea(e[0], e[1], 'stroke="#374151" stroke-width="1.3"'); });
    (f.marcas || []).forEach(m => {
      const p = P(m.p);
      svg += '<circle cx="' + r(p[0]) + '" cy="' + r(p[1]) + '" r="2.6" fill="#111827"/>';
      svg += texto([p[0] + (m.dx === undefined ? 6 : m.dx), p[1] + (m.dy === undefined ? -6 : m.dy)], m.t, 'font-size="14" fill="#111827"');
    });
    return svg + '</svg>';
  }

  // ---------- Service worker (para estudiar sin internet) ----------
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  window.Semis = {
    MAPA, SECCIONES, FINALES, GUIA, VIDEOS, integrarGuia, guiaParaFinal, cubo, leer, guardar, borrarLocal, modificar, aprobada, desbloqueada, todasAprobadas, finalesDesbloqueados,
    modoLibre, registrarIntento, registrarFinalIntento, $, $$, el, barajar, pct, fecha, mate, param, cargarScripts,
    evaluar, numeroDe, cerca, formatoNum, CONSTANTES
  };
})();
