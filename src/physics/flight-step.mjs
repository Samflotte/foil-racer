import { evaluateFoilAssemblyLocal } from './foil-system.mjs';
import { integrateRigidBody } from './rigid-body.mjs';
import { scale, add } from './vector.mjs';
import { evaluateFlightAssist } from './flight-assist.mjs';

/** Pas de vol libre 6-DOF ; l'assistance éventuelle ne fournit que des couples. */
export function stepFoilFlight({
  body, frontWing, stabilizer, dragSurfaces = [], waterVelocity,
  density = 1025, gravity = 9.80665, surfaceHeightAt, waterField,
  timeSeconds = 0, waterContactSamples = [], assist = null, dt
}) {
  const loads = evaluateFoilAssemblyLocal({
    body, frontWing, stabilizer, dragSurfaces, waterVelocity, density,
    gravity, surfaceHeightAt, waterField, timeSeconds, waterContactSamples
  });
  const assistResult = assist ? evaluateFlightAssist({ body, ...assist }) : null;
  const totalTorque = assistResult ? add(loads.torque, assistResult.torque) : loads.torque;
  const nextBody = integrateRigidBody(body, { force: loads.force, torque: totalTorque }, dt);
  return {
    body: nextBody,
    loads,
    assist: assistResult,
    linearAcceleration: scale(loads.force, 1 / body.massKg)
  };
}
