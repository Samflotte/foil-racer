import test from 'node:test';
import assert from 'node:assert/strict';
import { createRigidBody } from './rigid-body.mjs';
import { evaluateFoilAssembly, evaluateFoilAssemblyLocal, evaluateFoilElement, transformFoilElementToWorld, velocityAtWorldPoint } from './foil-system.mjs';
import { vec3 } from './vector.mjs';

const body = () => createRigidBody({
  massKg: 81, inertiaKgM2: { x: 10, y: 12, z: 8 },
  velocity: vec3(0, 0, 4)
});
const frontWing = {
  name: 'front-wing',
  positionM: vec3(0, 0, 0),
  chordAxis: vec3(0, -Math.sin(8*Math.PI/180), Math.cos(8*Math.PI/180)),
  spanAxis: vec3(1, 0, 0),
  areaM2: 0.208,
  immersion: 1
};

test('vitesse locale inclut la vitesse tangentielle omega × r', () => {
  const b = body();
  b.angularVelocity = vec3(0, 1, 0);
  const v = velocityAtWorldPoint(b, vec3(1, 0, 0));
  assert.deepEqual(v, vec3(0, 0, 3));
});

test('élément porteur : incidence, portance et traînée sont évaluées', () => {
  const result = evaluateFoilElement({ body: body(), element: frontWing });
  assert.ok(result.kinematics.incidenceRad > 0);
  assert.ok(result.lift > 0);
  assert.ok(result.drag > 0);
  assert.ok(result.force.y > 0);
});

test('ensemble : poids, aile avant et stabilisateur ont des contributions séparées', () => {
  const stabilizer = {
    ...frontWing, name: 'stabilizer', areaM2: 0.04,
    positionM: vec3(0, 0, -0.6)
  };
  const result = evaluateFoilAssembly({
    body: body(), frontWing, stabilizer,
    dragSurfaces: [{
      name: 'mast', positionM: vec3(0, -0.2, 0),
      projectedAreaM2: 0.012, dragCoefficient: 1.1
    }]
  });
  assert.equal(result.elements.length, 3);
  assert.equal(result.contributions, 4);
  assert.ok(result.weight.y < 0);
  assert.ok(Number.isFinite(result.torque.y));
});

test('stabilisateur peut produire un moment de tangage distinct', () => {
  const stabilizer = {
    ...frontWing, name: 'stabilizer', areaM2: 0.05,
    positionM: vec3(0, 0, -0.5),
    chordAxis: vec3(0, Math.sin(4*Math.PI/180), Math.cos(4*Math.PI/180))
  };
  const result = evaluateFoilAssembly({ body: body(), frontWing, stabilizer });
  assert.notEqual(result.torque.x, 0);
});


test('géométrie locale : orientation du corps transforme position et axes', () => {
  const rotatedBody = createRigidBody({
    massKg: 81, inertiaKgM2: { x: 10, y: 12, z: 8 },
    orientation: { x: 0, y: Math.sin(Math.PI/4), z: 0, w: Math.cos(Math.PI/4) }
  });
  const localWing = {
    ...frontWing, positionM: vec3(0, 0, -0.5),
    chordAxis: vec3(0, 0, 1), spanAxis: vec3(1, 0, 0)
  };
  const transformed = transformFoilElementToWorld(rotatedBody, localWing);
  assert.ok(Math.abs(transformed.positionM.x + 0.5) < 1e-10);
  assert.ok(Math.abs(transformed.positionM.z) < 1e-10);
  assert.ok(Math.abs(transformed.chordAxis.x - 1) < 1e-10);
  const result = evaluateFoilAssemblyLocal({ body: rotatedBody, frontWing: localWing });
  assert.ok(Number.isFinite(result.elements[0].kinematics.incidenceRad));
});

test('ventilation progressive réduit la portance près de la surface sans doubler l’immersion', () => {
  const a = 8 * Math.PI / 180;
  const fastBody = createRigidBody({
    massKg: 81, inertiaKgM2: { x: 10, y: 12, z: 8 },
    velocity: vec3(0, 0, 8)
  });
  const wing = {
    ...frontWing,
    positionM: vec3(0, -0.04, 0),
    chordM: 0.4, spanM: 0.8,
    ventilation: {
      onsetDepthM: 0.025, recoveryDepthM: 0.14,
      speedStartMps: 4, speedFullMps: 10,
      incidenceStartRad: 4 * Math.PI / 180,
      incidenceFullRad: 14 * Math.PI / 180,
      maxSeverity: 0.68
    }
  };
  const vented = evaluateFoilElement({
    body: fastBody, element: wing, surfaceHeightAt: () => 0
  });
  const clean = evaluateFoilElement({
    body: fastBody, element: { ...wing, ventilation: undefined },
    surfaceHeightAt: () => 0
  });
  assert.ok(vented.ventilation.severity > 0);
  assert.ok(vented.lift < clean.lift);
  assert.equal(vented.immersionDetails.wetFraction, clean.immersionDetails.wetFraction);
});
