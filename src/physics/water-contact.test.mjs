import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateWaterContacts } from './water-contact.mjs';
import { createRigidBody } from './rigid-body.mjs';
import { createWaveField } from './water-surface.mjs';
import { vec3 } from './vector.mjs';

const body = (y = -0.2) => createRigidBody({
  massKg: 81,
  inertiaKgM2: { x: 10, y: 12, z: 8 },
  position: vec3(0, y, 0),
  velocity: vec3(0, 0, 2)
});

test('un volume immergé produit une poussée d’Archimède', () => {
  const result = evaluateWaterContacts({
    body: body(),
    samples: [{ positionM: vec3(), displacedVolumeM3: 0.01 }]
  });
  assert.ok(result.force.y > 0);
  assert.ok(result.samples[0].immersion > 0.99);
});

test('un volume hors de l’eau ne produit pas de flottabilité', () => {
  const result = evaluateWaterContacts({
    body: body(1),
    samples: [{ positionM: vec3(), displacedVolumeM3: 0.01 }]
  });
  assert.equal(result.force.y, 0);
  assert.equal(result.samples[0].immersion, 0);
});

test('l’immersion partielle réduit progressivement la flottabilité', () => {
  const shallow = evaluateWaterContacts({
    body: body(-0.02),
    samples: [{ positionM: vec3(), displacedVolumeM3: 0.01 }]
  });
  const deep = evaluateWaterContacts({
    body: body(-0.08),
    samples: [{ positionM: vec3(), displacedVolumeM3: 0.01 }]
  });
  assert.ok(shallow.force.y > 0 && shallow.force.y < deep.force.y);
});

test('la traînée freine le mouvement relatif à l’eau', () => {
  const result = evaluateWaterContacts({
    body: body(),
    waterVelocity: vec3(),
    samples: [{ positionM: vec3(), displacedVolumeM3: 0.01, projectedAreaM2: 0.2, dragCoefficient: 1 }]
  });
  assert.ok(result.samples[0].drag.z < 0);
});

test('le champ de vagues module la hauteur et la vitesse du contact', () => {
  const field = createWaveField({
    waves: [{ amplitudeM: 0.2, wavelengthM: 8, directionX: 1, directionZ: 0 }]
  });
  const result = evaluateWaterContacts({
    body: body(-0.1), waterField: field,
    samples: [{ positionM: vec3(), displacedVolumeM3: 0.01 }]
  });
  assert.ok(Number.isFinite(result.force.y));
  assert.deepEqual(result.samples[0].waterVelocity, field.velocityAt(0, -0.1, 0, 0));
});
