import * as THREE from 'three';
import { damp, easeInOut, easeOut, createMaterial, makeRadialTexture, seeded } from './rigUtils.js';
import { buildBody } from './bodyBuilder.js';
import { buildHead } from './headBuilder.js';
import { buildOutfit } from './outfitBuilder.js';
import { buildWeapon } from './weaponBuilder.js';
import { stanceFor, attackPoses, POSE_JOINTS } from './poses.js';

/**
 * FighterModel turns character data into a fully articulated 3D actor and
 * animates it procedurally. No external animation assets are required, which
 * keeps loading instant and the build small enough for mobile.
 */
export class FighterModel {
  constructor(character) {
    this.data = character;
    this.palette = character.palette;
    this.build = character.build;
    this.height = character.build.height;
    this.materialCache = new Map();
    this.materials = [];
    this.joints = {};
    this.parts = {};
    this.clothSegments = [];
    this.hairSegments = [];
    this.time = 0;
    this.phase = Math.random() * Math.PI * 2;
    this.flashTimer = 0;
    this.flashActive = false;
    this.auraReady = false;
    this.landTimer = 0;
    this.wasGrounded = true;
    this.spin = 0;
    this.rng = seeded(character.id.split('').reduce((acc, c) => acc + c.charCodeAt(0), 91));

    this.root = new THREE.Group();
    this.root.name = `fighter-${character.id}`;
    this.bodyPivot = new THREE.Group();
    this.root.add(this.bodyPivot);

    this.currentPose = {};
    this.targetPose = {};
    for (const j of POSE_JOINTS) {
      this.currentPose[j] = [0, 0, 0];
      this.targetPose[j] = [0, 0, 0];
    }

    this.radialTexture = makeRadialTexture(
      `rgba(${(character.palette.aura >> 16) & 255},${(character.palette.aura >> 8) & 255},${character.palette.aura & 255},0.7)`
    );

    buildBody(this);
    buildHead(this);
    buildOutfit(this);
    buildWeapon(this);

    this.root.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });

    for (const mat of this.materials) {
      if (mat.isMeshStandardMaterial) {
        mat.userData.baseEmissive = mat.emissive.getHex();
        mat.userData.baseEmissiveIntensity = mat.emissiveIntensity;
      }
    }

    this.face(1);
  }

  mat(name, color, options = {}) {
    if (this.materialCache.has(name)) return this.materialCache.get(name);
    const material = createMaterial(color, options);
    this.materialCache.set(name, material);
    this.materials.push(material);
    return material;
  }

  face(direction) {
    this.root.rotation.y = direction >= 0 ? Math.PI / 2 : -Math.PI / 2;
  }

  flash(color = 0xffffff, duration = 0.09) {
    this.flashColor = color;
    this.flashTimer = duration;
    if (this.flashActive) return;
    this.flashActive = true;
    for (const mat of this.materials) {
      if (mat.isMeshStandardMaterial && mat.userData.baseEmissive !== undefined) {
        mat.emissive.setHex(color);
        mat.emissiveIntensity = 1.7;
      }
    }
  }

  endFlash() {
    if (!this.flashActive) return;
    this.flashActive = false;
    for (const mat of this.materials) {
      if (mat.isMeshStandardMaterial && mat.userData.baseEmissive !== undefined) {
        mat.emissive.setHex(mat.userData.baseEmissive);
        mat.emissiveIntensity = mat.userData.baseEmissiveIntensity;
      }
    }
  }

  setAuraReady(ready) {
    this.auraReady = ready;
    if (this.auraRingMat) {
      this.auraRingMat.opacity = ready ? 0.42 : 0.18;
      this.auraRingMat.color.setHex(ready ? this.palette.aura : this.palette.primary);
    }
    if (this.emberRing) {
      this.emberRing.material.opacity = ready ? 0.92 : 0.42;
    }
  }

  /**
   * @param {number} dt
   * @param {object} state
   *  state: idle|walk|jump|block|hit|attack|ko|victory|intro
   *  stateTime, move, speed, vy, grounded, dashboard
   */
  update(dt, state) {
    this.time += dt;
    const style = this.data.stance;
    const speed = state.speed || 0;
    const t = this.time + this.phase;

    if (state.grounded && !this.wasGrounded) this.landTimer = 0.14;
    this.wasGrounded = state.grounded;
    if (this.landTimer > 0) this.landTimer = Math.max(0, this.landTimer - dt);

    const stance = stanceFor(style, t, speed);
    const pose = stance;
    let bodyY = 0;
    let bodyYaw = 0;
    let bodyPitch = 0;
    let bodyRoll = 0;
    let blendLambda = 12;

    if (state.state === 'walk' || state.state === 'idle' || state.state === 'guard' || state.state === 'intro') {
      if (speed > 0.08 && state.grounded) {
        this.applyLocomotion(pose, t, speed);
        bodyY += Math.abs(Math.sin(t * 9)) * 0.018;
      }
      if (state.state === 'guard' || state.guard) {
        pose.shoulderL = [-1.02, 0.15, -0.28];
        pose.elbowL = [-2.35, 0, 0.1];
        pose.shoulderR = [-0.98, -0.15, 0.3];
        pose.elbowR = [-2.4, 0, -0.1];
        pose.spine[0] += 0.1;
        pose.hipL[0] = -0.22;
        pose.hipR[0] = 0.16;
        pose.kneeL[0] = 0.34;
        pose.kneeR[0] = 0.3;
        bodyY -= 0.028;
        blendLambda = 18;
      }
      if (state.state === 'intro') {
        pose.spine[0] += 0.04 * Math.sin(t * 4);
        pose.hipL[0] -= 0.04;
        bodyY += 0.008 * Math.sin(t * 4);
      }
    }

    if (state.state === 'jump') {
      const rising = (state.vy || 0) > 0;
      const k = rising ? 1 : 0.55;
      pose.hipL = [-0.85 * k, 0.16, 0.05];
      pose.kneeL = [1.15 * k + 0.15, 0, 0];
      pose.ankleL = [-0.3 * k, 0, 0];
      pose.hipR = [-0.25 * k, -0.16, -0.04];
      pose.kneeR = [0.8 * k + 0.15, 0, 0];
      pose.ankleR = [-0.2 * k, 0, 0];
      pose.shoulderL = [-0.9 * k, 0.2, -0.55];
      pose.elbowL = [-1.5, 0, 0];
      pose.shoulderR = [-0.6 * k, -0.2, 0.55];
      pose.elbowR = [-1.8, 0, 0];
      pose.spine[0] += 0.12;
      blendLambda = 15;
    }

    if (state.state === 'hit') {
      const k = Math.min(1, (state.stateTime || 0) * 10);
      pose.spine[0] += 0.3 * k;
      pose.spine[1] -= 0.18 * k;
      pose.head[0] += 0.35 * k;
      pose.head[1] -= 0.2 * k;
      pose.shoulderL[0] += 0.5 * k;
      pose.shoulderR[0] -= 0.25 * k;
      pose.elbowL[0] += 0.4 * k;
      pose.hipL[0] -= 0.22 * k;
      pose.kneeL[0] += 0.32 * k;
      pose.hipR[0] += 0.15 * k;
      pose.kneeR[0] += 0.2 * k;
      bodyY -= 0.05 * k;
      bodyPitch = -0.1 * k;
      blendLambda = 28;
    }

    if (state.state === 'attack' && state.move) {
      const move = state.move;
      const total = move.startup + move.active + move.recovery;
      const elapsed = state.stateTime || 0;
      const startFrac = Math.max(0.001, move.startup / total);
      const endFrac = Math.max(startFrac + 0.001, (move.startup + move.active) / total);
      const p = Math.min(0.999, elapsed / total);
      const poses = attackPoses(style, move.anim, move.type || this.data.specialType);

      let fromPose;
      let toPose;
      let amount;
      if (p < startFrac) {
        fromPose = stance;
        toPose = poses.windup;
        amount = easeInOut(p / startFrac);
      } else if (p < endFrac) {
        fromPose = poses.windup;
        toPose = poses.impact;
        amount = easeOut((p - startFrac) / (endFrac - startFrac));
      } else {
        fromPose = poses.impact;
        toPose = stance;
        amount = easeInOut((p - endFrac) / (1 - endFrac));
      }

      const keys = new Set([...Object.keys(fromPose || {}), ...Object.keys(toPose || {})]);
      for (const key of keys) {
        if (!pose[key]) continue;
        const a = fromPose?.[key] || stance[key] || [0, 0, 0];
        const b = toPose?.[key] || stance[key] || [0, 0, 0];
        pose[key] = [
          a[0] + (b[0] - a[0]) * amount,
          a[1] + (b[1] - a[1]) * amount,
          a[2] + (b[2] - a[2]) * amount
        ];
      }

      if (poses.bodyYWind !== undefined) {
        if (p < startFrac) bodyY = poses.bodyYWind * easeInOut(p / startFrac);
        else if (p < endFrac) bodyY = poses.bodyYWind + ((poses.bodyY || 0) - poses.bodyYWind) * easeOut((p - startFrac) / (endFrac - startFrac));
        else bodyY = (poses.bodyY || 0) * (1 - easeInOut((p - endFrac) / (1 - endFrac)));
      } else if (poses.bodyY !== undefined) {
        const scale = p < startFrac ? easeInOut(p / startFrac) : p < endFrac ? 1 : 1 - easeInOut((p - endFrac) / (1 - endFrac));
        bodyY = poses.bodyY * scale;
      }

      if (poses.bodyYaw !== undefined) {
        const startYaw = poses.bodyYawWind || 0;
        if (p < startFrac) bodyYaw = startYaw * easeInOut(p / startFrac);
        else if (p < endFrac) bodyYaw = startYaw + (poses.bodyYaw - startYaw) * easeOut((p - startFrac) / (endFrac - startFrac));
        else bodyYaw = poses.bodyYaw * (1 - easeInOut((p - endFrac) / (1 - endFrac)));
      }

      // Little forward body weight on every strike.
      if (p > startFrac * 0.7) bodyPitch += 0.04 * (1 - Math.abs(amount - 0.5) * 2);
      blendLambda = 34;
    }

    if (state.state === 'ko') {
      const k = Math.min(1, (state.stateTime || 0) / 0.65);
      bodyPitch = -1.35 * easeOut(k);
      bodyY = 0.08 * k;
      pose.head[0] = -0.25 * k;
      pose.spine[0] = 0.08 * k;
      pose.shoulderL = [-0.4, 0.5, -0.9];
      pose.shoulderR = [-0.2, -0.5, 0.9];
      pose.elbowL = [-0.2, 0, 0];
      pose.elbowR = [-0.2, 0, 0];
      pose.hipL = [0.3, 0.2, 0];
      pose.hipR = [0.25, -0.2, 0];
      pose.kneeL = [0.4, 0, 0];
      pose.kneeR = [0.35, 0, 0];
      blendLambda = 8;
    }

    if (state.state === 'victory') {
      const bounce = Math.abs(Math.sin(t * 3.4));
      pose.shoulderL = [-2.7, 0.4, -0.4];
      pose.elbowL = [-0.25, 0, 0];
      pose.shoulderR = [-2.75, -0.4, 0.4];
      pose.elbowR = [-0.2, 0, 0];
      pose.spine[0] = -0.08;
      pose.head[0] = -0.12;
      pose.hipL[0] = -0.1;
      pose.kneeL[0] = 0.12;
      bodyY = bounce * 0.05;
      blendLambda = 14;
    }

    if (this.landTimer > 0 && state.grounded) {
      const k = this.landTimer / 0.14;
      bodyY -= 0.055 * k;
      pose.kneeL[0] += 0.5 * k;
      pose.kneeR[0] += 0.45 * k;
      pose.spine[0] += 0.08 * k;
    }

    // calf/hip secondary elasticity
    if (state.state === 'attack' && state.move?.anim === 'heavy') {
      bodyRoll = 0.02;
    }

    // damp current pose to target.
    for (const joint of POSE_JOINTS) {
      const target = pose[joint] || [0, 0, 0];
      const cur = this.currentPose[joint];
      cur[0] = damp(cur[0], target[0], blendLambda, dt);
      cur[1] = damp(cur[1], target[1], blendLambda, dt);
      cur[2] = damp(cur[2], target[2], blendLambda, dt);
      const node = this.joints[joint];
      if (node) node.rotation.set(cur[0], cur[1], cur[2]);
    }

    this.bodyPivot.position.y = damp(this.bodyPivot.position.y, bodyY, 16, dt);
    this.bodyPivot.position.z = damp(this.bodyPivot.position.z, 0, 18, dt);
    this.bodyPivot.rotation.x = damp(this.bodyPivot.rotation.x, bodyPitch, 12, dt);
    this.bodyPivot.rotation.y = damp(this.bodyPivot.rotation.y, bodyYaw, 18, dt);
    this.bodyPivot.rotation.z = damp(this.bodyPivot.rotation.z, bodyRoll, 12, dt);

    this.updateCloth(dt, speed, state);
    this.updateAura(dt);

    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) this.endFlash();
    }
  }

  applyLocomotion(pose, t, speed) {
    const pace = 8.2 + Math.min(4, speed * 0.5);
    const swing = Math.sin(t * pace);
    const stride = Math.min(0.72, 0.18 + speed * 0.11);
    const s = swing * stride;
    pose.hipL[0] += s;
    pose.hipR[0] -= s;
    pose.kneeL[0] += Math.max(0, -s) * 1.45 + 0.05;
    pose.kneeR[0] += Math.max(0, s) * 1.45 + 0.05;
    pose.ankleL[0] -= s * 0.28;
    pose.ankleR[0] += s * 0.28;
    pose.shoulderL[0] -= s * 0.32;
    pose.shoulderR[0] += s * 0.32;
    pose.elbowL[0] += Math.max(0, s) * 0.2;
    pose.elbowR[0] += Math.max(0, -s) * 0.2;
    pose.spine[0] += 0.04 + Math.abs(swing) * 0.02;
    pose.hips[1] += Math.sin(t * pace * 0.5) * 0.04;
  }

  updateCloth(dt, speed, state) {
    const t = this.time;
    for (const item of this.clothSegments) {
      const targetX = (item.baseX || 0) + Math.sin(t * 2.2 + (item.phase || 0)) * (item.amp || 0.08) + speed * 0.018;
      const targetZ = Math.sin(t * 1.7 + (item.phase || 0)) * (item.amp || 0.08) * 0.5;
      item.group.rotation.x = damp(item.group.rotation.x, targetX, 5, dt);
      item.group.rotation.z = damp(item.group.rotation.z, targetZ, 5, dt);
    }
    for (const item of this.hairSegments) {
      const targetX = Math.sin(t * 2.8 + (item.phase || 0)) * (item.amp || 0.12) + speed * 0.01;
      item.group.rotation.x = damp(item.group.rotation.x, targetX, 6, dt);
      item.group.rotation.z = Math.sin(t * 2.1 + (item.phase || 0)) * (item.amp || 0.1) * 0.6;
    }
  }

  updateAura(dt) {
    if (this.auraRing) {
      this.auraRing.rotation.z += dt * (this.auraReady ? 0.9 : 0.25);
      const pulse = 1 + Math.sin(this.time * 2.4) * (this.auraReady ? 0.08 : 0.03);
      this.auraRing.scale.setScalar(pulse);
      if (this.auraRingMat) {
        this.auraRingMat.opacity = damp(this.auraRingMat.opacity, this.auraReady ? 0.42 : 0.18, 5, dt);
      }
    }
    if (this.emberRing) {
      this.emberRing.rotation.z -= dt * 0.8;
    }
  }

  dispose() {
    this.endFlash();
    this.root.traverse((obj) => {
      if (obj.isMesh) {
        obj.geometry?.dispose?.();
      }
    });
    for (const mat of this.materials) {
      if (mat.map && mat.map !== this.radialTexture) mat.map.dispose?.();
      mat.dispose?.();
    }
    this.radialTexture?.dispose?.();
    this.root.removeFromParent();
  }
}
