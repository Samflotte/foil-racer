// Assemble le jeu en un seul fichier index.html, jouable d'un double-clic et hors ligne.
// Utilisation : node outils/assembler.mjs <numéro d'étape>
// Exemple     : node outils/assembler.mjs 0  ->  versions/etape-0/index.html
// Aucune dépendance : seulement Node.js.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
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

let sortie = jeu.replace(REPERE, () => `<script>\n${three}\n</script>`);

// v2-38 : l'image de l'accueil peint (src/accueil-fond.jpg) est rangée dans le fichier, pour marcher sans internet.
const REPERE_IMAGE = '%%IMAGE_ACCUEIL%%';
if (sortie.includes(REPERE_IMAGE)) {
  const image = readFileSync(join(racine, 'src', 'accueil-fond.jpg')).toString('base64');
  sortie = sortie.replace(REPERE_IMAGE, () => `data:image/jpeg;base64,${image}`);
}

// v2-47 : les coureurs sculptés (src/coureurs.json, fabriqué par outils/personnages) sont rangés dans le fichier.
const REPERE_COUREURS = '/*%%COUREURS%%*/ null';
if (sortie.split(REPERE_COUREURS).length !== 2) throw new Error('Le repère des coureurs doit apparaître une seule fois');
const coureurs = readFileSync(join(racine, 'src', 'coureurs.json'), 'utf8');
if (/<\/script/i.test(coureurs)) throw new Error('coureurs.json contient « </script »');
sortie = sortie.replace(REPERE_COUREURS, () => coureurs);

// v2-55a : le mode surf (src/surf.js) est rangé dans le script du jeu.
const REPERE_SURF = '/*%%SURF%%*/';
if (sortie.split(REPERE_SURF).length !== 2) throw new Error('Le repère du mode surf doit apparaître une seule fois');
const surf = readFileSync(join(racine, 'src', 'surf.js'), 'utf8');
if (/<\/script/i.test(surf)) throw new Error('surf.js contient « </script »');
sortie = sortie.replace(REPERE_SURF, () => surf);

// v2-57 : le commentateur (src/commentateur.js) et ses voix. Les voix viennent de src/voix.json, ou du fichier donné par la
// variable VOIX (essai privé) ; sans voix, le jeu est le même qu'avant. src/voix.json n'est ajouté au dépôt PUBLIC qu'avec l'accord de Sam.
const REPERE_COM = '/*%%COMMENTATEUR%%*/', REPERE_VOIX = '/*%%VOIX%%*/ null';
if (sortie.split(REPERE_COM).length !== 2) throw new Error('Le repère du commentateur doit apparaître une seule fois');
const com = readFileSync(join(racine, 'src', 'commentateur.js'), 'utf8');
if (/<\/script/i.test(com)) throw new Error('commentateur.js contient « </script »');
sortie = sortie.replace(REPERE_COM, () => com);
if (sortie.split(REPERE_VOIX).length !== 2) throw new Error('Le repère des voix doit apparaître une seule fois');
const fichierVoix = process.env.VOIX || join(racine, 'src', 'voix.json');
if (existsSync(fichierVoix)) {
  const voix = JSON.stringify(JSON.parse(readFileSync(fichierVoix, 'utf8')));
  if (/<\/script/i.test(voix)) throw new Error('voix : contient « </script »');
  sortie = sortie.replace(REPERE_VOIX, () => voix);
  console.log(`Voix du commentateur : ${fichierVoix} (${Math.round(voix.length / 1024)} Ko)`);
} else if (process.env.VOIX) throw new Error(`Fichier de voix introuvable : ${fichierVoix}`);

// Contrôle « hors ligne » : aucune ressource externe chargée par la page.
const interdits = [/<script[^>]+src=/i, /<link[^>]+href=/i, /url\(\s*['"]?https?:/i, /@import/i];
for (const motif of interdits) {
  if (motif.test(sortie)) throw new Error(`Ressource externe trouvée (${motif}) : le jeu doit marcher sans internet`);
}

const dossier = join(racine, 'versions', `etape-${etape}`);
mkdirSync(dossier, { recursive: true });
writeFileSync(join(dossier, 'index.html'), sortie);
console.log(`OK : versions/etape-${etape}/index.html (${Math.round(sortie.length / 1024)} Ko)`);
