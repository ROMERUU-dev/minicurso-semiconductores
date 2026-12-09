(function () {
  const R = String.raw;
  registrarGuia('s02', {
    preguntas: [
      // T21 · acople de red
      { tipo: 'abierta', guia: 'T21', texto: R`¿Qué es el acople de red (lattice match) y cuál es su criterio?`,
        modelo: R`Es la condición de que la capa epitaxial y el sustrato tengan la misma estructura cristalina y casi la misma constante de red, para que la capa continúe la red del sustrato sin esfuerzos ni defectos. Se mide con el desajuste \(f = (a_{\text{capa}} - a_{\text{sustrato}})/a_{\text{sustrato}}\). Para capas gruesas libres de defectos f debe ser muy pequeño, típicamente del orden de 1 % o menos (AlAs sobre GaAs ≈ 0.1 %). Con unos pocos por ciento solo crecen capas delgadas pseudomórficas, por debajo del espesor crítico; si son más gruesas aparecen dislocaciones de desajuste.`,
        nota: R`La guía daba como criterio «diferencia máxima del 10 %». Esa cifra no es un criterio físico ni viene en el libro: con 10 % de desajuste la capa se llena de dislocaciones casi desde las primeras capas atómicas.` },
      { tipo: 'vf', guia: 'T21', texto: R`Para que una capa heteroepitaxial gruesa crezca libre de dislocaciones basta con que su desajuste de red con el sustrato sea menor que 10 %.`, respuesta: false,
        explicacion: R`Falso: para capas gruesas sin defectos se necesita un desajuste muy pequeño (del orden de 1 % o menos; AlAs/GaAs ≈ 0.1 %). Con unos pocos por ciento solo crecen capas delgadas pseudomórficas, por debajo del espesor crítico.` },

      // T25 · etapas del Czochralski
      { tipo: 'abierta', guia: 'T25', texto: R`Mencione las etapas del método de Czochralski, incluyendo reactivos, reacciones y productos.`,
        modelo: R`Preparación de la materia prima: (1) en horno de arco a ~1800 °C, SiO₂ + 2C → Si + 2CO da silicio grado metalúrgico (MGS, 98–99 %); (2) Si + 3HCl → SiHCl₃ + H₂; (3) el triclorosilano, líquido, se purifica por destilación fraccionada; (4) SiHCl₃ + H₂ → Si + 3HCl por CVD sobre varillas calientes da polisilicio grado electrónico (EGS). Crecimiento Czochralski propiamente dicho: (5) el EGS se funde en un crisol de cuarzo a ≈ 1414 °C y se agrega el dopante; (6) se baja una semilla monocristalina hasta tocar el fundido y se jala lentamente hacia arriba mientras gira (el crisol gira al revés); (7) se obtiene un lingote monocristalino con la orientación de la semilla, que luego se corta en obleas.`,
        nota: R`La guía ponía 1412 °C; el punto de fusión del Si es ≈ 1414 °C. Además, la ruta MGS → EGS es la preparación de la materia prima; el método Czochralski en sí es el crecimiento del lingote.` },
      { tipo: 'vf', guia: 'T25', texto: R`El triclorosilano se puede purificar por destilación fraccionada porque es líquido a temperatura ambiente y las impurezas forman cloruros con otros puntos de ebullición.`, respuesta: true,
        explicacion: R`Verdadero: esa es justamente la etapa de purificación, antes de reducir el SiHCl₃ con H₂ para obtener el EGS.` },

      // T26 · tipos de epitaxia por técnica
      { tipo: 'abierta', guia: 'T26', texto: R`Mencione dos tipos de epitaxia según la técnica de crecimiento.`,
        modelo: R`Epitaxia en fase vapor (VPE): un CVD que da monocristal, por ejemplo SiCl₄ + 2H₂ → Si + 4HCl; con fuentes organometálicas se llama MOCVD o MOVPE. Epitaxia por haces moleculares (MBE): en ultra alto vacío, haces de átomos evaporados llegan al sustrato y se controla el crecimiento capa atómica por capa atómica. Otra es la epitaxia en fase líquida (LPE), con una solución fundida saturada que se enfría sobre el sustrato.` },
      { tipo: 'vf', guia: 'T26', texto: R`La MOCVD es una forma de epitaxia en fase vapor que usa compuestos organometálicos como fuente de los elementos.`, respuesta: true,
        explicacion: R`Verdadero: es VPE con precursores organometálicos; se usa para GaAs, láseres y LEDs.` },

      // T45 · principio de Pascal
      { tipo: 'abierta', guia: 'T45', texto: R`Enuncie el principio de Pascal.`,
        modelo: R`Un cambio de presión aplicado a un fluido encerrado se transmite sin disminuir a todos los puntos del fluido y a las paredes del recipiente. En un fluido en reposo, además, la presión actúa perpendicular a cualquier superficie. Ejemplo en el curso: en el Czochralski encapsulado en líquido (LEC) la cámara se presuriza con gas inerte, y esa presión se transmite a través del B₂O₃ líquido a toda la superficie del GaAs fundido, frenando la salida del As.`,
        nota: R`La guía decía que «las presiones atacan perpendicularmente, por eso los aviones usan ventanas sin esquinas». Pascal trata de la transmisión de la presión; las ventanas redondeadas se deben a que en las esquinas agudas se concentran los esfuerzos y nacen grietas por fatiga (caso del de Havilland Comet).` },
      { tipo: 'vf', guia: 'T45', texto: R`Según el principio de Pascal, un aumento de presión aplicado a un fluido encerrado se transmite sin disminuir a todos los puntos del fluido y a las paredes del recipiente.`, respuesta: true,
        explicacion: R`Verdadero: es el enunciado del principio. Por eso la presión del gas sobre el B₂O₃ en el LEC llega a todo el fundido.` },
      { tipo: 'vf', guia: 'T45', texto: R`Las ventanas de los aviones tienen esquinas redondeadas como consecuencia directa del principio de Pascal.`, respuesta: false,
        explicacion: R`Falso: se redondean porque en una esquina aguda se concentran los esfuerzos de la cabina presurizada y aparecen grietas por fatiga. No es un efecto de la transmisión de presión de Pascal.` },

      // T46 · variaciones del Czochralski
      { tipo: 'abierta', guia: 'T46', texto: R`¿Cuáles son las variaciones del método Czochralski?`,
        modelo: R`El Czochralski encapsulado en líquido (LEC): para GaAs e InP, una capa de B₂O₃ fundido cubre el fundido (y la cámara se presuriza con gas inerte) para que no se escape el As o el P. El Czochralski con campo magnético (MCz): el campo frena la convección del Si fundido, que conduce, y así se controla mejor la entrada de oxígeno y la uniformidad del dopaje. La zona flotante y el Bridgman no son variantes del Czochralski: son otros métodos de crecimiento.` },
      { tipo: 'vf', guia: 'T46', texto: R`La zona flotante es una variante del método Czochralski que usa un crisol de grafito en lugar de uno de cuarzo.`, respuesta: false,
        explicacion: R`Falso: la zona flotante es otro método, y su rasgo es justamente que no usa crisol: una zona fundida recorre una barra sostenida por tensión superficial. Las variantes del Czochralski son el LEC y el Czochralski con campo magnético.` },

      // T47 · epitaxia
      { tipo: 'abierta', guia: 'T47', texto: R`¿Qué es la epitaxia?`,
        modelo: R`Es el crecimiento de una capa monocristalina delgada sobre un sustrato monocristalino que funciona como semilla: los átomos de la capa continúan la estructura y la orientación cristalina del sustrato. Se hace muy por debajo del punto de fusión, lo que permite controlar el dopaje y la composición de la capa.` },
      { tipo: 'vf', guia: 'T47', texto: R`En el crecimiento epitaxial la capa crecida adopta la orientación cristalina del sustrato, que funciona como semilla.`, respuesta: true,
        explicacion: R`Verdadero: "epitaxia" significa crecer ordenado sobre el sustrato; la capa continúa su red y su orientación.` },

      // T48 · homo y heteroepitaxia
      { tipo: 'abierta', guia: 'T48', texto: R`¿Qué tipos de epitaxia hay y cuáles son sus diferencias?`,
        modelo: R`Homoepitaxia: la capa es del mismo material que el sustrato (misma composición, estructura y constante de red), aunque puede tener otro dopaje; por ejemplo Si sobre Si. Heteroepitaxia: la capa es de un material distinto, por ejemplo AlGaAs sobre GaAs; ahí importa el acople de red, porque la constante de red puede ser distinta.` },
      { tipo: 'vf', guia: 'T48', texto: R`Crecer una capa de Si tipo n sobre un sustrato de Si tipo p es heteroepitaxia, porque el dopaje de la capa es distinto al del sustrato.`, respuesta: false,
        explicacion: R`Falso: es homoepitaxia, porque el material es el mismo (Si sobre Si). Cambiar el dopaje no cambia el material ni la red.` },

      // T49 · capa pseudomórfica
      { tipo: 'abierta', guia: 'T49', texto: R`¿Qué es una capa pseudomórfica?`,
        modelo: R`Es una capa epitaxial delgada cuya constante de red natural es distinta de la del sustrato, pero que crece deformada elásticamente (en tensión o en compresión) y adopta, en el plano de la interfaz, la constante de red del sustrato, sin dislocaciones. Solo es posible mientras la capa sea más delgada que el espesor crítico; si crece más, la deformación se libera con dislocaciones de desajuste.`,
        nota: R`La guía decía «capa que no tiene la misma constante de red que el sustrato sin haber deformación». Es al revés: la capa sí se deforma, y precisamente por eso queda acoplada al sustrato sin defectos.` },
      { tipo: 'vf', guia: 'T49', texto: R`Una capa pseudomórfica conserva sin deformarse su constante de red natural, aunque sea distinta de la del sustrato.`, respuesta: false,
        explicacion: R`Falso: la capa pseudomórfica se deforma elásticamente para tomar en el plano la constante de red del sustrato; así evita las dislocaciones.` },
      { tipo: 'vf', guia: 'T49', texto: R`Si una capa pseudomórfica queda comprimida en el plano de la interfaz, su constante de red natural es mayor que la del sustrato.`, respuesta: true,
        explicacion: R`Verdadero: para ajustarse a un sustrato con red más chica, la capa tiene que comprimirse en el plano. Si su red natural fuera menor, quedaría en tensión.` },

      // T50 · mismatch
      { tipo: 'abierta', guia: 'T50', texto: R`¿Qué es el desajuste de red (mismatch)?`,
        modelo: R`Es la diferencia relativa entre las constantes de red de la capa y del sustrato: \[ f = \frac{a_{\text{capa}} - a_{\text{sustrato}}}{a_{\text{sustrato}}} \] normalmente en %. Ejemplos: AlAs sobre GaAs ≈ 0.1 % (casi acoplado); Ge sobre Si ≈ 4 %. Entre mayor es f, más delgada es la capa que puede crecer sin dislocaciones.` },
      { tipo: 'numerica', guia: 'T50', texto: R`Calcule el desajuste de red, en %, de una capa de Ge (a = 5.658 Å) sobre un sustrato de Si (a = 5.431 Å).`,
        respuesta: 4.18, tolerancia: 0.03, unidades: '%',
        explicacion: R`\(f = (5.658 - 5.431)/5.431 = 0.227/5.431 = 0.0418\), es decir 4.18 %. Es demasiado para una capa gruesa: solo crece pseudomórfica unas cuantas capas atómicas.` },

      // T51 · misfit dislocation
      { tipo: 'abierta', guia: 'T51', texto: R`¿Qué es una dislocación de desajuste (misfit dislocation)?`,
        modelo: R`Es un defecto de línea que se forma en la interfaz entre la capa epitaxial y el sustrato cuando la capa, con constante de red distinta, rebasa el espesor crítico. La energía elástica acumulada es tan grande que la capa se relaja hacia su propia constante de red, y lo hace introduciendo esas dislocaciones, que degradan las propiedades eléctricas y ópticas.` },
      { tipo: 'vf', guia: 'T51', texto: R`Entre mayor es el desajuste de red entre capa y sustrato, menor es el espesor crítico a partir del cual aparecen dislocaciones de desajuste.`, respuesta: true,
        explicacion: R`Verdadero: la energía elástica por unidad de espesor crece con el desajuste, así que la capa se relaja antes. Por eso con pocos por ciento solo se pueden crecer capas muy delgadas.` },

      // T52 · coeficiente de distribución
      { tipo: 'abierta', guia: 'T52', texto: R`¿Qué es el coeficiente de distribución?`,
        modelo: R`Es la razón, en equilibrio, entre la concentración de impureza en el sólido y la concentración en el líquido en la interfaz de crecimiento: \(k_d = C_S/C_L\). Si \(k_d < 1\) (As en Si: 0.3) la impureza prefiere quedarse en el fundido, que se va enriqueciendo, y el final del lingote sale más dopado. Para lograr un dopaje C_S hay que preparar el fundido con \(C_L = C_S/k_d\).` },
      { tipo: 'vf', guia: 'T52', texto: R`Una impureza con coeficiente de distribución kd > 1 tiende a acumularse en el líquido conforme avanza el crecimiento del lingote.`, respuesta: false,
        explicacion: R`Falso: si kd = C_S/C_L > 1 el sólido se lleva más impureza que la que hay en el líquido, así que el fundido se empobrece. Se acumula en el líquido cuando kd < 1.` },

      // P8 · gramos de As
      { tipo: 'numerica', guia: 'P8', soloPractica: true, texto: R`Encuentre los gramos de As (kd = 0.3, 74.9 g/mol) que hay que agregar a 1 kg de Si en el método Czochralski para lograr un dopaje de 10¹⁵ cm⁻³ en el cristal. (ρ_Si = 2.33 g/cm³)`,
        respuesta: 1.78e-4, tolerancia: 0.03, unidades: 'g',
        explicacion: R`\(C_L = C_S/k_d = 10^{15}/0.3 = 3.33\times10^{15}\ \text{cm}^{-3}\). Volumen del fundido: 1000/2.33 = 429 cm³. Átomos de As: 3.33×10¹⁵ × 429 = 1.43×10¹⁸. Masa: \(1.43\times10^{18}\times 74.9/6.022\times10^{23} = 1.78\times10^{-4}\ \text{g}\).` }
    ],
    actividades: []
  });
})();
