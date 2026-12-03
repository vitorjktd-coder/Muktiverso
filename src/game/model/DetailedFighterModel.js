import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { FighterModel } from './FighterModel.js';
import { POSE_JOINTS } from './poses.js';

import chunliModelUrl from '../../assets/models/chunli.glb?url';
import cjModelUrl from '../../assets/models/cj.glb?url';

/**
 * Detailed downloadable fighter models.
 *
 * The original procedural rig stays in place as an instant fallback: it is
 * built synchronously, keeps loading the title screen snappy, and is hidden as
 * soon as the high-detail GLB for the character has loaded. The GLB skeleton is
 * driven by the same hand-authored pose data as the procedural rig, so all the
 * move timings, hit reactions and victory poses keep working unchanged.
 */

const MODEL_URLS = {
  chunli: chunliModelUrl,
  cj: cjModelUrl
};

// Models are authored facing their own local axis; rotate them so every rig
// faces +Z before the fighter root is turned toward the opponent.
const MODEL_YAW = {
  chunli: Math.PI / 2,
  cj: 0
};

// Props/environment meshes shipped inside the Sketchfab scenes that should not
// follow the fighter into the arena.
const STRIP_NODES = {
  chunli: ['Object_7', 'Object_8', 'Object_212', 'Object_213', 'Object_215'],
  cj: []
};

const STRIP_MATERIALS = new Set([
  'cellphone_screen',
  'cellphone_back_cover',
  'mirror',
  'Material.001',
  'scene_backdrop'
]);

// Bone-name fragments per rig. The first bone whose name contains the
// fragment wins, so trailing Blender/Valve suffixes do not matter.
const RIGS = {
  chunli: {
    hips: 'pelvis_',
    spine: 'spine_01',
    chest: 'spine_05',
    neck: 'neck_01',
    head: 'head_129',
    shoulderL: 'upperarm_l',
    elbowL: 'lowerarm_l',
    wristL: 'hand_l_19',
    shoulderR: 'upperarm_r',
    elbowR: 'lowerarm_r',
    wristR: 'hand_r_52',
    hipL: 'thigh_l',
    kneeL: 'calf_l',
    ankleL: 'foot_l_156',
    hipR: 'thigh_r',
    kneeR: 'calf_r',
    ankleR: 'foot_r_167'
  },
  cj: {
    hips: 'SKEL_Pelvis',
    spine: 'SKEL_Spine0',
    chest: 'SKEL_Spine3',
    neck: 'SKEL_Neck_1',
    head: 'SKEL_Head',
    shoulderL: 'SKEL_L_UpperArm',
    elbowL: 'SKEL_L_Forearm',
    wristL: 'SKEL_L_Hand',
    shoulderR: 'SKEL_R_UpperArm',
    elbowR: 'SKEL_R_Forearm',
    wristR: 'SKEL_R_Hand',
    hipL: 'SKEL_L_Thigh',
    kneeL: 'SKEL_L_Calf',
    ankleL: 'SKEL_L_Foot',
    hipR: 'SKEL_R_Thigh',
    kneeR: 'SKEL_R_Calf',
    ankleR: 'SKEL_R_Foot'
  }
};

const POSE_ORDER = [
  'hips', 'spine', 'chest', 'neck', 'head',
  'shoulderL', 'elbowL', 'wristL',
  'shoulderR', 'elbowR', 'wristR',
  'hipL', 'kneeL', 'ankleL',
  'hipR', 'kneeR', 'ankleR'
];

const modelCache = new Map();
let preloadPromise = null;

function loadModel(id, url) {
  return new Promise((resolve) => {
    new GLTFLoader().load(
      url,
      (gltf) => {
        modelCache.set(id, gltf);
        resolve(gltf);
      },
      undefined,
      (error) => {
        console.warn(`[MUKTIVERSO] Could not load ${id} model; using procedural fallback.`, error);
        resolve(null);
      }
    );
  });
}

/**
 * Download both fighter models ahead of the title screen. Resolves (never
 * rejects) once both loaders settle so a missing asset cannot block the game.
 */
export function preloadFighterModels() {
  if (preloadPromise) return preloadPromise;
  preloadPromise = Promise.all(
    Object.entries(MODEL_URLS).map(([id, url]) => loadModel(id, url))
  ).then(() => modelCache);
  return preloadPromise;
}

export class DetailedFighterModel extends FighterModel {
  constructor(character) {
    super(character);

    this.characterId = character.id;
    this.detailRoot = null;
    this.detailReady = false;
    this.detailMaterials = [];
    this.rig = RIGS[character.id] || null;
    this.detailBones = [];
    this.detailRest = [];
    this.detailBindWorld = [];
    this.disposed = false;

    // Scratch objects reused for every frame.
    this._qDelta = new THREE.Quaternion();
    this._qAlign = new THREE.Quaternion();
    this._qAlignInv = new THREE.Quaternion();
    this._qLocal = new THREE.Quaternion();
    this._euler = new THREE.Euler();

    const cached = modelCache.get(character.id);
    if (cached) {
      this.attachDetailed(cached);
    } else {
      preloadFighterModels().then(() => {
        if (this.disposed || this.detailReady) return;
        const gltf = modelCache.get(character.id);
        if (gltf) this.attachDetailed(gltf);
      });
    }
  }

  attachDetailed(gltf) {
    if (this.detailReady || this.disposed || !this.rig) return;

    const scene = cloneSkeleton(gltf.scene);
    scene.updateMatrixWorld(true);

    for (const name of STRIP_NODES[this.characterId] || []) {
      const node = scene.getObjectByName(name);
      if (node) node.removeFromParent();
    }

    // Remove any scene props by material as a second line of defence.
    const stripped = [];
    scene.traverse((obj) => {
      if (!obj.isMesh) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      if (mats.some((mat) => mat && STRIP_MATERIALS.has(mat.name))) stripped.push(obj);
    });
    for (const obj of stripped) obj.removeFromParent();

    // Collect semantic bones and capture the bind pose before animating.
    const boneByName = new Map();
    scene.traverse((obj) => {
      if (obj.isBone) boneByName.set(obj.name, obj);
    });

    const bones = [];
    const rest = [];
    const missing = [];
    for (const semantic of POSE_ORDER) {
      const needle = this.rig[semantic];
      let bone = null;
      if (needle) {
        for (const [name, candidate] of boneByName) {
          if (name.includes(needle)) {
            bone = candidate;
            break;
          }
        }
      }
      if (!bone) missing.push(semantic);
      bones.push(bone);
      rest.push(bone ? bone.quaternion.clone() : null);
    }
    if (missing.length) {
      console.warn(`[MUKTIVERSO] ${this.characterId} rig is missing bones:`, missing.join(', '));
    }
    this.detailBones = bones;
    this.detailRest = rest;

    // Clone materials per fighter instance so hit flashes and shader tweaks do
    // not leak into the cached source model.
    const seenMaterials = new Set();
    scene.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.castShadow = true;
      obj.receiveShadow = true;
      obj.frustumCulled = false;
      const source = Array.isArray(obj.material) ? obj.material : [obj.material];
      const cloned = source.map((mat) => {
        if (!mat) return mat;
        if (seenMaterials.has(mat.uuid)) return mat.userData.__clone || mat;
        const copy = mat.clone();
        copy.userData.baseEmissive = copy.emissive ? copy.emissive.getHex() : 0x000000;
        copy.userData.baseEmissiveIntensity = copy.emissiveIntensity ?? 1;
        mat.userData.__clone = copy;
        seenMaterials.add(mat.uuid);
        this.detailMaterials.push(copy);
        return copy;
      });
      obj.material = Array.isArray(obj.material) ? cloned : cloned[0];
    });

    // Rotate, scale and ground the rig inside a normalisation wrapper.
    const yawed = new THREE.Group();
    yawed.rotation.y = MODEL_YAW[this.characterId] || 0;
    yawed.add(scene);

    const normalized = new THREE.Group();
    normalized.add(yawed);
    normalized.updateMatrixWorld(true);

    // Bone rest orientation in character space. Pose deltas are authored about
    // character axes (+X side, +Y up, +Z forward), while every downloaded rig
    // stores its own arbitrary bone axes, so each delta is converted through
    // this rest orientation before it is applied.
    this.detailBindWorld = bones.map((bone) => {
      if (!bone) return null;
      const q = bone.quaternion.clone();
      let node = bone.parent;
      while (node) {
        q.premultiply(node.quaternion);
        node = node.parent;
      }
      return q;
    });

    let box = new THREE.Box3().setFromObject(yawed);
    const rawHeight = Math.max(0.001, box.max.y - box.min.y);
    const targetHeight = this.build.height * 1.7;
    const scale = targetHeight / rawHeight;
    yawed.scale.setScalar(scale);
    normalized.updateMatrixWorld(true);

    box = new THREE.Box3().setFromObject(yawed);
    const center = box.getCenter(new THREE.Vector3());
    yawed.position.set(-center.x, -box.min.y, -center.z);

    this.detailRoot = new THREE.Group();
    this.detailRoot.name = `detailed-${this.characterId}`;
    this.detailRoot.add(normalized);
    this.bodyPivot.add(this.detailRoot);

    // Hide the fallback body, keeping the contact ring/aura visible.
    for (const child of this.bodyPivot.children) {
      if (child === this.detailRoot) continue;
      if (child === this.auraRing) continue;
      child.visible = false;
    }

    this.detailReady = true;

    if (this.flashActive) this.applyFlashToDetails(this.flashColor || 0xffffff);
    this.root.updateMatrixWorld(true);
    this.applyDetailedPose();
  }

  applyFlashToDetails(color) {
    for (const mat of this.detailMaterials) {
      if (mat.emissive) {
        mat.emissive.setHex(color);
        mat.emissiveIntensity = 1.7;
      }
    }
  }

  restoreDetailEmissives() {
    for (const mat of this.detailMaterials) {
      if (mat.emissive) {
        mat.emissive.setHex(mat.userData.baseEmissive ?? 0x000000);
        mat.emissiveIntensity = mat.userData.baseEmissiveIntensity ?? 1;
      }
    }
  }

  flash(color = 0xffffff, duration = 0.09) {
    super.flash(color, duration);
    if (this.detailReady) this.applyFlashToDetails(color);
  }

  endFlash() {
    super.endFlash();
    if (this.detailReady) this.restoreDetailEmissives();
  }

  update(dt, state) {
    super.update(dt, state);
    if (this.detailReady) this.applyDetailedPose();
  }

  applyDetailedPose() {
    if (!this.detailRoot) return;

    for (let i = 0; i < POSE_ORDER.length; i++) {
      const bone = this.detailBones[i];
      if (!bone) continue;
      const values = this.currentPose[POSE_ORDER[i]] || [0, 0, 0];
      const anchor = this.detailBindWorld[i];

      this._euler.set(values[0], values[1], values[2], 'XYZ');
      this._qDelta.setFromEuler(this._euler);

      // Re-express the character-axis delta in the bone's rest axes, then
      // apply it on top of the bind pose. Parent rotations still propagate
      // through the skeleton naturally.
      this._qAlignInv.copy(anchor).invert();
      this._qAlign.copy(this._qAlignInv)
        .multiply(this._qDelta)
        .multiply(anchor);
      this._qLocal.copy(this.detailRest[i]).multiply(this._qAlign);

      bone.quaternion.copy(this._qLocal);
    }
  }

  dispose() {
    this.disposed = true;
    if (this.detailRoot) {
      this.detailRoot.removeFromParent();
      this.detailRoot = null;
      this.detailReady = false;
    }
    for (const mat of this.detailMaterials) mat.dispose?.();
    this.detailMaterials = [];
    this.detailBones = [];
    this.detailRest = [];
    this.detailBindWorld = [];
    super.dispose();
  }
}

// Keep POSE_JOINTS referenced for clarity in tooling; the pose contract lives
// in poses.js and is shared with the procedural fallback.
void POSE_JOINTS;
