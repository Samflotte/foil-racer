import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateFoilForces, calculateWeight, evaluatePolar } from './aerofoil.mjs';
import { createFixedStepper } from './fixed-step.mjs';
import { vec3 } from './vector.mjs';

test('incidence positive : portance et traînée positives',()=>{const p=evaluatePolar(5*Math.PI/180);assert.ok(p.cl>0);assert.ok(p.cd>0);});
test('décrochage progressif : traînée accrue après décrochage',()=>{const a=evaluatePolar(8*Math.PI/180),b=evaluatePolar(24*Math.PI/180);assert.ok(b.stall>a.stall);assert.ok(b.cd>a.cd);});
test('aucune force sans vitesse ou sans immersion',()=>{const z=calculateFoilForces({velocity:vec3(),areaM2:.2,angleRad:.1});assert.equal(z.lift,0);const d=calculateFoilForces({velocity:vec3(0,0,5),areaM2:.2,angleRad:.1,immersion:0});assert.deepEqual(d.force,vec3());});
test('la force augmente avec la vitesse',()=>{const a=calculateFoilForces({velocity:vec3(0,0,4),areaM2:.2,angleRad:.1}),b=calculateFoilForces({velocity:vec3(0,0,8),areaM2:.2,angleRad:.1});assert.ok(b.lift>a.lift);});
test('poids calculé en unités SI',()=>{const w=calculateWeight(81);assert.ok(Math.abs(w.y+81*9.80665)<1e-9);});
test('pas fixe : même durée simulée, même nombre de pas',()=>{const a=createFixedStepper(),b=createFixedStepper();let na=0,nb=0;for(let i=0;i<60;i++)a.advance(1/60,()=>na++);for(let i=0;i<30;i++)b.advance(1/30,()=>nb++);assert.equal(na,60);assert.equal(nb,60);});
test('rattrapage borné et temps abandonné mesurable',()=>{const s=createFixedStepper({maxSubSteps:2}),r=s.advance(.1,()=>{});assert.equal(r.steps,2);assert.ok(r.droppedSeconds>0);});
