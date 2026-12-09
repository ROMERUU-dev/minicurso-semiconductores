(function () {
  const R = String.raw;
  registrarGuia('s07', {
    preguntas: [
      // ---------- T31: recombinación ----------
      { tipo: 'abierta', guia: 'T31', texto: R`¿Qué nombre recibe el proceso por el cual se aniquila un par electrón-hueco?`,
        modelo: R`<b>Recombinación.</b> Un electrón de la banda de conducción ocupa un hueco de la banda de valencia y los dos dejan de ser portadores libres. La energía (≈ Eg) sale como un fotón (recombinación radiativa) o se entrega a la red como calor (no radiativa). Es el proceso inverso de la generación; en equilibrio las dos tasas son iguales.` },
      { tipo: 'vf', guia: 'T31', texto: R`En equilibrio térmico no hay recombinación de pares, porque las concentraciones de electrones y huecos no cambian con el tiempo.`, respuesta: false,
        explicacion: R`Falso: sí hay recombinación, pero la generación térmica la compensa exactamente (\(g_i = \alpha_r n_0 p_0 = \alpha_r n_i^2\)). Las concentraciones no cambian porque las dos tasas son iguales, no porque sean cero.` },

      // ---------- T32: directa e indirecta ----------
      { tipo: 'abierta', guia: 'T32', texto: R`¿Qué es la recombinación directa e indirecta?`,
        modelo: R`<b>Directa</b> (banda a banda): un electrón de la banda de conducción cae directamente a un hueco de la banda de valencia, sin cambiar su momento, y la energía sale como un fotón de ≈ Eg. Domina en materiales de brecha directa, como el GaAs. <b>Indirecta</b>: en materiales de brecha indirecta (Si, Ge) el electrón tendría que cambiar de momento y la transición banda a banda es muy poco probable; la recombinación pasa entonces por niveles dentro de la brecha (impurezas o defectos), en pasos, y la energía se entrega a la red como calor (fonones).` },
      { tipo: 'vf', guia: 'T32', texto: R`En el GaAs la recombinación directa es la dominante y emite luz; por eso se usa en LEDs y láseres.`, respuesta: true,
        explicacion: R`Verdadero: el GaAs es de brecha directa (el mínimo de la banda de conducción y el máximo de la de valencia están en el mismo k), así que la recombinación banda a banda es probable y radiativa.` },

      // ---------- T33: recombinación a través de niveles en la brecha ----------
      { tipo: 'abierta', guia: 'T33', texto: R`La recombinación puede ser directa o indirecta. Explique la recombinación a través de trampas (niveles dentro de la banda prohibida).`,
        modelo: R`Una impureza o un defecto crea un nivel \(E_r\) dentro de la banda prohibida. El nivel captura primero un portador de un tipo (por ejemplo, un hueco: su electrón baja a la banda de valencia) y después uno del tipo opuesto (un electrón de la banda de conducción). Al final el nivel queda como empezó y un par desapareció; la energía se entrega a la red como calor, en pasos. En rigor, a un nivel que hace esto se le llama <b>centro de recombinación</b>; funciona mejor si es profundo, cerca de la mitad de la brecha. Es el mecanismo principal en Si y Ge.` },
      { tipo: 'vf', guia: 'T33', texto: R`Después de recombinar un par a través de un nivel en la banda prohibida, ese nivel queda en el mismo estado en que empezó y puede recombinar otro par.`, respuesta: true,
        explicacion: R`Verdadero: captura un portador y luego al opuesto; el balance es un par menos y el nivel sin cambio. Por eso unos pocos centros bastan para controlar el tiempo de vida.` },

      // ---------- T40: cuasi-Fermi ----------
      { tipo: 'abierta', guia: 'T40', texto: R`¿Qué son los niveles cuasi-Fermi?`,
        modelo: R`Fuera del equilibrio (por ejemplo, con luz) hay portadores en exceso y ya no se cumple \(np = n_i^2\), así que un solo nivel de Fermi no describe a los dos tipos de portadores. Se definen dos niveles, \(F_n\) para los electrones y \(F_p\) para los huecos, tales que \[ n = n_i\,e^{(F_n-E_i)/kT}, \qquad p = n_i\,e^{(E_i-F_p)/kT}. \] En equilibrio \(F_n = F_p = E_F\). Su separación mide qué tan lejos del equilibrio está el material: \(np = n_i^2 e^{(F_n-F_p)/kT}\).` },
      { tipo: 'vf', guia: 'T40', texto: R`Con portadores en exceso se cumple \(np = n_i^2\,e^{(F_n-F_p)/kT}\), así que bajo iluminación \(F_n\) queda arriba de \(F_p\).`, respuesta: true,
        explicacion: R`Verdadero: al multiplicar las dos expresiones, \(np = n_i^2 e^{(F_n-E_i)/kT}e^{(E_i-F_p)/kT}\). Con luz \(np > n_i^2\), así que \(F_n - F_p > 0\).` },
      { tipo: 'vf', guia: 'T40', texto: R`Los niveles cuasi-Fermi sólo se definen para los portadores minoritarios; los mayoritarios conservan el nivel de Fermi de equilibrio.`, respuesta: false,
        explicacion: R`Falso: se definen los dos, \(F_n\) y \(F_p\). En bajo nivel de inyección el cuasi-Fermi de los mayoritarios queda casi donde estaba \(E_F\), pero se mueve un poco (en el Ejemplo 4-3, de 0.228 a 0.233 eV sobre \(E_i\)).` },

      // ---------- T63: fotoconductividad ----------
      { tipo: 'abierta', guia: 'T63', texto: R`Defina fotoconductividad.`,
        modelo: R`Es el aumento de la conductividad de un semiconductor cuando absorbe fotones con \(h\nu \ge E_g\): cada fotón absorbido crea un par electrón-hueco, y esos portadores en exceso conducen. En estado estable \(\Delta\sigma = q\,g_{op}(\tau_n\mu_n + \tau_p\mu_p)\). Al apagar la luz el exceso se recombina y σ regresa a su valor de oscuridad.` },
      { tipo: 'vf', guia: 'T63', texto: R`La fotoconductividad se debe a que la luz absorbida aumenta la movilidad de los portadores.`, respuesta: false,
        explicacion: R`Falso: la luz aumenta la <b>concentración</b> de portadores (crea pares), no su movilidad: \(\Delta\sigma = q(\delta n\,\mu_n + \delta p\,\mu_p)\).` },

      // ---------- T64: fluorescencia y fosforescencia ----------
      { tipo: 'abierta', guia: 'T64', texto: R`¿Cuál es la diferencia entre fluorescencia y fosforescencia?`,
        modelo: R`La rapidez de la emisión. En la <b>fluorescencia</b> la luz sale casi de inmediato (tiempos de ~10⁻⁸ s) y se apaga en cuanto se quita la excitación. En la <b>fosforescencia</b> la emisión se retrasa y sigue después de quitar la excitación (segundos o más), porque hay trampas que retienen a los portadores y los sueltan poco a poco.` },
      { tipo: 'vf', guia: 'T64', texto: R`La fosforescencia continúa después de quitar la excitación porque hay trampas que retienen a los portadores excitados y los liberan poco a poco.`, respuesta: true,
        explicacion: R`Verdadero: cada portador atrapado tiene que ser reexcitado a su banda antes de recombinarse, y eso retrasa la emisión.` },

      // ---------- T65: tipos de luminiscencia ----------
      { tipo: 'abierta', guia: 'T65', texto: R`Mencione 3 tipos de luminiscencia y una característica de cada uno.`,
        modelo: R`Se clasifican por cómo se excitan los portadores: <b>fotoluminiscencia</b>, por absorción de fotones; <b>catodoluminiscencia</b>, por bombardeo con un haz de electrones de alta energía (como en los tubos de rayos catódicos); <b>electroluminiscencia</b>, por una corriente o un campo eléctrico (por ejemplo, el LED). Fluorescencia y fosforescencia no son tipos de excitación: describen qué tan rápido se emite la luz y son subtipos de la fotoluminiscencia.`,
        nota: R`La guía ponía fluorescencia, fosforescencia y electroluminiscencia. Fluorescencia y fosforescencia son subtipos de la fotoluminiscencia según la rapidez de la emisión, no tipos de luminiscencia según la excitación.` },
      { tipo: 'opcion', guia: 'T65', texto: R`¿Cuál de estos NO es un tipo de luminiscencia según la forma de excitar a los portadores?`,
        opciones: ['Fosforescencia', 'Fotoluminiscencia', 'Catodoluminiscencia', 'Electroluminiscencia'],
        correcta: 0, explicacion: R`La fosforescencia describe una emisión retardada (por trampas), no una forma de excitación. Los tres tipos según la excitación son foto-, cátodo- y electroluminiscencia.` },

      // ---------- T86: luminiscencia ----------
      { tipo: 'abierta', guia: 'T86', texto: R`¿Qué es la luminiscencia?`,
        modelo: R`Es la emisión de luz que ocurre cuando portadores excitados (fuera de equilibrio) regresan a estados de menor energía recombinándose de forma radiativa. En un semiconductor el fotón emitido tiene ≈ Eg (o la energía de una transición con un nivel de impureza). No es radiación térmica como la incandescencia: es un proceso «frío». Según cómo se excitan los portadores hay foto-, cátodo- y electroluminiscencia.`,
        nota: R`La guía decía sólo «propiedad general de emisión de luz», lo que incluiría también a un cuerpo incandescente. Lo que la distingue es que la luz sale de la recombinación radiativa de portadores excitados.` },
      { tipo: 'vf', guia: 'T86', texto: R`La luz de un filamento incandescente es un ejemplo de luminiscencia.`, respuesta: false,
        explicacion: R`Falso: la incandescencia es radiación térmica de un cuerpo caliente. La luminiscencia es emisión por recombinación radiativa de portadores excitados, sin necesidad de calentar.` },

      // ---------- T87: fotoluminiscencia ----------
      { tipo: 'abierta', guia: 'T87', texto: R`Defina fotoluminiscencia.`,
        modelo: R`Luminiscencia en la que los portadores se excitan por absorción de fotones: la luz crea pares (o excita portadores a niveles de impureza) y, al recombinarse de forma radiativa, emiten fotones. La luz emitida tiene ≈ Eg aunque la que excita traiga más energía (el sobrante se pierde como calor). Puede ser fluorescente (emisión casi inmediata) o fosforescente (retardada por trampas).` },
      { tipo: 'vf', guia: 'T87', texto: R`En la fotoluminiscencia de un semiconductor, la luz emitida suele tener una longitud de onda mayor o igual que la de la luz que lo excita.`, respuesta: true,
        explicacion: R`Verdadero: el fotón emitido tiene ≈ Eg, que es igual o menor que la energía del fotón absorbido (hν ≥ Eg). Menos energía significa mayor λ = 1.24/E.` },

      // ---------- T88: catodoluminiscencia ----------
      { tipo: 'abierta', guia: 'T88', texto: R`Defina catodoluminiscencia.`,
        modelo: R`Luminiscencia en la que los portadores se excitan bombardeando el material con un haz de electrones de alta energía, como en los tubos de rayos catódicos de televisores y osciloscopios antiguos. Los electrones del haz crean pares electrón-hueco que, al recombinarse, emiten luz.` },

      // ---------- T89: electroluminiscencia ----------
      { tipo: 'abierta', guia: 'T89', texto: R`Defina electroluminiscencia.`,
        modelo: R`Luminiscencia en la que los portadores se excitan con una corriente o un campo eléctrico. El ejemplo típico es el LED: en polarización directa la unión p-n inyecta portadores en exceso, que se recombinan de forma radiativa y emiten fotones de ≈ Eg.` },
      { tipo: 'vf', guia: 'T89', texto: R`Un LED emite por electroluminiscencia: la corriente en polarización directa inyecta portadores en exceso que se recombinan de forma radiativa.`, respuesta: true,
        explicacion: R`Verdadero: la excitación es eléctrica (corriente), y la luz sale de la recombinación de los portadores inyectados.` },

      // ---------- T90: fotoconductividad (origen de los portadores) ----------
      { tipo: 'abierta', guia: 'T90', texto: R`¿Qué es la fotoconductividad?`,
        modelo: R`Es el incremento de la conductividad causado por los portadores en exceso que genera la luz al ser absorbida (generación óptica): cada fotón con \(h\nu \ge E_g\) crea un par electrón-hueco. Los portadores vienen de la <b>absorción</b>, no de la luminiscencia; la luminiscencia es el proceso contrario, en el que los portadores se recombinan y emiten luz.`,
        nota: R`La guía decía que los portadores en exceso «provienen de luminiscencia». Es al revés: vienen de la absorción de fotones; la luminiscencia es emisión y más bien hace desaparecer portadores.` },
      { tipo: 'vf', guia: 'T90', texto: R`En la fotoconductividad, los portadores en exceso provienen de la luminiscencia del material.`, respuesta: false,
        explicacion: R`Falso: provienen de la generación óptica, es decir, de la absorción de fotones con hν ≥ Eg. La luminiscencia es emisión de luz por recombinación: consume portadores, no los crea.` },

      // ---------- T91: trampa ----------
      { tipo: 'abierta', guia: 'T91', texto: R`¿Qué es una trampa?`,
        modelo: R`Un nivel de energía localizado dentro de la banda prohibida, creado por impurezas o defectos de la red, que captura un portador y lo retiene un tiempo, pero lo más probable es que lo vuelva a emitir (térmicamente) a su banda antes de que llegue un portador del tipo opuesto. Así sólo retrasa la recombinación. Suelen ser niveles cercanos a una banda. Si en cambio lo más probable es capturar al portador opuesto, el nivel es un centro de recombinación.`,
        nota: R`La guía terminaba diciendo que la trampa «sirve como centro de recombinación», lo que contradice su propia respuesta a la T92: una trampa reemite al portador; el que aniquila el par es el centro de recombinación.` },
      { tipo: 'vf', guia: 'T91', texto: R`Los niveles de trampa en la banda prohibida sólo los crean las impurezas; los defectos de la red no generan niveles dentro de la brecha.`, respuesta: false,
        explicacion: R`Falso: los defectos de la red (vacancias, dislocaciones, la propia superficie) también crean niveles en la banda prohibida que pueden atrapar portadores.` },

      // ---------- T92: trampa contra centro de recombinación ----------
      { tipo: 'abierta', guia: 'T92', texto: R`¿Cuál es la diferencia entre una trampa y un centro de recombinación?`,
        modelo: R`Lo que es más probable que pase después de que el nivel captura un portador. En una <b>trampa</b>, lo más probable es que el portador sea reexcitado (térmicamente) a su banda: sólo se retrasa la recombinación. En un <b>centro de recombinación</b>, lo más probable es que el nivel capture después a un portador del tipo opuesto: el par se aniquila. Los niveles profundos (cerca de la mitad de la brecha) tienden a ser centros de recombinación; los cercanos a una banda, trampas.` },
      { tipo: 'opcion', guia: 'T92', texto: R`Un nivel dentro de la banda prohibida acaba de capturar un electrón. ¿Qué lo hace un centro de recombinación y no una trampa?`,
        opciones: [R`Que lo más probable sea que después capture un hueco`, R`Que lo más probable sea que reemita el electrón a la banda de conducción`, R`Que esté muy cerca de la banda de conducción`, R`Que al capturar el electrón emita un fotón de energía Eg`],
        correcta: 0, explicacion: R`El centro de recombinación aniquila el par porque captura al portador opuesto. Reemitir el electrón es lo que hace una trampa, y estar cerca de una banda favorece justamente la reemisión.` },

      // ---------- T93: atrapamiento temporal ----------
      { tipo: 'abierta', guia: 'T93', texto: R`Defina una trampa temporal (atrapamiento temporal).`,
        modelo: R`Es cuando un portador capturado por un nivel en la brecha es reexcitado a su banda (por energía térmica) antes de que llegue un portador opuesto, así que no hay recombinación. El portador vuelve a estar libre y a conducir; el efecto neto es que su recombinación se retrasa. Es lo que alarga la fosforescencia y puede hacer lento el decaimiento de la fotoconductividad.` },
      { tipo: 'vf', guia: 'T93', texto: R`Un portador que cae en una trampa y es reemitido a su banda sigue siendo un portador en exceso, y puede recombinarse más tarde en otro lugar.`, respuesta: true,
        explicacion: R`Verdadero: el atrapamiento temporal no aniquila nada; el portador sólo estuvo retenido un tiempo, y por eso la recombinación se retrasa.` },

      // ---------- T95: dispositivos fotoconductores ----------
      { tipo: 'abierta', guia: 'T95', texto: R`¿Qué son los dispositivos fotoconductores?`,
        modelo: R`Dispositivos cuya resistencia <b>baja</b> al iluminarlos, porque la luz absorbida genera portadores en exceso y aumenta la conductividad (fotoconductividad). El ejemplo típico es la fotorresistencia (LDR): de CdS para luz visible, de Ge o InSb para infrarrojo. Se usan como detectores de luz. Un tiempo de vida largo los hace más sensibles pero más lentos.` },
      { tipo: 'vf', guia: 'T95', texto: R`La resistencia de una fotorresistencia aumenta cuando se ilumina, porque la luz calienta el material.`, respuesta: false,
        explicacion: R`Falso: la luz con \(h\nu \ge E_g\) genera pares y la conductividad sube, así que la resistencia <b>baja</b>.` }
    ],
    actividades: []
  });
})();
