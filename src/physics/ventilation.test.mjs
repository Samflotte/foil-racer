import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateVentilation } from './ventilation.mjs';

const config = {
  onsetDepthM: 0.02, recoveryDepthM: 0.15,
  speedStartMps: 4, speedFullMps: 10,
  incidenceStartRad: 4 * Math.PI / 180,
  incidenceFullRad: 14 * Math.PI / 180,
  maxSeverity: 0.68, dragPenalty: 0.45
};

test('ventilation négligeable en profondeur ou à faible vitesse', () => {
  const deep = evaluateVentilation({ submergenceM: 0.5, speedMps: 9, incidenceRad: 0.2, config });
  const slow = evaluateVentilation({ submergenceM: 0.01, speedMps: 1, incidenceRad: 0.2, config });
  assert.equal(deep.severity, 0);
  assert.equal(slow.severity, 0);
});

test('ventilation progressive près de la surface à forte incidence', () => {
  const low = evaluateVentilation({ submergenceM: 0.025, speedMps: 9, incidenceRad: 0.2, config });
  const deep = evaluateVentilation({ submergenceM: 0.12, speedMps: 9, incidenceRad: 0.2, config });
  assert.ok(low.severity > deep.severity);
  assert.ok(low.liftFactor < 1 && low.liftFactor > 0);
  assert.ok(low.dragMultiplier > 1);
});

test('ventilation n’est jamais appliquée sans vitesse/incidence suffisantes', () => {
  const result = evaluateVentilation({ submergenceM: 0, speedMps: 8, incidenceRad: 0, config });
  assert.equal(result.severity, 0);
});

test('configuration invalide rejetée', () => {
  assert.throws(() => evaluateVentilation({
    submergenceM: 0.01, speedMps: 8, incidenceRad: 0.1,
    config: { onsetDepthM: 0.2, recoveryDepthM: 0.1 }
  }), RangeError);
});
