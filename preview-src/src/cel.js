// 材质渲染预设 —— 移植自 LumiMMD（MIT, cmbh0/LumiMMD）的 render/RenderPreset.kt 与 Shaders.kt：
// 按材质名把每个材质归入 衣料 / 皮肤 / 面部 / 头发 / 眼睛 / 金属 六类，再对每类套一组
// 三渲二参数（光照级数、交界柔和度、偏移、硬边高光、暗部色、边缘光），由片元着色器逐材质计算。
// 用 MeshToonMaterial 的 onBeforeCompile 注入，保留 three 的蒙皮、阴影与雾。
import * as THREE from 'three';

export const SURFACES = ['FABRIC', 'SKIN', 'FACE', 'HAIR', 'EYE', 'METAL'];
export const SURFACE_LABEL = { FABRIC: '衣料', SKIN: '皮肤', FACE: '面部', HAIR: '头发', EYE: '眼睛', METAL: '金属' };

const SURFACE_RULES = [
  ['METAL', /metal|chrome|gold|silver|jewel|ornament|buckle|金属|金屬|メタル|金具|饰品|飾り/],
  ['HAIR', /hair|bangs|髪|髮|头发|頭髮|刘海|前髮|发丝|发尾|ツインテ/],
  ['EYE', /iris|pupil|eye(?!brow|lash)|瞳|眼睛|虹彩|黒目|白目/],
  ['FACE', /face|cheek|顔|顏|脸|臉|頬|鼻|面部/],
  ['SKIN', /skin|body|肌|皮肤|皮膚|身体|身體|素体/]
];

export function classifySurface(name, english) {
  const text = `${name || ''} ${english || ''}`.toLowerCase();
  for (const [surface, re] of SURFACE_RULES) if (re.test(text)) return surface;
  return 'FABRIC';
}

// Ramp(bands, soft, shift, spec, shade, rim)
const r = (bands, soft, shift, spec, shade, rim) => ({ bands, soft, shift, spec, shade, rim });

export const MATERIAL_PRESETS = [
  { id: 'mmd', title: 'MMD 标准', hint: '使用模型原有的材质与 Toon 贴图' },
  {
    id: 'ag', title: '深空之眼', hint: '柔和肤色、暖色发光边缘和细亮金属',
    ramps: {
      FABRIC: r(1, 0.12, 0.10, 0.12, 0xaba5ce, 0.08),
      SKIN: r(1, 0.32, 0.20, 0.02, 0xf2b6ae, 0.03),
      FACE: r(1, 0.40, 0.36, 0.00, 0xffccc0, 0.00),
      HAIR: r(2, 0.14, 0.08, 0.56, 0x927ba7, 0.20),
      EYE: r(1, 0.20, 0.48, 0.22, 0xf0dafa, 0.00),
      METAL: r(2, 0.04, -0.08, 1.60, 0x625778, 0.22)
    }
  },
  {
    id: 'wuwa', title: '鸣潮', hint: '柔和面光与冷色衣料，发丝明暗分界更清晰',
    ramps: {
      FABRIC: r(2, 0.14, 0.04, 0.16, 0x859bb8, 0.12),
      SKIN: r(1, 0.48, 0.16, 0.05, 0xe7ad96, 0.05),
      FACE: r(1, 0.66, 0.31, 0.00, 0xf8c6bb, 0.00),
      HAIR: r(1, 0.035, 0.04, 0.72, 0x7988a3, 0.26),
      EYE: r(1, 0.24, 0.50, 0.32, 0xe4f1ff, 0.00),
      METAL: r(2, 0.02, -0.12, 1.90, 0x546684, 0.36)
    }
  },
  {
    id: 'zzz', title: '绝区零', hint: '硬边阴影、三色阶衣料和高对比金属',
    ramps: {
      FABRIC: r(2, 0.02, -0.12, 0.24, 0x777092, 0.04),
      SKIN: r(1, 0.02, -0.12, 0.02, 0xd6b9ad, 0.00),
      FACE: r(1, 0.06, 0.09, 0.00, 0xf59892, 0.00),
      HAIR: r(1, 0.02, -0.08, 0.22, 0xa8a8a8, 0.06),
      EYE: r(2, 0.02, 0.01, 0.12, 0x9181ae, 0.00),
      METAL: r(2, 0.01, -0.16, 2.00, 0x444052, 0.14)
    }
  },
  {
    id: 'hsr', title: '星穹铁道', hint: '浅暖肤色、粉色发影和紫灰衣料',
    ramps: {
      FABRIC: r(1, 0.08, 0.06, 0.15, 0xa583ad, 0.09),
      SKIN: r(1, 0.09, 0.20, 0.04, 0xffdbcd, 0.02),
      FACE: r(1, 0.52, 0.30, 0.00, 0xffd1ca, 0.00),
      HAIR: r(2, 0.06, 0.10, 0.94, 0xd68fae, 0.16),
      EYE: r(1, 0.36, 0.62, 0.15, 0xffeffa, 0.00),
      METAL: r(2, 0.03, -0.02, 1.70, 0x7583ad, 0.33)
    }
  }
];

export const PRESET_BY_ID = Object.fromEntries(MATERIAL_PRESETS.map(p => [p.id, p]));
const SURFACE_INDEX = Object.fromEntries(SURFACES.map((s, i) => [s, i]));

// Shared uniforms: on/off, light direction & tint, computed once per frame by rig.applyLights.
export const CEL_UNIFORMS = {
  uCelOn: { value: 0 },
  uCelLightDir: { value: new THREE.Vector3(0.4, 0.8, 0.45).normalize() },
  uCelLightTint: { value: new THREE.Vector3(0.6, 0.6, 0.6) },
  uCelRimColor: { value: new THREE.Color(1, 1, 1) }
};

const CEL_PARS = /* glsl */`
uniform float uCelOn;
uniform vec4 uCel;
uniform vec3 uShadeColor;
uniform vec3 uCelLightDir;
uniform vec3 uCelLightTint;
uniform vec3 uCelRimColor;
uniform float uCelRim;
uniform vec3 uCelDiffuse;
uniform vec3 uCelAmbient;
uniform vec3 uCelSpecular;
uniform float uCelShininess;

float celStep(float x) {
  float t = clamp(x, 0.0, 1.0) * uCel.x;
  float f = min(floor(t), uCel.x - 1.0);
  float w = clamp(max(uCel.y * 0.5, fwidth(t) * 0.75), 0.0, 0.5);
  return (f + smoothstep(0.5 - w, 0.5 + w, t - f)) / uCel.x;
}

vec3 lumiCel(vec3 albedo, vec3 N, vec3 V, float vis) {
  vec3 base = albedo * clamp(uCelDiffuse * uCelLightTint + uCelAmbient, 0.0, 1.0);
  float ndl = dot(N, uCelLightDir);
  float lit = min(ndl * 0.5 + 0.5 + uCel.z * 0.5, vis);
  float q = celStep(lit);
  vec3 col = base * mix(uShadeColor, vec3(1.0), q);
  if (uCel.w > 0.0 && uCelShininess > 0.0) {
    vec3 H = normalize(uCelLightDir + V);
    float sp = pow(max(dot(N, H), 0.0), max(uCelShininess, 8.0));
    float e = max(fwidth(sp), 0.02);
    col += smoothstep(0.5 - e, 0.5 + e, sp) * max(uCelSpecular, vec3(0.25)) * uCel.w * q;
  }
  if (uCelRim > 0.0) {
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * clamp(ndl + 0.6, 0.0, 1.0);
    rim = smoothstep(0.26, 0.32, rim);
    col += rim * uCelRim * uCelRimColor;
  }
  return col;
}
`;

const CEL_TAIL = /* glsl */`
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	if (uCelOn > 0.5) {
		outgoingLight = lumiCel(diffuseColor.rgb, geometryNormal, normalize(vViewPosition), getShadowMask());
	}
`;

// Per-material uniforms for the cel path (created alongside each MMD material).
export function makeCelMaterialState(m) {
  const d = m.diffuse || [1, 1, 1, 1];
  const amb = m.ambient || [0.5, 0.5, 0.5];
  const spec = m.specular || [0, 0, 0];
  return {
    uCel: { value: new THREE.Vector4(0, 0, 0, 0) },
    uShadeColor: { value: new THREE.Color(1, 1, 1) },
    uCelRim: { value: 0 },
    uCelDiffuse: { value: new THREE.Vector3(d[0], d[1], d[2]) },
    uCelAmbient: { value: new THREE.Vector3(amb[0], amb[1], amb[2]) },
    uCelSpecular: { value: new THREE.Vector3(spec[0], spec[1], spec[2]) },
    uCelShininess: { value: Number(m.shininess) || 0 }
  };
}

// Patch a MeshToonMaterial so it can render either as three's stock toon material
// (uCelOn = 0) or as Lumi's cel shader with the current preset (uCelOn = 1).
export function patchToonMaterial(mat, celUniforms) {
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, CEL_UNIFORMS, celUniforms);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${CEL_PARS}`)
      .replace(
        'vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;',
        CEL_TAIL
      )
      // getShadowMask() 在 shadowmask 块里，必须放在全局作用域（所有阴影声明之后、main 之前）
      .replace('void main() {', '#include <shadowmask_pars_fragment>\nvoid main() {');
  };
  mat.customProgramCacheKey = () => 'lumi-cel-v1';
  mat.needsUpdate = true;
  return mat;
}

// Write one ramp slot of a material (bands, softness, shift, specular, shade colour, rim).
export function applyRampToUniforms(u, ramp) {
  if (!ramp) {
    u.uCel.value.set(0, 0, 0, 0);
    u.uCelRim.value = 0;
    return;
  }
  u.uCel.value.set(ramp.bands, ramp.soft, ramp.shift, ramp.spec);
  u.uShadeColor.value.setHex(ramp.shade);
  u.uCelRim.value = ramp.rim;
}

export function surfaceIndex(surface) {
  return SURFACE_INDEX[surface] ?? 0;
}
