/**
 * Hand-authored pose library. Rotations are in radians, local to each joint.
 * Forward for every limb is +Z (the character faces +Z before the root is
 * turned toward their opponent).
 */

const sin = Math.sin;

const J = [
  'hips', 'spine', 'chest', 'neck', 'head',
  'shoulderL', 'elbowL', 'wristL',
  'shoulderR', 'elbowR', 'wristR',
  'hipL', 'kneeL', 'ankleL',
  'hipR', 'kneeR', 'ankleR'
];

export function stanceFor(style, t, moveSpeed = 0) {
  const breath = sin(t * 2.3) * 0.022;
  const sway = sin(t * 1.15) * 0.018;
  const step = Math.min(1, moveSpeed);
  const pose = {
    hips: [0, 0, 0],
    spine: [0.02 + breath, 0.05 + sway, 0],
    chest: [0, 0.04, 0],
    neck: [0, 0, 0],
    head: [0, -0.04, 0],
    shoulderL: [-0.4, 0, -0.2],
    elbowL: [-1.1, 0, 0],
    wristL: [0, 0, 0],
    shoulderR: [-0.35, 0, 0.2],
    elbowR: [-1.0, 0, 0],
    wristR: [0, 0, 0],
    hipL: [-0.08, 0, 0],
    kneeL: [0.16, 0, 0],
    ankleL: [0, 0, 0],
    hipR: [0.05, 0, 0],
    kneeR: [0.14, 0, 0],
    ankleR: [0, 0, 0]
  };

  switch (style) {
    case 'karate':
      pose.hipL = [-0.16, 0.08, 0];
      pose.kneeL = [0.22 + breath, 0, 0];
      pose.hipR = [0.12, -0.08, 0];
      pose.kneeR = [0.18, 0, 0];
      pose.spine[1] = 0.14 + sway;
      pose.shoulderL = [-0.62 - breath * 0.6, 0.06, -0.16];
      pose.elbowL = [-1.65, 0, 0];
      pose.wristL = [0.12, 0, 0];
      pose.shoulderR = [-0.32, -0.06, 0.26];
      pose.elbowR = [-1.95, 0, 0];
      pose.head[1] = -0.08;
      break;
    case 'kenjutsu':
      pose.hipL = [-0.22, 0.3, 0];
      pose.kneeL = [0.3, 0, 0];
      pose.hipR = [0.18, -0.2, 0];
      pose.kneeR = [0.2, 0, 0];
      pose.hips[1] = 0.32;
      pose.spine[1] = -0.24 + sway;
      pose.shoulderR = [-0.34, -0.1, 0.2];
      pose.elbowR = [-1.25, 0, 0];
      pose.wristR = [0.35, 0, 0];
      pose.shoulderL = [-0.68, 0.08, -0.24];
      pose.elbowL = [-1.6, 0, 0];
      pose.head[1] = 0.2;
      break;
    case 'wrestler':
      pose.hipL = [-0.1, 0.16, 0.07];
      pose.hipR = [0.06, -0.16, -0.07];
      pose.kneeL = [0.32, 0, 0];
      pose.kneeR = [0.3, 0, 0];
      pose.spine[0] = 0.1 + breath;
      pose.shoulderL = [-0.82, 0.1, -0.62];
      pose.elbowL = [-1.05, 0, 0.24];
      pose.shoulderR = [-0.82, -0.1, 0.62];
      pose.elbowR = [-1.05, 0, -0.24];
      pose.wristL = [0.25, 0, 0];
      pose.wristR = [0.25, 0, 0];
      pose.head[0] = -0.08;
      break;
    case 'assassin':
      pose.hipL = [-0.26, 0.2, 0.05];
      pose.kneeL = [0.46, 0, 0];
      pose.hipR = [0.16, -0.25, -0.06];
      pose.kneeR = [0.54, 0, 0];
      pose.spine[0] = 0.16;
      pose.spine[1] = -0.24 + sway;
      pose.shoulderL = [-0.58, 0.12, -0.25];
      pose.elbowL = [-1.95, 0, 0];
      pose.shoulderR = [-0.2, -0.08, 0.32];
      pose.elbowR = [-1.3, 0, 0];
      pose.head[1] = 0.2;
      pose.head[0] = 0.05;
      break;
    case 'capoeira':
      pose.hipL = [-0.18 - sway, 0.22, 0.03];
      pose.kneeL = [0.32, 0, 0];
      pose.hipR = [0.1 + sway, -0.2, -0.03];
      pose.kneeR = [0.3, 0, 0];
      pose.hips[1] = -0.18 + sway * 2;
      pose.spine[0] = 0.13 + breath;
      pose.spine[1] = 0.22 + sway;
      pose.shoulderL = [-0.38, 0.08, -0.62];
      pose.elbowL = [-0.72, 0, 0];
      pose.shoulderR = [-0.3, -0.12, 0.68];
      pose.elbowR = [-0.8, 0, 0];
      pose.head[1] = -0.18;
      break;
    case 'chunli':
      pose.hipL = [-0.32, 0.24, 0.02];
      pose.kneeL = [0.5, 0, 0];
      pose.hipR = [0.2, -0.24, -0.02];
      pose.kneeR = [0.38, 0, 0];
      pose.hips[1] = -0.16 + sway * 0.5;
      pose.spine[0] = 0.07 + breath;
      pose.spine[1] = 0.18 + sway;
      pose.shoulderL = [-0.58, 0.1, -0.38];
      pose.elbowL = [-1.42, 0, 0];
      pose.wristL = [0.18, 0, 0];
      pose.shoulderR = [-0.42, -0.08, 0.34];
      pose.elbowR = [-1.22, 0, 0];
      pose.wristR = [0.12, 0, 0];
      pose.head[1] = -0.16;
      break;
    case 'street':
      pose.hipL = [-0.22, 0.14, 0.01];
      pose.kneeL = [0.32, 0, 0];
      pose.hipR = [0.14, -0.14, -0.01];
      pose.kneeR = [0.3, 0, 0];
      pose.hips[1] = 0.18 + sway * 0.4;
      pose.spine[0] = 0.08 + breath;
      pose.spine[1] = -0.16 + sway;
      pose.shoulderL = [-0.95, 0.1, -0.34];
      pose.elbowL = [-2.05, 0, 0.1];
      pose.wristL = [0.16, 0, 0];
      pose.shoulderR = [-0.78, -0.1, 0.36];
      pose.elbowR = [-2.12, 0, -0.08];
      pose.wristR = [0.16, 0, 0];
      pose.head[0] = 0.05;
      pose.head[1] = -0.12;
      break;
    case 'muaythai':
    default:
      pose.hipL = [-0.2, 0.12, 0];
      pose.kneeL = [0.24, 0, 0];
      pose.hipR = [0.14, -0.12, 0];
      pose.kneeR = [0.24, 0, 0];
      pose.spine[0] = 0.05 + breath;
      pose.spine[1] = 0.1 + sway;
      pose.shoulderL = [-0.74 - breath * 0.5, 0.12, -0.28];
      pose.elbowL = [-2.12, 0, 0.12];
      pose.wristL = [0.2, 0, 0];
      pose.shoulderR = [-0.68, -0.12, 0.3];
      pose.elbowR = [-2.2, 0, -0.1];
      pose.wristR = [0.2, 0, 0];
      pose.head[0] = 0.06;
      break;
  }

  // A little extra bounce while moving is applied by FighterModel on top.
  pose.spine[0] += step * 0.035;
  return pose;
}

const POSE = {
  karateLightWind: {
    spine: [0.04, -0.22, 0], chest: [0, -0.12, 0],
    shoulderR: [-0.06, 0, 0.32], elbowR: [-2.35, 0, 0], wristR: [0.15, 0, 0],
    shoulderL: [-0.84, 0.18, -0.18], elbowL: [-1.6, 0, 0],
    hipL: [-0.18, 0.1, 0], kneeL: [0.3, 0, 0],
    hipR: [0.16, -0.12, 0], kneeR: [0.24, 0, 0]
  },
  karateLightHit: {
    spine: [0.09, 0.34, 0], chest: [0, 0.18, 0],
    shoulderR: [-1.55, 0.02, -0.08], elbowR: [-0.05, 0, 0], wristR: [0, 0, 0],
    shoulderL: [-0.2, -0.12, -0.36], elbowL: [-2.1, 0, 0],
    hipL: [-0.24, 0.12, 0], kneeL: [0.38, 0, 0],
    hipR: [0.24, -0.1, 0], kneeR: [0.1, 0, 0],
    head: [0.04, 0.16, 0]
  },
  karateHeavyWind: {
    spine: [-0.08, -0.46, 0], chest: [0, -0.2, 0], hips: [0, -0.32, 0],
    shoulderR: [0.15, 0, 0.45], elbowR: [-1.7, 0, 0],
    shoulderL: [-0.6, 0.2, -0.4], elbowL: [-1.5, 0, 0],
    hipR: [-0.68, -0.16, 0.08], kneeR: [1.36, 0, 0], ankleR: [0.2, 0, 0],
    hipL: [0.02, 0.16, 0], kneeL: [0.36, 0, 0]
  },
  karateHeavyHit: {
    spine: [-0.16, 0.52, 0], chest: [0, 0.22, 0], hips: [0, 0.4, 0],
    shoulderR: [0.45, 0, 0.35], elbowR: [-1.2, 0, 0],
    shoulderL: [-0.95, 0.2, -0.55], elbowL: [-1.3, 0, 0],
    hipR: [-1.5, 0.14, 0.22], kneeR: [0.04, 0, 0], ankleR: [-0.2, 0, 0],
    hipL: [0.16, 0.16, 0], kneeL: [0.16, 0, 0],
    head: [-0.06, 0.2, 0]
  },

  kenLightWind: {
    spine: [0.02, -0.3, 0], hips: [0, -0.25, 0],
    shoulderR: [-0.1, -0.1, 0.4], elbowR: [-1.8, 0, 0], wristR: [0.1, 0.4, 0],
    shoulderL: [-0.5, 0.2, -0.3], elbowL: [-1.4, 0, 0],
    hipL: [-0.26, 0.3, 0], kneeL: [0.38, 0, 0],
    hipR: [0.24, -0.24, 0], kneeR: [0.3, 0, 0]
  },
  kenLightHit: {
    spine: [0.06, 0.48, 0], hips: [0, 0.35, 0],
    shoulderR: [-1.35, 0.1, 0.55], elbowR: [-0.28, 0, 0], wristR: [0.2, -0.2, 0],
    shoulderL: [-0.9, -0.12, -0.5], elbowL: [-1.8, 0, 0],
    hipL: [-0.34, 0.4, 0], kneeL: [0.46, 0, 0],
    hipR: [0.2, -0.3, 0], kneeR: [0.16, 0, 0],
    head: [0.03, 0.28, 0]
  },
  kenHeavyWind: {
    spine: [-0.22, -0.18, 0], hips: [0, -0.1, 0],
    shoulderR: [-2.65, 0, 0.44], elbowR: [-0.7, 0, 0], wristR: [0.4, 0, 0],
    shoulderL: [-2.35, 0.1, -0.3], elbowL: [-0.9, 0, 0],
    hipL: [-0.3, 0.35, 0], kneeL: [0.48, 0, 0],
    hipR: [0.3, -0.28, 0], kneeR: [0.38, 0, 0],
    head: [-0.12, 0, 0]
  },
  kenHeavyHit: {
    spine: [0.3, 0.3, 0], hips: [0, 0.15, 0],
    shoulderR: [-0.82, 0.05, 0.1], elbowR: [-0.1, 0, 0], wristR: [0.6, 0, 0],
    shoulderL: [-0.4, -0.1, -0.5], elbowL: [-1.6, 0, 0],
    hipL: [-0.4, 0.4, 0], kneeL: [0.55, 0, 0],
    hipR: [0.18, -0.3, 0], kneeR: [0.12, 0, 0],
    head: [0.22, 0.2, 0]
  },

  wrestlerLightWind: {
    spine: [0.06, -0.42, 0], chest: [0, -0.14, 0],
    shoulderL: [-0.3, 0.2, -0.8], elbowL: [-1.9, 0, 0.1],
    shoulderR: [-0.6, -0.1, 0.5], elbowR: [-1.1, 0, 0],
    hipL: [-0.1, 0.2, 0.1], kneeL: [0.42, 0, 0],
    hipR: [0.08, -0.2, -0.1], kneeR: [0.34, 0, 0]
  },
  wrestlerLightHit: {
    spine: [0.12, 0.5, 0], chest: [0, 0.16, 0],
    shoulderL: [-1.5, 0.1, -0.38], elbowL: [-0.18, 0, 0],
    shoulderR: [-0.3, -0.2, 0.55], elbowR: [-1.65, 0, 0],
    hipL: [-0.2, 0.24, 0.1], kneeL: [0.36, 0, 0],
    hipR: [0.2, -0.22, -0.1], kneeR: [0.22, 0, 0],
    head: [0.02, 0.18, 0]
  },
  wrestlerHeavyWind: {
    spine: [-0.16, -0.28, 0], chest: [-0.08, 0, 0],
    shoulderL: [-0.2, 0, -0.8], elbowL: [-1.8, 0, 0],
    shoulderR: [-0.3, 0, 0.7], elbowR: [-1.5, 0, 0],
    hipL: [-0.46, 0.2, 0.1], kneeL: [0.72, 0, 0],
    hipR: [0.32, -0.2, -0.1], kneeR: [0.5, 0, 0]
  },
  wrestlerHeavyHit: {
    spine: [0.34, 0.1, 0], chest: [0.12, 0, 0],
    shoulderL: [-0.15, 0.05, -0.9], elbowL: [-1.2, 0, 0],
    shoulderR: [-0.1, -0.05, 0.95], elbowR: [-1.1, 0, 0],
    hipL: [-0.5, 0.24, 0.1], kneeL: [0.58, 0, 0],
    hipR: [0.35, -0.22, -0.1], kneeR: [0.4, 0, 0],
    head: [0.12, 0, 0]
  },

  nyxLightWind: {
    spine: [0.08, -0.24, 0],
    shoulderL: [-0.1, 0, -0.4], elbowL: [-2.4, 0, 0],
    shoulderR: [-0.2, 0, 0.4], elbowR: [-2.2, 0, 0],
    hipL: [-0.28, 0.22, 0], kneeL: [0.55, 0, 0],
    hipR: [0.2, -0.24, 0], kneeR: [0.6, 0, 0]
  },
  nyxLightHit: {
    spine: [0.15, 0.2, 0],
    shoulderL: [-1.5, 0.08, -0.2], elbowL: [-0.1, 0, 0],
    shoulderR: [-1.42, -0.08, 0.22], elbowR: [-0.2, 0, 0],
    hipL: [-0.34, 0.24, 0], kneeL: [0.62, 0, 0],
    hipR: [0.24, -0.26, 0], kneeR: [0.48, 0, 0],
    head: [0.04, 0.16, 0]
  },
  nyxHeavyWind: {
    spine: [0.06, -0.55, 0], hips: [0, -0.5, 0],
    shoulderL: [-0.2, 0, -0.65], elbowL: [-1.5, 0, 0],
    shoulderR: [-0.4, 0, 0.8], elbowR: [-1.1, 0, 0],
    hipR: [-0.55, -0.3, 0.2], kneeR: [1.2, 0, 0],
    hipL: [0.1, 0.3, 0], kneeL: [0.4, 0, 0]
  },
  nyxHeavyHit: {
    spine: [0.02, 0.4, 0], hips: [0, 0.5, 0],
    shoulderL: [-0.5, 0, -0.7], elbowL: [-1.4, 0, 0],
    shoulderR: [0.2, 0, 0.7], elbowR: [-1.2, 0, 0],
    hipR: [-1.45, 0.15, 0.2], kneeR: [0.2, 0, 0], ankleR: [-0.4, 0, 0],
    hipL: [0.14, 0.3, 0], kneeL: [0.3, 0, 0],
    head: [-0.1, 0.4, 0]
  },

  solLightWind: {
    spine: [0.06, -0.3, 0], hips: [0, -0.15, 0],
    shoulderR: [-0.1, 0, 0.4], elbowR: [-2.2, 0, 0],
    shoulderL: [-0.5, 0.1, -0.5], elbowL: [-1.2, 0, 0],
    hipL: [-0.2, 0.24, 0.03], kneeL: [0.32, 0, 0],
    hipR: [0.14, -0.22, -0.03], kneeR: [0.24, 0, 0]
  },
  solLightHit: {
    spine: [0.12, 0.4, 0], hips: [0, 0.2, 0],
    shoulderR: [-1.5, 0.05, -0.1], elbowR: [-0.08, 0, 0],
    shoulderL: [-0.2, -0.1, -0.55], elbowL: [-1.8, 0, 0],
    hipL: [-0.26, 0.25, 0.03], kneeL: [0.28, 0, 0],
    hipR: [0.2, -0.24, -0.03], kneeR: [0.18, 0, 0],
    head: [0.02, 0.2, 0]
  },
  solHeavyWind: {
    spine: [-0.04, -0.6, 0], hips: [0, -0.4, 0],
    shoulderL: [-0.2, 0.1, -0.9], elbowL: [-1.1, 0, 0],
    shoulderR: [-0.4, -0.1, 0.8], elbowR: [-1.0, 0, 0],
    hipR: [-0.72, -0.22, 0.12], kneeR: [1.3, 0, 0],
    hipL: [0.04, 0.26, 0], kneeL: [0.32, 0, 0]
  },
  solHeavyHit: {
    spine: [-0.1, 0.62, 0], hips: [0, 0.55, 0],
    shoulderL: [-0.8, 0.1, -0.9], elbowL: [-0.9, 0, 0],
    shoulderR: [-1.1, -0.1, 0.8], elbowR: [-0.8, 0, 0],
    hipR: [-1.5, 0.18, 0.3], kneeR: [0.08, 0, 0], ankleR: [-0.4, 0, 0],
    hipL: [0.12, 0.26, 0], kneeL: [0.2, 0, 0],
    head: [-0.05, 0.42, 0]
  },

  frostLightWind: {
    spine: [0.05, -0.3, 0], chest: [0, -0.1, 0],
    shoulderL: [-0.3, 0.1, -0.5], elbowL: [-2.1, 0, 0],
    shoulderR: [-0.22, -0.1, 0.38], elbowR: [-2.35, 0, 0],
    hipL: [-0.24, 0.16, 0], kneeL: [0.34, 0, 0],
    hipR: [0.16, -0.16, 0], kneeR: [0.3, 0, 0]
  },
  frostLightHit: {
    spine: [0.12, 0.42, 0], chest: [0, 0.14, 0],
    shoulderL: [-1.52, 0.06, -0.32], elbowL: [-0.38, 0, 0], wristL: [0.2, 0, 0],
    shoulderR: [-0.35, -0.1, 0.45], elbowR: [-1.9, 0, 0],
    hipL: [-0.3, 0.18, 0], kneeL: [0.38, 0, 0],
    hipR: [0.22, -0.18, 0], kneeR: [0.2, 0, 0],
    head: [0.03, 0.2, 0]
  },
  frostHeavyWind: {
    spine: [0.02, -0.18, 0], hips: [0, -0.1, 0],
    shoulderL: [-0.8, 0.1, -0.5], elbowL: [-2.2, 0, 0],
    shoulderR: [-0.8, -0.1, 0.4], elbowR: [-2.1, 0, 0],
    hipR: [-0.62, -0.06, 0], kneeR: [1.5, 0, 0], ankleR: [0.3, 0, 0],
    hipL: [0.05, 0.12, 0], kneeL: [0.3, 0, 0]
  },
  frostHeavyHit: {
    spine: [-0.1, 0.3, 0], hips: [0, 0.15, 0],
    shoulderL: [-0.7, 0.1, -0.7], elbowL: [-1.9, 0, 0],
    shoulderR: [-0.9, -0.1, 0.5], elbowR: [-1.8, 0, 0],
    hipR: [-1.45, 0.08, 0.1], kneeR: [0.36, 0, 0], ankleR: [-0.2, 0, 0],
    hipL: [0.08, 0.12, 0], kneeL: [0.24, 0, 0],
    head: [0.01, 0.24, 0]
  },

  chunliLightWind: {
    spine: [0.03, -0.32, 0], chest: [0, -0.15, 0], hips: [0, -0.26, 0],
    shoulderL: [-0.75, 0.12, -0.42], elbowL: [-1.55, 0, 0],
    shoulderR: [-0.5, -0.1, 0.3], elbowR: [-1.4, 0, 0],
    hipR: [-0.72, -0.12, 0.12], kneeR: [1.05, 0, 0], ankleR: [-0.18, 0, 0],
    hipL: [-0.2, 0.22, 0], kneeL: [0.42, 0, 0]
  },
  chunliLightHit: {
    spine: [0.14, 0.3, 0], chest: [0.02, 0.16, 0], hips: [0, 0.24, 0],
    shoulderL: [-0.85, 0.15, -0.4], elbowL: [-1.35, 0, 0],
    shoulderR: [-0.35, -0.15, 0.4], elbowR: [-1.6, 0, 0],
    hipR: [-1.46, 0.12, 0.16], kneeR: [0.06, 0, 0], ankleR: [-0.32, 0, 0],
    hipL: [0.12, 0.22, 0], kneeL: [0.22, 0, 0],
    head: [0.02, 0.2, 0]
  },
  chunliHeavyWind: {
    spine: [-0.06, -0.42, 0], chest: [0, -0.18, 0], hips: [0, -0.34, 0],
    shoulderL: [-0.5, 0.1, -0.75], elbowL: [-1.2, 0, 0],
    shoulderR: [-0.5, -0.1, 0.78], elbowR: [-1.1, 0, 0],
    hipR: [-0.85, -0.1, 0.18], kneeR: [1.25, 0, 0], ankleR: [0.15, 0, 0],
    hipL: [-0.2, 0.22, 0], kneeL: [0.5, 0, 0]
  },
  chunliHeavyHit: {
    spine: [0.05, 0.48, 0], chest: [0, 0.22, 0], hips: [0, 0.4, 0],
    shoulderL: [-0.7, 0.1, -0.95], elbowL: [-0.9, 0, 0],
    shoulderR: [-0.7, -0.1, 0.95], elbowR: [-0.85, 0, 0],
    hipR: [-1.52, 0.12, 0.28], kneeR: [0.08, 0, 0], ankleR: [-0.3, 0, 0],
    hipL: [-0.05, 0.22, 0], kneeL: [0.25, 0, 0],
    head: [0, 0.35, 0]
  },

  streetLightWind: {
    spine: [0.04, -0.26, 0], chest: [0, -0.12, 0], hips: [0, 0.2, 0],
    shoulderL: [-0.2, 0.06, -0.34], elbowL: [-2.15, 0, 0.08],
    shoulderR: [-0.7, -0.1, 0.34], elbowR: [-2.0, 0, 0],
    hipL: [-0.22, 0.14, 0], kneeL: [0.36, 0, 0],
    hipR: [0.14, -0.14, 0], kneeR: [0.3, 0, 0]
  },
  streetLightHit: {
    spine: [0.16, 0.3, 0], chest: [0.03, 0.16, 0], hips: [0, 0.26, 0],
    shoulderL: [-1.48, 0.04, -0.1], elbowL: [-0.06, 0, 0], wristL: [0.05, 0, 0],
    shoulderR: [-0.65, -0.1, 0.4], elbowR: [-1.9, 0, 0],
    hipL: [-0.26, 0.16, 0], kneeL: [0.34, 0, 0],
    hipR: [0.18, -0.16, 0], kneeR: [0.22, 0, 0],
    head: [0.04, 0.18, 0]
  },
  streetHeavyWind: {
    spine: [-0.14, -0.4, 0], chest: [-0.04, -0.2, 0], hips: [0, -0.3, 0],
    shoulderR: [0.12, 0, 0.48], elbowR: [-1.65, 0, 0], wristR: [0.35, 0, 0],
    shoulderL: [-0.55, 0.1, -0.42], elbowL: [-1.9, 0, 0],
    hipR: [-0.5, -0.14, 0.06], kneeR: [0.95, 0, 0], ankleR: [0.2, 0, 0],
    hipL: [-0.1, 0.18, 0], kneeL: [0.4, 0, 0]
  },
  streetHeavyHit: {
    spine: [0.32, 0.36, 0], chest: [0.08, 0.18, 0], hips: [0, 0.3, 0],
    shoulderR: [-1.38, 0.05, 0.24], elbowR: [-0.12, 0, 0], wristR: [0.05, 0, 0],
    shoulderL: [-0.35, -0.12, -0.5], elbowL: [-1.7, 0, 0],
    hipL: [-0.4, 0.18, 0], kneeL: [0.48, 0, 0],
    hipR: [0.24, -0.16, 0], kneeR: [0.16, 0, 0],
    head: [0.18, 0.24, 0]
  }
};

const SPECIALS = {
  karate: {
    wind: {
      spine: [-0.1, -0.24, 0], chest: [0, -0.12, 0], head: [-0.06, 0, 0],
      shoulderL: [-1.3, 0.15, -0.55], elbowL: [-1.45, 0, 0],
      shoulderR: [-1.25, -0.1, 0.55], elbowR: [-1.5, 0, 0],
      hipL: [-0.28, 0.12, 0], kneeL: [0.48, 0, 0],
      hipR: [0.22, -0.14, 0], kneeR: [0.4, 0, 0]
    },
    hit: {
      spine: [0.16, 0.1, 0], chest: [0.04, 0, 0],
      shoulderL: [-1.5, 0.02, -0.24], elbowL: [-0.08, 0, 0],
      shoulderR: [-1.5, -0.02, 0.24], elbowR: [-0.1, 0, 0],
      hipL: [-0.34, 0.14, 0], kneeL: [0.54, 0, 0],
      hipR: [0.26, -0.16, 0], kneeR: [0.3, 0, 0],
      head: [0.1, 0, 0]
    }
  },
  kenjutsu: {
    wind: {
      spine: [-0.12, -0.55, 0], hips: [0, -0.45, 0],
      shoulderR: [0.15, 0, 0.35], elbowR: [-2.0, 0, 0], wristR: [0.4, -0.3, 0],
      shoulderL: [-0.65, 0, -0.5], elbowL: [-1.6, 0, 0],
      hipL: [-0.36, 0.34, 0], kneeL: [0.62, 0, 0],
      hipR: [0.3, -0.3, 0], kneeR: [0.55, 0, 0],
      head: [0.05, -0.2, 0]
    },
    hit: {
      spine: [0.22, 0.55, 0], hips: [0, 0.4, 0],
      shoulderR: [-1.45, 0.1, 0.5], elbowR: [-0.1, 0, 0], wristR: [0.3, -0.3, 0],
      shoulderL: [-0.35, -0.1, -0.7], elbowL: [-1.8, 0, 0],
      hipL: [-0.45, 0.42, 0], kneeL: [0.7, 0, 0],
      hipR: [0.28, -0.38, 0], kneeR: [0.2, 0, 0],
      head: [0.12, 0.3, 0]
    }
  },
  wrestler: {
    wind: {
      spine: [-0.2, 0, 0], chest: [-0.1, 0, 0],
      shoulderL: [-2.7, 0, -0.3], elbowL: [-0.7, 0, 0],
      shoulderR: [-2.7, 0, 0.3], elbowR: [-0.7, 0, 0],
      hipL: [-0.55, 0.15, 0.1], kneeL: [1.1, 0, 0],
      hipR: [-0.35, -0.15, -0.1], kneeR: [1.0, 0, 0],
      head: [-0.15, 0, 0]
    },
    hit: {
      spine: [0.52, 0, 0], chest: [0.2, 0, 0],
      shoulderL: [-0.35, 0, -0.45], elbowL: [-2.0, 0, 0],
      shoulderR: [-0.35, 0, 0.45], elbowR: [-2.0, 0, 0],
      hipL: [-0.7, 0.2, 0.1], kneeL: [1.4, 0, 0],
      hipR: [0.15, -0.2, -0.1], kneeR: [1.1, 0, 0],
      head: [0.32, 0, 0]
    }
  },
  assassin: {
    wind: {
      spine: [0.32, -0.15, 0], hips: [0, -0.2, 0],
      shoulderL: [-0.4, 0, -0.5], elbowL: [-2.4, 0, 0],
      shoulderR: [-0.6, 0, 0.4], elbowR: [-2.2, 0, 0],
      hipL: [-0.55, 0.24, 0], kneeL: [1.1, 0, 0],
      hipR: [0.3, -0.26, 0], kneeR: [1.0, 0, 0],
      head: [0.12, 0, 0]
    },
    hit: {
      spine: [0.15, 0.3, 0], hips: [0, 0.2, 0],
      shoulderL: [-1.45, 0.05, -0.15], elbowL: [-0.1, 0, 0],
      shoulderR: [-1.2, -0.05, 0.25], elbowR: [-0.4, 0, 0],
      hipL: [-0.4, 0.26, 0], kneeL: [0.8, 0, 0],
      hipR: [0.22, -0.28, 0], kneeR: [0.5, 0, 0],
      head: [0.05, 0.2, 0]
    }
  },
  capoeira: {
    wind: {
      spine: [-0.1, -0.4, 0], hips: [0, -0.35, 0],
      shoulderL: [-0.4, 0, -0.9], elbowL: [-1.2, 0, 0],
      shoulderR: [-0.4, 0, 0.9], elbowR: [-1.0, 0, 0],
      hipR: [-0.6, -0.25, 0.15], kneeR: [1.4, 0, 0],
      hipL: [0.05, 0.24, 0], kneeL: [0.4, 0, 0],
      head: [0.08, -0.2, 0]
    },
    hit: {
      spine: [-0.15, 0.5, 0], hips: [0, 0.45, 0],
      shoulderL: [-0.8, 0.1, -1.0], elbowL: [-1.2, 0, 0],
      shoulderR: [-0.8, -0.1, 0.9], elbowR: [-1.1, 0, 0],
      hipR: [-1.55, 0.2, 0.3], kneeR: [0.1, 0, 0], ankleR: [-0.3, 0, 0],
      hipL: [0.1, 0.24, 0], kneeL: [0.35, 0, 0],
      head: [-0.08, 0.45, 0]
    }
  },
  chunli: {
    wind: {
      spine: [0.08, -0.34, 0], chest: [0, -0.15, 0], hips: [0, -0.24, 0],
      shoulderL: [-0.55, 0.1, -0.45], elbowL: [-2.25, 0, 0.1], wristL: [0.3, 0, 0],
      shoulderR: [-0.6, -0.1, 0.42], elbowR: [-2.15, 0, -0.1], wristR: [0.3, 0, 0],
      hipL: [-0.28, 0.18, 0], kneeL: [0.5, 0, 0],
      hipR: [0.22, -0.18, 0], kneeR: [0.34, 0, 0]
    },
    hit: {
      spine: [0.16, 0.12, 0], chest: [0.03, 0.05, 0], hips: [0, 0.1, 0],
      shoulderL: [-1.5, 0.04, -0.18], elbowL: [-0.12, 0, 0], wristL: [0.1, 0, 0],
      shoulderR: [-1.5, -0.04, 0.18], elbowR: [-0.1, 0, 0], wristR: [0.1, 0, 0],
      hipL: [-0.34, 0.18, 0], kneeL: [0.54, 0, 0],
      hipR: [0.26, -0.18, 0], kneeR: [0.3, 0, 0],
      head: [0.06, 0.02, 0]
    }
  },
  street: {
    wind: {
      spine: [-0.08, -0.32, 0], chest: [-0.04, -0.15, 0], hips: [0, -0.3, 0],
      shoulderL: [-1.1, 0.1, -0.5], elbowL: [-1.3, 0, 0],
      shoulderR: [-0.25, 0, 0.42], elbowR: [-2.0, 0, 0],
      hipL: [-0.5, 0.18, 0], kneeL: [0.95, 0, 0],
      hipR: [0.28, -0.18, 0], kneeR: [0.75, 0, 0],
      head: [-0.05, 0, 0]
    },
    hit: {
      spine: [0.34, 0.4, 0], chest: [0.1, 0.2, 0], hips: [0, 0.32, 0],
      shoulderR: [-1.45, 0.04, 0.26], elbowR: [-0.1, 0, 0],
      shoulderL: [-0.45, -0.1, -0.55], elbowL: [-1.6, 0, 0],
      hipL: [-0.62, 0.2, 0], kneeL: [0.85, 0, 0],
      hipR: [0.36, -0.18, 0], kneeR: [0.42, 0, 0],
      head: [0.12, 0.22, 0]
    }
  },
  muaythai: {
    wind: {
      spine: [0.02, -0.3, 0], hips: [0, -0.2, 0],
      shoulderL: [-0.2, 0, -0.45], elbowL: [-2.3, 0, 0],
      shoulderR: [-0.2, 0, 0.35], elbowR: [-2.4, 0, 0],
      hipL: [-0.3, 0.12, 0], kneeL: [0.5, 0, 0],
      hipR: [0.2, -0.14, 0], kneeR: [0.42, 0, 0],
      head: [0.04, 0, 0]
    },
    hit: {
      spine: [0.12, 0.34, 0],
      shoulderL: [-0.95, 0.1, -0.5], elbowL: [-1.85, 0, 0],
      shoulderR: [-0.95, -0.1, 0.44], elbowR: [-1.8, 0, 0],
      hipL: [-0.36, 0.14, 0], kneeL: [0.55, 0, 0],
      hipR: [0.24, -0.16, 0], kneeR: [0.3, 0, 0],
      head: [0.08, 0.15, 0]
    }
  }
};

export function attackPoses(style, anim, specialType) {
  if (anim === 'light') {
    const map = {
      karate: [POSE.karateLightWind, POSE.karateLightHit],
      kenjutsu: [POSE.kenLightWind, POSE.kenLightHit],
      wrestler: [POSE.wrestlerLightWind, POSE.wrestlerLightHit],
      assassin: [POSE.nyxLightWind, POSE.nyxLightHit],
      capoeira: [POSE.solLightWind, POSE.solLightHit],
      muaythai: [POSE.frostLightWind, POSE.frostLightHit],
      chunli: [POSE.chunliLightWind, POSE.chunliLightHit],
      street: [POSE.streetLightWind, POSE.streetLightHit]
    };
    const [windup, impact] = map[style] || map.karate;
    return { windup, impact };
  }

  if (anim === 'heavy') {
    const map = {
      karate: [POSE.karateHeavyWind, POSE.karateHeavyHit],
      kenjutsu: [POSE.kenHeavyWind, POSE.kenHeavyHit],
      wrestler: [POSE.wrestlerHeavyWind, POSE.wrestlerHeavyHit],
      assassin: [POSE.nyxHeavyWind, POSE.nyxHeavyHit],
      capoeira: [POSE.solHeavyWind, POSE.solHeavyHit],
      muaythai: [POSE.frostHeavyWind, POSE.frostHeavyHit],
      chunli: [POSE.chunliHeavyWind, POSE.chunliHeavyHit],
      street: [POSE.streetHeavyWind, POSE.streetHeavyHit]
    };
    const [windup, impact] = map[style] || map.karate;
    const extra = {};
    if (style === 'assassin' || style === 'capoeira') {
      extra.bodyYaw = Math.PI * 0.92;
      extra.bodyYawWind = -0.35;
    }
    if (style === 'chunli') {
      extra.bodyYaw = Math.PI * 0.92;
      extra.bodyYawWind = -0.32;
    }
    return { windup, impact, ...extra };
  }

  const poses = SPECIALS[style] || SPECIALS.karate;
  const extra = {};
  if (specialType === 'aoe') {
    extra.bodyY = 0.16;
    extra.bodyYWind = 0.52;
    extra.bodyYaw = 0;
  }
  if (specialType === 'blink') {
    extra.bodyYWind = -0.08;
    extra.bodyY = -0.02;
    extra.bodyYaw = Math.PI * 0.15;
  }
  if (specialType === 'rush') {
    extra.bodyYaw = 0.15;
    extra.bodyYawWind = -0.28;
  }
  return { windup: poses.wind, impact: poses.hit, ...extra };
}

export { J as POSE_JOINTS };
