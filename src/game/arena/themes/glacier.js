import * as THREE from 'three';
import { glowTexture } from '../textures.js';

export function buildGlacier(a) {
  const rng = a.rng;
  const ice = new THREE.MeshStandardMaterial({
    color: 0x8edff2, emissive: 0x1c8fb0, emissiveIntensity: 0.45,
    roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.55
  });
  a.materials.push(ice);
  const iceDark = a.mat('iceDark', 0x1a3a49, { roughness: 0.3, metalness: 0.2 });
  const snow = a.mat('snow', 0xdbeef6, { roughness: 0.88, metalness: 0.0 });
  const rock = a.mat('glacierRock', 0x101821, { roughness: 0.92, metalness: 0.1 });
  const wood = a.mat('frozenWood', 0x2f3d48, { roughness: 0.82, metalness: 0.15 });
  const woodLight = a.mat('frozenWoodLight', 0x596d76, { roughness: 0.68 });
  const coldGlow = a.emissive('iceGlow', 0x8ff8ff, 2.6);
  const moonGlow = a.emissive('iceMoon', 0xe8ffff, 3.0);
  const deep = a.mat('deepIce', 0x08202d, { roughness: 0.5, metalness: 0.2, transparent: true, opacity: 0.8 });

  // Distant mountains.
  for (let i = 0; i < 9; i++) {
    const x = -28 + i * 7 + (rng() - 0.5) * 2;
    const h = 9 + rng() * 13;
    const m = a.addCylinder(0.5, 3.5 + rng() * 3.5, h, [x, h / 2 - 2, -23 - rng() * 8], rock, [0, rng() * 3, 0], 5);
    m.scale.z = 0.8;
    a.addCylinder(0.05, 2.0 + rng() * 1.2, h * 0.35, [x, h * 0.82, -23 - rng() * 8], snow, [0, rng() * 3, 0], 5);
  }

  // Ice pillars flanking the arena.
  const pillarPositions = [
    [-8.2, 3.0, -3.6], [-7.5, 4.6, -6.3], [8.2, 3.4, -3.2], [7.3, 5.2, -6.5],
    [-5.2, 2.3, -9.5], [5.4, 2.6, -9.6], [-9.6, 2.0, 1.7], [9.2, 2.2, 1.5]
  ];
  for (let i = 0; i < pillarPositions.length; i++) {
    const [x, h, z] = pillarPositions[i];
    const rTop = 0.12 + rng() * 0.2;
    const rBottom = 0.55 + rng() * 0.4;
    a.addCylinder(rTop, rBottom, h, [x, h / 2, z], i % 3 === 0 ? ice : deep, [0, rng() * 3, 0], 6);
    a.addCylinder(rTop * 0.6, rTop, h * 0.25, [x, h + h * 0.1, z], ice, [0, rng() * 3, 0], 6);
    a.addGlow([x, h * 0.6, z + 0.45], 'rgba(130,240,255,0.35)', h * 1.2, 0.25);
  }

  // Snow banks along the ring.
  for (let i = 0; i < 16; i++) {
    const x = -9 + (i / 15) * 18;
    if (Math.abs(x) < 5.5) continue;
    a.addSphere(0.7 + rng() * 0.6, [x, 0.1, -6.0 + rng() * 1.4], snow, [1.6, 0.35, 1.0]);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      a.addSphere(0.55 + rng() * 0.4, [side * (9.4 + rng()), 0.05, -4 + i * 2], snow, [1.8, 0.4, 1.2]);
    }
  }

  // Frozen shrine gate.
  for (const side of [-1, 1]) {
    a.addBox([0.46, 5.0, 0.46], [side * 3.9, 2.5, -5.6], wood);
    a.addBox([0.7, 0.4, 0.9], [side * 3.9, 0.2, -5.6], snow);
    a.addBox([0.28, 0.3, 0.28], [side * 3.9, 5.0, -5.6], coldGlow);
    // icicles
    for (let k = 0; k < 4; k++) {
      a.addCylinder(0.02, 0.09, 0.4 + rng() * 0.5, [side * (3.9 + (rng() - 0.5) * 0.8), 4.6 - k * 0.18, -5.25], ice, [0, 0, 0], 5);
    }
  }
  a.addBox([9.4, 0.42, 0.7], [0, 5.0, -5.6], woodLight);
  a.addBox([9.8, 0.26, 0.9], [0, 5.28, -5.6], snow);
  a.addBox([7.6, 0.26, 0.5], [0, 4.18, -5.6], wood);
  a.addBox([7.8, 0.3, 0.65], [0, 4.4, -5.6], snow);
  a.addKanji('氷', [0, 3.7, -5.2], 1.1, '#a8f9ff');
  // hanging ice shards
  for (const x of [-2.8, -1.1, 1.1, 2.8]) {
    a.addCylinder(0.025, 0.11, 0.8 + rng() * 0.7, [x, 3.8, -5.2], ice, [0, 0, 0], 5);
  }

  // Hanging banners.
  a.addBanner('氷', [-7.0, 3.8, -5.8], [0.9, 2.8], '#0c2d3b', '#b9f8ff', 0.12);
  a.addBanner('静', [7.0, 3.7, -5.8], [0.9, 2.8], '#0c2d3b', '#b9f8ff', -0.12);

  // Braziers with blue flame.
  for (const side of [-1, 1]) {
    const x = side * 6.4;
    a.addCylinder(0.32, 0.22, 0.7, [x, 0.35, -2.3], rock, [0, 0, 0], 10);
    a.addSphere(0.3, [x, 1.05, -2.3], moonGlow, [1, 1.3, 1]);
    a.addGlow([x, 1.15, -2.1], 'rgba(120,235,255,0.9)', 2.3, 0.55);
    a.addPointLight([x, 1.1, -2.0], 0x7feaff, 14, 11, 2);
  }

  // Frozen cherry-like crystal branches.
  for (const side of [-1, 1]) {
    a.addCylinder(0.11, 0.22, 4.6, [side * 8.6, 2.4, -4.8], wood, [0, 0, side * 0.16], 7);
    for (let i = 0; i < 6; i++) {
      const y = 1.2 + i * 0.55;
      a.addCylinder(0.05, 0.08, 1.0, [side * (8.35 - i * 0.12), y + 0.6, -4.8 + i * 0.08], woodLight, [0, 0, side * (0.8 + rng() * 0.3)], 5);
      a.addSphere(0.09, [side * (7.7 - i * 0.1), y + 1.05, -4.7], coldGlow, [1, 0.5, 1]);
    }
  }

  // Snow drift mist.
  a.addGlow([0, 0.55, -7.5], 'rgba(160,230,255,0.25)', 20, 0.28);
  a.addGlow([-9, 1.0, -2], 'rgba(130,230,255,0.25)', 8, 0.25);
  a.addGlow([9, 1.0, -2], 'rgba(130,230,255,0.25)', 8, 0.25);

  a.addCrowd(18, -7.4, 0.75, 8.5, 0x071017, 0.35);
}
