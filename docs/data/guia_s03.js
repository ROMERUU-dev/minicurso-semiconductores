(function () {
  const R = String.raw;
  registrarGuia('s03', {
    preguntas: [
      // T6 · Pauli
      { tipo: 'abierta', guia: 'T6', texto: R`Explique el principio de exclusión de Pauli.`,
        modelo: R`En un sistema que interactúa (un átomo, una molécula, un cristal), dos electrones no pueden tener el mismo conjunto de números cuánticos (n, l, m, s), es decir, no pueden ocupar el mismo estado cuántico. Por eso cada orbital (n, l, m) admite como máximo dos electrones, con espines opuestos. Esos dos electrones sí tienen la misma energía: lo prohibido es repetir el estado, no la energía.`,
        nota: R`La guía agregaba «(la misma energía)». Es incorrecto: dos electrones pueden tener la misma energía, por ejemplo los dos de un mismo orbital con espines opuestos, o electrones en estados degenerados.` },
      { tipo: 'vf', guia: 'T6', texto: R`Dos electrones que ocupan el mismo orbital (mismos n, l y m) tienen la misma energía y deben tener espines opuestos.`, respuesta: true,
        explicacion: R`Verdadero: comparten n, l y m, así que Pauli exige que difieran en s. Su energía es la misma; el principio prohíbe estados iguales, no energías iguales.` },

      // T7 · Heisenberg
      { tipo: 'abierta', guia: 'T7', texto: R`Explique el principio de incertidumbre de Heisenberg.`,
        modelo: R`Hay pares de cantidades que no se pueden conocer al mismo tiempo con precisión arbitraria. Posición y momento (ímpetu) en la misma dirección: \(\Delta x\,\Delta p_x \ge \hbar/2\). Energía y tiempo: \(\Delta E\,\Delta t \ge \hbar/2\). Mientras mejor se fija una cantidad del par, peor queda definida la otra. No es un defecto de los instrumentos sino una propiedad de la naturaleza, consecuencia del carácter ondulatorio de las partículas; por eso la mecánica cuántica habla de probabilidades.` },
      { tipo: 'vf', guia: 'T7', texto: R`Si la incertidumbre en la posición de un electrón se reduce a la mitad, la incertidumbre mínima en su momento también se reduce a la mitad.`, respuesta: false,
        explicacion: R`Falso: el límite es un producto, \(\Delta x\,\Delta p \ge \hbar/2\). Si Δx baja a la mitad, la Δp mínima se duplica.` },
      { tipo: 'vf', guia: 'T7', texto: R`El principio de incertidumbre se aplica también al par energía–tiempo, en la forma ΔE·Δt ≥ ħ/2.`, respuesta: true,
        explicacion: R`Verdadero: además de posición–momento (Δx·Δp ≥ ħ/2), la energía y el tiempo forman un par con el mismo límite.` },

      // T23 · fotoelectrón e intensidad (ítem de falso/verdadero)
      { tipo: 'vf', guia: 'T23', texto: R`La energía del fotoelectrón se incrementa cuando se incrementa la intensidad de la luz.`, respuesta: false,
        explicacion: R`Falso: al subir la intensidad (a frecuencia fija) llegan más fotones y salen más fotoelectrones, pero cada uno con la misma energía máxima, \(E = h\nu - q\Phi\), que depende solo de la frecuencia.` },
      { tipo: 'vf', guia: 'T23', texto: R`Con luz de frecuencia fija por encima del umbral, al aumentar la intensidad aumenta la corriente de fotoelectrones.`, respuesta: true,
        explicacion: R`Verdadero: más intensidad = más fotones por segundo = más electrones emitidos por segundo. Lo que no cambia es su energía máxima.` },

      // T53 · efecto fotoeléctrico
      { tipo: 'abierta', guia: 'T53', texto: R`¿Qué es el efecto fotoeléctrico?`,
        modelo: R`Es la emisión de electrones desde la superficie de un metal cuando se ilumina. Cada fotón, de energía hν, entrega toda su energía a un electrón; si hν es mayor que la función de trabajo qΦ del metal, el electrón escapa al vacío con energía cinética máxima \(\tfrac{1}{2}mv_{\max}^2 = h\nu - q\Phi\). Por debajo de la frecuencia umbral no sale ningún electrón aunque la luz sea muy intensa; la intensidad solo cambia cuántos electrones salen. Einstein lo explicó suponiendo que la luz viene en fotones.` },
      { tipo: 'vf', guia: 'T53', texto: R`La frecuencia umbral del efecto fotoeléctrico es la misma para todos los metales.`, respuesta: false,
        explicacion: R`Falso: el umbral es \(\nu_0 = q\Phi/h\) y la función de trabajo qΦ es propia de cada metal.` },

      // T59 · descarga en un gas (ítem de falso/verdadero)
      { tipo: 'vf', guia: 'T59', texto: R`Una descarga eléctrica puede hacer que los átomos de un gas emitan luz con longitudes de onda características de ese gas.`, respuesta: true,
        explicacion: R`Verdadero: la descarga excita los átomos y, al regresar a niveles más bajos, emiten fotones cuya energía es la diferencia entre sus niveles; por eso cada gas tiene su espectro de líneas.` },
      { tipo: 'vf', guia: 'T59', texto: R`La luz que emite un tubo de descarga lleno de hidrógeno forma un espectro continuo, con todos los colores como un arcoíris.`, respuesta: false,
        explicacion: R`Falso: un gas atómico emite un espectro de líneas discretas (para el hidrógeno, las series de Lyman, Balmer, Paschen…), porque sus niveles de energía están cuantizados.` },

      // P7 · transición 5 → 3 del hidrógeno
      { tipo: 'numerica', guia: 'P7a', soloPractica: true, texto: R`Un electrón de un átomo de hidrógeno pasa del nivel 5 al nivel 3. ¿Qué longitud de onda, en nm, tiene el fotón emitido?`,
        respuesta: 1282, tolerancia: 0.03, unidades: 'nm',
        explicacion: R`\(\Delta E = 13.6\,(1/3^2 - 1/5^2) = 13.6 \times 0.0711 = 0.967\) eV. \(\lambda = 1.24/0.967 = 1.28\) µm = 1282 nm. (Con Rydberg: \(1/\lambda = 1.097\times10^{7}\,(1/9 - 1/25) = 7.80\times10^{5}\ \text{m}^{-1}\), mismo resultado.)` },
      { tipo: 'opcion', guia: 'P7b', texto: R`¿De qué color es el fotón emitido en la transición 5 → 3 del hidrógeno (λ ≈ 1.28 µm)?`,
        opciones: [R`No es visible: es infrarrojo (serie de Paschen)`, R`Rojo (serie de Balmer)`, R`Violeta (serie de Balmer)`, R`No es visible: es ultravioleta (serie de Lyman)`],
        correcta: 0,
        explicacion: R`El visible va de ~400 a ~700 nm; 1282 nm es infrarrojo. Las transiciones que terminan en n = 3 forman la serie de Paschen.` }
    ],
    actividades: []
  });
})();
