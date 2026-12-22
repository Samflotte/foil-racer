// Fabrique la page d'essai de la vague en tube : le jeu entier (src/jeu.html, non modifié) + essais/tube/vague-tube.js.
// Utilisation : node essais/tube/assembler.mjs [version du jeu, par défaut v2-52]   ->  essais/tube/sortie/essai-tube.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const ici = dirname(fileURLToPath(import.meta.url)), racine = join(ici, '..', '..');
const html = readFileSync(join(racine, 'versions', `etape-${process.argv[2] ?? 'v2-52'}`, 'index.html'), 'utf8');
const essai = readFileSync(join(ici, 'vague-tube.js'), 'utf8');
if (/<\/script/i.test(essai)) throw new Error('vague-tube.js contient « </script »');
const fin = '</body>';
if (html.split(fin).length !== 2) throw new Error('</body> doit apparaître une fois');
mkdirSync(join(ici, 'sortie'), { recursive: true });
writeFileSync(join(ici, 'sortie', 'essai-tube.html'), html.replace(fin, () => `<script>\n${essai}\n</script>\n${fin}`));
console.log('OK : essais/tube/sortie/essai-tube.html');
