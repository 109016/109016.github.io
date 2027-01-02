import SwiftUI

/// 三页签结构照搬 Android 版，主色用 Android 的紫罗兰 #0065CF，
/// Tab 栏加一条发丝线，背景是 Android 的纸面 #F9F9FB。
struct ContentView: View {
    @StateObject private var engine = EngineModel()
    @StateObject private var iconManager = IconManager()

    init() {
        let appearance = UITabBarAppearance()
        appearance.configureWithOpaqueBackground()
        appearance.backgroundColor = UIColor(red: 0xF9 / 255, green: 0xF9 / 255, blue: 0xFB / 255, alpha: 1)
        appearance.shadowColor = UIColor(red: 0x24 / 255, green: 0x24 / 255, blue: 0x2C / 255, alpha: 0.13)
        appearance.stackedLayoutAppearance.normal.iconColor = UIColor(red: 0x67 / 255, green: 0x67 / 255, blue: 0x6D / 255, alpha: 1)
        appearance.stackedLayoutAppearance.normal.titleTextAttributes = [
            .foregroundColor: UIColor(red: 0x67 / 255, green: 0x67 / 255, blue: 0x6D / 255, alpha: 1),
            .font: UIFont.systemFont(ofSize: 10, weight: .medium)
        ]
        appearance.stackedLayoutAppearance.selected.iconColor = UIColor(red: 0x00 / 255, green: 0x65 / 255, blue: 0xCF / 255, alpha: 1)
        appearance.stackedLayoutAppearance.selected.titleTextAttributes = [
            .foregroundColor: UIColor(red: 0x00 / 255, green: 0x65 / 255, blue: 0xCF / 255, alpha: 1),
            .font: UIFont.systemFont(ofSize: 10, weight: .semibold)
        ]
        UITabBar.appearance().standardAppearance = appearance
        UITabBar.appearance().scrollEdgeAppearance = appearance

        let nav = UINavigationBarAppearance()
        nav.configureWithOpaqueBackground()
        nav.backgroundColor = UIColor(red: 0xF9 / 255, green: 0xF9 / 255, blue: 0xFB / 255, alpha: 1)
        nav.shadowColor = UIColor(red: 0x24 / 255, green: 0x24 / 255, blue: 0x2C / 255, alpha: 0.13)
        nav.titleTextAttributes = [.foregroundColor: UIColor(red: 0x15 / 255, green: 0x15 / 255, blue: 0x18 / 255, alpha: 1)]
        UINavigationBar.appearance().standardAppearance = nav
        UINavigationBar.appearance().scrollEdgeAppearance = nav
    }

    var body: some View {
        TabView {
            StageView(engine: engine)
                .tabItem { Label("舞台", systemImage: "sparkles") }

            LibraryView(engine: engine)
                .tabItem { Label("资源", systemImage: "folder") }

            SettingsView(engine: engine, iconManager: iconManager)
                .tabItem { Label("设置", systemImage: "gearshape") }
        }
        .tint(LumiInk.violet)
        .accentColor(LumiInk.violet)
    }
}
