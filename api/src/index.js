// API del minicurso: entrar con el correo UABC (Google, sólo @uabc.edu.mx) y guardar
// el avance de cada quien. Worker de Cloudflare con una base D1 (ver ../schema.sql).
//
// GET  /entrar?volver=URL  manda a Google; Google regresa a POST /google con el id_token
// POST /google             revisa el token y regresa a `volver` con #sesion=<token>
// GET  /yo                 { email, nombre }                       (Bearer <token>)
// GET  /progreso           { datos }                               (Bearer)
// PUT  /progreso           mezcla lo que mandas con lo guardado y regresa { datos }
// POST /salir              cierra la sesión de este aparato        (Bearer)

const DOMINIO = 'uabc.edu.mx';
const DIAS_SESION = 180;
const MAX_PROGRESO = 256 * 1024;

export default {
  async fetch(req, env) {
    const cors = encabezadosCors(req.headers.get('Origin'), env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    let r;
    try {
      r = await rutear(req, env);
    } catch (e) {
      console.error(e && e.stack || e);
      r = json({ error: 'interno' }, 500);
    }
    r = new Response(r.body, r);
    for (const [k, v] of Object.entries(cors)) r.headers.set(k, v);
    return r;
  },
};

async function rutear(req, env) {
  const url = new URL(req.url);
  const m = req.method, p = url.pathname;
  if (p === '/entrar' && m === 'GET') return entrar(url, env);
  if (p === '/google' && m === 'POST') return google(req, env);
  if (p === '/yo' && m === 'GET') return conUsuario(req, env, u => json({ email: u.email, nombre: u.nombre }));
  if (p === '/progreso' && m === 'GET') return conUsuario(req, env, async u => json({ datos: await leerProgreso(env, u.email) }));
  if (p === '/progreso' && m === 'PUT') return conUsuario(req, env, u => guardarProgreso(req, env, u.email));
  if (p === '/salir' && m === 'POST') return salir(req, env);
  if (p === '/' && m === 'GET') return json({ ok: true, servicio: 'minicurso-semis', acceso: !!env.GOOGLE_CLIENT_ID });
  return json({ error: 'no existe' }, 404);
}

// ---------- Entrar ----------
async function entrar(url, env) {
  if (!env.GOOGLE_CLIENT_ID) return pagina('El acceso con correo UABC todavía no está activado.', 503);
  const volver = url.searchParams.get('volver') || '';
  if (!volverPermitido(volver, env)) return pagina('Dirección de regreso no permitida.', 400);
  const t = ahora();
  const estado = azar(24), nonce = azar(24);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM pendientes WHERE expira < ?').bind(t),
    env.DB.prepare('DELETE FROM sesiones WHERE expira < ?').bind(t),
    env.DB.prepare('INSERT INTO pendientes (estado, nonce, volver, expira) VALUES (?, ?, ?, ?)').bind(estado, nonce, volver, t + 600),
  ]);
  const g = new URL(env.GOOGLE_AUTH_URL || 'https://accounts.google.com/o/oauth2/v2/auth');
  g.search = new URLSearchParams({
    client_id: env.GOOGLE_CLIENT_ID,
    response_type: 'id_token',
    response_mode: 'form_post',
    redirect_uri: base(url, env) + '/google',
    scope: 'openid email profile',
    nonce, state: estado, hd: DOMINIO, prompt: 'select_account',
  }).toString();
  return new Response(null, { status: 302, headers: { Location: g.toString(), 'Cache-Control': 'no-store' } });
}

async function google(req, env) {
  const f = await req.formData();
  const estado = String(f.get('state') || '');
  const p = estado ? await env.DB.prepare('SELECT nonce, volver, expira FROM pendientes WHERE estado = ?').bind(estado).first() : null;
  if (p) await env.DB.prepare('DELETE FROM pendientes WHERE estado = ?').bind(estado).run();
  if (!p || p.expira < ahora()) return pagina('El intento de entrar venció. Regresa al minicurso y vuelve a entrar.', 400);
  const token = f.get('id_token');
  if (f.get('error') || !token) return regresar(p.volver, { error: 'cancelado' });

  let c;
  try {
    c = await verificarIdToken(String(token), { clientId: env.GOOGLE_CLIENT_ID, jwks: await llaves(env), ahora: ahora() });
  } catch (e) {
    console.warn('token rechazado:', e.message);
    return regresar(p.volver, { error: 'token' });
  }
  if (c.nonce !== p.nonce) return regresar(p.volver, { error: 'token' });
  const email = String(c.email || '').toLowerCase();
  const verificado = c.email_verified === true || c.email_verified === 'true';
  if (!verificado || c.hd !== DOMINIO || !email.endsWith('@' + DOMINIO)) return regresar(p.volver, { error: 'dominio' });

  const t = ahora();
  const sesion = azar(32);
  const nombre = String(c.name || c.given_name || email.split('@')[0]).slice(0, 120);
  await env.DB.batch([
    env.DB.prepare('INSERT INTO usuarios (email, nombre, creado, visto) VALUES (?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET nombre = excluded.nombre, visto = excluded.visto')
      .bind(email, nombre, t, t),
    env.DB.prepare('INSERT INTO sesiones (hash, email, creada, expira) VALUES (?, ?, ?, ?)').bind(await sha256(sesion), email, t, t + DIAS_SESION * 86400),
  ]);
  return regresar(p.volver, { sesion });
}

async function salir(req, env) {
  const tok = bearer(req);
  if (tok) await env.DB.prepare('DELETE FROM sesiones WHERE hash = ?').bind(await sha256(tok)).run();
  return json({ ok: true });
}

// ---------- Avance ----------
async function conUsuario(req, env, fn) {
  const tok = bearer(req);
  if (!tok) return json({ error: 'sin sesión' }, 401);
  const u = await env.DB.prepare('SELECT u.email, u.nombre FROM sesiones s JOIN usuarios u ON u.email = s.email WHERE s.hash = ? AND s.expira > ?')
    .bind(await sha256(tok), ahora()).first();
  if (!u) return json({ error: 'sin sesión' }, 401);
  return fn(u);
}

async function leerProgreso(env, email) {
  const r = await env.DB.prepare('SELECT datos FROM progreso WHERE email = ?').bind(email).first();
  return r ? JSON.parse(r.datos) : normal({});
}

async function guardarProgreso(req, env, email) {
  const texto = await req.text();
  if (texto.length > MAX_PROGRESO) return json({ error: 'demasiado grande' }, 413);
  let entrante;
  try { entrante = JSON.parse(texto); } catch (e) { return json({ error: 'JSON inválido' }, 400); }
  if (!entrante || typeof entrante !== 'object' || Array.isArray(entrante)) return json({ error: 'JSON inválido' }, 400);
  const datos = mezclar(await leerProgreso(env, email), entrante);
  const t = ahora();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO progreso (email, datos, actualizado) VALUES (?, ?, ?) ON CONFLICT(email) DO UPDATE SET datos = excluded.datos, actualizado = excluded.actualizado')
      .bind(email, JSON.stringify(datos), t),
    env.DB.prepare('UPDATE usuarios SET visto = ? WHERE email = ?').bind(t, email),
  ]);
  return json({ datos });
}

// Junta dos copias del avance sin perder nada: el mejor resultado y los intentos de cada
// sección, las lecturas hechas y los ordinarios (por fecha). `reinicio` (ISO) borra lo anterior
// a esa fecha en las dos copias, para que "Reiniciar progreso" no lo reviva otro aparato.
export function mezclar(a, b) {
  a = normal(a); b = normal(b);
  const reinicio = [a.reinicio, b.reinicio].filter(Boolean).sort().pop() || '';
  const vigente = (x, fecha) => !reinicio || (x.reinicio || '') >= reinicio || (fecha || '') >= reinicio;
  const r = { progreso: {}, lecturas: {}, finales: {}, ajustes: Object.assign({}, a.ajustes, b.ajustes) };
  if (reinicio) r.reinicio = reinicio;

  for (const id of new Set([...Object.keys(a.progreso), ...Object.keys(b.progreso)])) {
    const lados = [[a, a.progreso[id]], [b, b.progreso[id]]].filter(([x, p]) => p && typeof p === 'object' && vigente(x, p.fecha)).map(([, p]) => p);
    if (!lados.length) continue;
    const reciente = lados.reduce((m, p) => ((p.fecha || '') >= (m.fecha || '') ? p : m));
    r.progreso[id] = Object.assign({}, reciente, {
      intentos: Math.max(...lados.map(p => +p.intentos || 0)),
      mejor: Math.max(...lados.map(p => +p.mejor || 0)),
      aprobado: lados.some(p => !!p.aprobado),
    });
  }
  for (const x of [a, b]) {
    if (!vigente(x, '')) continue;
    for (const id in x.lecturas) if (x.lecturas[id]) r.lecturas[id] = true;
  }
  for (const k of new Set([...Object.keys(a.finales), ...Object.keys(b.finales)])) {
    const vistos = new Set();
    const lista = [];
    for (const x of [a, b]) for (const h of (Array.isArray(x.finales[k]) ? x.finales[k] : [])) {
      if (!h || !h.fecha || vistos.has(h.fecha) || !vigente(x, h.fecha)) continue;
      vistos.add(h.fecha); lista.push(h);
    }
    lista.sort((p, q) => (q.fecha > p.fecha ? 1 : q.fecha < p.fecha ? -1 : 0));
    if (lista.length) r.finales[k] = lista.slice(0, 20);
  }
  return r;
}

function normal(x) {
  const o = x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  const r = { progreso: obj(o.progreso), lecturas: obj(o.lecturas), finales: obj(o.finales), ajustes: obj(o.ajustes) };
  if (typeof o.reinicio === 'string') r.reinicio = o.reinicio;
  return r;
}

// ---------- Token de Google ----------
export async function verificarIdToken(token, { clientId, jwks, ahora }) {
  const partes = token.split('.');
  if (partes.length !== 3) throw new Error('forma');
  const [h, p, s] = partes;
  const enc = JSON.parse(texto64(h));
  if (enc.alg !== 'RS256') throw new Error('alg ' + enc.alg);
  const jwk = (jwks.keys || []).find(k => k.kid === enc.kid);
  if (!jwk) throw new Error('kid desconocido');
  const llave = await crypto.subtle.importKey('jwk', { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', llave, bytes64(s), new TextEncoder().encode(h + '.' + p));
  if (!ok) throw new Error('firma');
  const c = JSON.parse(texto64(p));
  if (c.iss !== 'accounts.google.com' && c.iss !== 'https://accounts.google.com') throw new Error('iss');
  const aud = Array.isArray(c.aud) ? c.aud : [c.aud];
  if (!clientId || !aud.includes(clientId)) throw new Error('aud');
  if (!(c.exp > ahora - 60)) throw new Error('vencido');
  if (c.iat && c.iat > ahora + 300) throw new Error('iat');
  return c;
}

let cacheLlaves = null;
async function llaves(env) {
  if (env.JWKS_PRUEBA) return JSON.parse(env.JWKS_PRUEBA);
  if (cacheLlaves && cacheLlaves.hasta > Date.now()) return cacheLlaves.jwks;
  const r = await fetch('https://www.googleapis.com/oauth2/v3/certs', { cf: { cacheTtl: 3600, cacheEverything: true } });
  if (!r.ok) throw new Error('no se pudieron leer las llaves de Google');
  cacheLlaves = { jwks: await r.json(), hasta: Date.now() + 3600e3 };
  return cacheLlaves.jwks;
}

// ---------- Utilidades ----------
function encabezadosCors(origen, env) {
  const permitidos = lista(env.ORIGENES);
  if (!origen || !permitidos.includes(origen)) return { Vary: 'Origin' };
  return {
    'Access-Control-Allow-Origin': origen,
    'Access-Control-Allow-Methods': 'GET, PUT, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Authorization, Content-Type',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}
function volverPermitido(volver, env) {
  let u;
  try { u = new URL(volver); } catch (e) { return false; }
  return lista(env.VOLVER).some(pref => (u.origin + u.pathname).startsWith(pref));
}
function regresar(volver, params) {
  const u = new URL(volver);
  u.hash = new URLSearchParams(params).toString();
  return new Response(null, { status: 303, headers: { Location: u.toString(), 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
}
function base(url, env) { return (env.BASE || url.origin).replace(/\/$/, ''); }
function lista(v) { return String(v || '').split(',').map(x => x.trim()).filter(Boolean); }
function bearer(req) {
  const m = (req.headers.get('Authorization') || '').match(/^Bearer ([A-Za-z0-9_-]{20,})$/);
  return m ? m[1] : null;
}
function ahora() { return Math.floor(Date.now() / 1000); }
function azar(n) { return b64(crypto.getRandomValues(new Uint8Array(n))); }
async function sha256(t) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
  return Array.from(d, x => x.toString(16).padStart(2, '0')).join('');
}
function b64(bytes) { let s = ''; for (const x of bytes) s += String.fromCharCode(x); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function bytes64(s) {
  const t = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  return Uint8Array.from(t, ch => ch.charCodeAt(0));
}
function texto64(s) { return new TextDecoder().decode(bytes64(s)); }
function json(o, status = 200) {
  return new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
}
function pagina(msg, status) {
  const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Minicurso</title>` +
    `<body style="font:17px/1.5 -apple-system,system-ui,sans-serif;max-width:32em;margin:3em auto;padding:0 1em;color:#1c2430">` +
    `<p>${msg.replace(/[<>&]/g, '')}</p></body>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
