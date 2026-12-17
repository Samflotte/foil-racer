import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFoilForces, calculateWeight, evaluatePolar } from './aerofoil.mjs';
import { createFixedStepper } from './fixed-step.mjs';
import { createRigidBody, gravityForce, integrateRigidBody } from './rigid-body.mjs';
import { vec3 } from './vector.mjs';

test('incidence positive : coefficient de portance positif', () => {
  assert.ok(evaluatePolar(5 * Math.PI / 180).cl > 0);
});
test('décrochage progressif : traînée accrue après décrochage', () => {
  const a = evaluatePolar(8 * Math.PI / 180), b = evaluatePolar(24 * Math.PI / 180);
  assert.ok(b.stall > a.stall);
  assert.ok(b.cd > a.cd);
});
test('aucune force sans vitesse ou sans immersion', () => {
  const z = calculateFoilForces({ velocity: vec3(), areaM2: .2, angleRad: .1 });
  assert.equal(z.lift, 0);
  const d = calculateFoilForces({ velocity: vec3(0, 0, 5), areaM2: .2, angleRad: .1, immersion: 0 });
  assert.deepEqual(d.force, vec3());
});
test('portance positive dirigée vers le haut selon la convention Y+', () => {
  const r = calculateFoilForces({ velocity: vec3(0, 0, 8), normal: vec3(0, 1, 0), areaM2: .2, angleRad: .1 });
  assert.ok(r.lift > 0);
  assert.ok(r.force.y > 0);
  assert.ok(r.drag > 0);
});
test('une normale parallèle au flux est rejetée', () => {
  assert.throws(() => calculateFoilForces({
    velocity: vec3(0, 0, 5), normal: vec3(0, 0, 1), areaM2: .2, angleRad: .1
  }), /parallèle/);
});
test('la force augmente avec le carré de la vitesse', () => {
  const a = calculateFoilForces({ velocity: vec3(0, 0, 4), areaM2: .2, angleRad: .1 });
  const b = calculateFoilForces({ velocity: vec3(0, 0, 8), areaM2: .2, angleRad: .1 });
  assert.ok(b.lift > a.lift * 3.99 && b.lift < a.lift * 4.01);
});
test('poids calculé en unités SI', () => {
  const w = calculateWeight(81);
  assert.ok(Math.abs(w.y + 81 * 9.80665) < 1e-9);
});
test('pas fixe : même durée simulée, même nombre de pas', () => {
  const a = createFixedStepper(), b = createFixedStepper();
  let na = 0, nb = 0;
  for (let i = 0; i < 60; i++) a.advance(1 / 60, () => na++);
  for (let i = 0; i < 30; i++) b.advance(1 / 30, () => nb++);
  assert.equal(na, 60);
  assert.equal(nb, 60);
});
test('temps perdu : plafond de sous-pas et grande pause comptabilisés', () => {
  const s = createFixedStepper({ maxSubSteps: 2, maxFrameDelta: .25 });
  const r = s.advance(.4, () => {});
  assert.equal(r.steps, 2);
  assert.ok(Math.abs(r.droppedSeconds - (0.4 - 2/60)) < 1e-9);
  assert.equal(r.totalDroppedSeconds, r.droppedSeconds);
});
test('corps rigide : accélération et déplacement semi-implicite', () => {
  const body = createRigidBody({
    massKg: 10, inertiaKgM2: { x: 2, y: 2, z: 2 }
  });
  const next = integrateRigidBody(body, { force: vec3(10, 0, 0) }, .1);
  assert.ok(Math.abs(next.velocity.x - .1) < 1e-12);
  assert.ok(Math.abs(next.position.x - .01) < 1e-12);
});
test('corps rigide : couple et quaternion normalisé', () => {
  const body = createRigidBody({
    massKg: 10, inertiaKgM2: { x: 2, y: 2, z: 2 }
  });
  const next = integrateRigidBody(body, { torque: vec3(0, 2, 0) }, 1/60);
  assert.ok(next.angularVelocity.y > 0);
  const q = next.orientation;
  assert.ok(Math.abs(Math.hypot(q.x, q.y, q.z, q.w) - 1) < 1e-12);
});
test('gravité exprimée comme force en newtons', () => {
  assert.ok(Math.abs(gravityForce(81).y + 81 * 9.80665) < 1e-9);
});

import { addCentralForce, addForceAtPoint, createForceMomentAccumulator, resolveForces } from './forces.mjs';

test('force décentrée : le moment est le produit vectoriel r × F', () => {
  const sum = createForceMomentAccumulator();
  addForceAtPoint(sum, vec3(0, 10, 0), vec3(2, 0, 0), vec3());
  const result = resolveForces(sum);
  assert.deepEqual(result.force, vec3(0, 10, 0));
  assert.deepEqual(result.torque, vec3(0, 0, 20));
  assert.equal(result.contributions, 1);
});
test('force au centre de gravité : aucun moment parasite', () => {
  const sum = createForceMomentAccumulator();
  addCentralForce(sum, vec3(0, -100, 0));
  assert.deepEqual(resolveForces(sum).torque, vec3());
});

import { calculateRelativeWaterVelocity, deriveFoilKinematics } from './foil-kinematics.mjs';

test('incidence géométrique nulle lorsque corde et mouvement sont alignés', () => {
  const r = deriveFoilKinematics({
    foilVelocity: vec3(0, 0, 8), waterVelocity: vec3(),
    chordAxis: vec3(0, 0, 1), spanAxis: vec3(1, 0, 0)
  });
  assert.ok(Math.abs(r.incidenceRad) < 1e-12);
  assert.ok(r.normal.y > .99);
});
test('incidence positive déduite d’une corde inclinée', () => {
  const a = 8 * Math.PI / 180;
  const r = deriveFoilKinematics({
    foilVelocity: vec3(0, 0, 8), waterVelocity: vec3(),
    chordAxis: vec3(0, -Math.sin(a), Math.cos(a)), spanAxis: vec3(1, 0, 0)
  });
  assert.ok(Math.abs(r.incidenceRad - a) < 1e-12);
  assert.ok(r.normal.y > 0);
  assert.equal(r.foilVelocityRelativeWater.x, 0);
  assert.equal(r.foilVelocityRelativeWater.y, 0);
  assert.equal(r.foilVelocityRelativeWater.z, 8);
});
test('vitesse relative eau/foil tient compte du courant', () => {
  const r = calculateRelativeWaterVelocity(vec3(0, 0, 8), vec3(0, 0, 1));
  assert.deepEqual(r, vec3(0, 0, -7));
});
test('axes géométriques dégénérés rejetés', () => {
  assert.throws(() => deriveFoilKinematics({
    foilVelocity: vec3(0, 0, 5), waterVelocity: vec3(),
    chordAxis: vec3(), spanAxis: vec3(1, 0, 0)
  }), /corde/);
});

import { requiredLiftCoefficient, requiredSpeedForLift } from './calibration.mjs';

test('calibration : vitesse calculée équilibre le poids à CL donné', () => {
  const speed = requiredSpeedForLift({ massKg: 81, areaM2: 1.7, liftCoefficient: .7 });
  const cl = requiredLiftCoefficient({ massKg: 81, areaM2: 1.7, speedMps: speed });
  assert.ok(Math.abs(cl - .7) < 1e-12);
});
test('calibration : rejette les paramètres physiques invalides', () => {
  assert.throws(() => requiredSpeedForLift({
    massKg: 81, areaM2: 1.7, liftCoefficient: 0
  }), /CL positif/);
});


test('inertie anisotrope : le couple gyroscopique couple les axes', () => {
  const body = createRigidBody({
    massKg: 10, inertiaKgM2: { x: 2, y: 3, z: 4 },
    angularVelocity: vec3(1, 1, 0)
  });
  const next = integrateRigidBody(body, {}, 0.01);
  assert.ok(next.angularVelocity.z < 0);
  assert.ok(Math.abs(next.angularVelocity.z + 0.0025) < 1e-10);
});

test('inertie : couple monde converti dans le repère local du corps', () => {
  const body = createRigidBody({
    massKg: 10, inertiaKgM2: { x: 2, y: 3, z: 4 },
    orientation: { x: 0, y: Math.sin(Math.PI/4), z: 0, w: Math.cos(Math.PI/4) }
  });
  const next = integrateRigidBody(body, { torque: vec3(0, 0, -2) }, 0.01);
  assert.ok(Math.abs(next.angularVelocity.x) < 1e-10);
  assert.ok(Math.abs(next.angularVelocity.y) < 1e-10);
  assert.ok(Math.abs(next.angularVelocity.z + 0.01) < 1e-10);
});
