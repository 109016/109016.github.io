import SwiftUI

/// 舞台页：目前是 P1 阶段的占位画面（渲染层还没迁移过来）。
struct StageView: View {
    @ObservedObject var engine: EngineModel

    private let topColor = Color(red: 0.035, green: 0.062, blue: 0.157)
    private let bottomColor = Color(red: 0.086, green: 0.243, blue: 0.722)

    var body: some View {
        ZStack {
            LinearGradient(colors: [topColor, bottomColor], startPoint: .top, endPoint: .bottom)
                .ignoresSafeArea()

            VStack(spacing: 0) {
                Spacer()

                ZStack {
                    Circle()
                        .fill(Color.white.opacity(0.08))
                        .frame(width: 140, height: 140)
                    Circle()
                        .stroke(Color.white.opacity(0.18), lineWidth: 1)
                        .frame(width: 140, height: 140)
                    Image(systemName: "sparkles")
                        .font(.system(size: 52, weight: .medium))
                        .foregroundColor(.white)
                }

                Text("舞台渲染层待接入")
                    .font(.title2.bold())
                    .foregroundColor(.white)
                    .padding(.top, 22)

                Text("P1 已编入：数学 · 模型数据 · 动画 · 网格 · 刚体物理\nMetal 渲染与场景在 P2 迁移")
                    .font(.footnote)
                    .multilineTextAlignment(.center)
                    .foregroundColor(.white.opacity(0.68))
                    .padding(.top, 10)
                    .padding(.horizontal, 36)

                Spacer()

                HStack(spacing: 10) {
                    chip(title: "版本", value: engine.version)
                    chip(title: "阶段", value: engine.stage)
                }
                .padding(.horizontal, 20)
                .padding(.bottom, 18)
            }
        }
    }

    private func chip(title: String, value: String) -> some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(title)
                .font(.caption2)
                .foregroundColor(.white.opacity(0.55))
            Text(value)
                .font(.footnote.weight(.semibold))
                .foregroundColor(.white)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(.vertical, 10)
        .padding(.horizontal, 14)
        .background(Color.white.opacity(0.10))
        .clipShape(RoundedRectangle(cornerRadius: 12))
    }
}
