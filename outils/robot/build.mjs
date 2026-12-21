// node build.mjs <src.html> <out.html>
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
const [src, out] = process.argv.slice(2);
const three = readFileSync('/mnt/project-files/foil-racer/vendor/three.min.js', 'utf8');
const jeu = readFileSync(src, 'utf8');
// v2-47 : coureurs sculptés (src/coureurs.json, à côté de la source)
const coureurs = readFileSync(join(dirname(src), 'coureurs.json'), 'utf8');
writeFileSync(out, jeu.replace('/*%%COUREURS%%*/ null', () => coureurs).replace('<!-- INSERER_THREE_JS -->', () => `<script>\n${three}\n</script>`));
console.log('ok', out);
