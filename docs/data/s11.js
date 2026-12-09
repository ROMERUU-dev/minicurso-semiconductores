(function () {
  const R = String.raw;

  const figBandas = R`<figure><svg viewBox="0 0 460 240" role="img" aria-label="Bandas de la unión en polarización directa e inversa">
  <defs><marker id="s11fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#333"/></marker></defs>
  <text x="70" y="16" font-size="14" font-weight="bold">Directa (V &gt; 0)</text>
  <path d="M10 60 L95 60 C110 60 110 95 125 95 L210 95" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <path d="M10 150 L95 150 C110 150 110 185 125 185 L210 185" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <line x1="10" y1="135" x2="95" y2="135" stroke="#b03a2e" stroke-width="2"/>
  <line x1="125" y1="115" x2="210" y2="115" stroke="#b03a2e" stroke-width="2"/>
  <line x1="40" y1="115" x2="125" y2="115" stroke="#b03a2e" stroke-dasharray="2 3"/>
  <line x1="50" y1="117" x2="50" y2="133" stroke="#333" stroke-width="1.2" marker-start="url(#s11fa)" marker-end="url(#s11fa)"/>
  <text x="56" y="129" font-size="12">qV</text>
  <line x1="95" y1="60" x2="160" y2="60" stroke="#333" stroke-dasharray="2 3"/>
  <line x1="150" y1="62" x2="150" y2="93" stroke="#333" stroke-width="1.2" marker-start="url(#s11fa)" marker-end="url(#s11fa)"/>
  <text x="154" y="82" font-size="12">q(V0−V)</text>
  <text x="12" y="55" font-size="12">Ec</text>
  <text x="12" y="168" font-size="12">Ev</text>
  <text x="12" y="131" font-size="12" fill="#b03a2e">EFp</text>
  <text x="172" y="129" font-size="12" fill="#b03a2e">EFn</text>
  <text x="30" y="210" font-size="13" font-weight="bold">p</text>
  <text x="180" y="210" font-size="13" font-weight="bold">n</text>
  <text x="80" y="230" font-size="12" fill="#555">W angosta</text>
  <line x1="230" y1="10" x2="230" y2="235" stroke="#ccc"/>
  <text x="315" y="16" font-size="14" font-weight="bold">Inversa (V = −Vr)</text>
  <path d="M250 30 L320 30 C350 30 350 120 380 120 L450 120" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <path d="M250 120 L320 120 C350 120 350 210 380 210 L450 210" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <line x1="250" y1="105" x2="320" y2="105" stroke="#b03a2e" stroke-width="2"/>
  <line x1="380" y1="140" x2="450" y2="140" stroke="#b03a2e" stroke-width="2"/>
  <line x1="320" y1="105" x2="405" y2="105" stroke="#b03a2e" stroke-dasharray="2 3"/>
  <line x1="400" y1="107" x2="400" y2="138" stroke="#333" stroke-width="1.2" marker-start="url(#s11fa)" marker-end="url(#s11fa)"/>
  <text x="372" y="99" font-size="12">qVr</text>
  <line x1="320" y1="30" x2="440" y2="30" stroke="#333" stroke-dasharray="2 3"/>
  <line x1="432" y1="32" x2="432" y2="118" stroke="#333" stroke-width="1.2" marker-start="url(#s11fa)" marker-end="url(#s11fa)"/>
  <text x="368" y="66" font-size="12">q(V0+Vr)</text>
  <text x="252" y="45" font-size="12">Ec</text>
  <text x="252" y="137" font-size="12">Ev</text>
  <text x="252" y="100" font-size="12" fill="#b03a2e">EFp</text>
  <text x="412" y="156" font-size="12" fill="#b03a2e">EFn</text>
  <text x="270" y="210" font-size="13" font-weight="bold">p</text>
  <text x="420" y="200" font-size="13" font-weight="bold">n</text>
  <text x="320" y="230" font-size="12" fill="#555">W ancha</text>
</svg><figcaption>Izquierda: en directa la barrera baja a q(V0 − V), W se angosta y el nivel de Fermi del lado n queda qV arriba del del lado p. Derecha: en inversa la barrera sube a q(V0 + Vr), W se ensancha y el nivel de Fermi del lado n queda qVr abajo del del lado p. Eg no cambia en ningún caso.</figcaption></figure>`;

  const figExceso = R`<figure><svg viewBox="0 0 420 200" role="img" aria-label="Exceso de minoritarios inyectados a cada lado de la unión en directa">
  <defs><marker id="s11fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#333"/></marker></defs>
  <rect x="180" y="20" width="50" height="150" fill="#eee"/>
  <text x="196" y="186" font-size="13">W</text>
  <line x1="10" y1="170" x2="410" y2="170" stroke="#333" stroke-width="1.5"/>
  <path d="M230 40 C270 125 320 160 405 167" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <path d="M180 140 C160 158 120 166 15 168" fill="none" stroke="#b03a2e" stroke-width="2.5"/>
  <text x="236" y="38" font-size="13" fill="#1f4e79">Δpn</text>
  <text x="262" y="110" font-size="12" fill="#1f4e79">δp(xn) = Δpn·e^(−xn/Lp)</text>
  <text x="20" y="130" font-size="12" fill="#b03a2e">δn(xp) = Δnp·e^(−xp/Ln)</text>
  <text x="20" y="150" font-size="12" fill="#b03a2e">(pequeño si p⁺n)</text>
  <text x="70" y="40" font-size="14" font-weight="bold">lado p⁺</text>
  <text x="330" y="40" font-size="14" font-weight="bold">lado n</text>
  <line x1="300" y1="190" x2="380" y2="190" stroke="#333" stroke-width="1.2" marker-end="url(#s11fb)"/>
  <text x="310" y="184" font-size="12">xn</text>
  <line x1="120" y1="190" x2="40" y2="190" stroke="#333" stroke-width="1.2" marker-end="url(#s11fb)"/>
  <text x="90" y="184" font-size="12">xp</text>
</svg><figcaption>En directa, en cada borde de W aparece un exceso de minoritarios fijado por la ley de la unión, que decae exponencialmente hacia adentro con su longitud de difusión. En una unión p⁺n el exceso de huecos en el lado n es mucho mayor que el de electrones en el lado p.</figcaption></figure>`;

  const lectura = R`
<p>En la sección anterior la unión estaba en equilibrio. Ahora le conectamos una fuente. Aquí sale la ecuación más famosa del curso, la del diodo ideal (Streetman §5.3, Ejemplo 5-4). La convención: <b>polarización directa</b> es poner el lado p a mayor potencial que el n (V &gt; 0); <b>inversa</b> es al revés (V = −Vr).</p>

<h3>1. Dónde cae el voltaje y qué le pasa a la barrera</h3>
<p>Las regiones neutras conducen bien, mientras que la región de transición casi no tiene portadores; por eso casi todo el voltaje aplicado cae sobre W. <mark>En directa la barrera electrostática baja de V0 a V0 − V; en inversa sube a V0 + Vr</mark>. Como W depende de la raíz del voltaje total en la barrera, la región de transición se angosta en directa y se ensancha en inversa. Con W cambia la carga descubierta, así que el campo máximo también baja en directa y sube en inversa (|ℰ0| = 2(V0 − V)/W crece como √(V0 − V)):</p>
<div class="formula">\[ W = \left[\frac{2\varepsilon\,(V_0 - V)}{q}\left(\frac{1}{N_a}+\frac{1}{N_d}\right)\right]^{1/2} \]<p>V &gt; 0 en directa (W se achica) y V = −Vr en inversa (W crece). Para la unión del Ejemplo 5-2: W = 0.457 µm en equilibrio, 0.32 µm con +0.4 V y 1.23 µm con −5 V.</p></div>
<div class="trampa"><b>Trampa de examen.</b> V0 es una propiedad de equilibrio que solo depende de los dopajes y la temperatura; <b>no cambia al polarizar</b>. Lo que cambia es la altura total de la barrera, V0 ∓ V. Si el profe pregunta "¿qué le pasa a V0 en directa?", contesta: V0 es el mismo, la barrera baja a V0 − V. Tampoco cambia Eg: lo que crece o baja es el <i>desnivel</i> entre las bandas de p y de n.</div>
<p>Fuera del equilibrio ya no hay un solo nivel de Fermi. En cada región neutra sigue habiendo uno, pero quedan desplazados: <mark>con polarización V, el nivel de Fermi del lado n queda separado exactamente qV del nivel de Fermi del lado p</mark> (arriba en directa, abajo en inversa). Dentro de W se describen con los cuasi-niveles Fn y Fp de la Unidad 4.</p>
FIG_BANDAS
<div class="ejemplo"><b>Problema de la guía del profe.</b> "Una unión tiene una diferencia de niveles de Fermi de 5 eV y se polariza en directa con 2 V". La diferencia antes del contacto es la barrera de equilibrio, qV0 = 5 eV. En directa la barrera queda en 5 − 2 = <b>3 eV</b>, y los niveles de Fermi de n y p quedan separados <b>2 eV</b>. Escribe las dos cosas. (Un V0 de 5 V no es físico en Si, pero así viene el problema.)</div>

<h3>2. Las cuatro corrientes de la unión</h3>
<p>En cada tipo de portador hay dos componentes, igual que en equilibrio, solo que ahora ya no se cancelan:</p>
<table><thead><tr><th>Componente</th><th>Quién la lleva</th><th>¿Depende de V?</th></tr></thead><tbody>
<tr><td>Difusión</td><td>Mayoritarios: huecos de p hacia n y electrones de n hacia p</td><td>Sí, exponencialmente</td></tr>
<tr><td>Deriva (arrastre)</td><td>Minoritarios: electrones de p hacia n y huecos de n hacia p</td><td>Casi nada</td></tr>
</tbody></table>
<p>La difusión la forman los mayoritarios, pero <mark>el campo de la unión se opone a la difusión de los mayoritarios: solo cruzan los pocos que tienen energía suficiente para remontar la barrera</mark>. La fracción que lo logra sigue la cola de Boltzmann, ∝ e^(−q(V0−V)/kT); por eso esta corriente crece como e^(qV/kT) al bajar la barrera.</p>
<p>La deriva la forman los minoritarios. <mark>Los minoritarios de la corriente de deriva se generan térmicamente a menos de una longitud de difusión de W y el campo los barre al otro lado sin importar qué tan grande sea</mark>. Para ellos la barrera es "de bajada": cualquiera que llegue al borde cruza. Lo que limita esta corriente es cuántos se generan por segundo, no la altura de la barrera ni qué tan rápido los barre el campo; por eso casi no depende del voltaje y se le llama también <b>corriente de generación</b>. Si se ilumina la unión, la luz genera pares extra y esta corriente crece: así funciona un fotodiodo.</p>
<div class="trampa"><b>Trampa de examen.</b> Una versión de la guía decía que a los mayoritarios "el campo los empuja". Es al revés: el campo <b>empuja a los minoritarios</b> (deriva) y <b>frena a los mayoritarios</b> (difusión). "La corriente de deriva es independiente del voltaje aplicado" es verdadero en muy buena aproximación.</div>

<h3>3. Inyección de minoritarios y ley de la unión</h3>
<p>Al bajar la barrera, muchos huecos pasan al lado n y muchos electrones al lado p, donde son minoritarios: eso es la <b>inyección</b>. Su concentración en el borde de W la da la relación de equilibrio con V0 − V en lugar de V0:</p>
<div class="formula">\[ p(x_{n0}) = p_n\,e^{qV/kT}, \qquad \Delta p_n = p_n\left(e^{qV/kT}-1\right) \]<p>pn = ni²/Nd son los huecos de equilibrio del lado n y Δpn el exceso en el borde de W. Lo mismo para electrones en el lado p con np = ni²/Na.</p></div>
<p>Este resultado se llama <mark>ley de la unión: la concentración de minoritarios en el borde de la región de transición se multiplica por e^(qV/kT)</mark>. Se supone bajo nivel de inyección: el exceso es mucho menor que los mayoritarios. Las regiones neutras siguen siendo neutras: <mark>por cada hueco inyectado al lado n entra desde el contacto un electrón extra, así que Δn = Δp</mark>; como n0 ≈ Nd es enorme, los mayoritarios casi no cambian en proporción, mientras que los minoritarios suben muchos órdenes de magnitud. Dentro de la región neutra, el exceso se recombina mientras se difunde, igual que en la barra de la Unidad 4: <mark>el exceso inyectado decae como δp(xn) = Δpn·e^(−xn/Lp), con Lp = √(Dp·τp)</mark>.</p>
FIG_EXCESO
<p>La corriente de huecos en el borde es la de difusión, Ip = qA(Dp/Lp)·Δpn. Al alejarse, la corriente de huecos se va convirtiendo en corriente de electrones (los mayoritarios que llegan a recombinarse con ellos), pero la total es constante en todo el diodo.</p>

<h3>4. La ecuación del diodo ideal</h3>
<p>Sumando la corriente de huecos inyectados al lado n y la de electrones inyectados al lado p se obtiene la ecuación de Shockley:</p>
<div class="formula">\[ I = I_0\left(e^{qV/kT}-1\right), \qquad I_0 = qA\left(\frac{D_p}{L_p}p_n + \frac{D_n}{L_n}n_p\right) \]<p>Supone unión abrupta, aproximación de agotamiento, bajo nivel de inyección y nada de generación ni recombinación dentro de W. Dp, Lp, pn son del <b>hueco en el lado n</b>; Dn, Ln, np del <b>electrón en el lado p</b>.</p></div>
<div class="trampa"><b>Trampa de examen.</b> En I0 solo se usan datos del <b>minoritario de cada lado</b>. En el Ejemplo 5-4 la tabla da µn = 1300 en el lado n, pero ese es el electrón mayoritario; el que se usa es µn = 700 (electrón en el lado p) y µp = 450 (hueco en el lado n).</div>
<p>Como pn = ni²/Nd y np = ni²/Na, el término del lado menos dopado es el grande: <mark>en una unión p⁺n casi toda la corriente es de huecos inyectados al lado n</mark>. En el Ejemplo 5-4 (A = 10⁻⁴ cm², Na = 10¹⁷, Nd = 10¹⁵) sale I0 = 4.37×10⁻¹⁵ A, el 89 % por huecos; con +0.5 V, I ≈ 1.06 µA.</p>
<p>Una regla práctica: a 300 K, kT·ln10/q ≈ 60 mV, así que <mark>en directa la corriente se multiplica por 10 cada ≈ 60 mV</mark>. En el Ejemplo 5-4, de 1.06 µA a 0.5 V pasa a 50 µA a 0.6 V y a 2.4 mA a 0.7 V.</p>
<p>Y la temperatura: I0 ∝ ni² ∝ e^(−Eg/kT). Sube muy rápido con T y, a igual dopaje, es mucho menor en un material de Eg grande.</p>

<h3>5. Polarización inversa</h3>
<p>Con unos cuantos kT/q de inversa, e^(qV/kT) ≈ 0: la concentración de minoritarios en el borde de W cae casi a cero y el gradiente "jala" a los minoritarios cercanos hacia la unión, donde el campo los barre. <mark>En inversa la corriente se satura en −I0, limitada por la generación térmica de minoritarios y no por la altura de la barrera</mark>. La difusión de mayoritarios no se vuelve exactamente cero: queda multiplicada por e^(−qVr/kT), que con −0.5 V ya vale 4×10⁻⁹. Por eso se dice que es <i>despreciable</i>.</p>
<div class="clave"><b>Idea clave.</b> Directa: la barrera baja y la difusión de mayoritarios crece como e^(qV/kT). Inversa: la difusión se vuelve despreciable y queda la deriva de minoritarios, pequeña y constante, −I0. Esa asimetría (unos ocho órdenes de magnitud entre ±0.5 V en el Ejemplo 5-4) es la rectificación.</div>
<p>Ejemplo de la guía extra: con J0 = 10⁻¹⁵ A/cm², A = 10⁻⁴ cm² y V = −7 V, la exponencial es despreciable e I ≈ −I0 = −10⁻¹⁹ A.</p>
`;

  registrarSeccion({
    id: 's11',
    num: 11,
    titulo: 'Unión polarizada y diodo ideal',
    unidad: 'Unidad 5 · Uniones p-n',
    libro: 'Streetman & Banerjee, 7ª ed., §5.3 (Ejemplo 5-4)',
    minutos: 45,
    objetivos: [
      'Describir qué le pasa a la barrera, a W, al campo y a los niveles de Fermi en directa e inversa.',
      'Distinguir la corriente de difusión (mayoritarios) de la de deriva (minoritarios) y saber cuál depende del voltaje.',
      'Aplicar la ley de la unión y el decaimiento e^(−x/Lp) del exceso inyectado.',
      'Calcular I0 y la corriente del diodo ideal usando solo datos de minoritarios.'
    ],
    lectura: lectura.replace('FIG_BANDAS', figBandas).replace('FIG_EXCESO', figExceso),
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Conceptos de la unión polarizada',
        tarjetas: [
          { frente: '¿Qué es la polarización directa?', reverso: R`Lado p a mayor potencial que el n (V &gt; 0). La barrera baja a V0 − V, W se angosta y la difusión de mayoritarios crece como e^(qV/kT).` },
          { frente: '¿Qué le pasa a V0 al polarizar?', reverso: R`Nada: V0 es de equilibrio y depende solo de dopajes y T. Lo que cambia es la altura total de la barrera, V0 − V (directa) o V0 + Vr (inversa).` },
          { frente: '¿De qué portadores es la corriente de difusión y qué hace el campo con ellos?', reverso: R`De mayoritarios (huecos de p a n, electrones de n a p). El campo de la unión se opone a su paso; solo cruzan los que tienen energía para remontar la barrera.` },
          { frente: '¿De dónde salen los minoritarios de la corriente de deriva?', reverso: R`De la generación térmica de pares en las regiones neutras, a menos de una longitud de difusión del borde de W (y dentro de W). Se difunden hasta el borde y el campo los barre.` },
          { frente: 'Enuncie la ley de la unión.', reverso: R`La concentración de minoritarios en el borde de la región de transición es la de equilibrio multiplicada por e^(qV/kT): \(p(x_{n0}) = p_n e^{qV/kT}\).` },
          { frente: 'Ecuación del diodo ideal y sus suposiciones.', reverso: R`\(I = I_0(e^{qV/kT}-1)\), \(I_0 = qA(D_p p_n/L_p + D_n n_p/L_n)\). Unión abrupta, aproximación de agotamiento, bajo nivel de inyección, sin generación ni recombinación en W.` },
          { frente: 'En una unión p⁺n, ¿qué portador lleva la corriente?', reverso: R`Los huecos inyectados al lado n, porque pn = ni²/Nd ≫ np = ni²/Na.` },
          { frente: '¿Qué es la corriente de saturación inversa?', reverso: R`La corriente −I0 en inversa: deriva de minoritarios generados térmicamente. Casi no depende del voltaje inverso; crece fuertemente con T (∝ ni²).` },
          { frente: '¿Cuánto se separan los niveles de Fermi de n y p al polarizar con V?', reverso: R`Exactamente qV: el de n arriba en directa, abajo en inversa.` }
        ]
      },
      {
        tipo: 'relacionar',
        titulo: 'Relaciona cada cantidad con lo que le pasa',
        pares: [
          { a: 'Barrera en directa', b: 'Baja a V0 − V' },
          { a: 'Barrera en inversa', b: 'Sube a V0 + Vr' },
          { a: 'V0 al polarizar', b: 'No cambia: es de equilibrio' },
          { a: 'Difusión de mayoritarios en inversa', b: 'Se vuelve despreciable' },
          { a: 'Deriva de minoritarios', b: 'Casi no cambia con el voltaje' },
          { a: 'W en directa', b: 'Se angosta como √(V0 − V)' },
          { a: 'Separación de los niveles de Fermi n y p', b: 'qV' }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: Ejemplo 5-4 del libro',
        enunciado: R`Unión abrupta de Si, A = 10⁻⁴ cm². Lado p: Na = 10¹⁷ cm⁻³, τn = 0.1 µs, µn = 700 cm²/V·s (y µp = 200). Lado n: Nd = 10¹⁵ cm⁻³, τp = 10 µs, µp = 450 cm²/V·s (y µn = 1300). Calcula I0 y la corriente con +0.5 V y −0.5 V a 300 K.`,
        pasos: [
          R`<b>Escoge los datos del minoritario de cada lado.</b> Lado n: huecos, µp = 450 y τp = 10 µs. Lado p: electrones, µn = 700 y τn = 0.1 µs. Los otros (1300 y 200) no se usan.`,
          R`<b>Minoritarios en equilibrio.</b> pn = ni²/Nd = 2.25×10²⁰/10¹⁵ = 2.25×10⁵ cm⁻³; np = ni²/Na = 2.25×10³ cm⁻³.`,
          R`<b>Einstein.</b> Dp = 0.0259 × 450 = 11.66 cm²/s; Dn = 0.0259 × 700 = 18.13 cm²/s.`,
          R`<b>Longitudes de difusión.</b> \(L_p = \sqrt{11.66\times10\times10^{-6}} = 1.08\times10^{-2}\) cm; \(L_n = \sqrt{18.13\times0.1\times10^{-6}} = 1.35\times10^{-3}\) cm.`,
          R`<b>Corriente de saturación.</b> \(I_0 = (1.6\times10^{-19})(10^{-4})\left(\frac{11.66}{1.08\times10^{-2}}2.25\times10^{5} + \frac{18.13}{1.35\times10^{-3}}2.25\times10^{3}\right) = 4.37\times10^{-15}\) A. El término de huecos es el 89 %.`,
          R`<b>Directa.</b> \(I = I_0(e^{0.5/0.0259}-1) = 4.37\times10^{-15}\times2.42\times10^{8} \approx 1.06\) µA.`,
          R`<b>Inversa.</b> \(e^{-0.5/0.0259}\approx 4\times10^{-9}\), así que I ≈ −I0 = −4.37×10⁻¹⁵ A. La razón entre directa e inversa es de unos 10⁸.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: corriente de un diodo p⁺n',
        enunciado: R`Un diodo p⁺n de Si a 300 K tiene A = 10⁻³ cm², Nd = 10¹⁶ cm⁻³ en el lado n, µp = 400 cm²/V·s y τp = 1 µs para los huecos del lado n. Desprecia la corriente de electrones (lado p⁺). ¿Qué corriente circula con 0.6 V en directa? Da el resultado en mA.`,
        respuesta: 0.133,
        tolerancia: 0.05,
        unidades: 'mA',
        pasos: [
          R`pn = ni²/Nd = 2.25×10²⁰/10¹⁶ = 2.25×10⁴ cm⁻³. Dp = 0.0259 × 400 = 10.36 cm²/s.`,
          R`\(L_p = \sqrt{D_p\tau_p} = \sqrt{10.36\times10^{-6}} = 3.22\times10^{-3}\) cm.`,
          R`\(I_0 \approx qA\frac{D_p}{L_p}p_n = (1.6\times10^{-19})(10^{-3})\frac{10.36}{3.22\times10^{-3}}(2.25\times10^{4}) = 1.16\times10^{-14}\) A.`,
          R`\(I = I_0(e^{0.6/0.0259}-1) = 1.16\times10^{-14}\times1.15\times10^{10} \approx 1.33\times10^{-4}\) A = <b>0.133 mA</b>.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: ley de la unión',
        enunciado: R`En el diodo del Ejemplo 5-4 (Nd = 10¹⁵ cm⁻³ en el lado n), ¿cuál es el exceso de huecos Δpn en el borde de la región de transición del lado n con +0.5 V? Da el resultado en cm⁻³.`,
        respuesta: 5.45e13,
        tolerancia: 0.04,
        unidades: 'cm⁻³',
        pasos: [
          R`pn = ni²/Nd = 2.25×10⁵ cm⁻³.`,
          R`\(\Delta p_n = p_n(e^{qV/kT}-1) = 2.25\times10^{5}\,(e^{19.31}-1) = 2.25\times10^5 \times 2.42\times10^8\)`,
          R`Δpn ≈ <b>5.45×10¹³ cm⁻³</b>. Sigue siendo bajo nivel de inyección porque es menor que Nd = 10¹⁵. A una distancia Lp hacia adentro queda Δpn/e ≈ 2.0×10¹³ cm⁻³.`
        ]
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`En polarización directa, la barrera de potencial electrostática a través de la unión aumenta a V0 + V.`, respuesta: false,
          explicacion: R`Falso: en directa la barrera baja a V0 − V. Sube a V0 + Vr en inversa.` },
        { tipo: 'vf', texto: R`La corriente de difusión de la unión la forman portadores mayoritarios que el campo de la unión empuja a cruzar.`, respuesta: false,
          explicacion: R`Falso: sí son mayoritarios, pero el campo se opone a su paso; solo cruzan los que tienen energía para remontar la barrera. El campo empuja a los minoritarios.` },
        { tipo: 'vf', texto: R`La corriente de deriva (arrastre) en la unión es prácticamente independiente del voltaje aplicado.`, respuesta: true,
          explicacion: R`Verdadero: la limita la generación térmica de minoritarios cerca de W; cualquiera que llegue al borde es barrido por el campo, grande o chico.` },
        { tipo: 'vf', texto: R`Los minoritarios que forman la corriente de saturación se generan térmicamente a menos de una longitud de difusión de la región de transición.`, respuesta: true,
          explicacion: R`Verdadero: los que se generan más lejos se recombinan antes de llegar al borde de W.` },
        { tipo: 'vf', texto: R`En una unión p⁺n polarizada en directa, la mayor parte de la corriente la llevan los electrones inyectados al lado p⁺.`, respuesta: false,
          explicacion: R`Falso: domina la inyección de huecos al lado n, porque pn = ni²/Nd es mucho mayor que np = ni²/Na.` },
        { tipo: 'vf', texto: R`La ley de la unión establece que la concentración de minoritarios en el borde de la región de transición es la de equilibrio multiplicada por e^(qV/kT).`, respuesta: true,
          explicacion: R`Verdadero: p(xn0) = pn·e^(qV/kT) y n(−xp0) = np·e^(qV/kT).` },
        { tipo: 'vf', texto: R`Con una polarización inversa de unos cuantos kT/q, la concentración de minoritarios en el borde de la región de transición cae prácticamente a cero.`, respuesta: true,
          explicacion: R`Verdadero: pn·e^(−qVr/kT) → 0; ese "vacío" de minoritarios es lo que los atrae hacia la unión.` },
        { tipo: 'vf', texto: R`Para calcular I0 se usan la movilidad y el tiempo de vida de los portadores mayoritarios de cada lado.`, respuesta: false,
          explicacion: R`Falso: se usan los del minoritario de cada lado (huecos en el lado n, electrones en el lado p).` },
        { tipo: 'vf', texto: R`Con una polarización directa V, los niveles de Fermi de las regiones neutras n y p quedan separados exactamente qV.`, respuesta: true,
          explicacion: R`Verdadero: en equilibrio coinciden; el voltaje aplicado los separa qV (el de n arriba en directa).` },
        { tipo: 'vf', texto: R`Si el voltaje directo de un diodo ideal pasa de 0.3 V a 0.6 V, la corriente se duplica.`, respuesta: false,
          explicacion: R`Falso: se multiplica por e^(0.3/0.0259) ≈ 10⁵. La corriente crece 10 veces cada ≈ 60 mV.` },
        { tipo: 'vf', texto: R`La corriente de saturación I0 aumenta fuertemente con la temperatura porque es proporcional a ni².`, respuesta: true,
          explicacion: R`Verdadero: pn y np son ni²/N, y ni² ∝ e^(−Eg/kT).` },
        { tipo: 'vf', texto: R`En polarización inversa la región de transición se angosta porque los mayoritarios son atraídos hacia la unión.`, respuesta: false,
          explicacion: R`Falso: se ensancha; los mayoritarios se alejan de la unión y quedan más iones descubiertos para sostener V0 + Vr.` },
        { tipo: 'vf', texto: R`A igual dopaje, un diodo hecho con un semiconductor de mayor Eg tiene una corriente de saturación I0 mayor.`, respuesta: false,
          explicacion: R`Falso: I0 ∝ ni² ∝ e^(−Eg/kT), así que con mayor Eg la corriente de saturación es mucho menor.` },
        { tipo: 'vf', texto: R`En directa, el exceso de huecos inyectado en el lado n decae exponencialmente con la distancia, con longitud característica Lp = √(Dp·τp).`, respuesta: true,
          explicacion: R`Verdadero: δp(xn) = Δpn·e^(−xn/Lp), igual que en la inyección estacionaria de la Unidad 4.` },
        { tipo: 'opcion', texto: R`Una unión tiene "una diferencia de niveles de Fermi de 5 eV" antes del contacto y se polariza en directa con 2 V. ¿Cuánto quedan separados los niveles de Fermi de los lados n y p?`,
          opciones: [R`2 eV`, R`3 eV`, R`5 eV`, R`7 eV`],
          correcta: 0, explicacion: R`Bajo polarización la separación de los niveles de Fermi es qV = 2 eV. Los 3 eV son la nueva altura de la barrera, 5 − 2.` },
        { tipo: 'opcion', texto: R`A 300 K, ¿cuánto hay que aumentar el voltaje directo de un diodo ideal para que su corriente crezca 10 veces?`,
          opciones: [R`≈ 60 mV`, R`≈ 26 mV`, R`≈ 0.7 V`, R`≈ 10 mV`],
          correcta: 0, explicacion: R`ΔV = (kT/q)·ln10 = 0.0259 × 2.303 ≈ 0.060 V.` },
        { tipo: 'opcion', texto: R`¿Qué limita la corriente inversa de un diodo ideal?`,
          opciones: [R`La tasa de generación térmica de minoritarios cerca de la unión`, R`La altura de la barrera V0 + Vr`, R`La resistencia de las regiones neutras`, R`El número de mayoritarios que cruzan la barrera`],
          correcta: 0, explicacion: R`Todo minoritario que llega al borde de W es barrido; el cuello de botella es cuántos se generan.` },
        { tipo: 'numerica', texto: R`Ejemplo 5-4: con pn = 2.25×10⁵ y np = 2.25×10³ cm⁻³, Dp = 11.66 y Dn = 18.13 cm²/s, Lp = 1.08×10⁻² y Ln = 1.35×10⁻³ cm y A = 10⁻⁴ cm², calcula I0 en amperes.`, respuesta: 4.37e-15, tolerancia: 0.03, unidades: 'A',
          explicacion: R`I0 = qA(Dp·pn/Lp + Dn·np/Ln) = 1.6×10⁻²³ × (2.43×10⁸ + 3.02×10⁷) = 4.37×10⁻¹⁵ A.` },
        { tipo: 'numerica', texto: R`Con I0 = 4.37×10⁻¹⁵ A, ¿qué corriente circula con +0.5 V a 300 K? Da el resultado en µA.`, respuesta: 1.06, tolerancia: 0.04, unidades: 'µA',
          explicacion: R`I = I0(e^(0.5/0.0259) − 1) = 4.37×10⁻¹⁵ × 2.42×10⁸ ≈ 1.06×10⁻⁶ A.` },
        { tipo: 'numerica', texto: R`Una unión con barrera de equilibrio qV0 = 5 eV se polariza en directa con 2 V. ¿Cuál es la nueva altura de la barrera en eV?`, respuesta: 3, tolerancia: 0.02, unidades: 'eV',
          explicacion: R`q(V0 − V) = 5 − 2 = 3 eV. (Los niveles de Fermi quedan separados 2 eV.)` }
      ]
    }
  });
})();
