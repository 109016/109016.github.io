import { DEG, clamp, qFromEuler, qMul, sampleBone, sampleMorph, sampleCamera } from './math.js';
import { BONES, BONE_LABEL, REST, MORPHS, MORPH_LABEL, FPS, STAGES, LIGHTS, CAMERA_PRESETS } from './data.js';
import { createWorld } from './rig.js';
import { loadMMDModel, parseVmdToKeys } from './mmd.js';
import { MATERIAL_PRESETS, PRESET_BY_ID } from './cel.js';

// =====================================================================
// Icons
// =====================================================================
const ICON_PATHS = {
  box: '<path d="M12 3l8 4.6v8.8L12 21l-8-4.6V7.6L12 3z"/><path d="M4 7.6l8 4.6 8-4.6M12 12.2V21"/>',
  stand: '<circle cx="12" cy="5" r="2.2"/><path d="M12 7.5v6M8 10.5l4-1.5 4 1.5M12 13.5l-3 6.5M12 13.5l3 6.5"/>',
  face: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.2c1.8 2.4 5.2 2.4 7 0"/><circle cx="9" cy="9.8" r=".8" fill="currentColor" stroke="none"/><circle cx="15" cy="9.8" r=".8" fill="currentColor" stroke="none"/>',
  note: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  sun: '<circle cx="12" cy="12" r="3.6"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>',
  camera: '<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.2l1-1.6h6.6l1 1.6h1.2A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.3"/>',
  sparkles: '<path d="M12 3l1.6 4.6L18 9.2l-4.4 1.6L12 15.4l-1.6-4.6L6 9.2l4.4-1.6L12 3z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z"/>',
  play: '<path d="M8 5.2v13.6L19 12z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.2" fill="currentColor" stroke="none"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevDown: '<path d="M6 9l6 6 6-6"/>',
  chevUp: '<path d="M6 15l6-6 6 6"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  import: '<path d="M12 4v11M7.5 11l4.5 4.5 4.5-4.5M5 19.5h14"/>',
  export: '<path d="M12 15V4M7.5 8.5L12 4l4.5 4.5M5 19.5h14"/>',
  film: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="M8 5v14M16 5v14M3.5 9.5h4.5M3.5 14.5h4.5M16 9.5h4.5M16 14.5h4.5"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 1 1 3.6 2.2c-.8.5-1.2.9-1.2 1.9"/><circle cx="12" cy="16.8" r=".9" fill="currentColor" stroke="none"/>',
  trash: '<path d="M4.5 7h15M9.5 7V4.8h5V7M7 7l.8 12h8.4L17 7M10 11v5M14 11v5"/>',
  reset: '<path d="M4 5v5h5"/><path d="M5.2 10a8 8 0 1 1 1.9 7.4"/>',
  eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M4 4l16 16M9.9 5.9A9.6 9.6 0 0 1 12 5.8c6 0 9.5 6.2 9.5 6.2a17 17 0 0 1-3.3 4M6.2 7.3A16.7 16.7 0 0 0 2.5 12S6 18.2 12 18.2c1.5 0 2.9-.4 4.1-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/>',
  person: '<circle cx="12" cy="7.8" r="3.2"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>',
  cam: '<rect x="3.5" y="7" width="12.5" height="10" rx="2"/><path d="M16 11l4.5-2.5v7L16 13"/>',
  side: '<circle cx="14" cy="7" r="2.8"/><path d="M14 10c-3 0-5 2.5-5 6v4M14 14.5v5.5"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  loop: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
  sliders: '<path d="M4 7h10M18 7h2M4 12h2M10 12h10M4 17h7M15 17h5"/><circle cx="16" cy="7" r="1.8"/><circle cx="8" cy="12" r="1.8"/><circle cx="13" cy="17" r="1.8"/>',
  wind: '<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5"/>'
};
function icon(name, size = 18) {
  const p = ICON_PATHS[name] || ICON_PATHS.sparkles;
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const clone = (o) => JSON.parse(JSON.stringify(o));
const fmtSigned = (v) => (v >= 0 ? '+' : '') + v.toFixed(2);
const fmtDeg = (v) => Math.round(v) + '°';

// =====================================================================
// Motion data → runtime format
// =====================================================================
function normalizedMotion(src) {
  return {
    frames: src.frames,
    boneKeys: src.boneKeys.map(k => ({
      bone: k.bone, frame: k.frame,
      euler: [k.euler.x, k.euler.y, k.euler.z],
      position: [k.position.x, k.position.y, k.position.z]
    })),
    morphKeys: src.morphKeys.map(k => ({ morph: k.morph, frame: k.frame, value: k.value }))
  };
}
const MOTIONS = {};
Object.keys(window.LUMI_DATA.motions).forEach(id => { MOTIONS[id] = normalizedMotion(window.LUMI_DATA.motions[id]); });
const PRESETS = window.LUMI_DATA.presets;

const TOOLS = [
  { id: 'model', title: '模型', subtitle: '角色与模型', icon: 'box' },
  { id: 'rig', title: '骨骼', subtitle: '摆姿势 · 自动记帧', icon: 'stand' },
  { id: 'expression', title: '表情', subtitle: '表情与口型', icon: 'face' },
  { id: 'motion', title: '动作', subtitle: '动作预设 · VMD', icon: 'note' },
  { id: 'light', title: '灯光', subtitle: '光色与画面', icon: 'sun' },
  { id: 'camera', title: '镜头', subtitle: '机位与运镜', icon: 'camera' },
  { id: 'stage', title: '舞台', subtitle: '背景与氛围', icon: 'sparkles' }
];

// =====================================================================
// State
// =====================================================================
const DEFAULT = () => ({
  name: '鲸鱼少女的舞台',
  duration: 240, loop: true,
  boneKeys: clone(MOTIONS.dance.boneKeys),
  morphKeys: clone(MOTIONS.dance.morphKeys),
  cameraKeys: [], cameraTrack: false,
  cameraMode: 'orbit', cameraPose: { ...CAMERA_PRESETS.front }, orbitSpeed: 14,
  lightStyle: 'lumi', lightIntensity: 1, ambient: 1, bloom: 0.42, exposure: 0, saturation: 1.06, outline: true,
  stageStyle: 'neon', showGrid: true, showParticles: true, showBones: false,
  characterVisible: true, characterScale: 1, speed: 1, volume: 0.8,
  modelKind: 'builtin', modelMeta: null, matPreset: 'mmd', physicsOn: true,
  currentFrame: 0, time: 0, isPlaying: false,
  activeTool: null, selectedBone: '上半身', timelineExpanded: true,
  audioName: null, freeCam: { ...CAMERA_PRESETS.front }, activePreset: 'dance'
});

let state = DEFAULT();
const world = createWorld($('#gl'));
const BONE_SET = new Set(BONES);
let stageApplied = null;
let importedHandle = null; // active MMD model handle (kept when switching back to the built-in character)

const audioEl = new Audio();
audioEl.preload = 'auto';

// Tracks
let boneTracks = {}, morphTracks = {}, camKeys = [], uniqueBoneFrames = [], uniqueMorphFrames = [];
let tracksDirty = true;
function markTracks() { tracksDirty = true; }
function rebuildTracks() {
  tracksDirty = false;
  const bt = {};
  for (const k of state.boneKeys) (bt[k.bone] || (bt[k.bone] = [])).push(k);
  for (const b in bt) bt[b].sort((a, c) => a.frame - c.frame);
  boneTracks = bt;
  const mt = {};
  for (const k of state.morphKeys) (mt[k.morph] || (mt[k.morph] = [])).push(k);
  for (const m in mt) mt[m].sort((a, c) => a.frame - c.frame);
  morphTracks = mt;
  camKeys = [...state.cameraKeys].sort((a, c) => a.frame - c.frame);
  uniqueBoneFrames = [...new Set(state.boneKeys.map(k => k.frame))].sort((a, c) => a - c);
  uniqueMorphFrames = [...new Set(state.morphKeys.map(k => k.frame))].sort((a, c) => a - c);
}

function poseAt(frame) {
  return { yaw: state.cameraPose.yaw, pitch: state.cameraPose.pitch, distance: state.cameraPose.distance, targetY: state.cameraPose.targetY, fov: state.cameraPose.fov };
}

// =====================================================================
// Toast
// =====================================================================
let toastTimer = null;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
}

// =====================================================================
// Frame evaluation
// =====================================================================
function effectiveCameraPose(frame = state.time * FPS) {
  if (state.cameraTrack && camKeys.length) {
    const p = sampleCamera(camKeys, frame);
    if (p) return p;
  }
  if (state.cameraMode === 'free') return { ...state.freeCam };
  const base = state.cameraPose;
  if (state.cameraMode === 'orbit') {
    return { ...base, yaw: base.yaw + state.time * state.orbitSpeed };
  }
  return {
    ...base,
    yaw: base.yaw + Math.sin(state.time * 0.30) * 6,
    distance: base.distance * (1 + 0.14 * Math.sin(state.time * 0.55)),
    pitch: base.pitch + Math.sin(state.time * 0.37) * 2
  };
}

function applyFrame() {
  if (tracksDirty) rebuildTracks();
  const t = state.time;
  const frame = t * FPS;

  world.rigRoot.visible = state.characterVisible;
  world.rigRoot.scale.setScalar(state.characterScale);

  const mv = {};
  for (const m of MORPHS) mv[m] = sampleMorph(morphTracks[m], frame);
  const useMMD = state.modelKind === 'mmd' && importedHandle;
  if (importedHandle) importedHandle.setRenderPreset(useMMD ? state.matPreset : 'mmd');

  if (useMMD) {
    importedHandle.beginFrame();
    for (const name of BONES) {
      if (!importedHandle.boneSlots[name]) continue;
      const s = sampleBone(boneTracks[name], [0, 0, 0], frame);
      let q = s.q;
      if (name === '左髪' || name === '右髪') {
        const sign = name === '左髪' ? 1 : -1;
        const extra = qFromEuler([Math.sin(t * 1.55 + sign * 0.5) * 5, 0, Math.sin(t * 1.10 + sign * 0.9) * 5 + sign * 2]);
        q = qMul(q, extra);
      } else if (name === 'しっぽ1' || name === 'しっぽ2' || name === 'しっぽ3') {
        const idx = name === 'しっぽ1' ? 0 : (name === 'しっぽ2' ? 1 : 2);
        const extra = qFromEuler([Math.sin(t * 1.65 - idx * 0.55) * 6, Math.sin(t * 1.05 - idx * 0.45) * 5, 0]);
        q = qMul(q, extra);
      }
      importedHandle.setBone(name, q, s.pos);
    }
    // Every other skeleton match: fingers, shoulders, 上半身2 / 下半身, 腰, 捩 bones,
    // eyes and IK targets (足ＩＫ etc. activate their solver only when keyed).
    for (const name in boneTracks) {
      if (BONE_SET.has(name) || !importedHandle.boneLookup.has(name)) continue;
      const track = boneTracks[name];
      if (!track || !track.length) continue;
      const s = sampleBone(track, [0, 0, 0], frame);
      importedHandle.setBone(name, s.q, s.pos);
    }
    importedHandle.applyMorphs(mv);
    importedHandle.solveIK();
    if (importedHandle.physics) {
      importedHandle.setPhysicsEnabled(state.physicsOn);
      const now = performance.now();
      if (!importedHandle._lastPhys) importedHandle._lastPhys = now;
      const pdt = Math.min(0.05, Math.max(0, (now - importedHandle._lastPhys) / 1000));
      importedHandle._lastPhys = now;
      importedHandle.stepPhysics(pdt, state.isPlaying);
    }
  } else {
    for (const name of BONES) {
      const node = world.joints[name];
      if (!node) continue;
      const restE = world.restEulers[name] || REST[name];
      const restP = world.restOffsets[name] || [0, 0, 0];
      const s = sampleBone(boneTracks[name], restE, frame);
      let q = s.q;
      if (name === '左髪' || name === '右髪') {
        const sign = name === '左髪' ? 1 : -1;
        const extra = qFromEuler([Math.sin(t * 1.55 + sign * 0.5) * 5, 0, Math.sin(t * 1.10 + sign * 0.9) * 5 + sign * 2]);
        q = qMul(q, extra);
      } else if (name === 'しっぽ1' || name === 'しっぽ2' || name === 'しっぽ3') {
        const idx = name === 'しっぽ1' ? 0 : (name === 'しっぽ2' ? 1 : 2);
        const extra = qFromEuler([Math.sin(t * 1.65 - idx * 0.55) * 6, Math.sin(t * 1.05 - idx * 0.45) * 5, 0]);
        q = qMul(q, extra);
      }
      node.position.set(restP[0] + s.pos[0], restP[1] + s.pos[1], restP[2] + s.pos[2]);
      node.quaternion.set(q.x, q.y, q.z, q.w);
    }
    world.applyMorphs(mv);
  }
  world.setOutline(state.outline);
  world.setMarkers(state.showBones, state.selectedBone);

  if (stageApplied !== state.stageStyle) {
    world.applyStage(state.stageStyle);
    stageApplied = state.stageStyle;
  }
  world.setCameraPose(effectiveCameraPose(frame));
  world.applyLights(state);
  world.updateParticles(t);
}

// =====================================================================
// Playback
// =====================================================================
function refreshPlayIcon() {
  $('#btnPlay').innerHTML = icon(state.isPlaying ? 'pause' : 'play', 18);
  $('#btnLoop').classList.toggle('on', state.loop);
  $('#btnSpeed').textContent = state.speed.toFixed(1) + '×';
  const tlOn = state.timelineExpanded && !state.activeTool;
  $('#btnTimeline').classList.toggle('on', tlOn);
}

function updatePlaybar() {
  const cur = state.currentFrame / FPS;
  $('#timeCur').textContent = cur.toFixed(1);
  $('#timeTotal').textContent = `/ ${(state.duration / FPS).toFixed(1)} s`;
  const tool = TOOLS.find(t => t.id === state.activeTool);
  $('#timeSub').textContent = `第 ${state.currentFrame} 帧 · ${tool ? tool.title : '工作台'}`;
}

function play() {
  const dur = state.duration / FPS;
  if (state.time >= dur - 0.01) { state.time = 0; state.currentFrame = 0; }
  if (audioEl.src) {
    audioEl.playbackRate = state.speed;
    audioEl.currentTime = Math.min(state.time, Math.max(0, (audioEl.duration || dur) - 0.02));
    audioEl.play().catch(() => {});
  }
  state.isPlaying = true;
  refreshPlayIcon();
  applyFrame();
}

function pause() {
  state.isPlaying = false;
  if (audioEl.src) audioEl.pause();
  refreshPlayIcon();
}

function togglePlay() { if (state.isPlaying) pause(); else play(); }

function syncAudio() {
  if (!audioEl.src) return;
  audioEl.currentTime = Math.min(state.time, Math.max(0, (audioEl.duration || 0) - 0.02));
}

function seekFrame(f) {
  f = clamp(Math.round(f), 0, state.duration);
  state.currentFrame = f;
  state.time = f / FPS;
  if (importedHandle) importedHandle.physicsReset();
  syncAudio();
  applyFrame();
  onFrameChanged();
}

function setSpeed(v) {
  state.speed = clamp(v, 0.25, 2);
  if (audioEl.src) audioEl.playbackRate = state.speed;
  refreshPlayIcon();
}

function cycleSpeed() {
  const values = [0.5, 1.0, 1.5, 2.0];
  const idx = values.findIndex(v => Math.abs(v - state.speed) < 0.01);
  setSpeed(values[(idx + 1) % values.length]);
}

function advance(dt) {
  const dur = Math.max(0.001, state.duration / FPS);
  if (audioEl.src && !audioEl.paused) state.time = audioEl.currentTime;
  else state.time += dt * state.speed;

  if (state.time >= dur) {
    if (state.loop) {
      state.time = state.time % dur;
      if (importedHandle) importedHandle.physicsReset();
      if (audioEl.src) {
        audioEl.currentTime = Math.min(state.time, Math.max(0, (audioEl.duration || dur) - 0.02));
        audioEl.play().catch(() => {});
      }
    } else {
      state.time = dur;
      pause();
    }
  }
  const f = clamp(Math.round(state.time * FPS), 0, state.duration);
  if (f !== state.currentFrame) {
    state.currentFrame = f;
    onFrameChanged();
  }
}

function onFrameChanged() {
  updatePlaybar();
  syncPanelLive();
  drawTimeline();
}

// =====================================================================
// Editing
// =====================================================================
function activeRestEuler(bone) {
  if (state.modelKind === 'mmd' && importedHandle) return [0, 0, 0];
  return world.restEulers[bone] || REST[bone] || [0, 0, 0];
}
function sampledBone(bone, frame = state.currentFrame) {
  return sampleBone(boneTracks[bone], activeRestEuler(bone), frame);
}
function sampledMorph(name) {
  return sampleMorph(morphTracks[name], state.currentFrame);
}
function boneFrames(bone) {
  return (boneTracks[bone] || []).map(k => k.frame);
}

function setBone(bone, euler, pos) {
  if (state.isPlaying) pause();
  const cur = sampledBone(bone);
  const e = (euler || cur.euler).slice();
  const p = (pos || cur.pos).slice();
  const f = state.currentFrame;
  const existing = state.boneKeys.find(k => k.bone === bone && k.frame === f);
  if (existing) { existing.euler = e; existing.position = p; }
  else state.boneKeys.push({ bone, frame: f, euler: e, position: p });
  state.activePreset = null;
  if (importedHandle) importedHandle.physicsReset();
  markTracks();
  applyFrame();
  updateKeyCount();
}
function setSelectedBoneEuler(euler) { setBone(state.selectedBone, euler); }
function setSelectedBonePos(pos) { setBone(state.selectedBone, null, pos); }

function resetBone(bone) {
  setBone(bone, activeRestEuler(bone).slice(), [0, 0, 0]);
  toast(`${BONE_LABEL[bone] || bone} 已回到初始姿态`);
}
function clearBoneKeys(bone) {
  state.boneKeys = state.boneKeys.filter(k => k.bone !== bone);
  markTracks();
  applyFrame();
  toast(`已清除「${BONE_LABEL[bone] || bone}」的全部关键帧`);
}

function setMorph(name, value) {
  if (state.isPlaying) pause();
  const v = clamp(value, 0, 1);
  const f = state.currentFrame;
  const existing = state.morphKeys.find(k => k.morph === name && k.frame === f);
  if (existing) existing.value = v;
  else state.morphKeys.push({ morph: name, frame: f, value: v });
  state.activePreset = null;
  markTracks();
  applyFrame();
  updateKeyCount();
}

function setMorphsPreset(preset) {
  if (state.isPlaying) pause();
  const sets = {
    smile: { 'まばたき': 0, '笑い': 0.85, 'あ': 0, '怒り': 0, 'びっくり': 0, '照れ': 0.3 },
    blink: { 'まばたき': 1, '笑い': 0.2, 'あ': 0, '怒り': 0, 'びっくり': 0, '照れ': 0.1 },
    surprise: { 'まばたき': 0, '笑い': 0, 'あ': 0.4, '怒り': 0, 'びっくり': 0.85, '照れ': 0 },
    angry: { 'まばたき': 0, '笑い': 0, 'あ': 0.25, '怒り': 0.85, 'びっくり': 0, '照れ': 0 },
    shy: { 'まばたき': 0.15, '笑い': 0.4, 'あ': 0, '怒り': 0, 'びっくり': 0, '照れ': 0.9 },
    neutral: { 'まばたき': 0, '笑い': 0, 'あ': 0, '怒り': 0, 'びっくり': 0, '照れ': 0 }
  };
  const vals = sets[preset] || sets.neutral;
  const f = state.currentFrame;
  state.morphKeys = state.morphKeys.filter(k => k.frame !== f || !MORPHS.includes(k.morph));
  for (const m of MORPHS) state.morphKeys.push({ morph: m, frame: f, value: vals[m] || 0 });
  state.activePreset = null;
  markTracks();
  applyFrame();
  updateKeyCount();
}
function clearAllMorphKeys() {
  state.morphKeys = [];
  markTracks();
  applyFrame();
  updateKeyCount();
  toast('已清空表情关键帧');
}

function clearAllKeys() {
  pause();
  state.boneKeys = [];
  state.morphKeys = [];
  state.cameraKeys = [];
  state.cameraTrack = false;
  state.time = 0; state.currentFrame = 0;
  markTracks();
  syncAudio();
  if (importedHandle) importedHandle.physicsReset();
  applyFrame();
  updatePlaybar();
  updateKeyCount();
  toast('已清空所有关键帧');
}

function applyMotion(id) {
  if (importedHandle) importedHandle.physicsReset();
  pause();
  const m = MOTIONS[id] || MOTIONS.dance;
  state.boneKeys = clone(m.boneKeys);
  state.morphKeys = clone(m.morphKeys);
  state.duration = m.frames;
  state.cameraKeys = state.cameraKeys.filter(k => k.frame <= m.frames);
  state.time = 0; state.currentFrame = 0;
  state.activePreset = id;
  markTracks();
  syncAudio();
  applyFrame();
  const p = PRESETS.find(x => x.id === id);
  toast(`已应用「${p ? p.title : id}」· ${m.frames} 帧`);
  play();
}

function updateKeyCount() {
  const el = document.getElementById('statKeys');
  if (el) el.textContent = state.boneKeys.length;
  syncPanelLive();
  drawTimeline();
}

// =====================================================================
// Camera actions
// =====================================================================
function upsertCameraKey(frame, pose, silent) {
  const existing = state.cameraKeys.find(k => k.frame === frame);
  if (existing) existing.pose = { ...pose };
  else state.cameraKeys.push({ frame, pose: { ...pose } });
  state.cameraKeys.sort((a, b) => a.frame - b.frame);
  markTracks();
  if (!silent) drawTimeline();
}

function setCameraMode(mode) {
  const cur = effectiveCameraPose();
  state.cameraTrack = false;
  state.cameraMode = mode;
  if (mode === 'free') {
    state.freeCam = { ...cur };
    state.cameraPose.fov = cur.fov;
  }
  applyFrame();
}

function setCameraTrack(enabled) {
  if (enabled) {
    if (!state.cameraKeys.length) upsertCameraKey(state.currentFrame, effectiveCameraPose(), true);
    state.cameraTrack = true;
  } else {
    state.cameraTrack = false;
    if (state.cameraMode === 'free') state.freeCam = { ...state.cameraPose };
  }
  toast(enabled ? '镜头轨道已开启：选机位或「登记镜头」都会记在当前帧' : '镜头轨道已关闭');
  applyFrame();
  drawTimeline();
}

function applyCameraPreset(preset) {
  const pose = { ...preset };
  if (state.cameraTrack) {
    upsertCameraKey(state.currentFrame, pose);
    toast(`已把「${preset.title}」记在第 ${state.currentFrame} 帧`);
  } else if (state.cameraMode === 'free') {
    state.freeCam = { ...pose };
  }
  state.cameraPose = { ...pose };
  applyFrame();
}

function setFOV(v) {
  state.cameraPose.fov = clamp(v, 18, 70);
  if (state.cameraMode === 'free' && !state.cameraTrack) state.freeCam.fov = state.cameraPose.fov;
}

function registerCameraKey() {
  const pose = effectiveCameraPose();
  upsertCameraKey(state.currentFrame, pose);
  state.cameraTrack = true;
  applyFrame();
  toast(`镜头关键帧已记在第 ${state.currentFrame} 帧`);
  drawTimeline();
}

function clearCameraKeys() {
  state.cameraKeys = [];
  state.cameraTrack = false;
  markTracks();
  applyFrame();
  toast('已清除镜头轨道');
  drawTimeline();
}

// =====================================================================
// Chrome / timeline visibility
// =====================================================================
function updateChrome() {
  $('#projectTitle').textContent = state.name;
  $$('.dock-btn').forEach(b => b.classList.toggle('on', b.dataset.tool === state.activeTool));
  const showTimeline = state.timelineExpanded && !state.activeTool;
  $('#timelineHost').style.display = showTimeline ? '' : 'none';
  refreshPlayIcon();
  updatePlaybar();
  updatePanelChrome();
  if (showTimeline) requestAnimationFrame(drawTimeline);
}

function updatePanelChrome() {
  const host = $('#panelHost');
  // remove chrome only when panel closed; panel content is rendered by renderPanel()
  if (!state.activeTool) host.innerHTML = '';
}

function toggleTool(id) {
  state.activeTool = state.activeTool === id ? null : id;
  renderPanel();
  updateChrome();
  applyFrame();
}

function onFrameChangeTool() { /* noop placeholder */ }

// =====================================================================
// Timeline canvas
// =====================================================================
const tlCanvas = $('#tl');
const tlCtx = tlCanvas.getContext('2d');
let tlScrubbing = false, tlResume = false;

function drawTimeline() {
  const wrap = tlCanvas.parentElement;
  const w = wrap.clientWidth, h = wrap.clientHeight;
  if (!w || !h) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const bw = Math.round(w * dpr), bh = Math.round(h * dpr);
  if (tlCanvas.width !== bw || tlCanvas.height !== bh) { tlCanvas.width = bw; tlCanvas.height = bh; }
  const ctx = tlCtx;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);

  const labelW = 42, rightPad = 8;
  const plotW = Math.max(1, w - labelW - rightPad);
  const dur = Math.max(1, state.duration);
  const X = f => labelW + (f / dur) * plotW;
  const rows = [33, 53, 73];

  // ruler
  const major = dur <= 180 ? 30 : (dur <= 420 ? 60 : 120);
  const minor = Math.max(5, Math.floor(major / 6));
  ctx.lineWidth = 1;
  ctx.font = '600 8px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let f = 0; f <= dur; f += minor) {
    const px = X(f);
    const isMajor = f % major === 0;
    ctx.strokeStyle = isMajor ? 'rgba(129,123,152,.6)' : '#E5DFF1';
    ctx.beginPath();
    ctx.moveTo(px, isMajor ? 14 : 17);
    ctx.lineTo(px, 21);
    ctx.stroke();
    if (isMajor) {
      ctx.fillStyle = '#817B98';
      ctx.fillText(String(f), px, 8.5);
    }
  }

  // labels + separators
  ctx.font = '700 9px -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const labels = ['动作', '表情', '镜头'];
  labels.forEach((label, i) => {
    const cy = rows[i];
    ctx.fillStyle = '#817B98';
    ctx.fillText(label, 9, cy + 0.5);
    ctx.strokeStyle = 'rgba(229,223,241,.75)';
    ctx.beginPath();
    ctx.moveTo(labelW, cy + 9.5);
    ctx.lineTo(w - 4, cy + 9.5);
    ctx.stroke();
  });

  function diamond(x, y, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - r, y);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.8; ctx.stroke(); }
  }
  function dot(x, y, r, fill) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // motion keys
  if (uniqueBoneFrames.length) {
    const stride = Math.max(1, Math.floor(uniqueBoneFrames.length / 70));
    for (let i = 0; i < uniqueBoneFrames.length; i += stride) {
      diamond(X(uniqueBoneFrames[i]), rows[0], 2.0, 'rgba(108,76,241,.32)');
    }
  }
  for (const f of boneFrames(state.selectedBone)) {
    diamond(X(f), rows[0], 3.7, '#E8971F', '#ffffff');
  }
  for (const f of uniqueMorphFrames) {
    diamond(X(f), rows[1], 3.0, 'rgba(228,92,140,.9)');
  }

  // camera keys
  if (state.cameraTrack && camKeys.length >= 2) {
    ctx.strokeStyle = 'rgba(60,108,240,.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(X(camKeys[0].frame), rows[2]);
    ctx.lineTo(X(camKeys[camKeys.length - 1].frame), rows[2]);
    ctx.stroke();
  }
  for (const k of camKeys) {
    diamond(X(k.frame), rows[2], 3.4, state.cameraTrack ? '#3C6CF0' : 'rgba(60,108,240,.35)');
  }

  // audio strip
  if (state.audioName) {
    ctx.fillStyle = 'rgba(47,184,198,.65)';
    const r = 1.25;
    ctx.beginPath();
    ctx.roundRect(labelW, h - 7, Math.max(0, plotW), 2.5, r);
    ctx.fill();
  }

  // playhead
  const px = X(state.currentFrame);
  ctx.strokeStyle = '#6C4CF1';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(px, 17);
  ctx.lineTo(px, h - 3);
  ctx.stroke();
  dot(px, 16, 3.6, '#6C4CF1');
}

function tlScrub(clientX) {
  const rect = tlCanvas.getBoundingClientRect();
  const x = (clientX - rect.left) * (tlCanvas.clientWidth / Math.max(1, rect.width));
  const plotW = Math.max(1, tlCanvas.clientWidth - 42 - 8);
  const ratio = clamp((x - 42) / plotW, 0, 1);
  const f = Math.round(ratio * state.duration);
  if (f !== state.currentFrame) seekFrame(f);
}

tlCanvas.addEventListener('pointerdown', e => {
  tlScrubbing = true;
  tlResume = state.isPlaying;
  if (state.isPlaying) pause();
  try { tlCanvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
  tlScrub(e.clientX);
});
tlCanvas.addEventListener('pointermove', e => { if (tlScrubbing) tlScrub(e.clientX); });
const endScrub = e => {
  if (!tlScrubbing) return;
  tlScrub(e.clientX);
  tlScrubbing = false;
  if (tlResume) play();
  tlResume = false;
};
tlCanvas.addEventListener('pointerup', endScrub);
tlCanvas.addEventListener('pointercancel', endScrub);

$('#btnTlCollapse').addEventListener('click', () => {
  state.timelineExpanded = false;
  updateChrome();
});

// =====================================================================
// Panel rendering
// =====================================================================
function panelShell(tool, body) {
  return `<section class="panel">
    <div class="panel-head">
      <div class="panel-titles"><h2>${tool.title}</h2><span>${tool.subtitle}</span></div>
      <button class="close-btn" data-close-panel aria-label="关闭">${icon('x', 12)}</button>
    </div>
    <div class="panel-scroll">${body}</div>
  </section>`;
}

function slider(id, title, value, min, max, step, valText, tint) {
  return `<div class="slider-row">
    <div class="slider-head"><span class="lab">${title}</span><span class="val" id="${id}-val">${valText}</span></div>
    <input class="range" type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" style="--tint:${tint || 'var(--violet)'}">
  </div>`;
}

function chip({ id = '', title, iconName = '', on = false, tint = '', data = '', extra = '' }) {
  return `<button class="chip ${on ? 'on' : ''}" ${id ? `id="${id}"` : ''} ${data} ${extra} style="${tint ? `--tint:${tint}` : ''}">${iconName ? icon(iconName, 11) : ''}${title}</button>`;
}

function setVal(host, id, text) {
  const el = host.querySelector('#' + id + '-val');
  if (el) el.textContent = text;
}
function on(root, sel, ev, fn) {
  const el = root.querySelector(sel);
  if (el) el.addEventListener(ev, fn);
}

function escapeHtml(v) {
  return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function modelSwitcher() {
  if (!importedHandle) return '';
  const useMMD = state.modelKind === 'mmd';
  const meta = importedHandle.meta || {};
  const mmdName = meta.name || meta.fileName || 'MMD 模型';
  return `<div class="model-switch">
    <button class="ms-opt ${useMMD ? '' : 'on'}" data-model-kind="builtin"><b>露米 Lumi</b><span>内置角色</span></button>
    <button class="ms-opt ${useMMD ? 'on' : ''}" data-model-kind="mmd"><b>${escapeHtml(mmdName)}</b><span>导入模型</span></button>
  </div>`;
}

function physNote(m) {
  if (!m.rigidBodies) return '';
  if (!m.dynamicBodies) return ' · 全部跟随骨骼（无可演算刚体）';
  if (!state.physicsOn) return ` · ${m.dynamicBodies} 个可演算刚体已暂停`;
  return ` · ${m.dynamicBodies} 个可演算（头发 / 裙摆 / 饰品会随动作摆动）`;
}

function panelModel() {
  const useMMD = state.modelKind === 'mmd' && importedHandle && importedHandle.meta;
  if (useMMD) {
    const m = importedHandle.meta;
    const supported = m.supportedBones || [];
    const morphOk = MORPHS.filter(x => m.morphSupport && m.morphSupport[x]);
    const missingLine = (m.missingCount || m.skippedMaterials || m.whiteMaterials)
      ? `<div class="hint warn">${[
          m.missingCount ? `${m.missingCount} 张贴图未随模型选中${m.missing && m.missing.length ? '：' + escapeHtml(m.missing.slice(0, 3).join('、')) + (m.missingCount > 3 ? ' 等' : '') : ''}` : '',
          m.skippedMaterials ? `${m.skippedMaterials} 个缺贴图材质未加载` : '',
          m.whiteMaterials ? `${m.whiteMaterials} 个纯白贴图材质未加载` : ''
        ].filter(Boolean).join('；')}（对应部分不渲染，不用白膜顶替）</div>`
      : '';
    const morphLine = MORPHS.map(x => m.morphSupport && m.morphSupport[x]
      ? `${MORPH_LABEL[x]} → ${escapeHtml(m.morphSupport[x])}`
      : `<s>${MORPH_LABEL[x]}</s>`).join(' · ');
    return `${modelSwitcher()}
    <div class="char-card">
      <div class="char-avatar mmd">${icon('box', 22)}</div>
      <div class="grow">
        <div class="char-name">${escapeHtml(m.name || m.fileName)}</div>
        <div class="char-sub">${m.format.toUpperCase()} 模型 · ${Number(m.vertices).toLocaleString()} 顶点 / ${m.bones} 骨骼 / ${m.materials} 材质</div>
      </div>
      <button class="icon-btn ${state.characterVisible ? 'on' : ''}" id="btnCharVis" aria-label="显示 / 隐藏角色">${icon(state.characterVisible ? 'eye' : 'eyeOff', 15)}</button>
    </div>
    ${slider('sScale', '角色缩放', state.characterScale, 0.7, 1.35, 0.01, state.characterScale.toFixed(2) + '×')}
    <div class="stat-row">
      <div class="stat-card"><b>${supported.length}</b><span>匹配骨骼</span></div>
      <div class="stat-card"><b>${morphOk.length}/6</b><span>表情匹配</span></div>
      <div class="stat-card"><b id="statKeys">${state.boneKeys.length}</b><span>关键帧</span></div>
    </div>
    ${m.rigidBodies ? `<div class="row-between">
      ${chip({ id: 'chipPhysics', title: state.physicsOn ? '刚体物理：开' : '刚体物理：关', iconName: 'wind', on: state.physicsOn })}
      <button class="btn ghost" id="btnPhysReset" style="min-height:32px;padding:0 10px">${icon('reset', 11)}重置物理</button>
    </div>
    <div class="hint">${m.rigidBodies} 个刚体 · ${m.joints} 个关节{physNote(m)}</div>` : ''}
    ${missingLine}
    <div class="hint">表情名称匹配：${morphLine}</div>
    <div class="btn-row">
      <button class="btn primary" id="btnImportModel">${icon('import', 12)}更换模型</button>
      <button class="btn danger" id="btnRemoveModel">${icon('trash', 12)}移除模型</button>
    </div>
    <div class="note-card">
      <b>关于导入模型</b>
      <p>模型会跟随内置动作、表情与镜头轨道：骨骼按 MMD 标准名称驱动，表情按名称匹配；播放 VMD 动作时，模型里与 VMD 骨骼名匹配的全部骨骼（手指、肩、上半身2、下半身、腰、捩骨等）都会驱动，带「足ＩＫ」等 IK 与「付与」骨骼（如 足D）的会按 IK 求解后驱动腿部。材质声明了贴图但找不到贴图文件的，或者贴图本身就是纯白色的（白膜），那一块直接不加载（不渲染，也不用白膜顶替）；模型自带的纯色材质照常显示。模型自带刚体与关节时，头发、裙摆、饰品会按 PMX 里的物理参数实时摆动（可开关、可重置）；模型只存在于本次会话，刷新页面后回到内置角色。</p>
    </div>`;
  }
  return `${modelSwitcher()}
    <div class="char-card">
      <div class="char-avatar">${icon('stand', 22)}</div>
      <div class="grow">
        <div class="char-name">露米 Lumi</div>
        <div class="char-sub">内置角色 · 鲸鱼少女 · 22 骨骼 / 6 表情</div>
      </div>
      <button class="icon-btn ${state.characterVisible ? 'on' : ''}" id="btnCharVis" aria-label="显示 / 隐藏角色">${icon(state.characterVisible ? 'eye' : 'eyeOff', 15)}</button>
    </div>
    ${slider('sScale', '角色缩放', state.characterScale, 0.7, 1.35, 0.01, state.characterScale.toFixed(2) + '×')}
    <div class="stat-row">
      <div class="stat-card"><b>22</b><span>骨骼</span></div>
      <div class="stat-card"><b>6</b><span>表情</span></div>
      <div class="stat-card"><b id="statKeys">${state.boneKeys.length}</b><span>关键帧</span></div>
    </div>
    <div class="btn-row">
      <button class="btn primary" id="btnImportModel">${icon('import', 12)}导入 MMD 模型</button>
      <button class="btn ghost" id="btnImportFolder">${icon('box', 12)}选择文件夹</button>
    </div>
    <div class="hint">支持 .pmx / .pmd：可同时选中模型与贴图（png / jpg / bmp / tga / webp），或直接选一个打包好的 .zip；也可以把文件拖到舞台上。</div>
    <div class="note-card">
      <b>关于模型</b>
      <p>内置角色使用 MMD 标准骨骼名。导入自己的 MMD 模型后，内置动作、表情与镜头依旧可用，也可以导入 .vmd 动作来驱动它。</p>
    </div>`;
}
function bindModel(host) {
  on(host, '#sScale', 'input', e => {
    state.characterScale = +e.target.value;
    setVal(host, 'sScale', state.characterScale.toFixed(2) + '×');
  });
  on(host, '#btnCharVis', 'click', () => { state.characterVisible = !state.characterVisible; renderPanel(); });
  on(host, '#btnImportModel', 'click', () => $('#fileModel').click());
  on(host, '#btnImportFolder', 'click', () => $('#fileModelDir').click());
  on(host, '#btnRemoveModel', 'click', () => removeImportedModel());
  on(host, '#chipPhysics', 'click', () => {
    state.physicsOn = !state.physicsOn;
    if (importedHandle) { importedHandle.setPhysicsEnabled(state.physicsOn); importedHandle.physicsReset(); }
    renderPanel();
    applyFrame();
  });
  on(host, '#btnPhysReset', 'click', () => {
    if (importedHandle) { importedHandle.physicsReset(); applyFrame(); }
    toast('物理已重置');
  });
  $$('[data-model-kind]', host).forEach(b => b.addEventListener('click', () => switchModelKind(b.dataset.modelKind)));
}

function switchModelKind(kind) {
  if (kind === 'mmd' && !importedHandle) return;
  if (importedHandle) importedHandle.physicsReset();
  state.modelKind = kind;
  world.setActiveHandle(kind === 'mmd' ? importedHandle : null);
  if (kind === 'mmd') {
    state.modelMeta = importedHandle.meta;
    if (!importedHandle.boneSlots[state.selectedBone]) {
      state.selectedBone = BONES.find(b => importedHandle.boneSlots[b]) || state.selectedBone;
    }
  } else {
    state.modelMeta = null;
  }
  applyFrame();
  renderPanel();
  updateChrome();
}

function removeImportedModel() {
  if (!importedHandle) return;
  world.setActiveHandle(null);
  importedHandle.dispose();
  importedHandle = null;
  state.modelKind = 'builtin';
  state.modelMeta = null;
  if (!BONES.includes(state.selectedBone)) state.selectedBone = '上半身';
  applyFrame();
  renderPanel();
  updateChrome();
  toast('已移除导入模型，回到内置角色');
}

function panelRig() {
  const s = sampledBone(state.selectedBone);
  const usingMMD = state.modelKind === 'mmd' && importedHandle;
  const chipBones = usingMMD ? BONES.filter(b => importedHandle.boneSlots[b]) : BONES;
  const chips = chipBones.map(b => chip({
    title: BONE_LABEL[b] || b, on: state.selectedBone === b, data: `data-bone="${b}"`, extra: 'class="chip bone-chip' + (state.selectedBone === b ? ' on' : '') + '"'
  })).join('');
  let body = `<div class="chip-row" id="boneChips">${chips}</div>
    ${usingMMD && chipBones.length < BONES.length ? `<div class="hint">模型匹配到 ${chipBones.length} / ${BONES.length} 根标准骨骼（内置动作只驱动这 ${BONES.length} 根）；导入 VMD 时模型里与骨骼名匹配的 ${importedHandle.boneLookup.size} 根骨骼都会驱动，含手指、肩、上半身2、下半身、捩骨${importedHandle.ikSolvers.length ? `、${importedHandle.ikSolvers.length} 条 IK 链与 ${importedHandle.grants.length} 根付与骨骼` : ''}。</div>` : ''}
    <div class="row-between">
      ${chip({ id: 'chipShowBones', title: state.showBones ? '隐藏骨骼' : '显示骨骼', iconName: 'stand', on: state.showBones })}
      <span class="hint">第 ${state.currentFrame} 帧 · 拖动即记帧</span>
    </div>
    ${slider('rgX', '旋转 X · 前后俯仰', s.euler[0], -180, 180, 1, fmtDeg(s.euler[0]))}
    ${slider('rgY', '旋转 Y · 左右转动', s.euler[1], -180, 180, 1, fmtDeg(s.euler[1]))}
    ${slider('rgZ', '旋转 Z · 侧倾 / 抬臂', s.euler[2], -180, 180, 1, fmtDeg(s.euler[2]))}`;
  if (state.selectedBone === 'センター') {
    body += slider('rgPX', '位移 X', s.pos[0], -0.8, 0.8, 0.01, fmtSigned(s.pos[0]), 'var(--teal)')
      + slider('rgPY', '位移 Y · 跳跃高度', s.pos[1], -0.3, 0.8, 0.01, fmtSigned(s.pos[1]), 'var(--teal)')
      + slider('rgPZ', '位移 Z', s.pos[2], -0.8, 0.8, 0.01, fmtSigned(s.pos[2]), 'var(--teal)');
  }
  body += `<div class="btn-row">
      <button class="btn ghost" id="btnResetBone">${icon('reset', 12)}重置骨骼</button>
      <button class="btn danger" id="btnClearBone">${icon('trash', 12)}清除该骨骼帧</button>
    </div>`;
  return body;
}
function bindRig(host) {
  $$('.bone-chip', host).forEach(ch => ch.addEventListener('click', () => {
    state.selectedBone = ch.dataset.bone;
    state.showBones = true;
    renderPanel();
    applyFrame();
  }));
  on(host, '#chipShowBones', 'click', () => { state.showBones = !state.showBones; renderPanel(); applyFrame(); });
  ['rgX', 'rgY', 'rgZ'].forEach((id, axis) => on(host, '#' + id, 'input', e => {
    const v = +e.target.value;
    setVal(host, id, fmtDeg(v));
    const cur = sampledBone(state.selectedBone).euler.slice();
    cur[axis] = v;
    setSelectedBoneEuler(cur);
  }));
  ['rgPX', 'rgPY', 'rgPZ'].forEach((id, axis) => on(host, '#' + id, 'input', e => {
    const v = +e.target.value;
    setVal(host, id, fmtSigned(v));
    const cur = sampledBone(state.selectedBone).pos.slice();
    cur[axis] = v;
    setSelectedBonePos(cur);
  }));
  on(host, '#btnResetBone', 'click', () => { resetBone(state.selectedBone); renderPanel(); });
  on(host, '#btnClearBone', 'click', () => { clearBoneKeys(state.selectedBone); renderPanel(); });
}

function panelExpression() {
  const presets = [['微笑', 'smile'], ['眨眼', 'blink'], ['惊讶', 'surprise'], ['生气', 'angry'], ['害羞', 'shy'], ['自然', 'neutral']];
  let body = `<div class="chip-row">${presets.map(p => chip({ title: p[0], data: `data-epreset="${p[1]}"`, tint: 'var(--rose)' })).join('')}</div>
    <div class="hint">拖动滑杆会在当前帧（第 ${state.currentFrame} 帧）写入表情关键帧</div>`;
  if (state.modelKind === 'mmd' && importedHandle) {
    const ok = MORPHS.filter(m => importedHandle.morphSupport[m]);
    body += `<div class="hint">当前模型匹配到 ${ok.length} / ${MORPHS.length} 个表情${ok.length ? '：' + ok.map(m => MORPH_LABEL[m]).join('、') : '，滑杆不会改变模型'}</div>`;
  }
  MORPHS.forEach((m, i) => {
    const v = sampledMorph(m);
    body += slider('em' + i, `${MORPH_LABEL[m]} · ${m}`, v, 0, 1, 0.01, Math.round(v * 100) + '%', 'var(--rose)');
  });
  body += `<button class="btn danger" id="btnClearMorphs">${icon('trash', 12)}清空表情关键帧</button>`;
  return body;
}
function bindExpression(host) {
  $$('[data-epreset]', host).forEach(ch => ch.addEventListener('click', () => {
    setMorphsPreset(ch.dataset.epreset);
    renderPanel();
  }));
  MORPHS.forEach((m, i) => on(host, '#em' + i, 'input', e => {
    const v = +e.target.value;
    setVal(host, 'em' + i, Math.round(v * 100) + '%');
    setMorph(m, v);
  }));
  on(host, '#btnClearMorphs', 'click', () => { clearAllMorphKeys(); renderPanel(); });
}

function panelMotion() {
  let body = `<div class="grid2">${PRESETS.map(p => `
      <button class="motion-card ${state.activePreset === p.id ? 'active' : ''}" data-motion="${p.id}">
        <span class="mc-icon">${icon({ dance: 'note', idle: 'loop', wave: 'face', spin: 'reset', jump: 'up', stand: 'stand' }[p.id] || 'note', 15)}</span>
        <span class="mc-text"><span class="mc-title">${p.title}</span><span class="mc-sub">${p.subtitle}</span></span>
      </button>`).join('')}</div>
    <div class="stepper">
      <span class="grow">总帧数</span>
      <button class="step-btn" id="btnDurMinus" aria-label="减少 30 帧">${icon('minus', 11)}</button>
      <span class="num" id="durNum">${state.duration}</span>
      <button class="step-btn" id="btnDurPlus" aria-label="增加 30 帧">${icon('plus', 11)}</button>
    </div>
    ${slider('sSpeed', '播放速度', state.speed, 0.25, 2, 0.05, state.speed.toFixed(2) + '×')}
    <div class="row-between">
      ${chip({ id: 'chipLoop', title: '循环播放', iconName: 'loop', on: state.loop })}
      <span class="row gap8">
        ${chip({ id: 'btnImportMusic', title: state.audioName ? '更换音乐' : '导入音乐', iconName: 'music', tint: 'var(--teal)' })}
        ${state.audioName ? `<button class="icon-btn" id="btnRemoveMusic" aria-label="移除音乐" style="width:30px;height:30px;color:var(--danger)">${icon('trash', 13)}</button>` : ''}
      </span>
    </div>`;
  if (state.audioName) body += `<div class="hint" style="color:var(--teal)">♪ ${state.audioName}</div>`;
  body += `<div class="btn-row">
      <button class="btn ghost" id="btnImportVmd">${icon('import', 12)}导入 VMD</button>
      <button class="btn ghost" id="btnExportVmd">${icon('export', 12)}导出 VMD</button>
    </div>
    <button class="btn danger" id="btnClearAll">${icon('trash', 12)}清空全部关键帧</button>`;
  return body;
}
function bindMotion(host) {
  $$('.motion-card', host).forEach(c => c.addEventListener('click', () => {
    applyMotion(c.dataset.motion);
    renderPanel();
    updateChrome();
  }));
  on(host, '#btnDurMinus', 'click', () => {
    state.duration = Math.max(30, state.duration - 30);
    clampAfterDuration();
    renderPanel(); updateChrome();
  });
  on(host, '#btnDurPlus', 'click', () => {
    state.duration = Math.min(1800, state.duration + 30);
    clampAfterDuration();
    renderPanel(); updateChrome();
  });
  on(host, '#sSpeed', 'input', e => {
    setSpeed(+e.target.value);
    setVal(host, 'sSpeed', (+e.target.value).toFixed(2) + '×');
  });
  on(host, '#chipLoop', 'click', () => { state.loop = !state.loop; renderPanel(); refreshPlayIcon(); });
  on(host, '#btnImportMusic', 'click', () => $('#fileAudio').click());
  on(host, '#btnRemoveMusic', 'click', () => { removeAudio(); renderPanel(); });
  on(host, '#btnImportVmd', 'click', () => $('#fileVmd').click());
  on(host, '#btnExportVmd', 'click', () => toast('VMD 导出在 iOS 工程中提供（30 fps · Shift-JIS 骨骼名）'));
  on(host, '#btnClearAll', 'click', () => { clearAllKeys(); renderPanel(); updateChrome(); });
}
function clampAfterDuration() {
  const dur = state.duration / FPS;
  if (state.time > dur) { state.time = dur; state.currentFrame = state.duration; }
  syncAudio();
  applyFrame();
}

function panelLight() {
  const usingMMD = state.modelKind === 'mmd' && importedHandle;
  const matPreset = PRESET_BY_ID[state.matPreset] || MATERIAL_PRESETS[0];
  return `<span class="field-label" style="margin-bottom:0">材质渲染预设</span>
    <div class="chip-row">${MATERIAL_PRESETS.map(p => chip({ title: p.title, on: state.matPreset === p.id, data: `data-matpreset="${p.id}"` })).join('')}</div>
    <div class="hint">${escapeHtml(matPreset.hint)}${usingMMD ? '' : '；导入 MMD 模型后生效'}</div>
    <span class="field-label" style="margin-bottom:0">灯光与画面</span>
    <div class="chip-row">${Object.keys(LIGHTS).map(k => chip({ title: LIGHTS[k].title, on: state.lightStyle === k, data: `data-light="${k}"` })).join('')}</div>
    ${slider('lIntensity', '主光强度', state.lightIntensity, 0.3, 2, 0.01, state.lightIntensity.toFixed(2))}
    ${slider('lAmbient', '环境光', state.ambient, 0.2, 2, 0.01, state.ambient.toFixed(2))}
    ${slider('lBloom', '泛光 Bloom', state.bloom, 0, 1.2, 0.01, state.bloom.toFixed(2), 'var(--amber)')}
    ${slider('lExposure', '曝光', state.exposure, -0.8, 0.8, 0.01, fmtSigned(state.exposure), 'var(--amber)')}
    ${slider('lSat', '饱和度', state.saturation, 0.4, 1.6, 0.01, state.saturation.toFixed(2))}
    <div class="row-between">
      ${chip({ id: 'chipOutline', title: state.outline ? '描边：开' : '描边：关', iconName: 'sliders', on: state.outline })}
      <span class="hint">HDR · Bloom · 粒子</span>
    </div>`;
}
function bindLight(host) {
  $$('[data-light]', host).forEach(ch => ch.addEventListener('click', () => { state.lightStyle = ch.dataset.light; renderPanel(); }));
  $$('[data-matpreset]', host).forEach(ch => ch.addEventListener('click', () => { state.matPreset = ch.dataset.matpreset; renderPanel(); }));
  const bind = (id, key, fmt, tint) => on(host, '#' + id, 'input', e => {
    const v = +e.target.value;
    state[key] = v;
    setVal(host, id, fmt(v));
  });
  bind('lIntensity', 'lightIntensity', v => v.toFixed(2));
  bind('lAmbient', 'ambient', v => v.toFixed(2));
  bind('lBloom', 'bloom', v => v.toFixed(2));
  bind('lExposure', 'exposure', v => fmtSigned(v));
  bind('lSat', 'saturation', v => v.toFixed(2));
  on(host, '#chipOutline', 'click', () => { state.outline = !state.outline; renderPanel(); });
}

function panelCamera() {
  let body = `<div class="row-between">
      <span class="row gap8">
        ${['free', 'orbit', 'dolly'].map(m => chip({
          title: { free: '自由', orbit: '环绕', dolly: '推拉' }[m],
          iconName: { free: 'person', orbit: 'loop', dolly: 'cam' }[m],
          on: !state.cameraTrack && state.cameraMode === m,
          data: `data-cmode="${m}"`
        })).join('')}
      </span>
      ${chip({ id: 'chipTrack', title: state.cameraTrack ? '镜头轨道：开' : '镜头轨道：关', iconName: 'film', on: state.cameraTrack, tint: 'var(--amber)' })}
    </div>
    <div class="grid3">${Object.keys(CAMERA_PRESETS).map(k => {
      const p = CAMERA_PRESETS[k];
      const sel = !state.cameraTrack && !state.cameraTrack && state.cameraPose.yaw === p.yaw && state.cameraPose.pitch === p.pitch && state.cameraPose.distance === p.distance && state.cameraPose.targetY === p.targetY;
      return `<button class="cam-preset ${sel ? 'on' : ''}" data-preset="${k}">${icon(p.icon, 11)}${p.title}</button>`;
    }).join('')}</div>
    ${slider('sFov', '视野 FOV', state.cameraPose.fov, 18, 70, 1, Math.round(state.cameraPose.fov) + '°')}`;
  if (!state.cameraTrack && state.cameraMode === 'orbit') {
    body += slider('sOrbit', '环绕速度（度 / 秒）', state.orbitSpeed, 4, 60, 1, Math.round(state.orbitSpeed) + '°/s', 'var(--teal)');
  }
  body += `<div class="btn-row">
      <button class="btn primary" id="btnRegisterCam">${icon('camera', 12)}登记当前镜头</button>
      <button class="btn danger" id="btnClearCam">${icon('trash', 12)}清除镜头</button>
    </div>
    <div class="hint">${cameraCaption()}</div>`;
  return body;
}
function cameraCaption() {
  if (state.cameraTrack) {
    return `镜头轨道已开启：选择机位会在第 ${state.currentFrame} 帧写入镜头关键帧；点「登记当前镜头」可把环绕 / 自由视角的当前画面记成关键帧。`;
  }
  if (state.cameraMode === 'free') return '自由视角：在画面上单指拖动旋转、滚轮缩放。';
  if (state.cameraMode === 'orbit') return '环绕运镜：镜头围绕角色匀速转动，速度可调。';
  return '推拉运镜：镜头缓慢推近拉远并轻微摇摆。';
}
function bindCamera(host) {
  $$('[data-cmode]', host).forEach(ch => ch.addEventListener('click', () => { setCameraMode(ch.dataset.cmode); renderPanel(); }));
  on(host, '#chipTrack', 'click', () => { setCameraTrack(!state.cameraTrack); renderPanel(); });
  $$('.cam-preset', host).forEach(b => b.addEventListener('click', () => {
    applyCameraPreset({ ...CAMERA_PRESETS[b.dataset.preset], key: b.dataset.preset });
    renderPanel();
  }));
  on(host, '#sFov', 'input', e => { setFOV(+e.target.value); setVal(host, 'sFov', Math.round(+e.target.value) + '°'); });
  on(host, '#sOrbit', 'input', e => { state.orbitSpeed = +e.target.value; setVal(host, 'sOrbit', Math.round(+e.target.value) + '°/s'); });
  on(host, '#btnRegisterCam', 'click', () => { registerCameraKey(); renderPanel(); });
  on(host, '#btnClearCam', 'click', () => { clearCameraKeys(); renderPanel(); });
}

function panelStage() {
  return `<span class="field-label" style="margin-bottom:0">舞台背景</span>
    <div class="swatch-row">${Object.keys(STAGES).map(k => {
      const p = STAGES[k];
      const sel = state.stageStyle === k;
      return `<button class="swatch ${sel ? 'on' : ''} ${p.bright ? 'light' : ''}" data-stage="${k}" style="background:linear-gradient(180deg, ${p.top}, ${p.bottom})">
        ${sel ? `<span class="tick">${icon('sparkles', 15)}</span>` : ''}${p.title}
      </button>`;
    }).join('')}</div>
    <div class="row gap8" style="flex-wrap:wrap">
      ${chip({ id: 'chipGrid', title: '地面网格', on: state.showGrid })}
      ${chip({ id: 'chipParticles', title: '光斑粒子', on: state.showParticles, tint: 'var(--teal)' })}
      ${chip({ id: 'chipChar', title: state.characterVisible ? '角色可见' : '角色隐藏', iconName: 'eye', on: state.characterVisible })}
    </div>
    <div class="hint">舞台背景、灯光预设与画面特效会实时反馈在视口中；切换「灯光」面板里的光色可以搭配出完全不同的氛围。</div>`;
}
function bindStage(host) {
  $$('[data-stage]', host).forEach(b => b.addEventListener('click', () => {
    state.stageStyle = b.dataset.stage;
    renderPanel();
  }));
  on(host, '#chipGrid', 'click', () => { state.showGrid = !state.showGrid; renderPanel(); });
  on(host, '#chipParticles', 'click', () => { state.showParticles = !state.showParticles; renderPanel(); });
  on(host, '#chipChar', 'click', () => { state.characterVisible = !state.characterVisible; renderPanel(); });
}

function renderPanel() {
  const host = $('#panelHost');
  if (!state.activeTool) { host.innerHTML = ''; return; }
  const tool = TOOLS.find(t => t.id === state.activeTool);
  if (!tool) { host.innerHTML = ''; return; }
  const builders = {
    model: [panelModel, bindModel], rig: [panelRig, bindRig], expression: [panelExpression, bindExpression],
    motion: [panelMotion, bindMotion], light: [panelLight, bindLight], camera: [panelCamera, bindCamera], stage: [panelStage, bindStage]
  };
  const [build, bind] = builders[tool.id];
  host.innerHTML = panelShell(tool, build());
  on(host, '[data-close-panel]', 'click', () => { state.activeTool = null; renderPanel(); updateChrome(); applyFrame(); });
  bind(host);
}

function syncPanelLive() {
  if (!state.activeTool) return;
  const active = document.activeElement;
  const upd = (id, value, text) => {
    const el = document.getElementById(id);
    if (el && active !== el) el.value = value;
    const lab = document.getElementById(id + '-val');
    if (lab) lab.textContent = text;
  };
  if (state.activeTool === 'rig') {
    const s = sampledBone(state.selectedBone);
    upd('rgX', s.euler[0], fmtDeg(s.euler[0]));
    upd('rgY', s.euler[1], fmtDeg(s.euler[1]));
    upd('rgZ', s.euler[2], fmtDeg(s.euler[2]));
    if (state.selectedBone === 'センター') {
      upd('rgPX', s.pos[0], fmtSigned(s.pos[0]));
      upd('rgPY', s.pos[1], fmtSigned(s.pos[1]));
      upd('rgPZ', s.pos[2], fmtSigned(s.pos[2]));
    }
  } else if (state.activeTool === 'expression') {
    MORPHS.forEach((m, i) => {
      const v = sampledMorph(m);
      upd('em' + i, v, Math.round(v * 100) + '%');
    });
  } else if (state.activeTool === 'camera') {
    const fov = state.cameraPose.fov;
    upd('sFov', fov, Math.round(fov) + '°');
    const sub = document.getElementById('camCaption');
    if (sub) sub.textContent = cameraCaption();
  }
}

// =====================================================================
// Sheets (menu / help / add / confirm)
// =====================================================================
const backdrop = $('#backdrop');
const sheet = $('#sheet');
const sheetScroll = $('#sheetScroll');
const confirmEl = $('#confirm');

function openSheet(html) {
  sheetScroll.innerHTML = html;
  backdrop.classList.add('open');
  sheet.classList.add('open');
}
function closeSheet() {
  backdrop.classList.remove('open');
  sheet.classList.remove('open');
}
backdrop.addEventListener('click', closeSheet);

function openMenuSheet() {
  openSheet(`
    <div class="sheet-head"><h3>舞台</h3><span class="tag">LumiStage</span><button class="close-btn" data-close-sheet aria-label="关闭">${icon('x', 12)}</button></div>
    <span class="field-label">舞台名称</span>
    <input class="text-input" id="menuName" value="${escapeAttr(state.name)}" placeholder="给舞台起个名字">
    <div class="tile-grid">
      <button class="tile" data-act="exportProject">${icon('export', 17)}<b>导出工程</b><span>保存关键帧与画面设置</span></button>
      <button class="tile" data-act="importProject">${icon('import', 17)}<b>导入工程</b><span>恢复 .json 工程</span></button>
      <button class="tile" data-act="exportVmd">${icon('film', 17)}<b>导出 VMD</b><span>30 fps 动作文件</span></button>
      <button class="tile" data-act="shot">${icon('camera', 17)}<b>截图分享</b><span>保存或分享当前画面</span></button>
      <button class="tile" data-act="help">${icon('help', 17)}<b>使用说明</b><span>手势与工作流</span></button>
      <button class="tile danger" data-act="new">${icon('sparkles', 17)}<b>新建舞台</b><span>恢复默认舞步</span></button>
    </div>
    <p class="sheet-note">所有改动都会自动保存在本机；导出工程可备份，或迁移到另一台设备。</p>
  `);
  on(sheetScroll, '#menuName', 'input', e => {
    state.name = e.target.value || '未命名舞台';
    $('#projectTitle').textContent = state.name;
  });
  on(sheetScroll, '[data-close-sheet]', 'click', closeSheet);
  $$('.tile', sheetScroll).forEach(tile => tile.addEventListener('click', () => {
    const act = tile.dataset.act;
    if (act === 'exportProject') { exportProject(); }
    else if (act === 'importProject') { closeSheet(); $('#fileProject').click(); }
    else if (act === 'exportVmd') { toast('VMD 导出在 iOS 工程中提供（30 fps · Shift-JIS 骨骼名）'); }
    else if (act === 'shot') { closeSheet(); takeShot(); }
    else if (act === 'help') { closeSheet(); setTimeout(openHelpSheet, 220); }
    else if (act === 'new') { closeSheet(); setTimeout(() => confirmEl.classList.add('open'), 200); }
  }));
}

function openAddSheet() {
  openSheet(`
    <div class="sheet-head"><h3>添加到舞台</h3><span class="tag">动作 · 音乐 · 工程</span><button class="close-btn" data-close-sheet aria-label="关闭">${icon('x', 12)}</button></div>
    <div class="tile-grid" style="margin-top:4px">
      <button class="tile" data-act="vmd">${icon('import', 17)}<b>导入 VMD 动作</b><span>替换骨骼与表情关键帧</span></button>
      <button class="tile" data-act="music">${icon('music', 17)}<b>导入音乐</b><span>音乐成为播放时钟主轨</span></button>
      <button class="tile" data-act="project">${icon('box', 17)}<b>导入工程</b><span>恢复 .json 工程</span></button>
    </div>
    <p class="sheet-note">导入的 VMD / 音乐可随时替换；在 iOS 工程中，VMD 与音乐同样可以从这里进入。</p>
  `);
  on(sheetScroll, '[data-close-sheet]', 'click', closeSheet);
  $$('.tile', sheetScroll).forEach(tile => tile.addEventListener('click', () => {
    const act = tile.dataset.act;
    if (act === 'vmd') { closeSheet(); setTimeout(() => $('#fileVmd').click(), 150); }
    else if (act === 'music') { closeSheet(); setTimeout(() => $('#fileAudio').click(), 150); }
    else if (act === 'project') { closeSheet(); setTimeout(() => $('#fileProject').click(), 150); }
  }));
}

const HELP_ITEMS = [
  ['01', '播放与时间轴', '底部紫色按钮播放 / 暂停；时间轴上的紫色游标可以拖动定位，拖动时会自动暂停，松手后继续播放。右侧小圆钮可以切换循环和 0.5× / 1× / 1.5× / 2× 倍速。'],
  ['02', '摆姿势，自动记帧', '点「骨骼」选择关节，拖动 X / Y / Z 滑杆即可摆姿势，每一个改动都会立即写入当前帧的关键帧。打开「显示骨骼」可以看到视口中的关节点；双马尾与鲸尾会叠加自然的摆动。'],
  ['03', '表情与口型', '「表情」面板有眨眼、微笑、张口、生气、惊讶、害羞六个滑杆，以及一排快捷表情。与骨骼一样，拖动即记帧。'],
  ['04', '动作与音乐', '「动作」面板内置六段动作；「总帧数」控制舞台长度。可导入 .vmd 动作（替换骨骼与表情关键帧并自动适配时长，支持标准日文骨骼名与六个表情）和音乐（音乐会成为播放时钟的主轨）。'],
  ['05', '导入 MMD 模型', '「模型」面板可导入 .pmx / .pmd 模型：同时选中模型文件和贴图，或选一个打包好的 .zip，也可以把文件直接拖到舞台上。模型会自动对齐舞台高度，按标准骨骼名和表情名响应内置动作、滑杆和镜头；「表情」面板会显示匹配到的表情。'],
  ['06', '镜头与轨道', '「镜头」面板提供自由、环绕、推拉三种机位，以及五个快捷构图。打开「镜头轨道」后，选择机位或点「登记当前镜头」都会在当前帧写入镜头关键帧，轨道内会平滑插值。'],
  ['07', '导入与导出', '左上角菜单可导出工程 JSON、生成截图分享；「动作」面板可导入 VMD。导出的工程 JSON 与 iOS 工程互通。']
];

function openHelpSheet() {
  openSheet(`
    <div class="sheet-head"><h3>使用说明</h3><span class="tag">把镜头、动作和光都握在手里</span><button class="close-btn" data-close-sheet aria-label="关闭">${icon('x', 12)}</button></div>
    ${HELP_ITEMS.map(it => `<div class="help-item"><span class="n">${it[0]}</span><div><h4>${it[1]}</h4><p>${it[2]}</p></div></div>`).join('')}
    <p class="sheet-note" style="text-align:center;margin-top:6px">LumiStage 1.0 · SwiftUI + SceneKit · 为 iPhone 设计</p>
  `);
  on(sheetScroll, '[data-close-sheet]', 'click', closeSheet);
}

function escapeAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

$('#confirmYes').addEventListener('click', () => {
  confirmEl.classList.remove('open');
  resetAll();
});
$('#confirmNo').addEventListener('click', () => confirmEl.classList.remove('open'));

function resetAll() {
  pause();
  audioEl.pause();
  audioEl.removeAttribute('src');
  audioEl.load();
  if (importedHandle) {
    world.setActiveHandle(null);
    importedHandle.dispose();
    importedHandle = null;
  }
  state = DEFAULT();
  markTracks();
  state.isPlaying = false;
  applyFrame();
  updateChrome();
  renderPanel();
  toast('已新建舞台，并载入默认舞步');
  play();
}

// =====================================================================
// Export / import / audio
// =====================================================================
function downloadURL(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function safeFileName(name) {
  return (String(name).trim().replace(/[\/\\:*?"<>|\n\r\t]/g, '_') || 'Project').slice(0, 40);
}

function exportProject() {
  // Mirrors the Swift `Project` Codable shape so files move freely between the web preview and the iOS app.
  const vec = a => ({ x: +a[0].toFixed(5), y: +a[1].toFixed(5), z: +a[2].toFixed(5) });
  const pose = p => ({
    yaw: p.yaw, pitch: p.pitch, distance: p.distance, targetY: p.targetY, fov: p.fov
  });
  const data = {
    name: state.name, fps: FPS, duration: state.duration, loop: state.loop,
    boneKeys: state.boneKeys.map(k => ({ bone: k.bone, frame: Math.round(k.frame), euler: vec(k.euler), position: vec(k.position) })),
    morphKeys: state.morphKeys.map(k => ({ morph: k.morph, frame: Math.round(k.frame), value: k.value })),
    cameraKeys: state.cameraKeys.map(k => ({ frame: Math.round(k.frame), pose: pose(k.pose) })),
    cameraTrack: state.cameraTrack, cameraMode: state.cameraMode, cameraPose: pose(state.cameraPose), orbitSpeed: state.orbitSpeed,
    lightStyle: state.lightStyle, lightIntensity: state.lightIntensity, ambient: state.ambient, bloom: state.bloom,
    exposure: state.exposure, saturation: state.saturation, outline: state.outline,
    stageStyle: state.stageStyle, showGrid: state.showGrid, showParticles: state.showParticles,
    showBones: !!state.showBones, matPreset: state.matPreset, physicsOn: state.physicsOn,
    characterVisible: state.characterVisible, characterScale: state.characterScale,
    volume: 0.8, audioFileName: state.audioName || null
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  downloadURL(url, `LumiStage_${safeFileName(state.name)}.json`);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  closeSheet();
  toast('工程文件已导出');
}

function loadProjectData(obj) {
  if (!obj || !Array.isArray(obj.boneKeys)) throw new Error('bad project');
  const vec = (v, fallback = [0, 0, 0]) => Array.isArray(v) ? [Number(v[0]) || 0, Number(v[1]) || 0, Number(v[2]) || 0] : (v && typeof v === 'object') ? [Number(v.x) || 0, Number(v.y) || 0, Number(v.z) || 0] : fallback;
  pause();
  state.name = obj.name || '导入的舞台';
  state.duration = clamp(Math.round(obj.duration || 240), 30, 1800);
  state.loop = obj.loop !== false;
  state.boneKeys = obj.boneKeys.map(k => ({ bone: k.bone, frame: k.frame, euler: vec(k.euler), position: vec(k.position) }));
  state.morphKeys = (obj.morphKeys || []).filter(k => MORPHS.includes(k.morph)).map(k => ({ morph: k.morph, frame: k.frame, value: clamp(Number(k.value) || 0, 0, 1) }));
  state.cameraKeys = (obj.cameraKeys || []).map(k => ({ frame: k.frame, pose: { ...k.pose } }));
  state.cameraTrack = !!obj.cameraTrack;
  state.cameraMode = ['free', 'orbit', 'dolly'].includes(obj.cameraMode) ? obj.cameraMode : 'orbit';
  if (obj.cameraPose) state.cameraPose = { ...state.cameraPose, ...obj.cameraPose };
  state.freeCam = { ...state.cameraPose };
  state.stageStyle = STAGES[obj.stageStyle] ? obj.stageStyle : 'neon';
  state.lightStyle = LIGHTS[obj.lightStyle] ? obj.lightStyle : 'lumi';
  if (obj.showGrid !== undefined) state.showGrid = !!obj.showGrid;
  if (obj.showParticles !== undefined) state.showParticles = !!obj.showParticles;
  state.matPreset = PRESET_BY_ID[obj.matPreset] ? obj.matPreset : 'mmd';
  if (obj.physicsOn !== undefined) state.physicsOn = !!obj.physicsOn;
  if (obj.characterVisible !== undefined) state.characterVisible = !!obj.characterVisible;
  if (obj.characterScale !== undefined) state.characterScale = clamp(Number(obj.characterScale) || 1, 0.7, 1.35);
  state.time = 0; state.currentFrame = 0;
  state.activePreset = null;
  markTracks();
  applyFrame();
  updateChrome();
  renderPanel();
  toast(`已载入工程「${state.name}」`);
}

$('#fileProject').addEventListener('change', e => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      loadProjectData(JSON.parse(String(reader.result)));
    } catch (err) {
      toast('工程文件无法解析');
    }
  };
  reader.readAsText(file);
});

function removeAudio() {
  pause();
  audioEl.pause();
  audioEl.removeAttribute('src');
  audioEl.load();
  state.audioName = null;
  toast('已移除音乐');
  refreshAudioChrome();
  drawTimeline();
}

function refreshAudioChrome() {
  const el = $('#tlAudio');
  if (state.audioName) {
    el.style.display = '';
    el.innerHTML = `${icon('music', 10)}${state.audioName}`;
  } else {
    el.style.display = 'none';
    el.innerHTML = '';
  }
}

$('#fileAudio').addEventListener('change', e => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  pause();
  audioEl.src = URL.createObjectURL(file);
  audioEl.load();
  state.audioName = file.name;
  audioEl.onloadedmetadata = () => {
    const frames = Math.ceil((audioEl.duration || 0) * FPS);
    const rounded = Math.max(30, Math.ceil(frames / 30) * 30);
    if (rounded > state.duration) state.duration = Math.min(1800, rounded);
    state.time = 0; state.currentFrame = 0;
    applyFrame();
    refreshAudioChrome();
    updateChrome();
    renderPanel();
    toast(`已导入音乐「${file.name}」· ${(audioEl.duration || 0).toFixed(1)} 秒`);
  };
  audioEl.onerror = () => toast('这个音频无法播放');
});

// =====================================================================
// MMD model import / VMD import
// =====================================================================
const fileModel = $('#fileModel');
const fileModelDir = $('#fileModelDir');
const fileVmd = $('#fileVmd');

async function importModelFiles(fileList) {
  const files = [...(fileList || [])];
  if (!files.length) return;
  toast('正在读取模型…');
  await new Promise(r => setTimeout(r, 30));
  try {
    const entries = await Promise.all(files.map(async f => ({
      name: f.webkitRelativePath || f.name || 'file',
      bytes: new Uint8Array(await f.arrayBuffer())
    })));
    const handle = await loadMMDModel(entries);
    if (importedHandle) {
      world.setActiveHandle(null);
      importedHandle.dispose();
    }
    importedHandle = handle;
    state.modelKind = 'mmd';
    state.modelMeta = handle.meta;
    world.setActiveHandle(handle);
    if (!handle.boneSlots[state.selectedBone]) {
      state.selectedBone = BONES.find(b => handle.boneSlots[b]) || state.selectedBone;
    }
    applyFrame();
    updateChrome();
    renderPanel();
    const m = handle.meta;
    let msg = `已导入「${m.name || m.fileName}」· ${m.bones} 骨骼 / ${m.morphs} 表情`;
    if (m.missingCount) msg += ` · 缺 ${m.missingCount} 张贴图`;
    if (m.skippedMaterials) msg += ` · ${m.skippedMaterials} 个缺贴图材质未加载`;
    if (m.whiteMaterials) msg += ` · ${m.whiteMaterials} 个纯白贴图材质未加载`;
    if (m.rigidBodies) msg += ` · ${m.rigidBodies} 刚体`;
    toast(msg);
  } catch (err) {
    console.error(err);
    toast('模型导入失败：' + ((err && err.message) || err));
  }
}

async function importVmdFile(file) {
  if (!file) return;
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    const res = parseVmdToKeys(bytes);
    if (!res.boneKeys.length && !res.morphKeys.length) {
      throw new Error('没有匹配到标准骨骼或表情轨道');
    }
    pause();
    state.boneKeys = res.boneKeys;
    state.morphKeys = res.morphKeys;
    state.activePreset = null;
    state.duration = clamp(Math.max(30, Math.ceil((res.maxFrame + 1) / 30) * 30), 30, 1800);
    state.cameraKeys = state.cameraKeys.filter(k => k.frame <= state.duration);
    state.time = 0; state.currentFrame = 0;
    markTracks();
    syncAudio();
    if (importedHandle) importedHandle.physicsReset();
    applyFrame();
    updateChrome();
    renderPanel();
    toast(`已导入 VMD「${file.name}」· ${res.boneNames.length} 骨骼 / ${res.morphNames.length} 表情 / ${res.maxFrame} 帧`);
    play();
  } catch (err) {
    console.error(err);
    toast('VMD 导入失败：' + ((err && err.message) || err));
  }
}

fileModel.addEventListener('change', e => {
  const list = [...(e.target.files || [])];
  e.target.value = '';
  importModelFiles(list);
});
fileModelDir.addEventListener('change', e => {
  const list = [...(e.target.files || [])];
  e.target.value = '';
  importModelFiles(list);
});
fileVmd.addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  e.target.value = '';
  importVmdFile(f);
});

// Drag & drop files onto the stage (model + textures, .zip, .vmd or a project .json)
const stageDrop = $('#stageArea');
stageDrop.addEventListener('dragover', e => { e.preventDefault(); stageDrop.classList.add('dropping'); });
stageDrop.addEventListener('dragleave', () => stageDrop.classList.remove('dropping'));
stageDrop.addEventListener('drop', e => {
  e.preventDefault();
  stageDrop.classList.remove('dropping');
  const files = [...((e.dataTransfer && e.dataTransfer.files) || [])];
  if (!files.length) return;
  if (files.length === 1 && /\.vmd$/i.test(files[0].name)) { importVmdFile(files[0]); return; }
  if (files.some(f => /\.(pmx|pmd|zip)$/i.test(f.name))) { importModelFiles(files); return; }
  const project = files.find(f => /\.json$/i.test(f.name));
  if (project) {
    const reader = new FileReader();
    reader.onload = () => {
      try { loadProjectData(JSON.parse(String(reader.result))); } catch (err) { toast('工程文件无法解析'); }
    };
    reader.readAsText(project);
  }
});
window.addEventListener('dragover', e => {
  if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) e.preventDefault();
});
window.addEventListener('drop', e => {
  if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length && e.target !== stageDrop && !stageDrop.contains(e.target)) {
    e.preventDefault();
  }
});

// =====================================================================
// Screenshot
// =====================================================================
function takeShot() {
  try {
    applyFrame();
    world.render();
    const url = world.canvas.toDataURL('image/png');
    downloadURL(url, `LumiStage_${safeFileName(state.name)}.png`);
    toast('截图已生成（3D 画面）');
  } catch (err) {
    toast('截图生成失败');
  }
}

// =====================================================================
// Free-camera pointer controls on the 3D stage
// =====================================================================
const glCanvas = $('#gl');
let camDrag = null;
glCanvas.addEventListener('pointerdown', e => {
  if (state.cameraTrack || state.cameraMode !== 'free') return;
  camDrag = { x: e.clientX, y: e.clientY, cam: { ...state.freeCam } };
  try { glCanvas.setPointerCapture(e.pointerId); } catch (err) { /* noop */ }
});
glCanvas.addEventListener('pointermove', e => {
  if (!camDrag) return;
  const rect = glCanvas.getBoundingClientRect();
  const k = glCanvas.clientWidth / Math.max(1, rect.width);
  const dx = (e.clientX - camDrag.x) * k, dy = (e.clientY - camDrag.y) * k;
  state.freeCam = {
    ...camDrag.cam,
    yaw: camDrag.cam.yaw - dx * 0.35,
    pitch: clamp(camDrag.cam.pitch + dy * 0.30, -70, 70),
    fov: state.cameraPose.fov
  };
});
const endCamDrag = () => { camDrag = null; };
glCanvas.addEventListener('pointerup', endCamDrag);
glCanvas.addEventListener('pointercancel', endCamDrag);
glCanvas.addEventListener('wheel', e => {
  if (state.cameraTrack || state.cameraMode !== 'free') return;
  e.preventDefault();
  state.freeCam = { ...state.freeCam, distance: clamp(state.freeCam.distance * Math.exp(e.deltaY * 0.001), 1.0, 6.0) };
}, { passive: false });

// =====================================================================
// Top-level UI wiring
// =====================================================================
function buildDock() {
  $('#dock').innerHTML = TOOLS.map(t => `<button class="dock-btn" data-tool="${t.id}"><span class="di">${icon(t.icon, 16)}</span><span>${t.title}</span></button>`).join('');
  $$('.dock-btn').forEach(b => b.addEventListener('click', () => toggleTool(b.dataset.tool)));
}

$('#btnMenu').addEventListener('click', openMenuSheet);
$('#btnAdd').addEventListener('click', openAddSheet);
$('#btnShot').addEventListener('click', takeShot);
$('#btnPlay').addEventListener('click', togglePlay);
$('#btnLoop').addEventListener('click', () => { state.loop = !state.loop; refreshPlayIcon(); });
$('#btnSpeed').addEventListener('click', cycleSpeed);
$('#btnTimeline').addEventListener('click', () => {
  if (state.activeTool) {
    state.activeTool = null;
    state.timelineExpanded = true;
    renderPanel();
    updateChrome();
    applyFrame();
  } else {
    state.timelineExpanded = !state.timelineExpanded;
    updateChrome();
  }
});

// =====================================================================
// Phone fit
// =====================================================================
function fitPhone() {
  const wrap = $('#phoneWrap'), phone = $('#phone');
  const W = 420, H = 870;
  // 手机浏览器在内容横向溢出时会把布局视口撑宽（innerWidth 变大），
  // 导致按 innerWidth 算出的缩放比恒为 1。这里用屏幕宽度与文档宽度做上限。
  const docW = document.documentElement.clientWidth || 0;
  const vw = Math.min(window.innerWidth || 1e9, docW || 1e9, window.screen && window.screen.width || 1e9);
  const vh = Math.min(window.innerHeight || 1e9, window.screen && window.screen.height || 1e9);
  const mobile = vw <= 1080;
  if (mobile) {
    // 手机端全屏模式：舞台直接铺满视口，尺寸交给 CSS（含安全区适配），不需要缩放外框
    phone.style.transform = '';
    wrap.style.width = '';
    wrap.style.height = '';
    return;
  }
  const availW = Math.min(440, Math.max(300, vw - 80));
  const availH = Math.max(520, vh - 104);
  const s = Math.min(1, availW / W, availH / H);
  phone.style.transform = `scale(${s})`;
  wrap.style.width = Math.round(W * s) + 'px';
  wrap.style.height = Math.round(H * s) + 'px';
}

// =====================================================================
// Layout observers + main loop
// =====================================================================
function sizeGL() {
  const area = $('#stageArea');
  const w = area.clientWidth, h = area.clientHeight;
  if (w > 0 && h > 0) world.setSize(w, h);
}

const ro = new ResizeObserver(() => { sizeGL(); drawTimeline(); });
if (window.ResizeObserver) {
  ro.observe($('#stageArea'));
  ro.observe(tlCanvas.parentElement);
}
window.addEventListener('resize', () => { fitPhone(); sizeGL(); drawTimeline(); });

let lastNow = 0;
function loop(now) {
  const dt = lastNow ? Math.min((now - lastNow) / 1000, 1 / 15) : 1 / 60;
  lastNow = now;
  if (state.isPlaying) advance(dt);
  applyFrame();
  world.render();
  if (state.activeTool === 'camera') {
    const sub = document.getElementById('camCaption');
    if (sub) sub.textContent = cameraCaption();
  }
  requestAnimationFrame(loop);
}

// =====================================================================
// Boot
// =====================================================================
buildDock();
fitPhone();
sizeGL();
markTracks();
updateChrome();
refreshPlayIcon();
refreshAudioChrome();
applyFrame();
updatePlaybar();
drawTimeline();
setTimeout(() => { play(); }, 550);
requestAnimationFrame(loop);
window.__lumi = { world, state, applyFrame, effectiveCameraPose, importModelFiles, importVmdFile, switchModelKind, removeImportedModel, getImported: () => importedHandle };
