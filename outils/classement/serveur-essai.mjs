// Petit site d'essai du classement (v2-43) : la fausse base + les boîtes aux lettres du dossier api/, comme sur Vercel.
// Utilisation seule : node outils/classement/serveur-essai.mjs [port]  → http://127.0.0.1:<port>/api/scores
// Ou depuis un autre script : const s = await serveurEssai() ; s.adresse ; s.base ; s.fermer().

import http from 'node:http';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { fausseBase } from './fausse-base.mjs';

const require = createRequire(import.meta.url);

export async function serveurEssai(port = 0, { sansBase = false, codeAdmin = '' } = {}) {
  const base = await fausseBase();
  if (sansBase) { delete process.env.KV_REST_API_URL; delete process.env.KV_REST_API_TOKEN; }
  else { process.env.KV_REST_API_URL = base.url; process.env.KV_REST_API_TOKEN = base.token; }
  if (codeAdmin) process.env.ADMIN_CODE = codeAdmin; else delete process.env.ADMIN_CODE;
  const routes = { '/api/scores': require('../../api/scores.js') };
  try { routes['/api/admin'] = require('../../api/admin.js'); } catch (e) { /* v2-43c */ }
  const serveur = http.createServer((req, res) => {
    const chemin = new URL(req.url, 'http://x').pathname;
    if (chemin === '/admin' || chemin === '/admin.html') {   // la page de Sam (v2-43c), comme sur Vercel (cleanUrls)
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end(readFileSync(fileURLToPath(new URL('../../admin.html', import.meta.url))));
    }
    const h = routes[chemin];
    if (!h) { res.statusCode = 404; return res.end('introuvable'); }
    Promise.resolve(h(req, res)).catch(e => { res.statusCode = 500; res.end(String(e)); });
  });
  await new Promise(r => serveur.listen(port, '127.0.0.1', r));
  return {
    adresse: `http://127.0.0.1:${serveur.address().port}`, base,
    fermer: async () => { await new Promise(r => serveur.close(r)); await base.fermer(); },
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const s = await serveurEssai(Number(process.argv[2] || 8787));
  console.log(`Classement d'essai : ${s.adresse}/api/scores (Ctrl+C pour arrêter)`);
}
