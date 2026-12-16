import { FIXED_STEP_SECONDS } from './constants.mjs';

/**
 * Accumulateur à pas fixe.
 * Le budget CPU est borné : le temps non simulé est toujours comptabilisé
 * explicitement, y compris les grandes pauses entre deux images.
 */
export function createFixedStepper({
  stepSeconds = FIXED_STEP_SECONDS,
  maxFrameDelta = 0.25,
  maxSubSteps = 8
} = {}) {
  if (!(stepSeconds > 0) || !Number.isFinite(stepSeconds)) throw new RangeError('stepSeconds invalide');
  if (!(maxFrameDelta > 0) || !Number.isFinite(maxFrameDelta)) throw new RangeError('maxFrameDelta invalide');
  if (!Number.isInteger(maxSubSteps) || maxSubSteps < 1) throw new RangeError('maxSubSteps doit être un entier positif');

  let accumulator = 0;
  let totalSteps = 0;
  let totalDroppedSeconds = 0;

  return {
    advance(frameDeltaSeconds, stepFn) {
      if (typeof stepFn !== 'function') throw new TypeError('stepFn doit être une fonction');
      if (!Number.isFinite(frameDeltaSeconds) || frameDeltaSeconds < 0) {
        throw new RangeError('frameDeltaSeconds doit être positif ou nul et fini');
      }

      const acceptedDelta = Math.min(frameDeltaSeconds, maxFrameDelta);
      let droppedSeconds = frameDeltaSeconds - acceptedDelta;
      accumulator += acceptedDelta;

      let steps = 0;
      while (accumulator + 1e-12 >= stepSeconds && steps < maxSubSteps) {
        stepFn(stepSeconds);
        accumulator -= stepSeconds;
        steps++;
        totalSteps++;
      }

      if (accumulator >= stepSeconds) {
        const wholeUnsimulatedSteps = Math.floor(accumulator / stepSeconds);
        const discarded = wholeUnsimulatedSteps * stepSeconds;
        accumulator -= discarded;
        droppedSeconds += discarded;
      }

      totalDroppedSeconds += droppedSeconds;
      return {
        steps,
        alpha: accumulator / stepSeconds,
        droppedSeconds,
        totalSteps,
        totalDroppedSeconds
      };
    },

    reset() {
      accumulator = 0;
      totalSteps = 0;
      totalDroppedSeconds = 0;
    }
  };
}
