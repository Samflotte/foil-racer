import { PROVISIONAL_POLAR } from './aerofoil.mjs';

const rad = degrees => degrees * Math.PI / 180;
const finiteWingPolar = aspectRatio => Object.freeze({
  ...PROVISIONAL_POLAR,
  // Théorie de l'aile finie : pente corrigée par l'allongement et traînée induite.
  // Approximation de pré-calibration, à remplacer par des polaires mesurées.
  liftSlopePerRad: 2 * Math.PI * aspectRatio / (aspectRatio + 2),
  inducedDragFactor: 1 / (Math.PI * 0.85 * aspectRatio),
  stallStartRad: rad(12),
  stallEndRad: rad(21),
  maxLiftCoefficient: 1.05,
  postStallLiftRatio: 0.48,
  cd0: 0.014,
  stalledDrag: 0.82
});

const makeWing = (id, label, areaCm2, spanMm, aspectRatio) => Object.freeze({
  id, label, areaM2: areaCm2 / 10000, spanM: spanMm / 1000,
  areaCm2, spanMm, aspectRatio,
  polar: finiteWingPolar(aspectRatio),
  ventilation: Object.freeze({
    onsetDepthM: 0.025, recoveryDepthM: 0.14,
    speedStartMps: 4, speedFullMps: 10,
    incidenceStartRad: rad(4), incidenceFullRad: rad(14),
    maxSeverity: 0.68, dragPenalty: 0.45
  })
});

/** Caractéristiques géométriques fournies pour le jeu ; polaires théoriques provisoires. */
export const FOIL_WING_PRESETS = Object.freeze({
  decouverte2100: makeWing('decouverte2100', 'Découverte 2100', 2080, 1310, 8.5),
  course1350: makeWing('course1350', 'Course 1350', 1309, 1350, 13.9),
  polyvalente1700: makeWing('polyvalente1700', 'Polyvalente 1700', 1700, 1330, 10.4),
  fusee1000: makeWing('fusee1000', 'Fusée 1000', 996, 1160, 13.5)
});

export const STABILIZER_POLAR = Object.freeze({
  ...PROVISIONAL_POLAR,
  liftSlopePerRad: 3.2,
  zeroLiftAngleRad: rad(-1),
  maxLiftCoefficient: 0.72,
  stallStartRad: rad(10),
  stallEndRad: rad(19),
  postStallLiftRatio: 0.42,
  cd0: 0.009,
  inducedDragFactor: 0.065,
  stalledDrag: 0.9
});
