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
