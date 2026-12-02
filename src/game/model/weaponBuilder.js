import * as THREE from 'three';
import { mesh, box, sphere, cylinder, torus, cone } from './rigUtils.js';

/**
 * Signature props. Weapons are attached to the fist so the existing hand
 * animation automatically becomes a sword swing / dagger slash.
 */
export function buildWeapon(model) {
  const { data, palette, height: s } = model;

  if (data.accessory === 'blade' || data.id === 'raven') {
    const handleMat = model.mat('weaponGrip', 0x1a1118, { roughness: 0.85 });
    const guardMat = model.mat('weaponGuard', palette.trim, { metalness: 0.85, roughness: 0.24 });
    const steel = model.mat('bladeSteel', 0xd8e2ec, { metalness: 0.95, roughness: 0.18 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: palette.aura,
      emissive: palette.aura,
      emissiveIntensity: 2.2,
      metalness: 0.2,
      roughness: 0.3
    });
    model.materials.push(glowMat);

    const blade = new THREE.Group();
    blade.position.set(0, -0.035 * s, 0.01 * s);
    model.parts.handR.add(blade);
    model.weapon = blade;

    // grip
    cylinder(blade, 0.022 * s, 0.025 * s, 0.2 * s, handleMat, [0, -0.09 * s, 0], [0, 0, 0], 8);
    // guard
    box(blade, [0.12 * s, 0.022 * s, 0.045 * s], guardMat, [0, -0.2 * s, 0], [0, 0, 0]);
    sphere(blade, 0.024 * s, guardMat, [0, 0.014 * s, 0], [1, 1, 1], 8);
    // blade body
    box(blade, [0.036 * s, 0.76 * s, 0.014 * s], steel, [0, -0.6 * s, 0], [0, 0, 0]);
    cone(blade, 0.024 * s, 0.16 * s, steel, [0, -1.05 * s, 0], [Math.PI, 0, 0], 4);
    // glowing edge
    box(blade, [0.012 * s, 0.72 * s, 0.018 * s], glowMat, [0.027 * s, -0.6 * s, 0], [0, 0, 0]);
    // tsuba ornament
    torus(blade, 0.062 * s, 0.012 * s, guardMat, [0, -0.21 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 1.35, 12);

    // scabbard at the hip (visual only)
    const sheath = new THREE.Group();
    sheath.position.set(-0.24 * s, -0.03 * s, -0.16 * s);
    sheath.rotation.set(-0.4, 0, 0.22);
    model.parts.hips.add(sheath);
    cylinder(sheath, 0.035 * s, 0.028 * s, 0.8 * s, model.mat('sheath', 0x131017, { roughness: 0.55 }), [0, -0.1 * s, 0], [0, 0, 0], 8);
    torus(sheath, 0.042 * s, 0.01 * s, guardMat, [0, 0.24 * s, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 12);
  }

  if (data.id === 'nyx') {
    const steel = model.mat('daggerSteel', 0x2a1f38, { metalness: 0.8, roughness: 0.25 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: palette.aura, emissive: palette.aura, emissiveIntensity: 1.6, metalness: 0.3, roughness: 0.3
    });
    model.materials.push(glowMat);
    for (const key of ['L', 'R']) {
      const hand = model.parts[`hand${key}`];
      const dagger = new THREE.Group();
      dagger.position.set(0, -0.04 * s, 0.02 * s);
      hand.add(dagger);
      cylinder(dagger, 0.017 * s, 0.02 * s, 0.12 * s, model.mat('gripDark', 0x151020, { roughness: 0.8 }), [0, -0.06 * s, 0], [0, 0, 0], 6);
      box(dagger, [0.034 * s, 0.42 * s, 0.009 * s], steel, [0, -0.32 * s, 0], [0, 0, 0]);
      cone(dagger, 0.021 * s, 0.1 * s, steel, [0, -0.58 * s, 0], [Math.PI, 0, 0], 4);
      box(dagger, [0.008 * s, 0.36 * s, 0.013 * s], glowMat, [0.02 * s, -0.32 * s, 0], [0, 0, 0]);
    }
  }

  if (data.stance === 'muaythai') {
    const ice = new THREE.MeshStandardMaterial({
      color: 0x9fefff,
      emissive: 0x5eeaff,
      emissiveIntensity: 1.15,
      transparent: true,
      opacity: 0.72,
      roughness: 0.1,
      metalness: 0.2
    });
    model.materials.push(ice);
    for (const key of ['L', 'R']) {
      const hand = model.parts[`hand${key}`];
      const cluster = new THREE.Group();
      hand.add(cluster);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        cone(cluster, 0.012 * s, 0.07 * s, ice, [Math.cos(a) * 0.05 * s, 0.02 * s, Math.sin(a) * 0.05 * s], [Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7], 5);
      }
    }
  }

  if (data.stance === 'capoeira') {
    const emberMat = new THREE.MeshBasicMaterial({
      color: palette.aura, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false
    });
    model.materials.push(emberMat);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16 * s, 0.012 * s, 4, 20), emberMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.012;
    model.bodyPivot.add(ring);
    model.emberRing = ring;
  }
}
