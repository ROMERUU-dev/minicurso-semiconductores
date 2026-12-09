(function () {
  const R = String.raw;
  registrarGuia('s11', {
    preguntas: [
      // ---------- T109: polarización inversa ----------
      { tipo: 'abierta', guia: 'T109', texto: R`Describa cómo se comportan en polarización inversa: (a) la barrera de potencial electrostático, (b) el campo eléctrico, (c) el ancho de la región de transición, (d) la separación de las bandas de energía y (e) si existe corriente de difusión.`,
        modelo: R`(a) Aumenta: la barrera pasa de V0 a V0 + Vr. (b) Aumenta: hay más carga descubierta y el campo máximo crece como √(V0 + Vr). (c) Aumenta: W ∝ √(V0 + Vr). (d) Aumenta: el desnivel entre las bandas de p y de n pasa a q(V0 + Vr) (Eg no cambia) y los niveles de Fermi de los dos lados quedan separados qVr. (e) Prácticamente no: la difusión de mayoritarios queda multiplicada por e^(−qVr/kT) y se vuelve despreciable, aunque no exactamente cero; lo que queda es la corriente de arrastre, −I0.`,
        nota: R`En (e) la guía respondía «No». En rigor la difusión no desaparece: cae como e^(−qVr/kT) y se vuelve despreciable (por eso T112 es verdadera).` },
      { tipo: 'vf', guia: 'T109', texto: R`En polarización inversa el campo eléctrico máximo de la unión disminuye, porque la región de transición se ensancha.`, respuesta: false,
        explicacion: R`Falso: aumenta. W crece, pero también la carga descubierta: |ℰ0| = 2(V0 + Vr)/W crece como √(V0 + Vr). En la unión del Problema 13 pasa de 4.6×10⁴ V/cm a 1.3×10⁵ V/cm con −5 V.` },
      { tipo: 'vf', guia: 'T109', texto: R`En polarización inversa la corriente de difusión a través de la unión es exactamente cero.`, respuesta: false,
        explicacion: R`Falso: queda multiplicada por e^(−qVr/kT) respecto a su valor de equilibrio (≈ 4×10⁻⁹ con 0.5 V). Es despreciable, pero no cero.` },
      { tipo: 'vf', guia: 'T109', texto: R`En polarización inversa aumenta el desnivel entre las bandas de los lados p y n, pero el ancho de la banda prohibida Eg sigue igual.`, respuesta: true,
        explicacion: R`Verdadero: el desnivel pasa de qV0 a q(V0 + Vr); Eg es propiedad del material y no depende del voltaje.` },
      { tipo: 'numerica', guia: 'T109', texto: R`En la unión del Problema 13 (Si, Na = 10¹⁷, Nd = 10¹⁶ cm⁻³) W vale 0.329 µm en equilibrio, con V0 = 0.754 V. ¿Cuánto mide W con una polarización inversa de 5 V? Da el resultado en µm.`,
        respuesta: 0.909, tolerancia: 0.03, unidades: 'µm',
        explicacion: R`W ∝ √(V0 − V) con V = −5 V: W = 0.329 × √(5.754/0.754) = 0.329 × 2.762 = 0.909 µm. El campo máximo, 2(V0 + Vr)/W, sube de 4.6×10⁴ a 1.27×10⁵ V/cm.` },

      // ---------- T110: polarización directa ----------
      { tipo: 'abierta', guia: 'T110', texto: R`Describa cómo se comportan en polarización directa: (a) la barrera de potencial electrostático, (b) el campo eléctrico, (c) el ancho de la región de transición, (d) la separación de las bandas de energía y (e) si existe corriente de difusión.`,
        modelo: R`(a) Disminuye: la barrera baja de V0 a V0 − V. (b) Disminuye: hay menos carga descubierta. (c) Disminuye: W ∝ √(V0 − V). (d) Disminuye: el desnivel entre las bandas de p y de n baja a q(V0 − V) y los niveles de Fermi de los dos lados se separan qV. (e) Sí: la difusión de mayoritarios sobre la barrera crece como e^(qV/kT) y domina la corriente.` },
      { tipo: 'vf', guia: 'T110', texto: R`En polarización directa el campo eléctrico de la unión aumenta, y eso es lo que empuja a los mayoritarios a cruzarla.`, respuesta: false,
        explicacion: R`Falso: el campo disminuye junto con la barrera y con W. Los mayoritarios cruzan por difusión porque la barrera que los frenaba es más baja, no porque el campo los empuje.` },
      { tipo: 'vf', guia: 'T110', texto: R`En polarización directa el desnivel de las bandas entre los lados p y n baja a q(V0 − V), pero no desaparece.`, respuesta: true,
        explicacion: R`Verdadero: el voltaje que cae sobre la unión siempre es menor que V0; al acercarse a V0 la corriente es tan grande que el resto del voltaje se queda en las resistencias de las regiones neutras.` },

      // ---------- T111: qué limita el arrastre (la guía era engañosa) ----------
      { tipo: 'abierta', guia: 'T111', texto: R`¿Qué limita a la corriente de arrastre (deriva) en una unión p-n?`,
        modelo: R`No la limita qué tan rápido son barridos los portadores: todo minoritario que llega al borde de la región de transición «cae» por la barrera y cruza, sea el campo grande o pequeño. La limita <b>cuántos minoritarios se generan térmicamente por segundo</b> cerca de la unión, a menos de una longitud de difusión del borde de W (y dentro de W). Por eso casi no depende del voltaje aplicado, pero sí de la temperatura (∝ ni²) y de los tiempos de vida (Streetman §5.3.1).`,
        nota: R`La guía decía que la limitan «qué tan rápido son arrastrados los portadores y cuántos por segundo». La rapidez no importa: cualquier minoritario que llega al borde cruza; lo que cuenta es la tasa de generación.` },
      { tipo: 'vf', guia: 'T111', texto: R`La corriente de arrastre de la unión está limitada por qué tan rápido el campo barre a los minoritarios a través de la región de transición.`, respuesta: false,
        explicacion: R`Falso: cualquier minoritario que llega al borde de W cruza, con campo grande o pequeño. La limita cuántos minoritarios se generan por segundo cerca de la unión; por eso casi no depende del voltaje.` },

      // ---------- T112 ----------
      { tipo: 'vf', guia: 'T112', texto: R`En polarización inversa, la corriente de difusión a través de la unión es despreciable.`, respuesta: true,
        explicacion: R`Verdadero: la barrera sube a V0 + Vr y la difusión de mayoritarios queda multiplicada por e^(−qVr/kT). Despreciable no es cero, pero frente a −I0 ya no cuenta.` },

      // ---------- T116: corriente de generación ----------
      { tipo: 'abierta', guia: 'T116', texto: R`¿Qué es la corriente de generación?`,
        modelo: R`Es la corriente debida al arrastre de los minoritarios generados térmicamente cerca de la unión: los pares electrón-hueco que se crean a menos de una longitud de difusión del borde de W (y dentro de W) se difunden hasta el borde y el campo los barre al otro lado. Su magnitud la fija la tasa de generación de pares, no el voltaje ni la intensidad del campo. Es la componente de arrastre de la unión y, en inversa, es prácticamente toda la corriente: −I0.` },
      { tipo: 'vf', guia: 'T116', texto: R`Si se ilumina un diodo en inversa, su corriente inversa aumenta, porque la luz se suma a la generación térmica de minoritarios cerca de la unión.`, respuesta: true,
        explicacion: R`Verdadero: los pares que crea la luz a menos de una longitud de difusión de W son barridos igual que los térmicos. Así funciona un fotodiodo (Streetman §8.1).` },

      // ---------- T117: corriente total ----------
      { tipo: 'abierta', guia: 'T117', texto: R`¿Cómo se compone la corriente total y cómo se calcula?`,
        modelo: R`Es la suma de la componente de difusión (mayoritarios que remontan la barrera, I0·e^(qV/kT)) y la de arrastre o generación (minoritarios barridos, −I0, casi independiente de V): \[ I = I_0\left(e^{qV/kT}-1\right), \qquad I_0 = qA\left(\frac{D_p}{L_p}p_n + \frac{D_n}{L_n}n_p\right) \] I es positiva de p a n. Con V = 0 las dos componentes se cancelan; en directa domina la difusión y en inversa queda I ≈ −I0.` },
      { tipo: 'opcion', guia: 'T117', texto: R`¿Cuál es la ecuación del diodo ideal?`,
        opciones: [R`\(I = I_0\left(e^{qV/kT}-1\right)\)`, R`\(I = I_0\,e^{qV/kT}\)`, R`\(I = I_0\left(e^{-qV/kT}-1\right)\)`, R`\(I = I_0\left(e^{qV/kT}+1\right)\)`],
        correcta: 0,
        explicacion: R`Debe dar I = 0 con V = 0 (equilibrio) y saturarse en −I0 en inversa; solo I0(e^(qV/kT) − 1) cumple las dos. I0·e^(qV/kT) no se anula en V = 0, con e^(−qV/kT) la corriente crecería en inversa y con +1 daría 2I0 en V = 0.` },
      { tipo: 'vf', guia: 'T117', texto: R`En I = I0(e^(qV/kT) − 1), el término −I0 corresponde a la corriente de arrastre (de generación), que casi no depende de V.`, respuesta: true,
        explicacion: R`Verdadero: I0·e^(qV/kT) es la difusión de mayoritarios sobre la barrera y −I0 el arrastre de minoritarios generados térmicamente. En V = 0 se cancelan.` },

      // ---------- T119: efectos de la polarización ----------
      { tipo: 'abierta', guia: 'T119', texto: R`Enuncie los efectos de la polarización en una unión p-n.`,
        modelo: R`(a) Ancho W y campo: disminuyen en directa y aumentan en inversa. (b) Potencial electrostático: la barrera queda en V0 − V en directa y en V0 + Vr en inversa (V0 mismo no cambia). (c) Bandas: el desnivel entre p y n baja o sube, y los niveles de Fermi de los dos lados se separan qV. (d) Flujo de partículas: en directa domina la difusión de mayoritarios (huecos de p a n, electrones de n a p) y se inyectan minoritarios; en inversa solo queda el arrastre de minoritarios. (e) Sentido de la corriente: en directa va de p a n y es grande; en inversa va de n a p y es pequeña (−I0).` },
      { tipo: 'vf', guia: 'T119', texto: R`Al pasar de polarización directa a inversa se invierte el sentido de la corriente neta a través de la unión: en directa la domina la difusión (de p a n) y en inversa el arrastre (de n a p).`, respuesta: true,
        explicacion: R`Verdadero: en directa I = I0(e^(qV/kT) − 1) &gt; 0 y en inversa I ≈ −I0 &lt; 0.` },

      // ---------- T120: corriente de saturación inversa ----------
      { tipo: 'abierta', guia: 'T120', texto: R`¿Qué es la corriente de saturación inversa (reverse saturation current)?`,
        modelo: R`Es I0, la corriente que circula en inversa: I ≈ −I0 en cuanto Vr vale unos cuantos kT/q. Se debe al arrastre de minoritarios generados térmicamente cerca de la unión, por eso casi no depende del voltaje (se «satura»). Vale \(I_0 = qA\left(\frac{D_p}{L_p}p_n + \frac{D_n}{L_n}n_p\right)\); como pn y np son ni²/N, crece muy rápido con la temperatura y es menor en materiales de Eg grande.` },
      { tipo: 'vf', guia: 'T120', texto: R`La corriente de saturación −I0 solo existe cuando el diodo está polarizado en inversa.`, respuesta: false,
        explicacion: R`Falso: la componente de arrastre (generación), −I0, está presente con cualquier voltaje. En V = 0 la cancela la difusión y en directa la difusión la supera por mucho; en inversa es lo único que queda.` },

      // ---------- T121: neutralidad ----------
      { tipo: 'abierta', guia: 'T121', texto: R`¿Cómo se mantiene la neutralidad de carga en las regiones neutras de un diodo polarizado?`,
        modelo: R`En las regiones neutras, el exceso de minoritarios inyectados va acompañado de un exceso igual de mayoritarios: por cada hueco inyectado al lado n entra un electrón extra desde el contacto, así que Δn = Δp en cada punto y no se acumula carga neta. En bajo nivel de inyección ese Δn es pequeño frente a n0 ≈ Nd, así que la concentración de mayoritarios casi no cambia en proporción, mientras que la de minoritarios puede subir muchos órdenes de magnitud.` },
      { tipo: 'vf', guia: 'T121', texto: R`En el lado n de un diodo en directa, la concentración de electrones aumenta en la misma cantidad que la de huecos inyectados, de modo que la región sigue siendo neutra.`, respuesta: true,
        explicacion: R`Verdadero: Δn = Δp. Como n0 ≈ Nd es enorme, ese aumento casi no se nota en los electrones, aunque los huecos crezcan muchos órdenes de magnitud.` },

      // ---------- T122: inyección (la guía solo mencionaba huecos) ----------
      { tipo: 'abierta', guia: 'T122', texto: R`¿Qué es la inyección de portadores minoritarios?`,
        modelo: R`Al polarizar en directa, la barrera baja y los mayoritarios cruzan la unión: se inyectan huecos al lado n y electrones al lado p, donde son minoritarios en exceso. En el borde de la región de transición \[ \Delta p_n = p_n\left(e^{qV/kT}-1\right), \qquad \Delta n_p = n_p\left(e^{qV/kT}-1\right) \] y hacia adentro el exceso decae como e^(−x/L) mientras se recombina. En una unión p⁺n domina la inyección de huecos al lado n.`,
        nota: R`La guía solo hablaba de huecos. En directa se inyectan los dos: huecos al lado n y electrones al lado p.` },
      { tipo: 'vf', guia: 'T122', texto: R`En polarización directa solo se inyectan huecos, del lado p hacia el lado n.`, respuesta: false,
        explicacion: R`Falso: también se inyectan electrones del lado n al lado p, y los dos excesos siguen la ley de la unión. Solo en una unión p⁺n la inyección de electrones es despreciable frente a la de huecos.` },

      // ---------- T123: huecos ----------
      { tipo: 'abierta', guia: 'T123', texto: R`¿Cómo se comporta la concentración de huecos en el lado n, junto a la región de transición, con polarización directa e inversa?`,
        modelo: R`Por la ley de la unión, p(xn0) = pn·e^(qV/kT). (a) Directa: aumenta exponencialmente; se inyectan huecos y el exceso Δpn = pn(e^(qV/kT) − 1) decae dentro del lado n con longitud Lp. (b) Inversa: disminuye hasta casi cero en el borde (los huecos que llegan son barridos al lado p) y regresa a pn a unas cuantas Lp. Los huecos del lado p, que son mayoritarios, casi no cambian.` },
      { tipo: 'vf', guia: 'T123', texto: R`En polarización directa, la concentración de huecos en el lado p, donde son mayoritarios, aumenta exponencialmente con el voltaje.`, respuesta: false,
        explicacion: R`Falso: lo que crece como e^(qV/kT) es la concentración de huecos en el lado n, donde son minoritarios. En el lado p los huecos casi no cambian (bajo nivel de inyección).` },

      // ---------- T124: electrones (la guía estaba invertida) ----------
      { tipo: 'abierta', guia: 'T124', texto: R`¿Cómo se comporta la concentración de electrones en el lado p, junto a la región de transición, con polarización directa e inversa?`,
        modelo: R`Igual que la de huecos en el lado n, porque también son minoritarios: n(−xp0) = np·e^(qV/kT). (a) Directa: aumenta exponencialmente (se inyectan electrones al lado p) y el exceso decae hacia adentro con longitud Ln. (b) Inversa: disminuye hasta casi cero en el borde de W, porque el campo barre al lado n a los que llegan.`,
        nota: R`La guía respondía al revés («directa: disminuye; inversa: aumenta»). Los electrones minoritarios del lado p aumentan en directa y caen casi a cero en inversa.` },
      { tipo: 'vf', guia: 'T124', texto: R`Con polarización directa la concentración de electrones minoritarios en el lado p, junto a la región de transición, disminuye; con polarización inversa, aumenta.`, respuesta: false,
        explicacion: R`Falso: es al revés. En directa aumenta como np·e^(qV/kT) (inyección) y en inversa cae casi a cero (extracción).` },
      { tipo: 'numerica', guia: 'T124', texto: R`Un diodo de Si a 300 K tiene Na = 10¹⁷ cm⁻³ en el lado p. Con +0.6 V, ¿cuál es la concentración de electrones en el borde de la región de transición del lado p? (usa kT/q = 0.0259 V)`,
        respuesta: 2.59e13, tolerancia: 0.03, unidades: 'cm⁻³',
        explicacion: R`np = ni²/Na = 2.25×10²⁰/10¹⁷ = 2.25×10³ cm⁻³. n(−xp0) = np·e^(0.6/0.0259) = 2.25×10³ × 1.15×10¹⁰ = 2.59×10¹³ cm⁻³. Subió diez órdenes de magnitud y sigue siendo bajo nivel de inyección (≪ 10¹⁷).` }
    ]
  });
})();
