import SwiftUI
import UIKit
import Engine

struct ContentView: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("Lumi MMD")
                .font(.largeTitle.bold())
            Text("iOS 移植工程 · \(EngineFacade.shared.stage()) · v\(EngineFacade.shared.version())")
                .font(.subheadline)
                .foregroundStyle(.secondary)

            VStack(alignment: .leading, spacing: 8) {
                Text("Kotlin 引擎自检")
                    .font(.headline)
                Text(EngineFacade.shared.selfTest())
                    .font(.system(.footnote, design: .monospaced))
                Text("来源：\(EngineFacade.shared.upstream())")
                    .font(.caption2)
                    .foregroundStyle(.secondary)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(14)
            .background(Color(.secondarySystemBackground))
            .clipShape(RoundedRectangle(cornerRadius: 12))

            Spacer()
        }
        .padding(20)
    }
}
