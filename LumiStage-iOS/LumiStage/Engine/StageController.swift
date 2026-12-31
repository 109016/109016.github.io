import SwiftUI
import SceneKit
import AVFoundation
import UIKit
import simd

struct SharePayload: Identifiable {
    let id = UUID()
    let items: [Any]
}

/// The single source of truth for the workbench: owns the SceneKit scene, the project and playback.
final class StageController: NSObject, ObservableObject {

    // MARK: Scene

    let scene = SCNScene()
    let rig = CharacterRig()
    let stageSet = StageSet()
    weak var sceneView: SCNView?

    // MARK: Published UI state

    @Published var project: Project = Project() {
        didSet { if !isBootstrapping { projectDidChange(from: oldValue) } }
    }
    @Published var isPlaying = false
    @Published var currentFrame = 0
    @Published var speed: Double = 1.0
    @Published var activeTool: Tool? = nil
    @Published var selectedBone: String = BoneName.upperBody
    @Published var showMenu = false
    @Published var showHelp = false
    @Published var timelineExpanded = true
    @Published var toast: String? = nil
    @Published var sharePayload: SharePayload? = nil
    @Published var audioName: String? = nil

    @Published var showingVMDImporter = false
    @Published var showingAudioImporter = false
    @Published var showingProjectImporter = false

    // MARK: Private state

    private var displayLink: CADisplayLink?
    private var lastTickTime: CFTimeInterval = 0
    private var currentTime: Double = 0
    private var isBootstrapping = true
    private var didStart = false

    private var boneTracks: [String: [BoneKey]] = [:]
    private var morphTracks: [String: [MorphKey]] = [:]
    private var sortedCameraKeys: [CameraKey] = []
    private var uniqueBoneFrames: [Int] = []
    private var uniqueMorphFrames: [Int] = []
    private var tracksDirty = true

    private var audioPlayer: AVAudioPlayer?
    private var toastWork: DispatchWorkItem?
    private var saveWork: DispatchWorkItem?

    private var docsURL: URL { FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0] }
    private var baseDir: URL { docsURL.appendingPathComponent("LumiStage", isDirectory: true) }
    private var audioDir: URL { baseDir.appendingPathComponent("Audio", isDirectory: true) }
    private var projectURL: URL { baseDir.appendingPathComponent("project.json") }

    // MARK: Init

    override init() {
        super.init()
        try? FileManager.default.createDirectory(at: baseDir, withIntermediateDirectories: true)

        scene.background.contents = UIColor(hex: 0x1D1847)
        scene.rootNode.addChildNode(stageSet.root)
        scene.rootNode.addChildNode(rig.root)
        scene.rootNode.addChildNode(stageSet.cameraNode)

        if let data = try? Data(contentsOf: projectURL), let saved = Project.decode(from: data) {
            project = saved
        } else {
            project = Project.fresh()
        }
        if let name = project.audioFileName {
            loadAudioFromDisk(named: name)
        }
        rebuildTracks()
        applyFrame()
        isBootstrapping = false
        startDisplayLink()
    }

    deinit {
        displayLink?.invalidate()
    }

    // MARK: Lifecycle

    func beginIfNeeded() {
        guard !didStart else { return }
        didStart = true
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { [weak self] in
            guard let self else { return }
            if !self.isPlaying && self.currentTime < 0.01 {
                self.play()
            }
        }
    }

    func pauseForBackground() {
        saveNow()
    }

    private func startDisplayLink() {
        let link = CADisplayLink(target: self, selector: #selector(tick(_:)))
        link.preferredFrameRateRange = CAFrameRateRange(minimum: 30, maximum: 60, preferred: 60)
        link.add(to: .main, forMode: .common)
        displayLink = link
        lastTickTime = 0
    }

    @objc private func tick(_ link: CADisplayLink) {
        let now = link.timestamp
        let dt = lastTickTime == 0 ? 1.0 / 60.0 : min(max(now - lastTickTime, 0), 1.0 / 15.0)
        lastTickTime = now
        if isPlaying {
            advance(by: dt)
        }
        applyFrame()
    }

    // MARK: Playback

    var durationSeconds: Double {
        max(0.001, Double(project.duration) / Double(max(1, project.fps)))
    }

    func togglePlay() {
        if isPlaying { pause() } else { play() }
    }

    func play() {
        let dur = durationSeconds
        if currentTime >= dur - 0.01 {
            currentTime = 0
            currentFrame = 0
        }
        if let player = audioPlayer, audioName != nil {
            player.enableRate = true
            player.rate = Float(speed)
            let safeTime = min(currentTime, max(0, player.duration - 0.02))
            player.currentTime = safeTime
            player.play()
        }
        isPlaying = true
        applyFrame()
    }

    func pause() {
        isPlaying = false
        audioPlayer?.pause()
    }

    func seek(to frame: Int) {
        let f = min(max(0, frame), project.duration)
        currentFrame = f
        currentTime = Double(f) / Double(max(1, project.fps))
        syncAudioToCurrentTime()
        applyFrame()
    }

    func seek(toTime time: Double) {
        let dur = durationSeconds
        currentTime = min(max(0, time), dur)
        currentFrame = min(project.duration, max(0, Int((currentTime * Double(project.fps)).rounded())))
        syncAudioToCurrentTime()
        applyFrame()
    }

    func setSpeed(_ value: Double) {
        speed = min(2.0, max(0.25, value))
        audioPlayer?.rate = Float(speed)
    }

    func cycleSpeed() {
        let values: [Double] = [0.5, 1.0, 1.5, 2.0]
        if let idx = values.firstIndex(where: { abs($0 - speed) < 0.01 }) {
            setSpeed(values[(idx + 1) % values.count])
        } else {
            setSpeed(1.0)
        }
    }

    private func advance(by dt: Double) {
        let dur = durationSeconds
        if let player = audioPlayer, audioName != nil, player.isPlaying {
            currentTime = player.currentTime
        } else {
            currentTime += dt * speed
        }

        if currentTime >= dur {
            if project.loop {
                currentTime = dur > 0 ? currentTime.truncatingRemainder(dividingBy: dur) : 0
                if let player = audioPlayer, audioName != nil {
                    player.currentTime = min(currentTime, max(0, player.duration - 0.02))
                    player.play()
                }
            } else {
                currentTime = dur
                pause()
            }
        }

        let f = Int((currentTime * Double(project.fps)).rounded())
        let clamped = min(project.duration, max(0, f))
        if clamped != currentFrame {
            currentFrame = clamped
        }
    }

    private func syncAudioToCurrentTime() {
        guard let player = audioPlayer else { return }
        player.currentTime = min(currentTime, max(0, player.duration - 0.02))
    }

    // MARK: Track caches

    private func rebuildTracks() {
        tracksDirty = false
        var bTracks: [String: [BoneKey]] = [:]
        for key in project.boneKeys {
            bTracks[key.bone, default: []].append(key)
        }
        for bone in bTracks.keys {
            bTracks[bone]?.sort { $0.frame < $1.frame }
        }
        boneTracks = bTracks

        var mTracks: [String: [MorphKey]] = [:]
        for key in project.morphKeys {
            mTracks[key.morph, default: []].append(key)
        }
        for morph in mTracks.keys {
            mTracks[morph]?.sort { $0.frame < $1.frame }
        }
        morphTracks = mTracks

        sortedCameraKeys = project.cameraKeys.sorted { $0.frame < $1.frame }
        uniqueBoneFrames = Array(Set(project.boneKeys.map { $0.frame })).sorted()
        uniqueMorphFrames = Array(Set(project.morphKeys.map { $0.frame })).sorted()
    }

    var boneFrameMarkers: [Int] { uniqueBoneFrames }
    var morphFrameMarkers: [Int] { uniqueMorphFrames }
    var cameraFrameMarkers: [Int] { sortedCameraKeys.map { $0.frame } }

    func hasBoneKey(_ bone: String, frame: Int) -> Bool {
        boneTracks[bone]?.contains(where: { $0.frame == frame }) ?? false
    }

    func boneKeyFrames(for bone: String) -> [Int] {
        boneTracks[bone]?.map { $0.frame } ?? []
    }

    // MARK: Frame evaluation

    private func applyFrame() {
        let t = currentTime
        let frame = t * Double(project.fps)
        if tracksDirty { rebuildTracks() }

        // --- Character root
        rig.root.isHidden = !project.characterVisible
        rig.root.simdScale = SIMD3<Float>(repeating: Float(project.characterScale))

        // --- Bones
        for (bone, node) in rig.joints {
            let restEuler = rig.restEulers[bone] ?? .zero
            let restPos = rig.restOffsets[bone] ?? .zero
            let sampled = MotionEvaluator.sampleBone(keys: boneTracks[bone], restEuler: restEuler, frame: frame)
            var q = sampled.quat
            var pos = restPos + SIMD3<Float>(Float(sampled.position.x), Float(sampled.position.y), Float(sampled.position.z))

            // Secondary motion: hair and whale tail follow the music with a gentle additive sway.
            if bone == BoneName.hairLeft || bone == BoneName.hairRight {
                let sign: Double = bone == BoneName.hairLeft ? 1.0 : -1.0
                let extra = Quat(eulerDegrees: Vec3(
                    x: sin(t * 1.55 + sign * 0.5) * 5.0,
                    y: 0,
                    z: sin(t * 1.10 + sign * 0.9) * 5.0 + sign * 2.0
                ))
                q = q.multiplied(by: extra)
            } else if bone == BoneName.tail1 || bone == BoneName.tail2 || bone == BoneName.tail3 {
                let idx: Double = bone == BoneName.tail1 ? 0.0 : (bone == BoneName.tail2 ? 1.0 : 2.0)
                let extra = Quat(eulerDegrees: Vec3(
                    x: sin(t * 1.65 - idx * 0.55) * 6.0,
                    y: sin(t * 1.05 - idx * 0.45) * 5.0,
                    z: 0
                ))
                q = q.multiplied(by: extra)
            }

            node.simdOrientation = simd_quatf(q)
            node.simdPosition = pos
        }

        // --- Morphs
        var morphValues: [String: Double] = [:]
        for name in MorphName.all {
            morphValues[name] = MotionEvaluator.sampleMorph(keys: morphTracks[name], frame: frame)
        }
        rig.applyMorphs(morphValues)

        // --- Overlays
        rig.setOutlineVisible(project.outline)
        rig.setBoneMarkers(visible: project.showBones, selected: selectedBone)

        // --- Camera
        if let view = sceneView {
            let free = project.cameraMode == .free && !project.cameraTrack
            if view.allowsCameraControl != free {
                view.allowsCameraControl = free
            }
        }
        if project.cameraTrack, !sortedCameraKeys.isEmpty,
           let pose = MotionEvaluator.sampleCamera(keys: sortedCameraKeys, frame: frame) {
            stageSet.applyCameraPose(pose)
        } else {
            switch project.cameraMode {
            case .free:
                break
            case .orbit:
                var pose = project.cameraPose
                pose.yaw += t * project.orbitSpeed
                stageSet.applyCameraPose(pose)
            case .dolly:
                var pose = project.cameraPose
                pose.yaw += sin(t * 0.30) * 6.0
                pose.distance *= 1.0 + 0.14 * sin(t * 0.55)
                pose.pitch += sin(t * 0.37) * 2.0
                stageSet.applyCameraPose(pose)
            }
        }

        // --- Stage, lights, particles
        stageSet.applyStage(project.stageStyle)
        stageSet.applyLightStyle(project.lightStyle)
        stageSet.applyLook(project)
        stageSet.updateParticles(at: t)
    }

    // MARK: Project change handling

    private func projectDidChange(from old: Project) {
        if old.duration != project.duration || old.fps != project.fps {
            let dur = durationSeconds
            if currentTime > dur { currentTime = dur }
            currentFrame = min(project.duration, max(0, Int((currentTime * Double(project.fps)).rounded())))
        }
        if old.boneKeys != project.boneKeys || old.morphKeys != project.morphKeys || old.cameraKeys != project.cameraKeys {
            tracksDirty = true
        }
        scheduleSave()
    }

    private func scheduleSave() {
        saveWork?.cancel()
        let work = DispatchWorkItem { [weak self] in self?.saveNow() }
        saveWork = work
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.8, execute: work)
    }

    func saveNow() {
        guard !isBootstrapping else { return }
        try? FileManager.default.createDirectory(at: baseDir, withIntermediateDirectories: true)
        if let data = project.jsonData() {
            try? data.write(to: projectURL, options: .atomic)
        }
    }

    // MARK: Toast

    func showToast(_ text: String) {
        withAnimation(.easeOut(duration: 0.18)) { toast = text }
        toastWork?.cancel()
        let work = DispatchWorkItem { [weak self] in
            withAnimation(.easeIn(duration: 0.2)) { self?.toast = nil }
        }
        toastWork = work
        DispatchQueue.main.asyncAfter(deadline: .now() + 2.4, execute: work)
    }

    // MARK: Tool panel

    func toggleTool(_ tool: Tool) {
        withAnimation(.spring(response: 0.34, dampingFraction: 0.86)) {
            activeTool = (activeTool == tool) ? nil : tool
        }
    }

    func closeTool() {
        withAnimation(.spring(response: 0.34, dampingFraction: 0.86)) {
            activeTool = nil
        }
    }

    // MARK: Bone editing

    func sampledBone(bone: String, frame: Double? = nil) -> (euler: Vec3, position: Vec3) {
        let f = frame ?? Double(currentFrame)
        let sampled = MotionEvaluator.sampleBone(keys: boneTracks[bone], restEuler: rig.restEulers[bone] ?? .zero, frame: f)
        return (sampled.euler, sampled.position)
    }

    func setBone(bone: String, euler: Vec3, position: Vec3? = nil) {
        if isPlaying { pause() }
        let f = currentFrame
        var keys = project.boneKeys
        if let idx = keys.firstIndex(where: { $0.bone == bone && $0.frame == f }) {
            keys[idx].euler = euler
            if let position { keys[idx].position = position }
        } else {
            keys.append(BoneKey(bone: bone, frame: f, euler: euler, position: position ?? .zero))
        }
        project.boneKeys = keys
        tracksDirty = true
        applyFrame()
    }

    func setSelectedBoneEuler(_ value: Vec3) {
        setBone(bone: selectedBone, euler: value)
    }

    func setSelectedBonePosition(_ value: Vec3) {
        let current = sampledBone(bone: selectedBone).euler
        setBone(bone: selectedBone, euler: current, position: value)
    }

    func resetBone(_ bone: String) {
        setBone(bone: bone, euler: rig.restEulers[bone] ?? .zero, position: .zero)
        showToast("\(BoneName.label(bone)) 已回到初始姿态")
    }

    func clearBoneKeys(_ bone: String) {
        project.boneKeys.removeAll { $0.bone == bone }
        tracksDirty = true
        applyFrame()
        showToast("已清除「\(BoneName.label(bone))」的全部关键帧")
    }

    func selectBone(_ bone: String) {
        selectedBone = bone
        if !project.showBones { project.showBones = true }
        applyFrame()
    }

    // MARK: Morph editing

    func sampledMorph(_ name: String) -> Double {
        MotionEvaluator.sampleMorph(keys: morphTracks[name], frame: Double(currentFrame))
    }

    func setMorph(_ name: String, value: Double) {
        if isPlaying { pause() }
        let v = min(1, max(0, value))
        let f = currentFrame
        var keys = project.morphKeys
        if let idx = keys.firstIndex(where: { $0.morph == name && $0.frame == f }) {
            keys[idx].value = v
        } else {
            keys.append(MorphKey(morph: name, frame: f, value: v))
        }
        project.morphKeys = keys
        tracksDirty = true
        applyFrame()
    }

    func setMorphsPreset(_ preset: String) {
        if isPlaying { pause() }
        let values: [String: Double]
        switch preset {
        case "smile": values = [MorphName.smile: 0.85, MorphName.shy: 0.3, MorphName.blink: 0, MorphName.open: 0, MorphName.angry: 0, MorphName.surprise: 0]
        case "blink": values = [MorphName.blink: 1, MorphName.smile: 0.2, MorphName.open: 0, MorphName.angry: 0, MorphName.surprise: 0, MorphName.shy: 0.1]
        case "surprise": values = [MorphName.surprise: 0.85, MorphName.blink: 0, MorphName.smile: 0, MorphName.open: 0.4, MorphName.angry: 0, MorphName.shy: 0]
        case "angry": values = [MorphName.angry: 0.85, MorphName.open: 0.25, MorphName.smile: 0, MorphName.blink: 0, MorphName.surprise: 0, MorphName.shy: 0]
        case "shy": values = [MorphName.shy: 0.9, MorphName.smile: 0.4, MorphName.blink: 0.15, MorphName.open: 0, MorphName.angry: 0, MorphName.surprise: 0]
        default: values = [MorphName.blink: 0, MorphName.smile: 0, MorphName.open: 0, MorphName.angry: 0, MorphName.surprise: 0, MorphName.shy: 0]
        }
        let f = currentFrame
        var keys = project.morphKeys.filter { $0.frame != f || !MorphName.all.contains($0.morph) }
        for name in MorphName.all {
            keys.append(MorphKey(morph: name, frame: f, value: values[name] ?? 0))
        }
        project.morphKeys = keys
        tracksDirty = true
        applyFrame()
    }

    func clearMorphKeys(_ name: String) {
        project.morphKeys.removeAll { $0.morph == name }
        tracksDirty = true
        applyFrame()
    }

    func clearAllMorphKeys() {
        project.morphKeys.removeAll()
        tracksDirty = true
        applyFrame()
        showToast("已清空表情关键帧")
    }

    // MARK: Motion

    func applyMotion(_ id: String) {
        pause()
        let motion = MotionLibrary.motion(id)
        project.boneKeys = motion.boneKeys
        project.morphKeys = motion.morphKeys
        project.duration = motion.frames
        project.cameraKeys = project.cameraKeys.filter { $0.frame <= motion.frames }
        tracksDirty = true
        currentTime = 0
        currentFrame = 0
        syncAudioToCurrentTime()
        applyFrame()
        showToast("已应用「\(MotionLibrary.title(for: id))」· \(motion.frames) 帧")
        play()
    }

    func clearAllKeys() {
        pause()
        project.boneKeys = []
        project.morphKeys = []
        project.cameraKeys = []
        tracksDirty = true
        currentTime = 0
        currentFrame = 0
        syncAudioToCurrentTime()
        applyFrame()
        showToast("已清空所有关键帧")
    }

    // MARK: Camera

    func setCameraMode(_ mode: CameraMode) {
        project.cameraMode = mode
        if mode == .free && !project.cameraTrack {
            stageSet.applyCameraPose(project.cameraPose)
        }
        applyFrame()
    }

    func setCameraTrack(_ enabled: Bool) {
        project.cameraTrack = enabled
        if enabled && project.cameraKeys.isEmpty {
            let pose = effectiveCameraPose()
            project.cameraKeys = [CameraKey(frame: 0, pose: pose)]
        }
        if !enabled && project.cameraMode == .free {
            stageSet.applyCameraPose(project.cameraPose)
        }
        applyFrame()
        showToast(enabled ? "镜头轨道已开启：选机位或「登记镜头」都会记在当前帧" : "镜头轨道已关闭")
    }

    func applyCameraPreset(_ pose: CameraPose) {
        project.cameraPose = pose
        if project.cameraTrack {
            upsertCameraKey(frame: currentFrame, pose: pose)
            showToast("已把「机位」记在第 \(currentFrame) 帧")
        } else if project.cameraMode == .free {
            stageSet.applyCameraPose(pose)
        }
        applyFrame()
    }

    func setFOV(_ value: Double) {
        project.cameraPose.fov = min(70, max(18, value))
        if !project.cameraTrack && project.cameraMode == .free {
            stageSet.camera.fieldOfView = CGFloat(project.cameraPose.fov)
        }
    }

    /// The pose actually shown on screen right now.
    func effectiveCameraPose() -> CameraPose {
        let frame = currentTime * Double(project.fps)
        if project.cameraTrack, !sortedCameraKeys.isEmpty,
           let pose = MotionEvaluator.sampleCamera(keys: sortedCameraKeys, frame: frame) {
            return pose
        }
        if project.cameraMode == .free {
            let p = stageSet.cameraNode.simdPosition
            let targetY = project.cameraPose.targetY
            let dy = p.y - Float(targetY)
            let dist = max(0.4, sqrt(p.x * p.x + p.z * p.z + dy * dy))
            let yaw = Double(atan2(p.x, p.z)) * 180.0 / .pi
            let pitch = Double(asin(max(-0.9, min(0.9, dy / dist)))) * 180.0 / .pi
            return CameraPose(yaw: yaw, pitch: pitch, distance: Double(dist), targetY: targetY, fov: Double(stageSet.camera.fieldOfView))
        }
        var pose = project.cameraPose
        if project.cameraMode == .orbit {
            pose.yaw += currentTime * project.orbitSpeed
        } else if project.cameraMode == .dolly {
            pose.yaw += sin(currentTime * 0.30) * 6.0
            pose.distance *= 1.0 + 0.14 * sin(currentTime * 0.55)
            pose.pitch += sin(currentTime * 0.37) * 2.0
        }
        return pose
    }

    func registerCameraKey() {
        let pose = effectiveCameraPose()
        upsertCameraKey(frame: currentFrame, pose: pose)
        if !project.cameraTrack {
            project.cameraTrack = true
        }
        applyFrame()
        showToast("镜头关键帧已记在第 \(currentFrame) 帧")
    }

    private func upsertCameraKey(frame: Int, pose: CameraPose) {
        var keys = project.cameraKeys
        if let idx = keys.firstIndex(where: { $0.frame == frame }) {
            keys[idx].pose = pose
        } else {
            keys.append(CameraKey(frame: frame, pose: pose))
        }
        project.cameraKeys = keys.sorted { $0.frame < $1.frame }
        tracksDirty = true
    }

    func clearCameraKeys() {
        project.cameraKeys = []
        project.cameraTrack = false
        tracksDirty = true
        applyFrame()
        showToast("已清除镜头轨道")
    }

    // MARK: Audio

    func importAudio(url: URL) {
        let scoped = url.startAccessingSecurityScopedResource()
        defer { if scoped { url.stopAccessingSecurityScopedResource() } }
        do {
            let data = try Data(contentsOf: url)
            try FileManager.default.createDirectory(at: audioDir, withIntermediateDirectories: true)
            let name = url.lastPathComponent
            let dest = audioDir.appendingPathComponent(name)
            try? FileManager.default.removeItem(at: dest)
            try data.write(to: dest)
            pause()
            loadAudioFromDisk(named: name)
            guard let player = audioPlayer else {
                showToast("这个音频无法播放")
                return
            }
            project.audioFileName = name
            let frames = Int(ceil(player.duration * Double(project.fps)))
            let rounded = ((frames + 29) / 30) * 30
            if rounded > project.duration { project.duration = max(30, rounded) }
            player.volume = Float(project.volume)
            player.prepareToPlay()
            currentTime = 0
            currentFrame = 0
            applyFrame()
            showToast("已导入音乐「\(name)」· \(String(format: "%.1f", player.duration)) 秒")
        } catch {
            showToast("导入音乐失败：\(error.localizedDescription)")
        }
    }

    private func loadAudioFromDisk(named name: String) {
        let url = audioDir.appendingPathComponent(name)
        guard FileManager.default.fileExists(atPath: url.path) else {
            audioPlayer = nil
            audioName = nil
            return
        }
        do {
            try AVAudioSession.sharedInstance().setCategory(.playback, mode: .default)
            try AVAudioSession.sharedInstance().setActive(true)
            let player = try AVAudioPlayer(contentsOf: url)
            player.prepareToPlay()
            player.enableRate = true
            player.volume = Float(project.volume)
            audioPlayer = player
            audioName = name
        } catch {
            audioPlayer = nil
            audioName = nil
        }
    }

    func setVolume(_ value: Double) {
        project.volume = min(1, max(0, value))
        audioPlayer?.volume = Float(project.volume)
    }

    func removeAudio() {
        pause()
        audioPlayer?.stop()
        audioPlayer = nil
        audioName = nil
        project.audioFileName = nil
        syncAudioToCurrentTime()
        showToast("已移除音乐")
    }

    // MARK: Import / Export

    func importVMD(url: URL) {
        let scoped = url.startAccessingSecurityScopedResource()
        defer { if scoped { url.stopAccessingSecurityScopedResource() } }
        do {
            let data = try Data(contentsOf: url)
            let motion = try VMDCodec.parse(data)
            pause()
            var draft = project
            let result = VMDCodec.apply(motion, to: &draft, restEulers: rig.restEulers)
            project = draft
            tracksDirty = true
            currentTime = 0
            currentFrame = 0
            syncAudioToCurrentTime()
            applyFrame()
            play()
            showToast("已导入 VMD「\(url.lastPathComponent)」· \(result.bones) 骨骼 / \(result.morphs) 表情")
        } catch {
            showToast("VMD 导入失败：\(error.localizedDescription)")
        }
    }

    func exportVMD() {
        let data = VMDCodec.export(project: project, restEulers: rig.restEulers)
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("LumiStage_\(safeFileName(project.name)).vmd")
        do {
            try data.write(to: url, options: .atomic)
            sharePayload = SharePayload(items: [url])
            showToast("VMD 已生成 · 30fps · \(project.duration) 帧")
        } catch {
            showToast("VMD 导出失败：\(error.localizedDescription)")
        }
    }

    func exportProjectFile() {
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("LumiStage_\(safeFileName(project.name)).json")
        do {
            guard let data = project.jsonData() else { showToast("工程无法编码"); return }
            try data.write(to: url, options: .atomic)
            sharePayload = SharePayload(items: [url])
            showToast("工程文件已生成")
        } catch {
            showToast("工程导出失败：\(error.localizedDescription)")
        }
    }

    func importProject(url: URL) {
        let scoped = url.startAccessingSecurityScopedResource()
        defer { if scoped { url.stopAccessingSecurityScopedResource() } }
        do {
            let data = try Data(contentsOf: url)
            guard let loaded = Project.decode(from: data) else {
                showToast("工程文件无法解析")
                return
            }
            pause()
            project = loaded
            if let name = loaded.audioFileName {
                loadAudioFromDisk(named: name)
            } else {
                audioPlayer?.stop()
                audioPlayer = nil
                audioName = nil
            }
            tracksDirty = true
            currentTime = 0
            currentFrame = 0
            applyFrame()
            showToast("已载入工程「\(loaded.name)」")
        } catch {
            showToast("读取工程失败：\(error.localizedDescription)")
        }
    }

    func captureScreenshot() {
        guard let view = sceneView else { return }
        let image = view.snapshot()
        sharePayload = SharePayload(items: [image])
        showToast("截图已生成，可保存或分享")
    }

    func newProject() {
        pause()
        audioPlayer?.stop()
        audioPlayer = nil
        audioName = nil
        project = Project.fresh()
        tracksDirty = true
        currentTime = 0
        currentFrame = 0
        applyFrame()
        showToast("已新建舞台，并载入默认舞步")
        play()
    }

    private func safeFileName(_ name: String) -> String {
        let trimmed = name.trimmingCharacters(in: .whitespacesAndNewlines)
        let invalid = CharacterSet(charactersIn: "/\\:*?\"<>|\n\r\t")
        let cleaned = trimmed.components(separatedBy: invalid).joined(separator: "_")
        return cleaned.isEmpty ? "Project" : String(cleaned.prefix(40))
    }
}
