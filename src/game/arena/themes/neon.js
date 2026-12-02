import * as THREE from 'three';
import { glowTexture } from '../textures.js';

export function buildNeon(a) {
  const rng = a.rng;
  const dark = a.mat('cityDark', 0x050912, { roughness: 0.92, metalness: 0.15 });
  const mid = a.mat('cityMid', 0x0b1424, { roughness: 0.8, metalness: 0.24 });
  const red = a.mat('toriiRed', 0x5d0b18, { roughness: 0.62, metalness: 0.16 });
  const black = a.mat('toriiBlack', 0x0d1018, { roughness: 0.7, metalness: 0.24 });
  const wood = a.mat('shrineWood', 0x23151a, { roughness: 0.8 });
  const cyanGlow = a.emissive('neonCyan', 0x29f2ff, 2.8);
  const pinkGlow = a.emissive('neonPink', 0xff2e7e, 2.4);
  const warmGlow = a.emissive('lanternWarm', 0xffa64d, 2.2);
  const paper = a.mat('lanternPaper', 0xffb35c, { roughness: 0.7, emissive: 0xff5b18, emissiveIntensity: 0.55 });

  // Distant city, one instanced draw call for the towers.
  const count = 26;
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const buildings = new THREE.InstancedMesh(geo, dark, count);
  const dummy = new THREE.Object3D();
  const windowPositions = [];
  for (let i = 0; i < count; i++) {
    const h = 5 + rng() * 18;
    const w = 1.1 + rng() * 3.4;
    const x = (rng() - 0.5) * 38;
    const z = -16 - rng() * 18;
    dummy.position.set(x, h / 2 - 1, z);
    dummy.scale.set(w, h, 1.6 + rng() * 2);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    buildings.setMatrixAt(i, dummy.matrix);
    for (let j = 0; j < 14; j++) {
      if (rng() > 0.6) continue;
      windowPositions.push(
        x + (rng() - 0.5) * w * 0.8,
        rng() * h,
        z + 1.0 + rng() * 0.9
      );
    }
  }
  buildings.instanceMatrix.needsUpdate = true;
  buildings.frustumCulled = false;
  a.root.add(buildings);
  a.disposables.push(geo);
  a.materials.push(dark);

  const winGeo = new THREE.BufferGeometry();
  winGeo.setAttribute('position', new THREE.Float32BufferAttribute(windowPositions, 3));
  const winMat = new THREE.PointsMaterial({
    size: 0.12, map: a.tex(glowTexture('rgba(120,220,255,0.9)')),
    color: 0x9ceeff, transparent: true, opacity: 0.8,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
  });
  a.materials.push(winMat);
  const windows = new THREE.Points(winGeo, winMat);
  windows.frustumCulled = false;
  a.root.add(windows);
  a.disposables.push(winGeo);

  // Rooftop rails behind the ring.
  a.addBox([20, 0.18, 0.18], [0, 1.05, -6.3], mid);
  for (let x = -9.5; x <= 9.5; x += 1.9) {
    a.addBox([0.09, 1.05, 0.09], [x, 0.53, -6.3], black);
  }
  a.addBox([20, 0.08, 0.08], [0, 0.68, -6.3], cyanGlow, [0, 0, 0]);

  // Stone torii gate.
  const baseY = 0;
  for (const side of [-1, 1]) {
    a.addBox([0.55, 5.3, 0.55], [side * 4.05, 2.65, -5.0], red);
    a.addBox([1.0, 0.35, 1.2], [side * 4.05, 0.17, -5.0], black);
    a.addBox([0.42, 0.25, 0.42], [side * 4.05, 5.24, -5.0], black);
  }
  a.addBox([10.2, 0.5, 0.72], [0, 5.1, -5.0], red);
  a.addBox([10.4, 0.16, 0.86], [0, 5.37, -5.0], black);
  a.addBox([8.4, 0.32, 0.55], [0, 4.32, -5.0], red);
  a.addBox([8.6, 0.12, 0.66], [0, 4.51, -5.0], cyanGlow);
  a.addKanji('雷', [0, 3.9, -4.68], 1.15, '#54f6ff');
  a.addBox([0.22, 1.1, 0.12], [0, 4.6, -4.74], black);

  // Hanging lanterns.
  for (const side of [-1, 1]) {
    for (const offset of [0, 1.4]) {
      const x = side * (2.05 + offset);
      a.addBox([0.035, 0.75, 0.035], [x, 4.55, -4.9], black);
      const body = a.addSphere(0.22, [x, 4.13, -4.9], paper, [1, 1.25, 1]);
      body.rotation.y = rng() * 3;
      a.addBox([0.22, 0.05, 0.22], [x, 4.38, -4.9], black);
      a.addBox([0.16, 0.04, 0.16], [x, 3.88, -4.9], black);
      a.addGlow([x, 4.12, -4.75], 'rgba(255,150,60,0.85)', 1.5, 0.45);
    }
  }

  // Neon signage.
  a.addSign('MUKTIVERSO', [-7.3, 4.0, -5.6], [4.4, 1.1], '#29f2ff', 'FIGHTING LEAGUE', 0.14, 0.82);
  a.addSign('NEO-KYOTO', [7.2, 3.25, -5.3], [3.2, 0.8], '#ff2e7e', 'SECTOR 09', -0.14, 0.72);
  a.addKanji('雷', [-7.2, 2.2, -3.4], 1.6, '#52f5ff', 0.3);
  a.addKanji('闘', [7.5, 1.8, -3.0], 1.25, '#ff2e7e', -0.3);
  for (const side of [-1, 1]) {
    a.addBox([0.12, 4.2, 0.12], [side * 7.7, 2.1, -5.5], black);
    a.addBox([0.15, 0.12, 0.15], [side * 7.7, 4.2, -5.5], side < 0 ? cyanGlow : pinkGlow);
  }

  // Shrine roof silhouette, barely visible behind the gate.
  a.addBox([7.2, 0.35, 2.8], [0, 3.1, -10.2], wood);
  a.addBox([8.8, 0.3, 3.4], [0, 3.4, -10.2], black, [0.05, 0, 0]);
  for (const side of [-1, 1]) {
    a.addBox([0.3, 3.0, 0.3], [side * 3.0, 1.5, -10.2], red);
  }
  a.addBox([7.0, 0.18, 0.2], [0, 2.2, -8.8], warmGlow);

  // Street furniture & crowd.
  for (const x of [-6.3, 6.3]) {
    a.addCylinder(0.12, 0.16, 3.4, [x, 1.7, -2.9], black, [0, 0, 0], 8);
    a.addSphere(0.17, [x, 3.45, -2.9], warmGlow, [1, 1.2, 1]);
    a.addGlow([x, 3.45, -2.65], 'rgba(255,180,90,0.9)', 1.4, 0.4);
  }
  a.addCrowd(26, -7.0, 0.82, 9.0, 0x060911, 0.4);

  // Light haze at the feet of the city.
  a.addGlow([0, 0.7, -14], 'rgba(40,120,255,0.35)', 18, 0.25);
  a.addGlow([0, 3.2, -12], 'rgba(255,46,126,0.18)', 12, 0.18);
}
