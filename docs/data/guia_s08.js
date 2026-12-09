(function () {
  const R = String.raw;
  registrarGuia('s08', {
    preguntas: [
      // ---------- T99: relación de Einstein (la guía la dejó en blanco) ----------
      { tipo: 'abierta', guia: 'T99', texto: R`Escriba la relación de Einstein y explique qué es cada símbolo.`,
        modelo: R`\[ \frac{D_n}{\mu_n} = \frac{D_p}{\mu_p} = \frac{kT}{q} \approx 0.0259\ \text{V a 300 K} \] D es el coeficiente de difusión (cm²/s), µ la movilidad (cm²/V·s), k la constante de Boltzmann, T la temperatura absoluta y q la carga elemental. Vale igual para electrones y para huecos. Sale de pedir corriente neta cero en equilibrio cuando hay un gradiente de dopaje (EF plano): la difusión tiene que cancelarse con una deriva, y eso amarra D con µ, porque los dos dependen de los mismos choques del portador con la red. En la práctica, si conoces µ conoces D (Streetman §4.4.2).` },
      { tipo: 'opcion', guia: 'T99', texto: R`¿Cuál de estas expresiones es la relación de Einstein?`,
        opciones: [R`\(D/\mu = kT/q\)`, R`\(\mu/D = kT/q\)`, R`\(D\,\mu = kT/q\)`, R`\(D/\mu = q/kT\)`],
        correcta: 0,
        explicacion: R`D/µ = kT/q ≈ 0.0259 V a 300 K. Revisa unidades: (cm²/s)/(cm²/V·s) = V, igual que kT/q. µ/D y q/kT tienen unidades de V⁻¹, y el producto D·µ ni siquiera da volts.` },
      { tipo: 'numerica', guia: 'T99', texto: R`En Si a 300 K la movilidad de los electrones es µn = 1350 cm²/V·s. Con la relación de Einstein, ¿cuánto vale su coeficiente de difusión Dn?`,
        respuesta: 34.97, tolerancia: 0.03, unidades: 'cm²/s',
        explicacion: R`Dn = (kT/q)·µn = 0.0259 V × 1350 cm²/V·s = 35.0 cm²/s.` },
      { tipo: 'numerica', guia: 'T99', texto: R`Una muestra de Si está a 400 K y ahí sus electrones tienen µn = 800 cm²/V·s. ¿Cuánto vale Dn? (k = 8.62×10⁻⁵ eV/K)`,
        respuesta: 27.58, tolerancia: 0.03, unidades: 'cm²/s',
        explicacion: R`A 400 K, kT/q = 8.62×10⁻⁵ × 400 = 0.0345 V (0.0259 V es solo para 300 K). Dn = 0.0345 × 800 = 27.6 cm²/s.` },
      { tipo: 'vf', guia: 'T99', texto: R`Según la relación de Einstein, a 300 K el cociente µ/D vale aproximadamente 0.0259 V.`, respuesta: false,
        explicacion: R`Falso: el que vale kT/q ≈ 0.0259 V es D/µ. Su inverso, µ/D, vale ≈ 38.6 V⁻¹.` },
      { tipo: 'vf', guia: 'T99', texto: R`En Si a una misma temperatura, como µn es mayor que µp, también Dn es mayor que Dp.`, respuesta: true,
        explicacion: R`Verdadero: D = µ·kT/q con el mismo factor kT/q para los dos portadores. A 300 K, Dn ≈ 35 cm²/s y Dp ≈ 12.4 cm²/s.` }
    ]
  });
})();
