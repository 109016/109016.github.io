# LumiStage · iOS

一款为 iPhone 打造的 3D 舞台创作工作台：摆骨骼、调表情、套动作、记镜头，让二次元角色在指尖演出。
灵感来自 [LumiMMD](https://github.com/cmbh0/LumiMMD)，全部使用 **SwiftUI + SceneKit** 从零实现，不依赖任何第三方库。

> 这是可交付的 Xcode 工程源码；浏览器里的交互预览位于 [`../preview/index.html`](../preview/index.html)。真机与模拟器画面以 Xcode 工程为准。

---

## 1. 运行

**环境要求**：macOS 13+、Xcode 16+、iOS 16.0+ 的 iPhone（竖屏）。

1. 双击打开 `LumiStage.xcodeproj`。
2. 选中 `LumiStage` 工程 → Target `LumiStage` → **Signing & Capabilities**，把 *Team* 换成你自己的 Apple ID / 开发团队（Bundle ID 默认 `com.lumistage.app`，如冲突可加后缀）。
3. 选择一台 iOS 16+ 模拟器或真机，⌘R 运行。

工程只包含 SwiftUI、SceneKit、AVFoundation、UIKit 等系统框架，`Info.plist` 已声明 `ITSAppUsesNonExemptEncryption = false`，不需要额外的 Capability。
真机需要「文件」App 里的 `.vmd / .json / 音频` 文件可从「动作 → 导入」或「添加」面板进入。

## 2. 你能用它做什么

| 模块 | 能力 |
| --- | --- |
| **舞台预览** | SceneKit 实时渲染；描边 + 自发光 + HDR（Bloom / 曝光 / 饱和度 / 对比度）模拟三渲二观感；渐变天空球、反射地面、网格、光斑粒子与四灯布光 |
| **模型** | 内置程序化角色「露米 Lumi」：全部由 SceneKit 基本体拼装，22 根关节、6 个表情通道；可调整体缩放、显示骨骼标记 |
| **骨骼** | 22 根使用标准 MMD 日文名的关节；X/Y/Z 三轴滑杆摆动即自动在当前帧写入关键帧；`センター` 额外支持三轴位移；重置姿态 / 清除该骨骼关键帧 |
| **表情** | 眨眼 `まばたき`、微笑 `笑い`、张口 `あ`、生气 `怒り`、惊讶 `びっくり`、害羞 `照れ`；滑杆同样自动记帧，另有一键表情预设与清空 |
| **动作** | 6 段内置动作（舞步 / 待机 / 挥手 / 旋转 / 跳跃 / 立姿）；总帧数步进、倍速、循环；导入 / 移除音乐（音乐作为播放时钟）；VMD 导入 / 导出；清空全部关键帧 |
| **灯光** | 5 套光色（绮梦 / 月白 / 赛博 / 落日 / 影棚）+ 主光强度、环境光、泛光、曝光、饱和度、描边开关 |
| **镜头** | 自由（单指旋转、双指缩放平移）、环绕（速度可调）、推拉（呼吸感）；5 个机位（正面 / 半身 / 侧面 / 仰视 / 俯视）；FOV；镜头轨道开关、登记 / 清除镜头关键帧（带 2.6s 缓动切换） |
| **舞台** | 5 套背景（霓虹夜 / 星夜 / 深海 / 樱雾 / 素白）；地面网格、光斑粒子、角色显隐 |
| **工作流** | 时间轴三行（动作 / 表情 / 镜头）关键帧菱形 + 音频条 + 可拖动播放头；全部改动 0.8s 防抖自动保存并在下次启动恢复；工程 JSON 导入 / 导出；截图分享；一份 6 条的使用说明 |

### 手势

- **时间轴**：左右拖动即定位并擦洗；松手续播。
- **自由镜头**：单指拖动旋转、双指捏合缩放、双指拖动平移。
- **舞台**：双指捏合缩放的是「自由镜头」的距离，不改变角色。

## 3. 工程结构

```
LumiStage-iOS/
├─ LumiStage.xcodeproj/            # 可直接打开的 Xcode 工程（含共享 Scheme）
└─ LumiStage/
   ├─ App/LumiStageApp.swift       # @main，注入 StageController，恢复上次工程
   ├─ Models/
   │  ├─ ProjectModel.swift        # 纯 Swift 数据层：Vec3 / Quat、骨骼/表情/镜头关键帧、枚举、Project
   │  └─ MotionLibrary.swift       # 6 段内置动作的编排 + 求值器（关键帧二分、smoothstep、四元数 slerp）
   ├─ Engine/
   │  ├─ VMDCodec.swift            # VMD 2.0 二进制读写（骨骼帧 / 表情帧 / 插值表、Shift-JIS 名称）
   │  ├─ Rig.swift                 # 程序化角色：关节树、部位拼装、描边材质、表情应用
   │  ├─ StageSet.swift            # 舞台场景：天空球、地面、基座、网格、粒子、灯光、HDR 相机
   │  └─ StageController.swift     # 唯一状态中心：CADisplayLink 逐帧求值、播放、自动保存、导入导出
   ├─ Theme/Theme.swift            # 调色板、字体、渐变贴图、舞台/灯光配色
   ├─ Views/                       # SwiftUI 界面：RootView / TopBar / BottomBar / 7 个面板 / 时间轴 / 弹层
   ├─ Assets.xcassets              # App 图标（1024）、AccentColor、启动背景色
   └─ Info.plist
```

**数据流**：界面只改 `StageController.project`（或调用它的方法）；`project` 的 `didSet` 触发防抖保存，`StageController` 在 `CADisplayLink` 里每帧对关键帧求值，把结果写进 `CharacterRig` 的节点四元数与 `StageSet` 的相机 / 灯光。数据层与渲染层完全解耦，`Models/` 与 `Engine/VMDCodec.swift` 不依赖 UIKit / SceneKit。

**坐标与旋转约定**：右手系、Y 轴朝上；欧拉角以度为单位，约定 `R = Rz · Ry · Rx`；关节层级即节点树，直接写 `simdOrientation` / `simdPosition`。

## 4. VMD 兼容性

- 读写 **VMD 2.0**：30 字节文件头 + 20 字节模型名；骨骼帧（15 字节 Shift-JIS 名、帧号、位置 3×float、旋转 4×float、64 字节插值表）、表情帧（23 字节名、帧号、权重 1×float）。
- 只识别本角色拥有的 **22 根骨骼** 与 **6 个表情**（按名称精确匹配），其余轨道在导入时忽略。
- MMD 左手系 ↔ 本工程右手系：四元数取反 `x, y`，位置取反 `z`；位置单位乘以 `0.08`（1 MMD 单位 ≈ 8 cm）。
- 导入会把动作按 30 fps 重采样到当前总帧数（`maxFrame` 自动适配）；导出把当前骨骼与表情轨道按 30 fps 烘焙成关键帧（超过 900 帧时按 2 帧步长采样），跳过与上一帧无变化的关键帧，插值表写入线性默认值。
- **不支持** PMX / PMD 模型文件：角色是内置程序化角色，所以 VMD 只能驱动「露米 Lumi」。表情文件名用 `まばたき / 笑い / あ / 怒り / びっくり / 照れ`。
- 不支持 VMD 的相机轨、照明轨、阴影轨、IK。

## 5. 已做的验证与已知限制

本工程在 Linux 环境下完成（无 Xcode / 模拟器），因此：

- **已验证**：`Models/` 与 `VMDCodec.swift` 用 Swift 6.0.3 编译通过；四元数欧拉角往返误差 1e-15 量级；`dance` 动作经 `export → parse → apply` 回读，最大姿态漂移约 0.009；`project.pbxproj` 可被 Xcode 工程解析库加载并识别 Target；App 图标已生成 1024 尺寸并目检；同源的 Three.js 预览页（`preview/`）已实测渲染与全部面板交互、时间轴拖动、JSON 导出。
- **未验证**：Xcode 真机 / 模拟器编译与运行、真机帧率、触感、AVAudioPlayer 音频时钟在真机上的同步表现。首次在 Xcode 打开若遇到编译告警或 API 细节差异，按提示修正即可。
- **已知限制**：仅竖屏 iPhone；不支持 PMX/PMD、物理、IK、Lua 脚本、MCP；角色为程序化占位角色而非 MMD 模型；音乐只支持设备音频文件（m4a / mp3 / wav 等）；工程为单舞台，不提供多场景管理。

后续若要接入真实 PMX 模型，`CharacterRig` 的 `joints` / `restEulers` 接口已经按 MMD 骨骼名抽象，替换拼装层即可，上层时间轴与 VMD 编解码无需改动。
