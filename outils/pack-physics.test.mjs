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
});
