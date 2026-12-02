/**
 * Tiny procedural audio engine.
 *
 * Every sound in the game is synthesised on the fly with the Web Audio API,
 * so the build stays asset-free and loads instantly. The context is created
 * lazily after the first user gesture (browser autoplay rules).
 */
const STORAGE_KEY = 'muktiverso.sound';

export class AudioEngine {
  constructor() {
    this.enabled = localStorage.getItem(STORAGE_KEY) !== 'off';
    this.ctx = null;
    this.master = null;
    this.noiseBuffer = null;
    this.lastPlayed = new Map();
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) {
        this.enabled = false;
        return null;
      }
      try {
        this.ctx = new Ctor();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.5;
        this.master.connect(this.ctx.destination);
        this.noiseBuffer = this.makeNoise();
      } catch {
        this.enabled = false;
        return null;
      }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  makeNoise() {
    const ctx = this.ctx;
    const length = Math.floor(ctx.sampleRate * 1.2);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  setEnabled(on) {
    this.enabled = !!on;
    localStorage.setItem(STORAGE_KEY, this.enabled ? 'on' : 'off');
    if (!this.enabled && this.ctx) {
      this.master?.gain.setTargetAtTime(0, this.ctx.currentTime, 0.02);
    } else if (this.enabled) {
      this.ensure();
      if (this.ctx && this.master) {
        this.master.gain.cancelScheduledValues(this.ctx.currentTime);
        this.master.gain.setTargetAtTime(0.5, this.ctx.currentTime, 0.02);
      }
    }
  }

  toggle() {
    this.setEnabled(!this.enabled);
    if (this.enabled) this.play('ui');
    return this.enabled;
  }

  play(name, options = {}) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;

    // Prevent machine-gun stacking of the same transient in one frame.
    const now = ctx.currentTime;
    const last = this.lastPlayed.get(name) || 0;
    const minGap = options.minGap ?? 0.03;
    if (now - last < minGap) return;
    this.lastPlayed.set(name, now);

    const vol = options.volume ?? 1;
    switch (name) {
      case 'ui':
        this.tone({ freq: 620, endFreq: 800, type: 'square', dur: 0.055, gain: 0.05 * vol });
        break;
      case 'hover':
        this.tone({ freq: 420, endFreq: 520, type: 'sine', dur: 0.04, gain: 0.025 * vol });
        break;
      case 'select':
        this.tone({ freq: 330, endFreq: 520, type: 'triangle', dur: 0.12, gain: 0.08 * vol });
        this.tone({ freq: 660, endFreq: 880, type: 'sine', dur: 0.14, gain: 0.05 * vol, delay: 0.06 });
        break;
      case 'back':
        this.tone({ freq: 420, endFreq: 220, type: 'triangle', dur: 0.13, gain: 0.06 * vol });
        break;
      case 'jump':
        this.tone({ freq: 240, endFreq: 540, type: 'sine', dur: 0.12, gain: 0.05 * vol });
        break;
      case 'land':
        this.noise({ dur: 0.09, gain: 0.08 * vol, filter: 'lowpass', freq: 420 });
        break;
      case 'whooshLight':
        this.noise({ dur: 0.1, gain: 0.1 * vol, filter: 'bandpass', freq: 1500, endFreq: 3400, q: 1.1 });
        break;
      case 'whooshHeavy':
        this.noise({ dur: 0.19, gain: 0.14 * vol, filter: 'bandpass', freq: 700, endFreq: 1900, q: 0.9 });
        this.tone({ freq: 120, endFreq: 70, type: 'sine', dur: 0.16, gain: 0.06 * vol });
        break;
      case 'whooshSpecial':
        this.noise({ dur: 0.28, gain: 0.13 * vol, filter: 'bandpass', freq: 500, endFreq: 4200, q: 1.4 });
        this.tone({ freq: 180, endFreq: 720, type: 'sawtooth', dur: 0.3, gain: 0.045 * vol });
        break;
      case 'hitLight':
        this.tone({ freq: 160, endFreq: 95, type: 'sine', dur: 0.1, gain: 0.16 * vol });
        this.noise({ dur: 0.07, gain: 0.13 * vol, filter: 'bandpass', freq: 1900, q: 0.7 });
        break;
      case 'hitHeavy':
        this.tone({ freq: 120, endFreq: 48, type: 'sine', dur: 0.24, gain: 0.26 * vol });
        this.noise({ dur: 0.14, gain: 0.2 * vol, filter: 'lowpass', freq: 900 });
        break;
      case 'hitSpecial':
        this.tone({ freq: 90, endFreq: 38, type: 'sine', dur: 0.5, gain: 0.3 * vol });
        this.noise({ dur: 0.3, gain: 0.2 * vol, filter: 'lowpass', freq: 1400 });
        this.tone({ freq: 700, endFreq: 180, type: 'sawtooth', dur: 0.28, gain: 0.06 * vol });
        break;
      case 'guard':
        this.tone({ freq: 320, endFreq: 260, type: 'triangle', dur: 0.09, gain: 0.11 * vol });
        this.noise({ dur: 0.06, gain: 0.1 * vol, filter: 'highpass', freq: 2600 });
        break;
      case 'guardBreak':
        this.tone({ freq: 440, endFreq: 90, type: 'sawtooth', dur: 0.36, gain: 0.15 * vol });
        this.noise({ dur: 0.3, gain: 0.2 * vol, filter: 'bandpass', freq: 1200, endFreq: 400, q: 0.6 });
        break;
      case 'deny':
        this.tone({ freq: 210, endFreq: 165, type: 'square', dur: 0.09, gain: 0.07 * vol });
        this.tone({ freq: 150, endFreq: 120, type: 'square', dur: 0.1, gain: 0.06 * vol, delay: 0.09 });
        break;
      case 'projectile':
        this.tone({ freq: 420, endFreq: 1200, type: 'sawtooth', dur: 0.22, gain: 0.07 * vol });
        this.noise({ dur: 0.18, gain: 0.08 * vol, filter: 'bandpass', freq: 2200, endFreq: 800, q: 1.6 });
        break;
      case 'clash':
        this.tone({ freq: 900, endFreq: 240, type: 'square', dur: 0.18, gain: 0.12 * vol });
        this.noise({ dur: 0.14, gain: 0.15 * vol, filter: 'highpass', freq: 1800 });
        break;
      case 'round':
        this.tone({ freq: 196, endFreq: 196, type: 'triangle', dur: 0.5, gain: 0.11 * vol });
        this.tone({ freq: 392, endFreq: 392, type: 'sine', dur: 0.7, gain: 0.06 * vol, delay: 0.04 });
        this.noise({ dur: 0.35, gain: 0.05 * vol, filter: 'lowpass', freq: 500 });
        break;
      case 'fight':
        this.tone({ freq: 110, endFreq: 82, type: 'sawtooth', dur: 0.45, gain: 0.14 * vol });
        this.tone({ freq: 330, endFreq: 440, type: 'square', dur: 0.22, gain: 0.08 * vol });
        this.noise({ dur: 0.22, gain: 0.12 * vol, filter: 'lowpass', freq: 1600 });
        break;
      case 'ko':
        this.tone({ freq: 170, endFreq: 34, type: 'sawtooth', dur: 0.85, gain: 0.24 * vol });
        this.tone({ freq: 85, endFreq: 28, type: 'sine', dur: 1.1, gain: 0.22 * vol });
        this.noise({ dur: 0.7, gain: 0.18 * vol, filter: 'lowpass', freq: 700 });
        break;
      case 'victory': {
        const notes = [392, 523, 659, 784];
        notes.forEach((freq, i) => {
          this.tone({ freq, endFreq: freq, type: 'triangle', dur: 0.28, gain: 0.07 * vol, delay: i * 0.12 });
        });
        break;
      }
      case 'defeat':
        this.tone({ freq: 240, endFreq: 196, type: 'triangle', dur: 0.5, gain: 0.08 * vol });
        this.tone({ freq: 196, endFreq: 130, type: 'sine', dur: 0.7, gain: 0.08 * vol, delay: 0.3 });
        break;
      default:
        break;
    }
  }

  tone({ freq, endFreq, type = 'sine', dur = 0.15, gain = 0.1, delay = 0, attack = 0.006 }) {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t0);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    }
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp);
    amp.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
    osc.onended = () => {
      osc.disconnect();
      amp.disconnect();
    };
  }

  noise({ dur = 0.12, gain = 0.1, filter = 'lowpass', freq = 1000, endFreq = null, q = 1, delay = 0 }) {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.noiseBuffer) return;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = filter;
    bp.frequency.setValueAtTime(Math.max(40, freq), t0);
    if (endFreq) bp.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t0 + dur);
    bp.Q.value = q;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(Math.max(0.0002, gain), t0);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(bp);
    bp.connect(amp);
    amp.connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
    src.onended = () => {
      src.disconnect();
      bp.disconnect();
      amp.disconnect();
    };
  }
}
