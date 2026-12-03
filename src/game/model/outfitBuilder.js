import * as THREE from 'three';
import { mesh, sphere, box, cylinder, torus, lathe, cone, capsule } from './rigUtils.js';

export function buildOutfit(model) {
  const { palette, data, dims } = model;
  const s = model.height;
  const bulk = dims.bulk;
  const outfit = data.outfit;

  const cloth = model.mat('cloth', palette.cloth, { roughness: 0.9 });
  const primary = model.mat('outfitPrimary', palette.primary, { roughness: 0.62, metalness: 0.08 });
  const primaryDark = model.mat('outfitDark', palette.primaryDark, { roughness: 0.8 });
  const secondary = model.mat('outfitSecondary', palette.secondary, { roughness: 0.78, metalness: 0.1 });
  const trim = model.mat('outfitTrim', palette.trim, { roughness: 0.45, metalness: 0.35 });
  const metal = model.mat('metal', palette.metal, { roughness: 0.3, metalness: 0.82 });
  const leather = model.mat('leather', 0x19151a, { roughness: 0.7, metalness: 0.12 });
  const skin = model.materials.skin;

  const torsoProfile = [
    [0.001, 0.0], [0.145, 0.015], [0.2, 0.09], [0.235, 0.19],
    [0.265, 0.29], [0.295, 0.36], [0.265, 0.44], [0.21, 0.5], [0.155, 0.53]
  ];
  const addTorsoShell = (material, scale = 1.065, y = 0.004) =>
    lathe(model.parts.spine, torsoProfile, material, [0, y, 0], [(dims.torsoWidth / 0.22) * scale, 1.005, 0.64 * scale], 20);

  const addPants = (material, tight = false) => {
    const radius = tight ? 0.083 : 0.1;
    for (const key of ['L', 'R']) {
      const hip = model.joints[`hip${key}`];
      const knee = model.joints[`knee${key}`];
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(radius * s * bulk, dims.thighLen, 4, 10), material);
      thigh.position.y = -dims.thighLen / 2;
      thigh.castShadow = true;
      hip.add(thigh);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.92 * s * bulk, dims.shinLen, 4, 10), material);
      shin.position.y = -dims.shinLen / 2;
      shin.castShadow = true;
      knee.add(shin);
    }
  };

  const addBoots = (material, bootColor = leather, heightScale = 1) => {
    for (const key of ['L', 'R']) {
      const foot = model.parts[`foot${key}`];
      const ankle = model.joints[`ankle${key}`];
      box(foot, [0.14 * s, 0.09 * s, 0.29 * s], bootColor, [0, -0.045 * s, 0.06 * s], [0, 0, 0]);
      sphere(foot, 0.072 * s, bootColor, [0, -0.035 * s, 0.18 * s], [1, 0.8, 1.2], 10);
      cylinder(ankle, 0.085 * s * heightScale, 0.095 * s, 0.16 * s * heightScale, material, [0, -0.09 * s, 0], [0, 0, 0], 10);
      torus(ankle, 0.085 * s, 0.018 * s, trim, [0, -0.02 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
    }
  };

  const addBareFeet = () => {
    for (const key of ['L', 'R']) {
      const foot = model.parts[`foot${key}`];
      box(foot, [0.12 * s, 0.07 * s, 0.27 * s], skin, [0, -0.035 * s, 0.06 * s], [0, 0, 0]);
      sphere(foot, 0.065 * s, skin, [0, -0.03 * s, 0.17 * s], [1, 0.7, 1.15], 10);
    }
  };

  const addSash = (material, length = 1) => {
    const belt = cylinder(model.parts.spine, 0.235 * s, 0.24 * s, 0.09 * s, material, [0, 0.04 * s, 0], [0, 0, 0], 16);
    belt.scale.z = 0.72;
    const tail = new THREE.Group();
    tail.position.set(0.02 * s, 0.03 * s, -0.16 * s);
    model.parts.spine.add(tail);
    model.clothSegments.push({ group: tail, baseX: 0.05, amp: 0.11, phase: 1.3, length: 2 });
    for (let i = 0; i < 3; i++) {
      box(tail, [0.11 * s, 0.36 * s * length, 0.028 * s], material, [0.03 * s * i, -0.2 * s * length - i * 0.03 * s, -0.02 * s * i], [0.08, 0, i * 0.16 - 0.16]);
    }
  };

  const addBelt = (material, y = 0.025, radius = 0.235) => {
    const belt = cylinder(model.parts.spine, radius * s, radius * s, 0.075 * s, material, [0, y, 0], [0, 0, 0], 16);
    belt.scale.z = 0.74;
    box(model.parts.spine, [0.1 * s, 0.075 * s, 0.04 * s], trim, [0, y, 0.17 * s], [0, 0, 0]);
  };

  const addArmWraps = (material, fore = true) => {
    for (const key of ['L', 'R']) {
      if (fore) {
        for (let i = 0; i < 3; i++) {
          torus(model.joints[`elbow${key}`], 0.064 * s * bulk, 0.014 * s, material, [0, -dims.foreArmLen * (0.25 + i * 0.22), 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
        }
      }
      torus(model.joints[`shoulder${key}`], 0.08 * s * bulk, 0.018 * s, material, [0, -dims.upperArmLen * 0.4, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
    }
  };

  const addSleeves = (material) => {
    for (const key of ['L', 'R']) {
      const shoulder = model.joints[`shoulder${key}`];
      const elbow = model.joints[`elbow${key}`];
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.084 * s * bulk, dims.upperArmLen * 0.78, 4, 10), material);
      upper.position.y = -dims.upperArmLen * 0.42;
      upper.castShadow = true;
      shoulder.add(upper);
      const cuff = cylinder(elbow, 0.083 * s * bulk, 0.09 * s * bulk, 0.09 * s, material, [0, -0.02 * s, 0], [0, 0, 0], 10);
      cuff.scale.z = 0.95;
    }
  };

  switch (outfit) {
    case 'gi': {
      addTorsoShell(cloth, 1.055);
      // Lapels
      box(model.parts.chest, [0.085 * s, 0.44 * s, 0.035 * s], primary, [-0.075 * s, 0.06 * s, 0.135 * s], [0, 0, 0.18]);
      box(model.parts.chest, [0.085 * s, 0.44 * s, 0.035 * s], primary, [0.075 * s, 0.06 * s, 0.135 * s], [0, 0, -0.18]);
      box(model.parts.spine, [0.34 * s, 0.03 * s, 0.03 * s], primary, [0, 0.32 * s, 0.14 * s], [0, 0, 0]);
      addSash(primary, 0.9);
      addPants(primaryDark, false);
      // shin wraps / tabi boots
      addBoots(primaryDark, primaryDark, 0.92);
      for (const key of ['L', 'R']) {
        const ankle = model.joints[`ankle${key}`];
        torus(ankle, 0.087 * s, 0.015 * s, trim, [0, -0.09 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
      }
      // shoulder seam accents
      for (const key of ['L', 'R']) {
        const shoulder = model.joints[`shoulder${key}`];
        torus(shoulder, 0.102 * s * bulk, 0.014 * s, primary, [0, -0.012 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 14);
      }
      addArmWraps(trim, false);
      break;
    }

    case 'coat': {
      addTorsoShell(primaryDark, 1.07);
      // waistcoat panel
      lathe(model.parts.spine, torsoProfile, leather, [0, 0.005, 0], [(dims.torsoWidth / 0.22) * 1.09, 0.86, 0.655], 18);
      addBelt(trim, 0.02, 0.24);
      addPants(leather, true);
      addBoots(secondary, secondary, 1.15);
      addSleeves(primaryDark);
      // high collar
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.17 * s, 0.22 * s, 0.2 * s, 12, 1, true), primary);
      collar.position.set(0, 0.26 * s, -0.015 * s);
      collar.rotation.x = -0.12;
      collar.castShadow = true;
      model.parts.chest.add(collar);
      // long coat tails
      const tail = new THREE.Group();
      tail.position.set(0, -0.02 * s, -0.14 * s);
      model.parts.hips.add(tail);
      model.clothSegments.push({ group: tail, baseX: 0.12, amp: 0.14, phase: 0.4, length: 3 });
      for (const side of [-1, 1]) {
        const flap = new THREE.Group();
        flap.position.x = side * 0.12 * s;
        tail.add(flap);
        box(flap, [0.2 * s, 0.78 * s, 0.04 * s], primary, [0, -0.38 * s, 0], [0.18, 0, side * 0.08]);
        box(flap, [0.21 * s, 0.08 * s, 0.045 * s], trim, [0, -0.74 * s, 0], [0.18, 0, side * 0.08]);
      }
      // shoulder armor / epaulettes
      for (const key of ['L', 'R']) {
        const shoulder = model.joints[`shoulder${key}`];
        sphere(shoulder, 0.11 * s, primary, [0, 0.01 * s, 0], [1.15, 0.45, 1.0], 10);
        torus(shoulder, 0.09 * s, 0.018 * s, trim, [0, -0.01 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 1.4, 14);
      }
      break;
    }

    case 'titan': {
      // Bare chest harness
      for (const side of [-1, 1]) {
        box(model.parts.spine, [0.065 * s, 0.48 * s, 0.045 * s], leather, [side * 0.09 * s, 0.23 * s, 0.135 * s], [0.04, 0, side * 0.28]);
      }
      box(model.parts.spine, [0.32 * s, 0.07 * s, 0.06 * s], leather, [0, 0.1 * s, 0.16 * s], [0, 0, 0]);
      // belt and shorts
      addBelt(leather, 0.02, 0.29);
      const shorts = lathe(model.parts.hips, [[0.001, 0], [0.22, 0.01], [0.25, 0.1], [0.24, 0.2], [0.21, 0.24]], cloth, [0, 0.02, 0], [1.2, 1, 0.82], 16);
      addPants(secondary, false);
      addBoots(secondary, metal, 1.25);
      // Massive pauldrons
      for (const key of ['L', 'R']) {
        const side = key === 'L' ? -1 : 1;
        const shoulder = model.joints[`shoulder${key}`];
        sphere(shoulder, 0.155 * s, metal, [0, 0.015 * s, 0], [1.2, 0.72, 1.08], 12);
        sphere(shoulder, 0.135 * s, primary, [0, 0.035 * s, 0], [1.05, 0.48, 0.98], 12);
        torus(shoulder, 0.145 * s, 0.02 * s, trim, [0, 0.005 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 1.6, 14);
        // forearm / fist armor
        const elbow = model.joints[`elbow${key}`];
        sphere(elbow, 0.095 * s, metal, [0, -0.02 * s, 0], [1.15, 1.1, 1.1], 10);
        const hand = model.parts[`hand${key}`];
        sphere(hand, 0.095 * s, metal, [0, 0.005 * s, 0.01 * s], [1.2, 1.25, 1.2], 10);
        box(hand, [0.16 * s, 0.08 * s, 0.15 * s], trim, [0, 0.04 * s, 0.03 * s], [0, 0, 0]);
        // knee guards
        const knee = model.joints[`knee${key}`];
        sphere(knee, 0.1 * s, primaryDark, [0, 0.01 * s, 0.05 * s], [1.1, 1.0, 0.7], 10);
      }
      break;
    }

    case 'ninja': {
      addTorsoShell(cloth, 1.06);
      // chest wrap
      cylinder(model.parts.spine, 0.255 * s, 0.245 * s, 0.2 * s, primaryDark, [0, 0.23 * s, 0], [0, 0, 0], 14).scale.z = 0.72;
      for (let i = 0; i < 3; i++) {
        torus(model.parts.spine, 0.24 * s, 0.012 * s, primary, [0, (0.16 + i * 0.055) * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 18);
      }
      addBelt(trim, 0.015, 0.235);
      addPants(primaryDark, true);
      addBoots(leather, leather, 1.1);
      addSleeves(cloth);
      addArmWraps(primary, true);
      // thigh holsters
      for (const key of ['L', 'R']) {
        const hip = model.joints[`hip${key}`];
        box(hip, [0.08 * s, 0.16 * s, 0.1 * s], leather, [0.07 * s, -0.18 * s, 0.04 * s], [0, 0, 0.1]);
      }
      // flowing scarf
      const scarf = new THREE.Group();
      scarf.position.set(0, 0.28 * s, 0.16 * s);
      model.parts.chest.add(scarf);
      model.clothSegments.push({ group: scarf, baseX: 0.25, amp: 0.2, phase: 0.7, length: 3 });
      for (let i = 0; i < 4; i++) {
        box(scarf, [0.09 * s, 0.3 * s, 0.025 * s], i === 0 ? primary : primaryDark, [0, -0.1 * s - i * 0.2 * s, 0.02 * s + i * 0.01 * s], [0.4 + i * 0.06, 0, 0]);
      }
      break;
    }

    case 'capoeira': {
      // open vest panels, bare chest
      for (const side of [-1, 1]) {
        lathe(model.parts.spine, torsoProfile, secondary, [side * 0.11 * s, 0.004, 0], [0.35, 1.0, 0.66], 10);
        box(model.parts.chest, [0.08 * s, 0.44 * s, 0.035 * s], trim, [side * 0.13 * s, 0.06 * s, 0.135 * s], [0, 0, side * 0.08]);
      }
      // loose white pants
      addPants(cloth, false);
      for (const key of ['L', 'R']) {
        const knee = model.joints[`knee${key}`];
        const cuff = cone(knee, 0.13 * s, 0.16 * s, cloth, [0, -0.3 * s, 0], [0, 0, 0], 12);
        cuff.rotation.x = Math.PI;
        torus(knee, 0.11 * s, 0.018 * s, trim, [0, -0.37 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 14);
      }
      addBareFeet();
      addSash(primary, 0.8);
      for (const key of ['L', 'R']) {
        const wrist = model.joints[`wrist${key}`];
        for (let i = 0; i < 3; i++) {
          torus(wrist, 0.075 * s, 0.012 * s, trim, [0, 0.04 * s - i * 0.035 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
        }
        const shoulder = model.joints[`shoulder${key}`];
        torus(shoulder, 0.095 * s * bulk, 0.013 * s, trim, [0, -0.03 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
      }
      // gold ankle bands
      for (const key of ['L', 'R']) {
        const ankle = model.joints[`ankle${key}`];
        torus(ankle, 0.082 * s, 0.014 * s, trim, [0, -0.03 * s, 0.01 * s], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
      }
      break;
    }

    case 'qipao': {
      addTorsoShell(primary, 1.055);
      // high white collar and gold centre line
      cylinder(model.parts.chest, 0.155 * s, 0.19 * s, 0.085 * s, secondary, [0, 0.16 * s, 0], [0, 0, 0], 14);
      box(model.parts.chest, [0.035 * s, 0.39 * s, 0.035 * s], trim, [0, 0.055 * s, 0.145 * s], [0, 0, 0]);
      // qipao skirt with a high side split
      lathe(model.parts.hips, [[0.001, -0.34], [0.18, -0.33], [0.235, -0.2], [0.25, -0.02], [0.24, 0.04]], primary, [0, 0, 0], [1.02, 1, 0.86], 18);
      for (const side of [-1, 1]) {
        box(model.parts.hips, [0.055 * s, 0.3 * s, 0.035 * s], secondary, [side * 0.18 * s, -0.14 * s, 0.12 * s], [0, 0, side * 0.12]);
      }
      torus(model.parts.hips, 0.2 * s, 0.018 * s, trim, [0, -0.325 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 18);
      // brown tights and white fighting boots
      addPants(secondary, true);
      addBoots(cloth, cloth, 1.05);
      for (const key of ['L', 'R']) {
        const ankle = model.joints[`ankle${key}`];
        torus(ankle, 0.088 * s, 0.016 * s, trim, [0, -0.085 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 14);
      }
      // studded bracelets
      for (const key of ['L', 'R']) {
        const wrist = model.joints[`wrist${key}`];
        for (let i = 0; i < 3; i++) {
          torus(wrist, 0.072 * s, 0.013 * s, metal, [0, 0.045 * s - i * 0.032 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
        }
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          box(wrist, [0.025 * s, 0.028 * s, 0.025 * s], metal, [Math.cos(a) * 0.076 * s, 0.012 * s, Math.sin(a) * 0.076 * s], [0, -a, 0]);
        }
      }
      addArmWraps(trim, false);
      break;
    }

    case 'street': {
      // white tank top with an open green overshirt
      addTorsoShell(cloth, 1.045);
      for (const side of [-1, 1]) {
        box(model.parts.chest, [0.13 * s, 0.43 * s, 0.04 * s], primary, [side * 0.12 * s, 0.05 * s, 0.135 * s], [0, 0, side * 0.07]);
        box(model.parts.spine, [0.15 * s, 0.13 * s, 0.045 * s], primary, [side * 0.14 * s, 0.31 * s, 0.12 * s], [0, 0, side * 0.08]);
        const shoulder = model.joints[`shoulder${side < 0 ? 'L' : 'R'}`];
        capsule(shoulder, 0.098 * s * bulk, dims.upperArmLen * 0.38, primary, [0, -dims.upperArmLen * 0.18, 0], [0, 0, 0], 10);
      }
      cylinder(model.parts.chest, 0.1 * s, 0.14 * s, 0.06 * s, cloth, [0, 0.17 * s, 0], [0, 0, 0], 12);
      // gold chain
      torus(model.parts.chest, 0.12 * s, 0.011 * s, trim, [0, 0.16 * s, 0.115 * s], [0, 0, 0], Math.PI * 2, 18);
      box(model.parts.chest, [0.035 * s, 0.05 * s, 0.02 * s], trim, [0, 0.075 * s, 0.155 * s], [0, 0, 0]);
      addBelt(leather, 0.02, 0.235);
      addPants(secondary, false);
      addBoots(leather, leather, 1.02);
      for (const key of ['L', 'R']) {
        const foot = model.parts[`foot${key}`];
        box(foot, [0.15 * s, 0.035 * s, 0.3 * s], cloth, [0, -0.085 * s, 0.06 * s], [0, 0, 0]);
      }
      // gold watch on the left wrist
      torus(model.joints.wristL, 0.072 * s, 0.014 * s, trim, [0, 0.03 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
      break;
    }

    case 'muaythai':
    default: {
      // sports top + shorts
      addTorsoShell(cloth, 1.045);
      cylinder(model.parts.spine, 0.245 * s, 0.235 * s, 0.18 * s, primaryDark, [0, 0.23 * s, 0], [0, 0, 0], 14).scale.z = 0.72;
      box(model.parts.spine, [0.34 * s, 0.05 * s, 0.03 * s], primary, [0, 0.24 * s, 0.14 * s], [0, 0, 0]);
      addSash(primary, 0.55);
      // shorts
      const shorts = lathe(model.parts.hips, [[0.001, 0], [0.21, 0.0], [0.25, 0.1], [0.24, 0.19], [0.2, 0.26]], primaryDark, [0, -0.01, 0], [1.1, 1, 0.8], 16);
      for (const side of [-1, 1]) {
        box(model.parts.hips, [0.06 * s, 0.23 * s, 0.04 * s], trim, [side * 0.17 * s, -0.1 * s, 0.11 * s], [0, 0, side * 0.15]);
      }
      addBareFeet();
      addArmWraps(0xd8c9a8, true);
      for (const key of ['L', 'R']) {
        const wrist = model.joints[`wrist${key}`];
        for (let i = 0; i < 4; i++) {
          torus(wrist, 0.07 * s, 0.019 * s, model.mat('rope', 0xd8c9a8, { roughness: 0.95 }), [0, 0.055 * s - i * 0.036 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 10);
        }
        const ankle = model.joints[`ankle${key}`];
        torus(ankle, 0.083 * s, 0.02 * s, model.mat('rope', 0xd8c9a8, { roughness: 0.95 }), [0, -0.02 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
      }
      // shoulder band + headband are handled by head/body gear
      break;
    }
  }

  // Everyone gets a small under-glow / contact ring.
  const ringMat = new THREE.MeshBasicMaterial({
    color: palette.aura,
    transparent: true,
    opacity: 0.22,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  model.materials.push(ringMat);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.38, 0.52, 32), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.012;
  model.bodyPivot.add(ring);
  model.auraRing = ring;
  model.auraRingMat = ringMat;
}
