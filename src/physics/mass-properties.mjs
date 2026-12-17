import { vec3 } from './vector.mjs';

/**
 * Combine les masses et inerties de composants exprimés dans un même repère.
 * Les inerties fournies sont celles de chaque composant autour de son propre COM.
 */
export function combineMassProperties(components) {
  if (!Array.isArray(components) || components.length === 0) {
    throw new RangeError('Au moins un composant est requis');
  }
  let massKg = 0;
  const weighted = vec3();
  for (const component of components) {
    if (!(component.massKg > 0) || !Number.isFinite(component.massKg) ||
        !component.positionM || !['x','y','z'].every(k => Number.isFinite(component.positionM[k]))) {
      throw new RangeError('Masse et position de composant invalides');
    }
    massKg += component.massKg;
    weighted.x += component.massKg * component.positionM.x;
    weighted.y += component.massKg * component.positionM.y;
    weighted.z += component.massKg * component.positionM.z;
  }
  const centerOfMassM = {
    x: weighted.x / massKg, y: weighted.y / massKg, z: weighted.z / massKg
  };
  const inertiaKgM2 = { x: 0, y: 0, z: 0 };
  for (const component of components) {
    const own = component.inertiaKgM2 ?? { x: 0, y: 0, z: 0 };
    if (!['x','y','z'].every(k => Number.isFinite(own[k]) && own[k] >= 0)) {
      throw new RangeError('Inertie propre invalide');
    }
    const dx = component.positionM.x - centerOfMassM.x;
    const dy = component.positionM.y - centerOfMassM.y;
    const dz = component.positionM.z - centerOfMassM.z;
    inertiaKgM2.x += own.x + component.massKg * (dy * dy + dz * dz);
    inertiaKgM2.y += own.y + component.massKg * (dx * dx + dz * dz);
    inertiaKgM2.z += own.z + component.massKg * (dx * dx + dy * dy);
  }
  return { massKg, centerOfMassM, inertiaKgM2 };
}

/** Hypothèses de test (75 + 3 + 3 kg), non mesurées ; remplacer par les masses équipées réelles. */
export const REFERENCE_MASS_COMPONENTS = Object.freeze({
  riderKg: 75,
  boardKg: 3,
  foilKg: 3,
  totalKg: 81
});
