import SwiftUI
import UIKit
import UniformTypeIdentifiers

/// 模型文件夹的访问授权：把用户选的文件夹存成 security-scoped bookmark，
/// 下次启动再解析回来（iOS 没有整机扫描，模型 / 贴图只能由用户自己选目录）。
enum FolderStore {
    static let bookmarkKey = "modelFolderBookmark"
    static let nameKey = "modelFolderName"
    static let countKey = "modelFolderCount"

    /// 保存用户选中的文件夹，返回 (名称, 顶层条目数)。
    static func save(_ url: URL) throws -> (name: String, count: Int) {
        let scoped = url.startAccessingSecurityScopedResource()
        defer { if scoped { url.stopAccessingSecurityScopedResource() } }

        let data = try url.bookmarkData(options: [], includingResourceValuesForKeys: nil, relativeTo: nil)
        let name = url.lastPathComponent
        let count = (try? FileManager.default.contentsOfDirectory(atPath: url.path).count) ?? 0

        let defaults = UserDefaults.standard
        defaults.set(data, forKey: bookmarkKey)
        defaults.set(name, forKey: nameKey)
        defaults.set(count, forKey: countKey)
        return (name, count)
    }

    /// 解析之前保存的 bookmark 并尝试访问（过期的授权会被系统要求重新选择）。
    static func resolve() -> URL? {
        guard let data = UserDefaults.standard.data(forKey: bookmarkKey) else { return nil }
        var stale = false
        guard let url = try? URL(resolvingBookmarkData: data, options: [], relativeTo: nil, bookmarkDataIsStale: &stale) else {
            return nil
        }
        return url
    }

    static func countItems() -> Int {
        UserDefaults.standard.integer(forKey: countKey)
    }

    static func clear() {
        let defaults = UserDefaults.standard
        defaults.removeObject(forKey: bookmarkKey)
        defaults.removeObject(forKey: nameKey)
        defaults.removeObject(forKey: countKey)
    }

    /// 列出文件夹里前几个文件名（给界面做个预览）。
    static func sampleEntries(limit: Int = 6) -> [String] {
        guard let url = resolve() else { return [] }
        let scoped = url.startAccessingSecurityScopedResource()
        defer { if scoped { url.stopAccessingSecurityScopedResource() } }
        let names = (try? FileManager.default.contentsOfDirectory(atPath: url.path)) ?? []
        return Array(names.sorted().prefix(limit))
    }
}

struct LibraryView: View {
    @ObservedObject var engine: EngineModel

    @State private var folderName: String = UserDefaults.standard.string(forKey: FolderStore.nameKey) ?? ""
    @State private var itemCount: Int = FolderStore.countItems()
    @State private var entries: [String] = FolderStore.sampleEntries()
    @State private var showPicker = false
    @State private var errorText: String?

    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 0) {
                    LumiSectionHeader(title: "本机模型文件夹")
                    VStack(spacing: 0) {
                        if folderName.isEmpty {
                            VStack(spacing: 8) {
                                Image(systemName: "folder.badge.plus")
                                    .font(.system(size: 30, weight: .light))
                                    .foregroundColor(LumiInk.violet)
                                Text("还没有选择模型文件夹")
                                    .font(.system(size: 14, weight: .medium))
                                    .foregroundColor(LumiInk.text)
                                Text("点下面的按钮，在「文件」里选一个放 PMX / PMD 与贴图的文件夹。授权只对这一个目录有效。")
                                    .font(.system(size: 12))
                                    .foregroundColor(LumiInk.muted)
                                    .multilineTextAlignment(.center)
                                    .fixedSize(horizontal: false, vertical: true)
                            }
                            .frame(maxWidth: .infinity)
                            .padding(.vertical, 26)
                            .overlay(alignment: .bottom) { Hairline() }
                        } else {
                            LumiRow(title: "文件夹", systemImage: "folder.fill", value: folderName)
                            LumiRow(title: "顶层项目", systemImage: "doc.on.doc", value: "\(itemCount) 项")
                            if !entries.isEmpty {
                                VStack(alignment: .leading, spacing: 5) {
                                    ForEach(entries, id: \.self) { name in
                                        Text(name)
                                            .font(.system(size: 11, design: .monospaced))
                                            .foregroundColor(LumiInk.muted)
                                            .lineLimit(1)
                                    }
                                }
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .padding(.horizontal, 18)
                                .padding(.vertical, 10)
                                .overlay(alignment: .bottom) { Hairline() }
                            }
                        }

                        LumiRow(title: folderName.isEmpty ? "选择模型文件夹" : "更换模型文件夹",
                                systemImage: "folder.badge.gearshape", chevron: true) { showPicker = true }
                        if !folderName.isEmpty {
                            LumiRow(title: "清除授权", systemImage: "xmark.circle", action: clearFolder)
                        }
                    }
                    .padding(.horizontal, 18)

                    Text("iOS 应用不能扫描整机存储，只能读你在「文件」里亲手选中的文件夹；授权保存在本机，换设备或重装需要重新选择。")
                        .font(.system(size: 11))
                        .foregroundColor(LumiInk.faint)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .padding(.horizontal, 18)
                        .padding(.top, 10)

                    if let err = errorText {
                        Text(err)
                            .font(.system(size: 12))
                            .foregroundColor(LumiInk.danger)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(.horizontal, 18)
                            .padding(.top, 8)
                    }
                }
                .background(LumiInk.paper)
            }
            .navigationTitle("资源")
            .navigationBarTitleDisplayMode(.inline)
            .sheet(isPresented: $showPicker) {
                FolderPicker { result in handlePick(result) }
            }
        }
    }

    private func clearFolder() {
        FolderStore.clear()
        folderName = ""
        itemCount = 0
        entries = []
        errorText = nil
    }

    private func handlePick(_ result: Result<URL, Error>) {
        switch result {
        case .success(let url):
            do {
                let saved = try FolderStore.save(url)
                folderName = saved.name
                itemCount = saved.count
                entries = FolderStore.sampleEntries()
                errorText = nil
            } catch {
                errorText = "保存文件夹授权失败：\(error.localizedDescription)"
            }
        case .failure(let error):
            errorText = "选择已取消或失败：\(error.localizedDescription)"
        }
    }
}

/// 用系统的 UIDocumentPickerViewController 选文件夹（iOS 15 的 SwiftUI 没有 folder 专用的 fileImporter 回调类型）。
struct FolderPicker: UIViewControllerRepresentable {
    let onDone: (Result<URL, Error>) -> Void

    func makeCoordinator() -> Coordinator { Coordinator(onDone) }

    func makeUIViewController(context: Context) -> UIDocumentPickerViewController {
        let vc = UIDocumentPickerViewController(forOpeningContentTypes: [.folder], asCopy: false)
        vc.delegate = context.coordinator
        vc.allowsMultipleSelection = false
        return vc
    }

    func updateUIViewController(_ uiViewController: UIDocumentPickerViewController, context: Context) {}

    final class Coordinator: NSObject, UIDocumentPickerDelegate {
        private let onDone: (Result<URL, Error>) -> Void
        init(_ onDone: @escaping (Result<URL, Error>) -> Void) { self.onDone = onDone }

        func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
            guard let url = urls.first else { return }
            onDone(.success(url))
        }

        func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
            onDone(.failure(NSError(domain: "LumiMMD", code: -1, userInfo: [NSLocalizedDescriptionKey: "已取消"])))
        }
    }
}
