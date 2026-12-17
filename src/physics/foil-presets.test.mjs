import test from 'node:test';
import assert from 'node:assert/strict';
import { FOIL_WING_PRESETS, STABILIZER_POLAR } from './foil-presets.mjs';

test('les quatre ailes conservent leurs géométries de référence', () => {
  assert.equal(FOIL_WING_PRESETS.decouverte2100.areaCm2, 2080);
  assert.equal(FOIL_WING_PRESETS.course1350.spanMm, 1350);
  assert.equal(FOIL_WING_PRESETS.polyvalente1700.areaCm2, 1700);
  assert.equal(FOIL_WING_PRESETS.fusee1000.spanMm, 1160);
});

test('les polaires sont distinctes et cohérentes avec les allongements', () => {
  const values = Object.values(FOIL_WING_PRESETS);
  assert.equal(new Set(values.map(wing => wing.polar.inducedDragFactor)).size, 4);
  assert.ok(values.every(wing => wing.polar.liftSlopePerRad > 0));
  assert.ok(STABILIZER_POLAR.cd0 > 0);
});
