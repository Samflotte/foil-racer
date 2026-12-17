// Assemble le jeu en un seul fichier index.html, jouable d'un double-clic et hors ligne.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';
import { buildPhysicsBundle } from './pack-physics.mjs';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const etape = process.argv[2] ?? '0';
const jeu = readFileSync(join(racine, 'src', 'jeu.html'), 'utf8');
const three = readFileSync(join(racine, 'vendor', 'three.min.js'), 'utf8');

const REPERE = '<!-- INSERER_THREE_JS -->';
if (jeu.split(REPERE).length !== 2) throw new Error('Repère Three.js absent ou dupliqué');
if (/<\/script/i.test(three)) throw new Error('three.min.js contient une fermeture de script');
let sortie = jeu.replace(REPERE, () => '<script>\n' + three + '\n</script>');

const REPERE_PHYSICS = '<!-- INSERER_PHYSICS_V3 -->';
if (sortie.split(REPERE_PHYSICS).length !== 2) throw new Error('Repère du bundle V3 absent ou dupliqué');
const physics = buildPhysicsBundle(racine);
if (/<\/script/i.test(physics)) throw new Error('Le bundle physique contient une fermeture de script');
sortie = sortie.replace(REPERE_PHYSICS, () => '<script>\n' + physics + '\n</script>');

const REPERE_IMAGE = '%%IMAGE_ACCUEIL%%';
if (sortie.includes(REPERE_IMAGE)) {
  const image = readFileSync(join(racine, 'src', 'accueil-fond.jpg')).toString('base64');
  sortie = sortie.replace(REPERE_IMAGE, () => 'data:image/jpeg;base64,' + image);
}

const interdits = [/<script[^>]+src=/i, /<link[^>]+href=/i, /url\(\s*['"]?https?:/i, /@import/i];
for (const motif of interdits) {
  if (motif.test(sortie)) throw new Error('Ressource externe trouvée (' + motif + ') : le jeu doit fonctionner hors ligne');
}
// Vérifie la syntaxe de chaque script embarqué avant d'écrire le fichier final.
const scripts = [...sortie.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)];
if (!scripts.length) throw new Error('Aucun script JavaScript trouvé dans le HTML assemblé');
scripts.forEach((match, index) => new Script(match[1], { filename: 'index.html:inline-script-' + index }));

const dossier = join(racine, 'versions', 'etape-' + etape);
mkdirSync(dossier, { recursive: true });
writeFileSync(join(dossier, 'index.html'), sortie);
console.log('OK : versions/etape-' + etape + '/index.html (' + Math.round(sortie.length / 1024) + ' Ko)');
