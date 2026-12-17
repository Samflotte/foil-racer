import { calculateFoilForces, calculateWeight } from './aerofoil.mjs';
import { deriveFoilKinematics } from './foil-kinematics.mjs';
import { add, cross, length, scale, subtract, vec3 } from './vector.mjs';
import { rotateVector } from './quaternion.mjs';
import { sampleFoilImmersion } from './immersion.mjs';
import { evaluateWaterContacts } from './water-contact.mjs';

/** Vitesse locale d'un point d'un corps rigide : v + omega × r. */
export function velocityAtWorldPoint(body, pointM) {
  const r = subtract(pointM, body.position);
  return add(body.velocity, cross(body.angularVelocity, r));
}

/**
 * Calcule les forces hydrodynamiques d'un élément porteur.
 * Axes et position sont déjà exprimés dans le référentiel monde.
 * L'orientation du corps doit donc être appliquée par l'appelant.
 */
export function evaluateFoilElement({ body, element, waterVelocity = vec3(), density, surfaceHeightAt, waterField, timeSeconds = 0 }) {
  const pointVelocity = velocityAtWorldPoint(body, element.positionM);
  const localWaterVelocity = waterField
    ? waterField.velocityAt(element.positionM.x, element.positionM.y, element.positionM.z, timeSeconds)
    : waterVelocity;
  const localSurfaceHeightAt = surfaceHeightAt ?? (waterField
    ? (x, z) => waterField.heightAt(x, z, timeSeconds)
    : undefined);
  const kinematics = deriveFoilKinematics({
    foilVelocity: pointVelocity,
    waterVelocity: localWaterVelocity,
    chordAxis: element.chordAxis,
    spanAxis: element.spanAxis
  });
  const immersionDetails = localSurfaceHeightAt && element.chordM > 0 && element.spanM > 0
    ? sampleFoilImmersion({
      positionM: element.positionM,
      chordAxis: element.chordAxis,
      spanAxis: element.spanAxis,
      chordM: element.chordM,
      spanM: element.spanM,
      surfaceHeightAt: localSurfaceHeightAt,
      chordSamples: element.chordSamples ?? 3,
      spanSamples: element.spanSamples ?? 7,
      transitionDepthM: element.immersionTransitionDepthM ?? 0.035
    })
    : null;
  const immersion = immersionDetails?.wetFraction ?? element.immersion ?? 1;
  const result = calculateFoilForces({
    velocity: kinematics.foilVelocityRelativeWater,
    normal: kinematics.normal,
    areaM2: element.areaM2,
    angleRad: kinematics.incidenceRad,
    density: density ?? element.density,
    immersion,
    polar: element.polar
  });
  return {
    name: element.name ?? 'foil-element',
    positionM: { ...element.positionM },
    pointVelocity,
    waterVelocity: localWaterVelocity,
    kinematics,
    immersionDetails,
    ...result
  };
}

/** Traînée simplifiée d'un mât ou fuselage, sans portance. */
export function evaluateDragSurface({ body, surface, waterVelocity = vec3(), density = 1025, waterField, timeSeconds = 0 }) {
  if (!(surface.projectedAreaM2 > 0) || !Number.isFinite(surface.projectedAreaM2)) {
    throw new RangeError('Surface projetée positive requise');
  }
  if (!(surface.dragCoefficient >= 0) || !Number.isFinite(surface.dragCoefficient)) {
    throw new RangeError('Coefficient de traînée invalide');
  }
  const pointVelocity = velocityAtWorldPoint(body, surface.positionM);
  const localWaterVelocity = waterField
    ? waterField.velocityAt(surface.positionM.x, surface.positionM.y, surface.positionM.z, timeSeconds)
    : waterVelocity;
  const relative = subtract(pointVelocity, localWaterVelocity);
  const speed = length(relative);
  const drag = speed < 1e-8
    ? vec3()
    : scale(relative, -0.5 * density * speed * surface.projectedAreaM2 * surface.dragCoefficient);
  return { name: surface.name ?? 'drag-surface', pointVelocity, waterVelocity: localWaterVelocity, speed, force: drag };
}

/**
 * Bilan instantané de l'ensemble foil : aile avant, stabilisateur,
 * traînée mât/fuselage et poids. Les paramètres de chaque élément restent
 * indépendants ; aucune dimension non documentée n'est inventée ici.
 */
export function evaluateFoilAssembly({
  body,
  frontWing,
  stabilizer,
  dragSurfaces = [],
  waterVelocity = vec3(),
  density = 1025,
  gravity = 9.80665,
  surfaceHeightAt,
  waterField,
  timeSeconds = 0,
  waterContactSamples = []
}) {
  const elements = [];
  const total = { force: vec3(), torque: vec3(), contributions: 0 };
  const addAt = (force, point) => {
    total.force = add(total.force, force);
    total.torque = add(total.torque, cross(subtract(point, body.position), force));
    total.contributions += 1;
  };

  for (const element of [frontWing, stabilizer].filter(Boolean)) {
    const result = evaluateFoilElement({ body, element, waterVelocity, density, surfaceHeightAt, waterField, timeSeconds });
    elements.push(result);
    addAt(result.force, element.positionM);
  }
  const dragResults = dragSurfaces.map(surface => {
    const result = evaluateDragSurface({ body, surface, waterVelocity, density, waterField, timeSeconds });
    elements.push(result);
    addAt(result.force, surface.positionM);
    return result;
  });

  const waterContacts = evaluateWaterContacts({
    body, samples: waterContactSamples, waterField, waterVelocity, density, gravity, timeSeconds
  });
  total.force = add(total.force, waterContacts.force);
  total.torque = add(total.torque, waterContacts.torque);
  const weight = calculateWeight(body.massKg, gravity);
  total.force = add(total.force, weight);
  total.contributions += 1;

  return {
    force: total.force,
    torque: total.torque,
    weight,
    elements,
    dragSurfaces: dragResults,
    waterContacts,
    contributions: total.contributions
  };
}


/**
 * Transforme la géométrie d'un élément défini dans le repère local du corps
 * vers le monde. La position locale est relative au centre de masse.
 */
export function transformFoilElementToWorld(body, element) {
  return {
    ...element,
    positionM: add(body.position, rotateVector(body.orientation, element.positionM)),
    chordAxis: rotateVector(body.orientation, element.chordAxis),
    spanAxis: rotateVector(body.orientation, element.spanAxis)
  };
}

/** Variante d'assemblage : géométrie de toutes les pièces exprimée en repère corps. */
export function evaluateFoilAssemblyLocal({
  body,
  frontWing,
  stabilizer,
  dragSurfaces = [],
  waterVelocity = vec3(),
  density = 1025,
  gravity = 9.80665,
  surfaceHeightAt,
  waterField,
  timeSeconds = 0,
  waterContactSamples = []
}) {
  const worldBody = body;
  const toWorldDrag = surface => ({
    ...surface,
    positionM: add(body.position, rotateVector(body.orientation, surface.positionM))
  });
  return evaluateFoilAssembly({
    body: worldBody,
    frontWing: frontWing ? transformFoilElementToWorld(body, frontWing) : undefined,
    stabilizer: stabilizer ? transformFoilElementToWorld(body, stabilizer) : undefined,
    dragSurfaces: dragSurfaces.map(toWorldDrag),
    waterVelocity,
    density,
    gravity,
    surfaceHeightAt,
    waterField,
    timeSeconds,
    waterContactSamples
  });
}
