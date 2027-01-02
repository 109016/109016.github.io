import SwiftUI

/// 舞台页：背景照搬 Android `EmptyStage.kt` 的摄影棚渐变 + 透视网格 + 水晶，
/// 顶部是 Android 自带的四季少女封面，界面沿用纸面 + 发丝线 + 紫罗兰下划线。
struct StageView: View {
    @ObservedObject var engine: EngineModel
    @State private var section: Int = 0

    var body: some View {
        ZStack(alignment: .top) {
            Image("EmptyStage")
                .resizable()
                .scaledToFill()
                .ignoresSafeArea()

            ScrollView {
                VStack(spacing: 0) {
                    // 顶部标题区（Android LumiTheme 的字色与留白）
                    HStack(alignment: .lastTextBaseline) {
                        Text("Lumi MMD")
                            .font(.system(size: 26, weight: .bold, design: .rounded))
                            .foregroundColor(LumiInk.text)
                        Text("iOS · \(engine.version)")
                            .font(.system(size: 12, weight: .medium))
                            .foregroundColor(LumiInk.muted)
                        Spacer()
                        Image("Portrait")
                            .resizable()
                            .scaledToFit()
                            .frame(width: 40, height: 40)
                            .background(LumiInk.iconBg)
                            .clipShape(Circle())
                    }
                    .padding(.horizontal, 18)
                    .padding(.top, 12)

                    // 分段选择：选中态用紫罗兰下划线，不用大色块
                    HStack(spacing: 20) {
                        ForEach(["本地模型", "模型市场"], id: \.self) { title in
                            Button {
                                section = title == "本地模型" ? 0 : 1
                            } label: {
                                VStack(spacing: 6) {
                                    Text(title)
                                        .font(.system(size: 14, weight: section == (title == "本地模型" ? 0 : 1) ? .semibold : .regular))
                                        .foregroundColor(section == (title == "本地模型" ? 0 : 1) ? LumiInk.violet : LumiInk.muted)
                                    Rectangle()
                                        .fill(section == (title == "本地模型" ? 0 : 1) ? LumiInk.violet : Color.clear)
                                        .frame(height: 2)
                                        .frame(width: 28)
                                }
                            }
                            .buttonStyle(.plain)
                        }
                        Spacer()
                    }
                    .padding(.horizontal, 18)
                    .padding(.top, 10)
                    .overlay(alignment: .bottom) { Hairline() }

                    // 封面大图：照搬 Android cover_local.webp，圆角 15pt
                    Image(section == 0 ? "CoverLocal" : "CoverMarket")
                        .resizable()
                        .scaledToFit()
                        .clipShape(RoundedRectangle(cornerRadius: 15))
                        .shadow(color: Color.black.opacity(0.08), radius: 10, y: 4)
                        .padding(.horizontal, 16)
                        .padding(.top, 16)

                    // 纸面信息卡：对应 Android ListRow / Hairline 风格
                    VStack(spacing: 0) {
                        LumiRow(title: "舞台渲染", systemImage: "sparkles", value: "待接入 Metal")
                        LumiRow(title: "已编入引擎", systemImage: "cpu", value: engine.stage)
                        LumiRow(title: "上游项目", systemImage: "link", value: engine.upstream)
                        LumiRow(title: "格式解析", systemImage: "doc.text", value: "PMX / PMD / VMD / VPD")
                        LumiRow(title: "模型文件夹", systemImage: "folder",
                                value: (UserDefaults.standard.string(forKey: FolderStore.nameKey)?.isEmpty ?? true) ? "未选择" : "已授权",
                                chevron: true) {}
                    }
                    .background(LumiInk.paper.opacity(0.94))
                    .clipShape(RoundedRectangle(cornerRadius: 14))
                    .padding(.horizontal, 16)
                    .padding(.top, 18)

                    Text("画面是主角，界面只是压在画面上的字。\n当前是美术与引擎对齐版本，Metal 渲染与完整面板还在迁移中。")
                        .font(.system(size: 12))
                        .foregroundColor(LumiInk.muted)
                        .multilineTextAlignment(.center)
                        .padding(.horizontal, 28)
                        .padding(.vertical, 20)
                }
            }
        }
        .background(LumiInk.windowBg)
    }
}
