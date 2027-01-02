import SwiftUI
import UIKit
import PhotosUI
import UniformTypeIdentifiers

/// 内置图标：默认照搬 Android 的 Lumi 启动图标，另外四套从 Android 四季封面裁出。
/// 全部在 Info.plist 的 CFBundleAlternateIcons 里注册，可即时切换桌面图标。
enum AppIconOption: String, CaseIterable, Identifiable {
    case `default` = "Default"
    case spring = "IconSpring"
    case summer = "IconSummer"
    case autumn = "IconAutumn"
    case winter = "IconWinter"

    var id: String { rawValue }
    var title: String {
        switch self {
        case .default: return "Lumi 原版"
        case .spring: return "春 · 樱"
        case .summer: return "夏 · 绿"
        case .autumn: return "秋 · 枫"
        case .winter: return "冬 · 雪"
        }
    }
    var assetName: String { self == .default ? "AppIcon" : rawValue }
    var alternateName: String? { self == .default ? nil : rawValue }
}

/// 图标管理与自定义图片处理。
///
/// iOS 的安全模型限制：已安装的 App 只能用 `setAlternateIconName` 切换 Info.plist
/// 预先注册的图标，无法在运行时把任意新图片变成桌面图标。因此提供两层能力：
/// 1. 五套内置 Android 美术图标 → 点击即时切换（系统确认弹窗）；
/// 2. 任意图片 → 裁成 1024×1024 存到 App 并导出 PNG，配合签名软件重签替换主图标
///    （仓库里的 `tools/replace_icon.py` 可一键完成替换）。
final class IconManager: ObservableObject {
    @Published var current: AppIconOption = .default
    @Published var customImage: UIImage?
    @Published var notice: String?
    @Published var showPhotoPicker = false
    @Published var shareItem: ShareItem?

    private let customFile = "LumiCustomIcon.png"

    init() {
        if let name = UIApplication.shared.alternateIconName,
           let option = AppIconOption(rawValue: name) {
            current = option
        }
        loadCustom()
    }

    var customFileURL: URL? {
        FileManager.default.urls(for: .documentDirectory, in: .userDomainMask).first?
            .appendingPathComponent(customFile)
    }

    func select(_ option: AppIconOption) {
        UIApplication.shared.setAlternateIconName(option.alternateName) { [weak self] error in
            DispatchQueue.main.async {
                guard let self else { return }
                if let error {
                    self.notice = "切换图标失败：\(error.localizedDescription)"
                } else {
                    self.current = option
                    self.notice = nil
                }
            }
        }
    }

    func loadCustom() {
        guard let url = customFileURL,
              let data = try? Data(contentsOf: url),
              let img = UIImage(data: data) else { return }
        customImage = img
    }

    /// 把选中的照片中心裁成正方形、补底色、缩放到 1024×1024（iOS AppIcon 规范）。
    func importImage(_ image: UIImage) {
        guard let processed = Self.makeIconImage(from: image, size: 1024),
              let data = processed.pngData(),
              let url = customFileURL else {
            notice = "图片处理失败，请换一张试试。"
            return
        }
        do {
            try data.write(to: url, options: .atomic)
            customImage = processed
            notice = nil
        } catch {
            notice = "保存自定义图标失败：\(error.localizedDescription)"
        }
    }

    func clearCustom() {
        guard let url = customFileURL else { return }
        try? FileManager.default.removeItem(at: url)
        customImage = nil
        notice = nil
    }

    func exportCustom() {
        guard let url = customFileURL, FileManager.default.fileExists(atPath: url.path) else { return }
        shareItem = ShareItem(url: url)
    }

    static func makeIconImage(from image: UIImage, size: Int = 1024) -> UIImage? {
        let w = image.size.width, h = image.size.height
        guard w > 0, h > 0 else { return nil }
        let side = min(w, h)
        let crop = CGRect(x: (w - side) / 2, y: (h - side) / 2, width: side, height: side)
        guard let cg = image.cgImage?.cropping(to: crop) else { return nil }
        let squared = UIImage(cgImage: cg, scale: image.scale, orientation: image.imageOrientation)
        let format = UIGraphicsImageRendererFormat()
        format.opaque = true
        format.scale = 1
        let renderer = UIGraphicsImageRenderer(size: CGSize(width: size, height: size), format: format)
        return renderer.image { ctx in
            UIColor(red: 0xE0 / 255, green: 0xF9 / 255, blue: 0xFF / 255, alpha: 1).setFill()
            ctx.fill(CGRect(x: 0, y: 0, width: size, height: size))
            squared.draw(in: CGRect(x: 0, y: 0, width: size, height: size))
        }
    }
}

/// 系统相册选择器（iOS 15+ PHPicker，不需要相册权限）。
struct IconPhotoPicker: UIViewControllerRepresentable {
    let onPick: (UIImage) -> Void

    func makeCoordinator() -> Coordinator { Coordinator(onPick) }

    func makeUIViewController(context: Context) -> PHPickerViewController {
        var config = PHPickerConfiguration()
        config.filter = .images
        config.selectionLimit = 1
        let vc = PHPickerViewController(configuration: config)
        vc.delegate = context.coordinator
        return vc
    }

    func updateUIViewController(_ uiViewController: PHPickerViewController, context: Context) {}

    final class Coordinator: NSObject, PHPickerViewControllerDelegate {
        private let onPick: (UIImage) -> Void
        init(_ onPick: @escaping (UIImage) -> Void) { self.onPick = onPick }

        func picker(_ picker: PHPickerViewController, didFinishPicking results: [PHPickerResult]) {
            picker.dismiss(animated: true)
            guard let provider = results.first?.itemProvider,
                  provider.canLoadObject(ofClass: UIImage.self) else { return }
            provider.loadObject(ofClass: UIImage.self) { obj, _ in
                if let img = obj as? UIImage {
                    DispatchQueue.main.async { self.onPick(img) }
                }
            }
        }
    }
}

/// 系统分享面板，用于导出自定义图标 PNG。
struct IconShareSheet: UIViewControllerRepresentable {
    let url: URL
    let onDone: () -> Void

    func makeCoordinator() -> Coordinator { Coordinator(onDone) }

    func makeUIViewController(context: Context) -> UIActivityViewController {
        let vc = UIActivityViewController(activityItems: [url], applicationActivities: nil)
        vc.completionWithItemsHandler = { _, _, _, _ in
            DispatchQueue.main.async { self.onDone() }
        }
        return vc
    }

    func updateUIViewController(_ uiViewController: UIActivityViewController, context: Context) {}

    final class Coordinator {
        let onDone: () -> Void
        init(_ onDone: @escaping () -> Void) { self.onDone = onDone }
    }
}

struct ShareItem: Identifiable {
    let url: URL
    var id: String { url.absoluteString }
}
