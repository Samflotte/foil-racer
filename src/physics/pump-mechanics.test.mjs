import test from 'node:test';
import assert from 'node:assert/strict';
import { createRigidBody } from './rigid-body.mjs';
import { applyPumpVelocityImpulse, evaluatePumpStroke, recoverPumpEnergy } from './pump-mechanics.mjs';
import { vec3 } from './vector.mjs';

test('premier coup d’une salve conserve l’atténuation V2', () => {
  const s = evaluatePumpStroke({ intervalSeconds: 0.5, burstIndex: 1, energy: 1 });
  assert.equal(s.deltaSpeedMps, 0.44 * 0.7);
  assert.equal(s.perfect, false);
});

test('deuxième coup parfait ajoute le bonus historique de 5 %', () => {
  const s = evaluatePumpStroke({
    intervalSeconds: 0.36, burstIndex: 2, energy: 1, timeInStateSeconds: 2
  });
  assert.equal(s.perfect, true);
  assert.ok(Math.abs(s.deltaSpeedMps - 0.44 * 1.05) < 1e-12);
});

test('coups trop rapides et trop longs restent peu efficaces', () => {
  const fast = evaluatePumpStroke({ intervalSeconds: 0.1, burstIndex: 2, energy: 1 });
  const long = evaluatePumpStroke({ intervalSeconds: 0.5, burstIndex: 5, energy: 1 });
  assert.equal(fast.deltaSpeedMps, 0.02);
  assert.equal(long.deltaSpeedMps, 0.44 * 0.35);
});

test('fatigue réduit la vitesse gagnée et consomme plus pour un coup trop rapide', () => {
  const fresh = evaluatePumpStroke({ intervalSeconds: 0.5, burstIndex: 2, energy: 1 });
  const tired = evaluatePumpStroke({ intervalSeconds: 0.5, burstIndex: 2, energy: 0 });
  assert.ok(tired.deltaSpeedMps < fresh.deltaSpeedMps);
  assert.equal(evaluatePumpStroke({ intervalSeconds: 0.1, burstIndex: 2, energy: 1 }).energyCost, 0.04);
});

test('pompage : impulsion longitudinale sans portance verticale artificielle', () => {
  const body = createRigidBody({ massKg: 81, inertiaKgM2: { x: 10, y: 12, z: 8 } });
  const stroke = evaluatePumpStroke({ intervalSeconds: 0.5, burstIndex: 2, energy: 1 });
  const moved = applyPumpVelocityImpulse(body, 0, stroke);
  assert.ok(moved.velocity.x > 0);
  assert.equal(moved.velocity.y, body.velocity.y);
  assert.equal(moved.velocity.z, body.velocity.z);
  const turned = applyPumpVelocityImpulse(body, Math.PI / 2, stroke);
  assert.ok(turned.velocity.z > 0);
  assert.ok(Math.abs(turned.velocity.x - body.velocity.x) < 1e-12);
});

test('récupération seulement après repos sur une vague prenable', () => {
  const base = 0.5;
  assert.equal(recoverPumpEnergy({ energy: base, dt: 1, secondsSinceLastPump: 1, onCatchableWave: true }), base);
  assert.equal(recoverPumpEnergy({ energy: base, dt: 1, secondsSinceLastPump: 2, onCatchableWave: false }), base);
  assert.ok(Math.abs(recoverPumpEnergy({ energy: base, dt: 1, secondsSinceLastPump: 2, onCatchableWave: true }) - 0.62) < 1e-12);
});


test('pompage énergétique : la vitesse gagnée dépend du travail, de la masse et de la vitesse initiale', () => {
  const base = { intervalSeconds: 0.36, burstIndex: 2, energy: 1, timeInStateSeconds: 2 };
  const model = { effectiveMassKg: 81, forwardSpeedMps: 4, strokeWorkJ: 120, efficiency: 0.55 };
  const normal = evaluatePumpStroke({ ...base, workModel: model });
  const heavier = evaluatePumpStroke({ ...base, workModel: { ...model, effectiveMassKg: 100 } });
  const faster = evaluatePumpStroke({ ...base, workModel: { ...model, forwardSpeedMps: 8 } });
  assert.equal(normal.model, 'work-based-provisional');
  assert.ok(normal.deltaSpeedMps > heavier.deltaSpeedMps);
  assert.ok(normal.deltaSpeedMps > faster.deltaSpeedMps);
  assert.ok(normal.deltaSpeedMps <= 0.32);
  assert.ok(normal.transferredWorkJ > 0);
  const fatigued = evaluatePumpStroke({ ...base, energy: 0, workModel: model });
  assert.ok(fatigued.transferredWorkJ < normal.transferredWorkJ);
  assert.ok(fatigued.deltaSpeedMps < normal.deltaSpeedMps);
});

test('pompage énergétique : paramètres physiques invalides rejetés', () => {
  assert.throws(() => evaluatePumpStroke({
    intervalSeconds: 0.4, burstIndex: 2, energy: 1,
    workModel: { effectiveMassKg: 0, forwardSpeedMps: 4 }
  }), RangeError);
});
