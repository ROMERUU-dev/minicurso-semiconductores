(function () {
  const R = String.raw;

  const figConfig = R`<figure><svg viewBox="0 0 480 222" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12" role="img" aria-label="Cuatro configuraciones de bandas">
<rect x="20" y="20" width="80" height="40" fill="#fff" stroke="#333"/><text x="60" y="45" text-anchor="middle">BC</text>
<rect x="20" y="140" width="80" height="40" fill="#7aa7e0" stroke="#333"/><text x="60" y="165" text-anchor="middle">BV</text>
<text x="60" y="105" text-anchor="middle">Eg grande</text>
<rect x="140" y="45" width="80" height="40" fill="#fff" stroke="#333"/><text x="180" y="70" text-anchor="middle">BC</text>
<rect x="140" y="120" width="80" height="40" fill="#7aa7e0" stroke="#333"/><text x="180" y="145" text-anchor="middle">BV</text>
<text x="180" y="107" text-anchor="middle">Eg ≈ 1 eV</text>
<rect x="260" y="110" width="80" height="70" fill="#7aa7e0"/>
<rect x="260" y="40" width="80" height="140" fill="none" stroke="#333"/>
<line x1="260" y1="110" x2="340" y2="110" stroke="#333" stroke-dasharray="4 3"/><text x="344" y="114">EF</text>
<rect x="380" y="95" width="80" height="85" fill="#7aa7e0" stroke="#333"/>
<rect x="380" y="40" width="80" height="80" fill="none" stroke="#333" stroke-dasharray="5 3"/>
<text x="420" y="112" text-anchor="middle">traslape</text>
<text x="60" y="200" text-anchor="middle" font-weight="bold">Aislante</text>
<text x="180" y="200" text-anchor="middle" font-weight="bold">Semiconductor</text>
<text x="300" y="200" text-anchor="middle" font-weight="bold">Metal (a)</text><text x="300" y="215" text-anchor="middle">a medio llenar</text>
<text x="420" y="200" text-anchor="middle" font-weight="bold">Metal (b)</text><text x="420" y="215" text-anchor="middle">traslapadas</text>
</svg><figcaption>Azul = estados ocupados a 0 K; blanco = vacíos.</figcaption></figure>`;

  registrarGuia('s04', {
    preguntas: [
      // T1 · definición de semiconductor
      { tipo: 'abierta', guia: 'T1', texto: R`Defina un material semiconductor.`,
        modelo: R`Es un material cuya conductividad está entre la de los metales y la de los aislantes, y que se puede cambiar en varios órdenes de magnitud con la temperatura, con la excitación óptica (luz) y con el contenido de impurezas (dopaje). En términos de bandas: a 0 K tiene la banda de valencia llena y la de conducción vacía, separadas por una banda prohibida moderada (Si 1.11 eV, GaAs 1.43 eV), lo bastante chica para que a temperatura ambiente haya algunos portadores.`,
        nota: R`La guía decía «implantación iónica». La implantación es solo una técnica para dopar; lo que cambia la conductividad es el contenido de impurezas, sin importar cómo se introduzcan (difusión, implantación o desde el fundido).` },
      { tipo: 'vf', guia: 'T1', texto: R`La conductividad de un semiconductor puede cambiar en varios órdenes de magnitud con la temperatura, con la iluminación y con el contenido de impurezas.`, respuesta: true,
        explicacion: R`Verdadero: esas tres palancas (temperatura, excitación óptica y dopaje) son justamente lo que define a un semiconductor en el libro.` },

      // T2 · hueco
      { tipo: 'abierta', guia: 'T2', texto: R`¿Qué es un hueco en un material semiconductor?`,
        modelo: R`Es un estado vacío en la banda de valencia casi llena, el que deja un electrón al pasar a la banda de conducción (o al ser capturado por un aceptor). En vez de seguir a todos los electrones de la banda, esa ausencia se describe como una cuasipartícula de carga +q y masa efectiva positiva, que se mueve en el sentido del campo eléctrico.` },
      { tipo: 'vf', guia: 'T2', texto: R`Un hueco es un estado vacío en la banda de conducción que se comporta como una partícula de carga positiva.`, respuesta: false,
        explicacion: R`Falso: el hueco es un estado vacío en la banda de <b>valencia</b>. Un estado vacío en la banda de conducción, casi vacía, es lo normal y no se le llama hueco.` },

      // T3 · tipos de semiconductores
      { tipo: 'abierta', guia: 'T3', texto: R`Mencione los tipos de semiconductores, con ejemplos.`,
        modelo: R`Elementales del grupo IV: Si, Ge. Compuestos del grupo IV: SiC, SiGe. Binarios III–V: GaAs, GaN, InP. Binarios II–VI: CdSe, CdS. Ternarios III–V: AlGaAs (GaAlAs), GaAsP. Cuaternarios III–V: InGaAsP.` },
      { tipo: 'vf', guia: 'T3', texto: R`El SiC y el SiGe son semiconductores compuestos formados únicamente por elementos del grupo IV.`, respuesta: true,
        explicacion: R`Verdadero: Si, C y Ge están en el grupo IV; por eso se clasifican como compuestos IV–IV, distintos de los III–V y II–VI.` },
      { tipo: 'vf', guia: 'T3', texto: R`El AlGaAs es un semiconductor binario III–V, igual que el GaAs.`, respuesta: false,
        explicacion: R`Falso: tiene tres elementos (Al y Ga en la subred III, As en la V); es un ternario III–V. Binarios son GaAs o GaN.` },

      // T5 · teoría de bandas
      { tipo: 'abierta', guia: 'T5', texto: R`Explique en qué consiste la teoría de bandas.`,
        modelo: R`Explica las propiedades eléctricas de un sólido a partir de sus niveles de energía. Al juntar N átomos, las funciones de onda de sus electrones externos se traslapan y el conjunto se vuelve un solo sistema; por el principio de exclusión de Pauli no pueden ocupar todos el mismo estado, así que cada nivel atómico se desdobla en N niveles muy juntos que forman una banda casi continua. Quedan bandas permitidas separadas por bandas prohibidas; según cómo estén ocupadas (valencia llena, conducción vacía y el ancho Eg entre ellas, o una banda a medio llenar) el material es aislante, semiconductor o metal.` },
      { tipo: 'vf', guia: 'T5', texto: R`Al formar un cristal de N átomos, cada nivel atómico se desdobla en solo dos niveles, uno de enlace y uno de antienlace, sin importar cuántos átomos haya.`, respuesta: false,
        explicacion: R`Falso: dos niveles es el caso de dos átomos. Con N átomos cada nivel se abre en N niveles muy juntos, y por eso se forma una banda casi continua.` },

      // T8 · enlaces
      { tipo: 'abierta', guia: 'T8', texto: R`Explique el enlace iónico, el covalente y el metálico.`,
        modelo: R`Iónico: un átomo cede electrones y otro los gana; los iones de signo contrario se atraen por fuerza de Coulomb (NaCl). Covalente: átomos vecinos comparten pares de electrones de valencia con espines opuestos (Si, Ge, diamante; cada Si comparte un par con cada uno de sus 4 vecinos). Metálico: los electrones de valencia se desprenden de sus átomos y forman un "mar" compartido por todos los iones, libre de moverse con un campo eléctrico (Na, Cu); por eso los metales conducen tan bien.` },
      { tipo: 'vf', guia: 'T8', texto: R`En el GaAs el enlace es covalente con cierto carácter iónico, porque el As atrae los electrones del enlace un poco más que el Ga.`, respuesta: true,
        explicacion: R`Verdadero: los III–V tienen enlace principalmente covalente; la diferencia de electronegatividad entre Ga y As le da una parte iónica.` },

      // T9 · directa e indirecta
      { tipo: 'abierta', guia: 'T9', texto: R`Explique la diferencia entre un semiconductor de banda directa y uno de banda indirecta.`,
        modelo: R`En uno de banda directa el mínimo de la banda de conducción y el máximo de la de valencia están en el mismo k; un electrón puede caer de uno al otro sin cambiar de momento y suelta su energía como un fotón de hν ≈ Eg (GaAs). En uno de banda indirecta están en k distintos; para caer, el electrón tiene que cambiar de momento, y como el fotón casi no lleva momento, ese cambio lo aporta un fonón o la transición pasa por un nivel de defecto; la energía se va sobre todo como calor (Si, Ge). Lo que distingue a los dos casos es el cambio de momento, no el de energía.`,
        nota: R`La guía decía que en el indirecto el electrón requiere «un cambio de ímpetu y de energía». Toda transición de conducción a valencia cambia la energía; lo que caracteriza a la indirecta es que además necesita cambiar el momento.` },
      { tipo: 'vf', guia: 'T9', texto: R`Lo que distingue a un semiconductor de banda indirecta es que el electrón, al pasar de la banda de conducción a la de valencia, tiene que cambiar su energía.`, respuesta: false,
        explicacion: R`Falso: en los dos tipos el electrón pierde una energía ≈ Eg. En el indirecto, además, tiene que cambiar su momento (k), y eso requiere un fonón o un defecto.` },

      // T10 · masa efectiva
      { tipo: 'abierta', guia: 'T10', texto: R`Defina el concepto de masa efectiva.`,
        modelo: R`Es la masa que, puesta en la ley de Newton con solo las fuerzas externas (F = m*a), describe cómo responde un electrón (o un hueco) dentro del cristal, porque ya incluye el efecto del potencial periódico de la red. Sale de la curvatura de la banda: \(m^* = \hbar^2/(d^2E/dk^2)\). Depende de la banda y puede depender de la dirección (anisótropa: en Si 0.98 m₀ longitudinal y 0.19 m₀ transversal). Los promedios, como 0.26 m₀ para la conductividad en Si, se usan en cálculos, pero no son la definición.`,
        nota: R`La guía la definía como «promedio de la masa aparente en todas sus direcciones». Esos promedios se usan para conductividad o densidad de estados, pero la masa efectiva se define por la curvatura de la banda y puede ser distinta en cada dirección.` },
      { tipo: 'vf', guia: 'T10', texto: R`La masa efectiva de un electrón en un cristal se define como el promedio de su masa aparente en todas las direcciones.`, respuesta: false,
        explicacion: R`Falso: se define con la curvatura de la banda, \(m^* = \hbar^2/(d^2E/dk^2)\), como la masa que describe su respuesta a fuerzas externas; puede variar con la dirección. Un promedio es solo una herramienta de cálculo.` },
      { tipo: 'vf', guia: 'T10', texto: R`En el Si la masa efectiva de los electrones de conducción depende de la dirección en que se mueven dentro del cristal.`, respuesta: true,
        explicacion: R`Verdadero: es anisótropa, 0.98 m₀ en la dirección longitudinal y 0.19 m₀ en la transversal.` },

      // T27 · bonding y antibonding
      { tipo: 'abierta', guia: 'T27', texto: R`Explique la diferencia entre un orbital de enlace (bonding) y uno de antienlace (antibonding).`,
        modelo: R`Al acercarse dos átomos, sus orbitales se combinan de dos formas. La combinación simétrica (suma) es el orbital de enlace: acumula carga entre los núcleos y tiene menor energía. La combinación antisimétrica (resta) es el de antienlace: tiene un nodo entre los núcleos y mayor energía. En ambos caben dos electrones con espines opuestos (Pauli). En el Si, los estados de enlace forman la banda de valencia y los de antienlace la banda de conducción.`,
        nota: R`La guía decía que en el de enlace los espines son opuestos y en el de antienlace iguales. El espín no los distingue: los dos admiten un par con espines opuestos; los distingue la simetría de la función de onda y su energía.` },
      { tipo: 'vf', guia: 'T27', texto: R`En el Si, los estados de antienlace forman la banda de valencia y los de enlace la banda de conducción.`, respuesta: false,
        explicacion: R`Falso: es al revés. Los de enlace, de menor energía, forman la banda de valencia (llena a 0 K); los de antienlace, de mayor energía, la de conducción.` },

      // T28 · Bloch
      { tipo: 'abierta', guia: 'T28', texto: R`¿En qué consiste el teorema de Bloch?`,
        modelo: R`Dice cómo son las funciones de onda de un electrón que se propaga en un potencial periódico, como el de un cristal perfecto: son ondas planas moduladas por una función con la periodicidad de la red, \[ \psi_k(x) = U(k_x, x)\,e^{ikx} \] donde U(k_x, x) tiene el mismo periodo que la red. Una consecuencia es que en un cristal perfecto el electrón avanza sin ser dispersado por los iones; lo dispersan los defectos y las vibraciones de la red.` },
      { tipo: 'vf', guia: 'T28', texto: R`Según el teorema de Bloch, en un cristal perfecto el electrón choca continuamente con los iones de la red, y por eso su movilidad es finita.`, respuesta: false,
        explicacion: R`Falso: un estado de Bloch avanza por la red periódica perfecta sin dispersarse. La movilidad es finita por las imperfecciones: vibraciones (fonones), impurezas y defectos.` },

      // T29 · m* desde el diagrama E–k
      { tipo: 'abierta', guia: 'T29', texto: R`¿Cómo se obtiene el valor de la masa efectiva a partir del diagrama E–k?`,
        modelo: R`Con la curvatura (segunda derivada) de la banda: \[ m^* = \frac{\hbar^2}{d^2E/dk^2} \] con ħ = h/2π. Si cerca del extremo la banda es parabólica, \(E = \hbar^2k^2/2m^*\), basta con ajustar la parábola. Más curvatura → menor m* (portador más ligero). En el tope de la banda de valencia la curvatura es negativa, así que un electrón ahí tendría m* negativa; por eso se describe con un hueco de masa positiva.`,
        nota: R`La guía dejó la respuesta en blanco y su formulario trae \(m^* = h^2/(d^2E/dk^2)\). Va ħ² = (h/2π)², no h²; con h el resultado sale (2π)² ≈ 39.5 veces más grande.` },
      { tipo: 'opcion', guia: 'T29', texto: R`¿Cuál expresión da la masa efectiva a partir del diagrama E–k?`,
        opciones: [R`\(m^* = \dfrac{\hbar^2}{d^2E/dk^2}\)`, R`\(m^* = \dfrac{h^2}{d^2E/dk^2}\)`, R`\(m^* = \dfrac{\hbar^2}{dE/dk}\)`, R`\(m^* = \dfrac{d^2E/dk^2}{\hbar^2}\)`],
        correcta: 0,
        explicacion: R`La masa efectiva es inversamente proporcional a la curvatura d²E/dk², con ħ = h/2π. La pendiente dE/dk da la velocidad de grupo, no la masa.` },
      { tipo: 'vf', guia: 'T29', texto: R`La masa efectiva de un portador se obtiene de la pendiente dE/dk de su banda en el diagrama E–k.`, respuesta: false,
        explicacion: R`Falso: la masa efectiva sale de la curvatura, \(m^* = \hbar^2/(d^2E/dk^2)\). La pendiente da la velocidad de grupo, \(v_g = (1/\hbar)\,dE/dk\).` },

      // T30 · par electrón-hueco
      { tipo: 'abierta', guia: 'T30', texto: R`Explique qué es un par electrón-hueco y cómo se genera en un semiconductor intrínseco.`,
        modelo: R`Es un electrón en la banda de conducción junto con el hueco que dejó en la banda de valencia. En un semiconductor intrínseco se genera cuando un electrón de valencia recibe una energía de al menos Eg, por agitación térmica (o por un fotón con hν ≥ Eg), y salta a la banda de conducción; a eso se le llama promoverlo. Como cada electrón deja un hueco, en el intrínseco n = p = nᵢ, y en equilibrio la generación se compensa con la recombinación.` },
      { tipo: 'vf', guia: 'T30', texto: R`En un semiconductor intrínseco, cada electrón promovido térmicamente a la banda de conducción deja un hueco en la de valencia, por lo que n = p.`, respuesta: true,
        explicacion: R`Verdadero: sin impurezas, los portadores solo se crean por pares, así que n = p = nᵢ.` },

      // T35 · banda prohibida
      { tipo: 'abierta', guia: 'T35', texto: R`¿Qué es la banda prohibida (band gap)?`,
        modelo: R`Es el intervalo de energía entre el tope de la banda de valencia y el fondo de la banda de conducción, \(E_g = E_c - E_v\), en el que un cristal perfecto no tiene estados permitidos para los electrones. Su ancho decide si el material es aislante o semiconductor (Si 1.11 eV, GaAs 1.43 eV a 300 K) y fija la energía mínima de los fotones que el material absorbe o emite. Las impurezas y los defectos sí pueden introducir niveles dentro de la brecha.` },
      { tipo: 'vf', guia: 'T35', texto: R`En un cristal perfecto no hay estados electrónicos permitidos dentro de la banda prohibida; los niveles que aparecen ahí en un cristal real se deben a impurezas o defectos.`, respuesta: true,
        explicacion: R`Verdadero: la brecha está vacía de estados en el cristal ideal; donadores, aceptores y defectos introducen niveles dentro de ella.` },

      // T56 · Kronig–Penney
      { tipo: 'abierta', guia: 'T56', texto: R`¿Qué es el modelo de Kronig–Penney?`,
        modelo: R`Es un modelo unidimensional del cristal que reemplaza el potencial periódico real de los iones por una sucesión periódica de pozos y barreras de potencial rectangulares alternados. Al resolver la ecuación de Schrödinger en ese potencial (con soluciones de Bloch) resulta que solo ciertos intervalos de energía están permitidos: aparecen bandas permitidas separadas por bandas prohibidas.` },
      { tipo: 'vf', guia: 'T56', texto: R`Al resolver la ecuación de Schrödinger en el modelo de Kronig–Penney aparecen bandas de energía permitidas separadas por bandas prohibidas.`, respuesta: true,
        explicacion: R`Verdadero: ese es su resultado principal; muestra de forma sencilla que un potencial periódico produce bandas.` },

      // T57 · velocidad de grupo
      { tipo: 'abierta', guia: 'T57', texto: R`¿Qué es la velocidad de grupo?`,
        modelo: R`Es la velocidad con que avanza el paquete de ondas que representa a un electrón en el cristal: \[ v_g = \frac{1}{\hbar}\frac{dE}{dk} \] Es proporcional a la pendiente de la banda en el diagrama E–k: vale cero en los mínimos y máximos de las bandas y es mayor donde la banda es más empinada.` },
      { tipo: 'vf', guia: 'T57', texto: R`En el mínimo de la banda de conducción, donde dE/dk = 0, la velocidad de grupo del electrón es cero.`, respuesta: true,
        explicacion: R`Verdadero: \(v_g = (1/\hbar)\,dE/dk\), y en un mínimo la pendiente es cero.` },

      // T60 · bandas a 0 K
      { tipo: 'abierta', guia: 'T60', texto: R`¿Cómo están las bandas de valencia y de conducción a 0 K?`,
        modelo: R`En un semiconductor (y en un aislante), a 0 K la banda de valencia está completamente llena y la de conducción completamente vacía: no hay portadores libres y el material no conduce. En un metal, en cambio, incluso a 0 K la última banda ocupada está a medio llenar o se traslapa con la siguiente.` },
      { tipo: 'vf', guia: 'T60', texto: R`A 0 K, un metal tiene su banda de valencia completamente llena y la de conducción vacía, igual que un semiconductor.`, respuesta: false,
        explicacion: R`Falso: en un metal la última banda ocupada está a medio llenar o se traslapa con la siguiente, incluso a 0 K; por eso conduce.` },

      // T72 · electrones del intrínseco a 0 K
      { tipo: 'abierta', guia: 'T72', texto: R`¿Dónde se encuentran todos los electrones de un semiconductor intrínseco a 0 K?`,
        modelo: R`Los electrones de valencia están todos en la banda de valencia, que queda completamente llena; la banda de conducción está vacía porque no hay energía térmica para promover a ninguno a través de Eg. (Los electrones internos siguen en sus niveles atómicos profundos.)` },
      { tipo: 'vf', guia: 'T72', texto: R`A 0 K, todos los electrones de valencia de un semiconductor intrínseco ocupan la banda de valencia y la banda de conducción queda vacía.`, respuesta: true,
        explicacion: R`Verdadero: sin energía térmica ningún electrón cruza Eg; por eso a 0 K el semiconductor se comporta como aislante.` },

      // P9 · las 4 configuraciones
      { tipo: 'abierta', guia: 'P9', texto: R`Dibuje las 4 posibles configuraciones resultantes de la teoría de bandas, para materiales aislantes, conductores y semiconductores.`,
        modelo: figConfig + R`<p>(1) Aislante: banda de valencia llena, de conducción vacía y brecha grande (~5 eV o más). (2) Semiconductor: lo mismo a 0 K, pero con brecha chica (~1 eV); a 300 K unos cuantos electrones en la BC y huecos en la BV. (3) Metal con una banda parcialmente llena. (4) Metal con la banda llena y la vacía traslapadas, sin brecha.</p>` }
    ],
    actividades: [
      {
        tipo: 'relacionar',
        titulo: 'Relaciona cada tipo de semiconductor con sus ejemplos (guía T3)',
        pares: [
          { a: 'Elemental (grupo IV)', b: 'Si, Ge' },
          { a: 'Compuesto IV–IV', b: 'SiC, SiGe' },
          { a: 'Binario III–V', b: 'GaAs, GaN' },
          { a: 'Binario II–VI', b: 'CdSe, CdS' },
          { a: 'Ternario III–V', b: 'AlGaAs, GaAsP' },
          { a: 'Cuaternario III–V', b: 'InGaAsP' }
        ]
      }
    ]
  });
})();
