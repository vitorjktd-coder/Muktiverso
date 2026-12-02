import * as THREE from 'three';
import { mesh, sphere, capsule, box, cylinder, lathe } from './rigUtils.js';

/**
 * Builds the anatomical hierarchy. Outfit / head / weapon builders decorate it.
 * Origin is between the feet; the rig faces +Z.
 */
export function buildBody(model) {
  const { build, palette } = model;
  const s = model.height = build.height;
  const bulk = build.bulk || 1;
  const armScale = build.arm || 1;
  const legScale = build.leg || 1;

  const hipY = 0.92 * s;
  const thighLen = 0.415 * s * legScale;
  const shinLen = 0.4 * s * legScale;
  const upperArmLen = 0.3 * s * armScale;
  const foreArmLen = 0.265 * s * armScale;
  const shoulderWidth = 0.225 * s * (build.shoulders / 0.52);
  const hipWidth = 0.145 * s * (0.8 + bulk * 0.24);
  const torsoWidth = 0.2 * s * (0.82 + bulk * 0.26);

  const dims = {
    s, bulk, hipY, thighLen, shinLen, upperArmLen, foreArmLen,
    shoulderWidth, hipWidth, torsoWidth
  };
  model.dims = dims;

  const skin = model.mat('skin', palette.skin, { roughness: 0.72, metalness: 0.02 });
  const skinShade = model.mat('skinShade', palette.skinShadow, { roughness: 0.8 });

  // ── hierarchy ──────────────────────────────────────────────
  const bodyPivot = model.bodyPivot;
  const hips = new THREE.Group();
  hips.position.y = hipY;
  bodyPivot.add(hips);
  model.joints.hips = hips;

  const spine = new THREE.Group();
  hips.add(spine);
  model.joints.spine = spine;

  const chest = new THREE.Group();
  chest.position.y = 0.37 * s;
  spine.add(chest);
  model.joints.chest = chest;

  const neck = new THREE.Group();
  neck.position.y = 0.205 * s;
  chest.add(neck);
  model.joints.neck = neck;

  const head = new THREE.Group();
  head.position.y = 0.09 * s;
  neck.add(head);
  model.joints.head = head;

  // ── torso ──────────────────────────────────────────────────
  const torsoProfile = [
    [0.001, 0.0], [0.14, 0.015], [0.19, 0.09], [0.225, 0.19],
    [0.255, 0.29], [0.285, 0.36], [0.255, 0.44], [0.2, 0.5], [0.145, 0.53]
  ];
  const torso = lathe(spine, torsoProfile, skin, [0, 0.005, 0], [torsoWidth / 0.22, 1, 0.63], 20);
  model.parts.torso = torso;

  // Obliques / abdomen silhouette.
  sphere(spine, 0.19 * s, skin, [0, 0.12 * s, 0], [1.05, 0.9, 0.74]);
  sphere(spine, 0.145 * s, skinShade, [0, 0.03 * s, -0.01], [1.05, 0.7, 0.8], 12);

  // pelvic shape
  sphere(hips, 0.18 * s, skin, [0, -0.02 * s, 0], [1.0, 0.8, 0.78]);

  // ── neck ───────────────────────────────────────────────────
  cylinder(neck, 0.068 * s * bulk, 0.08 * s * bulk, 0.13 * s, skin, [0, 0.02 * s, 0], [0, 0, 0], 12);
  sphere(chest, 0.13 * s, skinShade, [0, 0.19 * s, -0.01], [1.4, 0.55, 0.8], 12);
  cylinder(neck, 0.032 * s, 0.032 * s, 0.06 * s, skinShade, [0, 0.09 * s, 0], [0, 0, 0], 8);

  // ── arms ───────────────────────────────────────────────────
  for (const side of [-1, 1]) {
    const key = side < 0 ? 'L' : 'R';
    const shoulder = new THREE.Group();
    shoulder.position.set(side * shoulderWidth, 0.155 * s, 0.005);
    chest.add(shoulder);
    model.joints[`shoulder${key}`] = shoulder;

    // deltoid
    sphere(shoulder, 0.105 * s * bulk, skin, [0, -0.005 * s, 0], [1.0, 0.95, 0.95], 14);

    capsule(shoulder, 0.072 * s * bulk, upperArmLen, skin, [0, -upperArmLen / 2, 0], [0, 0, 0], 10);

    const elbow = new THREE.Group();
    elbow.position.y = -upperArmLen;
    shoulder.add(elbow);
    model.joints[`elbow${key}`] = elbow;
    sphere(elbow, 0.063 * s * bulk, skinShade, [0, 0, 0], [1, 1, 1], 10);

    capsule(elbow, 0.058 * s * bulk, foreArmLen, skin, [0, -foreArmLen / 2, 0], [0, 0, 0], 10);

    const wrist = new THREE.Group();
    wrist.position.y = -foreArmLen;
    elbow.add(wrist);
    model.joints[`wrist${key}`] = wrist;

    // Hand / fist. Slight forward-facing block reads better in profile.
    const hand = new THREE.Group();
    hand.position.set(0, -0.045 * s, 0.01 * s);
    wrist.add(hand);
    sphere(hand, 0.064 * s * bulk, skin, [0, 0, 0], [1.0, 1.18, 0.98], 12);
    box(hand, [0.1 * s, 0.055 * s, 0.1 * s], skinShade, [0, 0.01 * s, 0.035 * s], [0, 0, 0]);
    model.parts[`hand${key}`] = hand;
    model.joints[`hand${key}`] = hand;

    // subtle tendon / wrap line
    cylinder(elbow, 0.061 * s * bulk, 0.059 * s * bulk, 0.03 * s, skinShade, [0, -0.03 * s, 0], [0, 0, 0], 8);
  }

  // ── legs ───────────────────────────────────────────────────
  for (const side of [-1, 1]) {
    const key = side < 0 ? 'L' : 'R';
    const hip = new THREE.Group();
    hip.position.set(side * hipWidth, -0.015 * s, 0);
    hips.add(hip);
    model.joints[`hip${key}`] = hip;

    sphere(hip, 0.088 * s * bulk, skin, [0, 0, 0], [1, 0.9, 0.95], 10);

    capsule(hip, 0.092 * s * bulk, thighLen, skin, [0, -thighLen / 2, 0], [0, 0, 0], 10);

    const knee = new THREE.Group();
    knee.position.y = -thighLen;
    hip.add(knee);
    model.joints[`knee${key}`] = knee;
    sphere(knee, 0.078 * s * bulk, skinShade, [0, 0, 0.005], [0.95, 0.9, 0.95], 10);

    capsule(knee, 0.074 * s * bulk, shinLen, skin, [0, -shinLen / 2, 0], [0, 0, 0], 10);

    const ankle = new THREE.Group();
    ankle.position.y = -shinLen;
    knee.add(ankle);
    model.joints[`ankle${key}`] = ankle;

    // foot is built in outfit pass so boots/skin can differ
    const foot = new THREE.Group();
    foot.position.set(0, -0.015 * s, 0.02 * s);
    ankle.add(foot);
    model.parts[`foot${key}`] = foot;
  }

  model.parts.hips = hips;
  model.parts.spine = spine;
  model.parts.chest = chest;
  model.parts.neck = neck;
  model.parts.head = head;
  model.materials.skin = skin;
  model.materials.skinShade = skinShade;
}
