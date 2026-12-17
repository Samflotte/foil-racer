import test from 'node:test';
import assert from 'node:assert/strict';
import { deriveRiderAnimationPose } from './rider-animation.mjs';

test('pose neutre : toutes les articulations restent finies et bornées', () => {
  const pose = deriveRiderAnimationPose({ speed: 8, height: 0, heightVel: 0, boardPitch: 0, boardRoll: 0, state: 'glisse' });
  assert.equal(pose.weight, 1);
  assert.equal(pose.airborne, 0);
  for (const group of ['hips', 'torso', 'legs', 'arms', 'board']) {
    for (const value of Object.values(pose[group])) assert.ok(Number.isFinite(value));
  }
});

test('le pompage alterne la compression des jambes sans modifier la physique', () => {
  const rider = { speed: 8, height: 0, heightVel: 0, boardPitch: 0, boardRoll: 0, state: 'glisse' };
  const down = deriveRiderAnimationPose(rider, { pumpIntensity: 1, pumpPhase: 0.25 });
  const up = deriveRiderAnimationPose(rider, { pumpIntensity: 1, pumpPhase: 0.75 });
  assert.ok(down.legs.leftKnee > up.legs.leftKnee);
  assert.equal(rider.speed, 8);
});

test('le vol augmente le poids de pose aérienne et le grab reste borné', () => {
  const pose = deriveRiderAnimationPose(
    { speed: 12, height: 0.7, heightVel: 0.2, boardPitch: 0.1, boardRoll: -0.2, state: 'vol' },
    { grab: 1, pumpIntensity: 1, pumpPhase: 0.4 }
  );
  assert.ok(pose.airborne > 0.9);
  assert.equal(pose.arms.wrist, 0.18);
  assert.ok(pose.legs.leftKnee <= 1.25);
});

test('les entrées extrêmes ne produisent pas de pose instable', () => {
  const pose = deriveRiderAnimationPose(
    { speed: 1000, height: 100, heightVel: -100, boardPitch: 100, boardRoll: -100, state: 'saut' },
    { pumpIntensity: 99, pumpPhase: -12.5, grab: 99, turn: 99 }
  );
  assert.ok(pose.board.pitch <= 0.7 && pose.board.pitch >= -0.7);
  assert.ok(pose.board.roll <= 0.8 && pose.board.roll >= -0.8);
  assert.ok(pose.legs.leftKnee <= 1.25);
  assert.ok(pose.arms.leftElbow <= 1.1);
});

test('un état rider absent est refusé', () => {
  assert.throws(() => deriveRiderAnimationPose(null), TypeError);
});

test('la hauteur du foil au-dessus de l’eau ne déclenche pas un faux état aérien', () => {
  const pose = deriveRiderAnimationPose(
    { speed: 10, height: 0.8, jumpY: 0, heightVel: 0, boardPitch: 0, boardRoll: 0, state: 'glisse' },
    { airborne: false }
  );
  assert.equal(pose.airborne, 0);
  assert.equal(pose.landing, 0);
});

test('le vol en course donne une pose aérienne même sans hauteur de saut séparée', () => {
  const pose = deriveRiderAnimationPose(
    { speed: 12, height: 0.1, jumpY: 0, heightVel: 0, boardPitch: 0, boardRoll: 0, state: 'vol' },
    { airborne: true }
  );
  assert.equal(pose.airborne, 1);
});
