import { STANDARD_GRAVITY } from './constants.mjs';
import { add, scale, vec3, cross } from './vector.mjs';
import { inverseRotateVector, rotateVector, integrateWorldAngularVelocity, normalizeQuaternion } from './quaternion.mjs';

const validatePositive = (value, label) => {
  if (!(value > 0) || !Number.isFinite(value)) throw new RangeError(label + ' doit être positif et fini');
};

/**
 * Corps rigide. inertiaKgM2 est la diagonale du tenseur dans le repère local
 * du corps. orientation est le quaternion actif local -> monde (x,y,z,w).
 * angularVelocity, force et torque sont exprimés dans le repère monde.
 */
export function createRigidBody({
  massKg,
  inertiaKgM2,
  position = vec3(),
  velocity = vec3(),
  orientation = { x: 0, y: 0, z: 0, w: 1 },
  angularVelocity = vec3()
}) {
  validatePositive(massKg, 'La masse');
  for (const axis of ['x', 'y', 'z']) validatePositive(inertiaKgM2?.[axis], 'L’inertie ' + axis);
  return {
    massKg,
    inertiaKgM2: { x: inertiaKgM2.x, y: inertiaKgM2.y, z: inertiaKgM2.z },
    position: { ...position },
    velocity: { ...velocity },
    orientation: normalizeQuaternion(orientation),
    angularVelocity: { ...angularVelocity }
  };
}

/**
 * Euler semi-implicite avec tenseur d'inertie diagonal dans le corps.
 * Résout I·alpha = torque - omega × (I·omega) dans le repère local,
 * puis transforme l'accélération angulaire dans le monde.
 */
export function integrateRigidBody(body, { force = vec3(), torque = vec3() } = {}, dt) {
  validatePositive(dt, 'Le pas de temps');
  const acceleration = scale(force, 1 / body.massKg);
  const velocity = add(body.velocity, scale(acceleration, dt));
  const position = add(body.position, scale(velocity, dt));

  const omegaLocal = inverseRotateVector(body.orientation, body.angularVelocity);
  const torqueLocal = inverseRotateVector(body.orientation, torque);
  const inertiaOmega = vec3(
    body.inertiaKgM2.x * omegaLocal.x,
    body.inertiaKgM2.y * omegaLocal.y,
    body.inertiaKgM2.z * omegaLocal.z
  );
  const gyroscopic = cross(omegaLocal, inertiaOmega);
  const alphaLocal = vec3(
    (torqueLocal.x - gyroscopic.x) / body.inertiaKgM2.x,
    (torqueLocal.y - gyroscopic.y) / body.inertiaKgM2.y,
    (torqueLocal.z - gyroscopic.z) / body.inertiaKgM2.z
  );
  const angularAcceleration = rotateVector(body.orientation, alphaLocal);
  const angularVelocity = add(body.angularVelocity, scale(angularAcceleration, dt));
  const orientation = integrateWorldAngularVelocity(body.orientation, angularVelocity, dt);

  return { ...body, position, velocity, angularVelocity, orientation };
}

export function gravityForce(massKg, gravity = STANDARD_GRAVITY) {
  validatePositive(massKg, 'La masse');
  if (!(gravity >= 0) || !Number.isFinite(gravity)) throw new RangeError('Gravité invalide');
  return vec3(0, -massKg * gravity, 0);
}
