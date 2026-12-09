/* Motor de exámenes: test de sección y ordinarios. */
(function () {
  'use strict';
  const { el, barajar, mate, numeroDe, cerca, formatoNum, pct, cubo } = window.Semis;

  // Sortea preguntas: por tipo (seleccion) o N al azar; revuelve opciones.
  function sortear(conf) {
    let elegidas = [];
    if (conf.seleccion) {
      for (const tipo in conf.seleccion) {
        const del_tipo = conf.banco.filter(q => q.tipo === tipo);
        elegidas = elegidas.concat(barajar(del_tipo).slice(0, conf.seleccion[tipo]));
      }
      // Agrupa como examen escrito: abiertas, opción, V/F, numéricas
      const orden = { abierta: 0, opcion: 1, vf: 2, numerica: 3 };
      elegidas = barajar(elegidas).sort((a, b) => orden[a.tipo] - orden[b.tipo]);
    } else if (conf.enOrden) {
      elegidas = conf.banco.slice();
    } else {
      elegidas = barajar(conf.banco).slice(0, conf.preguntas || 10);
    }
    return elegidas.map(q => {
      const c = Object.assign({}, q);
      if (q.tipo === 'opcion') {
        const idx = barajar(q.opciones.map((_, i) => i));
        c.opciones = idx.map(i => q.opciones[i]);
        c.correcta = idx.indexOf(q.correcta);
      }
      return c;
    });
  }

  const ETIQUETA = { vf: 'Falso o verdadero', opcion: 'Opción múltiple', numerica: 'Cálculo', abierta: 'Respuesta abierta' };

  /**
   * Monta un examen en `cont`.
   * opts: { conf, titulo, minutos, onTerminar(resultado), pieInicio }
   */
  function montar(cont, opts) {
    const preguntas = sortear(opts.conf);
    const estado = preguntas.map(() => ({ resp: null, auto: null }));
    let entregado = false, temporizador = null, fin = null;

    cont.innerHTML = '';
    const marcador = el('div', { class: 'marcador' }, [
      el('span', { class: 'cuenta', text: '0 / ' + preguntas.length + ' contestadas' }),
      el('span', { class: 'reloj' })
    ]);
    cont.appendChild(marcador);

    const lista = el('div');
    preguntas.forEach((q, i) => lista.appendChild(tarjetaPregunta(q, i)));
    cont.appendChild(lista);

    const zonaFinal = el('div', { class: 'fila', style: 'margin:18px 0' }, [
      el('button', { class: 'btn primario', text: 'Entregar', onclick: () => entregar(false) })
    ]);
    cont.appendChild(zonaFinal);
    const zonaVeredicto = el('div');
    cont.appendChild(zonaVeredicto);
    mate(cont);

    if (opts.minutos) {
      fin = Date.now() + opts.minutos * 60000;
      const reloj = marcador.querySelector('.reloj');
      const tic = () => {
        const s = Math.max(0, Math.round((fin - Date.now()) / 1000));
        reloj.textContent = '⏱ ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
        reloj.classList.toggle('poco', s < 300);
        if (s === 0) { clearInterval(temporizador); entregar(true); }
      };
      tic(); temporizador = setInterval(tic, 1000);
    }

    function contar() {
      const n = estado.filter(e => e.resp !== null && e.resp !== '').length;
      marcador.querySelector('.cuenta').textContent = n + ' / ' + preguntas.length + ' contestadas';
    }

    function tarjetaPregunta(q, i) {
      const caja = el('div', { class: 'pregunta', id: 'q' + i });
      caja.appendChild(el('div', { class: 'cab' }, [
        el('span', { class: 'nq', text: (i + 1) + '.' }),
        el('div', { class: 'txt' }, [
          el('div', { class: 'etq' }, [
            document.createTextNode(ETIQUETA[q.tipo] || ''),
            q.guia ? el('span', { class: 'insignia-guia', text: 'Guía del final · ' + q.guia.replace(/^T/, 'teoría ').replace(/^P/, 'problema ') }) : null
          ]),
          el('div', { html: q.texto }),
          q.figura ? el('div', { class: 'figura-q', html: cubo(q.figura) }) : null
        ])
      ]));
      const zona = el('div', { class: 'zona' });
      if (q.tipo === 'vf') {
        const b = (val, txt) => el('button', {
          text: txt, onclick: (ev) => {
            if (entregado) return;
            estado[i].resp = val;
            zona.querySelectorAll('button').forEach(x => x.classList.remove('sel'));
            ev.currentTarget.classList.add('sel'); contar();
          }
        });
        zona.appendChild(el('div', { class: 'vf' }, [b(true, 'Verdadero'), b(false, 'Falso')]));
      } else if (q.tipo === 'opcion') {
        const grupo = el('div', { class: 'opciones' });
        const nombre = 'q' + i + '_' + Math.random().toString(36).slice(2);
        q.opciones.forEach((op, j) => {
          const lab = el('label', {}, [
            el('input', { type: 'radio', name: nombre, onchange: () => {
              if (entregado) return;
              estado[i].resp = j;
              grupo.querySelectorAll('label').forEach(x => x.classList.remove('sel'));
              lab.classList.add('sel'); contar();
            } }),
            el('span', { html: op })
          ]);
          grupo.appendChild(lab);
        });
        zona.appendChild(grupo);
      } else if (q.tipo === 'numerica') {
        const inp = el('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'p. ej. 1.5e10 o 2.3×10^-4',
          oninput: () => { estado[i].resp = inp.value; contar(); vista(); } });
        const prev = el('span', { class: 'chica' });
        function vista() { const v = numeroDe(inp.value); prev.textContent = inp.value && isFinite(v) ? '= ' + formatoNum(v) : ''; }
        zona.appendChild(el('div', { class: 'entrada-num' }, [inp, el('b', { text: q.unidades || '' }), prev]));
      } else if (q.tipo === 'abierta') {
        const ta = el('textarea', { placeholder: 'Escribe tu respuesta (con el Apple Pencil puedes escribir a mano aquí con Garabato/Scribble).',
          oninput: () => { estado[i].resp = ta.value; contar(); } });
        zona.appendChild(ta);
        zona.appendChild(el('button', { type: 'button', class: 'btn suave', style: 'margin-top:8px', text: '✎ Prefiero contestarla a mano en la pizarra', onclick: (ev) => {
          if (entregado) return;
          if (!ta.value) { ta.value = '(contestada a mano en la pizarra)'; estado[i].resp = ta.value; contar(); }
          ev.currentTarget.textContent = '✓ Marcada como contestada en la pizarra';
          if (window.Pizarra) window.Pizarra.abrir();
        } }));
      }
      caja.appendChild(zona);
      caja.appendChild(el('div', { class: 'salida' }));
      return caja;
    }

    function calificar() {
      let puntos = 0, total = 0, pendientes = 0;
      preguntas.forEach((q, i) => {
        const peso = q.puntos || 1; total += peso;
        const e = estado[i];
        if (q.tipo === 'abierta') {
          if (e.auto === null) pendientes++;
          else puntos += peso * e.auto;
        } else if (e.ok) puntos += peso;
      });
      return { puntos, total, fraccion: total ? puntos / total : 0, pendientes };
    }

    function entregar(porTiempo) {
      if (entregado) return;
      const sinContestar = estado.filter(e => e.resp === null || e.resp === '').length;
      if (!porTiempo && sinContestar > 0 && !confirm('Te faltan ' + sinContestar + ' preguntas sin contestar. ¿Entregar de todos modos?')) return;
      entregado = true;
      if (temporizador) clearInterval(temporizador);
      zonaFinal.classList.add('oculto');
      cont.querySelectorAll('input, textarea').forEach(x => x.setAttribute('readonly', ''));
      cont.querySelectorAll('.opciones input').forEach(x => x.disabled = true);

      preguntas.forEach((q, i) => {
        const caja = cont.querySelector('#q' + i), salida = caja.querySelector('.salida'), e = estado[i];
        if (q.tipo === 'abierta') {
          salida.appendChild(el('div', { class: 'modelo', html: '<b>Respuesta modelo:</b> ' + q.modelo }));
          const ae = el('div', { class: 'autoeval' }, [el('span', { class: 'chica', text: 'Compárala y califícate:' })]);
          [['La tenía', 1], ['A medias', 0.5], ['No la tenía', 0]].forEach(([t, v]) => {
            ae.appendChild(el('button', { text: t, onclick: (ev) => {
              e.auto = v; ae.querySelectorAll('button').forEach(b => b.classList.remove('sel'));
              ev.currentTarget.classList.add('sel');
              caja.classList.toggle('bien', v === 1); caja.classList.toggle('mal', v === 0);
              mostrarVeredicto();
            } }));
          });
          salida.appendChild(ae);
          if (q.nota) salida.appendChild(el('div', { class: 'nota-guia', html: '<b>⚠ Ojo con la guía.</b> ' + q.nota }));
          return;
        }
        let ok = false, tu = '', correcta = '';
        if (q.tipo === 'vf') {
          ok = e.resp === q.respuesta;
          tu = e.resp === null ? 'sin contestar' : (e.resp ? 'Verdadero' : 'Falso');
          correcta = q.respuesta ? 'Verdadero' : 'Falso';
        } else if (q.tipo === 'opcion') {
          ok = e.resp === q.correcta;
          caja.querySelectorAll('.opciones label').forEach((lab, j) => {
            if (j === q.correcta) lab.style.borderColor = 'var(--verde)';
            else if (j === e.resp) lab.style.borderColor = 'var(--rojo)';
          });
        } else if (q.tipo === 'numerica') {
          const v = numeroDe(e.resp);
          ok = cerca(v, q.respuesta, q.tolerancia);
          tu = e.resp ? formatoNum(v) : 'sin contestar';
          correcta = formatoNum(q.respuesta) + ' ' + (q.unidades || '');
        }
        e.ok = ok;
        caja.classList.add(ok ? 'bien' : 'mal');
        let html = '<b>' + (ok ? '✓ Correcta.' : '✗ Incorrecta.') + '</b> ';
        if (!ok && q.tipo !== 'opcion') html += 'Tu respuesta: ' + tu + '. Correcta: <b>' + correcta + '</b>. ';
        html += q.explicacion || '';
        salida.appendChild(el('div', { class: 'resultado', html }));
        if (q.nota) salida.appendChild(el('div', { class: 'nota-guia', html: '<b>⚠ Ojo con la guía.</b> ' + q.nota }));
      });
      mate(cont);
      mostrarVeredicto();
      zonaVeredicto.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (porTiempo) alert('Se acabó el tiempo: el examen se entregó solo.');
    }

    let reportado = false;
    function mostrarVeredicto() {
      const r = calificar();
      const umbral = opts.conf.aprobar || 0.8;
      zonaVeredicto.innerHTML = '';
      if (r.pendientes > 0) {
        zonaVeredicto.appendChild(el('div', { class: 'veredicto', style: 'background:var(--azul-2)' }, [
          el('div', { class: 'grande', text: pct(r.fraccion) + '…' }),
          el('p', { text: 'Llevas ' + r.puntos + ' de ' + r.total + ' puntos. Te faltan ' + r.pendientes + ' respuestas abiertas por autocalificar (botones debajo de cada respuesta modelo).' })
        ]));
        return;
      }
      const paso = r.fraccion >= umbral;
      const caja = el('div', { class: 'veredicto ' + (paso ? 'paso' : 'nopaso') }, [
        el('div', { class: 'grande', text: pct(r.fraccion) }),
        el('p', { html: (paso ? '<b>Aprobado.</b> ' : '<b>No aprobado.</b> ') + r.puntos + ' de ' + r.total + ' puntos · necesitas ' + pct(umbral) + '.' })
      ]);
      zonaVeredicto.appendChild(caja);
      if (!reportado && opts.onTerminar) {
        reportado = true;
        const malas = preguntas.filter((q, i) => q.tipo === 'abierta' ? estado[i].auto < 1 : !estado[i].ok);
        opts.onTerminar(Object.assign({ paso, umbral, malas, caja }, r));
      }
    }
  }

  window.Examen = { montar, sortear };
})();
