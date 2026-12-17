import { add, scale, vec3 } from './vector.mjs';

export const DEFAULT_PUMP_PARAMETERS = Object.freeze({
  salveIntervalMax: 0.8,
  salveIntervalMin: 0.22,
  coupsParSalve: 3,
  coupsMaxSalve: 4,
  pousseeCoup: 0.44,
  forcePremierCoup: 0.7,
  forceTropLong: 0.35,
  pousseeTropVite: 0.02,
  perfectIntervalMin: 0.30,
  perfectIntervalMax: 0.45,
  perfectBonus: 1.05,
  energieParCoup: 0.024,
  energieTropVite: 0.040,
  seuilJambesLourdes: 0.15,
  forceJambesLourdes: 0.30,
  rechargeVague: 0.12,
  reposAvantRecharge: 1.5
});

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smoothstep = x => x * x * (3 - 2 * x);

/**
 * Reproduit le rythme de pompage V2 : salves, premier coup atténué,
 * coups trop rapides/longs, bonus parfait et fatigue.
 * Le résultat est un incrément de vitesse longitudinale, jamais une force verticale.
 */
export function evaluatePumpStroke({
  intervalSeconds,
  burstIndex,
  energy,
  timeInStateSeconds = 0,
  startGlideSeconds = 0,
  parameters = {},
  workModel = null
}) {
  const p = { ...DEFAULT_PUMP_PARAMETERS, ...parameters };
  if (![intervalSeconds, burstIndex, energy, timeInStateSeconds, startGlideSeconds].every(Number.isFinite)) {
    throw new TypeError('Paramètres de pompage finis requis');
  }
  if (intervalSeconds < 0 || burstIndex < 1 || !Number.isInteger(burstIndex) ||
      energy < 0 || energy > 1 || timeInStateSeconds < 0 || startGlideSeconds < 0) {
    throw new RangeError('État de pompage hors limites');
  }

  let burst = intervalSeconds > p.salveIntervalMax ? 1 : burstIndex;
  let rhythm = 'salve';
  let push = p.pousseeCoup;
  let energyCost = p.energieParCoup;

  if (intervalSeconds < p.salveIntervalMin) {
    rhythm = 'vite';
    push = p.pousseeTropVite;
    energyCost = p.energieTropVite;
  } else if (burst > p.coupsMaxSalve) {
    rhythm = 'long';
    push *= p.forceTropLong;
    energyCost = p.energieTropVite;
  } else if (burst === 1) {
    push *= p.forcePremierCoup;
  }

  const perfect = rhythm === 'salve' && burst >= 2 && burst <= p.coupsParSalve &&
    intervalSeconds >= p.perfectIntervalMin && intervalSeconds <= p.perfectIntervalMax &&
    timeInStateSeconds >= startGlideSeconds;
  if (perfect) push *= p.perfectBonus;

  const fatigueT = clamp(energy / p.seuilJambesLourdes, 0, 1);
  const legStrength = p.forceJambesLourdes + (1 - p.forceJambesLourdes) * smoothstep(fatigueT);
  let deltaSpeedMps = push * legStrength;
  let mechanicalWorkJ = null;
  let transferredWorkJ = null;
  if (workModel) {
    const { effectiveMassKg, forwardSpeedMps, strokeWorkJ = 120, efficiency = 0.55, maxDeltaSpeedMps = 0.32 } = workModel;
    if (![effectiveMassKg, forwardSpeedMps, strokeWorkJ, efficiency, maxDeltaSpeedMps].every(Number.isFinite) ||
        effectiveMassKg <= 0 || forwardSpeedMps < 0 || strokeWorkJ < 0 || efficiency < 0 || efficiency > 1 || maxDeltaSpeedMps <= 0) {
      throw new RangeError('Modèle de travail mécanique invalide');
    }
    const effortRatio = clamp((push * legStrength) / (p.pousseeCoup * p.perfectBonus), 0, 1);
    mechanicalWorkJ = strokeWorkJ * effortRatio;
    transferredWorkJ = mechanicalWorkJ * efficiency;
    const workBasedDelta = Math.sqrt(forwardSpeedMps ** 2 + 2 * transferredWorkJ / effectiveMassKg) - forwardSpeedMps;
    deltaSpeedMps = Math.min(maxDeltaSpeedMps, Math.max(0, workBasedDelta));
  }
  return {
    burst,
    rhythm,
    perfect,
    legStrength,
    deltaSpeedMps,
    mechanicalWorkJ,
    transferredWorkJ,
    model: workModel ? 'work-based-provisional' : 'legacy-tuning',
    energyCost,
    energyAfter: Math.max(0, energy - energyCost)
  };
}

/** Applique uniquement l'impulsion longitudinale : aucune portance artificielle n'est ajoutée. */
export function applyPumpVelocityImpulse(body, headingRad, stroke) {
  if (!Number.isFinite(headingRad) || !Number.isFinite(stroke?.deltaSpeedMps)) {
    throw new TypeError('Cap et incrément de vitesse finis requis');
  }
  const forward = vec3(Math.cos(headingRad), 0, Math.sin(headingRad));
  return {
    ...body,
    velocity: add(body.velocity, scale(forward, stroke.deltaSpeedMps))
  };
}

/** Récupération de l'énergie uniquement après une vraie période de repos sur la vague. */
export function recoverPumpEnergy({
  energy,
  dt,
  secondsSinceLastPump,
  onCatchableWave,
  parameters = {}
}) {
  const p = { ...DEFAULT_PUMP_PARAMETERS, ...parameters };
  if (![energy, dt, secondsSinceLastPump].every(Number.isFinite) ||
      energy < 0 || energy > 1 || dt < 0 || secondsSinceLastPump < 0) {
    throw new RangeError('État de récupération invalide');
  }
  if (!onCatchableWave || secondsSinceLastPump < p.reposAvantRecharge) return energy;
  return Math.min(1, energy + p.rechargeVague * dt);
}
