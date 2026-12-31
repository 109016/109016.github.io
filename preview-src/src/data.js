// Shared names and rest pose — mirrors the Swift ProjectModel.

export const BONES = [
  'センター', '上半身', '上半身2', '首', '頭',
  '左腕', '右腕', '左ひじ', '右ひじ', '左手首', '右手首',
  '左足', '右足', '左ひざ', '右ひざ', '左足首', '右足首',
  '左髪', '右髪', 'しっぽ1', 'しっぽ2', 'しっぽ3'
];

export const BONE_LABEL = {
  'センター': '全身', '上半身': '腰', '上半身2': '胸', '首': '颈', '頭': '头',
  '左腕': '左上臂', '右腕': '右上臂', '左ひじ': '左前臂', '右ひじ': '右前臂',
  '左手首': '左手', '右手首': '右手',
  '左足': '左大腿', '右足': '右大腿', '左ひざ': '左小腿', '右ひざ': '右小腿',
  '左足首': '左脚', '右足首': '右脚',
  '左髪': '左双马尾', '右髪': '右双马尾',
  'しっぽ1': '鲸尾·根', 'しっぽ2': '鲸尾·中', 'しっぽ3': '鲸尾·梢'
};

export const REST = {};
BONES.forEach(b => { REST[b] = [0, 0, 0]; });
REST['左腕'] = [0, 0, 14];
REST['右腕'] = [0, 0, -14];

export const MORPHS = ['まばたき', '笑い', 'あ', '怒り', 'びっくり', '照れ'];
export const MORPH_LABEL = {
  'まばたき': '眨眼', '笑い': '微笑', 'あ': '张口',
  '怒り': '生气', 'びっくり': '惊讶', '照れ': '害羞'
};

export const FPS = 30;

export const STAGES = {
  neon: {
    title: '霓虹夜', top: '#1D1847', bottom: '#7461E8', floor: 0x2b2460, pedestal: 0xf0ebff,
    accent: 0x8ff4ff, gridColor: 0xffffff, gridAlpha: 0.16, bright: false, text: '#fff'
  },
  starry: {
    title: '星夜', top: '#060A20', bottom: '#2A3272', floor: 0x101636, pedestal: 0xe8eaff,
    accent: 0xffe39a, gridColor: 0xffffff, gridAlpha: 0.10, bright: false, text: '#fff'
  },
  ocean: {
    title: '深海', top: '#031827', bottom: '#14708F', floor: 0x0a2b3d, pedestal: 0xc9fff4,
    accent: 0x7cffe6, gridColor: 0xffffff, gridAlpha: 0.12, bright: false, text: '#fff'
  },
  sakura: {
    title: '樱雾', top: '#FFDDE9', bottom: '#FFF8F2', floor: 0xe8bcd0, pedestal: 0xffffff,
    accent: 0xff7fae, gridColor: 0xb97a96, gridAlpha: 0.20, bright: true, text: '#1F1B33'
  },
  mono: {
    title: '素白', top: '#E6E3F0', bottom: '#FCFBFF', floor: 0xd7d3e5, pedestal: 0xffffff,
    accent: 0x7c6cf2, gridColor: 0x8c84a8, gridAlpha: 0.22, bright: true, text: '#1F1B33'
  }
};

export const LIGHTS = {
  lumi:   { title: '绮梦', key: 0xfff1e2, fill: 0xc9b6ff, rim: 0x86ebff, ambient: 0xc3b4ff },
  moon:   { title: '月白', key: 0xffffff, fill: 0xbbd3ff, rim: 0xd7e6ff, ambient: 0xc7d6f5 },
  neon:   { title: '赛博', key: 0xff5fb7, fill: 0x5b7cff, rim: 0x45f3ff, ambient: 0x8a7dff },
  sunset: { title: '落日', key: 0xffb36b, fill: 0xff7b9e, rim: 0xffd98a, ambient: 0xffb7a1 },
  studio: { title: '影棚', key: 0xffffff, fill: 0xf2f0ff, rim: 0xffffff, ambient: 0xe6e2f2 }
};

export const CAMERA_PRESETS = {
  front: { title: '正面', icon: 'cam', yaw: 8, pitch: 4, distance: 3.55, targetY: 1.0, fov: 36 },
  bust:  { title: '半身', icon: 'person', yaw: 14, pitch: 2, distance: 1.72, targetY: 1.34, fov: 32 },
  side:  { title: '侧面', icon: 'side', yaw: 68, pitch: 4, distance: 3.6, targetY: 1.0, fov: 36 },
  low:   { title: '仰视', icon: 'up', yaw: -16, pitch: -12, distance: 3.3, targetY: 1.02, fov: 38 },
  high:  { title: '俯视', icon: 'down', yaw: 18, pitch: 28, distance: 3.8, targetY: 0.86, fov: 34 }
};
