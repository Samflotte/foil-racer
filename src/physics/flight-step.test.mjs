import test from 'node:test';
import assert from 'node:assert/strict';
import { stepFoilFlight } from './flight-step.mjs';
import { createRigidBody } from './rigid-body.mjs';
import { vec3 } from './vector.mjs';

const makeBody = () => createRigidBody({
  massKg: 81,
  inertiaKgM2: { x: 10, y: 12, z: 8 },
  velocity: vec3(0, 0, 4)
});

test('vol libre : sans foil, le corps accélère sous la gravité', () => {
  const result = stepFoilFlight({ body: makeBody(), waterVelocity: vec3(), dt: 1/60 });
  assert.ok(result.linearAcceleration.y < -9.8);
  assert.ok(result.body.velocity.y < 0);
  assert.ok(result.body.position.y < 0);
});

test('vol libre : une aile immergée modifie la trajectoire sans cible de hauteur', () => {
  const a = 8*Math.PI/180;
  const wing = {
    positionM: vec3(0, 0, 0),
    chordAxis: vec3(0, -Math.sin(a), Math.cos(a)),
    spanAxis: vec3(1, 0, 0),
    areaM2: 0.208,
    immersion: 1
  };
  const baseline = stepFoilFlight({ body: makeBody(), waterVelocity: vec3(), dt: 1/60 });
  const withWing = stepFoilFlight({
    body: makeBody(), frontWing: wing, waterVelocity: vec3(), dt: 1/60
  });
  assert.ok(withWing.linearAcceleration.y > baseline.linearAcceleration.y);
  assert.ok(Number.isFinite(withWing.body.position.y));
  assert.notEqual(withWing.body.position.y, 0);
});

test('vol libre : immersion spatiale coupe la portance lorsque l’aile sort de l’eau', () => {
  const a = 8*Math.PI/180;
  const wing = {
    positionM: vec3(0, 0.04, 0),
    chordAxis: vec3(0, -Math.sin(a), Math.cos(a)),
    spanAxis: vec3(1, 0, 0),
    areaM2: 0.208,
    chordM: 0.4,
    spanM: 0.8
  };
  const dry = stepFoilFlight({
    body: makeBody(), frontWing: wing, waterVelocity: vec3(),
    surfaceHeightAt: () => 0, dt: 1/60
  });
  const wet = stepFoilFlight({
    body: makeBody(), frontWing: wing, waterVelocity: vec3(),
    surfaceHeightAt: () => 0.2, dt: 1/60
  });
  assert.equal(dry.loads.elements[0].immersionDetails.wetFraction, 0);
  assert.equal(wet.loads.elements[0].immersionDetails.wetFraction, 1);
  assert.ok(wet.loads.elements[0].lift > dry.loads.elements[0].lift);
});

test('vol libre : le champ de vagues fournit la vitesse locale de l’eau et sa surface', async () => {
  const { createWaveField } = await import('./water-surface.mjs');
  const field = createWaveField({
    waves: [{ amplitudeM: 0.2, wavelengthM: 8, directionX: 1, directionZ: 0 }]
  });
  const a = 8*Math.PI/180;
  const wing = {
    positionM: vec3(0, -0.1, 0),
    chordAxis: vec3(0, -Math.sin(a), Math.cos(a)),
    spanAxis: vec3(1, 0, 0),
    areaM2: 0.208,
    chordM: 0.4,
    spanM: 0.8
  };
  const result = stepFoilFlight({
    body: makeBody(), frontWing: wing, waterField: field, timeSeconds: 0, dt: 1/60
  });
  assert.ok(result.loads.elements[0].immersionDetails);
  assert.deepEqual(
    result.loads.elements[0].waterVelocity,
    field.velocityAt(0, -0.1, 0, 0)
  );
});

test('vol libre : les volumes de contact ajoutent flottabilité et moment', () => {
  const result = stepFoilFlight({
    body: makeBody(),
    waterContactSamples: [{
      positionM: vec3(0, -0.1, 0),
      displacedVolumeM3: 0.015,
      projectedAreaM2: 0.2,
      dragCoefficient: 0.9
    }],
    waterVelocity: vec3(),
    dt: 1/60
  });
  assert.ok(result.loads.waterContacts.force.y > 0);
  assert.equal(result.loads.waterContacts.samples.length, 1);
});
