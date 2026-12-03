import * as THREE from 'three';
import { mesh, sphere, box, cone, torus, cylinder } from './rigUtils.js';

export function buildHead(model) {
  const { palette, data, height: s, build } = model;
  const bulk = build.bulk || 1;
  const head = model.parts.head;

  const skin = model.mat('skin', palette.skin, { roughness: 0.72 });
  const skinShade = model.mat('skinShade', palette.skinShadow, { roughness: 0.8 });
  const hair = model.mat('hair', palette.hair, { roughness: 0.58, metalness: 0.04 });
  const hairShine = model.mat('hairShine', palette.hairShine || palette.hair, { roughness: 0.35 });
  const eyeWhite = model.mat('eyeWhite', 0xf1efe9, { roughness: 0.28 });
  const eye = new THREE.MeshStandardMaterial({
    color: palette.eye,
    emissive: palette.eye,
    emissiveIntensity: 1.8,
    roughness: 0.2,
    metalness: 0.1
  });
  model.materials.push(eye);
  model.mat('dark', 0x08090d, { roughness: 0.55 });

  const r = 0.155 * s;
  const cy = 0.13 * s;

  // Skull mass
  sphere(head, r, skin, [0, cy, 0], [0.93, 1.06, 0.92], 18);
  // jaw / chin
  sphere(head, r * 0.82, skin, [0, cy - r * 0.58, r * 0.12], [0.82, 0.68, 0.84], 14);
  sphere(head, r * 0.38, skinShade, [0, cy - r * 0.88, r * 0.28], [1.1, 0.6, 0.8], 10);
  // brow / cheek planes
  sphere(head, r * 0.74, skinShade, [0, cy + r * 0.12, r * 0.26], [1.0, 0.55, 0.6], 12);
  // nose
  cone(head, r * 0.15, r * 0.36, skinShade, [0, cy - r * 0.12, r * 0.93], [Math.PI / 2.4, 0, 0], 8);
  sphere(head, r * 0.1, skinShade, [0, cy - r * 0.22, r * 0.92], [1, 0.7, 1], 8);
  // ears
  for (const side of [-1, 1]) {
    sphere(head, r * 0.22, skinShade, [side * r * 0.94, cy - r * 0.1, 0.012], [0.5, 1.0, 0.8], 8);
  }

  // Eyes — stylized, slightly angled.
  for (const side of [-1, 1]) {
    const ex = side * r * 0.36;
    const ey = cy + r * 0.14;
    const ez = r * 0.75;
    sphere(head, r * 0.17, eyeWhite, [ex, ey, ez], [1.35, 0.62, 0.46], 10);
    sphere(head, r * 0.083, eye, [ex + side * r * 0.015, ey, ez + r * 0.09], [1, 1, 0.65], 8);
    box(head, [r * 0.45, r * 0.075, r * 0.1], hair, [ex, ey + r * 0.24, ez + r * 0.03], [0, 0, side * -0.16]);
  }
  // mouth
  box(head, [r * 0.4, r * 0.045, r * 0.06], skinShade, [0, cy - r * 0.56, r * 0.77], [0, 0, 0]);

  // neck collar / throat shape
  cylinder(head, r * 0.42, r * 0.5, r * 0.3, skinShade, [0, cy - r * 0.98, 0], [0, 0, 0], 10);

  buildHair(model, head, hair, hairShine, r, cy);
  buildFaceGear(model, head, r, cy);
}

function hairCap(parent, r, cy, material, opts = {}) {
  const geo = new THREE.SphereGeometry(
    r * (opts.radiusScale || 1.055),
    18,
    12,
    0,
    Math.PI * 2,
    0,
    opts.thetaLength || Math.PI * 0.68
  );
  const cap = new THREE.Mesh(geo, material);
  cap.position.set(0, cy + r * (opts.y || 0.02), r * (opts.z || -0.01));
  cap.rotation.x = opts.tilt || -0.18;
  cap.castShadow = true;
  cap.receiveShadow = true;
  parent.add(cap);
  return cap;
}

function buildHair(model, head, hair, shine, r, cy) {
  const style = model.data.hair;

  if (style === 'bald') {
    // tattoo band + subtle scalp sheen
    torus(head, r * 0.67, r * 0.035, model.mat('tattoo', 0x1b1a26), [0, cy + r * 0.45, -0.01], [Math.PI / 2, 0, 0], Math.PI * 1.4, 18);
    sphere(head, r * 0.72, shine, [0, cy + r * 0.6, -0.015], [0.9, 0.3, 0.8], 12);
    return;
  }

  if (style === 'hood') {
    const hoodMat = model.mat('hood', model.palette.cloth, { roughness: 0.92 });
    const hood = new THREE.Mesh(
      new THREE.SphereGeometry(r * 1.16, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.82),
      hoodMat
    );
    hood.position.set(0, cy + r * 0.06, -r * 0.03);
    hood.rotation.x = -0.3;
    hood.castShadow = true;
    head.add(hood);
    // pointed cowl at the back
    cone(head, r * 0.6, r * 1.1, hoodMat, [0, cy - r * 0.22, -r * 0.9], [Math.PI * 0.92, 0, 0], 10);
    // cowl wrapping the shoulders
    torus(head, r * 0.62, r * 0.16, hoodMat, [0, cy - r * 1.0, 0], [Math.PI / 2, 0, 0], Math.PI * 2, 16);
    return;
  }

  hairCap(head, r, cy, hair);

  if (style === 'topknot') {
    sphere(head, r * 0.54, hair, [0, cy + r * 0.98, -r * 0.22], [1, 0.9, 1], 12);
    cylinder(head, r * 0.3, r * 0.34, r * 0.16, model.mat('hairBand', model.palette.trim, { roughness: 0.5 }), [0, cy + r * 0.72, -r * 0.2], [0, 0, 0], 10);
    sphere(head, r * 0.32, hair, [0, cy + r * 1.23, -r * 0.28], [1, 1.2, 1], 10);
    // sideburns
    box(head, [r * 0.14, r * 0.55, r * 0.18], hair, [-r * 0.82, cy - r * 0.13, r * 0.28], [0, 0, 0.1]);
    box(head, [r * 0.14, r * 0.55, r * 0.18], hair, [r * 0.82, cy - r * 0.13, r * 0.28], [0, 0, -0.1]);
  } else if (style === 'ponytail') {
    const tail = new THREE.Group();
    tail.position.set(0, cy + r * 0.38, -r * 0.92);
    head.add(tail);
    model.hairSegments.push({ group: tail, axis: 'x', amp: 0.14, phase: 0.5 });
    sphere(tail, r * 0.34, hair, [0, 0, 0], [1, 1, 1], 10);
    let y = 0;
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Group();
      seg.position.set(0, y, -r * 0.12);
      tail.add(seg);
      const len = r * (0.62 - i * 0.07);
      cylinder(seg, r * (0.24 - i * 0.035), r * (0.28 - i * 0.04), len, hair, [0, -len / 2, 0], [0, 0, 0], 8);
      sphere(seg, r * (0.25 - i * 0.038), shine, [0, -len * 0.6, 0], [0.6, 1, 0.6], 8);
      y -= len;
    }
    // fringe
    box(head, [r * 0.85, r * 0.15, r * 0.18], hair, [0, cy + r * 0.62, r * 0.66], [0.1, 0, 0.28]);
  } else if (style === 'odango') {
    // Chun Li's twin ox-horn buns, wrapped with white ribbons.
    const ribbon = model.mat('ribbon', model.palette.cloth, { roughness: 0.72 });
    for (const side of [-1, 1]) {
      const bun = new THREE.Group();
      bun.position.set(side * r * 0.66, cy + r * 0.86, -r * 0.14);
      bun.rotation.z = side * -0.32;
      head.add(bun);
      sphere(bun, r * 0.3, hair, [0, 0, 0], [1, 0.98, 1], 12);
      torus(bun, r * 0.28, r * 0.05, ribbon, [0, 0, 0], [0, 0, Math.PI / 2], Math.PI * 2, 14);
      box(bun, [r * 0.12, r * 0.34, r * 0.05], ribbon, [side * r * 0.2, -r * 0.18, -r * 0.12], [0, 0, side * 0.35]);
    }
    // swept fringe and loose side strands
    box(head, [r * 0.92, r * 0.16, r * 0.16], hair, [0, cy + r * 0.6, r * 0.64], [0.12, 0, 0.22]);
    for (const side of [-1, 1]) {
      box(head, [r * 0.1, r * 0.5, r * 0.12], hair, [side * r * 0.84, cy - r * 0.16, r * 0.18], [0, 0, side * -0.08]);
    }
  } else if (style === 'fade') {
    // CJ's close-cropped fade with a crisp line-up.
    hairCap(head, r, cy, hair, { thetaLength: Math.PI * 0.52, radiusScale: 1.024, y: -0.015 });
    box(head, [r * 0.92, r * 0.075, r * 0.1], shine, [0, cy + r * 0.55, r * 0.63], [0.1, 0, 0]);
    for (const side of [-1, 1]) {
      box(head, [r * 0.12, r * 0.34, r * 0.16], hair, [side * r * 0.84, cy + r * 0.02, r * 0.18], [0, 0, side * -0.1]);
    }
  } else if (style === 'curls') {
    const rand = model.rng;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const rr = r * (0.55 + rand() * 0.22);
      sphere(
        head,
        r * (0.18 + rand() * 0.1),
        i % 3 === 0 ? shine : hair,
        [Math.cos(a) * rr * 0.9, cy + r * 0.55 + Math.sin(a * 2) * r * 0.28 + rand() * r * 0.2, Math.sin(a) * rr * 0.7 - r * 0.2],
        [1, 1, 1],
        8
      );
    }
  } else if (style === 'braid') {
    const braid = new THREE.Group();
    braid.position.set(0, cy + r * 0.15, -r * 0.98);
    head.add(braid);
    model.hairSegments.push({ group: braid, axis: 'x', amp: 0.1, phase: 1.2 });
    for (let i = 0; i < 5; i++) {
      const seg = new THREE.Group();
      seg.position.set(0, -i * r * 0.38, -r * 0.05);
      braid.add(seg);
      sphere(seg, r * (0.25 - i * 0.025), i % 2 ? hair : shine, [0, 0, 0], [1, 1.2, 1], 8);
    }
    cylinder(head, r * 0.58, r * 0.58, r * 0.16, model.mat('hairBand', model.palette.trim), [0, cy + r * 0.58, -r * 0.18], [0, 0, 0], 12);
    // loose side strands
    for (const side of [-1, 1]) {
      cylinder(head, r * 0.1, r * 0.16, r * 0.8, hair, [side * r * 0.8, cy - r * 0.3, r * 0.2], [0, 0, side * 0.1], 6);
    }
  }
}

function buildFaceGear(model, head, r, cy) {
  const outfit = model.data.outfit;
  if (model.data.accessory === 'mask' || outfit === 'ninja') {
    const maskMat = model.mat('mask', model.palette.primaryDark, { roughness: 0.95 });
    sphere(head, r * 0.74, maskMat, [0, cy - r * 0.44, r * 0.35], [0.96, 0.64, 0.6], 12);
    box(head, [r * 0.95, r * 0.12, r * 0.28], maskMat, [0, cy - r * 0.17, r * 0.68], [0, 0, 0]);
    // glowing eye slits
    const glow = new THREE.MeshStandardMaterial({ color: model.palette.eye, emissive: model.palette.eye, emissiveIntensity: 2.4, roughness: 0.2 });
    model.materials.push(glow);
    for (const side of [-1, 1]) {
      box(head, [r * 0.32, r * 0.045, r * 0.05], glow, [side * r * 0.36, cy + r * 0.14, r * 0.84], [0, 0, side * -0.12]);
    }
  }

  if (model.data.accessory === 'ropes') {
    const ropeMat = model.mat('rope', 0xd8c9a8, { roughness: 0.95 });
    torus(head, r * 0.58, r * 0.055, ropeMat, [0, cy + r * 0.72, -r * 0.04], [Math.PI / 2, 0, 0], Math.PI * 2, 18);
    // hanging tail from the mongkhon
    cylinder(head, r * 0.07, r * 0.1, r * 0.38, ropeMat, [0, cy + r * 0.48, -r * 0.42], [0.25, 0, 0], 6);
  }

  if (model.data.accessory === 'cap') {
    const capMat = model.mat('cap', model.palette.primary, { roughness: 0.82, metalness: 0.04 });
    const capDark = model.mat('capDark', model.palette.primaryDark, { roughness: 0.85 });
    const crown = new THREE.Mesh(
      new THREE.SphereGeometry(r * 1.04, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      capMat
    );
    crown.position.set(0, cy + r * 0.5, -r * 0.04);
    crown.rotation.x = -0.08;
    crown.castShadow = true;
    head.add(crown);
    // soft brim, angled over the eyes
    box(head, [r * 1.18, r * 0.07, r * 0.62], capDark, [0, cy + r * 0.52, r * 0.78], [-0.18, 0, 0]);
    cylinder(head, r * 0.055, r * 0.055, r * 0.035, capDark, [0, cy + r * 1.0, -r * 0.06], [0, 0, 0], 8);
  }

  if (model.data.id === 'titan') {
    // heavy brow scar
    box(head, [r * 0.55, r * 0.06, r * 0.05], model.mat('scar', 0xc9947e, { roughness: 0.7 }), [r * 0.28, cy + r * 0.38, r * 0.83], [0, 0, -0.35]);
    // short beard
    sphere(head, r * 0.6, model.mat('beard', 0x281c17, { roughness: 0.9 }), [0, cy - r * 0.72, r * 0.34], [0.9, 0.5, 0.7], 10);
  }

  if (model.data.id === 'kai') {
    // headband tails at the back
    const band = model.mat('headband', model.palette.primary, { roughness: 0.7 });
    cylinder(head, r * 0.99, r * 0.99, r * 0.12, band, [0, cy + r * 0.46, r * 0.02], [0, 0, 0], 16);
    const tail = new THREE.Group();
    tail.position.set(0, cy + r * 0.4, -r * 0.9);
    head.add(tail);
    model.clothSegments.push({ group: tail, baseX: 0.1, amp: 0.12, phase: 0.2, length: 2 });
    for (let i = 0; i < 2; i++) {
      box(tail, [r * 0.14, r * 0.65, r * 0.03], band, [0, -r * 0.3 - i * r * 0.05, -i * r * 0.02], [0, 0, i ? 0.18 : -0.12]);
    }
  }
}
