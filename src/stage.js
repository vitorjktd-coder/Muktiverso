import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { makeFloorTexture, makeGlowTexture, rand } from './utils.js';

function makeBackTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#090f16');
  grad.addColorStop(0.55, '#101d25');
  grad.addColorStop(1, '#162a33');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  ctx.strokeStyle = 'rgba(92, 220, 230, 0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 193, 92, 0.22)';
  ctx.strokeRect(30, 30, 964, 452);

  ctx.fillStyle = 'rgba(118, 238, 242, 0.065)';
  ctx.font = '700 128px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('07', 512, 360);

  ctx.font = '600 20px monospace';
  ctx.fillStyle = 'rgba(142, 234, 240, 0.26)';
  ctx.letterSpacing = '4px';
  ctx.fillText('TEST ARENA // 07', 512, 438);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Stage {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.buildLighting();
    this.buildEnvironment();
    this.buildFloor();
    this.buildBounds();
    this.buildMotes();
  }

  buildLighting() {
    const scene = this.scene;
    scene.background = new THREE.Color(0x060b11);
    scene.fog = new THREE.FogExp2(0x060b11, 0.028);

    const hemi = new THREE.HemisphereLight(0xbfeaff, 0x1a1113, 1.1);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xffe1c4, 2.5);
    key.position.set(4.5, 8.5, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -9;
    key.shadow.camera.right = 9;
    key.shadow.camera.top = 7;
    key.shadow.camera.bottom = -2;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 28;
    key.shadow.bias = -0.0007;
    scene.add(key);
    this.keyLight = key;

    const cyan = new THREE.DirectionalLight(0x4be4ff, 2.1);
    cyan.position.set(-6, 4, -5);
    scene.add(cyan);

    const magenta = new THREE.PointLight(0xff4f85, 18, 14, 2);
    magenta.position.set(5.2, 2.4, 3.2);
    scene.add(magenta);

    const warm = new THREE.PointLight(0xffb45e, 14, 13, 2);
    warm.position.set(-5, 2.8, 3.8);
    scene.add(warm);

    const topA = new THREE.SpotLight(0x8ef7ff, 45, 16, Math.PI / 7, 0.75, 1.6);
    topA.position.set(-4.5, 8.6, 2.2);
    topA.target.position.set(-3.2, 0, 0);
    scene.add(topA, topA.target);

    const topB = new THREE.SpotLight(0xff7e9e, 38, 16, Math.PI / 7, 0.8, 1.6);
    topB.position.set(4.5, 8.6, 2.2);
    topB.target.position.set(3.2, 0, 0);
    scene.add(topB, topB.target);
  }

  buildEnvironment() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new RoomEnvironment();
    const env = pmrem.fromScene(envScene, 0.06).texture;
    this.scene.environment = env;
    this.scene.environmentIntensity = 0.75;
    pmrem.dispose();
  }

  buildFloor() {
    const floorGeo = new THREE.PlaneGeometry(30, 26);
    const floorMat = new THREE.MeshStandardMaterial({
      map: makeFloorTexture(),
      color: 0xaebfc8,
      roughness: 0.48,
      metalness: 0.32,
      envMapIntensity: 0.9,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.006;
    floor.receiveShadow = true;
    this.group.add(floor);

    const rear = new THREE.Mesh(
      new THREE.PlaneGeometry(32, 13),
      new THREE.MeshStandardMaterial({
        map: makeBackTexture(),
        color: 0x869ba7,
        roughness: 0.88,
        metalness: 0.1,
      }),
    );
    rear.position.set(0, 6.2, -9);
    this.group.add(rear);

    const horizon = new THREE.Mesh(
      new THREE.PlaneGeometry(60, 18),
      new THREE.MeshBasicMaterial({ color: 0x081219, fog: true }),
    );
    horizon.position.set(0, 7, -18);
    this.group.add(horizon);

    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 0.08),
      new THREE.MeshBasicMaterial({
        color: 0x74efff,
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    glow.rotation.x = -Math.PI / 2;
    glow.position.set(0, 0.012, -7.9);
    this.group.add(glow);

    const stageLine = new THREE.Mesh(
      new THREE.PlaneGeometry(17, 0.03),
      new THREE.MeshBasicMaterial({ color: 0xffcf80, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending }),
    );
    stageLine.rotation.x = -Math.PI / 2;
    stageLine.position.set(0, 0.016, 0.2);
    this.group.add(stageLine);
  }

  buildBounds() {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x272b31,
      metalness: 0.7,
      roughness: 0.4,
    });
    const neon = new THREE.MeshBasicMaterial({
      color: 0x66e6f5,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
    });
    const warm = new THREE.MeshBasicMaterial({
      color: 0xffae62,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    for (const side of [-1, 1]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 3.2, 0.16), mat);
      post.position.set(side * 7.22, 1.6, -0.25);
      post.castShadow = true;
      this.group.add(post);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.035, 2.7, 0.18), side < 0 ? neon : warm);
      strip.position.set(side * 7.13, 1.65, -0.25);
      this.group.add(strip);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.55), mat);
      cap.position.set(side * 7.22, 3.2, -0.25);
      this.group.add(cap);
    }

    const beamMat = new THREE.MeshBasicMaterial({ color: 0x8bf4ff, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending });
    for (let i = 0; i < 5; i++) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 5.4), beamMat);
      beam.position.set(-6 + i * 3, 5.4, -3.2);
      beam.rotation.x = 0.18;
      this.group.add(beam);
    }
  }

  buildMotes() {
    const count = 170;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = rand(-9, 9);
      positions[i * 3 + 1] = rand(0.2, 6.5);
      positions[i * 3 + 2] = rand(-7, 6);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.PointsMaterial({
      color: 0x9eeff7,
      size: 0.025,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    this.motes = new THREE.Points(geo, mat);
    this.group.add(this.motes);
  }

  update(dt, t) {
    if (this.motes) {
      this.motes.rotation.y += dt * 0.012;
      const arr = this.motes.geometry.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        arr[i + 1] += Math.sin(t * 0.3 + i) * dt * 0.03;
        if (arr[i + 1] > 6.6) arr[i + 1] = 0.2;
      }
      this.motes.geometry.attributes.position.needsUpdate = true;
    }
  }
}
