// Imitación mínima de la API de D1 sobre node:sqlite, para probar el receptor sin
// Cloudflare. Sólo cubre lo que usa src/index.js: prepare().bind().first/all/run y batch.
import { DatabaseSync } from 'node:sqlite';

function valor(v) {
  // D1 rechaza undefined; aquí también, para que la prueba lo delate.
  if (v === undefined) throw new TypeError('D1_TYPE_ERROR: undefined no se puede guardar');
  if (typeof v === 'boolean') throw new TypeError('D1: usa 1/0 en vez de booleanos');
  return v;
}

class Sentencia {
  constructor(db, sql, args = []) { this.db = db; this.sql = sql; this.args = args; }
  bind(...args) { return new Sentencia(this.db, this.sql, args.map(valor)); }
  _p() { return this.db.prepare(this.sql); }
  async first(col) {
    const r = this._p().get(...this.args);
    if (!r) return null;
    const o = { ...r };
    return col ? o[col] : o;
  }
  async all() { return { results: this._p().all(...this.args).map(r => ({ ...r })), success: true, meta: {} }; }
  async run() {
    const r = this._p().run(...this.args);
    return { success: true, meta: { changes: Number(r.changes), last_row_id: Number(r.lastInsertRowid) } };
  }
}

export function d1Local(ruta = ':memory:') {
  const db = new DatabaseSync(ruta);
  return {
    crudo: db,
    prepare: sql => new Sentencia(db, sql),
    async batch(sentencias) {
      db.exec('BEGIN');
      try {
        const out = [];
        for (const s of sentencias) out.push(await s.run());
        db.exec('COMMIT');
        return out;
      } catch (e) {
        db.exec('ROLLBACK');
        throw e;
      }
    },
  };
}
