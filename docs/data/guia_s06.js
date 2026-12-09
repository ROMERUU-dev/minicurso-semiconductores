(function () {
  const R = String.raw;

  // Esquema (sin números) de µ contra T para dos dopajes: µL ∝ T^-3/2, µI ∝ T^3/2/N, Matthiessen.
  // Curvas calculadas con N_alto = 20·N_ligero: el máximo se corre ×20^(1/3) en T y baja.
  const figMaxMov = R`<figure><svg viewBox="0 0 440 262" role="img" aria-label="Movilidad contra temperatura para dos dopajes" font-family="sans-serif" font-size="12">
<defs><marker id="s06gFl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#333"/></marker></defs>
<g fill="#222">
<line x1="60" y1="220" x2="384" y2="220" stroke="#555"/>
<line x1="60" y1="220" x2="60" y2="30" stroke="#555"/>
<text x="384" y="252" text-anchor="end">T (escala log)</text>
<text x="64" y="24">µ (escala log)</text>
<path d="M60.0,47.6 L68.0,51.1 L76.0,54.7 L84.0,58.2 L92.0,61.7 L100.0,65.3 L108.0,68.8 L116.0,72.3 L124.0,75.9 L132.0,79.4 L140.0,82.9 L148.0,86.5 L156.0,90.0 L164.0,93.5 L172.0,97.1 L180.0,100.6 L188.0,104.1 L196.0,107.7 L204.0,111.2 L212.0,114.7 L220.0,118.3 L228.0,121.8 L236.0,125.3 L244.0,128.9 L252.0,132.4 L260.0,135.9 L268.0,139.5 L276.0,143.0 L284.0,146.5 L292.0,150.1 L300.0,153.6 L308.0,157.1 L316.0,160.7 L324.0,164.2 L332.0,167.7 L340.0,171.3 L348.0,174.8 L356.0,178.3 L364.0,181.9 L372.0,185.4 L380.0,188.9" fill="none" stroke="#c0392b" stroke-width="1.6" stroke-dasharray="6 4"/>
<path d="M60.0,102.9 L68.0,100.9 L76.0,99.1 L84.0,97.7 L92.0,96.5 L100.0,95.7 L108.0,95.2 L116.0,95.1 L124.0,95.4 L132.0,96.0 L140.0,97.0 L148.0,98.3 L156.0,99.9 L164.0,101.8 L172.0,103.9 L180.0,106.2 L188.0,108.8 L196.0,111.5 L204.0,114.3 L212.0,117.3 L220.0,120.4 L228.0,123.5 L236.0,126.7 L244.0,130.0 L252.0,133.3 L260.0,136.7 L268.0,140.1 L276.0,143.5 L284.0,146.9 L292.0,150.4 L300.0,153.9 L308.0,157.4 L316.0,160.8 L324.0,164.3 L332.0,167.9 L340.0,171.4 L348.0,174.9 L356.0,178.4 L364.0,181.9 L372.0,185.4 L380.0,189.0" fill="none" stroke="#1f4e9c" stroke-width="2.4"/>
<path d="M60.0,197.7 L68.0,194.3 L76.0,190.9 L84.0,187.5 L92.0,184.1 L100.0,180.8 L108.0,177.5 L116.0,174.3 L124.0,171.2 L132.0,168.1 L140.0,165.2 L148.0,162.3 L156.0,159.6 L164.0,157.1 L172.0,154.7 L180.0,152.6 L188.0,150.7 L196.0,149.1 L204.0,147.8 L212.0,146.9 L220.0,146.3 L228.0,146.0 L236.0,146.1 L244.0,146.6 L252.0,147.4 L260.0,148.6 L268.0,150.1 L276.0,151.9 L284.0,153.9 L292.0,156.2 L300.0,158.6 L308.0,161.3 L316.0,164.1 L324.0,167.0 L332.0,170.0 L340.0,173.1 L348.0,176.3 L356.0,179.6 L364.0,182.9 L372.0,186.2 L380.0,189.6" fill="none" stroke="#d97706" stroke-width="2.4"/>
<line x1="114.2" y1="95.1" x2="114.2" y2="220" stroke="#1f4e9c" stroke-dasharray="2 3"/>
<line x1="229.5" y1="146" x2="229.5" y2="220" stroke="#d97706" stroke-dasharray="2 3"/>
<circle cx="114.2" cy="95.1" r="4" fill="#1f4e9c"/>
<circle cx="229.5" cy="146" r="4" fill="#d97706"/>
<text x="114.2" y="236" text-anchor="middle" fill="#1f4e9c">T₁</text>
<text x="229.5" y="236" text-anchor="middle" fill="#d97706">T₂</text>
<line x1="122" y1="101" x2="221" y2="141" stroke="#333" marker-end="url(#s06gFl)"/>
<text x="160" y="58" fill="#c0392b">solo red: µ ∝ T^(−3/2)</text>
<text x="66" y="132" fill="#1f4e9c">dopaje</text><text x="66" y="148" fill="#1f4e9c">ligero</text>
<text x="140" y="192" fill="#d97706">dopaje alto</text>
<text x="244" y="86">más dopaje: el máximo</text>
<text x="244" y="102">se corre a mayor T y baja</text>
</g></svg>
<figcaption>Esquema sin escala numérica. La recta punteada es la movilidad limitada sólo por la red. Cada curva total sube a baja T (manda la dispersión por impurezas) y baja a alta T (manda la red). Con más dopaje la curva queda más abajo y su máximo se corre de T₁ a T₂: no hay una temperatura fija, como 300 K, para el máximo.</figcaption></figure>`;

  registrarGuia('s06', {
    preguntas: [
      // ---------- T12: portadores de carga ----------
      { tipo: 'abierta', guia: 'T12', texto: R`¿Qué son los portadores de carga?`,
        modelo: R`Son las partículas móviles que <b>transportan carga eléctrica</b> y forman la corriente. En un semiconductor son dos: los electrones de la banda de conducción (carga −q) y los huecos de la banda de valencia (carga +q). El hueco es una cuasipartícula: representa el estado vacío que deja un electrón en una banda de valencia casi llena y se comporta como una carga positiva con su propia masa efectiva. Los iones de las impurezas también tienen carga, pero están fijos en la red y no son portadores.`,
        nota: R`La guía respondía «cuasipartículas que transportan energía». Lo que define a un portador es que transporta <b>carga</b>; también llevan energía, pero los fonones llevan energía sin ser portadores.` },
      { tipo: 'vf', guia: 'T12', texto: R`Lo que define a un portador de carga es que transporta energía por el cristal; por eso los fonones (vibraciones de la red) también son portadores de carga.`, respuesta: false,
        explicacion: R`Falso: un portador se define por transportar <b>carga</b>. Los fonones transportan energía (calor) pero no tienen carga. Los portadores son los electrones (−q) y los huecos (+q).` },

      // ---------- T37: conductividad y temperatura ----------
      { tipo: 'vf', guia: 'T37', soloPractica: true, texto: R`Si a un semiconductor intrínseco se le aumenta la temperatura, su conductividad aumenta.`, respuesta: true,
        explicacion: R`Verdadero: \(\sigma = q n_i(\mu_n+\mu_p)\) y \(n_i \propto T^{3/2}e^{-E_g/2kT}\) crece exponencialmente; eso pesa mucho más que la baja de la movilidad por la dispersión de la red.`,
        nota: R`La guía respondía «VERDADERO» para cualquier semiconductor. Tal cual sólo vale para uno intrínseco (o a temperatura alta): en un Si dopado dentro de la región extrínseca la conductividad baja un poco al calentar.` },
      { tipo: 'vf', guia: 'T37', texto: R`En un semiconductor dopado, al aumentar la temperatura la conductividad siempre aumenta.`, respuesta: false,
        explicacion: R`Falso por el «siempre». En la región extrínseca (para Si con dopaje moderado, más o menos entre 150 y 450 K) n₀ ≈ Nd no cambia y la movilidad baja por la dispersión de la red, así que σ baja un poco. Sólo sube con fuerza a T alta, cuando nᵢ alcanza al dopaje (región intrínseca), y también sube a T muy baja mientras se ionizan los donadores.` },

      // ---------- T39: portadores calientes ----------
      { tipo: 'abierta', guia: 'T39', texto: R`Cuando la velocidad de arrastre de los portadores se vuelve comparable con su velocidad térmica, ¿qué efecto se presenta?`,
        modelo: R`El efecto de <b>portadores calientes</b> (hot carrier effect). Ocurre a campos altos (del orden de 10³–10⁴ V/cm o más en Si): los portadores ganan del campo más energía de la que alcanzan a ceder a la red, y su energía promedio queda por encima de la de equilibrio térmico (están «más calientes» que la red). Empiezan a perder la energía extra emitiendo fonones ópticos, y la velocidad de deriva deja de crecer con el campo y se satura en ≈10⁷ cm/s.` },
      { tipo: 'vf', guia: 'T39', texto: R`A los portadores calientes se les llama así porque su energía promedio supera la que tendrían en equilibrio térmico con la red, aunque el cristal siga a temperatura ambiente.`, respuesta: true,
        explicacion: R`Verdadero: «caliente» se refiere a la energía que los portadores ganaron del campo alto, no a la temperatura del cristal.` },

      // ---------- T42: deriva contra velocidad térmica ----------
      { tipo: 'vf', guia: 'T42', texto: R`Un electrón tiene mayor velocidad cuando viaja en la dirección del campo eléctrico (deriva) que la que tiene por agitación térmica.`, respuesta: false,
        explicacion: R`Falso: la velocidad de deriva \(v_d = \mu_n\mathcal{E}\) es pequeña. Con ℰ = 100 V/cm en Si, 1350 × 100 = 1.35×10⁵ cm/s, contra ~10⁷ cm/s de la velocidad térmica. Ni en saturación (≈10⁷ cm/s) la supera. Además, el electrón deriva en sentido contrario al campo.` },
      { tipo: 'vf', guia: 'T42', texto: R`Con un campo eléctrico aplicado, los electrones de conducción derivan en el mismo sentido que el campo, con velocidad \(\mu_n\mathcal{E}\).`, respuesta: false,
        explicacion: R`Falso por el sentido: \(\langle v_x\rangle = -\mu_n\mathcal{E}_x\). Los electrones (carga −q) derivan contra el campo; los huecos, a favor.` },

      // ---------- T54: densidad de corriente ----------
      { tipo: 'abierta', guia: 'T54', texto: R`Defina densidad de corriente.`,
        modelo: R`Es la corriente que atraviesa una unidad de área perpendicular al flujo: \(J = I/A\), en A/cm². Para cada tipo de portador vale (carga) × (concentración) × (velocidad); en deriva, \(J = q(n\mu_n + p\mu_p)\mathcal{E} = \sigma\mathcal{E}\). Es un vector con la dirección del flujo de carga positiva.` },
      { tipo: 'vf', guia: 'T54', texto: R`Dos barras del mismo Si con el mismo campo eléctrico aplicado, una con el doble de sección que la otra, tienen la misma densidad de corriente, pero la más gruesa lleva el doble de corriente.`, respuesta: true,
        explicacion: R`Verdadero: \(J = \sigma\mathcal{E}\) depende sólo del material y del campo; la corriente es \(I = JA\) y crece con la sección.` },

      // ---------- T61 y T62: signos de las corrientes ----------
      { tipo: 'vf', guia: 'T61', soloPractica: true, texto: R`Si dos cargas de signo contrario se mueven en direcciones opuestas, sus corrientes se suman.`, respuesta: true,
        explicacion: R`Verdadero: cambiar a la vez el signo de la carga y el sentido del movimiento deja la corriente en el mismo sentido. Es el caso de la deriva: electrones contra el campo y huecos a favor, y las dos corrientes van en el sentido del campo.` },
      { tipo: 'vf', guia: 'T61', texto: R`La corriente de deriva total en un semiconductor va en el sentido del campo eléctrico, sea el material tipo n o tipo p.`, respuesta: true,
        explicacion: R`Verdadero: \(J = \sigma\mathcal{E}\) con \(\sigma > 0\). En un tipo n la llevan sobre todo electrones que se mueven contra el campo, pero su corriente va a favor.` },
      { tipo: 'vf', guia: 'T62', texto: R`Si dos cargas de signo contrario se mueven en la misma dirección, sus corrientes se restan.`, respuesta: true,
        explicacion: R`Verdadero: el mismo sentido de movimiento con cargas opuestas da corrientes en sentidos contrarios, que se restan.` },
      { tipo: 'vf', guia: 'T62', texto: R`Si electrones y huecos se difunden juntos en el mismo sentido (por ejemplo, alejándose de una zona iluminada), sus corrientes de difusión se suman.`, respuesta: false,
        explicacion: R`Falso: se mueven en el mismo sentido pero tienen carga opuesta, así que sus corrientes de difusión van en sentidos contrarios y se restan.` },

      // ---------- T78: tiempo libre medio ----------
      { tipo: 'abierta', guia: 'T78', texto: R`Defina tiempo libre medio.`,
        modelo: R`Es el tiempo <b>promedio</b> entre dos choques sucesivos de un portador (con la red que vibra o con las impurezas), \(\bar t\), del orden de 10⁻¹³ s en Si. Fija la movilidad: \(\mu = q\bar t/m^*\). Choques más frecuentes significan \(\bar t\) menor y movilidad menor.` },
      { tipo: 'vf', guia: 'T78', texto: R`Si el tiempo libre medio de los electrones se duplica sin cambiar su masa efectiva, su movilidad se reduce a la mitad.`, respuesta: false,
        explicacion: R`Falso: \(\mu = q\bar t/m^*\) es proporcional a \(\bar t\), así que la movilidad se duplica.` },

      // ---------- T79: movilidad ----------
      { tipo: 'abierta', guia: 'T79', texto: R`¿Qué describe la movilidad del electrón?`,
        modelo: R`Qué tan fácil deriva el electrón con un campo eléctrico: es la velocidad de deriva por unidad de campo, \(\mu_n = |v_d|/\mathcal{E} = q\bar t/m_n^*\), en cm²/V·s (con signo, \(v_d = -\mu_n\mathcal{E}\), porque el electrón va contra el campo). Crece con el tiempo libre medio y con una masa efectiva pequeña, y baja con la temperatura (red) y con el dopaje (impurezas). En Si puro a 300 K, µₙ ≈ 1350 cm²/V·s.` },
      { tipo: 'vf', guia: 'T79', texto: R`Con el mismo tiempo libre medio, tiene mayor movilidad el portador de menor masa efectiva.`, respuesta: true,
        explicacion: R`Verdadero: \(\mu = q\bar t/m^*\). La masa efectiva pequeña de los electrones del GaAs (≈0.067 m₀) es una de las razones de su µₙ ≈ 8500 cm²/V·s.` },

      // ---------- T80: mecanismo de la deriva ----------
      { tipo: 'abierta', guia: 'T80', texto: R`Describa los mecanismos físicos del arrastre (deriva) de portadores.`,
        modelo: R`Sin campo, los portadores se mueven al azar con su velocidad térmica (~10⁷ cm/s) y chocan con la red y con las impurezas; su desplazamiento neto es cero. Con un campo ℰ, entre choque y choque se aceleran (los huecos a favor del campo, los electrones en contra) y en cada choque pierden parte de lo ganado. El resultado es una velocidad neta pequeña, \(|v_d| = \mu\mathcal{E}\), superpuesta al movimiento térmico. La energía que ganan del campo se la ceden a la red en los choques (efecto Joule).` },
      { tipo: 'vf', guia: 'T80', texto: R`En la deriva, cada electrón avanza en línea recta contra el campo, sin chocar, con velocidad constante \(\mu_n\mathcal{E}\).`, respuesta: false,
        explicacion: R`Falso: el electrón sigue chocando y moviéndose al azar; \(\mu_n\mathcal{E}\) es sólo el corrimiento promedio que el campo agrega a ese movimiento. Sin choques se aceleraría sin límite.` },

      // ---------- T82: mecanismos de dispersión ----------
      { tipo: 'abierta', guia: 'T82', texto: R`¿Cuáles son los mecanismos de dispersión que influyen en la movilidad de electrones y huecos? Descríbalos.`,
        modelo: R`<b>Dispersión por la red (fonones):</b> los portadores chocan con las vibraciones térmicas de la red; al subir T la red vibra más, los choques aumentan y la movilidad <b>disminuye</b>, \(\mu_L \propto T^{-3/2}\). Domina a alta temperatura. <b>Dispersión por impurezas ionizadas:</b> los iones donadores y aceptores desvían a los portadores por atracción o repulsión de Coulomb; a baja T los portadores son más lentos, pasan más tiempo cerca de cada ion y se desvían más, así que \(\mu_I \propto T^{3/2}/N_I\) (\(N_I\): concentración de impurezas ionizadas). Domina a baja T y con dopaje alto. Se combinan con la regla de Matthiessen: \(1/\mu = 1/\mu_L + 1/\mu_I\).`,
        nota: R`La guía decía que en la dispersión por la red, al subir T, «la movilidad incrementa». Es al revés: más vibración, más choques y menos movilidad (\(\mu_L \propto T^{-3/2}\)).` },
      { tipo: 'vf', guia: 'T82', texto: R`En la dispersión por la red, al aumentar la temperatura aumenta la frecuencia de los choques y por eso la movilidad aumenta.`, respuesta: false,
        explicacion: R`Falso: más choques significa menor tiempo libre medio y menor movilidad; \(\mu_L \propto T^{-3/2}\) disminuye al calentar.` },

      // ---------- T83: máximo de la movilidad ----------
      { tipo: 'abierta', guia: 'T83', texto: R`¿A qué temperatura se tiene el máximo de la movilidad? ¿Por qué?`,
        modelo: R`No hay una temperatura fija. La movilidad total es máxima donde los dos mecanismos de dispersión pesan igual: debajo de ese punto manda la dispersión por impurezas (\(\mu_I \propto T^{3/2}\), sube con T) y arriba la de la red (\(\mu_L \propto T^{-3/2}\), baja con T). Ese cruce depende del dopaje: con dopaje ligero queda muy por debajo de 300 K (a temperatura ambiente ya domina la red), y al aumentar el dopaje se corre hacia temperaturas más altas y el máximo es más bajo.`,
        nota: R`La guía respondía «a 300 K». Esa temperatura no tiene nada de especial: el máximo depende del dopaje, y en Si poco dopado está muy por debajo de la temperatura ambiente.` },
      { tipo: 'vf', guia: 'T83', texto: R`La movilidad de los electrones en Si es máxima a 300 K sin importar el dopaje, porque ahí la red y las impurezas dispersan lo menos posible.`, respuesta: false,
        explicacion: R`Falso: el máximo está donde se cruzan la dispersión por impurezas y la de la red, y ese punto depende del dopaje. En Si poco dopado queda muy por debajo de 300 K.` },
      { tipo: 'vf', guia: 'T83', texto: R`Al aumentar el dopaje, el máximo de la curva de movilidad contra temperatura se corre hacia temperaturas más altas y su valor baja.`, respuesta: true,
        explicacion: R`Verdadero: con más impurezas la dispersión por impurezas es más fuerte, y la red necesita una temperatura mayor para dominar. El cruce se mueve a T mayor y la movilidad en el máximo es menor.` },

      // ---------- T84: velocidad limitada por dispersión ----------
      { tipo: 'abierta', guia: 'T84', texto: R`¿Cómo se llama el punto en el que la energía que agrega el campo eléctrico se transfiere a la red en vez de aumentar la velocidad de los portadores?`,
        modelo: R`<b>Velocidad limitada por dispersión</b> (velocidad de saturación). A campos altos (≳10⁴ V/cm en Si) los portadores calientes ceden la energía extra a la red emitiendo fonones ópticos, y la velocidad de deriva deja de crecer con el campo: se queda en \(v_s\) ≈ 10⁷ cm/s en Si. Ahí ya no vale \(v_d = \mu\mathcal{E}\) con µ constante.` },
      { tipo: 'vf', guia: 'T84', texto: R`En el régimen de saturación de velocidad, la movilidad efectiva \(v_d/\mathcal{E}\) disminuye al aumentar el campo.`, respuesta: true,
        explicacion: R`Verdadero: \(v_d\) se queda en ≈10⁷ cm/s mientras ℰ sigue creciendo, así que el cociente \(v_d/\mathcal{E}\) baja. La relación lineal con µ constante sólo vale a campos bajos.` },

      // ---------- T85: resistencia y resistividad ----------
      { tipo: 'abierta', guia: 'T85', texto: R`¿Cuál es la diferencia entre resistencia y resistividad?`,
        modelo: R`La <b>resistividad</b> ρ es una propiedad del material (depende del dopaje y de la temperatura): \(\rho = 1/\sigma = 1/[q(n\mu_n + p\mu_p)]\), en Ω·cm. La <b>resistencia</b> R es la oposición de una pieza concreta a la corriente, \(R = V/I\), en Ω, y depende de ρ y de la geometría: \(R = \rho L/A\).` },
      { tipo: 'vf', guia: 'T85', texto: R`Si una barra de Si se corta a la mitad de su largo, la resistividad de cada pedazo baja a la mitad.`, respuesta: false,
        explicacion: R`Falso: la resistividad es del material y no cambia. Lo que baja a la mitad es la resistencia, \(R = \rho L/A\).` },

      // ---------- Problemas ----------
      { tipo: 'numerica', guia: 'P5', texto: R`Una barra de Si tiene 1 mm de largo, 200 µm² de sección transversal y una resistividad de 4 Ω·cm. ¿Qué corriente circula si se le aplican 5 V a temperatura ambiente? (en µA)`,
        respuesta: 25, tolerancia: 0.03, unidades: 'µA',
        explicacion: R`En cm: L = 0.1 cm y A = 200×10⁻⁸ = 2×10⁻⁶ cm². \(R = \rho L/A = (4)(0.1)/(2\times10^{-6}) = 2\times10^{5}\ \Omega\). \(I = V/R = 5/(2\times10^{5}) = 2.5\times10^{-5}\) A = 25 µA. (El campo es 5/0.1 = 50 V/cm: régimen lineal, sin saturación.)` },
      { tipo: 'numerica', guia: 'P12', texto: R`Una barra de Si de 0.1 cm de largo y 100 µm² de sección está dopada con 10¹⁷ cm⁻³ de fósforo. ¿Qué corriente circula a 300 K con 10 V aplicados? (en mA; lee µₙ de la gráfica de movilidad contra dopaje)`,
        respuesta: 1.12, tolerancia: 0.08, unidades: 'mA',
        explicacion: R`n₀ ≈ Nd = 10¹⁷ cm⁻³. De la gráfica de movilidad contra dopaje (Streetman fig. 3-23), µₙ ≈ 700 cm²/V·s (no 1350, que es para Si casi puro). \(\sigma = qn_0\mu_n = (1.6\times10^{-19})(10^{17})(700) = 11.2\ (\Omega\cdot\text{cm})^{-1}\), ρ = 0.0893 Ω·cm. Con A = 10⁻⁶ cm²: \(R = \rho L/A = (0.0893)(0.1)/10^{-6} = 8.93\ \text{k}\Omega\) e \(I = 10/8930 = 1.12\) mA. El campo es 100 V/cm, así que no hay saturación. Tolerancia de 8 % porque µₙ se lee de una gráfica.` }
    ],
    actividades: [
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: corriente en una barra de Si dopada (problema 12 de la guía)',
        enunciado: R`Una barra de Si de 0.1 cm de largo y 100 µm² de sección está dopada con 10¹⁷ cm⁻³ de fósforo. ¿Qué corriente circula a 300 K si se le aplican 10 V?`,
        pasos: [
          R`<b>Unidades.</b> L = 0.1 cm; A = 100 µm² = 100×10⁻⁸ cm² = 10⁻⁶ cm².`,
          R`<b>¿Régimen lineal?</b> \(\mathcal{E} = V/L = 10/0.1 = 100\) V/cm, muy por debajo de ~10⁴ V/cm: no hay saturación y vale la ley de Ohm. (Compara con el Ejemplo 3-7, donde la barra mide 1 µm y el campo es de 10⁵ V/cm.)`,
          R`<b>Portadores.</b> El fósforo es donador y a 300 K está todo ionizado: n₀ ≈ Nd = 10¹⁷ cm⁻³. Los huecos, p₀ = nᵢ²/n₀ = 2.25×10³ cm⁻³, no cuentan.`,
          R`<b>Movilidad.</b> Con 10¹⁷ cm⁻³ de impurezas la dispersión por impurezas ya pesa: de la gráfica de movilidad contra dopaje (Streetman fig. 3-23) se lee µₙ ≈ 700 cm²/V·s. Usar 1350 (el valor del Si casi puro) daría casi el doble de corriente, 2.16 mA.`,
          R`<b>Conductividad.</b> \(\sigma = q n_0\mu_n = (1.6\times10^{-19})(10^{17})(700) = 11.2\ (\Omega\cdot\text{cm})^{-1}\), así que \(\rho = 0.0893\ \Omega\cdot\text{cm}\).`,
          R`<b>Resistencia.</b> \(R = \rho L/A = (0.0893)(0.1)/10^{-6} = 8.93\times10^{3}\ \Omega\).`,
          R`<b>Corriente.</b> \(I = V/R = 10/8930 = 1.12\times10^{-3}\) A ≈ 1.12 mA. Comprobación: \(J = \sigma\mathcal{E} = (11.2)(100) = 1120\) A/cm² e \(I = JA = (1120)(10^{-6}) = 1.12\) mA.`
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja en la pizarra: ¿dónde está el máximo de la movilidad?',
        enunciado: R`En ejes log-log, dibuja la movilidad contra la temperatura para dos muestras de Si: una con dopaje ligero y otra con dopaje alto. Agrega la recta de la movilidad limitada sólo por la red y marca el máximo de cada curva.`,
        referencia: figMaxMov + R`<p>Tu dibujo debe tener: una recta descendente para la red (µ ∝ T^−3/2), a la que se juntan las dos curvas a alta T; a la izquierda de cada máximo, la curva sube con T (dispersión por impurezas, µ ∝ T^3/2). La curva de dopaje alto va más abajo y su máximo está más a la derecha (T mayor). El punto clave: el máximo no está en una temperatura fija como 300 K; depende del dopaje.</p>`
      }
    ]
  });
})();
