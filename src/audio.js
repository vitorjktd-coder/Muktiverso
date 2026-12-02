import { clamp, rand } from './utils.js';

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicBus = null;
    this.sfxBus = null;
    this.muted = false;
    this.musicOn = false;
    this.musicTimer = null;
    this.nextNote = 0;
    this.step = 0;
    this.noiseBuffer = null;
    this.intensity = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    this.ctx = new Ctx();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.72;
    this.master.connect(this.ctx.destination);
    this.musicBus = this.ctx.createGain();
    this.musicBus.gain.value = 0.22;
    this.musicBus.connect(this.master);
    this.sfxBus = this.ctx.createGain();
    this.sfxBus.gain.value = 0.7;
    this.sfxBus.connect(this.master);
    this.noiseBuffer = this.createNoiseBuffer();
  }

  createNoiseBuffer() {
    const length = this.ctx.sampleRate * 0.5;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(muted ? 0 : 0.72, this.ctx.currentTime, 0.03);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  addNoise(t, gain, duration, filterFreq, type = 'lowpass') {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = filterFreq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duration);
    src.connect(filter).connect(g).connect(this.sfxBus);
    src.start(t);
    src.stop(t + duration);
  }

  tone({ freq = 220, endFreq = freq, duration = 0.15, gain = 0.2, type = 'sine', attack = 0.005, delay = 0, bus = null, detune = 0 }) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + duration);
    osc.detune.value = detune;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(g).connect(bus || this.sfxBus);
    osc.start(t);
    osc.stop(t + duration + 0.03);
  }

  ui(kind = 'move') {
    if (!this.ctx) return;
    if (kind === 'move') this.tone({ freq: 740, endFreq: 880, duration: 0.06, gain: 0.06, type: 'triangle' });
    if (kind === 'confirm') {
      this.tone({ freq: 420, endFreq: 840, duration: 0.18, gain: 0.13, type: 'square' });
      this.tone({ freq: 840, endFreq: 1260, duration: 0.18, gain: 0.07, type: 'triangle', delay: 0.06 });
    }
    if (kind === 'back') this.tone({ freq: 380, endFreq: 220, duration: 0.13, gain: 0.08, type: 'triangle' });
    if (kind === 'deny') this.tone({ freq: 160, endFreq: 120, duration: 0.16, gain: 0.1, type: 'sawtooth' });
  }

  whoosh(power = 1) {
    if (!this.ctx) return;
    this.addNoise(this.ctx.currentTime, 0.045 * power, 0.11, 1800, 'bandpass');
    this.tone({ freq: 180 * power, endFreq: 90, duration: 0.1, gain: 0.025, type: 'sawtooth' });
  }

  hit(power = 1, blocked = false) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (blocked) {
      this.tone({ freq: 900, endFreq: 440, duration: 0.08, gain: 0.1, type: 'square' });
      this.addNoise(t, 0.06, 0.08, 3200, 'highpass');
      return;
    }
    this.addNoise(t, 0.17 * power, 0.13 + power * 0.03, 650);
    this.tone({ freq: 120 + power * 22, endFreq: 42, duration: 0.22 + power * 0.04, gain: 0.18 * power, type: 'sine' });
    this.tone({ freq: 280 + power * 60, endFreq: 70, duration: 0.09, gain: 0.1 * power, type: 'square' });
    if (power > 1.2) this.addNoise(t, 0.1, 0.3, 820, 'bandpass');
  }

  magic() {
    if (!this.ctx) return;
    this.tone({ freq: 220, endFreq: 980, duration: 0.4, gain: 0.11, type: 'sawtooth', detune: -8 });
    this.tone({ freq: 440, endFreq: 1760, duration: 0.45, gain: 0.05, type: 'triangle', delay: 0.03, detune: 9 });
  }

  superFlash() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.tone({ freq: 85, endFreq: 38, duration: 0.7, gain: 0.24, type: 'sawtooth' });
    this.tone({ freq: 440, endFreq: 1760, duration: 0.6, gain: 0.08, type: 'square' });
    this.addNoise(t, 0.12, 0.5, 1200, 'bandpass');
  }

  ko() {
    if (!this.ctx) return;
    this.tone({ freq: 72, endFreq: 28, duration: 1.6, gain: 0.28, type: 'sine' });
    this.tone({ freq: 144, endFreq: 40, duration: 1.1, gain: 0.12, type: 'sawtooth' });
    for (let i = 0; i < 3; i++) {
      this.addNoise(this.ctx.currentTime + i * 0.05, 0.08, 0.4, 420);
    }
  }

  startMusic(intensity = 0.4) {
    this.init();
    if (!this.ctx || this.musicOn) return;
    this.musicOn = true;
    this.intensity = intensity;
    this.nextNote = this.ctx.currentTime + 0.08;
    this.step = 0;
    this.musicTimer = window.setInterval(() => this.scheduleMusic(), 90);
    this.scheduleMusic();
  }

  setIntensity(value) {
    this.intensity = clamp(value, 0, 1);
  }

  stopMusic() {
    this.musicOn = false;
    if (this.musicTimer) window.clearInterval(this.musicTimer);
    this.musicTimer = null;
  }

  scheduleMusic() {
    if (!this.ctx || !this.musicOn) return;
    const stepDur = 0.25;
    while (this.nextNote < this.ctx.currentTime + 0.25) {
      const step = this.step % 32;
      const t = this.nextNote - this.ctx.currentTime;
      const bassNotes = [55, 55, 65.41, 49, 55, 73.42, 65.41, 49];
      const leadNotes = [220, 261.63, 329.63, 261.63, 196, 246.94, 293.66, 246.94];
      if (step % 4 === 0) {
        this.tone({ freq: 55, endFreq: 42, duration: 0.22, gain: 0.12 + this.intensity * 0.05, type: 'sine', delay: t, bus: this.musicBus });
        this.tone({ freq: 160, endFreq: 70, duration: 0.08, gain: 0.03, type: 'square', delay: t, bus: this.musicBus });
      }
      if (step % 8 === 0) {
        this.addMusicNoise(t, 0.04, 0.12, 5200, 'highpass');
      }
      if (step % 2 === 1) {
        this.addMusicNoise(t, 0.018 + this.intensity * 0.012, 0.045, 7000, 'highpass');
      }
      if (step % 4 === 2) {
        const n = bassNotes[Math.floor(step / 4) % bassNotes.length];
        this.tone({ freq: n, duration: 0.22, gain: 0.06 + this.intensity * 0.03, type: 'triangle', delay: t, bus: this.musicBus });
      }
      if (this.intensity > 0.45 && step % 4 === 3) {
        const n = leadNotes[Math.floor(step / 4) % leadNotes.length] * (step % 16 === 7 ? 1.5 : 1);
        this.tone({ freq: n, duration: 0.13, gain: 0.022, type: 'square', delay: t, bus: this.musicBus, detune: rand(-4, 4) });
      }
      if (step === 16 && this.intensity > 0.7) {
        this.tone({ freq: 660, endFreq: 990, duration: 0.2, gain: 0.05, type: 'sawtooth', delay: t, bus: this.musicBus });
      }
      this.nextNote += stepDur;
      this.step++;
    }
  }

  addMusicNoise(t, gain, duration, freq, type) {
    if (!this.ctx) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, this.ctx.currentTime + t);
    g.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + t + duration);
    src.connect(filter).connect(g).connect(this.musicBus);
    src.start(this.ctx.currentTime + t);
    src.stop(this.ctx.currentTime + t + duration);
  }
}
