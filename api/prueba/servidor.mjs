// Todo el minicurso en la laptop, sin Cloudflare ni Google:
//   http://localhost:8793  el portal (docs/), con rangos para los videos como GitHub Pages
//   http://localhost:8794  la API (src/index.js) sobre node:sqlite, con un Google de mentiras
//                          en /__google que deja escribir cualquier correo.
// Uso: node api/prueba/servidor.mjs [puerto]
import http from 'node:http';
import { createReadStream, readFileSync, statSync, existsSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { d1Local } from './d1_local.mjs';
import { googleFalso } from './google_falso.mjs';
import api from '../src/index.js';

const PUERTO = Number(process.argv[2] || 8793), PUERTO_API = PUERTO + 1;
const DOCS = fileURLToPath(new URL('../../docs/', import.meta.url));
const db = d1Local();
db.crudo.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
const G = await googleFalso();
const CLIENTE = 'local.apps.googleusercontent.com';
const env = {
  DB: db, GOOGLE_CLIENT_ID: CLIENTE, JWKS_PRUEBA: JSON.stringify(G.jwks),
  ORIGENES: `http://localhost:${PUERTO},http://127.0.0.1:${PUERTO}`,
  VOLVER: `http://localhost:${PUERTO}/,http://127.0.0.1:${PUERTO}/`,
  GOOGLE_AUTH_URL: `http://localhost:${PUERTO_API}/__google`, BASE: `http://localhost:${PUERTO_API}`,
};

const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.md': 'text/plain; charset=utf-8' };

http.createServer((req, res) => {
  let ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (ruta.endsWith('/')) ruta += 'index.html';
  const f = normalize(join(DOCS, ruta));
  if (!f.startsWith(DOCS) || !existsSync(f) || !statSync(f).isFile()) { res.writeHead(404); return res.end('no existe'); }
  const tam = statSync(f).size, tipo = TIPOS[extname(f)] || 'application/octet-stream';
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  if (m) {
    const a = m[1] ? +m[1] : tam - +m[2], b = m[1] && m[2] ? Math.min(+m[2], tam - 1) : tam - 1;
    res.writeHead(206, { 'Content-Type': tipo, 'Content-Range': `bytes ${a}-${b}/${tam}`, 'Content-Length': b - a + 1, 'Accept-Ranges': 'bytes' });
    return createReadStream(f, { start: a, end: b }).pipe(res);
  }
  res.writeHead(200, { 'Content-Type': tipo, 'Content-Length': tam, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' });
  createReadStream(f).pipe(res);
}).listen(PUERTO, () => console.log(`portal en http://localhost:${PUERTO}`));

http.createServer(async (req, res) => {
  const trozos = []; for await (const t of req) trozos.push(t);
  const cuerpo = Buffer.concat(trozos);
  const url = new URL(req.url, `http://localhost:${PUERTO_API}`);
  let r;
  if (url.pathname === '/__google' && req.method === 'GET') r = paginaGoogle(url);
  else if (url.pathname === '/__google' && req.method === 'POST') r = await firmarYRegresar(new URLSearchParams(cuerpo.toString()));
  else {
    const init = { method: req.method, headers: req.headers };
    if (!['GET', 'HEAD'].includes(req.method)) init.body = cuerpo;
    r = await api.fetch(new Request(url, init), env);
  }
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
  console.log(req.method, url.pathname, r.status);
}).listen(PUERTO_API, () => console.log(`API en http://localhost:${PUERTO_API} (Google de mentiras en /__google)`));

function paginaGoogle(url) {
  const q = Object.fromEntries(url.searchParams);
  const ocultos = ['state', 'nonce', 'redirect_uri', 'client_id'].map(k => `<input type="hidden" name="${k}" value="${esc(q[k])}">`).join('');
  return new Response(`<!doctype html><meta charset="utf-8"><title>Google de prueba</title>
<body style="font:16px system-ui;max-width:28em;margin:3em auto">
<h2>Google de prueba (sólo local)</h2><p>Pide <b>hd=${esc(q.hd)}</b>. Escribe la cuenta con la que "entras":</p>
<form method="post">${ocultos}
<p><label>Correo <input name="email" value="alumno.prueba@uabc.edu.mx" size="32"></label></p>
<p><label>Nombre <input name="name" value="Alumno de Prueba" size="32"></label></p>
<button>Continuar</button> <button name="cancelar" value="1">Cancelar</button></form></body>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

async function firmarYRegresar(f) {
  const campos = { state: f.get('state') };
  if (f.get('cancelar')) campos.error = 'access_denied';
  else {
    const email = f.get('email') || '';
    const dominio = email.split('@')[1] || '';
    const extra = { email, name: f.get('name') || '', hd: dominio === 'gmail.com' ? undefined : dominio };
    campos.id_token = await G.firmar(G.claims(f.get('client_id'), f.get('nonce'), extra));
  }
  const inputs = Object.entries(campos).map(([k, v]) => `<input type="hidden" name="${k}" value="${esc(v)}">`).join('');
  return new Response(`<!doctype html><meta charset="utf-8"><form method="post" action="${esc(f.get('redirect_uri'))}">${inputs}</form>
<script>document.forms[0].submit()</script>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
