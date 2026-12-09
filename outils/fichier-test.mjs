// Fabrique le fichier de test d'une version : le lac ouvert sans gagner la Coupe du club, et le banc d'essai de la carte
// graphique (touche B à l'accueil, outils/banc-gpu.js). Le jeu livré (index.html) ne change pas.
// Utilisation : node outils/fichier-test.mjs <numéro de version>   ->  versions/etape-<n>/index-test-lac-ouvert.html
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const dossier = join(racine, 'versions', `etape-${process.argv[2]}`);
let html = readFileSync(join(dossier, 'index.html'), 'utf8');
const avant = 'toutOuvert: false,';
if (html.split(avant).length !== 2) throw new Error('réglage toutOuvert introuvable');
html = html.replace(avant, 'toutOuvert: true,');
const banc = readFileSync(join(racine, 'outils', 'banc-gpu.js'), 'utf8');
if (/<\/script/i.test(banc)) throw new Error('banc-gpu.js contient « </script »');
const fin = '</body>';
if (html.split(fin).length !== 2) throw new Error('</body> doit apparaître une fois');
html = html.replace(fin, () => `<script>\n${banc}\n</script>\n${fin}`);
writeFileSync(join(dossier, 'index-test-lac-ouvert.html'), html);
console.log('OK : ' + join('versions', `etape-${process.argv[2]}`, 'index-test-lac-ouvert.html'));
