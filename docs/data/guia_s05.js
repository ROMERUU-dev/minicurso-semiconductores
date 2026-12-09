(function () {
  const R = String.raw;

  registrarGuia('s05', {
    preguntas: [
      // ---------- Intrínseco, extrínseco y dopantes ----------
      { tipo: 'abierta', guia: 'T11', texto: R`¿Cuál es la diferencia entre un semiconductor intrínseco y uno extrínseco?`,
        modelo: R`Un semiconductor <b>intrínseco</b> es un cristal puro, sin impurezas que importen: sus portadores salen sólo de la generación térmica de pares electrón-hueco, así que \(n_0 = p_0 = n_i\). Uno <b>extrínseco</b> está dopado a propósito con donadores o aceptores; sus portadores vienen sobre todo de las impurezas ionizadas, de modo que \(n_0 \neq p_0\) (tipo n o tipo p), aunque en equilibrio se sigue cumpliendo \(n_0 p_0 = n_i^2\).` },
      { tipo: 'vf', guia: 'T11', texto: R`Un semiconductor extrínseco puede llegar a comportarse como intrínseco si la temperatura es lo bastante alta.`, respuesta: true,
        explicacion: R`Verdadero: nᵢ crece exponencialmente con T; cuando supera al dopaje neto, los portadores térmicos dominan (región intrínseca). En Si con Nd = 10¹⁵ cm⁻³ pasa arriba de ~500 K.` },

      { tipo: 'abierta', guia: 'T13', texto: R`¿Cuáles son los «4 portadores de carga» en un semiconductor extrínseco?`,
        modelo: R`Portadores, es decir cargas <b>móviles</b> que conducen, sólo hay dos: los electrones de la banda de conducción y los huecos de la banda de valencia. Las otras dos especies cargadas son los donadores ionizados \(N_d^+\) y los aceptores ionizados \(N_a^-\): son iones <b>fijos</b> en la red y no conducen, pero sí cuentan en la neutralidad de carga \(p_0 + N_d^+ = n_0 + N_a^-\).`,
        nota: R`La guía respondía «iones positivos, iones negativos, huecos y electrones» como si los cuatro fueran portadores; los iones de dopante son cargas fijas: entran en el balance de carga, pero no transportan corriente.` },
      { tipo: 'vf', guia: 'T13', texto: R`En un semiconductor extrínseco hay cuatro tipos de portadores de carga: electrones, huecos, donadores ionizados y aceptores ionizados.`, respuesta: false,
        explicacion: R`Falso: portadores sólo son electrones y huecos. Nd⁺ y Na⁻ son cargas fijas en la red: cuentan en la neutralidad, pero no conducen.` },

      { tipo: 'abierta', guia: 'T14', texto: R`¿Qué elementos químicos son dopantes tipo n y tipo p para el Si, y por qué?`,
        modelo: R`<b>Tipo n:</b> P, As y Sb (columna V). Tienen cinco electrones de valencia: cuatro forman los enlaces con el Si y el quinto queda débilmente ligado (≈0.04–0.05 eV), así que a temperatura ambiente pasa a la banda de conducción. <b>Tipo p:</b> B, Al, Ga e In (columna III). Sólo tienen tres electrones de valencia: un enlace queda incompleto, el átomo acepta un electrón de la banda de valencia y deja un hueco.` },
      { tipo: 'vf', guia: 'T14', texto: R`El indio es un aceptor en Si, aunque su nivel queda bastante más lejos de Ev (≈0.16 eV) que el del boro (≈0.045 eV).`, respuesta: true,
        explicacion: R`Verdadero: el In es columna III, así que es aceptor; sólo que es un aceptor más profundo que el B (Streetman fig. 3-12) y a 300 K se ioniza menos.` },

      { tipo: 'abierta', guia: 'T15', texto: R`¿Qué nombre reciben los niveles de energía que las impurezas tipo n y tipo p generan dentro de la banda prohibida? Especifique cuál es cuál.`,
        modelo: R`Las impurezas tipo n crean <b>niveles donadores</b> \(E_d\), justo debajo de \(E_c\): a 0 K están ocupados y, al ionizarse, ceden su electrón a la banda de conducción. Las tipo p crean <b>niveles aceptores</b> \(E_a\), justo arriba de \(E_v\): a 0 K están vacíos y, al ionizarse, toman un electrón de la banda de valencia y dejan un hueco.` },
      { tipo: 'vf', guia: 'T15', texto: R`A 0 K los niveles aceptores de un Si tipo p están vacíos, y al subir la temperatura se van ocupando con electrones tomados de la banda de valencia.`, respuesta: true,
        explicacion: R`Verdadero: Ea está apenas arriba de Ev; con poca energía térmica un electrón de valencia sube a Ea, el aceptor queda como Na⁻ y en la banda de valencia queda un hueco.` },

      { tipo: 'abierta', guia: 'T16', texto: R`¿Qué es un dopaje anfotérico?`,
        modelo: R`Es el de una impureza que puede actuar como donador o como aceptor según el sitio de la red que ocupe. Ejemplo: el Si en GaAs. En un sitio de Ga (columna III) al Si le sobra un electrón y es donador; en un sitio de As (columna V) le falta uno y es aceptor.` },
      { tipo: 'vf', guia: 'T16', texto: R`Que un dopante anfotérico actúe como donador o como aceptor depende de la temperatura de operación del material.`, respuesta: false,
        explicacion: R`Falso: depende del sitio de la red que ocupe (por ejemplo, Si en sitio de Ga es donador y en sitio de As es aceptor), no de la temperatura.` },

      { tipo: 'abierta', guia: 'T36', texto: R`¿Cuáles son los tipos de dopaje?`,
        modelo: R`<b>Tipo n:</b> con donadores (columna V en Si); los electrones son mayoritarios y \(E_F\) queda arriba de \(E_i\). <b>Tipo p:</b> con aceptores (columna III en Si); los huecos son mayoritarios y \(E_F\) queda abajo de \(E_i\). Si el material tiene de los dos, manda el de mayor concentración (material compensado).` },
      { tipo: 'vf', guia: 'T36', texto: R`Un semiconductor tipo p tiene muchos más huecos que electrones y, aun así, en conjunto es eléctricamente neutro.`, respuesta: true,
        explicacion: R`Verdadero: la carga de los huecos la compensan los aceptores ionizados Na⁻ (fijos): \(p_0 + N_d^+ = n_0 + N_a^-\).` },

      // ---------- Fermi–Dirac y nivel de Fermi ----------
      { tipo: 'abierta', guia: 'T17', texto: R`¿Qué nos dice la distribución de Fermi–Dirac?`,
        modelo: R`\(f(E) = \dfrac{1}{1+e^{(E-E_F)/kT}}\) es la <b>probabilidad de que un estado disponible de energía E esté ocupado por un electrón</b> en equilibrio a la temperatura T (y \(1-f\), la de que esté vacío). Vale exactamente ½ en \(E = E_F\) a cualquier T; a 0 K es un escalón (todo lleno abajo de \(E_F\), todo vacío arriba) y al subir T la transición se suaviza, simétrica alrededor de \(E_F\). Multiplicada por la densidad de estados N(E) da cuántos electrones hay a cada energía.`,
        nota: R`La guía respondía «es la energía máxima que tiene un electrón a 0 K»: eso intenta definir el nivel de Fermi (y sólo vale en metales). La función de Fermi–Dirac no es una energía, es una probabilidad de ocupación.` },
      { tipo: 'vf', guia: 'T17', texto: R`La función de Fermi–Dirac no da una energía: da, para cada energía E, la probabilidad de que un estado disponible a esa energía esté ocupado por un electrón.`, respuesta: true,
        explicacion: R`Verdadero: f(E) es una probabilidad entre 0 y 1. La energía característica que aparece en ella es EF, donde f = ½.` },

      { tipo: 'abierta', guia: 'T41', texto: R`¿Cuál es la función de distribución de Fermi–Dirac?`,
        modelo: R`\[ f(E) = \frac{1}{1 + e^{(E - E_F)/kT}} \] E es la energía del estado, \(E_F\) el nivel de Fermi, k = 8.62×10⁻⁵ eV/K la constante de Boltzmann y T la temperatura absoluta. f(E) es la probabilidad de que el estado esté ocupado; \(1 - f(E)\), la de que esté vacío (hueco). Si \(E - E_F \gtrsim 3kT\) se aproxima por \(e^{-(E-E_F)/kT}\) (Boltzmann).` },
      { tipo: 'opcion', guia: 'T41', texto: R`¿Cuál es la función de distribución de Fermi–Dirac?`,
        opciones: [R`\(f(E) = \dfrac{1}{1 + e^{(E - E_F)/kT}}\)`, R`\(f(E) = \dfrac{1}{1 + e^{(E_F - E)/kT}}\)`, R`\(f(E) = \dfrac{1}{e^{(E - E_F)/kT} - 1}\)`, R`\(f(E) = e^{-(E - E_F)/kT}\)`],
        correcta: 0,
        explicacion: R`La segunda es \(1 - f(E)\) (probabilidad de que el estado esté vacío); la tercera es la distribución de Bose–Einstein; la cuarta es sólo la aproximación de Boltzmann, válida si E − EF ≫ kT.` },
      { tipo: 'vf', guia: 'T41', texto: R`Al aumentar la temperatura, la probabilidad de que esté ocupado un estado 0.1 eV arriba de EF disminuye.`, respuesta: false,
        explicacion: R`Falso: aumenta. Al subir T la cola de f(E) se ensancha: \(1/(1+e^{0.1/kT})\) pasa de 0.021 a 300 K a 0.052 a 400 K.` },

      { tipo: 'abierta', guia: 'T58', texto: R`¿Qué es el nivel de Fermi?`,
        modelo: R`Es la energía a la que la probabilidad de ocupación de un estado es exactamente ½ en equilibrio térmico, a cualquier temperatura: \(f(E_F) = 1/2\). En un <b>metal</b> coincide, a 0 K, con la energía del electrón más energético. En un <b>semiconductor</b> no: \(E_F\) está dentro de la brecha, donde no hay estados, y a 0 K el electrón de mayor energía está en \(E_v\). Su posición respecto a \(E_i\) indica el tipo: arriba en tipo n, abajo en tipo p.`,
        nota: R`La guía agregaba «es la energía máxima que tiene un electrón dentro de un material a 0 K»; eso sólo vale en metales. En un semiconductor EF cae en la brecha, donde no hay electrones.` },
      { tipo: 'vf', guia: 'T58', texto: R`En un semiconductor a 0 K, el nivel de Fermi coincide con la energía del electrón más energético.`, respuesta: false,
        explicacion: R`Falso: eso pasa en un metal. En un semiconductor EF está dentro de la banda prohibida (donde no hay estados) y a 0 K el electrón más energético está en el tope de la banda de valencia, Ev.` },

      { tipo: 'abierta', guia: 'T22', texto: R`¿Cuál es la probabilidad de que un electrón tenga la energía Eᵢ?`,
        modelo: R`Es la ocupación \(f(E_i) = 1/\left(1+e^{(E_i-E_F)/kT}\right)\). Vale 50 % <b>sólo si el material es intrínseco</b> (\(E_F = E_i\)). En un tipo n, \(E_F\) está arriba de \(E_i\) y \(f(E_i) > 1/2\); en un tipo p, \(E_F\) está abajo y \(f(E_i) < 1/2\). Además Eᵢ cae en la brecha, donde no hay estados, así que es la ocupación de un estado hipotético. Lo que vale 50 % siempre es la ocupación en \(E_F\).`,
        nota: R`La guía respondía «50 %» sin condición; eso sólo es cierto si el material es intrínseco (EF = Eᵢ). Lo que vale ½ a cualquier dopaje es f(EF).` },
      { tipo: 'vf', guia: 'T22', texto: R`En un Si tipo p, un estado ubicado en Eᵢ tendría una probabilidad de ocupación mayor que 1/2.`, respuesta: false,
        explicacion: R`Falso: en tipo p EF está abajo de Eᵢ, así que \(E_i - E_F > 0\) y \(f(E_i) < 1/2\). Sería mayor que ½ en un tipo n.` },

      { tipo: 'abierta', guia: 'T43', texto: R`En equilibrio no existe discontinuidad ni gradiente en el nivel de Fermi. ¿Cómo se conoce este resultado y qué significa?`,
        modelo: R`Es la <b>condición de equilibrio (invariancia) del nivel de Fermi</b> (Streetman §3.5): en equilibrio térmico \(E_F\) es constante en todo el sistema, \(dE_F/dx = 0\), aunque se junten materiales distintos o el dopaje no sea uniforme. Si \(E_F\) tuviera un salto o una pendiente habría un flujo neto de electrones, es decir, corriente, y el sistema no estaría en equilibrio. Lo que se curva para acomodarlo son las bandas.` },
      { tipo: 'vf', guia: 'T43', texto: R`En una muestra en equilibrio con dopaje no uniforme, las bandas pueden curvarse, pero el nivel de Fermi permanece horizontal.`, respuesta: true,
        explicacion: R`Verdadero: en equilibrio \(dE_F/dx = 0\). El dopaje variable cambia la distancia Ec − EF de punto a punto, así que lo que se inclina son Ec, Ev y Eᵢ.` },

      // ---------- Densidad de estados ----------
      { tipo: 'vf', guia: 'T19', texto: R`La densidad de estados electrónicos en la banda de valencia aumenta a medida que aumenta la energía del electrón.`, respuesta: false,
        explicacion: R`Falso: \(N(E) \propto \sqrt{E_v - E}\). Vale cero en Ev y crece al <b>bajar</b> en energía, hacia dentro de la banda de valencia.`,
        nota: R`La guía lo daba como verdadero; es al revés: en la banda de valencia hay más estados a menor energía (la propia guía lo dice bien en la T68).` },
      { tipo: 'vf', guia: 'T20', texto: R`La densidad de estados electrónicos en la banda de conducción aumenta a medida que aumenta la energía del electrón.`, respuesta: true,
        explicacion: R`Verdadero: \(N(E) \propto \sqrt{E - E_c}\); vale cero en Ec y crece al subir en energía.`,
        nota: R`La guía lo daba como falso; la densidad de estados de la banda de conducción sí crece con la energía (la propia guía lo dice bien en la T69).` },
      { tipo: 'vf', guia: 'T68', texto: R`En la banda de valencia, a menor energía del electrón hay más estados disponibles.`, respuesta: true,
        explicacion: R`Verdadero: \(N(E) \propto \sqrt{E_v - E}\) crece al alejarse de Ev hacia abajo.` },
      { tipo: 'vf', guia: 'T69', texto: R`En la banda de conducción, a mayor energía del electrón hay más estados disponibles.`, respuesta: true,
        explicacion: R`Verdadero: \(N(E) \propto \sqrt{E - E_c}\) crece al alejarse de Ec hacia arriba.` },
      { tipo: 'vf', guia: 'T69', texto: R`Como la densidad de estados crece al subir en la banda de conducción, la mayoría de los electrones de conducción están lejos del borde Ec.`, respuesta: false,
        explicacion: R`Falso: el número de electrones es N(E)·f(E), y f(E) cae exponencialmente arriba de Ec. El producto tiene su máximo a kT/2 arriba de Ec, así que casi todos están a unos pocos kT del borde.` },

      // ---------- Concentraciones ----------
      { tipo: 'vf', guia: 'T67', texto: R`La función de distribución de Fermi puede usarse para calcular las concentraciones de electrones y de huecos.`, respuesta: true,
        explicacion: R`Verdadero: \(n_0 = \int N(E)\,f(E)\,dE\) sobre la banda de conducción y \(p_0 = \int N(E)\,[1-f(E)]\,dE\) sobre la de valencia.` },

      { tipo: 'abierta', guia: 'T38', texto: R`¿Cómo se calcula la concentración de portadores en la banda de conducción?`,
        modelo: R`Se suma sobre toda la banda la densidad de estados por la probabilidad de ocupación, \(n_0 = \int_{E_c}^{\infty} N(E)\,f(E)\,dE\). Con \(N(E) \propto \sqrt{E - E_c}\) y la aproximación de Boltzmann queda \[ n_0 = N_c\, e^{-(E_c - E_F)/kT}, \qquad N_c = 2\left(\frac{2\pi m_n^* kT}{h^2}\right)^{3/2} \] \(N_c\) es la densidad efectiva de estados de la banda de conducción (≈2.8×10¹⁹ cm⁻³ en Si a 300 K), \(m_n^*\) la masa efectiva de densidad de estados de los electrones y h la constante de Planck.` },
      { tipo: 'vf', guia: 'T38', texto: R`La densidad efectiva de estados Nc de la banda de conducción es una constante del material que no depende de la temperatura.`, respuesta: false,
        explicacion: R`Falso: \(N_c = 2(2\pi m_n^* kT/h^2)^{3/2}\) crece como \(T^{3/2}\). El 2.8×10¹⁹ cm⁻³ del Si es su valor a 300 K.` },

      { tipo: 'abierta', guia: 'T70', texto: R`¿Cómo se calcula la concentración de electrones y huecos en un material intrínseco?`,
        modelo: R`En un intrínseco \(n_0 = p_0 = n_i\). Al multiplicar \(n_0 = N_c e^{-(E_c-E_F)/kT}\) por \(p_0 = N_v e^{-(E_F-E_v)/kT}\) se cancela \(E_F\) y queda \[ n_i = \sqrt{N_c N_v}\; e^{-E_g/2kT} \] con \(N_c\) y \(N_v\) las densidades efectivas de estados (ambas ∝ \(T^{3/2}\)) y \(E_g\) la brecha. Para el Si da del orden de 10¹⁰ cm⁻³; el libro usa nᵢ = 1.5×10¹⁰ cm⁻³ a 300 K.` },
      { tipo: 'opcion', guia: 'T70', texto: R`La concentración intrínseca de portadores es:`,
        opciones: [R`\(n_i = \sqrt{N_c N_v}\; e^{-E_g/2kT}\)`, R`\(n_i = \sqrt{N_c N_v}\; e^{-E_g/kT}\)`, R`\(n_i = N_c N_v\; e^{-E_g/kT}\)`, R`\(n_i = N_c N_v\; e^{-E_g/2kT}\)`],
        correcta: 0,
        explicacion: R`\(n_0 p_0 = N_c N_v e^{-E_g/kT}\) es \(n_i^2\), no \(n_i\) (por eso la tercera es una trampa). Al sacar raíz queda \(\sqrt{N_cN_v}\) y el exponente se parte a la mitad: \(E_g/2kT\).` },
      { tipo: 'vf', guia: 'T70', texto: R`En un semiconductor intrínseco, \(n_i = \sqrt{N_c N_v}\; e^{-E_g/kT}\).`, respuesta: false,
        explicacion: R`Falso: el exponente es \(-E_g/2kT\). La expresión con \(e^{-E_g/kT}\) corresponde a \(n_i^2 = N_cN_v e^{-E_g/kT}\).` },

      { tipo: 'abierta', guia: 'T71', texto: R`Escriba las concentraciones de huecos y electrones en equilibrio térmico.`,
        modelo: R`\[ n_0 = N_c\, e^{-(E_c - E_F)/kT}, \qquad p_0 = N_v\, e^{-(E_F - E_v)/kT}, \qquad n_0 p_0 = n_i^2 \] \(N_c\) y \(N_v\) son las densidades efectivas de estados (2.8×10¹⁹ y 1.04×10¹⁹ cm⁻³ en Si a 300 K), \(E_c\) y \(E_v\) los bordes de banda y \(E_F\) el nivel de Fermi. Valen mientras el material no sea degenerado (\(E_F\) a más de ~3kT de las bandas).` },
      { tipo: 'vf', guia: 'T71', texto: R`En equilibrio, si el nivel de Fermi se acerca a Ec, n₀ aumenta y p₀ disminuye de tal forma que su producto no cambia.`, respuesta: true,
        explicacion: R`Verdadero: n₀ crece como \(e^{E_F/kT}\) y p₀ decrece como \(e^{-E_F/kT}\); en el producto EF se cancela y queda \(n_i^2\).` },

      { tipo: 'abierta', guia: 'T94', texto: R`Escriba la concentración de portadores en términos del nivel de Fermi.`,
        modelo: R`Midiendo las energías desde el nivel intrínseco \(E_i\): \[ n_0 = n_i\, e^{(E_F - E_i)/kT}, \qquad p_0 = n_i\, e^{(E_i - E_F)/kT} \] Si \(E_F\) está arriba de \(E_i\), n₀ > nᵢ (tipo n); si está abajo, p₀ > nᵢ (tipo p). Despejando, \(E_F - E_i = kT\ln(n_0/n_i)\).` },
      { tipo: 'opcion', guia: 'T94', texto: R`En términos del nivel de Fermi y del nivel intrínseco, la concentración de electrones en equilibrio es:`,
        opciones: [R`\(n_0 = n_i\, e^{(E_F - E_i)/kT}\)`, R`\(n_0 = n_i\, e^{(E_i - E_F)/kT}\)`, R`\(n_0 = N_c\, e^{(E_F - E_i)/kT}\)`, R`\(n_0 = n_i^2\, e^{(E_F - E_i)/kT}\)`],
        correcta: 0,
        explicacion: R`Con EF arriba de Eᵢ (tipo n) n₀ debe ser mayor que nᵢ, así que el exponente es \((E_F - E_i)/kT\). La segunda es p₀; las otras dos tienen mal el prefactor.` },
      { tipo: 'vf', guia: 'T94', texto: R`A 300 K, cada vez que EF sube unos 0.06 eV respecto a Eᵢ, n₀ aumenta unas 10 veces.`, respuesta: true,
        explicacion: R`Verdadero: para multiplicar n₀ por 10 hace falta \(\Delta E_F = kT\ln 10 = 0.0259 \times 2.30 = 0.060\) eV.` },

      // ---------- Temperatura ----------
      { tipo: 'vf', guia: 'T73', texto: R`En un semiconductor intrínseco, la concentración de portadores nᵢ queda determinada por completo por la temperatura (para un material dado, con su Eg).`, respuesta: true,
        explicacion: R`Verdadero: \(n_i = \sqrt{N_cN_v}\,e^{-E_g/2kT}\); fijado el material (Eg, masas efectivas), sólo queda T, y la dependencia es exponencial.` },
      { tipo: 'vf', guia: 'T73', texto: R`Al calentar un Si intrínseco de 300 K a 400 K, su nᵢ aproximadamente se duplica.`, respuesta: false,
        explicacion: R`Falso: \(n_i \propto T^{3/2} e^{-E_g/2kT}\). Con Eg = 1.11 eV el cociente es \((4/3)^{3/2}\,e^{(1.11/2k)(1/300 - 1/400)} \approx 330\): más de dos órdenes de magnitud.` },

      { tipo: 'abierta', guia: 'T18', texto: R`¿A qué temperatura todos los electrones de los niveles de impureza se donan a la banda de conducción?`,
        modelo: R`No hay una temperatura única: depende de la concentración de donadores y de su energía de ionización. Para Si con Nd ≈ 10¹⁵ cm⁻³ (Streetman fig. 3-18), desde unos <b>100 K</b> prácticamente todos los donadores están ionizados y n₀ ≈ Nd (región extrínseca); abajo de eso parte de los electrones siguen «congelados» en los donadores. Con más dopaje o con un donador más profundo hace falta más temperatura.`,
        nota: R`La guía respondía «a 100 K» como si fuera universal; ese valor corresponde a Si con Nd ≈ 10¹⁵ cm⁻³ y cambia con el dopaje y la energía de ionización.` },
      { tipo: 'vf', guia: 'T18', texto: R`Prácticamente todos los donadores quedan ionizados a partir de unos 100 K, sin importar el tipo de donador ni su concentración.`, respuesta: false,
        explicacion: R`Falso: los ~100 K son para Si con Nd ≈ 10¹⁵ cm⁻³. Con más dopaje o con un donador más profundo, la ionización completa requiere más temperatura.` },

      { tipo: 'abierta', guia: 'T74', texto: R`¿Cuál es la región de ionización?`,
        modelo: R`Es el rango de baja temperatura en el que, al subir T, los donadores se van ionizando y n₀ crece rápidamente hacia Nd (por debajo, los electrones están «congelados» en los donadores). En Si con Nd = 10¹⁵ cm⁻³ se completa cerca de 100 K. Después viene la región extrínseca (n₀ ≈ Nd, casi constante) y, a temperatura alta (≳ 500 K para ese dopaje), la región intrínseca, donde nᵢ supera a Nd.` },
      { tipo: 'vf', guia: 'T74', texto: R`En la región de ionización, n₀ crece al subir la temperatura porque se rompen enlaces Si–Si.`, respuesta: false,
        explicacion: R`Falso: crece porque se ionizan los donadores. A esas temperaturas nᵢ es despreciable; la generación de pares sólo domina en la región intrínseca, a T alta.` },

      // ---------- Compensación y neutralidad ----------
      { tipo: 'abierta', guia: 'T75', texto: R`¿A qué se refiere la compensación?`,
        modelo: R`Un material <b>compensado</b> tiene donadores y aceptores a la vez. Los electrones que sueltan los donadores no van a la banda de conducción sino que ocupan los niveles aceptores, que están más abajo; no es recombinación de pares electrón-hueco: quedan iones fijos de los dos signos. Los portadores netos dependen de la diferencia: si Nd > Na, \(n_0 \approx N_d - N_a\) (tipo n), y al revés para tipo p. Con Nd = Na queda totalmente compensado y \(n_0 = p_0 = n_i\).`,
        nota: R`La guía lo describía como agregar impurezas opuestas «aniquilando por recombinación»; no hay recombinación de pares: los electrones de los donadores pasan a los niveles aceptores.` },
      { tipo: 'vf', guia: 'T75', texto: R`Al compensar un Si tipo n agregándole aceptores, los portadores disminuyen porque los electrones se recombinan con huecos de la banda de valencia.`, respuesta: false,
        explicacion: R`Falso: los electrones de los donadores pasan directamente a los niveles aceptores (Ed → Ea), sin crear ni aniquilar pares. Por eso los portadores netos quedan en |Nd − Na|.` },

      { tipo: 'abierta', guia: 'T76', texto: R`Defina la neutralidad espacial de carga.`,
        modelo: R`En un material uniforme en equilibrio la carga neta en cada punto es cero: las cargas positivas (huecos y donadores ionizados) igualan a las negativas (electrones y aceptores ionizados), \[ p_0 + N_d^+ = n_0 + N_a^- \] Junto con \(n_0 p_0 = n_i^2\), permite calcular n₀ y p₀ para cualquier combinación de dopantes.` },
      { tipo: 'vf', guia: 'T76', texto: R`La neutralidad de carga exige que n₀ = p₀ en todo semiconductor uniforme en equilibrio.`, respuesta: false,
        explicacion: R`Falso: exige \(p_0 + N_d^+ = n_0 + N_a^-\). Los iones fijos también cuentan; n₀ = p₀ sólo si Nd⁺ = Na⁻ (intrínseco o totalmente compensado).` },

      { tipo: 'abierta', guia: 'T77', texto: R`¿Cuál es la relación entre electrones, huecos y las concentraciones de donadores y aceptores?`,
        modelo: R`Es la neutralidad de carga, \(p_0 + N_d^+ = n_0 + N_a^-\). Con ionización total (\(N_d^+ = N_d\), \(N_a^- = N_a\)) y \(p_0 = n_i^2/n_0\) queda una cuadrática cuya solución física es \[ n_0 = \frac{N_d - N_a}{2} + \sqrt{\left(\frac{N_d - N_a}{2}\right)^2 + n_i^2} \] Si \(N_d - N_a \gg n_i\), se reduce a \(n_0 \approx N_d - N_a\) y \(p_0 = n_i^2/n_0\).` },
      { tipo: 'vf', guia: 'T77', texto: R`Si Nd − Na es comparable con nᵢ, ya no se puede usar n₀ ≈ Nd − Na y hay que resolver la neutralidad junto con n₀p₀ = nᵢ².`, respuesta: true,
        explicacion: R`Verdadero: la aproximación n₀ ≈ Nd − Na sólo vale si Nd − Na ≫ nᵢ; si no, los portadores térmicos pesan y se usa la solución completa de la cuadrática.` },

      // ---------- Degeneración ----------
      { tipo: 'abierta', guia: 'T66', texto: R`¿Qué nos dice la condición de degeneración?`,
        modelo: R`Un semiconductor es <b>degenerado</b> cuando está tan dopado (del orden de 10¹⁹ cm⁻³ o más en Si, comparable con Nc o Nv) que \(E_F\) entra a la banda: arriba de \(E_c\) en un n⁺ o abajo de \(E_v\) en un p⁺. Entonces ya no vale la aproximación de Boltzmann (hay que usar la Fermi–Dirac completa) y los niveles de las impurezas, muy juntos, forman una banda que se une con la de conducción (o la de valencia). Los minoritarios son muy pocos, pero no cero.`,
        nota: R`La guía decía que EF «alcanza el valor máximo de la banda de conducción» y que la concentración de huecos es nula: EF apenas entra a la banda (no llega a su máximo) y los minoritarios son poquísimos, pero no cero.` },
      { tipo: 'vf', guia: 'T66', texto: R`En un Si tipo n degenerado la concentración de huecos es exactamente cero.`, respuesta: false,
        explicacion: R`Falso: es muy pequeña, pero nunca cero; siempre hay generación térmica de pares a T > 0.` },
      { tipo: 'vf', guia: 'T66', texto: R`En un Si n⁺ degenerado, el nivel de Fermi queda dentro de la banda de conducción, por encima de Ec.`, respuesta: true,
        explicacion: R`Verdadero: eso es justamente lo que define a un tipo n degenerado; por eso ahí ya no se puede usar la aproximación de Boltzmann.` },

      // ---------- Problemas ----------
      { tipo: 'numerica', guia: 'P10a', texto: R`Una muestra de Si está dopada con fósforo, 8×10¹⁶ cm⁻³. ¿Cuál es la concentración de portadores minoritarios en equilibrio a temperatura ambiente (300 K)?`,
        respuesta: 2.81e3, tolerancia: 0.03, unidades: 'cm⁻³',
        explicacion: R`El P es donador y Nd ≫ nᵢ, todo ionizado a 300 K: n₀ ≈ 8×10¹⁶ cm⁻³. Los minoritarios son huecos: \(p_0 = n_i^2/n_0 = 2.25\times10^{20}/8\times10^{16} = 2.81\times10^{3}\) cm⁻³.` },
      { tipo: 'numerica', guia: 'P10b', texto: R`Para la misma muestra (Si con 8×10¹⁶ cm⁻³ de P, 300 K), ¿a cuántos eV por debajo de Ec está el nivel de Fermi? (Ec − EF)`,
        respuesta: 0.152, tolerancia: 0.05, unidades: 'eV',
        explicacion: R`Con Nc = 2.8×10¹⁹ cm⁻³: \(E_c - E_F = kT\ln(N_c/n_0) = 0.0259\,\ln(350) = 0.0259 \times 5.858 = 0.152\) eV. Otra ruta: \(E_F - E_i = 0.0259\,\ln(8\times10^{16}/1.5\times10^{10}) = 0.401\) eV y, con Eᵢ a la mitad de la brecha, \(E_c - E_F \approx 0.555 - 0.401 = 0.154\) eV. Las rutas difieren ~0.002 eV porque Eᵢ no está exactamente a la mitad y los valores de nᵢ, Nc y Eg no son del todo consistentes entre sí; por eso se acepta ±5 %.` },
      { tipo: 'numerica', guia: 'P11a', texto: R`Una muestra de Si está dopada con arsénico, 10¹⁷ cm⁻³. ¿Cuál es la concentración de portadores minoritarios en equilibrio a temperatura ambiente (300 K)?`,
        respuesta: 2.25e3, tolerancia: 0.03, unidades: 'cm⁻³',
        explicacion: R`El As es donador; n₀ ≈ Nd = 10¹⁷ cm⁻³. Huecos: \(p_0 = n_i^2/n_0 = 2.25\times10^{20}/10^{17} = 2.25\times10^{3}\) cm⁻³.` },
      { tipo: 'numerica', guia: 'P11b', texto: R`Para la misma muestra (Si con 10¹⁷ cm⁻³ de As, 300 K), ¿a cuántos eV por debajo de Ec está el nivel de Fermi? (Ec − EF)`,
        respuesta: 0.146, tolerancia: 0.05, unidades: 'eV',
        explicacion: R`Con Nc: \(E_c - E_F = 0.0259\,\ln(2.8\times10^{19}/10^{17}) = 0.0259 \times 5.635 = 0.146\) eV. Con Eᵢ: \(E_F - E_i = 0.0259\,\ln(10^{17}/1.5\times10^{10}) = 0.407\) eV, y \(E_c - E_F \approx 0.555 - 0.407 = 0.148\) eV. Se aceptan ambas rutas (±5 %).` }
    ],
    actividades: [
      {
        tipo: 'ejemplo',
        titulo: 'Problema 10 de la guía: Si con 8×10¹⁶ cm⁻³ de fósforo',
        enunciado: R`Una muestra de Si está dopada con fósforo, 8×10¹⁶ cm⁻³. (a) ¿Cuál es la concentración de minoritarios en equilibrio a 300 K? (b) ¿Dónde está el nivel de Fermi respecto a Ec?`,
        pasos: [
          R`El P es columna V: donador. Como Nd = 8×10¹⁶ ≫ nᵢ = 1.5×10¹⁰ y a 300 K todo está ionizado (región extrínseca), \(n_0 \approx N_d = 8\times10^{16}\) cm⁻³.`,
          R`(a) Los minoritarios son huecos. Ley de acción de masas: \(p_0 = n_i^2/n_0 = 2.25\times10^{20}/8\times10^{16} = 2.81\times10^{3}\) cm⁻³.`,
          R`(b) Ruta con Nc: \(n_0 = N_c e^{-(E_c-E_F)/kT}\Rightarrow E_c - E_F = kT\ln(N_c/n_0) = 0.0259\,\ln(2.8\times10^{19}/8\times10^{16}) = 0.0259\times5.858 = 0.152\) eV.`,
          R`(b) Ruta con Eᵢ: \(E_F - E_i = kT\ln(n_0/n_i) = 0.0259\,\ln(5.33\times10^{6}) = 0.0259\times15.49 = 0.401\) eV. Tomando \(E_c - E_i \approx E_g/2 = 0.555\) eV, \(E_c - E_F \approx 0.154\) eV. La pequeña diferencia viene de suponer Eᵢ justo a la mitad de la brecha.`,
          R`Conclusión: EF está ≈0.15 eV debajo de Ec (≈0.40 eV arriba de Eᵢ). Como Ec − EF ≈ 5.9 kT > 3kT, el material no es degenerado y las fórmulas de Boltzmann sí valen.`
        ]
      }
    ]
  });
})();
