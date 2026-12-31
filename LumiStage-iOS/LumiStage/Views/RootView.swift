import SwiftUI
import UniformTypeIdentifiers

struct RootView: View {
    @StateObject private var stage = StageController()
    @Environment(\.scenePhase) private var scenePhase

    var body: some View {
        GeometryReader { proxy in
            ZStack(alignment: .top) {
                Color.lumiPaper
                VStack(spacing: 0) {
                    ZStack(alignment: .top) {
                        StageView(stage: stage)

                        // Soft paper wash on top, so status bar stays readable on every stage.
                        LinearGradient(
                            colors: [Color.lumiPaper.opacity(0.95), Color.lumiPaper.opacity(0.0)],
                            startPoint: .top,
                            endPoint: .bottom
                        )
                        .frame(height: proxy.safeAreaInsets.top + 72)
                        .allowsHitTesting(false)

                        VStack(spacing: 0) {
                            TopBar(stage: stage)
                                .padding(.horizontal, 16)
                                .padding(.top, proxy.safeAreaInsets.top + 8)
                            if let toast = stage.toast {
                                ToastView(text: toast)
                                    .padding(.top, 10)
                                    .transition(.move(edge: .top).combined(with: .opacity))
                            }
                            Spacer(minLength: 0)
                        }
                    }
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .clipped()

                    if let tool = stage.activeTool {
                        InspectorPanel(stage: stage, tool: tool)
                            .transition(.move(edge: .bottom).combined(with: .opacity))
                    }

                    if stage.timelineExpanded && stage.activeTool == nil {
                        TimelineView(stage: stage)
                            .padding(.horizontal, 14)
                            .padding(.top, 10)
                            .transition(.move(edge: .bottom).combined(with: .opacity))
                    }

                    BottomBar(stage: stage)
                        .padding(.top, 8)
                        .padding(.bottom, max(proxy.safeAreaInsets.bottom, 8))
                }
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
            }
            .ignoresSafeArea()
        }
        .onAppear {
            stage.beginIfNeeded()
        }
        .onChange(of: scenePhase) { phase in
            if phase != .active {
                stage.pauseForBackground()
            }
        }
        .sheet(isPresented: $stage.showMenu) {
            MenuSheet(stage: stage)
        }
        .sheet(isPresented: $stage.showHelp) {
            HelpSheet()
        }
        .sheet(item: $stage.sharePayload) { payload in
            ShareSheet(items: payload.items)
        }
        .fileImporter(
            isPresented: $stage.showingVMDImporter,
            allowedContentTypes: [UTType(filenameExtension: "vmd") ?? .data],
            allowsMultipleSelection: false
        ) { result in
            if case .success(let urls) = result, let url = urls.first {
                stage.importVMD(url: url)
            }
        }
        .fileImporter(
            isPresented: $stage.showingAudioImporter,
            allowedContentTypes: [.audio],
            allowsMultipleSelection: false
        ) { result in
            if case .success(let urls) = result, let url = urls.first {
                stage.importAudio(url: url)
            }
        }
        .fileImporter(
            isPresented: $stage.showingProjectImporter,
            allowedContentTypes: [.json],
            allowsMultipleSelection: false
        ) { result in
            if case .success(let urls) = result, let url = urls.first {
                stage.importProject(url: url)
            }
        }
    }
}

// MARK: - Top bar

struct TopBar: View {
    @ObservedObject var stage: StageController
    @State private var showAdd = false

    var body: some View {
        HStack(spacing: 10) {
            GlassCircleButton(symbol: "line.3.horizontal") {
                stage.showMenu = true
            }
            VStack(alignment: .leading, spacing: 1) {
                Text(stage.project.name)
                    .font(.lumi(15, .bold))
                    .foregroundStyle(Color.lumiInk)
                    .lineLimit(1)
                HStack(spacing: 4) {
                    Circle().fill(Color.lumiViolet).frame(width: 5, height: 5)
                    Text("LumiStage · \(stage.project.fps) fps")
                        .font(.lumi(10, .semibold))
                        .foregroundStyle(Color.lumiMuted)
                }
            }
            .padding(.horizontal, 2)

            Spacer(minLength: 4)

            GlassCircleButton(symbol: "camera.viewfinder") {
                stage.captureScreenshot()
            }
            GlassCircleButton(symbol: "plus") {
                showAdd = true
            }
        }
        .confirmationDialog("添加到舞台", isPresented: $showAdd, titleVisibility: .visible) {
            Button("导入 VMD 动作") {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { stage.showingVMDImporter = true }
            }
            Button("导入音乐") {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { stage.showingAudioImporter = true }
            }
            Button("导入工程（JSON）") {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { stage.showingProjectImporter = true }
            }
            Button("取消", role: .cancel) {}
        } message: {
            Text("动作、音乐可随时替换；工程会恢复全部关键帧与画面设置。")
        }
    }
}

// MARK: - Bottom bar

struct BottomBar: View {
    @ObservedObject var stage: StageController

    private var timelineShown: Bool {
        stage.timelineExpanded && stage.activeTool == nil
    }

    var body: some View {
        VStack(spacing: 10) {
            HStack(spacing: 12) {
                Button {
                    stage.togglePlay()
                } label: {
                    ZStack {
                        Circle()
                            .fill(
                                LinearGradient(
                                    colors: [Color(hex: 0x8366FF), Color(hex: 0x5A3BE2)],
                                    startPoint: .topLeading,
                                    endPoint: .bottomTrailing
                                )
                            )
                            .frame(width: 46, height: 46)
                        Image(systemName: stage.isPlaying ? "pause.fill" : "play.fill")
                            .font(.system(size: 16, weight: .bold))
                            .foregroundStyle(.white)
                            .offset(x: stage.isPlaying ? 0 : 1.5)
                    }
                    .shadow(color: Color(hex: 0x6C4CF1).opacity(0.35), radius: 10, x: 0, y: 5)
                }
                .buttonStyle(.plain)

                VStack(alignment: .leading, spacing: 3) {
                    HStack(alignment: .firstTextBaseline, spacing: 5) {
                        Text(String(format: "%.1f", Double(stage.currentFrame) / Double(max(1, stage.project.fps))))
                            .font(.lumi(15, .bold).monospacedDigit())
                            .foregroundStyle(Color.lumiInk)
                        Text("/ \(String(format: "%.1f", Double(stage.project.duration) / Double(max(1, stage.project.fps)))) s")
                            .font(.lumi(11, .medium).monospacedDigit())
                            .foregroundStyle(Color.lumiMuted)
                    }
                    Text("第 \(stage.currentFrame) 帧 · \(stage.activeTool?.title ?? "工作台")")
                        .font(.lumi(10, .medium).monospacedDigit())
                        .foregroundStyle(Color.lumiMuted)
                }

                Spacer(minLength: 4)

                smallPill(icon: "repeat", active: stage.project.loop) {
                    stage.project.loop.toggle()
                }
                Button {
                    stage.cycleSpeed()
                } label: {
                    Text(String(format: "%.1f×", stage.speed))
                        .font(.lumi(11, .bold).monospacedDigit())
                        .foregroundStyle(Color.lumiViolet)
                        .frame(width: 46, height: 32)
                        .background(Capsule().fill(Color.lumiVioletSoft))
                }
                .buttonStyle(.plain)

                smallPill(icon: "slider.horizontal.3", active: timelineShown) {
                    toggleTimeline()
                }
            }
            .padding(.horizontal, 16)

            toolDock
        }
        .padding(.top, 2)
        .background(Color.lumiPaper)
        .overlay(alignment: .top) {
            Hairline().opacity(0.8)
        }
    }

    private func smallPill(icon: String, active: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Image(systemName: icon)
                .font(.system(size: 12, weight: .semibold))
                .foregroundStyle(active ? Color.lumiViolet : Color.lumiMuted)
                .frame(width: 32, height: 32)
                .background(Circle().fill(active ? Color.lumiVioletSoft : Color.white))
                .overlay(Circle().stroke(Color.lumiLine, lineWidth: active ? 0 : 1))
        }
        .buttonStyle(.plain)
    }

    private func toggleTimeline() {
        withAnimation(.spring(response: 0.34, dampingFraction: 0.86)) {
            if stage.activeTool != nil {
                stage.activeTool = nil
                stage.timelineExpanded = true
            } else {
                stage.timelineExpanded.toggle()
            }
        }
    }

    private var toolDock: some View {
        HStack(spacing: 0) {
            ForEach(Tool.allCases) { tool in
                let selected = stage.activeTool == tool
                Button {
                    stage.toggleTool(tool)
                } label: {
                    VStack(spacing: 4) {
                        ZStack {
                            if selected {
                                RoundedRectangle(cornerRadius: 10, style: .continuous)
                                    .fill(Color.lumiVioletSoft)
                                    .frame(width: 38, height: 28)
                            }
                            Image(systemName: tool.icon)
                                .font(.system(size: 15, weight: .semibold))
                                .foregroundStyle(selected ? Color.lumiViolet : Color.lumiInkSoft)
                        }
                        .frame(height: 28)
                        Text(tool.title)
                            .font(.lumi(9.5, selected ? .bold : .medium))
                            .foregroundStyle(selected ? Color.lumiViolet : Color.lumiMuted)
                    }
                    .frame(maxWidth: .infinity)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.horizontal, 8)
    }
}

// MARK: - Menu sheet

struct MenuSheet: View {
    @ObservedObject var stage: StageController
    @Environment(\.dismiss) private var dismiss
    @State private var confirmNew = false

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                HStack(alignment: .firstTextBaseline) {
                    Text("舞台")
                        .font(.lumi(20, .bold))
                        .foregroundStyle(Color.lumiInk)
                    Text("LumiStage")
                        .font(.lumi(11, .semibold))
                        .foregroundStyle(Color.lumiMuted)
                    Spacer()
                    Button {
                        dismiss()
                    } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 11, weight: .bold))
                            .foregroundStyle(Color.lumiMuted)
                            .frame(width: 30, height: 30)
                            .background(Circle().fill(Color.white))
                            .overlay(Circle().stroke(Color.lumiLine, lineWidth: 1))
                    }
                    .buttonStyle(.plain)
                }

                VStack(alignment: .leading, spacing: 6) {
                    Text("舞台名称")
                        .font(.lumi(11, .semibold))
                        .foregroundStyle(Color.lumiMuted)
                    TextField("给舞台起个名字", text: $stage.project.name)
                        .font(.lumi(16, .semibold))
                        .foregroundStyle(Color.lumiInk)
                        .padding(12)
                        .background(RoundedRectangle(cornerRadius: 12, style: .continuous).fill(Color.white))
                        .overlay(RoundedRectangle(cornerRadius: 12, style: .continuous).stroke(Color.lumiLine, lineWidth: 1))
                }

                LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
                    menuTile("导出工程", "保存关键帧与画面设置", "square.and.arrow.up") {
                        dismissThen { stage.exportProjectFile() }
                    }
                    menuTile("导入工程", "恢复 .json 工程", "square.and.arrow.down") {
                        dismissThen { stage.showingProjectImporter = true }
                    }
                    menuTile("导出 VMD", "30 fps 动作文件", "film") {
                        dismissThen { stage.exportVMD() }
                    }
                    menuTile("截图分享", "保存或分享当前画面", "camera") {
                        dismissThen { stage.captureScreenshot() }
                    }
                    menuTile("使用说明", "手势与工作流", "questionmark.circle") {
                        dismissThen { stage.showHelp = true }
                    }
                    menuTile("新建舞台", "恢复默认舞步", "sparkles", danger: true) {
                        confirmNew = true
                    }
                }

                Text("所有改动都会自动保存在本机；导出工程可备份，或迁移到另一台设备。")
                    .font(.lumi(10.5, .medium))
                    .foregroundStyle(Color.lumiMuted)
            }
            .padding(20)
        }
        .background(Color.lumiPaper)
        .presentationDetents([.medium, .large])
        .presentationDragIndicator(.visible)
        .confirmationDialog("新建舞台？", isPresented: $confirmNew, titleVisibility: .visible) {
            Button("新建并载入默认舞步", role: .destructive) {
                dismissThen { stage.newProject() }
            }
            Button("取消", role: .cancel) {}
        } message: {
            Text("当前舞台的关键帧会被替换，建议先导出工程备份。")
        }
    }

    private func dismissThen(_ action: @escaping () -> Void) {
        dismiss()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) {
            action()
        }
    }

    private func menuTile(_ title: String, _ subtitle: String, _ icon: String, danger: Bool = false, _ action: @escaping () -> Void) -> some View {
        Button(action: action) {
            VStack(alignment: .leading, spacing: 6) {
                Image(systemName: icon)
                    .font(.system(size: 16, weight: .semibold))
                    .foregroundStyle(danger ? Color.lumiDanger : Color.lumiViolet)
                Text(title)
                    .font(.lumi(13, .bold))
                    .foregroundStyle(Color.lumiInk)
                Text(subtitle)
                    .font(.lumi(10, .medium))
                    .foregroundStyle(Color.lumiMuted)
                    .lineLimit(1)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(12)
            .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(Color.white))
            .overlay(RoundedRectangle(cornerRadius: 14, style: .continuous).stroke(Color.lumiLine, lineWidth: 1))
        }
        .buttonStyle(.plain)
    }
}

// MARK: - Help sheet

struct HelpSheet: View {
    @Environment(\.dismiss) private var dismiss

    private let items: [(String, String, String)] = [
        ("01", "播放与时间轴", "底部紫色按钮播放 / 暂停；时间轴上的紫色游标可以拖动定位，拖动时会自动暂停，松手后继续播放。右侧小圆钮可以切换循环和 0.5× / 1× / 1.5× / 2× 倍速。"),
        ("02", "摆姿势，自动记帧", "点「骨骼」选择关节，拖动 X / Y / Z 滑杆即可摆姿势，每一个改动都会立即写入当前帧的关键帧。打开「显示骨骼」可以看到视口中的关节点；双马尾与鲸尾会叠加自然的摆动。"),
        ("03", "表情与口型", "「表情」面板有眨眼、微笑、张口、生气、惊讶、害羞六个滑杆，以及一排快捷表情。与骨骼一样，拖动即记帧。"),
        ("04", "动作与音乐", "「动作」面板内置六段动作；「总帧数」控制舞台长度。可导入 .vmd 动作（会替换角色的骨骼与表情关键帧并自动适配时长）和音乐（音乐会成为播放时钟的主轨）。"),
        ("05", "镜头与轨道", "「镜头」面板提供自由、环绕、推拉三种机位，以及五个快捷构图。打开「镜头轨道」后，选择机位或点「登记当前镜头」都会在当前帧写入镜头关键帧，轨道内会平滑插值。"),
        ("06", "导入与导出", "左上角菜单可导出工程 JSON、导出 30fps VMD（骨骼名使用标准 MMD 日文名）、生成截图分享。所有改动都会自动保存在本机，下次打开继续编辑。")
    ]

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 14) {
                HStack(alignment: .firstTextBaseline) {
                    Text("使用说明")
                        .font(.lumi(20, .bold))
                        .foregroundStyle(Color.lumiInk)
                    Text("把镜头、动作和光都握在手里")
                        .font(.lumi(11, .medium))
                        .foregroundStyle(Color.lumiMuted)
                    Spacer()
                    Button {
                        dismiss()
                    } label: {
                        Image(systemName: "xmark")
                            .font(.system(size: 11, weight: .bold))
                            .foregroundStyle(Color.lumiMuted)
                            .frame(width: 30, height: 30)
                            .background(Circle().fill(Color.white))
                            .overlay(Circle().stroke(Color.lumiLine, lineWidth: 1))
                    }
                    .buttonStyle(.plain)
                }

                ForEach(Array(items.enumerated()), id: \.offset) { _, item in
                    HStack(alignment: .top, spacing: 12) {
                        Text(item.0)
                            .font(.lumi(12, .bold).monospacedDigit())
                            .foregroundStyle(Color.lumiViolet)
                            .frame(width: 30, height: 26)
                            .background(Capsule().fill(Color.lumiVioletSoft))
                        VStack(alignment: .leading, spacing: 4) {
                            Text(item.1)
                                .font(.lumi(13.5, .bold))
                                .foregroundStyle(Color.lumiInk)
                            Text(item.2)
                                .font(.lumi(11.5, .regular))
                                .foregroundStyle(Color.lumiInkSoft)
                                .lineSpacing(3)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                    }
                    .padding(13)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(RoundedRectangle(cornerRadius: 16, style: .continuous).fill(Color.white))
                    .overlay(RoundedRectangle(cornerRadius: 16, style: .continuous).stroke(Color.lumiLine, lineWidth: 1))
                }

                Text("LumiStage 1.0 · SwiftUI + SceneKit · 为 iPhone 设计")
                    .font(.lumi(10.5, .medium))
                    .foregroundStyle(Color.lumiMuted)
                    .frame(maxWidth: .infinity, alignment: .center)
                    .padding(.top, 4)
            }
            .padding(20)
        }
        .background(Color.lumiPaper)
        .presentationDetents([.large])
    }
}
