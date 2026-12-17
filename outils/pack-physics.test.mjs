import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { buildPhysicsBundle } from './pack-physics.mjs';

test('le bundle physique est autonome et expose les modules V3 principaux', () => {
  const context = { globalThis: {} };
  const bundle = buildPhysicsBundle();
  assert.doesNotMatch(bundle, /^\s*import\s/m);
  assert.doesNotMatch(bundle, /^\s*export\s/m);
  vm.runInNewContext(bundle, context);
  const api = context.globalThis.FoilPhysics;
  assert.equal(typeof api.stepFoilFlight, 'function');
  assert.equal(typeof api.evaluatePumpStroke, 'function');
  assert.equal(typeof api.evaluateFlightAssist, 'function');
  assert.equal(typeof api.gameRiderToRigidBody, 'function');
  assert.equal(typeof context.globalThis.FoilRendering.createWaterOpticsMaterial, 'function');
  assert.equal(typeof context.globalThis.FoilRendering.applyWaterOpticsToMesh, 'function');
  const body = api.createRigidBody({
    massKg: 81, inertiaKgM2: { x: 10, y: 12, z: 8 },
    velocity: api.vec3(0, 0, 4)
  });
  const flight = api.stepFoilFlight({ body, dt: 1 / 60 });
  assert.ok(flight.body.velocity.y < 0);
  const pump = api.evaluatePumpStroke({ intervalSeconds: 0.36, burstIndex: 2, energy: 1, timeInStateSeconds: 2 });
  assert.equal(pump.perfect, true);
});
