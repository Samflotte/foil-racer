import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PHYSICS_DIR = join(ROOT, 'src', 'physics');

function parseImports(source) {
  return [...source.matchAll(/^import\s+\{([^}]+)\}\s+from\s+['"]([^'"]+)['"];?\s*$/gm)]
    .map(match => ({
      statement: match[0],
      path: match[2],
      names: match[1].split(',').map(item => item.trim()).filter(Boolean).map(item => {
        const [original, alias] = item.split(/\s+as\s+/);
        return { original: original.trim(), local: (alias ?? original).trim() };
      })
    }));
}

function parseExports(source, path) {
  const names = [...source.matchAll(/^export\s+(?:async\s+)?(?:function|const|let|class)\s+([A-Za-z0-9_$]+)/gm)]
    .map(match => match[1]);
  if (/^export\s+(?!\*|default)(?!async\s+function)(?!function)(?!const)(?!let)(?!class)/m.test(source)) {
    throw new Error(`Export non pris en charge dans ${path}`);
  }
  return names;
}

/** Construit un bundle classique sans import réseau, compatible avec le HTML file:// autonome. */
export function buildPhysicsBundle(root = ROOT) {
  const dir = join(root, 'src', 'physics');
  const ordered = [];
  const visited = new Set();
  const visiting = new Set();

  function visit(name) {
    if (visited.has(name)) return;
    if (visiting.has(name)) throw new Error(`Cycle d'import physique : ${name}`);
    visiting.add(name);
    const path = join(dir, name);
    const source = readFileSync(path, 'utf8');
    for (const dep of parseImports(source)) {
      if (!dep.path.startsWith('./') || !dep.path.endsWith('.mjs')) {
        throw new Error(`Import externe interdit dans ${name}: ${dep.path}`);
      }
      visit(dep.path.slice(2));
    }
    visiting.delete(name);
    visited.add(name);
    ordered.push({ name, source });
  }

  const index = readFileSync(join(dir, 'index.mjs'), 'utf8');
  const entries = [...index.matchAll(/^export\s+\*\s+from\s+['"]\.\/([^'"]+)['"];?\s*$/gm)].map(m => m[1]);
  if (!entries.length) throw new Error('Aucun module physique exporté depuis index.mjs');
  for (const entry of entries) visit(entry);

  const chunks = ['globalThis.FoilPhysics = Object.create(null);'];
  for (const module of ordered) {
    const imports = parseImports(module.source);
    const exports = parseExports(module.source, module.name);
    let body = module.source;
    for (const item of imports) body = body.replace(item.statement, '');
    body = body.replace(/^export\s+(?=(?:async\s+)?(?:function|const|let|class)\s)/gm, '');
    const importedNames = imports.flatMap(item => item.names);
    const bindings = importedNames.length
      ? `const { ${importedNames.map(x => x.original === x.local ? x.original : `${x.original}: ${x.local}`).join(', ')} } = ns;\n`
      : '';
    chunks.push(`(function(ns) {\n${bindings}${body}\nObject.assign(ns, { ${exports.join(', ')} });\n})(globalThis.FoilPhysics);`);
  }
  // Le matériau optique est empaqueté dans le même HTML autonome : aucun import réseau.
  const renderPath = join(root, 'src', 'rendering', 'water-optics.mjs');
  const renderSource = readFileSync(renderPath, 'utf8');
  const renderExports = parseExports(renderSource, 'rendering/water-optics.mjs');
  const renderBody = renderSource.replace(/^export\\s+(?=(?:async\\s+)?(?:function|const|let|class)\\s)/gm, '');
  chunks.push(`(function(ns) {
${renderBody}
Object.assign(ns, { ${renderExports.join(', ')} });
})(globalThis.FoilRendering = Object.create(null));`);
  return chunks.join('\\n');
}
