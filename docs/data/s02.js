(function () {
  const R = String.raw;
  registrarSeccion({
    id: 's02',
    num: 2,
    titulo: 'Crecimiento de cristales y aleaciones',
    unidad: 'Unidad 1 · Cristales y crecimiento',
    libro: 'Streetman & Banerjee, 7ª ed., §1.3–1.4',
    minutos: 40,
    objetivos: [
      'Describir el camino de la arena al silicio grado electrónico y luego al lingote monocristalino.',
      'Usar el coeficiente de segregación kd para calcular cuánto dopante agregar al fundido.',
      'Distinguir homoepitaxia y heteroepitaxia, y los métodos VPE, LPE y MBE.',
      'Aplicar la ley de Vegard y el acople de red para elegir sustrato y composición.',
      'Convertir entre color, longitud de onda y banda prohibida con λ(µm) = 1.24/E(eV).'
    ],
    lectura: R`
<h3>1. De la arena al silicio grado electrónico</h3>
<p>La materia prima del silicio es el <b>SiO₂</b> en forma de cuarcita, una arena o roca de cuarzo bastante pura. El proceso tiene tres pasos y conviene no mezclarlos.</p>
<ol>
<li><b>Silicio grado metalúrgico (MGS).</b> En un horno de arco eléctrico, a unos 1800 °C, el SiO₂ se reduce con carbono: SiO₂ + 2C → Si + 2CO. Sale Si de 98–99 % de pureza, que sirve para aleaciones pero no para dispositivos.</li>
<li><b>Triclorosilano y destilación.</b> El MGS se hace reaccionar con HCl: Si + 3HCl → SiHCl₃ + H₂. El SiHCl₃ es líquido a temperatura ambiente; las impurezas forman otros cloruros con puntos de ebullición distintos y se separan por <b>destilación fraccionada</b>.</li>
<li><b>Reducción con hidrógeno.</b> El SiHCl₃ ya purificado se reduce con H₂ y el Si se deposita sobre varillas calientes. Resulta el <b>silicio grado electrónico (EGS)</b>, con impurezas en partes por billón.</li>
</ol>
<p><mark>El silicio grado electrónico sale policristalino: todavía hay que convertirlo en monocristal con el método Czochralski.</mark></p>
<div class="trampa"><b>Trampa de examen.</b> La destilación y la reducción con H₂ son dos pasos distintos: primero se destila para separar impurezas y después se reduce con hidrógeno para recuperar el Si. Y el producto de ese proceso todavía no es un cristal.</div>

<h3>2. El método Czochralski</h3>
<p>Es el método con el que se hace casi todo el silicio de los circuitos integrados. <mark>Se funde el EGS en un crisol de cuarzo, se toca la superficie con una semilla monocristalina y se jala lentamente hacia arriba mientras gira; el Si solidifica copiando la orientación de la semilla.</mark> El crisol gira en sentido contrario para mezclar el fundido y uniformar la temperatura. La velocidad de jalado y la temperatura controlan el diámetro del lingote. El dopante (B, P, As…) se agrega directamente al fundido. Todo se hace en atmósfera inerte, cerca del punto de fusión del Si (≈ 1414 °C).</p>
<p>En sentido estricto, el método Czochralski es solo el <b>crecimiento del lingote</b> a partir del fundido; los pasos de la sección anterior (MGS → SiHCl₃ → EGS) son la preparación de la materia prima. En el examen suelen pedirse juntos, pero conviene saber dónde empieza cada uno.</p>
<figure><svg viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif">
<defs><marker id="s02cz" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#334155"/></marker></defs>
<path d="M90 140 L90 230 L270 230 L270 140" fill="none" stroke="#64748b" stroke-width="5"/>
<rect x="93" y="170" width="174" height="57" fill="#fdba74"/>
<text x="180" y="210" text-anchor="middle" font-size="13">Si fundido + dopante</text>
<text x="300" y="215" font-size="12" fill="#64748b">crisol de</text><text x="300" y="229" font-size="12" fill="#64748b">cuarzo</text>
<path d="M150 170 C146 130 148 100 152 75 L208 75 C212 100 214 130 210 170 Z" fill="#bfdbfe" stroke="#2563eb"/>
<text x="180" y="125" text-anchor="middle" font-size="12">lingote</text>
<rect x="174" y="45" width="12" height="30" fill="#93c5fd" stroke="#2563eb"/>
<text x="192" y="62" font-size="12">semilla</text>
<line x1="180" y1="45" x2="180" y2="12" stroke="#334155" stroke-width="2" marker-end="url(#s02cz)"/>
<text x="188" y="22" font-size="12">se jala lento</text>
<path d="M150 36 A30 8 0 0 0 210 36" fill="none" stroke="#334155" stroke-width="1.5" marker-end="url(#s02cz)"/>
<text x="95" y="34" font-size="12">y gira</text>
<text x="6" y="152" font-size="12" fill="#dc2626">calefactor</text>
<path d="M66 160 l10 6 l-10 6 l10 6 l-10 6 l10 6 l-10 6" fill="none" stroke="#dc2626" stroke-width="2"/>
<text x="180" y="252" text-anchor="middle" font-size="12" fill="#555">interfaz sólido–líquido: el Si copia la orientación de la semilla</text>
</svg><figcaption>Esquema del jalado Czochralski: la semilla define la orientación; el lingote crece en la interfaz con el fundido.</figcaption></figure>
<p>Variantes del Czochralski (siguen jalando una semilla desde un crisol):</p>
<ul>
<li><b>Czochralski encapsulado en líquido (LEC):</b> para GaAs e InP. Una capa de B₂O₃ fundido flota sobre el líquido y evita que se escape el elemento volátil (As o P). Además la cámara se llena de gas inerte a presión. Aquí entra el <b>principio de Pascal</b>: un cambio de presión aplicado a un fluido encerrado se transmite sin disminuir a todos sus puntos y a las paredes del recipiente (y en un fluido en reposo la presión actúa perpendicular a cada superficie). Así, la presión del gas pasa a través del B₂O₃ líquido a toda la superficie del fundido y frena la salida del As. (Las ventanas redondeadas de los aviones no tienen que ver con Pascal: se deben a que en las esquinas agudas se concentran los esfuerzos y nacen grietas por fatiga.)</li>
<li><b>Czochralski con campo magnético (MCz):</b> como el Si fundido conduce, un campo magnético frena las corrientes de convección del fundido; así se controla mejor cuánto oxígeno del crisol entra al cristal y el dopaje sale más uniforme.</li>
</ul>
<p>Otros métodos, que <b>no</b> son variantes del Czochralski:</p>
<ul>
<li><b>Zona flotante:</b> se funde solo una zona angosta de una barra que se recorre de un extremo al otro. <mark>En la zona flotante no hay crisol, así que el Si no se contamina con oxígeno y sale más puro que el Czochralski.</mark> Además, como casi todas las impurezas prefieren quedarse en el líquido, la zona las arrastra hacia un extremo.</li>
<li><b>Bridgman:</b> el material se funde en un bote y se solidifica de un extremo al otro moviéndolo a través de un gradiente de temperatura. Se usa para compuestos como el GaAs.</li>
</ul>
<p>Después, el lingote se rectifica a su diámetro, se le marca un plano o muesca que indica su orientación (determinada con rayos X), se corta en <b>obleas</b>, y las obleas se pulen hasta quedar como espejo.</p>

<h3>3. Dopar desde el fundido: el coeficiente kd</h3>
<p>Al solidificarse, el cristal no se lleva la misma concentración de impureza que tiene el líquido. Esa preferencia la mide el <b>coeficiente de distribución (o segregación)</b>:</p>
<div class="formula">\[ k_d = \frac{C_S}{C_L} \]<p>C_S es la concentración de impureza en el sólido y C_L en el líquido, en la interfaz. Para As en Si, kd = 0.3; para B, kd ≈ 0.8.</p></div>
<p><mark>Si kd < 1, la impureza prefiere quedarse en el líquido: el fundido se va enriqueciendo y el final del lingote sale más dopado que la parte que creció primero, junto a la semilla.</mark></p>
<div class="clave"><b>Idea clave.</b> Para que el sólido tenga C_S hay que preparar el fundido con C_L = C_S/kd. Con kd = 0.3 el líquido necesita más impureza que el sólido, no menos: se <b>divide</b> entre kd.</div>
<div class="ejemplo"><b>Ejemplo 1-4 del libro.</b> ¿Cuántos gramos de As (kd = 0.3, 74.9 g/mol) se agregan a 1 kg de Si para un dopaje de 10¹⁵ cm⁻³? C_L = 10¹⁵/0.3 = 3.33×10¹⁵ cm⁻³. Volumen del fundido: 1000 g / 2.33 g/cm³ = 429 cm³ (el As es tan poco que no cambia el volumen). Átomos de As: 3.33×10¹⁵ × 429 = 1.43×10¹⁸. Masa: 1.43×10¹⁸ × 74.9 / 6.02×10²³ = <b>1.8×10⁻⁴ g</b>.</div>
<div class="trampa"><b>Trampa de examen.</b> Si multiplicas por kd en vez de dividir, te sale 0.3×10¹⁵ en el líquido y una masa 11 veces menor. Otra trampa: "con kd < 1 la punta de la semilla queda más dopada" es falso; es la parte final.</div>

<h3>4. Crecimiento epitaxial</h3>
<p><mark>La epitaxia es el crecimiento de una capa monocristalina delgada sobre un sustrato monocristalino que funciona como semilla: la capa continúa la estructura y la orientación del sustrato.</mark> Se hace muy por debajo del punto de fusión, lo que permite capas con dopaje y composición controlados.</p>
<ul>
<li><b>Homoepitaxia:</b> el mismo material que el sustrato, por ejemplo Si sobre Si con otro dopaje.</li>
<li><b>Heteroepitaxia:</b> un material distinto, por ejemplo AlGaAs sobre GaAs.</li>
</ul>
<p>Métodos del libro:</p>
<ul>
<li><b>Epitaxia en fase vapor (VPE):</b> un depósito químico desde gases (CVD) que da monocristal, por ejemplo SiCl₄ + 2H₂ → Si + 4HCl. Con compuestos organometálicos (MOCVD o MOVPE) se crecen GaAs, láseres y LEDs.</li>
<li><b>Epitaxia en fase líquida (LPE):</b> el sustrato se pone en contacto con una solución fundida saturada que se enfría.</li>
<li><b>Epitaxia por haces moleculares (MBE):</b> en ultra alto vacío, haces de átomos evaporados llegan al sustrato; se controla el crecimiento capa atómica por capa atómica.</li>
</ul>
<div class="trampa"><b>Trampa de examen.</b> CVD es un término general: también puede dar capas policristalinas o amorfas. Solo cuando el resultado es monocristal se le llama VPE. El sputtering no es uno de los métodos epitaxiales del libro.</div>

<h3>5. Acople de red y aleaciones</h3>
<p>Para que una heteroepitaxia salga bien, la capa y el sustrato deben tener la misma estructura y casi la misma constante de red. Eso es el <b>acople de red</b> (lattice matching). El desajuste se mide así:</p>
<div class="formula">\[ f = \frac{a_{\text{capa}} - a_{\text{sustrato}}}{a_{\text{sustrato}}}\times 100\,\% \]<p>Ejemplo: AlAs sobre GaAs, f ≈ 0.1 %, casi acoplado; Ge sobre Si, f ≈ 4 %.</p></div>
<p><mark>Si el desajuste es de pocos por ciento y la capa es más delgada que un espesor crítico, la capa crece deformada adaptándose al sustrato (pseudomórfica); si se pasa de ese espesor aparecen dislocaciones de desajuste (misfit dislocations).</mark> Pseudomórfica quiere decir que la capa tiene una constante de red natural distinta, pero se estira o se comprime elásticamente para tomar, en el plano de la interfaz, la constante de red del sustrato, sin dislocaciones. Las dislocaciones de desajuste son defectos de línea en la interfaz que liberan esa deformación cuando la capa ya es demasiado gruesa.</p>
<p>¿Qué tan chico tiene que ser el desajuste? No hay un "10 %" que sirva de criterio, y el libro no da esa cifra. Para crecer capas gruesas libres de defectos el desajuste debe ser muy pequeño, típicamente del orden de 1 % o menos (AlAs sobre GaAs, ≈ 0.1 %). Con unos pocos por ciento solo crecen bien capas delgadas, por debajo del espesor crítico, y <b>entre mayor es el desajuste, más delgado es el espesor crítico</b>: para Ge sobre Si (≈ 4 %) son apenas unas cuantas capas atómicas. Con un 10 % la capa se llenaría de dislocaciones casi desde el inicio (Streetman §1.4.1).</p>
<p>Las aleaciones permiten ajustar a la vez la constante de red y la banda prohibida. En una ternaria como Al<sub>x</sub>Ga<sub>1−x</sub>As, <b>x es la fracción de Al en la subred del grupo III</b>; el As ocupa toda la subred del grupo V. Las cuaternarias (InGaAsP) cambian la composición en las dos subredes y dan más libertad.</p>
<div class="formula">\[ a(x) = x\,a_{A} + (1-x)\,a_{B} \]<p>Ley de Vegard: la constante de red de la aleación A<sub>x</sub>B<sub>1−x</sub> varía linealmente entre la de sus dos extremos.</p></div>
<p><mark>Como AlAs y GaAs miden casi lo mismo (~5.65 Å), el AlGaAs queda acoplado al GaAs en cualquier composición.</mark> En cambio, el InGaAs solo queda acoplado al InP con una composición: In₀.₅₃Ga₀.₄₇As. El InGaP queda acoplado al GaAs con ~50 % de In.</p>

<h3>6. Elegir material para un color</h3>
<p>Un emisor de luz manda fotones con energía cercana a su banda prohibida. Para pasar de energía a longitud de onda:</p>
<div class="formula">\[ \lambda(\mu\text{m}) = \frac{1.24}{E\,(\text{eV})} \]<p>Rojo 650 nm → 1.91 eV; verde 550 nm → 2.25 eV; azul 470 nm → 2.64 eV.</p></div>
<p>La receta con la gráfica de banda prohibida contra constante de red (Fig. 1-13): (1) convierte el color a Eg; (2) busca qué aleación tiene esa Eg; (3) baja una línea vertical y revisa si su constante de red coincide con un sustrato disponible (GaAs o InP); (4) revisa si a esa composición la banda es directa.</p>
<div class="clave"><b>Idea clave.</b> Para verde (~2.2–2.3 eV) la respuesta del libro es GaP, es decir GaAs<sub>1−x</sub>P<sub>x</sub> con x ≈ 1, crecido sobre sustrato de GaP y dopado con nitrógeno para que emita a pesar de tener banda indirecta. Para rojo, GaAs₀.₆P₀.₄ sobre GaAs con una capa de transición gradual.</div>
<div class="trampa"><b>Trampa de examen.</b> "Ga₀.₈In₀.₂P sobre GaAs" no es la respuesta para verde: con Vegard su constante de red queda ~2 % por debajo de la del GaAs (no acoplada) y su brecha estimada (~2.08 eV) da amarillo-naranja, cerca de 600 nm.</div>
`,
    actividades: [
      {
        tipo: 'ordenar',
        titulo: 'Ordena: de la arena a la oblea',
        items: [
          'Reducir SiO₂ con carbono en horno de arco → Si grado metalúrgico',
          'Hacer reaccionar el Si con HCl → triclorosilano (SiHCl₃)',
          'Destilación fraccionada del SiHCl₃ para separar impurezas',
          'Reducir el SiHCl₃ con H₂ → Si grado electrónico policristalino',
          'Fundir el EGS en el crisol y agregar el dopante',
          'Sumergir la semilla y jalar girando → lingote monocristalino',
          'Orientar con rayos X, cortar en obleas y pulir'
        ]
      },
      {
        tipo: 'tarjetas',
        titulo: 'Conceptos de crecimiento',
        tarjetas: [
          { frente: 'Diferencia entre MGS y EGS', reverso: 'La pureza: el grado metalúrgico tiene 98–99 % de Si; el grado electrónico tiene impurezas en partes por billón.' },
          { frente: 'Coeficiente de segregación kd', reverso: 'kd = Cs/CL. Si kd < 1 la impureza se queda en el líquido y el final del lingote sale más dopado.' },
          { frente: '¿Qué es la epitaxia?', reverso: 'Crecer una capa monocristalina sobre un sustrato monocristalino, continuando su estructura y orientación.' },
          { frente: 'Homoepitaxia vs heteroepitaxia', reverso: 'Homo: mismo material que el sustrato (Si sobre Si). Hetero: material distinto (AlGaAs sobre GaAs).' },
          { frente: 'Métodos de epitaxia', reverso: 'VPE (CVD que da monocristal, incluye MOCVD), LPE (fase líquida) y MBE (haces moleculares en ultra alto vacío).' },
          { frente: '¿Qué es el lattice matching?', reverso: 'Que la capa y el sustrato tengan la misma estructura y casi la misma constante de red, para crecer sin esfuerzos ni dislocaciones.' },
          { frente: '¿Qué es una capa pseudomórfica?', reverso: 'Una capa delgada cuya constante de red natural es distinta (pocos por ciento de desajuste) que crece deformada elásticamente, adoptando en el plano la constante de red del sustrato, sin dislocaciones mientras no pase el espesor crítico.' },
          { frente: 'Zona flotante: ventaja', reverso: 'No usa crisol: no hay contaminación por oxígeno del cuarzo y además purifica arrastrando impurezas.' },
          { frente: '¿Para qué sirve el B₂O₃ en LEC?', reverso: 'Cubre el GaAs fundido para que no se evapore el As.' }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: gramos de As (Ejemplo 1-4, cayó en el examen 1)',
        enunciado: R`Encuentra los gramos de As (kd = 0.3, M = 74.9 g/mol) que hay que agregar a 1 kg de Si en Czochralski para un dopaje de 10¹⁵ cm⁻³ en el sólido. Densidad del Si: 2.33 g/cm³.`,
        pasos: [
          R`La concentración pedida es la del sólido: C_S = 10¹⁵ cm⁻³.`,
          R`Concentración que necesita el líquido: \(C_L = C_S/k_d = 10^{15}/0.3 = 3.33\times10^{15}\ \text{cm}^{-3}\).`,
          R`Volumen del fundido: 1000 g / 2.33 g/cm³ = 429.2 cm³. Se desprecia el volumen del As.`,
          R`Átomos de As: 3.33×10¹⁵ × 429.2 = 1.43×10¹⁸ átomos.`,
          R`Masa: \(1.43\times10^{18} \times \dfrac{74.9}{6.02\times10^{23}} = 1.8\times10^{-4}\ \text{g}\).`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: ahora con boro',
        enunciado: R`¿Cuántos gramos de boro (kd = 0.8, M = 10.8 g/mol) hay que agregar a 1 kg de Si fundido para obtener 10¹⁶ cm⁻³ en el sólido?`,
        respuesta: 9.62e-5,
        tolerancia: 0.03,
        unidades: 'g',
        pasos: [
          R`C_L = 10¹⁶/0.8 = 1.25×10¹⁶ cm⁻³.`,
          R`Volumen: 1000/2.33 = 429.2 cm³; átomos = 1.25×10¹⁶ × 429.2 = 5.36×10¹⁸.`,
          R`Masa = 5.36×10¹⁸ × 10.8 / 6.022×10²³ = 9.6×10⁻⁵ g.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: ley de Vegard',
        enunciado: R`Con a(InAs) = 6.0584 Å, a(GaAs) = 5.6533 Å y a(InP) = 5.8688 Å, ¿qué fracción x de In debe tener In<sub>x</sub>Ga<sub>1−x</sub>As para quedar acoplado al InP?`,
        respuesta: 0.532,
        tolerancia: 0.02,
        unidades: '(fracción de In)',
        pasos: [
          R`Vegard: a = x·6.0584 + (1 − x)·5.6533 = 5.6533 + 0.4051·x.`,
          R`Igualando a 5.8688: x = (5.8688 − 5.6533)/0.4051 = 0.532.`,
          R`Resultado: In₀.₅₃Ga₀.₄₇As, la composición clásica acoplada al InP.`
        ]
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`El silicio que se obtiene al reducir el triclorosilano con hidrógeno ya es monocristalino.`, respuesta: false,
          explicacion: R`Falso: sale policristalino (EGS). El monocristal se obtiene después, con Czochralski o zona flotante.` },
        { tipo: 'vf', texto: R`El silicio grado metalúrgico se obtiene reduciendo SiO₂ con carbono en un horno de arco.`, respuesta: true,
          explicacion: R`Verdadero: SiO₂ + 2C → Si + 2CO a ~1800 °C.` },
        { tipo: 'vf', texto: R`Con kd < 1, la parte del lingote que solidifica primero, junto a la semilla, es la más dopada.`, respuesta: false,
          explicacion: R`Falso: con kd < 1 la impureza se acumula en el líquido, y lo que solidifica al final es lo más dopado.` },
        { tipo: 'vf', texto: R`Para lograr una concentración C_S en el sólido, el fundido debe tener C_S/kd.`, respuesta: true,
          explicacion: R`Verdadero: de kd = C_S/C_L se despeja C_L = C_S/kd.` },
        { tipo: 'vf', texto: R`En el método de zona flotante, el silicio fundido se sostiene en un crisol de cuarzo.`, respuesta: false,
          explicacion: R`Falso: no hay crisol; la zona fundida se sostiene por tensión superficial. Por eso el Si sale más puro.` },
        { tipo: 'vf', texto: R`La epitaxia se realiza a temperaturas muy por debajo del punto de fusión del sustrato.`, respuesta: true,
          explicacion: R`Verdadero: es una de sus ventajas; permite capas abruptas y controladas.` },
        { tipo: 'vf', texto: R`La homoepitaxia consiste en crecer un material distinto al del sustrato.`, respuesta: false,
          explicacion: R`Falso: homo = mismo material (Si sobre Si). Material distinto es heteroepitaxia.` },
        { tipo: 'vf', texto: R`Todo depósito químico en fase vapor (CVD) produce una capa monocristalina.`, respuesta: false,
          explicacion: R`Falso: CVD también da capas policristalinas o amorfas; el caso monocristalino se llama VPE.` },
        { tipo: 'vf', texto: R`El AlGaAs se puede crecer acoplado sobre GaAs prácticamente en cualquier composición.`, respuesta: true,
          explicacion: R`Verdadero: AlAs y GaAs tienen casi la misma constante de red (~5.65 Å).` },
        { tipo: 'vf', texto: R`Una capa con unos pocos por ciento de desajuste puede crecer sin dislocaciones si es más delgada que el espesor crítico.`, respuesta: true,
          explicacion: R`Verdadero: crece pseudomórfica, deformada; al pasar el espesor crítico aparecen dislocaciones de desajuste.` },
        { tipo: 'vf', texto: R`En Al<sub>x</sub>Ga<sub>1−x</sub>As, x es la fracción de As en la subred del grupo V.`, respuesta: false,
          explicacion: R`Falso: x es la fracción de Al en la subred del grupo III; el As llena la subred V.` },
        { tipo: 'vf', texto: R`La ley de Vegard supone que la constante de red de una aleación varía linealmente con la composición.`, respuesta: true,
          explicacion: R`Verdadero: a(x) = x·a_A + (1 − x)·a_B.` },
        { tipo: 'vf', texto: R`Un emisor verde se obtiene con Ga₀.₈In₀.₂P crecido acoplado sobre GaAs.`, respuesta: false,
          explicacion: R`Falso: esa composición no está acoplada al GaAs (~2 % de desajuste) y emitiría cerca de 600 nm. El verde clásico es GaP:N sobre GaP.` },
        { tipo: 'vf', texto: R`La MBE se hace en ultra alto vacío y permite controlar el crecimiento capa atómica por capa atómica.`, respuesta: true,
          explicacion: R`Verdadero: haces de átomos evaporados en ultra alto vacío; control de monocapas.` },
        { tipo: 'vf', texto: R`En el Czochralski encapsulado en líquido, una capa de B₂O₃ fundido evita que se evapore el arsénico del GaAs.`, respuesta: true,
          explicacion: R`Verdadero: el B₂O₃ flota sobre el fundido y lo sella.` },
        { tipo: 'vf', texto: R`El dopante en el método Czochralski se difunde en el lingote después de terminar el crecimiento.`, respuesta: false,
          explicacion: R`Falso: se agrega al fundido y queda incorporado mientras el cristal solidifica, según kd.` },
        { tipo: 'opcion', texto: R`¿Sobre qué sustrato se crece acoplado el In₀.₅₃Ga₀.₄₇As?`,
          opciones: [R`InP`, R`GaAs`, R`Si`, R`GaP`], correcta: 0,
          explicacion: R`Con Vegard, esa composición tiene la constante de red del InP (5.87 Å).` },
        { tipo: 'numerica', texto: R`Un LED rojo emite a 650 nm. ¿Qué banda prohibida, en eV, necesita aproximadamente?`,
          respuesta: 1.91, tolerancia: 0.02, unidades: 'eV',
          explicacion: R`E = 1.24/0.65 µm = 1.91 eV.` },
        { tipo: 'numerica', texto: R`¿Cuántos gramos de As (kd = 0.3, 74.9 g/mol) se agregan a 1 kg de Si para 10¹⁵ cm⁻³ en el sólido? (ρ_Si = 2.33 g/cm³)`,
          respuesta: 1.78e-4, tolerancia: 0.04, unidades: 'g',
          explicacion: R`C_L = 3.33×10¹⁵; V = 429 cm³; 1.43×10¹⁸ átomos × 74.9/6.02×10²³ = 1.8×10⁻⁴ g.` }
      ]
    }
  });
})();
