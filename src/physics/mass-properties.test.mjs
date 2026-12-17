import test from 'node:test';
import assert from 'node:assert/strict';
import { combineMassProperties, REFERENCE_MASS_COMPONENTS } from './mass-properties.mjs';
import { vec3 } from './vector.mjs';

test('masses de référence : rider, planche et foil totalisent 81 kg', () => {
  assert.equal(REFERENCE_MASS_COMPONENTS.riderKg + REFERENCE_MASS_COMPONENTS.boardKg + REFERENCE_MASS_COMPONENTS.foilKg, 81);
});

test('centre de masse combiné pondéré par les masses', () => {
  const result = combineMassProperties([
    { massKg: 75, positionM: vec3(0, 1, 0) },
    { massKg: 3, positionM: vec3(0, 0, 0) },
    { massKg: 3, positionM: vec3(0, -0.5, 0) }
  ]);
  assert.equal(result.massKg, 81);
  assert.ok(Math.abs(result.centerOfMassM.y - (75 - 1.5) / 81) < 1e-12);
});

test('théorème des axes parallèles augmente l’inertie hors du centre de masse', () => {
  const result = combineMassProperties([
    { massKg: 2, positionM: vec3(-1, 0, 0) },
    { massKg: 2, positionM: vec3(1, 0, 0) }
  ]);
  assert.equal(result.centerOfMassM.x, 0);
  assert.equal(result.inertiaKgM2.y, 4);
  assert.equal(result.inertiaKgM2.z, 4);
});

test('masses nulles et inerties négatives rejetées', () => {
  assert.throws(() => combineMassProperties([{ massKg: 0, positionM: vec3() }]), RangeError);
  assert.throws(() => combineMassProperties([{ massKg: 1, positionM: vec3(), inertiaKgM2: { x: -1, y: 0, z: 0 } }]), RangeError);
});
