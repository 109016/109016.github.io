import SwiftUI

/// 设置页：引擎自检结果 + 版本 / 来源信息。
struct SettingsView: View {
    @ObservedObject var engine: EngineModel

    var body: some View {
        NavigationView {
            List {
                Section {
                    CheckRow(title: "数学（Quat / Mat4）", detail: engine.mathTest)
                    CheckRow(title: "网格（球体 + 细分）", detail: engine.meshTest)
                    CheckRow(title: "物理（球体自由落体）", detail: engine.physicsTest)
                    CheckRow(title: "格式（PMX / VMD 往返）", detail: engine.formatTest)
                } header: {
                    Text("Kotlin 引擎自检")
                } footer: {
                    Text("这四项由 iOS 真机上的 Kotlin/Native 静态 framework 实时算出。")
                }

                Section {
                    InfoRow(label: "版本", value: engine.version)
                    InfoRow(label: "阶段", value: engine.stage)
                    InfoRow(label: "上游", value: engine.upstream)
                    InfoRow(label: "Bundle ID", value: Bundle.main.bundleIdentifier ?? "—")
                } header: {
                    Text("关于")
                }

                Section {
                    Text("已编入引擎：math · model · anim · mesh · physics · format（PMX / PMD / VMD / VPD）· 文本编解码\n待迁移：scene · render · fx · control · script · MCP · 其它格式（.x / glTF / FBX / OBJ / .blend）")
                        .font(.caption)
                        .foregroundColor(.secondary)
                } header: {
                    Text("进度")
                }
            }
            .listStyle(.insetGrouped)
            .navigationTitle("设置")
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
                    .foregroundColor(.green)
                Text(title)
                    .font(.subheadline.weight(.medium))
            }
            Text(detail)
                .font(.system(.caption, design: .monospaced))
                .foregroundColor(.secondary)
                .fixedSize(horizontal: false, vertical: true)
        }
        .padding(.vertical, 2)
    }
}

private struct InfoRow: View {
    let label: String
    let value: String

    var body: some View {
        HStack {
            Text(label)
                .font(.subheadline)
            Spacer(minLength: 12)
            Text(value)
                .font(.footnote)
                .foregroundColor(.secondary)
                .multilineTextAlignment(.trailing)
        }
    }
}
