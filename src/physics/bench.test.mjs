import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPrecalibrationRows, validatePrecalibrationRows, WING_REFERENCE } from '../../outils/banc-physique-v3.mjs';

test('banc : produit les 24 scénarios documentés', () => {
  const rows = buildPrecalibrationRows();
  assert.equal(rows.length, 24);
  assert.equal(validatePrecalibrationRows(rows), true);
  assert.equal(new Set(rows.map(r => r.wing)).size, 4);
});

test('banc : à incidence identique, la grande surface demande moins de vitesse', () => {
  const rows = buildPrecalibrationRows({ anglesDeg: [8] });
  const ordered = [...rows].sort((a,b) => b.areaCm2 - a.areaCm2);
  for (let i = 1; i < ordered.length; i++) {
    assert.ok(ordered[i].equilibriumSpeedMps > ordered[i-1].equilibriumSpeedMps);
  }
  assert.equal(WING_REFERENCE.length, 4);
});

import { simulateVerticalResponse } from '../../outils/banc-physique-v3.mjs';

test('banc vertical : sous la vitesse d’équilibre, la hauteur diminue', () => {
  const result = simulateVerticalResponse({ areaCm2: 2080, speedMps: 2.8, angleDeg: 8 });
  assert.ok(result.verticalAccelerationMps2 < 0);
  assert.ok(result.finalHeightM < 0);
  assert.equal(result.model, 'CONSTANT_SPEED_TOWED_VERTICAL_RESPONSE_NOT_FREE_FLIGHT');
});

test('banc vertical : au-dessus de l’équilibre, la hauteur augmente', () => {
  const result = simulateVerticalResponse({ areaCm2: 2080, speedMps: 3.5, angleDeg: 8 });
  assert.ok(result.verticalAccelerationMps2 > 0);
  assert.ok(result.finalHeightM > 0);
});

test('banc vertical : décrochage réduit la portance dans la polaire provisoire', () => {
  const attached = simulateVerticalResponse({ areaCm2: 2080, speedMps: 3.5, angleDeg: 8 });
  const stalled = simulateVerticalResponse({ areaCm2: 2080, speedMps: 3.5, angleDeg: 24 });
  assert.ok(stalled.stall > attached.stall);
  assert.ok(stalled.liftN < attached.liftN);
});

test('banc vertical : n’impose aucune hauteur cible', () => {
  const result = simulateVerticalResponse({
    areaCm2: 2080, speedMps: 3.5, angleDeg: 8, initialHeightM: 1.2
  });
  assert.notEqual(result.finalHeightM, 1.2);
});
