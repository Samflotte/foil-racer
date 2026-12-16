import { STANDARD_GRAVITY, WATER_DENSITY } from './constants.mjs';
import { add, length, normalize, projectPerpendicular, scale, vec3 } from './vector.mjs';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

// Profil analytique provisoire : paramètres de calibration, pas des données mesurées.
export const PROVISIONAL_POLAR = Object.freeze({
  liftSlopePerRad: 5.2,
  zeroLiftAngleRad: 0,
  maxLiftCoefficient: 1.1,
  stallStartRad: 12 * Math.PI / 180,
  stallEndRad: 22 * Math.PI / 180,
  postStallLiftRatio: 0.55,
  cd0: 0.012,
  inducedDragFactor: 0.045,
  stalledDrag: 0.8
});

/**
 * Convention du noyau : Y est vertical vers le haut ; velocity est la vitesse
 * de l'aile dans le référentiel de l'eau ; normal pointe vers le côté porteur.
 * angleRad est fourni par le calcul d'incidence, avec signe cohérent avec normal.
 */
export function evaluatePolar(angleRad, polar = PROVISIONAL_POLAR) {
  if (!Number.isFinite(angleRad)) throw new TypeError('Incidence finie requise');
  const a = angleRad - polar.zeroLiftAngleRad;
  const sign = Math.sign(a) || 1;
  const aa = Math.abs(a);
  const attached = Math.min(polar.liftSlopePerRad * aa, polar.maxLiftCoefficient);
  const stall = smooth(polar.stallStartRad, polar.stallEndRad, aa);
  const cl = sign * (attached + (polar.maxLiftCoefficient * polar.postStallLiftRatio - attached) * stall);
  const cd = polar.cd0 + polar.inducedDragFactor * cl * cl + polar.stalledDrag * stall * stall;
  return { cl, cd, stall };
}

export function calculateFoilForces({
  velocity = vec3(),
  normal = vec3(0, 1, 0),
  areaM2,
  angleRad,
  density = WATER_DENSITY.sea,
  immersion = 1,
  polar = PROVISIONAL_POLAR
}) {
  if (!(areaM2 > 0) || !(density > 0)) throw new RangeError('Surface et densité doivent être positives');
  if (!Number.isFinite(immersion)) throw new TypeError('Immersion finie requise');
  const wet = clamp(immersion, 0, 1);
  const speed = length(velocity);
  if (speed < 1e-8 || wet === 0) {
    return { force: vec3(), lift: 0, drag: 0, dynamicPressure: 0, speed, coefficients: { cl: 0, cd: 0, stall: 0 } };
  }

  const flow = normalize(velocity);
  const n = normalize(normal);
  if (length(n) < 1e-8) throw new RangeError('La normale de l’aile ne peut pas être nulle');

  // La portance est perpendiculaire au flux et orientée par la normale.
  let liftDir = normalize(projectPerpendicular(n, flow));
  if (length(liftDir) < 1e-8) {
    throw new RangeError('Normale parallèle au flux : direction de portance indéfinie');
  }

  const coefficients = evaluatePolar(angleRad, polar);
  const dynamicPressure = 0.5 * density * speed * speed;
  const lift = dynamicPressure * areaM2 * coefficients.cl * wet;
  const drag = dynamicPressure * areaM2 * coefficients.cd * wet;
  return {
    force: add(scale(liftDir, lift), scale(flow, -drag)),
    lift,
    drag,
    dynamicPressure,
    speed,
    coefficients
  };
}

export function calculateWeight(massKg, gravity = STANDARD_GRAVITY) {
  if (!(massKg > 0) || !Number.isFinite(massKg)) throw new RangeError('Masse positive et finie requise');
  if (!(gravity >= 0) || !Number.isFinite(gravity)) throw new RangeError('Gravité positive ou nulle requise');
  return vec3(0, -massKg * gravity, 0);
}
