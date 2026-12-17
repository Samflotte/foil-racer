/**
 * Matériau d'eau V3 : Fresnel, réflexion solaire, profondeur et mousse procédurale.
 * Le shader est autonome et reçoit THREE en dépendance pour rester testable sans DOM.
 * À appliquer à la surface d'eau existante ; le maillage et les interactions restent gérés par le jeu.
 */
export const WATER_QUALITY = Object.freeze({
  high: Object.freeze({ waveOctaves: 4, specularPower: 120, foamStrength: 0.82, normalScale: 1.0 }),
  standard: Object.freeze({ waveOctaves: 3, specularPower: 84, foamStrength: 0.68, normalScale: 0.82 }),
  economy: Object.freeze({ waveOctaves: 2, specularPower: 52, foamStrength: 0.48, normalScale: 0.62 })
});

export const WATER_VERTEX_SHADER = `
varying vec3 vWorldPosition;
varying vec3 vWorldNormal;
void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

export const WATER_FRAGMENT_SHADER = `
precision highp float;
uniform float uTime;
uniform vec3 uCameraPosition;
uniform vec3 uSunDirection;
uniform vec3 uShallowColor;
uniform vec3 uDeepColor;
uniform vec3 uFoamColor;
uniform float uWaveScale;
uniform float uWaveSpeed;
uniform float uFresnelPower;
uniform float uOpacity;
uniform float uSpecularPower;
uniform float uFoamStrength;
uniform float uNormalScale;
uniform float uWaveOctaves;
varying vec3 vWorldPosition;
varying vec3 vWorldNormal;

float waveHeight(vec2 p, float t) {
  float h = 0.0;
  h += sin(dot(p, normalize(vec2(0.82, 0.31))) * 0.72 + t * 0.82) * 0.48;
  h += sin(dot(p, normalize(vec2(-0.24, 0.97))) * 1.23 - t * 0.63) * 0.24;
  if (uWaveOctaves > 2.5) {
    h += sin(dot(p, normalize(vec2(0.61, -0.79))) * 2.15 + t * 1.18) * 0.12;
  }
  if (uWaveOctaves > 3.5) {
    h += sin(dot(p, normalize(vec2(-0.91, -0.40))) * 3.6 - t * 1.48) * 0.055;
  }
  return h;
}
vec3 waveNormal(vec2 p, float t) {
  float e = 0.035;
  float h = waveHeight(p, t);
  float hx = waveHeight(p + vec2(e, 0.0), t);
  float hz = waveHeight(p + vec2(0.0, e), t);
  return normalize(vec3(-(hx - h) / e, 1.0, -(hz - h) / e));
}
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
void main() {
  vec2 p = vWorldPosition.xz * uWaveScale;
  float t = uTime * uWaveSpeed;
  vec3 n = normalize(mix(vWorldNormal, waveNormal(p, t), uNormalScale));
  vec3 viewDir = normalize(uCameraPosition - vWorldPosition);
  vec3 lightDir = normalize(uSunDirection);
  float ndv = max(dot(n, viewDir), 0.0);
  float fresnel = pow(1.0 - ndv, uFresnelPower);
  float depthTone = clamp(0.5 + 0.5 * waveHeight(p * 0.18, t * 0.45), 0.0, 1.0);
  vec3 waterColor = mix(uDeepColor, uShallowColor, depthTone * 0.72);
  vec3 halfDir = normalize(lightDir + viewDir);
  float specular = pow(max(dot(n, halfDir), 0.0), uSpecularPower);
  float sunGlint = specular * (0.25 + 1.8 * pow(max(dot(n, lightDir), 0.0), 2.0));
  float crest = smoothstep(0.60, 0.92, waveHeight(p * 1.8, t));
  // Grain fin de mousse : casse les crêtes trop uniformes sans texture externe.
  vec2 foamUv = vWorldPosition.xz * 2.6 + vec2(t * 0.035, -t * 0.022);
  float foamGrain = valueNoise(foamUv * 3.2);
  float foamStreak = valueNoise(foamUv * vec2(8.0, 2.4) + vec2(t * 0.12, 0.0));
  float foamPattern = smoothstep(0.24, 0.78, foamGrain * 0.62 + foamStreak * 0.38);
  float foam = crest * foamPattern * uFoamStrength * (1.0 - smoothstep(0.0, 0.45, ndv));
  vec3 color = mix(waterColor, vec3(0.72, 0.90, 0.94), fresnel * 0.68);
  color += vec3(1.0, 0.91, 0.73) * sunGlint;
  color = mix(color, uFoamColor, clamp(foam, 0.0, 0.82));
  gl_FragColor = vec4(color, uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const color = (THREE, value) => new THREE.Color(value);

export function createWaterOpticsMaterial(THREE, {
  quality = 'standard',
  timeSeconds = 0,
  sunDirection = { x: -0.35, y: 0.82, z: 0.44 },
  cameraPosition = { x: 0, y: 8, z: 12 },
  shallowColor = 0x28a9b7,
  deepColor = 0x06334f,
  foamColor = 0xd8f5f2,
  opacity = 0.94
} = {}) {
  if (!THREE?.ShaderMaterial || !THREE?.Color || !THREE?.Vector3) {
    throw new TypeError('Une instance THREE avec ShaderMaterial, Color et Vector3 est requise');
  }
  const profile = WATER_QUALITY[quality];
  if (!profile) throw new RangeError('Profil graphique inconnu');
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: timeSeconds },
      uCameraPosition: { value: new THREE.Vector3(cameraPosition.x, cameraPosition.y, cameraPosition.z) },
      uSunDirection: { value: new THREE.Vector3(sunDirection.x, sunDirection.y, sunDirection.z).normalize() },
      uShallowColor: { value: color(THREE, shallowColor) },
      uDeepColor: { value: color(THREE, deepColor) },
      uFoamColor: { value: color(THREE, foamColor) },
      uWaveScale: { value: 0.34 },
      uWaveSpeed: { value: 0.72 },
      uFresnelPower: { value: 4.2 },
      uOpacity: { value: opacity },
      uSpecularPower: { value: profile.specularPower },
      uFoamStrength: { value: profile.foamStrength },
      uNormalScale: { value: profile.normalScale },
      uWaveOctaves: { value: profile.waveOctaves }
    },
    vertexShader: WATER_VERTEX_SHADER,
    fragmentShader: WATER_FRAGMENT_SHADER,
    transparent: opacity < 1,
    depthWrite: opacity >= 1,
    side: THREE.DoubleSide
  });
  material.userData = { ...(material.userData ?? {}), foilRacerWaterOptics: true, quality };
  return material;
}

export function updateWaterOpticsMaterial(material, {
  timeSeconds,
  cameraPosition,
  sunDirection
} = {}) {
  if (!material?.userData?.foilRacerWaterOptics || !material.uniforms) {
    throw new TypeError('Matériau optique Foil Racer requis');
  }
  if (Number.isFinite(timeSeconds)) material.uniforms.uTime.value = timeSeconds;
  if (cameraPosition && [cameraPosition.x, cameraPosition.y, cameraPosition.z].every(Number.isFinite)) {
    material.uniforms.uCameraPosition.value.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
  }
  if (sunDirection && [sunDirection.x, sunDirection.y, sunDirection.z].every(Number.isFinite)) {
    material.uniforms.uSunDirection.value.set(sunDirection.x, sunDirection.y, sunDirection.z).normalize();
  }
  return material;
}

/** Remplace le matériau d'un maillage d'eau existant sans modifier sa géométrie. */
export function applyWaterOpticsToMesh(THREE, mesh, options = {}) {
  if (!mesh?.isMesh || !mesh.userData) throw new TypeError('Maillage Three.js requis');
  if (mesh.userData.foilRacerOriginalMaterial === undefined) {
    mesh.userData.foilRacerOriginalMaterial = mesh.material;
  }
  const material = createWaterOpticsMaterial(THREE, options);
  mesh.material = material;
  mesh.userData.foilRacerWaterMaterial = material;
  return material;
}

/** Restaure le matériau d'origine, utile pour désactiver le rendu V3 sans perdre la scène V2. */
export function restoreWaterMeshMaterial(mesh) {
  if (!mesh?.userData || mesh.userData.foilRacerOriginalMaterial === undefined) {
    return false;
  }
  mesh.material = mesh.userData.foilRacerOriginalMaterial;
  delete mesh.userData.foilRacerOriginalMaterial;
  delete mesh.userData.foilRacerWaterMaterial;
  return true;
}
