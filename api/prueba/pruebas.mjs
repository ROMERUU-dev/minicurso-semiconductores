// Pruebas de la API sin Cloudflare: D1 sobre node:sqlite y un Google de mentiras.
// Uso: node api/prueba/pruebas.mjs
import { readFileSync } from 'node:fs';
import { d1Local } from './d1_local.mjs';
import { googleFalso } from './google_falso.mjs';
import api, { mezclar, verificarIdToken } from '../src/index.js';

let fallas = 0, total = 0;
function ok(cond, nombre, detalle) {
  total++;
  if (cond) console.log('  ✓ ' + nombre);
  else { fallas++; console.log('  ✗ ' + nombre + (detalle !== undefined ? ' → ' + JSON.stringify(detalle) : '')); }
}

const db = d1Local();
db.crudo.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
const G = await googleFalso();
const CLIENTE = 'cliente-prueba.apps.googleusercontent.com';
const PORTAL = 'https://romeruu-dev.github.io/minicurso-semiconductores/';
const env = {
  DB: db, GOOGLE_CLIENT_ID: CLIENTE, JWKS_PRUEBA: JSON.stringify(G.jwks),
  ORIGENES: 'https://romeruu-dev.github.io', VOLVER: PORTAL,
};
const BASE = 'https://semis-api.prueba';
const pedir = (ruta, init = {}, e = env) => api.fetch(new Request(BASE + ruta, init), e);
const conSesion = (tok, init = {}) => Object.assign({}, init, { headers: Object.assign({ Authorization: 'Bearer ' + tok }, init.headers || {}) });

async function iniciar(volver = PORTAL + 'index.html') {
  const r = await pedir('/entrar?volver=' + encodeURIComponent(volver));
  const u = new URL(r.headers.get('Location'));
  return { r, u, estado: u.searchParams.get('state'), nonce: u.searchParams.get('nonce') };
}
async function regresarDeGoogle(estado, campos) {
  const f = new URLSearchParams(Object.assign({ state: estado }, campos));
  const r = await pedir('/google', { method: 'POST', body: f, headers: { 'Content-Type': 'application/x-www-form-urlencoded' } });
  const loc = r.headers.get('Location') || '';
  return { r, loc, frag: new URLSearchParams(loc.split('#')[1] || '') };
}
async function entrarCon(extra = {}, opciones = {}) {
  const { estado, nonce } = await iniciar();
  const tok = await G.firmar(G.claims(CLIENTE, nonce, extra), opciones);
  return regresarDeGoogle(estado, { id_token: tok });
}

console.log('Entrar');
{
  const r = await pedir('/entrar?volver=' + encodeURIComponent(PORTAL), {}, Object.assign({}, env, { GOOGLE_CLIENT_ID: '' }));
  ok(r.status === 503, 'sin ID de cliente responde 503 con un aviso', r.status);
  const malo = await pedir('/entrar?volver=' + encodeURIComponent('https://malo.example/robar'));
  ok(malo.status === 400, 'no regresa a una dirección ajena', malo.status);
  const otroRepo = await pedir('/entrar?volver=' + encodeURIComponent('https://romeruu-dev.github.io/otro-repo/'));
  ok(otroRepo.status === 400, 'tampoco a otro repo del mismo dominio', otroRepo.status);
  const { r: r2, u } = await iniciar();
  ok(r2.status === 302 && u.origin === 'https://accounts.google.com', 'manda a Google', [r2.status, u.origin]);
  const q = Object.fromEntries(u.searchParams);
  ok(q.hd === 'uabc.edu.mx' && q.response_type === 'id_token' && q.response_mode === 'form_post' && q.client_id === CLIENTE,
    'pide id_token por form_post sólo para uabc.edu.mx', q);
  ok(q.redirect_uri === BASE + '/google' && q.nonce && q.state && q.nonce !== q.state, 'con redirect, nonce y state propios', q);
}

let sesion;
{
  const { r, loc, frag } = await entrarCon();
  ok(r.status === 303 && loc.startsWith(PORTAL + 'index.html#'), 'con token bueno regresa al portal', [r.status, loc.slice(0, 80)]);
  sesion = frag.get('sesion');
  ok(sesion && sesion.length >= 40, 'y trae la sesión en el fragmento (no en la consulta)', loc.slice(0, 80));
  const guardada = db.crudo.prepare('SELECT hash FROM sesiones').all();
  ok(guardada.length === 1 && guardada[0].hash !== sesion && guardada[0].hash.length === 64, 'la base guarda sólo el hash de la sesión');
  const yo = await (await pedir('/yo', conSesion(sesion))).json();
  ok(yo.email === 'alumno.prueba@uabc.edu.mx' && yo.nombre === 'Alumno de Prueba', '/yo dice quién es', yo);
}

console.log('Rechazos');
{
  let x = await entrarCon({ email: 'alguien@gmail.com', hd: undefined });
  ok(x.frag.get('error') === 'dominio' && !x.frag.get('sesion'), 'Gmail no entra', x.loc);
  x = await entrarCon({ email: 'falso@uabc.edu.mx', hd: 'otra.edu.mx' });
  ok(x.frag.get('error') === 'dominio', 'cuenta de otro dominio con correo uabc no entra', x.loc);
  x = await entrarCon({ email_verified: false });
  ok(x.frag.get('error') === 'dominio', 'correo sin verificar no entra', x.loc);
  x = await entrarCon({ email_verified: 'true', email: 'Mayus.Prueba@UABC.edu.mx' });
  ok(!!x.frag.get('sesion'), 'email_verified como texto y mayúsculas sí entran', x.loc);
  x = await entrarCon({ aud: 'otro-cliente' });
  ok(x.frag.get('error') === 'token', 'token para otra app no entra', x.loc);
  x = await entrarCon({ exp: Math.floor(Date.now() / 1000) - 3600 });
  ok(x.frag.get('error') === 'token', 'token vencido no entra', x.loc);
  x = await entrarCon({ iss: 'https://malo.example' });
  ok(x.frag.get('error') === 'token', 'emisor que no es Google no entra', x.loc);
  x = await entrarCon({}, { kidUsado: 'otra' });
  ok(x.frag.get('error') === 'token', 'llave desconocida no entra', x.loc);

  const { estado, nonce } = await iniciar();
  const otro = await googleFalso('prueba');                       // mismo kid, otra llave
  const ajeno = await otro.firmar(otro.claims(CLIENTE, nonce));
  x = await regresarDeGoogle(estado, { id_token: ajeno });
  ok(x.frag.get('error') === 'token', 'firma de otra llave no entra', x.loc);

  const i2 = await iniciar();
  const tokNonce = await G.firmar(G.claims(CLIENTE, 'otro-nonce'));
  x = await regresarDeGoogle(i2.estado, { id_token: tokNonce });
  ok(x.frag.get('error') === 'token', 'nonce que no corresponde no entra', x.loc);

  const i3 = await iniciar();
  const tok3 = await G.firmar(G.claims(CLIENTE, i3.nonce));
  await regresarDeGoogle(i3.estado, { id_token: tok3 });
  x = await regresarDeGoogle(i3.estado, { id_token: tok3 });
  ok(x.r.status === 400, 'el mismo regreso de Google no sirve dos veces', x.r.status);

  const i4 = await iniciar();
  x = await regresarDeGoogle(i4.estado, { error: 'access_denied' });
  ok(x.frag.get('error') === 'cancelado', 'si cancela en Google regresa avisando', x.loc);

  const sin = await pedir('/progreso');
  ok(sin.status === 401, 'sin sesión no hay avance', sin.status);
  const inventada = await pedir('/progreso', conSesion('x'.repeat(43)));
  ok(inventada.status === 401, 'sesión inventada no sirve', inventada.status);
}

console.log('Avance');
{
  const vacio = await (await pedir('/progreso', conSesion(sesion))).json();
  ok(JSON.stringify(vacio.datos.progreso) === '{}', 'cuenta nueva empieza vacía', vacio);
  const ipad = { progreso: { s01: { intentos: 2, mejor: 0.9, aprobado: true, ultimo: 0.9, fecha: '2026-12-08T10:00:00Z' } },
    lecturas: { s01: true }, finales: {}, ajustes: { libre: false } };
  let r = await (await pedir('/progreso', conSesion(sesion, { method: 'PUT', body: JSON.stringify(ipad) }))).json();
  ok(r.datos.progreso.s01.aprobado && r.datos.lecturas.s01, 'guarda el avance del iPad', r.datos);
  const laptop = { progreso: { s01: { intentos: 1, mejor: 0.6, aprobado: false, ultimo: 0.6, fecha: '2026-12-08T09:00:00Z' },
    s02: { intentos: 1, mejor: 0.5, aprobado: false, fecha: '2026-12-08T11:00:00Z' } },
    lecturas: { s02: true }, finales: { vf: [{ fecha: '2026-12-08T12:00:00Z', fraccion: 0.7 }] }, ajustes: {} };
  r = await (await pedir('/progreso', conSesion(sesion, { method: 'PUT', body: JSON.stringify(laptop) }))).json();
  const s01 = r.datos.progreso.s01;
  ok(s01.aprobado && s01.mejor === 0.9 && s01.intentos === 2, 'otro aparato con menos avance no borra lo aprobado', s01);
  ok(r.datos.progreso.s02 && r.datos.lecturas.s01 && r.datos.lecturas.s02 && r.datos.finales.vf.length === 1, 'y suma lo que trae de nuevo', r.datos);
  const leido = await (await pedir('/progreso', conSesion(sesion))).json();
  ok(JSON.stringify(leido.datos) === JSON.stringify(r.datos), 'GET regresa lo mezclado');
  const grande = await pedir('/progreso', conSesion(sesion, { method: 'PUT', body: JSON.stringify({ x: 'a'.repeat(300000) }) }));
  ok(grande.status === 413, 'rechaza más de 256 KB', grande.status);
  const basura = await pedir('/progreso', conSesion(sesion, { method: 'PUT', body: '[1,2]' }));
  ok(basura.status === 400, 'rechaza lo que no es un objeto', basura.status);
}

console.log('Mezcla');
{
  const a = { progreso: { s01: { intentos: 3, mejor: 0.7, aprobado: false, fecha: '2026-12-01' } }, lecturas: { s01: true },
    finales: { vf: [{ fecha: '2026-12-02', f: 1 }, { fecha: '2026-12-01', f: 2 }] } };
  const b = { progreso: { s01: { intentos: 1, mejor: 0.8, aprobado: true, fecha: '2026-11-30' } },
    finales: { vf: [{ fecha: '2026-12-02', f: 1 }, { fecha: '2026-12-03', f: 3 }] } };
  const m = mezclar(a, b);
  ok(m.progreso.s01.intentos === 3 && m.progreso.s01.mejor === 0.8 && m.progreso.s01.aprobado === true, 'máximo de intentos y de calificación, aprobada si lo estuvo en alguno', m.progreso.s01);
  ok(m.finales.vf.map(h => h.fecha).join() === '2026-12-03,2026-12-02,2026-12-01', 'ordinarios sin repetir, del más nuevo al más viejo', m.finales.vf);
  ok(JSON.stringify(mezclar(m, m)) === JSON.stringify(m), 'mezclar dos veces lo mismo no cambia nada');
  const reinicio = { reinicio: '2026-12-05' };
  const r1 = mezclar(m, reinicio);
  ok(Object.keys(r1.progreso).length === 0 && Object.keys(r1.lecturas).length === 0 && !r1.finales.vf, 'reiniciar borra lo anterior', r1);
  const viejo = mezclar(r1, a);
  ok(Object.keys(viejo.progreso).length === 0, 'un aparato con la copia vieja no revive lo reiniciado', viejo);
  const nuevo = mezclar(r1, { progreso: { s01: { intentos: 1, mejor: 1, aprobado: true, fecha: '2026-12-06' } } });
  ok(nuevo.progreso.s01 && nuevo.reinicio === '2026-12-05', 'lo hecho después del reinicio sí cuenta', nuevo);
  ok(JSON.stringify(mezclar(null, 'x')) === JSON.stringify({ progreso: {}, lecturas: {}, finales: {}, ajustes: {} }), 'aguanta basura');
}

console.log('CORS y salir');
{
  const pre = await pedir('/progreso', { method: 'OPTIONS', headers: { Origin: 'https://romeruu-dev.github.io' } });
  ok(pre.status === 204 && pre.headers.get('Access-Control-Allow-Origin') === 'https://romeruu-dev.github.io'
    && /Authorization/.test(pre.headers.get('Access-Control-Allow-Headers')), 'permite al portal', [pre.status]);
  const ajeno = await pedir('/progreso', { method: 'OPTIONS', headers: { Origin: 'https://malo.example' } });
  ok(!ajeno.headers.get('Access-Control-Allow-Origin'), 'no permite a otros sitios');
  const s = await pedir('/salir', conSesion(sesion, { method: 'POST' }));
  ok(s.status === 200, 'salir');
  const despues = await pedir('/yo', conSesion(sesion));
  ok(despues.status === 401, 'después de salir la sesión ya no sirve', despues.status);
}

console.log('Llaves de verdad');
{
  let err = '';
  try { await verificarIdToken('a.b', { clientId: 'x', jwks: { keys: [] }, ahora: 0 }); } catch (e) { err = e.message; }
  ok(err === 'forma', 'token mal formado', err);
}

console.log(`\n${total - fallas} de ${total} bien` + (fallas ? `, ${fallas} FALLAS` : ''));
process.exit(fallas ? 1 : 0);
