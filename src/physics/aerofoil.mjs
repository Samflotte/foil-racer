import { STANDARD_GRAVITY, WATER_DENSITY } from './constants.mjs';
import { add, length, normalize, projectPerpendicular, scale, vec3 } from './vector.mjs';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
// Profil analytique provisoire : paramètres de calibration, pas des données mesurées d'une aile commerciale.
export const PROVISIONAL_POLAR=Object.freeze({liftSlopePerRad:5.2,zeroLiftAngleRad:0,maxLiftCoefficient:1.1,stallStartRad:12*Math.PI/180,stallEndRad:22*Math.PI/180,postStallLiftRatio:0.55,cd0:0.012,inducedDragFactor:0.045,stalledDrag:0.8});
export function evaluatePolar(angleRad, polar=PROVISIONAL_POLAR){
 const a=angleRad-polar.zeroLiftAngleRad, sign=Math.sign(a)||1, aa=Math.abs(a);
 const attached=Math.min(polar.liftSlopePerRad*aa,polar.maxLiftCoefficient), stall=smooth(polar.stallStartRad,polar.stallEndRad,aa);
 const cl=sign*(attached+(polar.maxLiftCoefficient*polar.postStallLiftRatio-attached)*stall);
 return {cl,cd:polar.cd0+polar.inducedDragFactor*cl*cl+polar.stalledDrag*stall*stall,stall};
}
export function calculateFoilForces({velocity=vec3(),normal=vec3(0,1,0),areaM2,angleRad,density=WATER_DENSITY.sea,immersion=1,polar=PROVISIONAL_POLAR}){
 if(!(areaM2>0)||!(density>0)) throw new RangeError('Surface et densité doivent être positives');
 const wet=clamp(immersion,0,1), speed=length(velocity);
 if(speed<1e-8||wet===0) return {force:vec3(),lift:0,drag:0,dynamicPressure:0,speed,coefficients:{cl:0,cd:0,stall:0}};
 const flow=normalize(velocity), n=normalize(normal);
 let liftDir=normalize(projectPerpendicular(n,flow));
 if(length(liftDir)<1e-8) liftDir=normalize(projectPerpendicular(vec3(0,1,0),flow));
 if(length(liftDir)<1e-8) liftDir=vec3(0,0,1);
 const coefficients=evaluatePolar(angleRad,polar), dynamicPressure=0.5*density*speed*speed;
 const lift=dynamicPressure*areaM2*coefficients.cl*wet, drag=dynamicPressure*areaM2*coefficients.cd*wet;
 return {force:add(scale(liftDir,lift),scale(flow,-drag)),lift,drag,dynamicPressure,speed,coefficients};
}
export function calculateWeight(massKg,gravity=STANDARD_GRAVITY){if(!(massKg>0))throw new RangeError('Masse positive requise');return vec3(0,-massKg*gravity,0);}
