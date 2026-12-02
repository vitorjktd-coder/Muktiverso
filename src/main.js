import './style.css';
import * as THREE from 'three';
import { CHARACTERS, ARENA_HALF, ROUND_TIME, ROUNDS_TO_WIN } from './characters.js';
import { loadGLB, prepareFighter } from './models.js';
import { AnimationBank } from './animations.js';
import { Fighter } from './fighter.js';
import { EffectSystem, Projectile } from './effects.js';
import { Stage } from './stage.js';
import { InputManager } from './input.js';
import { AIController } from './ai.js';
import { AudioEngine } from './audio.js';
import { clamp, damp, lerp, rand, smoothstep, easeOutCubic, formatTime } from './utils.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

class Game {
  constructor() {
    this.canvas = $('#game-canvas');
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const initialSize = this.viewSize();
    this.renderer.setSize(initialSize.width, initialSize.height, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.22;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, initialSize.width / initialSize.height, 0.05, 80);
    this.camera.position.set(2.2, 2.4, 7.4);
    this.camera.lookAt(2.4, 1.1, 0);

    this.clock = new THREE.Clock();
    this.time = 0;
    this.state = 'boot';
    this.stateTimer = 0;
    this.introTimer = 0;
    this.round = 1;
    this.timer = ROUND_TIME;
    this.mode = 'cpu';
    this.selectedId = 'chun';
    this.sideFighters = [];
    this.fighters = [];
    this.projectiles = [];
    this.hitstop = 0;
    this.superFreeze = 0;
    this.superFocus = null;
    this.superFocusTimer = 0;
    this.slowmo = 1;
    this.slowmoTimer = 0;
    this.shake = 0;
    this.shakeTime = 0;
    this.zoomPunch = 0;
    this.animations = null;
    this.announceTimer = 0;
    this.toastTimer = 0;
    this.calloutTimers = [0, 0];
    this.lastHudHealth = [1, 1];
    this.hudGhost = [1, 1];
    this.helpResume = false;
    this.resultState = null;
    this.audio = new AudioEngine();
    this.input = new InputManager();
    this.stage = null;
    this.fx = null;
    this.ai = null;
    this.ready = false;

    this.camPos = this.camera.position.clone();
    this.camLook = new THREE.Vector3(2.4, 1.1, 0);
    this.camFov = 35;
    this.cameraGoal = {
      position: this.camera.position.clone(),
      look: this.camLook.clone(),
      fov: 35,
    };

    this.ui = {
      loader: $('#loader'),
      loaderFill: $('#loader-fill'),
      loaderPercent: $('#loader-percent'),
      loaderLabel: $('#loader-label'),
      menu: $('#menu'),
      select: $('#select'),
      pause: $('#pause'),
      help: $('#help'),
      result: $('#result'),
      hud: $('#hud'),
      announce: $('#announce'),
      announceKicker: $('#announce-kicker'),
      announceMain: $('#announce-main'),
      announceSub: $('#announce-sub'),
      toast: $('#toast'),
      flash: $('#flash'),
      touch: $('#touch-ui'),
      tip: $('#select-tip'),
      resultEyebrow: $('#result-eyebrow'),
      resultTitle: $('#result-title'),
      resultName: $('#result-name'),
      resultCopy: $('#result-copy'),
      resultScore: $('#result-score'),
      names: [$('#hud-name-p1'), $('#hud-name-p2')],
      styles: [$('#hud-style-p1'), $('#hud-style-p2')],
      health: [$('#hud-health-p1'), $('#hud-health-p2')],
      ghost: [$('#hud-ghost-p1'), $('#hud-ghost-p2')],
      meter: [$('#hud-meter-p1'), $('#hud-meter-p2')],
      meterNum: [$('#hud-meter-num-p1'), $('#hud-meter-num-p2')],
      combo: [$('#hud-combo-p1'), $('#hud-combo-p2')],
      rounds: [$('#hud-rounds-p1'), $('#hud-rounds-p2')],
      timer: $('#hud-timer'),
      roundLabel: $('#hud-round-label'),
      phase: $('#hud-phase'),
      callouts: [$('#callout-p1'), $('#callout-p2')],
    };

    this.bindUI();
    this.onResize();
    window.addEventListener('resize', () => this.onResize());
    this.renderer.setAnimationLoop(() => this.loop());
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      document.body.classList.add('touch');
    }
    window.__game = this;
  }

  bindUI() {
    $$('.fighter-card').forEach((card) => {
      card.addEventListener('mouseenter', () => {
        this.selectFighter(card.dataset.fighter, true);
      });
      card.addEventListener('click', () => {
        this.selectFighter(card.dataset.fighter, false);
      });
    });
    $$('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.mode;
        $$('.mode-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        this.audio.ui('move');
        this.showToast(this.mode === 'cpu' ? 'MODE // VS CPU' : 'MODE // LOCAL 2P');
      });
    });
    this.input.onSystem((code) => this.handleSystem(code));
    window.addEventListener('pointerdown', () => {
      this.audio.init();
      if (this.ready && ['menu', 'select', 'fight', 'roundOver'].includes(this.state)) {
        this.audio.startMusic(0.42);
      }
    });
    const query = new URLSearchParams(window.location.search);
    this.autoQuery = query;
  }

  selectFighter(id, hoverOnly = false) {
    if (!CHARACTERS.some((c) => c.id === id)) return;
    if (this.selectedId === id && hoverOnly) return;
    this.selectedId = id;
    $$('.fighter-card').forEach((card) => card.classList.toggle('is-selected', card.dataset.fighter === id));
    const def = this.getSelectedDef();
    this.ui.tip.innerHTML = `${def.name} // <b>${def.style}</b> — ${def.id === 'chun' ? 'double jump and rushdown.' : 'armor, reach, and pod pressure.'}`;
    if (!hoverOnly) this.audio.ui('move');
    if (this.selectedId === '2b') {
      this.audio.setIntensity(0.55);
    }
  }

  getSelectedDef() {
    return CHARACTERS.find((c) => c.id === this.selectedId) || CHARACTERS[0];
  }

  getSelectedIndex() {
    return CHARACTERS.findIndex((c) => c.id === this.selectedId);
  }

  async init() {
    this.stage = new Stage(this.scene, this.renderer);
    this.fx = new EffectSystem(this.scene);
    this.setLoader(4, 'STAGING TEST ARENA');
    let p1 = 0;
    let p2 = 0;
    const update = () => {
      const progress = (p1 + p2) * 0.5;
      this.setLoader(Math.round(8 + progress * 82), progress < 0.6 ? 'RECONSTRUCTING MESHES' : 'CALIBRATING COMBAT RIGS');
    };
    try {
      const [chunGltf, bGltf, animData] = await Promise.all([
        loadGLB(assetUrl('models/chunli.glb'), (v) => {
          p1 = v;
          update();
        }),
        loadGLB(assetUrl('models/2b.glb'), (v) => {
          p2 = v;
          update();
        }),
        fetch(assetUrl('animations/combat-animations.json'))
          .then((response) => (response.ok ? response.json() : null))
          .catch(() => null),
      ]);
      this.animations = animData ? new AnimationBank(animData) : null;
      const chunModel = prepareFighter(CHARACTERS[0], chunGltf);
      const bModel = prepareFighter(CHARACTERS[1], bGltf);
      this.fighters = [
        new Fighter(this, CHARACTERS[0], 0, chunModel),
        new Fighter(this, CHARACTERS[1], 1, bModel),
      ];
      this.sideFighters = [...this.fighters];
      this.setLoader(94, 'SYNCING FIGHTERS');
      await new Promise((resolve) => setTimeout(resolve, 180));
      this.setLoader(100, 'READY');
      setTimeout(() => this.ui.loader.classList.add('is-hidden'), 280);
      this.ready = true;
      this.enterMenu();
      this.handleAutoQuery();
    } catch (error) {
      console.error(error);
      this.ui.loaderLabel.textContent = 'LOAD FAILURE // CHECK CONSOLE';
      this.ui.loaderPercent.textContent = 'ERR';
    }
  }

  setLoader(percent, label) {
    this.ui.loaderFill.style.width = `${percent}%`;
    this.ui.loaderPercent.textContent = `${percent}%`;
    this.ui.loaderLabel.textContent = label;
  }

  handleAutoQuery() {
    if (!this.autoQuery) return;
    const fighter = this.autoQuery.get('fighter');
    if (fighter === 'chun' || fighter === '2b') this.selectFighter(fighter);
    if (this.autoQuery.get('fight')) {
      const forced = this.autoQuery.get('fight');
      if (forced === 'chun' || forced === '2b') this.selectFighter(forced);
      setTimeout(() => this.startMatch(), 240);
    } else if (this.autoQuery.get('select')) {
      setTimeout(() => this.openSelect(), 180);
    }
  }

  enterMenu() {
    this.state = 'menu';
    this.stateTimer = 0;
    this.ui.menu.classList.remove('is-hidden');
    this.ui.select.classList.add('is-hidden');
    this.ui.pause.classList.add('is-hidden');
    this.ui.result.classList.add('is-hidden');
    this.ui.help.classList.add('is-hidden');
    this.ui.hud.classList.add('is-hidden');
    this.ui.touch.classList.remove('is-visible');
    this.ui.announce.classList.remove('is-live');
    this.announceTimer = 0;
    this.projectiles.forEach((p) => p.destroy());
    this.projectiles = [];
    this.placeShowcase('menu');
    this.setCameraGoal(new THREE.Vector3(2.05, 2.24, 6.55), new THREE.Vector3(2.55, 1.05, 0), 33, true);
    this.audio.startMusic(0.35);
  }

  openSelect() {
    if (!this.ready) return;
    this.state = 'select';
    this.stateTimer = 0;
    this.audio.init();
    this.audio.startMusic(0.45);
    this.audio.ui('confirm');
    this.ui.menu.classList.add('is-hidden');
    this.ui.select.classList.remove('is-hidden');
    this.ui.hud.classList.add('is-hidden');
    this.ui.pause.classList.add('is-hidden');
    this.ui.result.classList.add('is-hidden');
    this.ui.help.classList.add('is-hidden');
    this.ui.announce.classList.remove('is-live');
    this.placeShowcase('select');
    this.setCameraGoal(new THREE.Vector3(0, 2.16, 6.55), new THREE.Vector3(0, 1.04, 0), 34, true);
    this.ui.touch.classList.remove('is-visible');
  }

  placeShowcase(mode = 'menu') {
    if (!this.fighters.length) return;
    const chun = this.fighters[0];
    const twoB = this.fighters[1];
    if (mode === 'menu') {
      this.setShowcaseFighter(chun, 2.75, 1);
      this.setShowcaseFighter(twoB, 4.95, -1);
    } else {
      this.setShowcaseFighter(chun, -2.4, 1);
      this.setShowcaseFighter(twoB, 2.4, -1);
    }
    this.fighters.forEach((f) => {
      f.health = f.maxHealth;
      f.meter = 30;
      f.rounds = 0;
      f.state = 'idle';
      f.isKO = false;
      f.combo = 0;
      f.attack = null;
      f.ring.material.opacity = 0.65;
    });
  }

  setShowcaseFighter(f, x, facing) {
    f.x = x;
    f.y = 0;
    f.vx = 0;
    f.vy = 0;
    f.facing = facing;
    f.state = 'idle';
    f.grounded = true;
    f.isKO = false;
    f.attack = null;
    f.setFacing(facing, true);
    f.model.root.position.set(x, 0, 0);
    f.model.root.rotation.set(0, 0, 0);
    f.model.inner.rotation.set(0, 0, 0);
    f.ring.position.set(x, 0.012, 0);
  }

  startMatch() {
    if (!this.ready) return;
    this.audio.init();
    this.audio.ui('confirm');
    this.audio.startMusic(0.58);
    this.mode = this.ui.select.querySelector('.mode-btn.is-active')?.dataset.mode || this.mode;
    const selIndex = this.getSelectedIndex();
    const p1 = this.fighters[selIndex];
    const p2 = this.fighters[1 - selIndex];
    this.sideFighters = [p1, p2];
    p1.rounds = 0;
    p2.rounds = 0;
    this.round = 1;
    this.resultState = null;
    this.state = 'intro';
    this.stateTimer = 0;
    this.introTimer = 0;
    this.introFightShown = false;
    this.roundOverTimer = 0;
    this.timer = ROUND_TIME;
    this.hitstop = 0;
    this.superFreeze = 0;
    this.superFocus = null;
    this.projectiles.forEach((p) => p.destroy());
    this.projectiles = [];
    this.slowmo = 1;
    this.slowmoTimer = 0;
    this.ui.menu.classList.add('is-hidden');
    this.ui.select.classList.add('is-hidden');
    this.ui.result.classList.add('is-hidden');
    this.ui.pause.classList.add('is-hidden');
    this.ui.help.classList.add('is-hidden');
    this.ui.hud.classList.remove('is-hidden');
    this.ui.announce.classList.remove('is-super');
    this.setHudFighters();
    this.resetRoundPositions(true);
    this.ai = new AIController(1, 1.05);
    this.showAnnounce(`ROUND 01`, 'READY', `${p1.def.name} // VS // ${p2.def.name}`, 1.0, '');
    this.setCameraGoal(new THREE.Vector3(0, 2.0, 5.5), new THREE.Vector3(0, 1.06, 0), 33, true);
    this.audio.setIntensity(0.62);
    this.updateHud(0, true);
  }

  resetRoundPositions(fullReset = false) {
    const [p1, p2] = this.sideFighters;
    p1.resetForRound(-2.32, 1, fullReset);
    p2.resetForRound(2.32, -1, fullReset);
    this.timer = ROUND_TIME;
    this.projectiles.forEach((p) => p.destroy());
    this.projectiles = [];
    this.hitstop = 0;
    this.superFreeze = 0;
    this.superFocus = null;
    this.slowmo = 1;
    this.slowmoTimer = 0;
    this.fighters.forEach((f) => {
      f.ring.material.opacity = 0;
    });
    this.lastHudHealth = [1, 1];
    this.updateHud(0, true);
  }

  startNextRound(replay = false) {
    if (!replay) this.round += 1;
    this.state = 'intro';
    this.introTimer = 0;
    this.stateTimer = 0;
    this.ui.announce.classList.remove('is-ko', 'is-super');
    this.introFightShown = false;
    this.resetRoundPositions(false);
    const [p1, p2] = this.sideFighters;
    this.showAnnounce(`ROUND 0${this.round}`, 'READY', `${p1.def.name} // VS // ${p2.def.name}`, 1.0, '');
    this.setCameraGoal(new THREE.Vector3(0, 2.0, 5.5), new THREE.Vector3(0, 1.06, 0), 33, true);
    this.audio.setIntensity(0.62 + this.round * 0.08);
    this.ui.touch.classList.toggle('is-visible', document.body.classList.contains('touch'));
    this.updateHud(0, true);
  }

  setHudFighters() {
    const [p1, p2] = this.sideFighters;
    [p1, p2].forEach((f, side) => {
      this.ui.names[side].textContent = f.def.name;
      this.ui.styles[side].textContent = f.def.title;
    });
  }

  bindNoop() {}

  handleSystem(action) {
    this.audio.init();
    if (action === 'mute') {
      const muted = this.audio.toggleMute();
      this.showToast(muted ? 'AUDIO // MUTED' : 'AUDIO // ONLINE');
      return;
    }
    if (action === 'help' || action === 'KeyH' || action === 'Tab') {
      if (!this.ui.help.classList.contains('is-hidden')) {
        this.closeHelp();
      } else {
        this.openHelp();
      }
      return;
    }
    if (action === 'close-help') {
      this.closeHelp();
      return;
    }
    if (action === 'pause') {
      if (this.state === 'fight') this.pauseGame();
      else if (this.state === 'paused') this.resumeGame();
      return;
    }
    if (action === 'start') {
      if (this.state === 'menu') this.openSelect();
      return;
    }
    if (action === 'lock') {
      if (this.state === 'select') this.startMatch();
      return;
    }
    if (action === 'menu') {
      if (['select', 'paused', 'matchOver'].includes(this.state)) this.enterMenu();
      else if (this.state === 'menu') this.enterMenu();
      return;
    }
    if (action === 'resume') {
      if (this.state === 'paused') this.resumeGame();
      return;
    }
    if (action === 'restart') {
      if (this.state === 'paused') {
        this.ui.pause.classList.add('is-hidden');
        this.startMatch();
      }
      return;
    }
    if (action === 'rematch') {
      if (this.state === 'matchOver') {
        this.ui.result.classList.add('is-hidden');
        this.startMatch();
      }
      return;
    }
    if (action === 'select') {
      if (this.state === 'matchOver') {
        this.ui.result.classList.add('is-hidden');
        this.openSelect();
      }
      return;
    }
    if (action === 'back') {
      if (this.state === 'select') this.enterMenu();
      else if (this.state === 'paused') this.resumeGame();
      return;
    }
    if (action === 'Enter' || action === 'Space') {
      if (this.state === 'menu') this.openSelect();
      else if (this.state === 'select') this.startMatch();
      else if (this.state === 'paused') this.resumeGame();
      else if (this.state === 'matchOver') {
        this.ui.result.classList.add('is-hidden');
        this.startMatch();
      }
      return;
    }
    if (action === 'Escape' || action === 'KeyP') {
      if (!this.ui.help.classList.contains('is-hidden')) {
        this.closeHelp();
        return;
      }
      if (this.state === 'fight') this.pauseGame();
      else if (this.state === 'paused') this.resumeGame();
      else if (this.state === 'select') this.enterMenu();
      else if (this.state === 'matchOver') this.enterMenu();
      return;
    }
    if (action === 'KeyR' && this.state === 'paused') {
      this.ui.pause.classList.add('is-hidden');
      this.startMatch();
      return;
    }
    if (action === 'KeyM') {
      const muted = this.audio.toggleMute();
      this.showToast(muted ? 'AUDIO // MUTED' : 'AUDIO // ONLINE');
    }
  }

  openHelp() {
    if (this.state === 'fight') {
      this.helpResume = true;
      this.pauseGame();
    }
    this.ui.help.classList.remove('is-hidden');
    this.audio.ui('move');
  }

  closeHelp() {
    this.ui.help.classList.add('is-hidden');
    this.audio.ui('back');
    if (this.helpResume && this.state === 'paused') {
      this.helpResume = false;
      this.resumeGame();
    }
  }

  pauseGame() {
    if (this.state !== 'fight') return;
    this.state = 'paused';
    this.ui.pause.classList.remove('is-hidden');
    this.ui.touch.classList.remove('is-visible');
    this.audio.setIntensity(0.2);
    this.audio.ui('back');
  }

  resumeGame() {
    this.ui.pause.classList.add('is-hidden');
    this.state = 'fight';
    this.audio.setIntensity(0.7);
    this.audio.ui('confirm');
  }

  loop() {
    const dt = Math.min(0.034, this.clock.getDelta());
    if (!this.stage) {
      this.renderer.render(this.scene, this.camera);
      return;
    }
    this.update(dt);
    this.renderer.render(this.scene, this.camera);
  }

  update(dt) {
    this.stateTimer += dt;
    this.ui.toast.classList.toggle('is-live', this.toastTimer > 0);
    this.toastTimer = Math.max(0, this.toastTimer - dt);
    if (this.announceTimer > 0) {
      this.announceTimer -= dt;
      if (this.announceTimer <= 0) this.ui.announce.classList.remove('is-live');
    }
    this.calloutTimers = this.calloutTimers.map((t) => Math.max(0, t - dt));
    this.ui.callouts.forEach((c, i) => c.classList.toggle('is-live', this.calloutTimers[i] > 0));

    this.input.poll();
    if (this.state !== 'paused') this.time += dt;
    this.stage.update(dt, this.time);

    if (this.state === 'menu') {
      this.updateShowcase(dt);
    } else if (this.state === 'select') {
      this.updateSelect(dt);
    } else if (this.state === 'intro') {
      this.updateIntro(dt);
    } else if (this.state === 'fight') {
      this.updateFight(dt);
    } else if (this.state === 'roundOver') {
      this.updateRoundOver(dt);
    } else if (this.state === 'matchOver') {
      this.updateMatchOver(dt);
    }

    this.fx.update(dt * (this.state === 'paused' ? 0.2 : 1));
    this.updateCamera(dt);
    this.updateFloatingTexts(dt);
    this.updateHud(dt);
    this.ui.touch.classList.toggle(
      'is-visible',
      document.body.classList.contains('touch') && ['fight', 'intro', 'roundOver'].includes(this.state),
    );
  }

  updateShowcase(dt) {
    const t = this.time;
    this.fighters.forEach((f, i) => {
      f.state = 'idle';
      f.combo = 0;
      f.updateVisual(dt);
    });
    if (this.fighters[0] && this.fighters[1]) {
      const angle = Math.sin(t * 0.18) * 0.035;
      this.setCameraGoal(
        new THREE.Vector3(2.0 + angle * 8, 2.22 + Math.sin(t * 0.35) * 0.035, 6.55),
        new THREE.Vector3(2.58, 1.06, 0),
        33,
        false,
      );
    }
  }

  updateSelect(dt) {
    const snap = this.input.players[0];
    if (snap.pressed.left || snap.pressed.right) {
      this.selectFighter(this.selectedId === 'chun' ? '2b' : 'chun');
    }
    const t = this.time;
    this.fighters.forEach((f) => {
      f.state = 'idle';
      f.combo = 0;
      f.updateVisual(dt);
    });
    const selected = this.fighters[this.getSelectedIndex()];
    if (selected) {
      selected.ring.material.opacity = 0.35 + Math.sin(t * 3.5) * 0.16;
    }
    this.setCameraGoal(
      new THREE.Vector3(Math.sin(t * 0.16) * 0.06, 2.12 + Math.sin(t * 0.3) * 0.02, 6.5),
      new THREE.Vector3(0, 1.02, 0),
      34,
      false,
    );
  }

  updateIntro(dt) {
    this.introTimer += dt;
    const [p1, p2] = this.sideFighters;
    const neutral = InputManager.neutral();
    p1.update(dt, neutral);
    p2.update(dt, neutral);
    if (this.introTimer > 1.08 && !this.introFightShown) {
      this.introFightShown = true;
      this.showAnnounce('ROUND 01 // ENGAGE', 'FIGHT', `${p1.def.name} // VS // ${p2.def.name}`, 0.72, '');
      this.flashScreen();
      this.audio.ui('confirm');
      this.audio.hit(0.6, false);
    }
    if (this.introTimer > 1.82) {
      this.state = 'fight';
      this.introFightShown = false;
    }
    const mid = (p1.x + p2.x) * 0.5;
    this.setCameraGoal(
      new THREE.Vector3(mid, 2.04, 6.35 - Math.min(0.85, this.introTimer * 0.26)),
      new THREE.Vector3(mid, 1.07, 0),
      34.5 - this.introTimer * 0.5,
      false,
    );
  }

  updateFight(dt) {
    if (!this.sideFighters.length) return;
    if (this.hitstop > 0) {
      this.hitstop -= dt;
      this.updateCamera(dt);
      return;
    }
    if (this.superFreeze > 0) {
      this.superFreeze -= dt;
      return;
    }
    let simDt = dt;
    if (this.slowmoTimer > 0) {
      this.slowmoTimer -= dt;
      simDt *= this.slowmo;
    } else {
      this.slowmo = 1;
    }
    this.timer = Math.max(0, this.timer - simDt);
    if (this.timer <= 0) {
      this.finishByTime();
      return;
    }

    const p1 = this.sideFighters[0];
    const p2 = this.sideFighters[1];
    const p1Input = this.input.snapshot(0);
    let p2Input;
    if (this.mode === 'local') {
      p2Input = this.input.snapshot(1);
    } else {
      p2Input = this.ai.update(simDt, p2, p1, this);
    }
    p1.update(simDt, p1Input);
    p2.update(simDt, p2Input);

    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      if (!this.projectiles[i].update(simDt)) {
        this.projectiles[i].destroy();
        this.projectiles.splice(i, 1);
      }
    }

    const healthRatio = Math.min(p1.health / p1.maxHealth, p2.health / p2.maxHealth);
    this.audio.setIntensity(0.62 + (1 - healthRatio) * 0.32);

    const mid = (p1.x + p2.x) * 0.5;
    const dist = Math.abs(p1.x - p2.x);
    if (this.superFocus && this.superFocusTimer > 0) {
      this.superFocusTimer -= dt;
      this.setCameraGoal(
        new THREE.Vector3(this.superFocus.x, 1.84, 4.72),
        new THREE.Vector3(this.superFocus.x, 1.2, 0),
        30,
        false,
      );
    } else {
      // Close-range framing stays tight; the camera eases back only as the
      // fighters separate so the neutral game still reads at a glance.
      const d = Math.min(dist, 9.5);
      const baseZ = 4.3 + d * 0.28 + Math.max(0, d - 6) * 0.42;
      this.setCameraGoal(
        new THREE.Vector3(mid, 1.96 + Math.abs(p1.y - p2.y) * 0.035, baseZ - this.zoomPunch),
        new THREE.Vector3(mid, 1.05 + Math.min(p1.y, p2.y) * 0.1, 0),
        clamp(34.4 - d * 0.12, 32.5, 34.4),
        false,
      );
    }
  }

  updateRoundOver(dt) {
    if (this.hitstop > 0) {
      this.hitstop -= dt;
      return;
    }
    const [p1, p2] = this.sideFighters;
    const neutral = InputManager.neutral();
    p1.update(dt, neutral);
    p2.update(dt, neutral);
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      if (!this.projectiles[i].update(dt)) {
        this.projectiles[i].destroy();
        this.projectiles.splice(i, 1);
      }
    }
    const loser = p1.isKO ? p1 : p2.isKO ? p2 : null;
    if (loser) {
      this.setCameraGoal(
        new THREE.Vector3(loser.x, 1.56, 4.95),
        new THREE.Vector3(loser.x, 0.86, 0),
        33,
        false,
      );
    }
    this.stateTimer += 0;
    this.roundOverTimer += dt;
    if (this.roundOverTimer > (this.roundWasKO ? 3.1 : 2.55)) {
      if (this.roundResult === 'draw') {
        this.startNextRound(true);
        return;
      }
      const winner = this.roundWinner;
      if (winner.rounds >= ROUNDS_TO_WIN) {
        this.showResult(winner);
      } else {
        this.startNextRound();
      }
    }
  }

  updateMatchOver(dt) {
    const winner = this.resultState?.winner;
    if (winner) {
      this.setCameraGoal(
        new THREE.Vector3(winner.x, 1.52, 4.35),
        new THREE.Vector3(winner.x, 1.12, 0),
        31.5,
        false,
      );
      winner.state = 'idle';
      winner.updateVisual(dt);
      const loser = this.sideFighters.find((f) => f !== winner);
      if (loser) loser.update(dt, InputManager.neutral());
    }
  }

  finishByTime() {
    const [p1, p2] = this.sideFighters;
    const r1 = p1.health / p1.maxHealth;
    const r2 = p2.health / p2.maxHealth;
    this.roundOverTimer = 0;
    this.roundWasKO = false;
    this.state = 'roundOver';
    if (Math.abs(r1 - r2) < 0.002) {
      this.roundResult = 'draw';
      this.roundWinner = null;
      this.showAnnounce('TIME OVER', 'DRAW', 'ROUND REPLAY', 2.2, '');
      this.audio.ui('deny');
    } else {
      this.roundResult = 'win';
      const winner = r1 > r2 ? p1 : p2;
      this.roundWinner = winner;
      winner.rounds += 1;
      this.showAnnounce('TIME OVER', 'K.O.', `${winner.def.name} TAKES THE ROUND`, 2.2, 'is-ko');
      this.audio.ko();
      this.addShake(0.12, 0.3);
    }
    this.audio.setIntensity(0.34);
  }

  ko(victim, attacker) {
    if (this.state !== 'fight' && this.state !== 'roundOver') return;
    if (victim.isKO) return;
    victim.isKO = true;
    victim.health = 0;
    victim.state = 'ko';
    victim.vy = 5.4;
    victim.vx = Math.sign(victim.x - attacker.x || attacker.facing) * 3.2;
    victim.grounded = false;
    victim.koTimer = 0;
    victim.attack = null;
    this.roundWasKO = true;
    this.roundOverTimer = 0;
    this.roundResult = 'win';
    this.roundWinner = attacker;
    attacker.rounds += 1;
    this.state = 'roundOver';
    this.hitstop = Math.max(this.hitstop, 0.18);
    this.slowmo = 0.3;
    this.slowmoTimer = 0.85;
    this.addShake(0.35, 0.5);
    this.flashScreen();
    this.showAnnounce('ROUND COMPLETE', 'K.O.', `${attacker.def.name} // ${victim.def.name} DOWN`, 2.8, 'is-ko');
    this.audio.ko();
    this.audio.setIntensity(0.3);
    this.updateHud(0, true);
  }

  spawnProjectile(owner, move) {
    const projectile = new Projectile(this, owner, move);
    this.projectiles.push(projectile);
  }

  showResult(winner) {
    this.state = 'matchOver';
    this.resultState = { winner };
    const [p1, p2] = this.sideFighters;
    const p1Won = winner === p1;
    const local = this.mode === 'local';
    this.ui.resultEyebrow.textContent = 'MATCH COMPLETE // BEST OF THREE';
    this.ui.resultTitle.textContent = local ? (p1Won ? 'PLAYER 1 WINS' : 'PLAYER 2 WINS') : p1Won ? 'VICTORY' : 'DEFEAT';
    this.ui.resultName.textContent = winner.def.name;
    this.ui.resultCopy.textContent =
      winner.def.id === 'chun'
        ? 'The storm holds the grid. Footsies, pressure, and one last kick.'
        : 'Execution protocol complete. The grid belongs to Yorha.';
    this.ui.resultScore.textContent = `${p1.rounds} — ${p2.rounds}`;
    this.ui.result.classList.remove('is-hidden');
    this.ui.touch.classList.remove('is-visible');
    this.ui.announce.classList.remove('is-live');
    this.announceTimer = 0;
    this.audio.ui('confirm');
    this.audio.setIntensity(0.18);
    this.addShake(0.16, 0.4);
  }

  startNextRoundReset() {
    this.resetRoundPositions(false);
  }

  registerHit(attacker, victim, opts) {
    attacker.combo += 1;
    attacker.comboTimer = 1.25;
    const side = this.sideFighters.indexOf(attacker);
    if (side >= 0) {
      this.ui.combo[side].classList.add('is-live');
      this.ui.combo[side].innerHTML = `<b>${attacker.combo}</b> HITS`;
    }
    if (attacker.combo >= 4 && attacker.combo % 4 === 0) {
      this.addShake(0.2, 0.18);
    }
    if (opts?.projectile) this.addShake(0.1, 0.12);
    this.zoomPunch = Math.max(this.zoomPunch, opts?.heavy ? 0.34 : 0.16);
  }

  addShake(amount, duration) {
    this.shake = Math.max(this.shake, amount);
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  flashGuard(fighter) {
    if (!this.fx || !fighter) return;
    this.fx.ring(
      new THREE.Vector3(fighter.x, Math.max(0.03, fighter.y + 0.1), 0.18),
      new THREE.Color(fighter.def.color).getHex(),
      0.72,
    );
    this.showFloatingText(fighter, 'GUARD', 0x74cfe0);
  }

  flashScreen() {
    const el = this.ui.flash;
    el.classList.remove('is-live');
    void el.offsetWidth;
    el.classList.add('is-live');
    setTimeout(() => el.classList.remove('is-live'), 480);
  }

  beginSuper(fighter, move) {
    this.superFocus = fighter;
    this.superFocusTimer = 1.25;
    this.superFreeze = 0.38;
    this.addShake(0.22, 0.3);
    this.flashScreen();
    this.showAnnounce('SUPER ART', move.name, fighter.def.name, 1.12, 'is-super');
    this.audio.superFlash();
    const side = this.sideFighters.indexOf(fighter);
    if (side >= 0) this.toastTimer = 1.1;
  }

  showMoveCallout(fighter, name) {
    const side = this.sideFighters.indexOf(fighter);
    if (side < 0) return;
    this.ui.callouts[side].querySelector('span').textContent = name;
    this.calloutTimers[side] = 1.15;
    this.ui.callouts[side].classList.add('is-live');
  }

  showAnnounce(kicker, main, sub, duration = 1.2, extraClass = '') {
    this.ui.announceKicker.textContent = kicker;
    this.ui.announceMain.textContent = main;
    this.ui.announceSub.textContent = sub;
    this.ui.announce.className = `announce is-live ${extraClass}`.trim();
    this.announceTimer = duration;
  }

  showToast(message) {
    this.ui.toast.textContent = message;
    this.ui.toast.classList.add('is-live');
    this.toastTimer = 1.8;
  }

  showFloatingText(fighter, text, color = 0xffffff) {
    if (!this.camera) return;
    const pos = new THREE.Vector3(fighter.x + rand(-0.14, 0.14), fighter.y + 1.55, 0.2);
    pos.project(this.camera);
    const el = document.createElement('div');
    el.className = 'float-text';
    el.textContent = text;
    el.style.color = `#${new THREE.Color(color).getHexString()}`;
    const rect = this.canvas.getBoundingClientRect();
    el.style.left = `${clamp((pos.x * 0.5 + 0.5) * rect.width, 50, rect.width - 50)}px`;
    el.style.top = `${clamp((-pos.y * 0.5 + 0.5) * rect.height, 80, rect.height - 90)}px`;
    el.style.fontSize = `${clamp(26 + Math.random() * 8, 26, 38)}px`;
    document.getElementById('app').appendChild(el);
    setTimeout(() => el.remove(), 760);
  }

  updateFloatingTexts() {}

  setCameraGoal(position, look, fov, immediate = false) {
    this.cameraGoal.position.copy(position);
    this.cameraGoal.look.copy(look);
    this.cameraGoal.fov = fov;
    if (immediate) {
      this.camPos.copy(position);
      this.camLook.copy(look);
      this.camFov = fov;
    }
  }

  updateCamera(dt) {
    const goal = this.cameraGoal;
    this.zoomPunch = damp(this.zoomPunch, 0, 7, dt);
    const lambda = 4.2;
    this.camPos.x = damp(this.camPos.x, goal.position.x, lambda, dt);
    this.camPos.y = damp(this.camPos.y, goal.position.y, lambda, dt);
    this.camPos.z = damp(this.camPos.z, goal.position.z, lambda, dt);
    this.camLook.x = damp(this.camLook.x, goal.look.x, lambda + 1, dt);
    this.camLook.y = damp(this.camLook.y, goal.look.y, lambda + 1, dt);
    this.camLook.z = damp(this.camLook.z, goal.look.z, lambda + 1, dt);
    this.camFov = damp(this.camFov, goal.fov, 3.5, dt);
    const aspect = Math.max(0.4, this.camera.aspect);
    const referenceAspect = 1.6;
    const halfHorizontal = Math.atan(Math.tan(THREE.MathUtils.degToRad(this.camFov) * 0.5) * referenceAspect);
    const portraitFov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(halfHorizontal) / aspect));
    const framedFov = aspect < referenceAspect ? Math.max(this.camFov, Math.min(96, portraitFov)) : this.camFov;
    let sx = 0;
    let sy = 0;
    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      const mag = this.shake * clamp(this.shakeTime / 0.18, 0, 1);
      sx = rand(-mag, mag);
      sy = rand(-mag, mag);
      this.shake *= Math.exp(-8 * dt);
    } else {
      this.shake = 0;
    }
    this.camera.position.set(this.camPos.x + sx, this.camPos.y + sy, this.camPos.z);
    this.camera.fov = framedFov;
    this.camera.updateProjectionMatrix();
    this.camera.lookAt(this.camLook.x + sx * 0.4, this.camLook.y + sy * 0.4, this.camLook.z);
  }

  updateHud(dt, force = false) {
    if (!this.sideFighters.length) return;
    const active = ['fight', 'intro', 'roundOver', 'matchOver'].includes(this.state);
    if (!active) {
      this.ui.hud.classList.add('is-hidden');
      return;
    }
    this.ui.hud.classList.remove('is-hidden');
    const [p1, p2] = this.sideFighters;
    [p1, p2].forEach((f, side) => {
      const ratio = clamp(f.health / f.maxHealth, 0, 1);
      this.ui.health[side].style.transform = `scaleX(${ratio})`;
      if (force || this.hudGhost[side] < ratio) {
        this.hudGhost[side] = ratio;
      } else {
        this.hudGhost[side] = Math.max(ratio, this.hudGhost[side] - dt * 0.42);
      }
      this.ui.ghost[side].style.transform = `scaleX(${this.hudGhost[side]})`;
      this.lastHudHealth[side] = ratio;
      this.ui.meter[side].style.width = `${clamp(f.meter, 0, 100)}%`;
      this.ui.meterNum[side].textContent = String(Math.floor(f.meter)).padStart(2, '0');
      this.ui.meter[side].classList.toggle('is-full', f.meter >= 99.5);
      const comboLive = f.combo >= 2 && f.comboTimer > 0 && this.state === 'fight';
      this.ui.combo[side].classList.toggle('is-live', comboLive);
      if (comboLive) this.ui.combo[side].innerHTML = `<b>${f.combo}</b> HITS`;
      const pips = this.ui.rounds[side].querySelectorAll('i');
      pips.forEach((pip, i) => pip.classList.toggle('is-won', i < f.rounds));
    });
    this.ui.timer.textContent = formatTime(this.timer);
    this.ui.timer.classList.toggle('is-low', this.timer <= 10 && this.state === 'fight');
    this.ui.roundLabel.textContent = `ROUND ${this.round}`;
    this.ui.phase.textContent =
      this.state === 'intro' ? 'ENGAGE // STANDBY' : this.state === 'roundOver' ? 'ROUND COMPLETE' : 'TEST ARENA // 07';
  }

  viewSize() {
    const width = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const height = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    return { width, height };
  }

  onResize() {
    const { width, height } = this.viewSize();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }
}

const game = new Game();
if (import.meta.env.DEV) window.__rift = game;
game.init();
