import test from 'node:test';
import assert from 'node:assert/strict';
import { flatWaterSurface, sampleFoilImmersion } from './immersion.mjs';
import { vec3 } from './vector.mjs';

const base = {
  positionM: vec3(0, 0, 0),
  chordAxis: vec3(1, 0, 0),
  spanAxis: vec3(0, 0, 1),
  chordM: 1,
  spanM: 1,
  chordSamples: 3,
  spanSamples: 5,
  transitionDepthM: 0.05
};

test('une aile au-dessus de la surface est sèche', () => {
  const result = sampleFoilImmersion({ ...base, surfaceHeightAt: flatWaterSurface(-0.1) });
  assert.equal(result.wetFraction, 0);
});

test('une aile suffisamment immergée est entièrement mouillée', () => {
  const result = sampleFoilImmersion({ ...base, surfaceHeightAt: flatWaterSurface(0.2) });
  assert.equal(result.wetFraction, 1);
  assert.equal(result.wetSamples, result.sampleCount);
});

test('la fraction immergée varie progressivement au voisinage de la surface', () => {
  const shallow = sampleFoilImmersion({ ...base, surfaceHeightAt: flatWaterSurface(0.025) });
  const deep = sampleFoilImmersion({ ...base, surfaceHeightAt: flatWaterSurface(0.04) });
  assert.ok(shallow.wetFraction > 0 && shallow.wetFraction < 1);
  assert.ok(deep.wetFraction > shallow.wetFraction);
});

test('une surface inclinée produit une immersion partielle', () => {
  const result = sampleFoilImmersion({
    ...base,
    surfaceHeightAt: (x) => x * 0.3
  });
  assert.ok(result.wetFraction > 0 && result.wetFraction < 1);
});

test('rejette une hauteur de surface non finie', () => {
  assert.throws(() => sampleFoilImmersion({ ...base, surfaceHeightAt: () => NaN }), /finie/);
});
