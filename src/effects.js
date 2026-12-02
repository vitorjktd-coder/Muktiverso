import * as THREE from 'three';
import { makeGlowTexture, makeStarTexture, rand, clamp } from './utils.js';

const UP = new THREE.Vector3(0, 1, 0);

export class EffectSystem {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.glowWhite = makeGlowTexture('#ffffff');
    this.glowCyan = makeGlowTexture('#71eeff');
    this.glowPink = makeGlowTexture('#ff8ba0');
    this.starWhite = makeStarTexture('#ffffff');
    this.sharedGeo = new THREE.PlaneGeometry(1, 1);
  }

  add(item) {
    item.age = 0;
    this.items.push(item);
    if (item.object) this.scene.add(item.object);
    return item;
  }

  spark(position, color = 0x8ff8ff, count = 14, power = 1) {
    const tex = color === 0xff8ba0 ? this.glowPink : this.glowCyan;
    for (let i = 0; i < count; i++) {
      const material = new THREE.SpriteMaterial({
        map: tex,
        color,
        transparent: true,
        opacity: 1,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(material);
      const angle = rand(0, Math.PI * 2);
      const speed = rand(1.3, 5.6) * power;
      const z = rand(-0.35, 0.55);
      sprite.position.set(position.x + rand(-0.1, 0.1), position.y + rand(-0.1, 0.1), position.z + z);
      const scale = rand(0.06, 0.18) * Math.sqrt(power);
      sprite.scale.setScalar(scale);
      this.add({
        object: sprite,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.8 + rand(0, 1.8),
        vz: rand(-1.2, 1.2),
        gravity: 8,
        drag: 1.8,
        life: rand(0.18, 0.42),
        maxLife: 0.42,
        kind: 'spark',
      });
    }
    const flashMat = new THREE.SpriteMaterial({
      map: color === 0xff8ba0 ? this.starWhite : this.starWhite,
      color: color === 0xff8ba0 ? 0xffc1cc : 0xc9fbff,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const flash = new THREE.Sprite(flashMat);
    flash.position.copy(position);
    flash.position.z += 0.15;
    flash.scale.setScalar(0.85 * power);
    this.add({
      object: flash,
      life: 0.16,
      maxLife: 0.16,
      startScale: 0.85 * power,
      kind: 'flash',
    });
  }

  ring(position, color = 0x8ff8ff, size = 1.3) {
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.54, 48), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.rotation.z = rand(0, Math.PI);
    mesh.position.set(position.x, Math.max(0.015, position.y), position.z);
    mesh.scale.setScalar(0.5);
    this.add({
      object: mesh,
      life: 0.42,
      maxLife: 0.42,
      endScale: size,
      kind: 'ring',
    });
  }

  slash(position, facing, color = 0x9ef7ff, scale = 1, direction = 1) {
    const geo = new THREE.RingGeometry(0.58, 0.82, 36, 1, 0, Math.PI * 0.72);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(position.x, position.y, position.z + 0.42);
    mesh.rotation.z = direction > 0 ? -0.55 : 1.25;
    mesh.scale.x = facing * scale;
    mesh.scale.y = scale;
    this.add({
      object: mesh,
      life: 0.2,
      maxLife: 0.2,
      startScale: scale,
      kind: 'slash',
      spin: direction * 5.5,
    });
  }

  beamTrail(position, color = 0xff7b98, length = 1.4) {
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.09, length, 8, 1, true), mat);
    mesh.rotation.z = Math.PI / 2;
    mesh.position.copy(position);
    this.add({ object: mesh, life: 0.1, maxLife: 0.1, kind: 'flash', startScale: 1 });
  }

  dust(position, color = 0x8da0aa, count = 8) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({
        map: this.glowWhite,
        color,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
        blending: THREE.NormalBlending,
      });
      const s = new THREE.Sprite(mat);
      s.position.set(position.x + rand(-0.4, 0.4), rand(0.03, 0.12), position.z + rand(-0.15, 0.15));
      s.scale.setScalar(rand(0.16, 0.38));
      this.add({
        object: s,
        vx: rand(-0.7, 0.7),
        vy: rand(0.3, 0.7),
        life: rand(0.3, 0.55),
        maxLife: 0.55,
        kind: 'dust',
      });
    }
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i];
      item.age += dt;
      const t = clamp(item.age / item.life, 0, 1);
      if (item.object) {
        if (item.vx !== undefined) {
          item.object.position.x += item.vx * dt;
          item.object.position.y += item.vy * dt;
          item.object.position.z += (item.vz || 0) * dt;
          item.vy -= (item.gravity || 0) * dt;
          const drag = Math.exp(-(item.drag || 0) * dt);
          item.vx *= drag;
          item.vy *= drag;
          item.vz *= drag;
        }
        if (item.kind === 'flash') {
          item.object.material.opacity = Math.pow(1 - t, 2);
          item.object.scale.setScalar((item.startScale || 1) * (1 + t * 0.7));
        } else if (item.kind === 'ring') {
          item.object.material.opacity = Math.pow(1 - t, 2);
          const s = 0.5 + (item.endScale || 1.3) * t;
          item.object.scale.setScalar(s);
        } else if (item.kind === 'slash') {
          item.object.material.opacity = Math.pow(1 - t, 1.6);
          item.object.rotation.z += (item.spin || 0) * dt;
          item.object.scale.multiplyScalar(1 + dt * 0.45);
        } else if (item.kind === 'dust') {
          item.object.material.opacity = 0.25 * (1 - t);
          item.object.scale.multiplyScalar(1 + dt * 0.35);
        } else {
          item.object.material.opacity = Math.pow(1 - t, 1.4);
        }
      }
      if (item.age >= item.life) {
        if (item.object) {
          this.scene.remove(item.object);
          if (item.object.isMesh) item.object.geometry?.dispose();
          item.object.material?.dispose?.();
        }
        this.items.splice(i, 1);
      }
    }
  }
}

export class Projectile {
  constructor(game, owner, move) {
    this.game = game;
    this.owner = owner;
    this.move = move;
    this.facing = owner.facing;
    this.x = owner.x + this.facing * 0.62;
    this.y = owner.y + (move.type === 'beam' ? 1.3 : 0.88);
    this.z = 0.15;
    this.vx = this.facing * move.projectileSpeed;
    this.life = move.projectileLife;
    this.damage = move.damage;
    this.radius = move.radius;
    this.hit = false;
    this.type = move.type;
    this.color = move.color || '#8ff8ff';
    this.mesh = new THREE.Group();
    this.buildMesh();
    game.scene.add(this.mesh);
    game.audio.magic();
  }

  buildMesh() {
    const color = new THREE.Color(this.color);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.game.fx.glowCyan,
        color,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    glow.scale.setScalar(this.type === 'beam' ? 0.7 : 1.05);
    this.mesh.add(glow);

    if (this.type === 'beam') {
      const core = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.09, 1.35, 8, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending }),
      );
      core.rotation.z = Math.PI / 2;
      core.scale.x = this.facing;
      this.mesh.add(core);
      const outer = new THREE.Mesh(
        new THREE.CylinderGeometry(0.09, 0.16, 1.55, 8, 1, true),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      outer.rotation.z = Math.PI / 2;
      this.mesh.add(outer);
    } else {
      const orb = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.17, 2),
        new THREE.MeshBasicMaterial({ color: 0xd6ffff, transparent: true, opacity: 0.95 }),
      );
      this.mesh.add(orb);
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.27, 1),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      this.mesh.add(shell);
    }
    this.mesh.position.set(this.x, this.y, this.z);
  }

  update(dt) {
    this.life -= dt;
    this.x += this.vx * dt;
    this.mesh.position.x = this.x;
    this.mesh.position.y = this.y + Math.sin(this.game.time * 10 + this.x) * 0.02;
    this.mesh.rotation.x += dt * 5;
    this.mesh.rotation.z += dt * 7 * this.facing;
    if (this.type === 'beam') {
      const trail = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.game.fx.glowPink,
          color: this.color,
          transparent: true,
          opacity: 0.4,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      trail.position.set(this.x - this.facing * 0.4, this.y, this.z);
      trail.scale.setScalar(0.5);
      this.game.fx.add({ object: trail, life: 0.12, maxLife: 0.12, kind: 'flash', startScale: 0.5 });
    }
    const target = this.game.fighters[1 - this.owner.index];
    if (!this.hit && target && !target.isKO) {
      const dx = Math.abs(target.x - this.x);
      const dy = Math.abs(target.y + 0.9 - this.y);
      if (dx < 0.47 + this.radius && dy < 0.9 + this.radius) {
        this.hit = true;
        target.takeHit(this.damage, this.owner, {
          hitstun: this.move.hitstun,
          blockstun: this.move.blockstun,
          knockback: 5.4,
          projectile: true,
          color: this.color,
          power: 1.1,
        });
        this.game.fx.spark(new THREE.Vector3(this.x, this.y, 0.3), new THREE.Color(this.color).getHex(), 18, 1.2);
        this.life = 0;
      }
    }
    if (Math.abs(this.x) > 8.2) this.life = 0;
    return this.life > 0;
  }

  destroy() {
    this.game.scene.remove(this.mesh);
    this.mesh.traverse((obj) => {
      if (obj.isMesh) {
        obj.geometry?.dispose();
        obj.material?.dispose?.();
      }
    });
  }
}
