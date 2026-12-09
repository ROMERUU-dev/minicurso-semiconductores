/* Pizarra para Apple Pencil: trazos vectoriales con presión, rechazo de palma,
   varias hojas por página, borrador de trazo, deshacer/rehacer y calculadora. */
(function () {
  'use strict';
  const { el, evaluar, formatoNum } = window.Semis;

  const ANCHO_L = 1000, ALTO_L = 2400;   // sistema lógico de la hoja
  const COLORES = ['#1c2430', '#1f4e8c', '#c0392b', '#1d7a46'];
  const GROSORES = [2.2, 3.6, 6];
  const FONDOS = ['cuadricula', 'renglones', 'blanco'];

  let pagina = null;            // { hojas: [{trazos: []}], actual: 0 }
  let clavePagina = '';
  let herramienta = 'pluma', color = COLORES[0], grosor = 1, fondo = 0;
  let dedoMueve = false, dedoElegido = false, lapizVisto = false;
  let deshacer = [], rehacer = [];
  let escala = 1, dpr = 1;
  let trazo = null, idPuntero = null, pan = null;
  let panel, lienzo, hojaDiv, cv, ctx, vivo, vctx, etiquetaHoja, calcInp, calcRes, calcHist;
  let ans = 0, abierta = false;

  // ---------- Almacenamiento (IndexedDB con respaldo en localStorage) ----------
  let dbP = null;
  function db() {
    if (dbP) return dbP;
    dbP = new Promise((ok, mal) => {
      if (!window.indexedDB) return mal();
      const r = indexedDB.open('semis-pizarra', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('paginas');
      r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error);
    });
    return dbP;
  }
  function cargar(clave) {
    return db().then(d => new Promise((ok) => {
      const r = d.transaction('paginas').objectStore('paginas').get(clave);
      r.onsuccess = () => ok(r.result || null); r.onerror = () => ok(null);
    })).catch(() => { try { return JSON.parse(localStorage.getItem('piz:' + clave)); } catch (e) { return null; } });
  }
  let tGuardar = null;
  function guardar() {
    clearTimeout(tGuardar);
    tGuardar = setTimeout(() => {
      const copia = JSON.parse(JSON.stringify(pagina));
      db().then(d => { d.transaction('paginas', 'readwrite').objectStore('paginas').put(copia, clavePagina); })
        .catch(() => { try { localStorage.setItem('piz:' + clavePagina, JSON.stringify(copia)); } catch (e) {} });
    }, 500);
  }

  // ---------- Interfaz ----------
  function boton(txt, titulo, fn, cls) {
    return el('button', { type: 'button', class: cls || '', title: titulo, 'aria-label': titulo, html: txt, onclick: fn });
  }
  function construir() {
    const fab = el('button', { id: 'fabPizarra', type: 'button', html: '✎ Pizarra', onclick: abrir });
    document.body.appendChild(fab);

    const herr = el('div', { class: 'piz-herr' });
    const bPluma = boton('✎', 'Pluma', () => usar('pluma'));
    const bMarca = boton('▬', 'Resaltador', () => usar('marca'));
    const bBorra = boton('⌫', 'Borrador de trazo', () => usar('borrador'));
    bPluma.dataset.h = 'pluma'; bMarca.dataset.h = 'marca'; bBorra.dataset.h = 'borrador';
    herr.append(bPluma, bMarca, bBorra, el('span', { class: 'sep' }));
    COLORES.forEach(c => {
      const b = boton('<i style="background:' + c + '"></i>', 'Color', () => { color = c; if (herramienta === 'borrador') usar('pluma'); marcar(); }, 'color');
      b.dataset.c = c; herr.appendChild(b);
    });
    const bGros = boton('•', 'Grosor', () => { grosor = (grosor + 1) % GROSORES.length; marcar(); });
    bGros.id = 'pizGrosor';
    herr.append(bGros, el('span', { class: 'sep' }),
      boton('↶', 'Deshacer', hacerDeshacer), boton('↷', 'Rehacer', hacerRehacer), el('span', { class: 'sep' }),
      boton('◀', 'Hoja anterior', () => irHoja(pagina.actual - 1)));
    etiquetaHoja = el('span', { class: 'hoja', text: '1/1' });
    herr.append(etiquetaHoja, boton('▶', 'Hoja siguiente', () => irHoja(pagina.actual + 1)),
      boton('+', 'Hoja nueva', nuevaHoja), el('span', { class: 'sep' }));
    const bFondo = boton('▦', 'Fondo: cuadrícula / renglones / blanco', () => { fondo = (fondo + 1) % FONDOS.length; pintarFondo(); });
    const bDedo = boton('✋', 'El dedo mueve la hoja (activado) o dibuja (desactivado)', () => { dedoMueve = !dedoMueve; dedoElegido = true; marcar(); });
    bDedo.id = 'pizDedo';
    const bCalc = boton('🧮', 'Calculadora', () => { panel.classList.toggle('calc-abierta'); ajustar(); });
    herr.append(bFondo, bDedo, bCalc,
      boton('🗑', 'Borrar esta hoja', limpiarHoja),
      boton('✕', 'Cerrar pizarra', cerrar));

    cv = el('canvas'); vivo = el('canvas', { style: 'pointer-events:none' });
    hojaDiv = el('div', { class: 'fondo' });
    const capa = el('div', { style: 'position:relative' }, [hojaDiv, cv, vivo]);
    lienzo = el('div', { class: 'piz-lienzo' }, [capa]);
    lienzo._capa = capa;
    ctx = cv.getContext('2d'); vctx = vivo.getContext('2d');

    const tirador = el('div', { class: 'piz-tirador', title: 'Arrastra para cambiar el tamaño' });
    panel = el('aside', { id: 'pizarra', 'aria-label': 'Pizarra' }, [tirador, herr, lienzo, construirCalc()]);
    document.body.appendChild(panel);

    cv.addEventListener('pointerdown', abajo);
    cv.addEventListener('pointermove', mover);
    cv.addEventListener('pointerup', arriba);
    cv.addEventListener('pointercancel', arriba);
    cv.addEventListener('lostpointercapture', arriba);
    // Evita gestos de Safari (lupa, selección) sobre el lienzo
    ['touchstart', 'touchmove', 'gesturestart'].forEach(t => cv.addEventListener(t, e => e.preventDefault(), { passive: false }));

    let arr = null;
    tirador.addEventListener('pointerdown', e => { arr = { y: e.clientY, h: panel.getBoundingClientRect().height }; tirador.setPointerCapture(e.pointerId); });
    tirador.addEventListener('pointermove', e => {
      if (!arr) return;
      const h = Math.min(innerHeight * 0.9, Math.max(200, arr.h + (arr.y - e.clientY)));
      localStorage.setItem('piz:alto', String(Math.round(h / innerHeight * 100)));
      ajustar();
    });
    tirador.addEventListener('pointerup', () => { arr = null; });

    window.addEventListener('resize', () => { if (abierta) ajustar(); });
    marcar();
  }

  function construirCalc() {
    calcInp = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'p. ej. 0.0259*ln(1e17*5e15/ni^2)' });
    calcInp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); calcular(); } });
    calcRes = el('div', { class: 'res' });
    calcHist = el('div', { class: 'hist' });
    const teclas = [
      ['7'], ['8'], ['9'], ['÷', '/', 'op'], ['(', '(', 'op'], [')', ')', 'op'], ['^', '^', 'op'], ['←', 'BORRA', 'op'],
      ['4'], ['5'], ['6'], ['×', '*', 'op'], ['√', 'sqrt(', 'op'], ['ln', 'ln(', 'op'], ['exp', 'exp(', 'op'], ['C', 'LIMPIA', 'op'],
      ['1'], ['2'], ['3'], ['−', '-', 'op'], ['×10ⁿ', '*10^', 'op'], ['log', 'log(', 'op'], ['q', 'q', 'cte'], ['kT', 'kT', 'cte'],
      ['0'], ['.'], ['ans', 'ans', 'cte'], ['+', '+', 'op'], ['ni', 'ni', 'cte'], ['ε0', 'eps0', 'cte'], ['k', 'k', 'cte'], ['=', 'IGUAL', 'op']
    ];
    const rej = el('div', { class: 'teclas' });
    teclas.forEach(([t, v, cls]) => rej.appendChild(el('button', { type: 'button', class: cls || '', text: t, onclick: () => tecla(v || t) })));
    return el('div', { class: 'calc' }, [
      el('div', { class: 'pantalla' }, [calcInp]),
      calcRes, rej, calcHist,
      el('div', { class: 'chica', text: 'Constantes: q, k (eV/K), kT = 0.0259, ni = 1.5e10, eps0 (F/cm), h (eV·s), c (cm/s), NA, pi. ln = natural, log = base 10.' })
    ]);
  }
  function tecla(v) {
    if (v === 'IGUAL') return calcular();
    if (v === 'LIMPIA') { calcInp.value = ''; calcRes.textContent = ''; return; }
    if (v === 'BORRA') { calcInp.value = calcInp.value.slice(0, -1); return; }
    calcInp.value += v;
  }
  function calcular() {
    const txt = calcInp.value.trim(); if (!txt) return;
    try {
      const v = evaluar(txt, { ans });
      ans = v;
      calcRes.textContent = '= ' + formatoNum(v);
      calcHist.insertBefore(el('div', { text: txt + '  =  ' + formatoNum(v) }), calcHist.firstChild);
    } catch (e) { calcRes.textContent = '⚠ ' + e.message; }
  }

  function marcar() {
    panel.querySelectorAll('[data-h]').forEach(b => b.classList.toggle('sel', b.dataset.h === herramienta));
    panel.querySelectorAll('[data-c]').forEach(b => b.classList.toggle('sel', b.dataset.c === color && herramienta !== 'borrador'));
    const g = panel.querySelector('#pizGrosor'); g.textContent = ['•', '●', '⬤'][grosor];
    panel.querySelector('#pizDedo').classList.toggle('sel', dedoMueve);
  }
  function usar(h) { herramienta = h; marcar(); }

  // ---------- Geometría y dibujo ----------
  function ajustar() {
    const lado = innerWidth >= 1000;
    panel.classList.toggle('lado', lado); panel.classList.toggle('abajo', !lado);
    if (abierta) {
      if (lado) {
        const w = Math.round(Math.min(680, Math.max(380, innerWidth * 0.46)));
        document.body.style.setProperty('--pizarra-ancho', w + 'px');
        document.body.style.setProperty('--pizarra-alto', '0px');
      } else {
        const p = +(localStorage.getItem('piz:alto') || 55);
        const h = Math.round(innerHeight * p / 100);
        document.body.style.setProperty('--pizarra-alto', h + 'px');
        document.body.style.setProperty('--pizarra-ancho', '0px');
      }
    }
    requestAnimationFrame(redimensionar);
  }
  function redimensionar() {
    const cssW = lienzo.clientWidth;
    if (!cssW) return;
    escala = cssW / ANCHO_L;
    const cssH = Math.round(ALTO_L * escala);
    dpr = Math.min(window.devicePixelRatio || 1, Math.sqrt(11e6 / (cssW * cssH)));
    lienzo._capa.style.width = cssW + 'px'; lienzo._capa.style.height = cssH + 'px';
    [cv, hojaDiv].forEach(n => { n.style.width = cssW + 'px'; n.style.height = cssH + 'px'; });
    cv.width = Math.round(cssW * dpr); cv.height = Math.round(cssH * dpr);
    // El lienzo "vivo" solo cubre lo visible (ahorra memoria en iPad)
    vivo.style.width = cssW + 'px'; vivo.style.height = lienzo.clientHeight + 'px';
    vivo.width = Math.round(cssW * dpr); vivo.height = Math.round(lienzo.clientHeight * dpr);
    pintarFondo();
    redibujar();
  }
  function pintarFondo() {
    const s = 40 * escala, lin = '#dfe6f1';
    const f = FONDOS[fondo];
    hojaDiv.style.backgroundImage = f === 'cuadricula'
      ? 'linear-gradient(' + lin + ' 1px, transparent 1px), linear-gradient(90deg, ' + lin + ' 1px, transparent 1px)'
      : f === 'renglones' ? 'linear-gradient(transparent ' + (s - 1) + 'px, ' + lin + ' 1px)' : 'none';
    hojaDiv.style.backgroundSize = s + 'px ' + s + 'px';
  }
  function hoja() { return pagina.hojas[pagina.actual]; }

  function trazar(c, t, offY) {
    const p = t.p, n = p.length / 3, k = escala * dpr;
    const X = i => p[3 * i] * k, Y = i => (p[3 * i + 1] - (offY || 0)) * k, P = i => p[3 * i + 2];
    c.lineCap = 'round'; c.lineJoin = 'round';
    if (t.h === 'marca') {
      c.save(); c.globalAlpha = 0.33; c.strokeStyle = t.c; c.lineWidth = t.g * k;
      c.beginPath(); c.moveTo(X(0), Y(0));
      for (let i = 1; i < n - 1; i++) c.quadraticCurveTo(X(i), Y(i), (X(i) + X(i + 1)) / 2, (Y(i) + Y(i + 1)) / 2);
      if (n > 1) c.lineTo(X(n - 1), Y(n - 1)); else c.lineTo(X(0) + 0.1, Y(0));
      c.stroke(); c.restore();
      return;
    }
    c.strokeStyle = t.c; c.fillStyle = t.c;
    const w = i => t.g * k * (0.35 + 0.95 * P(i));
    if (n === 1) { c.beginPath(); c.arc(X(0), Y(0), w(0) / 2, 0, 7); c.fill(); return; }
    let mx = X(0), my = Y(0);
    for (let i = 1; i < n; i++) {
      const nx = i < n - 1 ? (X(i) + X(i + 1)) / 2 : X(i), ny = i < n - 1 ? (Y(i) + Y(i + 1)) / 2 : Y(i);
      c.beginPath(); c.lineWidth = (w(i - 1) + w(i)) / 2;
      c.moveTo(mx, my); c.quadraticCurveTo(X(i), Y(i), nx, ny); c.stroke();
      mx = nx; my = ny;
    }
  }
  function redibujar() {
    if (!pagina) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    hoja().trazos.forEach(t => trazar(ctx, t));
    etiquetaHoja.textContent = (pagina.actual + 1) + '/' + pagina.hojas.length;
  }

  function aLogico(e) {
    const r = cv.getBoundingClientRect();
    return [(e.clientX - r.left) / escala, (e.clientY - r.top) / escala];
  }
  function presion(e) {
    if (e.pointerType === 'pen') return e.pressure || 0.5;
    return 0.55;
  }

  function abajo(e) {
    if (e.pointerType === 'pen' && !lapizVisto) { lapizVisto = true; if (!dedoElegido) { dedoMueve = true; marcar(); } }
    if (e.pointerType === 'pen') pan = null;                       // el lápiz manda sobre la palma
    if (e.pointerType === 'touch') {
      if (trazo && trazo.tipoPuntero === 'pen') return;          // rechazo de palma
      if (lapizVisto && (e.width > 45 || e.height > 45)) return;  // contacto ancho = palma
      if (dedoMueve) { pan = { id: e.pointerId, y: e.clientY, x: e.clientX, st: lienzo.scrollTop, sl: lienzo.scrollLeft }; cv.setPointerCapture(e.pointerId); return; }
    }
    if (idPuntero !== null) return;
    e.preventDefault();
    idPuntero = e.pointerId;
    cv.setPointerCapture(e.pointerId);
    const [x, y] = aLogico(e);
    if (herramienta === 'borrador') { borrarEn(x, y); trazo = { borrando: true, tipoPuntero: e.pointerType }; return; }
    trazo = {
      h: herramienta, c: herramienta === 'marca' ? '#ffd60a' : color,
      g: herramienta === 'marca' ? 22 : GROSORES[grosor], p: [], tipoPuntero: e.pointerType, offY: lienzo.scrollTop / escala
    };
    vivo.style.top = lienzo.scrollTop + 'px';
    agregar(e);
    pintarVivo();
  }
  function agregar(e) {
    const lista = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    (lista.length ? lista : [e]).forEach(ev => {
      const [x, y] = aLogico(ev);
      trazo.p.push(Math.round(x * 10) / 10, Math.round(y * 10) / 10, Math.round(presion(ev) * 100) / 100);
    });
  }
  function mover(e) {
    if (pan && e.pointerId === pan.id) {
      lienzo.scrollTop = pan.st - (e.clientY - pan.y);
      lienzo.scrollLeft = pan.sl - (e.clientX - pan.x);
      return;
    }
    if (e.pointerId !== idPuntero || !trazo) return;
    e.preventDefault();
    if (trazo.borrando) { const [x, y] = aLogico(e); borrarEn(x, y); return; }
    agregar(e);
    pintarVivo();
  }
  function pintarVivo() {
    vctx.clearRect(0, 0, vivo.width, vivo.height);
    trazar(vctx, trazo, trazo.offY);
  }
  function arriba(e) {
    if (pan && e.pointerId === pan.id) { pan = null; return; }
    if (e.pointerId !== idPuntero) return;
    idPuntero = null;
    const t = trazo; trazo = null;
    vctx.clearRect(0, 0, vivo.width, vivo.height);
    if (!t || t.borrando || !t.p.length) { if (t && t.borrando) guardar(); return; }
    const limpio = { h: t.h, c: t.c, g: t.g, p: t.p };
    hoja().trazos.push(limpio);
    trazar(ctx, limpio);
    deshacer.push({ t: 'add', trazo: limpio }); rehacer = [];
    guardar();
  }

  function distSeg(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay, L = dx * dx + dy * dy;
    let u = L ? ((px - ax) * dx + (py - ay) * dy) / L : 0; u = Math.max(0, Math.min(1, u));
    const qx = ax + u * dx - px, qy = ay + u * dy - py;
    return Math.sqrt(qx * qx + qy * qy);
  }
  function borrarEn(x, y) {
    const tr = hoja().trazos, R = 14, quitados = [];
    for (let i = tr.length - 1; i >= 0; i--) {
      const p = tr[i].p, n = p.length / 3, rad = R + tr[i].g / 2;
      let toca = false;
      for (let j = 0; j < n && !toca; j++) {
        const j2 = Math.min(j + 1, n - 1);
        if (distSeg(x, y, p[3 * j], p[3 * j + 1], p[3 * j2], p[3 * j2 + 1]) < rad) toca = true;
      }
      if (toca) quitados.push({ i, trazo: tr.splice(i, 1)[0] });
    }
    if (quitados.length) { deshacer.push({ t: 'borrar', quitados }); rehacer = []; redibujar(); }
  }

  function hacerDeshacer() {
    const op = deshacer.pop(); if (!op) return;
    const tr = hoja().trazos;
    if (op.t === 'add') { const i = tr.lastIndexOf(op.trazo); if (i >= 0) tr.splice(i, 1); }
    else if (op.t === 'borrar') op.quitados.slice().reverse().forEach(q => tr.splice(q.i, 0, q.trazo));
    else if (op.t === 'limpiar') hoja().trazos = op.trazos;
    rehacer.push(op); redibujar(); guardar();
  }
  function hacerRehacer() {
    const op = rehacer.pop(); if (!op) return;
    const tr = hoja().trazos;
    if (op.t === 'add') tr.push(op.trazo);
    else if (op.t === 'borrar') op.quitados.forEach(q => { const i = tr.indexOf(q.trazo); if (i >= 0) tr.splice(i, 1); });
    else if (op.t === 'limpiar') hoja().trazos = [];
    deshacer.push(op); redibujar(); guardar();
  }
  function limpiarHoja() {
    if (!hoja().trazos.length) return;
    if (!confirm('¿Borrar todo lo de esta hoja? (Se puede deshacer mientras no cambies de hoja.)')) return;
    deshacer.push({ t: 'limpiar', trazos: hoja().trazos }); rehacer = [];
    hoja().trazos = []; redibujar(); guardar();
  }
  function irHoja(i) {
    if (i < 0 || i >= pagina.hojas.length) return;
    pagina.actual = i; deshacer = []; rehacer = []; lienzo.scrollTop = 0; redibujar(); guardar();
  }
  function nuevaHoja() {
    pagina.hojas.push({ trazos: [] }); irHoja(pagina.hojas.length - 1);
  }

  // ---------- Abrir / cerrar ----------
  function abrir() {
    abierta = true;
    document.body.classList.add('con-pizarra');
    ajustar();
  }
  function cerrar() {
    abierta = false;
    document.body.classList.remove('con-pizarra');
    document.body.style.setProperty('--pizarra-ancho', '0px');
    document.body.style.setProperty('--pizarra-alto', '0px');
  }

  function iniciar() {
    construir();
    clavePagina = (location.pathname.split('/').pop() || 'index.html') + location.search;
    cargar(clavePagina).then(p => {
      pagina = p && p.hojas && p.hojas.length ? p : { hojas: [{ trazos: [] }], actual: 0 };
      if (pagina.actual >= pagina.hojas.length) pagina.actual = 0;
      redibujar();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();

  window.Pizarra = { abrir, cerrar };
})();
