(function () {
  const R = String.raw;
  registrarSeccion({
    id: 's03',
    num: 3,
    titulo: 'Fundamentos cuánticos',
    unidad: 'Unidad 2 · Física moderna (lo esencial)',
    libro: 'Streetman & Banerjee, 7ª ed., §2.2–2.5',
    minutos: 35,
    objetivos: [
      'Explicar el efecto fotoeléctrico y qué cambia al variar la intensidad o la frecuencia de la luz.',
      'Calcular la longitud de onda de una transición del hidrógeno con Bohr y Rydberg, y decir su región del espectro.',
      'Enunciar el principio de incertidumbre, la interpretación de |ψ|² y el resultado del pozo de potencial.',
      'Explicar el tunelamiento.',
      'Nombrar los cuatro números cuánticos con su símbolo y aplicar el principio de exclusión de Pauli.'
    ],
    lectura: R`
<h3>1. El efecto fotoeléctrico: la luz llega en paquetes</h3>
<p>Cuando luz de frecuencia suficientemente alta ilumina un metal, salen electrones. Lo raro, para la física clásica, fue el comportamiento de su energía. <mark>La energía cinética máxima del fotoelectrón depende de la frecuencia de la luz, no de su intensidad; al subir la intensidad aumenta el número de electrones, no su energía.</mark> Además hay una frecuencia umbral: por debajo de ella no sale ningún electrón aunque la luz sea muy intensa.</p>
<p>Einstein lo explicó suponiendo que la luz viene en paquetes, los fotones, cada uno con energía E = hν. Un fotón entrega toda su energía a un electrón; una parte se gasta en vencer la <b>función de trabajo</b> qΦ del metal y el resto queda como energía cinética. La función de trabajo es propia de cada metal, así que la frecuencia umbral cambia de un metal a otro.</p>
<div class="formula">\[ E = h\nu = \frac{hc}{\lambda} \qquad \tfrac{1}{2}mv_{\max}^{2} = h\nu - q\Phi \]<p>h = 6.63×10⁻³⁴ J·s; qΦ es la función de trabajo. Atajo útil: λ(µm) = 1.24/E(eV).</p></div>
<div class="trampa"><b>Trampa de examen.</b> Cayó en el examen 1: "la energía del fotoelectrón se incrementa cuando se incrementa la intensidad de la luz" es <b>falso</b>. Más intensidad = más fotones = más electrones, cada uno con la misma energía máxima.</div>

<h3>2. Espectros atómicos y el modelo de Bohr</h3>
<p>Los gases calientes, o un gas excitado con una descarga eléctrica (como en un anuncio de neón o una lámpara de hidrógeno), no emiten un arcoíris continuo, sino líneas de longitudes de onda muy precisas, características de cada gas. Bohr lo explicó para el hidrógeno con tres ideas: el electrón solo puede estar en ciertas órbitas estables; en esas órbitas su momento angular está cuantizado (mvr = nħ); y <mark>el átomo emite un fotón solo cuando el electrón salta de un nivel de mayor energía a uno de menor energía, con hν igual a la diferencia de energías.</mark> Si sube de nivel, absorbe.</p>
<div class="formula">\[ E_n = -\frac{13.6\ \text{eV}}{n^{2}} \qquad \frac{1}{\lambda} = R\left(\frac{1}{n_f^{2}} - \frac{1}{n_i^{2}}\right),\quad R = 1.097\times10^{7}\ \text{m}^{-1} \]<p>n_i es el nivel de donde sale el electrón y n_f al que llega. El radio de la órbita crece como n² (r₁ = 0.53 Å) y la energía es negativa porque el electrón está ligado.</p></div>
<figure><svg viewBox="0 0 470 295" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><defs><marker id="s03ab7c3aed" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/></marker><marker id="s03ab16a34a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#16a34a"/></marker><marker id="s03abdc2626" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker></defs><line x1="70" y1="258.0" x2="400" y2="258.0" stroke="#334155" stroke-width="1.5"/><text x="8" y="262.0" font-size="12">n = 1</text><text x="405" y="262.0" font-size="12" fill="#555">-13.60 eV</text><line x1="70" y1="140.0" x2="400" y2="140.0" stroke="#334155" stroke-width="1.5"/><text x="8" y="144.0" font-size="12">n = 2</text><text x="405" y="144.0" font-size="12" fill="#555">-3.40 eV</text><line x1="70" y1="100.7" x2="400" y2="100.7" stroke="#334155" stroke-width="1.5"/><text x="8" y="104.7" font-size="12">n = 3</text><text x="405" y="104.7" font-size="12" fill="#555">-1.51 eV</text><line x1="70" y1="81.0" x2="400" y2="81.0" stroke="#334155" stroke-width="1.5"/><text x="8" y="85.0" font-size="12">n = 4</text><text x="405" y="85.0" font-size="12" fill="#555">-0.85 eV</text><line x1="70" y1="69.2" x2="400" y2="69.2" stroke="#334155" stroke-width="1.5"/><text x="8" y="73.2" font-size="12">n = 5</text><text x="405" y="73.2" font-size="12" fill="#555">-0.54 eV</text><line x1="70" y1="24.0" x2="400" y2="24.0" stroke="#334155" stroke-width="1.5"/><text x="8" y="28.0" font-size="12">n → ∞</text><text x="405" y="28.0" font-size="12" fill="#555">0.00 eV</text><line x1="95" y1="140.0" x2="95" y2="257.0" stroke="#7c3aed" stroke-width="2" marker-end="url(#s03ab7c3aed)"/><line x1="110" y1="100.7" x2="110" y2="257.0" stroke="#7c3aed" stroke-width="2" marker-end="url(#s03ab7c3aed)"/><line x1="125" y1="81.0" x2="125" y2="257.0" stroke="#7c3aed" stroke-width="2" marker-end="url(#s03ab7c3aed)"/><text x="88" y="285" font-size="12" fill="#7c3aed">Lyman (UV)</text><line x1="200" y1="100.7" x2="200" y2="139.0" stroke="#16a34a" stroke-width="2" marker-end="url(#s03ab16a34a)"/><line x1="215" y1="81.0" x2="215" y2="139.0" stroke="#16a34a" stroke-width="2" marker-end="url(#s03ab16a34a)"/><line x1="230" y1="69.2" x2="230" y2="139.0" stroke="#16a34a" stroke-width="2" marker-end="url(#s03ab16a34a)"/><text x="190" y="285" font-size="12" fill="#16a34a">Balmer (visible)</text><line x1="310" y1="81.0" x2="310" y2="99.7" stroke="#dc2626" stroke-width="2" marker-end="url(#s03abdc2626)"/><line x1="330" y1="69.2" x2="330" y2="99.7" stroke="#dc2626" stroke-width="2" marker-end="url(#s03abdc2626)"/><text x="345" y="88.9" font-size="12" fill="#dc2626">5→3</text><text x="290" y="285" font-size="12" fill="#dc2626">Paschen (IR)</text></svg><figcaption>Niveles del hidrógeno y las tres series. Las que terminan en n = 1 son ultravioleta, en n = 2 visibles y en n = 3 infrarrojas.</figcaption></figure>
<p><mark>Serie de Lyman: termina en n = 1 (ultravioleta). Balmer: termina en n = 2 (visible). Paschen: termina en n = 3 (infrarrojo).</mark></p>
<div class="ejemplo"><b>Ejemplo (examen 1).</b> Transición 5 → 3: 1/λ = 1.097×10⁷ × (1/9 − 1/25) = 7.80×10⁵ m⁻¹, así que λ = 1.28 µm. La energía del fotón es 13.6 × (1/9 − 1/25) = 0.967 eV. Está en el <b>infrarrojo</b>: no tiene color visible.</div>
<div class="trampa"><b>Trampa de examen.</b> Que una transición "baje" no la hace visible. Solo las que terminan en n = 2 caen en el visible (656, 486, 434 nm…). Y la energía del nivel va como 1/n², no como n²: lo que crece como n² es el radio.</div>

<h3>3. Ondas de materia e incertidumbre</h3>
<p>De Broglie propuso que, así como la luz tiene comportamiento de partícula, las partículas tienen comportamiento de onda, con λ = h/p. Un electrón de 100 eV tiene λ ≈ 1.2 Å, del tamaño de un átomo, y por eso los electrones se difractan en cristales.</p>
<p>Esa naturaleza ondulatoria trae un límite fundamental. <mark>Principio de incertidumbre de Heisenberg: no se pueden conocer al mismo tiempo, con precisión arbitraria, la posición y el momento de una partícula; Δx·Δp ≥ ħ/2.</mark> Como es un producto, si se confina más la posición (Δx a la mitad), la incertidumbre mínima del momento se duplica. Lo mismo vale para energía y tiempo: ΔE·Δt ≥ ħ/2. No es un problema de los instrumentos, es una propiedad de la naturaleza. Por eso la mecánica cuántica habla de probabilidades y valores esperados, no de trayectorias.</p>

<h3>4. La ecuación de Schrödinger y la función de onda</h3>
<p>El estado de una partícula se describe con una función de onda ψ, que se obtiene de la ecuación de Schrödinger. En una dimensión y sin depender del tiempo:</p>
<div class="formula">\[ -\frac{\hbar^{2}}{2m}\frac{d^{2}\psi}{dx^{2}} + V(x)\,\psi = E\,\psi \]<p>El primer término es la energía cinética, V la potencial y E la total: la ecuación es la versión cuántica de la conservación de la energía.</p></div>
<p><mark>ψ no se mide directamente; |ψ|² = ψ*ψ es la densidad de probabilidad de encontrar la partícula en un punto (interpretación de Born).</mark> Por eso ψ se normaliza: la integral de |ψ|² en todo el espacio vale 1, porque la partícula tiene que estar en algún lado.</p>

<h3>5. Pozo de potencial y tunelamiento</h3>
<p>Si un electrón está encerrado en un pozo de ancho L con paredes infinitas, solo caben ondas que tengan nodos en las paredes. Resultado: la energía está cuantizada.</p>
<div class="formula">\[ E_n = \frac{n^{2}\pi^{2}\hbar^{2}}{2mL^{2}},\qquad n = 1, 2, 3,\ldots \]<p>El nivel más bajo es n = 1 y su energía no es cero. Para un electrón en un pozo de 1 nm, E₁ ≈ 0.38 eV.</p></div>
<p>Dos consecuencias que el profe usa para falso/verdadero: el estado base tiene energía mayor que cero, y <b>si el pozo se hace más angosto, los niveles se separan más</b> (E ∝ 1/L²). Así funcionan los pozos cuánticos de los láseres.</p>
<p>Si en vez de paredes infinitas hay una barrera finita, la función de onda no se corta de golpe: decae dentro de la barrera. <mark>Tunelamiento: un electrón puede atravesar una barrera más alta que su energía; la probabilidad cae exponencialmente al aumentar el ancho y la altura de la barrera.</mark> Clásicamente sería imposible. Es la base de la ruptura Zener, del diodo túnel y de los contactos óhmicos muy dopados.</p>
<div class="trampa"><b>Trampa de examen.</b> "En el pozo infinito el estado de menor energía tiene E = 0" es falso: el mínimo es E₁ > 0. Y "un electrón nunca puede cruzar una barrera mayor que su energía" es falso en mecánica cuántica.</div>

<h3>6. Números cuánticos, Pauli y la tabla periódica</h3>
<p>Al resolver Schrödinger para el hidrógeno aparecen cuatro números cuánticos. En el examen basta con nombrarlos y dar su símbolo:</p>
<table>
<tr><th>Símbolo</th><th>Nombre</th><th>Valores</th><th>Qué fija</th></tr>
<tr><td>n</td><td>principal</td><td>1, 2, 3, …</td><td>la capa y la energía</td></tr>
<tr><td>l</td><td>orbital o azimutal</td><td>0 … n − 1</td><td>la subcapa: l = 0, 1, 2, 3 → s, p, d, f</td></tr>
<tr><td>m</td><td>magnético</td><td>−l … +l</td><td>la orientación del orbital</td></tr>
<tr><td>s</td><td>espín</td><td>±½</td><td>el espín del electrón</td></tr>
</table>
<p><mark>Principio de exclusión de Pauli: en un sistema que interactúa, dos electrones no pueden tener los cuatro números cuánticos iguales.</mark> Cada orbital (n, l, m) admite como máximo dos electrones con espines opuestos. Esos dos electrones tienen la misma energía: Pauli no prohíbe energías iguales (también hay estados distintos degenerados), prohíbe <b>estados cuánticos</b> iguales. Por eso la subcapa s admite 2 electrones, la p 6, la d 10 y la f 14, y una capa admite 2n².</p>
<p>Llenando niveles en orden se construye la tabla periódica. El Si (Z = 14) queda 1s² 2s² 2p⁶ 3s² 3p²: tiene <b>4 electrones de valencia</b> (3s² 3p²), los que forman sus cuatro enlaces covalentes. El Ge (Z = 32) tiene la misma terminación, 4s² 4p².</p>
<div class="clave"><b>Idea clave.</b> Pauli es la razón por la que, al juntar N átomos en un cristal, cada nivel atómico se abre en N niveles muy juntos: así nacen las bandas de energía de la siguiente unidad.</div>
`,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Lo que el profe pide de memoria',
        tarjetas: [
          { frente: 'Los cuatro números cuánticos (nombre y símbolo)', reverso: 'Principal n, orbital o azimutal l, magnético m, espín s.' },
          { frente: 'Principio de exclusión de Pauli', reverso: 'Dos electrones de un sistema que interactúa no pueden tener los cuatro números cuánticos iguales.' },
          { frente: 'Principio de incertidumbre', reverso: R`No se pueden conocer a la vez posición y momento con precisión arbitraria: \(\Delta x\,\Delta p \ge \hbar/2\).` },
          { frente: '¿Qué significa |ψ|²?', reverso: 'La densidad de probabilidad de encontrar la partícula en un punto (Born). ψ sola no se mide.' },
          { frente: '¿Qué ley expresa la ecuación de Schrödinger?', reverso: 'La conservación de la energía: cinética + potencial = total, en versión cuántica.' },
          { frente: 'Efecto fotoeléctrico: ¿qué hace la intensidad?', reverso: 'Aumenta el número de electrones emitidos, no su energía. La energía depende de la frecuencia.' },
          { frente: '¿Qué es el tunelamiento?', reverso: 'El paso de una partícula a través de una barrera mayor que su energía; su probabilidad cae exponencialmente con el ancho de la barrera.' },
          { frente: 'Capacidad de las subcapas s, p, d, f', reverso: '2, 6, 10 y 14 electrones: 2(2l + 1).' },
          { frente: 'Configuración del Si', reverso: '1s² 2s² 2p⁶ 3s² 3p²: 4 electrones de valencia.' }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: transición 5 → 3 del hidrógeno (examen 1)',
        enunciado: R`Un electrón del átomo de hidrógeno pasa del nivel 5 al nivel 3. ¿Qué longitud de onda tiene el fotón emitido y de qué color es?`,
        pasos: [
          R`Sale de n_i = 5 y llega a n_f = 3: baja de energía, así que <b>emite</b>.`,
          R`\(\dfrac{1}{\lambda} = R\left(\dfrac{1}{3^2} - \dfrac{1}{5^2}\right) = 1.097\times10^{7}\,(0.1111 - 0.04) = 7.80\times10^{5}\ \text{m}^{-1}\).`,
          R`λ = 1/7.80×10⁵ = 1.28×10⁻⁶ m = 1.28 µm = 1282 nm.`,
          R`Comprobación por energía: ΔE = 13.6 (1/9 − 1/25) = 0.967 eV y 1.24/0.967 = 1.28 µm.`,
          R`El visible va de ~400 a ~700 nm: 1282 nm es <b>infrarrojo</b>. Es una línea de la serie de Paschen (termina en n = 3).`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: la línea roja del hidrógeno',
        enunciado: R`Calcula la longitud de onda, en nm, del fotón que emite el hidrógeno en la transición 3 → 2.`,
        respuesta: 656,
        tolerancia: 0.01,
        unidades: 'nm',
        pasos: [
          R`1/λ = 1.097×10⁷ × (1/4 − 1/9) = 1.097×10⁷ × 0.1389 = 1.524×10⁶ m⁻¹.`,
          R`λ = 6.56×10⁻⁷ m = 656 nm: rojo, la primera línea de Balmer.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: de energía a longitud de onda',
        enunciado: R`¿Qué longitud de onda, en µm, tiene un haz de luz cuyos fotones transportan 1.1 eV?`,
        respuesta: 1.127,
        tolerancia: 0.02,
        unidades: 'µm',
        pasos: [
          R`λ(µm) = 1.24/E(eV) = 1.24/1.1 = 1.13 µm.`,
          R`Infrarrojo cercano; coincide con la banda prohibida del Si, por eso el Si deja de absorber más allá de ~1.1 µm.`
        ]
      },
      {
        tipo: 'relacionar',
        titulo: 'Relaciona',
        pares: [
          { a: 'n', b: 'Número cuántico principal: la capa' },
          { a: 'l', b: 'Número cuántico orbital: la subcapa s, p, d, f' },
          { a: 'm', b: 'Número cuántico magnético: orientación del orbital' },
          { a: 's', b: 'Número cuántico de espín: ±½' },
          { a: 'Serie de Lyman', b: 'Termina en n = 1, ultravioleta' },
          { a: 'Serie de Balmer', b: 'Termina en n = 2, visible' },
          { a: 'Serie de Paschen', b: 'Termina en n = 3, infrarrojo' }
        ]
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`Si se duplica la intensidad de la luz, se duplica la energía cinética máxima de los fotoelectrones.`, respuesta: false,
          explicacion: R`Falso: se duplica el número de fotoelectrones; su energía máxima depende de la frecuencia, hν − qΦ.` },
        { tipo: 'vf', texto: R`Por debajo de cierta frecuencia umbral no se emiten fotoelectrones, sin importar la intensidad de la luz.`, respuesta: true,
          explicacion: R`Verdadero: si hν < qΦ ningún fotón tiene energía suficiente para sacar un electrón.` },
        { tipo: 'vf', texto: R`La energía cinética máxima de un fotoelectrón es hν − qΦ.`, respuesta: true,
          explicacion: R`Verdadero: la energía del fotón menos la función de trabajo.` },
        { tipo: 'vf', texto: R`En el modelo de Bohr, el electrón emite un fotón cuando pasa del nivel n = 3 al nivel n = 5.`, respuesta: false,
          explicacion: R`Falso: subir de nivel requiere energía, así que absorbe un fotón. Emite al bajar.` },
        { tipo: 'vf', texto: R`El fotón emitido en la transición 5 → 3 del hidrógeno es de luz visible.`, respuesta: false,
          explicacion: R`Falso: λ = 1.28 µm, infrarrojo (serie de Paschen).` },
        { tipo: 'vf', texto: R`Todas las líneas de la serie de Balmer terminan en el nivel n = 2.`, respuesta: true,
          explicacion: R`Verdadero: Balmer es la serie que llega a n = 2, y cae en el visible.` },
        { tipo: 'vf', texto: R`En el átomo de hidrógeno, la magnitud de la energía del nivel n crece como n².`, respuesta: false,
          explicacion: R`Falso: E_n = −13.6/n² eV; la magnitud baja como 1/n². Lo que crece como n² es el radio.` },
        { tipo: 'vf', texto: R`El principio de incertidumbre existe porque los instrumentos de medición no son suficientemente precisos.`, respuesta: false,
          explicacion: R`Falso: es un límite fundamental de la naturaleza, no de los aparatos.` },
        { tipo: 'vf', texto: R`|ψ|² representa la densidad de probabilidad de encontrar la partícula en una posición.`, respuesta: true,
          explicacion: R`Verdadero: interpretación de Born. ψ misma no tiene significado físico directo.` },
        { tipo: 'vf', texto: R`La ecuación de Schrödinger es la versión cuántica de la conservación de la energía.`, respuesta: true,
          explicacion: R`Verdadero: energía cinética más potencial igual a la total, con operadores.` },
        { tipo: 'vf', texto: R`En un pozo de potencial infinito, el estado de menor energía tiene energía cero.`, respuesta: false,
          explicacion: R`Falso: el nivel más bajo es n = 1, con E₁ = π²ħ²/(2mL²) > 0.` },
        { tipo: 'vf', texto: R`Si el pozo de potencial se hace más angosto, sus niveles de energía se separan más.`, respuesta: true,
          explicacion: R`Verdadero: E_n ∝ 1/L².` },
        { tipo: 'vf', texto: R`Un electrón puede cruzar una barrera más alta que su energía, con una probabilidad que disminuye al aumentar el ancho de la barrera.`, respuesta: true,
          explicacion: R`Verdadero: es el tunelamiento; la probabilidad cae de forma exponencial con el ancho.` },
        { tipo: 'vf', texto: R`El principio de exclusión de Pauli dice que dos electrones de un mismo átomo no pueden tener la misma energía.`, respuesta: false,
          explicacion: R`Falso: no pueden tener los cuatro números cuánticos iguales. Dos electrones con espín opuesto en el mismo orbital sí tienen la misma energía.` },
        { tipo: 'vf', texto: R`La subcapa d admite como máximo 10 electrones.`, respuesta: true,
          explicacion: R`Verdadero: l = 2, 2(2l + 1) = 10.` },
        { tipo: 'vf', texto: R`El Si tiene 4 electrones de valencia, con configuración externa 3s² 3p².`, respuesta: true,
          explicacion: R`Verdadero: Z = 14, 1s² 2s² 2p⁶ 3s² 3p².` },
        { tipo: 'opcion', texto: R`¿Qué número cuántico determina la subcapa (s, p, d o f)?`,
          opciones: [R`El orbital o azimutal, l`, R`El principal, n`, R`El magnético, m`, R`El de espín, s`], correcta: 0,
          explicacion: R`l = 0, 1, 2, 3 corresponde a s, p, d, f.` },
        { tipo: 'numerica', texto: R`¿Qué longitud de onda, en µm, tiene el fotón emitido cuando el electrón del hidrógeno pasa de n = 5 a n = 3? (R = 1.097×10⁷ m⁻¹)`,
          respuesta: 1.282, tolerancia: 0.02, unidades: 'µm',
          explicacion: R`1/λ = R(1/9 − 1/25) = 7.80×10⁵ m⁻¹ → λ = 1.28 µm.` },
        { tipo: 'numerica', texto: R`¿Qué energía, en eV, tiene el fotón emitido en la transición 5 → 3 del hidrógeno?`,
          respuesta: 0.967, tolerancia: 0.02, unidades: 'eV',
          explicacion: R`ΔE = 13.6 × (1/9 − 1/25) = 0.967 eV.` }
      ]
    }
  });
})();
