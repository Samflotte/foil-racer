import { add, scale, vec3 } from './vector.mjs';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smoothstep = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * Estime la fraction immergée d'une surface rectangulaire par échantillonnage.
 * surfaceHeightAt(x, z) doit renvoyer la hauteur locale de l'eau en mètres.
 * Les dimensions et axes sont exprimés dans le même repère monde que positionM.
 * La transition évite un basculement brutal au franchissement de la surface.
 */
export function sampleFoilImmersion({
  positionM,
  chordAxis,
  spanAxis,
  chordM,
  spanM,
  surfaceHeightAt,
  chordSamples = 3,
  spanSamples = 7,
  transitionDepthM = 0.035
}) {
  if (!(chordM > 0) || !(spanM > 0)) {
    throw new RangeError('Corde et envergure doivent être positives');
  }
  if (typeof surfaceHeightAt !== 'function') {
    throw new TypeError('surfaceHeightAt doit être une fonction');
  }
  if (!Number.isInteger(chordSamples) || chordSamples < 1 ||
      !Number.isInteger(spanSamples) || spanSamples < 1) {
    throw new RangeError('Le nombre d’échantillons doit être un entier positif');
  }
  if (!(transitionDepthM > 0) || !Number.isFinite(transitionDepthM)) {
    throw new RangeError('La profondeur de transition doit être positive');
  }

  let wetFraction = 0;
  let wetSamples = 0;
  let depthSumM = 0;
  const sampleCount = chordSamples * spanSamples;

  for (let chordIndex = 0; chordIndex < chordSamples; chordIndex += 1) {
    const chordOffset = ((chordIndex + 0.5) / chordSamples - 0.5) * chordM;
    for (let spanIndex = 0; spanIndex < spanSamples; spanIndex += 1) {
      const spanOffset = ((spanIndex + 0.5) / spanSamples - 0.5) * spanM;
      const point = add(
        positionM,
        add(scale(chordAxis, chordOffset), scale(spanAxis, spanOffset))
      );
      const surfaceY = surfaceHeightAt(point.x, point.z);
      if (!Number.isFinite(surfaceY)) {
        throw new TypeError('La hauteur de surface doit être finie');
      }
      const depthM = surfaceY - point.y;
      const wet = smoothstep(0, transitionDepthM, depthM);
      wetFraction += wet;
      if (wet > 0) wetSamples += 1;
      depthSumM += Math.max(0, depthM);
    }
  }

  return {
    wetFraction: wetFraction / sampleCount,
    wetSamples,
    sampleCount,
    meanSubmergedDepthM: depthSumM / sampleCount
  };
}

/** Surface d'eau plane constante, utile pour les tests et les scénarios simples. */
export const flatWaterSurface = heightM => {
  if (!Number.isFinite(heightM)) throw new TypeError('Hauteur d’eau finie requise');
  return () => heightM;
};
