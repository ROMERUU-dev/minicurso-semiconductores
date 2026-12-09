# Minicurso de Física de Semiconductores

Minicurso para preparar el ordinario de Física de Semiconductores (UABC), con el temario del
Streetman y Banerjee, *Solid State Electronic Devices*, 7ª ed. Material de estudio no oficial.

**Abrir el minicurso:** https://romeruu-dev.github.io/minicurso-semiconductores/

## Qué tiene

- **12 secciones** (cristales → cuántica → bandas → portadores → exceso → fabricación → unión p-n).
  Cada una trae una lectura con lo importante subrayado y recuadros de *trampas de examen*,
  actividades (tarjetas, ejemplos paso a paso, cálculos, relacionar, ordenar, dibujar) y un test.
  Con **80 %** en el test se desbloquea la siguiente sección.
- **Videos por capítulo** arriba de la lectura de cada sección: la teoría y los ejemplos del libro
  resueltos paso a paso, con un índice de temas que salta al minuto (por ahora el capítulo 1, en las
  secciones 1 y 2). Necesitan internet; lo demás funciona sin conexión.
- **Dos ordinarios** al final: uno de **falso o verdadero** (50 afirmaciones al azar de un banco de 101)
  y uno **escrito** (abiertas autocalificadas, opción múltiple, V/F y cálculos).
- **Cuenta con el correo UABC**: cada quien entra con su correo @uabc.edu.mx (cuenta de Google de la
  universidad) y su avance (tests, lecturas y ordinarios) se guarda en su cuenta, así que sigue en
  cualquier aparato. Sin entrar, el avance se queda en el navegador como siempre.
- **Pizarra para Apple Pencil** en todas las páginas: presión, rechazo de palma (el lápiz dibuja y el
  dedo mueve la hoja), resaltador, borrador, deshacer, varias hojas por sección y calculadora científica
  con las constantes del curso (q, k, kT, ni, ε0…). Las pizarras se guardan en el aparato.
- Funciona sin internet después de la primera visita y se puede instalar con
  **Compartir → Agregar a pantalla de inicio**.

## Estructura

```
docs/                 sitio publicado con GitHub Pages (rama main, carpeta /docs)
  index.html          portada con el avance y la cuenta
  seccion.html?s=s01  lectura · actividades · test de cada sección
  final.html?f=vf     ordinario de falso o verdadero (f=normal para el escrito)
  data/sNN.js         contenido de cada sección (ver data/ESQUEMA.md)
  data/videos.js      videos de cada sección y sus temas por minuto
  videos/             los videos (H.264, menos de 100 MB cada uno) y sus pósters
  data/final_*.js     bancos de los ordinarios
  assets/             motor (core, cuenta, quiz, actividades, pizarra, páginas) y estilos
api/                  Worker de Cloudflare con base D1: entrar con correo UABC y guardar el avance
  src/index.js        rutas /entrar, /google, /yo, /progreso, /salir
  schema.sql          tablas usuarios, sesiones, progreso y pendientes
  prueba/             pruebas y un servidor local con un Google de mentiras
tools/validar.js      revisa estructura y respuestas de todos los bancos: `node tools/validar.js`
```

## Cómo funciona la cuenta

1. «Entrar con correo UABC» lleva a la API (`/entrar`), que manda a Google pidiendo sólo cuentas del
   dominio uabc.edu.mx.
2. Google regresa a la API (`/google`) con un `id_token`. La API revisa la firma con las llaves públicas
   de Google, que el token sea para este minicurso, que no esté vencido, el `nonce` y que la cuenta sea
   del dominio `uabc.edu.mx` con el correo verificado. Si todo está bien crea una sesión de 180 días y
   regresa al minicurso con la sesión en el fragmento de la dirección (`#sesion=…`), que la página
   guarda y borra de la barra.
3. El avance vive primero en el navegador (`semis.v1` en localStorage). En cada cambio y al abrir cada
   página se manda a `PUT /progreso`; la API lo junta con lo que ya tenía (mejor calificación y máximo de
   intentos por sección, aprobada si lo estuvo en algún aparato, lecturas y ordinarios sin repetir) y
   regresa la mezcla. «Reiniciar progreso» manda una marca de reinicio para que otro aparato no reviva lo
   borrado.
4. La base guarda sólo el correo, el nombre, el avance y el hash de cada sesión (el token lo tiene sólo
   el aparato).

## Probar en la computadora

```
node tools/validar.js
node api/prueba/pruebas.mjs
node api/prueba/servidor.mjs
```

La segunda corre las pruebas de la API (entrar, rechazos, mezcla del avance). La tercera levanta el
minicurso en http://localhost:8793 y la API en http://localhost:8794 con un Google de mentiras en el
que se escribe cualquier correo, para probar todo sin internet.

## Publicar la API

```
cd api
npx wrangler d1 create minicurso-semis        # copiar el database_id a wrangler.toml
npx wrangler d1 execute minicurso-semis --remote --file schema.sql
npx wrangler deploy
```

Queda en https://semis-api.cimasim.online. Mientras `GOOGLE_CLIENT_ID` esté vacío en `wrangler.toml`,
la portada no muestra el botón de entrar.

## ID de cliente de Google (una sola vez)

1. En https://console.cloud.google.com crea un proyecto (por ejemplo «Minicurso Semis»).
2. **APIs y servicios → Pantalla de consentimiento de OAuth**: tipo *Externo*, nombre de la app,
   correo de soporte y correo del desarrollador. No hace falta agregar permisos (sólo se usan
   `openid`, `email` y `profile`). Al terminar, **Publicar la app** para que pueda entrar cualquier
   cuenta y no sólo las de prueba; con esos permisos básicos Google no pide verificación.
3. **Credenciales → Crear credenciales → ID de cliente de OAuth**, tipo *Aplicación web*, y en
   **URI de redireccionamiento autorizados** agrega `https://semis-api.cimasim.online/google`.
4. Copia el ID de cliente (termina en `.apps.googleusercontent.com`) a `GOOGLE_CLIENT_ID` en
   `api/wrangler.toml` y vuelve a correr `npx wrangler deploy`. El ID no es secreto.

Si al entrar con una cuenta UABC Google dice que la app está bloqueada, es una política de la
universidad para apps externas y sólo la puede cambiar su administrador.
