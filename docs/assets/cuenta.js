/* Cuenta: entrar con el correo UABC y guardar el avance en la nube (ver api/).
   El avance vive primero en este navegador (semis.v1) y se sube a la cuenta en cada cambio
   y al abrir cada página; el servidor junta las copias sin perder nada. Sin entrar, el
   portal funciona igual que siempre. Las pizarras no se suben: se quedan en el aparato. */
(function () {
  'use strict';
  const S = window.Semis;
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  const API = local ? location.protocol + '//' + location.hostname + ':' + (Number(location.port) + 1) : 'https://semis-api.cimasim.online';
  const CLAVE = 'semis.sesion';
  const ERRORES = {
    dominio: 'Sólo se puede entrar con un correo @uabc.edu.mx.',
    token: 'Google no confirmó tu cuenta. Intenta otra vez.',
    cancelado: 'No se completó la entrada.'
  };

  let aviso = '';
  let estado = '';            // '', 'guardando', 'guardado', 'sin-red', 'error'
  let alActualizar = null;    // la página se repinta si llega avance de otro aparato
  let temporizador = null, enVuelo = false, otraVez = false;
  let accesoListo = null;     // la API dice si ya hay ID de cliente de Google

  function sesion() { try { return JSON.parse(localStorage.getItem(CLAVE)) || null; } catch (e) { return null; } }
  function ponerSesion(s) { if (s) localStorage.setItem(CLAVE, JSON.stringify(s)); else localStorage.removeItem(CLAVE); }

  async function api(ruta, init) {
    const s = sesion();
    const h = { Authorization: 'Bearer ' + (s ? s.token : '') };
    if (init && init.body) h['Content-Type'] = 'application/json';
    const r = await fetch(API + ruta, Object.assign({}, init, { headers: h }));
    if (r.status === 401) { ponerSesion(null); aviso = 'Tu sesión venció. Vuelve a entrar para seguir guardando en tu cuenta.'; pintar(); throw new Error('sesion'); }
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  }

  function cambio() {
    if (!sesion()) return;
    clearTimeout(temporizador);
    temporizador = setTimeout(subir, 1500);
  }

  // Sube lo de aquí, recibe lo mezclado con los otros aparatos y lo guarda aquí.
  async function subir() {
    clearTimeout(temporizador); temporizador = null;
    if (!sesion()) return;
    if (enVuelo) { otraVez = true; return; }
    enVuelo = true; estado = 'guardando'; pintar();
    const enviado = JSON.stringify(S.leer());
    try {
      const r = await api('/progreso', { method: 'PUT', body: enviado });
      const recibido = JSON.stringify(r.datos);
      if (JSON.stringify(S.leer()) === enviado && recibido !== enviado) {
        S.guardar(r.datos, true);
        if (alActualizar) alActualizar();
      }
      estado = 'guardado';
    } catch (e) {
      if (e.message !== 'sesion') estado = navigator.onLine === false ? 'sin-red' : 'error';
    }
    enVuelo = false; pintar();
    if (otraVez) { otraVez = false; subir(); }
  }

  function tieneAvance(d) {
    return !!d && ['progreso', 'lecturas', 'finales'].some(k => d[k] && Object.keys(d[k]).length);
  }

  // Regreso de Google: la API deja la sesión (o el error) en el fragmento de la dirección.
  async function alRegresar(token) {
    ponerSesion({ token });
    try {
      const yo = await api('/yo');
      ponerSesion({ token, email: yo.email, nombre: yo.nombre });
      const cuenta = (await api('/progreso')).datos;
      const aqui = S.leer();
      if (tieneAvance(aqui) && confirm('Este navegador ya tiene avance guardado. ¿Lo sumo a tu cuenta ' + yo.email + '?\n\nSi eliges Cancelar, aquí se queda sólo el avance de tu cuenta.')) {
        await subir();
      } else {
        S.guardar(cuenta, true);
        estado = 'guardado';
      }
      aviso = '';
    } catch (e) {
      if (e.message !== 'sesion') { ponerSesion(null); aviso = 'No se pudo completar la entrada. Revisa tu conexión e intenta otra vez.'; }
    }
    pintar();
    if (alActualizar) alActualizar();
  }

  function entrar() {
    location.href = API + '/entrar?volver=' + encodeURIComponent(location.href.split('#')[0]);
  }

  async function salir() {
    const s = sesion(); if (!s) return;
    if (!confirm('¿Salir de tu cuenta en este navegador?\n\nTu avance queda guardado en tu cuenta y aquí se borra (las pizarras no).')) return;
    await subir();
    if (estado !== 'guardado' && !confirm('No se pudo subir lo último a tu cuenta (¿sin internet?). Si sales ahora, lo que no se subió se pierde. ¿Salir de todos modos?')) return;
    try { await api('/salir', { method: 'POST' }); } catch (e) { /* la sesión vence sola */ }
    ponerSesion(null);
    S.borrarLocal();
    estado = ''; aviso = '';
    pintar();
    if (alActualizar) alActualizar();
  }

  // Recuadro de la cuenta (sólo en las páginas que tienen #cuenta).
  function pintar() {
    const caja = document.getElementById('cuenta');
    if (!caja) return;
    const { el } = S;
    const s = sesion();
    caja.innerHTML = '';
    caja.className = 'cuenta' + (s ? ' dentro' : '');
    if (s && s.email) {
      const txt = { guardando: 'Guardando en tu cuenta…', guardado: '✓ Tu avance está guardado en tu cuenta.',
        'sin-red': 'Sin internet: se guarda aquí y se sube cuando vuelva la conexión.', error: 'No se pudo guardar en tu cuenta; se reintenta en el siguiente cambio.' }[estado] || 'Tu avance se guarda en tu cuenta.';
      caja.appendChild(el('div', { class: 'txt' }, [
        el('div', {}, [el('b', { text: s.nombre || s.email })]),
        el('div', { class: 'chica', text: s.email }),
        el('div', { class: 'chica estado-nube', text: txt })
      ]));
      caja.appendChild(el('button', { class: 'btn', type: 'button', text: 'Salir', onclick: salir }));
    } else if (s) {
      caja.appendChild(el('div', { class: 'txt', text: 'Entrando…' }));
    } else if (!accesoListo) {
      if (!aviso) return;
    } else {
      caja.appendChild(el('div', { class: 'txt' }, [
        el('div', {}, [el('b', { text: 'Guarda tu avance en tu cuenta' })]),
        el('div', { class: 'chica', text: 'Entra con tu correo @uabc.edu.mx y sigue en cualquier aparato. Sin entrar, el avance se queda sólo en este navegador.' })
      ]));
      caja.appendChild(el('button', { class: 'btn primario', type: 'button', text: 'Entrar con correo UABC', onclick: entrar }));
    }
    if (aviso) caja.appendChild(el('div', { class: 'aviso-cuenta', text: aviso }));
  }

  // Al cargar: leer el fragmento antes que la página lo use, y sincronizar.
  const frag = new URLSearchParams(location.hash.slice(1));
  if (frag.has('sesion') || frag.has('error')) {
    history.replaceState(null, '', location.pathname + location.search);
    if (frag.get('error')) aviso = ERRORES[frag.get('error')] || 'No se pudo entrar.';
  }
  const nueva = frag.get('sesion');
  if (nueva && /^[A-Za-z0-9_-]{20,}$/.test(nueva)) alRegresar(nueva);
  else if (sesion() && sesion().email) subir();
  else if (sesion()) ponerSesion(null);
  if (!sesion()) fetch(API + '/').then(r => r.json()).then(j => { accesoListo = !!j.acceso; pintar(); }).catch(() => {});
  window.addEventListener('online', () => { if (sesion() && estado !== 'guardado') subir(); });
  document.addEventListener('DOMContentLoaded', pintar);

  window.Cuenta = {
    cambio, pintar,
    alActualizar(fn) { alActualizar = fn; },
    dentro() { const s = sesion(); return !!(s && s.email); }
  };
})();
