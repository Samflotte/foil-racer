import { FIXED_STEP_SECONDS } from './constants.mjs';
/** Accumulateur fixe. Les sous-pas sont bornés ; le temps abandonné est explicitement retourné. */
export function createFixedStepper({stepSeconds=FIXED_STEP_SECONDS,maxFrameDelta=0.25,maxSubSteps=8}={}){
 if(!(stepSeconds>0)||!(maxFrameDelta>0)||!(maxSubSteps>=1))throw new RangeError('Paramètres invalides');
 let accumulator=0,totalSteps=0,totalDroppedSeconds=0;
 return {
  advance(frameDeltaSeconds,stepFn){
   if(typeof stepFn!=='function')throw new TypeError('stepFn doit être une fonction');
   accumulator+=Math.max(0,Math.min(Number(frameDeltaSeconds)||0,maxFrameDelta));
   let steps=0; while(accumulator+1e-12>=stepSeconds&&steps<maxSubSteps){stepFn(stepSeconds);accumulator-=stepSeconds;steps++;totalSteps++;}
   let droppedSeconds=0;if(accumulator>=stepSeconds){droppedSeconds=accumulator-accumulator%stepSeconds;accumulator%=stepSeconds;totalDroppedSeconds+=droppedSeconds;}
   return {steps,alpha:accumulator/stepSeconds,droppedSeconds,totalSteps,totalDroppedSeconds};
  },
  reset(){accumulator=0;totalSteps=0;totalDroppedSeconds=0;}
 };
}
