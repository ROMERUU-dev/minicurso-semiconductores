// Videos por sección: el capítulo del libro narrado y resuelto paso a paso.
// Cada capítulo se parte por secciones del portal. Los tiempos de `capitulos`
// van en segundos desde el inicio de ESE archivo. Ver data/ESQUEMA.md.
(function () {
  registrarVideos('s01', [
    {
      src: 'videos/cap1_parte1.mp4', poster: 'videos/cap1_parte1.jpg', duracion: 813.7,
      titulo: 'Capítulo 1, parte 1 de 3: estructura cristalina (§1.1–1.2)',
      capitulos: [
        [0, 'Presentación'],
        [30.4, '1.1 Materiales semiconductores'],
        [138.5, '1.2.1 Cristalino, amorfo y policristalino'],
        [183.0, 'Red, base, celda primitiva y celda unitaria'],
        [256.6, '1.2.2 Redes cúbicas'],
        [314.7, 'Ejemplo 1-1: empaquetamiento de la fcc'],
        [376.3, '1.2.3 Planos y direcciones'],
        [482.1, 'Ejemplo 1-2: el plano (214)'],
        [536.3, '1.2.4 Diamante y zinc blenda'],
        [641.5, 'Ejemplo 1-3: densidad atómica del silicio'],
        [734.0, 'Variante del examen 1: fcc con a = 3 Å']
      ]
    }
  ]);

  registrarVideos('s02', [
    {
      src: 'videos/cap1_parte2.mp4', poster: 'videos/cap1_parte2.jpg', duracion: 352.3,
      titulo: 'Capítulo 1, parte 2 de 3: crecimiento de cristales (§1.3)',
      capitulos: [
        [0, '1.3.1 Del cuarzo al silicio grado electrónico'],
        [82.5, '1.3.2 El método Czochralski'],
        [151.7, '1.3.3 Obleas'],
        [214.5, '1.3.4 Dopaje y coeficiente de distribución'],
        [264.3, 'Ejemplo 1-4: arsénico en Czochralski']
      ]
    },
    {
      src: 'videos/cap1_parte3.mp4', poster: 'videos/cap1_parte3.jpg', duracion: 709.3,
      titulo: 'Capítulo 1, parte 3 de 3: epitaxia y ondas en un cristal (§1.4–1.5)',
      capitulos: [
        [0, '1.4 Crecimiento epitaxial'],
        [62.9, '1.4.1 Acoplamiento de red'],
        [229.1, 'Capas tensas y defectos'],
        [329.3, '1.4.2 Epitaxia en fase vapor'],
        [438.3, '1.4.3 Epitaxia por haces moleculares'],
        [506.3, '1.5 Ondas en un cristal'],
        [621.1, 'Resumen y repaso para el examen']
      ]
    }
  ]);
})();
