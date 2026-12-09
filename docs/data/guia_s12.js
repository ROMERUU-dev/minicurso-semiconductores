(function () {
  const R = String.raw;
  registrarGuia('s12', {
    preguntas: [
      // ---------- T81: contacto óhmico ----------
      { tipo: 'abierta', guia: 'T81', texto: R`¿Qué es el contacto óhmico?`,
        modelo: R`Un contacto metal-semiconductor cuya característica I–V es lineal en los dos sentidos, con una resistencia despreciable frente a la del dispositivo: no rectifica. Suministra o recoge portadores según lo pida la corriente, sin tendencia a inyectar o a extraer unos más que otros, así que no altera las concentraciones del semiconductor junto a él. Idealmente se logra con Φm &lt; Φs en tipo n (Φm &gt; Φs en tipo p); en la práctica, dopando muy fuerte (n⁺ o p⁺) el semiconductor bajo el metal para que la barrera sea tan delgada que los portadores la atraviesen por tunelamiento (Streetman §5.7.3).` },
      { tipo: 'vf', guia: 'T81', texto: R`En un contacto óhmico la caída de voltaje es proporcional a la corriente en los dos sentidos y es despreciable frente a la del dispositivo.`, respuesta: true,
        explicacion: R`Verdadero: esa es la definición: característica I–V lineal en ambos sentidos y resistencia muy pequeña. Si conduce bien en un sentido y no en el otro, es rectificante.` },
      { tipo: 'vf', guia: 'T81', texto: R`Sobre Si tipo p, un metal con función trabajo menor que la del semiconductor (Φm &lt; Φs) forma un contacto óhmico.`, respuesta: false,
        explicacion: R`Falso: en tipo p es al revés que en tipo n. Con Φm &lt; Φs sobre tipo p se forma una barrera para los huecos (rectificante); el óhmico ideal sobre tipo p es con Φm &gt; Φs.` }
    ]
  });
})();
