import Foundation

// MARK: - Vector

struct Vec3: Codable, Hashable {
    var x: Double
    var y: Double
    var z: Double

    init(_ x: Double = 0, _ y: Double = 0, _ z: Double = 0) {
        self.x = x
        self.y = y
        self.z = z
    }

    static let zero = Vec3()

    static func + (l: Vec3, r: Vec3) -> Vec3 { Vec3(l.x + r.x, l.y + r.y, l.z + r.z) }
    static func - (l: Vec3, r: Vec3) -> Vec3 { Vec3(l.x - r.x, l.y - r.y, l.z - r.z) }
    static func * (l: Vec3, s: Double) -> Vec3 { Vec3(l.x * s, l.y * s, l.z * s) }
}

// MARK: - Quaternion (pure Swift, decoupled from SceneKit)

/// Unit quaternion. Euler order: R = Rz(z) * Ry(y) * Rx(x), degrees.
struct Quat: Equatable {
    var x: Double
    var y: Double
    var z: Double
    var w: Double

    static let identity = Quat(x: 0, y: 0, z: 0, w: 1)

    init(x: Double, y: Double, z: Double, w: Double) {
        self.x = x
        self.y = y
        self.z = z
        self.w = w
    }

    init(eulerDegrees e: Vec3) {
        let hx = e.x * .pi / 360.0
        let hy = e.y * .pi / 360.0
        let hz = e.z * .pi / 360.0
        let qx = Quat(x: sin(hx), y: 0, z: 0, w: cos(hx))
        let qy = Quat(x: 0, y: sin(hy), z: 0, w: cos(hy))
        let qz = Quat(x: 0, y: 0, z: sin(hz), w: cos(hz))
        self = qz.multiplied(by: qy).multiplied(by: qx).normalized
    }

    var normalized: Quat {
        let len = (x * x + y * y + z * z + w * w).squareRoot()
        guard len > 1e-9 else { return .identity }
        return Quat(x: x / len, y: y / len, z: z / len, w: w / len)
    }

    var inverted: Quat {
        Quat(x: -x, y: -y, z: -z, w: w)
    }

    var negated: Quat {
        Quat(x: -x, y: -y, z: -z, w: -w)
    }

    func multiplied(by o: Quat) -> Quat {
        Quat(
            x: w * o.x + x * o.w + y * o.z - z * o.y,
            y: w * o.y - x * o.z + y * o.w + z * o.x,
            z: w * o.z + x * o.y - y * o.x + z * o.w,
            w: w * o.w - x * o.x - y * o.y - z * o.z
        )
    }

    func slerped(to other: Quat, t: Double) -> Quat {
        var o = other
        var dot = x * o.x + y * o.y + z * o.z + w * o.w
        if dot < 0 {
            o = o.negated
            dot = -dot
        }
        if dot > 0.9995 {
            return Quat(
                x: x + (o.x - x) * t,
                y: y + (o.y - y) * t,
                z: z + (o.z - z) * t,
                w: w + (o.w - w) * t
            ).normalized
        }
        let theta = acos(min(1, dot))
        let sinTheta = sin(theta)
        let wa = sin((1 - t) * theta) / sinTheta
        let wb = sin(t * theta) / sinTheta
        return Quat(
            x: x * wa + o.x * wb,
            y: y * wa + o.y * wb,
            z: z * wa + o.z * wb,
            w: w * wa + o.w * wb
        ).normalized
    }

    var eulerDegrees: Vec3 {
        let xx = x * x, yy = y * y, zz = z * z
        let r00 = 1 - 2 * (yy + zz)
        let r01 = 2 * (x * y - z * w)
        let r10 = 2 * (x * y + z * w)
        let r11 = 1 - 2 * (xx + zz)
        let r20 = 2 * (x * z - y * w)
        let r21 = 2 * (y * z + x * w)
        let r22 = 1 - 2 * (xx + yy)

        let clamped = max(-1.0, min(1.0, -r20))
        let yRad = asin(clamped)
        var xRad = 0.0
        var zRad = 0.0
        if abs(r20) < 0.99995 {
            xRad = atan2(r21, r22)
            zRad = atan2(r10, r00)
        } else {
            xRad = 0
            zRad = atan2(-r01, r11)
        }
        let k = 180.0 / Double.pi
        return Vec3(xRad * k, yRad * k, zRad * k)
    }
}

// MARK: - Keyframe models

struct BoneKey: Codable, Hashable, Identifiable {
    var bone: String
    var frame: Int
    var euler: Vec3
    var position: Vec3
    var id: String { "\(bone)@\(frame)" }
}

struct MorphKey: Codable, Hashable, Identifiable {
    var morph: String
    var frame: Int
    var value: Double
    var id: String { "\(morph)@\(frame)" }
}

struct CameraPose: Codable, Hashable {
    var yaw: Double
    var pitch: Double
    var distance: Double
    var targetY: Double
    var fov: Double

    static let front = CameraPose(yaw: 8, pitch: 4, distance: 3.55, targetY: 1.0, fov: 36)
    static let bust = CameraPose(yaw: 14, pitch: 2, distance: 1.72, targetY: 1.34, fov: 32)
    static let side = CameraPose(yaw: 68, pitch: 4, distance: 3.6, targetY: 1.0, fov: 36)
    static let low = CameraPose(yaw: -16, pitch: -12, distance: 3.3, targetY: 1.02, fov: 38)
    static let high = CameraPose(yaw: 18, pitch: 28, distance: 3.8, targetY: 0.86, fov: 34)
}

struct CameraKey: Codable, Hashable, Identifiable {
    var frame: Int
    var pose: CameraPose
    var id: Int { frame }
}

enum CameraMode: String, CaseIterable, Codable, Identifiable {
    case free, orbit, dolly

    var id: String { rawValue }
    var title: String {
        switch self {
        case .free: return "自由"
        case .orbit: return "环绕"
        case .dolly: return "推拉"
        }
    }
    var icon: String {
        switch self {
        case .free: return "hand.draw"
        case .orbit: return "arrow.triangle.2.circlepath"
        case .dolly: return "arrow.left.and.right"
        }
    }
}

enum StageStyle: String, CaseIterable, Codable, Identifiable {
    case neon, starry, ocean, sakura, mono

    var id: String { rawValue }
    var title: String {
        switch self {
        case .neon: return "霓虹夜"
        case .starry: return "星夜"
        case .ocean: return "深海"
        case .sakura: return "樱雾"
        case .mono: return "素白"
        }
    }
}

enum LightStyle: String, CaseIterable, Codable, Identifiable {
    case lumi, moon, neon, sunset, studio

    var id: String { rawValue }
    var title: String {
        switch self {
        case .lumi: return "绮梦"
        case .moon: return "月白"
        case .neon: return "赛博"
        case .sunset: return "落日"
        case .studio: return "影棚"
        }
    }
}

// MARK: - Names

enum BoneName {
    static let center = "センター"
    static let upperBody = "上半身"
    static let upperBody2 = "上半身2"
    static let neck = "首"
    static let head = "頭"
    static let leftArm = "左腕"
    static let rightArm = "右腕"
    static let leftElbow = "左ひじ"
    static let rightElbow = "右ひじ"
    static let leftWrist = "左手首"
    static let rightWrist = "右手首"
    static let leftLeg = "左足"
    static let rightLeg = "右足"
    static let leftKnee = "左ひざ"
    static let rightKnee = "右ひざ"
    static let leftAnkle = "左足首"
    static let rightAnkle = "右足首"
    static let hairLeft = "左髪"
    static let hairRight = "右髪"
    static let tail1 = "しっぽ1"
    static let tail2 = "しっぽ2"
    static let tail3 = "しっぽ3"

    /// Bones exposed in the pose editor, in a comfortable top-to-bottom order.
    static let editable: [String] = [
        center, upperBody, upperBody2, neck, head,
        leftArm, rightArm, leftElbow, rightElbow, leftWrist, rightWrist,
        leftLeg, rightLeg, leftKnee, rightKnee, leftAnkle, rightAnkle,
        hairLeft, hairRight, tail1, tail2, tail3
    ]

    static let display: [String: String] = [
        center: "全身",
        upperBody: "腰",
        upperBody2: "胸",
        neck: "颈",
        head: "头",
        leftArm: "左上臂",
        rightArm: "右上臂",
        leftElbow: "左前臂",
        rightElbow: "右前臂",
        leftWrist: "左手",
        rightWrist: "右手",
        leftLeg: "左大腿",
        rightLeg: "右大腿",
        leftKnee: "左小腿",
        rightKnee: "右小腿",
        leftAnkle: "左脚",
        rightAnkle: "右脚",
        hairLeft: "左双马尾",
        hairRight: "右双马尾",
        tail1: "鲸尾·根",
        tail2: "鲸尾·中",
        tail3: "鲸尾·梢"
    ]

    static func label(_ bone: String) -> String { display[bone] ?? bone }
}

enum MorphName {
    static let blink = "まばたき"
    static let smile = "笑い"
    static let open = "あ"
    static let angry = "怒り"
    static let surprise = "びっくり"
    static let shy = "照れ"

    static let all: [String] = [blink, smile, open, angry, surprise, shy]

    static let display: [String: String] = [
        blink: "眨眼",
        smile: "微笑",
        open: "张口",
        angry: "生气",
        surprise: "惊讶",
        shy: "害羞"
    ]

    static let symbol: [String: String] = [
        blink: "eye",
        smile: "face.smiling",
        open: "mouth",
        angry: "flame",
        surprise: "exclamationmark.circle",
        shy: "heart"
    ]

    static func label(_ morph: String) -> String { display[morph] ?? morph }
}

// MARK: - Project

struct Project: Codable, Equatable {
    var name: String = "鲸鱼少女的舞台"
    var fps: Int = 30
    var duration: Int = 240
    var loop: Bool = true

    var boneKeys: [BoneKey] = []
    var morphKeys: [MorphKey] = []
    var cameraKeys: [CameraKey] = []
    var cameraTrack: Bool = false
    var cameraMode: CameraMode = .orbit
    var cameraPose: CameraPose = .front
    var orbitSpeed: Double = 14

    var lightStyle: LightStyle = .lumi
    var lightIntensity: Double = 1.0
    var ambient: Double = 1.0
    var bloom: Double = 0.42
    var exposure: Double = 0.0
    var saturation: Double = 1.06
    var outline: Bool = true

    var stageStyle: StageStyle = .neon
    var showGrid: Bool = true
    var showParticles: Bool = true
    var showBones: Bool = false

    var characterVisible: Bool = true
    var characterScale: Double = 1.0
    var volume: Double = 0.8
    var audioFileName: String? = nil

    static let currentSchema = 1

    /// A brand-new project, preloaded with the built-in dance so the stage is alive on first launch.
    static func fresh() -> Project {
        var p = Project()
        let demo = MotionLibrary.motion("dance")
        p.boneKeys = demo.boneKeys
        p.morphKeys = demo.morphKeys
        p.duration = demo.frames
        return p
    }

    func jsonData() -> Data? {
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        return try? encoder.encode(self)
    }

    static func decode(from data: Data) -> Project? {
        try? JSONDecoder().decode(Project.self, from: data)
    }
}

// MARK: - Tools

enum Tool: String, CaseIterable, Identifiable {
    case model, rig, expression, motion, light, camera, stage

    var id: String { rawValue }

    var title: String {
        switch self {
        case .model: return "模型"
        case .rig: return "骨骼"
        case .expression: return "表情"
        case .motion: return "动作"
        case .light: return "灯光"
        case .camera: return "镜头"
        case .stage: return "舞台"
        }
    }

    var subtitle: String {
        switch self {
        case .model: return "角色与模型"
        case .rig: return "摆姿势 · 自动记帧"
        case .expression: return "表情与口型"
        case .motion: return "动作预设 · VMD"
        case .light: return "光色与画面"
        case .camera: return "机位与运镜"
        case .stage: return "背景与氛围"
        }
    }

    var icon: String {
        switch self {
        case .model: return "shippingbox"
        case .rig: return "figure.stand"
        case .expression: return "face.smiling"
        case .motion: return "music.note.list"
        case .light: return "sun.max"
        case .camera: return "camera"
        case .stage: return "sparkles"
        }
    }
}
