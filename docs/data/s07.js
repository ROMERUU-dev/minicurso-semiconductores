(function () {
  const R = String.raw;
  registrarSeccion({
    id: 's07',
    num: 7,
    titulo: 'Portadores en exceso: luz y recombinación',
    unidad: 'Unidad 4 · Portadores en exceso',
    libro: 'Streetman & Banerjee, 7ª ed., §4.1–4.3',
    minutos: 40,
    objetivos: [
      'Explicar qué pasa cuando llega un fotón con hν ≥ Eg o con hν < Eg, y calcular potencia absorbida y calor cedido a la red.',
      'Distinguir los tipos de luminiscencia (por cómo se excita) de la fluorescencia y la fosforescencia (por qué tan rápido emite).',
      'Usar el tiempo de vida τ para describir el decaimiento del exceso y la generación en estado estable (δn = gop·τ).',
      'Diferenciar recombinación directa, recombinación indirecta, centro de recombinación y trampa.',
      'Calcular niveles cuasi-Fermi y el cambio de conductividad que produce la luz.'
    ],
    lectura: R`
<p>Hasta ahora todo el curso fue en <b>equilibrio</b>: sin luz, sin corriente, sólo temperatura. En esta unidad metemos portadores <i>de más</i>, llamados portadores en exceso, por ejemplo con luz o inyectándolos a través de una unión. Vamos a ver cómo se crean, cómo desaparecen y cuánto duran. Casi todos los dispositivos (diodos, transistores, LEDs, celdas solares) funcionan gracias a ellos.</p>

<h3>1. Absorción óptica</h3>
<p>Cuando un fotón llega a un semiconductor pasa una de dos cosas. Si su energía es menor que la banda prohibida, ningún electrón de valencia tiene a dónde subir y el fotón sigue de largo: <mark>para fotones con hν &lt; Eg el semiconductor es transparente</mark>. Si hν ≥ Eg, un electrón de valencia absorbe el fotón y salta a la banda de conducción dejando un hueco: <mark>cada fotón absorbido crea un par electrón-hueco (EHP)</mark>. Ver qué longitudes de onda pasan y cuáles no es, de hecho, una forma precisa de medir Eg.</p>
<div class="formula">\[ \lambda\,(\mu\text{m}) = \frac{1.24}{E\,(\text{eV})} \]<p>Conversión entre la energía del fotón y su longitud de onda. Para el Si (1.11 eV) el corte está en ≈1.12 µm: la luz de λ mayor (menor energía) no se absorbe.</p></div>
<p>Si el fotón traía energía de sobra, el electrón recién excitado queda muy por encima de Ec. Esa energía extra dura poco: en unos cuantos choques con la red el electrón baja al fondo de la banda de conducción y la entrega como vibraciones de la red, es decir, como calor. A esto se le llama <b>termalización</b>. Después, cuando el par se recombina de forma radiativa, sale un fotón de energía ≈ Eg, <mark>sin importar qué tan energético era el fotón que creó el par</mark>.</p>
<figure><svg viewBox="0 0 470 250" role="img" aria-label="Absorción de un fotón, termalización y recombinación en el diagrama de bandas" font-family="system-ui, sans-serif" font-size="14"><defs><marker id="a7a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#1f2937"/></marker></defs><defs><marker id="a7b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#d97706"/></marker></defs><defs><marker id="a7c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#1d4ed8"/></marker></defs><line x1="40" y1="100" x2="430" y2="100" stroke="#1f2937" stroke-width="2.5"/><text x="438" y="105">Ec</text><line x1="40" y1="210" x2="430" y2="210" stroke="#1f2937" stroke-width="2.5"/><text x="438" y="215">Ev</text><line x1="410" y1="104" x2="410" y2="206" stroke="#6b7280" marker-start="url(#a7a)" marker-end="url(#a7a)"/><text x="416" y="160.0" fill="#6b7280">Eg</text><path d="M20.0 160.0 L21.5 161.9 L23.0 163.5 L24.5 164.6 L26.0 165.0 L27.5 164.6 L29.0 163.5 L30.5 161.9 L32.0 160.0 L33.5 158.1 L35.0 156.5 L36.5 155.4 L38.0 155.0 L39.5 155.4 L41.0 156.5 L42.5 158.1 L44.0 160.0 L45.5 161.9 L47.0 163.5 L48.5 164.6 L50.0 165.0 L51.5 164.6 L53.0 163.5 L54.5 161.9 L56.0 160.0 L57.5 158.1 L59.0 156.5 L60.5 155.4 L62.0 155.0 L63.5 155.4 L65.0 156.5 L66.5 158.1 L68.0 160.0 L69.5 161.9 L71.0 163.5 L72.5 164.6 L74.0 165.0 L75.5 164.6 L77.0 163.5 L78.5 161.9 L80.0 160.0 L81.5 158.1 L83.0 156.5 L84.5 155.4 L86.0 155.0 L87.5 155.4 L89.0 156.5 L90.5 158.1 L92.0 160.0 L93.5 161.9 L95.0 163.5 L96.5 164.6 L98.0 165.0 L99.5 164.6 L101.0 163.5 L102.5 161.9 L104.0 160.0 L105.5 158.1 L107.0 156.5 L108.5 155.4 L110.0 155.0 L111.5 155.4 L113.0 156.5 L114.5 158.1 L116.0 160.0 L117.5 161.9 L119.0 163.5 L120.5 164.6 L122.0 165.0 L123.5 164.2 L125.0 162.9 L126.5 161.4 L128.0 160.0 L129.5 158.9 L131.0 158.2 L132.5 158.1 L134.0 158.3 L135.5 158.8 L137.0 159.4 L138.5 159.8 L140.0 160.0" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#a7b)"/><text x="14" y="146" fill="#b45309">hν &gt; Eg</text><line x1="150" y1="210" x2="150" y2="44" stroke="#1d4ed8" stroke-width="2" marker-end="url(#a7c)"/><circle cx="150" cy="38" r="6" fill="#1d4ed8"/><circle cx="150" cy="210" r="6" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><text x="160" y="160" fill="#1d4ed8">(a) se crea el par</text><path d="M156.0 38.0 L176.0 38.0 L176.0 58.0 L196.0 58.0 L196.0 78.0 L216.0 78.0 L216.0 95.0" fill="none" stroke="#c2410c" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#a7a)"/><text x="200" y="40" fill="#c2410c">(b) termalización:</text><text x="200" y="58" fill="#c2410c">hν − Eg se va como calor</text><circle cx="230" cy="94" r="6" fill="#1d4ed8"/><line x1="300" y1="102" x2="300" y2="202" stroke="#1d4ed8" stroke-width="2" marker-end="url(#a7c)"/><circle cx="300" cy="210" r="6" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><path d="M306.0 150.0 L306.8 151.5 L307.6 152.9 L308.5 154.0 L309.3 154.8 L310.1 155.0 L310.9 154.8 L311.8 154.0 L312.6 152.9 L313.4 151.5 L314.2 150.0 L315.1 148.5 L315.9 147.1 L316.7 146.0 L317.6 145.2 L318.4 145.0 L319.2 145.2 L320.0 146.0 L320.9 147.1 L321.7 148.5 L322.5 150.0 L323.3 151.5 L324.1 152.9 L325.0 154.0 L325.8 154.8 L326.6 155.0 L327.4 154.8 L328.3 154.0 L329.1 152.9 L329.9 151.5 L330.8 150.0 L331.6 148.5 L332.4 147.1 L333.2 146.0 L334.1 145.2 L334.9 145.0 L335.7 145.2 L336.5 146.0 L337.4 147.1 L338.2 148.5 L339.0 150.0 L339.8 151.5 L340.6 152.9 L341.5 154.0 L342.3 154.8 L343.1 155.0 L343.9 154.8 L344.8 154.0 L345.6 152.9 L346.4 151.5 L347.2 150.0 L348.1 148.5 L348.9 147.1 L349.7 146.0 L350.6 145.2 L351.4 145.0 L352.2 145.2 L353.0 146.0 L353.9 147.1 L354.7 148.5 L355.5 150.0 L356.3 151.5 L357.1 152.9 L358.0 154.0 L358.8 154.8 L359.6 155.0 L360.4 154.8 L361.3 154.0 L362.1 152.9 L362.9 151.4 L363.8 150.0 L364.6 148.8 L365.4 148.0 L366.2 147.6 L367.1 147.6 L367.9 147.9 L368.7 148.4 L369.5 149.0 L370.4 149.5 L371.2 149.9 L372.0 150.0" fill="none" stroke="#d97706" stroke-width="2" marker-end="url(#a7b)"/><text x="310" y="136" fill="#b45309">hν ≈ Eg</text><text x="240" y="240" fill="#1d4ed8">(c) recombinación</text></svg><figcaption>Un fotón con hν &gt; Eg crea un par (a); el electrón baja a Ec cediendo calor a la red (b); al recombinarse emite ≈ Eg (c).</figcaption></figure>
<p>La luz se va apagando conforme entra al material. Si I₀ es la intensidad que entra, a una profundidad x queda:</p>
<div class="formula">\[ I(x) = I_0\,e^{-\alpha x} \]<p>α es el coeficiente de absorción (cm⁻¹) y 1/α es la profundidad a la que la intensidad cae a 1/e ≈ 37 %. α es casi cero para hν &lt; Eg y crece muy rápido para hν &gt; Eg.</p></div>
<div class="ejemplo"><b>Ejemplo 4-1 en corto.</b> Llegan 10 mW de luz de 2 eV a una muestra de GaAs de 0.46 µm con α = 5×10⁴ cm⁻¹. Sale I = 10 mW·e^(−2.3) ≈ 1 mW, así que se absorben 9 mW. De cada fotón, la fracción (2 − 1.43)/2 = 28.5 % se va a la red como calor: 2.57 mW.</div>
<div class="trampa"><b>Trampa de examen.</b> «Un fotón de 2 eV absorbido en GaAs produce, al recombinarse el par, un fotón de 2 eV.» Falso: los 2 − 1.43 = 0.57 eV de sobra se pierden como calor por termalización, y el fotón emitido tiene ≈ Eg = 1.43 eV.</div>

<h3>2. Luminiscencia</h3>
<p>Luminiscencia es el nombre general de la emisión de luz cuando los portadores excitados regresan a su estado de equilibrio recombinándose de forma radiativa; no es radiación térmica. <mark>Los tipos de luminiscencia se clasifican según cómo se excitan los portadores</mark>: <b>fotoluminiscencia</b> (excitación con fotones), <b>catodoluminiscencia</b> (con un haz de electrones de alta energía, como en los tubos de rayos catódicos) y <b>electroluminiscencia</b> (con corriente eléctrica, como en un LED). Es un proceso «frío»: a diferencia de la incandescencia no necesita calentar el material, y la mayoría de los procesos luminiscentes son más eficientes a <i>baja</i> temperatura.</p>
<p>Otra cosa distinta es qué tan rápido se emite la luz; de ahí salen la fluorescencia y la fosforescencia, que el libro presenta como formas de fotoluminiscencia (no son otra manera de excitar). Si la recombinación es directa, el par vive unos 10⁻⁸ s o menos y la luz se apaga casi al instante al quitar la excitación: eso es <b>fluorescencia</b>. Si hay niveles de trampa que retienen al electrón y lo sueltan poco a poco, la emisión sigue segundos o minutos después: <b>fosforescencia</b>. A esos materiales se les llama fósforos, como el ZnS, cuyo color depende de sus impurezas.</p>
<div class="trampa"><b>Trampa de examen.</b> «Los tres tipos de luminiscencia son fluorescencia, fosforescencia y electroluminiscencia.» Falso. Los tipos, según la excitación, son foto-, cátodo- y electroluminiscencia. Fluorescencia y fosforescencia sólo dicen qué tan rápido se emite.</div>

<h3>3. Recombinación directa y tiempo de vida</h3>
<p>En la recombinación directa un electrón de la banda de conducción cae a un hueco de la banda de valencia y la energía sale como fotón. Es lo que domina en los materiales de brecha directa como el GaAs, y por eso con ellos se hacen LEDs y láseres. La probabilidad de que un par se recombine es constante en el tiempo, así que la rapidez con que desaparecen los electrones es proporcional a cuántos electrones y cuántos huecos hay: αr·n·p. En equilibrio, la generación térmica αr·ni² compensa exactamente esa recombinación.</p>
<p>Ahora creamos un exceso δn = δp con un destello de luz. Si el material es tipo p y estamos en <b>bajo nivel de inyección</b> (exceso mucho menor que los mayoritarios, δn ≪ p₀), la ecuación se vuelve lineal y el exceso decae de forma exponencial:</p>
<div class="formula">\[ \delta n(t) = \Delta n\, e^{-t/\tau_n}, \qquad \tau_n = \frac{1}{\alpha_r\,(n_0+p_0)} \approx \frac{1}{\alpha_r\,p_0} \]<p>τn es el tiempo de vida de los minoritarios, el tiempo promedio que sobrevive un electrón en exceso. Δn es el exceso en t = 0.</p></div>
<p><mark>En bajo nivel de inyección los minoritarios cambian órdenes de magnitud y los mayoritarios casi no cambian</mark>. En el Ejemplo 4-2 (GaAs con Na = 10¹⁵ cm⁻³ y τ = 10 ns) los electrones pasan de n₀ = 10⁻³ a 10¹⁴ cm⁻³, mientras los huecos sólo suben de 10¹⁵ a 1.1×10¹⁵ cm⁻³. Como se recombinan en pares, con recombinación directa el exceso de mayoritarios decae exactamente al mismo ritmo que el de minoritarios.</p>

<h3>4. Recombinación indirecta, centros y trampas</h3>
<p>En Si y Ge, que son de banda indirecta, la recombinación banda a banda es muy poco probable porque el electrón tendría que cambiar su momento. <mark>En los materiales indirectos casi toda la recombinación pasa por niveles dentro de la banda prohibida, y la energía se entrega a la red como calor</mark>, no como luz. Cualquier impureza o defecto de la red (vacancias, dislocaciones, la superficie) puede servir de escalón.</p>
<p>Un nivel Er lleno de electrones recombina un par en dos pasos: primero captura un hueco (equivale a que su electrón baje a la banda de valencia) y después captura un electrón de la banda de conducción. Al final el nivel queda como empezó y un par desapareció. Su nombre depende de qué es lo más probable que pase después de la primera captura:</p>
<table>
<tr><th></th><th>Centro de recombinación</th><th>Trampa</th></tr>
<tr><td>Después de capturar un portador…</td><td>lo más probable es que capture al de tipo <b>opuesto</b></td><td>lo más probable es que lo <b>reemita</b> a su banda</td></tr>
<tr><td>Efecto</td><td>aniquila el par</td><td>sólo retrasa la recombinación</td></tr>
</table>
<p>Cuando un portador cae en una trampa y se reemite a su banda sin recombinarse se habla de <b>atrapamiento temporal</b>: el portador vuelve a conducir, pero su recombinación se retrasa. Esto es lo que alarga la fosforescencia y puede hacer lento el decaimiento de la fotoconductividad. Una trampa, entonces, <i>no</i> sirve como centro de recombinación: hace justo lo contrario.</p>
<p><mark>Los niveles profundos, cerca del centro de la banda prohibida, son los mejores centros de recombinación</mark>. Los niveles cercanos a una banda sueltan rápido al portador y actúan más como trampas. El oro en Si (niveles a ~0.54 eV bajo Ec y ~0.35 eV sobre Ev) se agrega a propósito para <b>reducir</b> τ y conseguir diodos que conmuten rápido (§5.5).</p>
<div class="trampa"><b>Trampa de examen.</b> «Se dopa el Si con oro para aumentar el tiempo de vida de los portadores.» Falso: el oro crea centros de recombinación profundos que lo reducen.</div>

<h3>5. Estado estable y niveles cuasi-Fermi</h3>
<p>Con luz constante se suma una generación óptica gop (pares/cm³·s) a la térmica. El exceso crece hasta que la recombinación lo iguala: <mark>en estado estable δn = δp = gop·τ</mark>.</p>
<p>En esa situación n y p ya no cumplen n·p = ni². <mark>La ley de acción de masas n₀·p₀ = ni² sólo vale en equilibrio</mark>; con portadores en exceso, np &gt; ni². Para seguir dibujando diagramas de bandas se definen dos niveles: Fn para los electrones y Fp para los huecos.</p>
<div class="formula">\[ n = n_i\,e^{(F_n-E_i)/kT}, \qquad p = n_i\,e^{(E_i-F_p)/kT} \]<p>En equilibrio Fn = Fp = EF. La separación Fn − Fp mide qué tan lejos del equilibrio está el material.</p></div>
<p>En el Ejemplo 4-3 (Si con n₀ = 10¹⁴ cm⁻³, gop = 10¹⁹ cm⁻³s⁻¹ y τ = 2 µs) el exceso es 2×10¹³ cm⁻³. Fn queda 0.233 eV arriba de Ei, casi donde estaba EF (0.228 eV). En cambio Fp baja hasta 0.186 eV <i>debajo</i> de Ei, porque los huecos pasaron de 2.25×10⁶ a 2×10¹³ cm⁻³. <mark>El cuasi-Fermi de los minoritarios es el que se mueve mucho</mark>.</p>
<div class="clave"><b>Idea clave.</b> Un mismo exceso δn = δp casi no mueve a los mayoritarios ni a su cuasi-Fermi, pero cambia a los minoritarios en muchos órdenes de magnitud. Por eso en los dispositivos se habla siempre de «inyección de minoritarios».</div>

<h3>6. Fotoconductividad</h3>
<p><mark>La fotoconductividad es el aumento de la conductividad por los portadores en exceso que crea la luz absorbida</mark>. Esos portadores vienen de la generación óptica (absorción), no de la luminiscencia, que es el proceso contrario: emisión de luz al recombinarse. Si cada electrón dura τn en su banda y cada hueco τp:</p>
<div class="formula">\[ \Delta\sigma = q\,g_{op}\,(\tau_n\mu_n + \tau_p\mu_p) \]<p>Para un fotodetector sensible conviene alta movilidad y tiempo de vida largo. Para uno rápido conviene τ corto, así que hay que buscar un compromiso.</p></div>
<p>Un fotoconductor responde sobre todo a fotones con energía cercana a Eg: los de menor energía no se absorben y los de mucha más energía se absorben en la superficie y casi no aportan. Por eso el CdS (2.42 eV) sirve para luz visible, y el Ge (0.67 eV) o el InSb (0.18 eV) para infrarrojo. Los <b>dispositivos fotoconductores</b>, como las fotorresistencias, aprovechan esto: su resistencia baja al iluminarlos.</p>
<div class="trampa"><b>Trampa de examen.</b> «Para una fotorresistencia más sensible conviene un tiempo de vida corto.» Falso: Δσ crece con τ. Un τ corto la hace más rápida, pero menos sensible.</div>
`,
    actividades: [
      {
        tipo: 'tarjetas',
        titulo: 'Definiciones que pregunta el profe',
        tarjetas: [
          { frente: '¿Qué pasa con un fotón de energía menor que Eg?', reverso: R`No se absorbe: no hay estados a los que pueda subir un electrón de valencia. El material es transparente a esa luz.` },
          { frente: '¿Qué es la termalización?', reverso: R`El electrón excitado muy arriba de Ec pierde la energía sobrante (hν − Eg) en choques con la red, como calor, hasta llegar al fondo de la banda de conducción.` },
          { frente: '¿Qué es el coeficiente de absorción α?', reverso: R`Mide qué tan rápido se atenúa la luz: I(x) = I₀e^(−αx). 1/α es la profundidad donde la intensidad cae a 1/e.` },
          { frente: 'Tipos de luminiscencia', reverso: R`Según la excitación: fotoluminiscencia (fotones), catodoluminiscencia (haz de electrones) y electroluminiscencia (corriente).` },
          { frente: 'Fluorescencia vs fosforescencia', reverso: R`Fluorescencia: emisión rápida (~10⁻⁸ s), se apaga al quitar la excitación. Fosforescencia: emisión lenta que sigue después, porque hay trampas que retienen a los portadores.` },
          { frente: '¿Qué es el tiempo de vida τ?', reverso: R`El tiempo promedio que sobrevive un portador en exceso antes de recombinarse: δn(t) = Δn·e^(−t/τ).` },
          { frente: '¿Qué es bajo nivel de inyección?', reverso: R`Que el exceso de portadores es mucho menor que la concentración de mayoritarios. Los mayoritarios casi no cambian; los minoritarios sí, en órdenes de magnitud.` },
          { frente: 'Centro de recombinación vs trampa', reverso: R`Centro: tras capturar un portador, lo más probable es que capture al opuesto (aniquila el par). Trampa: lo más probable es que lo reemita a su banda (sólo retrasa).` },
          { frente: '¿Qué son los niveles cuasi-Fermi?', reverso: R`Fn y Fp, definidos para que fuera de equilibrio se cumpla n = ni·e^((Fn−Ei)/kT) y p = ni·e^((Ei−Fp)/kT). En equilibrio Fn = Fp = EF.` },
          { frente: '¿Qué es la fotoconductividad?', reverso: R`El aumento de conductividad por los pares que genera la luz: Δσ = q·gop(τnµn + τpµp).` }
        ]
      },
      {
        tipo: 'ejemplo',
        titulo: 'Ejemplo guiado: absorción en GaAs (Ejemplo 4-1)',
        enunciado: R`Una muestra de GaAs de 0.46 µm de espesor se ilumina con luz monocromática de hν = 2 eV. El coeficiente de absorción es α = 5×10⁴ cm⁻¹ y la potencia incidente es 10 mW (Eg = 1.43 eV). Calcula (a) la potencia absorbida, (b) la potencia que se va a la red como calor antes de recombinar y (c) cuántos fotones por segundo se emiten si cada fotón absorbido produce uno emitido.`,
        pasos: [
          R`<b>Luz que sale.</b> Pasa el espesor a cm: 0.46 µm = 0.46×10⁻⁴ cm. Entonces αl = (5×10⁴)(0.46×10⁻⁴) = 2.3 y \( I_t = I_0 e^{-\alpha l} = 10\ \text{mW}\cdot e^{-2.3} \approx 1\ \text{mW} \).`,
          R`<b>(a) Potencia absorbida.</b> 10 − 1 = 9 mW = 9×10⁻³ J/s.`,
          R`<b>(b) Calor a la red.</b> Cada fotón de 2 eV deja 2 − 1.43 = 0.57 eV como calor, que es la fracción 0.57/2 = 0.285 de su energía. Calor = 0.285 × 9 mW = 2.57 mW.`,
          R`<b>(c) Fotones emitidos.</b> Fotones absorbidos por segundo = potencia / energía por fotón = 9×10⁻³ / (2 × 1.6×10⁻¹⁹) = 2.81×10¹⁶ s⁻¹. Con eficiencia cuántica perfecta se emiten los mismos.`,
          R`<b>Comprobación.</b> La potencia que queda para luz es 9 − 2.57 = 6.43 mW. Dividida entre 1.43 eV por fotón: 6.43×10⁻³ / (1.43 × 1.6×10⁻¹⁹) = 2.81×10¹⁶ s⁻¹. Coincide.`
        ]
      },
      {
        tipo: 'calculo',
        titulo: 'Tú solo: cuasi-Fermi de los huecos',
        enunciado: R`Una muestra de Si tipo n con n₀ = 10¹⁵ cm⁻³ se ilumina de manera uniforme y constante. La luz genera gop = 5×10¹⁹ pares/cm³·s y τn = τp = 2 µs. ¿A cuántos eV debajo de Ei queda el cuasi-Fermi de huecos Fp? (Ei − Fp, a 300 K, ni = 1.5×10¹⁰ cm⁻³)`,
        respuesta: 0.228,
        tolerancia: 0.03,
        unidades: 'eV',
        pasos: [
          R`Exceso en estado estable: δp = gop·τ = (5×10¹⁹)(2×10⁻⁶) = 10¹⁴ cm⁻³. Es bajo nivel de inyección porque 10¹⁴ ≪ 10¹⁵.`,
          R`Huecos en equilibrio: p₀ = ni²/n₀ = 2.25×10²⁰/10¹⁵ = 2.25×10⁵ cm⁻³, despreciable. Entonces p ≈ 10¹⁴ cm⁻³.`,
          R`\( E_i - F_p = kT\ln\frac{p}{n_i} = 0.0259\,\ln\frac{10^{14}}{1.5\times10^{10}} = 0.0259 \times 8.80 = 0.228\ \text{eV} \)`,
          R`Compara con los electrones: Fn − Ei = 0.0259·ln(1.1×10¹⁵/1.5×10¹⁰) = 0.290 eV, contra EF − Ei = 0.288 eV en la oscuridad. Fn casi no se movió; Fp pasó de estar 0.288 eV <i>arriba</i> de Ei a 0.228 eV <i>abajo</i>.`
        ]
      },
      {
        tipo: 'relacionar',
        titulo: 'Relaciona cada término con su descripción',
        pares: [
          { a: 'Fotoluminiscencia', b: 'Excitación con fotones' },
          { a: 'Catodoluminiscencia', b: 'Excitación con un haz de electrones de alta energía' },
          { a: 'Electroluminiscencia', b: 'Excitación con corriente (LED)' },
          { a: 'Fluorescencia', b: 'Emisión que se apaga en ~10⁻⁸ s' },
          { a: 'Fosforescencia', b: 'Emisión que sigue después de quitar la excitación' },
          { a: 'Termalización', b: 'El electrón cede a la red la energía hν − Eg' },
          { a: 'Centro de recombinación', b: 'Captura un portador y luego al opuesto' }
        ]
      },
      {
        tipo: 'dibujo',
        titulo: 'Dibuja en la pizarra: cuasi-Fermi del Ejemplo 4-3',
        enunciado: R`Dibuja el diagrama de bandas del Si con n₀ = 10¹⁴ cm⁻³ iluminado (gop = 10¹⁹ cm⁻³s⁻¹, τ = 2 µs). Marca Ec, Ev, Ei, el EF de equilibrio y los cuasi-Fermi Fn y Fp con sus distancias a Ei.`,
        referencia: R`<figure><svg viewBox="0 0 420 250" role="img" aria-label="Niveles cuasi-Fermi del Ejemplo 4-3" font-family="system-ui, sans-serif" font-size="14"><defs><marker id="a7d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#6b7280"/></marker></defs><line x1="60" y1="40" x2="360" y2="40" stroke="#1f2937" stroke-width="2.2" /><text x="368" y="45" fill="#1f2937">Ec</text><line x1="60" y1="220" x2="360" y2="220" stroke="#1f2937" stroke-width="2.2" /><text x="368" y="225" fill="#1f2937">Ev</text><line x1="60" y1="130" x2="360" y2="130" stroke="#6b7280" stroke-width="2.2" stroke-dasharray="6 4"/><text x="368" y="135" fill="#6b7280">Ei</text><line x1="60" y1="93.0" x2="200" y2="93.0" stroke="#6b7280" stroke-width="2" stroke-dasharray="3 3"/><text x="64" y="87.0" fill="#6b7280">EF (oscuridad)</text><line x1="210" y1="92.2" x2="360" y2="92.2" stroke="#1d4ed8" stroke-width="2.5"/><text x="368" y="90.2" fill="#1d4ed8">Fn</text><line x1="210" y1="160.2" x2="360" y2="160.2" stroke="#dc2626" stroke-width="2.5"/><text x="368" y="165.2" fill="#dc2626">Fp</text><line x1="250" y1="127" x2="250" y2="95.2" stroke="#1d4ed8" marker-start="url(#a7d)" marker-end="url(#a7d)"/><text x="256" y="116.1" fill="#1d4ed8">0.233 eV</text><line x1="250" y1="133" x2="250" y2="157.2" stroke="#dc2626" marker-start="url(#a7d)" marker-end="url(#a7d)"/><text x="256" y="150.1" fill="#dc2626">0.186 eV</text><text x="64" y="113.0" fill="#6b7280" font-size="14">0.228 eV sobre Ei</text></svg><figcaption>Si con n₀ = 10¹⁴ cm⁻³ iluminado (gop = 10¹⁹ cm⁻³s⁻¹, τ = 2 µs): Fn casi no se mueve, Fp baja por debajo de Ei.</figcaption></figure><p>Tu dibujo debe tener: Fn apenas arriba del EF de equilibrio (0.233 contra 0.228 eV sobre Ei), porque los electrones son mayoritarios y casi no cambian. Fp muy abajo, 0.186 eV <i>debajo</i> de Ei, porque los huecos subieron de 2.25×10⁶ a 2×10¹³ cm⁻³. La separación Fn − Fp ≈ 0.42 eV es la medida de qué tan fuera de equilibrio está la muestra.</p>`
      }
    ],
    test: {
      aprobar: 0.8,
      preguntas: 10,
      banco: [
        { tipo: 'vf', texto: R`Un fotón con energía menor que Eg puede crear por sí solo un par electrón-hueco (absorción de un solo fotón) si la intensidad de la luz es suficientemente alta.`, respuesta: false,
          explicacion: R`Falso: la intensidad sólo cambia cuántos fotones llegan. Cada fotón necesita hν ≥ Eg para ser absorbido; si no, el material es transparente.` },
        { tipo: 'vf', texto: R`La energía del fotón emitido por recombinación banda a banda es aproximadamente Eg, aunque el fotón absorbido haya tenido mucha más energía.`, respuesta: true,
          explicacion: R`Verdadero: el excedente hν − Eg se pierde como calor (termalización) antes de recombinar.` },
        { tipo: 'vf', texto: R`Con recombinación directa, el exceso de mayoritarios decae con la misma constante de tiempo que el exceso de minoritarios.`, respuesta: true,
          explicacion: R`Verdadero: se recombinan en pares, así que δn(t) = δp(t) en todo momento. Lo que cambia mucho en porcentaje son los minoritarios, pero el exceso absoluto es el mismo.` },
        { tipo: 'vf', texto: R`Fluorescencia y fosforescencia son dos de los tipos de luminiscencia según el mecanismo de excitación.`, respuesta: false,
          explicacion: R`Falso: por excitación los tipos son foto-, cátodo- y electroluminiscencia. Fluorescencia y fosforescencia describen la rapidez de la emisión.` },
        { tipo: 'vf', texto: R`La catodoluminiscencia se produce al bombardear el material con electrones de alta energía.`, respuesta: true,
          explicacion: R`Verdadero: «cátodo» se refiere al haz de electrones, como en los tubos de rayos catódicos.` },
        { tipo: 'vf', texto: R`La luminiscencia, igual que la incandescencia, se vuelve más eficiente al aumentar la temperatura.`, respuesta: false,
          explicacion: R`Falso: la luminiscencia es un proceso «frío»; la mayoría de los procesos luminiscentes son más eficientes a baja temperatura.` },
        { tipo: 'vf', texto: R`Con recombinación directa (banda a banda), en un material tipo p con bajo nivel de inyección, el tiempo de vida de los electrones en exceso depende principalmente de la concentración de huecos p₀.`, respuesta: true,
          explicacion: R`Verdadero: τn = 1/[αr(n₀ + p₀)] ≈ 1/(αr·p₀) porque p₀ ≫ n₀. (Con recombinación indirecta, τ lo fija la densidad de centros de recombinación.)` },
        { tipo: 'vf', texto: R`En el Ejemplo 4-2 (GaAs con Na = 10¹⁵ cm⁻³ y 10¹⁴ pares/cm³ creados), la concentración de electrones aumenta unos 17 órdenes de magnitud, mientras que la de huecos sólo aumenta un 10 %.`, respuesta: true,
          explicacion: R`Verdadero: n pasa de n₀ = 10⁻³ a 10¹⁴ cm⁻³ (17 órdenes) y p de 10¹⁵ a 1.1×10¹⁵ cm⁻³. Así se ve el bajo nivel de inyección.` },
        { tipo: 'vf', texto: R`En Si la mayor parte de la recombinación emite luz, porque la recombinación ocurre de banda a banda.`, respuesta: false,
          explicacion: R`Falso: el Si es de banda indirecta; casi toda su recombinación pasa por niveles en la banda prohibida y la energía se va como calor.` },
        { tipo: 'vf', texto: R`Una trampa es un nivel que, después de capturar un portador, lo más probable es que capture al portador de tipo opuesto.`, respuesta: false,
          explicacion: R`Falso: eso describe a un centro de recombinación. En una trampa lo más probable es que el portador sea reemitido a su banda.` },
        { tipo: 'vf', texto: R`Los niveles cercanos al centro de la banda prohibida son mejores centros de recombinación que los niveles cercanos a una banda.`, respuesta: true,
          explicacion: R`Verdadero: un nivel profundo retiene al portador (cuesta mucha energía reemitirlo), así que da tiempo a que llegue el portador opuesto.` },
        { tipo: 'vf', texto: R`Se agrega oro al Si para aumentar el tiempo de vida de los portadores.`, respuesta: false,
          explicacion: R`Falso: el oro forma centros de recombinación profundos que reducen τ; se usa para hacer diodos de conmutación rápida.` },
        { tipo: 'vf', texto: R`Con iluminación constante, en estado estable se sigue cumpliendo np = ni².`, respuesta: false,
          explicacion: R`Falso: np = ni² sólo vale en equilibrio. Con portadores en exceso np > ni², y por eso se usan dos cuasi-Fermi.` },
        { tipo: 'vf', texto: R`En un material tipo n iluminado, el cuasi-Fermi de huecos Fp se aleja del EF de equilibrio mucho más que el cuasi-Fermi de electrones Fn.`, respuesta: true,
          explicacion: R`Verdadero: los huecos son minoritarios y cambian órdenes de magnitud; los electrones casi no cambian.` },
        { tipo: 'opcion', texto: R`En recombinación directa con bajo nivel de inyección, el tiempo de vida es:`,
          opciones: [R`\( \tau = 1/[\alpha_r(n_0+p_0)] \)`, R`\( \tau = \alpha_r(n_0+p_0) \)`, R`\( \tau = 1/(\alpha_r n_i^2) \)`, R`\( \tau = 1/(\alpha_r\,\delta n) \)`],
          correcta: 0, explicacion: R`Al despreciar δn² y linealizar queda dδn/dt = −αr(n₀ + p₀)δn, de donde τ = 1/[αr(n₀ + p₀)].` },
        { tipo: 'opcion', texto: R`¿Cuál de estas luces NO genera pares electrón-hueco en Si (Eg = 1.11 eV)?`,
          opciones: [R`λ = 1.3 µm`, R`λ = 1.0 µm`, R`λ = 0.8 µm`, R`λ = 0.5 µm`],
          correcta: 0, explicacion: R`E = 1.24/λ. Para 1.3 µm, E = 0.95 eV < 1.11 eV y no se absorbe. Las otras tienen 1.24, 1.55 y 2.48 eV.` },
        { tipo: 'opcion', texto: R`En el Ejemplo 4-3 (Si tipo n iluminado), ¿qué nivel se desplaza más respecto al EF de equilibrio?`,
          opciones: [R`Fp`, R`Fn`, R`Ei`, R`Ec`],
          correcta: 0, explicacion: R`Fp pasa de 0.228 eV arriba de Ei a 0.186 eV abajo; Fn sólo sube de 0.228 a 0.233 eV. Ei y Ec no se mueven.` },
        { tipo: 'numerica', texto: R`En GaAs se crea un exceso Δn = 10¹⁴ cm⁻³ en t = 0 con τ = 10 ns (bajo nivel de inyección). ¿Cuántos ns tarda el exceso en caer al 1 % de su valor inicial?`,
          respuesta: 46.05, tolerancia: 0.03, unidades: 'ns',
          explicacion: R`0.01 = e^(−t/τ) → t = τ·ln(100) = 10 ns × 4.605 = 46.1 ns.` },
        { tipo: 'numerica', texto: R`Con los datos del Ejemplo 4-3 (gop = 10¹⁹ cm⁻³s⁻¹, τn = τp = 2 µs) y µn = 1350, µp = 480 cm²/V·s, ¿cuánto vale Δσ en (Ω·cm)⁻¹?`,
          respuesta: 5.856e-3, tolerancia: 0.03, unidades: '(Ω·cm)⁻¹',
          explicacion: R`Δσ = q·gop(τnµn + τpµp) = (1.6×10⁻¹⁹)(10¹⁹)(2×10⁻⁶)(1350 + 480) = 5.86×10⁻³ (Ω·cm)⁻¹.` },
        { tipo: 'numerica', texto: R`Una capa de 1 µm de un semiconductor tiene α = 10⁴ cm⁻¹ para cierta luz. ¿Qué porcentaje de la luz que entra se absorbe en la capa? (ignora reflexiones)`,
          respuesta: 63.2, tolerancia: 0.03, unidades: '%',
          explicacion: R`αx = (10⁴)(10⁻⁴) = 1. Sale e⁻¹ = 36.8 %, así que se absorbe 1 − e⁻¹ = 63.2 %.` }
      ]
    }
  });
})();
