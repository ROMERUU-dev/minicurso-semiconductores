// Un "Google" de mentiras para probar sin internet: firma id_token RS256 con una llave
// propia y publica su JWKS. Se usa en las pruebas y en el servidor local.
const enc = new TextEncoder();
const b64 = b => Buffer.from(b).toString('base64url');

export async function googleFalso(kid = 'prueba') {
  const par = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true, ['sign', 'verify']);
  const pub = await crypto.subtle.exportKey('jwk', par.publicKey);
  const jwks = { keys: [{ kty: 'RSA', n: pub.n, e: pub.e, alg: 'RS256', use: 'sig', kid }] };

  async function firmar(claims, { kidUsado = kid } = {}) {
    const h = b64(enc.encode(JSON.stringify({ alg: 'RS256', kid: kidUsado, typ: 'JWT' })));
    const p = b64(enc.encode(JSON.stringify(claims)));
    const s = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', par.privateKey, enc.encode(h + '.' + p));
    return h + '.' + p + '.' + b64(new Uint8Array(s));
  }
  // Claims como los de Google para una cuenta de la UABC.
  function claims(aud, nonce, extra = {}) {
    const t = Math.floor(Date.now() / 1000);
    return Object.assign({
      iss: 'https://accounts.google.com', aud, azp: aud, sub: '1234567890',
      email: 'alumno.prueba@uabc.edu.mx', email_verified: true, hd: 'uabc.edu.mx',
      name: 'Alumno de Prueba', nonce, iat: t, exp: t + 3600,
    }, extra);
  }
  return { jwks, firmar, claims };
}
