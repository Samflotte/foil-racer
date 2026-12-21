// Allège un maillage sans changer sa forme : garde les mêmes points, enlève des triangles.
// Utilisation (appelé par fabriquer.py) : node simplifier.mjs <entrée.json> <sortie.json>
// Bibliothèque : meshoptimizer (licence MIT), trouvée par la variable MESHOPT (dossier du paquet npm).
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
const { MeshoptSimplifier: S } = await import(pathToFileURL(process.env.MESHOPT + '/meshopt_simplifier.js').href);
await S.ready;
const [, , entree, sortie] = process.argv;
const d = JSON.parse(readFileSync(entree, 'utf8'));
const pos = new Float32Array(d.pos), idx = new Uint32Array(d.tri), att = new Float32Array(d.att), n = pos.length / 3, na = att.length / n;
const echelle = S.getScale(pos, 3);
const out = d.niveaux.map(({ triangles, erreur }, k) => {
  const [r, e] = S.simplifyWithAttributes(idx, pos, 3, att, na, d.poids, d.fixe && k === 0 ? new Uint8Array(d.fixe) : null, triangles * 3, erreur / echelle, []);
  return { tri: Array.from(r), erreur: e * echelle };
});
writeFileSync(sortie, JSON.stringify(out));
