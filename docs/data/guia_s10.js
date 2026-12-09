(function () {
  const R = String.raw;

  // Diagrama de bandas del Problema 13 (Na = 10¹⁷, Nd = 10¹⁶ cm⁻³), 110 px por eV, EF en y = 145.8.
  // La curvatura sigue las parábolas de la aproximación de agotamiento: 1/11 de V0 cae del lado p.
  const figP13 = R`<figure><svg viewBox="0 0 470 290" role="img" aria-label="Diagrama de bandas en equilibrio de la unión del Problema 13" font-family="system-ui, sans-serif">
  <defs><marker id="g10a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#333"/></marker></defs>
  <line x1="170" y1="28" x2="170" y2="256" stroke="#999" stroke-dasharray="4 4"/>
  <line x1="300" y1="28" x2="300" y2="256" stroke="#999" stroke-dasharray="4 4"/>
  <line x1="182" y1="28" x2="182" y2="256" stroke="#555" stroke-dasharray="1 3"/>
  <text x="168" y="20" font-size="12" fill="#555">x = 0</text>
  <line x1="170" y1="40" x2="412" y2="40" stroke="#333" stroke-dasharray="2 3"/>
  <path d="M40.0 40.0 L170.2 40.0 L173.1 40.5 L176.1 41.9 L179.0 44.2 L182.0 47.5 L189.4 56.7 L196.8 65.2 L204.1 73.1 L211.5 80.5 L218.9 87.3 L226.2 93.5 L233.6 99.1 L241.0 104.1 L248.4 108.5 L255.8 112.3 L263.1 115.6 L270.5 118.2 L277.9 120.3 L285.2 121.7 L292.6 122.6 L300.0 122.9 L420.0 122.9" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <path d="M40.0 101.0 L170.2 101.0 L173.1 101.5 L176.1 102.9 L179.0 105.3 L182.0 108.6 L189.4 117.7 L196.8 126.2 L204.1 134.2 L211.5 141.6 L218.9 148.3 L226.2 154.5 L233.6 160.1 L241.0 165.1 L248.4 169.5 L255.8 173.4 L263.1 176.6 L270.5 179.3 L277.9 181.3 L285.2 182.8 L292.6 183.7 L300.0 184.0 L420.0 184.0" fill="none" stroke="#777" stroke-width="1.5" stroke-dasharray="6 4"/>
  <path d="M40.0 162.1 L170.2 162.1 L173.1 162.6 L176.1 164.0 L179.0 166.3 L182.0 169.6 L189.4 178.8 L196.8 187.3 L204.1 195.2 L211.5 202.6 L218.9 209.4 L226.2 215.6 L233.6 221.2 L241.0 226.2 L248.4 230.6 L255.8 234.4 L263.1 237.7 L270.5 240.3 L277.9 242.4 L285.2 243.8 L292.6 244.7 L300.0 245.0 L420.0 245.0" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <line x1="40" y1="145.8" x2="420" y2="145.8" stroke="#b03a2e" stroke-width="2"/>
  <text x="10" y="44" font-size="13">Ec</text>
  <text x="10" y="105" font-size="13" fill="#555">Ei</text>
  <text x="10" y="141" font-size="13" fill="#b03a2e">EF</text>
  <text x="10" y="177" font-size="13">Ev</text>
  <text x="426" y="127" font-size="13">Ec</text>
  <text x="426" y="150" font-size="13" fill="#b03a2e">EF</text>
  <text x="426" y="188" font-size="13" fill="#555">Ei</text>
  <text x="426" y="249" font-size="13">Ev</text>
  <line x1="80" y1="103" x2="80" y2="143.8" stroke="#333" stroke-width="1.2" marker-start="url(#g10a)" marker-end="url(#g10a)"/>
  <text x="86" y="128" font-size="12">0.407 eV</text>
  <line x1="350" y1="147.8" x2="350" y2="182" stroke="#333" stroke-width="1.2" marker-start="url(#g10a)" marker-end="url(#g10a)"/>
  <text x="356" y="169" font-size="12">0.347 eV</text>
  <line x1="405" y1="42" x2="405" y2="121" stroke="#333" stroke-width="1.2" marker-start="url(#g10a)" marker-end="url(#g10a)"/>
  <text x="306" y="86" font-size="13">qV0 = 0.754 eV</text>
  <text x="60" y="215" font-size="14" font-weight="bold">lado p</text>
  <text x="318" y="225" font-size="14" font-weight="bold">lado n</text>
  <line x1="172" y1="266" x2="298" y2="266" stroke="#333" stroke-width="1.2" marker-start="url(#g10a)" marker-end="url(#g10a)"/>
  <text x="196" y="284" font-size="13">W = 0.329 µm</text>
</svg><figcaption>Problema 13 en equilibrio (Ei dibujado a la mitad de la banda; escala vertical aproximada). EF es una recta. Las bandas bajan qV0 = 0.407 + 0.347 = 0.754 eV de p a n dentro de W. Como Na = 10·Nd, la curvatura está casi toda del lado n: xn0 = 0.299 µm contra xp0 = 0.030 µm, y solo 1/11 de V0 cae del lado p.</figcaption></figure>`;

  const P13 = R`Problema 13: unión abrupta de Si a 300 K con Na = 10¹⁷ cm⁻³ y Nd = 10¹⁶ cm⁻³`;

  registrarGuia('s10', {
    preguntas: [
      // ---------- T96: unión abrupta ----------
      { tipo: 'abierta', guia: 'T96', texto: R`¿Qué es una unión abrupta?`,
        modelo: R`Una unión p-n en la que el dopaje cambia de golpe de un tipo al otro en la unión metalúrgica (x = 0): del lado p hay una concentración uniforme Na de aceptores y del lado n una concentración uniforme Nd de donadores, y la transición ocurre en una distancia mucho menor que W. Es el modelo de Streetman §5.2: con la aproximación de agotamiento da una densidad de carga en dos rectángulos, un campo triangular y un potencial parabólico. Si el dopaje neto cambia poco a poco, la unión es gradual (por ejemplo, gradual lineal).` },
      { tipo: 'vf', guia: 'T96', texto: R`En una unión abrupta, dentro de la región de transición la densidad de carga ρ(x) varía linealmente con x.`, respuesta: false,
        explicacion: R`Falso: con dopaje uniforme a cada lado, ρ es constante por tramos (−qNa y +qNd). Lo que varía linealmente es el campo. Una ρ lineal corresponde a una unión gradual lineal.` },

      // ---------- T97: componentes de corriente ----------
      { tipo: 'abierta', guia: 'T97', texto: R`¿Qué componentes de corriente fluyen a través de la unión?`,
        modelo: R`Cuatro: difusión de huecos (los huecos van de p a n), difusión de electrones (los electrones van de n a p), arrastre de huecos (de n a p, empujados por el campo) y arrastre de electrones (de p a n). Como el electrón tiene carga negativa, las dos corrientes de difusión van en el mismo sentido (de p a n) y las dos de arrastre en el opuesto (de n a p). En equilibrio, para cada portador por separado, el arrastre cancela exactamente a la difusión: la corriente neta de huecos y la de electrones son cero.` },
      { tipo: 'vf', guia: 'T97', texto: R`En equilibrio, la corriente de difusión de electrones a través de la unión cancela a la corriente de difusión de huecos.`, respuesta: false,
        explicacion: R`Falso: las dos corrientes de difusión van en el mismo sentido (de p a n): huecos y electrones se mueven en sentidos opuestos, pero tienen carga opuesta. Cada una la cancela el arrastre de su propio portador.` },

      // ---------- T98: potencial de contacto ----------
      { tipo: 'abierta', guia: 'T98', texto: R`¿Qué es el potencial de contacto?`,
        modelo: R`Es la diferencia de potencial electrostático interna V0 que aparece en equilibrio entre la región neutra n y la región neutra p (el lado n queda a mayor potencial). Se forma porque al juntar los materiales el nivel de Fermi se alinea, así que qV0 es igual a la diferencia de las funciones de trabajo, o de las posiciones de EF, que tenían los dos lados antes del contacto: qV0 = (Eip − EF) + (EF − Ein). Para una unión abrupta \(V_0 = \frac{kT}{q}\ln\frac{N_aN_d}{n_i^2}\) (0.6–0.9 V en Si). Es la barrera que frena la difusión de mayoritarios, y no se puede medir con un voltímetro: los potenciales de contacto en las puntas metálicas la cancelan.` },
      { tipo: 'vf', guia: 'T98', texto: R`Antes del contacto, la diferencia entre las funciones de trabajo del material p y del material n, dividida entre q, es igual al potencial de contacto V0 que se forma al unirlos.`, respuesta: true,
        explicacion: R`Verdadero: la función de trabajo es Evac − EF. Como EF del lado p está más abajo, Φp &gt; Φn, y al alinear EF las bandas se desnivelan justo qV0 = Φp − Φn.` },
      { tipo: 'vf', guia: 'T98', texto: R`Como el lado n queda a mayor potencial electrostático que el lado p, en el diagrama de bandas Ec del lado n está más arriba que Ec del lado p.`, respuesta: false,
        explicacion: R`Falso: la energía del electrón es −qV, así que a mayor potencial, menor energía. Las bandas del lado n quedan qV0 más abajo que las del lado p.` },

      // ---------- T100: carga espacial ----------
      { tipo: 'abierta', guia: 'T100', texto: R`¿Cuál es la carga espacial en la unión?`,
        modelo: R`Es la carga neta de la región de transición: los iones de dopante que quedaron sin compensar cuando los portadores móviles se difundieron al otro lado. Del lado n son donadores ionizados Nd⁺ (+qNd por cm³) y del lado p aceptores ionizados Na⁻ (−qNa por cm³). Los iones están fijos en la red. Las dos cargas son iguales en magnitud, Q = qA·xn0·Nd = qA·xp0·Na, y producen el campo de la unión.` },
      { tipo: 'vf', guia: 'T100', texto: R`La carga espacial de la región de transición la forman los electrones y huecos que se acumulan a cada lado de la unión metalúrgica.`, respuesta: false,
        explicacion: R`Falso: la forman los iones fijos de dopante (Nd⁺ del lado n, Na⁻ del lado p). Los portadores móviles casi desaparecen de esa región; por eso se llama de agotamiento.` },

      // ---------- T101: aproximación de agotamiento ----------
      { tipo: 'abierta', guia: 'T101', texto: R`¿En qué consiste la aproximación de agotamiento (depletion approximation)?`,
        modelo: R`En suponer que dentro de la región de transición, −xp0 &lt; x &lt; xn0, no hay portadores móviles, así que la carga es solo la de los iones: ρ = −qNa del lado p y ρ = +qNd del lado n; y que fuera de ella el material es neutro y no hay campo. Con eso la ecuación de Poisson se integra fácil: ℰ(x) sale triangular y V(x) parabólico. Es una idealización: los portadores no desaparecen de golpe en los bordes, pero la transición es tan corta frente a W que el error es pequeño.` },
      { tipo: 'vf', guia: 'T101', texto: R`Según la aproximación de agotamiento, la carga dentro de la región de transición se debe solo a los iones de dopante, porque se supone que ahí no hay portadores móviles.`, respuesta: true,
        explicacion: R`Verdadero: por eso ρ = −qNa del lado p y +qNd del lado n, constantes. Fuera de la región se supone neutralidad y campo cero.` },

      // ---------- T102: dipolo ----------
      { tipo: 'abierta', guia: 'T102', texto: R`Defina qué es un dipolo.`,
        modelo: R`Un dipolo es un par de cargas de igual magnitud y signo opuesto separadas una distancia. La región de transición de la unión es un dipolo de carga: +Q del lado n (donadores ionizados) y −Q del lado p (aceptores ionizados), con Q = qA·xn0·Nd = qA·xp0·Na. Su campo va de la carga positiva a la negativa, es decir, de n hacia p, y queda confinado entre las dos capas de carga.` },
      { tipo: 'vf', guia: 'T102', texto: R`El campo eléctrico del dipolo de la región de transición queda confinado entre las dos capas de carga y vale cero en las regiones neutras.`, respuesta: true,
        explicacion: R`Verdadero: como las dos capas tienen la misma carga con signo opuesto, sus campos se cancelan fuera de ellas. ℰ vale cero en −xp0 y en xn0 y es máximo en x = 0.` },

      // ---------- T103: Poisson (la guía la dejó en blanco) ----------
      { tipo: 'abierta', guia: 'T103', texto: R`Escriba la ecuación de Poisson para la unión p-n y explique cada símbolo.`,
        modelo: R`\[ \frac{d^2V}{dx^2} = -\frac{\rho(x)}{\varepsilon}, \qquad \frac{d\mathcal{E}}{dx} = \frac{\rho(x)}{\varepsilon} \] V es el potencial electrostático, ℰ = −dV/dx el campo, ε = εrε0 la permitividad del semiconductor y ρ la densidad de carga, ρ = q(p − n + Nd⁺ − Na⁻). Con la aproximación de agotamiento, ρ = −qNa para −xp0 &lt; x &lt; 0 y ρ = +qNd para 0 &lt; x &lt; xn0: al integrar una vez sale ℰ lineal y al integrar otra vez, V parabólico (Streetman §5.2.3).` },
      { tipo: 'opcion', guia: 'T103', texto: R`¿Cuál es la ecuación de Poisson en una dimensión?`,
        opciones: [R`\(\dfrac{d^2V}{dx^2} = -\dfrac{\rho}{\varepsilon}\)`, R`\(\dfrac{d^2V}{dx^2} = +\dfrac{\rho}{\varepsilon}\)`, R`\(\dfrac{dV}{dx} = -\dfrac{\rho}{\varepsilon}\)`, R`\(\dfrac{d^2V}{dx^2} = -\rho\,\varepsilon\)`],
        correcta: 0,
        explicacion: R`De la ley de Gauss, dℰ/dx = ρ/ε, y con ℰ = −dV/dx queda d²V/dx² = −ρ/ε. La primera derivada de V es −ℰ, no −ρ/ε, y ε va dividiendo.` },
      { tipo: 'vf', guia: 'T103', texto: R`Según la ecuación de Poisson, dentro de la región de transición del lado p el campo ℰ(x) crece con x (pendiente positiva).`, respuesta: false,
        explicacion: R`Falso: ahí ρ = −qNa, así que dℰ/dx = −qNa/ε es negativa: el campo baja de 0 en −xp0 a ℰ0 (negativo) en x = 0. La pendiente positiva, +qNd/ε, es la del lado n.` },

      // ---------- T104: campo máximo (la guía lo dejó en blanco) ----------
      { tipo: 'abierta', guia: 'T104', texto: R`¿Cuál es el valor máximo del campo eléctrico en la unión?`,
        modelo: R`\[ \mathcal{E}_0 = -\frac{q N_d\,x_{n0}}{\varepsilon} = -\frac{q N_a\,x_{p0}}{\varepsilon} \] Ocurre en la unión metalúrgica (x = 0). El signo menos indica que apunta en −x, de n hacia p. Las dos expresiones son iguales porque Na·xp0 = Nd·xn0. Además, el área del triángulo ℰ(x) es el potencial: V0 = ½|ℰ0|W.` },
      { tipo: 'vf', guia: 'T104', texto: R`El campo máximo de la unión puede calcularse con los datos de cualquiera de los dos lados, −qNd·xn0/ε o −qNa·xp0/ε, y las dos expresiones dan el mismo valor.`, respuesta: true,
        explicacion: R`Verdadero: por neutralidad de carga Na·xp0 = Nd·xn0, así que las dos expresiones coinciden.` },

      // ---------- T105: ancho W (la guía lo dejó en blanco) ----------
      { tipo: 'abierta', guia: 'T105', texto: R`Escriba el ancho de la región de transición en términos del potencial de contacto.`,
        modelo: R`\[ W = x_{n0}+x_{p0} = \left[\frac{2\varepsilon V_0}{q}\left(\frac{N_a+N_d}{N_aN_d}\right)\right]^{1/2} \] ε es la permitividad del semiconductor, V0 el potencial de contacto, q la carga elemental y Na, Nd los dopajes de cada lado. W crece como √V0 y la manda el lado menos dopado: si Na ≫ Nd, W ≈ [2εV0/(qNd)]^½. Con voltaje aplicado, V0 se cambia por V0 − V.` },
      { tipo: 'opcion', guia: 'T105', texto: R`¿Cuál es la expresión correcta del ancho W de la región de transición en equilibrio?`,
        opciones: [R`\(\left[\dfrac{2\varepsilon V_0}{q}\,\dfrac{N_a+N_d}{N_aN_d}\right]^{1/2}\)`, R`\(\left[\dfrac{2\varepsilon V_0}{q}\,\dfrac{N_aN_d}{N_a+N_d}\right]^{1/2}\)`, R`\(\dfrac{2\varepsilon V_0}{q}\,\dfrac{N_a+N_d}{N_aN_d}\)`, R`\(\left[\dfrac{\varepsilon V_0}{2q}\,\dfrac{N_a+N_d}{N_aN_d}\right]^{1/2}\)`],
        correcta: 0,
        explicacion: R`(Na + Nd)/(NaNd) = 1/Na + 1/Nd: W crece como √V0 y baja con el dopaje. Con NaNd/(Na + Nd) las unidades no dan longitud y W crecería con el dopaje; sin la raíz da cm², no cm.` },
      { tipo: 'vf', guia: 'T105', texto: R`Si se duplican a la vez Na y Nd, la región de transición se reduce a la mitad.`, respuesta: false,
        explicacion: R`Falso: W ∝ (1/Na + 1/Nd)^½, así que se reduce más o menos por un factor √2. En la unión del Problema 13 queda en ≈ 72 % (un poco más que 71 % porque V0 sube ligeramente).` },

      // ---------- T106: penetración (la guía la dejó en blanco) ----------
      { tipo: 'abierta', guia: 'T106', texto: R`¿Cuánto penetra la región de transición en cada lado de la unión?`,
        modelo: R`\[ x_{n0} = \frac{W\,N_a}{N_a+N_d}, \qquad x_{p0} = \frac{W\,N_d}{N_a+N_d} \] xn0 es la penetración en el lado n y xp0 en el lado p. Salen de la neutralidad: la carga descubierta es igual a los dos lados, Na·xp0 = Nd·xn0. Por eso la región penetra más en el lado menos dopado; en una unión p⁺n casi toda W está en el lado n.` },
      { tipo: 'vf', guia: 'T106', texto: R`Si Na = 10·Nd, la región de transición penetra en el lado n diez veces más que en el lado p.`, respuesta: true,
        explicacion: R`Verdadero: xn0/xp0 = Na/Nd = 10. En el Problema 13, xn0 = 0.299 µm y xp0 = 0.0299 µm.` },

      // ---------- T107: permitividad ----------
      { tipo: 'abierta', guia: 'T107', texto: R`¿Qué es la permitividad eléctrica?`,
        modelo: R`Es la constante ε = εr·ε0 que mide cuánto se polariza un material ante un campo eléctrico: sus átomos se deforman y forman pequeños dipolos que se oponen al campo, así que una misma carga produce dentro del material un campo εr veces menor que en el vacío. ε0 = 8.85×10⁻¹⁴ F/cm es la del vacío y εr la constante dieléctrica relativa (11.8 en Si, así que ε = 1.044×10⁻¹² F/cm). En la unión aparece en la ecuación de Poisson: a mayor ε, menos campo por la misma carga y una W más ancha (W ∝ √ε).` },
      { tipo: 'vf', guia: 'T107', texto: R`A igualdad de dopajes y de V0, un semiconductor con mayor permitividad tiene una región de transición más angosta.`, respuesta: false,
        explicacion: R`Falso: W = [2εV0(Na + Nd)/(qNaNd)]^½ crece como √ε. Con más ε la misma carga produce menos campo, y hay que descubrir más carga (una W más ancha) para sostener el mismo V0.` },

      // ---------- T108: W y V0 ----------
      { tipo: 'vf', guia: 'T108', texto: R`La región de transición se ensancha si el potencial de contacto aumenta.`, respuesta: true,
        explicacion: R`Verdadero: W = [2εV0(Na + Nd)/(qNaNd)]^½, así que W crece como √V0 (y con voltaje aplicado, como √(V0 − V)).` },
      { tipo: 'vf', guia: 'T108', texto: R`Como W crece con el voltaje en la barrera, si el voltaje total en la barrera se duplica, W también se duplica.`, respuesta: false,
        explicacion: R`Falso: W crece con la raíz del voltaje en la barrera; si este se duplica, W aumenta √2 ≈ 1.41 veces.` },

      // ---------- T113: difusión y minoritarios (la guía era ambigua) ----------
      { tipo: 'abierta', guia: 'T113', texto: R`En una unión p-n, ¿la corriente de difusión está afectada por los portadores minoritarios? Explique.`,
        modelo: R`Hay dos caras. <b>A través de la unión</b>, la corriente de difusión la forman <b>mayoritarios</b>: huecos del lado p y electrones del lado n con energía suficiente para remontar la barrera; por eso se dice que la difusión es de mayoritarios. <b>Una vez del otro lado</b>, esos huecos son minoritarios en exceso en el lado n (y los electrones, en el lado p): se difunden por la región neutra mientras se recombinan, δp = Δpn·e^(−x/Lp). La corriente del diodo se calcula con esa difusión de minoritarios, Ip = qA(Dp/Lp)·Δpn, y por eso I0 lleva Dp, Lp y pn del hueco en el lado n. Así que sí: la difusión depende de los minoritarios en los bordes de W.`,
        nota: R`La guía respondía «Falso» sin más. La pregunta es ambigua: a través de la unión la difusión es de mayoritarios, pero del otro lado esos portadores son minoritarios y la corriente se calcula con su difusión.` },
      { tipo: 'vf', guia: 'T113', texto: R`La corriente de difusión a través de la unión la forman los minoritarios de cada lado: electrones del lado p y huecos del lado n.`, respuesta: false,
        explicacion: R`Falso: esos forman la corriente de arrastre. La difusión a través de la unión la forman mayoritarios (huecos del lado p, electrones del lado n) que remontan la barrera.` },
      { tipo: 'vf', guia: 'T113', texto: R`La corriente de un diodo se calcula con la difusión de los minoritarios inyectados en las regiones neutras, aunque al cruzar la unión esos portadores eran mayoritarios del lado de donde salieron.`, respuesta: true,
        explicacion: R`Verdadero: un hueco que se difunde de p a n era mayoritario en p, pero en n es un minoritario en exceso. La ecuación del diodo usa Ip = qA(Dp/Lp)·Δpn, la difusión de esos minoritarios.` },

      // ---------- T114: arrastre → minoritarios ----------
      { tipo: 'abierta', guia: 'T114', texto: R`¿Qué tipo de portadores participan en la corriente de arrastre?`,
        modelo: R`Los <b>minoritarios</b>: electrones del lado p y huecos del lado n que llegan al borde de la región de transición. Para ellos la barrera es de bajada, así que el campo los barre al otro lado (electrones de p a n, huecos de n a p). Como son pocos (np = ni²/Na, pn = ni²/Nd), la corriente de arrastre es pequeña.` },
      { tipo: 'vf', guia: 'T114', texto: R`La corriente de arrastre de huecos a través de la unión la forman huecos del lado p que el campo empuja hacia el lado n.`, respuesta: false,
        explicacion: R`Falso: el campo apunta de n a p, así que empuja a los huecos de n hacia p. Son los huecos minoritarios del lado n; a los del lado p (mayoritarios) el campo los frena.` },

      // ---------- T115: difusión → mayoritarios ----------
      { tipo: 'abierta', guia: 'T115', texto: R`¿Qué tipo de portadores participan en la corriente de difusión?`,
        modelo: R`Los <b>mayoritarios</b>: huecos del lado p que se difunden hacia n y electrones del lado n que se difunden hacia p, por el enorme gradiente de concentración. El campo de la unión se opone a su paso, así que solo cruzan los que tienen energía para remontar la barrera; esa fracción va como e^(−q(V0 − V)/kT). Ya del otro lado se vuelven minoritarios en exceso (ver T113).` },
      { tipo: 'vf', guia: 'T115', texto: R`En equilibrio, solo los mayoritarios con energía mayor que la barrera qV0 contribuyen a la corriente de difusión a través de la unión.`, respuesta: true,
        explicacion: R`Verdadero: el campo frena a los mayoritarios y solo la cola de alta energía logra cruzar. Esa pequeña fracción de un número enorme iguala al arrastre de los pocos minoritarios.` },

      // ---------- T118: origen de los minoritarios del arrastre ----------
      { tipo: 'abierta', guia: 'T118', texto: R`Los portadores minoritarios que participan en la corriente de arrastre, ¿de dónde provienen?`,
        modelo: R`De la <b>generación térmica</b> de pares electrón-hueco: la vibración de la red rompe enlaces en las regiones neutras cercanas (a menos de una longitud de difusión, Ln o Lp, del borde de W) y dentro de W. Los minoritarios así creados se difunden hasta el borde de la región de transición y el campo los barre. Su número depende de la temperatura (∝ ni²), no del voltaje.` },
      { tipo: 'vf', guia: 'T118', texto: R`Los minoritarios que forman la corriente de arrastre de la unión provienen de la ionización de los átomos de impureza.`, respuesta: false,
        explicacion: R`Falso: ionizar donadores da electrones en el lado n e ionizar aceptores da huecos en el lado p, es decir, mayoritarios. Los minoritarios provienen de la generación térmica de pares electrón-hueco a través de la banda prohibida.` },
      { tipo: 'vf', guia: 'T118', texto: R`Como los minoritarios del arrastre se generan térmicamente, a dopajes fijos la corriente de arrastre de la unión aumenta con la temperatura.`, respuesta: true,
        explicacion: R`Verdadero: la generación térmica crece con T; los minoritarios de equilibrio son ni²/N y ni² crece exponencialmente con T.` },

      // ---------- Problema 13 ----------
      { tipo: 'numerica', guia: 'P13a', texto: P13 + R`. (a) En el lado n, ¿a cuántos eV por encima de Ei está el nivel de Fermi?`,
        respuesta: 0.347, tolerancia: 0.03, unidades: 'eV',
        explicacion: R`EF − Ein = (kT)·ln(Nd/ni) = 0.0259 × ln(10¹⁶/1.5×10¹⁰) = 0.0259 × 13.41 = 0.347 eV. Respecto a la banda: Ec − EF = 0.0259 × ln(2.8×10¹⁹/10¹⁶) = 0.206 eV.` },
      { tipo: 'numerica', guia: 'P13a', texto: P13 + R`. (a) En el lado p, ¿a cuántos eV por debajo de Ei está el nivel de Fermi?`,
        respuesta: 0.407, tolerancia: 0.03, unidades: 'eV',
        explicacion: R`Eip − EF = (kT)·ln(Na/ni) = 0.0259 × ln(10¹⁷/1.5×10¹⁰) = 0.0259 × 15.71 = 0.407 eV. Respecto a la banda: EF − Ev = 0.0259 × ln(1.04×10¹⁹/10¹⁷) = 0.120 eV.` },
      { tipo: 'numerica', guia: 'P13c', texto: P13 + R`. (c) ¿Cuánto vale el potencial de contacto V0?`,
        respuesta: 0.754, tolerancia: 0.03, unidades: 'V',
        explicacion: R`\(V_0 = \frac{kT}{q}\ln\frac{N_aN_d}{n_i^2} = 0.0259\ln\frac{10^{33}}{2.25\times10^{20}} = 0.0259\times29.12 = 0.754\) V. Igual a la suma de los incisos (a): 0.407 + 0.347 = 0.754 eV, que entre q da 0.754 V.`,
        nota: R`La guía escribía V0 = 4.699×10¹⁸ V: dividió 0.752 eV entre 1.602×10⁻¹⁹ C. Pero 1 eV entre q es 1 V, así que qV0 = 0.752 eV significa V0 = 0.752 V (0.754 V con kT = 0.0259 eV); en Si, V0 nunca pasa de Eg/q ≈ 1.1 V. Los incisos siguientes de la guía sí usan 0.752 V.` },
      { tipo: 'numerica', guia: 'P13d', texto: P13 + R` (V0 = 0.754 V, ε = 1.044×10⁻¹² F/cm). (d) ¿Cuánto mide la región de transición W? Da el resultado en µm.`,
        respuesta: 0.329, tolerancia: 0.03, unidades: 'µm',
        explicacion: R`\(W = \left[\frac{2(1.044\times10^{-12})(0.754)}{1.6\times10^{-19}}\left(10^{-17}+10^{-16}\right)\right]^{1/2} = 3.29\times10^{-5}\) cm = 0.329 µm.` },
      { tipo: 'numerica', guia: 'P13e', texto: P13 + R` y W = 0.329 µm. (e) ¿Cuánto vale xn0, la penetración en el lado n? Da el resultado en cm.`,
        respuesta: 2.99e-5, tolerancia: 0.03, unidades: 'cm',
        explicacion: R`xn0 = W·Na/(Na + Nd) = 3.29×10⁻⁵ × (10/11) = 2.99×10⁻⁵ cm = 0.299 µm. Casi toda W está en el lado n, el menos dopado.` },
      { tipo: 'numerica', guia: 'P13f', texto: P13 + R` y W = 0.329 µm. (f) ¿Cuánto vale xp0, la penetración en el lado p? Da el resultado en cm.`,
        respuesta: 2.99e-6, tolerancia: 0.03, unidades: 'cm',
        explicacion: R`xp0 = W·Nd/(Na + Nd) = 3.29×10⁻⁵/11 = 2.99×10⁻⁶ cm. Comprobación: Na·xp0 = Nd·xn0 = 2.99×10¹¹ cm⁻².` },
      { tipo: 'numerica', guia: 'P13g', texto: P13 + R`, sección circular de 10 µm de diámetro y xn0 = 2.99×10⁻⁵ cm. (g) ¿Cuánto vale la carga descubierta Q₊ del lado n? Da el resultado en C.`,
        respuesta: 3.76e-14, tolerancia: 0.03, unidades: 'C',
        explicacion: R`Radio 5 µm = 5×10⁻⁴ cm, A = π(5×10⁻⁴)² = 7.85×10⁻⁷ cm². Q₊ = qA·xn0·Nd = (1.6×10⁻¹⁹)(7.85×10⁻⁷)(2.99×10⁻⁵)(10¹⁶) = 3.76×10⁻¹⁴ C. El lado p tiene −Q₊.` },
      { tipo: 'numerica', guia: 'P13h', texto: P13 + R` y xn0 = 2.99×10⁻⁵ cm (ε = 1.044×10⁻¹² F/cm). (h) ¿Cuánto vale el campo máximo ℰ0, con su signo? Da el resultado en V/cm.`,
        respuesta: -4.58e4, tolerancia: 0.03, unidades: 'V/cm',
        explicacion: R`ℰ0 = −qNd·xn0/ε = −(1.6×10⁻¹⁹)(10¹⁶)(2.99×10⁻⁵)/(1.044×10⁻¹²) = −4.58×10⁴ V/cm. Negativo: apunta de n hacia p. Comprobación: ½|ℰ0|W = ½(4.58×10⁴)(3.29×10⁻⁵) = 0.754 V = V0.` }
    ],
    actividades: [
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: Problema 13 de la guía',
        enunciado: R`Unión abrupta de Si a 300 K con Na = 10¹⁷ cm⁻³ y Nd = 10¹⁶ cm⁻³, sección circular de 10 µm de diámetro. Calcula (a) las posiciones del nivel de Fermi, (b–c) el potencial de contacto V0, (d) W, (e) xn0, (f) xp0, (g) Q₊ y (h) ℰ0.`,
        pasos: [
          R`<b>(a) Niveles de Fermi.</b> Lado n: \(E_F-E_{in} = 0.0259\ln\frac{10^{16}}{1.5\times10^{10}} = 0.347\) eV arriba de Ei (0.206 eV debajo de Ec). Lado p: \(E_{ip}-E_F = 0.0259\ln\frac{10^{17}}{1.5\times10^{10}} = 0.407\) eV debajo de Ei (0.120 eV arriba de Ev).`,
          R`<b>(b–c) Potencial de contacto.</b> qV0 = 0.407 + 0.347 = 0.754 eV, así que V0 = 0.754 V. Con la fórmula: \(0.0259\ln\frac{(10^{17})(10^{16})}{2.25\times10^{20}} = 0.754\) V. Ojo: 0.754 eV entre q es 0.754 V; no se divide entre 1.6×10⁻¹⁹.`,
          R`<b>(d) Ancho.</b> \(W = \left[\frac{2(1.044\times10^{-12})(0.754)}{1.6\times10^{-19}}\left(10^{-17}+10^{-16}\right)\right]^{1/2} = 3.29\times10^{-5}\) cm = 0.329 µm.`,
          R`<b>(e–f) Reparto.</b> \(x_{n0} = W\frac{N_a}{N_a+N_d} = 3.29\times10^{-5}\cdot\frac{10}{11} = 2.99\times10^{-5}\) cm y \(x_{p0} = W\frac{N_d}{N_a+N_d} = 2.99\times10^{-6}\) cm. Comprobación: Na·xp0 = Nd·xn0.`,
          R`<b>(g) Carga.</b> Radio 5 µm = 5×10⁻⁴ cm, A = π(5×10⁻⁴)² = 7.85×10⁻⁷ cm². \(Q_+ = qA\,x_{n0}N_d = (1.6\times10^{-19})(7.85\times10^{-7})(2.99\times10^{-5})(10^{16}) = 3.76\times10^{-14}\) C.`,
          R`<b>(h) Campo máximo.</b> \(\mathcal{E}_0 = -\frac{qN_d x_{n0}}{\varepsilon} = -\frac{(1.6\times10^{-19})(10^{16})(2.99\times10^{-5})}{1.044\times10^{-12}} = -4.58\times10^4\) V/cm, apuntando de n hacia p.`,
          R`<b>Comprobación.</b> \(\tfrac12|\mathcal{E}_0|W = \tfrac12(4.58\times10^4)(3.29\times10^{-5}) = 0.754\) V = V0. Si sale distinto, revisa las unidades.`
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja en la pizarra: diagrama de bandas del Problema 13 (inciso b)',
        enunciado: R`Para la unión del Problema 13 (Si, Na = 10¹⁷ cm⁻³, Nd = 10¹⁶ cm⁻³, 300 K) dibuja el diagrama de bandas en equilibrio con Ec, Ei, EF y Ev. Marca la posición de EF respecto a Ei a cada lado, el desnivel qV0 y el ancho W.`,
        referencia: figP13 + R`<p>Tu dibujo debe tener: (1) EF horizontal en todo el dispositivo (equilibrio). (2) Lado p: EF 0.407 eV debajo de Ei, cerca de Ev. Lado n: EF 0.347 eV arriba de Ei, cerca de Ec. (3) Ec, Ei y Ev paralelas (Eg constante) que bajan qV0 = 0.754 eV de p a n dentro de W = 0.329 µm. (4) La curvatura casi toda del lado n, el menos dopado. (5) Si quieres marcar el campo: apunta de n hacia p, cuesta arriba en el diagrama.</p>`
      }
    ]
  });
})();
