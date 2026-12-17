import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  inspectV3Calibration,
  assertV3CalibrationReady,
  V3_CALIBRATION_REQUIRED_SECTIONS
} from './calibration-gate.mjs';

const validCalibration = () => ({
  status: 'validated',
  revision: 'foil-racer-cal-001',
  validatedAt: '2026-12-17T12:00:00Z',
  validatedBy: 'validation technique',
  sections: Object.fromEntries(V3_CALIBRATION_REQUIRED_SECTIONS.map(section => [section, {
    status: 'measured',
    source: 'fiche de mesure identifiée',
    method: 'protocole documenté',
    uncertainty: 'incertitude consignée'
  }]))
});

test('refuse un dossier absent ou non validé', () => {
  assert.equal(inspectV3Calibration(null).ready, false);
  assert.throws(() => assertV3CalibrationReady({ status: 'draft' }), /Calibration V3 insuffisante/);
});

test('refuse les paramètres provisoires même si le dossier est marqué validé', () => {
  const calibration = validCalibration();
  calibration.sections.frontWingPolar.status = 'provisional';
  const report = inspectV3Calibration(calibration);
  assert.equal(report.ready, false);
  assert.ok(report.issues.some(issue => issue.includes('frontWingPolar')));
});

test('exige source, méthode et incertitude pour chaque famille de mesures', () => {
  const calibration = validCalibration();
  delete calibration.sections.massProperties.source;
  delete calibration.sections.waterField.uncertainty;
  const report = inspectV3Calibration(calibration);
  assert.equal(report.ready, false);
  assert.ok(report.issues.some(issue => issue.includes('massProperties')));
  assert.ok(report.issues.some(issue => issue.includes('waterField')));
});

test('accepte un dossier complet et traçable', () => {
  const calibration = validCalibration();
  assert.equal(assertV3CalibrationReady(calibration).ready, true);
});

test('le dossier de préparation du dépôt reste explicitement non activable', () => {
  const path = new URL('../../docs/v3/calibration-draft.json', import.meta.url);
  const draft = JSON.parse(readFileSync(fileURLToPath(path), 'utf8'));
  const report = inspectV3Calibration(draft);
  assert.equal(draft.status, 'draft');
  assert.equal(report.ready, false);
  assert.ok(report.issues.length >= V3_CALIBRATION_REQUIRED_SECTIONS.length);
});
