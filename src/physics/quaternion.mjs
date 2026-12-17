import { cross, add, scale, vec3 } from './vector.mjs';

export const identityQuaternion = () => ({ x: 0, y: 0, z: 0, w: 1 });

export function normalizeQuaternion(q) {
  const n = Math.hypot(q.x, q.y, q.z, q.w);
  if (!(n > 1e-12) || !Number.isFinite(n)) return identityQuaternion();
  return { x: q.x/n, y: q.y/n, z: q.z/n, w: q.w/n };
}

export const conjugateQuaternion = q => ({ x: -q.x, y: -q.y, z: -q.z, w: q.w });

export function multiplyQuaternion(a, b) {
  return {
    x: a.w*b.x + a.x*b.w + a.y*b.z - a.z*b.y,
    y: a.w*b.y - a.x*b.z + a.y*b.w + a.z*b.x,
    z: a.w*b.z + a.x*b.y - a.y*b.x + a.z*b.w,
    w: a.w*b.w - a.x*b.x - a.y*b.y - a.z*b.z
  };
}

/** Rotation active : transforme un vecteur du repère local vers le repère monde. */
export function rotateVector(qInput, v) {
  const q = normalizeQuaternion(qInput);
  const u = vec3(q.x, q.y, q.z);
  const uv = cross(u, v);
  const uuv = cross(u, uv);
  return add(v, add(scale(uv, 2*q.w), scale(uuv, 2)));
}

/** Rotation inverse : transforme un vecteur monde vers le repère local. */
export function inverseRotateVector(q, v) {
  return rotateVector(conjugateQuaternion(normalizeQuaternion(q)), v);
}

/** Intégration de q avec une vitesse angulaire exprimée dans le repère monde. */
export function integrateWorldAngularVelocity(q, omegaWorld, dt) {
  const omega = { x: omegaWorld.x, y: omegaWorld.y, z: omegaWorld.z, w: 0 };
  const derivative = multiplyQuaternion(omega, normalizeQuaternion(q));
  return normalizeQuaternion({
    x: q.x + 0.5*derivative.x*dt,
    y: q.y + 0.5*derivative.y*dt,
    z: q.z + 0.5*derivative.z*dt,
    w: q.w + 0.5*derivative.w*dt
  });
}
