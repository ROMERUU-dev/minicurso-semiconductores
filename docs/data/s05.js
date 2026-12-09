(function () {
  const R = String.raw;

  const figFD = R`<figure><svg viewBox="0 0 360 276" role="img" aria-label="Función de Fermi-Dirac a varias temperaturas">
<g font-family="sans-serif" font-size="12" fill="#222">
<line x1="70" y1="250" x2="330" y2="250" stroke="#555"/>
<line x1="70" y1="250" x2="70" y2="24" stroke="#555"/>
<text x="62" y="22" text-anchor="end">E</text>
<text x="336" y="254">f(E)</text>
<text x="70" y="266" text-anchor="middle">0</text><text x="190" y="266" text-anchor="middle">1/2</text><text x="310" y="266" text-anchor="middle">1</text>
<line x1="190" y1="246" x2="190" y2="254" stroke="#555"/><line x1="310" y1="246" x2="310" y2="254" stroke="#555"/>
<line x1="70" y1="140" x2="320" y2="140" stroke="#999" stroke-dasharray="4 3"/>
<text x="62" y="144" text-anchor="end">EF</text>
<path d="M72,40 L72,140 L310,140 L310,240" fill="none" stroke="#555" stroke-width="2" stroke-dasharray="6 4"/>
<path d="M310.0,240.0 L310.0,236.7 L310.0,233.3 L310.0,230.0 L309.9,226.7 L309.9,223.3 L309.9,220.0 L309.9,216.7 L309.8,213.3 L309.7,210.0 L309.6,206.7 L309.5,203.3 L309.3,200.0 L309.0,196.7 L308.6,193.3 L308.1,190.0 L307.4,186.7 L306.4,183.3 L305.1,180.0 L303.2,176.7 L300.8,173.3 L297.4,170.0 L293.0,166.7 L287.2,163.3 L279.6,160.0 L270.0,156.7 L258.1,153.3 L243.8,150.0 L227.3,146.7 L209.1,143.3 L190.0,140.0 L170.9,136.7 L152.7,133.3 L136.2,130.0 L121.9,126.7 L110.0,123.3 L100.4,120.0 L92.8,116.7 L87.0,113.3 L82.6,110.0 L79.2,106.7 L76.8,103.3 L74.9,100.0 L73.6,96.7 L72.6,93.3 L71.9,90.0 L71.4,86.7 L71.0,83.3 L70.7,80.0 L70.5,76.7 L70.4,73.3 L70.3,70.0 L70.2,66.7 L70.1,63.3 L70.1,60.0 L70.1,56.7 L70.1,53.3 L70.0,50.0 L70.0,46.7 L70.0,43.3 L70.0,40.0" fill="none" stroke="#1f4e9c" stroke-width="2.2"/>
<path d="M306.3,240.0 L305.8,236.7 L305.2,233.3 L304.5,230.0 L303.7,226.7 L302.8,223.3 L301.7,220.0 L300.5,216.7 L299.2,213.3 L297.7,210.0 L296.0,206.7 L294.0,203.3 L291.8,200.0 L289.3,196.7 L286.5,193.3 L283.4,190.0 L280.0,186.7 L276.1,183.3 L271.9,180.0 L267.2,176.7 L262.1,173.3 L256.6,170.0 L250.6,166.7 L244.1,163.3 L237.3,160.0 L230.1,156.7 L222.5,153.3 L214.6,150.0 L206.6,146.7 L198.3,143.3 L190.0,140.0 L181.7,136.7 L173.4,133.3 L165.4,130.0 L157.5,126.7 L149.9,123.3 L142.7,120.0 L135.9,116.7 L129.4,113.3 L123.4,110.0 L117.9,106.7 L112.8,103.3 L108.1,100.0 L103.9,96.7 L100.0,93.3 L96.6,90.0 L93.5,86.7 L90.7,83.3 L88.2,80.0 L86.0,76.7 L84.0,73.3 L82.3,70.0 L80.8,66.7 L79.5,63.3 L78.3,60.0 L77.2,56.7 L76.3,53.3 L75.5,50.0 L74.8,46.7 L74.2,43.3 L73.7,40.0" fill="none" stroke="#c0392b" stroke-width="2.2"/>
<circle cx="190" cy="140" r="4" fill="#222"/>
<text x="196" y="132">f(EF) = 1/2</text>
<text x="230" y="70" fill="#555">T = 0 K (escalón)</text>
<text x="230" y="86" fill="#1f4e9c">T = 300 K</text>
<text x="230" y="102" fill="#c0392b">T ≈ 700 K</text>
<text x="96" y="230">estados llenos</text>
<text x="96" y="56">estados vacíos</text>
</g></svg>
<figcaption>Fermi–Dirac (energía en vertical, ±0.25 eV alrededor de EF). Todas las curvas pasan por 1/2 en EF y son simétricas respecto a ese punto; al subir T la transición se ensancha.</figcaption></figure>`;

  const figNT = R`<figure><svg viewBox="0 0 400 262" role="img" aria-label="Concentración de electrones contra temperatura en Si tipo n">
<g font-family="sans-serif" font-size="12" fill="#222">
<rect x="60" y="25" width="45.7" height="195" fill="#e8f0fb"/>
<rect x="288.6" y="25" width="91.4" height="195" fill="#fbecea"/>
<line x1="60" y1="220" x2="384" y2="220" stroke="#555"/>
<line x1="60" y1="220" x2="60" y2="22" stroke="#555"/>
<text x="55" y="224" text-anchor="end">10¹²</text><text x="55" y="186" text-anchor="end">10¹³</text><text x="55" y="148" text-anchor="end">10¹⁴</text><text x="55" y="110" text-anchor="end">10¹⁵</text><text x="55" y="72" text-anchor="end">10¹⁶</text><text x="55" y="34" text-anchor="end">10¹⁷</text>
<text x="105.7" y="236" text-anchor="middle">100</text><text x="197.1" y="236" text-anchor="middle">300</text><text x="288.6" y="236" text-anchor="middle">500</text><text x="380" y="236" text-anchor="middle">700</text>
<text x="380" y="254" text-anchor="end">T (K)</text>
<text x="64" y="16">n₀ (cm⁻³, escala log)</text>
<path d="M233.7,217.2 L238.3,208.7 L242.9,200.7 L247.4,193.0 L252.0,185.6 L256.6,178.6 L261.1,171.8 L265.7,165.3 L270.3,159.2 L274.9,153.2 L279.4,147.5 L284.0,142.0 L288.6,136.7 L293.1,131.6 L297.7,126.6 L302.3,121.9 L306.9,117.3 L311.4,112.9 L316.0,108.6 L320.6,104.4 L325.1,100.4 L329.7,96.5 L334.3,92.8 L338.9,89.1 L343.4,85.6 L348.0,82.1 L352.6,78.8 L357.1,75.5 L361.7,72.4 L366.3,69.3 L370.9,66.3 L375.4,63.4 L380.0,60.5" fill="none" stroke="#c0392b" stroke-width="1.8" stroke-dasharray="5 4"/>
<path d="M73.7,199.4 L75.5,181.0 L77.4,166.4 L79.2,154.6 L81.0,144.9 L82.9,137.0 L84.7,130.4 L86.5,125.0 L88.3,120.6 L90.2,117.1 L92.0,114.4 L93.8,112.3 L95.7,110.7 L97.5,109.5 L99.3,108.6 L101.1,108.0 L103.0,107.5 L104.8,107.2 L105.7,107.0 L110.3,106.6 L114.9,106.4 L119.4,106.2 L124.0,106.2 L128.6,106.1 L133.1,106.1 L137.7,106.1 L142.3,106.0 L146.9,106.0 L151.4,106.0 L156.0,106.0 L160.6,106.0 L165.1,106.0 L169.7,106.0 L174.3,106.0 L178.9,106.0 L183.4,106.0 L188.0,106.0 L192.6,106.0 L197.1,106.0 L201.7,106.0 L206.3,106.0 L210.9,106.0 L215.4,106.0 L220.0,106.0 L224.6,106.0 L229.1,106.0 L233.7,106.0 L238.3,106.0 L242.9,106.0 L247.4,106.0 L252.0,106.0 L256.6,106.0 L261.1,106.0 L265.7,106.0 L270.3,106.0 L274.9,105.9 L279.4,105.9 L284.0,105.8 L288.6,105.6 L293.1,105.3 L297.7,104.8 L302.3,104.0 L306.9,102.9 L311.4,101.3 L316.0,99.4 L320.6,97.2 L325.1,94.7 L329.7,91.9 L334.3,89.1 L338.9,86.2 L343.4,83.2 L348.0,80.2 L352.6,77.2 L357.1,74.2 L361.7,71.3 L366.3,68.4 L370.9,65.5 L375.4,62.7 L380.0,60.0" fill="none" stroke="#1f4e9c" stroke-width="2.4"/>
<text x="196" y="96" text-anchor="middle">extrínseca: n₀ ≈ Nd</text>
<text x="334" y="44" text-anchor="middle">intrínseca</text>
<text x="292" y="160" fill="#c0392b">nᵢ</text>
<text x="70" y="214" text-anchor="start" transform="rotate(-90 70 214)">congelamiento</text>
</g></svg>
<figcaption>Si con Nd = 10¹⁵ cm⁻³ (curva calculada con ionización de donadores; esquemática en los detalles). Abajo de ~100 K los electrones se "congelan" en los donadores; de ~100 a ~500 K n₀ ≈ Nd; arriba de ~500 K nᵢ supera a Nd.</figcaption></figure>`;

  const figNueve = R`<figure><svg viewBox="0 0 480 252" role="img" aria-label="Red de nueve átomos dopada tipo n y tipo p">
<g font-family="sans-serif" font-size="13" fill="#222" text-anchor="middle">
<g stroke="#888" stroke-width="2">
<line x1="50" y1="50" x2="190" y2="50"/><line x1="50" y1="120" x2="190" y2="120"/><line x1="50" y1="190" x2="190" y2="190"/>
<line x1="50" y1="50" x2="50" y2="190"/><line x1="120" y1="50" x2="120" y2="190"/><line x1="190" y1="50" x2="190" y2="190"/>
<line x1="290" y1="50" x2="430" y2="50"/><line x1="290" y1="120" x2="430" y2="120"/><line x1="290" y1="190" x2="430" y2="190"/>
<line x1="290" y1="50" x2="290" y2="190"/><line x1="360" y1="50" x2="360" y2="190"/><line x1="430" y1="50" x2="430" y2="190"/>
</g>
<g fill="#1f4e9c">
<circle cx="80" cy="46" r="3"/><circle cx="90" cy="54" r="3"/><circle cx="150" cy="46" r="3"/><circle cx="160" cy="54" r="3"/>
<circle cx="80" cy="116" r="3"/><circle cx="90" cy="124" r="3"/><circle cx="150" cy="116" r="3"/><circle cx="160" cy="124" r="3"/>
<circle cx="80" cy="186" r="3"/><circle cx="90" cy="194" r="3"/><circle cx="150" cy="186" r="3"/><circle cx="160" cy="194" r="3"/>
<circle cx="46" cy="80" r="3"/><circle cx="54" cy="90" r="3"/><circle cx="116" cy="80" r="3"/><circle cx="124" cy="90" r="3"/><circle cx="186" cy="80" r="3"/><circle cx="194" cy="90" r="3"/>
<circle cx="46" cy="150" r="3"/><circle cx="54" cy="160" r="3"/><circle cx="116" cy="150" r="3"/><circle cx="124" cy="160" r="3"/><circle cx="186" cy="150" r="3"/><circle cx="194" cy="160" r="3"/>
<circle cx="320" cy="46" r="3"/><circle cx="330" cy="54" r="3"/><circle cx="390" cy="46" r="3"/><circle cx="400" cy="54" r="3"/>
<circle cx="320" cy="116" r="3"/><circle cx="330" cy="124" r="3"/><circle cx="390" cy="116" r="3"/>
<circle cx="320" cy="186" r="3"/><circle cx="330" cy="194" r="3"/><circle cx="390" cy="186" r="3"/><circle cx="400" cy="194" r="3"/>
<circle cx="286" cy="80" r="3"/><circle cx="294" cy="90" r="3"/><circle cx="356" cy="80" r="3"/><circle cx="364" cy="90" r="3"/><circle cx="426" cy="80" r="3"/><circle cx="434" cy="90" r="3"/>
<circle cx="286" cy="150" r="3"/><circle cx="294" cy="160" r="3"/><circle cx="356" cy="150" r="3"/><circle cx="364" cy="160" r="3"/><circle cx="426" cy="150" r="3"/><circle cx="434" cy="160" r="3"/>
</g>
<circle cx="400" cy="124" r="4" fill="#fff" stroke="#c0392b" stroke-width="2"/>
<text x="398" y="106" fill="#c0392b" font-size="12">hueco</text>
<g fill="#fff" stroke="#333">
<circle cx="50" cy="50" r="15"/><circle cx="120" cy="50" r="15"/><circle cx="190" cy="50" r="15"/>
<circle cx="50" cy="120" r="15"/><circle cx="190" cy="120" r="15"/>
<circle cx="50" cy="190" r="15"/><circle cx="120" cy="190" r="15"/><circle cx="190" cy="190" r="15"/>
<circle cx="290" cy="50" r="15"/><circle cx="360" cy="50" r="15"/><circle cx="430" cy="50" r="15"/>
<circle cx="290" cy="120" r="15"/><circle cx="430" cy="120" r="15"/>
<circle cx="290" cy="190" r="15"/><circle cx="360" cy="190" r="15"/><circle cx="430" cy="190" r="15"/>
</g>
<circle cx="120" cy="120" r="15" fill="#fde2c4" stroke="#333"/><circle cx="360" cy="120" r="15" fill="#d6ecd2" stroke="#333"/>
<g font-size="11">
<text x="50" y="54">Si</text><text x="120" y="54">Si</text><text x="190" y="54">Si</text><text x="50" y="124">Si</text><text x="190" y="124">Si</text><text x="50" y="194">Si</text><text x="120" y="194">Si</text><text x="190" y="194">Si</text>
<text x="290" y="54">Si</text><text x="360" y="54">Si</text><text x="430" y="54">Si</text><text x="290" y="124">Si</text><text x="430" y="124">Si</text><text x="290" y="194">Si</text><text x="360" y="194">Si</text><text x="430" y="194">Si</text>
<text x="120" y="124">P⁺</text><text x="360" y="124">B⁻</text>
</g>
<circle cx="120" cy="120" r="38" fill="none" stroke="#c0392b" stroke-dasharray="4 3"/>
<circle cx="147" cy="93" r="4" fill="#c0392b"/>
<text x="160" y="92" fill="#c0392b" font-size="12" text-anchor="start">e⁻</text>
<text x="120" y="228" font-weight="bold">Tipo n (P, columna V)</text>
<text x="360" y="228" font-weight="bold">Tipo p (B, columna III)</text>
<text x="120" y="245" font-size="11">el 5º electrón queda débilmente ligado</text>
<text x="360" y="245" font-size="11">falta un electrón en un enlace</text>
</g></svg>
<figcaption>Cada línea es un enlace covalente con sus dos electrones (●). El P aporta un quinto electrón casi libre; el B deja un enlace incompleto (○ = hueco).</figcaption></figure>`;

  registrarSeccion({
    id: 's05',
    num: 5,
    titulo: 'Portadores en equilibrio',
    unidad: 'Unidad 3 · Bandas y portadores',
    libro: 'Streetman & Banerjee, 7ª ed., §3.2.3–3.3',
    minutos: 50,
    objetivos: [
      'Diferenciar material intrínseco y extrínseco y explicar cómo un donador o un aceptor crea portadores.',
      'Usar Fermi–Dirac y la densidad de estados para entender de dónde salen n₀ y p₀.',
      'Calcular n₀, p₀ y la posición de EF con nᵢ y la ley de acción de masas.',
      'Aplicar la neutralidad de carga a materiales compensados.',
      'Describir n₀ contra T: congelamiento, región extrínseca y región intrínseca.'
    ],
    lectura: R`
<h3>1. Material intrínseco</h3>
<p>Un semiconductor <b>intrínseco</b> es un cristal perfecto, sin impurezas. Sus únicos portadores salen de la <b>generación térmica de pares electrón-hueco</b>: la vibración de la red rompe algunos enlaces. <mark>En un semiconductor intrínseco cada electrón de conducción deja un hueco, así que n₀ = p₀ = nᵢ.</mark> En equilibrio la tasa de generación es igual a la de recombinación: \(g_i = r_i = \alpha_r n_0 p_0 = \alpha_r n_i^2\).</p>
<p>Para el Si a 300 K el libro usa nᵢ = 1.5×10¹⁰ cm⁻³. Comparado con los 5×10²² átomos/cm³ es poquísimo: un electrón libre por cada ~3×10¹² átomos. nᵢ depende muchísimo de la temperatura y de Eg:</p>
<div class="formula">\[ n_i \propto T^{3/2}\, e^{-E_g/2kT} \]<p>Más temperatura o menos Eg dan muchos más portadores intrínsecos.</p></div>

<h3>2. Material extrínseco: donadores y aceptores</h3>
<p><b>Dopar</b> es agregar impurezas controladas para cambiar la concentración de portadores. Un material dopado es <b>extrínseco</b>.</p>
<ul>
<li><b>Donadores</b> (columna V: P, As, Sb). Cuatro de sus cinco electrones forman los enlaces con el Si; el quinto queda débilmente ligado. Su nivel Ed está apenas debajo de Ec (P 0.044 eV, As 0.049 eV, Sb 0.039 eV), así que a 300 K prácticamente todos se ionizan: queda un electrón en conducción y un ion fijo Nd⁺.</li>
<li><b>Aceptores</b> (columna III: B, Al, Ga, In). Les falta un electrón para completar los cuatro enlaces. Su nivel Ea está apenas arriba de Ev (B 0.045 eV, Al 0.057 eV, Ga 0.065 eV, In 0.16 eV); toman un electrón de valencia y dejan un hueco, más un ion fijo Na⁻.</li>
</ul>
<p><mark>Los donadores (columna V: P, As, Sb) crean un nivel Ed justo debajo de Ec y ceden electrones; los aceptores (columna III: B, Al, Ga, In) crean un nivel Ea justo arriba de Ev y aceptan electrones, dejando huecos.</mark></p>
<p>En los III–V las reglas cambian según la subred: S, Se y Te (columna VI) en sitio de As son donadores; Be, Zn y Cd (columna II) en sitio de Ga son aceptores. <mark>Un dopante anfotérico, como el Si en GaAs, actúa como donador si ocupa un sitio de Ga y como aceptor si ocupa un sitio de As.</mark></p>
<div class="clave"><b>Idea clave.</b> En un extrínseco hay <b>cuatro</b> tipos de carga: electrones y huecos (móviles) y donadores ionizados Nd⁺ y aceptores ionizados Na⁻ (fijos en la red). Los iones no conducen, pero sí cuentan en el balance de carga. El portador que abunda es el <b>mayoritario</b>; el otro, el <b>minoritario</b>.</div>
<div class="trampa"><b>Trampa de examen.</b> "Al dopar con fósforo aumentan los electrones y también los huecos": <b>Falso</b>. Más electrones significa más recombinación y menos huecos, porque n₀p₀ = nᵢ² se sigue cumpliendo. Otra: "los iones Nd⁺ derivan con el campo y aportan corriente": <b>Falso</b>, están fijos en la red.</div>

<h3>3. La distribución de Fermi–Dirac</h3>
<div class="formula">\[ f(E) = \frac{1}{1 + e^{(E - E_F)/kT}} \]<p>f(E) es la probabilidad de que un estado <b>disponible</b> de energía E esté ocupado por un electrón a la temperatura T. 1 − f(E) es la probabilidad de que esté vacío (de que haya un hueco).</p></div>
<p><mark>A cualquier temperatura, un estado con E = EF tiene una probabilidad de exactamente 1/2 de estar ocupado.</mark> A 0 K la función es un escalón: todo lo que está debajo de EF está lleno y todo lo de arriba, vacío. A temperatura mayor la transición se suaviza, pero siempre de forma simétrica: la probabilidad de que un estado ΔE arriba de EF esté lleno es igual a la de que uno ΔE abajo esté vacío. Cuidado: «EF es la energía del electrón más energético a 0 K» sólo vale en metales; en un semiconductor EF cae en la brecha, donde no hay estados, y a 0 K el electrón más energético está en Ev.</p>
` + figFD + R`
<p>Cuando E − EF es varias veces kT (en la práctica ≥ 3kT), el 1 del denominador ya no pesa y se usa la <b>aproximación de Boltzmann</b>: \(f(E) \approx e^{-(E-E_F)/kT}\). Si EF queda a menos de ~3kT de una banda (dopaje altísimo) esa aproximación empieza a fallar.</p>
<p><mark>El número de electrones a una energía es el producto de la densidad de estados N(E) por la probabilidad f(E); en la banda prohibida no hay estados, aunque f valga 1/2 ahí.</mark></p>
<div class="trampa"><b>Trampa de examen.</b> "La probabilidad de que un electrón tenga la energía Eᵢ es 50 %" (pregunta 21 del examen 1). Sólo es cierto si el material es intrínseco, porque entonces EF = Eᵢ. En un tipo n, EF está arriba de Eᵢ y f(Eᵢ) > 1/2. Y aun así, en Eᵢ no hay estados, así que no hay electrones ahí.</div>

<h3>4. Densidad de estados</h3>
<p>Cerca de los bordes de banda, el número de estados disponibles por unidad de energía crece como una raíz:</p>
<div class="formula">\[ N_c(E) \propto \sqrt{E - E_c} \qquad N_v(E) \propto \sqrt{E_v - E} \]<p>En conducción, cero en Ec y crece hacia arriba. En valencia, cero en Ev y crece hacia abajo.</p></div>
<p><mark>En la banda de conducción la densidad de estados crece al subir la energía; en la banda de valencia crece al bajar la energía, alejándose de Ev, y se anula en Ev.</mark> Dicho con las palabras de la guía del profe: en la banda de valencia la densidad de estados <b>disminuye</b> a medida que <b>aumenta</b> la energía del electrón.</p>
<div class="trampa"><b>Trampa de examen.</b> En el examen 1 estas dos venían contestadas al revés. Conducción: "aumenta al aumentar la energía" → <b>Verdadero</b>. Valencia: "aumenta al aumentar la energía del electrón" → <b>Falso</b>. Lee con cuidado si dicen "aumenta" o "disminuye" y si hablan de la energía del electrón.</div>
<p>Al integrar N(E)·f(E) sobre cada banda salen las concentraciones de equilibrio, con las <b>densidades efectivas de estados</b> Nc y Nv (en Si, valores usuales Nc ≈ 2.8×10¹⁹ cm⁻³ y Nv ≈ 1.04×10¹⁹ cm⁻³):</p>
<div class="formula">\[ n_0 = N_c\, e^{-(E_c - E_F)/kT} \qquad p_0 = N_v\, e^{-(E_F - E_v)/kT} \]<p>\(N_c = 2\left(2\pi m_n^* kT/h^2\right)^{3/2}\). Al multiplicarlas, EF se cancela: \(n_0 p_0 = N_c N_v e^{-E_g/kT} = n_i^2\).</p></div>

<h3>5. Las fórmulas con nᵢ y Eᵢ</h3>
<p>En los cálculos del examen es más cómodo medir todo desde el nivel intrínseco Eᵢ, que queda muy cerca del centro de la banda prohibida:</p>
<div class="formula">\[ n_0 = n_i\, e^{(E_F - E_i)/kT} \qquad p_0 = n_i\, e^{(E_i - E_F)/kT} \qquad n_0 p_0 = n_i^2 \]<p>Despejando: \(E_F - E_i = kT\ln(n_0/n_i)\). A 300 K, kT = 0.0259 eV.</p></div>
<p><mark>n₀·p₀ = nᵢ² se cumple en equilibrio aunque el material esté dopado: si una concentración sube, la otra baja.</mark></p>
<div class="ejemplo"><b>Ejemplo (Ejemplo 3-5 del libro).</b> Si con 10¹⁷ cm⁻³ de As a 300 K. Como Nd ≫ nᵢ, n₀ ≈ 10¹⁷ cm⁻³. Entonces p₀ = nᵢ²/n₀ = 2.25×10²⁰/10¹⁷ = 2.25×10³ cm⁻³ y EF − Eᵢ = 0.0259·ln(10¹⁷/1.5×10¹⁰) = 0.407 eV, arriba de Eᵢ.</div>
<p><mark>EF queda en Eᵢ si el material es intrínseco, arriba de Eᵢ (hacia Ec) si es tipo n y abajo de Eᵢ (hacia Ev) si es tipo p; entre más dopado, más se acerca a la banda.</mark></p>
<p>Con dopaje altísimo (del orden de 10¹⁹ cm⁻³ o más en Si, comparable con Nc) el material es <b>degenerado</b> (Streetman §3.3). <mark>En un semiconductor degenerado EF entra a la banda (arriba de Ec en un n⁺, abajo de Ev en un p⁺) y ya no vale la aproximación de Boltzmann; los minoritarios son poquísimos, pero no cero.</mark> Además los niveles de impureza, tan juntos, forman una banda que se une con la de conducción (o la de valencia).</p>
<p>En equilibrio EF es además el mismo en toda la muestra: no tiene saltos ni pendiente (dEF/dx = 0, Streetman §3.5; se detalla en la sección 6). Si el dopaje no es uniforme, lo que se curva son las bandas.</p>

<h3>6. Compensación y neutralidad de carga</h3>
<p>Si un material tiene donadores y aceptores a la vez (está <b>compensado</b>), los electrones de los donadores primero llenan a los aceptores. No es recombinación de pares: cada electrón baja del nivel Ed al Ea y quedan dos iones fijos, Nd⁺ y Na⁻. Con Nd = Na queda totalmente compensado y n₀ = p₀ = nᵢ. El material debe ser eléctricamente neutro:</p>
<div class="formula">\[ p_0 + N_d^+ = n_0 + N_a^- \]<p>Cargas positivas (huecos y donadores ionizados) = cargas negativas (electrones y aceptores ionizados).</p></div>
<p><mark>En un material compensado manda el dopante mayor, y la concentración efectiva es la diferencia: si Nd > Na, n₀ ≈ Nd − Na.</mark> Por ejemplo, Nd = 10¹⁶ y Na = 4×10¹⁵ cm⁻³ da un tipo n con n₀ = 6×10¹⁵ cm⁻³. Si Nd − Na no es mucho mayor que nᵢ, se resuelve la ecuación completa: \(n_0 = \tfrac{N_d - N_a}{2} + \sqrt{\left(\tfrac{N_d - N_a}{2}\right)^2 + n_i^2}\).</p>

<h3>7. Cómo cambia todo con la temperatura</h3>
<p>Sigue a un Si con Nd = 10¹⁵ cm⁻³ mientras lo calientas:</p>
<ul>
<li><b>Congelamiento</b> (abajo de ~100 K): no hay energía térmica suficiente; muchos electrones siguen ligados a sus donadores y n₀ < Nd. Al subir T se van ionizando (región de ionización).</li>
<li><b>Región extrínseca</b> (~100 a ~500 K): todos los donadores están ionizados y nᵢ todavía es mucho menor que Nd, así que n₀ ≈ Nd casi constante.</li>
<li><b>Región intrínseca</b> (arriba de ~500 K): nᵢ crece exponencialmente, supera a Nd y el material se comporta como intrínseco; EF regresa hacia Eᵢ.</li>
</ul>
<p><mark>Para Si con Nd = 10¹⁵ cm⁻³, desde unos 100 K hasta unos 500 K todos los donadores están ionizados y n₀ ≈ Nd: es la región extrínseca, donde trabajan los dispositivos.</mark> Esos ~100 K son para este dopaje: con más donadores o con un donador más profundo, la ionización completa requiere más temperatura. Un material con Eg más grande aguanta temperaturas más altas antes de volverse intrínseco.</p>
` + figNT + R`
<div class="trampa"><b>Trampa de examen.</b> "A 300 K la mayoría de los electrones de un Si tipo n con 10¹⁵ cm⁻³ vienen de romper enlaces Si–Si": <b>Falso</b>, nᵢ = 1.5×10¹⁰ ≪ 10¹⁵; vienen de los donadores. "Si caliento ese Si de 300 a 400 K su n₀ se duplica": <b>Falso</b>, sigue en la región extrínseca y n₀ ≈ Nd.</div>
`,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Definiciones que pregunta el profe',
        tarjetas: [
          { frente: 'Semiconductor intrínseco y extrínseco', reverso: R`Intrínseco: puro, sus portadores vienen de la generación térmica y n₀ = p₀ = nᵢ. Extrínseco: dopado; sus portadores vienen sobre todo de los dopantes ionizados.` },
          { frente: 'Las 4 especies cargadas de un extrínseco (¿cuáles son portadores?)', reverso: R`Portadores (móviles) sólo dos: electrones y huecos. Las otras dos son cargas fijas: donadores ionizados Nd⁺ y aceptores ionizados Na⁻; no conducen, pero cuentan en la neutralidad.` },
          { frente: 'Donador y aceptor en Si', reverso: R`Donador: columna V (P, As, Sb), nivel Ed justo debajo de Ec, cede un electrón. Aceptor: columna III (B, Al, Ga, In), nivel Ea justo arriba de Ev, acepta un electrón y deja un hueco.` },
          { frente: 'Dopante anfotérico', reverso: R`Puede ser donador o aceptor según la subred que ocupe. Si en GaAs: donador en sitio de Ga, aceptor en sitio de As.` },
          { frente: 'Nivel de Fermi', reverso: R`Energía a la cual la probabilidad de ocupación es exactamente 1/2, a cualquier temperatura.` },
          { frente: 'Distribución de Fermi–Dirac', reverso: R`\(f(E) = 1/(1+e^{(E-E_F)/kT})\): probabilidad de que un estado disponible de energía E esté ocupado por un electrón a la temperatura T.` },
          { frente: 'Condición para que f(E) signifique un electrón real', reverso: R`Que exista un estado a esa energía: el número de electrones es N(E)·f(E). En la banda prohibida N(E) = 0.` },
          { frente: 'Aproximación de Boltzmann', reverso: R`Si E − EF ≫ kT (≥ 3kT), \(f(E) \approx e^{-(E-E_F)/kT}\). Deja de valer si el material es degenerado.` },
          { frente: 'Neutralidad de carga', reverso: R`\(p_0 + N_d^+ = n_0 + N_a^-\).` },
          { frente: 'Región de ionización (curva n₀ vs T)', reverso: R`A baja T los electrones están congelados en los donadores; al subir T se ionizan y n₀ crece rápido hasta llegar a Nd (≈100 K en Si con 10¹⁵).` }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: Si con 10¹⁷ cm⁻³ de As (Ejemplo 3-5)',
        enunciado: R`Un Si se dopa con 10¹⁷ átomos/cm³ de As. ¿Cuánto vale p₀ a 300 K y dónde queda EF respecto a Eᵢ?`,
        pasos: [
          R`El As es columna V: donador. Como Nd = 10¹⁷ ≫ nᵢ = 1.5×10¹⁰ y a 300 K está todo ionizado, n₀ ≈ Nd = 10¹⁷ cm⁻³.`,
          R`Ley de acción de masas: \(p_0 = n_i^2/n_0 = 2.25\times10^{20}/10^{17} = 2.25\times10^{3}\) cm⁻³. Los huecos bajaron 7 órdenes de magnitud respecto a nᵢ.`,
          R`Posición de EF: \(E_F - E_i = kT\ln(n_0/n_i) = 0.0259\,\ln(10^{17}/1.5\times10^{10}) = 0.0259 \times 15.71 = 0.407\) eV.`,
          R`Dibujo: EF 0.407 eV arriba de Eᵢ, o sea a unos 0.15 eV de Ec (Eg/2 ≈ 0.555 eV). Tipo n fuerte.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: material compensado',
        enunciado: R`Un Si a 300 K tiene Nd = 10¹⁶ cm⁻³ y Na = 4×10¹⁵ cm⁻³. ¿A cuántos eV arriba de Eᵢ queda el nivel de Fermi?`,
        respuesta: 0.334,
        tolerancia: 0.02,
        unidades: 'eV',
        pasos: [
          R`Nd > Na: es tipo n con \(n_0 = N_d - N_a = 6\times10^{15}\) cm⁻³ (mucho mayor que nᵢ).`,
          R`\(E_F - E_i = 0.0259\,\ln(6\times10^{15}/1.5\times10^{10}) = 0.0259 \times 12.90 = 0.334\) eV.`,
          R`De paso: \(p_0 = n_i^2/n_0 = 3.75\times10^{4}\) cm⁻³.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: n₀ con la densidad efectiva de estados',
        enunciado: R`En un Si a 300 K el nivel de Fermi está 0.2 eV debajo de Ec. Con Nc = 2.8×10¹⁹ cm⁻³, ¿cuánto vale n₀?`,
        respuesta: 1.24e16,
        tolerancia: 0.03,
        unidades: 'cm⁻³',
        pasos: [
          R`\(n_0 = N_c\,e^{-(E_c - E_F)/kT}\).`,
          R`\((E_c-E_F)/kT = 0.2/0.0259 = 7.72\), y \(e^{-7.72} = 4.43\times10^{-4}\).`,
          R`\(n_0 = 2.8\times10^{19} \times 4.43\times10^{-4} = 1.24\times10^{16}\) cm⁻³.`
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja la red de 9 átomos dopada tipo n y tipo p',
        enunciado: R`Pregunta típica de la guía: dibuja una red plana de 3×3 átomos de Si con el átomo central cambiado por P (tipo n) y otra con B (tipo p). Marca los enlaces con sus dos electrones, el electrón extra del P y el hueco del B, y la carga del ion que queda.`,
        referencia: figNueve + R`<p>Revisa: (1) cada enlace lleva dos electrones; (2) el P aporta un quinto electrón débilmente ligado y queda como ion P⁺; (3) al B le falta un electrón en un enlace (el hueco) y, cuando acepta uno, queda como ion B⁻.</p>`
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`La probabilidad de que un estado de energía EF esté ocupado es 1/2 a cualquier temperatura.`, respuesta: true,
          explicacion: R`Verdadero: \(f(E_F) = 1/(1+e^0) = 1/2\) sin importar T.` },
        { tipo: 'vf', texto: R`En cualquier semiconductor, la probabilidad de que un estado en Eᵢ esté ocupado es 1/2.`, respuesta: false,
          explicacion: R`Falso: sólo si es intrínseco (EF = Eᵢ). En un tipo n, f(Eᵢ) > 1/2; en un tipo p, < 1/2.` },
        { tipo: 'vf', texto: R`La densidad de estados de la banda de valencia disminuye a medida que aumenta la energía del electrón.`, respuesta: true,
          explicacion: R`Verdadero: \(N(E) \propto \sqrt{E_v - E}\); al subir E hacia Ev se hace cero.` },
        { tipo: 'vf', texto: R`La densidad de estados de la banda de conducción disminuye a medida que la energía aumenta por encima de Ec.`, respuesta: false,
          explicacion: R`Falso: \(N(E) \propto \sqrt{E - E_c}\) crece con la energía.` },
        { tipo: 'vf', texto: R`Al dopar Si con fósforo aumenta la concentración de electrones y, en la misma proporción, la de huecos.`, respuesta: false,
          explicacion: R`Falso: \(n_0 p_0 = n_i^2\); si n₀ sube, p₀ baja.` },
        { tipo: 'vf', texto: R`El producto n₀·p₀ = nᵢ² sigue valiendo en un Si dopado con 10¹⁷ cm⁻³, siempre que esté en equilibrio.`, respuesta: true,
          explicacion: R`Verdadero: la ley de acción de masas no depende de EF ni del dopaje (mientras no sea degenerado).` },
        { tipo: 'vf', texto: R`En un Si tipo n el nivel de Fermi queda por debajo del nivel intrínseco Eᵢ.`, respuesta: false,
          explicacion: R`Falso: en tipo n EF sube hacia Ec; queda abajo de Eᵢ en tipo p.` },
        { tipo: 'vf', texto: R`Los donadores ionizados Nd⁺ son cargas móviles que derivan con el campo y aportan a la corriente.`, respuesta: false,
          explicacion: R`Falso: son iones fijos en la red. Cuentan en la neutralidad de carga, pero no conducen.` },
        { tipo: 'vf', texto: R`El Si en GaAs es anfotérico: actúa como donador en sitio de Ga y como aceptor en sitio de As.`, respuesta: true,
          explicacion: R`Verdadero: en sitio de Ga (columna III) le sobra un electrón; en sitio de As (columna V) le falta uno.` },
        { tipo: 'vf', texto: R`En la región extrínseca de un Si tipo n, la concentración de electrones casi no cambia con la temperatura.`, respuesta: true,
          explicacion: R`Verdadero: todos los donadores están ionizados y nᵢ ≪ Nd, así que n₀ ≈ Nd.` },
        { tipo: 'vf', texto: R`En la región de congelamiento (temperaturas muy bajas) n₀ es mayor que Nd.`, respuesta: false,
          explicacion: R`Falso: ahí muchos electrones siguen ligados a los donadores, así que n₀ < Nd.` },
        { tipo: 'vf', texto: R`Un Si con Nd = Na = 10¹⁶ cm⁻³ tiene, en equilibrio, las mismas concentraciones de electrones y huecos que un Si intrínseco.`, respuesta: true,
          explicacion: R`Verdadero: está totalmente compensado; la neutralidad da n₀ = p₀ = nᵢ (aunque su movilidad es menor por las impurezas).` },
        { tipo: 'vf', texto: R`Los niveles donadores del P en Si están cerca de la mitad de la banda prohibida.`, respuesta: false,
          explicacion: R`Falso: están a unos 0.044 eV debajo de Ec; son niveles poco profundos.` },
        { tipo: 'vf', texto: R`La aproximación de Boltzmann \(f(E) \approx e^{-(E-E_F)/kT}\) es válida cuando E − EF es varias veces kT.`, respuesta: true,
          explicacion: R`Verdadero: con E − EF ≥ 3kT el error es de unos pocos por ciento; falla en materiales degenerados.` },
        { tipo: 'opcion', texto: R`¿Cuál de estos elementos hace al Si tipo p?`,
          opciones: ['B', 'P', 'As', 'Sb'], correcta: 0,
          explicacion: R`El boro es columna III (aceptor). P, As y Sb son columna V (donadores).` },
        { tipo: 'opcion', texto: R`¿Cuál es la condición de neutralidad de carga en un semiconductor en equilibrio?`,
          opciones: [R`\(p_0 + N_d^+ = n_0 + N_a^-\)`, R`\(p_0 + N_a^- = n_0 + N_d^+\)`, R`\(n_0 p_0 = n_i^2\)`, R`\(n_0 + p_0 = N_d + N_a\)`],
          correcta: 0, explicacion: R`Cargas positivas (huecos y donadores ionizados) igual a negativas (electrones y aceptores ionizados). La ley de acción de masas es otra relación, no la neutralidad.` },
        { tipo: 'opcion', texto: R`Un Si con Nd = 10¹⁵ cm⁻³ a 300 K está en la región:`,
          opciones: ['extrínseca, con n₀ ≈ Nd', 'de congelamiento, con n₀ ≪ Nd', 'intrínseca, con n₀ ≈ nᵢ', 'degenerada, con EF dentro de la banda de conducción'],
          correcta: 0, explicacion: R`300 K cae entre ~100 y ~500 K: todos los donadores ionizados y nᵢ ≪ Nd.` },
        { tipo: 'numerica', texto: R`Un Si a 300 K tiene 10¹⁶ cm⁻³ de boro. ¿Cuánto vale n₀?`,
          respuesta: 2.25e4, tolerancia: 0.03, unidades: 'cm⁻³',
          explicacion: R`p₀ ≈ 10¹⁶, así que \(n_0 = n_i^2/p_0 = 2.25\times10^{20}/10^{16} = 2.25\times10^{4}\) cm⁻³.` },
        { tipo: 'numerica', texto: R`Para el mismo Si con 10¹⁶ cm⁻³ de boro, ¿cuánto vale Eᵢ − EF?`,
          respuesta: 0.347, tolerancia: 0.02, unidades: 'eV',
          explicacion: R`\(E_i - E_F = 0.0259\,\ln(10^{16}/1.5\times10^{10}) = 0.347\) eV; EF queda abajo de Eᵢ.` },
        { tipo: 'numerica', texto: R`A 300 K, ¿qué probabilidad de estar ocupado tiene un estado que está 0.1 eV arriba de EF?`,
          respuesta: 0.0206, tolerancia: 0.05, unidades: '',
          explicacion: R`\(f = 1/(1+e^{0.1/0.0259}) = 1/(1+e^{3.86}) = 0.0206\). Por simetría, un estado 0.1 eV abajo de EF está ocupado con 0.979.` }
      ]
    }
  });
})();
