// Fausse base Upstash Redis pour essayer le classement sur le PC (v2-43), sans compte ni internet.
// Elle répond comme l'API REST d'Upstash (POST /pipeline), pour les seules commandes du classement.
// Utilisation : import { fausseBase } from './fausse-base.mjs' ; const b = await fausseBase() ; b.url, b.token, b.fermer().

import http from 'node:http';

export async function fausseBase(token = 'jeton-essai') {
  const chaines = new Map(), triees = new Map(), tables = new Map(), ensembles = new Map();
  let compteur = 0;
  const prendre = (m, k) => { if (!m.has(k)) m.set(k, new Map()); return m.get(k); };
  const ordre = z => [...z.entries()].sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1));
  const vivante = k => { const c = chaines.get(k); if (c && c.fin && c.fin < Date.now()) chaines.delete(k); return chaines.get(k); };

  function commande([nom, ...a]) {
    compteur++;
    switch (nom.toUpperCase()) {
      case 'SET': {
        const [k, v, ...opt] = a; const O = opt.map(o => o.toUpperCase());
        if (O.includes('NX') && vivante(k)) return null;
        const ex = O.indexOf('EX');
        chaines.set(k, { v, fin: ex >= 0 ? Date.now() + Number(opt[ex + 1]) * 1000 : 0 });
        return 'OK';
      }
      case 'GET': { const c = vivante(a[0]); return c ? c.v : null; }
      case 'INCR': { const c = vivante(a[0]); const v = (c ? Number(c.v) : 0) + 1; chaines.set(a[0], { v: String(v), fin: c ? c.fin : 0 }); return v; }
      case 'EXPIRE': { const c = vivante(a[0]); if (!c) return 0; c.fin = Date.now() + Number(a[1]) * 1000; return 1; }
      case 'DEL': { let n = 0; for (const k of a) for (const m of [chaines, triees, tables, ensembles]) if (m.delete(k)) n++; return n; }
      case 'SADD': { const s = prendre(ensembles, a[0]); let n = 0; for (const v of a.slice(1)) if (!s.has(v)) { s.set(v, 1); n++; } return n; }
      case 'SREM': { const s = prendre(ensembles, a[0]); let n = 0; for (const v of a.slice(1)) if (s.delete(v)) n++; return n; }
      case 'SISMEMBER': return prendre(ensembles, a[0]).has(a[1]) ? 1 : 0;
      case 'SMEMBERS': return [...prendre(ensembles, a[0]).keys()];
      case 'HSET': { const h = prendre(tables, a[0]); let n = 0; for (let i = 1; i < a.length; i += 2) { if (!h.has(a[i])) n++; h.set(a[i], a[i + 1]); } return n; }
      case 'HMGET': { const h = prendre(tables, a[0]); return a.slice(1).map(f => h.has(f) ? h.get(f) : null); }
      case 'HDEL': { const h = prendre(tables, a[0]); let n = 0; for (const f of a.slice(1)) if (h.delete(f)) n++; return n; }
      case 'ZADD': {
        const z = prendre(triees, a[0]); let i = 1; const opt = new Set();
        while (['LT', 'GT', 'CH', 'NX', 'XX'].includes(String(a[i]).toUpperCase())) opt.add(String(a[i++]).toUpperCase());
        let n = 0;
        for (; i < a.length; i += 2) {
          const s = Number(a[i]), m = a[i + 1], avant = z.get(m);
          if (avant === undefined) { z.set(m, s); n++; continue; }
          if (opt.has('LT') && !(s < avant)) continue;
          if (opt.has('GT') && !(s > avant)) continue;
          if (s !== avant) { z.set(m, s); if (opt.has('CH')) n++; }
        }
        return n;
      }
      case 'ZREM': { const z = prendre(triees, a[0]); let n = 0; for (const m of a.slice(1)) if (z.delete(m)) n++; return n; }
      case 'ZCARD': return prendre(triees, a[0]).size;
      case 'ZSCORE': { const v = prendre(triees, a[0]).get(a[1]); return v === undefined ? null : String(v); }
      case 'ZRANK': { const i = ordre(prendre(triees, a[0])).findIndex(e => e[0] === a[1]); return i < 0 ? null : i; }
      case 'ZRANGE': {
        const l = ordre(prendre(triees, a[0])); let fin = Number(a[2]); if (fin < 0) fin = l.length + fin;
        const morceau = l.slice(Number(a[1]), fin + 1);
        return String(a[3] || '').toUpperCase() === 'WITHSCORES' ? morceau.flatMap(([m, s]) => [m, String(s)]) : morceau.map(e => e[0]);
      }
      default: throw new Error(`ERR commande inconnue ${nom}`);
    }
  }

  const serveur = http.createServer((req, res) => {
    let corps = '';
    req.on('data', c => corps += c);
    req.on('end', () => {
      res.setHeader('Content-Type', 'application/json');
      if (req.headers.authorization !== `Bearer ${token}`) { res.statusCode = 401; return res.end('{"error":"Unauthorized"}'); }
      if (req.url !== '/pipeline') { res.statusCode = 404; return res.end('{}'); }
      const liste = JSON.parse(corps);
      res.end(JSON.stringify(liste.map(c => { try { return { result: commande(c) }; } catch (e) { return { error: e.message }; } })));
    });
  });
  await new Promise(r => serveur.listen(0, '127.0.0.1', r));
  return {
    url: `http://127.0.0.1:${serveur.address().port}`, token,
    commandes: () => compteur,
    triees, tables, ensembles,
    fermer: () => new Promise(r => serveur.close(r)),
  };
}
