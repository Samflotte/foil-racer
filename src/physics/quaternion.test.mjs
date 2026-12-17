import test from 'node:test';
import assert from 'node:assert/strict';
import { rotateVector, inverseRotateVector, integrateWorldAngularVelocity } from './quaternion.mjs';
import { vec3 } from './vector.mjs';

const close = (a,b,eps=1e-10) => assert.ok(Math.abs(a-b)<eps, `${a} != ${b}`);

test('quaternion : rotation locale -> monde autour de Y', () => {
  const q = { x: 0, y: Math.sin(Math.PI/4), z: 0, w: Math.cos(Math.PI/4) };
  const v = rotateVector(q, vec3(0,0,1));
  close(v.x,1); close(v.y,0); close(v.z,0);
});

test('quaternion : rotation inverse restitue le vecteur local', () => {
  const q = { x: Math.sin(Math.PI/6), y: 0, z: 0, w: Math.cos(Math.PI/6) };
  const original = vec3(1,2,3);
  const restored = inverseRotateVector(q, rotateVector(q, original));
  close(restored.x,original.x); close(restored.y,original.y); close(restored.z,original.z);
});

test('quaternion : intégration conserve une orientation normalisée', () => {
  const q = integrateWorldAngularVelocity({x:0,y:0,z:0,w:1}, vec3(0,2,0), 1/60);
  close(Math.hypot(q.x,q.y,q.z,q.w),1);
  assert.ok(q.y > 0);
});
