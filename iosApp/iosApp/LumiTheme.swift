import SwiftUI

/// 照搬 Android 版 `Components.kt` 的 Ink 配色体系（Reze Design：
/// 画面是主角，界面只是压在画面上的字；尽量不用底色块，用发丝线与下划线）。
enum LumiInk {
    static let paper = Color(red: 0xF9 / 255, green: 0xF9 / 255, blue: 0xFB / 255)
    static let text = Color(red: 0x15 / 255, green: 0x15 / 255, blue: 0x18 / 255)
    static let muted = Color(red: 0x67 / 255, green: 0x67 / 255, blue: 0x6D / 255)
    static let faint = Color(red: 0xA2 / 255, green: 0xA2 / 255, blue: 0xAA / 255)
    static let line = Color(red: 0x24 / 255, green: 0x24 / 255, blue: 0x2C / 255).opacity(0.13)
    static let well = Color(red: 0x18 / 255, green: 0x18 / 255, blue: 0x26 / 255).opacity(0.06)
    static let violet = Color(red: 0x00 / 255, green: 0x65 / 255, blue: 0xCF / 255)
    static let violetSoft = Color(red: 0x73 / 255, green: 0xDA / 255, blue: 0xFF / 255)
    static let warn = Color(red: 0xB2 / 255, green: 0x5E / 255, blue: 0x09 / 255)
    static let danger = Color(red: 0xD2 / 255, green: 0x3A / 255, blue: 0x2E / 255)
    static let keyGold = Color(red: 0xEE / 255, green: 0x9A / 255, blue: 0x12 / 255)
    static let windowBg = Color(red: 0xF3 / 255, green: 0xF3 / 255, blue: 0xF5 / 255)
    static let iconBg = Color(red: 0xE0 / 255, green: 0xF9 / 255, blue: 0xFF / 255)
}

/// 0.75pt 发丝线，对应 Android `Hairline` / `Modifier.bottomLine()`。
struct Hairline: View {
    var body: some View {
        Rectangle().fill(LumiInk.line).frame(height: 0.75)
    }
}

/// 对应 Android `ListRow`：图标圆角小方块 + 标题 + 右侧值 + 底边发丝线。
struct LumiRow: View {
    let title: String
    let systemImage: String?
    let value: String
    let chevron: Bool
    let action: (() -> Void)?

    init(title: String,
         systemImage: String? = nil,
         value: String = "",
         chevron: Bool = false,
         action: (() -> Void)? = nil) {
        self.title = title
        self.systemImage = systemImage
        self.value = value
        self.chevron = chevron
        self.action = action
    }

    var body: some View {
        HStack(spacing: 10) {
            if let icon = systemImage {
                Image(systemName: icon)
                    .font(.system(size: 15, weight: .medium))
                    .foregroundColor(LumiInk.violet)
                    .frame(width: 28, height: 28)
                    .background(LumiInk.violet.opacity(0.12))
                    .clipShape(RoundedRectangle(cornerRadius: 9))
            }
            Text(title)
                .font(.system(size: 14))
                .foregroundColor(LumiInk.text)
                .lineLimit(1)
            Spacer(minLength: 8)
            if !value.isEmpty {
                Text(value)
                    .font(.system(size: 12))
                    .foregroundColor(LumiInk.muted)
                    .lineLimit(1)
            }
            if chevron {
                Image(systemName: "chevron.right")
                    .font(.system(size: 11, weight: .medium))
                    .foregroundColor(LumiInk.faint)
            }
        }
        .frame(minHeight: 44)
        .contentShape(Rectangle())
        .onTapGesture { action?() }
        .overlay(alignment: .bottom) { Hairline() }
    }
}

/// 对应 Android `Word`：选中态用紫罗兰浅底与紫字，而不是大色块。
struct LumiWord: View {
    let title: String
    let selected: Bool
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 13, weight: selected ? .semibold : .regular))
                .foregroundColor(selected ? LumiInk.violet : LumiInk.muted)
                .padding(.horizontal, 11)
                .frame(minHeight: 32)
                .background(selected ? LumiInk.violet.opacity(0.14) : Color.clear)
                .clipShape(Capsule())
        }
        .buttonStyle(.plain)
    }
}

/// 分组标题：Android 式大留白 + 次要文字。
struct LumiSectionHeader: View {
    let title: String
    var body: some View {
        Text(title)
            .font(.system(size: 12, weight: .medium))
            .foregroundColor(LumiInk.muted)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 18)
            .padding(.top, 20)
            .padding(.bottom, 8)
    }
}
