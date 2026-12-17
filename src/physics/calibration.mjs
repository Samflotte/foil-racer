import { STANDARD_GRAVITY, WATER_DENSITY } from './constants.mjs';

/** Coefficient de portance requis pour équilibrer le poids à vitesse donnée. */
export function requiredLiftCoefficient({
  massKg, areaM2, speedMps, density = WATER_DENSITY.sea, gravity = STANDARD_GRAVITY
}) {
  validate(massKg, areaM2, density, gravity);
  if (!(speedMps > 0) || !Number.isFinite(speedMps)) throw new RangeError('Vitesse positive requise');
  return (massKg * gravity) / (0.5 * density * speedMps * speedMps * areaM2);
}

/** Vitesse théorique nécessaire pour équilibrer le poids avec un CL donné. */
export function requiredSpeedForLift({
  massKg, areaM2, liftCoefficient, density = WATER_DENSITY.sea, gravity = STANDARD_GRAVITY
}) {
  validate(massKg, areaM2, density, gravity);
  if (!(liftCoefficient > 0) || !Number.isFinite(liftCoefficient)) throw new RangeError('CL positif requis');
  return Math.sqrt((2 * massKg * gravity) / (density * areaM2 * liftCoefficient));
}

function validate(massKg, areaM2, density, gravity) {
  if (!(massKg > 0) || !Number.isFinite(massKg)) throw new RangeError('Masse positive requise');
  if (!(areaM2 > 0) || !Number.isFinite(areaM2)) throw new RangeError('Surface positive requise');
  if (!(density > 0) || !Number.isFinite(density)) throw new RangeError('Densité positive requise');
  if (!(gravity > 0) || !Number.isFinite(gravity)) throw new RangeError('Gravité positive requise');
}
