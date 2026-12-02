import * as THREE from 'three';
import { glowTexture, particleTexture } from './arena/textures.js';

function ringTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(255,255,255,1)';
  ctx.lineWidth = 14;
  ctx.shadowColor = 'rgba(255,255,255,0.9)';
  ctx.shadowBlur = 26;
  ctx.beginPath();
  ctx.arc(128, 128, 92, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(128, 128, 114, 0, Math.PI * 2);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function slashTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.translate(128, 128);
  ctx.rotate(-0.6);
  const g = ctx.createLinearGradient(-120, 0, 120, 0);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(0.2, 'rgba(255,255,255,0.75)');
  g.addColorStop(0.5, 'rgba(255,255,255,1)');
  g.addColorStop(0.8, 'rgba(255,255,255,0.65)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = g;
  ctx.lineWidth = 18;
  ctx.shadowColor = 'rgba(255,255,255,0.9)';
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(0, 0, 100, -1.8, 1.2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 78, -1.6, 1.0);
  ctx.stroke();
  ctx.shadowBlur = 0;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function numberTexture(text, color) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.font = '700 88px "Arial Narrow", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0,0,0,0.8)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = color;
  ctx.fillText(text, 128, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.items = [];
    this.textures = {
      spark: particleTexture('spark'),
      snow: particleTexture('snow'),
      ring: ringTexture(),
      slash: slashTexture(),
      glow: glowTexture('rgba(255,255,255,0.95)')
    };
  }

  glowSprite(color, pos, size, opacity, life) {
    const mat = new THREE.SpriteMaterial({
      map: this.textures.glow,
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(pos);
    sprite.scale.set(size, size, 1);
    this.scene.add(sprite);
    const item = {
      object: sprite, t: 0, life,
      update(dt, self) {
        const p = self.t / self.life;
        sprite.scale.setScalar(size * (0.7 + p * 0.9));
        mat.opacity = opacity * (1 - p);
        if (p >= 1) self.dead = true;
      },
      dispose: () => { this.scene.remove(sprite); mat.dispose(); }
    };
    this.items.push(item);
    return item;
  }

  shockwave(pos, color, size = 1.2, life = 0.35, ring = false) {
    const mat = new THREE.SpriteMaterial({
      map: ring ? this.textures.ring : this.textures.ring,
      color,
      transparent: true,
      opacity: ring ? 0.9 : 0.8,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(pos);
    sprite.scale.set(size * 0.5, size * 0.5, 1);
    this.scene.add(sprite);
    const item = {
      object: sprite, t: 0, life,
      update(dt, self) {
        const p = self.t / self.life;
        sprite.scale.setScalar(size * (0.55 + p * 1.8));
        mat.opacity = (ring ? 0.85 : 0.7) * (1 - p) ** 1.5;
        if (p >= 1) self.dead = true;
      },
      dispose: () => { this.scene.remove(sprite); mat.dispose(); }
    };
    this.items.push(item);
    return item;
  }

  sparks(pos, color, count = 22, power = 1, direction = 0) {
    const positions = new Float32Array(count * 3);
    const velocities = [];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = pos.x;
      positions[i * 3 + 1] = pos.y;
      positions[i * 3 + 2] = pos.z;
      const angle = Math.random() * Math.PI * 2;
      const speed = (1.4 + Math.random() * 4.8) * power;
      velocities.push({
        x: Math.cos(angle) * speed + direction * 1.4 * power,
        y: Math.sin(angle) * speed * 0.85 + 1.5 * power,
        z: (Math.random() - 0.5) * 3.2 * power
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: (0.11 + power * 0.045),
      map: this.textures.spark,
      color,
      transparent: true,
      opacity: 1,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    const item = {
      object: points, t: 0, life: 0.45 + power * 0.12,
      update(dt, self) {
        const p = self.t / self.life;
        const arr = geo.attributes.position.array;
        for (let i = 0; i < count; i++) {
          velocities[i].y -= 12 * dt;
          arr[i * 3] += velocities[i].x * dt;
          arr[i * 3 + 1] += velocities[i].y * dt;
          arr[i * 3 + 2] += velocities[i].z * dt;
        }
        geo.attributes.position.needsUpdate = true;
        mat.opacity = 1 - p ** 2;
        if (p >= 1) self.dead = true;
      },
      dispose: () => { this.scene.remove(points); geo.dispose(); mat.dispose(); }
    };
    this.items.push(item);
    return item;
  }

  slash(pos, color, size = 1.2, angle = 0, flip = false, life = 0.24) {
    const mat = new THREE.SpriteMaterial({
      map: this.textures.slash,
      color,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      rotation: angle
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(pos);
    sprite.scale.set(size, size, 1);
    if (flip) sprite.scale.x *= -1;
    this.scene.add(sprite);
    const item = {
      object: sprite, t: 0, life,
      update(dt, self) {
        const p = self.t / self.life;
        sprite.scale.set(size * (0.7 + p * 1.1), size * (0.7 + p * 1.1), 1);
        mat.opacity = 0.95 * (1 - p) ** 1.4;
        if (p >= 1) self.dead = true;
      },
      dispose: () => { this.scene.remove(sprite); mat.dispose(); }
    };
    this.items.push(item);
    return item;
  }

  dust(pos, color = 0x8a7a66, count = 9, power = 1) {
    const positions = new Float32Array(count * 3);
    const velocities = [];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = pos.x + (Math.random() - 0.5) * 0.4;
      positions[i * 3 + 1] = pos.y + Math.random() * 0.1;
      positions[i * 3 + 2] = pos.z + (Math.random() - 0.5) * 0.3;
      velocities.push({
        x: (Math.random() - 0.5) * 2.2 * power,
        y: 0.5 + Math.random() * 1.6 * power,
        z: (Math.random() - 0.5) * 1.2
      });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.28, map: this.textures.snow, color,
      transparent: true, opacity: 0.5, depthWrite: false, sizeAttenuation: true
    });
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.scene.add(points);
    const item = {
      object: points, t: 0, life: 0.7,
      update(dt, self) {
        const p = self.t / self.life;
        const arr = geo.attributes.position.array;
        for (let i = 0; i < count; i++) {
          velocities[i].y -= 0.8 * dt;
          arr[i * 3] += velocities[i].x * dt;
          arr[i * 3 + 1] += velocities[i].y * dt;
          arr[i * 3 + 2] += velocities[i].z * dt;
        }
        geo.attributes.position.needsUpdate = true;
        mat.opacity = 0.55 * (1 - p);
        if (p >= 1) self.dead = true;
      },
      dispose: () => { this.scene.remove(points); geo.dispose(); mat.dispose(); }
    };
    this.items.push(item);
    return item;
  }

  trailPuff(pos, color, size = 0.32, life = 0.35) {
    const mat = new THREE.SpriteMaterial({
      map: this.textures.glow, color, transparent: true, opacity: 0.6,
      depthWrite: false, blending: THREE.AdditiveBlending
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(pos);
    sprite.position.x += (Math.random() - 0.5) * 0.2;
    sprite.position.y += (Math.random() - 0.5) * 0.2;
    sprite.scale.setScalar(size);
    this.scene.add(sprite);
    const item = {
      object: sprite, t: 0, life,
      update(dt, self) {
        const p = self.t / self.life;
        sprite.scale.setScalar(size * (0.6 + p * 1.4));
        mat.opacity = 0.55 * (1 - p);
        if (p >= 1) self.dead = true;
      },
      dispose: () => { this.scene.remove(sprite); mat.dispose(); }
    };
    this.items.push(item);
    return item;
  }

  damageNumber(pos, amount, color = '#ffffff', crit = false) {
    const text = crit ? `${Math.round(amount)}!` : `${Math.round(amount)}`;
    const tex = numberTexture(text, color);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false });
    const sprite = new THREE.Sprite(mat);
    sprite.position.copy(pos);
    sprite.position.y += 0.4;
    sprite.scale.set(1.2, 0.6, 1);
    this.scene.add(sprite);
    const item = {
      object: sprite, t: 0, life: 0.7,
      update(dt, self) {
        const p = self.t / self.life;
        sprite.position.y += dt * 1.3;
        sprite.position.x += dt * 0.3;
        mat.opacity = 1 - p ** 2;
        const s = 1.2 + p * 0.25;
        sprite.scale.set(s, s * 0.5, 1);
        if (p >= 1) self.dead = true;
      },
      dispose: () => { this.scene.remove(sprite); mat.dispose(); tex.dispose(); }
    };
    this.items.push(item);
    return item;
  }

  chargedOrb(pos, color, size = 0.34) {
    const group = new THREE.Group();
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    const core = new THREE.Mesh(new THREE.SphereGeometry(size * 0.45, 12, 10), coreMat);
    const glowMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false });
    const glow = new THREE.Mesh(new THREE.SphereGeometry(size, 12, 10), glowMat);
    group.add(core, glow);
    group.position.copy(pos);
    this.scene.add(group);
    const item = {
      object: group, t: 0, life: 0.35,
      update(dt, self) {
        const p = self.t / self.life;
        group.rotation.y += dt * 5;
        core.scale.setScalar(0.8 + p * 0.5);
        glow.scale.setScalar(0.7 + p * 0.8);
        coreMat.opacity = 0.95 * (1 - p);
        glowMat.opacity = 0.4 * (1 - p);
        if (p >= 1) self.dead = true;
      },
      dispose: () => {
        this.scene.remove(group);
        core.geometry.dispose(); glow.geometry.dispose();
        coreMat.dispose(); glowMat.dispose();
      }
    };
    this.items.push(item);
    return item;
  }

  lightning(pos, color = 0x8ff8ff, height = 6) {
    const segments = 8;
    const points = [];
    let x = pos.x;
    for (let i = 0; i <= segments; i++) {
      points.push(new THREE.Vector3(x, pos.y + (i / segments) * height, pos.z));
      x += (Math.random() - 0.5) * 0.8;
    }
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
    const line = new THREE.Line(geo, mat);
    this.scene.add(line);
    const item = {
      object: line, t: 0, life: 0.22,
      update(dt, self) {
        const p = self.t / self.life;
        mat.opacity = 0.8 * (1 - p);
        if (p >= 1) self.dead = true;
      },
      dispose: () => { this.scene.remove(line); geo.dispose(); mat.dispose(); }
    };
    this.items.push(item);
    return item;
  }

  update(dt) {
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i];
      item.t += dt;
      item.update(dt, item);
      if (item.dead) {
        item.dispose();
        this.items.splice(i, 1);
      }
    }
  }

  clear() {
    for (const item of this.items) item.dispose();
    this.items.length = 0;
  }

  dispose() {
    this.clear();
    for (const tex of Object.values(this.textures)) tex.dispose();
  }
}
