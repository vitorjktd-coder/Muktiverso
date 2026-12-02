const P1_KEYS = {
  left: ['KeyA'],
  right: ['KeyD'],
  up: ['KeyW'],
  down: ['KeyS'],
  light: ['KeyJ'],
  heavy: ['KeyK'],
  special: ['KeyL'],
  ability: ['KeyU'],
  super: ['KeyI'],
};

const P2_KEYS = {
  left: ['ArrowLeft'],
  right: ['ArrowRight'],
  up: ['ArrowUp'],
  down: ['ArrowDown'],
  light: ['Digit1', 'Numpad1'],
  heavy: ['Digit2', 'Numpad2'],
  special: ['Digit3', 'Numpad3'],
  super: ['Digit4', 'Numpad4'],
  ability: ['Digit5', 'Numpad5'],
};

const ACTIONS = ['left', 'right', 'up', 'down', 'light', 'heavy', 'special', 'super', 'ability'];

function emptyState() {
  return {
    held: Object.fromEntries(ACTIONS.map((a) => [a, false])),
    pressed: Object.fromEntries(ACTIONS.map((a) => [a, false])),
    buffer: {},
  };
}

export class InputManager {
  constructor() {
    this.players = [emptyState(), emptyState()];
    this.heldKeys = new Set();
    this.rawPressed = new Set();
    this.systemHandlers = [];
    this.gamepadIndexes = [null, null];
    this.prevGamepads = [{}, {}];
    this.touch = [emptyState(), emptyState()];
    this.touchPressed = [new Set(), new Set()];
    this.bindKeyboard();
    this.bindTouch();
    this.bindSystem();
  }

  bindKeyboard() {
    const relevant = new Set([
      ...Object.values(P1_KEYS).flat(),
      ...Object.values(P2_KEYS).flat(),
      'Space',
      'Enter',
      'Escape',
      'KeyP',
      'KeyM',
      'KeyR',
      'KeyH',
      'Tab',
    ]);
    window.addEventListener('keydown', (e) => {
      if (relevant.has(e.code)) e.preventDefault();
      if (e.repeat) return;
      this.heldKeys.add(e.code);
      this.rawPressed.add(e.code);
      if (['Enter', 'Space', 'Escape', 'KeyP', 'KeyM', 'KeyR', 'KeyH', 'Tab'].includes(e.code)) {
        for (const handler of this.systemHandlers) handler(e.code, e);
      }
    });
    window.addEventListener('keyup', (e) => {
      this.heldKeys.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.heldKeys.clear();
      for (const p of this.players) {
        for (const a of ACTIONS) p.held[a] = false;
      }
    });
  }

  bindSystem() {
    document.querySelectorAll('[data-system-action]').forEach((el) => {
      el.addEventListener('click', () => {
        const code = el.dataset.systemAction;
        for (const handler of this.systemHandlers) handler(code, { target: el });
      });
    });
  }

  onSystem(handler) {
    this.systemHandlers.push(handler);
  }

  bindTouch() {
    const bind = (el) => {
      const action = el.dataset.action;
      const player = Number(el.dataset.player || 0);
      const set = (down) => {
        this.touch[player].held[action] = down;
        if (down) {
          this.touch[player].pressed[action] = true;
          this.touchPressed[player].add(action);
        }
      };
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        el.setPointerCapture?.(e.pointerId);
        set(true);
        el.classList.add('active');
      });
      const release = (e) => {
        e.preventDefault();
        set(false);
        el.classList.remove('active');
      };
      el.addEventListener('pointerup', release);
      el.addEventListener('pointercancel', release);
      el.addEventListener('lostpointercapture', () => {
        set(false);
        el.classList.remove('active');
      });
    };
    document.querySelectorAll('.touch-btn[data-action]').forEach(bind);
  }

  poll() {
    this.pollGamepads();
    for (let i = 0; i < 2; i++) {
      const keys = i === 0 ? P1_KEYS : P2_KEYS;
      const state = this.players[i];
      for (const action of ACTIONS) {
        const keyboard = keys[action].some((code) => this.heldKeys.has(code));
        const touch = this.touch[i].held[action];
        const held = keyboard || touch;
        const pressed = keys[action].some((code) => this.rawPressed.has(code)) || this.touchPressed[i].has(action);
        state.held[action] = held;
        state.pressed[action] = pressed;
      }
    }
    this.rawPressed.clear();
    this.touchPressed[0].clear();
    this.touchPressed[1].clear();
  }

  pollGamepads() {
    const pads = navigator.getGamepads ? Array.from(navigator.getGamepads()).filter(Boolean) : [];
    if (!pads.length) return;
    if (this.gamepadIndexes[0] === null) {
      this.gamepadIndexes[0] = pads[0].index;
      if (pads[1]) this.gamepadIndexes[1] = pads[1].index;
    }
    for (let i = 0; i < 2; i++) {
      const index = this.gamepadIndexes[i];
      const pad = index === null ? null : pads.find((p) => p.index === index);
      if (!pad) continue;
      const state = this.players[i];
      const prev = this.prevGamepads[i] || {};
      const axis = pad.axes[0] || 0;
      const dpadLeft = pad.buttons[14]?.pressed;
      const dpadRight = pad.buttons[15]?.pressed;
      const dpadUp = pad.buttons[12]?.pressed;
      const dpadDown = pad.buttons[13]?.pressed;
      const map = {
        left: axis < -0.35 || dpadLeft,
        right: axis > 0.35 || dpadRight,
        up: !!dpadUp,
        down: axis > 0.55 || dpadDown,
        light: !!pad.buttons[2]?.pressed,
        heavy: !!pad.buttons[3]?.pressed,
        special: !!pad.buttons[1]?.pressed,
        super: !!pad.buttons[5]?.pressed,
        ability: !!pad.buttons[4]?.pressed,
      };
      for (const action of ACTIONS) {
        if (map[action]) state.held[action] = true;
        if (map[action] && !prev[action]) state.pressed[action] = true;
      }
      if (pad.buttons[0]?.pressed && !prev.jump) state.pressed.up = true;
      this.prevGamepads[i] = { ...map, jump: !!pad.buttons[0]?.pressed };
    }
  }

  snapshot(index) {
    const s = this.players[index];
    return {
      ...s.held,
      up: s.pressed.up,
      light: s.pressed.light,
      heavy: s.pressed.heavy,
      special: s.pressed.special,
      super: s.pressed.super,
      ability: s.pressed.ability,
    };
  }

  static neutral() {
    return {
      left: false,
      right: false,
      up: false,
      down: false,
      light: false,
      heavy: false,
      special: false,
      super: false,
      ability: false,
    };
  }
}
