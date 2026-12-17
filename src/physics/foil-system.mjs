import { calculateFoilForces, calculateWeight } from './aerofoil.mjs';
import { deriveFoilKinematics } from './foil-kinematics.mjs';
import { add, cross, length, scale, subtract, vec3 } from './vector.mjs';
import { rotateVector } from './quaternion.mjs';
import { sampleFoilImmersion } from './immersion.mjs';
import { evaluateWaterContacts } from './water-contact.mjs';
import { evaluateVentilation } from './ventilation.mjs';
export function velocityAtWorldPoint(body,pointM){return add(body.velocity,cross(subtract(pointM,body.position),body.angularVelocity));}
export function evaluateFoilElement({body,element,waterVelocity=vec3(),density,surfaceHeightAt,waterField,timeSeconds=0}){
 const pointVelocity=velocityAtWorldPoint(body,element.positionM);
 const localWaterVelocity=waterField?waterField.velocityAt(element.positionM.x,element.positionM.y,element.positionM.z,timeSeconds):waterVelocity;
 const localSurfaceHeightAt=surfaceHeightAt??(waterField?(x,z)=>waterField.heightAt(x,z,timeSeconds):undefined);
 const kinematics=deriveFoilKinematics({foilVelocity:pointVelocity,waterVelocity:localWaterVelocity,chordAxis:element.chordAxis,spanAxis:element.spanAxis});
 const immersionDetails=localSurfaceHeightAt&&element.chordM>0&&element.spanM>0?sampleFoilImmersion({positionM:element.positionM,chordAxis:element.chordAxis,spanAxis:element.spanAxis,chordM:element.chordM,spanM:element.spanM,surfaceHeightAt:localSurfaceHeightAt,chordSamples:element.chordSamples??3,spanSamples:element.spanSamples??7,transitionDepthM:element.immersionTransitionDepthM??.035}):null;
 const immersion=immersionDetails?.wetFraction??element.immersion??1;
 const ventilation=element.ventilation&&immersionDetails?evaluateVentilation({submergenceM:immersionDetails.meanSubmergedDepthM,speedMps:kinematics.speedMps,incidenceRad:kinematics.incidenceRad,config:element.ventilation}):{severity:0,liftFactor:1,dragMultiplier:1};
 const result=calculateFoilForces({velocity:kinematics.foilVelocityRelativeWater,normal:kinematics.normal,areaM2:element.areaM2,angleRad:kinematics.incidenceRad,density:density??element.density,immersion,polar:element.polar,ventilationFactor:ventilation.liftFactor,ventilationDragMultiplier:ventilation.dragMultiplier});
 return {name:element.name??'foil-element',positionM:{...element.positionM},pointVelocity,waterVelocity:localWaterVelocity,kinematics,immersionDetails,ventilation,...result};
}
export function evaluateDragSurface({body,surface,waterVelocity=vec3(),density=1025,waterField,timeSeconds=0}){
 if(!(surface.projectedAreaM2>0)||!Number.isFinite(surface.projectedAreaM2))throw new RangeError('Surface projetée positive requise');
 if(!(surface.dragCoefficient>=0)||!Number.isFinite(surface.dragCoefficient))throw new RangeError('Coefficient de traînée invalide');
 const pointVelocity=velocityAtWorldPoint(body,surface.positionM),localWaterVelocity=waterField?waterField.velocityAt(surface.positionM.x,surface.positionM.y,surface.positionM.z,timeSeconds):waterVelocity;
 const relative=subtract(pointVelocity,localWaterVelocity),speed=length(relative);
 const drag=speed<1e-8?vec3():scale(relative,-.5*density*speed*surface.projectedAreaM2*surface.dragCoefficient);
 return {name:surface.name??'drag-surface',pointVelocity,waterVelocity:localWaterVelocity,speed,force:drag};
}
export function evaluateFoilAssembly({body,frontWing,stabilizer,dragSurfaces=[],waterVelocity=vec3(),density=1025,gravity=9.80665,surfaceHeightAt,waterField,timeSeconds=0,waterContactSamples=[]}){
 const elements=[],total={force:vec3(),torque:vec3(),contributions:0};
 const addAt=(force,point)=>{total.force=add(total.force,force);total.torque=add(total.torque,cross(subtract(point,body.position),force));total.contributions++;};
 for(const element of [frontWing,stabilizer].filter(Boolean)){const result=evaluateFoilElement({body,element,waterVelocity,density,surfaceHeightAt,waterField,timeSeconds});elements.push(result);addAt(result.force,element.positionM);}
 const dragResults=dragSurfaces.map(surface=>{const result=evaluateDragSurface({body,surface,waterVelocity,density,waterField,timeSeconds});elements.push(result);addAt(result.force,surface.positionM);return result;});
 const waterContacts=evaluateWaterContacts({body,samples:waterContactSamples,waterField,waterVelocity,density,gravity,timeSeconds});
 total.force=add(total.force,waterContacts.force);total.torque=add(total.torque,waterContacts.torque);
 const weight=calculateWeight(body.massKg,gravity);total.force=add(total.force,weight);total.contributions++;
 return {force:total.force,torque:total.torque,weight,elements,dragSurfaces:dragResults,waterContacts,contributions:total.contributions};
}
export function transformFoilElementToWorld(body,element){return {...element,positionM:add(body.position,rotateVector(body.orientation,element.positionM)),chordAxis:rotateVector(body.orientation,element.chordAxis),spanAxis:rotateVector(body.orientation,element.spanAxis)};}
export function evaluateFoilAssemblyLocal({body,frontWing,stabilizer,dragSurfaces=[],waterVelocity=vec3(),density=1025,gravity=9.80665,surfaceHeightAt,waterField,timeSeconds=0,waterContactSamples=[]}){
 const toWorldDrag=surface=>({...surface,positionM:add(body.position,rotateVector(body.orientation,surface.positionM))});
 return evaluateFoilAssembly({body,frontWing:frontWing?transformFoilElementToWorld(body,frontWing):undefined,stabilizer:stabilizer?transformFoilElementToWorld(body,stabilizer):undefined,dragSurfaces:dragSurfaces.map(toWorldDrag),waterVelocity,density,gravity,surfaceHeightAt,waterField,timeSeconds,waterContactSamples});
}
