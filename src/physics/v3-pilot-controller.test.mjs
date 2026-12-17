import test from 'node:test';
import assert from 'node:assert/strict';
import { createV3PilotController } from './v3-pilot-controller.mjs';
import { FOIL_WING_PRESETS, STABILIZER_POLAR } from './foil-presets.mjs';
import { V3_CALIBRATION_REQUIRED_SECTIONS } from './calibration-gate.mjs';

const testCalibration = () => ({
  status: 'validated', revision: 'test-fixture', validatedAt: '2026-12-17T12:00:00Z', validatedBy: 'fixture de test',
  sections: Object.fromEntries(V3_CALIBRATION_REQUIRED_SECTIONS.map(section => [section, {
    status: 'measured', source: 'fixture synthétique', method: 'test unitaire', uncertainty: 'non applicable au test'
  }]))
});

const rider = {
  x: 0, z: 0, heading: 0, speed: 8, height: 0.45, waterY: 0,
  heightVel: 0, boardPitch: 0, boardRoll: 0, energy: 0.8
};
const waterField = {
  heightAt: () => 0,
  velocityAt: () => ({ x: 0, y: 0, z: 0 })
};
const configuration = {
  massKg: 81,
  inertiaKgM2: { x: 18, y: 24, z: 12 },
  frontWing: {
    name: 'front', positionM: { x: 0, y: -0.35, z: 0 },
    chordAxis: { x: 0, y: 0, z: 1 }, spanAxis: { x: 1, y: 0, z: 0 },
    areaM2: FOIL_WING_PRESETS.decouverte2100.areaM2,
    chordM: 0.3, spanM: 1.31,
    polar: FOIL_WING_PRESETS.decouverte2100.polar,
    ventilation: FOIL_WING_PRESETS.decouverte2100.ventilation
  },
  stabilizer: {
    name: 'stabilizer', positionM: { x: 0, y: -0.3, z: -0.45 },
    chordAxis: { x: 0, y: 0, z: 1 }, spanAxis: { x: 1, y: 0, z: 0 },
    areaM2: 0.035, chordM: 0.12, spanM: 0.32,
    polar: STABILIZER_POLAR
  }
};

test('le contrôleur V3 reste inactif tant que enable() n’est pas appelé', () => {
  const controller = createV3PilotController({ rider, configuration, waterField });
  assert.equal(controller.enabled, false);
  assert.throws(() => controller.enable(), /Calibration V3 insuffisante/);
  assert.equal(controller.advance(1 / 30).steps, 0);
  assert.equal(controller.pump({ intervalSeconds: 0.35 }).applied, false);
});

test('le contrôleur exécute la simulation à pas fixe et renvoie un état V2', () => {
  const controller = createV3PilotController({ rider, configuration, waterField });
  controller.enable({ calibration: testCalibration() });
  const result = controller.advance(1 / 20);
  assert.equal(result.steps, 3);
  assert.ok(Number.isFinite(result.state.rider.x));
  assert.ok(Number.isFinite(result.state.rider.height));
  assert.equal(result.state.body.massKg, 81);
});

test('le pompage est longitudinal, conserve le budget énergie et permet les niveaux assistance', () => {
  const controller = createV3PilotController({ rider, configuration, waterField });
  controller.enable({ calibration: testCalibration() });
  const before = controller.state.body.velocity;
  const stroke = controller.pump({ intervalSeconds: 0.35, timeInStateSeconds: 2 });
  assert.equal(stroke.applied, true);
  assert.ok(controller.state.body.velocity.x > before.x);
  assert.ok(controller.state.energy < 0.8);
  controller.setAssistance('expert');
  assert.throws(() => controller.setAssistance('arcade'), RangeError);
});

test('reset restaure l’état et disable arrête le calcul', () => {
  const controller = createV3PilotController({ rider, configuration, waterField });
  controller.enable({ calibration: testCalibration() });
  controller.advance(1 / 30);
  controller.disable();
  assert.equal(controller.advance(1 / 30).steps, 0);
  assert.equal(controller.reset().rider.speed, rider.speed);
});

test('la configuration physique ou la masse totale manquante est refusée', () => {
  assert.throws(() => createV3PilotController({ rider, configuration: {}, waterField }), TypeError);
  const { massKg, ...withoutMass } = configuration;
  assert.throws(() => createV3PilotController({ rider, configuration: withoutMass, waterField }), TypeError);
  assert.throws(() => createV3PilotController({ rider, configuration: { ...configuration, massKg: 0 }, waterField }), TypeError);
});

test('les commandes d’assiette sont bornées et restent finies', () => {
  const controller = createV3PilotController({ rider, configuration, waterField });
  assert.deepEqual(controller.setAttitudeTargets({ pitchRad: 2, rollRad: -2 }), {
    pitchRad: 0.45, rollRad: -0.65
  });
  assert.throws(() => controller.setAttitudeTargets({ pitchRad: NaN }), TypeError);
});

test('un instantané externe ne peut pas modifier le corps interne', () => {
  const controller = createV3PilotController({ rider, configuration, waterField });
  const snapshot = controller.state;
  snapshot.body.position.x = 999;
  snapshot.body.orientation.w = 0;
  assert.notEqual(controller.state.body.position.x, 999);
  assert.notEqual(controller.state.body.orientation.w, 0);
});
