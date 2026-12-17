import test from 'node:test';
import assert from 'node:assert/strict';
import { createWaveField } from './water-surface.mjs';
import { vec3 } from './vector.mjs';

test('surface sans vagues : niveau moyen et courant constant', () => {
  const field = createWaveField({ meanLevelM: 1.2, currentVelocity: vec3(0.4, 0, -0.2) });
  const sample = field.sample(10, 0, 4, 3);
  assert.equal(sample.heightM, 1.2);
  assert.deepEqual(sample.velocity, vec3(0.4, 0, -0.2));
  assert.ok(Math.abs(sample.normal.x) < 1e-12);
  assert.equal(sample.normal.y, 1);
  assert.ok(Math.abs(sample.normal.z) < 1e-12);
});

test('une vague produit une hauteur périodique et une pente cohérente', () => {
  const field = createWaveField({
    waves: [{ amplitudeM: 0.5, wavelengthM: 8, directionX: 1, directionZ: 0 }]
  });
  const crest = field.sample(2, 0, 0, 0);
  const zero = field.sample(0, 0, 0, 0);
  assert.ok(Math.abs(crest.heightM - 0.5) < 1e-10);
  assert.ok(Math.abs(zero.heightM) < 1e-10);
  assert.ok(crest.normal.y > 0.99);
  assert.ok(zero.normal.x < 0);
});

test('les vitesses orbitales diminuent avec la profondeur', () => {
  const field = createWaveField({
    waves: [{ amplitudeM: 0.3, wavelengthM: 6, directionX: 1, directionZ: 0 }]
  });
  const nearSurface = field.velocityAt(0, -0.1, 0, 0);
  const deep = field.velocityAt(0, -5, 0, 0);
  assert.ok(Math.hypot(nearSurface.x, nearSurface.y, nearSurface.z) >
    Math.hypot(deep.x, deep.y, deep.z));
});

test('plusieurs trains de vagues se superposent', () => {
  const field = createWaveField({
    waves: [
      { amplitudeM: 0.2, wavelengthM: 5, directionX: 1, directionZ: 0 },
      { amplitudeM: 0.1, wavelengthM: 4, directionX: 0, directionZ: 1 }
    ]
  });
  assert.equal(field.waveCount, 2);
  assert.ok(Number.isFinite(field.heightAt(1, 2, 0.5)));
});

test('rejette une longueur d’onde invalide', () => {
  assert.throws(() => createWaveField({ waves: [{ amplitudeM: 0.2, wavelengthM: 0 }] }), /Longueur d’onde/);
});
