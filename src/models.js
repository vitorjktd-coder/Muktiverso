import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clamp, damp, makeGlowTexture } from './utils.js';

const UP = new THREE.Vector3(0, 1, 0);

export function loadGLB(url, onProgress) {
  const loader = new GLTFLoader();
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      resolve,
      (event) => {
        if (onProgress && event.total) onProgress(event.loaded / event.total);
      },
      reject,
    );
  });
}

const BONE_MAP = {
  chun: {
    spine: ['spine_01_152', 'spine_02_151', 'spine_03_150', 'spine_04_149'],
    neck: ['neck_01_131', 'neck_02_130'],
    head: 'head_129',
    armL: ['upperarm_l_30', 'lowerarm_l_25', 'hand_l_19'],
    armR: ['upperarm_r_63', 'lowerarm_r_58', 'hand_r_52'],
    legL: ['thigh_l_163', 'calf_l_159', 'foot_l_156'],
    legR: ['thigh_r_174', 'calf_r_170', 'foot_r_167'],
  },
  '2b': {
    spine: ['DEF-spine003_nier1_rig', 'DEF-spine004_nier1_rig', 'DEF-spine005_nier1_rig'],
    neck: ['neck_nier1_rig'],
    head: 'head_nier1_rig',
    armL: ['DEF-upper_armL_nier1_rig', 'DEF-forearmL_nier1_rig', 'DEF-handL_nier1_rig'],
    armR: ['DEF-upper_armR_nier1_rig', 'DEF-forearmR_nier1_rig', 'DEF-handR_nier1_rig'],
    legL: ['DEF-thighL_nier1_rig', 'DEF-shinL_nier1_rig', 'DEF-footL_nier1_rig'],
    legR: ['DEF-thighR_nier1_rig', 'DEF-shinR_nier1_rig', 'DEF-footR_nier1_rig'],
  },
};

function tuneMaterial(material) {
  const mats = Array.isArray(material) ? material : [material];
  mats.forEach((mat) => {
    if (!mat) return;
    mat.envMapIntensity = 1.45;
    if (mat.map) {
      mat.map.anisotropy = 8;
      mat.map.colorSpace = THREE.SRGBColorSpace;
    }
    if (mat.roughness !== undefined) mat.roughness = Math.max(0.25, Math.min(1, mat.roughness));
    mat.needsUpdate = true;
  });
}

function createSword() {
  const group = new THREE.Group();
  group.name = 'procedural_blade';
  const steel = new THREE.MeshStandardMaterial({
    color: 0xaab6c0,
    metalness: 0.9,
    roughness: 0.26,
    emissive: 0x526774,
    emissiveIntensity: 0.12,
  });
  const edge = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.52 });
  const grip = new THREE.MeshStandardMaterial({ color: 0x16171c, metalness: 0.4, roughness: 0.72 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xc6a45c, metalness: 0.75, roughness: 0.4 });

  const blade = new THREE.Mesh(new THREE.BoxGeometry(0.045, 1.08, 0.015), steel);
  blade.position.y = 0.75;
  blade.castShadow = true;
  group.add(blade);

  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.033, 0.16, 4), steel);
  tip.position.y = 1.37;
  tip.rotation.z = Math.PI;
  group.add(tip);

  const line = new THREE.Mesh(new THREE.PlaneGeometry(0.012, 1.07), edge);
  line.position.set(0.028, 0.75, 0.012);
  group.add(line);

  const guard = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.035, 0.06), gold);
  guard.position.y = 0.18;
  group.add(guard);

  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.28, 8), grip);
  handle.position.y = 0.03;
  group.add(handle);

  const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), gold);
  pommel.position.y = -0.13;
  group.add(pommel);

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture('#dff6ff'),
      color: 0x9eeaff,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  glow.scale.setScalar(0.2);
  glow.position.y = 0.85;
  group.add(glow);

  group.visible = false;
  return group;
}

function createPod() {
  const group = new THREE.Group();
  group.name = 'pod_042';
  const shell = new THREE.MeshStandardMaterial({ color: 0xb8b5aa, metalness: 0.6, roughness: 0.4 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x16171b, metalness: 0.7, roughness: 0.4 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff5577 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.19, 0.2), shell);
  body.castShadow = true;
  group.add(body);
  const band = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.035, 0.215), dark);
  group.add(band);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 12), eyeMat);
  eye.position.set(0.02, 0, 0.105);
  group.add(eye);
  const wingGeo = new THREE.BoxGeometry(0.16, 0.03, 0.07);
  const wl = new THREE.Mesh(wingGeo, shell);
  wl.position.set(-0.18, 0.03, 0);
  wl.rotation.z = 0.25;
  group.add(wl);
  const wr = wl.clone();
  wr.position.x = 0.18;
  wr.rotation.z = -0.25;
  group.add(wr);
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTexture('#ff6688'),
      color: 0xff7799,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  glow.scale.setScalar(0.42);
  glow.position.z = 0.1;
  group.add(glow);
  return group;
}

export class FighterModel {
  constructor(def, gltf) {
    this.def = def;
    this.gltf = gltf;
    this.bones = new Map();
    this.base = new Map();
    this.facing = 1;
    this.pivot = new THREE.Group();
    this.inner = new THREE.Group();
    this.inner.add(gltf.scene);
    this.pivot.add(this.inner);
    this.pivot.name = `${def.id}_pivot`;
    this.root = new THREE.Group();
    this.root.add(this.pivot);

    const model = gltf.scene;
    const hidden = [];
    model.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.frustumCulled = false;
      tuneMaterial(obj.material);
      const matName = obj.material?.name || '';
      if (!obj.isSkinnedMesh || /cellphone|mirror|backdrop/i.test(matName)) {
        obj.visible = false;
        hidden.push(obj);
      }
    });

    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const scale = def.modelHeight / Math.max(0.01, size.y);
    model.scale.multiplyScalar(scale);
    model.updateMatrixWorld(true);
    const box2 = new THREE.Box3().setFromObject(model);
    const center = box2.getCenter(new THREE.Vector3());
    model.position.x -= center.x;
    model.position.y -= box2.min.y;
    model.position.z -= center.z;
    model.updateMatrixWorld(true);

    this.height = def.modelHeight;
    this.hiddenMeshes = hidden;
    this.visibleBox = new THREE.Box3().setFromObject(model);

    model.traverse((obj) => {
      if (!obj.isBone) return;
      this.bones.set(obj.name, obj);
      this.base.set(obj.name, obj.quaternion.clone());
    });

    this.setFacing(1);
    this.setupAnchors();
  }

  setupAnchors() {
    this.sword = createSword();
    this.sword.renderOrder = 4;
    this.pod = createPod();
    this.pod.scale.setScalar(0.78);
    this.pod.visible = this.def.id === '2b';
    this.hasPod = this.def.id === '2b';
  }

  getBone(path) {
    if (typeof path === 'string') return this.bones.get(path) || null;
    if (Array.isArray(path)) {
      for (const p of path) {
        const b = this.bones.get(p);
        if (b) return b;
      }
    }
    return null;
  }

  setFacing(facing) {
    this.facing = facing;
    if (this.def.nativeForward === 'z+') {
      this.pivot.rotation.y = facing > 0 ? Math.PI / 2 : -Math.PI / 2;
    } else {
      this.pivot.rotation.y = facing > 0 ? Math.PI : 0;
    }
  }

  resetPose() {
    for (const [name, q] of this.base) {
      const bone = this.bones.get(name);
      if (bone) bone.quaternion.copy(q);
    }
  }

  aim(name, dirWorld) {
    const bone = this.getBone(name);
    if (!bone || !bone.parent) return;
    bone.quaternion.copy(this.base.get(bone.name));
    bone.parent.updateWorldMatrix(true, false);
    bone.updateWorldMatrix(false, false);
    const parentQ = new THREE.Quaternion();
    bone.parent.getWorldQuaternion(parentQ);
    const worldQ = new THREE.Quaternion();
    bone.getWorldQuaternion(worldQ);
    const current = UP.clone().applyQuaternion(worldQ);
    const target = dirWorld.clone().normalize();
    const delta = new THREE.Quaternion().setFromUnitVectors(current, target);
    const nextWorld = delta.multiply(worldQ);
    const local = parentQ.invert().multiply(nextWorld);
    bone.quaternion.copy(local);
  }

  applyPose(pose) {
    this.resetPose();
    const f = this.facing;
    // Rotate the authored pose around Y for the current facing. Flipping both
    // forward and lateral keeps asymmetric sampled animation anatomically
    // correct instead of mirroring the fighter.
    const dir = (x, y, z) => new THREE.Vector3(f * x, y, f * z).normalize();
    const lean = pose.lean || 0;
    const twist = pose.twist || 0;
    const spineDir = pose.spineDir || [lean, 1, twist];
    const neckDir = pose.neckDir || [lean * 0.42, 1, twist * 0.35];

    const spine = this.getBone(BONE_MAP[this.def.id].spine);
    if (spine) this.aim(spine, dir(...spineDir));

    const neck = this.getBone(BONE_MAP[this.def.id].neck);
    if (neck) this.aim(neck, dir(...neckDir));

    if (pose.arms) {
      for (const side of ['l', 'r']) {
        const arm = pose.arms[side];
        if (!arm) continue;
        const upper = this.getBone(BONE_MAP[this.def.id][side === 'l' ? 'armL' : 'armR'][0]);
        const fore = this.getBone(BONE_MAP[this.def.id][side === 'l' ? 'armL' : 'armR'][1]);
        if (upper) this.aim(upper.name, dir(...arm.upper));
        if (fore) this.aim(fore.name, dir(...arm.fore));
      }
    }

    if (pose.legs) {
      for (const side of ['l', 'r']) {
        const leg = pose.legs[side];
        if (!leg) continue;
        const thigh = this.getBone(BONE_MAP[this.def.id][side === 'l' ? 'legL' : 'legR'][0]);
        const calf = this.getBone(BONE_MAP[this.def.id][side === 'l' ? 'legL' : 'legR'][1]);
        if (thigh) this.aim(thigh.name, dir(...leg.thigh));
        if (calf) this.aim(calf.name, dir(...leg.calf));
      }
    }

    this.inner.position.x = pose.shiftX || 0;
    this.inner.position.y = pose.bob || 0;
    this.inner.position.z = pose.shiftZ || 0;
    this.inner.rotation.z = pose.roll || 0;
    this.pivot.updateMatrixWorld(true);
  }

  handWorld(side = 'r') {
    const b = this.getBone(BONE_MAP[this.def.id][side === 'l' ? 'armL' : 'armR'][2]);
    if (!b) return new THREE.Vector3();
    return b.getWorldPosition(new THREE.Vector3());
  }

  forearmWorld(side = 'r') {
    const b = this.getBone(BONE_MAP[this.def.id][side === 'l' ? 'armL' : 'armR'][1]);
    if (!b) return new THREE.Vector3();
    return b.getWorldPosition(new THREE.Vector3());
  }

  updateAttachments(t, combatPose = {}) {
    if (this.hasPod) {
      const podSide = this.facing;
      const target = new THREE.Vector3(
        this.root.position.x + podSide * 0.32,
        this.root.position.y + 1.3 + Math.sin(t * 2.3) * 0.035,
        this.root.position.z + 0.04 + Math.cos(t * 1.7) * 0.03,
      );
      if (combatPose.podForward) {
        target.x += podSide * 0.4;
        target.y += 0.12;
      }
      this.pod.position.lerp(target, 0.28);
      this.pod.rotation.y = this.pivot.rotation.y * 0.3 + Math.sin(t * 1.4) * 0.18;
      this.pod.rotation.z = Math.sin(t * 2.1) * 0.08;
    }

    if (this.def.id !== '2b') {
      this.sword.visible = false;
      return;
    }
    const hand = this.handWorld('r');
    const fore = this.forearmWorld('r');
    this.sword.position.copy(hand);
    // The blade follows the actual hand/forearm line, then adds the authored
    // swing arc. This keeps the grip attached to sampled animation poses instead
    // of letting the sword float on a fixed world-space angle.
    const handDir = hand.clone().sub(fore);
    if (handDir.lengthSq() < 1e-6) handDir.set(this.facing, -0.2, 0);
    handDir.normalize();
    const swingAxis = new THREE.Vector3(0, 0, 1);
    let target;
    if (combatPose.sword === 'slash') {
      const p = clamp(combatPose.slashProgress || 0, 0, 1);
      const angle = (-0.95 + p * 2.3) * this.facing;
      target = handDir.clone().applyAxisAngle(swingAxis, angle);
      target.z += 0.22 * Math.sin(p * Math.PI) * this.facing;
    } else if (combatPose.sword === 'thrust') {
      target = handDir.clone().lerp(new THREE.Vector3(this.facing, 0.1, 0.04), 0.35);
    } else if (combatPose.sword === 'up') {
      target = handDir.clone().lerp(new THREE.Vector3(this.facing * 0.18, 1, 0.05), 0.45);
    } else {
      target = handDir.clone().lerp(new THREE.Vector3(-this.facing * 0.2, 0.86, 0.48), 0.35);
    }
    const q = new THREE.Quaternion().setFromUnitVectors(UP, target.normalize());
    this.sword.quaternion.slerp(q, combatPose.sword ? 0.55 : 0.2);
    this.sword.visible = combatPose.sword !== 'hidden';
    this.sword.scale.setScalar((combatPose.swordScale || 1) * 0.72);
  }
}

export function prepareFighter(def, gltf) {
  return new FighterModel(def, gltf);
}
