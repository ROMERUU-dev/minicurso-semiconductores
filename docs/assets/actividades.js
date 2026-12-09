/* Actividades interactivas de cada sección. */
(function () {
  'use strict';
  const { el, barajar, mate, numeroDe, cerca, formatoNum } = window.Semis;

  const NOMBRE = {
    tarjetas: 'Tarjetas de memoria', ejemplo: 'Ejemplo guiado', calculo: 'Cálculo',
    relacionar: 'Relacionar', ordenar: 'Ordenar', dibujo: 'Dibujo en la pizarra',
    practica: 'Práctica tipo examen'
  };

  function tarjetas(a, caja) {
    caja.appendChild(el('p', { class: 'chica', text: 'Lee la pregunta, contéstala en voz alta o en la pizarra y toca la tarjeta para voltearla.' }));
    const g = el('div', { class: 'tarjetas' });
    barajar(a.tarjetas).forEach(t => {
      const f = el('div', { class: 'flip', onclick: () => f.classList.toggle('volteada') }, [
        el('div', { class: 'cara' }, [el('div', { class: 'f', html: t.frente }), el('div', { class: 'r', html: t.reverso })])
      ]);
      g.appendChild(f);
    });
    caja.appendChild(g);
  }

  function ejemplo(a, caja) {
    if (a.enunciado) caja.appendChild(el('div', { class: 'enunciado', html: a.enunciado }));
    const ol = el('ol', { class: 'pasos-lista' });
    caja.appendChild(ol);
    let i = 0;
    const btn = el('button', { class: 'btn suave', text: 'Ver paso 1 de ' + a.pasos.length, onclick: () => {
      const li = el('li', { html: a.pasos[i] }); ol.appendChild(li); mate(li); i++;
      if (i >= a.pasos.length) btn.remove(); else btn.textContent = 'Ver paso ' + (i + 1) + ' de ' + a.pasos.length;
    } });
    caja.appendChild(el('p', { class: 'chica', text: 'Intenta cada paso en la pizarra antes de revelarlo.' }));
    caja.appendChild(btn);
  }

  function calculo(a, caja) {
    caja.appendChild(el('div', { class: 'enunciado', html: a.enunciado }));
    const inp = el('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'tu resultado' });
    const prev = el('span', { class: 'chica' });
    inp.addEventListener('input', () => { const v = numeroDe(inp.value); prev.textContent = inp.value && isFinite(v) ? '= ' + formatoNum(v) : ''; });
    const retro = el('div');
    const sol = el('ol', { class: 'pasos-lista oculto' });
    (a.pasos || []).forEach(p => sol.appendChild(el('li', { html: p })));
    const verSol = () => { sol.classList.remove('oculto'); mate(sol); };
    caja.appendChild(el('div', { class: 'entrada-num' }, [inp, el('b', { text: a.unidades || '' }), prev]));
    caja.appendChild(el('div', { class: 'fila' }, [
      el('button', { class: 'btn primario', text: 'Revisar', onclick: () => {
        const v = numeroDe(inp.value);
        const ok = cerca(v, a.respuesta, a.tolerancia);
        retro.className = 'retro ' + (ok ? 'bien' : 'mal');
        retro.innerHTML = ok ? '<b>¡Bien!</b> ' + formatoNum(a.respuesta) + ' ' + (a.unidades || '') + '.'
          : (isFinite(v) ? '<b>Todavía no.</b> Revisa unidades (todo en cm) y exponentes.' : '<b>No entiendo el número.</b> Escribe por ejemplo 1.48e23 o 1.48×10^23.');
        if (ok) verSol();
      } }),
      el('button', { class: 'btn', text: 'Ver solución', onclick: () => {
        retro.className = 'retro bien'; retro.innerHTML = 'Resultado: <b>' + formatoNum(a.respuesta) + ' ' + (a.unidades || '') + '</b>';
        verSol();
      } })
    ]));
    caja.appendChild(retro);
    caja.appendChild(sol);
  }

  function relacionar(a, caja) {
    const opciones = barajar(a.pares.map(p => p.b));
    const filas = barajar(a.pares).map(p => {
      const sel = el('select', {}, [el('option', { value: '', text: 'Elige…' })].concat(opciones.map(o => el('option', { value: o, text: o.replace(/<[^>]+>/g, '') }))));
      const fila = el('div', { class: 'par' }, [el('div', { html: p.a }), sel]);
      fila._ok = p.b; fila._sel = sel;
      return fila;
    });
    const cont = el('div', { class: 'relacionar' }, filas);
    caja.appendChild(cont);
    const retro = el('div');
    caja.appendChild(el('div', { class: 'fila', style: 'margin-top:10px' }, [el('button', { class: 'btn primario', text: 'Revisar', onclick: () => {
      let bien = 0;
      filas.forEach(f => { const ok = f._sel.value === f._ok; bien += ok; f.classList.toggle('bien', ok); f.classList.toggle('mal', !ok); });
      retro.className = 'retro ' + (bien === filas.length ? 'bien' : 'mal');
      retro.textContent = bien + ' de ' + filas.length + ' correctas.' + (bien === filas.length ? ' ¡Perfecto!' : ' Corrige las rojas.');
    } })]));
    caja.appendChild(retro);
  }

  function ordenar(a, caja) {
    let orden = barajar(a.items.map((_, i) => i));
    if (orden.every((v, i) => v === i) && orden.length > 1) orden.reverse();
    const ul = el('ul', { class: 'ordenar' });
    const retro = el('div');
    function pintar() {
      ul.innerHTML = '';
      orden.forEach((idx, pos) => {
        ul.appendChild(el('li', {}, [
          el('span', { class: 'n', text: String(pos + 1) }),
          el('span', { class: 't', html: a.items[idx] }),
          el('button', { text: '↑', 'aria-label': 'Subir', onclick: () => { if (pos > 0) { [orden[pos - 1], orden[pos]] = [orden[pos], orden[pos - 1]]; pintar(); } } }),
          el('button', { text: '↓', 'aria-label': 'Bajar', onclick: () => { if (pos < orden.length - 1) { [orden[pos + 1], orden[pos]] = [orden[pos], orden[pos + 1]]; pintar(); } } })
        ]));
      });
      mate(ul);
    }
    pintar();
    caja.appendChild(el('p', { class: 'chica', text: 'Usa las flechas para acomodar los pasos en orden.' }));
    caja.appendChild(ul);
    caja.appendChild(el('button', { class: 'btn primario', text: 'Revisar', onclick: () => {
      let bien = 0;
      Array.from(ul.children).forEach((li, pos) => { const ok = orden[pos] === pos; bien += ok; li.classList.toggle('bien', ok); li.classList.toggle('mal', !ok); });
      retro.className = 'retro ' + (bien === orden.length ? 'bien' : 'mal');
      retro.textContent = bien === orden.length ? '¡Orden correcto!' : bien + ' de ' + orden.length + ' en su lugar.';
    } }));
    caja.appendChild(retro);
  }

  function dibujo(a, caja) {
    caja.appendChild(el('div', { class: 'enunciado', html: a.enunciado }));
    const ref = el('div', { class: 'oculto', html: a.referencia });
    if (a.figuras && a.figuras.length) {
      ref.appendChild(el('div', { class: 'figuras-ref' }, a.figuras.map(f => el('figure', {}, [
        el('div', { html: window.Semis.cubo(f) }), f.pie ? el('figcaption', { html: f.pie }) : null
      ]))));
    }
    caja.appendChild(el('div', { class: 'fila' }, [
      el('button', { class: 'btn primario', text: '✎ Abrir pizarra', onclick: () => window.Pizarra && window.Pizarra.abrir() }),
      el('button', { class: 'btn', text: 'Ver referencia', onclick: () => { ref.classList.toggle('oculto'); mate(ref); } })
    ]));
    caja.appendChild(ref);
  }

  // Todas las preguntas de la guía del final que tocan a este tema, en el orden de la guía.
  function practica(a, caja) {
    const n = a.preguntas.length;
    const conNota = a.preguntas.filter(q => q.nota).length;
    caja.appendChild(el('p', { html: 'Son las <b>' + n + ' preguntas</b> de la guía del final que corresponden a este tema, con la respuesta correcta según el libro. '
      + (conNota ? 'En <b>' + conNota + '</b> de ellas la guía traía la respuesta mal o incompleta: al revisar verás la nota <b>⚠ Ojo con la guía</b>.' : '') }));
    caja.appendChild(el('p', { class: 'chica', text: 'Las de respuesta abierta te las autocalificas comparando con la respuesta modelo. Esta práctica no cuenta para desbloquear secciones; las de opción, cálculo y falso o verdadero también te pueden salir en el test.' }));
    const zona = el('div', { class: 'practica-guia' });
    const btn = el('button', { class: 'btn primario', text: 'Empezar práctica (' + n + ' preguntas)', onclick: () => {
      btn.textContent = 'Empezar de nuevo';
      window.Examen.montar(zona, { conf: { banco: a.preguntas, enOrden: true, aprobar: 0.8 } });
      zona.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } });
    caja.appendChild(btn);
    caja.appendChild(zona);
  }

  const TIPOS = { tarjetas, ejemplo, calculo, relacionar, ordenar, dibujo, practica };

  function montar(cont, actividades) {
    cont.innerHTML = '';
    (actividades || []).forEach((a, i) => {
      const caja = el('section', { class: 'actividad' }, [
        el('div', { class: 'tipo', text: 'Actividad ' + (i + 1) + ' · ' + (NOMBRE[a.tipo] || a.tipo) }),
        el('h3', { html: a.titulo || '' })
      ]);
      (TIPOS[a.tipo] || (() => caja.appendChild(el('p', { text: 'Tipo de actividad desconocido.' }))))(a, caja);
      cont.appendChild(caja);
    });
    mate(cont);
  }

  window.Actividades = { montar };
})();
