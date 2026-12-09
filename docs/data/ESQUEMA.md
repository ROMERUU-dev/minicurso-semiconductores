# Esquema de datos del portal

Cada sección vive en `docs/data/sNN.js` (s01 … s12). Los exámenes finales en
`docs/data/final_vf.js` y `docs/data/final_normal.js`. Son scripts clásicos
(no módulos) que se cargan con `<script src>` en orden; el motor ya definió
`registrarSeccion` y `registrarFinal` antes.

## Reglas de escritura

- Todo en español, voz de profesor claro, frases cortas.
- **Texto original.** Nada copiado del libro: explicar con palabras propias y
  citar dónde leer (`Streetman §3.2.4`). Sin figuras escaneadas.
- Cada archivo va envuelto en un IIFE y usa `R` = `String.raw` para TODO texto
  que lleve matemáticas (así las barras invertidas de LaTeX no se escapan):

```js
(function () {
  const R = String.raw;
  registrarSeccion({ ... });
})();
```

- Matemáticas con KaTeX, delimitadores **`\( … \)` en línea** y **`\[ … \]`
  en bloque**. NUNCA `$`. Nunca escribir `${` dentro de un template literal.
- Para cosas simples preferir Unicode: 10¹⁵ cm⁻³, ×, µ, ε, ≈, ≥, Å, ⁺, ⁻.
- Constantes del curso (300 K): q = 1.6×10⁻¹⁹ C, k = 8.62×10⁻⁵ eV/K,
  kT/q = 0.0259 V, ε0 = 8.85×10⁻¹⁴ F/cm, Si: Eg = 1.11 eV, a = 5.43 Å,
  εr = 11.8, ni = 1.5×10¹⁰ cm⁻³ (ni² = 2.25×10²⁰), µn = 1350, µp = 480 cm²/V·s,
  densidad 2.33 g/cm³, masa atómica 28.1 g/mol; GaAs: Eg = 1.43 eV,
  a = 5.65 Å, εr = 13.2; hc = 1.24 eV·µm; Avogadro 6.022×10²³.
- Comprobar cada número con un cálculo (python/node) antes de escribirlo.

## Marcado HTML disponible en `lectura` y en textos largos

| Marcado | Uso |
| --- | --- |
| `<mark>…</mark>` | Lo **subrayado**: la frase que hay que saberse. 6–12 por lectura. El motor las junta solas en un resumen "Lo subrayado". |
| `<h3>…</h3>` | Subtítulos dentro de la lectura. |
| `<div class="clave"><b>Idea clave.</b> …</div>` | Recuadro azul con la idea central. |
| `<div class="trampa"><b>Trampa de examen.</b> …</div>` | Recuadro rojo: cómo el profe convierte esto en un falso/verdadero engañoso. 2–4 por lectura. |
| `<div class="formula">\[ … \]<p>qué es cada símbolo</p></div>` | Fórmula enmarcada. |
| `<div class="ejemplo"><b>Ejemplo.</b> …</div>` | Ejemplo corto dentro de la lectura. |
| `<figure><svg …>…</svg><figcaption>…</figcaption></figure>` | Figura propia en SVG inline (simple, correcta, `viewBox`, sin tamaños fijos en px, texto ≥ 12 unidades). |
| `<table>` | Tablas normales. |

## registrarSeccion(obj)

```js
registrarSeccion({
  id: 's05',                     // = nombre del archivo
  num: 5,
  titulo: 'Portadores en equilibrio',
  unidad: 'Unidad 3 · Bandas y portadores',
  libro: 'Streetman & Banerjee, 7ª ed., §3.2–3.3',
  minutos: 35,                   // tiempo estimado total
  objetivos: ['Calcular n0 y p0 …', '…'],   // 3–5
  lectura: R`<p>…</p>`,          // 900–1600 palabras, ver marcado arriba
  actividades: [ /* 3–5, ver tipos */ ],
  test: {
    aprobar: 0.8,                // fracción para pasar a la siguiente sección
    preguntas: 10,               // cuántas se sortean del banco
    banco: [ /* 16–20 preguntas, ver tipos; al menos 60 % 'vf' */ ]
  }
});
```

### Tipos de actividad

```js
{ tipo: 'tarjetas', titulo: 'Definiciones que pregunta el profe',
  tarjetas: [ { frente: '¿Qué es la celda primitiva?', reverso: R`…` } ] }   // 6–10

{ tipo: 'ejemplo', titulo: 'Ejemplo guiado: densidad del Si',
  enunciado: R`…`,
  pasos: [ R`Paso 1 …`, R`Paso 2 …` ] }        // se revelan uno por uno

{ tipo: 'calculo', titulo: 'Tú solo: …',
  enunciado: R`…`,
  respuesta: 1.48e23,            // número en unidades de `unidades`
  tolerancia: 0.03,              // relativa (opcional, 0.03 por defecto)
  unidades: 'átomos/cm³',
  pasos: [ R`…`, R`…` ] }        // solución, se muestra al revisar o rendirse

{ tipo: 'relacionar', titulo: 'Relaciona',
  pares: [ { a: 'Si', b: 'Diamante' }, { a: 'GaAs', b: 'Zinc blenda' } ] }  // 4–7, b únicos

{ tipo: 'ordenar', titulo: 'Ordena los pasos de Czochralski',
  items: [ 'primero', 'segundo', '…' ] }   // en el ORDEN CORRECTO; el motor los revuelve

{ tipo: 'dibujo', titulo: 'Dibuja en la pizarra',
  enunciado: R`Dibuja el diagrama de bandas de …`,
  referencia: R`<figure><svg …></svg></figure><p>Qué debe tener tu dibujo …</p>` }
```

### Tipos de pregunta (test y finales)

```js
{ tipo: 'vf', texto: R`Afirmación…`, respuesta: false,
  explicacion: R`Falso: … (por qué, en una o dos frases)` }

{ tipo: 'opcion', texto: R`Pregunta…`, opciones: [R`…`, R`…`, R`…`, R`…`],
  correcta: 2, explicacion: R`…` }       // índice desde 0; el motor revuelve las opciones

{ tipo: 'numerica', texto: R`…`, respuesta: 0.796, tolerancia: 0.03,
  unidades: 'V', explicacion: R`solución breve con el cálculo` }

{ tipo: 'abierta', texto: R`Explique …`, modelo: R`respuesta modelo`,   // solo en final_normal
  puntos: 1 }                            // el alumno se autoevalúa
```

En los finales cada pregunta lleva además `tema: 's05'` (sección de origen).

**Cómo deben ser los falso/verdadero (el profe los pone difíciles):** una sola
idea por afirmación, redactada para que suene bien y esconda un detalle: un
signo, "siempre/nunca", "a cualquier temperatura", un orden de magnitud, un
intercambio n↔p, Ec↔Ev, directa↔inversa, aumenta↔disminuye, unión↔difusión.
Mitad verdaderas y mitad falsas aproximadamente. La explicación dice qué
detalle decide.

## registrarFinal(clave, obj)

```js
registrarFinal('vf', {
  titulo: 'Ordinario — Falso o verdadero',
  instrucciones: R`…`,
  minutos: 60,
  aprobar: 0.6,
  seleccion: { vf: 50 },          // cuántas de cada tipo se sortean
  banco: [ { tipo: 'vf', tema: 's01', … }, … ]
});

registrarFinal('normal', {
  titulo: 'Ordinario — Examen escrito',
  instrucciones: R`…`,
  minutos: 120,
  aprobar: 0.6,
  seleccion: { abierta: 12, opcion: 6, vf: 6, numerica: 6 },
  banco: [ … ]
});
```

## registrarGuia(id, obj) — preguntas de la guía del final 2026-2

Cada tema tiene además `docs/data/guia_sNN.js` con las preguntas y problemas de
la guía del final 2026-2 que le tocan a ese tema, **ya corregidas** (la
respuesta es la físicamente correcta según el libro, aunque la guía dijera
otra cosa). El motor las mezcla solo; no son una sección aparte:

- las `vf`, `opcion` y `numerica` entran al **banco del test** de la sección;
- todas (también las `abierta`) forman la actividad final de la sección,
  "Preguntas de la guía del final", para practicarlas completas;
- en los ordinarios: las `vf` entran al banco del de falso o verdadero y las
  demás al del examen escrito (con `tema` = la sección).

```js
(function () {
  const R = String.raw;
  registrarGuia('s05', {
    preguntas: [
      // Mismo formato que las del test, más:
      //   guia: 'T19'   → número en la guía (T = teoría, P = problema; 'P10a' para incisos)
      //   nota: R`…`    → SOLO si la guía traía la respuesta mal: qué decía y por qué está mal (1–2 frases).
      { tipo: 'vf', guia: 'T19', texto: R`…`, respuesta: false, explicacion: R`…`,
        nota: R`La guía lo daba como verdadero; …` },
      { tipo: 'abierta', guia: 'T17', texto: R`¿Qué nos dice la distribución de Fermi-Dirac?`, modelo: R`…` },
      { tipo: 'numerica', guia: 'P10a', texto: R`…`, respuesta: 2.81e3, tolerancia: 0.03, unidades: 'cm⁻³', explicacion: R`…` }
    ],
    actividades: [ /* opcional: dibujo, ejemplo, calculo… de problemas de la guía; se agregan a las de la sección */ ]
  });
})();
```

Preguntas de Miller con figura: `figura: { planos: [{ v: [[x,y,z], …], color: '#f59e0b', nombre: 'A', en: [x,y,z] /* dónde va la letra, opcional */ }], marcas: [{ p: [x,y,z], t: '½', dx, dy }] }`
(coordenadas en fracciones de a; origen atrás-abajo-izquierda, x hacia el lector, y a la derecha, z arriba).

## registrarVideos(id, lista) — videos de cada sección

`docs/data/videos.js` registra los videos que explican el capítulo del libro
(teoría y ejemplos resueltos, narrados), **uno por subsección**. Lo genera
`videos_capitulos/herramientas/partir.py --publicar` (no se edita a mano). En la
lectura sale un solo reproductor con la lista de videos de la sección; al acabar
uno sigue el siguiente, y si un video junta varios temas, abajo salen sus minutos.
Los archivos van en `docs/videos/`.

```js
registrarVideos('s02', [
  { src: 'videos/cap1_07_czochralski.mp4', poster: 'videos/cap1_07_czochralski.jpg', duracion: 78.9,
    titulo: "1.3.2 El método Czochralski",
    capitulos: [[0.0, "1.3.2 El método Czochralski"]] },
  { src: 'videos/cap1_09_dopaje.mp4', poster: 'videos/cap1_09_dopaje.jpg', duracion: 155.3,
    titulo: "1.3.4 Dopaje y coeficiente de distribución",
    capitulos: [[0.0, "1.3.4 Dopaje y coeficiente de distribución"], [55.2, "Ejemplo 1-4: arsénico en Czochralski"]] }
]);
```

- `capitulos`: `[segundos desde el inicio de ESE archivo, nombre]`, en orden.
- Cada archivo en H.264 + AAC con `-movflags +faststart` (Safari del iPad) y
  **menos de 100 MB**, que es lo más que acepta GitHub (por subsección quedan de
  2 a 10 MB). Póster = un cuadro del video en JPEG.
- El service worker no guarda videos (se ven sólo con internet).
- `node tools/validar.js` revisa que existan, que pesen menos de 95 MB y que los
  temas vayan en orden dentro de la duración.
