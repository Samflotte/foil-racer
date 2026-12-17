import { inverseRotateVector, rotateVector } from './quaternion.mjs';
import { vec3 } from './vector.mjs';

export const FLIGHT_ASSIST_PRESETS = Object.freeze({
  beginner: Object.freeze({ pitchKp: 150, pitchKd: 55, rollKp: 125, rollKd: 48, maxTorqueNm: 220 }),
  standard: Object.freeze({ pitchKp: 78, pitchKd: 30, rollKp: 65, rollKd: 26, maxTorqueNm: 150 }),
  expert: Object.freeze({ pitchKp: 24, pitchKd: 11, rollKp: 20, rollKd: 9, maxTorqueNm: 70 })
});
const clamp = (x, limit) => Math.max(-limit, Math.min(limit, x));

/**
 * Assistance d'assiette par couple uniquement : elle amortit tangage et roulis,
 * sans imposer vitesse, hauteur ni force verticale.
 * Les gains sont des points de départ à calibrer avec le rider et la géométrie réels.
 */
export function evaluateFlightAssist({
  body,
  level = 'standard',
  targetPitchRad = 0,
  targetRollRad = 0,
  parameters = {}
}) {
  if (!body?.orientation || !body?.angularVelocity) throw new TypeError('État de corps rigide requis');
  if (!Number.isFinite(targetPitchRad) || !Number.isFinite(targetRollRad)) {
    throw new TypeError('Cibles d’assiette finies requises');
  }
  const preset = FLIGHT_ASSIST_PRESETS[level];
  if (!preset) throw new RangeError('Niveau d’assistance inconnu');
  const p = { ...preset, ...parameters };
  if (![p.pitchKp,p.pitchKd,p.rollKp,p.rollKd,p.maxTorqueNm].every(Number.isFinite) ||
      p.pitchKp < 0 || p.pitchKd < 0 || p.rollKp < 0 || p.rollKd < 0 || !(p.maxTorqueNm > 0)) {
    throw new RangeError('Gains d’assistance invalides');
  }

  const forward = rotateVector(body.orientation, vec3(0, 0, 1));
  const up = rotateVector(body.orientation, vec3(0, 1, 0));
  const pitchRad = -Math.atan2(forward.y, Math.hypot(forward.x, forward.z));
  const rollRad = -Math.atan2(up.x, up.y);
  const omegaLocal = inverseRotateVector(body.orientation, body.angularVelocity);
  const pitchTorque = clamp(p.pitchKp * (targetPitchRad - pitchRad) - p.pitchKd * omegaLocal.x, p.maxTorqueNm);
  const rollTorque = clamp(p.rollKp * (targetRollRad - rollRad) - p.rollKd * omegaLocal.z, p.maxTorqueNm);
  const torqueWorld = rotateVector(body.orientation, vec3(pitchTorque, 0, rollTorque));
  return {
    torque: torqueWorld,
    torqueLocal: vec3(pitchTorque, 0, rollTorque),
    pitchRad,
    rollRad,
    level
  };
}
