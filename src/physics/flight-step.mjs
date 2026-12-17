import { evaluateFoilAssemblyLocal } from './foil-system.mjs';
import { integrateRigidBody } from './rigid-body.mjs';
import { scale } from './vector.mjs';

/**
 * Un pas de vol libre 6-DOF. Les forces dépendent de l'état courant ; la
 * vitesse horizontale et la hauteur ne sont jamais imposées par ce module.
 * Une surface d'eau peut être fournie pour calculer l'immersion spatialement.
 */
export function stepFoilFlight({
  body,
  frontWing,
  stabilizer,
  dragSurfaces = [],
  waterVelocity,
  density = 1025,
  gravity = 9.80665,
  surfaceHeightAt,
  waterField,
  timeSeconds = 0,
  waterContactSamples = [],
  dt
}) {
  const loads = evaluateFoilAssemblyLocal({
    body, frontWing, stabilizer, dragSurfaces, waterVelocity, density, gravity, surfaceHeightAt, waterField, timeSeconds, waterContactSamples
  });
  const nextBody = integrateRigidBody(body, {
    force: loads.force,
    torque: loads.torque
  }, dt);
  return {
    body: nextBody,
    loads,
    linearAcceleration: scale(loads.force, 1 / body.massKg)
  };
}
