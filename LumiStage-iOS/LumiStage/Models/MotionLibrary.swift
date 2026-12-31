import Foundation

// MARK: - Public types

struct MotionPreset: Identifiable, Equatable {
    let id: String
    let title: String
    let subtitle: String
    let frames: Int
    let symbol: String
}

struct MotionData {
    var boneKeys: [BoneKey]
    var morphKeys: [MorphKey]
    var frames: Int
}

// MARK: - Sampling (shared by the controller, timeline and VMD exporter)

enum MotionEvaluator {

    /// Samples one bone track. `keys` must be sorted by frame.
    /// Returns the absolute local rotation (already including rest pose) and local offset.
    static func sampleBone(keys: [BoneKey]?, restEuler: Vec3, frame: Double) -> (quat: Quat, euler: Vec3, position: Vec3) {
        let restQuat = Quat(eulerDegrees: restEuler)
        guard let keys, !keys.isEmpty else {
            return (restQuat, restEuler, .zero)
        }
        if keys.count == 1 || frame <= Double(keys[0].frame) {
            let k = keys[0]
            return (Quat(eulerDegrees: k.euler), k.euler, k.position)
        }
        let last = keys[keys.count - 1]
        if frame >= Double(last.frame) {
            return (Quat(eulerDegrees: last.euler), last.euler, last.position)
        }

        var lo = 0
        var hi = keys.count - 1
        while lo + 1 < hi {
            let mid = (lo + hi) / 2
            if Double(keys[mid].frame) <= frame { lo = mid } else { hi = mid }
        }
        let a = keys[lo]
        let b = keys[hi]
        if abs(frame - Double(a.frame)) < 0.001 {
            return (Quat(eulerDegrees: a.euler), a.euler, a.position)
        }
        if abs(frame - Double(b.frame)) < 0.001 {
            return (Quat(eulerDegrees: b.euler), b.euler, b.position)
        }
        let span = Double(max(1, b.frame - a.frame))
        let raw = (frame - Double(a.frame)) / span
        let t = raw * raw * (3 - 2 * raw)
        let qa = Quat(eulerDegrees: a.euler)
        let qb = Quat(eulerDegrees: b.euler)
        let q = qa.slerped(to: qb, t: t)
        let pos = a.position + (b.position - a.position) * t
        return (q, q.eulerDegrees, pos)
    }

    /// Samples one morph track. `keys` must be sorted by frame.
    static func sampleMorph(keys: [MorphKey]?, frame: Double) -> Double {
        guard let keys, !keys.isEmpty else { return 0 }
        if keys.count == 1 || frame <= Double(keys[0].frame) { return clamp01(keys[0].value) }
        let last = keys[keys.count - 1]
        if frame >= Double(last.frame) { return clamp01(last.value) }

        var lo = 0
        var hi = keys.count - 1
        while lo + 1 < hi {
            let mid = (lo + hi) / 2
            if Double(keys[mid].frame) <= frame { lo = mid } else { hi = mid }
        }
        let a = keys[lo]
        let b = keys[hi]
        let span = Double(max(1, b.frame - a.frame))
        let t = (frame - Double(a.frame)) / span
        return clamp01(a.value + (b.value - a.value) * t)
    }

    static func sampleCamera(keys: [CameraKey], frame: Double) -> CameraPose? {
        guard !keys.isEmpty else { return nil }
        if keys.count == 1 || frame <= Double(keys[0].frame) { return keys[0].pose }
        let last = keys[keys.count - 1]
        if frame >= Double(last.frame) { return last.pose }
        var lo = 0
        var hi = keys.count - 1
        while lo + 1 < hi {
            let mid = (lo + hi) / 2
            if Double(keys[mid].frame) <= frame { lo = mid } else { hi = mid }
        }
        let a = keys[lo]
        let b = keys[hi]
        let span = Double(max(1, b.frame - a.frame))
        let raw = (frame - Double(a.frame)) / span
        let t = raw * raw * (3 - 2 * raw)
        return CameraPose(
            yaw: a.pose.yaw + (b.pose.yaw - a.pose.yaw) * t,
            pitch: a.pose.pitch + (b.pose.pitch - a.pose.pitch) * t,
            distance: a.pose.distance + (b.pose.distance - a.pose.distance) * t,
            targetY: a.pose.targetY + (b.pose.targetY - a.pose.targetY) * t,
            fov: a.pose.fov + (b.pose.fov - a.pose.fov) * t
        )
    }

    private static func clamp01(_ v: Double) -> Double { max(0, min(1, v)) }
}

// MARK: - Motion library

enum MotionLibrary {

    static let presets: [MotionPreset] = [
        MotionPreset(id: "dance", title: "舞步", subtitle: "轻快偶像舞步 · 循环", frames: 240, symbol: "music.note"),
        MotionPreset(id: "idle", title: "待机", subtitle: "呼吸与轻晃 · 循环", frames: 120, symbol: "wind"),
        MotionPreset(id: "wave", title: "挥手", subtitle: "抬手打招呼 · 循环", frames: 90, symbol: "hand.wave"),
        MotionPreset(id: "spin", title: "旋转", subtitle: "转身 360° · 循环", frames: 120, symbol: "arrow.triangle.2.circlepath"),
        MotionPreset(id: "jump", title: "跳跃", subtitle: "蓄力起跳 · 循环", frames: 90, symbol: "arrow.up.circle"),
        MotionPreset(id: "stand", title: "立姿", subtitle: "清空动作，回到初始站姿", frames: 120, symbol: "figure.stand")
    ]

    static func title(for id: String) -> String {
        presets.first(where: { $0.id == id })?.title ?? "自定义"
    }

    static func motion(_ id: String) -> MotionData {
        switch id {
        case "dance": return dance()
        case "idle": return idle()
        case "wave": return wave()
        case "spin": return spin()
        case "jump": return jump()
        case "stand": return MotionData(boneKeys: [], morphKeys: [], frames: 120)
        default: return dance()
        }
    }

    // MARK: Builder

    private final class Builder {
        var bones: [BoneKey] = []
        var morphs: [MorphKey] = []

        func bone(_ name: String, _ f: Int, x: Double = 0, y: Double = 0, z: Double = 0,
                  px: Double = 0, py: Double = 0, pz: Double = 0) {
            bones.append(BoneKey(bone: name, frame: f, euler: Vec3(x, y, z), position: Vec3(px, py, pz)))
        }

        func morph(_ name: String, _ f: Int, _ value: Double) {
            morphs.append(MorphKey(morph: name, frame: f, value: value))
        }

        func data(frames: Int) -> MotionData {
            MotionData(
                boneKeys: bones.sorted { ($0.frame, $0.bone) < ($1.frame, $1.bone) },
                morphKeys: morphs.sorted { ($0.frame, $0.morph) < ($1.frame, $1.morph) },
                frames: frames
            )
        }
    }

    private static func addBlink(_ b: Builder, at f: Int, side: Int = 3) {
        b.morph(MorphName.blink, f - side, 0)
        b.morph(MorphName.blink, f, 1)
        b.morph(MorphName.blink, f + side, 1)
        b.morph(MorphName.blink, f + side * 2, 0)
    }

    // MARK: Idle

    private static func idle() -> MotionData {
        let b = Builder()
        let fs = [0, 30, 60, 90, 120]
        let upX = [0.0, 2.0, 0.0, -1.5, 0.0]
        let upY = [0.0, 2.0, 0.0, -2.0, 0.0]
        let upZ = [0.0, 1.5, 0.0, -1.5, 0.0]
        let chX = [0.0, 1.2, 0.0, -1.0, 0.0]
        let chZ = [0.0, -1.0, 0.0, 1.0, 0.0]
        let hdX = [1.5, 2.5, 1.5, 2.0, 1.5]
        let hdY = [0.0, 6.0, 0.0, -6.0, 0.0]
        let hdZ = [0.0, -3.0, 0.0, 3.0, 0.0]
        let laX = [0.0, -4.0, 0.0, 4.0, 0.0]
        let laZ = [15.0, 17.0, 15.0, 13.0, 15.0]
        let raX = [0.0, 4.0, 0.0, -4.0, 0.0]
        let raZ = [-15.0, -17.0, -15.0, -13.0, -15.0]
        let elX = [-8.0, -12.0, -8.0, -5.0, -8.0]
        let py = [0.0, -0.012, 0.0, -0.008, 0.0]
        for i in 0..<fs.count {
            let f = fs[i]
            b.bone(BoneName.upperBody, f, x: upX[i], y: upY[i], z: upZ[i])
            b.bone(BoneName.upperBody2, f, x: chX[i], z: chZ[i])
            b.bone(BoneName.neck, f, x: -1.0)
            b.bone(BoneName.head, f, x: hdX[i], y: hdY[i], z: hdZ[i])
            b.bone(BoneName.leftArm, f, x: laX[i], z: laZ[i])
            b.bone(BoneName.rightArm, f, x: raX[i], z: raZ[i])
            b.bone(BoneName.leftElbow, f, x: elX[i])
            b.bone(BoneName.rightElbow, f, x: elX[i])
            b.bone(BoneName.leftLeg, f, z: 4.0 + 0.5 * sin(Double(i) * .pi / 2))
            b.bone(BoneName.rightLeg, f, z: -4.0 - 0.5 * sin(Double(i) * .pi / 2))
            b.bone(BoneName.leftKnee, f, x: [0.0, 1.0, 0.0, 0.0, 0.0][i])
            b.bone(BoneName.rightKnee, f, x: [0.0, 1.0, 0.0, 0.0, 0.0][i])
            b.bone(BoneName.center, f, y: [0.0, 1.0, 0.0, -1.0, 0.0][i], py: py[i])
        }
        b.morph(MorphName.smile, 0, 0.35)
        b.morph(MorphName.smile, 120, 0.35)
        b.morph(MorphName.shy, 0, 0.12)
        b.morph(MorphName.shy, 120, 0.12)
        b.morph(MorphName.blink, 0, 0)
        addBlink(b, at: 48)
        b.morph(MorphName.blink, 120, 0)
        return b.data(frames: 120)
    }

    // MARK: Wave

    private static func wave() -> MotionData {
        let b = Builder()
        let fs = [0, 22, 45, 68, 90]
        for (i, f) in fs.enumerated() {
            let hi = i % 2 == 0
            b.bone(BoneName.center, f, y: 0, py: [0.0, -0.012, 0.0, -0.012, 0.0][i])
            b.bone(BoneName.upperBody, f, x: 2.0, y: -6.0, z: 3.0)
            b.bone(BoneName.upperBody2, f, z: 2.0)
            let hdY = [-4.0, -8.0, -4.0, -8.0, -4.0]
            b.bone(BoneName.head, f, x: hi ? 2.0 : 3.0, y: hdY[i], z: hi ? 5.0 : 8.0)
            b.bone(BoneName.rightArm, f, x: hi ? -8.0 : -12.0, z: hi ? -128.0 : -136.0)
            b.bone(BoneName.rightElbow, f, x: -12.0, z: hi ? 30.0 : 54.0)
            b.bone(BoneName.rightWrist, f, z: hi ? 0.0 : 8.0)
            b.bone(BoneName.leftArm, f, x: hi ? 6.0 : 8.0, z: hi ? 24.0 : 25.0)
            b.bone(BoneName.leftElbow, f, x: hi ? -28.0 : -30.0)
            b.bone(BoneName.leftLeg, f, z: 5.0)
            b.bone(BoneName.rightLeg, f, z: -5.0)
        }
        b.morph(MorphName.smile, 0, 0.85)
        b.morph(MorphName.smile, 90, 0.85)
        b.morph(MorphName.shy, 0, 0.28)
        b.morph(MorphName.shy, 90, 0.28)
        b.morph(MorphName.blink, 0, 0)
        addBlink(b, at: 62)
        b.morph(MorphName.blink, 90, 0)
        return b.data(frames: 90)
    }

    // MARK: Dance

    private static func dance() -> MotionData {
        let b = Builder()
        for cycle in [0, 120] {
            let fs = [0, 30, 60, 90, 120].map { $0 + cycle }
            // センター
            for (i, f) in fs.enumerated() {
                let px = [0.0, 0.06, 0.0, -0.06, 0.0][i]
                let py = [0.0, -0.018, -0.04, -0.018, 0.0][i]
                let ry = [0.0, 10.0, 0.0, -10.0, 0.0][i]
                b.bone(BoneName.center, f, y: ry, px: px, py: py)

                b.bone(BoneName.upperBody, f, x: 3.0, y: [0.0, -12.0, 0.0, 12.0, 0.0][i], z: [0.0, 5.0, 0.0, -5.0, 0.0][i])
                b.bone(BoneName.upperBody2, f, x: [0.0, 2.0, 0.0, 2.0, 0.0][i], z: [0.0, -4.0, 0.0, 4.0, 0.0][i])
                b.bone(BoneName.head, f, x: [2.0, 3.0, 4.0, 3.0, 2.0][i], y: [0.0, 8.0, 0.0, -8.0, 0.0][i], z: [0.0, -5.0, 0.0, 5.0, 0.0][i])

                // Arms
                b.bone(BoneName.leftArm, f,
                       x: [-8.0, -15.0, -8.0, -4.0, -8.0][i],
                       z: [22.0, 148.0, 96.0, 18.0, 22.0][i])
                b.bone(BoneName.leftElbow, f,
                       x: [-70.0, -10.0, -10.0, -18.0, -70.0][i],
                       z: [-10.0, -12.0, 0.0, 0.0, -10.0][i])
                b.bone(BoneName.leftWrist, f, x: [0.0, -8.0, 0.0, 0.0, 0.0][i])

                b.bone(BoneName.rightArm, f,
                       x: [-8.0, -4.0, -8.0, -15.0, -8.0][i],
                       z: [-22.0, -18.0, -96.0, -148.0, -22.0][i])
                b.bone(BoneName.rightElbow, f,
                       x: [-70.0, -18.0, -10.0, -10.0, -70.0][i],
                       z: [10.0, 0.0, 0.0, 12.0, 10.0][i])
                b.bone(BoneName.rightWrist, f, x: [0.0, 0.0, 0.0, -8.0, 0.0][i])

                // Legs: left lifts on beat 1, right lifts on beat 3
                b.bone(BoneName.leftLeg, f, x: [0.0, -32.0, -8.0, 4.0, 0.0][i], z: [4.0, 7.0, 4.0, 4.0, 4.0][i])
                b.bone(BoneName.leftKnee, f, x: [8.0, 56.0, 20.0, 8.0, 8.0][i])
                b.bone(BoneName.leftAnkle, f, x: [0.0, -18.0, 0.0, 0.0, 0.0][i])
                b.bone(BoneName.rightLeg, f, x: [0.0, 4.0, -8.0, -32.0, 0.0][i], z: [-4.0, -4.0, -4.0, -7.0, -4.0][i])
                b.bone(BoneName.rightKnee, f, x: [8.0, 8.0, 20.0, 56.0, 8.0][i])
                b.bone(BoneName.rightAnkle, f, x: [0.0, 0.0, 0.0, -18.0, 0.0][i])
            }
        }
        b.morph(MorphName.smile, 0, 0.82)
        b.morph(MorphName.smile, 240, 0.82)
        b.morph(MorphName.shy, 0, 0.22)
        b.morph(MorphName.shy, 240, 0.22)
        b.morph(MorphName.open, 0, 0.12)
        b.morph(MorphName.open, 60, 0.32)
        b.morph(MorphName.open, 120, 0.12)
        b.morph(MorphName.open, 180, 0.32)
        b.morph(MorphName.open, 240, 0.12)
        b.morph(MorphName.blink, 0, 0)
        addBlink(b, at: 78)
        b.morph(MorphName.blink, 190, 0) // before the second blink
        addBlink(b, at: 198)
        b.morph(MorphName.blink, 240, 0)
        return b.data(frames: 240)
    }

    // MARK: Spin

    private static func spin() -> MotionData {
        let b = Builder()
        let fs = [0, 20, 40, 60, 80, 100, 120]
        let cy = [0.0, 35.0, 115.0, 200.0, 285.0, 340.0, 360.0]
        let cpy = [0.0, 0.04, 0.10, 0.12, 0.10, 0.04, 0.0]
        let upX = [2.0, 2.0, 0.0, 0.0, 0.0, 2.0, 2.0]
        let upZ = [0.0, -4.0, -6.0, -6.0, -6.0, -4.0, 0.0]
        let upY = [0.0, 8.0, 15.0, 20.0, 15.0, 8.0, 0.0]
        let hdZ = [0.0, -6.0, -8.0, -8.0, -8.0, -6.0, 0.0]
        let laX = [0.0, -6.0, -8.0, -8.0, -8.0, -6.0, 0.0]
        let laZ = [20.0, 92.0, 112.0, 116.0, 112.0, 92.0, 20.0]
        let elX = [-10.0, -18.0, -14.0, -12.0, -14.0, -18.0, -10.0]
        let llX = [0.0, -10.0, -24.0, -28.0, -24.0, -10.0, 0.0]
        let llZ = [4.0, 6.0, 8.0, 10.0, 8.0, 6.0, 4.0]
        let lkX = [0.0, 15.0, 50.0, 64.0, 50.0, 15.0, 0.0]
        let rlX = [0.0, 4.0, 8.0, 12.0, 8.0, 4.0, 0.0]
        let rkX = [0.0, 10.0, 22.0, 28.0, 22.0, 10.0, 0.0]
        for (i, f) in fs.enumerated() {
            b.bone(BoneName.center, f, y: cy[i], py: cpy[i])
            b.bone(BoneName.upperBody, f, x: upX[i], y: upY[i], z: upZ[i])
            b.bone(BoneName.upperBody2, f, z: upZ[i] * 0.5)
            b.bone(BoneName.head, f, x: 2.0 - abs(upZ[i]) * 0.2, z: hdZ[i])
            b.bone(BoneName.leftArm, f, x: laX[i], z: laZ[i])
            b.bone(BoneName.rightArm, f, x: laX[i], z: -laZ[i])
            b.bone(BoneName.leftElbow, f, x: elX[i])
            b.bone(BoneName.rightElbow, f, x: elX[i])
            b.bone(BoneName.leftLeg, f, x: llX[i], z: llZ[i])
            b.bone(BoneName.leftKnee, f, x: lkX[i])
            b.bone(BoneName.rightLeg, f, x: rlX[i], z: -llZ[i])
            b.bone(BoneName.rightKnee, f, x: rkX[i])
        }
        b.morph(MorphName.smile, 0, 0.7)
        b.morph(MorphName.smile, 120, 0.7)
        b.morph(MorphName.shy, 0, 0.25)
        b.morph(MorphName.shy, 120, 0.25)
        b.morph(MorphName.blink, 0, 0)
        addBlink(b, at: 56)
        b.morph(MorphName.blink, 120, 0)
        return b.data(frames: 120)
    }

    // MARK: Jump

    private static func jump() -> MotionData {
        let b = Builder()
        let fs = [0, 12, 24, 40, 55, 70, 90]
        let cpy = [0.0, -0.075, 0.0, 0.30, 0.10, -0.06, 0.0]
        let upX = [0.0, 12.0, -4.0, -8.0, 4.0, 12.0, 0.0]
        let hdX = [2.0, 10.0, 0.0, -6.0, 4.0, 8.0, 2.0]
        let armX = [0.0, 22.0, -20.0, -30.0, -10.0, 15.0, 0.0]
        let armZ = [15.0, 28.0, 95.0, 150.0, 95.0, 28.0, 15.0]
        let elX = [-10.0, -18.0, -20.0, -12.0, -22.0, -30.0, -10.0]
        let llX = [0.0, -46.0, -10.0, -24.0, 8.0, -34.0, 0.0]
        let rlX = [0.0, -46.0, -10.0, 12.0, 8.0, -34.0, 0.0]
        let lkX = [0.0, 84.0, 22.0, 52.0, 14.0, 66.0, 0.0]
        let rkX = [0.0, 84.0, 22.0, 24.0, 14.0, 66.0, 0.0]
        let anX = [0.0, -30.0, 0.0, 20.0, 0.0, -25.0, 0.0]
        let legZ = [4.0, 8.0, 8.0, 8.0, 4.0, 7.0, 4.0]
        for (i, f) in fs.enumerated() {
            b.bone(BoneName.center, f, py: cpy[i])
            b.bone(BoneName.upperBody, f, x: upX[i])
            b.bone(BoneName.upperBody2, f, x: upX[i] * 0.4)
            b.bone(BoneName.head, f, x: hdX[i])
            b.bone(BoneName.leftArm, f, x: armX[i], z: armZ[i])
            b.bone(BoneName.rightArm, f, x: armX[i], z: -armZ[i])
            b.bone(BoneName.leftElbow, f, x: elX[i])
            b.bone(BoneName.rightElbow, f, x: elX[i])
            b.bone(BoneName.leftLeg, f, x: llX[i], z: legZ[i])
            b.bone(BoneName.rightLeg, f, x: rlX[i], z: -legZ[i])
            b.bone(BoneName.leftKnee, f, x: lkX[i])
            b.bone(BoneName.rightKnee, f, x: rkX[i])
            b.bone(BoneName.leftAnkle, f, x: anX[i])
            b.bone(BoneName.rightAnkle, f, x: anX[i])
        }
        b.morph(MorphName.smile, 0, 0.6)
        b.morph(MorphName.smile, 90, 0.6)
        b.morph(MorphName.shy, 0, 0.2)
        b.morph(MorphName.shy, 90, 0.2)
        b.morph(MorphName.surprise, 0, 0)
        b.morph(MorphName.surprise, 24, 0)
        b.morph(MorphName.surprise, 34, 0.55)
        b.morph(MorphName.surprise, 52, 0.4)
        b.morph(MorphName.surprise, 60, 0)
        b.morph(MorphName.surprise, 90, 0)
        b.morph(MorphName.blink, 0, 0)
        addBlink(b, at: 76)
        b.morph(MorphName.blink, 90, 0)
        return b.data(frames: 90)
    }
}
