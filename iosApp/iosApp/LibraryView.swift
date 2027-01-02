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
            List {
                Section {
                    if folderName.isEmpty {
                        VStack(spacing: 8) {
                            Image(systemName: "folder.badge.plus")
                                .font(.system(size: 34, weight: .light))
                                .foregroundColor(.secondary)
                            Text("还没有选择模型文件夹")
                                .font(.subheadline.weight(.medium))
                            Text("点下面的按钮，在「文件」里选一个放 PMX / PMD 与贴图的文件夹。授权只对这一个目录有效。")
                                .font(.caption)
                                .foregroundColor(.secondary)
                                .multilineTextAlignment(.center)
                        }
                        .frame(maxWidth: .infinity)
                        .padding(.vertical, 12)
                    } else {
                        HStack(spacing: 12) {
                            Image(systemName: "folder.fill")
                                .font(.title2)
                                .foregroundColor(.accentColor)
                            VStack(alignment: .leading, spacing: 2) {
                                Text(folderName)
                                    .font(.headline)
                                Text("\(itemCount) 个项目")
                                    .font(.caption)
                                    .foregroundColor(.secondary)
                            }
                        }
                        .padding(.vertical, 4)

                        if !entries.isEmpty {
                            VStack(alignment: .leading, spacing: 4) {
                                ForEach(entries, id: \.self) { name in
                                    Text(name)
                                        .font(.system(.caption, design: .monospaced))
                                        .foregroundColor(.secondary)
                                        .lineLimit(1)
                                }
                            }
                            .padding(.vertical, 2)
                        }
                    }
                }

                Section {
                    Button(action: { showPicker = true }) {
                        HStack {
                            Label(folderName.isEmpty ? "选择模型文件夹" : "更换模型文件夹", systemImage: "folder.badge.gearshape")
                            Spacer()
                        }
                    }
                    if !folderName.isEmpty {
                        Button(role: .destructive, action: clearFolder) {
                            Label("清除授权", systemImage: "xmark.circle")
                        }
                    }
                } footer: {
                    Text("iOS 应用不能扫描整机存储，只能读你在「文件」里亲手选中的文件夹；授权保存在本机，换设备或重装需要重新选择。")
                }

                if let err = errorText {
                    Section {
                        Text(err)
                            .font(.caption)
                            .foregroundColor(.red)
                    }
                }
            }
            .listStyle(.insetGrouped)
            .navigationTitle("资源")
            .sheet(isPresented: $showPicker) {
                FolderPicker { result in
                    handlePick(result)
                }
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
