-- Base D1 del minicurso: npx wrangler d1 execute minicurso-semis --remote --file schema.sql
CREATE TABLE IF NOT EXISTS usuarios (
  email TEXT PRIMARY KEY,          -- siempre @uabc.edu.mx, en minúsculas
  nombre TEXT,
  creado INTEGER NOT NULL,         -- segundos Unix
  visto INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sesiones (
  hash TEXT PRIMARY KEY,           -- SHA-256 del token; el token sólo lo tiene el aparato
  email TEXT NOT NULL REFERENCES usuarios(email),
  creada INTEGER NOT NULL,
  expira INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS sesiones_expira ON sesiones(expira);
CREATE TABLE IF NOT EXISTS progreso (
  email TEXT PRIMARY KEY REFERENCES usuarios(email),
  datos TEXT NOT NULL,             -- el mismo JSON que el portal guarda en localStorage (semis.v1)
  actualizado INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS pendientes (
  estado TEXT PRIMARY KEY,         -- `state` del viaje a Google (vale 10 min)
  nonce TEXT NOT NULL,
  volver TEXT NOT NULL,
  expira INTEGER NOT NULL
);
