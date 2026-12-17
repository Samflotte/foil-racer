import { createFixedStepper } from './fixed-step.mjs';
import { stepFoilFlight } from './flight-step.mjs';
import { gameRiderToRigidBody, rigidBodyToGameRider } from './rider-state-adapter.mjs';
import { evaluatePumpStroke, applyPumpVelocityImpulse, recoverPumpEnergy } from './pump-mechanics.mjs';
import { vec3 } from './vector.mjs';

const cloneRider = rider => ({ ...rider });

/**
 * Contrôleur de transition V2 -> V3, désactivé par défaut.
 * La géométrie, les inerties et les volumes de contact doivent être fournis
 * explicitement : aucun coefficient ou point d'application fictif n'est injecté.
 */
export function createV3PilotController({
  rider,
  configuration,
  waterField,
  assistance = 'standard',
  density = 1025,
  gravity = 9.80665,
  stepSeconds = 1 / 60,
  maxSubSteps = 8
}) {
  if (!rider || !configuration || !configuration.inertiaKgM2 ||
      !configuration.frontWing || !waterField) {
    throw new TypeError('Rider, inerties, aile avant et champ d’eau requis');
  }
  const massKg = configuration.massKg ?? 81;
  let currentRider = cloneRider(rider);
  let body = gameRiderToRigidBody(currentRider, {
    massKg,
    inertiaKgM2: configuration.inertiaKgM2,
    boardHeightOffsetM: configuration.boardHeightOffsetM ?? 0.03
  });
  const stepper = createFixedStepper({ stepSeconds, maxSubSteps });
  let energy = Number.isFinite(rider.energy) ? Math.max(0, Math.min(1, rider.energy)) : 1;
  let lastPumpTime = -1e9;
  let burstIndex = 0;
  let timeSeconds = 0;
  let enabled = false;

  function simulateStep(dt) {
    timeSeconds += dt;
    const result = stepFoilFlight({
      body,
      frontWing: configuration.frontWing,
      stabilizer: configuration.stabilizer,
      dragSurfaces: configuration.dragSurfaces ?? [],
      waterField,
      timeSeconds,
      density,
      gravity,
      waterContactSamples: configuration.waterContactSamples ?? [],
      assist: { level: assistance },
      dt
    });
    body = result.body;
    const waterHeightM = waterField.heightAt(body.position.x, body.position.z, timeSeconds);
    currentRider = rigidBodyToGameRider(body, currentRider, {
      waterHeightM,
      boardHeightOffsetM: configuration.boardHeightOffsetM ?? 0.03
    });
  }

  return {
    get enabled() { return enabled; },
    get state() {
      return {
        rider: cloneRider(currentRider),
        body: { ...body, position: { ...body.position }, velocity: { ...body.velocity } },
        energy,
        timeSeconds
      };
    },
    enable() {
      enabled = true;
      return this.state;
    },
    disable() {
      enabled = false;
      stepper.reset();
      return this.state;
    },
    setAssistance(level) {
      if (!['beginner', 'standard', 'expert'].includes(level)) throw new RangeError('Assistance inconnue');
      assistance = level;
    },
    pump({ intervalSeconds, timeInStateSeconds = 0, startGlideSeconds = 0 }) {
      if (!enabled) return { applied: false, reason: 'disabled', energy };
      if (!Number.isFinite(intervalSeconds) || intervalSeconds < 0) throw new RangeError('Intervalle de pompage invalide');
      burstIndex = intervalSeconds > 0.8 ? 1 : burstIndex + 1;
      const stroke = evaluatePumpStroke({
        intervalSeconds,
        burstIndex,
        energy,
        timeInStateSeconds,
        startGlideSeconds
      });
      body = applyPumpVelocityImpulse(body, currentRider.heading, stroke);
      energy = stroke.energyAfter;
      lastPumpTime = timeSeconds;
      return { applied: true, ...stroke, energy };
    },
    advance(frameDeltaSeconds, { onCatchableWave = false } = {}) {
      if (!enabled) return { steps: 0, alpha: 0, droppedSeconds: 0, state: this.state };
      const timing = stepper.advance(frameDeltaSeconds, simulateStep);
      energy = recoverPumpEnergy({
        energy,
        dt: timing.steps * stepSeconds,
        secondsSinceLastPump: Math.max(0, timeSeconds - lastPumpTime),
        onCatchableWave
      });
      currentRider.energy = energy;
      return { ...timing, state: this.state };
    },
    reset(nextRider = rider) {
      currentRider = cloneRider(nextRider);
      body = gameRiderToRigidBody(currentRider, {
        massKg,
        inertiaKgM2: configuration.inertiaKgM2,
        boardHeightOffsetM: configuration.boardHeightOffsetM ?? 0.03
      });
      energy = Number.isFinite(nextRider.energy) ? Math.max(0, Math.min(1, nextRider.energy)) : 1;
      lastPumpTime = -Infinity;
      burstIndex = 0;
      timeSeconds = 0;
      stepper.reset();
      return this.state;
    }
  };
}
