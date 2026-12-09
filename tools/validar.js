// Valida los archivos de docs/data: estructura, conteos y respuestas.
// Uso: node tools/validar.js
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'docs', 'data');
const S = {}, F = {}, G = {};
global.registrarSeccion = o => { S[o.id] = o; };
global.registrarFinal = (k, o) => { F[k] = o; };
global.registrarGuia = (id, o) => { G[id] = o; };
const V = {};
global.registrarVideos = (id, lista) => { V[id] = lista; };
let errores = 0;
const err = (donde, msg) => { errores++; console.log('  ✗ ' + donde + ': ' + msg); };

for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort()) {
  const txt = fs.readFileSync(path.join(dir, f), 'utf8');
  if (/\$\{/.test(txt)) err(f, 'contiene ${');
  if (/(^|[^\\])\$[^\s{]/.test(txt.replace(/\$\{/g, ''))) err(f, 'posible $ como delimitador');
  try { require(path.join(dir, f)); } catch (e) { err(f, 'no carga: ' + e.message); }
}

function revisarPregunta(q, donde, final) {
  if (!q.texto) err(donde, 'pregunta sin texto');
  if (final && !q.tema) err(donde, 'sin tema');
  if (q.figura && !(q.figura.planos && q.figura.planos.length)) err(donde, 'figura sin planos');
  switch (q.tipo) {
    case 'vf': if (typeof q.respuesta !== 'boolean') err(donde, 'vf sin respuesta booleana'); if (!q.explicacion) err(donde, 'vf sin explicación'); break;
    case 'opcion': if (!Array.isArray(q.opciones) || q.opciones.length < 2) err(donde, 'opcion sin opciones');
      else if (!(q.correcta >= 0 && q.correcta < q.opciones.length)) err(donde, 'correcta fuera de rango'); break;
    case 'numerica': if (typeof q.respuesta !== 'number' || !isFinite(q.respuesta)) err(donde, 'numerica sin número'); break;
    case 'abierta': if (!q.modelo) err(donde, 'abierta sin modelo'); break;
    default: err(donde, 'tipo desconocido ' + q.tipo);
  }
}

const IDS = ['s01','s02','s03','s04','s05','s06','s07','s08','s09','s10','s11','s12'];
function revisarActividad(a, d) {
  if (a.tipo === 'calculo' && !(typeof a.respuesta === 'number' && isFinite(a.respuesta))) err(d, 'sin respuesta numérica');
  if (a.tipo === 'relacionar') { const bs = a.pares.map(p => p.b); if (new Set(bs).size !== bs.length) err(d, 'b repetidos'); }
  if (a.tipo === 'ordenar' && !(a.items && a.items.length > 1)) err(d, 'items');
  if (a.tipo === 'tarjetas' && !(a.tarjetas && a.tarjetas.length)) err(d, 'sin tarjetas');
  if ((a.tipo === 'ejemplo') && !(a.pasos && a.pasos.length)) err(d, 'sin pasos');
  if (a.tipo === 'dibujo' && !a.referencia) err(d, 'sin referencia');
}
for (const id of IDS) {
  const s = S[id];
  if (!s) { err(id, 'FALTA'); continue; }
  const palabras = s.lectura.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const marcas = (s.lectura.match(/<mark>/g) || []).length;
  const trampas = (s.lectura.match(/class="trampa"/g) || []).length;
  const b = s.test.banco, vf = b.filter(q => q.tipo === 'vf'), ver = vf.filter(q => q.respuesta).length;
  console.log(`${id} ${s.titulo} | ${palabras} palabras, ${marcas} marcas, ${trampas} trampas | ${s.actividades.length} actividades | banco ${b.length} (vf ${vf.length}: ${ver}V/${vf.length - ver}F) | sortea ${s.test.preguntas}, aprueba ${s.test.aprobar}`);
  ['titulo', 'libro', 'lectura', 'objetivos', 'actividades', 'test'].forEach(k => { if (!s[k]) err(id, 'falta ' + k); });
  if (b.length < s.test.preguntas) err(id, 'banco menor que preguntas');
  b.forEach((q, i) => revisarPregunta(q, id + ' banco[' + i + ']'));
  s.actividades.forEach((a, i) => revisarActividad(a, id + ' act[' + i + '] ' + a.tipo));
  const g = G[id];
  if (g) {
    const pq = g.preguntas || [], c = {};
    pq.forEach((q, i) => {
      c[q.tipo] = (c[q.tipo] || 0) + 1;
      const d = 'guia_' + id + '[' + i + '] ' + (q.guia || '?');
      if (!q.guia) err(d, 'sin referencia guia');
      revisarPregunta(q, d);
    });
    (g.actividades || []).forEach((a, i) => revisarActividad(a, 'guia_' + id + ' act[' + i + '] ' + a.tipo));
    const refs = Array.from(new Set(pq.map(q => q.guia))).join(' ');
    console.log(`   guía: ${pq.length} preguntas ${JSON.stringify(c)} + ${(g.actividades || []).length} actividades | ${refs}`);
  } else console.log('   guía: (sin archivo)');
}
for (const k of ['vf', 'normal']) {
  const f = F[k];
  if (!f) { err('final_' + k, 'FALTA'); continue; }
  const c = {}; f.banco.forEach(q => c[q.tipo] = (c[q.tipo] || 0) + 1);
  const vf = f.banco.filter(q => q.tipo === 'vf'), ver = vf.filter(q => q.respuesta).length;
  const temas = {}; f.banco.forEach(q => temas[q.tema] = (temas[q.tema] || 0) + 1);
  console.log(`final_${k}: ${JSON.stringify(c)} | vf ${ver}V/${vf.length - ver}F | seleccion ${JSON.stringify(f.seleccion)} | temas ${JSON.stringify(temas)}`);
  for (const t in f.seleccion) if ((c[t] || 0) < f.seleccion[t]) err('final_' + k, 'pocas de tipo ' + t);
  f.banco.forEach((q, i) => revisarPregunta(q, 'final_' + k + '[' + i + ']', true));
}
// Videos: el archivo existe, cabe en GitHub (< 100 MB) y los temas van en orden dentro de su duración.
for (const id in V) {
  if (!IDS.includes(id)) err('videos', 'sección desconocida ' + id);
  V[id].forEach((v, i) => {
    const d = 'videos ' + id + '[' + i + ']';
    if (!v.titulo) err(d, 'sin titulo');
    [v.src, v.poster].forEach(r => {
      if (!r) return err(d, 'falta src o poster');
      const f = path.join(__dirname, '..', 'docs', r);
      if (!fs.existsSync(f)) return err(d, 'no existe ' + r);
      if (fs.statSync(f).size >= 95e6) err(d, r + ' pasa de 95 MB (GitHub rechaza > 100 MB)');
    });
    let prev = -1;
    (v.capitulos || []).forEach(([t, n]) => {
      if (!(t > prev)) err(d, 'tema fuera de orden: ' + n);
      if (v.duracion && t >= v.duracion) err(d, 'tema después del final: ' + n);
      prev = t;
    });
  });
  console.log(`videos ${id}: ${V[id].map(v => v.src.split('/').pop() + ' (' + (v.capitulos || []).length + ' temas)').join(', ')}`);
}
console.log(errores ? `\n${errores} problemas` : '\nTodo en orden');
process.exit(errores ? 1 : 0);
