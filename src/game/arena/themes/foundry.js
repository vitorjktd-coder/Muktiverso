import * as THREE from 'three';
import { glowTexture } from '../textures.js';

export function buildFoundry(a) {
  const rng = a.rng;
  const steel = a.mat('steelDark', 0x262322, { roughness: 0.58, metalness: 0.72 });
  const steel2 = a.mat('steelMid', 0x3e3731, { roughness: 0.45, metalness: 0.78 });
  const rust = a.mat('rust', 0x5a2a16, { roughness: 0.86, metalness: 0.35 });
  const black = a.mat('foundryBlack', 0x0a0909, { roughness: 0.9, metalness: 0.2 });
  const molten = a.emissive('molten', 0xff6b16, 3.2, { roughness: 0.25, metalness: 0.1 });
  const moltenHot = a.emissive('moltenHot', 0xffc247, 4.2, { roughness: 0.2 });
  const lamp = a.emissive('foundryLamp', 0xffb35c, 2.8);

  // Factory silhouette.
  const bg = a.mat('factoryBg', 0x100c0b, { roughness: 0.95 });
  a.addBox([38, 12, 3], [0, 5.2, -18], bg);
  for (let i = 0; i < 7; i++) {
    const x = -16 + i * 5.4;
    const h = 4 + rng() * 6;
    a.addBox([3.8, h, 2.2], [x, h / 2 + 2, -16.8], bg);
    for (let j = 0; j < 6; j++) {
      if (rng() > 0.55) continue;
      a.addBox([0.32, 0.46, 0.04], [x - 1.2 + (j % 3) * 1.2, 3.2 + Math.floor(j / 3) * 1.6, -15.65], lamp, [0, 0, 0], a.root, false);
    }
  }
  // Smokestacks.
  for (const x of [-12, 12.5]) {
    a.addCylinder(1.0, 1.35, 13, [x, 6.5, -19], black, [0, 0, 0], 12);
    a.addCylinder(1.15, 1.15, 0.6, [x, 13.2, -19], rust, [0, 0, 0], 12);
    a.addBox([0.35, 0.6, 0.1], [x, 12.5, -17.9], lamp, [0, 0, 0], a.root, false);
  }

  // Central furnace.
  const furnace = a.mat('furnaceShell', 0x2c2521, { roughness: 0.5, metalness: 0.68 });
  a.addCylinder(2.4, 2.8, 4.8, [0, 2.4, -8.1], furnace, [0, 0, 0], 24);
  a.addCylinder(2.9, 2.9, 0.6, [0, 4.9, -8.1], steel2, [0, 0, 0], 24);
  a.addCylinder(1.8, 2.2, 2.3, [0, 6.1, -8.1], furnace, [0, 0, 0], 20);
  a.addCylinder(1.3, 1.3, 1.0, [0, 7.7, -8.1], steel, [0, 0, 0], 16);
  // Glowing mouth.
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(1.65, 32), a.mat('furnaceMouth', 0xff4a0a, { emissive: 0xff3d08, emissiveIntensity: 3.2, roughness: 0.2 }));
  mouth.position.set(0, 2.9, -5.54);
  a.root.add(mouth);
  a.disposables.push(mouth.geometry);
  a.addGlow([0, 2.9, -5.2], 'rgba(255,102,20,0.95)', 8, 0.8);
  a.addGlow([0, 4.3, -7.5], 'rgba(255,110,30,0.45)', 16, 0.3);
  // Rivets around mouth.
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    a.addSphere(0.09, [Math.cos(angle) * 2.0, 2.9 + Math.sin(angle) * 2.0, -5.52], moltenHot, [1, 1, 0.5]);
  }
  // Chimney.
  a.addCylinder(0.8, 1.1, 6.0, [0, 11.2, -8.1], black, [0, 0, 0], 14);
  a.addGlow([0.2, 13.2, -8.1], 'rgba(80,60,55,0.3)', 9, 0.25);

  // Catwalk & girders.
  a.addBox([23, 0.4, 1.7], [0, 4.4, -6.6], steel);
  a.addBox([23, 0.09, 0.09], [0, 5.3, -6.0], rust);
  for (let x = -10.5; x <= 10.5; x += 1.5) {
    a.addBox([0.06, 0.9, 0.06], [x, 4.9, -6.0], rust);
  }
  for (const x of [-9, 9]) {
    a.addBox([0.5, 8.8, 0.5], [x, 4.4, -6.8], steel);
    a.addBox([0.18, 9.2, 0.18], [x, 4.6, -7.4], rust, [0, 0, 0.25]);
  }
  // Huge background braces.
  for (const side of [-1, 1]) {
    a.addBox([0.35, 8.5, 0.35], [side * 6.2, 4.5, -10], steel2, [0, 0, side * 0.25]);
    a.addBox([0.25, 7.0, 0.25], [side * 7.4, 4.2, -9.5], rust, [0, 0, side * -0.55]);
  }
  a.addBox([14, 0.35, 0.35], [0, 8.4, -9.4], steel2);
  a.addBox([14, 0.18, 0.18], [0, 7.0, -9.4], rust);

  // Molten channels on both sides.
  for (const side of [-1, 1]) {
    a.addBox([2.4, 0.16, 8.0], [side * 7.3, 0.05, 1.0], molten, [0, 0, 0], a.root, false);
    a.addGlow([side * 7.3, 0.35, 1.0], 'rgba(255,120,30,0.55)', 7, 0.45);
    a.addBox([2.9, 0.42, 0.35], [side * 7.3, 0.21, 5.1], black);
    a.addBox([2.9, 0.42, 0.35], [side * 7.3, 0.21, -3.1], black);
    a.addPointLight([side * 6.6, 0.8, 2.0], 0xff6a1a, 22, 12, 2);
  }

  // Pipes.
  for (const side of [-1, 1]) {
    a.addCylinder(0.22, 0.22, 7.6, [side * 8.9, 3.8, -3.2], steel2, [0, 0, 0], 10);
    a.addCylinder(0.22, 0.22, 4.2, [side * 6.8, 6.0, -3.2], steel2, [0, 0, Math.PI / 2], 10);
    a.addCylinder(0.28, 0.28, 0.5, [side * 8.9, 2.0, -3.2], rust, [0, 0, 0], 10);
    a.addCylinder(0.28, 0.28, 0.5, [side * 8.9, 5.5, -3.2], rust, [0, 0, 0], 10);
  }

  // Hanging chains.
  for (const x of [-4.4, 4.4]) {
    for (let i = 0; i < 6; i++) {
      a.addCylinder(0.05, 0.05, 0.5, [x, 8.4 - i * 0.48, -6.4], steel2, [0, 0, 0], 6);
    }
    a.addBox([0.55, 0.08, 0.55], [x, 5.5, -6.4], rust);
  }

  // Caged work lamps.
  for (const x of [-4.0, 4.0]) {
    a.addBox([0.04, 2.0, 0.04], [x, 7.0, -4.2], black);
    a.addSphere(0.24, [x, 6.0, -4.2], lamp, [1, 1.2, 1]);
    a.addGlow([x, 5.9, -4.0], 'rgba(255,190,110,0.9)', 2.2, 0.55);
    a.addPointLight([x, 5.8, -3.8], 0xffa54d, 12, 10, 2);
  }

  // Catwalk crowd.
  a.addCrowd(16, -7.6, 4.45, 8.2, 0x080606, 0.3);

  // Animated smoke puffs.
  const smokeTex = a.tex(glowTexture('rgba(100,90,85,0.28)'));
  const smoke = [];
  for (let i = 0; i < 7; i++) {
    const s = a.addBillboard(smokeTex, [0.2 + (rng() - 0.5) * 2, 13 + rng() * 4, -8.1], 3 + rng() * 3, 0x8a7a72, 0.25, false);
    s.userData.speed = 0.35 + rng() * 0.4;
    smoke.push(s);
  }
  a.animated.push((dt) => {
    for (const s of smoke) {
      s.position.y += s.userData.speed * dt;
      s.position.x += Math.sin(a.time * 0.4 + s.position.y) * 0.08 * dt;
      s.material.opacity = Math.max(0.02, 0.25 - (s.position.y - 13) * 0.02);
      if (s.position.y > 18) {
        s.position.y = 12;
        s.material.opacity = 0.25;
      }
    }
  });

  a.addGlow([0, 1.2, -12], 'rgba(255,90,20,0.18)', 22, 0.2);
}
