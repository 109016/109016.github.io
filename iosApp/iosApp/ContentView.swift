import SwiftUI

struct ContentView: View {
    @StateObject private var engine = EngineModel()

    var body: some View {
        TabView {
            StageView(engine: engine)
                .tabItem { Label("舞台", systemImage: "sparkles") }

            LibraryView(engine: engine)
                .tabItem { Label("资源", systemImage: "folder") }

            SettingsView(engine: engine)
                .tabItem { Label("设置", systemImage: "gearshape") }
        }
        .accentColor(Color(red: 0.24, green: 0.55, blue: 1.0))
    }
}
