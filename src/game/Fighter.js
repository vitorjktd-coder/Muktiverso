import { DetailedFighterModel as FighterModel } from './model/DetailedFighterModel.js';
import { MOVEMENT } from './characters.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const damp = (current, target, lambda, dt) => current + (target - current) * (1 - Math.exp(-lambda * dt));
const dampVec = (v, target, lambda, dt) => { v.x = damp(v.x, target.x, lambda, dt); };

export class Fighter {
  constructor(scene, character, options = {}) {
    this.scene = scene;
    this.data = character;
    this.side = options.side ?? 'left';
    this.isAI = options.isAI ?? false;
    this.index = options.index ?? 0;
    this.model = new FighterModel(character);
    this.scene.add(this.model.root);

    this.maxHealth = Math.round(70 + character.stats.health * 6);
    this.walkSpeed = 3.7 + character.stats.speed * 0.13;
    this.jumpSpeed = 7.15 + character.stats.jump * 0.33;
    this.damageScale = 0.85 + character.stats.power * 0.03;
    this.defense = 1.08 - character.stats.defense * 0.028;
    this.mass = 0.9 + (character.build.bulk || 1) * 0.18;
    this.specialCost = 30;

    this.position = { x: 0, y: 0 };
    this.vx = 0;
    this.vy = 0;
    this.facing = 1;
    this.grounded = true;
    this.state = 'idle';
    this.stateTime = 0;
    this.currentMove = null;
    this.moveElapsed = 0;
    this.hasHit = false;
    this.didSpawn = false;
    this.teleported = false;
    this.attackType = null;
    this.lastAttackTime = 0;
    this.buffer = { type: null, time: 0 };

    this.health = this.maxHealth;
    this.meter = 25;
    this.roundsWon = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.comboDamage = 0;
    this.maxCombo = 0;
    this.totalDamage = 0;
    this.hitsLanded = 0;
    this.hitstun = 0;
    this.blockstun = 0;
    this.guardMeter = 100;
    this.guardRegenDelay = 0;
    this.slowTimer = 0;
    this.invuln = 0;
    this.iframes = 0;
    this.hitFlashTime = 0;
    this.jumpBuffer = 0;
    this.landDustTimer = 0;
    this.knockback = 0;
    this.training = options.training ?? false;
    this.trainingRegenDelay = 0;
    this.trainingDummy = options.trainingDummy ?? null;

    this.prevInput = { axisX: 0, jump: false, light: false, heavy: false, special: false, guard: false };
    this.guardHeld = false;

    this.setPosition(options.x ?? (this.side === 'left' ? -3.2 : 3.2), options.facing ?? (this.side === 'left' ? 1 : -1));
    this.model.root.position.set(this.position.x, 0, 0);
    this.model.face(this.facing);
  }

  get alive() {
    return this.state !== 'ko';
  }

  get isAttacking() {
    return this.state === 'attack';
  }

  get meterReady() {
    return this.meter >= this.specialCost;
  }

  get healthRatio() {
    return clamp(this.health / this.maxHealth, 0, 1);
  }

  setPosition(x, facing) {
    this.position.x = clamp(x, MOVEMENT.stageMin, MOVEMENT.stageMax);
    this.position.y = 0;
    if (facing !== undefined) {
      this.facing = facing;
      this.model.face(facing);
    }
    this.model.root.position.set(this.position.x, 0, 0);
  }

  resetForRound(x, facing, meters = 25) {
    this.position.x = x;
    this.position.y = 0;
    this.vx = 0;
    this.vy = 0;
    this.facing = facing;
    this.grounded = true;
    this.state = 'intro';
    this.stateTime = 0;
    this.currentMove = null;
    this.moveElapsed = 0;
    this.hasHit = false;
    this.didSpawn = false;
    this.teleported = false;
    this.attackType = null;
    this.health = this.maxHealth;
    this.meter = meters;
    this.combo = 0;
    this.comboTimer = 0;
    this.comboDamage = 0;
    this.hitstun = 0;
    this.blockstun = 0;
    this.guardMeter = 100;
    this.guardRegenDelay = 0;
    this.slowTimer = 0;
    this.invuln = 0;
    this.iframes = 0;
    this.knockback = 0;
    this.trainingRegenDelay = 0;
    this.model.bodyPivot.rotation.set(0, 0, 0);
    this.model.bodyPivot.position.y = 0;
    this.model.root.position.set(x, 0, 0);
    this.model.face(facing);
    this.model.setAuraReady(this.meterReady);
    this.prevInput = { axisX: 0, jump: false, light: false, heavy: false, special: false, guard: false };
    this.guardHeld = false;
  }

  resetMatch(x, facing) {
    this.roundsWon = 0;
    this.maxCombo = 0;
    this.totalDamage = 0;
    this.hitsLanded = 0;
    this.resetForRound(x, facing, 25);
  }

  beginRound() {
    if (this.state === 'intro') {
      this.state = 'idle';
      this.stateTime = 0;
    }
  }

  update(dt, opponent, input, game, active = true) {
    this.stateTime += dt;
    this.comboTimer = Math.max(0, this.comboTimer - dt);
    if (this.comboTimer <= 0 && this.combo > 0) {
      this.combo = 0;
      this.comboDamage = 0;
    }
    this.invuln = Math.max(0, this.invuln - dt);
    this.iframes = Math.max(0, this.iframes - dt);
    this.slowTimer = Math.max(0, this.slowTimer - dt);
    this.hitFlashTime = Math.max(0, this.hitFlashTime - dt);
    this.landDustTimer = Math.max(0, this.landDustTimer - dt);
    if (this.hitFlashTime <= 0 && this.model.flashActive) this.model.endFlash();

    if (this.state === 'ko') {
      this.updatePhysics(dt, opponent, game, false);
      this.updateModel(dt);
      return;
    }
    if (this.state === 'victory') {
      this.updatePhysics(dt, opponent, game, false);
      this.updateModel(dt);
      return;
    }

    const pressed = {
      jump: !!input.jump && !this.prevInput.jump,
      light: !!input.light && !this.prevInput.light,
      heavy: !!input.heavy && !this.prevInput.heavy,
      special: !!input.special && !this.prevInput.special
    };
    this.guardHeld = !!input.guard;

    // Inputs are ignored while locked or during stun, but we still update physics.
    if (active) {
      if (this.hitstun > 0) {
        this.hitstun -= dt;
        if (this.hitstun <= 0) {
          this.state = this.grounded ? 'idle' : 'jump';
          this.stateTime = 0;
          this.vx *= 0.2;
        }
      } else if (this.blockstun > 0) {
        this.blockstun -= dt;
        if (this.blockstun <= 0) {
          this.state = this.guardHeld ? 'guard' : 'idle';
          this.stateTime = 0;
        }
      } else if (this.state === 'attack') {
        this.updateAttack(dt, opponent, game, pressed);
      } else {
        this.handleMovement(dt, opponent, input, pressed, game, active);
      }
    } else {
      if (this.state !== 'intro') this.state = this.grounded ? 'idle' : 'jump';
    }

    this.guardRegenDelay = Math.max(0, this.guardRegenDelay - dt);
    if (this.guardRegenDelay <= 0 && this.guardMeter < 100) {
      this.guardMeter = Math.min(100, this.guardMeter + 13 * dt);
    }
    this.updatePhysics(dt, opponent, game, active);
    this.updateFacing(opponent, active);
    this.updateModel(dt);
    this.prevInput = {
      axisX: input.axisX, jump: input.jump, light: input.light,
      heavy: input.heavy, special: input.special, guard: input.guard
    };
    this.model.setAuraReady(this.meterReady);
  }

  handleMovement(dt, opponent, input, pressed, game, active) {
    const axis = clamp(input.axisX || 0, -1, 1);
    const deadzone = Math.abs(axis) < 0.12 ? 0 : axis;
    const slow = this.slowTimer > 0 ? 0.62 : 1;
    const guarding = this.guardHeld && this.grounded && this.guardMeter > 0;

    // Attack buffering: remember a press for a few frames so chains feel good.
    if (pressed.special) { this.buffer.type = 'special'; this.buffer.time = MOVEMENT.inputBuffer; }
    else if (pressed.heavy) { this.buffer.type = 'heavy'; this.buffer.time = MOVEMENT.inputBuffer; }
    else if (pressed.light) { this.buffer.type = 'light'; this.buffer.time = MOVEMENT.inputBuffer; }
    else this.buffer.time = Math.max(0, this.buffer.time - dt);

    if (this.buffer.time > 0 && !guarding) {
      if (this.tryAttack(this.buffer.type, game)) {
        this.buffer.time = 0;
        return;
      }
    }

    if (pressed.jump && this.grounded && !guarding) {
      this.vy = this.jumpSpeed;
      this.grounded = false;
      this.state = 'jump';
      this.stateTime = 0;
      this.vx = deadzone * this.walkSpeed * 0.55;
      game?.onJump(this);
      return;
    }

    if (this.grounded) {
      const speed = this.walkSpeed * slow * (guarding ? 0.28 : 1);
      this.vx = damp(this.vx, deadzone * speed, guarding ? 12 : 15, dt);
      if (Math.abs(this.vx) < 0.08) this.vx = 0;

      if (guarding) {
        this.state = 'guard';
        this.stateTime = 0;
      } else if (Math.abs(deadzone) > 0.01) {
        this.state = 'walk';
      } else {
        this.state = 'idle';
      }
    } else {
      const airSpeed = this.walkSpeed * 0.7;
      this.vx = damp(this.vx, deadzone * airSpeed, 4.5, dt);
      this.state = 'jump';
    }
  }

  tryAttack(type, game) {
    if (!type) return false;
    if (this.state === 'hit' || this.state === 'ko' || this.state === 'victory' || this.state === 'intro') return false;
    if (!this.grounded) return false;

    if (this.state === 'attack') {
      const move = this.currentMove;
      if (!move) return false;
      const cancelWindow = move.startup + move.active * 0.6;
      if (!this.hasHit || this.moveElapsed < cancelWindow) return false;
      // Chains: a connected light can go anywhere, heavy can finish with special/heavy.
      if (move.anim === 'special') return false;
      if (type === 'light' && move.anim === 'heavy') return false;
      if (type === 'special' && move.anim === 'heavy' && this.moveElapsed < move.startup + move.active) return false;
    }

    if (type === 'special') {
      if (!this.training && this.meter < this.specialCost) {
        game?.onMeterFail(this);
        return false;
      }
      if (!this.training) this.meter = Math.max(0, this.meter - this.specialCost);
      const move = { ...this.data.moves.special, hitbox: { ...this.data.moves.special.hitbox }, type: this.data.specialType };
      this.startAttack('special', move, game);
      return true;
    }

    const base = this.data.moves[type];
    if (!base) return false;
    const move = { ...base, hitbox: { ...base.hitbox } };
    this.startAttack(type, move, game);
    return true;
  }

  startAttack(type, move, game) {
    this.state = 'attack';
    this.stateTime = 0;
    this.attackType = type;
    this.currentMove = move;
    this.moveElapsed = 0;
    this.hasHit = false;
    this.didSpawn = false;
    this.teleported = false;
    this.lastAttackTime = game?.matchTime || 0;
    this.guardHeld = false;

    if (type === 'light') {
      this.vx = this.facing * Math.min(2.0, this.walkSpeed * 0.32);
    } else if (type === 'heavy') {
      this.vx = this.facing * Math.min(3.2, this.walkSpeed * 0.5);
    } else {
      this.vx = this.facing * (move.type === 'rush' ? this.walkSpeed * 0.4 : 0.6);
    }
    game?.onAttackStart(this, type, move);
  }

  updateAttack(dt, opponent, game, pressed) {
    const move = this.currentMove;
    if (!move) { this.state = 'idle'; return; }
    this.moveElapsed += dt;
    const total = move.startup + move.active + move.recovery;

    // Cancel window: a connected normal can be cancelled into the next hit.
    if (this.hasHit && this.moveElapsed >= move.startup + move.active * 0.45 && this.moveElapsed < total - 0.02) {
      let next = null;
      if (pressed.special) next = 'special';
      else if (pressed.heavy && move.anim !== 'heavy') next = 'heavy';
      else if (pressed.light && move.anim === 'light') next = 'light';
      if (next && this.tryAttack(next, game)) return;
    }

    const activeStart = move.startup;
    const activeEnd = move.startup + move.active;

    if (move.type === 'rush' && this.moveElapsed >= activeStart * 0.55 && this.moveElapsed <= activeEnd) {
      this.position.x = clamp(this.position.x + this.facing * move.dash * dt, MOVEMENT.stageMin, MOVEMENT.stageMax);
      if (Math.random() < 0.65) {
        game?.effects?.trailPuff(
          { x: this.position.x - this.facing * 0.4, y: this.position.y + 1.0 + Math.random() * 0.5, z: (Math.random() - 0.5) * 0.3 },
          this.data.palette.aura, 0.45, 0.28
        );
      }
    }

    if (move.type === 'blink' && !this.teleported && this.moveElapsed >= move.startup * 0.55) {
      this.teleported = true;
      const oldX = this.position.x;
      const newX = clamp(opponent.position.x + this.facing * 0.92, MOVEMENT.stageMin + 0.2, MOVEMENT.stageMax - 0.2);
      this.position.x = newX;
      this.facing = opponent.position.x >= newX ? 1 : -1;
      this.model.face(this.facing);
      this.iframes = 0.22;
      game?.onBlink(this, oldX, newX);
    }

    if (move.type === 'projectile' && !this.didSpawn && this.moveElapsed >= (move.projectileAt || move.startup + move.active * 0.3)) {
      this.didSpawn = true;
      game?.spawnProjectile(this, move);
    }

    if (move.type === 'aoe' && !this.didSpawn && this.moveElapsed >= activeStart) {
      this.didSpawn = true;
      game?.onGroundSlam(this, move);
    }

    if (!this.hasHit && this.moveElapsed >= activeStart && this.moveElapsed <= activeEnd) {
      game?.checkAttackHit(this, opponent, move);
    }

    if (!this.grounded) {
      // rare (jump cancelled by attack) — keep air physics
    }

    if (this.moveElapsed >= total) {
      this.state = this.grounded ? 'idle' : 'jump';
      this.stateTime = 0;
      this.currentMove = null;
      this.attackType = null;
    }
    this.prevInput = {
      ...this.prevInput,
      jump: pressed.jump,
      light: pressed.light,
      heavy: pressed.heavy,
      special: pressed.special
    };
  }

  updatePhysics(dt, opponent, game, active) {
    if (this.grounded && this.state !== 'jump') {
      this.position.y = 0;
      this.vy = 0;
    }
    if (!this.grounded || this.state === 'jump' || this.position.y > 0) {
      this.vy += MOVEMENT.gravity * dt;
      this.position.y += this.vy * dt;
      if (this.position.y <= 0) {
        const wasAir = this.position.y < -0.02 || !this.grounded;
        this.position.y = 0;
        this.vy = 0;
        if (!this.grounded) {
          this.grounded = true;
          if (wasAir) {
            game?.onLand(this);
            this.landDustTimer = 0.1;
          }
          if (this.state === 'jump') this.state = 'idle';
        }
      } else {
        this.grounded = false;
      }
    }

    if (this.state === 'attack') {
      this.vx = damp(this.vx, 0, 9, dt);
    } else if (this.state === 'hit' || this.state === 'blockstun') {
      this.vx = damp(this.vx, 0, 6, dt);
    } else if (this.state === 'ko') {
      this.vx = damp(this.vx, 0, 3.5, dt);
    }

    this.position.x += this.vx * dt;
    if (this.position.x < MOVEMENT.stageMin) {
      this.position.x = MOVEMENT.stageMin;
      this.vx = 0;
    } else if (this.position.x > MOVEMENT.stageMax) {
      this.position.x = MOVEMENT.stageMax;
      this.vx = 0;
    }

    this.model.root.position.set(this.position.x, this.position.y, 0);
  }

  updateFacing(opponent, active) {
    if (this.state === 'ko' || this.state === 'victory') return;
    if (this.state === 'attack' || this.state === 'hit' || this.state === 'blockstun') return;
    const dx = opponent.position.x - this.position.x;
    if (Math.abs(dx) > 0.16) {
      const dir = dx > 0 ? 1 : -1;
      if (dir !== this.facing) {
        this.facing = dir;
        this.model.face(dir);
      }
    }
  }

  updateModel(dt) {
    let anim = this.state;
    if (this.state === 'idle' || this.state === 'walk' || this.state === 'guard' || this.state === 'intro') {
      anim = this.state;
    }
    if (this.state === 'blockstun') anim = 'guard';
    if (this.state === 'hit') anim = 'hit';
    this.model.update(dt, {
      state: anim,
      stateTime: this.stateTime,
      move: this.currentMove,
      speed: Math.abs(this.vx),
      vy: this.vy,
      grounded: this.grounded,
      guard: this.state === 'guard' || this.state === 'blockstun'
    });
  }

  canBlock(attacker) {
    return this.grounded
      && this.guardMeter > 0
      && (this.state === 'guard' || this.state === 'blockstun')
      && this.facing === -attacker.facing;
  }

  /**
   * Apply a clean hit or block. Returns { blocked, damage, ko }.
   */
  applyHit(attacker, move, game, blocked = false) {
    if (this.state === 'ko') return { blocked, damage: 0, ko: true };
    const dir = attacker.facing;
    const scaling = Math.min(1, 0.82 + (attacker.combo > 0 ? 0.04 : 0.18));

    if (blocked) {
      const chip = Math.max(1, move.damage * 0.12 * attacker.damageScale * this.defense);
      this.health = Math.max(1, this.health - chip);
      this.blockstun = move.blockstun || 0.2;
      this.guardMeter = Math.max(0, this.guardMeter - (move.anim === 'heavy' ? 30 : 19));
      this.guardRegenDelay = 0.8;
      this.state = 'blockstun';
      this.stateTime = 0;
      this.vx = dir * (move.knockback || 2) * 0.2 / this.mass;
      this.knockback = 0;
      if (this.guardMeter <= 0) {
        this.state = 'hit';
        this.hitstun = 0.85;
        this.stateTime = 0;
        this.vx = dir * 3.5 / this.mass;
        game?.onGuardBreak(this, attacker);
      }
      this.meter = Math.min(100, this.meter + move.meterGain * 0.4);
      return { blocked: true, damage: chip, ko: false, guardBreak: this.guardMeter <= 0 };
    }

    const damage = Math.max(1, move.damage * attacker.damageScale * this.defense * scaling);
    this.health -= damage;
    if (this.training) {
      this.trainingRegenDelay = 1.15;
      if (this.health < 1) this.health = 1;
    }
    this.hitstun = move.hitstun || 0.3;
    this.blockstun = 0;
    this.state = 'hit';
    this.stateTime = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.comboDamage = 0;
    this.guardMeter = Math.min(100, this.guardMeter + 6);
    this.vx = dir * (move.knockback || 2) / this.mass;
    if ((move.lift || 0) > 0.2) {
      this.vy = move.lift;
      this.grounded = false;
    }
    this.knockback = Math.max(this.knockback, move.knockback || 2);
    this.meter = Math.min(100, this.meter + move.meterGain * 0.55);
    this.slowTimer = Math.max(this.slowTimer, attacker.data.projectile?.slow || 0);
    this.model.flash(0xffffff, 0.075);
    this.hitFlashTime = 0.09;
    return { blocked: false, damage, ko: this.health <= 0 };
  }

  knockOut(game) {
    this.state = 'ko';
    this.stateTime = 0;
    this.hitstun = 0;
    this.blockstun = 0;
    this.currentMove = null;
    this.vx = this.facing * -2.2;
  }

  winPose() {
    this.state = 'victory';
    this.stateTime = 0;
    this.currentMove = null;
    this.vx = 0;
  }

  /**
   * A tiny amount of health regeneration in training so players can lab
   * indefinitely, as the mode promises.
   */
  updateTraining(dt) {
    if (!this.training) return;
    this.trainingRegenDelay = Math.max(0, this.trainingRegenDelay - dt);
    if (this.trainingRegenDelay <= 0 && this.health < this.maxHealth) {
      this.health = Math.min(this.maxHealth, this.health + this.maxHealth * 0.22 * dt);
    }
    if (this.meter < 100) this.meter = Math.min(100, this.meter + 12 * dt);
  }

  dispose() {
    this.model.dispose();
  }
}
