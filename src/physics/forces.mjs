import { add, cross, subtract, vec3 } from './vector.mjs';

/** Crée un bilan de forces et de moments autour du centre de gravité. */
export function createForceMomentAccumulator() {
  return { force: vec3(), torque: vec3(), contributions: 0 };
}

/**
 * Ajoute une force appliquée en un point du référentiel monde.
 * position et centerOfMass sont dans le même référentiel et en mètres.
 */
export function addForceAtPoint(accumulator, force, position, centerOfMass) {
  accumulator.force = add(accumulator.force, force);
  accumulator.torque = add(accumulator.torque, cross(subtract(position, centerOfMass), force));
  accumulator.contributions += 1;
  return accumulator;
}

/** Ajoute une force dont le point d'application est le centre de gravité. */
export function addCentralForce(accumulator, force) {
  accumulator.force = add(accumulator.force, force);
  accumulator.contributions += 1;
  return accumulator;
}

/** Retourne un bilan indépendant, sans exposer l'accumulateur mutable. */
export function resolveForces(accumulator) {
  return {
    force: { ...accumulator.force },
    torque: { ...accumulator.torque },
    contributions: accumulator.contributions
  };
}
