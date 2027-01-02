# LumiMMD for iOS

LumiMMD（MikuMikuDance 模型播放 / 编辑）的 iOS 移植工程。引擎来自开源项目
[cmbh0/LumiMMD](https://github.com/cmbh0/LumiMMD) v4.11.0（MIT）。

**当前状态：P3 美术对齐与自定义图标（0.4.0-p3）** —— 引擎已编入 math / model / anim / mesh / physics /
format（PMX / PMD / VMD / VPD）与跨平台文本编解码；界面美术照搬 Android 版（纸面紫罗兰、发丝线、
四季少女封面、摄影棚舞台背景、Lumi 原版图标），内置 5 套图标可即时切换，任意图片可裁成 1024×1024
导出并通过 `tools/replace_icon.py` 替换进 IPA 重签生效；设置页含四项引擎自检，CI 构建未签名 IPA。

## 仓库结构

```
.
├── engine/                     # Kotlin Multiplatform 引擎（commonMain + iosMain）
│   ├── build.gradle.kts
│   └── src/
│       ├── commonMain/kotlin/com/lumi/mmd/engine/
│       │   ├── math/ model/ anim/ mesh/ physics/ format/   # ✅ 已编译（核心）
│       │   ├── util/           # 🟡 TextCodec / BinaryReader / BinaryWriter / PrimitiveLists 已编译
│       │   ├── ...             # ⏳ 上游 88 个源文件已拷入，逐包迁移中（见 docs/PORTING.md）
│       │   └── EngineInfo.kt
│       └── iosMain/kotlin/com/lumi/mmd/engine/
│           └── EngineFacade.kt # Swift 调用入口（object → EngineFacade.shared）
├── iosApp/                     # SwiftUI 壳
│   ├── project.yml             # XcodeGen 工程描述（不提交 .xcodeproj）
│   └── iosApp/{LumiApp,ContentView}.swift + Info.plist
├── .github/workflows/
│   ├── ios.yml                 # macOS CI：Gradle → xcodebuild → 未签名 IPA
│   └── sync-engine.yml         # 从上游拉取引擎源码到 commonMain
└── docs/PORTING.md             # 迁移清单、设计决策、路线图
```

## 构建

iOS 目标只能在 macOS 上用 Kotlin/Native 编译，Linux / Windows 不行。

**走 GitHub Actions（不需要本地 Mac）**

推送到 `main` 会自动跑 `iOS build`，产物在 Actions 的 artifact 里：
`LumiMMD-unsigned.ipa`（`Payload/LumiMMD.app`，未签名，用签名软件重签后用）。

> CI 使用 **`macos-15-intel`** runner。`macos-14` 已于 2026-11-02 被 GitHub 退役（用到它的 job 会被直接取消）；
> Apple Silicon 的 `macos-15` 池子排队久、常等 15 分钟超时被取消。Intel 池子目前分配最快。
>
> 已验证产物（v0.2.0-p1）：`LumiMMD-unsigned.ipa` 约 959 KB，`LumiMMD.app/LumiMMD` 为 arm64 Mach-O 2.5 MB，
> 静态链接了 Kotlin/Native 引擎（`EngineFacade.selfTest / selfTestMesh / selfTestPhysics` 均已导出），
> App 内含 `Assets.car` 与 `AppIcon60x60@2x.png`（图标生效）、`CFBundleShortVersionString = 0.2.0`。
> 无 `LC_CODE_SIGNATURE`，需重签。真机实测（自签）三项自检全部返回预期值。

**本地 macOS**

```bash
gradle :engine:linkReleaseFrameworkIosArm64      # 产出 Engine.framework
brew install xcodegen
xcodegen generate --spec iosApp/project.yml
```

`iosApp/project.yml` 里的 build phase 会自动调用 Gradle，直接打开生成的
`iosApp/LumiMMD.xcodeproj` 用 Xcode 跑也行。

## 与 Android 版的差异（已确认的取舍）

| 项 | iOS |
|---|---|
| MCP 服务 | 保留全部工具，但只在 App 前台监听（系统进后台挂起进程，无解） |
| 后台渲染 / 物理继续 | 不保留 |
| 模型目录 | 用户自己选文件夹，授权一次持久化（UIDocumentPicker + bookmark） |
| 脚本 | 保留，换 C Lua 5.4，无 JIT |
| 市场 | 保留 |

## 说明

- 本仓库原来放的「Lumi MMD 网页版」已清空，旧版本仍可从提交历史找回。
- 完整迁移清单与工期见 [docs/PORTING.md](docs/PORTING.md)。
