// Assemble le jeu en un seul fichier index.html, jouable d'un double-clic et hors ligne.
// Utilisation : node outils/assembler.mjs <numéro d'étape>
// Exemple     : node outils/assembler.mjs 0  ->  versions/etape-0/index.html
// Aucune dépendance : seulement Node.js.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const etape = process.argv[2] ?? '0';

const jeu = readFileSync(join(racine, 'src', 'jeu.html'), 'utf8');
const three = readFileSync(join(racine, 'vendor', 'three.min.js'), 'utf8');

const REPERE = '<!-- INSERER_THREE_JS -->';
if (jeu.split(REPERE).length !== 2) {
  throw new Error(`Le repère ${REPERE} doit apparaître une seule fois dans src/jeu.html`);
}
if (/<\/script/i.test(three)) {
  throw new Error('three.min.js contient « </script » : il casserait la page');
}

const sortie = jeu.replace(REPERE, () => `<script>\n${three}\n</script>`);

// Contrôle « hors ligne » : aucune ressource externe chargée par la page.
const interdits = [/<script[^>]+src=/i, /<link[^>]+href=/i, /url\(\s*['"]?https?:/i, /@import/i];
for (const motif of interdits) {
  if (motif.test(sortie)) throw new Error(`Ressource externe trouvée (${motif}) : le jeu doit marcher sans internet`);
}

const dossier = join(racine, 'versions', `etape-${etape}`);
mkdirSync(dossier, { recursive: true });
writeFileSync(join(dossier, 'index.html'), sortie);
console.log(`OK : versions/etape-${etape}/index.html (${Math.round(sortie.length / 1024)} Ko)`);
