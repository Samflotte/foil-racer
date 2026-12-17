import { multiplyQuaternion, rotateVector } from './quaternion.mjs';
import { vec3 } from './vector.mjs';

const headingQuaternion = heading => {
  const yaw = Math.PI / 2 - heading;
  return { x: 0, y: Math.sin(yaw / 2), z: 0, w: Math.cos(yaw / 2) };
};
const pitchQuaternion = pitch => ({ x: Math.sin(pitch/2), y: 0, z: 0, w: Math.cos(pitch/2) });
const rollQuaternion = roll => ({ x: 0, y: 0, z: Math.sin(roll/2), w: Math.cos(roll/2) });

/**
 * Adaptateur de données entre l'état de course V2 et le corps rigide V3.
 * Il ne remplace pas encore updateRider : l'intégration au jeu doit rester
 * derrière un drapeau tant que les polaires et le contrôle ne sont pas calibrés.
 */
export function gameRiderToRigidBody(rider, {
  massKg = 81,
  inertiaKgM2,
  boardHeightOffsetM = 0.03
} = {}) {
  if (!rider || !inertiaKgM2) throw new TypeError('Rider et inertie mesurée/configurée requis');
  const values = [rider.x, rider.z, rider.heading, rider.speed, rider.height, rider.waterY, boardHeightOffsetM];
  if (!values.every(Number.isFinite) || !(massKg > 0)) throw new RangeError('État rider invalide');
  const orientation = multiplyQuaternion(
    headingQuaternion(rider.heading),
    multiplyQuaternion(pitchQuaternion(rider.boardPitch ?? 0), rollQuaternion(rider.boardRoll ?? 0))
  );
  return {
    massKg,
    inertiaKgM2: { ...inertiaKgM2 },
    position: vec3(rider.x, rider.waterY + boardHeightOffsetM + rider.height + (rider.jumpY ?? 0), rider.z),
    velocity: vec3(Math.cos(rider.heading) * rider.speed, rider.heightVel ?? 0, Math.sin(rider.heading) * rider.speed),
    angularVelocity: rider.angularVelocity ? { ...rider.angularVelocity } : vec3(),
    orientation
  };
}

/** Convertit un état V3 en champs V2, sans toucher aux autres propriétés du rider. */
export function rigidBodyToGameRider(body, rider, {
  waterHeightM,
  boardHeightOffsetM = 0.03
} = {}) {
  if (!body?.position || !body?.velocity || !body?.orientation || !rider ||
      !Number.isFinite(waterHeightM) || !Number.isFinite(boardHeightOffsetM)) {
    throw new TypeError('Corps, rider et niveau d’eau requis');
  }
  const forward = rotateVector(body.orientation, vec3(0, 0, 1));
  const q = body.orientation;
  const horizontalSpeed = Math.hypot(body.velocity.x, body.velocity.z);
  const heading = horizontalSpeed > 1e-8
    ? Math.atan2(body.velocity.z, body.velocity.x)
    : Math.atan2(forward.z, forward.x);
  // Extraction exacte des angles de l'ordre YXZ utilisé par le plateau Three.js.
  const pitch = Math.asin(Math.max(-1, Math.min(1, 2 * (q.w * q.x - q.y * q.z))));
  const roll = Math.atan2(2 * (q.x * q.y + q.z * q.w), 1 - 2 * (q.x * q.x + q.z * q.z));
  return {
    ...rider,
    x: body.position.x,
    z: body.position.z,
    heading,
    speed: horizontalSpeed,
    height: body.position.y - waterHeightM - boardHeightOffsetM - (rider.jumpY ?? 0),
    heightVel: body.velocity.y,
    boardPitch: pitch,
    boardRoll: roll,
    angularVelocity: { ...body.angularVelocity }
  };
}
