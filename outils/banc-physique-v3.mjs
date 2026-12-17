#!/usr/bin/env node
import { evaluatePolar } from '../src/physics/aerofoil.mjs';
import { WATER_DENSITY, STANDARD_GRAVITY } from '../src/physics/constants.mjs';
import { requiredSpeedForLift } from '../src/physics/calibration.mjs';
import { pathToFileURL } from 'node:url';

export const WING_REFERENCE = Object.freeze([
  { id: 'decouverte-2100', label: 'Découverte 2100', areaCm2: 2080, spanMm: 1310, aspectRatio: 8.5 },
  { id: 'course-1350', label: 'Course 1350', areaCm2: 1309, spanMm: 1350, aspectRatio: 13.9 },
  { id: 'polyvalente-1700', label: 'Polyvalente 1700', areaCm2: 1700, spanMm: 1330, aspectRatio: 10.4 },
  { id: 'fusee-1000', label: 'Fusée 1000', areaCm2: 996, spanMm: 1160, aspectRatio: 13.5 }
]);

export function buildPrecalibrationRows({
  massKg = 81,
  anglesDeg = [4, 8, 12, 16, 20, 24],
  density = WATER_DENSITY.sea
} = {}) {
  const rows = [];
  for (const wing of WING_REFERENCE) {
    for (const angleDeg of anglesDeg) {
      const polar = evaluatePolar(angleDeg * Math.PI / 180);
      const areaM2 = wing.areaCm2 / 10000;
      const speedMps = polar.cl > 0
        ? requiredSpeedForLift({
            massKg, areaM2, liftCoefficient: polar.cl,
            density, gravity: STANDARD_GRAVITY
          })
        : null;
      rows.push({
        wing: wing.id,
        label: wing.label,
        areaCm2: wing.areaCm2,
        spanMm: wing.spanMm,
        aspectRatio: wing.aspectRatio,
        massKg,
        angleDeg,
        cl: polar.cl,
        cd: polar.cd,
        stall: polar.stall,
        equilibriumSpeedMps: speedMps,
        equilibriumSpeedKmh: speedMps === null ? null : speedMps * 3.6,
        status: polar.stall > 0.95 ? 'near-or-post-stall' : 'provisional-attached-or-transition'
      });
    }
  }
  return rows;
}

/**
 * Banc vertical sur banc d'essai remorqué : vitesse horizontale et incidence
 * maintenues constantes, la hauteur et la vitesse verticale résultent du
 * bilan portance-poids. Ce n'est pas un vol libre (pas de traînée longitudinale
 * couplée, de vague, de variation d'immersion ni de commande d'assiette).
 */
export function simulateVerticalResponse({
  areaCm2, massKg = 81, speedMps, angleDeg = 8,
  durationSeconds = 1, dt = 1 / 60, density = WATER_DENSITY.sea,
  initialHeightM = 0, initialVerticalSpeedMps = 0
}) {
  if (!(areaCm2 > 0) || !(massKg > 0) || !(speedMps > 0) ||
      !(durationSeconds > 0) || !(dt > 0) || !(density > 0)) {
    throw new RangeError('Paramètres de simulation positifs requis');
  }
  const polar = evaluatePolar(angleDeg * Math.PI / 180);
  const areaM2 = areaCm2 / 10000;
  const liftN = 0.5 * density * speedMps * speedMps * areaM2 * polar.cl;
  const weightN = massKg * STANDARD_GRAVITY;
  const verticalAccelerationMps2 = (liftN - weightN) / massKg;
  let heightM = initialHeightM;
  let verticalSpeedMps = initialVerticalSpeedMps;
  let minHeightM = heightM;
  let maxHeightM = heightM;
  const steps = Math.ceil(durationSeconds / dt);
  for (let i = 0; i < steps; i++) {
    const step = Math.min(dt, durationSeconds - i * dt);
    verticalSpeedMps += verticalAccelerationMps2 * step;
    heightM += verticalSpeedMps * step;
    minHeightM = Math.min(minHeightM, heightM);
    maxHeightM = Math.max(maxHeightM, heightM);
  }
  return {
    durationSeconds, steps, massKg, areaCm2, speedMps,
    speedKmh: speedMps * 3.6, angleDeg,
    cl: polar.cl, cd: polar.cd, stall: polar.stall,
    liftN, weightN, verticalAccelerationMps2,
    finalHeightM: heightM, finalVerticalSpeedMps: verticalSpeedMps,
    minHeightM, maxHeightM,
    model: 'CONSTANT_SPEED_TOWED_VERTICAL_RESPONSE_NOT_FREE_FLIGHT'
  };
}

export function validatePrecalibrationRows(rows) {
  if (rows.length !== WING_REFERENCE.length * 6) throw new Error('Nombre de scénarios inattendu');
  for (const row of rows) {
    if (!(row.areaCm2 > 0) || !(row.massKg > 0)) throw new Error('Paramètre de base invalide');
    if (!Number.isFinite(row.cl) || !Number.isFinite(row.cd)) throw new Error('Coefficient non fini');
    if (row.equilibriumSpeedMps !== null &&
        (!(row.equilibriumSpeedMps > 0) || !Number.isFinite(row.equilibriumSpeedMps))) {
      throw new Error('Vitesse d’équilibre non valide');
    }
  }
  return true;
}

const columns = [
  'wing','label','areaCm2','spanMm','aspectRatio','massKg','angleDeg',
  'cl','cd','stall','equilibriumSpeedMps','equilibriumSpeedKmh','status'
];
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
const rows = buildPrecalibrationRows();
validatePrecalibrationRows(rows);
if (process.argv.includes('--json')) {
  process.stdout.write(JSON.stringify({
    classification: 'PRECALIBRATION_ANALYTICAL_NOT_MEASURED',
    assumptions: { massKg: 81, densityKgM3: WATER_DENSITY.sea, polar: 'PROVISIONAL_POLAR' },
    rows,
    verticalResponses: [
      simulateVerticalResponse({ areaCm2: 2080, speedMps: 2.8, angleDeg: 8 }),
      simulateVerticalResponse({ areaCm2: 2080, speedMps: 3.5, angleDeg: 8 }),
      simulateVerticalResponse({ areaCm2: 2080, speedMps: 4.2, angleDeg: 8 }),
      simulateVerticalResponse({ areaCm2: 2080, speedMps: 3.5, angleDeg: 24 })
    ]
  }, null, 2) + '\n');
} else {
  process.stdout.write(columns.join(';') + '\n');
  for (const row of rows) {
    process.stdout.write(columns.map(key => row[key] === null ? '' :
      typeof row[key] === 'number' ? Number(row[key].toFixed(5)) : row[key]
    ).join(';') + '\n');
  }
}

}
