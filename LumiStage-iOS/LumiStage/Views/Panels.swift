import SwiftUI

// MARK: - Inspector shell

struct InspectorPanel: View {
    @ObservedObject var stage: StageController
    let tool: Tool

    var body: some View {
        VStack(spacing: 0) {
            Hairline()
            HStack(alignment: .firstTextBaseline, spacing: 8) {
                Text(tool.title)
                    .font(.lumi(17, .bold))
                    .foregroundStyle(Color.lumiInk)
                Text(tool.subtitle)
                    .font(.lumi(11, .medium))
                    .foregroundStyle(Color.lumiMuted)
                Spacer()
                Button {
                    stage.closeTool()
                } label: {
                    Image(systemName: "xmark")
                        .font(.system(size: 10, weight: .bold))
                        .foregroundStyle(Color.lumiMuted)
                        .frame(width: 28, height: 28)
                        .background(Circle().fill(Color.white))
                        .overlay(Circle().stroke(Color.lumiLine, lineWidth: 1))
                }
                .buttonStyle(.plain)
            }
            .padding(.horizontal, 18)
            .padding(.top, 10)
            .padding(.bottom, 2)

            ScrollView(showsIndicators: false) {
                content
                    .padding(.horizontal, 18)
                    .padding(.top, 6)
                    .padding(.bottom, 18)
            }
        }
        .frame(height: 282)
        .background(Color.lumiPaper)
    }

    @ViewBuilder
    private var content: some View {
        switch tool {
        case .model: ModelPanel(stage: stage)
        case .rig: RigPanel(stage: stage)
        case .expression: ExpressionPanel(stage: stage)
        case .motion: MotionPanel(stage: stage)
        case .light: LightPanel(stage: stage)
        case .camera: CameraPanel(stage: stage)
        case .stage: StagePanel(stage: stage)
        }
    }
}

// MARK: - Model

struct ModelPanel: View {
    @ObservedObject var stage: StageController

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack(spacing: 12) {
                ZStack {
                    Circle()
                        .fill(LinearGradient(colors: [Color(hex: 0x9FEDF7), Color(hex: 0x6E7BF2)],
                                             startPoint: .topLeading, endPoint: .bottomTrailing))
                        .frame(width: 44, height: 44)
                    Image(systemName: "figure.stand")
                        .font(.system(size: 19, weight: .semibold))
                        .foregroundStyle(.white)
                }
                VStack(alignment: .leading, spacing: 2) {
                    Text("露米 Lumi")
                        .font(.lumi(14, .bold))
                        .foregroundStyle(Color.lumiInk)
                    Text("内置角色 · 鲸鱼少女 · 22 骨骼 / 6 表情")
                        .font(.lumi(10.5, .medium))
                        .foregroundStyle(Color.lumiMuted)
                }
                Spacer()
                Button {
                    stage.project.characterVisible.toggle()
                } label: {
                    Image(systemName: stage.project.characterVisible ? "eye" : "eye.slash")
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundStyle(stage.project.characterVisible ? Color.lumiViolet : Color.lumiMuted)
                        .frame(width: 34, height: 34)
                        .background(Circle().fill(Color.white))
                        .overlay(Circle().stroke(Color.lumiLine, lineWidth: 1))
                }
                .buttonStyle(.plain)
            }

            LumiSlider(
                title: "角色缩放",
                value: Binding(get: { stage.project.characterScale }, set: { stage.project.characterScale = $0 }),
                range: 0.7...1.35,
                valueText: String(format: "%.2f×", stage.project.characterScale)
            )

            HStack(spacing: 8) {
                statCard("骨骼", "22")
                statCard("表情", "6")
                statCard("关键帧", "\(stage.project.boneKeys.count)")
            }

            VStack(alignment: .leading, spacing: 4) {
                Text("关于模型")
                    .font(.lumi(11.5, .bold))
                    .foregroundStyle(Color.lumiInk)
                Text("首版聚焦舞台、动作与镜头创作。内置角色使用 MMD 标准骨骼名，可直接导入 .vmd 动作与表情文件；PMX 模型读取会在后续版本加入。")
                    .font(.lumi(10.5, .medium))
                    .foregroundStyle(Color.lumiMuted)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(11)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.white))
            .overlay(RoundedRectangle(cornerRadius: 12, style: .continuous).stroke(Color.lumiLine, lineWidth: 1))
        }
    }

    private func statCard(_ title: String, _ value: String) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(value)
                .font(.lumi(16, .bold).monospacedDigit())
                .foregroundStyle(Color.lumiInk)
            Text(title)
                .font(.lumi(10, .medium))
                .foregroundStyle(Color.lumiMuted)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.vertical, 9)
        .padding(.horizontal, 11)
        .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.white))
        .overlay(RoundedRectangle(cornerRadius: 12, style: .continuous).stroke(Color.lumiLine, lineWidth: 1))
    }
}

// MARK: - Rig

struct RigPanel: View {
    @ObservedObject var stage: StageController

    private var sample: (euler: Vec3, position: Vec3) {
        stage.sampledBone(bone: stage.selectedBone)
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(BoneName.editable, id: \.self) { bone in
                        ChipButton(title: BoneName.label(bone), selected: stage.selectedBone == bone) {
                            stage.selectBone(bone)
                        }
                    }
                }
                .padding(.vertical, 2)
            }

            HStack(spacing: 8) {
                ChipButton(title: stage.project.showBones ? "隐藏骨骼" : "显示骨骼",
                           icon: "figure.stand",
                           selected: stage.project.showBones) {
                    stage.project.showBones.toggle()
                }
                Spacer()
                Text("第 \(stage.currentFrame) 帧 · 拖动即记帧")
                    .font(.lumi(10, .medium).monospacedDigit())
                    .foregroundStyle(Color.lumiMuted)
            }

            LumiSlider(title: "旋转 X · 前后俯仰", value: axisBinding(0), range: -180...180,
                       valueText: deg(sample.euler.x))
            LumiSlider(title: "旋转 Y · 左右转动", value: axisBinding(1), range: -180...180,
                       valueText: deg(sample.euler.y))
            LumiSlider(title: "旋转 Z · 侧倾 / 抬臂", value: axisBinding(2), range: -180...180,
                       valueText: deg(sample.euler.z))

            if stage.selectedBone == BoneName.center {
                LumiSlider(title: "位移 X", value: posBinding(0), range: -0.8...0.8, tint: .lumiTeal,
                           valueText: String(format: "%+.2f", sample.position.x))
                LumiSlider(title: "位移 Y · 跳跃高度", value: posBinding(1), range: -0.3...0.8, tint: .lumiTeal,
                           valueText: String(format: "%+.2f", sample.position.y))
                LumiSlider(title: "位移 Z", value: posBinding(2), range: -0.8...0.8, tint: .lumiTeal,
                           valueText: String(format: "%+.2f", sample.position.z))
            }

            HStack(spacing: 8) {
                LumiButton(title: "重置骨骼", icon: "arrow.uturn.backward", prominent: false) {
                    stage.resetBone(stage.selectedBone)
                }
                LumiButton(title: "清除该骨骼帧", icon: "trash", prominent: false, tint: .lumiDanger) {
                    stage.clearBoneKeys(stage.selectedBone)
                }
            }
        }
    }

    private func deg(_ value: Double) -> String {
        String(format: "%.0f°", value)
    }

    private func axisBinding(_ axis: Int) -> Binding<Double> {
        Binding(
            get: {
                let e = stage.sampledBone(bone: stage.selectedBone).euler
                if axis == 0 { return e.x }
                if axis == 1 { return e.y }
                return e.z
            },
            set: { newValue in
                var e = stage.sampledBone(bone: stage.selectedBone).euler
                if axis == 0 { e.x = newValue } else if axis == 1 { e.y = newValue } else { e.z = newValue }
                stage.setSelectedBoneEuler(e)
            }
        )
    }

    private func posBinding(_ axis: Int) -> Binding<Double> {
        Binding(
            get: {
                let p = stage.sampledBone(bone: stage.selectedBone).position
                if axis == 0 { return p.x }
                if axis == 1 { return p.y }
                return p.z
            },
            set: { newValue in
                var p = stage.sampledBone(bone: stage.selectedBone).position
                if axis == 0 { p.x = newValue } else if axis == 1 { p.y = newValue } else { p.z = newValue }
                stage.setSelectedBonePosition(p)
            }
        )
    }
}

// MARK: - Expression

struct ExpressionPanel: View {
    @ObservedObject var stage: StageController

    private let presets: [(String, String)] = [
        ("微笑", "smile"), ("眨眼", "blink"), ("惊讶", "surprise"),
        ("生气", "angry"), ("害羞", "shy"), ("自然", "neutral")
    ]

    var body: some View {
        VStack(alignment: .leading, spacing: 9) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(Array(presets.enumerated()), id: \.offset) { _, preset in
                        ChipButton(title: preset.0, selected: false, tint: .lumiRose) {
                            stage.setMorphsPreset(preset.1)
                        }
                    }
                }
                .padding(.vertical, 2)
            }

            Text("拖动滑杆会在当前帧（第 \(stage.currentFrame) 帧）写入表情关键帧")
                .font(.lumi(10, .medium))
                .foregroundStyle(Color.lumiMuted)

            ForEach(MorphName.all, id: \.self) { name in
                LumiSlider(
                    title: "\(MorphName.label(name)) · \(name)",
                    value: Binding(
                        get: { stage.sampledMorph(name) },
                        set: { stage.setMorph(name, value: $0) }
                    ),
                    range: 0...1,
                    tint: .lumiRose,
                    valueText: "\(Int((stage.sampledMorph(name) * 100).rounded()))%"
                )
            }

            LumiButton(title: "清空表情关键帧", icon: "trash", prominent: false, tint: .lumiDanger) {
                stage.clearAllMorphKeys()
            }
        }
    }
}

// MARK: - Motion

struct MotionPanel: View {
    @ObservedObject var stage: StageController

    private let columns = [
        GridItem(.flexible(), spacing: 8),
        GridItem(.flexible(), spacing: 8)
    ]

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            LazyVGrid(columns: columns, spacing: 8) {
                ForEach(MotionLibrary.presets) { preset in
                    Button {
                        stage.applyMotion(preset.id)
                    } label: {
                        HStack(spacing: 8) {
                            ZStack {
                                RoundedRectangle(cornerRadius: 10, style: .continuous)
                                    .fill(Color.lumiVioletSoft)
                                    .frame(width: 34, height: 34)
                                Image(systemName: preset.symbol)
                                    .font(.system(size: 14, weight: .semibold))
                                    .foregroundStyle(Color.lumiViolet)
                            }
                            VStack(alignment: .leading, spacing: 1) {
                                Text(preset.title)
                                    .font(.lumi(12.5, .bold))
                                    .foregroundStyle(Color.lumiInk)
                                Text(preset.subtitle)
                                    .font(.lumi(9.5, .medium))
                                    .foregroundStyle(Color.lumiMuted)
                                    .lineLimit(1)
                            }
                            Spacer(minLength: 0)
                        }
                        .padding(8)
                        .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color.white))
                        .overlay(RoundedRectangle(cornerRadius: 14, style: .continuous).stroke(Color.lumiLine, lineWidth: 1))
                    }
                    .buttonStyle(.plain)
                }
            }

            // Duration
            HStack(spacing: 10) {
                Text("总帧数")
                    .font(.lumi(11.5, .medium))
                    .foregroundStyle(Color.lumiInkSoft)
                Spacer()
                stepButton("minus") {
                    stage.project.duration = max(30, stage.project.duration - 30)
                }
                Text("\(stage.project.duration)")
                    .font(.lumi(13, .bold).monospacedDigit())
                    .foregroundStyle(Color.lumiInk)
                    .frame(minWidth: 44)
                stepButton("plus") {
                    stage.project.duration = min(1800, stage.project.duration + 30)
                }
            }

            LumiSlider(
                title: "播放速度",
                value: Binding(get: { stage.speed }, set: { stage.setSpeed($0) }),
                range: 0.25...2.0,
                valueText: String(format: "%.2f×", stage.speed)
            )

            HStack(spacing: 8) {
                ChipButton(title: "循环播放", icon: "repeat", selected: stage.project.loop) {
                    stage.project.loop.toggle()
                }
                Spacer()
                ChipButton(title: stage.audioName == nil ? "导入音乐" : "更换音乐", icon: "music.note", selected: false, tint: .lumiTeal) {
                    stage.showingAudioImporter = true
                }
                if stage.audioName != nil {
                    Button {
                        stage.removeAudio()
                    } label: {
                        Image(systemName: "trash")
                            .font(.system(size: 11, weight: .semibold))
                            .foregroundStyle(Color.lumiDanger)
                            .frame(width: 30, height: 30)
                            .background(Circle().fill(Color.white))
                            .overlay(Circle().stroke(Color.lumiLine, lineWidth: 1))
                    }
                    .buttonStyle(.plain)
                }
            }

            HStack(spacing: 8) {
                LumiButton(title: "导入 VMD", icon: "square.and.arrow.down", prominent: false) {
                    stage.showingVMDImporter = true
                }
                LumiButton(title: "导出 VMD", icon: "square.and.arrow.up", prominent: false) {
                    stage.exportVMD()
                }
            }

            LumiButton(title: "清空全部关键帧", icon: "trash", prominent: false, tint: .lumiDanger) {
                stage.clearAllKeys()
            }
        }
    }

    private func stepButton(_ symbol: String, _ action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.system(size: 10, weight: .bold))
                .foregroundStyle(Color.lumiViolet)
                .frame(width: 28, height: 28)
                .background(Circle().fill(Color.white))
                .overlay(Circle().stroke(Color.lumiLine, lineWidth: 1))
        }
        .buttonStyle(.plain)
    }
}

// MARK: - Light

struct LightPanel: View {
    @ObservedObject var stage: StageController

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(LightStyle.allCases) { style in
                        ChipButton(title: style.title, selected: stage.project.lightStyle == style) {
                            stage.project.lightStyle = style
                        }
                    }
                }
                .padding(.vertical, 2)
            }

            LumiSlider(title: "主光强度", value: $stage.project.lightIntensity, range: 0.3...2.0,
                       valueText: String(format: "%.2f", stage.project.lightIntensity))
            LumiSlider(title: "环境光", value: $stage.project.ambient, range: 0.2...2.0,
                       valueText: String(format: "%.2f", stage.project.ambient))
            LumiSlider(title: "泛光 Bloom", value: $stage.project.bloom, range: 0...1.2, tint: .lumiAmber,
                       valueText: String(format: "%.2f", stage.project.bloom))
            LumiSlider(title: "曝光", value: $stage.project.exposure, range: -0.8...0.8, tint: .lumiAmber,
                       valueText: String(format: "%+.2f", stage.project.exposure))
            LumiSlider(title: "饱和度", value: $stage.project.saturation, range: 0.4...1.6,
                       valueText: String(format: "%.2f", stage.project.saturation))

            HStack {
                ChipButton(title: stage.project.outline ? "描边：开" : "描边：关",
                           icon: "pencil.tip", selected: stage.project.outline) {
                    stage.project.outline.toggle()
                }
                Spacer()
                Text("HDR · Bloom · 粒子").font(.lumi(10, .medium)).foregroundStyle(Color.lumiMuted)
            }
        }
    }
}

// MARK: - Camera

struct CameraPanel: View {
    @ObservedObject var stage: StageController

    private let presets: [(String, CameraPose, String)] = [
        ("正面", .front, "person.crop.rectangle"),
        ("半身", .bust, "person.crop.circle"),
        ("侧面", .side, "person"),
        ("仰视", .low, "arrow.up"),
        ("俯视", .high, "arrow.down")
    ]

    private let presetColumns = [
        GridItem(.flexible(), spacing: 8),
        GridItem(.flexible(), spacing: 8),
        GridItem(.flexible(), spacing: 8)
    ]

    var body: some View {
        VStack(alignment: .leading, spacing: 11) {
            HStack(spacing: 6) {
                ForEach(CameraMode.allCases) { mode in
                    ChipButton(title: mode.title, icon: mode.icon, selected: !stage.project.cameraTrack && stage.project.cameraMode == mode) {
                        stage.setCameraMode(mode)
                    }
                }
                Spacer()
                ChipButton(title: stage.project.cameraTrack ? "镜头轨道：开" : "镜头轨道：关",
                           icon: "film", selected: stage.project.cameraTrack, tint: .lumiAmber) {
                    stage.setCameraTrack(!stage.project.cameraTrack)
                }
            }

            LazyVGrid(columns: presetColumns, spacing: 8) {
                ForEach(Array(presets.enumerated()), id: \.offset) { _, item in
                    Button {
                        stage.applyCameraPreset(item.1)
                    } label: {
                        HStack(spacing: 4) {
                            Image(systemName: item.2).font(.system(size: 10, weight: .semibold))
                            Text(item.0).font(.lumi(11.5, .semibold))
                        }
                        .foregroundStyle(stage.project.cameraPose == item.1 && !stage.project.cameraTrack ? Color.white : Color.lumiInkSoft)
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 8)
                        .background(
                            RoundedRectangle(cornerRadius: 10, style: .continuous)
                                .fill(stage.project.cameraPose == item.1 && !stage.project.cameraTrack ? Color.lumiViolet : Color.white)
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: 10, style: .continuous)
                                .stroke(stage.project.cameraPose == item.1 && !stage.project.cameraTrack ? Color.clear : Color.lumiLine, lineWidth: 1)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }

            LumiSlider(
                title: "视野 FOV",
                value: Binding(get: { stage.project.cameraPose.fov }, set: { stage.setFOV($0) }),
                range: 18...70,
                valueText: "\(Int(stage.project.cameraPose.fov.rounded()))°"
            )

            if !stage.project.cameraTrack && stage.project.cameraMode == .orbit {
                LumiSlider(title: "环绕速度（度 / 秒）", value: $stage.project.orbitSpeed, range: 4...60, tint: .lumiTeal,
                           valueText: String(format: "%.0f°/s", stage.project.orbitSpeed))
            }

            HStack(spacing: 8) {
                LumiButton(title: "登记当前镜头", icon: "scope") {
                    stage.registerCameraKey()
                }
                LumiButton(title: "清除镜头", icon: "trash", prominent: false, tint: .lumiDanger) {
                    stage.clearCameraKeys()
                }
            }

            Text(caption)
                .font(.lumi(10, .medium))
                .foregroundStyle(Color.lumiMuted)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    private var caption: String {
        if stage.project.cameraTrack {
            return "镜头轨道已开启：选择机位会在第 \(stage.currentFrame) 帧写入镜头关键帧；点「登记当前镜头」可把环绕 / 自由视角的当前画面记成关键帧。"
        }
        switch stage.project.cameraMode {
        case .free: return "自由视角：在画面上单指拖动旋转、双指捏合缩放。"
        case .orbit: return "环绕运镜：镜头围绕角色匀速转动，速度可调。"
        case .dolly: return "推拉运镜：镜头缓慢推近拉远并轻微摇摆。"
        }
    }
}

// MARK: - Stage

struct StagePanel: View {
    @ObservedObject var stage: StageController

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            PanelTitle(title: "舞台背景")
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 10) {
                    ForEach(StageStyle.allCases) { style in
                        stageSwatch(style)
                    }
                }
                .padding(.vertical, 3)
            }

            HStack(spacing: 8) {
                ChipButton(title: "地面网格", icon: "grid", selected: stage.project.showGrid) {
                    stage.project.showGrid.toggle()
                }
                ChipButton(title: "光斑粒子", icon: "sparkles", selected: stage.project.showParticles, tint: .lumiTeal) {
                    stage.project.showParticles.toggle()
                }
                ChipButton(title: stage.project.characterVisible ? "角色可见" : "角色隐藏",
                           icon: "eye", selected: stage.project.characterVisible) {
                    stage.project.characterVisible.toggle()
                }
            }

            Text("舞台背景、灯光预设与画面特效会实时反馈在视口中；切换「灯光」面板里的光色可以搭配出完全不同的氛围。")
                .font(.lumi(10.5, .medium))
                .foregroundStyle(Color.lumiMuted)
                .fixedSize(horizontal: false, vertical: true)
        }
    }

    private func stageSwatch(_ style: StageStyle) -> some View {
        let selected = stage.project.stageStyle == style
        let p = style.palette
        return Button {
            stage.project.stageStyle = style
        } label: {
            ZStack(alignment: .bottomLeading) {
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(LinearGradient(colors: [p.skyTop, p.skyBottom], startPoint: .top, endPoint: .bottom))
                HStack(spacing: 4) {
                    if selected {
                        Image(systemName: "checkmark.circle.fill")
                            .font(.system(size: 11, weight: .bold))
                            .foregroundStyle(p.isBright ? Color.lumiInk : Color.white)
                    }
                    Text(style.title)
                        .font(.lumi(11.5, .bold))
                        .foregroundStyle(p.isBright ? Color.lumiInk : Color.white)
                }
                .padding(.horizontal, 9)
                .padding(.bottom, 7)
            }
            .frame(width: 104, height: 68)
            .overlay(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .stroke(selected ? Color.lumiViolet : Color.lumiLine, lineWidth: selected ? 2.2 : 1)
            )
            .shadow(color: Color.black.opacity(0.08), radius: 5, x: 0, y: 2)
        }
        .buttonStyle(.plain)
    }
}
