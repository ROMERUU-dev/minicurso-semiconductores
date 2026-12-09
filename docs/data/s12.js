(function () {
  const R = String.raw;

  const figIV = R`<figure><svg viewBox="0 0 420 240" role="img" aria-label="Curva corriente-voltaje de un diodo con ruptura en inversa">
  <defs><marker id="s12fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#333"/></marker></defs>
  <line x1="20" y1="110" x2="410" y2="110" stroke="#333" stroke-width="1.5" marker-end="url(#s12fa)"/>
  <line x1="270" y1="232" x2="270" y2="12" stroke="#333" stroke-width="1.5" marker-end="url(#s12fa)"/>
  <text x="400" y="128" font-size="14">V</text>
  <text x="278" y="22" font-size="14">I</text>
  <path d="M270 110 C320 110 336 100 346 18" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <path d="M270 110 C220 113 140 114 92 114 C84 114 82 150 80 232" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <line x1="80" y1="104" x2="80" y2="116" stroke="#333"/>
  <text x="62" y="100" font-size="13">−Vbr</text>
  <text x="140" y="134" font-size="12">−I0 (saturación)</text>
  <text x="352" y="60" font-size="12">directa:</text>
  <text x="352" y="76" font-size="12">∝ e^(qV/kT)</text>
  <text x="92" y="196" font-size="12">ruptura: Zener</text>
  <text x="92" y="212" font-size="12">o avalancha</text>
</svg><figcaption>Característica I–V: en directa la corriente crece exponencialmente; en inversa se queda en −I0 hasta el voltaje de ruptura Vbr, donde la corriente inversa crece bruscamente. La ruptura no destruye el diodo si el circuito limita la corriente.</figcaption></figure>`;

  const figSchottky = R`<figure><svg viewBox="0 0 420 245" role="img" aria-label="Diagrama de bandas de una barrera Schottky sobre semiconductor tipo n">
  <defs><marker id="s12fb" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#333"/></marker></defs>
  <rect x="20" y="120" width="100" height="100" fill="#d5d8dc"/>
  <line x1="120" y1="30" x2="120" y2="225" stroke="#333" stroke-width="1.5"/>
  <text x="40" y="238" font-size="13" font-weight="bold">Metal</text>
  <text x="230" y="238" font-size="13" font-weight="bold">Semiconductor n</text>
  <path d="M120 50 C170 50 190 100 230 100 L400 100" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <path d="M120 160 C170 160 190 210 230 210 L400 210" fill="none" stroke="#1f4e79" stroke-width="2.5"/>
  <line x1="20" y1="120" x2="400" y2="120" stroke="#b03a2e" stroke-width="2"/>
  <text x="380" y="95" font-size="13">Ec</text>
  <text x="380" y="205" font-size="13">Ev</text>
  <text x="380" y="136" font-size="13" fill="#b03a2e">EF</text>
  <line x1="128" y1="118" x2="128" y2="52" stroke="#333" stroke-width="1.2" marker-start="url(#s12fb)" marker-end="url(#s12fb)"/>
  <text x="24" y="80" font-size="12">qΦB = q(Φm − χ)</text>
  <line x1="120" y1="50" x2="345" y2="50" stroke="#333" stroke-dasharray="2 3"/>
  <line x1="335" y1="52" x2="335" y2="98" stroke="#333" stroke-width="1.2" marker-start="url(#s12fb)" marker-end="url(#s12fb)"/>
  <text x="232" y="42" font-size="12">qV0 = q(Φm − Φs)</text>
  <line x1="120" y1="180" x2="230" y2="180" stroke="#555" stroke-width="1" marker-start="url(#s12fb)" marker-end="url(#s12fb)"/>
  <text x="168" y="176" font-size="12" fill="#555">W</text>
</svg><figcaption>Contacto rectificante (Schottky) entre un metal y un semiconductor tipo n con Φm &gt; Φs, en equilibrio. Los electrones del semiconductor ven una barrera qV0 que el voltaje sube o baja; los del metal ven una barrera qΦB que no cambia con el voltaje. La región de agotamiento W queda solo del lado del semiconductor.</figcaption></figure>`;

  const lectura = R`
<p>Esta sección junta todo lo que hace que un diodo real no sea solo la ecuación de Shockley: la ruptura en inversa, lo que tarda en apagarse, sus capacitancias, sus desviaciones de la teoría y los contactos con metales y con otros semiconductores. En el Streetman son las secciones 5.4 a 5.8, con los Ejemplos 5-5 y 5-6.</p>

<h3>1. Ruptura en inversa</h3>
<p>Si se aumenta el voltaje inverso, llega un punto, el voltaje de ruptura Vbr, en que la corriente inversa crece de golpe. No es una falla del material: <b>la ruptura es reversible y no destruye el diodo si el circuito limita la corriente</b> (lo que lo dañaría es el calor I·V). Hay dos mecanismos.</p>
<p><b>Ruptura Zener.</b> En una unión con los dos lados muy dopados, W es muy angosta. Con poca inversa, la banda de valencia del lado p queda frente a la banda de conducción del lado n, separadas por una barrera muy delgada. Entonces <mark>en la ruptura Zener los electrones atraviesan por tunelamiento de la banda de valencia del lado p a la banda de conducción del lado n; requiere unión abrupta y ambos lados muy dopados</mark>. Ocurre a pocos volts, con campos del orden de 10⁶ V/cm.</p>
<p><b>Ruptura por avalancha.</b> En uniones menos dopadas W es ancha y no hay tunelamiento, pero el campo acelera a los portadores. <mark>En la avalancha, un portador acelerado choca con la red y crea un par electrón-hueco nuevo (ionización por impacto); los nuevos portadores hacen lo mismo y el proceso crece en cadena</mark>. El libro modela la multiplicación con una probabilidad de ionización P, M = 1/(1 − P), y da una relación empírica:</p>
<div class="formula">\[ M = \frac{1}{1-\left(V/V_{br}\right)^n} \]<p>M es el factor de multiplicación de la corriente inversa, V el voltaje inverso y n un exponente entre 3 y 6 según el material. Con V = 0.9·Vbr y n = 4, M ≈ 2.9.</p></div>
<p>¿De qué depende Vbr? <mark>El voltaje de ruptura baja al aumentar el dopaje del lado menos dopado (hay más campo para el mismo voltaje) y sube con Eg (se necesita más energía para ionizar)</mark>. Un dato que dan casi todos los cursos aunque el libro no lo detalla: la ruptura Zener tiene coeficiente de temperatura negativo (Vbr baja al calentar, porque Eg disminuye) y la avalancha positivo (Vbr sube, porque los fonones frenan más a los portadores).</p>
FIG_IV
<div class="trampa"><b>Trampa de examen.</b> A los diodos de ruptura se les llama "Zener" por costumbre, aunque la mayoría (los de más de unos 6 V en Si) rompen por avalancha. "La ruptura por avalancha requiere una región de agotamiento angosta para que los portadores tunelen" es <b>falso</b>: eso describe al Zener. La avalancha necesita una W ancha donde los portadores ganen energía.</div>

<h3>2. Transitorios: la carga almacenada</h3>
<p>En directa, el diodo guarda carga en forma de minoritarios inyectados. En un diodo p⁺n esa carga es de huecos en el lado n y, en estado estable, vale Qp = If·τp: cada hueco vive τp en promedio y se reponen a razón If/q. Si de golpe se cambia el circuito a inversa, el diodo <b>no deja de conducir instantáneamente</b>: mientras haya huecos almacenados, el exceso en el borde de W sigue siendo positivo y la unión sigue en directa, aunque la corriente ya va al revés (−Ir).</p>
<div class="formula">\[ t_{sd} = \tau_p\ln\left(1+\frac{I_f}{I_r}\right) \]<p>tsd es el tiempo de almacenamiento (storage delay): cuánto tarda en agotarse la carga almacenada. If es la corriente directa antes del cambio e Ir la inversa después. Sale de la aproximación cuasi-estática (Ejemplo 5-5).</p></div>
<p>Con τp = 1 µs, If = 10 mA e Ir = 5 mA, tsd = 1 µs × ln3 = 1.10 µs. Medir tsd es un método común para medir τp. Para hacer <b>diodos de conmutación rápidos</b> se reduce τ agregando centros de recombinación (oro en Si) o se hace la región n más corta que Lp, para que haya poca carga que sacar.</p>

<h3>3. Capacitancias de la unión</h3>
<p>Un diodo tiene dos capacitancias, según de dónde venga la carga que cambia con el voltaje.</p>
<p><b>Capacitancia de unión (o de agotamiento).</b> La carga son los iones descubiertos en W. Al aumentar la inversa, W crece y se descubre más carga; se comporta como un capacitor de placas paralelas separadas W: <mark>Cj = εA/W domina en inversa y disminuye al aumentar el voltaje inverso, porque W crece</mark>.</p>
<div class="formula">\[ C_j = \frac{\varepsilon A}{W} = \varepsilon A\left[\frac{q}{2(V_0-V)}\,\frac{N_aN_d}{N_a+N_d}\right]^{1/2} \]<p>V es el voltaje aplicado (negativo en inversa). En el Ejemplo 5-6 (el diodo del 5-4, V0 = 0.695 V) a −4 V: W = 2.49 µm y Cj = 4.2×10⁻¹³ F = 0.42 pF.</p></div>
<p><b>Capacitancia de difusión (o de almacenamiento).</b> La carga son los minoritarios inyectados; como crecen exponencialmente con V, <mark>la capacitancia de difusión domina en directa</mark> y es despreciable en inversa.</p>
<p><b>Varactor.</b> Es un diodo diseñado para usarse en inversa como capacitor controlado por voltaje, por ejemplo para sintonizar un receptor. <mark>En una unión abrupta Cj ∝ (V0 − V)^(−1/2); en una gradual lineal Cj ∝ (V0 − V)^(−1/3)</mark>. Los perfiles hiperabruptos (dopaje que baja al alejarse de la unión) dan una variación todavía mayor con el voltaje.</p>
<div class="trampa"><b>Trampa de examen.</b> "La capacitancia de unión aumenta con el voltaje inverso" es <b>falso</b>: W crece y C = εA/W baja. Tampoco confundas las dos: la de unión viene de iones (inversa) y la de difusión de minoritarios almacenados (directa).</div>

<h3>4. El diodo real frente a la teoría simple</h3>
<p>Las desviaciones que pregunta el profe (§5.6): (1) <b>generación y recombinación dentro de W</b>, que la teoría ideal ignora; a voltaje directo bajo domina la recombinación y la corriente va como e^(qV/nkT) con un factor de idealidad n entre 1 y 2; en inversa la generación en W hace que la corriente crezca un poco con W. (2) <b>Alta inyección</b>: cuando el exceso inyectado se acerca a los mayoritarios, la corriente crece más lento. (3) <b>Pérdidas óhmicas</b>: la resistencia en serie de las regiones neutras se come parte del voltaje a corrientes altas. (4) El voltaje sobre la unión nunca puede superar V0.</p>

<h3>5. Contactos metal–semiconductor</h3>
<p>Al juntar un metal con un semiconductor, los niveles de Fermi se alinean como en la unión p-n. Φm es la función trabajo del metal, Φs la del semiconductor y χ su afinidad electrónica. Para semiconductor <b>tipo n</b>: <mark>si Φm &gt; Φs se forma una barrera Schottky rectificante; si Φm &lt; Φs el contacto es óhmico</mark>. En tipo p es al revés (rectificante con Φm &lt; Φs). En el caso rectificante sobre tipo n, la barrera para los electrones del semiconductor es V0 = Φm − Φs (el voltaje la sube o la baja) y la de los electrones del metal es ΦB = Φm − χ (no cambia con el voltaje y fija la corriente de saturación).</p>
FIG_SCHOTTKY
<p>La ventaja del diodo Schottky: <mark>conduce con portadores mayoritarios y casi no almacena minoritarios, por eso conmuta mucho más rápido que un diodo p-n</mark>. Además suele encender a menor voltaje directo.</p>
<p>¿Qué se le pide a un contacto óhmico (§5.7.3)? <mark>Un contacto óhmico tiene una característica I–V lineal en los dos sentidos y una resistencia despreciable frente a la del dispositivo: no rectifica</mark>. Da o recoge portadores según lo pida la corriente, sin tendencia a inyectar o a extraer unos más que otros, así que no altera las concentraciones del semiconductor junto a él. Es lo que necesitan las terminales de cualquier dispositivo.</p>
<p>En la práctica, el contacto óhmico se hace dopando muy fuerte el semiconductor bajo el metal (n⁺ o p⁺): aunque haya barrera, la región de agotamiento queda tan delgada que los portadores la atraviesan por tunelamiento. Ejemplos del libro: Au con un poco de Sb aleado sobre Si n, y Al sobre Si p, donde el propio Al es el aceptor.</p>
<div class="trampa"><b>Trampa de examen.</b> "El Schottky es rápido porque lo conducen minoritarios" es <b>falso</b>: es rápido justo porque lo conducen mayoritarios y no hay carga de minoritarios que sacar al apagarlo.</div>

<h3>6. Heterouniones</h3>
<p>Una heterounión es la unión de dos semiconductores distintos, con Eg diferente pero constantes de red casi iguales (por ejemplo GaAs con AlGaAs). Al alinear los niveles de Fermi aparecen escalones en las bandas: <mark>en una heterounión la diferencia de bandas prohibidas se reparte en dos escalones, ΔEg = ΔEc + ΔEv</mark>. En el caso ideal ΔEc es la diferencia de afinidades electrónicas (regla de Anderson); en la práctica se mide. En GaAs/AlGaAs, aproximadamente 2/3 de ΔEg queda en la banda de conducción y 1/3 en la de valencia. Esos escalones sirven para confinar portadores, la base de los láseres de heteroestructura, los HEMT y los transistores bipolares de heterounión.</p>
<div class="clave"><b>Idea clave.</b> Inversa: ruptura (Zener angosta y muy dopada, avalancha ancha) y capacitancia de unión que baja con el voltaje. Directa: carga almacenada que retrasa el apagado y capacitancia de difusión. El Schottky evita la carga almacenada porque solo usa mayoritarios.</div>
`;

  registrarSeccion({
    id: 's12',
    num: 12,
    titulo: 'Ruptura, transitorios, capacitancia y contactos',
    unidad: 'Unidad 5 · Uniones p-n',
    libro: 'Streetman & Banerjee, 7ª ed., §5.4–5.8 (Ejemplos 5-5 y 5-6)',
    minutos: 45,
    objetivos: [
      'Distinguir la ruptura Zener de la de avalancha por mecanismo, dopaje, voltaje y coeficiente de temperatura.',
      'Calcular el tiempo de almacenamiento y explicar cómo se hacen diodos rápidos.',
      'Calcular la capacitancia de unión y distinguirla de la de difusión.',
      'Decidir si un contacto metal-semiconductor es rectificante u óhmico y describir una heterounión.'
    ],
    lectura: lectura.replace('FIG_IV', figIV).replace('FIG_SCHOTTKY', figSchottky),
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Definiciones que pregunta el profe',
        tarjetas: [
          { frente: '¿Qué es la ruptura Zener?', reverso: R`Tunelamiento de electrones de la banda de valencia del lado p a la de conducción del lado n. Requiere unión abrupta con ambos lados muy dopados (W angosta); ocurre a pocos volts. Coeficiente de temperatura negativo.` },
          { frente: '¿Qué es la ruptura por avalancha?', reverso: R`Ionización por impacto en cadena: portadores acelerados por el campo crean nuevos pares al chocar con la red. Ocurre en uniones menos dopadas (W ancha) y a voltajes mayores. Coeficiente de temperatura positivo. \(M = 1/[1-(V/V_{br})^n]\), n entre 3 y 6.` },
          { frente: '¿Cómo depende Vbr del dopaje y de Eg?', reverso: R`Baja al aumentar el dopaje del lado menos dopado (más campo para el mismo voltaje) y sube con Eg (más energía para ionizar).` },
          { frente: '¿Qué es el tiempo de almacenamiento tsd?', reverso: R`El tiempo que el diodo sigue conduciendo tras pasar de directa a inversa, mientras se saca la carga de minoritarios almacenada: \(t_{sd} = \tau_p\ln(1+I_f/I_r)\).` },
          { frente: '¿Cómo se hace un diodo de conmutación rápido?', reverso: R`Reduciendo τ con centros de recombinación (oro en Si) o haciendo la región neutra más corta que la longitud de difusión, para almacenar poca carga.` },
          { frente: 'Capacitancia de unión vs. de difusión', reverso: R`De unión: carga de iones en W, Cj = εA/W, domina en inversa y baja con el voltaje inverso. De difusión: carga de minoritarios almacenada, domina en directa.` },
          { frente: '¿Qué es un varactor?', reverso: R`Un diodo en inversa usado como capacitor variable con el voltaje. Cj ∝ (V0 − V)^(−1/2) en unión abrupta, (V0 − V)^(−1/3) en gradual lineal; mayor variación con perfil hiperabrupto.` },
          { frente: '¿Cuándo un contacto metal-semiconductor n es rectificante?', reverso: R`Cuando Φm &gt; Φs: se forma una barrera Schottky. Si Φm &lt; Φs es óhmico. En tipo p es al revés.` },
          { frente: '¿Qué ventaja tiene el diodo Schottky?', reverso: R`Conduce con mayoritarios y no almacena minoritarios: conmuta muy rápido. También enciende a menor voltaje directo que un diodo p-n de Si.` },
          { frente: '¿Qué es una heterounión?', reverso: R`La unión de dos semiconductores con distinta Eg y constantes de red parecidas (GaAs/AlGaAs). Aparecen escalones ΔEc y ΔEv con ΔEc + ΔEv = ΔEg, que confinan portadores en láseres, HEMT y HBT.` }
        ]
      },
      {
        tipo: 'relacionar',
        titulo: 'Relaciona cada concepto con su descripción',
        pares: [
          { a: 'Ruptura Zener', b: 'Tunelamiento banda a banda; ambos lados muy dopados' },
          { a: 'Ruptura por avalancha', b: 'Ionización por impacto en una W ancha' },
          { a: 'Capacitancia de unión', b: 'Carga de iones en W; domina en inversa' },
          { a: 'Capacitancia de difusión', b: 'Carga de minoritarios almacenada; domina en directa' },
          { a: 'Diodo Schottky', b: 'Conduce con mayoritarios; conmuta rápido' },
          { a: 'Contacto óhmico práctico', b: 'Dopaje n⁺ o p⁺: barrera tan delgada que se tunela' },
          { a: 'Heterounión', b: 'Escalones ΔEc y ΔEv entre dos semiconductores' }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: capacitancia de unión (Ejemplo 5-6)',
        enunciado: R`Para el diodo del Ejemplo 5-4 (A = 10⁻⁴ cm², Na = 10¹⁷, Nd = 10¹⁵ cm⁻³, Si a 300 K), calcula la capacitancia de unión a −4 V.`,
        pasos: [
          R`<b>Potencial de contacto.</b> \(V_0 = 0.0259\ln\frac{(10^{17})(10^{15})}{2.25\times10^{20}} = 0.695\) V.`,
          R`<b>Voltaje total en la barrera.</b> V0 − V = 0.695 − (−4) = 4.695 V. En inversa se <i>suma</i>.`,
          R`<b>Ancho.</b> \(W = \left[\frac{2(1.044\times10^{-12})(4.695)}{1.6\times10^{-19}}\left(10^{-17}+10^{-15}\right)\right]^{1/2} = 2.49\times10^{-4}\) cm = 2.49 µm.`,
          R`<b>Capacitancia.</b> \(C_j = \frac{\varepsilon A}{W} = \frac{(1.044\times10^{-12})(10^{-4})}{2.49\times10^{-4}} = 4.2\times10^{-13}\) F = <b>0.42 pF</b>.`,
          R`<b>Para comparar.</b> A 0 V, W = 0.957 µm y Cj = 1.09 pF; a −9 V, Cj = 0.29 pF. Más inversa, menos capacitancia.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: tiempo de almacenamiento',
        enunciado: R`Un diodo p⁺n con τp = 2 µs conduce If = 6 mA en directa. En t = 0 el circuito lo pasa a inversa con Ir = 3 mA. ¿Cuánto dura el tiempo de almacenamiento tsd, en µs?`,
        respuesta: 2.197,
        tolerancia: 0.03,
        unidades: 'µs',
        pasos: [
          R`\(t_{sd} = \tau_p\ln\left(1+\frac{I_f}{I_r}\right) = 2\,\mu\text{s}\times\ln(1+2)\)`,
          R`ln3 = 1.0986, así que tsd = <b>2.20 µs</b>.`,
          R`La carga almacenada al inicio era Qp = If·τp = 6 mA × 2 µs = 12 nC.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: el varactor a −9 V',
        enunciado: R`Con el mismo diodo del Ejemplo 5-6 (V0 = 0.695 V, A = 10⁻⁴ cm², Na = 10¹⁷, Nd = 10¹⁵ cm⁻³), calcula Cj a −9 V. Da el resultado en pF.`,
        respuesta: 0.292,
        tolerancia: 0.03,
        unidades: 'pF',
        pasos: [
          R`V0 − V = 0.695 + 9 = 9.695 V.`,
          R`\(W = \left[\frac{2(1.044\times10^{-12})(9.695)}{1.6\times10^{-19}}(1.01\times10^{-15})\right]^{1/2} = 3.57\times10^{-4}\) cm.`,
          R`\(C_j = \varepsilon A/W = (1.044\times10^{-16})/(3.57\times10^{-4}) = 2.92\times10^{-13}\) F = <b>0.292 pF</b>. Atajo: Cj(−9)/Cj(−4) = √(4.695/9.695) = 0.696.`
        ]
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`La ruptura Zener ocurre típicamente en uniones con ambos lados muy dopados y a voltajes inversos de unos pocos volts.`, respuesta: true,
          explicacion: R`Verdadero: el dopaje alto hace W muy angosta y permite el tunelamiento a voltajes bajos.` },
        { tipo: 'vf', texto: R`La ruptura por avalancha requiere una región de agotamiento muy angosta para que los portadores puedan tunelar.`, respuesta: false,
          explicacion: R`Falso: eso describe al Zener. La avalancha ocurre en W anchas, donde los portadores ganan energía para ionizar por impacto.` },
        { tipo: 'vf', texto: R`El voltaje de ruptura por avalancha aumenta cuando se aumenta el dopaje del lado menos dopado de la unión.`, respuesta: false,
          explicacion: R`Falso: disminuye, porque con más dopaje el campo máximo es mayor para el mismo voltaje.` },
        { tipo: 'vf', texto: R`A igual dopaje, una unión hecha con un semiconductor de mayor Eg tiene mayor voltaje de ruptura.`, respuesta: true,
          explicacion: R`Verdadero: hace falta más energía para una colisión ionizante.` },
        { tipo: 'vf', texto: R`Cuando una unión p-n entra en ruptura inversa, el diodo siempre queda destruido.`, respuesta: false,
          explicacion: R`Falso: la ruptura es reversible si el circuito limita la corriente; así trabajan los diodos de referencia.` },
        { tipo: 'vf', texto: R`El voltaje de ruptura Zener tiene coeficiente de temperatura positivo.`, respuesta: false,
          explicacion: R`Falso: el Zener tiene coeficiente negativo (Eg baja con T y se tunela más fácil); el positivo es el de la avalancha.` },
        { tipo: 'vf', texto: R`Al cambiar un diodo de directa a inversa, la corriente cae a −I0 de manera instantánea.`, respuesta: false,
          explicacion: R`Falso: primero hay que sacar la carga de minoritarios almacenada; durante tsd la corriente inversa es grande (−Ir).` },
        { tipo: 'vf', texto: R`Agregar oro al silicio reduce el tiempo de recuperación inversa de un diodo.`, respuesta: true,
          explicacion: R`Verdadero: el oro crea centros de recombinación, baja τ y con ello la carga almacenada.` },
        { tipo: 'vf', texto: R`La capacitancia de unión aumenta al aumentar el voltaje inverso.`, respuesta: false,
          explicacion: R`Falso: W crece con el voltaje inverso y Cj = εA/W disminuye.` },
        { tipo: 'vf', texto: R`En polarización directa la capacitancia dominante es la de difusión, asociada a la carga de minoritarios almacenada.`, respuesta: true,
          explicacion: R`Verdadero: esa carga crece exponencialmente con V; la de unión domina en inversa.` },
        { tipo: 'vf', texto: R`Un contacto entre un metal y Si tipo n con Φm &gt; Φs es óhmico.`, respuesta: false,
          explicacion: R`Falso: con Φm &gt; Φs en tipo n se forma una barrera Schottky rectificante; el óhmico ideal es con Φm &lt; Φs.` },
        { tipo: 'vf', texto: R`El diodo Schottky conmuta más rápido que un diodo p-n porque su corriente la llevan portadores minoritarios.`, respuesta: false,
          explicacion: R`Falso: la llevan mayoritarios; por eso no hay carga de minoritarios almacenada que sacar.` },
        { tipo: 'vf', texto: R`En una heterounión GaAs/AlGaAs toda la diferencia de bandas prohibidas aparece como un escalón en la banda de conducción.`, respuesta: false,
          explicacion: R`Falso: se reparte entre ΔEc y ΔEv; en GaAs/AlGaAs, cerca de 2/3 en conducción y 1/3 en valencia.` },
        { tipo: 'opcion', texto: R`¿Cuál es la principal razón por la que un diodo Schottky es más rápido que uno p-n?`,
          opciones: [R`No almacena carga de minoritarios porque conduce con mayoritarios`, R`Su capacitancia de difusión es muy grande`, R`Tiene un voltaje de ruptura mayor`, R`Su barrera ΦB cambia con el voltaje`],
          correcta: 0, explicacion: R`Sin minoritarios almacenados no hay tiempo de almacenamiento que esperar.` },
        { tipo: 'opcion', texto: R`En una unión gradual lineal, la capacitancia de unión depende del voltaje como…`,
          opciones: [R`(V0 − V)^(−1/3)`, R`(V0 − V)^(−1/2)`, R`(V0 − V)^(−1)`, R`No depende del voltaje`],
          correcta: 0, explicacion: R`Abrupta: exponente −1/2; gradual lineal: −1/3; hiperabrupta: variación aún mayor.` },
        { tipo: 'opcion', texto: R`¿Cómo se obtiene en la práctica un contacto óhmico sobre Si tipo n?`,
          opciones: [R`Dopando fuertemente (n⁺) la superficie bajo el metal para que la barrera se tunele`, R`Usando un metal con Φm mucho mayor que Φs`, R`Dejando una capa gruesa de óxido entre metal y Si`, R`Dopando la superficie con aceptores`],
          correcta: 0, explicacion: R`Con n⁺ la región de agotamiento es tan delgada que los electrones la atraviesan por tunelamiento (por ejemplo Au con Sb aleado).` },
        { tipo: 'numerica', texto: R`Un diodo p⁺n con τp = 1 µs pasa de If = 10 mA a Ir = 5 mA. ¿Cuánto vale el tiempo de almacenamiento en µs?`, respuesta: 1.10, tolerancia: 0.03, unidades: 'µs',
          explicacion: R`tsd = τp·ln(1 + If/Ir) = 1 µs × ln3 = 1.10 µs.` },
        { tipo: 'numerica', texto: R`Ejemplo 5-6: con W = 2.49 µm, A = 10⁻⁴ cm² y ε = 1.044×10⁻¹² F/cm, ¿cuánto vale Cj en pF?`, respuesta: 0.42, tolerancia: 0.03, unidades: 'pF',
          explicacion: R`Cj = εA/W = (1.044×10⁻¹⁶)/(2.49×10⁻⁴) = 4.2×10⁻¹³ F = 0.42 pF.` },
        { tipo: 'numerica', texto: R`Con M = 1/[1 − (V/Vbr)ⁿ], n = 4 y V = 0.9·Vbr, ¿cuánto vale el factor de multiplicación M?`, respuesta: 2.91, tolerancia: 0.03, unidades: '',
          explicacion: R`0.9⁴ = 0.656; M = 1/(1 − 0.656) = 2.91.` }
      ]
    }
  });
})();
