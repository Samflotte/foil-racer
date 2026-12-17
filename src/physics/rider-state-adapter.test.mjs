import test from 'node:test';
import assert from 'node:assert/strict';
import { gameRiderToRigidBody, rigidBodyToGameRider } from './rider-state-adapter.mjs';

const inertia = { x: 10, y: 12, z: 8 };
const rider = {
  x: 12, z: -4, heading: 0.7, speed: 8.5, height: 0.42, heightVel: 0.3,
  waterY: 1.2, boardPitch: 0.08, boardRoll: -0.05, jumpY: 0.1, state: 'vol'
};

test('adaptateur V2 -> V3 : position et vitesse sont exprimées en unités SI', () => {
  const body = gameRiderToRigidBody(rider, { inertiaKgM2: inertia });
  assert.equal(body.massKg, 81);
  assert.equal(body.position.x, rider.x);
  assert.equal(body.position.z, rider.z);
  assert.ok(Math.abs(body.position.y - (1.2 + 0.03 + 0.42 + 0.1)) < 1e-12);
  assert.ok(Math.abs(Math.hypot(body.velocity.x, body.velocity.z) - rider.speed) < 1e-12);
});

test('aller-retour V2/V3 conserve cap, assiette, roulis et hauteur', () => {
  const body = gameRiderToRigidBody(rider, { inertiaKgM2: inertia });
  const restored = rigidBodyToGameRider(body, rider, { waterHeightM: rider.waterY });
  assert.ok(Math.abs(restored.heading - rider.heading) < 1e-10);
  assert.ok(Math.abs(restored.boardPitch - rider.boardPitch) < 1e-10);
  assert.ok(Math.abs(restored.boardRoll - rider.boardRoll) < 1e-10);
  assert.ok(Math.abs(restored.height - rider.height) < 1e-10);
  assert.ok(Math.abs(restored.speed - rider.speed) < 1e-10);
});

test('adaptateur refuse une inertie absente', () => {
  assert.throws(() => gameRiderToRigidBody(rider), TypeError);
});
