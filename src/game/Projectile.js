import * as THREE from 'three';

/**
 * A single travelling special attack. Projectiles are deliberately physical
 * objects so they can clash with each other, be jumped, or be guarded.
 */
export class Projectile {
  constructor(scene, owner, move, start, direction, effects) {
    this.scene = scene;
    this.owner = owner;
    this.move = move;
    this.data = owner.data.projectile;
    this.direction = direction;
    this.effects = effects;
    this.position = start.clone();
    this.radius = this.data.radius || 0.4;
    this.damage = move.damage || this.data.damage || 16;
    this.slow = this.data.slow || 0;
    this.speed = this.data.speed || 10;
    this.life = 2.2;
    this.dead = false;
    this.t = 0;
    this.trailTimer = 0;
    this.hitOnce = false;
    this.kind = owner.data.id;
    this.build();
  }

  build() {
    const group = new THREE.Group();
    this.group = group;
    const color = this.data.color;
    const color2 = this.data.secondary || 0xffffff;

    const glowMat = new THREE.SpriteMaterial({
      map: this.effects.textures.glow,
      color,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const glow = new THREE.Sprite(glowMat);
    glow.scale.setScalar(this.radius * 5.5);
    group.add(glow);
    this.glow = glow;
    this.glowMat = glowMat;

    if (this.kind === 'frost') {
      const coreMat = new THREE.MeshBasicMaterial({ color: color2, transparent: true, opacity: 0.95, depthWrite: false });
      const shard = new THREE.Mesh(new THREE.ConeGeometry(this.radius * 0.5, this.radius * 3.2, 5), coreMat);
      shard.rotation.z = this.direction > 0 ? -Math.PI / 2 : Math.PI / 2;
      shard.position.x = 0;
      group.add(shard);
      this.core = shard;
      const sideMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
      const side = new THREE.Mesh(new THREE.ConeGeometry(this.radius * 0.95, this.radius * 4.0, 5), sideMat);
      side.rotation.z = shard.rotation.z;
      group.add(side);
      this.coreMat = coreMat;
      this.sideMat = sideMat;
    } else if (this.kind === 'sol') {
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.98, depthWrite: false });
      const core = new THREE.Mesh(new THREE.SphereGeometry(this.radius * 0.55, 12, 10), coreMat);
      group.add(core);
      const ringMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(this.radius * 1.35, this.radius * 0.2, 6, 20), ringMat);
      ring.rotation.y = Math.PI / 2;
      group.add(ring);
      this.core = core;
      this.coreMat = coreMat;
      this.sideMat = ringMat;
      this.ring = ring;
    } else {
      const coreMat = new THREE.MeshBasicMaterial({ color: color2, transparent: true, opacity: 0.98, depthWrite: false });
      const core = new THREE.Mesh(new THREE.SphereGeometry(this.radius * 0.55, 12, 10), coreMat);
      group.add(core);
      const shellMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false });
      const shell = new THREE.Mesh(new THREE.SphereGeometry(this.radius, 12, 10), shellMat);
      group.add(shell);
      this.core = core;
      this.coreMat = coreMat;
      this.sideMat = shellMat;
      this.shell = shell;
    }

    const light = new THREE.PointLight(color, 16, 5.5, 2);
    group.add(light);
    this.light = light;

    group.position.copy(this.position);
    this.scene.add(group);
  }

  update(dt) {
    if (this.dead) return;
    this.t += dt;
    this.life -= dt;
    const speed = this.speed * this.direction;
    this.position.x += speed * dt;
    this.position.y += Math.sin(this.t * 14) * 0.0015;
    this.group.position.copy(this.position);
    this.group.rotation.x += dt * 7;
    if (this.ring) this.ring.rotation.z += dt * 12;
    if (this.shell) this.shell.scale.setScalar(1 + Math.sin(this.t * 22) * 0.08);
    this.glow.scale.setScalar(this.radius * (5.5 + Math.sin(this.t * 20) * 0.5));

    this.trailTimer -= dt;
    if (this.trailTimer <= 0) {
      this.trailTimer = 0.035;
      this.effects.trailPuff(new THREE.Vector3(this.position.x - this.direction * 0.2, this.position.y + (Math.random() - 0.5) * 0.15, this.position.z), this.data.color, this.radius * 1.1, 0.3);
    }

    if (this.life <= 0 || Math.abs(this.position.x) > 14) this.destroy(false);
  }

  destroy(withEffect = true) {
    if (this.dead) return;
    this.dead = true;
    if (withEffect) {
      this.effects.sparks(this.position, this.data.color, 18, 1.3, this.direction);
      this.effects.shockwave(this.position, this.data.color, this.radius * 4, 0.3);
    }
    this.scene.remove(this.group);
    this.group.traverse((obj) => {
      if (obj.isMesh) obj.geometry?.dispose?.();
    });
    for (const mat of [this.glowMat, this.coreMat, this.sideMat]) mat?.dispose?.();
    this.light?.dispose?.();
  }
}
