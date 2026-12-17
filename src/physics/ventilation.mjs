const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smoothstep = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * Modèle réduit de ventilation : l'air peut gagner l'extrados lorsque l'aile
 * travaille près de la surface, à vitesse et incidence suffisantes.
 * Les seuils sont des paramètres de simulation provisoires, pas des mesures.
 */
export function evaluateVentilation({
  submergenceM,
  speedMps,
  incidenceRad,
  config = {}
}) {
  if (![submergenceM, speedMps, incidenceRad].every(Number.isFinite)) {
    throw new TypeError('Profondeur, vitesse et incidence doivent être finies');
  }
  const onsetDepthM = config.onsetDepthM ?? 0.025;
  const recoveryDepthM = config.recoveryDepthM ?? 0.14;
  const speedStartMps = config.speedStartMps ?? 4;
  const speedFullMps = config.speedFullMps ?? 10;
  const incidenceStartRad = config.incidenceStartRad ?? 4 * Math.PI / 180;
  const incidenceFullRad = config.incidenceFullRad ?? 14 * Math.PI / 180;
  const maxSeverity = config.maxSeverity ?? 0.68;
  const dragPenalty = config.dragPenalty ?? 0.45;

  if (!(recoveryDepthM > onsetDepthM) || !(speedFullMps > speedStartMps) ||
      !(incidenceFullRad > incidenceStartRad) || maxSeverity < 0 || maxSeverity > 1 ||
      dragPenalty < 0) {
    throw new RangeError('Configuration de ventilation incohérente');
  }

  const shallow = 1 - smoothstep(onsetDepthM, recoveryDepthM, Math.max(0, submergenceM));
  const speedFactor = smoothstep(speedStartMps, speedFullMps, Math.max(0, speedMps));
  const incidenceFactor = smoothstep(incidenceStartRad, incidenceFullRad, Math.abs(incidenceRad));
  const severity = maxSeverity * shallow * speedFactor * incidenceFactor;
  return {
    severity,
    liftFactor: 1 - severity,
    dragMultiplier: 1 + severity * dragPenalty
  };
}
