import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WATER_QUALITY, WATER_VERTEX_SHADER, WATER_FRAGMENT_SHADER,
  createWaterOpticsMaterial, updateWaterOpticsMaterial,
  applyWaterOpticsToMesh, restoreWaterMeshMaterial
} from './water-optics.mjs';

class Vector3 {
  constructor(x, y, z) { this.set(x, y, z); }
  set(x, y, z) { this.x=x; this.y=y; this.z=z; return this; }
  normalize() { const l=Math.hypot(this.x,this.y,this.z)||1; this.x/=l; this.y/=l; this.z/=l; return this; }
}
class Color { constructor(value) { this.value=value; } }
class ShaderMaterial { constructor(options) { Object.assign(this, options); } }
const THREE = { Vector3, Color, ShaderMaterial, DoubleSide: 2 };

test('les trois profils graphiques réduisent le coût sans modifier la simulation', () => {
  assert.ok(WATER_QUALITY.high.waveOctaves > WATER_QUALITY.standard.waveOctaves);
  assert.ok(WATER_QUALITY.standard.waveOctaves > WATER_QUALITY.economy.waveOctaves);
  assert.equal(WATER_QUALITY.high.specularPower, 120);
});

test('le shader expose Fresnel, reflets solaires, profondeur et mousse', () => {
  for (const token of ['uCameraPosition','uSunDirection','uFresnelPower','uFoamStrength']) {
    assert.ok(WATER_FRAGMENT_SHADER.includes(token));
  }
  assert.ok(WATER_VERTEX_SHADER.includes('vWorldPosition'));
  assert.ok(WATER_FRAGMENT_SHADER.includes('uWaveOctaves > 2.5'));
  assert.ok(WATER_FRAGMENT_SHADER.includes('uWaveOctaves > 3.5'));
  assert.ok(WATER_FRAGMENT_SHADER.includes('float valueNoise(vec2 p)'));
  assert.ok(WATER_FRAGMENT_SHADER.includes('foamPattern'));
});

test('création du matériau avec paramètres de qualité et marqueur', () => {
  const material = createWaterOpticsMaterial(THREE, { quality: 'high' });
  assert.equal(material.userData.foilRacerWaterOptics, true);
  assert.equal(material.uniforms.uSpecularPower.value, 120);
  assert.equal(material.side, THREE.DoubleSide);
});

test('mise à jour temporelle et caméra sans recréer le matériau', () => {
  const material = createWaterOpticsMaterial(THREE);
  updateWaterOpticsMaterial(material, {
    timeSeconds: 12,
    cameraPosition: { x: 1, y: 4, z: 8 },
    sunDirection: { x: 0, y: 1, z: 0 }
  });
  assert.equal(material.uniforms.uTime.value, 12);
  assert.equal(material.uniforms.uCameraPosition.value.y, 4);
  assert.equal(material.uniforms.uSunDirection.value.y, 1);
});

test('configuration invalide refusée', () => {
  assert.throws(() => createWaterOpticsMaterial(THREE, { quality: 'cinema' }), RangeError);
  assert.throws(() => createWaterOpticsMaterial({}, {}), TypeError);
});

test('application au mesh réversible sans perdre le matériau V2', () => {
  const original = { name: 'water-v2' };
  const mesh = { isMesh: true, material: original, userData: {} };
  const material = applyWaterOpticsToMesh(THREE, mesh, { quality: 'standard' });
  assert.equal(mesh.material, material);
  assert.equal(mesh.userData.foilRacerOriginalMaterial, original);
  assert.equal(restoreWaterMeshMaterial(mesh), true);
  assert.equal(mesh.material, original);
  assert.equal(restoreWaterMeshMaterial(mesh), false);
});
