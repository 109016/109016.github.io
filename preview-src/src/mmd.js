// MMD model importer — PMX / PMD → three.js SkinnedMesh.
// Built on mmd-parser (binary parsing + left→right coordinate conversion) so the
// heavy format work stays in one well-tested place; geometry assembly, toon
// materials, outline hull and morph deltas are ours so the model fits the stage.
import * as THREE from 'three';
import { Parser } from 'mmd-parser';
import { unzipSync } from 'fflate';
import { BONES, MORPHS } from './data.js';
import { qToEuler } from './math.js';
import { classifySurface, makeCelMaterialState, patchToonMaterial, applyRampToUniforms, CEL_UNIFORMS, PRESET_BY_ID } from './cel.js';
import { ModelPhysics } from './physics.js';

const parser = new Parser();
const IMAGE_RE = /\.(png|jpe?g|bmp|gif|webp|tga)$/i;
const MIME = {
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', bmp: 'image/bmp',
  gif: 'image/gif', webp: 'image/webp', tga: 'image/x-tga'
};
const TARGET_HEIGHT = 1.58; // stage units, matches the built-in character's scale

// Standard MikuMikuDance expression names → common variants found in PMX files.
const MORPH_ALIASES = {
  'まばたき': ['まばたき', 'まばたき１', 'まばたき1', 'ウィンク', '目閉じ'],
  '笑い': ['笑い', 'にこり', 'にっこり', '笑', 'わらい'],
  'あ': ['あ', 'あ１', 'あ1'],
  '怒り': ['怒り', 'おこ', 'いかり'],
  'びっくり': ['びっくり', 'びっくり１', 'びっくり1', 'おどろき', '驚き'],
  '照れ': ['照れ', '照れ１', '照れ1', '照れ2', '照れ顔', 'てれ']
};

const toPath = (p) => String(p || '').replace(/\\/g, '/').replace(/^\.?\//, '').replace(/\/+/g, '/');
const pathKey = (p) => toPath(p).toLowerCase();
const baseName = (p) => pathKey(p).replace(/^.*\//, '');
const normName = (s) => String(s || '').normalize('NFKC').trim();
const clamp01 = (v) => Math.max(0, Math.min(1, Number(v) || 0));
const IDENTITY_Q = new THREE.Quaternion();

function mimeOf(name) {
  const ext = pathKey(name).replace(/^.*\./, '');
  return MIME[ext] || 'application/octet-stream';
}

/**
 * 贴图内容是否为纯白（不透明像素全是接近纯白）——纯白贴图等同白膜，不加载使用它的材质。
 * 缩小到 64×64 采样判断，忽略完全透明的像素；遇到任何有色/灰色像素即判为非白。
 */
function isWhiteImage(img) {
  try {
    const w = (img && (img.naturalWidth || img.videoWidth || img.width)) || 0;
    const h = (img && (img.naturalHeight || img.videoHeight || img.height)) || 0;
    if (!w || !h) return false;
    const N = 64;
    const c = document.createElement('canvas');
    c.width = N; c.height = N;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    if (!ctx) return false;
    ctx.clearRect(0, 0, N, N);
    ctx.drawImage(img, 0, 0, N, N);
    const d = ctx.getImageData(0, 0, N, N).data;
    let opaque = 0;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 8) continue;
      opaque++;
      if (d[i] < 250 || d[i + 1] < 250 || d[i + 2] < 250) return false;
    }
    return opaque > 0;
  } catch (err) {
    return false;
  }
}

function addDelta(out, index, dx, dy, dz) {
  if (index < 0) return;
  let a = out.get(index);
  if (!a) { a = [0, 0, 0]; out.set(index, a); }
  a[0] += dx; a[1] += dy; a[2] += dz;
}

function accumulateMorph(data, format, idx, ratio, out, depth = 0) {
  if (idx < 0 || idx >= data.morphs.length || depth > 8) return;
  const morph = data.morphs[idx];
  if (format === 'pmd') {
    if (idx === 0) return; // morph 0 is the vertex table
    const base = data.morphs[0];
    for (const e of morph.elements) {
      const target = base.elements[e.index];
      if (!target) continue;
      addDelta(out, target.index, e.position[0] * ratio, e.position[1] * ratio, e.position[2] * ratio);
    }
    return;
  }
  if (morph.type === 1) { // vertex
    for (const e of morph.elements) {
      addDelta(out, e.index, e.position[0] * ratio, e.position[1] * ratio, e.position[2] * ratio);
    }
  } else if (morph.type === 0) { // group
    for (const e of morph.elements) {
      accumulateMorph(data, format, e.index, ratio * e.ratio, out, depth + 1);
    }
  }
  // bone / UV / material / flip / impulse morphs are not applied
}

function makeGradient() {
  const data = new Uint8Array([64, 142, 208, 255]);
  const t = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat);
  t.minFilter = THREE.NearestFilter;
  t.magFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.needsUpdate = true;
  return t;
}

class MMDModel {
  constructor(data, format, fileName, files) {
    this.data = data;
    this.format = format;
    this.fileName = fileName;
    this.files = files;
    this.objectUrls = [];
    this.gradient = makeGradient();
    this.toonMaterial = null; // kept for debugging
    this.geometry = null;
    this.materials = [];
    this.textures = [];
    this.bones = [];
    this.boneSlots = {};
    this.ikSlots = {};
    this.ikSolvers = [];
    this.grants = [];
    this.markers = [];
    this.outlineMeshes = [];
    this.morphTargets = {};
    this.morphSupport = {};
    this._lastMorphs = {};
    this.scale = 1;
  }

  findTextureFile(rel) {
    const k = pathKey(rel);
    return this.files.find(f => pathKey(f.name) === k)
      || this.files.find(f => baseName(f.name) === baseName(k))
      || null;
  }

  async loadTexture(rel, cache, missing) {
    const relKey = toPath(rel);
    const file = this.findTextureFile(rel);
    if (!file) {
      if (missing.indexOf(relKey) < 0) missing.push(relKey);
      return null;
    }
    const key = pathKey(file.name);
    if (cache.has(key)) return cache.get(key);
    const job = (async () => {
      const url = URL.createObjectURL(new Blob([file.bytes], { type: mimeOf(file.name) }));
      this.objectUrls.push(url);
      try {
        const tex = await new THREE.TextureLoader().loadAsync(url);
        // 纯白贴图等于白膜：不加载用它的材质
        if (isWhiteImage(tex.image)) {
          if (tex.dispose) tex.dispose();
          return { white: true, tex: null };
        }
        tex.flipY = false; // PMX/PMD UV origin is top-left
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.anisotropy = 4;
        tex.needsUpdate = true;
        this.textures.push(tex);
        return { white: false, tex };
      } catch (err) {
        if (missing.indexOf(relKey) < 0) missing.push(relKey);
        return null;
      }
    })();
    cache.set(key, job);
    return job;
  }

  materialFor(m, i, tex) {
    const d = m.diffuse || [1, 1, 1, 1];
    const alpha = d.length > 3 ? d[3] : 1;
    const doubleSided = this.format === 'pmx' ? (m.flag & 0x01) !== 0 : false;
    const opts = {
      color: new THREE.Color().setRGB(d[0], d[1], d[2], THREE.SRGBColorSpace),
      gradientMap: this.gradient,
      side: (doubleSided || alpha < 0.999) ? THREE.DoubleSide : THREE.FrontSide,
      transparent: alpha < 0.999,
      opacity: alpha,
      alphaTest: tex ? 0.5 : 0,
      depthWrite: true,
      emissive: new THREE.Color(0x141414)
    };
    if (tex) {
      opts.map = tex;
      opts.emissiveMap = tex;
    }
    const mat = new THREE.MeshToonMaterial(opts);
    mat.name = m.name || ('mat' + i);
    // 三渲二预设：按材质名归类，并挂上 cel 着色器需要的每材质 uniform
    const cel = makeCelMaterialState(m);
    mat.userData.celUniforms = cel;
    mat.userData.surface = classifySurface(m.name, m.englishName);
    mat.userData.ramp = null;
    patchToonMaterial(mat, cel);
    return mat;
  }

  // 套用 LumiMMD 的材质渲染预设（'mmd' = 标准，其余见 cel.js 的 MATERIAL_PRESETS）
  setRenderPreset(id) {
    const preset = (id !== 'mmd' && PRESET_BY_ID[id]) ? PRESET_BY_ID[id] : null;
    this.renderPreset = preset ? preset.id : 'mmd';
    CEL_UNIFORMS.uCelOn.value = preset ? 1 : 0;
    for (const mat of (this.materials || [])) {
      const u = mat.userData.celUniforms;
      if (!u) continue;
      const ramp = preset ? preset.ramps[mat.userData.surface || 'FABRIC'] : null;
      mat.userData.ramp = ramp;
      applyRampToUniforms(u, ramp);
    }
  }

  async build() {
    const data = this.data, meta = data.metadata, fmt = this.format;
    const n = meta.vertexCount, faceCount = meta.faceCount;
    if (!n || !faceCount) throw new Error('模型里没有可用的顶点或面');
    if (!data.bones || !data.bones.length) throw new Error('模型里没有骨骼数据');

    // ---------- vertex attributes ----------
    const positions = new Float32Array(n * 3);
    const normals = new Float32Array(n * 3);
    const uvs = new Float32Array(n * 2);
    const skinIndex = new Uint16Array(n * 4);
    const skinWeight = new Float32Array(n * 4);
    const boneCount = data.bones.length;
    let fullMinY = Infinity;

    for (let i = 0; i < n; i++) {
      const v = data.vertices[i];
      const o = i * 3;
      positions[o] = v.position[0]; positions[o + 1] = v.position[1]; positions[o + 2] = v.position[2];
      if (positions[o + 1] < fullMinY) fullMinY = positions[o + 1];
      let nx = v.normal[0], ny = v.normal[1], nz = v.normal[2];
      if (!isFinite(nx + ny + nz) || nx * nx + ny * ny + nz * nz < 1e-10) { nx = 0; ny = 1; nz = 0; }
      normals[o] = nx; normals[o + 1] = ny; normals[o + 2] = nz;
      uvs[i * 2] = v.uv[0]; uvs[i * 2 + 1] = v.uv[1];

      const srcIdx = v.skinIndices || [0];
      const srcW = v.skinWeights || [1];
      let sum = 0;
      for (let j = 0; j < 4; j++) {
        let bi = j < srcIdx.length ? srcIdx[j] : 0;
        let w = j < srcW.length ? srcW[j] : 0;
        if (bi < 0 || bi >= boneCount) { bi = 0; w = 0; }
        if (!isFinite(w) || w < 0) w = 0;
        skinIndex[i * 4 + j] = bi;
        skinWeight[i * 4 + j] = w;
        sum += w;
      }
      if (sum <= 1e-6) {
        // fall back to the first valid bone so the vertex doesn't collapse
        skinIndex[i * 4] = (srcIdx[0] >= 0 && srcIdx[0] < boneCount) ? srcIdx[0] : 0;
        skinWeight[i * 4] = 1;
        skinWeight[i * 4 + 1] = skinWeight[i * 4 + 2] = skinWeight[i * 4 + 3] = 0;
      } else if (Math.abs(sum - 1) > 1e-3) {
        for (let j = 0; j < 4; j++) skinWeight[i * 4 + j] /= sum;
      }
    }

    // ---------- indices ----------
    const indices = new Uint32Array(faceCount * 3);
    for (let i = 0; i < faceCount; i++) {
      const f = data.faces[i];
      for (let j = 0; j < 3; j++) {
        let vi = f && f.indices ? f.indices[j] : 0;
        if (vi < 0 || vi >= n) vi = 0;
        indices[i * 3 + j] = vi;
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndex, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeight, 4));
    geo.setIndex(new THREE.BufferAttribute(indices, 1));

    // ---------- materials & textures ----------
    // 规则：
    //   · 材质声明了贴图但贴图文件缺失 → 该材质对应的面不加载（不渲染、不拿白膜或纯色顶替）；
    //   · 材质本来就没有引用贴图（PMD 常见的纯色材质）→ 按漫反射颜色照常渲染；
    //   · 贴图本身是纯白色 → 等同白膜，该材质不加载；
    //   · 没有任何材质覆盖的面 → 不加载（不再补默认白膜）。
    const texCache = new Map();
    const missing = [];
    const mats = [];
    const groups = [];
    let cursor = 0;
    let skipped = 0;
    let whiteSkipped = 0;
    let textured = 0;
    let pure = 0;
    for (let i = 0; i < data.materials.length; i++) {
      const m = data.materials[i];
      let rel = null;
      if (fmt === 'pmx') {
        if (m.textureIndex >= 0 && data.textures && m.textureIndex < data.textures.length) rel = data.textures[m.textureIndex];
      } else {
        rel = m.fileName || null;
      }
      const fc = Math.max(0, m.faceCount | 0);
      const startFace = cursor;
      const useFaces = Math.min(fc, Math.max(0, faceCount - cursor));
      cursor += useFaces;
      const hasTexRef = !!(rel && String(rel).trim());
      let tex = null;
      let white = false;
      if (hasTexRef) {
        textured++;
        const loaded = await this.loadTexture(rel, texCache, missing);
        if (loaded && loaded.white) white = true;
        else if (loaded) tex = loaded.tex;
      }
      if (useFaces <= 0) continue;
      if (white) { whiteSkipped++; continue; } // 纯白贴图 = 白膜，不加载
      if (hasTexRef && !tex) { skipped++; continue; }
      if (!hasTexRef) pure++;
      mats.push(this.materialFor(m, i, tex));
      groups.push({ start: startFace * 3, count: useFaces * 3 });
    }
    if (!mats.length) {
      if (textured && missing.length) {
        throw new Error('找不到贴图文件：' + missing.slice(0, 4).join('、') + (missing.length > 4 ? ' 等' : '') + '，已跳过加载（请把贴图与模型一起导入，或直接导入包含贴图的 .zip / 文件夹）');
      }
      if (whiteSkipped) throw new Error('模型的贴图都是纯白色（白膜），已跳过加载');
      throw new Error('模型里没有可渲染的材质，已跳过加载');
    }
    for (let i = 0; i < groups.length; i++) geo.addGroup(groups[i].start, groups[i].count, i);
    this.materials = mats;
    this.geometry = geo;
    // 包围盒只统计真正会渲染的面（缺贴图被丢弃的部分不参与缩放与居中）
    let keptFaces = 0;
    for (const g of groups) keptFaces += g.count / 3;
    if (keptFaces >= faceCount) {
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
    } else {
      const box = new THREE.Box3();
      const p = new THREE.Vector3();
      for (const g of groups) {
        for (let k = g.start; k < g.start + g.count; k++) {
          const vi = indices[k];
          p.set(positions[vi * 3], positions[vi * 3 + 1], positions[vi * 3 + 2]);
          box.expandByPoint(p);
        }
      }
      geo.boundingBox = box;
      geo.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    }
    const bb = geo.boundingBox;
    const height = Math.max(0.5, bb.max.y - bb.min.y);
    const scale = TARGET_HEIGHT / height;
    this.scale = scale;

    // ---------- bones ----------
    const bones = data.bones.map((b, i) => {
      const bone = new THREE.Bone();
      bone.name = b.name || ('bone_' + i);
      bone.userData.mi = i;
      return bone;
    });
    const root = new THREE.Group();
    root.name = 'mmdRoot';
    for (let i = 0; i < bones.length; i++) {
      const b = data.bones[i];
      const p = b.parentIndex;
      const parent = (p >= 0 && p < bones.length) ? bones[p] : null;
      // local offset = world bind position − parent's world bind position
      const px = parent ? data.bones[p].position[0] : 0;
      const py = parent ? data.bones[p].position[1] : 0;
      const pz = parent ? data.bones[p].position[2] : 0;
      bones[i].position.set(b.position[0] - px, b.position[1] - py, b.position[2] - pz);
      if (parent) parent.add(bones[i]); else root.add(bones[i]);
    }
    this.bones = bones;
    // 骨骼层级深度 / 拓扑顺序（父在前）：物理与全局姿态计算用
    const depth = new Int32Array(bones.length);
    for (let i = 0; i < bones.length; i++) {
      let d = 0, p = data.bones[i].parentIndex, guard = 0;
      while (p >= 0 && p < bones.length && guard++ < bones.length) { d++; p = data.bones[p].parentIndex; }
      depth[i] = d;
    }
    this.boneOrder = Array.from(bones.keys()).sort((a, b) => depth[a] - depth[b] || a - b);
    // every bone by NFKC-normalised name (for VMD bone-name matching)
    this.boneLookup = new Map();
    this.restList = [];
    for (let i = 0; i < bones.length; i++) {
      this.restList.push({ bone: bones[i], rest: bones[i].position.clone() });
      const k = normName(data.bones[i].name || ('bone_' + i));
      if (!this.boneLookup.has(k)) {
        this.boneLookup.set(k, { bone: bones[i], rest: bones[i].position.clone(), index: i });
      }
    }

    const byName = new Map();
    data.bones.forEach((b, i) => {
      const raw = String(b.name || '');
      if (!byName.has(raw)) byName.set(raw, i);
      const k = normName(raw);
      if (!byName.has(k)) byName.set(k, i);
    });
    for (const name of BONES) {
      let idx = byName.get(name);
      if (idx === undefined) idx = byName.get(normName(name));
      if (idx === undefined) continue;
      const b = bones[idx];
      this.boneSlots[name] = { bone: b, rest: b.position.clone(), index: idx };
    }

    // ---------- IK chains (足ＩＫ etc.) & grant (付与) bones ----------
    // Many modern PMX models (like 足D chains) skin the legs to "D" bones that copy
    // the IK-solved chain rotations via 「付与」. Without IK + grant the legs stay put.
    this.ikSlots = {};
    this.ikSolvers = [];
    this.grants = [];
    for (let i = 0; i < data.bones.length; i++) {
      const b = data.bones[i];
      if (b.grant) {
        const g = b.grant;
        const src = bones[g.parentIndex];
        if (src && src !== bones[i]) {
          this.grants.push({
            bone: bones[i], src, rest: bones[i].position.clone(), srcRest: src.position.clone(),
            ratio: isFinite(g.ratio) ? g.ratio : 1,
            rot: !!g.affectRotation, pos: !!g.affectPosition, local: !!g.isLocal
          });
        }
      }
      if (b.ik && Array.isArray(b.ik.links) && b.ik.links.length) {
        const effIdx = b.ik.effector;
        if (!(effIdx >= 0 && effIdx < bones.length)) continue;
        const links = [];
        let ok = true;
        for (const l of b.ik.links) {
          if (!(l.index >= 0 && l.index < bones.length)) { ok = false; break; }
          let lim = false, lower = [0, 0, 0], upper = [0, 0, 0];
          if (l.angleLimitation && l.lowerLimitationAngle && l.upperLimitationAngle) {
            lim = true;
            // PMX limits are left-handed eulers: mirror x / y for the right-handed rig
            const lo = l.lowerLimitationAngle, hi = l.upperLimitationAngle;
            lower = [-hi[0], -hi[1], lo[2]];
            upper = [-lo[0], -lo[1], hi[2]];
          }
          links.push({ bone: bones[l.index], limit: lim, lower, upper });
        }
        if (!ok) continue;
        const solver = {
          bone: bones[i], name: b.name, effector: bones[effIdx], links,
          iteration: Math.max(1, Math.min(100, (b.ik.iteration | 0) || 40)),
          maxAngle: Math.abs(b.ik.maxAngle || 2) || 2,
          active: false
        };
        this.ikSolvers.push(solver);
        const ikKey = normName(b.name || ('ik' + i));
        let slot = this.boneLookup.get(ikKey);
        if (!slot) {
          slot = { bone: bones[i], rest: bones[i].position.clone(), index: i };
          this.boneLookup.set(ikKey, slot);
        }
        slot.solver = solver;
        this.ikSlots[ikKey] = slot;
      }
    }
    this._solveVec1 = new THREE.Vector3();
    this._solveVec2 = new THREE.Vector3();
    this._solveVec3 = new THREE.Vector3();
    this._solveVec4 = new THREE.Vector3();
    this._solveQ1 = new THREE.Quaternion();
    this._solveQ2 = new THREE.Quaternion();
    this._solveQ3 = new THREE.Quaternion();
    this._solveEuler = new THREE.Euler();

    // ---------- mesh, scale, skeleton ----------
    const mesh = new THREE.SkinnedMesh(geo, mats);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    root.add(mesh);

    root.scale.setScalar(scale);
    root.position.set(
      -((bb.min.x + bb.max.x) / 2) * scale,
      -bb.min.y * scale,
      -((bb.min.z + bb.max.z) / 2) * scale
    );
    root.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(bones);
    // bind() without an explicit matrix captures mesh.matrixWorld (root scale included)
    // and computes bone inverses in the same frame — required by the attached bind mode.
    mesh.bind(skeleton);

    // Imported models use their toon materials / textures as authored; the built-in
    // outline hull is not duplicated here (it looked muddy on textured PMX skins).
    this.outlineMeshes = [];

    // ---------- bone markers for the rig tool ----------
    const markerNormal = new THREE.MeshBasicMaterial({ color: 0xffd166, depthTest: false, transparent: true });
    const markerSel = new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false, transparent: true });
    const markerGeo = new THREE.SphereGeometry(0.024 / scale, 10, 8);
    const markerData = [];
    for (const name of BONES) {
      const slot = this.boneSlots[name];
      if (!slot) continue;
      const m = new THREE.Mesh(markerGeo, markerNormal);
      m.renderOrder = 60;
      m.visible = false;
      m.userData.bone = name;
      m.userData.mats = [markerNormal, markerSel];
      slot.bone.add(m);
      markerData.push(m);
    }
    this.markers = markerData;

    // ---------- morph targets (vertex + group only) ----------
    const morphIndex = new Map();
    data.morphs.forEach((m, i) => {
      const raw = String(m.name || '');
      if (!morphIndex.has(raw)) morphIndex.set(raw, i);
      const k = normName(raw);
      if (!morphIndex.has(k)) morphIndex.set(k, i);
    });
    for (const name of MORPHS) {
      const aliases = MORPH_ALIASES[name] || [name];
      let idx = -1;
      for (const a of aliases) {
        let found = morphIndex.get(a);
        if (found === undefined) found = morphIndex.get(normName(a));
        if (found === undefined) continue;
        if (fmt === 'pmd' && found === 0) continue;
        idx = found;
        break;
      }
      if (idx < 0) continue;
      const out = new Map();
      accumulateMorph(data, fmt, idx, 1, out);
      if (!out.size) continue;
      const mi = new Uint32Array(out.size);
      const md = new Float32Array(out.size * 3);
      let k = 0;
      for (const [vertex, d] of out) {
        mi[k] = vertex;
        md[k * 3] = d[0]; md[k * 3 + 1] = d[1]; md[k * 3 + 2] = d[2];
        k++;
      }
      this.morphTargets[name] = { indices: mi, deltas: md };
      this.morphSupport[name] = data.morphs[idx].name || name;
    }
    this.basePositions = positions.slice();
    this.positionAttr = geo.attributes.position;

    // 刚体物理（LumiMMD 4.11.0 的 PhysicsWorld / ModelPhysics 移植）
    this.physicsGroundY = isFinite(fullMinY) ? fullMinY : bb.min.y;
    this.physics = null;
    const rigidCount = (data.rigidBodies && data.rigidBodies.length) || 0;
    if (rigidCount) {
      try {
        this.physics = new ModelPhysics(this);
      } catch (err) {
        console.warn('physics setup failed', err);
        this.physics = null;
      }
    }
    this._lastPhys = 0;
    this._physIdle = 0;
    const morphNames = data.morphs.map(m => String(m.name || '').trim()).filter(Boolean);
    this.meta = {
      fileName: this.fileName.replace(/^.*\//, ''),
      name: (meta.modelName || '').trim() || this.fileName.replace(/^.*\//, ''),
      format: fmt,
      vertices: n,
      faces: faceCount,
      bones: data.bones.length,
      ikCount: this.ikSolvers.length,
      ikNames: this.ikSolvers.map(s => String(s.name || '')),
      grantCount: this.grants.length,
      rigidBodies: rigidCount,
      joints: (data.constraints && data.constraints.length) || 0,
      dynamicBodies: this.physics ? this.physics.writeBack.length : 0,
      materials: data.materials.length,
      loadedMaterials: mats.length,
      skippedMaterials: skipped,
      whiteMaterials: whiteSkipped,
      pureColorMaterials: pure,
      morphs: data.morphs.length,
      textures: this.textures.length,
      missing: missing.slice(0, 8),
      missingCount: missing.length,
      morphSupport: { ...this.morphSupport },
      supportedBones: BONES.filter(b => this.boneSlots[b]),
      boneNames: data.bones.map(b => String(b.name || '').trim()).filter(Boolean).slice(0, 400),
      morphNames: morphNames.slice(0, 400)
    };

    this.root = root;
    this.mesh = mesh;
    this.skeleton = skeleton;
    this.applyMorphs({});
    return this;
  }

  setBone(name, q, posStage) {
    let slot = this.boneSlots[name];
    if (!slot) slot = this.boneLookup.get(normName(name));
    if (!slot) return;
    slot.bone.quaternion.set(q.x, q.y, q.z, q.w);
    const s = this.scale || 1;
    slot.bone.position.set(
      slot.rest.x + (posStage ? posStage[0] / s : 0),
      slot.rest.y + (posStage ? posStage[1] / s : 0),
      slot.rest.z + (posStage ? posStage[2] / s : 0)
    );
    if (slot.solver) slot.solver.active = true;
  }

  /** Call once per frame before driving bones: IK targets only count as active
   *  when the action actually keys them (built-in FK motions must not be locked). */
  beginFrame() {
    for (const s of this.ikSolvers) s.active = false;
    for (let i = 0; i < this.restList.length; i++) {
      const r = this.restList[i];
      r.bone.position.copy(r.rest);
      r.bone.quaternion.set(0, 0, 0, 1);
    }
  }

  /** Solve active IK chains (CCD), then propagate 「付与」 grant bones. */
  solveIK() {
    if (!this.root) return;
    let anyActive = false;
    for (const s of this.ikSolvers) if (s.active) { anyActive = true; break; }
    if (anyActive) {
      this.root.updateMatrixWorld(true);
      const v1 = this._solveVec1, v2 = this._solveVec2, lp = this._solveVec3, ep = this._solveVec4;
      const axis = new THREE.Vector3(), delta = new THREE.Quaternion();
      const pq = this._solveQ1, cq = this._solveQ2, targetQ = this._solveQ3, eul = this._solveEuler;
      // world orientation without the root scale (matrixWorld includes it, which
      // breaks Quaternion.setFromRotationMatrix); pure rotation chain = q_parent * q_local
      const worldQuat = (bone, out) => {
        out.copy(bone.quaternion);
        let p = bone.parent;
        while (p) { out.premultiply(p.quaternion); p = p.parent; }
        return out;
      };
      for (const ik of this.ikSolvers) {
        if (!ik.active) continue;
        const target = new THREE.Vector3().setFromMatrixPosition(ik.bone.matrixWorld);
        worldQuat(ik.bone, targetQ);
        for (let it = 0; it < ik.iteration; it++) {
          let moved = false;
          for (const link of ik.links) {
            const lb = link.bone;
            lp.setFromMatrixPosition(lb.matrixWorld);
            ep.setFromMatrixPosition(ik.effector.matrixWorld);
            v1.subVectors(ep, lp);
            v2.subVectors(target, lp);
            const l1 = v1.length(), l2 = v2.length();
            if (l1 < 1e-6 || l2 < 1e-6) continue;
            axis.crossVectors(v1, v2);
            const al = axis.length();
            if (al < 1e-6) continue;
            axis.divideScalar(al);
            let ang = Math.atan2(al, v1.dot(v2));
            if (ang > ik.maxAngle) ang = ik.maxAngle;
            if (ang < 1e-6) continue;
            moved = true;
            delta.setFromAxisAngle(axis, ang);
            worldQuat(lb.parent, pq);
            worldQuat(lb, cq);
            cq.premultiply(delta);
            lb.quaternion.copy(pq.invert().multiply(cq));
            if (link.limit) {
              eul.setFromQuaternion(lb.quaternion, 'XYZ');
              eul.x = Math.min(link.upper[0], Math.max(link.lower[0], eul.x));
              eul.y = Math.min(link.upper[1], Math.max(link.lower[1], eul.y));
              eul.z = Math.min(link.upper[2], Math.max(link.lower[2], eul.z));
              lb.quaternion.setFromEuler(eul);
            }
            lb.updateMatrixWorld(true);
          }
          if (!moved) break;
          ep.setFromMatrixPosition(ik.effector.matrixWorld);
          if (ep.distanceToSquared(target) < 1e-8) break;
        }
        // ankle / toe orientation follows the IK bone's own rotation
        if (ik.effector && ik.effector.parent) {
          worldQuat(ik.effector.parent, pq);
          ik.effector.quaternion.copy(pq.invert().multiply(targetQ));
          ik.effector.updateMatrixWorld(true);
        }
      }
      this.root.updateMatrixWorld(true);
    }
    if (this.grants.length) {
      let any = false;
      for (const g of this.grants) {
        const r = Math.max(-1, Math.min(1, g.ratio));
        if (g.rot && r !== 0) {
          g.bone.quaternion.slerpQuaternions(IDENTITY_Q, g.src.quaternion, r);
          any = true;
        }
        if (g.pos && r !== 0) {
          g.bone.position.set(
            g.rest.x + (g.src.position.x - g.srcRest.x) * g.ratio,
            g.rest.y + (g.src.position.y - g.srcRest.y) * g.ratio,
            g.rest.z + (g.src.position.z - g.srcRest.z) * g.ratio
          );
          any = true;
        }
      }
      if (any) this.root.updateMatrixWorld(true);
    }
  }

  resetBones() {
    for (let i = 0; i < this.restList.length; i++) {
      const r = this.restList[i];
      r.bone.position.copy(r.rest);
      r.bone.quaternion.set(0, 0, 0, 1);
    }
    for (const s of this.ikSolvers) s.active = false;
  }

  applyMorphs(values) {
    if (!this.basePositions) return;
    let changed = false, any = false;
    for (const name of MORPHS) {
      const v = clamp01(values[name] || 0);
      if (Math.abs(v - (this._lastMorphs[name] || 0)) > 0.002) {
        this._lastMorphs[name] = v;
        changed = true;
      }
      if ((this._lastMorphs[name] || 0) > 0.002) any = true;
    }
    if (!changed) return;
    const arr = this.positionAttr.array;
    arr.set(this.basePositions);
    if (any) {
      for (const name of MORPHS) {
        const w = this._lastMorphs[name] || 0;
        const t = this.morphTargets[name];
        if (!t || w <= 1e-4) continue;
        const mi = t.indices, md = t.deltas;
        for (let k = 0; k < mi.length; k++) {
          const o = mi[k] * 3;
          arr[o] += md[k * 3] * w;
          arr[o + 1] += md[k * 3 + 1] * w;
          arr[o + 2] += md[k * 3 + 2] * w;
        }
      }
    }
    this.positionAttr.needsUpdate = true;
  }

  // ------------------------------------------------------------------ 刚体物理
  setPhysicsEnabled(on) {
    if (!this.physics) return;
    if (this.physics.enabled !== !!on) this.physics.setEnabled(!!on);
    this._physIdle = 0;
  }

  physicsReset() {
    if (!this.physics) return;
    this.physics.requestReset();
    this._physIdle = 0;
  }

  setPhysicsTuning(t) {
    if (this.physics) this.physics.applyTuning(t);
  }

  /** 在动作 + IK 求解之后调用：推进物理并把结果写回头发 / 裙摆等物理骨骼。 */
  stepPhysics(dt, playing) {
    const p = this.physics;
    if (!p || !p.enabled || !p.count) return;
    if (dt <= 0) return;
    // 暂停且已经静止一段时间后不再空转，省电
    if (!playing) {
      if (this._physIdle > 150) return;
      this._physIdle++;
    } else {
      this._physIdle = 0;
    }
    p.update(dt);
  }

  dispose() {
    this.physics = null;
    if (this.geometry) this.geometry.dispose();
    for (const m of this.materials) if (m && m.dispose) m.dispose();
    for (const t of this.textures) if (t && t.dispose) t.dispose();
    if (this.gradient) this.gradient.dispose();
    for (const o of this.outlineMeshes) if (o.material) o.material.dispose();
    for (const u of this.objectUrls) URL.revokeObjectURL(u);
    this.objectUrls = [];
  }
}

/** entries: [{ name, bytes: Uint8Array }] — zip archives are expanded here. */
export async function loadMMDModel(entries) {
  const files = [];
  for (const e of entries) {
    const name = String(e.name || 'file');
    let bytes = e.bytes;
    if (bytes instanceof ArrayBuffer) bytes = new Uint8Array(bytes);
    if (!bytes || !bytes.length) continue;
    if (/\.zip$/i.test(name)) {
      let list;
      try { list = unzipSync(bytes); } catch (err) { throw new Error('ZIP 解压失败，文件可能损坏'); }
      for (const p of Object.keys(list)) {
        if (p.endsWith('/') || /(^|\/)(__MACOSX|\.DS_Store)/i.test(p)) continue;
        files.push({ name: p, bytes: list[p] });
      }
    } else {
      files.push({ name, bytes });
    }
  }
  const modelFile = files.find(f => /\.pmx$/i.test(f.name)) || files.find(f => /\.pmd$/i.test(f.name));
  if (!modelFile) throw new Error('没有找到 .pmx / .pmd 模型文件（也可以整体打包成 .zip）');
  const format = /\.pmx$/i.test(modelFile.name) ? 'pmx' : 'pmd';
  const buf = modelFile.bytes.buffer.slice(modelFile.bytes.byteOffset, modelFile.bytes.byteOffset + modelFile.bytes.byteLength);
  let data;
  try {
    data = format === 'pmx' ? parser.parsePmx(buf, true) : parser.parsePmd(buf, true);
  } catch (err) {
    let msg = typeof err === 'string' ? err : ((err && err.message) || '文件格式错误');
    if (/unsupport bone type/i.test(msg)) msg = '模型使用了 QDEF 顶点权重，暂不支持';
    throw new Error('解析失败：' + msg);
  }
  const model = new MMDModel(data, format, modelFile.name, files);
  return await model.build();
}

/** VMD → preview keyframes (30 fps, right-handed, 1 MMD unit = 0.08 stage units). */
export function parseVmdToKeys(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const buf = u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength);
  let vmd;
  try { vmd = parser.parseVmd(buf, true); } catch (err) {
    const msg = typeof err === 'string' ? err : ((err && err.message) || '文件格式错误');
    throw new Error('解析失败：' + msg);
  }
  const UNIT = 0.08;
  const boneMaps = new Map();
  // Standard bones are stored under their canonical name; every other track is
  // kept under its NFKC-normalised name so imported models can drive fingers,
  // shoulders, 上半身2 / 下半身, 捩 bones, 足ＩＫ etc. by name.
  const BONE_LOOKUP = new Map(BONES.map(b => [normName(b), b]));
  for (const m of vmd.motions) {
    const raw = String(m.boneName || '').trim();
    if (!raw) continue;
    const key = normName(raw);
    const std = BONE_LOOKUP.get(key);
    const name = std || key;
    const frame = Math.max(0, Math.round(m.frameNum));
    if (frame > 1800) continue;
    let map = boneMaps.get(name);
    if (!map) { map = new Map(); boneMaps.set(name, map); }
    const q = { x: m.rotation[0], y: m.rotation[1], z: m.rotation[2], w: m.rotation[3] };
    const e = qToEuler(q);
    map.set(frame, {
      bone: name, frame,
      euler: [e[0], e[1], e[2]],
      position: [m.position[0] * UNIT, m.position[1] * UNIT, m.position[2] * UNIT]
    });
  }
  const boneKeys = [];
  for (const [bone, map] of boneMaps) {
    for (const k of [...map.values()].sort((a, b) => a.frame - b.frame)) boneKeys.push(k);
  }
  const morphMaps = new Map();
  const MORPH_SET = new Set(MORPHS);
  for (const m of vmd.morphs) {
    const name = String(m.morphName || '').trim();
    if (!MORPH_SET.has(name)) continue;
    const frame = Math.max(0, Math.round(m.frameNum));
    if (frame > 1800) continue;
    let map = morphMaps.get(name);
    if (!map) { map = new Map(); morphMaps.set(name, map); }
    map.set(frame, { morph: name, frame, value: clamp01(m.weight) });
  }
  const morphKeys = [];
  for (const [morph, map] of morphMaps) {
    for (const k of [...map.values()].sort((a, b) => a.frame - b.frame)) morphKeys.push(k);
  }
  let maxFrame = 0;
  for (const k of boneKeys) maxFrame = Math.max(maxFrame, k.frame);
  for (const k of morphKeys) maxFrame = Math.max(maxFrame, k.frame);
  return { boneKeys, morphKeys, maxFrame, boneNames: [...boneMaps.keys()], morphNames: [...morphMaps.keys()] };
}
