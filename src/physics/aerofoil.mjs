import { STANDARD_GRAVITY, WATER_DENSITY } from './constants.mjs';
import { add, length, normalize, projectPerpendicular, scale, vec3 } from './vector.mjs';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
export const PROVISIONAL_POLAR=Object.freeze({liftSlopePerRad:5.2,zeroLiftAngleRad:0,maxLiftCoefficient:1.1,stallStartRad:12*Math.PI/180,stallEndRad:22*Math.PI/180,postStallLiftRatio:.55,cd0:.012,inducedDragFactor:.045,stalledDrag:.8});
export function evaluatePolar(angleRad,polar=PROVISIONAL_POLAR){
 if(!Number.isFinite(angleRad))throw new TypeError('Incidence finie requise');
 const a=angleRad-polar.zeroLiftAngleRad,sign=Math.sign(a)||1,aa=Math.abs(a);
 const attached=Math.min(polar.liftSlopePerRad*aa,polar.maxLiftCoefficient),stall=smooth(polar.stallStartRad,polar.stallEndRad,aa);
 const cl=sign*(attached+(polar.maxLiftCoefficient*polar.postStallLiftRatio-attached)*stall);
 const cd=polar.cd0+polar.inducedDragFactor*cl*cl+polar.stalledDrag*stall*stall;
 return {cl,cd,stall};
}
export function calculateFoilForces({velocity=vec3(),normal=vec3(0,1,0),areaM2,angleRad,density=WATER_DENSITY.sea,immersion=1,polar=PROVISIONAL_POLAR,ventilationFactor=1,ventilationDragMultiplier=1}){
 if(!(areaM2>0)||!(density>0))throw new RangeError('Surface et densité doivent être positives');
 if(!Number.isFinite(immersion))throw new TypeError('Immersion finie requise');
 if(!Number.isFinite(ventilationFactor)||ventilationFactor<0||ventilationFactor>1)throw new RangeError('Facteur de ventilation entre 0 et 1 requis');
 if(!(ventilationDragMultiplier>=1)||!Number.isFinite(ventilationDragMultiplier))throw new RangeError('Multiplicateur de traînée invalide');
 const wet=clamp(immersion,0,1),speed=length(velocity);
 if(speed<1e-8||wet===0)return {force:vec3(),lift:0,drag:0,dynamicPressure:0,speed,coefficients:{cl:0,cd:0,stall:0}};
 const flow=normalize(velocity),n=normalize(normal);
 if(length(n)<1e-8)throw new RangeError('La normale de l’aile ne peut pas être nulle');
 const liftDir=normalize(projectPerpendicular(n,flow));
 if(length(liftDir)<1e-8)throw new RangeError('Normale parallèle au flux : direction de portance indéfinie');
 const coefficients=evaluatePolar(angleRad,polar),dynamicPressure=.5*density*speed*speed;
 // Immersion géométrique et ventilation sont séparées pour éviter le double comptage.
 const lift=dynamicPressure*areaM2*coefficients.cl*wet*ventilationFactor;
 const drag=dynamicPressure*areaM2*coefficients.cd*wet*ventilationDragMultiplier;
 return {force:add(scale(liftDir,lift),scale(flow,-drag)),lift,drag,dynamicPressure,speed,coefficients,ventilationFactor};
}
export function calculateWeight(massKg,gravity=STANDARD_GRAVITY){
 if(!(massKg>0)||!Number.isFinite(massKg))throw new RangeError('Masse positive et finie requise');
 if(!(gravity>=0)||!Number.isFinite(gravity))throw new RangeError('Gravité positive ou nulle requise');
 return vec3(0,-massKg*gravity,0);
}
