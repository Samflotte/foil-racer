import { STANDARD_GRAVITY } from './constants.mjs';
import { add, scale, vec3 } from './vector.mjs';

const normalizeQuaternion = q => {
  const n = Math.hypot(q.x, q.y, q.z, q.w);
  if (!(n > 1e-12)) return { x: 0, y: 0, z: 0, w: 1 };
  return { x: q.x / n, y: q.y / n, z: q.z / n, w: q.w / n };
};

const multiplyQuaternion = (a, b) => ({
  x: a.w*b.x + a.x*b.w + a.y*b.z - a.z*b.y,
  y: a.w*b.y - a.x*b.z + a.y*b.w + a.z*b.x,
  z: a.w*b.z + a.x*b.y - a.y*b.x + a.z*b.w,
  w: a.w*b.w - a.x*b.x - a.y*b.y - a.z*b.z
});

const validatePositive = (value, label) => {
  if (!(value > 0) || !Number.isFinite(value)) throw new RangeError(label + ' doit être positif et fini');
};

/** Crée un état de corps rigide. Inerties diagonales exprimées en kg.m². */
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
 * Intégration semi-implicite d'Euler, stable pour le pas fixe court du jeu.
 * force et torque sont exprimés dans le référentiel monde. Les inerties
 * diagonales sont ici une approximation monde-alignée (pas encore tenseur complet).
 */
export function integrateRigidBody(body, { force = vec3(), torque = vec3() } = {}, dt) {
  validatePositive(dt, 'Le pas de temps');
  const acceleration = scale(force, 1 / body.massKg);
  const velocity = add(body.velocity, scale(acceleration, dt));
  const position = add(body.position, scale(velocity, dt));

  const angularAcceleration = vec3(
    torque.x / body.inertiaKgM2.x,
    torque.y / body.inertiaKgM2.y,
    torque.z / body.inertiaKgM2.z
  );
  const angularVelocity = add(body.angularVelocity, scale(angularAcceleration, dt));
  const omega = { x: angularVelocity.x, y: angularVelocity.y, z: angularVelocity.z, w: 0 };
  const qDot = multiplyQuaternion(omega, body.orientation);
  const orientation = normalizeQuaternion({
    x: body.orientation.x + 0.5 * qDot.x * dt,
    y: body.orientation.y + 0.5 * qDot.y * dt,
    z: body.orientation.z + 0.5 * qDot.z * dt,
    w: body.orientation.w + 0.5 * qDot.w * dt
  });

  return { ...body, position, velocity, angularVelocity, orientation };
}

export function gravityForce(massKg, gravity = STANDARD_GRAVITY) {
  validatePositive(massKg, 'La masse');
  if (!(gravity >= 0) || !Number.isFinite(gravity)) throw new RangeError('Gravité invalide');
  return vec3(0, -massKg * gravity, 0);
}
