(function () {
  const R = String.raw;
  registrarGuia('s09', {
    preguntas: [
      // ---------- T34: dopaje (la guía decía "intrínseco") ----------
      { tipo: 'abierta', guia: 'T34', texto: R`¿Qué nombre recibe el proceso por el cual un semiconductor se vuelve extrínseco? Mencione dos técnicas para realizarlo.`,
        modelo: R`Se llama <b>dopaje</b>: introducir de forma controlada impurezas que ocupan sitios de la red, donadoras (P, As: tipo n) o aceptoras (B: tipo p). Con eso n0 ≠ p0 y el material deja de ser intrínseco para volverse <b>extrínseco</b>. Dos técnicas para doparlo por zonas: la <b>difusión térmica</b> (horno a ~800–1100 °C con una fuente del dopante; perfil erfc o gaussiano y profundidad ∼ √(Dt)) y la <b>implantación iónica</b> (iones acelerados que se detienen alrededor de Rp; después se recuece para reparar la red y activar los dopantes). También se puede dopar al crecer el cristal o una capa epitaxial.`,
        nota: R`La guía preguntaba por el proceso que vuelve «intrínseco» al semiconductor. Es al revés: intrínseco es el material puro (n0 = p0 = ni) y el dopaje lo vuelve extrínseco. Las dos técnicas que menciona sí son correctas.` },
      { tipo: 'vf', guia: 'T34', texto: R`Dopar un semiconductor por difusión o por implantación iónica lo convierte en un semiconductor intrínseco.`, respuesta: false,
        explicacion: R`Falso: lo vuelve extrínseco (n0 ≠ p0). Intrínseco es el cristal sin impurezas, con n0 = p0 = ni.` },
      { tipo: 'vf', guia: 'T34', texto: R`Para que el dopaje vuelva extrínseco al Si a 300 K, la concentración neta de dopante debe ser mucho mayor que ni ≈ 1.5×10¹⁰ cm⁻³.`, respuesta: true,
        explicacion: R`Verdadero: con Nd ≫ ni resulta n0 ≈ Nd ≫ p0. Si el dopaje neto fuera comparable a ni, el material seguiría comportándose casi como intrínseco.` },
      { tipo: 'opcion', guia: 'T34', texto: R`¿Cuál de estos procesos NO sirve para dopar (volver extrínseco) al silicio?`,
        opciones: [R`Oxidación térmica`, R`Difusión térmica desde una fuente de dopante`, R`Implantación iónica seguida de recocido`, R`Agregar el dopante al fundido durante el crecimiento Czochralski`],
        correcta: 0,
        explicacion: R`La oxidación térmica forma SiO₂, que sirve como máscara contra el dopaje, pero no introduce donadores ni aceptores. Las otras tres sí dopan.` }
    ]
  });
})();
