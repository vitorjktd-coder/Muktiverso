import * as THREE from 'three';
import { mesh, box, cylinder, sphere, torus, createMaterial, seeded, mesh as addMesh } from '../model/rigUtils.js';
import { skyTexture, groundTexture, signTexture, kanjiTexture, glowTexture, particleTexture, bannerTexture } from './textures.js';
import { buildThemeProps } from './themeProps.js';

const UP = new THREE.Vector3(0, 1, 0);

export class Arena {
  constructor(scene, data, quality = 'high') {
    this.scene = scene;
    this.data = data;
    this.theme = data.theme;
    this.quality = quality;
    this.root = new THREE.Group();
    this.root.name = `arena-${data.id}`;
    this.scene.add(this.root);
    this.materialCache = new Map();
    this.materials = [];
    this.textures = [];
    this.animated = [];
    this.tweens = [];
    this.time = 0;
    this.rng = seeded(data.id.split('').reduce((a, c) => a + c.charCodeAt(0), 7));
    this.disposables = [];

    scene.fog = new THREE.Fog(this.theme.fog, this.theme.fogNear, this.theme.fogFar);

    this.buildLights();
    this.buildSky();
    this.buildGround();
    this.buildEdge();
    buildThemeProps(this);
    this.buildParticles();
  }

  mat(name, color, options = {}) {
    if (this.materialCache.has(name)) return this.materialCache.get(name);
    const material = createMaterial(color, options);
    this.materialCache.set(name, material);
    this.materials.push(material);
    return material;
  }

  emissive(name, color, intensity = 1.6, options = {}) {
    const key = `emissive-${name}-${color}`;
    if (this.materialCache.has(key)) return this.materialCache.get(key);
    const material = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: intensity,
      roughness: options.roughness ?? 0.35,
      metalness: options.metalness ?? 0.2,
      transparent: options.transparent ?? false,
      opacity: options.opacity ?? 1
    });
    this.materialCache.set(key, material);
    this.materials.push(material);
    return material;
  }

  tex(texture) {
    this.textures.push(texture);
    return texture;
  }

  addBox(size, pos, material, rotation = [0, 0, 0], parent = this.root, cast = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), material);
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.set(rotation[0], rotation[1], rotation[2]);
    m.castShadow = cast;
    m.receiveShadow = cast;
    parent.add(m);
    this.disposables.push(m.geometry);
    return m;
  }

  addCylinder(rTop, rBottom, height, pos, material, rotation = [0, 0, 0], segments = 12, parent = this.root, cast = true) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, height, segments), material);
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.set(rotation[0], rotation[1], rotation[2]);
    m.castShadow = cast;
    m.receiveShadow = cast;
    parent.add(m);
    this.disposables.push(m.geometry);
    return m;
  }

  addSphere(radius, pos, material, scale = [1, 1, 1], parent = this.root) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 12), material);
    m.position.set(pos[0], pos[1], pos[2]);
    m.scale.set(scale[0], scale[1], scale[2]);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    this.disposables.push(m.geometry);
    return m;
  }

  addPlane(size, pos, material, rotation = [0, 0, 0], parent = this.root) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(size[0], size[1]), material);
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.set(rotation[0], rotation[1], rotation[2]);
    parent.add(m);
    this.disposables.push(m.geometry);
    return m;
  }

  addBillboard(texture, pos, size, color = 0xffffff, opacity = 1, additive = true) {
    const material = new THREE.SpriteMaterial({
      map: texture,
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending
    });
    this.materials.push(material);
    const sprite = new THREE.Sprite(material);
    sprite.position.set(pos[0], pos[1], pos[2]);
    sprite.scale.set(size, size, 1);
    this.root.add(sprite);
    return sprite;
  }

  addGlow(pos, color, size = 2, opacity = 0.7) {
    const texture = this.tex(glowTexture(color));
    return this.addBillboard(texture, pos, size, 0xffffff, opacity, true);
  }

  addSign(text, pos, size, color = '#29f2ff', sub = '', rotationY = 0, opacity = 0.95) {
    const texture = this.tex(signTexture(text, color, sub));
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    this.materials.push(material);
    const plane = this.addPlane(size, pos, material, [0, rotationY, 0]);
    plane.renderOrder = 2;
    return plane;
  }

  addKanji(glyph, pos, size, color = '#ff2e7e', rotationY = 0) {
    const texture = this.tex(kanjiTexture(glyph, color));
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false
    });
    this.materials.push(material);
    return this.addPlane(size, pos, material, [0, rotationY, 0]);
  }

  addBanner(text, pos, size, bg = '#791229', fg = '#f1dfb8', rotationY = 0) {
    const texture = this.tex(bannerTexture(text, bg, fg));
    const material = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.9, side: THREE.DoubleSide });
    this.materials.push(material);
    return this.addPlane(size, pos, material, [0, rotationY, 0]);
  }

  addCrowd(count = 26, rowZ = -6.7, baseY = 0.85, spread = 9.5, color = 0x0a0c12, yJitter = 0.5) {
    const bodyGeo = new THREE.CapsuleGeometry(0.2, 0.62, 3, 7);
    const headGeo = new THREE.SphereGeometry(0.16, 8, 6);
    const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0.02 });
    const headMat = new THREE.MeshStandardMaterial({ color: color, roughness: 0.9 });
    this.materials.push(bodyMat, headMat);
    const bodies = new THREE.InstancedMesh(bodyGeo, bodyMat, count);
    const heads = new THREE.InstancedMesh(headGeo, headMat, count);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const x = (this.rng() - 0.5) * spread * 2;
      const z = rowZ + (this.rng() - 0.5) * 1.2;
      const h = 0.85 + this.rng() * yJitter;
      dummy.position.set(x, baseY * h, z);
      dummy.rotation.set(0, (this.rng() - 0.5) * 0.5, 0);
      dummy.scale.setScalar(0.8 + this.rng() * 0.35);
      dummy.updateMatrix();
      bodies.setMatrixAt(i, dummy.matrix);
      dummy.position.y += 0.52 * h;
      dummy.scale.multiplyScalar(0.9);
      dummy.updateMatrix();
      heads.setMatrixAt(i, dummy.matrix);
    }
    bodies.instanceMatrix.needsUpdate = true;
    heads.instanceMatrix.needsUpdate = true;
    bodies.frustumCulled = false;
    heads.frustumCulled = false;
    this.root.add(bodies, heads);
    this.disposables.push(bodyGeo, headGeo);
    return { bodies, heads };
  }

  addPointLight(pos, color, intensity = 10, distance = 12, decay = 2) {
    const light = new THREE.PointLight(color, intensity, distance, decay);
    light.position.set(pos[0], pos[1], pos[2]);
    this.root.add(light);
    return light;
  }

  buildLights() {
    const t = this.theme;
    const hemi = new THREE.HemisphereLight(t.hemiSky, t.hemiGround, 0.75);
    this.root.add(hemi);

    const key = new THREE.DirectionalLight(t.key, t.keyIntensity);
    key.position.set(4.5, 10, 7);
    key.target.position.set(0, 1, 0);
    key.castShadow = true;
    const mapSize = this.quality === 'low' ? 512 : 1024;
    key.shadow.mapSize.set(mapSize, mapSize);
    key.shadow.camera.left = -11;
    key.shadow.camera.right = 11;
    key.shadow.camera.top = 11;
    key.shadow.camera.bottom = -7;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 30;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.035;
    this.root.add(key, key.target);
    this.keyLight = key;

    const rim = new THREE.DirectionalLight(t.rim, t.rimIntensity);
    rim.position.set(-7, 6, -8);
    rim.target.position.set(0, 1.2, 0);
    this.root.add(rim, rim.target);

    const fill = new THREE.PointLight(t.fill, 18, 26, 2);
    fill.position.set(3, 3.5, 6);
    this.root.add(fill);

    const stage = new THREE.SpotLight(0xffffff, 55, 30, 0.62, 0.9, 1.6);
    stage.position.set(0, 12, 4);
    stage.target.position.set(0, 0, 0);
    this.root.add(stage, stage.target);
  }

  buildSky() {
    const t = this.theme;
    const stops = {
      neon: [[0, '#01030a'], [0.38, '#071329'], [0.61, '#14213d'], [0.78, '#2a0b27'], [1, '#09050d']],
      foundry: [[0, '#160806'], [0.3, '#45130b'], [0.55, '#942f14'], [0.75, '#e07a2f'], [1, '#1b0a06']],
      glacier: [[0, '#01040c'], [0.32, '#06203c'], [0.58, '#0d4e6b'], [0.78, '#2b7a88'], [1, '#07121c']],
      garden: [[0, '#081316'], [0.3, '#1e3b34'], [0.56, '#587644'], [0.78, '#c99a5e'], [1, '#1b1b12']]
    }[this.data.id] || [[0, '#05070d'], [1, '#05070d']];

    const glow = {
      neon: [390, 330, 190, 'rgba(60,200,255,0.32)'],
      foundry: [380, 350, 230, 'rgba(255,120,40,0.5)'],
      glacier: [400, 300, 200, 'rgba(120,230,255,0.32)'],
      garden: [380, 340, 210, 'rgba(255,190,100,0.38)']
    }[this.data.id];

    const map = this.tex(skyTexture(stops, this.data.id === 'neon' || this.data.id === 'glacier' ? 110 : 0, glow));
    const mat = new THREE.MeshBasicMaterial({ map, depthWrite: false, fog: false, toneMapped: false });
    this.materials.push(mat);
    const sky = this.addPlane([80, 48], [0, 13, -34], mat, [0, 0, 0]);
    sky.renderOrder = -20;

    // Moon / sun disc
    if (this.data.id === 'neon') {
      this.addBillboard(this.tex(glowTexture('rgba(180,245,255,0.9)')), [-10, 11.5, -26], 7, 0xffffff, 0.8, true);
      const moonTex = this.tex(glowTexture('rgba(235,255,255,1)'));
      this.addBillboard(moonTex, [-10, 11.5, -25.9], 2.2, 0xe8ffff, 0.95, false);
    } else if (this.data.id === 'foundry') {
      this.addBillboard(this.tex(glowTexture('rgba(255,210,130,0.95)')), [8, 8.2, -27], 12, 0xffc477, 0.55, true);
      this.addBillboard(this.tex(glowTexture('rgba(255,245,210,1)')), [8, 8.2, -26.9], 4.2, 0xffe0a0, 0.9, false);
    } else if (this.data.id === 'glacier') {
      this.addBillboard(this.tex(glowTexture('rgba(200,250,255,0.95)')), [-8, 10.8, -27], 8, 0xd8fbff, 0.55, true);
      this.addBillboard(this.tex(glowTexture('rgba(255,255,255,1)')), [-8, 10.8, -26.9], 2.6, 0xffffff, 0.9, false);
    } else {
      this.addBillboard(this.tex(glowTexture('rgba(255,225,160,0.9)')), [9, 8.8, -28], 14, 0xffd28a, 0.52, true);
      this.addBillboard(this.tex(glowTexture('rgba(255,250,225,1)')), [9, 8.8, -27.9], 4.6, 0xfff2c2, 0.85, false);
    }
  }

  buildGround() {
    const t = this.theme;
    const map = this.tex(groundTexture(t.groundPattern, t.floor, t.floorAccent));
    this.floorMaterial = new THREE.MeshStandardMaterial({
      map,
      color: 0xffffff,
      roughness: 0.48,
      metalness: 0.28
    });
    this.materials.push(this.floorMaterial);
    this.addBox([32, 0.8, 18], [0, -0.4, 0], this.floorMaterial, [0, 0, 0]);

    // dark lower slab for a raised-ring silhouette
    const lower = this.mat('lowerSlab', 0x070a0f, { roughness: 0.9, metalness: 0.25 });
    this.addBox([34, 1.3, 20], [0, -1.15, 0], lower, [0, 0, 0]);

    // foreground apron & steps
    const stepMat = this.mat('stepStone', t.floorAccent, { roughness: 0.72, metalness: 0.2 });
    this.addBox([34, 0.32, 1.8], [0, -0.16, 9.9], stepMat);
    this.addBox([34, 0.55, 1.1], [0, -0.38, 11.2], stepMat);
    this.addBox([34, 0.8, 0.7], [0, -0.6, 12.2], this.mat('stepDark', 0x06080c, { roughness: 0.9 }));

    // thin emissive ring around the stage top
    const ringColor = new THREE.Color(t.emissive);
    const edgeMat = new THREE.MeshStandardMaterial({
      color: ringColor,
      emissive: ringColor,
      emissiveIntensity: 2.6,
      roughness: 0.3,
      metalness: 0.4
    });
    this.materials.push(edgeMat);
    this.addBox([19.4, 0.035, 0.08], [0, 0.018, 6.4], edgeMat);
    this.addBox([19.4, 0.035, 0.08], [0, 0.018, -6.4], edgeMat);
    this.addBox([0.08, 0.035, 12.8], [-9.7, 0.018, 0], edgeMat);
    this.addBox([0.08, 0.035, 12.8], [9.7, 0.018, 0], edgeMat);

    // central lit seal
    const seal = new THREE.Mesh(
      new THREE.RingGeometry(2.9, 3.04, 64),
      new THREE.MeshBasicMaterial({ color: t.emissive, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    seal.rotation.x = -Math.PI / 2;
    seal.position.y = 0.016;
    this.root.add(seal);
    this.disposables.push(seal.geometry);

    this.addKanji(this.data.id === 'foundry' ? '鋼' : this.data.id === 'glacier' ? '氷' : this.data.id === 'garden' ? '和' : '雷', [0, 0.018, 0], 4.0, '#' + t.emissive.toString(16).padStart(6, '0'), 0).rotation.x = -Math.PI / 2;
    const last = this.root.children[this.root.children.length - 1];
    if (last?.isMesh) {
      last.rotation.x = -Math.PI / 2;
      last.material.opacity = 0.09;
    }
  }

  buildEdge() {
    const t = this.theme;
    const postMat = this.mat('edgePosts', t.floorAccent, { roughness: 0.55, metalness: 0.55 });
    const glowMat = this.emissive('edgeGlow', t.emissive, 2.2, { roughness: 0.4, metalness: 0.4 });
    for (const side of [-1, 1]) {
      for (let i = -3; i <= 3; i++) {
        const x = side * 9.72;
        const z = i * 2.0;
        this.addBox([0.18, 0.55, 0.18], [x, 0.27, z], postMat);
        this.addBox([0.12, 0.08, 0.12], [x, 0.55, z], glowMat);
      }
    }
  }

  buildParticles() {
    const kind = this.theme.particle;
    if (kind === 'rain') this.buildRain();
    else if (kind === 'snow') this.buildSnow();
    else if (kind === 'embers') this.buildEmbers();
    else if (kind === 'petals') this.buildPetals();
  }

  buildRain() {
    const count = this.quality === 'low' ? 90 : 150;
    const positions = new Float32Array(count * 6);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const x = (this.rng() - 0.5) * 34;
      const y = this.rng() * 16;
      const z = -8 + this.rng() * 15;
      positions[i * 6] = x;
      positions[i * 6 + 1] = y;
      positions[i * 6 + 2] = z;
      positions[i * 6 + 3] = x - 0.03;
      positions[i * 6 + 4] = y + 0.6;
      positions[i * 6 + 5] = z;
      speeds[i] = 14 + this.rng() * 10;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({ color: 0x8fd8ff, transparent: true, opacity: 0.24, depthWrite: false });
    this.materials.push(mat);
    const lines = new THREE.LineSegments(geo, mat);
    lines.frustumCulled = false;
    this.root.add(lines);
    this.disposables.push(geo);
    this.animated.push((dt) => {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        arr[i * 6 + 1] -= speeds[i] * dt;
        arr[i * 6 + 4] -= speeds[i] * dt;
        if (arr[i * 6 + 1] < -0.2) {
          const x = (this.rng() - 0.5) * 34;
          const y = 12 + this.rng() * 6;
          const z = -8 + this.rng() * 15;
          arr[i * 6] = x;
          arr[i * 6 + 1] = y;
          arr[i * 6 + 2] = z;
          arr[i * 6 + 3] = x - 0.03;
          arr[i * 6 + 4] = y + 0.6;
          arr[i * 6 + 5] = z;
        }
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  buildSnow() {
    const count = this.quality === 'low' ? 120 : 220;
    const positions = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    const phase = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (this.rng() - 0.5) * 34;
      positions[i * 3 + 1] = this.rng() * 14;
      positions[i * 3 + 2] = -8 + this.rng() * 15;
      speed[i] = 0.7 + this.rng() * 1.4;
      phase[i] = this.rng() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const tex = this.tex(particleTexture('snow'));
    const mat = new THREE.PointsMaterial({ size: 0.16, map: tex, transparent: true, opacity: 0.7, depthWrite: false, color: 0xdffaff, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    this.materials.push(mat);
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.root.add(points);
    this.disposables.push(geo);
    this.animated.push((dt) => {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] -= speed[i] * dt;
        arr[i * 3] += Math.sin(this.time * 0.7 + phase[i]) * 0.12 * dt;
        if (arr[i * 3 + 1] < 0) {
          arr[i * 3 + 1] = 13 + this.rng() * 3;
          arr[i * 3] = (this.rng() - 0.5) * 34;
        }
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  buildEmbers() {
    const count = this.quality === 'low' ? 80 : 140;
    const positions = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    const phase = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (this.rng() - 0.5) * 30;
      positions[i * 3 + 1] = this.rng() * 10;
      positions[i * 3 + 2] = -6 + this.rng() * 12;
      speed[i] = 0.4 + this.rng() * 1.2;
      phase[i] = this.rng() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const tex = this.tex(particleTexture('spark'));
    const mat = new THREE.PointsMaterial({ size: 0.2, map: tex, transparent: true, opacity: 0.8, depthWrite: false, color: 0xffa040, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    this.materials.push(mat);
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.root.add(points);
    this.disposables.push(geo);
    this.animated.push((dt) => {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] += speed[i] * dt;
        arr[i * 3] += Math.sin(this.time * 1.5 + phase[i]) * 0.3 * dt;
        if (arr[i * 3 + 1] > 11) {
          arr[i * 3 + 1] = 0;
          arr[i * 3] = (this.rng() - 0.5) * 30;
        }
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  buildPetals() {
    const count = this.quality === 'low' ? 80 : 130;
    const positions = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    const phase = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (this.rng() - 0.5) * 32;
      positions[i * 3 + 1] = this.rng() * 13;
      positions[i * 3 + 2] = -8 + this.rng() * 15;
      speed[i] = 0.35 + this.rng() * 0.7;
      phase[i] = this.rng() * Math.PI * 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const tex = this.tex(particleTexture('petal'));
    const mat = new THREE.PointsMaterial({ size: 0.19, map: tex, transparent: true, opacity: 0.85, depthWrite: false, color: 0xffb4ce, blending: THREE.NormalBlending, sizeAttenuation: true });
    this.materials.push(mat);
    const points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    this.root.add(points);
    this.disposables.push(geo);
    this.animated.push((dt) => {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] -= speed[i] * dt;
        arr[i * 3] += Math.sin(this.time * 1.1 + phase[i]) * 0.4 * dt + 0.12 * dt;
        if (arr[i * 3 + 1] < 0.05) {
          arr[i * 3 + 1] = 12 + this.rng() * 3;
          arr[i * 3] = (this.rng() - 0.5) * 32;
        }
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  update(dt) {
    this.time += dt;
    for (const fn of this.animated) fn(dt);
  }

  dispose() {
    this.scene.remove(this.root);
    this.root.traverse((obj) => {
      if (obj.isMesh) obj.geometry?.dispose?.();
    });
    for (const mat of this.materials) {
      if (mat.map) mat.map.dispose?.();
      mat.dispose?.();
    }
    for (const tex of this.textures) tex.dispose?.();
    this.scene.fog = null;
  }
}
