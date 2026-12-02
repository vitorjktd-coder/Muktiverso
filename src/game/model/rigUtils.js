import * as THREE from 'three';

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (current, target, lambda, dt) => lerp(current, target, 1 - Math.exp(-lambda * dt));
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
export const easeInOut = (t) => {
  t = clamp(t, 0, 1);
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
};

export function makeRadialTexture(inner = 'rgba(255,255,255,0.95)', outer = 'rgba(255,255,255,0)') {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.32, inner);
  grad.addColorStop(0.68, 'rgba(255,255,255,0.24)');
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function createMaterial(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.62,
    metalness: options.metalness ?? 0.1,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 1,
    flatShading: options.flatShading ?? false,
    transparent: options.transparent ?? false,
    opacity: options.opacity ?? 1,
    side: options.side ?? THREE.FrontSide,
    depthWrite: options.depthWrite ?? true,
    toneMapped: options.toneMapped ?? true
  });
}

export function mesh(parent, geometry, material, position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1], shadow = true) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(position[0], position[1], position[2]);
  m.rotation.set(rotation[0], rotation[1], rotation[2]);
  m.scale.set(scale[0], scale[1], scale[2]);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  parent.add(m);
  return m;
}

export function sphere(parent, radius, material, position, scale = [1, 1, 1], seg = 14) {
  return mesh(parent, new THREE.SphereGeometry(radius, seg, Math.max(8, seg - 4)), material, position, [0, 0, 0], scale);
}

export function box(parent, size, material, position, rotation = [0, 0, 0], shadow = true) {
  return mesh(parent, new THREE.BoxGeometry(size[0], size[1], size[2]), material, position, rotation, [1, 1, 1], shadow);
}

export function cylinder(parent, rTop, rBottom, height, material, position, rotation = [0, 0, 0], segments = 12) {
  return mesh(parent, new THREE.CylinderGeometry(rTop, rBottom, height, segments), material, position, rotation);
}

export function capsule(parent, radius, length, material, position, rotation = [0, 0, 0], segments = 8) {
  const geo = new THREE.CapsuleGeometry(radius, length, 4, segments);
  return mesh(parent, geo, material, position, rotation);
}

export function torus(parent, radius, tube, material, position, rotation = [0, 0, 0], arc = Math.PI * 2, seg = 16) {
  return mesh(parent, new THREE.TorusGeometry(radius, tube, 6, seg, arc), material, position, rotation);
}

export function cone(parent, radius, height, material, position, rotation = [0, 0, 0], segments = 10) {
  return mesh(parent, new THREE.ConeGeometry(radius, height, segments), material, position, rotation);
}

export function lathe(parent, points, material, position, scale = [1, 1, 1], segments = 18) {
  const v = points.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, r), y));
  return mesh(parent, new THREE.LatheGeometry(v, segments), material, position, [0, 0, 0], scale);
}

/** Small deterministic pseudo random so every fighter looks identical between rebuilds. */
export function seeded(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
