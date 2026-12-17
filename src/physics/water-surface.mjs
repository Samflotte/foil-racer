import { add, normalize, scale, vec3 } from './vector.mjs';

const TAU = 2 * Math.PI;
const finite = value => Number.isFinite(value);

/**
 * Champ de vagues linéaires en eau profonde, destiné au prototype V3.
 * Chaque vague : amplitudeM, wavelengthM, directionX/Z, phaseRad.
 * Les vitesses orbitales sont évaluées sous la surface moyenne y=0.
 */
export function createWaveField({
  waves = [],
  currentVelocity = vec3(),
  gravity = 9.80665,
  meanLevelM = 0
} = {}) {
  if (!(gravity > 0) || !finite(gravity)) throw new RangeError('Gravité positive requise');
  if (!finite(meanLevelM)) throw new TypeError('Niveau moyen fini requis');

  const components = waves.map((wave, index) => {
    const amplitudeM = wave.amplitudeM ?? 0;
    const wavelengthM = wave.wavelengthM;
    if (!(amplitudeM >= 0) || !finite(amplitudeM)) throw new RangeError('Amplitude invalide');
    if (!(wavelengthM > 0) || !finite(wavelengthM)) throw new RangeError('Longueur d’onde positive requise');
    const direction = normalize(vec3(wave.directionX ?? 1, 0, wave.directionZ ?? 0));
    if (Math.hypot(direction.x, direction.z) < 1e-8) throw new RangeError('Direction de vague non nulle requise');
    const k = TAU / wavelengthM;
    return {
      amplitudeM,
      directionX: direction.x,
      directionZ: direction.z,
      k,
      omega: Math.sqrt(gravity * k),
      phaseRad: wave.phaseRad ?? 0,
      id: index
    };
  });

  const phaseAt = (component, x, z, timeSeconds) =>
    component.k * (component.directionX * x + component.directionZ * z)
    - component.omega * timeSeconds + component.phaseRad;

  const heightAt = (x, z, timeSeconds = 0) => {
    let height = meanLevelM;
    for (const wave of components) height += wave.amplitudeM * Math.sin(phaseAt(wave, x, z, timeSeconds));
    return height;
  };

  const sample = (x, y, z, timeSeconds = 0) => {
    if (![x, y, z, timeSeconds].every(finite)) throw new TypeError('Position et temps doivent être finis');
    let height = meanLevelM;
    let slopeX = 0;
    let slopeZ = 0;
    let velocity = { ...currentVelocity };

    for (const wave of components) {
      const phase = phaseAt(wave, x, z, timeSeconds);
      const sin = Math.sin(phase);
      const cos = Math.cos(phase);
      const amplitude = wave.amplitudeM;
      height += amplitude * sin;
      const slope = amplitude * wave.k * cos;
      slopeX += slope * wave.directionX;
      slopeZ += slope * wave.directionZ;

      // Théorie linéaire : décroissance exponentielle avec la profondeur.
      const depthFactor = Math.exp(Math.max(-20, Math.min(0, wave.k * (y - meanLevelM))));
      const orbitalSpeed = amplitude * wave.omega * depthFactor * cos;
      velocity = add(velocity, vec3(
        orbitalSpeed * wave.directionX,
        amplitude * wave.omega * depthFactor * sin,
        orbitalSpeed * wave.directionZ
      ));
    }

    return {
      heightM: height,
      normal: normalize(vec3(-slopeX, 1, -slopeZ)),
      velocity,
      slopeX,
      slopeZ
    };
  };

  return {
    heightAt,
    sample,
    velocityAt: (x, y, z, timeSeconds = 0) => sample(x, y, z, timeSeconds).velocity,
    normalAt: (x, z, timeSeconds = 0) => sample(x, meanLevelM, z, timeSeconds).normal,
    meanLevelM,
    waveCount: components.length
  };
}
