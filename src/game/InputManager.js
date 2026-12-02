const STORAGE_KEY = 'muktiverso.controls.v2';
const TOUCH_KEY = 'muktiverso.touch.v2';

const DEFAULT_LAYOUTS = {
  solo: {
    'p1-stick': { x: 8.5, y: 20 },
    'p1-light': { x: 72.5, y: 6 },
    'p1-heavy': { x: 80.5, y: 6 },
    'p1-special': { x: 88.5, y: 10 },
    'p1-guard': { x: 76.5, y: 21 },
    'p1-jump': { x: 86.5, y: 25 }
  },
  local: {
    'p1-stick': { x: 6, y: 16 },
    'p1-light': { x: 29, y: 7 },
    'p1-heavy': { x: 35.5, y: 7 },
    'p1-special': { x: 42, y: 10 },
    'p1-guard': { x: 31.5, y: 22 },
    'p1-jump': { x: 39, y: 25 },
    'p2-stick': { x: 55, y: 16 },
    'p2-light': { x: 73, y: 7 },
    'p2-heavy': { x: 79.5, y: 7 },
    'p2-special': { x: 86, y: 10 },
    'p2-guard': { x: 75.5, y: 22 },
    'p2-jump': { x: 83, y: 25 }
  }
};

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export class InputManager {
  constructor() {
    this.players = [
      this.makePlayer(),
      this.makePlayer()
    ];
    this.pressedKeys = new Set();
    this.layoutMode = 'solo';
    this.customizing = false;
    this.drag = null;
    this.touchPreference = localStorage.getItem(TOUCH_KEY) || 'auto';
    this.layouts = this.loadLayouts();
    this.buttons = new Map();
    this.sticks = new Map();
    this.bindKeyboard();
    this.bindTouch();
    this.applyTouchPreference();
    this.applyLayout('solo');
    this.updateOrientation();
    window.addEventListener('resize', () => {
      this.applyTouchPreference();
      this.updateOrientation();
    });
    window.addEventListener('orientationchange', () => setTimeout(() => this.updateOrientation(), 120));
  }

  makePlayer() {
    return {
      keyboard: { left: false, right: false, up: false, down: false, light: false, heavy: false, special: false, guard: false },
      touch: { axisX: 0, jump: false, light: false, heavy: false, special: false, guard: false },
      // Latch quick taps until the next simulation frame so a press can never
      // disappear between two frames on a slow device.
      pulse: { jump: false, light: false, heavy: false, special: false }
    };
  }

  loadLayouts() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        solo: { ...DEFAULT_LAYOUTS.solo, ...(raw.solo || {}) },
        local: { ...DEFAULT_LAYOUTS.local, ...(raw.local || {}) }
      };
    } catch {
      return { solo: { ...DEFAULT_LAYOUTS.solo }, local: { ...DEFAULT_LAYOUTS.local } };
    }
  }

  saveLayouts() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.layouts));
  }

  resetLayouts() {
    this.layouts = { solo: { ...DEFAULT_LAYOUTS.solo }, local: { ...DEFAULT_LAYOUTS.local } };
    this.saveLayouts();
    this.applyLayout(this.layoutMode);
  }

  setLayoutMode(mode, isLocal) {
    this.layoutMode = isLocal ? 'local' : 'solo';
    document.body.classList.toggle('local-touch', !!isLocal);
    this.applyLayout(this.layoutMode);
  }

  applyLayout(mode) {
    const layout = this.layouts[mode] || DEFAULT_LAYOUTS[mode];
    for (const [key, pos] of Object.entries(layout)) {
      const el = document.querySelector(`[data-control="${key}"]`);
      if (el) {
        el.style.left = `${pos.x}%`;
        el.style.bottom = `${pos.y}%`;
      }
    }
  }

  setTouchPreference(value) {
    this.touchPreference = value;
    localStorage.setItem(TOUCH_KEY, value);
    this.applyTouchPreference();
  }

  applyTouchPreference() {
    let enabled;
    if (this.touchPreference === 'on') enabled = true;
    else if (this.touchPreference === 'off') enabled = false;
    else enabled = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0 || window.innerWidth < 900;
    document.body.classList.toggle('touch-on', enabled);
    document.body.dataset.touchPreference = this.touchPreference;
  }

  updateOrientation() {
    const portrait = window.innerHeight > window.innerWidth && window.innerWidth < 900;
    document.body.classList.toggle('portrait-lock', portrait && document.body.classList.contains('touch-on'));
  }

  capturePointer(el, pointerId) {
    try {
      el.setPointerCapture?.(pointerId);
    } catch {
      // Synthetic captures and some embedded browsers do not expose an active pointer.
    }
  }

  reset() {
    for (const p of this.players) {
      p.keyboard = { left: false, right: false, up: false, down: false, light: false, heavy: false, special: false, guard: false };
      p.touch = { axisX: 0, jump: false, light: false, heavy: false, special: false, guard: false };
      p.pulse = { jump: false, light: false, heavy: false, special: false };
    }
    this.pressedKeys.clear();
    for (const el of document.querySelectorAll('.fight-btn.pressed')) el.classList.remove('pressed');
    for (const stick of this.sticks.values()) {
      stick.axisX = 0;
      stick.jump = false;
      stick.knob?.style.setProperty('transform', 'translate(0px, 0px)');
    }
  }

  getInput(index) {
    const p = this.players[index];
    const k = p.keyboard;
    const t = p.touch;
    const pulse = p.pulse;
    const axisX = clamp((k.right ? 1 : 0) - (k.left ? 1 : 0) + t.axisX, -1, 1);
    const input = {
      axisX,
      jump: k.up || t.jump || pulse.jump,
      light: k.light || t.light || pulse.light,
      heavy: k.heavy || t.heavy || pulse.heavy,
      special: k.special || t.special || pulse.special,
      guard: k.down || k.guard || t.guard
    };
    pulse.jump = false;
    pulse.light = false;
    pulse.heavy = false;
    pulse.special = false;
    return input;
  }

  bindKeyboard() {
    const p1map = {
      KeyA: ['left', 0], KeyD: ['right', 0], KeyW: ['up', 0], KeyS: ['guard', 0],
      KeyJ: ['light', 0], KeyK: ['heavy', 0], KeyL: ['special', 0]
    };
    const p2map = {
      ArrowLeft: ['left', 1], ArrowRight: ['right', 1], ArrowUp: ['up', 1], ArrowDown: ['guard', 1],
      Numpad1: ['light', 1], Numpad2: ['heavy', 1], Numpad3: ['special', 1],
      Numpad4: ['light', 1], Numpad5: ['heavy', 1], Numpad6: ['special', 1],
      Comma: ['light', 1], Period: ['heavy', 1], Slash: ['special', 1]
    };
    const flashMap = {
      KeyJ: 'btn-light', KeyK: 'btn-heavy', KeyL: 'btn-special', KeyS: 'btn-guard', KeyW: 'btn-jump',
      Numpad1: 'p2-btn-light', Numpad2: 'p2-btn-heavy', Numpad3: 'p2-btn-special',
      Numpad4: 'p2-btn-light', Numpad5: 'p2-btn-heavy', Numpad6: 'p2-btn-special',
      Comma: 'p2-btn-light', Period: 'p2-btn-heavy', Slash: 'p2-btn-special',
      ArrowDown: 'p2-btn-guard', ArrowUp: 'p2-btn-jump'
    };

    window.addEventListener('keydown', (event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
      const tag = event.code;
      if (['KeyA', 'KeyD', 'KeyW', 'KeyS', 'KeyJ', 'KeyK', 'KeyL', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Numpad1', 'Numpad2', 'Numpad3', 'Numpad4', 'Numpad5', 'Numpad6', 'Comma', 'Period', 'Slash'].includes(tag)) {
        event.preventDefault();
      }
      if (this.pressedKeys.has(tag)) return;
      this.pressedKeys.add(tag);
      const map = tag.startsWith('Key') && p1map[tag] ? p1map[tag] : p2map[tag];
      if (map) {
        const [action, player] = map;
        const state = this.players[player];
        state.keyboard[action] = true;
        if (action in state.pulse) state.pulse[action] = true;
        const flash = flashMap[tag];
        if (flash) document.getElementById(flash)?.classList.add('pressed');
      }
    });

    window.addEventListener('keyup', (event) => {
      const tag = event.code;
      this.pressedKeys.delete(tag);
      const map = tag.startsWith('Key') && p1map[tag] ? p1map[tag] : p2map[tag];
      if (map) {
        const [action, player] = map;
        this.players[player].keyboard[action] = false;
        const flash = flashMap[tag];
        if (flash) document.getElementById(flash)?.classList.remove('pressed');
      }
    });

    window.addEventListener('blur', () => this.reset());
  }

  bindTouch() {
    const buttons = [
      ['btn-light', 0, 'light'], ['btn-heavy', 0, 'heavy'], ['btn-special', 0, 'special'],
      ['btn-guard', 0, 'guard'], ['btn-jump', 0, 'jump'],
      ['p2-btn-light', 1, 'light'], ['p2-btn-heavy', 1, 'heavy'], ['p2-btn-special', 1, 'special'],
      ['p2-btn-guard', 1, 'guard'], ['p2-btn-jump', 1, 'jump']
    ];

    for (const [id, player, action] of buttons) {
      const el = document.getElementById(id);
      if (!el) continue;
      this.buttons.set(el, { player, action });
      let pointerId = null;
      el.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (this.customizing) { this.beginDrag(event, el); return; }
        pointerId = event.pointerId;
        this.capturePointer(el, event.pointerId);
        const state = this.players[player];
        state.touch[action] = true;
        if (action in state.pulse) state.pulse[action] = true;
        el.classList.add('pressed');
        this.vibrate(8);
      });
      const release = (event) => {
        if (this.customizing) return;
        if (pointerId !== null && event.pointerId !== pointerId) return;
        pointerId = null;
        this.players[player].touch[action] = false;
        el.classList.remove('pressed');
      };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('lostpointercapture', release);
    }

    for (const [id, player] of [['p1-stick', 0], ['p2-stick', 1]]) {
      const el = document.getElementById(id);
      if (!el) continue;
      const knob = el.querySelector('.stick-knob');
      const stick = { el, knob, player, activeId: null, centerX: 0, centerY: 0, limit: 40, axisX: 0, jump: false };
      this.sticks.set(el, stick);
      el.addEventListener('pointerdown', (event) => {
        event.preventDefault();
        event.stopPropagation();
        if (this.customizing) { this.beginDrag(event, el); return; }
        stick.activeId = event.pointerId;
        this.capturePointer(el, event.pointerId);
        const rect = el.getBoundingClientRect();
        stick.centerX = rect.left + rect.width / 2;
        stick.centerY = rect.top + rect.height / 2;
        stick.limit = rect.width * 0.31;
        this.moveStick(stick, event.clientX, event.clientY);
      });
      el.addEventListener('pointermove', (event) => {
        if (stick.activeId !== event.pointerId) return;
        event.preventDefault();
        this.moveStick(stick, event.clientX, event.clientY);
      });
      const release = (event) => {
        if (stick.activeId !== event.pointerId) return;
        stick.activeId = null;
        stick.axisX = 0;
        stick.jump = false;
        stick.knob.style.transform = 'translate(0px, 0px)';
        this.applyStick(stick);
        el.classList.remove('pressed');
      };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('lostpointercapture', release);
    }

    document.getElementById('customize-done')?.addEventListener('click', () => this.finishCustomize());
    document.getElementById('customize-toggle')?.addEventListener('click', () => {
      if (this.customizing) this.finishCustomize();
      else this.startCustomize();
    });
  }

  moveStick(stick, clientX, clientY) {
    let dx = clientX - stick.centerX;
    let dy = clientY - stick.centerY;
    const dist = Math.hypot(dx, dy);
    if (dist > stick.limit) {
      dx = (dx / dist) * stick.limit;
      dy = (dy / dist) * stick.limit;
    }
    stick.knob.style.transform = `translate(${dx}px, ${dy}px)`;
    stick.axisX = clamp(dx / stick.limit, -1, 1);
    stick.jump = dy / stick.limit < -0.58;
    this.applyStick(stick);
  }

  applyStick(stick) {
    const p = this.players[stick.player];
    p.touch.axisX = stick.axisX;
    p.touch.jump = stick.jump;
    if (stick.jump) p.pulse.jump = true;
    if (Math.abs(stick.axisX) > 0.1 || stick.jump) this.vibrate(3);
  }

  beginDrag(event, el) {
    event.preventDefault();
    event.stopPropagation();
    const container = document.getElementById('touch-controls');
    const rect = container.getBoundingClientRect();
    const startRect = el.getBoundingClientRect();
    this.drag = {
      el,
      pointerId: event.pointerId,
      offsetX: event.clientX - (startRect.left + startRect.width / 2),
      offsetY: event.clientY - (startRect.top + startRect.height / 2),
      rect
    };
    this.capturePointer(el, event.pointerId);
    const move = (e) => {
      if (!this.drag || e.pointerId !== this.drag.pointerId) return;
      e.preventDefault();
      const drag = this.drag;
      const x = clamp(((e.clientX - drag.offsetX) / drag.rect.width) * 100, 2, 98);
      const y = clamp(((drag.rect.bottom - (e.clientY - drag.offsetY)) / drag.rect.height) * 100, 1, 45);
      drag.el.style.left = `${x}%`;
      drag.el.style.bottom = `${y}%`;
      const key = drag.el.dataset.control;
      if (key) this.layouts[this.layoutMode][key] = { x, y };
    };
    const up = (e) => {
      if (e.pointerId !== this.drag?.pointerId) return;
      this.drag = null;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      this.saveLayouts();
    };
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }

  startCustomize() {
    this.customizing = true;
    document.body.classList.add('customizing');
    document.body.classList.add('touch-on');
    this.applyLayout(this.layoutMode);
    this.reset();
  }

  finishCustomize() {
    if (!this.customizing) return;
    this.customizing = false;
    document.body.classList.remove('customizing');
    this.saveLayouts();
    this.reset();
    this.applyTouchPreference();
    window.dispatchEvent(new CustomEvent('muktiverso:customize-done'));
  }

  vibrate(ms) {
    if (navigator.vibrate && localStorage.getItem('muktiverso.haptics') !== 'off') {
      try { navigator.vibrate(ms); } catch { /* ignore */ }
    }
  }
}
