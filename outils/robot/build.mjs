// node build.mjs <src.html> <out.html>
import { readFileSync, writeFileSync } from 'node:fs';
const [src, out] = process.argv.slice(2);
const three = readFileSync('/mnt/project-files/foil-racer/vendor/three.min.js', 'utf8');
const jeu = readFileSync(src, 'utf8');
writeFileSync(out, jeu.replace('<!-- INSERER_THREE_JS -->', () => `<script>\n${three}\n</script>`));
console.log('ok', out);
