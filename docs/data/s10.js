(function () {
  const R = String.raw;

  const figCarga = R`<figure><svg viewBox="0 0 420 260" role="img" aria-label="Densidad de carga y campo eléctrico de una unión abrupta">
  <defs><marker id="s10fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#333"/></marker></defs>
  <text x="8" y="40" font-size="15" font-style="italic">ρ(x)</text>
  <line x1="40" y1="80" x2="405" y2="80" stroke="#333" stroke-width="1.5" marker-end="url(#s10fa)"/>
  <text x="408" y="96" font-size="13">x</text>
  <rect x="140" y="80" width="50" height="44" fill="#f5b7b1" stroke="#b03a2e" stroke-width="1.5"/>
  <rect x="190" y="58" width="100" height="22" fill="#aed6f1" stroke="#1f4e79" stroke-width="1.5"/>
  <text x="138" y="142" font-size="13" fill="#b03a2e">−qNa</text>
  <text x="218" y="51" font-size="13" fill="#1f4e79">+qNd</text>
  <text x="112" y="74" font-size="13">−xp0</text>
  <text x="278" y="98" font-size="13">xn0</text>
  <text x="60" y="72" font-size="14" font-weight="bold">p</text>
  <text x="350" y="72" font-size="14" font-weight="bold">n</text>
  <line x1="190" y1="30" x2="190" y2="250" stroke="#777" stroke-dasharray="4 4"/>
  <text x="194" y="38" font-size="12" fill="#555">x = 0</text>
  <text x="8" y="160" font-size="15" font-style="italic">ℰ(x)</text>
  <line x1="40" y1="170" x2="405" y2="170" stroke="#333" stroke-width="1.5" marker-end="url(#s10fa)"/>
  <text x="408" y="186" font-size="13">x</text>
  <polyline points="40,170 140,170 190,236 290,170 400,170" fill="none" stroke="#1e8449" stroke-width="2.5"/>
  <text x="198" y="246" font-size="13" fill="#1e8449">ℰ0: máximo |ℰ| en x = 0</text>
  <text x="300" y="215" font-size="12" fill="#555">ℰ &lt; 0: apunta de n a p</text>
</svg><figcaption>Aproximación de agotamiento con Na = 2Nd. Arriba, ρ(x): dos rectángulos de igual área (xp0·Na = xn0·Nd), el del lado más dopado es más alto y más angosto. Abajo, ℰ(x): un triángulo con el pico en la unión metalúrgica; la pendiente de cada lado es proporcional al dopaje de ese lado. El área del triángulo es V0.</figcaption></figure>`;

  const figBandas = R`<figure><svg viewBox="0 0 430 255" role="img" aria-label="Diagrama de bandas de la unión p-n en equilibrio">
  <defs><marker id="s10fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#333"/></marker></defs>
  <line x1="170" y1="28" x2="170" y2="238" stroke="#999" stroke-dasharray="4 4"/>
  <line x1="260" y1="28" x2="260" y2="238" stroke="#999" stroke-dasharray="4 4"/>
  <text x="208" y="252" font-size="13">W</text>
  <path d="M30 40 L170 40 C215 40 215 115 260 115 L390 115" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <path d="M30 95 L170 95 C215 95 215 170 260 170 L390 170" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M30 150 L170 150 C215 150 215 225 260 225 L390 225" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <line x1="30" y1="135" x2="390" y2="135" stroke="#b03a2e" stroke-width="2"/>
  <text x="4" y="44" font-size="13">Ec</text>
  <text x="4" y="99" font-size="13" fill="#555">Ei</text>
  <text x="4" y="131" font-size="13" fill="#b03a2e">EF</text>
  <text x="4" y="166" font-size="13">Ev</text>
  <text x="394" y="111" font-size="13">Ec</text>
  <text x="394" y="151" font-size="13" fill="#b03a2e">EF</text>
  <text x="394" y="175" font-size="13" fill="#555">Ei</text>
  <text x="394" y="229" font-size="13">Ev</text>
  <line x1="170" y1="40" x2="300" y2="40" stroke="#333" stroke-dasharray="2 3"/>
  <line x1="290" y1="42" x2="290" y2="113" stroke="#333" stroke-width="1.5" marker-start="url(#s10fb)" marker-end="url(#s10fb)"/>
  <text x="296" y="82" font-size="13">qV0</text>
  <text x="345" y="80" font-size="13" font-weight="bold">lado n</text>
  <text x="70" y="200" font-size="13" font-weight="bold">lado p</text>
  <line x1="250" y1="20" x2="182" y2="20" stroke="#1e8449" stroke-width="2" marker-end="url(#s10fb)"/>
  <text x="205" y="14" font-size="13" fill="#1e8449">ℰ</text>
</svg><figcaption>Unión p-n en equilibrio: EF (rojo) es una línea recta; las bandas se doblan qV0 dentro de la región de transición W. La pendiente de las bandas indica el campo, que apunta de n hacia p. En el lado p, EF está cerca de Ev; en el lado n, cerca de Ec.</figcaption></figure>`;

  // Las figuras se insertan con replace (sin interpolaciones en los template literals).
  const lecturaCompleta = R`
<p>Un diodo de unión no es más que una región tipo p y una tipo n <b>dentro del mismo cristal</b>. Todo lo que aprendiste de portadores, nivel de Fermi, deriva y difusión se junta aquí. Esta sección cubre la unión <b>sin voltaje aplicado</b> (equilibrio); en el Streetman es la sección 5.2, con los Ejemplos 5-1 y 5-2.</p>

<h3>1. Qué pasa al juntar p con n</h3>
<p>Imagina el cristal de Si dividido en dos: a la izquierda, material p con unos Na huecos por cm³; a la derecha, material n con unos Nd electrones por cm³. La frontera se llama <b>unión metalúrgica</b> y la tomamos como x = 0. Si cada lado tiene dopaje uniforme y el tipo cambia de golpe en x = 0, la unión es <b>abrupta</b>; ese es el modelo de toda esta sección (si el dopaje neto cambia poco a poco, la unión es gradual). Justo ahí hay gradientes de concentración enormes: del lado p hay, por ejemplo, 10¹⁸ huecos/cm³ y del lado n apenas 10⁴. Por eso <mark>los huecos se difunden de p hacia n y los electrones de n hacia p</mark>.</p>
<p>Cada portador que se va deja atrás algo que no se puede mover: el ion de dopante. <mark>Del lado p quedan aceptores ionizados Na⁻ (carga negativa) y del lado n quedan donadores ionizados Nd⁺ (carga positiva)</mark>. Esa franja de iones sin compensar es la <b>región de transición</b>, también llamada región de agotamiento o de carga espacial. Se llama "de carga espacial" justamente porque ahí <i>sí</i> hay carga neta.</p>
<p>Un dipolo de carga (+ del lado n, − del lado p) produce un campo eléctrico que va de la carga positiva a la negativa: <mark>el campo de la unión apunta de n hacia p</mark> (en −x). Ese campo empuja a los huecos de regreso a p y a los electrones de regreso a n; es decir, produce una corriente de <b>deriva</b> que se opone a la difusión. El campo crece hasta que <mark>para cada tipo de portador la corriente de deriva es igual y opuesta a la de difusión: la corriente neta es cero, pero ninguna de las dos componentes es cero</mark>.</p>
<div class="trampa"><b>Trampa de examen.</b> "En equilibrio no hay corriente de difusión en la unión" es <b>falso</b>. Hay difusión y hay deriva, del mismo tamaño y en sentidos opuestos, tanto para huecos como para electrones. Lo que vale cero es la <i>suma</i>.</div>
<p>En total cruzan la unión <b>cuatro componentes</b> (Streetman §5.2.1 y §5.3.1): difusión y arrastre de huecos, y difusión y arrastre de electrones. Las dos <i>corrientes</i> de difusión van de p a n y las dos de arrastre de n a p. <mark>La difusión la forman mayoritarios que remontan la barrera; el arrastre, minoritarios generados térmicamente cerca de la unión que el campo barre al otro lado</mark>. Ojo: el hueco que cruza por difusión era mayoritario en p, pero en n ya es un minoritario en exceso; por eso, con la unión polarizada (sección 11), la corriente se calcula con la difusión de minoritarios.</p>

<h3>2. El nivel de Fermi se alinea y las bandas se doblan</h3>
<p>Antes del contacto, el nivel de Fermi del material p está cerca de Ev y el del material n cerca de Ec. Al juntarlos, los electrones pasan de donde EF es más alto (n) a donde es más bajo (p) hasta que se igualan. En el Streetman (§5.2.2) se demuestra que la condición de corriente cero es exactamente dEF/dx = 0. Resultado: <mark>en equilibrio EF es una línea recta a través de toda la unión; lo que se curva son Ec, Ev y Ei</mark>.</p>
FIG_BANDAS
<p>El desnivel entre las bandas del lado p y las del lado n es la energía qV0. Dos reglas para leer el diagrama: la pendiente de las bandas es proporcional al campo, \(\mathcal{E} = \frac{1}{q}\frac{dE_c}{dx}\), y en un diagrama de energía de electrones los electrones "ruedan hacia abajo" mientras los huecos "flotan hacia arriba".</p>

<h3>3. El potencial de contacto V0</h3>
<p>El potencial de contacto es la diferencia de potencial electrostático interna que se forma entre las regiones neutras n y p en equilibrio. El lado n queda a mayor potencial y por eso sus bandas quedan más abajo (la energía del electrón es −qV). qV0 es la diferencia de las funciones de trabajo de los dos lados antes del contacto. Sale de igualar deriva y difusión, o directamente de sumar las posiciones del nivel de Fermi a cada lado:</p>
<div class="formula">\[ V_0 = \frac{kT}{q}\ln\frac{N_a N_d}{n_i^2}, \qquad qV_0 = (E_{ip}-E_F) + (E_F - E_{in}) \]<p>Na y Nd son los dopajes de cada lado y ni la concentración intrínseca. Con kT/q = 0.0259 V a 300 K y ni = 1.5×10¹⁰ cm⁻³ para Si. Valores típicos en Si: 0.6 a 0.9 V.</p></div>
<p>Una forma equivalente muy útil compara un mismo portador a los dos lados:</p>
<div class="formula">\[ \frac{p_p}{p_n} = \frac{n_n}{n_p} = e^{qV_0/kT} \]<p>pp y pn son los huecos en equilibrio del lado p y del lado n. En el Ejemplo 5-1 la razón es 10¹⁸ / 4.5×10⁴ ≈ 2×10¹³: más de trece órdenes de magnitud en menos de medio micrómetro.</p></div>
<p>Tres hechos que el profe convierte en preguntas: (1) <mark>V0 no se puede medir con un voltímetro</mark>, porque los potenciales de contacto que aparecen entre las puntas metálicas y el semiconductor lo cancelan exactamente; si se pudiera medir, sacaríamos energía de un sistema en equilibrio. (2) V0 crece con el dopaje, pero solo de forma logarítmica. (3) A dopajes fijos, V0 <b>disminuye</b> al subir la temperatura, porque ni² crece exponencialmente.</p>
<div class="trampa"><b>Trampa de examen.</b> Mientras el material no sea degenerado, EF queda dentro de la banda prohibida a ambos lados, así que <b>qV0 siempre es menor que Eg</b>. Un enunciado con "V0 = 5 V en una unión de Si" no es físico (Eg ≈ 1.1 eV).</div>
<div class="ejemplo"><b>Ejemplo 5-1.</b> Si con Na = 10¹⁸ y Nd = 5×10¹⁵ cm⁻³. Lado p: Eip − EF = 0.0259·ln(10¹⁸/1.5×10¹⁰) = 0.467 eV. Lado n: EF − Ein = 0.0259·ln(5×10¹⁵/1.5×10¹⁰) = 0.329 eV. Suma: qV0 = 0.796 eV, igual que con la fórmula directa.</div>

<h3>4. La aproximación de agotamiento</h3>
<p>Para calcular cuánto mide la región de transición se hace una simplificación (§5.2.3): <mark>dentro de −xp0 &lt; x &lt; xn0 no hay portadores móviles, solo iones; fuera de esa franja el material es neutro y no hay campo</mark>. Así la densidad de carga ρ(x) es un rectángulo de altura −qNa del lado p y otro de altura +qNd del lado n.</p>
<p>Con la ecuación de Poisson, \(\frac{d^2V}{dx^2} = -\frac{\rho}{\varepsilon}\), que es lo mismo que dℰ/dx = ρ/ε, un ρ constante da un campo que cambia <b>linealmente</b>: ℰ(x) es un triángulo. Como ℰ = −dV/dx, el potencial V(x) cambia de forma <b>parabólica</b>. <mark>El campo es máximo en magnitud justo en la unión metalúrgica, x = 0</mark>, y vale cero en los dos bordes de la región.</p>
FIG_CARGA
<p>Como el cristal completo es neutro, la carga negativa del lado p debe ser igual a la positiva del lado n: <mark>xp0·Na = xn0·Nd; las cargas de los dos lados son iguales y lo único distinto es el ancho</mark>.</p>
<div class="formula">\[ W = x_{p0}+x_{n0} = \left[\frac{2\varepsilon V_0}{q}\left(\frac{1}{N_a}+\frac{1}{N_d}\right)\right]^{1/2} \]
\[ x_{n0} = \frac{W}{1+N_d/N_a}, \qquad x_{p0} = \frac{W}{1+N_a/N_d}, \qquad \mathcal{E}_0 = -\frac{q}{\varepsilon}N_d\,x_{n0} = -\frac{q}{\varepsilon}N_a\,x_{p0} \]<p>ε = εrε0 es la permitividad: mide cuánto se polariza el material ante un campo; a mayor ε, la misma carga produce menos campo. Para Si, ε = 11.8 × 8.85×10⁻¹⁴ = 1.044×10⁻¹² F/cm. W crece como √V0 y como √ε. ℰ0 es el campo en x = 0; el signo menos dice que apunta en −x (de n a p). Comprobación rápida: el área del triángulo es el voltaje, V0 = ½·|ℰ0|·W.</p></div>

<h3>5. La unión de un solo lado (p⁺n o n⁺p)</h3>
<p>Casi todos los diodos reales tienen un lado mucho más dopado que el otro. Si Na ≫ Nd, el término 1/Na no pesa y W ≈ [2εV0/(qNd)]^½. Para descubrir la misma carga hay que avanzar mucho en el lado ligero y casi nada en el pesado: <mark>la región de agotamiento se mete casi toda en el lado menos dopado</mark>.</p>
<div class="clave"><b>Idea clave.</b> El lado menos dopado manda. Decide W, el campo y, como verás en las siguientes secciones, también la corriente y la capacitancia del diodo.</div>
<div class="ejemplo"><b>Ejemplo 5-2.</b> La unión del Ejemplo 5-1 con sección circular de 10 µm de diámetro: A = π(5×10⁻⁴ cm)² = 7.85×10⁻⁷ cm². W = 0.457 µm; xn0 = 0.455 µm y xp0 = 2.3×10⁻³ µm. Carga: Q₊ = qA·xn0·Nd ≈ 2.85×10⁻¹⁴ C. Campo: ℰ0 = −3.48×10⁴ V/cm. Comprobación: ½(3.48×10⁴)(0.457×10⁻⁴) ≈ 0.796 V.</div>
<p>El caso extremo de la guía del profe (Na = 5×10¹⁰, casi intrínseco, y Nd = 10¹⁷ cm⁻³) da V0 = 0.438 V, W ≈ 107 µm (casi todo en el lado p), xn0 ≈ 5.3×10⁻⁹ cm y un campo de apenas −82 V/cm. Ojo: ahí xn0 sale en <b>fracciones de nanómetro</b>, no en micrómetros.</p>
<div class="trampa"><b>Trampa de examen.</b> Unidades. Todo va en centímetros: 1 µm = 10⁻⁴ cm, 1 Å = 10⁻⁸ cm, y un "radio de 2.5 µm" es 2.5×10⁻⁴ cm. Si el problema da el <i>diámetro</i>, divide entre dos antes de calcular el área. El error más común es meter µm en una fórmula con ε en F/cm.</div>

<h3>6. Receta para el problema de examen</h3>
<p>(1) Posición de EF a cada lado: Eip − EF = kT·ln(Na/ni) y EF − Ein = kT·ln(Nd/ni). (2) V0 sumando las dos, o con la fórmula. (3) W con V0 (o con V0 − V si hay voltaje aplicado). (4) Reparte W con xn0·Nd = xp0·Na. (5) Área, carga Q = qA·xn0·Nd y campo ℰ0. (6) Comprueba con ½|ℰ0|W ≈ V0. (7) Dibuja ρ(x), ℰ(x) y el diagrama de bandas con EF plano.</p>
`;

  const lecturaFinal = lecturaCompleta.replace('FIG_BANDAS', figBandas).replace('FIG_CARGA', figCarga);
  const figRef = figCarga.replace(/s10fa/g, 's10fr') + figBandas.replace(/s10fb/g, 's10fs');

  registrarSeccion({
    id: 's10',
    num: 10,
    titulo: 'La unión p-n en equilibrio',
    unidad: 'Unidad 5 · Uniones p-n',
    libro: 'Streetman & Banerjee, 7ª ed., §5.2 (Ejemplos 5-1 y 5-2)',
    minutos: 40,
    objetivos: [
      'Explicar cómo se forman la región de transición, el campo y el potencial de contacto.',
      'Dibujar ρ(x), ℰ(x) y el diagrama de bandas de una unión en equilibrio con EF plano.',
      'Calcular V0, W, xn0, xp0, la carga descubierta y el campo máximo.',
      'Reconocer que en una unión de un solo lado manda el lado menos dopado.'
    ],
    lectura: lecturaFinal,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Definiciones que pregunta el profe',
        tarjetas: [
          { frente: '¿Qué es la región de transición?', reverso: R`La franja de ancho W = xp0 + xn0 alrededor de la unión donde casi no hay portadores móviles y solo quedan iones de dopante (Na⁻ del lado p, Nd⁺ del lado n). Ahí hay carga neta y campo eléctrico. También se llama región de agotamiento o de carga espacial.` },
          { frente: '¿Qué es el potencial de contacto V0?', reverso: R`La diferencia de potencial que se forma en equilibrio entre las regiones neutras n y p, la barrera que deben remontar los mayoritarios para difundirse: \(V_0 = \frac{kT}{q}\ln\frac{N_aN_d}{n_i^2}\). En Si suele valer entre 0.6 y 0.9 V.` },
          { frente: '¿Se puede medir V0 con un voltímetro?', reverso: R`No. Los potenciales de contacto entre las puntas metálicas y el semiconductor lo cancelan exactamente; la suma de potenciales en el circuito cerrado es cero en equilibrio.` },
          { frente: '¿En qué consiste la aproximación de agotamiento?', reverso: R`En suponer que dentro de −xp0 &lt; x &lt; xn0 no hay portadores móviles (solo iones, ρ = −qNa y +qNd) y que fuera el material es neutro, sin campo. Con eso el campo sale triangular y el potencial parabólico.` },
          { frente: '¿Dónde es máximo el campo eléctrico?', reverso: R`En la unión metalúrgica (x = 0): \(\mathcal{E}_0 = -\frac{q}{\varepsilon}N_d x_{n0}\). Vale cero en los bordes de la región de transición y apunta de n hacia p.` },
          { frente: '¿Por qué el nivel de Fermi es plano en equilibrio?', reverso: R`Porque la corriente neta de electrones (y de huecos) es proporcional a dEF/dx. En equilibrio no hay corriente neta, así que dEF/dx = 0 en todo el dispositivo.` },
          { frente: '¿Qué condición de carga reparte W entre los dos lados?', reverso: R`La neutralidad: la carga descubierta es igual a los dos lados, q·A·xp0·Na = q·A·xn0·Nd. Por eso W penetra más en el lado menos dopado.` },
          { frente: '¿Cómo cambia V0 con la temperatura (dopajes fijos)?', reverso: R`Disminuye, porque ni² crece exponencialmente con T y está en el denominador del logaritmo.` }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: Ejemplos 5-1 y 5-2 del libro',
        enunciado: R`Unión abrupta de Si a 300 K con Na = 10¹⁸ cm⁻³ y Nd = 5×10¹⁵ cm⁻³, sección circular de 10 µm de diámetro. Calcula V0, W, xn0, xp0, la carga Q₊ y el campo máximo ℰ0.`,
        pasos: [
          R`<b>Niveles de Fermi.</b> Lado p: \(E_{ip}-E_F = 0.0259\ln\frac{10^{18}}{1.5\times10^{10}} = 0.467\) eV. Lado n: \(E_F-E_{in} = 0.0259\ln\frac{5\times10^{15}}{1.5\times10^{10}} = 0.329\) eV.`,
          R`<b>Potencial de contacto.</b> qV0 = 0.467 + 0.329 = 0.796 eV, así que V0 = 0.796 V. Con la fórmula directa: \(0.0259\ln\frac{(10^{18})(5\times10^{15})}{2.25\times10^{20}} = 0.796\) V.`,
          R`<b>Ancho total.</b> \(W = \left[\frac{2(1.044\times10^{-12})(0.796)}{1.6\times10^{-19}}\left(10^{-18}+2\times10^{-16}\right)\right]^{1/2} = 4.57\times10^{-5}\) cm = 0.457 µm. Fíjate que 1/Na casi no pesa.`,
          R`<b>Reparto.</b> \(x_{n0} = \frac{W}{1+N_d/N_a} = \frac{0.457}{1.005} = 0.455\) µm y \(x_{p0} = \frac{W}{1+N_a/N_d} = \frac{0.457}{201} = 2.3\times10^{-3}\) µm. Casi toda W está en el lado n.`,
          R`<b>Área y carga.</b> El radio es 5 µm = 5×10⁻⁴ cm: A = π(5×10⁻⁴)² = 7.85×10⁻⁷ cm². \(Q_+ = qA\,x_{n0}N_d = (1.6\times10^{-19})(7.85\times10^{-7})(4.55\times10^{-5})(5\times10^{15}) \approx 2.85\times10^{-14}\) C. El lado p tiene −Q₊.`,
          R`<b>Campo máximo.</b> \(\mathcal{E}_0 = -\frac{q N_d x_{n0}}{\varepsilon} = -\frac{(1.6\times10^{-19})(5\times10^{15})(4.55\times10^{-5})}{1.044\times10^{-12}} = -3.48\times10^4\) V/cm.`,
          R`<b>Comprobación.</b> \(\tfrac12|\mathcal{E}_0|W = \tfrac12(3.48\times10^4)(4.57\times10^{-5}) = 0.796\) V = V0. Si sale distinto, revisa unidades.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: potencial de contacto',
        enunciado: R`Una unión abrupta de Si a 300 K tiene Na = 10¹⁷ cm⁻³ del lado p y Nd = 10¹⁶ cm⁻³ del lado n. Calcula el potencial de contacto V0.`,
        respuesta: 0.754,
        tolerancia: 0.03,
        unidades: 'V',
        pasos: [
          R`\(V_0 = \frac{kT}{q}\ln\frac{N_aN_d}{n_i^2} = 0.0259\ln\frac{(10^{17})(10^{16})}{2.25\times10^{20}}\)`,
          R`El argumento es 4.44×10¹²; su logaritmo natural es 29.12.`,
          R`V0 = 0.0259 × 29.12 = <b>0.754 V</b>. Comprobación por niveles: Eip − EF = 0.407 eV y EF − Ein = 0.347 eV; suman 0.754 eV.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: ¿hasta dónde entra W en el lado n?',
        enunciado: R`Con la misma unión (Na = 10¹⁷, Nd = 10¹⁶ cm⁻³, V0 = 0.754 V, Si con ε = 1.044×10⁻¹² F/cm), calcula xn0 en micrómetros.`,
        respuesta: 0.299,
        tolerancia: 0.03,
        unidades: 'µm',
        pasos: [
          R`\(W = \left[\frac{2(1.044\times10^{-12})(0.754)}{1.6\times10^{-19}}\left(10^{-17}+10^{-16}\right)\right]^{1/2} = 3.29\times10^{-5}\) cm = 0.329 µm.`,
          R`\(x_{n0} = \frac{W}{1+N_d/N_a} = \frac{0.329}{1.1} = \) <b>0.299 µm</b>; y xp0 = 0.329/11 = 0.030 µm.`,
          R`Comprobación: xn0·Nd = 2.99×10⁻⁵ × 10¹⁶ ≈ xp0·Na = 2.99×10⁻⁶ × 10¹⁷. El campo máximo es |ℰ0| = q·Nd·xn0/ε ≈ 4.6×10⁴ V/cm.`
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja en la pizarra: ρ(x), ℰ(x) y bandas',
        enunciado: R`Para la unión p⁺n del Ejemplo 5-1 (Na = 10¹⁸, Nd = 5×10¹⁵ cm⁻³) dibuja, una debajo de otra y con el mismo eje x: (a) la densidad de carga ρ(x); (b) el campo ℰ(x); (c) el diagrama de bandas en equilibrio con Ec, Ev, Ei y EF. Marca −xp0, xn0, ℰ0 y qV0.`,
        referencia: R`<p>Tu dibujo debe tener lo siguiente. <b>(a) ρ(x):</b> un rectángulo negativo, alto y muy angosto del lado p (altura −qNa, de −xp0 a 0) y uno positivo, bajito y ancho del lado n (altura +qNd, de 0 a xn0). Las dos áreas son iguales. <b>(b) ℰ(x):</b> un triángulo hacia abajo (campo negativo) con el pico ℰ0 = −3.48×10⁴ V/cm en x = 0; baja casi vertical del lado p y sube en línea recta hasta cero en xn0 = 0.455 µm. <b>(c) Bandas:</b> EF recto; del lado p, EF a 0.467 eV debajo de Ei (cerca de Ev); del lado n, EF a 0.329 eV arriba de Ei (cerca de Ec); las bandas bajan qV0 = 0.796 eV de p a n dentro de W, casi todo del lado n.</p>FIG_REF`.replace('FIG_REF', figRef)
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`En una unión p-n en equilibrio la corriente de difusión de huecos a través de la unión es cero.`, respuesta: false,
          explicacion: R`Falso: la difusión de huecos de p a n sigue existiendo; la cancela una corriente de deriva igual y opuesta. Lo que es cero es la corriente neta.` },
        { tipo: 'vf', texto: R`El campo eléctrico interno de la unión apunta del lado n hacia el lado p.`, respuesta: true,
          explicacion: R`Verdadero: va de los donadores ionizados (+, lado n) a los aceptores ionizados (−, lado p), es decir, en −x.` },
        { tipo: 'vf', texto: R`El potencial de contacto de una unión de Si puede medirse conectando un voltímetro entre las terminales p y n.`, respuesta: false,
          explicacion: R`Falso: los potenciales de contacto metal-semiconductor de las terminales lo cancelan exactamente; en equilibrio el voltímetro marca cero.` },
        { tipo: 'vf', texto: R`En equilibrio el nivel de Fermi es constante a través de la unión, mientras que Ec, Ev y Ei se curvan dentro de la región de transición.`, respuesta: true,
          explicacion: R`Verdadero: dEF/dx = 0 porque la corriente neta es cero; el doblamiento de bandas mide qV0.` },
        { tipo: 'vf', texto: R`En una unión p⁺n la región de agotamiento se extiende casi por completo dentro del lado p⁺.`, respuesta: false,
          explicacion: R`Falso: se extiende casi toda en el lado n, el menos dopado, porque xp0·Na = xn0·Nd.` },
        { tipo: 'vf', texto: R`El campo eléctrico máximo de la unión está en el borde de la región de agotamiento del lado menos dopado.`, respuesta: false,
          explicacion: R`Falso: está en la unión metalúrgica, x = 0. En los bordes de la región el campo vale cero.` },
        { tipo: 'vf', texto: R`Si se aumenta el dopaje de ambos lados de la unión, el potencial de contacto V0 aumenta.`, respuesta: true,
          explicacion: R`Verdadero: V0 = (kT/q)·ln(NaNd/ni²) crece con NaNd, aunque solo de forma logarítmica.` },
        { tipo: 'vf', texto: R`Con la aproximación de agotamiento el campo varía linealmente con x dentro de la región de transición y el potencial varía de forma parabólica.`, respuesta: true,
          explicacion: R`Verdadero: ρ es constante a cada lado, así que dℰ/dx = ρ/ε da ℰ lineal y, al integrar otra vez, V parabólico.` },
        { tipo: 'vf', texto: R`Si Nd &lt; Na, la carga total descubierta del lado n es mayor que la del lado p.`, respuesta: false,
          explicacion: R`Falso: las cargas son iguales en magnitud (neutralidad). Lo que es mayor del lado n es el ancho xn0, no la carga.` },
        { tipo: 'vf', texto: R`En una unión de Si no degenerada, con dopajes suficientemente altos, qV0 puede superar el ancho de la banda prohibida Eg.`, respuesta: false,
          explicacion: R`Falso: mientras EF quede dentro de la banda prohibida a ambos lados, qV0 = (Eip − EF) + (EF − Ein) es menor que Eg.` },
        { tipo: 'vf', texto: R`La relación pp/pn = e^(qV0/kT) implica que la concentración de huecos cambia muchos órdenes de magnitud al cruzar la región de transición.`, respuesta: true,
          explicacion: R`Verdadero: en el Ejemplo 5-1, pp/pn = 10¹⁸ / 4.5×10⁴ ≈ 2×10¹³.` },
        { tipo: 'vf', texto: R`La región de agotamiento se llama también región de carga espacial porque en ella la carga neta es cero.`, respuesta: false,
          explicacion: R`Falso: se llama así precisamente porque en ella sí hay carga neta, la de los iones de dopante sin compensar.` },
        { tipo: 'vf', texto: R`Si el lado p está casi intrínseco (Na = 5×10¹⁰ cm⁻³) y el lado n tiene Nd = 10¹⁷ cm⁻³, el ancho W resulta del orden de 100 µm.`, respuesta: true,
          explicacion: R`Verdadero: con V0 = 0.438 V, W ≈ 107 µm, casi todo en el lado p, y xn0 ≈ 5×10⁻⁹ cm.` },
        { tipo: 'opcion', texto: R`En el diagrama de bandas de una unión en equilibrio, ¿qué representa el desnivel entre Ec del lado p y Ec del lado n?`,
          opciones: [R`La energía qV0 del potencial de contacto`, R`El ancho de la banda prohibida Eg`, R`La diferencia EF − Ei del lado n`, R`La energía de ionización de los donadores`],
          correcta: 0, explicacion: R`El doblamiento de bandas a través de W es qV0 = (Eip − EF) + (EF − Ein). Eg es el mismo a ambos lados.` },
        { tipo: 'opcion', texto: R`Con los mismos dopajes, si la temperatura de la unión aumenta, el potencial de contacto V0…`,
          opciones: [R`disminuye, porque ni² crece exponencialmente`, R`aumenta, porque kT/q es mayor`, R`no cambia, porque solo depende de Na y Nd`, R`se vuelve negativo`],
          correcta: 0, explicacion: R`Aunque kT/q crece, ni² crece mucho más rápido (∝ e^(−Eg/kT)) y el logaritmo baja; el efecto neto es que V0 disminuye.` },
        { tipo: 'opcion', texto: R`En una unión abrupta con Na = 2Nd, ¿cómo es la pendiente de ℰ(x) del lado p comparada con la del lado n?`,
          opciones: [R`El doble, porque dℰ/dx = ρ/ε y ρ es el doble`, R`La mitad`, R`Igual`, R`Cero del lado p`],
          correcta: 0, explicacion: R`dℰ/dx = −qNa/ε en p y +qNd/ε en n; con Na = 2Nd el lado p tiene el doble de pendiente y la mitad de ancho.` },
        { tipo: 'numerica', texto: R`Unión de Si a 300 K con Na = 10¹⁸ cm⁻³ y Nd = 5×10¹⁵ cm⁻³. ¿Cuánto vale V0?`, respuesta: 0.796, tolerancia: 0.03, unidades: 'V',
          explicacion: R`V0 = 0.0259·ln[(10¹⁸)(5×10¹⁵)/2.25×10²⁰] = 0.0259 × 30.73 = 0.796 V.` },
        { tipo: 'numerica', texto: R`Para la unión anterior, W = 0.457 µm. ¿Cuánto vale xn0 en micrómetros?`, respuesta: 0.455, tolerancia: 0.03, unidades: 'µm',
          explicacion: R`xn0 = W/(1 + Nd/Na) = 0.457/1.005 = 0.455 µm.` },
        { tipo: 'numerica', texto: R`Con xn0 = 0.455 µm, Nd = 5×10¹⁵ cm⁻³ y ε = 1.044×10⁻¹² F/cm, ¿cuál es la magnitud del campo máximo en V/cm?`, respuesta: 3.48e4, tolerancia: 0.03, unidades: 'V/cm',
          explicacion: R`|ℰ0| = qNd·xn0/ε = (1.6×10⁻¹⁹)(5×10¹⁵)(4.55×10⁻⁵)/(1.044×10⁻¹²) = 3.48×10⁴ V/cm.` }
      ]
    }
  });
})();
