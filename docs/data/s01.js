(function () {
  const R = String.raw;
  registrarSeccion({
    id: 's01',
    num: 1,
    titulo: 'Cristales y redes',
    unidad: 'Unidad 1 · Cristales y crecimiento',
    libro: 'Streetman & Banerjee, 7ª ed., §1.1–1.2',
    minutos: 40,
    objetivos: [
      'Distinguir sólidos amorfos, policristalinos y cristalinos, y celda primitiva contra celda unitaria.',
      'Contar átomos por celda en sc, bcc, fcc y diamante, y calcular la fracción de empaquetamiento.',
      'Explicar en qué se parecen y en qué se diferencian el diamante y la zinc blenda.',
      'Calcular densidades de átomos por volumen (cm⁻³) y por plano (cm⁻²).',
      'Obtener índices de Miller de planos y direcciones, y la distancia entre planos.'
    ],
    lectura: R`
<h3>1. Cómo se acomodan los átomos de un sólido</h3>
<p>Antes de hablar de bandas o de diodos hay que saber dónde están los átomos. <mark>Según su orden atómico, los sólidos se clasifican en amorfos, policristalinos y cristalinos.</mark> En un sólido <b>amorfo</b> (vidrio, SiO₂ térmico, silicio amorfo de celdas solares) cada átomo tiene vecinos más o menos parecidos, pero no hay un patrón que se repita a distancias grandes: solo hay orden de corto alcance. Un sólido <b>policristalino</b> está hecho de muchos granos; dentro de cada grano los átomos sí están ordenados, pero cada grano tiene otra orientación y entre ellos hay fronteras de grano. En un <b>cristal</b> (o monocristal), el mismo arreglo periódico se mantiene en todo el volumen.</p>
<p>Los dispositivos se fabrican en monocristal porque las fronteras de grano y los defectos estorban el paso de los electrones y crean estados indeseados.</p>
<div class="trampa"><b>Trampa de examen.</b> "Amorfo, policristalino y cristalino" es la clasificación por <i>orden atómico</i>. "Aislante, semiconductor y conductor" es otra clasificación, por <i>conductividad</i> (banda prohibida). Si te preguntan una y contestas la otra, está mal aunque las dos listas sean correctas.</div>

<h3>2. Red, base y celdas</h3>
<p>Un cristal se describe con dos ingredientes. La <b>red</b> es un conjunto de puntos en el espacio que se repite de forma periódica; la <b>base</b> es el átomo o grupo de átomos que se coloca en cada punto. <mark>Cristal = red + base.</mark> Si conoces la base en un punto, trasladándola por los vectores de la red reconstruyes todo el cristal.</p>
<p>Para no dibujar el cristal entero se usa una celda que, repetida, lo llena. <mark>La celda primitiva es la celda más pequeña posible y contiene exactamente un punto de red.</mark> La <b>celda unitaria</b> (o convencional) puede ser más grande y tener puntos también en el centro del cuerpo o de las caras; se elige porque muestra mejor la simetría de la red, por ejemplo un cubo.</p>
<div class="trampa"><b>Trampa de examen.</b> En la fcc la celda unitaria es un cubo de lado a con 4 puntos de red; su celda primitiva es un romboedro con 1 solo punto. Decir que el cubo fcc es la celda primitiva es <b>falso</b>.</div>

<h3>3. Las tres redes cúbicas</h3>
<p>Muchos semiconductores se describen con redes cúbicas. Al contar átomos, recuerda cuánto de cada átomo queda dentro del cubo: <mark>un átomo de esquina cuenta 1/8, uno de cara 1/2 y uno del centro cuenta 1.</mark></p>
<figure><svg viewBox="0 0 490 195" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><line x1="60.0" y1="114.0" x2="22.0" y2="140.0" stroke="#888" stroke-dasharray="4 3"/><line x1="60.0" y1="114.0" x2="130.0" y2="114.0" stroke="#888" stroke-dasharray="4 3"/><line x1="60.0" y1="114.0" x2="60.0" y2="44.0" stroke="#888" stroke-dasharray="4 3"/><line x1="22.0" y1="140.0" x2="92.0" y2="140.0" stroke="#555"/><line x1="92.0" y1="140.0" x2="92.0" y2="70.0" stroke="#555"/><line x1="92.0" y1="70.0" x2="22.0" y2="70.0" stroke="#555"/><line x1="22.0" y1="70.0" x2="22.0" y2="140.0" stroke="#555"/><line x1="130.0" y1="114.0" x2="92.0" y2="140.0" stroke="#555"/><line x1="130.0" y1="114.0" x2="130.0" y2="44.0" stroke="#555"/><line x1="130.0" y1="44.0" x2="92.0" y2="70.0" stroke="#555"/><line x1="60.0" y1="44.0" x2="22.0" y2="70.0" stroke="#555"/><line x1="60.0" y1="44.0" x2="130.0" y2="44.0" stroke="#555"/><circle cx="60.0" cy="114.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="60.0" cy="44.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="130.0" cy="114.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="22.0" cy="140.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="130.0" cy="44.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="22.0" cy="70.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="92.0" cy="140.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="92.0" cy="70.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><text x="72" y="168" text-anchor="middle" font-size="12">sc · cúbica simple</text><text x="72" y="184" text-anchor="middle" font-size="12" fill="#555">1 átomo/celda</text><line x1="220.0" y1="114.0" x2="182.0" y2="140.0" stroke="#888" stroke-dasharray="4 3"/><line x1="220.0" y1="114.0" x2="290.0" y2="114.0" stroke="#888" stroke-dasharray="4 3"/><line x1="220.0" y1="114.0" x2="220.0" y2="44.0" stroke="#888" stroke-dasharray="4 3"/><line x1="182.0" y1="140.0" x2="252.0" y2="140.0" stroke="#555"/><line x1="252.0" y1="140.0" x2="252.0" y2="70.0" stroke="#555"/><line x1="252.0" y1="70.0" x2="182.0" y2="70.0" stroke="#555"/><line x1="182.0" y1="70.0" x2="182.0" y2="140.0" stroke="#555"/><line x1="290.0" y1="114.0" x2="252.0" y2="140.0" stroke="#555"/><line x1="290.0" y1="114.0" x2="290.0" y2="44.0" stroke="#555"/><line x1="290.0" y1="44.0" x2="252.0" y2="70.0" stroke="#555"/><line x1="220.0" y1="44.0" x2="182.0" y2="70.0" stroke="#555"/><line x1="220.0" y1="44.0" x2="290.0" y2="44.0" stroke="#555"/><circle cx="220.0" cy="114.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="220.0" cy="44.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="290.0" cy="114.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="182.0" cy="140.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="236.0" cy="92.0" r="6" fill="#dc2626" stroke="#1e293b" stroke-width="0.8"/><circle cx="290.0" cy="44.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="182.0" cy="70.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="252.0" cy="140.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="252.0" cy="70.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><text x="232" y="168" text-anchor="middle" font-size="12">bcc · centrada en cuerpo</text><text x="232" y="184" text-anchor="middle" font-size="12" fill="#555">2 átomos/celda</text><line x1="380.0" y1="114.0" x2="342.0" y2="140.0" stroke="#888" stroke-dasharray="4 3"/><line x1="380.0" y1="114.0" x2="450.0" y2="114.0" stroke="#888" stroke-dasharray="4 3"/><line x1="380.0" y1="114.0" x2="380.0" y2="44.0" stroke="#888" stroke-dasharray="4 3"/><line x1="342.0" y1="140.0" x2="412.0" y2="140.0" stroke="#555"/><line x1="412.0" y1="140.0" x2="412.0" y2="70.0" stroke="#555"/><line x1="412.0" y1="70.0" x2="342.0" y2="70.0" stroke="#555"/><line x1="342.0" y1="70.0" x2="342.0" y2="140.0" stroke="#555"/><line x1="450.0" y1="114.0" x2="412.0" y2="140.0" stroke="#555"/><line x1="450.0" y1="114.0" x2="450.0" y2="44.0" stroke="#555"/><line x1="450.0" y1="44.0" x2="412.0" y2="70.0" stroke="#555"/><line x1="380.0" y1="44.0" x2="342.0" y2="70.0" stroke="#555"/><line x1="380.0" y1="44.0" x2="450.0" y2="44.0" stroke="#555"/><circle cx="380.0" cy="114.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="380.0" cy="44.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="450.0" cy="114.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="342.0" cy="140.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="396.0" cy="127.0" r="6" fill="#dc2626" stroke="#1e293b" stroke-width="0.8"/><circle cx="361.0" cy="92.0" r="6" fill="#dc2626" stroke="#1e293b" stroke-width="0.8"/><circle cx="415.0" cy="79.0" r="6" fill="#dc2626" stroke="#1e293b" stroke-width="0.8"/><circle cx="450.0" cy="44.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="342.0" cy="70.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="412.0" cy="140.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><circle cx="396.0" cy="57.0" r="6" fill="#dc2626" stroke="#1e293b" stroke-width="0.8"/><circle cx="431.0" cy="92.0" r="6" fill="#dc2626" stroke="#1e293b" stroke-width="0.8"/><circle cx="377.0" cy="105.0" r="6" fill="#dc2626" stroke="#1e293b" stroke-width="0.8"/><circle cx="412.0" cy="70.0" r="6" fill="#2563eb" stroke="#1e293b" stroke-width="0.8"/><text x="392" y="168" text-anchor="middle" font-size="12">fcc · centrada en caras</text><text x="392" y="184" text-anchor="middle" font-size="12" fill="#555">4 átomos/celda</text></svg><figcaption>Azul: átomos de las esquinas (1/8 cada uno). Rojo: átomo del centro (bcc) o de las caras (fcc).</figcaption></figure>
<table>
<tr><th></th><th>sc</th><th>bcc</th><th>fcc</th></tr>
<tr><td>Átomos por celda</td><td>8·⅛ = 1</td><td>8·⅛ + 1 = 2</td><td>8·⅛ + 6·½ = 4</td></tr>
<tr><td>Las esferas se tocan a lo largo de</td><td>la arista: 2r = a</td><td>la diagonal del cuerpo: 4r = √3·a</td><td>la diagonal de cara: 4r = √2·a</td></tr>
<tr><td>Vecinos más cercanos</td><td>6</td><td>8</td><td>12</td></tr>
<tr><td>Fracción de empaquetamiento</td><td>0.52</td><td>0.68</td><td>0.74</td></tr>
</table>
<div class="formula">\[ \text{FE} = \frac{(\text{átomos por celda})\cdot \tfrac{4}{3}\pi r^{3}}{a^{3}} \]<p>FE es la fracción del volumen de la celda ocupada por esferas duras de radio r. Como r es proporcional a a, el resultado <b>no depende de a</b>: en fcc siempre da √2·π/6 ≈ 0.74 (Ejemplo 1-1 del libro).</p></div>

<h3>4. Diamante y zinc blenda</h3>
<p>El Si y el Ge cristalizan en la estructura de <b>diamante</b>. <mark>La red de diamante es una red fcc con una base de dos átomos: uno en (0,0,0) y otro en (¼,¼,¼)·a.</mark> Dicho de otra forma, son dos redes fcc que se meten una dentro de la otra, recorridas un cuarto de la diagonal del cubo. Cada átomo queda en el centro de un tetraedro con <b>4 vecinos más cercanos</b>, uno por cada enlace covalente. La celda cúbica contiene 8 átomos: los 4 de la fcc más los 4 de adentro.</p>
<p>La <b>zinc blenda</b> tiene exactamente la misma geometría. <mark>La diferencia es química: en la zinc blenda las dos subredes fcc son de elementos distintos (Ga en una y As en la otra); en el diamante las dos son del mismo elemento.</mark> El GaAs y casi todos los III–V son zinc blenda. Por eso en el GaAs cada Ga tiene como vecinos más cercanos a 4 As, y cada As a 4 Ga.</p>
<div class="clave"><b>Idea clave.</b> Diamante y zinc blenda: misma forma (fcc + base de 2, coordinación tetraédrica), distinto relleno. Si te piden "el nombre de la estructura de diamante cuando la forman dos elementos", la respuesta es zinc blenda.</div>
<div class="trampa"><b>Trampa de examen.</b> "El GaAs tiene estructura de diamante" es falso, y "la celda del diamante tiene 4 átomos" también: tiene 8. Otra frecuente: "en el GaAs los vecinos más cercanos de un Ga son átomos de Ga" (falso, son As).</div>

<h3>5. Densidad de átomos</h3>
<p>Dos cálculos se repiten en los exámenes. La <b>densidad volumétrica</b> es el número de átomos dentro de la celda entre su volumen. La <b>densidad superficial</b> de un plano es el número de átomos que caen dentro de ese plano (en la porción que corta la celda) entre el área de esa porción.</p>
<div class="formula">\[ N_{V} = \frac{\text{átomos por celda}}{a^{3}} \qquad N_{S} = \frac{\text{átomos en el plano}}{\text{área del plano en la celda}} \]<p>Con a en cm (1 Å = 10⁻⁸ cm), N_V sale en cm⁻³ y N_S en cm⁻².</p></div>
<div class="ejemplo"><b>Ejemplo.</b> Si, a = 5.43 Å, 8 átomos por celda: N_V = 8/(5.43×10⁻⁸ cm)³ = 5.0×10²² átomos/cm³. En el plano (100) de la celda hay 4 esquinas (¼ cada una) y 1 átomo en el centro de la cara: 2 átomos en un área a², así que N_S = 2/(5.43×10⁻⁸)² = 6.78×10¹⁴ cm⁻².</div>
<p>Para una fcc las áreas son: plano (100) → a², plano (110) → √2·a², plano (111) → (√3/2)·a². En los tres casos la fcc tiene 2 átomos efectivos en el plano.</p>
<p>Las áreas son las mismas para cualquier red cúbica; lo que cambia es cuántos átomos caen en el plano. En la sc: (100) → 1, (110) → 1, (111) → ½. En la bcc: (100) → 1, (110) → 2 (el átomo del centro del cubo cae justo en ese plano), (111) → ½. En el triángulo (111) cada esquina aporta solo ⅙. Como la densidad de átomos cambia de un plano a otro, <mark>un cristal es anisótropo: sus propiedades dependen de la dirección en que las midas</mark>; un material isótropo, como un vidrio, se comporta igual en todas.</p>
<div class="trampa"><b>Trampa de examen.</b> 1 Å = 10⁻⁸ cm, con exponente <b>negativo</b>. Si escribes 3×10⁸ cm el resultado sale absurdo (~10⁻²⁵ átomos/cm³). Revisa siempre que una densidad de sólido quede del orden de 10²² a 10²³ cm⁻³.</div>

<h3>6. Índices de Miller</h3>
<p>Para nombrar un plano se usa la receta de tres pasos: <mark>se toman las intersecciones del plano con los ejes (en unidades de a), se sacan sus recíprocos y se multiplican por el número más chico que los deje enteros.</mark> Si el plano es paralelo a un eje, la intersección es ∞ y el índice es 0. Si corta en el lado negativo, se pone una barra encima: (1̄00). Si el plano pasa por el origen, se mueve el origen a otra esquina antes de empezar.</p>
<div class="ejemplo"><b>Ejemplo 1-2 del libro.</b> Intersecciones 2a, 4a y 1a → recíprocos ½, ¼, 1 → por 4 → <b>(214)</b>.</div>
<figure><svg viewBox="0 0 470 190" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><line x1="78.0" y1="114.0" x2="40.0" y2="140.0" stroke="#888" stroke-dasharray="4 3"/><line x1="78.0" y1="114.0" x2="148.0" y2="114.0" stroke="#888" stroke-dasharray="4 3"/><line x1="78.0" y1="114.0" x2="78.0" y2="44.0" stroke="#888" stroke-dasharray="4 3"/><line x1="40.0" y1="140.0" x2="110.0" y2="140.0" stroke="#555"/><line x1="110.0" y1="140.0" x2="110.0" y2="70.0" stroke="#555"/><line x1="110.0" y1="70.0" x2="40.0" y2="70.0" stroke="#555"/><line x1="40.0" y1="70.0" x2="40.0" y2="140.0" stroke="#555"/><line x1="148.0" y1="114.0" x2="110.0" y2="140.0" stroke="#555"/><line x1="148.0" y1="114.0" x2="148.0" y2="44.0" stroke="#555"/><line x1="148.0" y1="44.0" x2="110.0" y2="70.0" stroke="#555"/><line x1="78.0" y1="44.0" x2="40.0" y2="70.0" stroke="#555"/><line x1="78.0" y1="44.0" x2="148.0" y2="44.0" stroke="#555"/><line x1="78.0" y1="114.0" x2="17.2" y2="155.6" stroke="#16a34a" stroke-width="1.2"/><text x="20.2" y="159.6" font-size="12" fill="#16a34a">x</text><line x1="78.0" y1="114.0" x2="176.0" y2="114.0" stroke="#16a34a" stroke-width="1.2"/><text x="179.0" y="118.0" font-size="12" fill="#16a34a">y</text><line x1="78.0" y1="114.0" x2="78.0" y2="19.5" stroke="#16a34a" stroke-width="1.2"/><text x="81.0" y="23.5" font-size="12" fill="#16a34a">z</text><polygon points="40.0,140.0 110.0,140.0 110.0,70.0 40.0,70.0" fill="#f59e0b" fill-opacity="0.45" stroke="#b45309" stroke-width="1.2"/><text x="90" y="170" text-anchor="middle" font-size="14" font-weight="bold">(100)</text><line x1="228.0" y1="114.0" x2="190.0" y2="140.0" stroke="#888" stroke-dasharray="4 3"/><line x1="228.0" y1="114.0" x2="298.0" y2="114.0" stroke="#888" stroke-dasharray="4 3"/><line x1="228.0" y1="114.0" x2="228.0" y2="44.0" stroke="#888" stroke-dasharray="4 3"/><line x1="190.0" y1="140.0" x2="260.0" y2="140.0" stroke="#555"/><line x1="260.0" y1="140.0" x2="260.0" y2="70.0" stroke="#555"/><line x1="260.0" y1="70.0" x2="190.0" y2="70.0" stroke="#555"/><line x1="190.0" y1="70.0" x2="190.0" y2="140.0" stroke="#555"/><line x1="298.0" y1="114.0" x2="260.0" y2="140.0" stroke="#555"/><line x1="298.0" y1="114.0" x2="298.0" y2="44.0" stroke="#555"/><line x1="298.0" y1="44.0" x2="260.0" y2="70.0" stroke="#555"/><line x1="228.0" y1="44.0" x2="190.0" y2="70.0" stroke="#555"/><line x1="228.0" y1="44.0" x2="298.0" y2="44.0" stroke="#555"/><line x1="228.0" y1="114.0" x2="167.2" y2="155.6" stroke="#16a34a" stroke-width="1.2"/><text x="170.2" y="159.6" font-size="12" fill="#16a34a">x</text><line x1="228.0" y1="114.0" x2="326.0" y2="114.0" stroke="#16a34a" stroke-width="1.2"/><text x="329.0" y="118.0" font-size="12" fill="#16a34a">y</text><line x1="228.0" y1="114.0" x2="228.0" y2="19.5" stroke="#16a34a" stroke-width="1.2"/><text x="231.0" y="23.5" font-size="12" fill="#16a34a">z</text><polygon points="190.0,140.0 298.0,114.0 298.0,44.0 190.0,70.0" fill="#f59e0b" fill-opacity="0.45" stroke="#b45309" stroke-width="1.2"/><text x="240" y="170" text-anchor="middle" font-size="14" font-weight="bold">(110)</text><line x1="378.0" y1="114.0" x2="340.0" y2="140.0" stroke="#888" stroke-dasharray="4 3"/><line x1="378.0" y1="114.0" x2="448.0" y2="114.0" stroke="#888" stroke-dasharray="4 3"/><line x1="378.0" y1="114.0" x2="378.0" y2="44.0" stroke="#888" stroke-dasharray="4 3"/><line x1="340.0" y1="140.0" x2="410.0" y2="140.0" stroke="#555"/><line x1="410.0" y1="140.0" x2="410.0" y2="70.0" stroke="#555"/><line x1="410.0" y1="70.0" x2="340.0" y2="70.0" stroke="#555"/><line x1="340.0" y1="70.0" x2="340.0" y2="140.0" stroke="#555"/><line x1="448.0" y1="114.0" x2="410.0" y2="140.0" stroke="#555"/><line x1="448.0" y1="114.0" x2="448.0" y2="44.0" stroke="#555"/><line x1="448.0" y1="44.0" x2="410.0" y2="70.0" stroke="#555"/><line x1="378.0" y1="44.0" x2="340.0" y2="70.0" stroke="#555"/><line x1="378.0" y1="44.0" x2="448.0" y2="44.0" stroke="#555"/><line x1="378.0" y1="114.0" x2="317.2" y2="155.6" stroke="#16a34a" stroke-width="1.2"/><text x="320.2" y="159.6" font-size="12" fill="#16a34a">x</text><line x1="378.0" y1="114.0" x2="476.0" y2="114.0" stroke="#16a34a" stroke-width="1.2"/><text x="479.0" y="118.0" font-size="12" fill="#16a34a">y</text><line x1="378.0" y1="114.0" x2="378.0" y2="19.5" stroke="#16a34a" stroke-width="1.2"/><text x="381.0" y="23.5" font-size="12" fill="#16a34a">z</text><polygon points="340.0,140.0 448.0,114.0 378.0,44.0" fill="#f59e0b" fill-opacity="0.45" stroke="#b45309" stroke-width="1.2"/><text x="390" y="170" text-anchor="middle" font-size="14" font-weight="bold">(111)</text></svg><figcaption>Los tres planos más usados en un cubo. El (100) es una cara; el (110) corta dos ejes y es paralelo al tercero; el (111) corta los tres ejes a la misma distancia.</figcaption></figure>
<p>La notación cambia con el tipo de paréntesis, y el profesor la pregunta:</p>
<table>
<tr><th>Notación</th><th>Significado</th><th>Ejemplo</th></tr>
<tr><td>(hkl)</td><td>un plano</td><td>(100)</td></tr>
<tr><td>{hkl}</td><td>familia de planos equivalentes por simetría</td><td>{100} = las 6 caras del cubo</td></tr>
<tr><td>[hkl]</td><td>una dirección</td><td>[111], la diagonal del cubo</td></tr>
<tr><td>⟨hkl⟩</td><td>familia de direcciones equivalentes</td><td>⟨100⟩ = los 6 sentidos de los ejes</td></tr>
</table>
<p>Una <b>dirección</b> [hkl] son las componentes del vector que la representa, reducidas a los enteros más chicos (de (1,0,½) a (0,1,1) el vector es (−1,1,½) → [2̄21]). <mark>En los cristales cúbicos, la dirección [hkl] es perpendicular al plano (hkl).</mark> En redes no cúbicas no necesariamente se cumple.</p>
<div class="formula">\[ d_{hkl} = \frac{a}{\sqrt{h^{2}+k^{2}+l^{2}}} \]<p>Distancia entre planos paralelos vecinos de la familia (hkl) en un cristal cúbico. En Si: d₁₀₀ = 5.43 Å, d₁₁₀ = 3.84 Å, d₁₁₁ = 3.14 Å. A índices más grandes, planos más juntos.</p></div>
<p>Cuidado con dos errores comunes: el orden de los índices sigue x, y, z (intersecciones 2a, 4a, a dan (214), no (241)), y nunca se usan las intersecciones directo, sino sus recíprocos.</p>

<h3>7. Defectos y cómo se "ven" los planos</h3>
<p>Ningún cristal real es perfecto. Los defectos se ordenan por dimensión: <b>0D</b> o puntuales (vacancia, átomo intersticial, impureza sustitucional como un dopante); <b>1D</b> o lineales (dislocaciones); <b>2D</b> o planares (superficie, fronteras de grano, fallas de apilamiento); <b>3D</b> o volumétricos (precipitados, cavidades). <mark>Una dislocación es un defecto lineal (1D), no puntual.</mark></p>
<p>Los planos de un cristal se identifican con <b>difracción de rayos X</b>: los planos separados una distancia d reflejan con interferencia constructiva solo cuando se cumple la ley de Bragg, nλ = 2d·sen θ. Así se orienta un lingote antes de cortarlo en obleas.</p>
`,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Definiciones que pregunta el profe',
        tarjetas: [
          { frente: '¿Cómo se clasifican los sólidos según su orden atómico?', reverso: 'Amorfos (sin orden de largo alcance), policristalinos (granos ordenados con orientaciones distintas) y cristalinos (un solo orden periódico en todo el volumen).' },
          { frente: 'Diferencia entre celda unitaria y celda primitiva', reverso: 'La primitiva es la celda más pequeña que llena el cristal y tiene exactamente 1 punto de red. La unitaria (convencional) puede ser más grande y se escoge porque muestra mejor la simetría.' },
          { frente: '¿Qué es la base de un cristal?', reverso: 'El átomo o grupo de átomos que se coloca en cada punto de la red. Cristal = red + base.' },
          { frente: 'Átomos por celda: sc, bcc, fcc, diamante', reverso: '1, 2, 4 y 8.' },
          { frente: 'Describe la estructura de diamante', reverso: 'Red fcc con base de 2 átomos iguales en (0,0,0) y (¼,¼,¼)a: dos fcc interpenetradas. Cada átomo tiene 4 vecinos en tetraedro.' },
          { frente: 'Diamante contra zinc blenda', reverso: 'Misma geometría. En diamante las dos subredes son del mismo elemento (Si, Ge); en zinc blenda son de elementos distintos (Ga y As en GaAs).' },
          { frente: 'Diferencia entre (hkl), {hkl}, [hkl] y ⟨hkl⟩', reverso: 'Un plano, una familia de planos, una dirección, una familia de direcciones.' },
          { frente: 'Defectos 0D, 1D, 2D y 3D', reverso: '0D: vacancia, intersticial, sustitucional. 1D: dislocaciones. 2D: superficie, fronteras de grano. 3D: precipitados, cavidades.' },
          { frente: '¿Con qué técnica se identifican los planos cristalinos?', reverso: R`Difracción de rayos X, con la ley de Bragg \(n\lambda = 2d\sin\theta\).` }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: densidades del Si (Ejemplo 1-3)',
        enunciado: R`El Si tiene estructura de diamante con a = 5.43 Å. Calcula los átomos por cm³ y los átomos por cm² en la superficie (100).`,
        pasos: [
          R`Átomos en la celda de diamante: los de la fcc (8·⅛ + 6·½ = 4) más los 4 de adentro = <b>8 átomos</b>.`,
          R`Pasa a cm: a = 5.43 Å = 5.43×10⁻⁸ cm, así que a³ = 1.60×10⁻²² cm³.`,
          R`\(N_V = \dfrac{8}{1.60\times10^{-22}} = 5.0\times10^{22}\) átomos/cm³.`,
          R`En la cara (100) quedan 4 esquinas (¼ de cada una dentro de la cara) y 1 átomo en el centro de la cara: 2 átomos en un área a² = 2.95×10⁻¹⁵ cm².`,
          R`\(N_S = \dfrac{2}{2.95\times10^{-15}} = 6.78\times10^{14}\) átomos/cm².`,
          R`Comprobación con la densidad de masa: 5.0×10²² × 28.1 / 6.022×10²³ = 2.33 g/cm³, que es el valor tabulado del Si.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: el problema del examen 1',
        enunciado: R`Un material tiene celda cúbica centrada en las caras (fcc, base monoatómica) con a = 3 Å. ¿Cuántos átomos hay por cm³?`,
        respuesta: 1.48e23,
        tolerancia: 0.03,
        unidades: 'átomos/cm³',
        pasos: [
          R`fcc: 8·⅛ + 6·½ = 4 átomos por celda.`,
          R`a = 3×10⁻⁸ cm (exponente negativo), a³ = 2.7×10⁻²³ cm³.`,
          R`\(N_V = 4/2.7\times10^{-23} = 1.48\times10^{23}\) átomos/cm³.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: densidad en el plano (110)',
        enunciado: R`Una red fcc monoatómica tiene a = 5 Å (Problema 1.7). ¿Cuántos átomos por cm² hay en el plano (110)?`,
        respuesta: 5.66e14,
        tolerancia: 0.03,
        unidades: 'átomos/cm²',
        pasos: [
          R`El plano (110) corta la celda en un rectángulo de lados a y √2·a: área √2·a² = 1.414 × (5×10⁻⁸)² = 3.54×10⁻¹⁵ cm².`,
          R`Átomos dentro del rectángulo: 4 esquinas × ¼ = 1, más 2 átomos de cara partidos a la mitad por los lados largos (2 × ½ = 1). Total 2.`,
          R`\(N_S = 2/3.54\times10^{-15} = 5.66\times10^{14}\) átomos/cm².`
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja en la pizarra',
        enunciado: R`Dibuja un cubo con sus ejes x, y, z saliendo de una esquina. En un cubo marca el plano (110) y en otro el plano (111). En el segundo cubo traza además la dirección [111] desde el origen. Revisa: ¿la flecha queda perpendicular al plano?`,
        referencia: R`<figure><svg viewBox="0 0 370 190" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif"><defs><marker id="s01fl" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#dc2626"/></marker></defs><line x1="78.0" y1="114.0" x2="40.0" y2="140.0" stroke="#888" stroke-dasharray="4 3"/><line x1="78.0" y1="114.0" x2="148.0" y2="114.0" stroke="#888" stroke-dasharray="4 3"/><line x1="78.0" y1="114.0" x2="78.0" y2="44.0" stroke="#888" stroke-dasharray="4 3"/><line x1="40.0" y1="140.0" x2="110.0" y2="140.0" stroke="#555"/><line x1="110.0" y1="140.0" x2="110.0" y2="70.0" stroke="#555"/><line x1="110.0" y1="70.0" x2="40.0" y2="70.0" stroke="#555"/><line x1="40.0" y1="70.0" x2="40.0" y2="140.0" stroke="#555"/><line x1="148.0" y1="114.0" x2="110.0" y2="140.0" stroke="#555"/><line x1="148.0" y1="114.0" x2="148.0" y2="44.0" stroke="#555"/><line x1="148.0" y1="44.0" x2="110.0" y2="70.0" stroke="#555"/><line x1="78.0" y1="44.0" x2="40.0" y2="70.0" stroke="#555"/><line x1="78.0" y1="44.0" x2="148.0" y2="44.0" stroke="#555"/><line x1="78.0" y1="114.0" x2="17.2" y2="155.6" stroke="#16a34a" stroke-width="1.2"/><text x="20.2" y="159.6" font-size="12" fill="#16a34a">x</text><line x1="78.0" y1="114.0" x2="176.0" y2="114.0" stroke="#16a34a" stroke-width="1.2"/><text x="179.0" y="118.0" font-size="12" fill="#16a34a">y</text><line x1="78.0" y1="114.0" x2="78.0" y2="19.5" stroke="#16a34a" stroke-width="1.2"/><text x="81.0" y="23.5" font-size="12" fill="#16a34a">z</text><polygon points="40.0,140.0 148.0,114.0 148.0,44.0 40.0,70.0" fill="#f59e0b" fill-opacity="0.45" stroke="#b45309" stroke-width="1.2"/><text x="90" y="170" text-anchor="middle" font-size="14" font-weight="bold">(110)</text><line x1="248.0" y1="114.0" x2="210.0" y2="140.0" stroke="#888" stroke-dasharray="4 3"/><line x1="248.0" y1="114.0" x2="318.0" y2="114.0" stroke="#888" stroke-dasharray="4 3"/><line x1="248.0" y1="114.0" x2="248.0" y2="44.0" stroke="#888" stroke-dasharray="4 3"/><line x1="210.0" y1="140.0" x2="280.0" y2="140.0" stroke="#555"/><line x1="280.0" y1="140.0" x2="280.0" y2="70.0" stroke="#555"/><line x1="280.0" y1="70.0" x2="210.0" y2="70.0" stroke="#555"/><line x1="210.0" y1="70.0" x2="210.0" y2="140.0" stroke="#555"/><line x1="318.0" y1="114.0" x2="280.0" y2="140.0" stroke="#555"/><line x1="318.0" y1="114.0" x2="318.0" y2="44.0" stroke="#555"/><line x1="318.0" y1="44.0" x2="280.0" y2="70.0" stroke="#555"/><line x1="248.0" y1="44.0" x2="210.0" y2="70.0" stroke="#555"/><line x1="248.0" y1="44.0" x2="318.0" y2="44.0" stroke="#555"/><line x1="248.0" y1="114.0" x2="187.2" y2="155.6" stroke="#16a34a" stroke-width="1.2"/><text x="190.2" y="159.6" font-size="12" fill="#16a34a">x</text><line x1="248.0" y1="114.0" x2="346.0" y2="114.0" stroke="#16a34a" stroke-width="1.2"/><text x="349.0" y="118.0" font-size="12" fill="#16a34a">y</text><line x1="248.0" y1="114.0" x2="248.0" y2="19.5" stroke="#16a34a" stroke-width="1.2"/><text x="251.0" y="23.5" font-size="12" fill="#16a34a">z</text><polygon points="210.0,140.0 318.0,114.0 248.0,44.0" fill="#f59e0b" fill-opacity="0.45" stroke="#b45309" stroke-width="1.2"/><line x1="248.0" y1="114.0" x2="280.0" y2="70.0" stroke="#dc2626" stroke-width="2" marker-end="url(#s01fl)"/><text x="284.0" y="66.0" font-size="12" fill="#dc2626">[111]</text><text x="260" y="170" text-anchor="middle" font-size="14" font-weight="bold">(111)</text></svg></figure><p>Tu dibujo debe tener: el (110) como un rectángulo diagonal que corta x = 1 y y = 1 y es paralelo a z; el (111) como un triángulo que une los puntos (1,0,0), (0,1,0) y (0,0,1); la flecha [111] del origen a la esquina opuesta (1,1,1), atravesando el triángulo de forma perpendicular, porque en cúbicos [hkl] ⟂ (hkl).</p>`
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`La celda primitiva de cualquier red contiene exactamente un punto de red.`, respuesta: true,
          explicacion: R`Verdadero: esa es su definición; por eso es la más pequeña posible.` },
        { tipo: 'vf', texto: R`El cubo de lado a de la red fcc es también su celda primitiva.`, respuesta: false,
          explicacion: R`Falso: el cubo fcc contiene 4 puntos de red; es la celda unitaria convencional. La primitiva (un romboedro) tiene 1.` },
        { tipo: 'vf', texto: R`En la red bcc las esferas duras se tocan a lo largo de la diagonal de una cara.`, respuesta: false,
          explicacion: R`Falso: en bcc se tocan a lo largo de la diagonal del cuerpo (4r = √3·a). La diagonal de cara es la de la fcc.` },
        { tipo: 'vf', texto: R`La fracción de empaquetamiento de la fcc aumenta si aumenta la constante de red.`, respuesta: false,
          explicacion: R`Falso: el radio crece en la misma proporción que a, y la fracción queda fija en √2·π/6 ≈ 0.74.` },
        { tipo: 'vf', texto: R`La estructura de diamante es una red fcc con una base de dos átomos idénticos separados un cuarto de la diagonal del cubo.`, respuesta: true,
          explicacion: R`Verdadero: un átomo en (0,0,0) y otro en (¼,¼,¼)a; equivale a dos fcc interpenetradas.` },
        { tipo: 'vf', texto: R`En el GaAs, los cuatro vecinos más cercanos de un átomo de Ga son átomos de Ga.`, respuesta: false,
          explicacion: R`Falso: en la zinc blenda las subredes se alternan; los vecinos más cercanos de un Ga son 4 átomos de As.` },
        { tipo: 'vf', texto: R`El Si y el GaAs tienen la misma estructura cristalina, la de diamante; solo cambia la constante de red.`, respuesta: false,
          explicacion: R`Falso: el GaAs es zinc blenda. La geometría es igual, pero sus dos subredes son de elementos distintos.` },
        { tipo: 'vf', texto: R`En un cristal cúbico, la dirección [110] es perpendicular al plano (110).`, respuesta: true,
          explicacion: R`Verdadero: en redes cúbicas [hkl] ⟂ (hkl). En redes no cúbicas en general no se cumple.` },
        { tipo: 'vf', texto: R`Un plano que corta los ejes en 2a, 4a y a tiene índices de Miller (241).`, respuesta: false,
          explicacion: R`Falso: recíprocos ½, ¼, 1; por 4 da (214). Se respetan el orden x, y, z.` },
        { tipo: 'vf', texto: R`Si un plano es paralelo al eje z, su tercer índice de Miller es 0.`, respuesta: true,
          explicacion: R`Verdadero: la intersección con z es ∞ y su recíproco es 0.` },
        { tipo: 'vf', texto: R`Los planos (100), (010) y (001) de un cristal cúbico pertenecen a la misma familia {100}.`, respuesta: true,
          explicacion: R`Verdadero: son equivalentes por simetría; las llaves { } indican la familia.` },
        { tipo: 'vf', texto: R`En un cristal cúbico, según \(d = a/\sqrt{h^2+k^2+l^2}\), los planos (111) vecinos están más juntos entre sí que los planos (100) vecinos.`, respuesta: true,
          explicacion: R`Verdadero: d₁₁₁ = a/√3 ≈ 0.58a, menor que d₁₀₀ = a. A índices más grandes, planos más juntos.` },
        { tipo: 'vf', texto: R`El Si tiene unos 5×10²² átomos/cm³ porque su celda cúbica contiene 4 átomos.`, respuesta: false,
          explicacion: R`Falso: el número es correcto, pero la celda de diamante contiene 8 átomos; con 4 saldría 2.5×10²².` },
        { tipo: 'vf', texto: R`Un sólido policristalino no tiene orden atómico en ninguna escala.`, respuesta: false,
          explicacion: R`Falso: cada grano está ordenado; lo que falta es una orientación común entre granos.` },
        { tipo: 'vf', texto: R`Un átomo de P que ocupa el sitio de un Si en la red es un defecto puntual (0D).`, respuesta: true,
          explicacion: R`Verdadero: una impureza sustitucional es un defecto 0D, igual que vacancias e intersticiales. Las dislocaciones son 1D.` },
        { tipo: 'vf', texto: R`En la estructura de diamante, cada átomo forma enlaces con 4 vecinos colocados en los vértices de un tetraedro.`, respuesta: true,
          explicacion: R`Verdadero: coordinación 4, enlaces covalentes tetraédricos.` },
        { tipo: 'opcion', texto: R`¿Qué notación representa la familia de direcciones equivalentes a [100]?`,
          opciones: [R`⟨100⟩`, R`{100}`, R`(100)`, R`[100]`], correcta: 0,
          explicacion: R`⟨ ⟩ es familia de direcciones; { } es familia de planos; ( ) un plano; [ ] una dirección.` },
        { tipo: 'opcion', texto: R`¿Cuántos átomos contiene la celda cúbica de la estructura de diamante?`,
          opciones: [R`2`, R`4`, R`8`, R`14`], correcta: 2,
          explicacion: R`4 de la fcc (esquinas y caras) más 4 interiores = 8.` },
        { tipo: 'numerica', texto: R`Un material fcc tiene a = 3 Å. ¿Cuántos átomos por cm² hay en el plano (100)?`,
          respuesta: 2.22e15, tolerancia: 0.03, unidades: 'átomos/cm²',
          explicacion: R`2 átomos en a² = 9×10⁻¹⁶ cm²: 2/9×10⁻¹⁶ = 2.22×10¹⁵ cm⁻².` },
        { tipo: 'numerica', texto: R`Con \(d = a/\sqrt{h^2+k^2+l^2}\), ¿cuál es la distancia entre planos (110) vecinos en el Si (a = 5.43 Å)? Responde en Å.`,
          respuesta: 3.84, tolerancia: 0.02, unidades: 'Å',
          explicacion: R`d = a/√(1+1+0) = 5.43/1.414 = 3.84 Å.` }
      ]
    }
  });
})();
