export const PHYSICS_HZ = 60;
export const FIXED_STEP_SECONDS = 1 / PHYSICS_HZ;
export const STANDARD_GRAVITY = 9.80665;
export const WATER_DENSITY = Object.freeze({ fresh: 998.2, sea: 1025 });
export const REFERENCE_MASS_KG = Object.freeze({ rider: 75, board: 3, foil: 3, total: 81 }); // planche et foil : estimations initiales
