import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../jeu.html', import.meta.url), 'utf8');

function sectionBetween(start, end) {
  const a = source.indexOf(start);
  const b = source.indexOf(end, a + start.length);
  assert.notEqual(a, -1, `marqueur absent : ${start}`);
  assert.notEqual(b, -1, `marqueur absent : ${end}`);
  return source.slice(a, b);
}

const waveFoam = sectionBetween('// 1l : mousse des vagues à mousse', '// 1k : écume du sillage');
const wakeFoam = sectionBetween('// 1k : écume du sillage', '// v2-06 : vagues prenables');

test('la mousse des vagues conserve deux échelles de base normalisées', () => {
  assert.match(waveFoam, /\* 0\.6471/);
  assert.match(waveFoam, /\* 0\.3529/);
  assert.ok(Math.abs(0.6471 + 0.3529 - 1) < 1e-9);
});

test('le bruit haute fréquence des vagues est limité et fondu avec la distance', () => {
  assert.match(waveFoam, /if \(dist < 150\.0\)/);
  assert.match(waveFoam, /smoothstep\(70\.0, 150\.0, dist\)/);
  assert.match(waveFoam, /vParam \* 1\.42/);
  assert.match(waveFoam, /fm = mix\(fm, fm \* 0\.85 \+ fine \* 0\.15, fineFade\)/);
});

test('le bruit haute fréquence du sillage suit la même transition', () => {
  assert.match(wakeFoam, /\* 0\.6118/);
  assert.match(wakeFoam, /\* 0\.3882/);
  assert.ok(Math.abs(0.6118 + 0.3882 - 1) < 1e-9);
  assert.match(wakeFoam, /if \(dist < 150\.0\)/);
  assert.match(wakeFoam, /smoothstep\(70\.0, 150\.0, dist\)/);
  assert.match(wakeFoam, /vParam \* 1\.65/);
});
