import { clamp, lerp } from './utils.js';

const VECTOR_KEYS = ['s', 'n', 'al', 'fl', 'ar', 'fr', 'tl', 'cl', 'tr', 'cr'];

function normalize(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function mixVec(a, b, t) {
  return normalize([lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]);
}

/**
 * Compact, locally baked samples from Quaternius' CC0 Universal Animation Library.
 * Each frame stores joint directions in the same forward/up/left space the
 * procedural rig poses use, so the clips can be blended onto both fighters
 * without depending on either model's bone naming or rest orientation.
 */
export class AnimationBank {
  constructor(data) {
    this.meta = data?.meta || {};
    this.clips = data?.clips || {};
    this.fps = data?.fps || 30;
  }

  has(name) {
    return !!this.clips[name];
  }

  sample(name, phase = 0, loop = true) {
    const clip = this.clips[name];
    if (!clip || !clip.frames.length) return null;
    const frames = clip.frames;
    let p = Number.isFinite(phase) ? phase : 0;
    if (loop) p = ((p % 1) + 1) % 1;
    else p = clamp(p, 0, 1);

    const last = frames.length - 1;
    const cursor = p * last;
    const i0 = Math.min(last, Math.floor(cursor));
    const i1 = loop && i0 === last ? 0 : Math.min(last, i0 + 1);
    const t = cursor - i0;
    const a = frames[i0];
    const b = frames[i1];

    const out = { b: lerp(a.b || 0, b.b || 0, t) };
    for (const key of VECTOR_KEYS) {
      out[key] = mixVec(a[key], b[key], t);
    }
    return out;
  }
}
