import * as THREE from 'three';
import '@fontsource/bebas-neue/400.css';
import '@fontsource/barlow-condensed/400.css';
import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';

import { CHARACTERS, CHARACTER_BY_ID } from './game/characters.js';
import { ARENAS, ARENA_BY_ID } from './game/arenas.js';
import { Arena } from './game/arena/Arena.js';
import { Fighter } from './game/Fighter.js';
import { DetailedFighterModel as FighterModel, preloadFighterModels } from './game/model/DetailedFighterModel.js';
import { Effects } from './game/Effects.js';
import { Projectile } from './game/Projectile.js';
import { InputManager } from './game/InputManager.js';
import { AIController } from './game/AI.js';
import { AudioEngine } from './game/Audio.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const hex = (value) => `#${value.toString(16).padStart(6, '0')}`;
const rgba = (value, alpha) => {
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
const pad = (n) => String(n).padStart(2, '0');
const shuffle = (items) => {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};
const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return '∞';
  const s = Math.max(0, Math.round(seconds));
  return `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
};

const NEUTRAL_INPUT = Object.freeze({
  axisX: 0, jump: false, light: false, heavy: false, special: false, guard: false
});

const MODE_LABELS = {
  arcade: 'ARCADE',
  versus: 'LOCAL VERSUS',
  training: 'TRAINING'
};

const clampStage = (x) => clamp(x, -6.68, 6.68);

class Muktiverso {
  constructor() {
    this.canvas = $('#game-canvas');

    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
    } catch (error) {
      this.showFatal(error);
      return;
    }

    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x05070d);
    this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 120);
    this.camera.position.set(1.4, 2.1, 6.4);
    this.camLook = new THREE.Vector3(0.8, 1.15, 0);
    this.camera.lookAt(this.camLook);
    this.cameraMode = 'showcase';
    this._desiredPos = new THREE.Vector3();
    this._desiredLook = new THREE.Vector3();
    this._shakeOffset = new THREE.Vector3();
    this._lookFinal = new THREE.Vector3();

    this.audio = new AudioEngine();
    this.input = new InputManager();
    this.effects = new Effects(this.scene);

    this.settings = {
      sound: localStorage.getItem('muktiverso.sound') !== 'off',
      haptics: localStorage.getItem('muktiverso.haptics') !== 'off',
      quality: localStorage.getItem('muktiverso.quality') || 'auto',
      touch: localStorage.getItem('muktiverso.touch.v2') || 'auto'
    };
    this.audio.enabled = this.settings.sound;

    this.mode = 'arcade';
    this.phase = 'loading';
    this.picks = ['chunli', 'cj'];
    this.activePicker = 0;
    this.selectedArena = ARENAS[0].id;
    this.arcade = { order: [], index: 0, playerId: null };

    this.arena = null;
    this.arenaId = null;
    this.showcaseModels = [];
    this.showcaseKey = null;
    this.showcaseCenter = { x: 0, z: 0 };

    this.fighters = [];
    this.projectiles = [];
    this.aiControllers = [null, null];
    this.trainAI = true;

    this.round = 1;
    this.roundWins = [0, 0];
    this.roundPhase = 'idle';
    this.roundTime = 60;
    this.matchTime = 0;
    this.phaseTimer = 0;
    this.hitStop = 0;
    this.paused = false;
    this.ghostHealth = [1, 1];
    this.shakeMag = 0;
    this.announceTimer = null;
    this.flashTimer = null;
    this.resultHandlers = null;
    this.customizeReturn = null;

    this.lastTime = performance.now() / 1000;
    this.elapsed = 0;
    this.frameCount = 0;

    this.dom = {
      hud: $('#hud'),
      announcement: $('#announcement'),
      annKicker: $('#ann-kicker'),
      annMain: $('#ann-main'),
      annSub: $('#ann-sub'),
      timer: $('#timer'),
      roundCaption: $('#round-caption'),
      flash: $('#screen-fx'),
      results: $('#results-screen'),
      pause: $('#pause-screen'),
      settings: $('#settings-screen'),
      howto: $('#howto-screen'),
      trainingChip: $('#training-chip'),
      dummyLabel: $('#dummy-mode-label'),
      pauseTip: $('.pause-tip')
    };

    this.bindUI();
    this.buildFighterGrid();
    this.buildArenaGrid();
    this.syncSettingsUI();
    this.applyQuality();
    this.onResize();

    this.mountArena('neon');
    this.setupShowcase([this.picks[0]], 'title');

    document.body.classList.add('menu-state');
    document.body.classList.remove('in-fight');

    window.addEventListener('resize', () => this.onResize());
    window.addEventListener('orientationchange', () => setTimeout(() => this.onResize(), 120));
    window.addEventListener('visibilitychange', () => {
      if (document.hidden && this.phase === 'fight' && !this.paused) this.pause();
    });
    window.addEventListener('blur', () => {
      if (this.phase === 'fight' && !this.paused) this.pause();
    });
    window.addEventListener('muktiverso:customize-done', () => this.onCustomizeDone());
    window.addEventListener('error', (event) => {
      console.error('[MUKTIVERSO]', event.error || event.message);
    });

    window.__MUKTIVERSO__ = this;
    this.lastTime = performance.now() / 1000;
    this.frame = this.frame.bind(this);
    requestAnimationFrame(this.frame);

    // Keep the loading screen up just long enough for the art direction to
    // land, but let the detailed fighter downloads gate the title screen.
    const minimumLoadTime = new Promise((resolve) => setTimeout(resolve, 850));
    const modelDeadline = new Promise((resolve) => setTimeout(resolve, 20000));
    Promise.all([
      Promise.race([preloadFighterModels(), modelDeadline]),
      minimumLoadTime
    ]).then(() => this.finishLoading());
  }

  showFatal(error) {
    console.error(error);
    const copy = $('.loader-copy');
    const loader = $('#loading-screen');
    if (copy) copy.textContent = 'WEBGL COULD NOT START · TRY A DIFFERENT BROWSER';
    if (loader) loader.classList.add('is-active');
  }

  finishLoading() {
    if (!this.renderer || this.phase !== 'loading') return;
    this.phase = 'title';
    this.activateScreen('title-screen');
    window.__MUKTI_READY__ = true;
  }

  /* ------------------------------------------------------------------ *
   *  Input / DOM wiring
   * ------------------------------------------------------------------ */

  bindUI() {
    $$('.menu-btn[data-mode]').forEach((button) => {
      button.addEventListener('click', () => this.startMode(button.dataset.mode));
    });

    $$('[data-open]').forEach((button) => {
      button.addEventListener('click', () => {
        this.audio.ensure();
        this.audio.play('ui');
        this.openOverlay(button.dataset.open === 'howto' ? 'howto-screen' : 'settings-screen');
      });
    });

    $('#select-screen [data-back]')?.addEventListener('click', () => this.backFromSelect());
    $('#arena-screen [data-back]')?.addEventListener('click', () => this.backFromArena());

    document.addEventListener('pointerover', (event) => {
      if (event.target.closest?.('button')) this.audio.play('hover');
    });
    document.addEventListener('pointerdown', () => this.audio.ensure(), { passive: true });

    $('#title-sound')?.addEventListener('click', () => this.setSound(!this.settings.sound));
    $('#set-sound')?.addEventListener('click', () => this.setSound(!this.settings.sound));
    $('#set-haptics')?.addEventListener('click', () => this.setHaptics(!this.settings.haptics));

    $$('#set-quality button').forEach((button) => {
      button.addEventListener('click', () => {
        this.settings.quality = button.dataset.q;
        localStorage.setItem('muktiverso.quality', this.settings.quality);
        this.audio.play('ui');
        this.applyQuality();
        this.syncSettingsUI();
      });
    });

    $$('#set-touch button').forEach((button) => {
      button.addEventListener('click', () => {
        this.settings.touch = button.dataset.t;
        this.input.setTouchPreference(this.settings.touch);
        this.audio.play('ui');
        this.syncSettingsUI();
      });
    });

    $$('[data-close-settings]').forEach((button) => {
      button.addEventListener('click', () => {
        this.audio.play('back');
        this.closeOverlay('settings-screen');
      });
    });
    $$('[data-close-howto]').forEach((button) => {
      button.addEventListener('click', () => {
        this.audio.play('back');
        this.closeOverlay('howto-screen');
      });
    });

    $('#settings-customize')?.addEventListener('click', () => {
      this.audio.play('ui');
      this.closeOverlay('settings-screen');
      this.customizeReturn = 'settings';
      this.input.startCustomize();
    });

    $('#reset-controls')?.addEventListener('click', () => {
      this.input.resetLayouts();
      this.audio.play('select');
    });

    $('#select-continue')?.addEventListener('click', () => this.confirmSelection());
    $('#arena-random')?.addEventListener('click', () => {
      const next = ARENAS[Math.floor(Math.random() * ARENAS.length)];
      this.selectArena(next.id);
    });
    $('#arena-fight')?.addEventListener('click', () => {
      this.audio.play('select');
      this.startMatch();
    });

    $('#pause-trigger')?.addEventListener('click', () => this.pause());
    $('#resume-btn')?.addEventListener('click', () => this.resume());
    $('#rematch-btn')?.addEventListener('click', () => {
      this.closeOverlay('pause-screen');
      this.paused = false;
      this.startMatch();
    });
    $('#controls-btn')?.addEventListener('click', () => {
      this.audio.play('ui');
      this.closeOverlay('pause-screen');
      this.customizeReturn = 'pause';
      this.input.startCustomize();
    });
    $('#quit-btn')?.addEventListener('click', () => {
      this.audio.play('back');
      this.goTitle();
    });

    $('#result-primary')?.addEventListener('click', () => this.resultHandlers?.primary?.());
    $('#result-secondary')?.addEventListener('click', () => this.resultHandlers?.secondary?.());
    $('#result-menu')?.addEventListener('click', () => this.resultHandlers?.menu?.());

    this.dom.trainingChip?.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (this.mode !== 'training' || this.phase !== 'fight') return;
      this.trainAI = !this.trainAI;
      this.audio.play('ui');
      if (this.dom.dummyLabel) this.dom.dummyLabel.textContent = this.trainAI ? 'AI ACTIVE' : 'AI OFF';
      if (this.trainAI) this.vibrate(10);
    });
    if (this.dom.trainingChip) {
      this.dom.trainingChip.style.pointerEvents = 'auto';
      this.dom.trainingChip.style.cursor = 'pointer';
    }

    document.addEventListener('keydown', (event) => {
      if (event.code === 'Escape' || event.code === 'KeyP') {
        if (this.phase === 'fight') {
          event.preventDefault();
          if (this.paused) this.resume();
          else this.pause();
        } else if (event.code === 'Escape') {
          this.closeOverlay('settings-screen');
          this.closeOverlay('howto-screen');
          this.closeOverlay('pause-screen');
        }
      }
      if (event.code === 'Enter' && this.phase === 'select') {
        if (!$('#select-continue')?.disabled) this.confirmSelection();
      }
    });
  }

  /* ------------------------------------------------------------------ *
   *  Settings
   * ------------------------------------------------------------------ */

  setSound(on) {
    this.settings.sound = !!on;
    this.audio.setEnabled(this.settings.sound);
    this.syncSettingsUI();
    if (this.settings.sound) this.audio.play('select');
  }

  setHaptics(on) {
    this.settings.haptics = !!on;
    localStorage.setItem('muktiverso.haptics', this.settings.haptics ? 'on' : 'off');
    this.syncSettingsUI();
    if (this.settings.haptics) this.vibrate(14);
    this.audio.play('ui');
  }

  syncSettingsUI() {
    $('#set-sound')?.classList.toggle('on', this.settings.sound);
    $('#set-haptics')?.classList.toggle('on', this.settings.haptics);
    $('#title-sound')?.classList.toggle('off', !this.settings.sound);
    const label = $('#sound-label');
    if (label) label.textContent = this.settings.sound ? 'SOUND ON' : 'SOUND OFF';
    $$('#set-quality button').forEach((button) => {
      button.classList.toggle('active', button.dataset.q === this.settings.quality);
    });
    $$('#set-touch button').forEach((button) => {
      button.classList.toggle('active', button.dataset.t === this.settings.touch);
    });
  }

  applyQuality() {
    const preference = this.settings.quality;
    const coarse = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
    const effective = preference === 'auto'
      ? (coarse || window.innerWidth < 980 ? 'medium' : 'high')
      : preference;
    this.effectiveQuality = effective;

    const ratioCap = effective === 'low' ? 1 : effective === 'medium' ? 1.5 : 2;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, ratioCap));
    this.renderer.shadowMap.enabled = effective !== 'low';
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.onResize();
  }

  onResize() {
    if (!this.renderer) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
  }

  vibrate(ms) {
    if (!this.settings.haptics) return;
    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch { /* ignore */ }
    }
  }
  /* ------------------------------------------------------------------ *
   *  Character & arena selection UI
   * ------------------------------------------------------------------ */

  buildFighterGrid() {
    const grid = $('#fighter-grid');
    if (!grid) return;
    grid.innerHTML = '';
    CHARACTERS.forEach((character, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'fighter-card';
      card.dataset.id = character.id;
      card.setAttribute('role', 'listitem');
      card.style.setProperty('--card-accent', hex(character.palette.primary));
      card.style.setProperty('--card-glow', rgba(character.palette.aura, 0.4));
      const bars = [0, 1, 2, 3, 4]
        .map((i) => `<i class="${i < Math.round(character.stats.power / 2) ? 'hi' : ''}"></i>`)
        .join('');
      card.innerHTML = `
        <div class="card-top">
          <span class="card-index">${pad(index + 1)}</span>
          <span class="card-emblem">${character.emblem}</span>
        </div>
        <div class="card-name">${character.name}</div>
        <div class="card-title">${character.title}</div>
        <span class="card-style">${character.style}</span>
        <div class="card-stats">${bars}</div>
      `;
      card.addEventListener('click', () => this.selectFighter(character.id));
      grid.appendChild(card);
    });
    grid.classList.toggle('duo', CHARACTERS.length === 2);
  }

  buildArenaGrid() {
    const grid = $('#arena-grid');
    if (!grid) return;
    grid.innerHTML = '';
    ARENAS.forEach((arena, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'arena-card';
      card.dataset.id = arena.id;
      card.style.setProperty('--sky', arena.colors.sky);
      card.style.setProperty('--sun', arena.colors.sun);
      card.style.setProperty('--arena-accent', arena.colors.accent);
      card.innerHTML = `
        <span class="arena-sky"></span>
        <span class="arena-scenery">
          <span class="sun"></span>
          <span class="horizon"></span>
          <span class="silhouette a"></span>
          <span class="silhouette b"></span>
          <span class="silhouette c"></span>
          <span class="silhouette d"></span>
        </span>
        <span class="arena-index">${pad(index + 1)}</span>
        <span class="arena-info">
          <span class="arena-tag">${arena.tagline}</span>
          <h3>${arena.name}</h3>
          <span class="arena-loc">${arena.location}</span>
        </span>
      `;
      card.addEventListener('click', () => this.selectArena(arena.id));
      grid.appendChild(card);
    });
    grid.classList.toggle('single', ARENAS.length === 1);
    $('#arena-random')?.classList.toggle('hidden', ARENAS.length < 2);
  }

  updateFighterDetail(character) {
    const index = CHARACTERS.findIndex((c) => c.id === character.id);
    $('#detail-watermark').textContent = pad(index + 1);
    $('#detail-role').textContent = character.role;
    $('#detail-number').textContent = `${pad(index + 1)} / ${pad(CHARACTERS.length)}`;
    $('#detail-name').textContent = character.name;
    $('#detail-title').textContent = character.title;
    $('#detail-bio').textContent = character.bio;
    $('#detail-style').textContent = character.style;
    $('#detail-special').textContent = character.moves.special.spell || character.moves.special.label;
    $('#detail-ability').textContent = character.ability;

    const labels = { power: 'POWER', speed: 'SPEED', defense: 'DEF', health: 'HEALTH', jump: 'JUMP' };
    $('#detail-stats').innerHTML = Object.entries(labels).map(([key, label]) => {
      const value = character.stats[key] || 0;
      const pips = Array.from({ length: 10 }, (_, i) => `<i class="${i < value ? 'on' : ''}"></i>`).join('');
      return `<div class="stat-item"><span>${label}</span><div class="stat-track">${pips}</div></div>`;
    }).join('');
  }

  renderPicks() {
    const p1Name = CHARACTER_BY_ID[this.picks[0]]?.name || '—';
    const p2Name = CHARACTER_BY_ID[this.picks[1]]?.name || '—';
    const versus = this.mode === 'versus';
    $('#pick-p1-name').textContent = p1Name;
    $('#pick-p2-name').textContent = this.activePicker === 1
      ? p2Name
      : (versus && this.activePicker === 1 ? 'SELECTING…' : '—');
    $('#pick-p1').classList.toggle('active', this.activePicker === 0);
    $('#pick-p2').classList.toggle('active', this.activePicker === 1);

    const hint = $('#select-hint');
    if (hint) {
      hint.textContent = this.activePicker === 0
        ? (versus ? 'Player 1 — choose your fighter' : 'Pick your fighter')
        : 'Player 2 — choose your fighter';
    }
    const badge = $('#select-mode-badge');
    if (badge) badge.textContent = MODE_LABELS[this.mode] || 'ARCADE';
    const continueBtn = $('#select-continue');
    if (continueBtn) continueBtn.innerHTML = versus && this.activePicker === 0 ? 'LOCK P1 →' : 'CONFIRM →';
  }

  highlightSelectedCard(id) {
    $$('#fighter-grid .fighter-card').forEach((card) => {
      card.classList.toggle('selected', card.dataset.id === id);
    });
  }

  startMode(mode) {
    this.audio.ensure();
    this.audio.play('select');
    this.mode = mode;
    if (mode === 'arcade') this.arcade = { order: [], index: 0, playerId: null };
    this.openSelect(mode);
  }

  openSelect(mode = this.mode, options = {}) {
    this.mode = mode;
    this.phase = 'select';
    this.paused = false;
    this.activePicker = 0;
    if (!options.preserve && mode === 'arcade') {
      this.arcade = { order: [], index: 0, playerId: null };
    }
    if (!options.preserve) {
      this.picks[1] = CHARACTERS.find((c) => c.id !== this.picks[0])?.id || 'cj';
    }

    this.activateScreen('select-screen');
    this.closeAllOverlays();
    this.dom.hud.classList.remove('is-active');
    this.dom.trainingChip.classList.remove('show');
    document.body.classList.add('menu-state');
    document.body.classList.remove('in-fight');
    this.input.setLayoutMode('solo', false);

    this.highlightSelectedCard(this.picks[this.activePicker]);
    this.updateFighterDetail(CHARACTER_BY_ID[this.picks[this.activePicker]]);
    this.renderPicks();
    $('#select-continue').disabled = false;

    this.setupShowcase([this.picks[this.activePicker]], 'select');
  }

  selectFighter(id) {
    const character = CHARACTER_BY_ID[id];
    if (!character) return;
    this.picks[this.activePicker] = id;
    this.highlightSelectedCard(id);
    this.updateFighterDetail(character);
    this.renderPicks();
    const button = $('#select-continue');
    if (button) button.disabled = false;
    this.audio.play('select');
    this.setupShowcase([id], 'select');
  }

  confirmSelection() {
    if (this.mode === 'versus' && this.activePicker === 0) {
      this.activePicker = 1;
      this.highlightSelectedCard(this.picks[1]);
      this.updateFighterDetail(CHARACTER_BY_ID[this.picks[1]]);
      this.renderPicks();
      this.audio.play('select');
      this.setupShowcase([this.picks[1]], 'select');
      return;
    }
    this.finalizeSelection();
  }

  finalizeSelection() {
    if (this.mode === 'arcade') {
      if (!this.arcade.order.length || this.arcade.playerId !== this.picks[0]) {
        this.arcade.playerId = this.picks[0];
        this.arcade.order = shuffle(
          CHARACTERS.filter((c) => c.id !== this.picks[0]).map((c) => c.id)
        );
        this.arcade.index = 0;
      }
      this.picks[1] = this.arcade.order[this.arcade.index];
    } else if (this.mode === 'training') {
      const rivals = CHARACTERS.filter((c) => c.id !== this.picks[0]);
      this.picks[1] = rivals[Math.floor(Math.random() * rivals.length)].id;
    } else if (this.picks[1] === this.picks[0]) {
      // Mirror matches are allowed in local versus.
      this.picks[1] = this.picks[0];
    }

    this.audio.play('select');
    this.openArenaSelect();
  }

  backFromSelect() {
    if (this.mode === 'versus' && this.activePicker === 1) {
      this.activePicker = 0;
      this.highlightSelectedCard(this.picks[0]);
      this.updateFighterDetail(CHARACTER_BY_ID[this.picks[0]]);
      this.renderPicks();
      this.setupShowcase([this.picks[0]], 'select');
      this.audio.play('back');
      return;
    }
    this.audio.play('back');
    this.goTitle();
  }

  openArenaSelect() {
    this.phase = 'arena';
    this.paused = false;
    this.activateScreen('arena-screen');
    this.closeAllOverlays();
    this.dom.hud.classList.remove('is-active');
    this.dom.trainingChip.classList.remove('show');
    document.body.classList.add('menu-state');
    document.body.classList.remove('in-fight');
    this.input.setLayoutMode('solo', false);

    $('#arena-mode-badge').textContent = MODE_LABELS[this.mode] || 'ARCADE';
    this.updateArenaDetail();
    this.showArenaPreview();
  }

  backFromArena() {
    this.audio.play('back');
    this.openSelect(this.mode, { preserve: true });
  }

  selectArena(id) {
    if (!ARENA_BY_ID[id]) return;
    this.selectedArena = id;
    this.audio.play('select');
    this.updateArenaDetail();
    this.showArenaPreview();
  }

  updateArenaDetail() {
    const arena = ARENA_BY_ID[this.selectedArena] || ARENAS[0];
    $('#arena-tag').textContent = arena.tagline;
    $('#arena-name').textContent = arena.name;
    $('#arena-desc').textContent = arena.desc;
    $('#arena-time').textContent = arena.time;
    $('#arena-crowd').textContent = arena.crowd;
    $('#arena-hazard').textContent = arena.hazard;

    $$('#arena-grid .arena-card').forEach((card) => {
      card.classList.toggle('selected', card.dataset.id === arena.id);
    });

    const p1 = CHARACTER_BY_ID[this.picks[0]];
    const p2 = CHARACTER_BY_ID[this.picks[1]];
    $('#versus-preview').innerHTML = `
      <span class="vs-name">${p1?.name || '—'}</span>
      <span class="vs-mark">VS</span>
      <span class="vs-name">${p2?.name || '—'}</span>
    `;
  }

  /* ------------------------------------------------------------------ *
   *  Screen / overlay plumbing
   * ------------------------------------------------------------------ */

  activateScreen(id) {
    $$('.screen').forEach((screen) => {
      screen.classList.toggle('is-active', screen.id === id && !screen.classList.contains('overlay-screen'));
    });
  }

  openOverlay(id) {
    const overlay = document.getElementById(id);
    if (!overlay) return;
    overlay.classList.add('is-active');
  }

  closeOverlay(id) {
    document.getElementById(id)?.classList.remove('is-active');
  }

  closeAllOverlays() {
    $$('.overlay-screen').forEach((screen) => screen.classList.remove('is-active'));
  }

  goTitle() {
    this.phase = 'title';
    this.paused = false;
    this.clearFight();
    this.clearShowcase();
    this.closeAllOverlays();
    this.dom.hud.classList.remove('is-active');
    this.dom.trainingChip.classList.remove('show');
    this.dom.timer.classList.remove('warning');
    document.body.classList.add('menu-state');
    document.body.classList.remove('in-fight');
    this.input.setLayoutMode('solo', false);
    this.roundPhase = 'idle';
    this.roundWins = [0, 0];
    this.cameraMode = 'showcase';
    this.activateScreen('title-screen');
    this.mountArena('neon');
    this.setupShowcase([this.picks[0] || 'chunli'], 'title');
  }
  /* ------------------------------------------------------------------ *
   *  3D stage, showcase and previews
   * ------------------------------------------------------------------ */

  mountArena(id) {
    const data = ARENA_BY_ID[id] || ARENAS[0];
    if (this.arenaId === data.id && this.arena) return;
    this.disposeArena();
    this.arena = new Arena(this.scene, data, this.effectiveQuality === 'low' ? 'low' : 'high');
    this.arenaId = data.id;
    this.scene.background = new THREE.Color(data.theme.sky);
  }

  disposeArena() {
    if (!this.arena) return;
    this.arena.dispose();
    this.arena = null;
    this.arenaId = null;
  }

  clearShowcase() {
    for (const entry of this.showcaseModels) {
      entry.model.dispose();
    }
    this.showcaseModels = [];
    this.showcaseKey = null;
  }

  setupShowcase(ids, context = 'select') {
    const characters = ids.map((id) => CHARACTER_BY_ID[id]).filter(Boolean);
    if (!characters.length) return;
    const key = `${context}:${characters.map((c) => c.id).join(',')}`;
    if (this.showcaseKey === key) return;

    this.clearShowcase();
    this.mountArena('neon');
    this.showcaseCenter = {
      x: context === 'title' ? 2.0 : 0.45,
      z: -0.35
    };

    const spacing = 2.15;
    characters.forEach((character, index) => {
      const model = new FighterModel(character);
      const offset = characters.length > 1
        ? (index === 0 ? -spacing : spacing)
        : 0;
      model.root.position.set(this.showcaseCenter.x + offset, 0, this.showcaseCenter.z);
      if (characters.length > 1) model.face(index === 0 ? 1 : -1);
      else model.root.rotation.y = context === 'title' ? -0.24 : -0.16;
      this.scene.add(model.root);
      this.showcaseModels.push({ model, phase: Math.random() * Math.PI * 2 });
    });

    this.showcaseKey = key;
    this.cameraMode = 'showcase';
  }

  showArenaPreview() {
    const p1 = CHARACTER_BY_ID[this.picks[0]];
    const p2 = CHARACTER_BY_ID[this.picks[1]];
    const key = `arena:${this.selectedArena}:${p1?.id}:${p2?.id}`;
    if (this.showcaseKey === key) return;

    this.clearShowcase();
    this.mountArena(this.selectedArena);

    const left = new FighterModel(p1 || CHARACTERS[0]);
    left.root.position.set(-2.15, 0, -0.2);
    left.face(1);
    this.scene.add(left.root);

    const right = new FighterModel(p2 || CHARACTERS[1]);
    right.root.position.set(2.15, 0, -0.2);
    right.face(-1);
    this.scene.add(right.root);

    this.showcaseModels.push(
      { model: left, phase: 0 },
      { model: right, phase: Math.PI }
    );
    this.showcaseKey = key;
    this.cameraMode = 'stage';
  }

  updateShowcase(dt) {
    for (const entry of this.showcaseModels) {
      entry.model.update(dt, {
        state: 'idle',
        stateTime: this.elapsed + entry.phase,
        move: null,
        speed: 0,
        vy: 0,
        grounded: true
      });
    }
  }

  /* ------------------------------------------------------------------ *
   *  Match lifecycle
   * ------------------------------------------------------------------ */

  startMatch() {
    if (!this.renderer) return;
    this.audio.ensure();
    this.audio.play('select');

    this.clearFight();
    this.clearShowcase();
    this.closeAllOverlays();
    this.mountArena(this.selectedArena);

    const p1 = CHARACTER_BY_ID[this.picks[0]] || CHARACTERS[0];
    const p2 = CHARACTER_BY_ID[this.picks[1]] || CHARACTERS[1];
    const training = this.mode === 'training';
    const local = this.mode === 'versus';

    this.fighters = [
      new Fighter(this.scene, p1, { side: 'left', index: 0, training }),
      new Fighter(this.scene, p2, { side: 'right', index: 1, isAI: !local, training })
    ];
    this.fighters[0].resetMatch(-3.15, 1);
    this.fighters[1].resetMatch(3.15, -1);

    this.roundWins = [0, 0];
    this.ghostHealth = [1, 1];
    this.hitStop = 0;
    this.shakeMag = 0;
    this.matchTime = 0;
    this.trainAI = true;
    this.projectiles = [];
    this.aiControllers = [null, null];
    if (!local) {
      const level = training ? 0.2 : clamp(0.42 + this.arcade.index * 0.12, 0.42, 0.95);
      this.aiControllers[1] = new AIController(this.fighters[1], this.fighters[0], { level, training });
    }

    this.phase = 'fight';
    this.paused = false;
    this.cameraMode = 'fight';
    this.activateScreen(null);
    this.dom.hud.classList.add('is-active');
    document.body.classList.remove('menu-state');
    document.body.classList.add('in-fight');
    this.input.setLayoutMode(local ? 'local' : 'solo', local);
    this.input.reset();

    this.prepareHud();
    this.startRound(1);
  }

  prepareHud() {
    const training = this.mode === 'training';
    const setSide = (index, prefix) => {
      const fighter = this.fighters[index];
      const character = fighter.data;
      $(`#${prefix}-name`).textContent = character.name;
      $(`#${prefix}-style`).textContent = character.style;
      const portrait = $(`#${prefix}-portrait`);
      if (portrait) {
        portrait.style.setProperty('--portrait-a', hex(character.palette.primary));
        portrait.style.setProperty('--portrait-b', hex(character.palette.primaryDark));
        const label = portrait.querySelector('span');
        if (label) label.textContent = character.short;
      }
    };
    setSide(0, 'p1');
    setSide(1, 'p2');

    this.dom.trainingChip.classList.toggle('show', training);
    if (this.dom.dummyLabel) this.dom.dummyLabel.textContent = 'AI ACTIVE';
    this.updatePips();
  }

  startRound(n) {
    if (!this.fighters.length) return;
    const training = this.mode === 'training';
    this.round = n;
    this.phase = 'fight';
    this.roundPhase = 'intro';
    this.phaseTimer = 0;
    this.hitStop = 0;
    this.roundTime = training ? Infinity : 60;
    this.paused = false;
    this.cameraMode = 'fight';

    this.clearProjectiles();
    this.effects.clear();
    this.ghostHealth = [1, 1];

    this.fighters.forEach((fighter, index) => {
      fighter.resetForRound(index === 0 ? -3.15 : 3.15, index === 0 ? 1 : -1, training ? 100 : 25);
      fighter.roundsWon = this.roundWins[index];
    });

    this.dom.hud.classList.add('is-active');
    document.body.classList.remove('menu-state');
    document.body.classList.add('in-fight');
    this.input.setLayoutMode(this.mode === 'versus' ? 'local' : 'solo', this.mode === 'versus');
    this.input.reset();
    this.dom.timer.classList.remove('warning');
    this.dom.roundCaption.textContent = training ? 'TRAINING' : `ROUND ${n}`;
    this.updatePips();
    this.updateHud(true);

    this.showAnnouncement(
      training ? 'TRAINING' : `ROUND ${n}`,
      training ? 'BEGIN' : 'GET READY',
      training ? 'TAP THE BOTTOM BADGE TO TOGGLE THE DUMMY' : '',
      1.0
    );
    this.audio.play('round');
  }

  clearProjectiles() {
    for (const projectile of this.projectiles) projectile.destroy(false);
    this.projectiles = [];
  }

  clearFight() {
    this.clearProjectiles();
    for (const fighter of this.fighters) fighter.dispose();
    this.fighters = [];
    this.aiControllers = [null, null];
    this.effects.clear();
    this.roundPhase = 'idle';
    this.hitStop = 0;
    this.shakeMag = 0;
    this.dom.timer?.classList.remove('warning');
  }

  updatePips() {
    ['p1', 'p2'].forEach((prefix, index) => {
      const pips = $(`#${prefix}-rounds`);
      if (!pips) return;
      [...pips.children].forEach((pip, pipIndex) => {
        pip.classList.toggle('won', pipIndex < this.roundWins[index]);
      });
    });
  }

  showAnnouncement(kicker, main, sub, duration = 1) {
    if (!this.dom.announcement) return;
    this.dom.annKicker.textContent = kicker || '';
    this.dom.annMain.textContent = main || '';
    this.dom.annSub.textContent = sub || '';
    this.dom.announcement.classList.add('show');
    if (this.announceTimer) clearTimeout(this.announceTimer);
    this.announceTimer = setTimeout(() => {
      this.dom.announcement.classList.remove('show');
    }, Math.max(180, duration * 1000));
  }
  /* ------------------------------------------------------------------ *
   *  Combat simulation
   * ------------------------------------------------------------------ */

  updateFight(dt) {
    if (this.roundPhase === 'intro') {
      this.phaseTimer += dt;
      this.updateFighters(dt, false);
      if (this.phaseTimer >= 1.0) {
        this.roundPhase = 'fight';
        this.phaseTimer = 0;
        this.fighters.forEach((fighter) => fighter.beginRound());
        this.showAnnouncement(
          this.mode === 'training' ? 'TRAINING' : `ROUND ${this.round}`,
          'FIGHT',
          '',
          0.65
        );
        this.audio.play('fight');
      }
      this.updateHud();
      return;
    }

    if (this.roundPhase === 'fight') {
      this.matchTime += dt;
      if (this.mode !== 'training') {
        this.roundTime = Math.max(0, this.roundTime - dt);
      }

      if (this.hitStop > 0) {
        this.hitStop -= dt;
      } else {
        this.updateFighters(dt, true);
        this.updateProjectiles(dt);
      }
      this.checkRoundEnd();
      this.updateHud();
      return;
    }

    if (this.roundPhase === 'end') {
      this.phaseTimer += dt;
      this.updateFighters(dt, false);
      this.updateHud();
      if (this.phaseTimer >= 2.05) this.resolveRoundEnd();
    }
  }

  updateFighters(dt, active) {
    if (this.fighters.length < 2) return;
    let input0 = NEUTRAL_INPUT;
    let input1 = NEUTRAL_INPUT;

    if (active) {
      input0 = this.input.getInput(0);
      if (this.mode === 'versus') {
        input1 = this.input.getInput(1);
      } else if (this.mode !== 'training' || this.trainAI) {
        input1 = this.aiControllers[1]?.update(dt, this) || NEUTRAL_INPUT;
      }
    }

    this.fighters[0].update(dt, this.fighters[1], input0, this, active);
    this.fighters[1].update(dt, this.fighters[0], input1, this, active);
    if (this.mode === 'training') {
      for (const fighter of this.fighters) fighter.updateTraining(dt);
    }
    this.resolveOverlap();
  }

  resolveOverlap() {
    const [a, b] = this.fighters;
    if (!a || !b) return;
    if (Math.abs(a.position.y - b.position.y) > 1.45) return;
    const min = 0.84;
    const dx = b.position.x - a.position.x;
    if (Math.abs(dx) >= min) return;
    const dir = dx === 0 ? (a.facing >= 0 ? 1 : -1) : Math.sign(dx);
    const push = (min - Math.abs(dx)) / 2;
    a.position.x = clampStage(a.position.x - dir * push);
    b.position.x = clampStage(b.position.x + dir * push);
    a.model.root.position.x = a.position.x;
    b.model.root.position.x = b.position.x;
  }

  checkRoundEnd() {
    if (this.mode === 'training') return;
    if (this.fighters.length < 2) return;
    if (this.fighters.some((fighter) => fighter.health <= 0)) {
      this.finishRound('KO');
    } else if (this.roundTime <= 0) {
      this.finishRound('TIME');
    }
  }

  finishRound(reason) {
    if (this.roundPhase !== 'fight') return;
    const [f0, f1] = this.fighters;
    if (!f0 || !f1) return;

    let winnerIndex = null;
    if (f0.health <= 0 && f1.health <= 0) {
      winnerIndex = null;
    } else if (f0.health <= 0) {
      winnerIndex = 1;
    } else if (f1.health <= 0) {
      winnerIndex = 0;
    } else {
      const r0 = f0.health / f0.maxHealth;
      const r1 = f1.health / f1.maxHealth;
      winnerIndex = Math.abs(r0 - r1) < 0.0001 ? null : r0 > r1 ? 0 : 1;
    }

    this.roundPhase = 'end';
    this.phaseTimer = 0;
    this.hitStop = 0;
    this.roundTime = reason === 'TIME' ? 0 : this.roundTime;
    this.clearProjectiles();

    if (winnerIndex === null) {
      f0.state = 'idle';
      f1.state = 'idle';
    } else {
      const winner = this.fighters[winnerIndex];
      const loser = this.fighters[1 - winnerIndex];
      winner.winPose();
      loser.knockOut(this);
      if (reason === 'KO') loser.health = 0;
      this.roundWins[winnerIndex] += 1;
      this.fighters.forEach((fighter, index) => {
        fighter.roundsWon = this.roundWins[index];
      });
    }

    this.updatePips();
    this.shakeCamera(reason === 'KO' ? 0.8 : 0.35, 0.5);
    this.flashScreen(reason === 'KO' ? '#ffffff' : '#ffcf6a', reason === 'KO' ? 0.46 : 0.2, 120);
    this.audio.play(reason === 'KO' ? 'ko' : 'round');
    this.vibrate(reason === 'KO' ? [40, 40, 80] : 20);

    const winner = winnerIndex === null ? null : this.fighters[winnerIndex];
    this.showAnnouncement(
      reason === 'KO' ? 'K.O.' : 'TIME OVER',
      winner ? `${winner.data.name} WINS` : 'DRAW',
      winnerIndex === null ? 'NO POINT SCORED' : '',
      1.6
    );
  }

  resolveRoundEnd() {
    if (this.roundWins[0] >= 2 || this.roundWins[1] >= 2) {
      this.endMatch(this.roundWins[0] >= 2 ? 0 : 1);
    } else {
      this.startRound(this.round + 1);
    }
  }

  endMatch(winnerIndex) {
    this.roundPhase = 'matchOver';
    this.phase = 'results';
    this.paused = false;
    this.dom.hud.classList.remove('is-active');
    document.body.classList.add('menu-state');
    this.input.setLayoutMode('solo', false);
    this.cameraMode = 'results';
    this.audio.play(winnerIndex === 0 ? 'victory' : 'defeat');
    this.showResults(winnerIndex);
  }

  /* ------------------------------------------------------------------ *
   *  Hit detection, projectiles & feedback
   * ------------------------------------------------------------------ */

  checkAttackHit(attacker, target, move) {
    if (!move || !target || attacker.hasHit) return;
    if (target.state === 'ko' || target.iframes > 0) return;
    if (move.type === 'projectile') return;

    const dir = attacker.facing;
    const hitX = attacker.position.x + dir * move.hitbox.x;
    const hitY = move.hitbox.y;
    const dx = Math.abs(target.position.x - hitX);
    const reach = move.hitbox.r + 0.34;
    const verticalOk = hitY > target.position.y - 0.3 && hitY < target.position.y + 2.15;
    if (dx > reach || !verticalOk) return;

    attacker.hasHit = true;
    const blocked = target.canBlock(attacker);
    const result = target.applyHit(attacker, move, this, blocked);
    const impact = new THREE.Vector3(
      target.position.x - dir * 0.2,
      clamp(hitY + target.position.y * 0.35, 0.35, 2.15),
      0.28
    );
    this.applyImpact(attacker, target, move, result, impact, blocked);
  }

  applyImpact(attacker, target, move, result, position, blocked) {
    const heavy = move.anim === 'heavy' || move.anim === 'special';
    if (blocked) {
      this.audio.play('guard');
      this.effects.sparks(position, 0xbfe8ff, 8, 0.6, attacker.facing);
      this.effects.shockwave(position, 0x9fe8ff, 1.25, 0.26);
      this.shakeCamera(0.1, 0.12);
      this.vibrate(7);
      return;
    }

    attacker.combo += 1;
    attacker.comboTimer = 1.45;
    attacker.comboDamage += result.damage;
    attacker.maxCombo = Math.max(attacker.maxCombo, attacker.combo);
    attacker.hitsLanded += 1;
    attacker.totalDamage += result.damage;

    const color = move.spark ?? attacker.data.palette.aura;
    this.effects.slash(position, color, heavy ? 1.8 : 1.05, attacker.facing > 0 ? -0.5 : 0.5, attacker.facing < 0, heavy ? 0.3 : 0.18);
    this.effects.sparks(position, color, heavy ? 36 : 18, heavy ? 1.65 : 1, attacker.facing);
    this.effects.shockwave(position, color, heavy ? 3.4 : 1.9, heavy ? 0.45 : 0.3);
    this.effects.damageNumber(position, result.damage, hex(attacker.data.palette.primary), heavy);
    this.audio.play(move.anim === 'special' ? 'hitSpecial' : heavy ? 'hitHeavy' : 'hitLight');
    this.shakeCamera((move.shake || 0.12) * 1.15, 0.28);
    this.hitStop = Math.max(this.hitStop, move.hitStop || 0.045);
    this.flashScreen('#ffffff', heavy ? 0.28 : 0.11, 80);
    this.vibrate(heavy ? 26 : 12);

    if (result.ko) {
      target.health = 0;
      target.knockOut(this);
      this.flashScreen('#ffffff', 0.55, 150);
      this.shakeCamera(0.9, 0.55);
      this.audio.play('ko');
    }
  }

  spawnProjectile(fighter, move) {
    const start = new THREE.Vector3(
      fighter.position.x + fighter.facing * 0.9,
      fighter.position.y + 1.32,
      0.12
    );
    const projectile = new Projectile(this.scene, fighter, move, start, fighter.facing, this.effects);
    this.projectiles.push(projectile);
    this.effects.chargedOrb(start, fighter.data.palette.aura, fighter.data.projectile?.radius || 0.4);
    this.audio.play('projectile');
  }

  updateProjectiles(dt) {
    if (!this.projectiles.length || this.fighters.length < 2) return;

    for (const projectile of this.projectiles) {
      projectile.update(dt);
      if (projectile.dead) continue;
      const target = projectile.owner === this.fighters[0] ? this.fighters[1] : this.fighters[0];
      if (!target || !target.alive || target.iframes > 0) continue;
      const dx = Math.abs(target.position.x - projectile.position.x);
      const vertical = projectile.position.y > target.position.y - 0.2
        && projectile.position.y < target.position.y + 2.15;
      if (dx > projectile.radius + 0.42 || !vertical) continue;

      const move = { ...projectile.move, damage: projectile.damage, anim: 'special', type: 'melee' };
      const blocked = target.canBlock(projectile.owner);
      const result = target.applyHit(projectile.owner, move, this, blocked);
      this.applyImpact(projectile.owner, target, move, result, projectile.position.clone(), blocked);
      projectile.destroy(true);
    }

    for (let i = 0; i < this.projectiles.length; i++) {
      const a = this.projectiles[i];
      if (a.dead) continue;
      for (let j = i + 1; j < this.projectiles.length; j++) {
        const b = this.projectiles[j];
        if (b.dead || a.owner === b.owner) continue;
        if (a.position.distanceTo(b.position) < a.radius + b.radius + 0.25) {
          const clash = a.position.clone().add(b.position).multiplyScalar(0.5);
          this.effects.sparks(clash, 0xffffff, 30, 1.5, 0);
          this.effects.shockwave(clash, 0xcfefff, 3.2, 0.4);
          this.shakeCamera(0.28, 0.25);
          this.flashScreen('#ffffff', 0.22, 70);
          this.audio.play('clash');
          a.destroy(false);
          b.destroy(false);
          break;
        }
      }
    }

    this.projectiles = this.projectiles.filter((projectile) => !projectile.dead);
  }

  /* ------------------------------------------------------------------ *
   *  Fighter callbacks
   * ------------------------------------------------------------------ */

  onAttackStart(fighter, type) {
    this.audio.play(type === 'light' ? 'whooshLight' : type === 'heavy' ? 'whooshHeavy' : 'whooshSpecial');
    if (type === 'special') {
      const position = new THREE.Vector3(
        fighter.position.x + fighter.facing * 0.55,
        fighter.position.y + 1.36,
        0.18
      );
      this.effects.chargedOrb(position, fighter.data.palette.aura, 0.44);
    }
  }

  onJump(fighter) {
    this.audio.play('jump');
    this.effects.dust(
      new THREE.Vector3(fighter.position.x, 0.06, 0),
      fighter.data.palette.primaryDark,
      7,
      0.7
    );
  }

  onLand(fighter) {
    this.audio.play('land');
    this.effects.dust(
      new THREE.Vector3(fighter.position.x, 0.06, 0),
      fighter.data.palette.primaryDark,
      10,
      1
    );
    this.vibrate(8);
  }

  onMeterFail() {
    this.audio.play('deny');
  }

  onBlink(fighter, oldX, newX) {
    this.audio.play('whooshSpecial');
    this.effects.trailPuff(new THREE.Vector3(oldX, 1.0, 0.15), fighter.data.palette.aura, 1.2, 0.4);
    this.effects.sparks(new THREE.Vector3(oldX, 1.1, 0.15), fighter.data.palette.aura, 18, 1.1, 0);
    this.effects.trailPuff(new THREE.Vector3(newX, 1.0, 0.15), fighter.data.palette.aura, 1.3, 0.4);
    this.effects.sparks(new THREE.Vector3(newX, 1.1, 0.15), fighter.data.palette.aura, 22, 1.2, 0);
  }

  onGroundSlam(fighter, move) {
    const position = new THREE.Vector3(fighter.position.x, 0.18, 0);
    this.effects.shockwave(position, fighter.data.palette.aura, 5.2, 0.55, true);
    this.effects.shockwave(position, 0xffffff, 3.2, 0.4);
    this.effects.dust(position, fighter.data.palette.primaryDark, 26, 1.8);
    this.effects.sparks(position, fighter.data.palette.primary, 24, 1.4, 0);
    this.shakeCamera(move.shake || 0.7, 0.5);
    this.vibrate(40);
    this.audio.play('hitSpecial');
  }

  onGuardBreak(fighter, attacker) {
    this.audio.play('guardBreak');
    this.flashScreen('#ffffff', 0.32, 110);
    this.shakeCamera(0.42, 0.3);
    this.vibrate(30);
    this.effects.sparks(
      new THREE.Vector3(fighter.position.x, 1.35, 0.2),
      attacker.data.palette.primary,
      26,
      1.3,
      attacker.facing
    );
  }

  flashScreen(color, strength, ms) {
    if (!this.dom.flash) return;
    this.dom.flash.style.background = color;
    this.dom.flash.style.opacity = String(strength);
    if (this.flashTimer) clearTimeout(this.flashTimer);
    this.flashTimer = setTimeout(() => {
      if (this.dom.flash) this.dom.flash.style.opacity = '0';
    }, ms);
  }

  shakeCamera(magnitude, duration) {
    this.shakeMag = Math.max(this.shakeMag, magnitude);
  }
  /* ------------------------------------------------------------------ *
   *  HUD
   * ------------------------------------------------------------------ */

  updateHud() {
    if (!this.fighters.length) return;
    for (let index = 0; index < 2; index++) {
      const fighter = this.fighters[index];
      const prefix = index === 0 ? 'p1' : 'p2';
      const ratio = clamp(fighter.health / fighter.maxHealth, 0, 1);

      const fill = document.getElementById(`${prefix}-health`);
      if (fill) {
        fill.style.width = `${(ratio * 100).toFixed(2)}%`;
        fill.classList.toggle('low', ratio < 0.3);
      }

      let ghost = this.ghostHealth[index];
      if (ghost < ratio) ghost = ratio;
      else ghost = Math.max(ratio, ghost - 0.0045);
      this.ghostHealth[index] = ghost;
      const ghostEl = document.getElementById(`${prefix}-health-ghost`);
      if (ghostEl) ghostEl.style.width = `${(ghost * 100).toFixed(2)}%`;

      const meter = document.getElementById(`${prefix}-meter`);
      if (meter) {
        meter.style.width = `${clamp(fighter.meter, 0, 100).toFixed(1)}%`;
        meter.classList.toggle('ready', fighter.meter >= fighter.specialCost);
      }
      const meterLabel = document.getElementById(`${prefix}-meter-label`);
      if (meterLabel) {
        meterLabel.textContent = fighter.meter >= fighter.specialCost ? 'READY' : 'SPECIAL';
        meterLabel.classList.toggle('ready', fighter.meter >= fighter.specialCost);
      }

      const combo = document.getElementById(`combo-${prefix}`);
      if (combo) {
        const visible = fighter.combo >= 2 && fighter.comboTimer > 0;
        combo.classList.toggle('show', visible);
        if (visible) {
          const num = combo.querySelector('.combo-num');
          const word = combo.querySelector('.combo-word');
          if (num) num.textContent = String(fighter.combo);
          if (word) word.textContent = fighter.combo === 1 ? 'HIT' : 'HITS';
        }
      }
    }

    if (this.mode === 'training') {
      this.dom.timer.textContent = '∞';
      this.dom.timer.classList.remove('warning');
      this.dom.roundCaption.textContent = 'TRAINING';
    } else {
      this.dom.timer.textContent = String(Math.max(0, Math.ceil(this.roundTime)));
      const warning = this.roundPhase === 'fight' && this.roundTime <= 10;
      this.dom.timer.classList.toggle('warning', warning);
      this.dom.roundCaption.textContent = `ROUND ${this.round}`;
    }
    this.dom.trainingChip.classList.toggle('show', this.mode === 'training');
  }

  /* ------------------------------------------------------------------ *
   *  Results, pause and customization
   * ------------------------------------------------------------------ */

  showResults(winnerIndex) {
    const [p1, p2] = this.fighters;
    const winner = this.fighters[winnerIndex];
    const playerWon = winnerIndex === 0;
    const finalArcadeFight = this.mode === 'arcade'
      && playerWon
      && this.arcade.index >= this.arcade.order.length - 1;

    let kicker = 'MATCH COMPLETE';
    let title = playerWon ? 'VICTORY' : 'DEFEAT';
    let sub = `${winner?.data.name || 'CHAMPION'} WINS THE MATCH`;

    if (this.mode === 'arcade') {
      kicker = finalArcadeFight
        ? 'ARCADE CLEARED'
        : `ARCADE · FIGHT ${this.arcade.index + 1} OF ${this.arcade.order.length}`;
      title = finalArcadeFight ? 'CHAMPION' : playerWon ? 'VICTORY' : 'DEFEAT';
      sub = finalArcadeFight
        ? `${p1.data.name} CONQUERED THE GAUNTLET`
        : playerWon
          ? `${p1.data.name} WINS THE MATCH`
          : `${p2.data.name} WINS THE MATCH`;
    } else if (this.mode === 'versus') {
      kicker = 'LOCAL VERSUS';
      title = playerWon ? 'PLAYER 1 WINS' : 'PLAYER 2 WINS';
      sub = `${winner?.data.name || ''} TAKES THE MATCH`;
    }

    $('#result-kicker').textContent = kicker;
    $('#result-title').textContent = title;
    $('#result-sub').textContent = sub;
    $('#result-rounds').textContent = `${this.roundWins[0]} — ${this.roundWins[1]}`;
    $('#result-combo').textContent = `${Math.max(p1?.maxCombo || 0, p2?.maxCombo || 0)} HITS`;
    $('#result-time').textContent = formatTime(this.matchTime);

    const primary = $('#result-primary');
    const secondary = $('#result-secondary');
    const menu = $('#result-menu');
    const setButton = (button, label, handler) => {
      if (!button) return;
      button.textContent = label;
      button.style.display = label ? '' : 'none';
      button.onclick = handler;
    };

    if (this.mode === 'training') {
      setButton(primary, 'TRAIN AGAIN', () => this.startMatch());
      setButton(secondary, 'CHARACTER SELECT', () => this.characterSelect('training'));
      setButton(menu, 'TITLE SCREEN', () => this.goTitle());
    } else if (this.mode === 'versus') {
      setButton(primary, 'REMATCH', () => this.startMatch());
      setButton(secondary, 'CHARACTER SELECT', () => this.characterSelect('versus'));
      setButton(menu, 'TITLE SCREEN', () => this.goTitle());
    } else if (playerWon && !finalArcadeFight) {
      setButton(primary, 'NEXT FIGHTER →', () => this.nextArcadeFight());
      setButton(secondary, 'REMATCH', () => this.startMatch());
      setButton(menu, 'TITLE SCREEN', () => this.goTitle());
    } else if (finalArcadeFight) {
      setButton(primary, 'NEW ARCADE RUN', () => this.newArcadeRun());
      setButton(secondary, 'TITLE SCREEN', () => this.goTitle());
      setButton(menu, 'CHARACTER SELECT', () => this.characterSelect('arcade'));
    } else {
      setButton(primary, 'RETRY FIGHT', () => this.startMatch());
      setButton(secondary, 'CHARACTER SELECT', () => this.characterSelect('arcade'));
      setButton(menu, 'TITLE SCREEN', () => this.goTitle());
    }

    this.dom.results.classList.add('is-active');
  }

  nextArcadeFight() {
    this.closeOverlay('results-screen');
    this.clearFight();
    this.arcade.index = Math.min(this.arcade.index + 1, this.arcade.order.length - 1);
    this.picks[1] = this.arcade.order[this.arcade.index];
    const current = ARENAS.findIndex((arena) => arena.id === this.selectedArena);
    this.selectedArena = ARENAS[(current + 1) % ARENAS.length].id;
    this.openArenaSelect();
  }

  characterSelect(mode = this.mode) {
    this.closeOverlay('results-screen');
    this.clearFight();
    if (mode === 'arcade') this.arcade = { order: [], index: 0, playerId: null };
    this.openSelect(mode);
  }

  newArcadeRun() {
    this.closeOverlay('results-screen');
    this.clearFight();
    this.arcade = { order: [], index: 0, playerId: null };
    this.openSelect('arcade');
  }

  pause() {
    if (this.phase !== 'fight' || this.paused) return;
    this.paused = true;
    this.input.reset();
    if (this.dom.pauseTip) {
      const touch = document.body.classList.contains('touch-on');
      this.dom.pauseTip.textContent = touch
        ? this.mode === 'versus'
          ? 'TOUCH · P1 LEFT SIDE · P2 RIGHT SIDE · TAP TO STRIKE OR GUARD'
          : 'TOUCH · LEFT STICK TO MOVE · TAP LIGHT HEAVY SPECIAL · GUARD & JUMP'
        : 'KEYBOARD · P1 WASD + J K L · P2 ARROWS + NUM 1 2 3';
    }
    this.openOverlay('pause-screen');
    this.audio.play('back');
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    this.closeOverlay('pause-screen');
    this.input.reset();
    this.audio.play('ui');
  }

  onCustomizeDone() {
    const target = this.customizeReturn;
    this.customizeReturn = null;
    if (target === 'settings') {
      this.openOverlay('settings-screen');
    } else if (target === 'pause' && this.phase === 'fight' && this.paused) {
      this.openOverlay('pause-screen');
    }
  }

  /* ------------------------------------------------------------------ *
   *  Camera & render loop
   * ------------------------------------------------------------------ */

  updateCamera(dt) {
    const position = this._desiredPos;
    const look = this._desiredLook;
    const t = this.elapsed;

    if ((this.cameraMode === 'fight' || this.cameraMode === 'results') && this.fighters.length === 2) {
      const [a, b] = this.fighters;
      const mid = (a.position.x + b.position.x) / 2;
      const spread = Math.abs(a.position.x - b.position.x);
      const maxY = Math.max(a.position.y, b.position.y);
      const aspectPush = this.camera.aspect < 1.5 ? 1.6 : 0;
      position.set(
        mid * 0.52 + Math.sin(t * 0.13) * 0.12,
        3.0 + maxY * 0.12,
        10.7 + spread * 0.42 + aspectPush
      );
      look.set(mid * 0.72, 1.55 + maxY * 0.1, 0);
      if (this.cameraMode === 'results') {
        position.z += 0.9;
        position.y += 0.15;
        look.y += 0.2;
      }
    } else if (this.cameraMode === 'stage') {
      position.set(Math.sin(t * 0.1) * 0.75, 3.25, 11.25);
      look.set(0, 1.25, 0);
    } else {
      const center = this.showcaseCenter;
      const speed = this.phase === 'title' ? 0.13 : 0.17;
      position.set(
        center.x + Math.sin(t * speed) * 1.25,
        2.0 + Math.sin(t * 0.4) * 0.05,
        5.65
      );
      look.set(center.x * 0.92, 1.22, center.z);
    }

    const smooth = 1 - Math.exp(-dt * 3.6);
    this.camera.position.lerp(position, smooth);
    this.camLook.lerp(look, smooth);

    if (this.shakeMag > 0.0015) {
      this._shakeOffset.set(
        (Math.random() - 0.5) * this.shakeMag * 0.36,
        (Math.random() - 0.5) * this.shakeMag * 0.36,
        0
      );
      this.camera.position.add(this._shakeOffset);
      this._lookFinal.copy(this.camLook).addScaledVector(this._shakeOffset, 0.4);
      this.shakeMag *= Math.exp(-dt * 8.5);
    } else {
      this.shakeMag = 0;
      this._lookFinal.copy(this.camLook);
    }
    this.camera.lookAt(this._lookFinal);
  }

  frame() {
    const now = performance.now() / 1000;
    const raw = now - this.lastTime;
    this.lastTime = now;
    const dt = clamp(raw, 0.0005, 0.05);
    this.elapsed += dt;
    this.frameCount += 1;

    if (this.phase === 'fight') {
      if (!this.paused) this.updateFight(dt);
      else this.updateHud();
    } else if (this.phase === 'results') {
      if (this.fighters.length === 2) {
        this.fighters[0].update(dt, this.fighters[1], NEUTRAL_INPUT, this, false);
        this.fighters[1].update(dt, this.fighters[0], NEUTRAL_INPUT, this, false);
      }
      this.updateHud();
    } else if (this.phase === 'title' || this.phase === 'select' || this.phase === 'arena' || this.phase === 'loading') {
      this.updateShowcase(dt);
    }

    if (this.arena) this.arena.update(dt);
    this.effects.update(dt);
    this.updateCamera(dt);

    if (this.renderer) this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.frame);
  }
}

new Muktiverso();
