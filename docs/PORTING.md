# 移植进度与迁移清单

源：`cmbh0/LumiMMD` v4.11.0（MIT）· engine 88 文件 / 33,164 行（含空行）

## 1. 现状（P1 · 0.2.0-p1）

- `commonMain` 里 88 个源文件已全部拷入（由 `sync-engine.yml` 从上游同步）。
- **已参与编译**：`math`、`model`、`anim`（Skeleton / Motion / MorphController）、`mesh`、`physics`，以及 `util/PrimitiveLists.kt`。
  两个文件因为依赖 `format.VmdReader`（Shift-JIS / GBK 名称归一化）暂时排除：`anim/MotionBinding.kt`、`anim/MotionClip.kt`。
- `iosMain` 的 `EngineFacade` 提供三项自检：数学（Quat+Mat4）、网格（球体+细分）、物理（球落体），
  SwiftUI 壳有三个页签（舞台占位 / 资源文件夹授权 / 设置），带 App 图标与启动页背景色。
- 已做的平台替换：
  - `System.arraycopy` → `copyInto`（anim / physics / mesh / util 共 ~70 处）
  - `java.util.Arrays.fill` → `Array.fill`、`Float.floatToRawIntBits` → `toRawBits()`、`Math.*` → `kotlin.math.*`
  - `ModelData.sourceFile / baseDir`：`java.io.File` → `String?` 路径
  - `MotionClip`：`AtomicInteger` → 普通计数器（单线程编排）

为什么逐个包排除：88 个文件里 26 个含 `java.*` 引用、7 个含 `android.opengl.GLES30`。
Kotlin/Native 没有 `java.*`，必须逐个替换后才能加入编译。

## 2. 逐包状态

| 包 | 文件 | java.* | android.* | 状态 | 迁移动作 |
|---|---:|---:|---:|---|---|
| `math` | 3 | 0 | 0 | ✅ 已编译 | 无（Bezier / Mat4 / Quat） |
| `physics` | 4 | 0 | 0 | ✅ 已编译（P1） | `System.arraycopy` → `copyInto` |
| `mesh` | 3 | 0 | 0 | ✅ 已编译（P1） | `Arrays.fill` / `floatToRawIntBits` / `Math.*` 替换，依赖 `util/IntList` |
| `model` | 1 | 1 | 0 | ✅ 已编译（P1） | `ModelData.sourceFile / baseDir` 由 `File?` 改为 `String?` 路径 |
| `anim` | 5 | 1 | 0 | 🟡 部分（P1） | Skeleton / Motion / MorphController 已编译（`copyInto` + 去 `AtomicInteger`）；`MotionBinding`、`MotionClip` 待 `format`（Shift-JIS） |
| `util` | 9 | 3 | 0 | 🟡 部分（P1） | 仅 `PrimitiveLists`（IntList/FloatList/LongIntMap）已编译；文本编解码 / Zstd / Json 待 P2 |
| `fx` | 6 | 0 | 0 | ⏳ 待编 | 依赖 `scene`（ModelInstance / Scene），随 scene 一起放开 |
| `control` | 4 | 0 | 0 | ⏳ 待编 | 依赖 `scene`（Animator / Camera / ModelInstance） |
| `util` | 9 | 3 | 0 | ⏳ | `BinaryReader/Writer` 用 `ByteBuffer`/`InputStream`；`TextCodec` 用 `Charset` |
| `format` | 16 | 10 | 0 | ⏳ | 10 个 Reader/Writer 用 `File`/`InputStream`/`ByteBuffer` → 统一 I/O 抽象 |
| `render` | 9 | 4 | 7 | ⏳ | `GLES30` 走 `android.opengl` 同名垫片；`ByteBuffer`/`FloatBuffer` 换成绑定层 |
| `scene` | 17 | 3 | 0 | ⏳ | `AudioClip`/`AudioDeck` 的 `RandomAccessFile`、`ModelInstance` 的 `AtomicInteger` |
| `script` | 6 | 1 | 0 | ⏳ | `ScriptDoc` 的 `WeakHashMap`；LuaJ → C Lua 5.4（后续） |
| `mcp` | 4 | 2 | 0 | ⏳ | `ServerSocket` → posix socket / Network.framework |
| `image` | 1 | 1 | 0 | ⏳ | `Images.kt` 的 `ByteBuffer`；解码器走 `PlatformImageDecoder` + `CGImageSource` |

## 3. 关键设计决策

1. **GL 垫片**：`commonMain` 定义 `package android.opengl` 的 `expect object GLES30`，
   `iosMain` 提供 `actual` 转发到 `platform.OpenGLES`。渲染代码的
   `import android.opengl.GLES30` 一行不用改（桌面模块已用同款思路验证过：42 行垫片覆盖全部调用）。
2. **路径不能存绝对路径**：iOS 沙盒 container 路径每次安装都会变。
   `Library` 里模型/动作库必须存「相对路径 + bookmark」。
3. **目录访问**：`SourceAccess` 改为 `UIDocumentPickerViewController` 选目录 +
   `startAccessingSecurityScopedResource` + bookmark 持久化（授权一次即可）。
   资源库放 `Documents`，Info.plist 已开 `UIFileSharingEnabled` / `LSSupportsOpeningDocumentsInPlace`。
4. **MCP**：`McpServer` 保留全部工具，传输层用 posix socket 重写；只在 App 前台运行。
   走局域网需要 `NSLocalNetworkUsageDescription`（已写入 Info.plist）。
5. **Lua**：`org.luaj`（纯 Java）→ C Lua 5.4 + cinterop，无 JIT。
6. **并发**：`AtomicInteger` → `kotlin.concurrent.AtomicInt`；`Executors` → 协程/自定义线程池。
7. **内存**：无 `largeHeap` 等价物，大 zip 必须流式读取，不要整包进内存。

## 4. 路线图与工期

| 阶段 | 内容 | 工期 |
|---|---|---:|
| **P0** | KMP 骨架、Swift 壳、CI、math 包跑通 | ✅ 已完成 |
| **P1** | 去 `java.*` 后放开 model / anim / mesh / physics，自检扩展、图标与 SwiftUI 壳 | ✅ 已完成（0.2.0-p1） |
| P1.5 | util 文本编解码（Shift-JIS / GBK）+ `format` 读 PMX / VMD | 3–4 周 |
| P2 | render + GLES30 垫片接 `platform.OpenGLES`，iOS 上出第一帧 | 1–2 周 |
| P3 | scene / anim / physics / mesh / fx / model 放开编译 | 3–4 周 |
| P4 | SwiftUI / Compose 界面（原 13.7k 行 UI 的迁移，最大块） | 5–8 周 |
| P5 | script（Lua 5.4）+ market（WKWebView）+ mcp（posix socket） | 5–8 周 |
| P6 | 打包签名、真机联调 | 0.5–1 周 |

合计 14–22 人周（与《LumiMMD-iOS-移植评估.md》一致）。

## 5. 明确不做（iOS 平台机制限制）

- MCP 服务后台常驻 / 熄屏待命（进后台即挂起）
- 后台继续渲染与物理模拟
- 整机存储扫描自动匹配贴图（改为用户选文件夹）
