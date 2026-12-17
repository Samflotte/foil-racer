/**
 * Pose procédurale du rider V3.
 *
 * Produit des angles d'articulation normalisés à partir de l'état de course.
 * Le module reste indépendant du moteur de rendu : aucune hypothèse de
 * squelette Three.js ni aucun changement de physique n'est imposé.
 */
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const smooth = value => {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
};
const finite = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;

/**
 * @param {object} rider Etat de course V2/V3.
 * @param {object} [motion] Intensité de pompe, phase du coup et grab.
 * @returns {object} Angles en radians, poids d'animation entre 0 et 1.
 */
export function deriveRiderAnimationPose(rider, motion = {}) {
  if (!rider || typeof rider !== 'object') throw new TypeError('État rider requis');

  const speed = Math.max(0, finite(rider.speed));
  const pitch = clamp(finite(rider.boardPitch), -0.7, 0.7);
  const roll = clamp(finite(rider.boardRoll), -0.8, 0.8);
  const height = Math.max(0, finite(rider.height) + finite(rider.jumpY));
  const airHeight = Math.max(0, finite(motion.airHeight, finite(rider.jumpY)));
  const heightVel = finite(rider.heightVel);
  const pump = smooth(finite(motion.pumpIntensity));
  const phase = ((finite(motion.pumpPhase) % 1) + 1) % 1;
  const grab = smooth(finite(motion.grab));
  const airborne = motion.airborne === true || (motion.airborne !== false && (rider.state === 'saut' || rider.state === 'vol' || rider.state === 'air' || rider.state === 'jump' || height > 0.16));
  const landing = (rider.state === 'atterrissage' || (airborne && heightVel < 0))
    ? smooth((0.24 - height) / 0.24) * smooth((-heightVel + 0.4) / 0.8)
    : 0;
  const pumping = pump * (1 - grab) * (airborne ? 0.18 : 1);
  const wave = Math.sin(phase * Math.PI * 2);
  const compression = pumping * Math.max(0, wave);
  const extension = pumping * Math.max(0, -wave);
  const airWeight = airborne ? (rider.state === 'vol' ? 1 : smooth(airHeight / 0.55)) : 0;

  return {
    weight: 1,
    airborne: airWeight,
    landing: clamp(landing, 0, 1),
    hips: {
      pitch: clamp(-0.12 - pitch * 0.32 + compression * 0.24 - extension * 0.12, -0.55, 0.45),
      roll: clamp(-roll * 0.42, -0.4, 0.4),
      yaw: clamp(finite(motion.turn) * 0.18, -0.3, 0.3)
    },
    torso: {
      pitch: clamp(-0.08 - pitch * 0.48 - compression * 0.16 + airWeight * 0.12, -0.65, 0.5),
      roll: clamp(-roll * 0.3, -0.3, 0.3),
      yaw: clamp(finite(motion.turn) * 0.12, -0.22, 0.22)
    },
    legs: {
      leftHip: clamp(0.12 + compression * 0.48 + airWeight * 0.22 + grab * 0.08, -0.2, 0.9),
      rightHip: clamp(0.12 + extension * 0.48 + airWeight * 0.16 + grab * 0.08, -0.2, 0.9),
      leftKnee: clamp(0.22 + compression * 0.72 + landing * 0.24, 0.08, 1.25),
      rightKnee: clamp(0.22 + extension * 0.72 + landing * 0.24, 0.08, 1.25),
      ankle: clamp(-pitch * 0.28 + airWeight * 0.08, -0.3, 0.3)
    },
    arms: {
      leftShoulder: clamp(-0.08 - airWeight * 0.28 - grab * 0.12, -0.55, 0.35),
      rightShoulder: clamp(-0.08 - airWeight * 0.28 - grab * 0.12, -0.55, 0.35),
      leftElbow: clamp(0.28 + airWeight * 0.32 + grab * 0.2, 0.08, 1.1),
      rightElbow: clamp(0.28 + airWeight * 0.32 + grab * 0.2, 0.08, 1.1),
      wrist: clamp(grab * 0.18, 0, 0.2)
    },
    board: {
      pitch,
      roll,
      speedFactor: clamp(speed / 18, 0, 1)
    }
  };
}
