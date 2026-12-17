// Assemble le jeu en un seul fichier index.html, jouable d'un double-clic et hors ligne.
// Utilisation : node outils/assembler.mjs <numéro d'étape>
// Exemple     : node outils/assembler.mjs 0  ->  versions/etape-0/index.html
// Aucune dépendance : seulement Node.js.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPhysicsBundle } from './pack-physics.mjs';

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

let sortie = jeu.replace(REPERE, () => `<script>\n${three}\n</script>`);

// Le noyau V3 est empaqueté en script classique : aucun import réseau, y compris en file://.
const REPERE_PHYSICS = '<!-- INSERER_PHYSICS_V3 -->';
if (sortie.split(REPERE_PHYSICS).length !== 2) {
  throw new Error(`Le repère ${REPERE_PHYSICS} doit apparaître une seule fois dans src/jeu.html`);
}
const physics = buildPhysicsBundle(racine);
if (/<\\/script/i.test(physics)) throw new Error('Le bundle physique contient une fermeture de script');
sortie = sortie.replace(REPERE_PHYSICS, () => `<script>\\n${physics}\\n</script>`);


// v2-38 : l'image de l'accueil peint (src/accueil-fond.jpg) est rangée dans le fichier, pour marcher sans internet.
const REPERE_IMAGE = '%%IMAGE_ACCUEIL%%';
if (sortie.includes(REPERE_IMAGE)) {
  const image = readFileSync(join(racine, 'src', 'accueil-fond.jpg')).toString('base64');
  sortie = sortie.replace(REPERE_IMAGE, () => `data:image/jpeg;base64,${image}`);
}

// Contrôle « hors ligne » : aucune ressource externe chargée par la page.
const interdits = [/<script[^>]+src=/i, /<link[^>]+href=/i, /url\(\s*['"]?https?:/i, /@import/i];
for (const motif of interdits) {
  if (motif.test(sortie)) throw new Error(`Ressource externe trouvée (${motif}) : le jeu doit marcher sans internet`);
}

const dossier = join(racine, 'versions', `etape-${etape}`);
mkdirSync(dossier, { recursive: true });
writeFileSync(join(dossier, 'index.html'), sortie);
console.log(`OK : versions/etape-${etape}/index.html (${Math.round(sortie.length / 1024)} Ko)`);
