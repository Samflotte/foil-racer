import { add, cross, length, scale, subtract, vec3 } from './vector.mjs';
import { rotateVector } from './quaternion.mjs';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/**
 * Forces de flottabilité et de traînée pour des volumes/points de contact
 * définis dans le repère local du corps. Chaque volume est un volume déplacé
 * maximal attribué à l'échantillon ; ce modèle n'invente pas la géométrie.
 */
export function evaluateWaterContacts({
  body,
  samples = [],
  waterField,
  waterVelocity = vec3(),
  density = 1025,
  gravity = 9.80665,
  timeSeconds = 0,
  transitionDepthM = 0.04
}) {
  if (!(density > 0) || !Number.isFinite(density)) throw new RangeError('Densité d’eau positive requise');
  if (!(gravity >= 0) || !Number.isFinite(gravity)) throw new RangeError('Gravité invalide');
  if (!(transitionDepthM > 0) || !Number.isFinite(transitionDepthM)) throw new RangeError('Transition d’immersion invalide');

  const results = [];
  const total = { force: vec3(), torque: vec3() };
  for (const sample of samples) {
    if (!(sample.displacedVolumeM3 >= 0) || !Number.isFinite(sample.displacedVolumeM3)) {
      throw new RangeError('Volume déplacé invalide');
    }
    const positionM = add(body.position, rotateVector(body.orientation, sample.positionM));
    const surfaceHeight = waterField
      ? waterField.heightAt(positionM.x, positionM.z, timeSeconds)
      : (sample.surfaceHeightAt ? sample.surfaceHeightAt(positionM.x, positionM.z) : 0);
    if (!Number.isFinite(surfaceHeight)) throw new TypeError('Hauteur d’eau non finie');
    const depthM = surfaceHeight - positionM.y;
    const immersion = smoothstep(0, transitionDepthM, depthM);
    const buoyancy = vec3(0, density * gravity * sample.displacedVolumeM3 * immersion, 0);

    const pointVelocity = add(body.velocity, cross(body.angularVelocity, subtract(positionM, body.position)));
    const localWaterVelocity = waterField
      ? waterField.velocityAt(positionM.x, positionM.y, positionM.z, timeSeconds)
      : waterVelocity;
    const relative = subtract(pointVelocity, localWaterVelocity);
    const speed = length(relative);
    let drag = vec3();
    if (sample.projectedAreaM2 > 0 && sample.dragCoefficient >= 0 && speed > 1e-8) {
      drag = scale(relative, -0.5 * density * speed * sample.projectedAreaM2 * sample.dragCoefficient * immersion);
    }
    const force = add(buoyancy, drag);
    total.force = add(total.force, force);
    total.torque = add(total.torque, cross(subtract(positionM, body.position), force));
    results.push({
      name: sample.name ?? 'water-contact',
      positionM,
      depthM,
      immersion,
      displacedVolumeM3: sample.displacedVolumeM3,
      buoyancy,
      drag,
      force,
      pointVelocity,
      waterVelocity: localWaterVelocity
    });
  }
  return { ...total, samples: results };
}
