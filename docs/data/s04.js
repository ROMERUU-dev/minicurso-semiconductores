(function () {
  const R = String.raw;

  const figBandas = R`<figure><svg viewBox="0 0 480 234" role="img" aria-label="Las cuatro configuraciones de bandas">
<g font-family="sans-serif" font-size="12" fill="#222">
<rect x="20" y="25" width="80" height="45" fill="#fff" stroke="#333"/>
<rect x="20" y="150" width="80" height="45" fill="#7aa7e0" stroke="#333"/>
<line x1="32" y1="72" x2="32" y2="148" stroke="#c0392b" stroke-width="1.5"/>
<text x="68" y="114" text-anchor="middle">Eg grande</text>
<rect x="140" y="40" width="80" height="50" fill="#fff" stroke="#333"/>
<rect x="140" y="125" width="80" height="50" fill="#7aa7e0" stroke="#333"/>
<circle cx="160" cy="84" r="3.5" fill="#222"/><circle cx="184" cy="84" r="3.5" fill="#222"/><circle cx="206" cy="84" r="3.5" fill="#222"/>
<circle cx="166" cy="131" r="3.5" fill="#fff" stroke="#222"/><circle cx="196" cy="131" r="3.5" fill="#fff" stroke="#222"/>
<line x1="148" y1="92" x2="148" y2="123" stroke="#c0392b" stroke-width="1.5"/>
<text x="188" y="112" text-anchor="middle">Eg ≈ 1 eV</text>
<rect x="260" y="110" width="80" height="65" fill="#7aa7e0"/>
<rect x="260" y="40" width="80" height="135" fill="none" stroke="#333"/>
<line x1="260" y1="110" x2="340" y2="110" stroke="#333" stroke-dasharray="4 3"/>
<text x="344" y="114">EF</text>
<rect x="380" y="40" width="80" height="80" fill="#fff" stroke="#333"/>
<rect x="380" y="95" width="80" height="80" fill="#7aa7e0" fill-opacity="0.85" stroke="#333"/>
<rect x="380" y="40" width="80" height="80" fill="none" stroke="#333" stroke-dasharray="5 3"/>
<text x="420" y="112" text-anchor="middle">traslape</text>
<text x="60" y="214" text-anchor="middle" font-weight="bold">Aislante</text>
<text x="180" y="214" text-anchor="middle" font-weight="bold">Semiconductor</text>
<text x="300" y="214" text-anchor="middle" font-weight="bold">Metal (a)</text>
<text x="300" y="229" text-anchor="middle">banda a medio llenar</text>
<text x="420" y="214" text-anchor="middle" font-weight="bold">Metal (b)</text>
<text x="420" y="229" text-anchor="middle">bandas traslapadas</text>
</g></svg>
<figcaption>Las cuatro configuraciones. Azul = estados ocupados, blanco = vacíos. En el semiconductor, a 300 K, unos pocos electrones (●) pasan a conducción y dejan huecos (○) en valencia.</figcaption></figure>`;

  const figEk = R`<figure><svg viewBox="0 0 480 262" role="img" aria-label="Diagrama E contra k de banda directa e indirecta">
<defs><marker id="s04flecha" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#c0392b"/></marker></defs>
<g font-family="sans-serif" font-size="12" fill="#222">
<line x1="40" y1="235" x2="200" y2="235" stroke="#999"/><text x="203" y="239">k</text>
<line x1="120" y1="20" x2="120" y2="235" stroke="#bbb" stroke-dasharray="3 3"/>
<path d="M50.0,31.5 L55.0,41.6 L60.0,51.0 L65.0,59.6 L70.0,67.5 L75.0,74.6 L80.0,81.0 L85.0,86.6 L90.0,91.5 L95.0,95.6 L100.0,99.0 L105.0,101.6 L110.0,103.5 L115.0,104.6 L120.0,105.0 L125.0,104.6 L130.0,103.5 L135.0,101.6 L140.0,99.0 L145.0,95.6 L150.0,91.5 L155.0,86.6 L160.0,81.0 L165.0,74.6 L170.0,67.5 L175.0,59.6 L180.0,51.0 L185.0,41.6 L190.0,31.5" fill="none" stroke="#1f4e9c" stroke-width="2.2"/>
<path d="M50.0,223.8 L55.0,215.7 L60.0,208.2 L65.0,201.3 L70.0,195.0 L75.0,189.3 L80.0,184.2 L85.0,179.7 L90.0,175.8 L95.0,172.5 L100.0,169.8 L105.0,167.7 L110.0,166.2 L115.0,165.3 L120.0,165.0 L125.0,165.3 L130.0,166.2 L135.0,167.7 L140.0,169.8 L145.0,172.5 L150.0,175.8 L155.0,179.7 L160.0,184.2 L165.0,189.3 L170.0,195.0 L175.0,201.3 L180.0,208.2 L185.0,215.7 L190.0,223.8" fill="none" stroke="#1f4e9c" stroke-width="2.2"/>
<line x1="120" y1="108" x2="120" y2="160" stroke="#c0392b" stroke-width="2" marker-end="url(#s04flecha)"/>
<text x="126" y="138">fotón hν ≈ Eg</text>
<text x="108" y="122" text-anchor="end">Ec</text><text x="108" y="160" text-anchor="end">Ev</text>
<text x="120" y="256" text-anchor="middle" font-weight="bold">Directa (GaAs)</text>
<line x1="280" y1="235" x2="440" y2="235" stroke="#999"/><text x="443" y="239">k</text>
<line x1="360" y1="20" x2="360" y2="235" stroke="#bbb" stroke-dasharray="3 3"/>
<path d="M290,20 C305,55 335,85 360,85 C372,85 374,75 383,75 C395,75 400,117 415,117 C432,117 452,60 465,20" fill="none" stroke="#1f4e9c" stroke-width="2.2"/>
<path d="M290.0,223.8 L295.0,215.7 L300.0,208.2 L305.0,201.3 L310.0,195.0 L315.0,189.3 L320.0,184.2 L325.0,179.7 L330.0,175.8 L335.0,172.5 L340.0,169.8 L345.0,167.7 L350.0,166.2 L355.0,165.3 L360.0,165.0 L365.0,165.3 L370.0,166.2 L375.0,167.7 L380.0,169.8 L385.0,172.5 L390.0,175.8 L395.0,179.7 L400.0,184.2 L405.0,189.3 L410.0,195.0 L415.0,201.3 L420.0,208.2 L425.0,215.7 L430.0,223.8" fill="none" stroke="#1f4e9c" stroke-width="2.2"/>
<line x1="415" y1="121" x2="364" y2="160" stroke="#c0392b" stroke-width="2" marker-end="url(#s04flecha)"/>
<text x="382" y="140" text-anchor="end">+ fonón</text>
<text x="424" y="136">mínimo</text><text x="424" y="151">en k ≠ 0</text>
<text x="360" y="256" text-anchor="middle" font-weight="bold">Indirecta (Si, Ge)</text>
</g></svg>
<figcaption>En la banda directa el electrón baja en vertical (mismo k) y emite un fotón. En la indirecta tiene que cambiar de k, y eso sólo lo aporta un fonón o un defecto.</figcaption></figure>`;

  registrarSeccion({
    id: 's04',
    num: 4,
    titulo: 'Enlaces y bandas de energía',
    unidad: 'Unidad 3 · Bandas y portadores',
    libro: 'Streetman & Banerjee, 7ª ed., §3.1–3.2.2',
    minutos: 40,
    objetivos: [
      'Distinguir los enlaces iónico, covalente, metálico y Van der Waals, con ejemplos.',
      'Explicar cómo se forman las bandas a partir de los niveles atómicos (traslape + Pauli).',
      'Dibujar las 4 configuraciones de bandas y clasificar aislante, semiconductor y metal.',
      'Leer un diagrama E–k: banda directa contra indirecta y masa efectiva.',
      'Explicar qué es un hueco y por qué se trata como partícula positiva.'
    ],
    lectura: R`
<h3>1. Por qué se mantienen unidos los átomos</h3>
<p>Los átomos de un sólido se quedan juntos porque, al acercarse, su energía total baja. La forma en que la bajan depende de lo que hacen sus <b>electrones de valencia</b>, los de la capa externa incompleta. El Si (1s² 2s² 2p⁶ 3s² 3p²) tiene cuatro: los 3s² 3p².</p>
<table>
<tr><th>Enlace</th><th>Qué hacen los electrones</th><th>Ejemplo</th><th>¿Conduce?</th></tr>
<tr><td>Iónico</td><td>Un átomo <b>cede</b> electrones y otro los <b>gana</b>; los iones + y − se atraen por Coulomb. Gran diferencia de electronegatividad.</td><td>NaCl</td><td>No: los electrones quedan amarrados a los iones.</td></tr>
<tr><td>Covalente</td><td>Átomos vecinos <b>comparten</b> pares de electrones.</td><td>Si, Ge, C (diamante)</td><td>A 0 K no: los electrones están en los enlaces.</td></tr>
<tr><td>Metálico</td><td>Los electrones de valencia se desprenden y forman un <b>mar</b> que comparten todos los iones.</td><td>Na, Cu, Al</td><td>Sí, muy bien.</td></tr>
<tr><td>Van der Waals (secundario)</td><td>Atracción débil entre dipolos, sin compartir ni ceder electrones. El puente de hidrógeno es un caso más fuerte.</td><td>gases nobles sólidos, hielo</td><td>No.</td></tr>
</table>
<p><mark>El Si se mantiene unido por enlaces covalentes: cada átomo comparte un par de electrones con cada uno de sus cuatro vecinos más cercanos, colocados en un tetraedro.</mark> En los compuestos III–V, como el GaAs, el enlace es covalente con algo de carácter iónico, porque el As atrae un poco más a los electrones que el Ga.</p>

<h3>2. Orbital de enlace y orbital de antienlace</h3>
<p>Cuando dos átomos se acercan, las funciones de onda de sus electrones se combinan de dos maneras. Si se <b>suman</b> (combinación simétrica), la densidad electrónica se acumula entre los dos núcleos, los "pega" y la energía baja: es el <b>orbital de enlace</b>. Si se <b>restan</b> (combinación antisimétrica), aparece un nodo entre los núcleos, no hay carga que los una y la energía sube: es el <b>orbital de antienlace</b>.</p>
<p><mark>La diferencia entre orbital de enlace y de antienlace es la simetría de la función de onda (suma simétrica contra resta antisimétrica) y, por eso, su energía: el de enlace queda más abajo.</mark> Cada uno admite dos electrones con espín opuesto, por el principio de Pauli.</p>
<div class="trampa"><b>Trampa de examen.</b> En el examen 1 se contestó que la diferencia era el espín. Es falso: el espín no distingue a los orbitales, los dos aceptan un par con espines opuestos. Si el profe escribe "en el orbital de antienlace los espines son paralelos", la respuesta es <b>Falso</b>.</div>
<p>En el cristal, los estados de enlace forman la <b>banda de valencia</b> y los de antienlace la <b>banda de conducción</b>.</p>

<h3>3. De niveles a bandas</h3>
<p>Un átomo aislado tiene niveles de energía discretos. Si juntamos N átomos (unos 5×10²² por cm³), las funciones de onda de los electrones externos se traslapan y el conjunto se vuelve un solo sistema. El principio de exclusión de Pauli dice que en un sistema interactuante dos electrones no pueden tener el mismo estado cuántico. <mark>Cada nivel atómico se desdobla en una banda porque, al traslaparse las funciones de onda, el principio de exclusión de Pauli impide que N electrones ocupen el mismo estado.</mark> Con N átomos, cada nivel atómico se abre en N niveles (no en dos), y quedan tan juntos que se comportan como un continuo: eso es una banda.</p>
<p>En el Si, los niveles 3s (2N estados, 2N electrones) y 3p (6N estados, 2N electrones) se mezclan al acercarse los átomos. A la distancia de equilibrio se separan en dos bandas de 4N estados cada una. <mark>En el Si la banda de valencia tiene 4N estados y a 0 K está completamente llena con los 4N electrones de valencia; la de conducción tiene otros 4N estados y está vacía.</mark> Entre ellas queda la <b>banda prohibida</b>, de ancho Eg, donde un cristal perfecto no tiene estados; los niveles que aparecen dentro de la brecha en un cristal real se deben a impurezas o defectos. Los niveles internos (1s, 2s, 2p) casi no se traslapan y siguen siendo angostos.</p>
<div class="clave"><b>Idea clave.</b> En el diagrama de energía contra distancia interatómica, si los átomos se acercan más que la distancia de equilibrio el traslape crece y las bandas de enlace y antienlace se separan más: Eg <b>aumenta</b>. Al calentar, la red se dilata y Eg baja un poco: en Si pasa de unos 1.16 eV a 0 K a 1.11 eV a 300 K.</div>
<p>El <b>modelo de Kronig–Penney</b> reproduce esto en una dimensión: aproxima el potencial periódico de la red con una fila de pozos y barreras rectangulares. Al resolver la ecuación de Schrödinger salen bandas permitidas separadas por bandas prohibidas.</p>

<h3>4. Metales, semiconductores y aislantes</h3>
<p><mark>Un semiconductor es un material con conductividad intermedia entre la de los metales y la de los aislantes, que se puede cambiar en varios órdenes de magnitud con la temperatura, con la luz (excitación óptica) y con el contenido de impurezas (el dopaje).</mark> La implantación iónica es solo una de las técnicas para meter esas impurezas; lo que cambia la conductividad es cuántas hay (Streetman §1.1). Por su composición los hay elementales (Si, Ge), compuestos del grupo IV (SiC, SiGe), binarios III–V (GaAs, GaN, InP), binarios II–VI (CdS, CdSe) y aleaciones ternarias (AlGaAs, GaAsP) y cuaternarias (InGaAsP).</p>
<p>Una banda <b>completamente llena</b> no conduce: para que un electrón gane energía y momento con el campo necesita un estado vacío cercano, y en una banda llena no lo hay. Por cada electrón que se mueve en un sentido hay otro que se mueve en el contrario. Para conducir hace falta una banda <b>parcialmente</b> llena.</p>
<ul>
<li><b>Aislante:</b> valencia llena, conducción vacía y Eg grande (diamante, unos 5 eV). A temperatura ambiente casi ningún electrón logra cruzar.</li>
<li><b>Semiconductor:</b> el mismo esquema, pero con Eg chica (Si 1.11 eV, Ge 0.67 eV, GaAs 1.43 eV). A 300 K la energía térmica <b>promueve</b> algunos electrones a conducción; cada uno deja un hueco en valencia.</li>
<li><b>Metal (a):</b> la última banda ocupada está a medio llenar (Na: la banda 3s).</li>
<li><b>Metal (b):</b> la banda llena y la vacía se traslapan y no hay brecha.</li>
</ul>
<p><mark>A 0 K un semiconductor puro se comporta como aislante; lo que lo distingue de un aislante es que su Eg es lo bastante chica para que la temperatura excite algunos electrones a la banda de conducción.</mark></p>
` + figBandas + R`
<div class="trampa"><b>Trampa de examen.</b> "Un metal siempre tiene una banda prohibida entre la banda llena y la vacía": <b>Falso</b>. En un metal la banda está a medio llenar o las bandas se traslapan. Otra: "a cualquier temperatura el semiconductor conduce más que el aislante". A 0 K los dos tienen conductividad prácticamente cero.</div>

<h3>5. El diagrama E–k y el teorema de Bloch</h3>
<p>Dentro del cristal el electrón siente un potencial periódico, con el periodo de la red. Las soluciones de la ecuación de Schrödinger en ese potencial tienen una forma especial:</p>
<div class="formula">\[ \psi_k(x) = U(k,x)\, e^{ikx} \]<p>\(e^{ikx}\) es una onda plana y \(U(k,x)\) es una función con la misma periodicidad que la red. k es el vector de onda y ħk el momento del cristal.</p></div>
<p><mark>Teorema de Bloch: en un potencial periódico la función de onda del electrón es una onda plana modulada por una función con la periodicidad de la red.</mark> Una consecuencia: en un cristal perfecto el electrón avanza sin chocar con los átomos; lo que lo dispersa son las imperfecciones y las vibraciones de la red.</p>
<p>Cada banda se puede graficar como energía contra k: el <b>diagrama E–k</b>. Para un electrón libre es una parábola:</p>
<div class="formula">\[ E = \frac{\hbar^2 k^2}{2m_0} \]<p>ħ = h/2π y m₀ = 9.11×10⁻³¹ kg es la masa del electrón en el vacío.</p></div>
<p>Del diagrama E–k se lee: el ancho de la banda prohibida, si la banda es directa o indirecta, en qué k están los mínimos de conducción, la velocidad de los portadores (por la pendiente) y su masa efectiva (por la curvatura).</p>
<div class="formula">\[ v_g = \frac{1}{\hbar}\frac{dE}{dk} \]<p>v_g es la velocidad de grupo: la velocidad con que avanza el paquete de ondas que representa al electrón.</p></div>
<p><mark>La velocidad de grupo del electrón es proporcional a la pendiente dE/dk de su banda; en el mínimo de la banda de conducción la pendiente es cero y la velocidad también.</mark> No hay que confundirla con la masa efectiva, que sale de la segunda derivada.</p>

<h3>6. Banda directa y banda indirecta</h3>
<p>En el GaAs el mínimo de la banda de conducción y el máximo de la de valencia están en el mismo k (k = 0). Un electrón puede caer de uno al otro sin cambiar de momento y suelta su energía como un fotón de hν ≈ Eg. En el Si y el Ge el mínimo de conducción está en otro k. Para caer, el electrón tiene que cambiar de momento, y el fotón casi no lleva momento; ese cambio lo da un <b>fonón</b> (un cuanto de vibración de la red) o un nivel de defecto, y la energía se va sobre todo como calor.</p>
<p><mark>En un semiconductor de banda directa el mínimo de la banda de conducción y el máximo de la de valencia están en el mismo k; en uno indirecto están en k distintos y la transición necesita un fonón.</mark> Ojo con lo que distingue a los dos casos: en ambos el electrón pierde una energía ≈ Eg; la diferencia es si además tiene que <b>cambiar de momento</b> (ħk) o no.</p>
` + figEk + R`
<p>Por eso los LEDs y los láseres se fabrican con materiales directos: GaAs (1.43 eV), InP (1.35 eV), GaN (3.4 eV). El GaP (2.26 eV) es indirecto, pero con impurezas de nitrógeno emite verde.</p>
<table>
<tr><th>Material</th><th>Eg (eV)</th><th>Tipo</th><th>λ = 1.24/Eg</th></tr>
<tr><td>Ge</td><td>0.67</td><td>indirecta</td><td>1.85 µm (IR)</td></tr>
<tr><td>Si</td><td>1.11</td><td>indirecta</td><td>1.12 µm (IR)</td></tr>
<tr><td>GaAs</td><td>1.43</td><td>directa</td><td>0.867 µm (IR cercano)</td></tr>
<tr><td>GaP</td><td>2.26</td><td>indirecta</td><td>0.549 µm (verde)</td></tr>
<tr><td>GaN</td><td>3.4</td><td>directa</td><td>0.365 µm (UV cercano)</td></tr>
</table>
<div class="trampa"><b>Trampa de examen.</b> "En el Si la luz emitida aporta el momento que le falta al electrón": <b>Falso</b>, el fotón casi no tiene momento; lo aporta un fonón. Y "en el Si los electrones no pueden recombinarse" también es falso: sí se recombinan, sólo que casi siempre a través de defectos y soltando calor.</div>

<h3>7. Masa efectiva</h3>
<p>Dentro del cristal el electrón siente, además de la fuerza externa, las fuerzas del potencial periódico. En lugar de seguirlas una por una, las metemos en una <b>masa efectiva</b> m*, de modo que F = m*a con sólo la fuerza externa. Se saca de la curvatura de la banda:</p>
<div class="formula">\[ m^* = \frac{\hbar^2}{d^2E/dk^2} \]<p>Para una banda parabólica \(E = \hbar^2k^2/2m^*\), y \(\hbar^2/2m_0 = 3.81\) eV·Å².</p></div>
<p><mark>La masa efectiva sale de la curvatura de la banda: una banda muy curvada da una masa efectiva pequeña, es decir, un portador ligero y muy móvil.</mark> En el GaAs la banda de conducción es muy curvada y m*ₙ = 0.067 m₀; por eso tiene electrones muy rápidos. En el Si depende de la dirección (0.98 m₀ longitudinal y 0.19 m₀ transversal); para conducción se usa un promedio de 0.26 m₀. Esos promedios son útiles para calcular conductividad o densidad de estados, pero no son la definición: m* es la masa que, puesta en F = m*a, describe la respuesta del electrón a las fuerzas externas, y sale de la curvatura de la banda.</p>

<h3>8. Huecos</h3>
<p>Cuando un electrón pasa de valencia a conducción deja un estado vacío en una banda casi llena. Seguir a los ~2×10²³ electrones por cm³ restantes sería imposible; en cambio seguimos al único estado vacío. Cerca del máximo de la banda de valencia la curvatura es negativa, así que un electrón ahí tendría masa negativa; describir la ausencia como una partícula positiva arregla eso.</p>
<p><mark>Un hueco es un estado vacío en la banda de valencia casi llena; se trata como una partícula de carga +q y masa efectiva positiva.</mark> Con un campo eléctrico, el hueco se mueve en el sentido del campo, al revés que el electrón. En el diagrama de bandas la energía del hueco crece hacia abajo.</p>
<div class="clave"><b>Idea clave.</b> Los <b>portadores de carga</b> son los electrones de la banda de conducción y los huecos de la de valencia. Transportan <b>carga</b> (no "energía", como se contestó en el examen 1). Crear un par electrón-hueco, dándole a un electrón de valencia una energía ≥ Eg, se llama <b>promover</b> el electrón. En un semiconductor intrínseco los pares generados así (por calor o por luz) son la única fuente de portadores, por lo que n = p.</div>
`,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Definiciones que pregunta el profe',
        tarjetas: [
          { frente: 'Enlace covalente', reverso: R`Dos átomos vecinos comparten un par de electrones de valencia (espines opuestos). Ej.: Si, Ge, diamante; cada átomo con 4 vecinos en tetraedro.` },
          { frente: 'Enlace metálico', reverso: R`Los electrones de valencia se desprenden y forman un "mar" compartido por todos los iones; por eso los metales conducen tan bien.` },
          { frente: 'Orbital de enlace contra antienlace', reverso: R`Enlace: combinación simétrica de funciones de onda, carga entre los núcleos, energía menor. Antienlace: antisimétrica, nodo entre núcleos, energía mayor. No los distingue el espín.` },
          { frente: 'Teoría de bandas (respuesta corta)', reverso: R`Al acercar N átomos sus funciones de onda se traslapan; por Pauli, cada nivel se desdobla en N niveles muy juntos que forman una banda. En Si quedan una banda de valencia y una de conducción de 4N estados, separadas por Eg.` },
          { frente: 'Teorema de Bloch', reverso: R`En un potencial periódico, \(\psi_k(x) = U(k,x)e^{ikx}\): una onda plana modulada por una función con la periodicidad de la red.` },
          { frente: 'Modelo de Kronig–Penney', reverso: R`Modelo 1D que aproxima el potencial del cristal con pozos y barreras rectangulares periódicos; de él salen bandas permitidas y prohibidas.` },
          { frente: 'Fonón', reverso: R`Cuanto de energía de las vibraciones de la red. Aporta el momento en las transiciones indirectas y dispersa a los portadores.` },
          { frente: 'Masa efectiva', reverso: R`Masa con la que el portador obedece F = m*a dentro del cristal, ya incluyendo el efecto de la red: \(m^* = \hbar^2/(d^2E/dk^2)\).` },
          { frente: 'Hueco', reverso: R`Estado vacío en la banda de valencia casi llena, tratado como partícula de carga +q y masa efectiva positiva.` },
          { frente: 'Promover un electrón', reverso: R`Darle a un electrón de valencia energía ≥ Eg (térmica u óptica) para que pase a conducción; se crea un par electrón-hueco.` }
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja en la pizarra las 4 configuraciones de bandas',
        enunciado: R`Dibuja, sin ver la lectura, los diagramas de bandas de: un aislante, un semiconductor a 300 K y los dos casos de metal. Marca cuáles estados están llenos, dónde está Eg y, en el semiconductor, algunos electrones y huecos. Así lo pidió el profe en el examen 1.`,
        referencia: figBandas + R`<p>Tu dibujo debe tener: (1) aislante con valencia llena, conducción vacía y Eg grande; (2) semiconductor igual pero con Eg chica y unos cuantos electrones arriba y huecos abajo; (3) metal con una banda a medio llenar; (4) metal con dos bandas que se enciman, sin brecha.</p>`
      },
      {
        tipo: 'relacionar',
        titulo: 'Relaciona cada material con su banda prohibida',
        pares: [
          { a: 'Ge', b: '0.67 eV, indirecta' },
          { a: 'Si', b: '1.11 eV, indirecta' },
          { a: 'GaAs', b: '1.43 eV, directa' },
          { a: 'GaP', b: '2.26 eV, indirecta (verde con N)' },
          { a: 'GaN', b: '3.4 eV, directa' },
          { a: 'Diamante (C)', b: '≈ 5 eV, aislante' }
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: masa efectiva desde el diagrama E–k',
        enunciado: R`Cerca de su mínimo, la banda de conducción de un material se ajusta a \(E - E_c = \alpha k^2\) con \(\alpha = 56.9\) eV·Å². ¿Cuánto vale la masa efectiva en unidades de m₀? (Usa \(\hbar^2/2m_0 = 3.81\) eV·Å².)`,
        respuesta: 0.067,
        tolerancia: 0.03,
        unidades: '× m₀',
        pasos: [
          R`Para una banda parabólica \(E - E_c = \hbar^2k^2/2m^*\), así que \(\alpha = \hbar^2/2m^*\).`,
          R`Divide: \(\dfrac{m^*}{m_0} = \dfrac{\hbar^2/2m_0}{\hbar^2/2m^*} = \dfrac{3.81}{56.9}\).`,
          R`\(m^* = 0.067\,m_0\). Es la masa del electrón en GaAs: banda muy curvada, masa chica.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: ¿qué luz emite el GaAs?',
        enunciado: R`El GaAs tiene Eg = 1.43 eV y es de banda directa. ¿Qué longitud de onda tienen los fotones que emite al recombinar? Da la respuesta en µm.`,
        respuesta: 0.867,
        tolerancia: 0.02,
        unidades: 'µm',
        pasos: [
          R`El fotón emitido tiene hν ≈ Eg.`,
          R`\(\lambda(\mu m) = 1.24 / E(\text{eV}) = 1.24/1.43 = 0.867\) µm.`,
          R`Es infrarrojo cercano (el visible va de 0.4 a 0.7 µm); por eso los LEDs de GaAs puro son IR.`
        ]
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`En un orbital de enlace los dos electrones tienen espines opuestos y en uno de antienlace tienen espines paralelos; esa es la diferencia entre ambos.`, respuesta: false,
          explicacion: R`Falso: los dos orbitales admiten un par con espines opuestos. Los distingue la simetría de la función de onda (simétrica o antisimétrica) y su energía.` },
        { tipo: 'vf', texto: R`El orbital de enlace tiene menor energía que el de antienlace porque la combinación simétrica acumula carga entre los dos núcleos.`, respuesta: true,
          explicacion: R`Verdadero: la carga entre los núcleos los une y baja la energía; el antienlace tiene un nodo ahí.` },
        { tipo: 'vf', texto: R`En el Si, a la distancia de equilibrio, la banda de valencia tiene 4N estados y a 0 K está completamente llena.`, respuesta: true,
          explicacion: R`Verdadero: 3s y 3p se reparten en dos bandas de 4N estados; los 4N electrones de valencia llenan la inferior.` },
        { tipo: 'vf', texto: R`Una banda completamente llena aporta mucha corriente porque contiene muchos electrones.`, respuesta: false,
          explicacion: R`Falso: en una banda llena no hay estados vacíos a los cuales moverse; la corriente neta es cero.` },
        { tipo: 'vf', texto: R`A 0 K, un semiconductor intrínseco se comporta como un aislante.`, respuesta: true,
          explicacion: R`Verdadero: valencia llena y conducción vacía; sin energía térmica nadie cruza Eg.` },
        { tipo: 'vf', texto: R`En un metal siempre existe una pequeña banda prohibida entre la última banda ocupada y la primera vacía.`, respuesta: false,
          explicacion: R`Falso: en un metal la banda está a medio llenar o las bandas se traslapan; no hay brecha.` },
        { tipo: 'vf', texto: R`Según el diagrama de energía contra distancia interatómica, si se reduce la distancia entre los átomos de Si su banda prohibida disminuye.`, respuesta: false,
          explicacion: R`Falso: al acercar los átomos el traslape crece y las bandas se separan más; Eg aumenta.` },
        { tipo: 'vf', texto: R`En el GaAs el mínimo de la banda de conducción está en el mismo k que el máximo de la banda de valencia.`, respuesta: true,
          explicacion: R`Verdadero: es de banda directa (los dos extremos en k = 0).` },
        { tipo: 'vf', texto: R`En el Si la transición banda a banda emite luz eficientemente porque el fotón aporta el momento que le falta al electrón.`, respuesta: false,
          explicacion: R`Falso: el fotón casi no tiene momento; el cambio de k lo aporta un fonón, y la energía se va sobre todo como calor.` },
        { tipo: 'vf', texto: R`Entre más curvada es una banda en el diagrama E–k, mayor es la masa efectiva del portador.`, respuesta: false,
          explicacion: R`Falso: \(m^* = \hbar^2/(d^2E/dk^2)\); más curvatura, masa más chica.` },
        { tipo: 'vf', texto: R`Cerca del máximo de la banda de valencia la curvatura de E(k) es negativa, y por eso conviene describir el estado vacío como un hueco de masa positiva.`, respuesta: true,
          explicacion: R`Verdadero: un electrón ahí tendría masa efectiva negativa; el hueco, con +q y m* positiva, evita ese problema.` },
        { tipo: 'vf', texto: R`En un campo eléctrico los huecos se mueven en el mismo sentido que el campo.`, respuesta: true,
          explicacion: R`Verdadero: tienen carga +q; los electrones van en sentido contrario.` },
        { tipo: 'vf', texto: R`En un diagrama de bandas, la energía de un hueco aumenta hacia arriba, igual que la de un electrón.`, respuesta: false,
          explicacion: R`Falso: para los huecos la energía crece hacia abajo; por eso "flotan" hacia el borde Ev.` },
        { tipo: 'vf', texto: R`El teorema de Bloch establece que en un cristal perfecto la función de onda es una onda plana modulada por una función con el periodo de la red.`, respuesta: true,
          explicacion: R`Verdadero: \(\psi_k(x) = U(k,x)e^{ikx}\) con U periódica.` },
        { tipo: 'opcion', texto: R`Según la teoría de bandas, ¿qué distingue a un semiconductor de un aislante?`,
          opciones: [R`El ancho de la banda prohibida: en el semiconductor es lo bastante chico para que la temperatura promueva electrones.`, R`En el semiconductor la banda de valencia está a medio llenar.`, R`En el semiconductor las bandas de valencia y conducción se traslapan.`, R`El semiconductor no tiene electrones de valencia.`],
          correcta: 0, explicacion: R`Los dos tienen valencia llena y conducción vacía a 0 K; la diferencia es el tamaño de Eg.` },
        { tipo: 'opcion', texto: R`¿Cuál de estos materiales es de banda directa?`,
          opciones: ['GaAs', 'Si', 'Ge', 'GaP'], correcta: 0,
          explicacion: R`GaAs es directo; Si, Ge y GaP son indirectos (el GaP emite verde gracias al N).` },
        { tipo: 'numerica', texto: R`¿Qué longitud de onda (en µm) tiene un haz de luz cuyos fotones llevan 1.1 eV?`,
          respuesta: 1.127, tolerancia: 0.02, unidades: 'µm',
          explicacion: R`\(\lambda = 1.24/1.1 = 1.127\) µm, infrarrojo; es el corte del Si.` },
        { tipo: 'numerica', texto: R`Una banda de conducción se ajusta a \(E - E_c = \alpha k^2\) con \(\alpha = 14.65\) eV·Å². ¿Cuánto vale \(m^*/m_0\)? (\(\hbar^2/2m_0 = 3.81\) eV·Å²)`,
          respuesta: 0.26, tolerancia: 0.03, unidades: '× m₀',
          explicacion: R`\(m^*/m_0 = 3.81/14.65 = 0.26\), la masa de conductividad de los electrones en Si.` }
      ]
    }
  });
})();
