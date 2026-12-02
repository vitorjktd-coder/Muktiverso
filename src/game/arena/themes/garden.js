import * as THREE from 'three';
import { glowTexture } from '../textures.js';

export function buildGarden(a) {
  const rng = a.rng;
  const stone = a.mat('gardenStone', 0x3a4138, { roughness: 0.86, metalness: 0.08 });
  const stoneDark = a.mat('gardenStoneDark', 0x20261f, { roughness: 0.9 });
  const wood = a.mat('gardenWood', 0x4b1c18, { roughness: 0.72, metalness: 0.1 });
  const woodDark = a.mat('gardenWoodDark', 0x28100f, { roughness: 0.82 });
  const roof = a.mat('gardenRoof', 0x25272a, { roughness: 0.65, metalness: 0.22 });
  const green = a.mat('bambooGreen', 0x496b3b, { roughness: 0.68 });
  const greenLight = a.mat('bambooLight', 0x7b9b4c, { roughness: 0.58 });
  const leaf = a.mat('bambooLeaf', 0x394f2f, { roughness: 0.8 });
  const gold = a.emissive('gardenGold', 0xffc247, 2.0);
  const warm = a.emissive('gardenWarm', 0xffb35c, 2.5);
  const paper = a.mat('gardenPaper', 0xffe0ac, { roughness: 0.8, emissive: 0xff9a38, emissiveIntensity: 0.45 });
  const water = new THREE.MeshStandardMaterial({
    color: 0x2b6b6a, emissive: 0x0a3b3c, emissiveIntensity: 0.3,
    roughness: 0.08, metalness: 0.5, transparent: true, opacity: 0.72
  });
  a.materials.push(water);

  // Distant hills.
  for (let i = 0; i < 8; i++) {
    const x = -28 + i * 8;
    a.addSphere(8 + rng() * 5, [x, -4 + rng() * 2, -26 - rng() * 5], a.mat('hill', 0x18251d, { roughness: 1 }), [1.2, 0.42, 0.7]);
  }

  // Bamboo forest (instanced canes + leaves).
  const caneCount = 42;
  const caneGeo = new THREE.CylinderGeometry(0.035, 0.06, 1, 6);
  const caneMesh = new THREE.InstancedMesh(caneGeo, green, caneCount);
  const dummy = new THREE.Object3D();
  const leaves = [];
  for (let i = 0; i < caneCount; i++) {
    const side = i % 2 ? 1 : -1;
    const x = side * (9.4 + rng() * 5.8);
    const z = -7.5 + rng() * 6;
    const h = 4 + rng() * 6;
    dummy.position.set(x, h / 2, z);
    dummy.scale.set(1, h, 1);
    dummy.rotation.set((rng() - 0.5) * 0.12, rng() * 3, (rng() - 0.5) * 0.12);
    dummy.updateMatrix();
    caneMesh.setMatrixAt(i, dummy.matrix);
    if (rng() > 0.45) {
      for (let k = 0; k < 4; k++) {
        leaves.push([x + (rng() - 0.5) * 1.3, h * (0.55 + rng() * 0.4), z + (rng() - 0.5) * 1.2]);
      }
    }
  }
  caneMesh.instanceMatrix.needsUpdate = true;
  caneMesh.frustumCulled = false;
  a.root.add(caneMesh);
  a.disposables.push(caneGeo);
  a.materials.push(green);

  const leafGeo = new THREE.PlaneGeometry(0.7, 0.22);
  const leafMesh = new THREE.InstancedMesh(leafGeo, leaf, leaves.length);
  leaves.forEach((p, i) => {
    dummy.position.set(p[0], p[1], p[2]);
    dummy.rotation.set(rng() * 2, rng() * 3, rng() * 2);
    dummy.scale.setScalar(0.8 + rng() * 1.4);
    dummy.updateMatrix();
    leafMesh.setMatrixAt(i, dummy.matrix);
  });
  leafMesh.instanceMatrix.needsUpdate = true;
  leafMesh.frustumCulled = false;
  a.root.add(leafMesh);
  a.disposables.push(leafGeo);
  a.materials.push(leaf);

  // A few closer bamboo clusters for depth.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const x = side * (7.7 + i * 0.55);
      const z = -2.2 - i * 1.4;
      const h = 3.4 + rng() * 2.2;
      a.addCylinder(0.055, 0.09, h, [x, h / 2, z], i % 2 ? greenLight : green, [0, 0, side * 0.05], 6);
      for (let j = 0; j < 4; j++) {
        a.addCylinder(0.06, 0.065, 0.05, [x, 1 + j * (h / 5), z], greenLight, [0, 0, 0], 6);
      }
      for (let j = 0; j < 4; j++) {
        const lp = a.addPlane([0.8, 0.2], [x + side * (0.5 + rng() * 0.5), h * 0.6 + j * 0.5, z], leaf, [rng(), rng() * 3, rng()]);
        lp.castShadow = false;
      }
    }
  }

  // Pavilion shrine in the back.
  a.addBox([8.0, 0.5, 4.2], [0, 0.25, -9.2], stoneDark);
  for (const side of [-1, 1]) {
    for (const z of [-10.3, -8.1]) {
      a.addCylinder(0.2, 0.24, 3.5, [side * 3.1, 2.1, z], wood, [0, 0, 0], 8);
    }
  }
  a.addBox([7.4, 0.4, 3.6], [0, 3.9, -9.2], woodDark);
  a.addBox([9.6, 0.28, 5.0], [0, 4.15, -9.2], roof, [0.08, 0, 0]);
  a.addBox([8.8, 0.22, 4.4], [0, 4.48, -9.2], roof, [0.14, 0, 0]);
  // roof upturned corners
  for (const side of [-1, 1]) {
    a.addBox([1.8, 0.16, 4.2], [side * 5.1, 4.25, -9.2], roof, [0.12, 0, side * 0.1]);
    a.addBox([1.4, 0.1, 3.6], [side * 5.5, 4.5, -9.2], roof, [0.2, 0, side * 0.16]);
  }
  a.addBox([6.8, 0.2, 0.18], [0, 3.55, -7.5], gold);
  a.addKanji('和', [0, 3.3, -7.25], 1.3, '#ffd270');
  // Lanterns under the eaves.
  for (const x of [-2.4, 0, 2.4]) {
    a.addBox([0.025, 0.6, 0.025], [x, 3.4, -7.7], woodDark);
    a.addSphere(0.18, [x, 3.05, -7.7], paper, [1, 1.25, 1]);
    a.addGlow([x, 3.02, -7.5], 'rgba(255,180,90,0.8)', 1.7, 0.4);
  }

  // Stone lanterns.
  for (const side of [-1, 1]) {
    const x = side * 5.2;
    const z = -1.4;
    a.addBox([0.5, 0.22, 0.5], [x, 0.11, z], stoneDark);
    a.addCylinder(0.12, 0.17, 0.9, [x, 0.66, z], stone, [0, 0, 0], 6);
    a.addBox([0.42, 0.16, 0.42], [x, 1.18, z], stone);
    a.addBox([0.3, 0.28, 0.3], [x, 1.4, z], warm);
    a.addBox([0.48, 0.1, 0.48], [x, 1.58, z], stone);
    a.addGlow([x, 1.4, z + 0.15], 'rgba(255,180,80,0.9)', 1.5, 0.45);
    a.addPointLight([x, 1.4, z + 0.3], 0xffb35c, 8, 8, 2);
  }

  // Bridge on the left.
  const bx = -7.8;
  a.addBox([3.8, 0.22, 1.5], [bx, 0.75, -5.2], wood, [0, 0, 0.1]);
  for (const side of [-1, 1]) {
    a.addBox([4.0, 0.12, 0.12], [bx, 1.35, -5.2 + side * 0.7], wood);
    for (let i = -1; i <= 1; i++) {
      a.addCylinder(0.06, 0.06, 0.7, [bx + i * 1.4, 1.05, -5.2 + side * 0.7], wood, [0, 0, 0], 5);
    }
  }

  // Waterfall on the right.
  const fallMat = new THREE.MeshBasicMaterial({ color: 0x9de7df, transparent: true, opacity: 0.26, depthWrite: false, blending: THREE.AdditiveBlending });
  a.materials.push(fallMat);
  const fall = a.addPlane([2.8, 7.2], [10.6, 3.8, -9.5], fallMat, [0, -0.2, 0]);
  fall.renderOrder = 1;
  const fall2 = a.addPlane([1.2, 5.8], [10.3, 3.0, -9.3], fallMat.clone(), [0, -0.2, 0]);
  fall2.material.opacity = 0.18;
  a.materials.push(fall2.material);
  a.addGlow([10.4, 1.0, -8.8], 'rgba(180,255,240,0.35)', 5, 0.3);
  a.addCylinder(1.2, 1.8, 1.0, [10.4, 0.2, -9.4], water, [0, 0, 0], 12);

  // Fallen petal haze / warm mist.
  a.addGlow([0, 0.6, -8], 'rgba(255,190,130,0.2)', 18, 0.28);
  a.addGlow([-8.5, 1.2, -4], 'rgba(170,255,150,0.18)', 8, 0.2);

  // Lantern strings.
  for (let i = 0; i < 5; i++) {
    const x = -4 + i * 2;
    a.addSphere(0.13, [x, 3.4 + Math.sin(i * 1.4) * 0.12, -3.8], paper, [1, 1.2, 1]);
    a.addGlow([x, 3.4, -3.65], 'rgba(255,170,80,0.7)', 0.9, 0.35);
  }

  a.addCrowd(22, -7.2, 0.8, 9.2, 0x10140e, 0.45);
}
