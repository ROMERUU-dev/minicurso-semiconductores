/* Lógica de cada página: portal, sección y ordinarios. */
(function () {
  'use strict';
  const S = window.Semis;
  const { el, $, mate, pct, fecha } = S;

  // ================= PORTAL =================
  function portal() {
    if (window.Cuenta) Cuenta.alActualizar(portal);
    const e = S.leer();
    const aprob = S.MAPA.filter(s => S.aprobada(s.id)).length;
    $('#avance').style.width = (aprob / S.MAPA.length * 100) + '%';
    $('#avanceTxt').textContent = aprob + ' de ' + S.MAPA.length + ' secciones aprobadas';

    const cont = $('#secciones'); cont.innerHTML = '';
    let unidad = '', rej = null;
    S.MAPA.forEach((s, i) => {
      if (s.unidad !== unidad) {
        unidad = s.unidad;
        cont.appendChild(el('div', { class: 'unidad-tit', text: unidad }));
        rej = el('div', { class: 'rejilla' }); cont.appendChild(rej);
      }
      const p = e.progreso[s.id];
      const ok = S.aprobada(s.id), abierta = S.desbloqueada(s.id);
      const est = ok ? el('span', { class: 'estado ok', text: '✓ ' + pct(p.mejor) })
        : abierta ? el('span', { class: 'estado go', text: e.lecturas[s.id] ? 'En curso' : 'Disponible' })
          : el('span', { class: 'estado lock', text: '🔒' });
      rej.appendChild(el(abierta ? 'a' : 'div', {
        class: 'tarjeta' + (ok ? ' aprobada' : '') + (abierta ? '' : ' bloqueada'),
        href: abierta ? 'seccion.html?s=' + s.id : null
      }, [
        est,
        el('span', { class: 'num', text: 'Sección ' + (i + 1) }),
        el('span', { class: 'tt', text: s.titulo }),
        el('span', { class: 'meta', text: ok ? 'Aprobada · ' + p.intentos + (p.intentos === 1 ? ' intento' : ' intentos')
          : abierta ? (p ? 'Mejor: ' + pct(p.mejor) + ' · necesitas 80 %' : 'Lectura · actividades · test')
            : 'Aprueba la sección ' + i + ' para abrirla' })
      ]));
    });

    const fin = $('#finales'); fin.innerHTML = '';
    const abiertos = S.finalesDesbloqueados();
    [['vf', 'Ordinario · Falso o verdadero', '50 afirmaciones de todo el curso, 60 min. Como el examen sorpresa.'],
     ['normal', 'Ordinario · Examen escrito', 'Definiciones, explicaciones y cálculos, 120 min. Te autocalificas las abiertas.']]
      .forEach(([k, t, d]) => {
        const h = (e.finales[k] || [])[0];
        fin.appendChild(el(abiertos ? 'a' : 'div', { class: 'tarjeta final-card' + (abiertos ? '' : ' bloqueada'), href: abiertos ? 'final.html?f=' + k : null }, [
          el('span', { class: 'estado ' + (abiertos ? 'go' : 'lock'), text: abiertos ? (h ? 'Último: ' + pct(h.fraccion) : 'Disponible') : '🔒' }),
          el('span', { class: 'num', text: 'Examen final' }),
          el('span', { class: 'tt', text: t }),
          el('span', { class: 'meta', text: abiertos ? d : 'Se abre al aprobar las 12 secciones (o activa el modo libre).' })
        ]));
      });

    const libre = $('#modoLibre');
    libre.checked = S.modoLibre();
    libre.onchange = () => { S.modificar(x => { x.ajustes.libre = libre.checked; }); portal(); };

    $('#exportar').onclick = () => {
      const blob = new Blob([JSON.stringify(S.leer(), null, 1)], { type: 'application/json' });
      const a = el('a', { href: URL.createObjectURL(blob), download: 'progreso-semiconductores.json' });
      document.body.appendChild(a); a.click(); a.remove();
    };
    $('#importar').onchange = (ev) => {
      const f = ev.target.files[0]; if (!f) return;
      f.text().then(t => { const j = JSON.parse(t); if (!j.progreso) throw new Error(); S.guardar(j); portal(); alert('Progreso importado.'); })
        .catch(() => alert('Ese archivo no es un progreso válido.'));
    };
    $('#reiniciar').onclick = () => {
      const enCuenta = window.Cuenta && Cuenta.dentro() ? ' También se borra de tu cuenta.' : '';
      if (confirm('¿Borrar todo tu progreso (tests aprobados e intentos)?' + enCuenta + ' Tus pizarras no se borran.')) { S.guardar({ reinicio: new Date().toISOString() }); portal(); }
    };
  }

  // ================= SECCIÓN =================
  function seccion() {
    const id = S.param('s') || 's01';
    const idx = S.MAPA.findIndex(s => s.id === id);
    const info = S.MAPA[idx];
    const main = $('#principal');
    if (!info) { main.innerHTML = '<p>Sección no encontrada. <a href="index.html">Volver al portal</a></p>'; return; }
    document.body.dataset.pizarra = 'seccion:' + id;
    $('#tituloBarra').textContent = (idx + 1) + '. ' + info.titulo;
    document.title = info.titulo + ' · Semiconductores';

    if (!S.desbloqueada(id)) {
      if (window.Cuenta) Cuenta.alActualizar(() => { if (S.desbloqueada(id)) location.reload(); });
      const prev = S.MAPA[idx - 1];
      main.innerHTML = '';
      main.appendChild(el('div', { class: 'candado' }, [
        el('div', { class: 'ico', text: '🔒' }),
        el('h2', { text: 'Sección bloqueada' }),
        el('p', { html: 'Para abrirla aprueba el test de <b>' + (idx) + '. ' + prev.titulo + '</b> con 80 % o más.' }),
        el('div', { class: 'fila', style: 'justify-content:center' }, [
          el('a', { class: 'btn primario', href: 'seccion.html?s=' + prev.id, text: 'Ir a la sección ' + idx }),
          el('a', { class: 'btn', href: 'index.html', text: 'Portal' })
        ])
      ]));
      return;
    }

    S.cargarScripts(['data/' + id + '.js', 'data/guia_' + id + '.js', 'data/videos.js']).then(() => {
      const sec = S.SECCIONES[id];
      if (!sec) { main.innerHTML = '<p>No se pudo cargar el contenido de esta sección.</p>'; return; }
      pintarSeccion(S.integrarGuia(sec), idx);
    });
  }

  // Videos de la sección: reproductor + índice de temas que salta al minuto.
  function minSeg(s) { s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function bloqueVideos(lista) {
    // Un solo reproductor y la lista de videos de la sección (uno por subsección del libro).
    const uno = lista.length === 1;
    const vid = el('video', { controls: '', playsinline: '', preload: 'metadata' });
    const titulo = el('h3');
    const temas = el('ol', { class: 'temas-video' });
    const menu = el('ol', { class: 'lista-videos' });
    let actual = -1;
    function reproduce() { const p = vid.play(); if (p && p.catch) p.catch(() => {}); }
    function elegir(i, reproducir) {
      if (i !== actual) {
        actual = i;
        const v = lista[i];
        vid.poster = v.poster || '';
        vid.src = v.src;
        titulo.textContent = v.titulo + (v.duracion ? ' · ' + minSeg(v.duracion) : '');
        const caps = v.capitulos || [];
        temas.replaceChildren(...(caps.length > 1 ? caps : []).map(([t, nombre]) => el('li', {}, [
          el('button', { type: 'button', onclick: () => { vid.currentTime = t; reproduce(); } }, [
            el('span', { class: 'min', text: minSeg(t) }), ' ' + nombre
          ])
        ])));
        menu.querySelectorAll('button').forEach((b, k) => b.classList.toggle('activo', k === i));
      }
      if (reproducir) reproduce();
    }
    lista.forEach((v, i) => menu.appendChild(el('li', {}, [
      el('button', { type: 'button', onclick: () => { elegir(i, true); vid.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }, [
        el('span', { class: 'num', text: String(i + 1) }),
        el('span', { class: 'nom', text: v.titulo }),
        el('span', { class: 'min', text: v.duracion ? minSeg(v.duracion) : '' })
      ])
    ])));
    vid.addEventListener('ended', () => { if (actual + 1 < lista.length) elegir(actual + 1, true); });
    elegir(0, false);
    const total = lista.reduce((s, v) => s + (v.duracion || 0), 0);
    return el('section', { class: 'videos' }, [
      el('div', { class: 'chica', style: 'margin-top:14px;font-weight:700',
        text: uno ? 'VIDEO DE ESTA SECCIÓN' : lista.length + ' VIDEOS DE ESTA SECCIÓN · ' + Math.round(total / 60) + ' MIN' }),
      el('div', { class: 'video-sec' }, [titulo, vid, temas, uno ? null : menu])
    ]);
  }

  function pintarSeccion(sec, idx) {
    const main = $('#principal');
    main.innerHTML = '';
    const estado = S.leer();
    const cab = el('header', { class: 'cabecera-sec' }, [
      el('div', { class: 'chica', text: sec.unidad || S.MAPA[idx].unidad }),
      el('h1', { text: (idx + 1) + '. ' + sec.titulo }),
      el('div', {}, [el('span', { class: 'libro', text: '📖 ' + (sec.libro || '') }), el('span', { class: 'chica', text: '≈ ' + (sec.minutos || 30) + ' min' })])
    ]);
    main.appendChild(cab);

    const tabs = el('nav', { class: 'pasos' });
    const vistas = {};
    const nombres = [['lectura', '1 · Lectura'], ['actividades', '2 · Actividades'], ['test', '3 · Test']];
    nombres.forEach(([k, t]) => {
      tabs.appendChild(el('button', { type: 'button', 'data-v': k, html: t, onclick: () => ir(k) }));
      vistas[k] = el('div', { class: 'oculto' });
    });
    main.appendChild(tabs);
    Object.values(vistas).forEach(v => main.appendChild(v));

    function marcarTabs() {
      const e = S.leer();
      tabs.querySelector('[data-v=lectura]').innerHTML = '1 · Lectura' + (e.lecturas[sec.id] ? ' <span class="ok">✓</span>' : '');
      tabs.querySelector('[data-v=test]').innerHTML = '3 · Test' + (S.aprobada(sec.id) ? ' <span class="ok">✓</span>' : '');
    }
    function ir(k) {
      Object.entries(vistas).forEach(([n, v]) => v.classList.toggle('oculto', n !== k));
      tabs.querySelectorAll('button').forEach(b => b.classList.toggle('activo', b.dataset.v === k));
      history.replaceState(null, '', '?s=' + sec.id + '#' + k);
      window.scrollTo({ top: 0 });
    }

    // --- Lectura
    const L = vistas.lectura;
    const videos = S.VIDEOS[sec.id];
    if (videos && videos.length) L.appendChild(bloqueVideos(videos));
    if (sec.objetivos && sec.objetivos.length) {
      L.appendChild(el('div', { class: 'chica', style: 'margin-top:14px;font-weight:700', text: 'AL TERMINAR PODRÁS' }));
      L.appendChild(el('ul', { class: 'objetivos' }, sec.objetivos.map(o => el('li', { html: o }))));
    }
    const art = el('article', { class: 'lectura', html: sec.lectura });
    L.appendChild(art);
    const marcas = Array.from(art.querySelectorAll('mark'));
    if (marcas.length) {
      L.appendChild(el('div', { class: 'subrayado-resumen' }, [
        el('h3', { text: '✎ Lo subrayado (repásalo antes del test)' }),
        el('ol', {}, marcas.map(m => el('li', { html: m.innerHTML })))
      ]));
    }
    L.appendChild(el('div', { class: 'fila', style: 'margin:22px 0' }, [
      el('button', { class: 'btn primario', text: 'Terminé la lectura → Actividades', onclick: () => {
        S.modificar(e => { e.lecturas[sec.id] = true; }); marcarTabs(); ir('actividades');
      } })
    ]));

    // --- Actividades
    const A = vistas.actividades;
    const contA = el('div', { style: 'margin-top:14px' });
    A.appendChild(contA);
    window.Actividades.montar(contA, sec.actividades);
    A.appendChild(el('div', { class: 'fila', style: 'margin:10px 0 22px' }, [
      el('button', { class: 'btn primario', text: 'Listo → Test', onclick: () => ir('test') })
    ]));

    // --- Test
    const T = vistas.test;
    function portadaTest() {
      T.innerHTML = '';
      const p = S.leer().progreso[sec.id];
      const t = sec.test;
      T.appendChild(el('div', { class: 'actividad', style: 'margin-top:14px' }, [
        el('h3', { text: 'Test de la sección' }),
        el('p', { html: t.preguntas + ' preguntas al azar de un banco de ' + t.banco.length + '. Para desbloquear la siguiente sección necesitas <b>' + pct(t.aprobar) + '</b>. Cada intento sortea preguntas distintas.' }),
        p ? el('p', { class: 'chica', text: 'Intentos: ' + p.intentos + ' · mejor: ' + pct(p.mejor) + (p.aprobado ? ' · ✓ aprobada' : '') }) : null,
        el('p', { class: 'chica', text: 'Usa la pizarra (✎) para hacer los cálculos; la calculadora está en el botón 🧮.' }),
        el('button', { class: 'btn primario', text: p ? 'Nuevo intento' : 'Comenzar test', onclick: iniciarTest })
      ]));
    }
    function iniciarTest() {
      T.innerHTML = '';
      const zona = el('div', { style: 'margin-top:10px' });
      T.appendChild(zona);
      window.Examen.montar(zona, {
        conf: sec.test,
        onTerminar: (r) => {
          S.registrarIntento(sec.id, r.fraccion, r.umbral);
          marcarTabs();
          const sig = S.MAPA[idx + 1];
          const acciones = el('div', { class: 'fila', style: 'justify-content:center;margin-top:10px' });
          if (r.paso) {
            r.caja.appendChild(el('p', { text: sig ? 'Se desbloqueó la sección ' + (idx + 2) + ': ' + sig.titulo + '.' : '¡Terminaste las 12 secciones! Ya puedes presentar los ordinarios.' }));
            acciones.appendChild(el('a', { class: 'btn verde', href: sig ? 'seccion.html?s=' + sig.id : 'index.html', text: sig ? 'Siguiente sección →' : 'Ir a los ordinarios →' }));
          } else {
            r.caja.appendChild(el('p', { text: 'Revisa abajo las explicaciones de las que fallaste, vuelve a la lectura y reintenta.' }));
            acciones.appendChild(el('button', { class: 'btn', text: 'Repasar la lectura', onclick: () => ir('lectura') }));
          }
          acciones.appendChild(el('button', { class: 'btn primario', text: 'Nuevo intento', onclick: iniciarTest }));
          r.caja.appendChild(acciones);
        }
      });
    }
    portadaTest();

    // --- Pie: navegación
    const prev = S.MAPA[idx - 1], sig = S.MAPA[idx + 1];
    main.appendChild(el('div', { class: 'fila', style: 'justify-content:space-between;margin-top:30px;border-top:1px solid var(--borde);padding-top:14px' }, [
      prev ? el('a', { class: 'btn', href: 'seccion.html?s=' + prev.id, text: '← ' + prev.titulo }) : el('span'),
      sig ? (S.desbloqueada(sig.id) ? el('a', { class: 'btn', href: 'seccion.html?s=' + sig.id, text: sig.titulo + ' →' })
        : el('span', { class: 'chica', text: '🔒 Siguiente: ' + sig.titulo })) : el('a', { class: 'btn', href: 'index.html', text: 'Portal' })
    ]));

    marcarTabs();
    mate(main);
    const h = location.hash.replace('#', '');
    ir(vistas[h] ? h : (estado.lecturas[sec.id] ? 'actividades' : 'lectura'));
  }

  // ================= ORDINARIOS =================
  function final() {
    const k = S.param('f') === 'normal' ? 'normal' : 'vf';
    document.body.dataset.pizarra = 'final:' + k;
    const main = $('#principal');
    if (!S.finalesDesbloqueados()) {
      main.innerHTML = '';
      main.appendChild(el('div', { class: 'candado' }, [
        el('div', { class: 'ico', text: '🔒' }), el('h2', { text: 'Ordinario bloqueado' }),
        el('p', { text: 'Se abre cuando apruebes las 12 secciones. Si ya te urge, activa el modo libre en el portal.' }),
        el('a', { class: 'btn primario', href: 'index.html', text: 'Volver al portal' })
      ]));
      return;
    }
    S.cargarScripts(['data/final_' + k + '.js'].concat(S.MAPA.map(s => 'data/guia_' + s.id + '.js'))).then(() => {
      const conf = S.FINALES[k];
      if (!conf) { main.innerHTML = '<p>No se pudo cargar el examen.</p>'; return; }
      if (!conf._conGuia) { conf._conGuia = true; conf.banco = conf.banco.concat(S.guiaParaFinal(k)); }
      $('#tituloBarra').textContent = conf.titulo;
      document.title = conf.titulo;
      portada(conf);
    });

    function portada(conf) {
      main.innerHTML = '';
      const hist = S.leer().finales[k] || [];
      const sel = conf.seleccion || {};
      const total = Object.values(sel).reduce((a, b) => a + b, 0);
      main.appendChild(el('h1', { text: conf.titulo }));
      main.appendChild(el('div', { class: 'actividad' }, [
        el('div', { html: conf.instrucciones || '' }),
        el('p', { html: '<b>' + total + ' preguntas</b> · ' + conf.minutos + ' minutos · aprobatorio ' + pct(conf.aprobar) + ' · banco de ' + conf.banco.length + ' preguntas (cada intento es distinto).' }),
        el('p', { class: 'chica', text: 'Se entrega solo cuando se acaba el tiempo. Abre la pizarra (✎) para tus cálculos.' }),
        el('button', { class: 'btn primario', text: 'Comenzar examen', onclick: () => empezar(conf) })
      ]));
      if (hist.length) {
        main.appendChild(el('h2', { text: 'Tus intentos' }));
        main.appendChild(el('table', { class: 'historial' }, [
          el('tr', {}, [el('th', { text: 'Fecha' }), el('th', { text: 'Calificación' }), el('th', { text: 'Resultado' }), el('th', { text: 'Temas a repasar' })])
        ].concat(hist.map(h => el('tr', {}, [
          el('td', { text: fecha(h.fecha) }), el('td', { text: pct(h.fraccion) }), el('td', { text: h.paso ? '✓ Aprobado' : '✗ No aprobado' }),
          el('td', { text: (h.temas || []).join(', ') || '—' })
        ])))));
      }
      mate(main);
    }

    function empezar(conf) {
      main.innerHTML = '';
      main.appendChild(el('h1', { text: conf.titulo }));
      const zona = el('div'); main.appendChild(zona);
      window.Examen.montar(zona, {
        conf, minutos: conf.minutos,
        onTerminar: (r) => {
          const cuenta = {};
          r.malas.forEach(q => { if (q.tema) cuenta[q.tema] = (cuenta[q.tema] || 0) + 1; });
          const temas = Object.entries(cuenta).sort((a, b) => b[1] - a[1]).map(([t]) => t);
          S.registrarFinalIntento(k, { fraccion: r.fraccion, paso: r.paso, temas: temas.map(t => (S.MAPA.findIndex(s => s.id === t) + 1) + '') });
          if (temas.length) {
            r.caja.appendChild(el('p', { html: '<b>Dónde fallaste más:</b>' }));
            r.caja.appendChild(el('div', { class: 'fila', style: 'justify-content:center' }, temas.slice(0, 6).map(t => {
              const i = S.MAPA.findIndex(s => s.id === t);
              return el('a', { class: 'btn suave', href: 'seccion.html?s=' + t, text: (i + 1) + '. ' + S.MAPA[i].titulo + ' (' + cuenta[t] + ')' });
            })));
          }
          r.caja.appendChild(el('div', { class: 'fila', style: 'justify-content:center;margin-top:10px' }, [
            el('button', { class: 'btn primario', text: 'Otro intento', onclick: () => portada(conf) }),
            el('a', { class: 'btn', href: 'index.html', text: 'Portal' })
          ]));
        }
      });
    }
  }

  window.Paginas = { portal, seccion, final };
})();
