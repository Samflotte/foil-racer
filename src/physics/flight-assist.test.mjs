import test from 'node:test';
import assert from 'node:assert/strict';
import { createRigidBody } from './rigid-body.mjs';
import { evaluateFlightAssist } from './flight-assist.mjs';
import { vec3 } from './vector.mjs';

const body = orientation => createRigidBody({
  massKg: 81, inertiaKgM2: { x: 10, y: 12, z: 8 },
  orientation, angularVelocity: vec3()
});

test('assiette neutre : aucun couple correctif', () => {
  const result = evaluateFlightAssist({ body: body() });
  assert.deepEqual(result.torqueLocal, vec3());
});

test('assiette inclinée : couple de rappel opposé au tangage et au roulis', () => {
  const angle = 8 * Math.PI / 180;
  const qPitch = { x: Math.sin(angle/2), y: 0, z: 0, w: Math.cos(angle/2) };
  const qRoll = { x: 0, y: 0, z: Math.sin(angle/2), w: Math.cos(angle/2) };
  const pitch = evaluateFlightAssist({ body: body(qPitch), level: 'standard' });
  const roll = evaluateFlightAssist({ body: body(qRoll), level: 'standard' });
  assert.ok(pitch.pitchRad > 0);
  assert.ok(pitch.torqueLocal.x < 0);
  assert.ok(roll.rollRad > 0);
  assert.ok(roll.torqueLocal.z < 0);
});

test('expert moins intrusif que débutant, sans force verticale', () => {
  const angle = 8 * Math.PI / 180;
  const q = { x: Math.sin(angle/2), y: 0, z: 0, w: Math.cos(angle/2) };
  const b = body(q);
  const beginner = evaluateFlightAssist({ body: b, level: 'beginner' });
  const expert = evaluateFlightAssist({ body: b, level: 'expert' });
  assert.ok(Math.abs(expert.torqueLocal.x) < Math.abs(beginner.torqueLocal.x));
  assert.equal(beginner.torque.y, 0);
});
