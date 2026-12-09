(function () {
  const R = String.raw;

  const figMov = R`<figure><svg viewBox="0 0 400 262" role="img" aria-label="Movilidad contra temperatura en escala logarítmica">
<g font-family="sans-serif" font-size="12" fill="#222">
<line x1="60" y1="220" x2="366" y2="220" stroke="#555"/>
<line x1="60" y1="220" x2="60" y2="30" stroke="#555"/>
<text x="60" y="236" text-anchor="middle">50</text><text x="143.7" y="236" text-anchor="middle">100</text><text x="276.3" y="236" text-anchor="middle">300</text><text x="360" y="236" text-anchor="middle">600</text>
<text x="55" y="224" text-anchor="end">10²</text><text x="55" y="134" text-anchor="end">10³</text><text x="55" y="44" text-anchor="end">10⁴</text>
<text x="366" y="254" text-anchor="end">T (K, escala log)</text>
<text x="64" y="22">µ (cm²/V·s, escala log)</text>
<path d="M127.5,41.9 L135.0,45.5 L142.5,49.2 L150.0,52.8 L157.5,56.5 L165.0,60.1 L172.5,63.7 L180.0,67.4 L187.5,71.0 L195.0,74.7 L202.5,78.3 L210.0,81.9 L217.5,85.6 L225.0,89.2 L232.5,92.9 L240.0,96.5 L247.5,100.2 L255.0,103.8 L262.5,107.4 L270.0,111.1 L277.5,114.7 L285.0,118.4 L292.5,122.0 L300.0,125.7 L307.5,129.3 L315.0,132.9 L322.5,136.6 L330.0,140.2 L337.5,143.9 L345.0,147.5 L352.5,151.1 L360.0,154.8" fill="none" stroke="#c0392b" stroke-width="1.8" stroke-dasharray="6 4"/>
<path d="M60.0,178.6 L67.5,174.9 L75.0,171.3 L82.5,167.6 L90.0,164.0 L97.5,160.4 L105.0,156.7 L112.5,153.1 L120.0,149.4 L127.5,145.8 L135.0,142.1 L142.5,138.5 L150.0,134.9 L157.5,131.2 L165.0,127.6 L172.5,123.9 L180.0,120.3 L187.5,116.6 L195.0,113.0 L202.5,109.4 L210.0,105.7 L217.5,102.1 L225.0,98.4 L232.5,94.8 L240.0,91.1 L247.5,87.5 L255.0,83.9 L262.5,80.2 L270.0,76.6 L277.5,72.9 L285.0,69.3 L292.5,65.7 L300.0,62.0 L307.5,58.4 L315.0,54.7 L322.5,51.1 L330.0,47.4 L337.5,43.8 L345.0,40.2" fill="none" stroke="#7d3c98" stroke-width="1.8" stroke-dasharray="6 4"/>
<path d="M60.0,179.1 L67.5,175.5 L75.0,172.0 L82.5,168.5 L90.0,165.1 L97.5,161.6 L105.0,158.2 L112.5,154.9 L120.0,151.6 L127.5,148.4 L135.0,145.3 L142.5,142.3 L150.0,139.4 L157.5,136.6 L165.0,134.0 L172.5,131.5 L180.0,129.3 L187.5,127.2 L195.0,125.4 L202.5,123.9 L210.0,122.7 L217.5,121.8 L225.0,121.2 L232.5,120.9 L240.0,121.0 L247.5,121.4 L255.0,122.2 L262.5,123.2 L270.0,124.6 L277.5,126.3 L285.0,128.2 L292.5,130.3 L300.0,132.7 L307.5,135.2 L315.0,137.9 L322.5,140.7 L330.0,143.7 L337.5,146.8 L345.0,149.9 L352.5,153.2 L360.0,156.5" fill="none" stroke="#1f4e9c" stroke-width="2.6"/>
<text x="176" y="56" fill="#c0392b">red: µ ∝ T^(−3/2)</text>
<text x="252" y="96" fill="#7d3c98">impurezas: µ ∝ T^(3/2)</text>
<text x="168" y="168" fill="#1f4e9c">total (Matthiessen)</text>
</g></svg>
<figcaption>Esquema de la movilidad contra temperatura. A baja T manda la dispersión por impurezas ionizadas; a alta T, la dispersión por la red. La total siempre queda por debajo de las dos.</figcaption></figure>`;

  const figHall = R`<figure><svg viewBox="0 0 480 262" role="img" aria-label="Geometría del efecto Hall vista desde arriba">
<defs><marker id="s06flecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker>
<marker id="s06flechaR" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c0392b"/></marker></defs>
<g font-family="sans-serif" font-size="12" fill="#222">
<rect x="90" y="80" width="300" height="100" fill="#eef3fb" stroke="#333"/>
<line x1="20" y1="130" x2="86" y2="130" stroke="#333" stroke-width="2" marker-end="url(#s06flecha)"/>
<line x1="394" y1="130" x2="460" y2="130" stroke="#333" stroke-width="2" marker-end="url(#s06flecha)"/>
<text x="30" y="122">Iₓ</text><text x="430" y="122">Iₓ</text>
<g fill="none" stroke="#333"><circle cx="130" cy="130" r="7"/><circle cx="330" cy="130" r="7"/></g>
<circle cx="130" cy="130" r="2" fill="#333"/><circle cx="330" cy="130" r="2" fill="#333"/>
<text x="250" y="30">B (eje z) sale de la hoja: ⊙</text>
<line x1="210" y1="100" x2="210" y2="160" stroke="#c0392b" stroke-width="2" marker-end="url(#s06flechaR)"/>
<text x="218" y="118" fill="#c0392b">fuerza magnética</text>
<text x="218" y="134" fill="#c0392b">hacia la cara A</text>
<text x="240" y="174" text-anchor="middle" fill="#c0392b" font-weight="bold">+ + + + + + + + + +</text>
<rect x="232" y="72" width="16" height="8" fill="#333"/><text x="240" y="66" text-anchor="middle" font-weight="bold">B</text>
<rect x="232" y="180" width="16" height="8" fill="#333"/><text x="240" y="204" text-anchor="middle" font-weight="bold">A</text>
<rect x="112" y="72" width="12" height="8" fill="#777"/><text x="118" y="66" text-anchor="middle">C</text>
<rect x="356" y="72" width="12" height="8" fill="#777"/><text x="362" y="66" text-anchor="middle">D</text>
<text x="386" y="200" font-size="11">ancho w (en y)</text>
<text x="386" y="216" font-size="11">grosor t (en z)</text>
<text x="386" y="232" font-size="11">largo L (en x)</text>
<line x1="30" y1="240" x2="70" y2="240" stroke="#333" marker-end="url(#s06flecha)"/><text x="74" y="244">x</text>
<line x1="30" y1="240" x2="30" y2="205" stroke="#333" marker-end="url(#s06flecha)"/><text x="26" y="200" text-anchor="end">y</text>
<circle cx="30" cy="240" r="5" fill="none" stroke="#333"/><circle cx="30" cy="240" r="1.5" fill="#333"/><text x="22" y="256" text-anchor="end">z</text>
</g></svg>
<figcaption>Barra tipo p vista desde arriba. Con la corriente en +x y B en +z, la fuerza qv×B empuja a los huecos hacia la cara A (−y); ahí se acumulan y \(V_{AB}\) > 0. En una barra tipo n los electrones (que van en −x) también se desvían hacia A, pero su carga es negativa: \(V_{AB}\) < 0. C y D sirven para medir la resistividad.</figcaption></figure>`;

  registrarSeccion({
    id: 's06',
    num: 6,
    titulo: 'Deriva, movilidad y efecto Hall',
    unidad: 'Unidad 3 · Bandas y portadores',
    libro: 'Streetman & Banerjee, 7ª ed., §3.4–3.5',
    minutos: 45,
    objetivos: [
      'Escribir la corriente de deriva y la ley de Ohm microscópica.',
      'Calcular conductividad, resistividad y resistencia de una barra.',
      'Explicar cómo cambia la movilidad con el dopaje y la temperatura (regla de Matthiessen).',
      'Reconocer la saturación de velocidad a campos altos.',
      'Usar el efecto Hall para obtener tipo, concentración y movilidad del mayoritario.',
      'Explicar por qué el nivel de Fermi es plano en equilibrio.'
    ],
    lectura: R`
<h3>1. Deriva: el movimiento con campo</h3>
<p>Los <b>portadores de carga</b> son las partículas móviles que transportan carga y forman la corriente: los electrones de conducción (−q) y los huecos (+q). El hueco es una cuasipartícula, pero transporta carga igual que el electrón: lo que define a un portador es la carga que mueve, no la energía (un fonón lleva energía y no es portador).</p>
<p>Sin campo, los portadores se mueven al azar con su velocidad térmica (unos 10⁷ cm/s a 300 K) y chocan constantemente con la red y con las impurezas. Como cada choque los manda en una dirección cualquiera, su desplazamiento promedio es cero. El tiempo promedio entre choques es el <b>tiempo libre medio</b> t̄, del orden de 10⁻¹³ s.</p>
<p>Con un campo ℰ, entre choque y choque el portador se acelera; en cada choque pierde lo ganado. El resultado es una velocidad neta pequeña, la <b>velocidad de deriva</b> (o de arrastre), proporcional al campo. Igualando lo que el campo le da de momento con lo que pierde en los choques sale:</p>
<div class="formula">\[ \langle v_x \rangle = -\frac{q\bar t}{m_n^*}\,\mathcal{E}_x = -\mu_n \mathcal{E}_x \qquad \mu_n = \frac{q\bar t}{m_n^*} \]<p>µ es la movilidad (cm²/V·s). El signo menos indica que los electrones van contra el campo; los huecos van a favor.</p></div>
<p><mark>La movilidad mide qué tan rápido deriva un portador por unidad de campo: µ = \(v_d\)/ℰ = q t̄/m*.</mark> Choques menos frecuentes (t̄ grande) o masa efectiva pequeña dan más movilidad. En Si puro, µₙ = 1350 y µₚ = 480 cm²/V·s; en GaAs, µₙ = 8500.</p>
<p>La deriva es lenta comparada con el movimiento térmico. Con ℰ = 100 V/cm, en Si puro \(v_d\) = 1350 × 100 = 1.35×10⁵ cm/s, unas cien veces menos que la velocidad térmica. Es un pequeño corrimiento promedio encima de un movimiento al azar que sigue con todos sus choques.</p>

<h3>2. Corriente, conductividad y resistividad</h3>
<p>La <b>densidad de corriente</b> J es la corriente que cruza una unidad de área perpendicular al flujo (A/cm²; I = J·A). Para cada tipo de portador vale carga × concentración × velocidad. Sumando electrones y huecos:</p>
<div class="formula">\[ J_x = q\,(n\mu_n + p\mu_p)\,\mathcal{E}_x = \sigma\,\mathcal{E}_x \qquad \rho = \frac{1}{\sigma} \qquad R = \frac{\rho L}{A} \]<p>J = σℰ es la ley de Ohm microscópica. Integrada sobre una barra de largo L y sección A da V = IR.</p></div>
<p><mark>Electrones y huecos derivan en sentidos opuestos, pero como tienen carga opuesta sus corrientes de deriva van en el mismo sentido (el del campo) y se suman.</mark> Al revés, si dos cargas opuestas se mueven en el <i>mismo</i> sentido (por ejemplo, electrones y huecos que se difunden juntos), sus corrientes se restan.</p>
<ul>
<li>En un material tipo n, σ ≈ q·n₀·µₙ. Ejemplo: Si con Nd = 10¹⁶ cm⁻³ y µₙ ≈ 1350 da σ = 2.16 (Ω·cm)⁻¹ y ρ = 0.463 Ω·cm.</li>
<li>Si intrínseco: σ = q·nᵢ(µₙ + µₚ) = 4.39×10⁻⁶ (Ω·cm)⁻¹, o sea ρ ≈ 2.3×10⁵ Ω·cm. Dopar cambia ρ en muchos órdenes de magnitud.</li>
</ul>
<p>La <b>resistividad</b> es propiedad del material; la <b>resistencia</b> depende además de la geometría (L y A). Y se puede lograr la misma resistividad con dopajes distintos, porque ρ depende del producto concentración × movilidad: un tipo p necesita unas 1350/480 ≈ 2.8 veces más aceptores que donadores necesita un tipo n.</p>
<p>La corriente también calienta: es el <b>efecto Joule</b> (P = I²R). En cada choque el portador le entrega a la red la energía que ganó del campo.</p>

<h3>3. La movilidad depende de la temperatura y del dopaje</h3>
<p>Hay dos mecanismos principales de dispersión:</p>
<ul>
<li><b>Dispersión por la red (fonones).</b> Al calentar, la red vibra más, los choques aumentan y la movilidad <b>baja</b>: \(\mu_L \propto T^{-3/2}\).</li>
<li><b>Dispersión por impurezas ionizadas.</b> Un portador que pasa cerca de un ion se desvía por atracción o repulsión de Coulomb. Uno rápido pasa de largo y se desvía menos, así que este mecanismo pesa más a baja temperatura: \(\mu_I \propto T^{3/2}\). Además crece con la concentración de impurezas.</li>
</ul>
<div class="formula">\[ \frac{1}{\mu} = \frac{1}{\mu_L} + \frac{1}{\mu_I} \]<p>Regla de Matthiessen: los "inversos" (las tasas de choque) se suman. Por eso la movilidad total siempre es menor que la más chica de las dos.</p></div>
<p><mark>La dispersión por la red domina a alta temperatura (µ ∝ T^−3/2) y la dispersión por impurezas ionizadas domina a baja temperatura y con dopaje alto (µ ∝ T^3/2).</mark> <mark>A mayor dopaje, menor movilidad.</mark> Por eso, con dopaje alto ya no sirve µₙ = 1350: hay que leer µ de la gráfica de movilidad contra dopaje (Streetman fig. 3-23). Por ejemplo, con 10¹⁷ cm⁻³ de donadores µₙ ≈ 700 cm²/V·s.</p>
` + figMov + R`
<p>El máximo de la curva total está donde los dos mecanismos pesan igual. <mark>No hay una temperatura fija de movilidad máxima: el máximo depende del dopaje.</mark> Con dopaje ligero queda muy por debajo de 300 K (a temperatura ambiente ya manda la red). Al dopar más, la dispersión por impurezas pesa más, el cruce se corre hacia temperaturas más altas y el valor máximo baja.</p>
<div class="trampa"><b>Trampa de examen.</b> "La movilidad aumenta con el dopaje porque hay más portadores": <b>Falso</b>, hay más iones que dispersan. Ojo con "al calentar un semiconductor su conductividad aumenta": en uno <b>intrínseco</b> es verdadero (nᵢ crece exponencialmente y gana a la baja de movilidad). En un extrínseco dentro de la región extrínseca (en Si con dopaje moderado, más o menos de 150 a 450 K) n₀ ≈ Nd no cambia y la movilidad baja, así que σ baja un poco al calentar; sólo a T alta, cuando nᵢ alcanza al dopaje, vuelve a subir con fuerza.</div>

<h3>4. Campos altos: saturación de velocidad</h3>
<p>A campos bajos \(v_d\) = µℰ es lineal. Pero cuando el campo es grande (arriba de ~10³–10⁴ V/cm en Si), la velocidad de deriva se vuelve comparable con la térmica: los portadores se calientan (<b>portadores calientes</b>: su energía promedio queda por encima de la de equilibrio con la red, aunque el cristal siga a 300 K) y empiezan a perder la energía extra emitiendo fonones ópticos. <mark>A campos altos la velocidad de deriva deja de crecer con el campo y se satura en unos 10⁷ cm/s en Si.</mark> Por eso se le llama también <b>velocidad limitada por dispersión</b>: la energía que agrega el campo se va a la red en lugar de acelerar a los portadores.</p>
<div class="ejemplo"><b>Ejemplo (Ejemplo 3-7 del libro).</b> (a) Barra de Si de 1 µm de largo y 100 µm² de sección, con 10¹⁷ cm⁻³ de P y 10 V. El campo es 10 V/10⁻⁴ cm = 10⁵ V/cm: está saturado. I = q·A·n·\(v_s\) = (1.6×10⁻¹⁹)(10⁻⁶ cm²)(10¹⁷)(10⁷) = 0.16 A. (b) En Si puro con 100 V/cm, \(v_d\) = 1350 × 100 = 1.35×10⁵ cm/s y cruzar 1 µm toma 0.74 ns; con 10⁵ V/cm toma 10⁻⁴/10⁷ = 10 ps.</div>
<div class="trampa"><b>Trampa de examen.</b> "Si se duplica el voltaje en una barra corta de Si, la corriente siempre se duplica": <b>Falso</b> si el campo ya está en saturación; ahí la corriente casi no cambia.</div>

<h3>5. El efecto Hall</h3>
<p>Toma una barra tipo p con corriente Iₓ en +x y aplica un campo magnético \(B_z\) perpendicular. La fuerza sobre cada hueco es \(\mathbf{F} = q(\boldsymbol{\mathcal{E}} + \mathbf{v}\times\mathbf{B})\), y el término magnético empuja a los huecos hacia la cara −y. Se acumulan ahí hasta que crean un campo transversal \(\mathcal{E}_y\) que equilibra exactamente esa fuerza: \(\mathcal{E}_y\) = vₓ\(B_z\). A partir de ahí los huecos vuelven a ir derechos. Ese campo produce el <b>voltaje Hall</b> \(V_{AB}\) = \(\mathcal{E}_y\)·w.</p>
` + figHall + R`
<div class="formula">\[ R_H = \frac{\mathcal{E}_y}{J_x B_z} = \frac{1}{q p_0} \qquad p_0 = \frac{I_x B_z}{q\, t\, V_{AB}} \qquad \rho = \frac{V_{CD}/I_x}{L/(w t)} \qquad \mu_p = \frac{1}{q\rho p_0} = \frac{R_H}{\rho} \]<p>\(R_H\) es el coeficiente Hall (para tipo n, \(R_H = -1/qn_0\)). t es el grosor, w el ancho y L el largo de la barra.</p></div>
<p><mark>El signo del voltaje Hall indica el tipo de portador mayoritario, su magnitud da la concentración y, junto con la resistividad, da la movilidad.</mark></p>
<div class="trampa"><b>Trampa de examen.</b> "En una barra tipo n los electrones se desvían hacia el lado contrario al que se desviarían los huecos": <b>Falso</b>. Los electrones van en −x y tienen carga −q: los dos signos se cancelan y se desvían hacia la <b>misma</b> cara que los huecos. Lo que cambia es el signo de la carga acumulada, y por eso el de \(V_{AB}\).</div>
<div class="ejemplo"><b>Ejemplo (Ejemplo 3-8 del libro).</b> Barra con w = 0.1 mm, t = 10 µm, L = 5 mm, \(B_z\) = 10 kG = 10⁻⁴ Wb/cm², Iₓ = 1 mA, \(V_{AB}\) = −2 mV y \(V_{CD}\) = 100 mV. El signo negativo indica electrones. n₀ = Iₓ\(B_z\)/(q t |\(V_{AB}\)|) = (10⁻³)(10⁻⁴)/[(1.6×10⁻¹⁹)(10⁻³)(2×10⁻³)] = 3.125×10¹⁷ cm⁻³. ρ = (0.1/10⁻³)/(0.5/(0.01 × 10⁻³)) = 0.002 Ω·cm. µₙ = 1/(qρn₀) = 10 000 cm²/V·s.</div>

<h3>6. El nivel de Fermi es plano en equilibrio</h3>
<p>Junta dos materiales que puedan intercambiar electrones: dos semiconductores distintos, una región n y una p, un metal y un semiconductor, o dos zonas de un dopaje no uniforme. En equilibrio no puede haber flujo neto de electrones ni de energía entre ellos. El flujo de 1 a 2 a cada energía va como N₁f₁·N₂(1 − f₂), y el de regreso como N₂f₂·N₁(1 − f₁). Igualarlos exige f₁(E) = f₂(E) para toda E, lo que sólo pasa si los dos tienen el mismo EF.</p>
<p><mark>En equilibrio el nivel de Fermi es constante en todo el sistema (dEF/dx = 0): no puede tener saltos ni pendiente.</mark> Lo que se dobla son las bandas (Ec, Ev, Eᵢ). Esta idea es la base de la unión p-n: al juntar p y n, las bandas se curvan justo lo necesario para alinear los EF.</p>
<div class="clave"><b>Idea clave.</b> Un gradiente en el nivel de Fermi significa que hay corriente, o sea que el sistema no está en equilibrio. Si una afirmación habla de "equilibrio" y de "EF inclinado" a la vez, es falsa.</div>
`,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Definiciones que pregunta el profe',
        tarjetas: [
          { frente: 'Tipos de corriente en un semiconductor', reverso: R`Deriva (por campo eléctrico) y difusión (por gradiente de concentración).` },
          { frente: 'Movilidad', reverso: R`Velocidad de deriva por unidad de campo: \(\mu = v_d/\mathcal{E} = q\bar t/m^*\), en cm²/V·s.` },
          { frente: 'Tiempo libre medio', reverso: R`Tiempo promedio entre choques sucesivos de un portador, t̄ ≈ 10⁻¹³ s.` },
          { frente: 'Velocidad de arrastre (deriva)', reverso: R`Velocidad neta promedio en la dirección del campo: \(\langle v_x\rangle = -(q\bar t/m_n^*)\mathcal{E}_x\) para electrones.` },
          { frente: 'Ley de Ohm microscópica', reverso: R`\(J = \sigma\mathcal{E}\), con \(\sigma = q(n\mu_n + p\mu_p)\).` },
          { frente: 'Resistividad contra resistencia', reverso: R`Resistividad ρ: propiedad del material (Ω·cm). Resistencia R = ρL/A: depende también de la geometría (Ω).` },
          { frente: 'Efecto Joule', reverso: R`La corriente disipa calor, P = I²R: en cada choque el portador cede a la red la energía que ganó del campo.` },
          { frente: 'Tipos de dispersión (scattering)', reverso: R`Por la red (fonones), µ ∝ T^−3/2, domina a alta T; por impurezas ionizadas, µ ∝ T^3/2, domina a baja T y dopaje alto. Se combinan con Matthiessen.` },
          { frente: 'Saturación de velocidad', reverso: R`A campos altos (≳10⁴ V/cm en Si) los portadores calientes pierden energía con fonones ópticos y \(v_d\) se queda en ≈10⁷ cm/s.` },
          { frente: 'Efecto Hall', reverso: R`Con corriente en x y B en z, la fuerza de Lorentz acumula carga en un lado y aparece un voltaje transversal \(V_{AB}\). Su signo da el tipo de portador y su magnitud la concentración.` }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: medición Hall (Ejemplo 3-8)',
        enunciado: R`Barra con w = 0.1 mm, t = 10 µm y L = 5 mm. \(B_z\) = 10 kG (1 kG = 10⁻⁵ Wb/cm²), Iₓ = 1 mA, \(V_{AB}\) = −2 mV y \(V_{CD}\) = 100 mV. Encuentra el tipo, la concentración y la movilidad del mayoritario.`,
        pasos: [
          R`Unidades en cm: w = 0.01 cm, t = 10⁻³ cm, L = 0.5 cm, \(B_z\) = 10 × 10⁻⁵ = 10⁻⁴ Wb/cm².`,
          R`Signo: \(V_{AB}\) < 0, así que los mayoritarios son <b>electrones</b> (tipo n).`,
          R`Concentración: \(n_0 = \dfrac{I_x B_z}{q\,t\,|V_{AB}|} = \dfrac{(10^{-3})(10^{-4})}{(1.6\times10^{-19})(10^{-3})(2\times10^{-3})} = 3.125\times10^{17}\) cm⁻³.`,
          R`Resistividad: \(R = V_{CD}/I_x = 100\ \Omega\); \(L/(wt) = 0.5/(0.01\times10^{-3}) = 5\times10^{4}\) cm⁻¹; \(\rho = 100/5\times10^4 = 0.002\ \Omega\)·cm.`,
          R`Movilidad: \(\mu_n = \dfrac{1}{q\rho n_0} = \dfrac{1}{(1.6\times10^{-19})(0.002)(3.125\times10^{17})} = 10\,000\) cm²/V·s.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: resistividad de un Si tipo n',
        enunciado: R`Un Si a 300 K tiene Nd = 10¹⁶ cm⁻³ y µₙ = 1350 cm²/V·s. ¿Cuánto vale su resistividad?`,
        respuesta: 0.463,
        tolerancia: 0.02,
        unidades: 'Ω·cm',
        pasos: [
          R`Tipo n con n₀ ≈ Nd = 10¹⁶ cm⁻³; los huecos no cuentan (p₀ = 2.25×10⁴).`,
          R`\(\sigma = q n_0 \mu_n = (1.6\times10^{-19})(10^{16})(1350) = 2.16\ (\Omega\cdot cm)^{-1}\).`,
          R`\(\rho = 1/\sigma = 0.463\ \Omega\)·cm. Una barra de 1 mm de largo y 10⁻⁴ cm² de sección tendría R = ρL/A = 463 Ω.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: regla de Matthiessen',
        enunciado: R`A cierta temperatura, la movilidad limitada por la red es \(\mu_L\) = 1500 cm²/V·s y la limitada por impurezas es \(\mu_I\) = 3000 cm²/V·s. ¿Cuánto vale la movilidad total?`,
        respuesta: 1000,
        tolerancia: 0.02,
        unidades: 'cm²/V·s',
        pasos: [
          R`\(1/\mu = 1/1500 + 1/3000 = 3/3000\).`,
          R`\(\mu = 1000\) cm²/V·s, menor que las dos movilidades parciales, como debe ser.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: corriente en saturación',
        enunciado: R`Una barra de Si de 2 µm de largo y 50 µm² de sección tiene 10¹⁶ cm⁻³ de P. Se le aplican 20 V. Usando \(v_s\) = 10⁷ cm/s, ¿cuánta corriente circula, en mA?`,
        respuesta: 8,
        tolerancia: 0.03,
        unidades: 'mA',
        pasos: [
          R`Campo: \(\mathcal{E} = 20\ \text{V}/(2\times10^{-4}\ \text{cm}) = 10^{5}\) V/cm: régimen de saturación.`,
          R`Sección: 50 µm² = 50×10⁻⁸ cm² = 5×10⁻⁷ cm².`,
          R`\(I = qAn v_s = (1.6\times10^{-19})(5\times10^{-7})(10^{16})(10^{7}) = 8\times10^{-3}\) A = 8 mA.`
        ]
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`Electrones y huecos derivan en sentidos opuestos, y por eso sus corrientes de deriva se restan.`, respuesta: false,
          explicacion: R`Falso: van en sentidos opuestos pero con carga opuesta, así que las dos corrientes van en el sentido del campo y se suman.` },
        { tipo: 'vf', texto: R`En Si a 300 K la movilidad de los electrones es mayor que la de los huecos.`, respuesta: true,
          explicacion: R`Verdadero: µₙ ≈ 1350 y µₚ ≈ 480 cm²/V·s.` },
        { tipo: 'vf', texto: R`La movilidad aumenta al aumentar la concentración de impurezas ionizadas, porque hay más portadores.`, respuesta: false,
          explicacion: R`Falso: más iones significa más dispersión; la movilidad baja.` },
        { tipo: 'vf', texto: R`La dispersión por la red domina a temperaturas altas y hace que la movilidad baje como T^(−3/2).`, respuesta: true,
          explicacion: R`Verdadero: más vibración de la red, más choques.` },
        { tipo: 'vf', texto: R`La dispersión por impurezas ionizadas afecta más a los portadores rápidos, por eso domina a temperaturas altas.`, respuesta: false,
          explicacion: R`Falso: los portadores rápidos se desvían menos; la dispersión por impurezas domina a baja temperatura (\(\mu_I\) ∝ T^(3/2)).` },
        { tipo: 'vf', texto: R`Con la regla de Matthiessen, la movilidad total siempre es menor que la menor de las movilidades parciales.`, respuesta: true,
          explicacion: R`Verdadero: \(1/\mu = 1/\mu_L + 1/\mu_I > 1/\mu_{min}\).` },
        { tipo: 'vf', texto: R`Una muestra de Si tipo n y otra tipo p pueden tener la misma resistividad aunque tengan dopajes distintos.`, respuesta: true,
          explicacion: R`Verdadero: ρ depende del producto concentración × movilidad; el tipo p necesita ~2.8 veces más dopaje.` },
        { tipo: 'vf', texto: R`La resistencia de una barra semiconductora es una propiedad del material y no depende de su geometría.`, respuesta: false,
          explicacion: R`Falso: eso es la resistividad. La resistencia es R = ρL/A.` },
        { tipo: 'vf', texto: R`A campos muy altos la velocidad de deriva en Si sigue creciendo en proporción al campo.`, respuesta: false,
          explicacion: R`Falso: se satura en unos 10⁷ cm/s.` },
        { tipo: 'vf', texto: R`En el efecto Hall, con la misma corriente y el mismo campo magnético, los electrones de una barra tipo n se desvían hacia la cara contraria a la que irían los huecos de una barra tipo p.`, respuesta: false,
          explicacion: R`Falso: se desvían hacia la misma cara (velocidad y carga cambian de signo a la vez). Cambia el signo de la carga acumulada y, por tanto, el de \(V_{AB}\).` },
        { tipo: 'vf', texto: R`Con la convención del libro, un voltaje Hall \(V_{AB}\) negativo indica que los mayoritarios son electrones.`, respuesta: true,
          explicacion: R`Verdadero: así se concluye en el Ejemplo 3-8 (\(V_{AB}\) = −2 mV, tipo n).` },
        { tipo: 'vf', texto: R`El coeficiente Hall \(R_H\) = 1/(qp₀) es mayor cuanto más dopada está la muestra.`, respuesta: false,
          explicacion: R`Falso: \(R_H\) es inversamente proporcional a la concentración; más dopaje, menor \(R_H\) y menor voltaje Hall.` },
        { tipo: 'vf', texto: R`En equilibrio térmico el nivel de Fermi puede tener pendiente si el dopaje cambia con la posición.`, respuesta: false,
          explicacion: R`Falso: en equilibrio EF es plano; lo que se inclina son las bandas.` },
        { tipo: 'vf', texto: R`En un semiconductor intrínseco la conductividad aumenta con la temperatura aunque la movilidad disminuya.`, respuesta: true,
          explicacion: R`Verdadero: nᵢ crece exponencialmente con T y eso pesa más que la baja de µ.` },
        { tipo: 'opcion', texto: R`¿Qué indica directamente el signo del voltaje Hall?`,
          opciones: ['El tipo de portador mayoritario', 'La movilidad', 'La resistividad', 'El tiempo de vida de los minoritarios'],
          correcta: 0, explicacion: R`El signo da el tipo; la magnitud da la concentración; con ρ se saca la movilidad.` },
        { tipo: 'opcion', texto: R`¿Cuál es la expresión de la movilidad en términos del tiempo libre medio y la masa efectiva?`,
          opciones: [R`\(\mu = q\bar t/m^*\)`, R`\(\mu = m^*/(q\bar t)\)`, R`\(\mu = q m^*/\bar t\)`, R`\(\mu = \bar t/(q m^*)\)`],
          correcta: 0, explicacion: R`Más tiempo entre choques y menos masa, más movilidad.` },
        { tipo: 'opcion', texto: R`La velocidad de saturación de los electrones en Si es del orden de:`,
          opciones: ['10⁷ cm/s', '10³ cm/s', '10⁵ cm/s', '3×10¹⁰ cm/s'],
          correcta: 0, explicacion: R`≈10⁷ cm/s, comparable con la velocidad térmica.` },
        { tipo: 'numerica', texto: R`¿Cuánto vale la resistividad del Si intrínseco a 300 K? (nᵢ = 1.5×10¹⁰ cm⁻³, µₙ = 1350, µₚ = 480 cm²/V·s)`,
          respuesta: 2.28e5, tolerancia: 0.03, unidades: 'Ω·cm',
          explicacion: R`\(\sigma = q n_i(\mu_n+\mu_p) = (1.6\times10^{-19})(1.5\times10^{10})(1830) = 4.39\times10^{-6}\); \(\rho = 2.28\times10^{5}\ \Omega\)·cm.` },
        { tipo: 'numerica', texto: R`En una medición Hall, Iₓ = 1 mA, \(B_z\) = 10⁻⁴ Wb/cm², grosor t = 10 µm y \(V_{AB}\) = +4 mV. ¿Cuál es la concentración de huecos?`,
          respuesta: 1.5625e17, tolerancia: 0.03, unidades: 'cm⁻³',
          explicacion: R`\(p_0 = I_xB_z/(q t V_{AB}) = (10^{-3})(10^{-4})/[(1.6\times10^{-19})(10^{-3})(4\times10^{-3})] = 1.56\times10^{17}\) cm⁻³. \(V_{AB}\) > 0: tipo p.` },
        { tipo: 'numerica', texto: R`Los electrones en Si tienen µₙ = 1350 cm²/V·s y masa efectiva de conductividad 0.26 m₀ (m₀ = 9.11×10⁻³¹ kg). ¿Cuánto vale el tiempo libre medio, en segundos?`,
          respuesta: 2.0e-13, tolerancia: 0.03, unidades: 's',
          explicacion: R`Pasa µ a SI: 0.135 m²/V·s. \(\bar t = \mu m^*/q = (0.135)(0.26)(9.11\times10^{-31})/(1.6\times10^{-19}) = 2.0\times10^{-13}\) s.` }
      ]
    }
  });
})();
