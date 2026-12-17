import { createFixedStepper } from './fixed-step.mjs';
import { stepFoilFlight } from './flight-step.mjs';
import { gameRiderToRigidBody, rigidBodyToGameRider } from './rider-state-adapter.mjs';
import { evaluatePumpStroke, applyPumpVelocityImpulse, recoverPumpEnergy } from './pump-mechanics.mjs';
import { assertV3CalibrationReady } from './calibration-gate.mjs';

const cloneRider = rider => ({ ...rider });
const cloneVector = value => value ? { x: value.x, y: value.y, z: value.z } : value;
const cloneBody = body => ({
  ...body,
  position: cloneVector(body.position),
  velocity: cloneVector(body.velocity),
  angularVelocity: cloneVector(body.angularVelocity),
  orientation: body.orientation ? { ...body.orientation } : body.orientation
});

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
  if (!rider || !configuration || !Number.isFinite(configuration.massKg) || configuration.massKg <= 0 ||
      !configuration.inertiaKgM2 || !configuration.frontWing || !waterField) {
    throw new TypeError('Rider, masse totale explicite, inerties, aile avant et champ d’eau requis');
  }
  const massKg = configuration.massKg;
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
  let targetPitchRad = 0;
  let targetRollRad = 0;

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
      assist: { level: assistance, targetPitchRad, targetRollRad },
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
        body: cloneBody(body),
        energy,
        timeSeconds
      };
    },
    enable({ calibration } = {}) {
      // Pas de prise de contrôle possible tant que les paramètres réels ne sont pas validés.
      assertV3CalibrationReady(calibration);
      enabled = true;
      return this.state;
    },
    disable() {
      enabled = false;
      stepper.reset();
      return this.state;
    },
    setAttitudeTargets({ pitchRad = 0, rollRad = 0 } = {}) {
      if (!Number.isFinite(pitchRad) || !Number.isFinite(rollRad)) throw new TypeError('Cibles d’assiette finies requises');
      targetPitchRad = Math.max(-0.45, Math.min(0.45, pitchRad));
      targetRollRad = Math.max(-0.65, Math.min(0.65, rollRad));
      return { pitchRad: targetPitchRad, rollRad: targetRollRad };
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
        startGlideSeconds,
        workModel: {
          effectiveMassKg: configuration.pumpModel?.effectiveMassKg ?? massKg,
          forwardSpeedMps: Math.max(0, Number(currentRider.speed) || 0),
          strokeWorkJ: configuration.pumpModel?.strokeWorkJ ?? 120,
          efficiency: configuration.pumpModel?.efficiency ?? 0.55,
          maxDeltaSpeedMps: configuration.pumpModel?.maxDeltaSpeedMps ?? 0.32
        }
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
      lastPumpTime = -1e9;
      targetPitchRad = 0;
      targetRollRad = 0;
      burstIndex = 0;
      timeSeconds = 0;
      stepper.reset();
      return this.state;
    }
  };
}
