import { cross, dot, length, normalize, projectPerpendicular, scale } from './vector.mjs';

/**
 * Cinématique d'une section de foil dans le référentiel monde.
 * Convention : chordAxis pointe du bord d'attaque vers le bord de fuite ;
 * spanAxis fixe le signe de l'incidence ; une incidence positive doit
 * correspondre au côté porteur indiqué par cross(chord, span).
 */
export function calculateRelativeWaterVelocity(foilVelocity, waterVelocity) {
  return {
    x: waterVelocity.x - foilVelocity.x,
    y: waterVelocity.y - foilVelocity.y,
    z: waterVelocity.z - foilVelocity.z
  };
}

/**
 * Déduit l'incidence géométrique à partir de la direction de déplacement
 * du foil et de sa corde. Le signe est déterminé par l'axe d'envergure.
 * Retourne aussi la normale portante, orthogonalisée à la corde.
 */
export function deriveFoilKinematics({ foilVelocity, waterVelocity, chordAxis, spanAxis }) {
  const relativeVelocity = calculateRelativeWaterVelocity(foilVelocity, waterVelocity);
  const foilMotion = scale(relativeVelocity, -1); // vitesse du foil par rapport à l'eau
  const speed = length(foilMotion);
  if (speed < 1e-8) {
    return { speed: 0, incidenceRad: 0, normal: { x: 0, y: 0, z: 0 }, waterVelocityRelativeFoil: relativeVelocity, foilVelocityRelativeWater: { x: 0, y: 0, z: 0 } };
  }

  const chord = normalize(chordAxis);
  if (length(chord) < 1e-8) throw new RangeError('Axe de corde nul');
  const span = normalize(projectPerpendicular(spanAxis, chord));
  if (length(span) < 1e-8) throw new RangeError('Axe d’envergure nul ou parallèle à la corde');

  const motionDir = normalize(foilMotion);
  const incidenceRad = Math.atan2(
    dot(cross(motionDir, chord), span),
    dot(motionDir, chord)
  );
  const normal = normalize(cross(chord, span));
  return { speed, incidenceRad, normal, waterVelocityRelativeFoil: relativeVelocity, foilVelocityRelativeWater: { x: -relativeVelocity.x || 0, y: -relativeVelocity.y || 0, z: -relativeVelocity.z || 0 } };
}
