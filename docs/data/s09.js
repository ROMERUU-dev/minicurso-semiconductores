(function () {
  const R = String.raw;
  registrarSeccion({
    id: 's09',
    num: 9,
    titulo: 'Fabricación de uniones p-n',
    unidad: 'Unidad 5 · Uniones',
    libro: 'Streetman & Banerjee, 7ª ed., §5.1',
    minutos: 40,
    objetivos: [
      'Comparar oxidación seca y húmeda y explicar para qué sirve el SiO₂.',
      'Distinguir el perfil de difusión con fuente ilimitada (erfc) y con fuente limitada (gaussiano), y usar la regla de profundidad ∝ √(Dt).',
      'Describir la implantación de iones (Rp, ΔRp, recocido, RTP, canalización) y sus ventajas frente a la difusión.',
      'Explicar CVD, fotolitografía (resist positivo y negativo), grabado húmedo y seco, y metalización.',
      'Ordenar el flujo de fabricación de un diodo planar.'
    ],
    lectura: R`
<p>Hasta aquí estudiamos el material. Para hacer un diodo hay que poder dopar <b>sólo donde queremos</b>: abrir ventanas en una máscara sobre la oblea y meter los dopantes por ahí. Con unos cuantos procesos básicos, combinados en distinto orden, se fabrica desde un diodo hasta un microprocesador. El crecimiento del cristal y la epitaxia ya los vimos en el capítulo 1; aquí van los procesos de §5.1.</p>

<h3>1. Oxidación térmica</h3>
<p>Las obleas se meten en un tubo de cuarzo dentro de un horno (el libro da ~800–1000 °C) y se hace pasar oxígeno seco o vapor de agua:</p>
<div class="formula">\[ \text{Si} + \text{O}_2 \rightarrow \text{SiO}_2\ \ (\text{seca}) \qquad \text{Si} + 2\,\text{H}_2\text{O} \rightarrow \text{SiO}_2 + 2\,\text{H}_2\ \ (\text{húmeda}) \]</div>
<p><mark>En los dos casos el óxido crece consumiendo silicio de la oblea</mark>: por cada micra de SiO₂ se gastan 0.44 µm de Si. El oxidante tiene que difundirse a través del óxido ya formado hasta la interfaz Si–SiO₂, por eso el crecimiento se hace más lento conforme el óxido engruesa. <mark>La oxidación húmeda es mucho más rápida y se usa para óxidos gruesos; la seca es lenta pero da un óxido más denso y de mejor calidad</mark>, el que se usa en óxidos delgados como el de compuerta.</p>
<p>El SiO₂ sirve como máscara contra la difusión y la implantación, como aislante entre capas, como óxido de compuerta y para pasivar la superficie. Que el Si tenga un óxido nativo estable, con una interfaz eléctricamente muy buena, es una de las razones principales por las que la microelectrónica se hace en silicio.</p>

<h3>2. Difusión de dopantes</h3>
<p>Primero, el vocabulario. El Si puro es <b>intrínseco</b>: n0 = p0 = ni. Al introducirle donadores (P, As) o aceptores (B) en una concentración mucho mayor que ni se vuelve <b>extrínseco</b>, tipo n o tipo p (Streetman §3.2.4). <mark>Dopar es lo que vuelve extrínseco al semiconductor; para hacerlo solo en ciertas zonas se usan dos técnicas: la difusión térmica y la implantación iónica</mark>. Las dos necesitan una máscara que decida por dónde entra el dopante: SiO₂ para la difusión; SiO₂, resist o metal para la implantación.</p>
<p>Ya con ventanas abiertas en el óxido, las obleas se calientan (~800–1100 °C) en una atmósfera que trae el dopante: BBr₃, B₂O₃ o BCl₃ para boro; POCl₃, PH₃ o P₂O₅ para fósforo. Los átomos entran por la superficie y avanzan de mayor a menor concentración, igual que los portadores de §4.4. El óxido los bloquea porque dentro de él difunden muy lento.</p>
<div class="formula">\[ D = D_0\,e^{-E_A/kT}, \qquad \text{profundidad típica} \sim \sqrt{D\,t} \]<p>D depende exponencialmente de la temperatura (Arrhenius), por eso el horno se controla a unos cuantos grados. Al producto Dt se le llama presupuesto térmico.</p></div>
<p>El perfil depende de cómo se suministra el dopante:</p>
<ul>
<li><b>Fuente ilimitada</b> (la concentración en la superficie se mantiene constante; predepósito): perfil de <b>función error complementaria</b> (erfc).</li>
<li><b>Fuente limitada</b> (una cantidad fija ya depositada que se redistribuye; redistribución o <i>drive-in</i>): perfil <b>gaussiano</b>.</li>
</ul>
<p><mark>La unión queda en la profundidad donde la concentración del dopante introducido iguala al dopaje de fondo del sustrato</mark>. Hacia la superficie domina Na (tipo p) y más adentro domina Nd (tipo n).</p>
<figure><svg viewBox="0 0 500 270" role="img" aria-label="Perfil de dopante difundido y posición de la unión" font-family="system-ui, sans-serif" font-size="14"><defs><marker id="a9a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#1f2937"/></marker></defs><line x1="70" y1="220" x2="470" y2="220" stroke="#1f2937" stroke-width="1.8" marker-end="url(#a9a)"/><text x="470" y="260" text-anchor="end">x (profundidad)</text><line x1="70" y1="220" x2="70" y2="26" stroke="#1f2937" stroke-width="1.8" marker-end="url(#a9a)"/><text x="78" y="30">N (escala log)</text><path d="M70.0 70.0 L76.4 70.8 L82.8 71.7 L89.2 72.6 L95.6 73.5 L102.0 74.5 L108.4 75.6 L114.8 76.7 L121.2 77.9 L127.6 79.1 L134.0 80.4 L140.4 81.7 L146.8 83.1 L153.2 84.6 L159.6 86.1 L166.0 87.7 L172.4 89.3 L178.8 91.0 L185.2 92.7 L191.6 94.6 L198.0 96.4 L204.4 98.4 L210.8 100.4 L217.2 102.5 L223.6 104.6 L230.0 106.8 L236.4 109.1 L242.8 111.4 L249.2 113.8 L255.6 116.3 L262.0 118.8 L268.4 121.4 L274.8 124.0 L281.2 126.8 L287.6 129.6 L294.0 132.4 L300.4 135.4 L306.8 138.4 L313.2 141.4 L319.6 144.6 L326.0 147.8 L332.4 151.1 L338.8 154.4 L345.2 157.8 L351.6 161.3 L358.0 164.9 L364.4 168.5 L370.8 172.2 L377.2 175.9 L383.6 179.8 L390.0 183.7 L396.4 187.7 L402.8 191.7 L409.2 195.8 L415.6 200.0 L422.0 204.3 L428.4 208.6 L434.8 213.0 L441.2 217.4" fill="none" stroke="#dc2626" stroke-width="2.6"/><text x="230" y="95" fill="#dc2626">Na(x) introducido</text><line x1="70" y1="160.0" x2="460" y2="160.0" stroke="#1d4ed8" stroke-width="2.4"/><text x="370" y="152.0" fill="#1d4ed8">Nd de fondo</text><line x1="349.2" y1="220" x2="349.2" y2="40" stroke="#374151" stroke-dasharray="5 4"/><text x="319.2" y="240">unión xj</text><text x="189.6" y="50" font-size="16" font-weight="600">lado p</text><text x="379.2" y="50" font-size="16" font-weight="600">lado n</text></svg><figcaption>Boro difundido en Si tipo n: la unión queda donde Na(x) cruza el dopaje de fondo Nd.</figcaption></figure>
<div class="trampa"><b>Trampa de examen.</b> «Si se duplica el tiempo de difusión, la unión queda al doble de profundidad.» Falso: la profundidad va como √(Dt). Duplicar t la aumenta √2 ≈ 1.41 veces; para duplicarla hay que cuadruplicar el tiempo, o subir la temperatura.</div>

<h3>3. Procesamiento térmico rápido (RTP)</h3>
<p>En vez de hornear un lote durante minutos u horas, se calienta una sola oblea con lámparas de tungsteno-halógeno a unos 50–100 °C/s, se mantiene unos segundos a ~1000 °C y se apagan las lámparas. La temperatura funciona como interruptor. <mark>El objetivo del RTP es reducir el presupuesto térmico Dt</mark> para que los perfiles de dopaje no se corran. Se usa para recocer implantaciones, oxidar y depositar películas.</p>

<h3>4. Implantación de iones</h3>
<p>Se ionizan átomos del dopante, se separan por masa, se aceleran (de varios keV a algunos MeV) y el haz barre la oblea. Los iones pierden energía en choques y se detienen alrededor de una profundidad media llamada <b>alcance proyectado Rp</b>, con una dispersión ΔRp (<i>straggle</i>). Para una dosis Φ (iones/cm²) el perfil es casi gaussiano:</p>
<div class="formula">\[ N(x) = \frac{\Phi}{\sqrt{2\pi}\,\Delta R_p}\exp\!\left[-\frac{1}{2}\left(\frac{x-R_p}{\Delta R_p}\right)^{2}\right] \]<p>Rp y ΔRp crecen con la energía. El pico, Φ/(√(2π)·ΔRp), está en x = Rp, es decir, <i>debajo</i> de la superficie.</p></div>
<p>Sus ventajas: se hace a baja temperatura (no mueve difusiones anteriores), la dosis se controla con precisión midiendo la corriente del haz, el barrido da gran uniformidad, se logran capas muy delgadas y basta fotorresist o metal como máscara. <mark>Su inconveniente es el daño a la red: se recuece para repararlo y para activar los dopantes</mark>, es decir, meterlos en sitios sustitucionales. Con RTP (~10 s) el perfil casi no se redistribuye; en un horno la gaussiana se ensancha (ΔRp² → ΔRp² + 2Dt). El GaAs se cubre con nitruro de silicio al recocerlo para que no pierda arsénico.</p>
<p>Un detalle que suele preguntarse aunque no viene en esta sección del libro: si el haz entra alineado con una dirección del cristal, los iones viajan por los «canales» entre filas de átomos y llegan más hondo. A esto se le llama <b>canalización</b> y se evita inclinando la oblea unos 7°.</p>
<div class="trampa"><b>Trampa de examen.</b> «En un perfil implantado la concentración máxima está en la superficie, igual que en la difusión.» Falso: el máximo está en Rp, dentro del material.</div>

<h3>5. Depósito químico en fase vapor (CVD)</h3>
<p>Unos gases reaccionan sobre la oblea y dejan una película: SiO₂ (silano, SiH₄, más un gas con oxígeno), nitruro Si₃N₄, polisilicio o silicio amorfo. Las variantes son LPCVD (a baja presión, ~100 mTorr) y PECVD (asistido por plasma, a menor temperatura). <mark>A diferencia de la oxidación térmica, el SiO₂ depositado por CVD no consume silicio del sustrato y se hace a menor temperatura</mark>, así que sirve cuando ya hay metal en la oblea o cuando el Si no está expuesto. La epitaxia VPE y el MOCVD del capítulo 1 son tipos de CVD que además mantienen el monocristal.</p>

<h3>6. Fotolitografía</h3>
<p>El patrón de cada capa está en una <b>retícula</b>: una placa de cuarzo con zonas opacas (óxido de hierro) escritas con un haz de electrones. La oblea se cubre de fotorresist girándola a ~3000 rpm (capa de ~0.5 µm). Luego se expone con luz UV a través de la retícula en un <b>stepper</b>, que expone un dado, se mueve al siguiente y se realinea con las capas anteriores. Al final se revela.</p>
<ul>
<li><b>Resist positivo</b>: lo expuesto se disuelve en el revelador; la imagen queda con la <b>misma</b> polaridad que la retícula.</li>
<li><b>Resist negativo</b>: se disuelve lo no expuesto; la imagen queda con polaridad <b>opuesta</b>.</li>
</ul>
<p><mark>Hoy se usa casi sólo resist positivo porque da mejor resolución</mark>. La resolución está limitada por la difracción:</p>
<div class="formula">\[ l_{\min} = \frac{0.8\,\lambda}{NA}, \qquad DOF = \frac{\lambda}{2\,(NA)^{2}} \]<p>NA ≈ 0.5 es la apertura numérica de la lente y DOF la profundidad de foco. Por eso se pasó de lámparas de mercurio (365 nm) a láseres de ArF (193 nm) y a EUV (13 nm). Bajar λ también reduce la DOF, y por eso la superficie se aplana con pulido químico-mecánico (CMP).</p></div>
<div class="trampa"><b>Trampa de examen.</b> «En un resist negativo, el revelador elimina las zonas que recibieron luz.» Falso: eso es el positivo. En el negativo la luz endurece el resist y se elimina lo no expuesto.</div>

<h3>7. Grabado</h3>
<p>Con el resist como máscara se quita el material de abajo. <mark>El grabado húmedo es selectivo pero isotrópico (ataca igual hacia los lados y socava la máscara); el grabado seco por iones reactivos (RIE) es anisotrópico</mark>. Un ejemplo húmedo es el HF diluido, que ataca el SiO₂ sin tocar el Si ni el resist. En el RIE, un plasma de radiofrecuencia (13.56 MHz) genera radicales que atacan químicamente (selectivo) e iones que golpean la oblea de frente (anisotrópico). La combinación da paredes verticales con buena selectividad. Hoy el grabado húmedo se usa sobre todo para limpiar obleas.</p>

<h3>8. Metalización</h3>
<p>Los contactos y las interconexiones se hacen depositando metal por evaporación (Au sobre GaAs) o por pulverización catódica, <i>sputtering</i> (Al sobre Si: iones de Ar⁺ arrancan átomos de un blanco de Al con ~1 % de Si y ~4 % de Cu). El metal se define con otra retícula, se graba con RIE y se sinteriza (~450 °C, ~30 min) para lograr un contacto óhmico. En los chips modernos el Al se cambió por Cu, de menor resistividad. El Cu se deposita por electrodepósito sobre una barrera de Ti, que hace falta porque el Cu se difunde rápido en el Si y forma trampas profundas. Al final se protege con nitruro (PECVD), se corta la oblea y se sueldan alambres de Au o Al.</p>

<h3>9. Un diodo planar paso a paso</h3>
<figure><svg viewBox="0 0 550 280" role="img" aria-label="Cortes de la fabricación de un diodo planar" font-family="system-ui, sans-serif" font-size="15"><defs><marker id="a9b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#dc2626"/></marker></defs><text x="10" y="24" font-weight="600">1. Oxidar</text><rect x="10" y="64" width="250" height="60" fill="#dbeafe" stroke="#1d4ed8"/><text x="252" y="114" fill="#1d4ed8" text-anchor="end">Si tipo n</text><rect x="10" y="50" width="250" height="14" fill="#e5e7eb" stroke="#6b7280"/><text x="16" y="44" font-size="14" fill="#374151">SiO₂</text><text x="290" y="24" font-weight="600">2–5. Litografía y RIE</text><rect x="290" y="64" width="250" height="60" fill="#dbeafe" stroke="#1d4ed8"/><text x="532" y="114" fill="#1d4ed8" text-anchor="end">Si tipo n</text><rect x="290" y="50" width="90" height="14" fill="#e5e7eb" stroke="#6b7280"/><rect x="450" y="50" width="90" height="14" fill="#e5e7eb" stroke="#6b7280"/><rect x="290" y="40" width="90" height="10" fill="#fde68a" stroke="#b45309"/><rect x="450" y="40" width="90" height="10" fill="#fde68a" stroke="#b45309"/><text x="386" y="44" font-size="14" fill="#b45309">ventana</text><text x="10" y="164" font-weight="600">6. Implantar boro</text><rect x="10" y="204" width="250" height="60" fill="#dbeafe" stroke="#1d4ed8"/><text x="252" y="254" fill="#1d4ed8" text-anchor="end">Si tipo n</text><rect x="10" y="190" width="90" height="14" fill="#e5e7eb" stroke="#6b7280"/><rect x="170" y="190" width="90" height="14" fill="#e5e7eb" stroke="#6b7280"/><path d="M90 204 Q90 234 120 234 L150 234 Q180 234 180 204 Z" fill="#fecaca" stroke="#dc2626"/><text x="128" y="224" fill="#dc2626">p</text><line x1="108" y1="173" x2="108" y2="188" stroke="#dc2626" stroke-width="1.6" marker-end="url(#a9b)"/><line x1="122" y1="173" x2="122" y2="188" stroke="#dc2626" stroke-width="1.6" marker-end="url(#a9b)"/><line x1="136" y1="173" x2="136" y2="188" stroke="#dc2626" stroke-width="1.6" marker-end="url(#a9b)"/><line x1="150" y1="173" x2="150" y2="188" stroke="#dc2626" stroke-width="1.6" marker-end="url(#a9b)"/><line x1="164" y1="173" x2="164" y2="188" stroke="#dc2626" stroke-width="1.6" marker-end="url(#a9b)"/><text x="186" y="180" font-size="14" fill="#dc2626">B⁺</text><text x="290" y="164" font-weight="600">7–8. Al y contacto</text><rect x="290" y="204" width="250" height="60" fill="#dbeafe" stroke="#1d4ed8"/><text x="532" y="254" fill="#1d4ed8" text-anchor="end">Si tipo n</text><rect x="290" y="190" width="90" height="14" fill="#e5e7eb" stroke="#6b7280"/><rect x="450" y="190" width="90" height="14" fill="#e5e7eb" stroke="#6b7280"/><path d="M370 204 Q370 234 400 234 L430 234 Q460 234 460 204 Z" fill="#fecaca" stroke="#dc2626"/><text x="408" y="224" fill="#dc2626">p</text><path d="M360 190 L380 190 L380 204 L450 204 L450 190 L470 190 L470 178 L360 178 Z" fill="#9ca3af" stroke="#374151"/><text x="478" y="182" font-size="14" fill="#374151">Al</text></svg><figcaption>Corte transversal en cuatro momentos: óxido, ventana abierta, región p implantada y contacto de Al.</figcaption></figure>
<ol>
<li>Oxidar la oblea de Si tipo n.</li>
<li>Cubrir con resist positivo.</li>
<li>Exponer a través de la retícula A (dopaje).</li>
<li>Revelar: se quita el resist expuesto.</li>
<li>Abrir ventanas en el SiO₂ con RIE.</li>
<li>Implantar boro por las ventanas: se forma la región p.</li>
<li>Quitar el resist y depositar Al por sputtering.</li>
<li>Con resist y la retícula B, definir y grabar el Al para dejarlo sólo en los contactos.</li>
</ol>
<div class="clave"><b>Idea clave.</b> Todo el proceso repite el ciclo «crecer o depositar una capa → litografía → grabar o dopar por la ventana». La litografía decide <i>dónde</i>; la oxidación, la difusión, la implantación, el CVD y la metalización deciden <i>qué</i> se pone.</div>
`,
    actividades: [
      {
        tipo: 'ordenar',
        titulo: 'Ordena el flujo de fabricación de un diodo planar',
        items: [
          'Oxidar la oblea de Si tipo n',
          'Cubrir con fotorresist positivo',
          'Exponer con UV a través de la retícula A',
          'Revelar y quitar el resist expuesto',
          'Abrir ventanas en el SiO₂ con RIE',
          'Implantar boro por las ventanas',
          'Quitar el resist y depositar Al por sputtering',
          'Litografía con la retícula B y grabar el Al fuera de los contactos'
        ]
      },
      {
        tipo: 'tarjetas',
        titulo: 'Procesos que pregunta el profe',
        tarjetas: [
          { frente: 'Oxidación seca vs húmeda', reverso: R`Seca (Si + O₂): lenta, óxido denso y de mejor calidad (compuerta). Húmeda (Si + 2H₂O): mucho más rápida, para óxidos gruesos. Las dos consumen Si.` },
          { frente: '¿Para qué sirve el SiO₂?', reverso: R`Máscara contra difusión e implantación, aislante entre capas, óxido de compuerta y pasivación de la superficie.` },
          { frente: 'Perfil erfc vs gaussiano', reverso: R`erfc: fuente ilimitada, concentración de superficie constante (predepósito). Gaussiano: cantidad fija que se redistribuye (drive-in).` },
          { frente: '¿Qué es el presupuesto térmico?', reverso: R`El producto Dt. Fija cuánto se mueven los dopantes; la profundidad va como √(Dt). El RTP sirve para reducirlo.` },
          { frente: 'Rp y ΔRp', reverso: R`Rp: profundidad media a la que se detienen los iones implantados (ahí está el pico). ΔRp: dispersión (straggle). Ambos crecen con la energía.` },
          { frente: '¿Por qué se recuece después de implantar?', reverso: R`Para reparar el daño que los iones hacen a la red y activar los dopantes (llevarlos a sitios sustitucionales).` },
          { frente: '¿Qué es la canalización y cómo se evita?', reverso: R`Iones alineados con una dirección cristalina viajan por los canales entre filas de átomos y llegan más hondo. Se evita inclinando la oblea ~7°.` },
          { frente: 'Resist positivo vs negativo', reverso: R`Positivo: se quita lo expuesto, imagen igual a la retícula; da mejor resolución. Negativo: se quita lo no expuesto, imagen invertida.` },
          { frente: 'Grabado húmedo vs RIE', reverso: R`Húmedo: selectivo pero isotrópico (socava la máscara). RIE: plasma; los iones dan anisotropía y los radicales selectividad.` }
        ]
      },
      {
        tipo: 'relacionar',
        titulo: 'Relaciona cada proceso con su rasgo',
        pares: [
          { a: 'Oxidación húmeda', b: 'Rápida, para óxidos gruesos' },
          { a: 'Oxidación seca', b: 'Lenta, óxido de compuerta' },
          { a: 'Predepósito', b: 'Perfil erfc' },
          { a: 'Drive-in', b: 'Perfil gaussiano' },
          { a: 'Implantación iónica', b: 'Pico de concentración en Rp' },
          { a: 'LPCVD', b: 'Deposita sin consumir Si, a ~100 mTorr' },
          { a: 'RIE', b: 'Grabado anisotrópico' }
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: pico de una implantación',
        enunciado: R`Se implanta boro con una dosis Φ = 10¹⁴ cm⁻². A esa energía Rp = 0.3 µm y ΔRp = 0.05 µm. ¿Cuál es la concentración máxima de boro, en cm⁻³?`,
        respuesta: 7.979e18,
        tolerancia: 0.03,
        unidades: 'cm⁻³',
        pasos: [
          R`El pico de la gaussiana está en x = Rp y vale \( N_{\max} = \dfrac{\Phi}{\sqrt{2\pi}\,\Delta R_p} \).`,
          R`Pasa ΔRp a cm: 0.05 µm = 5×10⁻⁶ cm.`,
          R`\( N_{\max} = \dfrac{10^{14}}{2.507 \times 5\times10^{-6}} = 7.98\times10^{18}\ \text{cm}^{-3} \), a 0.3 µm bajo la superficie.`
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: cuánto Si se come el óxido',
        enunciado: R`Se crecen 900 nm de SiO₂ por oxidación húmeda sobre una oblea de Si. ¿Cuánto Si se consume y cuánto sobresale el óxido por encima de la superficie original?`,
        pasos: [
          R`Por cada micra de SiO₂ se consumen 0.44 µm de Si. Para 0.9 µm: 0.44 × 0.9 = 0.396 µm de Si consumido.`,
          R`El óxido ocupa 0.9 µm en total; 0.396 µm quedan por debajo de la superficie original (donde estaba el Si) y el resto queda por encima.`,
          R`Por encima: 0.9 − 0.396 = 0.504 µm. Por eso las zonas oxidadas dejan escalones en la superficie.`,
          R`Idea para el examen: el óxido térmico crece «hacia adentro» un 44 % de su espesor. El SiO₂ depositado por CVD, en cambio, no consume Si.`
        ]
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`Durante la oxidación térmica, el SiO₂ crece sobre la superficie sin consumir silicio de la oblea.`, respuesta: false,
          explicacion: R`Falso: el óxido térmico consume Si (0.44 µm de Si por cada µm de SiO₂).` },
        { tipo: 'vf', texto: R`La oxidación húmeda es más rápida que la seca y se usa para óxidos gruesos de enmascaramiento.`, respuesta: true,
          explicacion: R`Verdadero: el vapor de agua oxida mucho más rápido que el O₂ seco.` },
        { tipo: 'vf', texto: R`El óxido de compuerta de mejor calidad se obtiene por oxidación húmeda.`, respuesta: false,
          explicacion: R`Falso: el óxido de compuerta se hace con oxidación seca, más lenta pero más densa y de mejor calidad.` },
        { tipo: 'vf', texto: R`Con una fuente ilimitada de dopante (concentración de superficie constante), el perfil de difusión es gaussiano.`, respuesta: false,
          explicacion: R`Falso: con fuente ilimitada el perfil es erfc. El gaussiano corresponde a una cantidad fija que se redistribuye.` },
        { tipo: 'vf', texto: R`La unión p-n queda donde la concentración de aceptores introducida iguala la concentración de donadores de fondo.`, respuesta: true,
          explicacion: R`Verdadero: ahí Na = Nd; hacia la superficie domina Na y hacia adentro Nd.` },
        { tipo: 'vf', texto: R`A la misma temperatura, duplicar el tiempo de difusión duplica la profundidad de la unión.`, respuesta: false,
          explicacion: R`Falso: la profundidad va como √(Dt); duplicar t la multiplica por √2 ≈ 1.41.` },
        { tipo: 'vf', texto: R`El coeficiente de difusión de los dopantes en Si depende exponencialmente de la temperatura.`, respuesta: true,
          explicacion: R`Verdadero: D = D₀·e^(−EA/kT) (Arrhenius). Por eso la temperatura del horno se controla a unos grados.` },
        { tipo: 'vf', texto: R`En un perfil de implantación iónica, la concentración máxima está a la profundidad Rp y no en la superficie.`, respuesta: true,
          explicacion: R`Verdadero: el perfil es una gaussiana centrada en Rp.` },
        { tipo: 'vf', texto: R`Al aumentar la energía de implantación aumentan tanto el alcance proyectado Rp como la dispersión ΔRp.`, respuesta: true,
          explicacion: R`Verdadero: con más energía los iones llegan más hondo y se reparten en un intervalo más ancho.` },
        { tipo: 'vf', texto: R`El recocido después de implantar sirve para reparar el daño a la red y activar los dopantes.`, respuesta: true,
          explicacion: R`Verdadero: lleva los átomos implantados a sitios sustitucionales y elimina defectos.` },
        { tipo: 'vf', texto: R`El RTP se prefiere para recocer implantaciones porque redistribuye mucho el perfil implantado.`, respuesta: false,
          explicacion: R`Falso: se prefiere justo porque activa los dopantes con muy poco Dt, sin redistribuir el perfil.` },
        { tipo: 'vf', texto: R`El SiO₂ depositado por CVD consume silicio del sustrato, igual que la oxidación térmica.`, respuesta: false,
          explicacion: R`Falso: el CVD deposita el óxido a partir de gases (SiH₄ + oxígeno) y no consume el Si de la oblea.` },
        { tipo: 'vf', texto: R`En un resist positivo, las zonas expuestas a la luz se eliminan en el revelado.`, respuesta: true,
          explicacion: R`Verdadero: por eso la imagen queda con la misma polaridad que la retícula.` },
        { tipo: 'vf', texto: R`El grabado húmedo es anisotrópico: ataca sólo hacia abajo.`, respuesta: false,
          explicacion: R`Falso: el húmedo es isotrópico y socava la máscara. El anisotrópico es el seco (RIE).` },
        { tipo: 'vf', texto: R`Usar una longitud de onda más corta en litografía mejora la resolución y además aumenta la profundidad de foco.`, respuesta: false,
          explicacion: R`Falso: mejora la resolución (lmin = 0.8λ/NA), pero la DOF = λ/(2NA²) disminuye.` },
        { tipo: 'opcion', texto: R`¿Qué técnica permite controlar con mayor precisión la dosis de dopante y trabajar a baja temperatura?`,
          opciones: [R`Implantación de iones`, R`Difusión con fuente ilimitada`, R`Oxidación húmeda`, R`Grabado por iones reactivos`],
          correcta: 0, explicacion: R`En la implantación la dosis se mide con la corriente del haz y el proceso es a baja temperatura (luego se recuece).` },
        { tipo: 'opcion', texto: R`¿Cómo se evita la canalización durante la implantación iónica?`,
          opciones: [R`Inclinando la oblea unos 7° respecto al haz`, R`Aumentando la energía de los iones`, R`Usando resist negativo como máscara`, R`Recociendo la oblea antes de implantar`],
          correcta: 0, explicacion: R`Al inclinar la oblea el haz ya no queda alineado con los canales del cristal.` },
        { tipo: 'numerica', texto: R`Se crecen 0.5 µm de SiO₂ por oxidación térmica. ¿Cuántos µm de Si se consumen?`,
          respuesta: 0.22, tolerancia: 0.03, unidades: 'µm',
          explicacion: R`0.44 × 0.5 = 0.22 µm de Si.` },
        { tipo: 'numerica', texto: R`Un stepper usa λ = 193 nm y una lente con NA = 0.5. ¿Cuál es la dimensión mínima lmin = 0.8λ/NA en nm?`,
          respuesta: 308.8, tolerancia: 0.03, unidades: 'nm',
          explicacion: R`lmin = 0.8 × 193 / 0.5 = 309 nm.` },
        { tipo: 'numerica', texto: R`Un dopante tiene D = 3×10⁻¹³ cm²/s a la temperatura del horno. ¿Cuánto vale la longitud característica √(Dt) después de 1 hora, en µm?`,
          respuesta: 0.3286, tolerancia: 0.03, unidades: 'µm',
          explicacion: R`Dt = 3×10⁻¹³ × 3600 = 1.08×10⁻⁹ cm²; √ = 3.29×10⁻⁵ cm = 0.329 µm.` }
      ]
    }
  });
})();
