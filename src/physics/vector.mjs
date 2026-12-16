export const vec3 = (x = 0, y = 0, z = 0) => ({ x, y, z });
export const dot = (a, b) => a.x*b.x + a.y*b.y + a.z*b.z;
export const cross = (a, b) => vec3(
  a.y*b.z - a.z*b.y,
  a.z*b.x - a.x*b.z,
  a.x*b.y - a.y*b.x
);
export const length = a => Math.hypot(a.x, a.y, a.z);
export const scale = (a, k) => vec3(a.x*k, a.y*k, a.z*k);
export const add = (a, b) => vec3(a.x+b.x, a.y+b.y, a.z+b.z);
export const subtract = (a, b) => vec3(a.x-b.x, a.y-b.y, a.z-b.z);
export const normalize = a => { const n=length(a); return n>1e-12 ? scale(a,1/n) : vec3(); };
export const projectPerpendicular = (a, axis) => subtract(a, scale(axis, dot(a,axis)));
