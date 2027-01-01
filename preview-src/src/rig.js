import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { qFromEuler, DEG } from './math.js';
import { BONES, REST, STAGES, LIGHTS } from './data.js';
import { CEL_UNIFORMS } from './cel.js';

// ---------- module-level caches (one world per page) ----------
const geos = new Map();
function geo(key, make) {
  let g = geos.get(key);
  if (!g) { g = make(); geos.set(key, g); }
  return g;
}
function sphere(r = 1, w = 20, h = 14) { return geo(`s|${r}|${w}|${h}`, () => new THREE.SphereGeometry(r, w, h)); }
function capsule(r, total) {
  return geo(`c|${r}|${total}`, () => new THREE.CapsuleGeometry(r, Math.max(0.002, total - 2 * r), 6, 16));
}
function cylinder(rt, rb, h, seg = 40) { return geo(`cy|${rt}|${rb}|${h}|${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg)); }
function torus(ring, pipe) {
  return geo(`t|${ring}|${pipe}`, () => {
    const g = new THREE.TorusGeometry(ring, pipe, 12, 44);
    g.rotateX(Math.PI / 2);
    return g;
  });
}

function pleatedSkirtGeo(topR, bottomR, height, pleats, depth) {
  const segments = pleats * 2;
  const pos = [];
  const idx = [];
  for (let i = 0; i <= segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const ridge = i % 2 === 1;
    const tr = topR * (ridge ? 1.012 : 1);
    const br = bottomR + (ridge ? depth : 0);
    const cy = ridge ? 0.008 : 0;
    pos.push(tr * Math.cos(a), 0, tr * Math.sin(a));
    pos.push(br * Math.cos(a), -height + cy, br * Math.sin(a));
  }
  for (let i = 0; i < segments; i++) {
    const t0 = i * 2, b0 = i * 2 + 1, t1 = (i + 1) * 2, b1 = (i + 1) * 2 + 1;
    idx.push(t0, b0, t1, t1, b0, b1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function createWorld(canvas) {
  // ---------- renderer ----------
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.setClearColor(0x1d1847, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 120);

  // sky gradient background (CanvasTexture)
  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 4; skyCanvas.height = 256;
  const skyCtx = skyCanvas.getContext('2d');
  const skyTex = new THREE.CanvasTexture(skyCanvas);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  scene.background = skyTex;

  // ---------- materials ----------
  const toonGradient = (() => {
    const data = new Uint8Array([64, 142, 208, 255]);
    const t = new THREE.DataTexture(data, data.length, 1, THREE.RedFormat);
    t.minFilter = THREE.NearestFilter;
    t.magFilter = THREE.NearestFilter;
    t.generateMipmaps = false;
    t.needsUpdate = true;
    return t;
  })();

  const matCache = new Map();
  const toon = (hex, emissive = 0x000000, extra = {}) => {
    const key = `t|${hex}|${emissive}|${extra.side || 0}`;
    if (!matCache.has(key)) {
      matCache.set(key, new THREE.MeshToonMaterial({ color: hex, emissive, gradientMap: toonGradient, ...extra }));
    }
    return matCache.get(key);
  };
  const flat = (hex, extra = {}) => new THREE.MeshBasicMaterial({ color: hex, ...extra });
  const outlineMat = new THREE.MeshBasicMaterial({ color: 0x241c3d, side: THREE.BackSide });

  const outlineMeshes = [];
  function addOutline(mesh, s = 1.055) {
    const o = new THREE.Mesh(mesh.geometry, outlineMat);
    o.scale.setScalar(s);
    o.castShadow = false;
    mesh.add(o);
    outlineMeshes.push(o);
    return o;
  }
  function part(parent, geometry, material, o = {}) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...(o.pos || [0, 0, 0]));
    if (o.euler) {
      const q = qFromEuler(o.euler);
      mesh.quaternion.set(q.x, q.y, q.z, q.w);
    }
    mesh.scale.set(...(o.scale || [1, 1, 1]));
    mesh.castShadow = o.shadow !== false;
    parent.add(mesh);
    if (o.outline !== false) addOutline(mesh, o.outlineScale || 1.055);
    return mesh;
  }
  function ball(parent, half, material, o = {}) {
    return part(parent, sphere(1, 20, 14), material, { ...o, scale: half });
  }

  const skinMat = toon(0xFFE8DC, 0x4C2B24);
  const whiteMat = toon(0xFBFAFF, 0x33323F);
  const navyDS = toon(0x2C327A, 0x0E1130, { side: THREE.DoubleSide });
  const whiteDS = toon(0xFBFAFF, 0x2B2A3A, { side: THREE.DoubleSide });
  const navyDeepMat = toon(0x1B2155, 0x070A1E);
  const hairMat = toon(0x8FE7F5, 0x16323D);
  const hairDeepMat = toon(0x6F8DF2, 0x161B45);
  const hairDarkMat = toon(0x4A5CC9, 0x11142F);
  const armWarmerMat = toon(0x4E5CC4, 0x14183F);
  const tealMat = toon(0x5FE0E8, 0x1B4E58);
  const ribbonMat = toon(0xFFB84D, 0x3A2200);
  const tail1Mat = toon(0x86E4F4, 0x123744);
  const tail2Mat = toon(0x59BFEA, 0x0F2E42);
  const tail3Mat = toon(0x3C8BE0, 0x0C2240);
  const trimMat = toon(0xE8F6FF, 0x222230);

  // ---------- rig ----------
  const rigRoot = new THREE.Group();
  scene.add(rigRoot);
  const builtinGroup = new THREE.Group();
  rigRoot.add(builtinGroup);
  const importedSlot = new THREE.Group();
  rigRoot.add(importedSlot);
  const joints = {};
  const restEulers = {};
  const restOffsets = {};

  function joint(name, parent, pos, euler = [0, 0, 0]) {
    const g = new THREE.Group();
    g.position.set(...pos);
    const q = qFromEuler(euler);
    g.quaternion.set(q.x, q.y, q.z, q.w);
    parent.add(g);
    joints[name] = g;
    restEulers[name] = euler.slice();
    restOffsets[name] = pos.slice();
    return g;
  }

  // ===== body =====
  const center = joint('センター', builtinGroup, [0, 0, 0]);
  ball(center, [0.118, 0.10, 0.10], skinMat, { pos: [0, 0.585, 0], outline: true });
  part(center, torus(0.118, 0.018), navyDeepMat, { pos: [0, 0.705, 0], scale: [1, 1, 0.9], outline: false });

  const skirtNode = new THREE.Group();
  skirtNode.position.set(0, 0.705, 0);
  center.add(skirtNode);
  part(skirtNode, pleatedSkirtGeo(0.112, 0.27, 0.215, 18, 0.022), navyDS, { scale: [1, 1, 0.92] });
  part(skirtNode, cylinder(0.085, 0.232, 0.238, 44), whiteDS, { pos: [0, -0.119, 0], scale: [1, 1, 0.92], outline: false });
  part(skirtNode, torus(0.266, 0.010), tealMat, { pos: [0, -0.208, 0], scale: [1, 1, 0.92], outline: false });

  const upper = joint('上半身', center, [0, 0.70, 0]);
  part(upper, capsule(0.105, 0.30), whiteMat, { pos: [0, 0.10, 0], scale: [1, 1, 0.84], outlineScale: 1.045 });

  const chest = joint('上半身2', upper, [0, 0.13, 0]);
  part(chest, cylinder(0.052, 0.178, 0.085, 44), navyDS, { pos: [0, 0.094, 0], scale: [1, 1, 0.86], outlineScale: 1.04 });
  part(chest, torus(0.170, 0.009), trimMat, { pos: [0, 0.054, 0], scale: [1, 1, 0.86], outline: false });

  const bowFlat = flat(0xFFB84D);
  ball(chest, [0.028, 0.026, 0.020], bowFlat, { pos: [0, 0.018, 0.100], outline: true });
  ball(chest, [0.050, 0.032, 0.018], bowFlat, { pos: [-0.052, 0.022, 0.090], euler: [0, 20, -16], outline: true });
  ball(chest, [0.050, 0.032, 0.018], bowFlat, { pos: [0.052, 0.022, 0.090], euler: [0, -20, 16], outline: true });
  part(chest, capsule(0.013, 0.10), ribbonMat, { pos: [-0.03, -0.035, 0.098], euler: [12, 0, 18], outlineScale: 1.1 });
  part(chest, capsule(0.013, 0.10), ribbonMat, { pos: [0.03, -0.035, 0.098], euler: [12, 0, -18], outlineScale: 1.1 });

  const neck = joint('首', chest, [0, 0.115, 0]);
  part(neck, cylinder(0.036, 0.036, 0.09, 24), skinMat, { pos: [0, 0.03, 0], outlineScale: 1.08 });

  const head = joint('頭', neck, [0, 0.06, 0]);
  const faceAnchor = new THREE.Group();
  faceAnchor.position.set(0, 0.225, 0);
  head.add(faceAnchor);

  // ===== legs =====
  for (const sign of [-1, 1]) {
    const isLeft = sign > 0;
    const leg = joint(isLeft ? '左足' : '右足', center, [sign * 0.078, 0.585, 0]);
    part(leg, capsule(0.060, 0.29), skinMat, { pos: [0, -0.125, 0], outlineScale: 1.07 });
    const knee = joint(isLeft ? '左ひざ' : '右ひざ', leg, [0, -0.25, 0]);
    part(knee, capsule(0.057, 0.28), whiteMat, { pos: [0, -0.10, 0], outlineScale: 1.07 });
    part(knee, torus(0.060, 0.012), tealMat, { pos: [0, -0.012, 0], outline: false });
    const ankle = joint(isLeft ? '左足首' : '右足首', knee, [0, -0.235, 0]);
    part(ankle, capsule(0.050, 0.165), navyDeepMat, { pos: [0, -0.035, 0.035], euler: [90, 0, 0], outlineScale: 1.07 });
    part(ankle, sphere(0.018, 12, 10), toon(0xFFD36E, 0x4A3200), { pos: [0, 0, 0.075], outline: false });
  }

  // ===== arms =====
  for (const sign of [-1, 1]) {
    const isLeft = sign > 0;
    const restZ = isLeft ? 14 : -14;
    const arm = joint(isLeft ? '左腕' : '右腕', chest, [sign * 0.155, 0.055, 0], [0, 0, restZ]);
    part(arm, capsule(0.046, 0.21), skinMat, { pos: [0, -0.105, 0], outlineScale: 1.08 });
    part(arm, sphere(0.092, 24, 16), whiteMat, { pos: [0, 0, 0], scale: [1.02, 0.92, 1.02] });
    part(arm, torus(0.066, 0.014), toon(0x2C327A, 0x0A0D2A), { pos: [0, -0.075, 0], outline: false });
    const elbow = joint(isLeft ? '左ひじ' : '右ひじ', arm, [0, -0.18, 0]);
    part(elbow, capsule(0.043, 0.19), armWarmerMat, { pos: [0, -0.085, 0], outlineScale: 1.08 });
    part(elbow, torus(0.050, 0.012), tealMat, { pos: [0, -0.015, 0], outline: false });
    part(elbow, torus(0.042, 0.011), trimMat, { pos: [0, -0.165, 0], outline: false });
    const wrist = joint(isLeft ? '左手首' : '右手首', elbow, [0, -0.175, 0]);
    part(wrist, sphere(0.052, 18, 14), skinMat, { pos: [0, -0.025, 0.005], scale: [0.92, 1.05, 0.82], outlineScale: 1.09 });
    part(wrist, sphere(0.020, 12, 10), skinMat, { pos: [-sign * 0.038, -0.020, 0.030], outlineScale: 1.1 });
  }

  // ===== head & face =====
  part(faceAnchor, sphere(0.235, 44, 32), skinMat, { scale: [1, 0.96, 0.94], outlineScale: 1.035 });
  for (const sign of [-1, 1]) {
    part(faceAnchor, sphere(0.048, 20, 14), skinMat, { pos: [sign * 0.226, -0.012, 0], scale: [0.55, 1, 0.75], outlineScale: 1.06 });
  }

  const eyeContainers = [];
  const eyeDarkM = flat(0x2B3A8E);
  const eyeLightM = flat(0x6FE6FF);
  const whiteM = flat(0xffffff);
  const lashM = flat(0x1B2155);
  const browM = flat(0x4A5CC9);
  const brows = [];
  for (const sign of [-1, 1]) {
    const c = new THREE.Group();
    c.position.set(sign * 0.082, 0.008, 0.200);
    faceAnchor.add(c);
    ball(c, [0.055, 0.074, 0.012], eyeDarkM, { outline: false, shadow: false });
    ball(c, [0.042, 0.062, 0.010], eyeLightM, { pos: [0, -0.008, 0.009], outline: false, shadow: false });
    ball(c, [0.020, 0.034, 0.009], eyeDarkM, { pos: [0, -0.004, 0.017], outline: false, shadow: false });
    ball(c, [0.017, 0.019, 0.008], whiteM, { pos: [-0.018, 0.032, 0.022], outline: false, shadow: false });
    ball(c, [0.008, 0.009, 0.007], whiteM, { pos: [0.021, -0.026, 0.022], outline: false, shadow: false });
    eyeContainers.push(c);

    part(faceAnchor, capsule(0.0095, 0.128), lashM, {
      pos: [sign * 0.086, 0.094, 0.202], euler: [0, 0, sign > 0 ? -78 : 78],
      scale: [1, 1, 0.45], outline: false, shadow: false
    });

    const brow = part(faceAnchor, capsule(0.007, 0.066), browM, {
      pos: [sign * 0.086, 0.130, 0.200], euler: [0, 0, sign > 0 ? 76 : -76],
      scale: [1, 1, 0.45], outline: false, shadow: false
    });
    brows.push({ mesh: brow, sign, base: sign > 0 ? 76 : -76 });
  }

  const blushMats = [];
  for (const sign of [-1, 1]) {
    const m = new THREE.MeshBasicMaterial({ color: 0xFF7CA8, transparent: true, opacity: 0.2, depthWrite: false });
    blushMats.push(m);
    const mesh = new THREE.Mesh(sphere(1, 16, 12), m);
    mesh.position.set(sign * 0.132, -0.048, 0.192);
    mesh.scale.set(0.048, 0.026, 0.008);
    faceAnchor.add(mesh);
  }

  const mouthDarkM = flat(0x8E3159);
  const tongueM = flat(0xFF8FA8);
  const mouthNode = (build) => {
    const g = new THREE.Group();
    g.position.set(0, -0.088, 0.212);
    faceAnchor.add(g);
    build(g);
    return g;
  };
  const mouthNeutral = mouthNode(g => { ball(g, [0.027, 0.008, 0.010], mouthDarkM, { outline: false, shadow: false }); });
  const mouthSmile = mouthNode(g => {
    ball(g, [0.056, 0.022, 0.010], mouthDarkM, { pos: [0, 0.006, 0], outline: false, shadow: false });
    ball(g, [0.030, 0.010, 0.008], tongueM, { pos: [0, -0.004, 0.006], outline: false, shadow: false });
  });
  const mouthOpen = mouthNode(g => {
    ball(g, [0.034, 0.048, 0.010], mouthDarkM, { pos: [0, -0.006, 0], outline: false, shadow: false });
    ball(g, [0.023, 0.022, 0.008], tongueM, { pos: [0, -0.030, 0.006], outline: false, shadow: false });
  });
  const mouthO = mouthNode(g => { ball(g, [0.022, 0.030, 0.010], mouthDarkM, { outline: false, shadow: false }); });
  mouthSmile.visible = false;
  mouthOpen.visible = false;
  mouthO.visible = false;

  // ===== hair =====
  part(faceAnchor, sphere(0.252, 44, 32), hairMat, { pos: [0, 0.035, -0.048], scale: [1.02, 1, 1], outlineScale: 1.035 });

  [-0.15, -0.075, 0, 0.075, 0.15].forEach((fx, i) => {
    const isCenter = i === 2;
    const y = isCenter ? 0.148 : 0.158 - Math.abs(fx) * 0.18;
    const z = 0.186 - Math.abs(fx) * 0.26;
    const tilt = -fx * 120;
    part(faceAnchor, capsule(0.040, isCenter ? 0.185 : 0.155), i % 2 === 0 ? hairMat : hairDeepMat, {
      pos: [fx, y, z], euler: [6, 0, tilt], scale: [1, 1, 0.62], outlineScale: 1.08
    });
  });

  for (const sign of [-1, 1]) {
    part(faceAnchor, capsule(0.042, 0.30), hairDeepMat, {
      pos: [sign * 0.214, -0.055, 0.045], euler: [0, 0, sign * 7], scale: [1, 1, 0.72], outlineScale: 1.08
    });
  }

  part(faceAnchor, capsule(0.018, 0.15), hairMat, { pos: [0.025, 0.30, 0.01], euler: [10, 0, -34], outlineScale: 1.1 });
  part(faceAnchor, capsule(0.013, 0.10), hairDeepMat, { pos: [-0.02, 0.30, 0.005], euler: [8, 0, 24], outlineScale: 1.1 });

  for (const sign of [-1, 1]) {
    const isLeft = sign > 0;
    const j = joint(isLeft ? '左髪' : '右髪', faceAnchor, [sign * 0.196, 0.165, -0.040]);
    part(j, sphere(0.055, 20, 14), ribbonMat, { scale: [1, 0.82, 1], outlineScale: 1.08 });
    part(j, sphere(0.026, 14, 10), tealMat, { pos: [sign * 0.040, 0.010, 0.035], outline: false });
    part(j, capsule(0.068, 0.31), hairMat, { pos: [sign * 0.050, -0.13, 0], euler: [0, 0, sign * 22], outlineScale: 1.06 });
    part(j, capsule(0.060, 0.31), hairDeepMat, { pos: [sign * 0.140, -0.345, 0], euler: [0, 0, sign * 6], outlineScale: 1.06 });
    part(j, capsule(0.050, 0.29), hairDarkMat, { pos: [sign * 0.188, -0.565, 0], euler: [0, 0, sign * -6], outlineScale: 1.06 });
    part(j, sphere(0.052, 20, 14), hairDarkMat, { pos: [sign * 0.198, -0.712, 0], scale: [0.72, 1.25, 0.72], outlineScale: 1.07 });
  }

  part(faceAnchor, sphere(0.052, 20, 14), toon(0x5FE0E8, 0x15454F), {
    pos: [0.176, 0.178, 0.128], scale: [0.9, 0.52, 0.28], euler: [0, -20, 22], outlineScale: 1.08
  });
  part(faceAnchor, sphere(0.036, 20, 14), toon(0xB8F6FF, 0x1E5560), {
    pos: [0.208, 0.198, 0.118], scale: [0.9, 0.55, 0.28], euler: [0, -20, -30], outlineScale: 1.08
  });

  // ===== whale tail =====
  const t1 = joint('しっぽ1', center, [0, 0.645, -0.115], [26, 0, 0]);
  part(t1, capsule(0.056, 0.27), tail1Mat, { pos: [0, 0, -0.105], euler: [-90, 0, 0], outlineScale: 1.07 });
  const t2 = joint('しっぽ2', t1, [0, 0, -0.205], [-28, 0, 0]);
  part(t2, capsule(0.046, 0.23), tail2Mat, { pos: [0, 0, -0.085], euler: [-90, 0, 0], outlineScale: 1.08 });
  const t3 = joint('しっぽ3', t2, [0, 0, -0.165], [-22, 0, 0]);
  part(t3, capsule(0.034, 0.14), tail3Mat, { pos: [0, 0, -0.045], euler: [-90, 0, 0], outlineScale: 1.09 });
  for (const sign of [-1, 1]) {
    part(t3, sphere(0.060, 20, 14), tail3Mat, {
      pos: [sign * 0.058, 0, -0.095], euler: [0, sign * -22, 0], scale: [1.45, 0.24, 0.85], outlineScale: 1.12
    });
  }

  // ===== bone markers =====
  const markerNormal = new THREE.MeshBasicMaterial({ color: 0xFFC24D, depthTest: false, transparent: true });
  const markerSelected = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, depthTest: false, transparent: true });
  const markers = [];
  for (const name of BONES) {
    if (!joints[name]) continue;
    const m = new THREE.Mesh(sphere(0.024, 12, 10), markerNormal);
    m.renderOrder = 60;
    m.visible = false;
    m.userData.bone = name;
    m.userData.mats = [markerNormal, markerSelected];
    joints[name].add(m);
    markers.push(m);
  }
  const builtinMarkers = markers;
  let activeMarkers = builtinMarkers;
  let activeOutline = outlineMeshes;
  let activeHandle = null;

  function applyMorphs(v) {
    const blink = v['まばたき'] || 0, smile = v['笑い'] || 0, open = v['あ'] || 0;
    const angry = v['怒り'] || 0, surprise = v['びっくり'] || 0, shy = v['照れ'] || 0;

    const eyeOpen = Math.max(0.05, (1 - 0.93 * blink) * (1 - 0.28 * smile) * (1 + 0.10 * surprise));
    for (const c of eyeContainers) c.scale.set(1, eyeOpen, 1);

    for (const b of brows) {
      const angle = b.base + b.sign * 18 * angry - b.sign * 6 * surprise;
      const y = 0.130 + 0.022 * surprise - 0.012 * angry;
      b.mesh.position.set(b.sign * 0.086, y, 0.200);
      const q = qFromEuler([0, 0, angle]);
      b.mesh.quaternion.set(q.x, q.y, q.z, q.w);
    }

    const blush = Math.min(1, 0.10 + 0.62 * shy + 0.20 * smile);
    for (const m of blushMats) m.opacity = blush;

    mouthNeutral.visible = mouthSmile.visible = mouthOpen.visible = mouthO.visible = false;
    if (surprise > 0.45) {
      mouthO.visible = true;
      const s = 0.8 + 0.5 * surprise;
      mouthO.scale.set(s, s, 1);
    } else if (open > 0.22) {
      mouthOpen.visible = true;
      mouthOpen.scale.set(0.8 + 0.45 * open, 0.55 + 0.9 * open, 1);
    } else if (smile > 0.30) {
      mouthSmile.visible = true;
      mouthSmile.scale.set(0.75 + 0.45 * smile, 0.55 + 0.9 * smile, 1);
    } else {
      mouthNeutral.visible = true;
      mouthNeutral.scale.set(0.9 + 0.2 * smile, 1, 1);
    }
  }

  // ===== stage =====
  const floorMat = new THREE.MeshLambertMaterial({ color: 0x2b2460 });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(16, 64), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const pedestalMat = new THREE.MeshLambertMaterial({ color: 0xf0ebff, emissive: 0x1a1630 });
  const pedestal = new THREE.Mesh(cylinder(1.26, 1.26, 0.05, 72), pedestalMat);
  pedestal.position.y = -0.005;
  pedestal.receiveShadow = true;
  scene.add(pedestal);

  const ringMat = new THREE.MeshBasicMaterial({ color: 0x8ff4ff });
  const ringOuter = new THREE.Mesh(new THREE.TorusGeometry(1.26, 0.016, 10, 100).rotateX(Math.PI / 2), ringMat);
  ringOuter.position.y = 0.022;
  scene.add(ringOuter);
  const innerRingMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.4 });
  const ringInner = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.008, 8, 80).rotateX(Math.PI / 2), innerRingMat);
  ringInner.position.y = 0.023;
  scene.add(ringInner);

  const gridMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16, depthWrite: false });
  const gridPos = [];
  const addGridLine = (ax, az, bx, bz) => {
    gridPos.push(ax, 0.009, az, bx, 0.009, bz);
  };
  for (const radius of [1.55, 1.85, 2.15, 2.45, 2.75, 3.1]) {
    const seg = 64;
    for (let s = 0; s < seg; s++) {
      const a0 = (s / seg) * Math.PI * 2, a1 = ((s + 1) / seg) * Math.PI * 2;
      addGridLine(radius * Math.cos(a0), radius * Math.sin(a0), radius * Math.cos(a1), radius * Math.sin(a1));
    }
  }
  for (let r = 0; r < 16; r++) {
    const a = (r / 16) * Math.PI * 2;
    addGridLine(1.32 * Math.cos(a), 1.32 * Math.sin(a), 3.15 * Math.cos(a), 3.15 * Math.sin(a));
  }
  const gridGeo = new THREE.BufferGeometry();
  gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPos, 3));
  const grid = new THREE.LineSegments(gridGeo, gridMat);
  scene.add(grid);

  // particles
  const particleRoot = new THREE.Group();
  scene.add(particleRoot);
  const particles = [];
  const particleSeeds = [];
  const particleGeo = sphere(1, 8, 8);
  for (let i = 0; i < 26; i++) {
    const color = i % 3 === 0 ? 0x8ff4ff : 0xf3ecff;
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.62, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 8), m);
    const size = 0.010 + Math.random() * 0.016;
    mesh.scale.setScalar(size);
    mesh.renderOrder = 5;
    particleRoot.add(mesh);
    particles.push(mesh);
    particleSeeds.push({
      x: Math.random() * 4 - 2, z: Math.random() * 3.2 - 2.8,
      speed: 0.10 + Math.random() * 0.16, phase: Math.random() * 6.28, sway: 0.12 + Math.random() * 0.30
    });
  }

  // lights
  const ambient = new THREE.AmbientLight(0xc3b4ff, 0.62);
  scene.add(ambient);

  const keyLight = new THREE.DirectionalLight(0xfff1e2, 1.35);
  keyLight.position.set(2.2, 3.4, 3.0);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -2.4;
  keyLight.shadow.camera.right = 2.4;
  keyLight.shadow.camera.top = 3.2;
  keyLight.shadow.camera.bottom = -0.4;
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 12;
  keyLight.shadow.bias = -0.0008;
  keyLight.shadow.normalBias = 0.02;
  keyLight.shadow.radius = 5;
  scene.add(keyLight);
  scene.add(keyLight.target);

  const fillLight = new THREE.DirectionalLight(0xc9b6ff, 0.35);
  fillLight.position.set(-3.0, 1.6, 2.4);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0x86ebff, 0.8);
  rimLight.position.set(-1.4, 2.2, -3.0);
  scene.add(rimLight);

  // ---------- post processing ----------
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.44, 0.55, 0.92);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  // ---------- API ----------
  function setSize(w, h) {
    if (w <= 0 || h <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function applyStage(styleKey) {
    const p = STAGES[styleKey] || STAGES.neon;
    const g = skyCtx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, p.top);
    g.addColorStop(1, p.bottom);
    skyCtx.fillStyle = g;
    skyCtx.fillRect(0, 0, 4, 256);
    skyTex.needsUpdate = true;

    floorMat.color.setHex(p.floor);
    pedestalMat.color.setHex(p.pedestal);
    pedestalMat.emissive.setHex(p.bright ? 0x2c2a3a : 0x1a1630);
    ringMat.color.setHex(p.accent);
    innerRingMat.color.setHex(p.bright ? 0x5a4a70 : 0xffffff);
    innerRingMat.opacity = p.bright ? 0.34 : 0.4;
    gridMat.color.setHex(p.gridColor);
    gridMat.opacity = p.gridAlpha;
  }

  const celDir = new THREE.Vector3();
  const celQ = new THREE.Quaternion();

  function applyLights(state) {
    const p = LIGHTS[state.lightStyle] || LIGHTS.lumi;
    const bright = (STAGES[state.stageStyle] || STAGES.neon).bright;
    const lv = state.lightIntensity, am = state.ambient;
    keyLight.color.setHex(p.key);
    fillLight.color.setHex(p.fill);
    rimLight.color.setHex(p.rim);
    ambient.color.setHex(p.ambient);
    if (bright) {
      ambient.intensity = 0.92 * am;
      keyLight.intensity = 1.05 * lv;
      fillLight.intensity = 0.4 * lv;
      rimLight.intensity = 0.4 * lv;
    } else {
      ambient.intensity = 0.62 * am;
      keyLight.intensity = 1.35 * lv;
      fillLight.intensity = 0.35 * lv;
      rimLight.intensity = 0.8 * lv;
    }
    bloomPass.strength = state.bloom * (bright ? 0.42 : 1.0);
    renderer.toneMappingExposure = Math.max(0.3, 1 + state.exposure);
    canvas.style.filter = `saturate(${state.saturation})`;
    grid.visible = state.showGrid;
    particleRoot.visible = state.showParticles;

    // 三渲二预设的全局量：主光方向（视空间）、灯光色（MMD 基准 0.6）、边缘光色
    celDir.copy(keyLight.position).normalize().applyQuaternion(celQ.copy(camera.quaternion).invert());
    CEL_UNIFORMS.uCelLightDir.value.copy(celDir);
    const ki = Math.min(1.5, keyLight.intensity);
    CEL_UNIFORMS.uCelLightTint.value.set(keyLight.color.r * ki * 0.6, keyLight.color.g * ki * 0.6, keyLight.color.b * ki * 0.6);
    CEL_UNIFORMS.uCelRimColor.value.copy(keyLight.color);
  }

  function updateParticles(t) {
    if (!particleRoot.visible) return;
    const H = 3.4;
    for (let i = 0; i < particles.length; i++) {
      const s = particleSeeds[i];
      const y = ((s.speed * t + s.phase * 0.3) % H + H) % H;
      const x = s.x + Math.sin(t * 0.45 + s.phase) * s.sway;
      const z = s.z + Math.cos(t * 0.38 + s.phase * 1.3) * s.sway * 0.7;
      particles[i].position.set(x, y, z);
      const fade = Math.sin(Math.min(1, Math.max(0, y / H)) * Math.PI);
      particles[i].material.opacity = 0.18 + 0.68 * fade;
    }
  }

  function setOutline(on) {
    for (const o of activeOutline) o.visible = on;
  }

  function setMarkers(visible, selected) {
    for (const m of activeMarkers) {
      m.visible = visible;
      const isSel = m.userData.bone === selected;
      const mats = m.userData.mats || [markerNormal, markerSelected];
      m.material = isSel ? mats[1] : mats[0];
      const s = isSel ? 1.7 : 1;
      m.scale.set(s, s, s);
    }
  }

  // Swap between the built-in character and an imported MMD model (null = built-in).
  // The handle exposes { root, markers, outlineMeshes }.
  function setActiveHandle(handle) {
    activeHandle = handle || null;
    while (importedSlot.children.length) importedSlot.remove(importedSlot.children[0]);
    if (activeHandle) importedSlot.add(activeHandle.root);
    builtinGroup.visible = !activeHandle;
    activeMarkers = activeHandle ? (activeHandle.markers || []) : builtinMarkers;
    activeOutline = activeHandle ? (activeHandle.outlineMeshes || []) : outlineMeshes;
    setMarkers(false, null);
  }

  function setCameraPose(pose) {
    const yaw = pose.yaw * DEG, pitch = pose.pitch * DEG;
    const x = Math.sin(yaw) * Math.cos(pitch) * pose.distance;
    const y = pose.targetY + Math.sin(pitch) * pose.distance;
    const z = Math.cos(yaw) * Math.cos(pitch) * pose.distance;
    camera.position.set(x, y, z);
    camera.lookAt(0, pose.targetY, 0);
    if (Math.abs(camera.fov - pose.fov) > 0.001) {
      camera.fov = pose.fov;
      camera.updateProjectionMatrix();
    }
  }

  function render() {
    composer.render();
  }

  applyStage('neon');
  applyLights({
    lightStyle: 'lumi', stageStyle: 'neon', lightIntensity: 1, ambient: 1,
    bloom: 0.42, exposure: 0, saturation: 1.06, showGrid: true, showParticles: true
  });
  applyMorphs({});

  return {
    renderer, scene, camera, canvas, rigRoot, joints, restEulers, restOffsets,
    applyMorphs, applyStage, applyLights, updateParticles, setOutline, setMarkers,
    setActiveHandle, getActiveHandle: () => activeHandle,
    setCameraPose, setSize, render, markers: builtinMarkers, outlineCount: outlineMeshes.length
  };
}
