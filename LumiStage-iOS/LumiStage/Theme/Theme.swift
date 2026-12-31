import SwiftUI
import UIKit

// MARK: - Hex colors

extension UIColor {
    convenience init(hex: UInt32, alpha: CGFloat = 1) {
        let r = CGFloat((hex >> 16) & 0xFF) / 255.0
        let g = CGFloat((hex >> 8) & 0xFF) / 255.0
        let b = CGFloat(hex & 0xFF) / 255.0
        self.init(red: r, green: g, blue: b, alpha: alpha)
    }
}

extension Color {
    init(hex: UInt32) {
        self.init(uiColor: UIColor(hex: hex))
    }

    // App surfaces — "纸面 + 紫罗兰"
    static let lumiInk = Color(hex: 0x1F1B33)
    static let lumiInkSoft = Color(hex: 0x4A4463)
    static let lumiPaper = Color(hex: 0xF7F4FC)
    static let lumiPaperDeep = Color(hex: 0xEFEAF8)
    static let lumiCard = Color(hex: 0xFFFFFF)
    static let lumiViolet = Color(hex: 0x6C4CF1)
    static let lumiVioletSoft = Color(hex: 0xE9E3FF)
    static let lumiAmber = Color(hex: 0xD9891F)
    static let lumiRose = Color(hex: 0xE45C8C)
    static let lumiTeal = Color(hex: 0x2FB8C6)
    static let lumiMuted = Color(hex: 0x817B98)
    static let lumiLine = Color(hex: 0xE5DFF1)
    static let lumiDanger = Color(hex: 0xDC4C5B)
}

extension Font {
    static func lumi(_ size: CGFloat, _ weight: Font.Weight = .regular) -> Font {
        .system(size: size, weight: weight, design: .rounded)
    }
}

// MARK: - Procedural gradient images

enum GradientImage {
    static func vertical(top: UIColor, bottom: UIColor, size: CGSize = CGSize(width: 8, height: 512)) -> UIImage {
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        format.opaque = true
        return UIGraphicsImageRenderer(size: size, format: format).image { ctx in
            let colors = [top.cgColor, bottom.cgColor] as CFArray
            let space = CGColorSpaceCreateDeviceRGB()
            if let grad = CGGradient(colorsSpace: space, colors: colors, locations: [0, 1]) {
                ctx.cgContext.drawLinearGradient(
                    grad,
                    start: CGPoint(x: 0, y: 0),
                    end: CGPoint(x: 0, y: size.height),
                    options: []
                )
            }
        }
    }

    static func diagonal(_ colors: [UIColor], size: CGSize = CGSize(width: 64, height: 64)) -> UIImage {
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        format.opaque = true
        return UIGraphicsImageRenderer(size: size, format: format).image { ctx in
            let space = CGColorSpaceCreateDeviceRGB()
            if let grad = CGGradient(colorsSpace: space, colors: colors.map { $0.cgColor } as CFArray, locations: nil) {
                ctx.cgContext.drawLinearGradient(
                    grad,
                    start: CGPoint(x: 0, y: 0),
                    end: CGPoint(x: size.width, y: size.height),
                    options: []
                )
            }
        }
    }
}

// MARK: - Stage palettes

struct StagePalette {
    let bgTop: UIColor
    let bgBottom: UIColor
    let floor: UIColor
    let pedestal: UIColor
    let accent: UIColor
    let grid: UIColor
    let isBright: Bool
    let skyTop: Color
    let skyBottom: Color
}

extension StageStyle {
    var palette: StagePalette {
        switch self {
        case .neon:
            return StagePalette(
                bgTop: UIColor(hex: 0x1D1847), bgBottom: UIColor(hex: 0x7461E8),
                floor: UIColor(hex: 0x2B2460, alpha: 0.92), pedestal: UIColor(hex: 0xF0EBFF),
                accent: UIColor(hex: 0x8FF4FF), grid: UIColor(white: 1, alpha: 0.16), isBright: false,
                skyTop: Color(hex: 0x1D1847), skyBottom: Color(hex: 0x8A76F2)
            )
        case .starry:
            return StagePalette(
                bgTop: UIColor(hex: 0x060A20), bgBottom: UIColor(hex: 0x2A3272),
                floor: UIColor(hex: 0x101636, alpha: 0.95), pedestal: UIColor(hex: 0xE8EAFF),
                accent: UIColor(hex: 0xFFE39A), grid: UIColor(white: 1, alpha: 0.10), isBright: false,
                skyTop: Color(hex: 0x060A20), skyBottom: Color(hex: 0x333C85)
            )
        case .ocean:
            return StagePalette(
                bgTop: UIColor(hex: 0x031827), bgBottom: UIColor(hex: 0x14708F),
                floor: UIColor(hex: 0x0A2B3D, alpha: 0.95), pedestal: UIColor(hex: 0xC9FFF4),
                accent: UIColor(hex: 0x7CFFE6), grid: UIColor(white: 1, alpha: 0.12), isBright: false,
                skyTop: Color(hex: 0x031827), skyBottom: Color(hex: 0x1B84A6)
            )
        case .sakura:
            return StagePalette(
                bgTop: UIColor(hex: 0xFFDDE9), bgBottom: UIColor(hex: 0xFFF8F2),
                floor: UIColor(hex: 0xE8BCD0, alpha: 0.96), pedestal: UIColor(hex: 0xFFFFFF),
                accent: UIColor(hex: 0xFF7FAE), grid: UIColor(hex: 0xB97A96, alpha: 0.20), isBright: true,
                skyTop: Color(hex: 0xFFDDE9), skyBottom: Color(hex: 0xFFF8F2)
            )
        case .mono:
            return StagePalette(
                bgTop: UIColor(hex: 0xE6E3F0), bgBottom: UIColor(hex: 0xFCFBFF),
                floor: UIColor(hex: 0xD7D3E5, alpha: 0.96), pedestal: UIColor(hex: 0xFFFFFF),
                accent: UIColor(hex: 0x7C6CF2), grid: UIColor(hex: 0x8C84A8, alpha: 0.22), isBright: true,
                skyTop: Color(hex: 0xE6E3F0), skyBottom: Color(hex: 0xFCFBFF)
            )
        }
    }
}

struct LightPalette {
    let key: UIColor
    let fill: UIColor
    let rim: UIColor
    let ambient: UIColor
    let bloomSuggest: Double
}

extension LightStyle {
    var palette: LightPalette {
        switch self {
        case .lumi:
            return LightPalette(key: UIColor(hex: 0xFFF1E2), fill: UIColor(hex: 0xC9B6FF), rim: UIColor(hex: 0x86EBFF), ambient: UIColor(hex: 0xC3B4FF), bloomSuggest: 0.42)
        case .moon:
            return LightPalette(key: UIColor(hex: 0xFFFFFF), fill: UIColor(hex: 0xBBD3FF), rim: UIColor(hex: 0xD7E6FF), ambient: UIColor(hex: 0xC7D6F5), bloomSuggest: 0.32)
        case .neon:
            return LightPalette(key: UIColor(hex: 0xFF5FB7), fill: UIColor(hex: 0x5B7CFF), rim: UIColor(hex: 0x45F3FF), ambient: UIColor(hex: 0x8A7DFF), bloomSuggest: 0.62)
        case .sunset:
            return LightPalette(key: UIColor(hex: 0xFFB36B), fill: UIColor(hex: 0xFF7B9E), rim: UIColor(hex: 0xFFD98A), ambient: UIColor(hex: 0xFFB7A1), bloomSuggest: 0.5)
        case .studio:
            return LightPalette(key: UIColor(hex: 0xFFFFFF), fill: UIColor(hex: 0xF2F0FF), rim: UIColor(hex: 0xFFFFFF), ambient: UIColor(hex: 0xE6E2F2), bloomSuggest: 0.18)
        }
    }
}
