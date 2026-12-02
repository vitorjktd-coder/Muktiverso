import * as THREE from 'three';
import { ARENA_HALF } from './characters.js';
import { clamp, damp, lerp, rand, smoothstep } from './utils.js';

const UP = new THREE.Vector3(0, 1, 0);

const DEFAULT_LOCOMOTION_STRIDE = { walk: 0.95, jog: 3.15, sprint: 2.85, crouch: 0.92 };

function armsGuard() {
  return {
    l: { upper: [0.16, -0.86, 0.28], fore: [0.42, 0.72, 0.16] },
    r: { upper: [0.11, -0.9, -0.16], fore: [0.48, 0.68, -0.12] },
  };
}

function legsStance() {
  return {
    l: { thigh: [0.2, -0.88, 0.1], calf: [-0.06, -0.98, 0.04] },
    r: { thigh: [-0.17, -0.88, -0.1], calf: [0.12, -0.96, -0.04] },
  };
}

function blendDir(a, b, t) {
  const x = lerp(a[0], b[0], t);
  const y = lerp(a[1], b[1], t);
  const z = lerp(a[2], b[2], t);
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

function clonePose(pose) {
  return {
    lean: pose.lean,
    bob: pose.bob,
    roll: pose.roll,
    twist: pose.twist,
    shiftX: pose.shiftX,
    shiftZ: pose.shiftZ,
    spineDir: pose.spineDir ? [...pose.spineDir] : null,
    neckDir: pose.neckDir ? [...pose.neckDir] : null,
    arms: {
      l: { upper: [...pose.arms.l.upper], fore: [...pose.arms.l.fore] },
      r: { upper: [...pose.arms.r.upper], fore: [...pose.arms.r.fore] },
    },
    legs: {
      l: { thigh: [...pose.legs.l.thigh], calf: [...pose.legs.l.calf] },
      r: { thigh: [...pose.legs.r.thigh], calf: [...pose.legs.r.calf] },
    },
  };
}

function applySampleToPose(pose, sample, mask, weight, bobWeight) {
  const w = clamp(weight, 0, 1);
  if (mask?.arms !== false) {
    pose.arms.l.upper = blendDir(pose.arms.l.upper, sample.al, w);
    pose.arms.l.fore = blendDir(pose.arms.l.fore, sample.fl, w);
    pose.arms.r.upper = blendDir(pose.arms.r.upper, sample.ar, w);
    pose.arms.r.fore = blendDir(pose.arms.r.fore, sample.fr, w);
  }
  if (mask?.legs !== false) {
    pose.legs.l.thigh = blendDir(pose.legs.l.thigh, sample.tl, w);
    pose.legs.l.calf = blendDir(pose.legs.l.calf, sample.cl, w);
    pose.legs.r.thigh = blendDir(pose.legs.r.thigh, sample.tr, w);
    pose.legs.r.calf = blendDir(pose.legs.r.calf, sample.cr, w);
  }
  if (mask?.spine !== false) {
    pose.spineDir = blendDir([pose.lean, 1, pose.twist || 0], sample.s, w);
    pose.neckDir = blendDir([pose.lean * 0.42, 1, (pose.twist || 0) * 0.35], sample.n, w);
  }
  pose.bob = lerp(pose.bob, sample.b, w * bobWeight);
  return pose;
}

function mixPose(a, b, t) {
  const aSpine = a.spineDir || [a.lean, 1, a.twist || 0];
  const bSpine = b.spineDir || [b.lean, 1, b.twist || 0];
  const aNeck = a.neckDir || [a.lean * 0.42, 1, (a.twist || 0) * 0.35];
  const bNeck = b.neckDir || [b.lean * 0.42, 1, (b.twist || 0) * 0.35];
  return {
    lean: lerp(a.lean, b.lean, t),
    bob: lerp(a.bob, b.bob, t),
    roll: lerp(a.roll, b.roll, t),
    twist: lerp(a.twist, b.twist, t),
    shiftX: lerp(a.shiftX || 0, b.shiftX || 0, t),
    shiftZ: lerp(a.shiftZ || 0, b.shiftZ || 0, t),
    spineDir: blendDir(aSpine, bSpine, t),
    neckDir: blendDir(aNeck, bNeck, t),
    arms: {
      l: { upper: blendDir(a.arms.l.upper, b.arms.l.upper, t), fore: blendDir(a.arms.l.fore, b.arms.l.fore, t) },
      r: { upper: blendDir(a.arms.r.upper, b.arms.r.upper, t), fore: blendDir(a.arms.r.fore, b.arms.r.fore, t) },
    },
    legs: {
      l: { thigh: blendDir(a.legs.l.thigh, b.legs.l.thigh, t), calf: blendDir(a.legs.l.calf, b.legs.l.calf, t) },
      r: { thigh: blendDir(a.legs.r.thigh, b.legs.r.thigh, t), calf: blendDir(a.legs.r.calf, b.legs.r.calf, t) },
    },
  };
}

export class Fighter {
  constructor(game, def, index, model) {
    this.game = game;
    this.def = def;
    this.index = index;
    this.model = model;
    this.maxHealth = def.maxHealth;
    this.health = this.maxHealth;
    this.meter = 30;
    this.rounds = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.state = 'idle';
    this.stateTimer = 0;
    this.hitstun = 0;
    this.blockstun = 0;
    this.invuln = 0;
    this.attack = null;
    this.queued = null;
    this.queueWindow = 0;
    this.facing = index === 0 ? 1 : -1;
    this.x = index === 0 ? -2.35 : 2.35;
    this.y = 0;
    this.z = 0;
    this.vx = 0;
    this.vy = 0;
    this.locomotionSpeed = 0;
    this.grounded = true;
    this.jumpsUsed = 0;
    this.blocking = false;
    this.crouching = false;
    this.isKO = false;
    this.koTimer = 0;
    this.koSpin = 0;
    this.visualTilt = 0;
    this.visualBob = 0;
    this.guardFlash = 0;
    this.armorFlash = 0;
    this.lastHitAt = -99;
    this.podPulse = 0;
    this.superGlow = 0;
    this.animClip = null;
    this.animWeight = 0;
    this.animLastSample = null;
    this.animLastMask = null;
    this.animLastBobWeight = 1;
    this.animPrevSample = null;
    this.animPrevMask = null;
    this.animPrevWeight = 0;
    this.animPrevBobWeight = 1;
    this.animBlend = 1;
    this.walkPhase = 0;
    this.reaction = 0;
    this.reactionClip = 'Hit_Chest';
    this.landTimer = 0;
    this.airTime = 0;
    this.guardHold = 0;
    this.ring = this.createSelectionRing();
    this.game.scene.add(this.ring);
    this.model.root.position.set(this.x, 0, this.z);
    this.game.scene.add(this.model.root);
    this.game.scene.add(this.model.sword);
    this.game.scene.add(this.model.pod);
    this.setFacing(this.facing, true);
  }

  createSelectionRing() {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(this.def.color),
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 48), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = 0.012;
    return mesh;
  }

  resetForRound(x, facing, fullReset = false) {
    this.health = this.maxHealth;
    this.meter = fullReset ? 30 : Math.max(0, this.meter * 0.25);
    this.state = 'idle';
    this.stateTimer = 0;
    this.hitstun = 0;
    this.blockstun = 0;
    this.invuln = 0;
    this.attack = null;
    this.queued = null;
    this.facing = facing;
    this.x = x;
    this.y = 0;
    this.vx = 0;
    this.vy = 0;
    this.locomotionSpeed = 0;
    this.grounded = true;
    this.isKO = false;
    this.koTimer = 0;
    this.koSpin = 0;
    this.visualTilt = 0;
    this.visualBob = 0;
    this.blocking = false;
    this.crouching = false;
    this.combo = 0;
    this.jumpsUsed = 0;
    this.animClip = null;
    this.animWeight = 0;
    this.animLastSample = null;
    this.animLastMask = null;
    this.animLastBobWeight = 1;
    this.animPrevSample = null;
    this.animPrevMask = null;
    this.animPrevWeight = 0;
    this.animPrevBobWeight = 1;
    this.animBlend = 1;
    this.walkPhase = 0;
    this.reaction = 0;
    this.reactionClip = 'Hit_Chest';
    this.landTimer = 0;
    this.airTime = 0;
    this.guardHold = 0;
    this.setFacing(facing, true);
    this.model.root.position.set(x, 0, 0);
    this.model.root.rotation.set(0, 0, 0);
    this.model.inner.rotation.set(0, 0, 0);
    this.ring.position.set(x, 0.012, this.z);
  }

  setFacing(facing, immediate = false) {
    this.facing = facing;
    this.model.setFacing(facing);
    if (immediate) this.model.pivot.updateMatrixWorld(true);
  }

  addMeter(amount) {
    this.meter = clamp(this.meter + amount * this.def.meterRate, 0, 100);
  }

  get opponent() {
    return this.game.fighters[1 - this.index];
  }

  get forward() {
    return this.facing;
  }

  get locomotion() {
    const stride = this.def.locomotionStride || DEFAULT_LOCOMOTION_STRIDE;
    // Use the intended movement speed, not the residual velocity that
    // updatePhysics has already damped for this frame.
    const speed = Math.abs(this.locomotionSpeed || this.vx);
    // The baked clips have very different stride lengths. Pick the one whose
    // ground travel matches the current speed instead of playing a slow walk
    // cycle under fast root movement.
    if (speed >= 4.1) return { clip: 'Sprint_Loop', stride: stride.sprint };
    if (speed >= 2.4) return { clip: 'Jog_Fwd_Loop', stride: stride.jog };
    return { clip: 'Walk_Loop', stride: stride.walk };
  }

  update(dt, input) {
    this.stateTimer += dt;
    this.comboTimer = Math.max(0, this.comboTimer - dt);
    if (this.comboTimer <= 0) this.combo = 0;
    this.invuln = Math.max(0, this.invuln - dt);
    this.guardFlash = Math.max(0, this.guardFlash - dt);
    this.armorFlash = Math.max(0, this.armorFlash - dt);
    this.superGlow = Math.max(0, this.superGlow - dt);
    this.reaction = Math.max(0, this.reaction - dt);
    this.landTimer = Math.max(0, this.landTimer - dt);
    if (!this.grounded) this.airTime += dt;
    else this.airTime = 0;
    if (this.state === 'walk' || (this.state === 'crouch' && this.locomotionSpeed > 0.05)) {
      const speed = Math.abs(this.locomotionSpeed || this.vx);
      const stride = this.state === 'crouch'
        ? (this.def.locomotionStride || DEFAULT_LOCOMOTION_STRIDE).crouch
        : this.locomotion.stride;
      const direction = Math.sign(this.vx * this.facing) || 1;
      // One play cycle per stride of ground travel keeps the feet planted.
      this.walkPhase = (this.walkPhase + dt * (speed / Math.max(0.1, stride)) * direction + 1) % 1;
    }
    this.addMeter(dt * 1.05);

    if (this.isKO) {
      this.updateKO(dt);
      return;
    }

    if (this.hitstun > 0) {
      this.hitstun -= dt;
      this.state = 'hit';
      this.updatePhysics(dt);
      this.updateVisual(dt);
      if (this.hitstun <= 0 && this.grounded) {
        this.state = 'idle';
        this.stateTimer = 0;
      }
      return;
    }

    if (this.blockstun > 0) {
      this.blockstun -= dt;
      this.state = 'blockstun';
      this.updatePhysics(dt);
      this.updateVisual(dt);
      if (this.blockstun <= 0) {
        this.state = 'idle';
        this.stateTimer = 0;
      }
      return;
    }

    if (this.attack) {
      this.updateAttack(dt, input);
      this.updatePhysics(dt);
      this.updateVisual(dt);
      return;
    }

    this.queued = this.queueWindow > 0 ? this.queued : null;
    this.queueWindow = Math.max(0, this.queueWindow - dt);

    const opp = this.opponent;
    if (!opp) return;
    if (this.grounded && Math.abs(opp.x - this.x) > 0.05) {
      this.setFacing(opp.x > this.x ? 1 : -1);
    }

    const back = this.facing > 0 ? input.left : input.right;
    const forward = this.facing > 0 ? input.right : input.left;

    if (this.grounded && input.up) {
      this.jump();
      this.updatePhysics(dt);
      this.updateVisual(dt);
      return;
    }
    if (!this.grounded && input.up && this.def.doubleJump && this.jumpsUsed < 2) {
      this.vy = this.def.jumpForce * 0.88;
      this.jumpsUsed = 2;
      this.game.fx.ring(new THREE.Vector3(this.x, this.y, 0.1), this.def.color, 1.1);
      this.game.audio.whoosh(0.8);
      this.state = 'jump';
    }

    if (this.tryAttacks(input)) {
      this.updatePhysics(dt);
      this.updateVisual(dt);
      return;
    }

    if (this.grounded) {
      this.blocking = !!back || !!input.block;
      this.crouching = !!input.down && !input.up;
      if (this.blocking) this.guardHold += dt;
      else this.guardHold = 0;
      if (this.blocking) {
        this.state = 'block';
        this.vx = back ? -this.facing * this.def.backSpeed * 0.34 : 0;
      } else if (this.crouching) {
        this.state = 'crouch';
        this.vx = 0;
        if (forward) this.vx = this.facing * this.def.walkSpeed * 0.24;
      } else if (forward) {
        this.state = 'walk';
        this.vx = this.facing * this.def.walkSpeed;
      } else if (back) {
        this.state = 'walk';
        this.vx = -this.facing * this.def.backSpeed;
      } else {
        this.state = 'idle';
        this.vx = 0;
      }
      this.locomotionSpeed = Math.abs(this.vx);
    } else {
      this.blocking = false;
      this.crouching = false;
      this.state = 'jump';
      if (forward) this.vx = damp(this.vx, this.facing * this.def.walkSpeed * 0.9, 4, dt);
      else if (back) this.vx = damp(this.vx, -this.facing * this.def.backSpeed * 0.8, 4, dt);
      else this.vx = damp(this.vx, 0, 3, dt);
      if (input.light) {
        this.startAttack(this.def.moves.air, 'air');
      } else if (input.heavy) {
        this.startAttack(this.def.moves.air, 'air');
      }
    }

    this.updatePhysics(dt);
    this.updateVisual(dt);
  }

  tryAttacks(input) {
    if (input.super && this.meter >= 100) {
      this.startSuper();
      return true;
    }
    if (input.ability && this.meter >= (this.def.moves.ability.meterCost || 0)) {
      this.startAttack(this.def.moves.ability, 'ability');
      return true;
    }
    if (input.special && this.meter >= (this.def.moves.special.meterCost || 0)) {
      this.startAttack(this.def.moves.special, 'special');
      return true;
    }
    if (input.heavy) {
      this.startAttack(this.def.moves.heavy, 'heavy');
      return true;
    }
    if (input.light) {
      this.startLight();
      return true;
    }
    return false;
  }

  startLight(step = 0) {
    const move = this.def.moves.light[step % this.def.moves.light.length];
    this.startAttack(move, 'light', step);
  }

  startSuper() {
    const move = this.def.moves.super;
    this.superGlow = 1.1;
    this.invuln = 0.55;
    this.game.beginSuper(this, move);
    this.startAttack(move, 'super');
  }

  startAttack(move, kind, chainStep = 0) {
    const cost = move.meterCost || 0;
    if (cost) this.meter = Math.max(0, this.meter - cost);
    this.attack = {
      move,
      kind,
      chainStep,
      elapsed: 0,
      spawned: false,
      hits: 0,
      lastHitAt: -99,
      connected: false,
    };
    this.state = 'attack';
    this.stateTimer = 0;
    this.vx = 0;
    if (this.grounded) this.vy = 0;
    this.blocking = false;
    this.crouching = false;
    if (move.rise) {
      this.vy = move.rise;
      this.grounded = false;
      this.jumpsUsed = 2;
      this.y = Math.max(this.y, 0.02);
    }
    if (move.invuln) this.invuln = Math.max(this.invuln, move.invuln);
    if (move.type === 'dash' || move.type === 'dashRapid') {
      this.vx = this.facing * (move.dash || 2.4) / Math.max(0.08, move.active);
    }
    this.game.audio.whoosh(move.sound || 0.8);
    if (kind === 'special' || kind === 'super') {
      this.game.showMoveCallout(this, move.name);
    }
  }

  updateAttack(dt, input) {
    const a = this.attack;
    const move = a.move;
    a.elapsed += dt;
    const startup = move.startup;
    const active = move.active || 0;
    const recovery = move.recovery || 0.2;
    const total = startup + active + recovery;

    if (this.grounded && move.rise) {
      this.grounded = false;
    }
    if (!this.grounded && move.rise) {
      this.vx = damp(this.vx, this.facing * 1.7, 3, dt);
    }

    if (!a.spawned && a.elapsed >= startup && move.type !== 'projectile' && move.type !== 'beam') {
      a.spawned = true;
      if (this.def.id === '2b' || a.kind === 'heavy' || a.kind === 'super' || a.kind === 'ability') {
        this.game.fx.slash(
          new THREE.Vector3(this.x + this.facing * 0.55, this.y + (move.height || 0.72) + 0.08, 0.12),
          this.facing,
          new THREE.Color(move.color || this.def.color).getHex(),
          a.kind === 'super' ? 1.7 : a.kind === 'heavy' ? 1.42 : 1.1,
          this.facing,
        );
      }
    }

    if (move.type === 'projectile' || move.type === 'beam') {
      if (!a.spawned && a.elapsed >= startup) {
        a.spawned = true;
        this.game.spawnProjectile(this, move);
        this.game.fx.ring(new THREE.Vector3(this.x + this.facing * 0.45, this.y + 0.85, 0.2), new THREE.Color(move.color).getHex(), 0.8);
      }
    } else if (a.elapsed >= startup && a.elapsed <= startup + active) {
      this.resolveMeleeHit(a, move);
    }

    // Hit-confirm cancels: once a strike connects, specials, abilities, and
    // supers can interrupt the current recovery. This is the core combo route
    // that makes light strings feel like a fighting game rather than a beat-em-up.
    const cancelReady = a.connected && a.elapsed >= startup + active * 0.15;
    if (cancelReady) {
      if (input.super && this.meter >= 100 && a.kind !== 'super') {
        this.startSuper();
        return;
      }
      if (input.ability && this.meter >= (this.def.moves.ability.meterCost || 0) && a.kind !== 'ability') {
        this.startAttack(this.def.moves.ability, 'ability');
        return;
      }
      if (input.special && this.meter >= (this.def.moves.special.meterCost || 0) && a.kind !== 'special') {
        this.startAttack(this.def.moves.special, 'special');
        return;
      }
    }

    if (a.elapsed >= total) {
      this.attack = null;
      this.state = this.grounded ? 'idle' : 'jump';
      this.stateTimer = 0;
      if (this.grounded) {
        this.vx = 0;
      }
      if (this.queued && this.queueWindow > 0) {
        const next = this.queued;
        this.queued = null;
        this.queueWindow = 0;
        if (next === 'light') {
          const nextStep = a.kind === 'light' && a.chainStep < 2 ? a.chainStep + 1 : 0;
          this.startLight(nextStep);
        } else if (next === 'heavy') {
          this.startAttack(this.def.moves.heavy, 'heavy');
        }
      }
      return;
    }

    if (input.light && (a.kind === 'light' || a.kind === 'heavy' || a.kind === 'ability') && a.elapsed > startup * 0.55) {
      this.queued = 'light';
      this.queueWindow = 0.45;
    } else if (input.heavy && a.elapsed > startup * 0.78) {
      this.queued = 'heavy';
      this.queueWindow = 0.4;
    }
  }

  resolveMeleeHit(a, move) {
    const opp = this.opponent;
    if (!opp || opp.isKO) return;
    if (move.type === 'rapid' || move.type === 'dashRapid' || move.type === 'rising') {
      const hits = move.hits || 1;
      const interval = move.active / hits;
      const shouldHit = a.hits < hits && a.elapsed >= move.startup + interval * a.hits;
      if (!shouldHit) return;
    } else if (a.connected) {
      return;
    }
    const dx = Math.abs(opp.x - this.x);
    const verticalCenter = opp.y + 0.85;
    const attackCenter = this.y + (move.height || 0.7);
    const dy = Math.abs(verticalCenter - attackCenter);
    const reach = (move.range || 1) + 0.42;
    if (dx > reach || dy > 1.05) {
      if (!a.spawned && a.elapsed > move.startup + move.active) {
        a.spawned = true;
      }
      return;
    }
    a.hits += 1;
    a.connected = true;
    a.lastHitAt = a.elapsed;
    const result = opp.takeHit(move.damage, this, {
      hitstun: move.hitstun,
      blockstun: move.blockstun,
      knockback: move.knockback,
      launcher: move.rise ? 4.2 : move.launcher || 0,
      color: move.color || this.def.color,
      power: move.sound || 1,
      heavy: move.damage > 70,
    });
    if (result) {
      this.addMeter(result === 'blocked' ? 2.5 : move.meter || 8);
      const px = (this.x + opp.x) * 0.5;
      const py = opp.y + (move.height || 0.75);
      const p = new THREE.Vector3(px, py, 0.35);
      const color = new THREE.Color(result === 'blocked' ? 0x74cfe0 : move.color || this.def.color).getHex();
      this.game.fx.spark(p, color, result === 'blocked' ? 9 : 16, move.sound || 1);
      if (move.type === 'rising') this.game.fx.slash(p, this.facing, new THREE.Color(this.def.color).getHex(), 1.3, 1);
    }
  }

  takeHit(damage, attacker, opts = {}) {
    if (this.isKO || this.invuln > 0) return false;
    const facingAttacker = Math.sign(attacker.x - this.x) === this.facing;
    const blocking = (this.state === 'block' || this.state === 'blockstun' || this.blocking) && facingAttacker;
    const armor = this.def.heavyArmor && this.attack?.move?.armor && this.state === 'attack' && !opts.projectile && !opts.super;
    const dir = Math.sign(this.x - attacker.x) || -attacker.facing;

    if (blocking) {
      const parry = this.state === 'block' && this.guardHold <= 0.12;
      const chip = parry ? 0 : Math.max(1, damage * 0.12);
      this.health = Math.max(0, this.health - chip * this.def.defense);
      this.blockstun = Math.max(this.blockstun, parry ? 0.1 : opts.blockstun || 0.16);
      this.state = 'blockstun';
      this.stateTimer = 0;
      this.vx = dir * (opts.knockback || 5) * (parry ? 0.18 : 0.35);
      this.guardFlash = parry ? 0.32 : 0.22;
      this.addMeter(damage * (parry ? 0.5 : 0.24));
      attacker.addMeter(damage * 0.08);
      this.game.audio.hit(parry ? 0.7 : 0.55, true);
      this.game.addShake(parry ? 0.11 : 0.06, parry ? 0.08 : 0.04);
      this.game.flashGuard(this);
      if (parry) {
        this.game.showFloatingText(this, 'PARRY', 0x76f5ff);
        this.game.fx.ring(new THREE.Vector3(this.x, Math.max(0.05, this.y + 0.9), 0.2), 0x76f5ff, 1.05);
      }
      if (this.health <= 0) this.game.ko(this, attacker);
      return parry ? 'parry' : 'blocked';
    }

    const counter = !armor && this.state === 'attack' && this.attack && this.attack.elapsed < (this.attack.move.startup || 0);
    let finalDamage = damage * this.def.defense;
    if (counter) finalDamage *= 1.18;
    // Combo scaling keeps long strings rewarding without letting a single
    // confirm erase a full health bar.
    finalDamage *= 1 - Math.min(0.42, Math.max(0, attacker.combo) * 0.055);
    if (armor) {
      finalDamage *= 0.36;
      this.health = Math.max(0, this.health - finalDamage);
      this.armorFlash = 0.24;
      this.addMeter(finalDamage * 0.3);
      this.game.audio.hit(0.8, false);
      this.game.fx.spark(new THREE.Vector3(this.x, this.y + 0.9, 0.4), 0xffd27a, 23, 1.5);
      this.game.addShake(0.12, 0.06);
      this.game.showFloatingText(this, 'ARMOR', 0xffd27a);
      if (this.health <= 0) this.game.ko(this, attacker);
      return 'armor';
    }

    this.health = Math.max(0, this.health - finalDamage);
    this.hitstun = Math.max(this.hitstun, (opts.hitstun || 0.3) + (counter ? 0.14 : 0));
    this.state = 'hit';
    this.stateTimer = 0;
    this.vx = dir * (opts.knockback || 5);
    this.reaction = counter ? 0.42 : 0.34;
    this.reactionClip = counter ? 'Hit_Head' : Math.random() < 0.5 ? 'Hit_Chest' : 'Hit_Head';
    this.guardHold = 0;
    if (opts.launcher) {
      this.vy = Math.max(opts.launcher, this.vy);
      this.grounded = false;
    } else if (!this.grounded) {
      // Light air hits keep the victim in the juggle instead of dropping out.
      this.vy = Math.max(this.vy, 1.6);
      this.hitstun += 0.06;
    }
    this.addMeter(finalDamage * 0.32);
    this.attack = null;
    this.queued = null;
    this.game.audio.hit(opts.power || 1, false);
    this.game.addShake(0.14 + (opts.power || 1) * 0.08, 0.075);
    this.game.hitstop = Math.max(this.game.hitstop, opts.heavy ? 0.075 : 0.045);
    this.game.registerHit(attacker, this, opts);
    this.game.showFloatingText(
      this,
      counter ? 'COUNTER' : String(Math.round(finalDamage)),
      counter ? 0xffd27a : opts.color || 0xffffff,
    );
    if (this.health <= 0) this.game.ko(this, attacker);
    return 'hit';
  }

  jump() {
    this.vy = this.def.jumpForce;
    this.grounded = false;
    this.jumpsUsed = 1;
    this.airTime = 0;
    this.state = 'jump';
    this.blocking = false;
    this.crouching = false;
    this.game.audio.whoosh(0.55);
    this.game.fx.dust(new THREE.Vector3(this.x, 0, 0.1), 0x7f95a2, 5);
  }

  updatePhysics(dt) {
    if (!this.grounded || this.vy > 0) {
      this.vy -= this.def.gravity * dt;
      this.y += this.vy * dt;
      if (this.y <= 0) {
        this.y = 0;
        this.vy = 0;
        if (!this.grounded) {
          this.grounded = true;
          this.jumpsUsed = 0;
          this.landTimer = 0.24;
          this.airTime = 0;
          if (!this.attack) this.state = 'idle';
          this.game.fx.dust(new THREE.Vector3(this.x, 0, 0.1), 0x7f95a2, 6);
        }
      }
    }
    this.x += this.vx * dt;
    if (this.state !== 'attack' && !this.isKO) {
      this.vx = damp(this.vx, 0, 10, dt);
    }
    if (this.state === 'attack' && (this.attack?.move.type === 'dash' || this.attack?.move.type === 'dashRapid')) {
      this.vx = damp(this.vx, 0, 3, dt);
    }
    this.x = clamp(this.x, -ARENA_HALF + 0.45, ARENA_HALF - 0.45);

    const opp = this.opponent;
    if (opp && !opp.isKO && !this.isKO) {
      const dx = opp.x - this.x;
      const min = 0.88;
      if (Math.abs(dx) < min) {
        const overlap = (min - Math.abs(dx)) * 0.5;
        const push = Math.sign(dx || 1) * overlap;
        if (this.state !== 'attack') this.x -= push;
        if (opp.state !== 'attack') opp.x += push;
      }
    }
    this.x = clamp(this.x, -ARENA_HALF + 0.45, ARENA_HALF - 0.45);
  }

  updateKO(dt) {
    this.koTimer += dt;
    this.vy -= this.def.gravity * 0.7 * dt;
    this.y = Math.max(0, this.y + this.vy * dt);
    this.x = clamp(this.x + this.vx * dt, -ARENA_HALF + 0.45, ARENA_HALF - 0.45);
    this.vx *= Math.exp(-2.8 * dt);
    this.koSpin = damp(this.koSpin, -this.facing * 1.38, 4.5, dt);
    this.visualTilt = damp(this.visualTilt, -this.facing * 1.35, 5, dt);
    this.visualBob = damp(this.visualBob, 0.15, 3, dt);
    this.updateVisual(dt);
  }

  updateVisual(dt) {
    this.model.root.position.x = this.x;
    this.model.root.position.y = this.y;
    this.model.root.position.z = this.z;

    const t = this.game.time;
    const pose = this.buildPose(t, dt);
    this.model.applyPose(pose);
    this.model.root.rotation.z = this.isKO ? this.koSpin * 0.35 : 0;
    this.ring.position.set(this.x, 0.012, this.z);
    this.ring.material.opacity = this.game.state === 'select' ? (this.game.getSelectedIndex() === this.index ? 0.75 : 0.12) : 0;
    this.ring.scale.setScalar(1 + Math.sin(t * 3.2 + this.index) * 0.03);
    this.model.updateAttachments(t, this.getAttachmentPose());
  }

  getAttachmentPose() {
    if (this.isKO) return { sword: 'hidden' };
    if (!this.attack) return { sword: this.def.id === '2b' ? 'idle' : 'hidden' };
    const { move, kind, elapsed } = this.attack;
    const progress = clamp(elapsed / Math.max(0.01, move.startup + (move.active || 0) + (move.recovery || 0)), 0, 1);
    if (this.def.id !== '2b') return { sword: 'hidden' };
    if (kind === 'special') return { sword: 'up', podForward: true };
    if (kind === 'ability') return { sword: 'slash', slashProgress: smoothstep(move.startup, move.startup + move.active, elapsed) };
    if (kind === 'super') return { sword: 'slash', slashProgress: (elapsed * 4) % 1 };
    if (kind === 'heavy') return { sword: 'slash', slashProgress: smoothstep(move.startup * 0.7, move.startup + move.active, elapsed) };
    if (kind === 'air') return { sword: 'slash', slashProgress: progress };
    if (kind === 'light') return { sword: 'slash', slashProgress: smoothstep(move.startup, move.startup + move.active, elapsed) * 0.7 };
    return { sword: 'idle', podForward: kind === 'special' };
  }

  applySampledAnimation(pose, t, dt) {
    const bank = this.game.animations;
    if (!bank) return pose;
    let clip = null;
    let phase = 0;
    let targetWeight = 0;
    let loop = true;
    let mask = null;
    let bobWeight = 1;
    const use = (name, nextPhase, weight, options = {}) => {
      if (!bank.has(name)) return;
      clip = name;
      phase = nextPhase;
      targetWeight = weight;
      loop = options.loop !== false;
      mask = options.mask || null;
      bobWeight = options.bobWeight ?? 1;
    };
    const state = this.state;

    if (this.isKO) {
      use('Death01', clamp(this.koTimer / 2.1, 0, 1), 0.5, { loop: false, bobWeight: 0.35 });
    } else if (this.reaction > 0) {
      use(this.reactionClip, 1 - clamp(this.reaction / 0.34, 0, 1), 0.8, { loop: false, bobWeight: 0.7 });
    } else if (this.attack) {
      const a = this.attack;
      const move = a.move;
      const total = Math.max(0.01, move.startup + (move.active || 0) + (move.recovery || 0));
      const progress = clamp(a.elapsed / total, 0, 1);
      const kind = a.kind;
      if (kind === 'light') {
        if (this.def.id === '2b') {
          use(a.chainStep === 1 ? 'Sword_Attack_RM' : 'Sword_Attack', progress, 0.84, {
            loop: false,
            // The source clip includes root motion that this rig does not apply,
            // so its legs slide into a split stance. Keep the sampled upper body
            // and drive the legs from the planted procedural stance instead.
            mask: { legs: false },
            bobWeight: 0.35,
          });
        } else if (a.chainStep === 2) {
          use('Punch_Cross', progress, 0.5, {
            loop: false,
            mask: { arms: false, legs: false, spine: true },
            bobWeight: 0.5,
          });
        } else {
          use(a.chainStep === 1 ? 'Punch_Cross' : 'Punch_Jab', progress, 0.78, { loop: false });
        }
      } else if (kind === 'heavy') {
        if (this.def.id === '2b') {
          use('Sword_Attack', progress, 0.88, {
            loop: false,
            mask: { legs: false },
            bobWeight: 0.35,
          });
        } else {
          use('Punch_Cross', progress, 0.48, {
            loop: false,
            mask: { arms: false, legs: false, spine: true },
            bobWeight: 0.5,
          });
        }
      } else if (kind === 'air') {
        if (this.def.id === '2b') {
          use('Sword_Attack_RM', progress, 0.78, { loop: false, bobWeight: 0.2 });
        } else {
          use('Punch_Cross', progress, 0.66, { loop: false, bobWeight: 0.2 });
        }
      } else if (kind === 'special') {
        if (this.def.id === '2b') {
          use('Pistol_Shoot', progress, 0.6, { loop: false, mask: { legs: false }, bobWeight: 0.5 });
        } else {
          use('Spell_Simple_Shoot', progress, 0.72, { loop: false, bobWeight: 0.5 });
        }
      } else if (kind === 'ability') {
        if (this.def.id === '2b') {
          use('Sword_Attack_RM', progress, 0.86, {
            loop: false,
            mask: { legs: false },
            bobWeight: 0.35,
          });
        } else {
          use('Punch_Cross', progress, 0.3, {
            loop: false,
            mask: { arms: false, legs: false, spine: true },
            bobWeight: 0.3,
          });
        }
      } else if (kind === 'super') {
        if (this.def.id === '2b') {
          use('Sword_Attack', (a.elapsed * 2.1) % 1, 0.8, { bobWeight: 0.4 });
        } else {
          use('Punch_Cross', (a.elapsed * 3.4) % 1, 0.35, {
            mask: { arms: false, legs: false, spine: true },
            bobWeight: 0.4,
          });
        }
      }
    } else if (this.landTimer > 0 && this.grounded) {
      use('Jump_Land', 1 - clamp(this.landTimer / 0.24, 0, 1), 0.5, { loop: false, bobWeight: 0.4 });
    } else if (state === 'walk') {
      const clipName = bank.has(this.locomotion.clip) ? this.locomotion.clip : 'Walk_Loop';
      use(clipName, this.walkPhase, 0.96, { bobWeight: 1 });
    } else if (state === 'crouch') {
      if (Math.abs(this.vx) > 0.05 && bank.has('Crouch_Fwd_Loop')) {
        use('Crouch_Fwd_Loop', this.walkPhase, 0.9, { bobWeight: 1 });
      } else {
        use('Crouch_Idle_Loop', (t * 0.45) % 1, 0.58, { bobWeight: 0.6 });
      }
    } else if (state === 'jump') {
      if (this.vy > 1.4) {
        use('Jump_Start', clamp(this.airTime / 0.6, 0, 1), 0.6, { loop: false, bobWeight: 0.2 });
      } else {
        use('Jump_Loop', (t * 0.75) % 1, 0.6, { bobWeight: 0.2 });
      }
    } else if (state === 'block' || state === 'blockstun') {
      use('Idle_Loop', (t * 0.65) % 1, 0.22, { bobWeight: 0.5 });
    } else {
      use('Idle_Loop', (t * 0.8 + this.index * 0.23) % 1, 0.28, { bobWeight: 0.8 });
    }

    if (!clip) {
      this.animClip = null;
      this.animLastSample = null;
      this.animPrevSample = null;
      this.animBlend = 1;
      this.animWeight = damp(this.animWeight, 0, 12, dt);
      return pose;
    }

    // Cross-fade between the outgoing and incoming sampled clips. Without this,
    // the sampled contribution disappears in one frame when an attack ends,
    // which makes the legs snap out of the strike pose.
    if (clip !== this.animClip) {
      if (this.animClip && this.animLastSample) {
        this.animPrevSample = this.animLastSample;
        this.animPrevMask = this.animLastMask;
        this.animPrevWeight = this.animWeight;
        this.animPrevBobWeight = this.animLastBobWeight;
        this.animBlend = 0;
      } else {
        this.animPrevSample = null;
        this.animBlend = 1;
      }
      this.animClip = clip;
    }

    this.animWeight = damp(this.animWeight, targetWeight, 13, dt);
    const sample = bank.sample(clip, phase, loop);
    if (!sample) return pose;
    this.animLastSample = sample;
    this.animLastMask = mask;
    this.animLastBobWeight = bobWeight;

    if (this.animPrevSample && this.animBlend < 1) {
      this.animBlend = Math.min(1, this.animBlend + dt / 0.13);
      const blend = smoothstep(0, 1, this.animBlend);
      const base = clonePose(pose);
      const prev = applySampleToPose(
        clonePose(base),
        this.animPrevSample,
        this.animPrevMask,
        this.animPrevWeight,
        this.animPrevBobWeight,
      );
      const curr = applySampleToPose(clonePose(base), sample, mask, this.animWeight, bobWeight);
      if (this.animBlend >= 1) this.animPrevSample = null;
      return mixPose(prev, curr, blend);
    }

    return applySampleToPose(pose, sample, mask, this.animWeight, bobWeight);
  }

  buildPose(t, dt) {
    const arms = armsGuard();
    const legs = legsStance();
    let lean = 0.04 + Math.sin(t * 2.1 + this.index) * 0.012;
    let bob = Math.sin(t * 2.4 + this.index * 1.7) * 0.013;
    let roll = 0;
    let twist = 0;
    const state = this.state;

    if (state === 'walk') {
      // Drive the procedural fallback from the same phase as the sampled clip,
      // so blending the two does not produce two competing gaits.
      const swing = Math.sin(this.walkPhase * Math.PI * 2);
      const step = swing * 0.48;
      legs.l.thigh = [0.2 + step, -0.88, 0.1];
      legs.r.thigh = [-0.17 - step, -0.88, -0.1];
      legs.l.calf = [-0.06 - Math.max(0, step) * 0.4, -0.98, 0.04];
      legs.r.calf = [0.12 + Math.max(0, -step) * 0.4, -0.96, -0.04];
      arms.l.fore = [0.45 + step * 0.3, 0.7, 0.16];
      arms.r.fore = [0.5 - step * 0.3, 0.66, -0.12];
      bob = Math.abs(swing) * 0.035;
      lean = 0.11;
    } else if (state === 'crouch') {
      bob = -0.28;
      lean = 0.18;
      legs.l = { thigh: [0.48, -0.72, 0.12], calf: [-0.58, -0.68, 0.04] };
      legs.r = { thigh: [-0.36, -0.72, -0.12], calf: [0.5, -0.72, -0.04] };
      arms.l.fore = [0.55, 0.38, 0.22];
      arms.r.fore = [0.58, 0.34, -0.2];
    } else if (state === 'block' || state === 'blockstun') {
      bob = -0.06;
      lean = -0.02;
      arms.l = { upper: [0.34, -0.72, 0.1], fore: [0.52, 0.78, 0.02] };
      arms.r = { upper: [0.3, -0.7, -0.06], fore: [0.48, 0.8, -0.02] };
      legs.l.thigh = [0.08, -0.9, 0.12];
      legs.r.thigh = [-0.26, -0.88, -0.1];
      legs.r.calf = [0.22, -0.94, -0.04];
    } else if (state === 'jump') {
      lean = 0.08;
      bob = 0;
      legs.l = { thigh: [0.52, -0.72, 0.1], calf: [-0.35, -0.9, 0.04] };
      legs.r = { thigh: [0.18, -0.82, -0.1], calf: [-0.55, -0.78, -0.04] };
      arms.l = { upper: [0.2, -0.35, 0.5], fore: [0.55, 0.52, 0.35] };
      arms.r = { upper: [0.15, -0.42, -0.38], fore: [0.52, 0.58, -0.22] };
    } else if (state === 'hit' || state === 'blockstun') {
      lean = -0.28;
      bob = 0.02;
      arms.l = { upper: [-0.25, -0.5, 0.45], fore: [-0.45, 0.4, 0.3] };
      arms.r = { upper: [-0.2, -0.55, -0.38], fore: [-0.5, 0.3, -0.28] };
      legs.l.thigh = [0.32, -0.86, 0.08];
      legs.r.thigh = [-0.3, -0.85, -0.08];
    }

    if (this.attack) {
      const a = this.attack;
      const move = a.move;
      const elapsed = a.elapsed;
      const startup = move.startup;
      const ext = smoothstep(startup * 0.55, startup + (move.active || 0) * 0.8, elapsed);
      const windup = 1 - smoothstep(0, startup * 0.8, elapsed);
      const kind = a.kind;
      const chain = a.chainStep || 0;

      if (kind === 'light') {
        lean = 0.12 + ext * 0.15;
        if (chain === 1) {
          arms.l = { upper: [0.25 - ext * 0.75, -0.72 + ext * 0.26, 0.22], fore: [0.55 + ext * 0.5, 0.35 - ext * 0.25, 0.16] };
          arms.r = { upper: [0.08, -0.9, -0.16], fore: [0.35, 0.55, -0.12] };
        } else if (chain === 2) {
          lean = 0.2;
          legs.r = { thigh: [0.25 + ext * 0.55, -0.45 + ext * 0.25, -0.08], calf: [0.1 + ext * 0.8, -0.55 + ext * 0.45, -0.04] };
          legs.l = { thigh: [0.02, -0.97, 0.08], calf: [-0.04, -0.99, 0.02] };
          arms.r = { upper: [-0.2, -0.5, -0.3], fore: [-0.2, 0.4, -0.28] };
        } else {
          lean = 0.18 + ext * 0.12;
          arms.r = { upper: [0.18 + ext * 0.55, -0.72 + ext * 0.35, -0.06], fore: [0.35 + ext * 0.75, 0.35 - ext * 0.18, -0.02] };
          arms.l = { upper: [0.05, -0.9, 0.2], fore: [0.28, 0.6, 0.16] };
        }
        legs.l.thigh = [0.22 + ext * 0.16, -0.88, 0.1];
        legs.r.thigh = [-0.22 - ext * 0.1, -0.85, -0.1];
      } else if (kind === 'heavy') {
        if (this.def.id === '2b') {
          lean = 0.18 + ext * 0.25;
          arms.r = { upper: [0.5 + ext * 0.45, -0.35 + ext * 0.25, -0.2 + ext * 0.22], fore: [0.7 + ext * 0.3, 0.45 - ext * 0.35, -0.1] };
          arms.l = { upper: [0.3, -0.7, 0.25], fore: [0.4, 0.45, 0.2] };
          legs.l.thigh = [0.35 + ext * 0.18, -0.84, 0.08];
          legs.r.thigh = [-0.28 - ext * 0.1, -0.83, -0.1];
          roll = -0.04 * (1 - ext);
        } else {
          lean = 0.1 - windup * 0.08;
          legs.r = { thigh: [0.25 + ext * 0.75, -0.3 + ext * 0.23, -0.08], calf: [0.35 + ext * 0.65, -0.15 + ext * 0.1, -0.04] };
          legs.l = { thigh: [0.02, -0.98, 0.08], calf: [-0.02, -0.99, 0.02] };
          arms.l = { upper: [-0.15, -0.55, 0.4], fore: [0.15, 0.32, 0.35] };
          arms.r = { upper: [-0.12, -0.58, -0.35], fore: [0.18, 0.38, -0.3] };
        }
      } else if (kind === 'air') {
        lean = 0.15;
        legs.l = { thigh: [0.5, -0.68, 0.1], calf: [0.1, -0.95, 0.04] };
        legs.r = { thigh: [0.25, -0.78, -0.1], calf: [-0.1, -0.96, -0.04] };
        arms.r = { upper: [0.45 + ext * 0.4, -0.55 + ext * 0.2, -0.1], fore: [0.75 + ext * 0.25, 0.2 + ext * 0.1, 0] };
        arms.l = { upper: [0.1, -0.8, 0.3], fore: [0.4, 0.5, 0.25] };
      } else if (kind === 'special') {
        lean = 0.08 + ext * 0.2;
        if (this.def.id === '2b') {
          arms.r = { upper: [0.15, -0.55, -0.38], fore: [0.45, 0.7, -0.2] };
          arms.l = { upper: [0.2, -0.75, 0.25], fore: [0.3, 0.4, 0.3] };
        } else {
          arms.r = { upper: [0.22 + ext * 0.45, -0.55 + ext * 0.28, -0.1], fore: [0.5 + ext * 0.55, 0.35 - ext * 0.25, -0.02] };
          arms.l = { upper: [0.05, -0.9, 0.3], fore: [0.25, 0.52, 0.28] };
          legs.l.thigh = [0.25, -0.88, 0.1];
          legs.r.thigh = [-0.28, -0.86, -0.1];
        }
      } else if (kind === 'ability') {
        if (this.def.id === 'chun') {
          lean = 0.12 + Math.sin(ext * Math.PI) * 0.25;
          legs.r = { thigh: [0.3 + ext * 0.65, -0.2 + ext * 0.32, -0.08], calf: [0.55 + ext * 0.45, 0.1, -0.04] };
          legs.l = { thigh: [0.15 + Math.sin(a.elapsed * 22) * 0.16, -0.82, 0.1], calf: [-0.2, -0.95, 0.04] };
          arms.l = { upper: [0.2, -0.3, 0.55], fore: [0.4, 0.45, 0.4] };
          arms.r = { upper: [0.15, -0.3, -0.5], fore: [0.35, 0.45, -0.4] };
          roll = Math.sin(ext * Math.PI * 2) * 0.12;
        } else {
          lean = 0.32;
          arms.r = { upper: [0.7 + ext * 0.3, -0.32 + ext * 0.2, -0.1], fore: [0.8 + ext * 0.2, 0.4 - ext * 0.2, 0] };
          arms.l = { upper: [0.05, -0.8, 0.35], fore: [0.22, 0.4, 0.3] };
          legs.l.thigh = [0.42, -0.8, 0.08];
          legs.r.thigh = [-0.45, -0.75, -0.1];
          legs.r.calf = [0.32, -0.9, -0.04];
        }
      } else if (kind === 'super') {
        if (this.def.id === 'chun') {
          const s = Math.sin(a.elapsed * 34);
          lean = 0.26;
          legs.r = { thigh: [0.35 + Math.abs(s) * 0.55, -0.35 + s * 0.24, -0.08], calf: [0.6 + Math.abs(s) * 0.3, 0.1 + s * 0.15, -0.04] };
          legs.l = { thigh: [0.1, -0.95, 0.08], calf: [-0.1, -0.98, 0.02] };
          arms.l = { upper: [0.2, -0.6, 0.4], fore: [0.45, 0.5, 0.3] };
          arms.r = { upper: [0.15, -0.65, -0.4], fore: [0.4, 0.55, -0.3] };
          roll = s * 0.08;
        } else {
          const s = (a.elapsed * 5) % 1;
          lean = 0.25;
          arms.r = { upper: [0.45 + s * 0.45, -0.3 + s * 0.45, -0.12], fore: [0.7 + s * 0.25, 0.5 - s * 0.6, 0] };
          arms.l = { upper: [0.2, -0.7, 0.35], fore: [0.3, 0.35, 0.28] };
          legs.l.thigh = [0.35, -0.85, 0.08];
          legs.r.thigh = [-0.4, -0.8, -0.1];
        }
      }
    }

    if (this.blocking && state === 'walk') {
      lean = -0.02;
      arms.l.fore = [0.5, 0.8, 0.12];
      arms.r.fore = [0.5, 0.8, -0.1];
    }

    if (this.guardFlash > 0) {
      lean -= 0.1;
    }
    if (this.armorFlash > 0) {
      bob += 0.02;
    }

    // The guard pose uses the back foot for balance, but a tiny forward weight shift makes
    // the 2.5D silhouette read better against the floor.
    bob += 0.004;
    const pose = { lean, bob, roll, twist, arms, legs };
    return this.applySampledAnimation(pose, t, dt);
  }

  dispose() {
    this.game.scene.remove(this.ring);
    this.game.scene.remove(this.model.root);
    this.game.scene.remove(this.model.sword);
    this.game.scene.remove(this.model.pod);
    this.ring.geometry.dispose();
    this.ring.material.dispose();
  }
}
