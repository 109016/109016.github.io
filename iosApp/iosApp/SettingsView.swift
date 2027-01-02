import SwiftUI

/// 设置页：引擎自检、应用图标（内置切换 + 自定义图片）、关于与移植进度。
/// 视觉照搬 Android 的纸面 + 发丝线 + 紫罗兰主色。
struct SettingsView: View {
    @ObservedObject var engine: EngineModel
    @ObservedObject var iconManager: IconManager

    private let columns = [GridItem(.flexible()), GridItem(.flexible()), GridItem(.flexible())]

    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 0) {
                    LumiSectionHeader(title: "应用图标")
                    VStack(alignment: .leading, spacing: 10) {
                        Text("默认与四季图标照搬 Android 版美术，点击即可即时切换桌面图标。")
                            .font(.system(size: 12))
                            .foregroundColor(LumiInk.muted)
                            .fixedSize(horizontal: false, vertical: true)

                        LazyVGrid(columns: columns, spacing: 12) {
                            ForEach(AppIconOption.allCases) { option in
                                Button { iconManager.select(option) } label: {
                                    VStack(spacing: 6) {
                                        if let img = UIImage(named: option.assetName) {
                                            Image(uiImage: img)
                                                .resizable()
                                                .scaledToFill()
                                                .frame(width: 76, height: 76)
                                                .clipShape(RoundedRectangle(cornerRadius: 17))
                                                .overlay(
                                                    RoundedRectangle(cornerRadius: 17)
                                                        .stroke(iconManager.current == option ? LumiInk.violet : LumiInk.line,
                                                                lineWidth: iconManager.current == option ? 2.5 : 0.75)
                                                )
                                        }
                                        Text(option.title)
                                            .font(.system(size: 11, weight: iconManager.current == option ? .semibold : .regular))
                                            .foregroundColor(iconManager.current == option ? LumiInk.violet : LumiInk.muted)
                                    }
                                }
                                .buttonStyle(.plain)
                            }
                        }

                        Hairline().padding(.top, 4)

                        // 任意图片自定义
                        HStack(spacing: 12) {
                            if let custom = iconManager.customImage {
                                Image(uiImage: custom)
                                    .resizable()
                                    .scaledToFill()
                                    .frame(width: 46, height: 46)
                                    .clipShape(RoundedRectangle(cornerRadius: 11))
                                    .overlay(RoundedRectangle(cornerRadius: 11).stroke(LumiInk.violet, lineWidth: 1.5))
                            } else {
                                Image(systemName: "photo.badge.plus")
                                    .font(.system(size: 19))
                                    .foregroundColor(LumiInk.violet)
                                    .frame(width: 28, height: 28)
                                    .background(LumiInk.violet.opacity(0.12))
                                    .clipShape(RoundedRectangle(cornerRadius: 9))
                            }
                            VStack(alignment: .leading, spacing: 2) {
                                Text("自定义图标图片")
                                    .font(.system(size: 14))
                                    .foregroundColor(LumiInk.text)
                                Text(iconManager.customImage == nil ? "从相册挑一张，自动裁成 1024×1024" : "已保存 1024×1024 自定义图标")
                                    .font(.system(size: 11))
                                    .foregroundColor(LumiInk.muted)
                            }
                            Spacer()
                            Button("选择") { iconManager.showPhotoPicker = true }
                                .font(.system(size: 13, weight: .medium))
                                .foregroundColor(LumiInk.violet)
                        }
                        .frame(minHeight: 52)

                        if iconManager.customImage != nil {
                            HStack(spacing: 16) {
                                Button(action: iconManager.exportCustom) {
                                    Label("导出图标 PNG", systemImage: "square.and.arrow.up")
                                        .font(.system(size: 13, weight: .medium))
                                        .foregroundColor(LumiInk.violet)
                                }
                                Button(action: iconManager.clearCustom) {
                                    Label("清除", systemImage: "trash")
                                        .font(.system(size: 13))
                                        .foregroundColor(LumiInk.danger)
                                }
                                Spacer()
                            }
                            .padding(.vertical, 4)
                        }

                        Text("iOS 系统只允许切换预先注册的图标，不允许 App 运行时把任意新图直接设为桌面图标。导入的图片会裁好并导出，用签名软件重签时替换进 IPA 即可生效（仓库 tools/replace_icon.py 可一键替换）。")
                            .font(.system(size: 11))
                            .foregroundColor(LumiInk.faint)
                            .fixedSize(horizontal: false, vertical: true)

                        if let notice = iconManager.notice {
                            Text(notice)
                                .font(.system(size: 12))
                                .foregroundColor(LumiInk.warn)
                        }
                    }
                    .padding(.horizontal, 18)
                    .padding(.bottom, 6)

                    LumiSectionHeader(title: "Kotlin 引擎自检")
                    VStack(spacing: 0) {
                        CheckRow(title: "数学（Quat / Mat4）", detail: engine.mathTest)
                        CheckRow(title: "网格（球体 + 细分）", detail: engine.meshTest)
                        CheckRow(title: "物理（球体自由落体）", detail: engine.physicsTest)
                        CheckRow(title: "格式（PMX / VMD 往返）", detail: engine.formatTest)
                    }
                    .padding(.horizontal, 18)

                    Text("这四项由 iOS 真机上的 Kotlin/Native 静态 framework 实时算出。")
                        .font(.system(size: 11))
                        .foregroundColor(LumiInk.faint)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(.horizontal, 18)
                        .padding(.top, 8)
                        .padding(.bottom, 8)

                    LumiSectionHeader(title: "关于")
                    VStack(spacing: 0) {
                        LumiRow(title: "版本", value: engine.version)
                        LumiRow(title: "阶段", value: engine.stage)
                        LumiRow(title: "上游", value: engine.upstream)
                        LumiRow(title: "Bundle ID", value: Bundle.main.bundleIdentifier ?? "—")
                    }
                    .padding(.horizontal, 18)

                    LumiSectionHeader(title: "移植进度")
                    Text("已编入引擎：math · model · anim · mesh · physics · format（PMX / PMD / VMD / VPD）· 文本编解码\n待迁移：scene · render · fx · control · script · MCP · 其它格式（.x / glTF / FBX / OBJ / .blend）")
                        .font(.system(size: 11))
                        .foregroundColor(LumiInk.muted)
                        .fixedSize(horizontal: false, vertical: true)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(.horizontal, 18)
                        .padding(.bottom, 28)
                }
                .background(LumiInk.paper)
            }
            .navigationTitle("设置")
            .navigationBarTitleDisplayMode(.inline)
            .sheet(isPresented: $iconManager.showPhotoPicker) {
                IconPhotoPicker { image in iconManager.importImage(image) }
            }
            .sheet(item: $iconManager.shareItem) { item in
                IconShareSheet(url: item.url) { iconManager.shareItem = nil }
            }
        }
    }
}

private struct CheckRow: View {
    let title: String
    let detail: String

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack(spacing: 6) {
                Image(systemName: "checkmark.seal.fill")
                    .font(.footnote)
                    .foregroundColor(LumiInk.violet)
                Text(title)
                    .font(.system(size: 14, weight: .medium))
                    .foregroundColor(LumiInk.text)
            }
            Text(detail)
                .font(.system(size: 11, design: .monospaced))
                .foregroundColor(LumiInk.muted)
                .fixedSize(horizontal: false, vertical: true)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.vertical, 8)
        .overlay(alignment: .bottom) { Hairline() }
    }
}
