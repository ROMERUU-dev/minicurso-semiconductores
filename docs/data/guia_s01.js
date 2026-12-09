(function () {
  const R = String.raw;

  // Figuras propias (no son las de la guía): coordenadas en fracciones de a.
  // Origen atrás-abajo-izquierda; x hacia ti, y a la derecha, z arriba.
  const F6izq = {
    planos: [
      { v: [[0, 0, 0], [0.5, 0, 1], [0, 1, 1]], nombre: 'A' },
      { v: [[0, 0, 0], [1, 0, 0], [1, 0.5, 1], [0, 0.5, 1]], nombre: 'B', color: '#3b82f6' }
    ],
    marcas: [{ p: [0.5, 0, 1], t: '½', dx: -16, dy: -4 }, { p: [0, 0.5, 1], t: '½', dy: -7 }]
  };
  const F6der = {
    planos: [
      { v: [[0, 0, 0], [0, 1, 0.5], [2 / 3, 1, 0]], nombre: 'A' },
      { v: [[0.5, 0, 0], [0, 1 / 3, 0], [0, 0, 1]], nombre: 'B', color: '#3b82f6' }
    ],
    marcas: [{ p: [0, 1, 0.5], t: '½' }, { p: [2 / 3, 1, 0], t: '⅔', dx: 6, dy: 14 }, { p: [0.5, 0, 0], t: '½', dx: -16, dy: 12 }, { p: [0, 1 / 3, 0], t: '⅓', dx: 2, dy: 14 }]
  };
  const Fabc = {
    planos: [
      { v: [[0, 0, 0], [1, 1, 0], [0, 1, 1]], nombre: 'A', color: '#10b981' },
      { v: [[0, 1 / 3, 0], [0, 1 / 3, 1], [1, 1 / 3, 1], [1, 1 / 3, 0]], nombre: 'B', color: '#3b82f6' },
      { v: [[1, 0, 1], [1, 1, 1], [0, 1, 0.5], [0, 0, 0.5]], nombre: 'C' }
    ],
    marcas: [{ p: [0, 1 / 3, 1], t: '⅓', dy: -7 }, { p: [0, 1, 0.5], t: '½' }]
  };
  const Fpunteado = {
    planos: [
      { v: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], nombre: 'A', color: '#9ca3af', en: [0.2, 0.85, 1] },
      { v: [[0, 0.25, 0], [0, 0.25, 1], [1, 2 / 3, 1], [1, 2 / 3, 0]], nombre: 'B', color: '#3b82f6' },
      { v: [[1, 0, 2 / 3], [0, 0, 2 / 3], [0, 1, 0], [1, 1, 0]], nombre: 'C' }
    ],
    marcas: [{ p: [0, 0.25, 1], t: '¼', dy: -7 }, { p: [1, 2 / 3, 0], t: '⅔', dx: -4, dy: 16 }, { p: [1, 0, 2 / 3], t: '⅔', dx: -18, dy: 0 }]
  };

  registrarGuia('s01', {
    preguntas: [
      // ---------- Teoría ----------
      { tipo: 'abierta', guia: 'T4', texto: R`¿Cómo se clasifican los materiales de acuerdo con su orden atómico?`,
        modelo: R`En <b>amorfos</b> (solo orden de corto alcance, sin patrón que se repita: vidrio, Si amorfo), <b>policristalinos</b> (muchos granos ordenados, cada uno con otra orientación, separados por fronteras de grano) y <b>cristalinos</b> o monocristales (un mismo arreglo periódico en todo el volumen).` },
      { tipo: 'vf', guia: 'T4', texto: R`Según su orden atómico, los sólidos se clasifican en aislantes, semiconductores y conductores.`, respuesta: false,
        explicacion: R`Falso: esa es la clasificación por conductividad (banda prohibida). Por orden atómico son amorfos, policristalinos y cristalinos.` },

      { tipo: 'abierta', guia: 'T24', texto: R`Explique la diferencia entre la celda unitaria y la celda primitiva.`,
        modelo: R`Las dos son porciones del cristal que, repetidas por traslación, reconstruyen toda la red. La <b>celda primitiva</b> es la más pequeña posible y contiene exactamente <b>un punto de red</b>. La <b>celda unitaria</b> (convencional) puede ser más grande y contener varios puntos; se elige porque muestra mejor la simetría (p. ej. el cubo de la fcc tiene 4 puntos de red, mientras que su primitiva, un romboedro, tiene 1).`,
        nota: R`La guía dice que la celda unitaria contiene "toda la información de la latitud": se refiere a la <b>red</b> (lattice), no a la latitud.` },

      { tipo: 'abierta', guia: 'T44', texto: R`¿Cuál es la definición de cristal?`,
        modelo: R`Un sólido cuyos átomos forman un arreglo ordenado y <b>periódico</b> que se repite en las tres dimensiones (en el cristal ideal, indefinidamente). Se describe como <b>red + base</b>: la base (uno o varios átomos) se coloca en cada punto de la red.` },
      { tipo: 'vf', guia: 'T44', texto: R`Un sólido cuyos átomos solo tienen orden de corto alcance, sin un patrón que se repita en todo el volumen, es un cristal.`, respuesta: false,
        explicacion: R`Falso: eso describe a un sólido amorfo. Un cristal tiene orden periódico de largo alcance.` },

      { tipo: 'abierta', guia: 'T55', texto: R`Diferencia entre isotropía y anisotropía.`,
        modelo: R`Un material <b>isótropo</b> tiene las mismas propiedades si las mides en cualquier dirección. Uno <b>anisótropo</b> tiene propiedades que dependen de la dirección. Los cristales son anisótropos en muchas propiedades: la densidad de átomos cambia de un plano a otro, igual que la velocidad de ataque químico o la facilidad para cortarlos. Los amorfos tienden a ser isótropos.`,
        nota: R`La guía empieza con "Anisotropía es el material que se comporta igual…": la primera palabra debe ser <b>isotropía</b>; tal como está, define las dos con el mismo nombre.` },
      { tipo: 'vf', guia: 'T55', texto: R`Un cristal es isótropo: la densidad de átomos por cm² es la misma en cualquier plano cristalino.`, respuesta: false,
        explicacion: R`Falso: en una fcc, por ejemplo, el plano (111) tiene 2/((√3/2)a²) ≈ 2.31/a² átomos y el (100) tiene 2/a². La densidad depende del plano: el cristal es anisótropo.` },

      // ---------- Tabla de planos ----------
      { tipo: 'abierta', guia: 'Tabla', texto: R`Completa la tabla de átomos efectivos que caen en los planos (100), (110) y (111) dentro de la celda para sc, bcc y fcc, y el área de cada plano en la celda.`,
        modelo: R`<table><tr><th>Plano</th><th>sc</th><th>bcc</th><th>fcc</th><th>Área en la celda</th></tr><tr><td>(100)</td><td>1</td><td>1</td><td>2</td><td>a²</td></tr><tr><td>(110)</td><td>1</td><td>2</td><td>2</td><td>√2·a²</td></tr><tr><td>(111)</td><td>½</td><td>½</td><td>2</td><td>(√3/2)·a²</td></tr></table>Esquinas: ¼ en planos rectangulares, ⅙ en el triángulo (111). En bcc el átomo central cae en el (110) pero no en el (100) ni en el (111). En fcc los átomos de cara cuentan ½.` },
      { tipo: 'opcion', guia: 'Tabla', texto: R`¿Cuántos átomos efectivos tiene el plano (110) de una red bcc dentro de la celda?`,
        opciones: [R`2`, R`1`, R`½`, R`4`], correcta: 0,
        explicacion: R`4 esquinas × ¼ = 1, más el átomo del centro del cubo, que queda completo en ese plano: 2.` },
      { tipo: 'opcion', guia: 'Tabla', texto: R`¿Cuánto mide el área del plano (111) que corta la celda cúbica de lado a?`,
        opciones: [R`\((\sqrt{3}/2)\,a^2\)`, R`\(\sqrt{2}\,a^2\)`, R`\(a^2\)`, R`\(\sqrt{3}\,a^2\)`], correcta: 0,
        explicacion: R`Es un triángulo equilátero de lado √2·a: área = (√3/4)(√2a)² = (√3/2)a².` },
      { tipo: 'vf', guia: 'Tabla', texto: R`En la red bcc, el plano (110) contiene dentro de la celda los mismos átomos efectivos que el plano (100).`, respuesta: false,
        explicacion: R`Falso: el (100) tiene 1 (solo esquinas) y el (110) tiene 2, porque el átomo del centro del cubo cae en él.` },
      { tipo: 'vf', guia: 'Tabla', texto: R`En la red sc, el triángulo (111) que corta los tres ejes en a contiene ½ átomo efectivo.`, respuesta: true,
        explicacion: R`Verdadero: 3 esquinas, cada una aporta ⅙ (el ángulo del triángulo es 60° de 360°): 3 × ⅙ = ½.` },

      // ---------- Problemas 1 a 4 ----------
      { tipo: 'numerica', guia: 'P1a', texto: R`Material fcc con a = 3 Å. ¿Cuántos átomos hay por cm³?`, respuesta: 1.48e23, tolerancia: 0.03, unidades: 'átomos/cm³',
        explicacion: R`4 átomos por celda; a³ = (3×10⁻⁸ cm)³ = 2.7×10⁻²³ cm³; 4/2.7×10⁻²³ = 1.48×10²³ cm⁻³.` },
      { tipo: 'numerica', guia: 'P1b', soloPractica: true, texto: R`Material fcc con a = 3 Å. ¿Cuántos átomos por cm² hay en el plano (100)?`, respuesta: 2.22e15, tolerancia: 0.03, unidades: 'átomos/cm²',
        explicacion: R`2 átomos en a² = 9×10⁻¹⁶ cm²: 2.22×10¹⁵ cm⁻².` },
      { tipo: 'numerica', guia: 'P2a', texto: R`Material bcc con a = 4 Å. ¿Cuántos átomos hay por cm³?`, respuesta: 3.125e22, tolerancia: 0.03, unidades: 'átomos/cm³',
        explicacion: R`2 átomos por celda; a³ = 6.4×10⁻²³ cm³; 2/6.4×10⁻²³ = 3.125×10²² cm⁻³.` },
      { tipo: 'numerica', guia: 'P2b', texto: R`Material bcc con a = 4 Å. ¿Cuántos átomos por cm² hay en el plano (110)?`, respuesta: 8.84e14, tolerancia: 0.03, unidades: 'átomos/cm²',
        explicacion: R`El (110) de la bcc tiene 2 átomos en un área √2·a² = 1.414 × 1.6×10⁻¹⁵ = 2.26×10⁻¹⁵ cm²: 2/2.26×10⁻¹⁵ = 8.84×10¹⁴ cm⁻².`,
        nota: R`La guía resolvió el plano (100): 1/a² = 6.25×10¹⁴ cm⁻². El problema pide el (110), que da 8.84×10¹⁴ cm⁻².` },
      { tipo: 'numerica', guia: 'P3a', texto: R`Material fcc con a = 4 Å. ¿Cuántos átomos hay por cm³?`, respuesta: 6.25e22, tolerancia: 0.03, unidades: 'átomos/cm³',
        explicacion: R`4 átomos / 6.4×10⁻²³ cm³ = 6.25×10²² cm⁻³.` },
      { tipo: 'numerica', guia: 'P3b', texto: R`Material fcc con a = 4 Å. ¿Cuántos átomos por cm² hay en el plano (111)?`, respuesta: 1.443e15, tolerancia: 0.03, unidades: 'átomos/cm²',
        explicacion: R`2 átomos en (√3/2)a² = 0.866 × 1.6×10⁻¹⁵ = 1.386×10⁻¹⁵ cm²: 1.44×10¹⁵ cm⁻².` },
      { tipo: 'numerica', guia: 'P4a', texto: R`Material sc con a = 3 Å. ¿Cuántos átomos hay por cm³?`, respuesta: 3.704e22, tolerancia: 0.03, unidades: 'átomos/cm³',
        explicacion: R`1 átomo / 2.7×10⁻²³ cm³ = 3.70×10²² cm⁻³.` },
      { tipo: 'numerica', guia: 'P4b', texto: R`Material sc con a = 3 Å. ¿Cuántos átomos por cm² hay en el plano (110)?`, respuesta: 7.86e14, tolerancia: 0.03, unidades: 'átomos/cm²',
        explicacion: R`1 átomo en √2·a² = 1.414 × 9×10⁻¹⁶ = 1.27×10⁻¹⁵ cm²: 7.86×10¹⁴ cm⁻².`,
        nota: R`La guía da 2.35×10⁷: escribió (3 Å)²√2 pero no elevó a al cuadrado al calcular (1/(3×10⁻⁸·√2) = 2.36×10⁷, que además saldría en cm⁻¹, no en cm⁻²).` },

      // ---------- Problema 6: índices de Miller ----------
      { tipo: 'opcion', guia: 'P6', figura: F6izq, texto: R`¿Cuáles son los índices de Miller del plano <b>A</b>?`,
        opciones: [R`(2;1;−1)`, R`(1;2;−2)`, R`(2;1;1)`, R`(1;2;−1)`], correcta: 0,
        explicacion: R`A pasa por el origen, así que mueve el origen a (0,0,1). Desde ahí corta x en ½, y en 1 y z en −1. Recíprocos: 2, 1, −1 → <b>(2;1;−1)</b>. (−2;−1;1) es el mismo plano.` },
      { tipo: 'opcion', guia: 'P6', figura: F6izq, texto: R`¿Cuáles son los índices de Miller del plano <b>B</b>?`,
        opciones: [R`(0;2;−1)`, R`(0;1;−2)`, R`(2;0;−1)`, R`(0;2;1)`], correcta: 0,
        explicacion: R`B contiene al eje x (es paralelo a x y pasa por el origen). Con el origen en (0,0,1): x en ∞, y en ½, z en −1. Recíprocos: 0, 2, −1 → <b>(0;2;−1)</b>.` },
      { tipo: 'opcion', guia: 'P6', figura: F6der, texto: R`¿Cuáles son los índices de Miller del plano <b>A</b>?`,
        opciones: [R`(3;−2;4)`, R`(2;−3;2)`, R`(3;2;4)`, R`(4;−2;3)`], correcta: 0,
        explicacion: R`A pasa por el origen: muévelo a (0,1,0). Desde ahí corta x en ⅔, y en −1 y z en ½. Recíprocos: 3/2, −1, 2; por 2 → <b>(3;−2;4)</b>.`,
        nota: R`La guía no trae la respuesta. En su figura el corte en x está dibujado cerca de ½ pero la etiqueta dice ⅔: manda la etiqueta.` },
      { tipo: 'opcion', guia: 'P6', figura: F6der, texto: R`¿Cuáles son los índices de Miller del plano <b>B</b>?`,
        opciones: [R`(2;3;1)`, R`(2;2;1)`, R`(1;3;2)`, R`(3;2;1)`], correcta: 0,
        explicacion: R`B corta x en ½, y en ⅓ y z en 1. Recíprocos: 2, 3, 1 → <b>(2;3;1)</b>.`,
        nota: R`La guía no trae la respuesta y en su figura el plano B no tiene etiquetas: medido sobre el dibujo, corta y en ⅓ (→ (2;3;1)). Si se lee como ½ saldría (2;2;1).` },

      // ---------- Problema 14 ----------
      { tipo: 'opcion', guia: 'P14', figura: { planos: [{ v: [[1, 0, 0], [1, 1, 0], [0, 1, 1], [0, 0, 1]] }] },
        texto: R`El plano contiene la arista de abajo-enfrente y la de arriba-atrás de la celda. ¿Cuáles son sus índices?`,
        opciones: [R`(1;0;1)`, R`(1;1;0)`, R`(0;1;1)`, R`(1;0;−1)`], correcta: 0,
        explicacion: R`Corta x en 1, z en 1 y es paralelo a y → <b>(1;0;1)</b>.` },
      { tipo: 'opcion', guia: 'P14', figura: { planos: [{ v: [[1, 0, 1], [1, 1, 0], [0.5, 1, 1]] }], marcas: [{ p: [0.5, 1, 1], t: '½', dy: -7 }] },
        texto: R`El plano pasa por (1,0,1), (1,1,0) y por el punto medio de la arista de arriba a la derecha, (½,1,1). ¿Cuáles son sus índices?`,
        opciones: [R`(2;1;1)`, R`(1;2;2)`, R`(1;1;1)`, R`(2;1;−1)`], correcta: 0,
        explicacion: R`La ecuación del plano es 2x + y + z = 3: corta x en 3/2, y en 3 y z en 3 (fuera de la celda; prolonga el plano). Recíprocos ⅔, ⅓, ⅓; por 3 → <b>(2;1;1)</b>. Es la misma figura que el último cubo verde de la guía.` },
      { tipo: 'vf', guia: 'P14', figura: { planos: [{ v: [[0, 0, 0.25], [1, 0, 0.25], [1, 1, 0.25], [0, 1, 0.25]], color: '#10b981' }], marcas: [{ p: [1, 0, 0.25], t: '¼', dx: -20, dy: 4 }] },
        texto: R`El plano paralelo a la base que corta el eje z en ¼ tiene índices (0;0;4) y es paralelo al (0;0;1).`, respuesta: true,
        explicacion: R`Verdadero: intersecciones ∞, ∞, ¼ → recíprocos 0, 0, 4. Escribir (0;0;4) indica que corta en c/4; es de la misma familia (paralelo) que el (0;0;1).` },
      { tipo: 'opcion', guia: 'P14', figura: { planos: [{ v: [[0, 0, 0], [1, 1, 0], [0, 1, 1]], color: '#10b981' }] },
        texto: R`El plano une el origen con las esquinas (1,1,0) y (0,1,1). ¿Cuáles son sus índices?`,
        opciones: [R`(1;−1;1)`, R`(1;1;1)`, R`(−1;1;1)`, R`(1;1;−1)`], correcta: 0,
        explicacion: R`Pasa por el origen: muévelo a (0,1,0). Desde ahí corta x en 1, y en −1, z en 1 → <b>(1;−1;1)</b>. Es también el plano A de la figura A/B/C azul de la guía. El tercer cubo verde de la guía es el mismo plano A del problema 6 (2;1;−1).` },
      { tipo: 'vf', guia: 'P14', figura: { planos: [{ v: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], color: '#ec4899' }, { v: [[0, 0, 0.5], [1, 0, 0.5], [1, 1, 0.5], [0, 1, 0.5]], color: '#06b6d4' }, { v: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]], color: '#eab308' }], marcas: [{ p: [0, 1, 0.5], t: '½' }] },
        texto: R`En la figura, el plano de en medio (corta z en ½) tiene índices (0;0;2), y los planos de arriba y de abajo son (0;0;1).`, respuesta: true,
        explicacion: R`Verdadero: el de en medio corta z en ½ → (0;0;2). El de arriba corta z en 1 → (0;0;1); el de abajo pasa por el origen y, moviendo el origen a (0,0,1), también es (0;0;1). Los tres son de la familia {001}.` },
      { tipo: 'opcion', guia: 'P14', figura: { planos: [{ v: [[0, 0, 1], [1, 0, 1], [1, 1, 0], [0, 1, 0]], color: '#9ca3af' }, { v: [[1, 0, 0.5], [0, 0, 0.5], [0, 0.5, 0], [1, 0.5, 0]], color: '#f59e0b' }], marcas: [{ p: [0, 0.5, 0], t: '½', dx: 0, dy: 14 }, { p: [0, 0, 0.5], t: '½', dx: 6, dy: -4 }] },
        texto: R`¿Cuáles son los índices del plano gris (el grande, que va de la arista de arriba a la izquierda a la arista de abajo a la derecha)?`,
        opciones: [R`(0;1;1)`, R`(1;1;0)`, R`(1;0;1)`, R`(0;1;−1)`], correcta: 0,
        explicacion: R`Corta y en 1 y z en 1, paralelo a x → <b>(0;1;1)</b>.` },
      { tipo: 'vf', guia: 'P14', figura: { planos: [{ v: [[0, 0, 1], [1, 0, 1], [1, 1, 0], [0, 1, 0]], color: '#9ca3af' }, { v: [[1, 0, 0.5], [0, 0, 0.5], [0, 0.5, 0], [1, 0.5, 0]], color: '#f59e0b' }], marcas: [{ p: [0, 0.5, 0], t: '½', dx: 0, dy: 14 }, { p: [0, 0, 0.5], t: '½', dx: 6, dy: -4 }] },
        texto: R`El plano naranja, que corta y y z en ½, tiene índices (0;2;2) y es paralelo al plano gris (0;1;1).`, respuesta: true,
        explicacion: R`Verdadero: intersecciones ∞, ½, ½ → recíprocos 0, 2, 2. Es paralelo al (0;1;1) y está a la mitad de la distancia entre planos (011).` },
      { tipo: 'vf', guia: 'P14', figura: { planos: [{ v: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], color: '#ef4444' }, { v: [[1, 0, 1], [0, 1, 1], [1, 1, 0]], color: '#3b82f6' }] },
        texto: R`Los dos triángulos de la figura, el rojo (por (1,0,0), (0,1,0), (0,0,1)) y el azul (por (1,0,1), (0,1,1), (1,1,0)), son planos (1;1;1) paralelos.`, respuesta: true,
        explicacion: R`Verdadero: el rojo cumple x + y + z = 1 (intersecciones 1, 1, 1); el azul cumple x + y + z = 2 (intersecciones 2, 2, 2 → recíprocos ½, ½, ½ → (1;1;1)).` },
      { tipo: 'opcion', guia: 'P14', figura: Fabc, texto: R`¿Cuáles son los índices del plano <b>C</b>?`,
        opciones: [R`(−1;0;2)`, R`(1;0;2)`, R`(2;0;−1)`, R`(−1;0;1)`], correcta: 0,
        explicacion: R`C es paralelo a y. Pasa por la arista de arriba-enfrente (x = 1, z = 1) y corta la cara de atrás en z = ½. Su ecuación es −x + 2z = 1: corta x en −1 y z en ½ → recíprocos −1, 0, 2 → <b>(−1;0;2)</b>.` },
      { tipo: 'vf', guia: 'P14', figura: Fabc, texto: R`El plano B, vertical y que corta el eje y en ⅓, tiene índices (0;3;0).`, respuesta: true,
        explicacion: R`Verdadero: es paralelo a x y a z (∞, ⅓, ∞) → recíprocos 0, 3, 0.` },
      { tipo: 'opcion', guia: 'P14', figura: Fpunteado, texto: R`El plano vertical <b>B</b> corta la arista de atrás en y = ¼ y la de enfrente en y = ⅔. ¿Cuáles son sus índices?`,
        opciones: [R`(−5;12;0)`, R`(0;4;0)`, R`(5;12;0)`, R`(−3;8;0)`], correcta: 0,
        explicacion: R`B es paralelo a z. En el plano xy une (0,¼) con (1,⅔): la recta es −5x + 12y = 3, que corta x en −⅗ y y en ¼. Recíprocos −5/3 y 4; por 3 → <b>(−5;12;0)</b>.` },
      { tipo: 'opcion', guia: 'P14', figura: Fpunteado, texto: R`¿Cuáles son los índices del plano <b>C</b>? (El plano A, la cara de arriba, es el (0;0;1).)`,
        opciones: [R`(0;2;3)`, R`(0;3;2)`, R`(0;2;−3)`, R`(2;0;3)`], correcta: 0,
        explicacion: R`C es paralelo a x, corta z en ⅔ y y en 1: recíprocos 0, 1, 3/2; por 2 → <b>(0;2;3)</b>.` }
    ],
    actividades: [
      { tipo: 'dibujo', titulo: 'Problema 15 de la guía: dibuja los planos',
        enunciado: R`Dibuja en un cubo cada plano: a) (2;−1;3), b) (−2;1;1), c) (1;0;2), d) (2;0;−3). Receta: saca las intersecciones como 1/h, 1/k, 1/l; si alguna es negativa, mueve el origen una celda en ese eje (a la esquina opuesta) y mide desde ahí; un índice 0 significa que el plano es paralelo a ese eje.`,
        referencia: R`<p><b>a) (2;−1;3)</b> → intersecciones ½, −1, ⅓. Origen nuevo en (0,1,0). Triángulo con vértices (½,1,0), (0,0,0) y (0,1,⅓).<br><b>b) (−2;1;1)</b> → −½, 1, 1. Origen nuevo en (1,0,0). Triángulo (½,0,0), (1,1,0), (1,0,1).<br><b>c) (1;0;2)</b> → 1, ∞, ½. Paralelo a y: rectángulo (1,0,0), (1,1,0), (0,1,½), (0,0,½).<br><b>d) (2;0;−3)</b> → ½, ∞, −⅓. Origen nuevo en (0,0,1); paralelo a y: rectángulo (0,0,⅔), (0,1,⅔), (½,1,1), (½,0,1).</p>`,
        figuras: [
          { pie: 'a) (2;−1;3)', planos: [{ v: [[0.5, 1, 0], [0, 0, 0], [0, 1, 1 / 3]] }], marcas: [{ p: [0, 1, 0], t: 'O′', dx: 4, dy: 16 }, { p: [0.5, 1, 0], t: '½', dx: 6, dy: 14 }, { p: [0, 1, 1 / 3], t: '⅓' }] },
          { pie: 'b) (−2;1;1)', planos: [{ v: [[0.5, 0, 0], [1, 1, 0], [1, 0, 1]] }], marcas: [{ p: [1, 0, 0], t: 'O′', dx: -22, dy: 4 }, { p: [0.5, 0, 0], t: '½', dx: -16, dy: 12 }] },
          { pie: 'c) (1;0;2)', planos: [{ v: [[1, 0, 0], [1, 1, 0], [0, 1, 0.5], [0, 0, 0.5]] }], marcas: [{ p: [0, 0, 0.5], t: '½', dx: 6, dy: -4 }] },
          { pie: 'd) (2;0;−3)', planos: [{ v: [[0, 0, 2 / 3], [0, 1, 2 / 3], [0.5, 1, 1], [0.5, 0, 1]] }], marcas: [{ p: [0, 0, 1], t: 'O′', dx: 6, dy: -6 }, { p: [0, 0, 2 / 3], t: '⅔', dx: 6, dy: 4 }, { p: [0.5, 0, 1], t: '½', dx: -18, dy: -4 }] }
        ] }
    ]
  });
})();
