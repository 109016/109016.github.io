# LumiStage · 把 MMD 舞台装进口袋

一个在浏览器里直接运行的 3D 舞台创作工作台（MMD / MikuMikuDance 风格），并为 iPhone 提供了原生 SwiftUI + SceneKit 工程源码。

**在线体验：** https://109016.github.io/

> 本仓库原来的 TrackLab 页面已整体移除，现在托管的是 LumiStage 网页版与 iOS 工程源码。

## 网页版功能

- **MMD 模型导入**：支持 `.pmx`（2.0 / 2.1）与 `.pmd`，可一次选中「模型 + 贴图」、选择整个模型文件夹，或直接选择打包好的 `.zip`；也可以把文件拖到舞台上。
  - 自动构建蒙皮（BDEF1 / BDEF2 / BDEF4 / SDEF）、素材卡通着色与舞台高度对齐
  - 按标准 MMD 骨骼名匹配（`センター / 上半身 / 首 / 頭 / 左右腕・ひじ・手首 / 左右足・ひざ・足首 / 髪 / しっぽ`），可直接被内置动作、骨骼滑杆与 VMD 驱动
  - 表情按名称匹配 `まばたき / 笑い / あ / 怒り / びっくり / 照れ` 及常见别名，支持顶点 morph 与组 morph
  - 材质渲染预设（移植自开源 LumiMMD，MIT）：MMD 标准 / 深空之眼 / 鸣潮 / 绝区零 / 星穹铁道，按材质名分为衣料、皮肤、面部、头发、眼睛、金属六类分别着色
  - 支持 PMX 的 IK 链（足ＩＫ / つま先ＩＫ，CCD 求解 + 膝盖角度限制）与「付与」骨骼（足D、腕捩 等），腿部/手腕能正确跟随 VMD 中的 IK 动作
  - 贴图支持 `png / jpg / bmp / tga / webp / gif`，路径分隔符与子目录自动处理
  - 声明了贴图的材质若贴图文件缺失，或贴图本身是纯白色（白膜），整块不加载（不渲染、不用白膜顶替）；模型自带的无贴图纯色材质按漫反射颜色照常显示；贴图全缺且无纯色材质时整个模型不加载并提示原因
- **VMD 动作导入**：`.vmd` 2.0 骨骼 / 表情帧解析，Shift-JIS 名称，左手系 → 右手系转换，1 单位 = 0.08；导入后自动更新总帧数与时间轴
- **内置角色「露米 Lumi」**：程序化拼装的鲸鱼少女，22 根标准 MMD 关节、6 个表情通道，无需任何资源文件即可演出
- **创作工具**：骨骼摆姿自动记帧、表情与口型滑杆、6 段内置动作、5 套舞台背景、5 套光色与泛光 / 曝光 / 饱和度、自由 / 环绕 / 推拉镜头与镜头轨道
- **刚体物理**：移植自 [LumiMMD](https://github.com/cmbh0/LumiMMD) 4.11.0 的 `PhysicsWorld` / `ModelPhysics`（MIT）；读取 PMX / PMD 的刚体与 6DOF 弹簧关节，头发、裙摆、饰品、领带随动作摆动，模型面板可开关 / 重置
- **工程**：时间轴拖动、工程 JSON 导入 / 导出（与 iOS 工程 `Project` 结构互通）、音乐导入、3D 画面截图
- **界面**：桌面端展示手机外框，手机上自动全屏可用；在 Safari 中「添加到主屏幕」后可像 App 一样打开

### 模型导入限制

- 不支持 QDEF 顶点权重（会给出提示）
- 不支持球面贴图（sphere / 加算・乘算）、贴图动画
- 骨骼 morph、材质 morph、UV morph 不参与表情滑杆
- 不支持固定轴 / 局部轴、变形层、粒子与布料软体（支持 足ＩＫ / つま先ＩＫ 等 IK 链与 足D 等「付与」骨骼、刚体物理）
- 物理默认按模型里的参数原样计算，暂未暴露重力 / 风力等调参面板
- 导入的模型只存在于当前浏览器会话，刷新页面后回到内置角色（关键帧与画面设置请用「导出工程」保存）
- 模型文件与贴图只在本机解析，不会上传到任何服务器

## 目录结构

```
index.html / style.css / app.js / motions.js   # 网页版（由 preview-src 构建）
guide.html                                     # 功能与工程说明页
LumiStage-iOS/                                  # iOS 原生工程（Xcode 16 打开）
  LumiStage.xcodeproj
  LumiStage/                                    # SwiftUI + SceneKit 源码
preview-src/                                    # 网页版源码（three.js + mmd-parser + fflate）
  src/main.js                                   # 界面、状态、时间轴、导入导出
  src/rig.js                                    # 内置角色、舞台、灯光、后期
  src/mmd.js                                    # PMX / PMD 模型导入、VMD 解析
  src/math.js / data.js
```

## 本地开发网页版

```bash
cd preview-src
npm install
npm run build        # 生成根目录的 app.js
```

直接用浏览器打开根目录 `index.html` 即可；或 `python3 -m http.server` 后在手机上通过局域网访问。

## iOS 原生工程

`LumiStage-iOS/LumiStage.xcodeproj` 可用 Xcode 16 打开，改好签名后可直接跑到 iOS 16+ 真机。详见 [LumiStage-iOS/README.md](LumiStage-iOS/README.md) 与 [guide.html](guide.html)。（iOS 工程目前仅内置角色，暂未实现 PMX/PMD 导入。）
