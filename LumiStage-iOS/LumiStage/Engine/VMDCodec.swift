import Foundation

// MARK: - VMD data

struct VMDMotion {
    struct BoneFrame {
        let frame: Int
        let position: SIMD3<Float>
        let rotation: SIMD4<Float>   // x, y, z, w
    }
    struct MorphFrame {
        let frame: Int
        let weight: Float
    }

    var boneTracks: [String: [BoneFrame]] = [:]
    var morphTracks: [String: [MorphFrame]] = [:]
    var maxFrame: Int = 0

    var boneKeyCount: Int { boneTracks.values.reduce(0) { $0 + $1.count } }
    var morphKeyCount: Int { morphTracks.values.reduce(0) { $0 + $1.count } }
}

enum VMDError: LocalizedError {
    case tooShort
    case badHeader

    var errorDescription: String? {
        switch self {
        case .tooShort: return "文件不完整，读到的数据比 VMD 格式要求的短。"
        case .badHeader: return "这不是 VMD 动作文件（文件头不是 Vocaloid Motion Data）。"
        }
    }
}

enum VMDCodec {

    /// MMD units → scene units. A 20-unit MMD model is roughly 1.55 m tall.
    static let unitScale = 0.08

    // MARK: Parse

    static func parse(_ data: Data) throws -> VMDMotion {
        let bytes = [UInt8](data)
        guard bytes.count >= 30 + 20 + 4 else { throw VMDError.tooShort }
        let header = String(decoding: bytes[0..<30], as: UTF8.self)
        guard header.hasPrefix("Vocaloid Motion Data") else { throw VMDError.badHeader }

        var cursor = 50 // 30 header + 20 model name
        var motion = VMDMotion()

        func need(_ n: Int) throws {
            if cursor + n > bytes.count { throw VMDError.tooShort }
        }
        func readUInt8() throws -> UInt8 {
            try need(1)
            defer { cursor += 1 }
            return bytes[cursor]
        }
        func readUInt32() throws -> UInt32 {
            try need(4)
            defer { cursor += 4 }
            return UInt32(bytes[cursor])
                | (UInt32(bytes[cursor + 1]) << 8)
                | (UInt32(bytes[cursor + 2]) << 16)
                | (UInt32(bytes[cursor + 3]) << 24)
        }
        func readFloat() throws -> Float {
            Float(bitPattern: try readUInt32())
        }
        func readName(_ length: Int) throws -> String {
            try need(length)
            let slice = bytes[cursor..<(cursor + length)]
            defer { cursor += length }
            return decodeName(Array(slice))
        }

        // --- Bone frames
        let boneCount = Int(try readUInt32())
        guard boneCount <= 2_000_000 else { throw VMDError.tooShort }
        for _ in 0..<boneCount {
            let name = try readName(15)
            let frame = Int(try readUInt32())
            let px = try readFloat()
            let py = try readFloat()
            let pz = try readFloat()
            let qx = try readFloat()
            let qy = try readFloat()
            let qz = try readFloat()
            let qw = try readFloat()
            try need(64) // interpolation curve table
            cursor += 64
            guard name != "すべての親" else { continue }
            guard !name.isEmpty else { continue }
            let entry = VMDMotion.BoneFrame(
                frame: frame,
                position: SIMD3<Float>(px, py, pz),
                rotation: SIMD4<Float>(qx, qy, qz, qw)
            )
            motion.boneTracks[name, default: []].append(entry)
            motion.maxFrame = max(motion.maxFrame, frame)
        }

        // --- Morph frames
        if cursor + 4 <= bytes.count {
            let morphCount = Int(try readUInt32())
            if morphCount >= 0 && morphCount <= 2_000_000 {
                for _ in 0..<morphCount {
                    try need(23 + 4 + 4)
                    let name = try readName(23)
                    let frame = Int(try readUInt32())
                    let weight = try readFloat()
                    guard !name.isEmpty else { continue }
                    motion.morphTracks[name, default: []].append(VMDMotion.MorphFrame(frame: frame, weight: weight))
                    motion.maxFrame = max(motion.maxFrame, frame)
                }
            }
        }

        // Camera / light / self-shadow frames are not needed for the character stage.
        for track in motion.boneTracks.keys {
            motion.boneTracks[track]?.sort { $0.frame < $1.frame }
        }
        for track in motion.morphTracks.keys {
            motion.morphTracks[track]?.sort { $0.frame < $1.frame }
        }
        return motion
    }

    // MARK: Apply to project

    /// Replaces the character's bone / morph keys with the motion. Returns (boneKeys, morphKeys, frames).
    @discardableResult
    static func apply(_ motion: VMDMotion, to project: inout Project, restEulers: [String: Vec3]) -> (bones: Int, morphs: Int, frames: Int) {
        let known = Set(restEulers.keys)
        var newBones: [BoneKey] = []
        var bonesTouched = 0

        for (name, frames) in motion.boneTracks where known.contains(name) {
            guard !frames.isEmpty else { continue }
            let restQuat = Quat(eulerDegrees: restEulers[name] ?? .zero)
            var deduped: [Int: VMDMotion.BoneFrame] = [:]
            for f in frames { deduped[f.frame] = f }
            for (frame, f) in deduped {
                let raw = Quat(x: Double(f.rotation.x), y: Double(f.rotation.y), z: Double(f.rotation.z), w: Double(f.rotation.w))
                // MMD is left-handed: mirror Z for positions, and (x, y) for the rotation axis.
                let delta = Quat(x: -raw.x, y: -raw.y, z: raw.z, w: raw.w)
                let final = restQuat.multiplied(by: delta)
                let pos = Vec3(
                    Double(f.position.x) * unitScale,
                    Double(f.position.y) * unitScale,
                    -Double(f.position.z) * unitScale
                )
                newBones.append(BoneKey(bone: name, frame: max(0, frame), euler: final.eulerDegrees, position: pos))
            }
            bonesTouched += 1
        }

        var newMorphs: [MorphKey] = []
        var morphsTouched = 0
        for (name, frames) in motion.morphTracks {
            guard MorphName.all.contains(name), !frames.isEmpty else { continue }
            var deduped: [Int: VMDMotion.MorphFrame] = [:]
            for f in frames { deduped[f.frame] = f }
            for (frame, f) in deduped {
                let value = max(0, min(1, Double(f.weight)))
                newMorphs.append(MorphKey(morph: name, frame: max(0, frame), value: value))
            }
            morphsTouched += 1
        }

        newBones.sort { ($0.frame, $0.bone) < ($1.frame, $1.bone) }
        newMorphs.sort { ($0.frame, $0.morph) < ($1.frame, $1.morph) }

        project.boneKeys = newBones
        project.morphKeys = newMorphs

        if motion.maxFrame > 0 {
            let rounded = ((motion.maxFrame + 29) / 30) * 30
            project.duration = max(30, rounded)
        }
        let frames = motion.maxFrame > 0 ? motion.maxFrame : project.duration
        return (bonesTouched, morphsTouched, frames)
    }

    // MARK: Export

    /// Bakes the project's character tracks to a VMD 2.0 file at 30 fps.
    static func export(project: Project, restEulers: [String: Vec3]) -> Data {
        var out = Data()

        func put(_ value: UInt32) {
            var v = value.littleEndian
            withUnsafeBytes(of: &v) { out.append(contentsOf: $0) }
        }
        func put(_ value: Float) {
            put(value.bitPattern)
        }
        func putFixed(_ text: String, length: Int) {
            var raw = text.data(using: .shiftJIS) ?? Data(text.utf8)
            if raw.count > length { raw = raw.prefix(length) }
            out.append(raw)
            if raw.count < length { out.append(Data(count: length - raw.count)) }
        }

        putFixed("Vocaloid Motion Data 0002", length: 30)
        putFixed("LumiStage", length: 20)

        // Group bone keys
        var grouped: [String: [BoneKey]] = [:]
        for k in project.boneKeys { grouped[k.bone, default: []].append(k) }
        for key in grouped.keys { grouped[key]?.sort { $0.frame < $1.frame } }

        let durationFrames = max(1, project.duration)
        let step = durationFrames > 900 ? 2 : 1
        let interp: [UInt8] = Array(repeating: [UInt8]([20, 20, 107, 107]), count: 16).flatMap { $0 } // 64 bytes: 4 curves x 4x4 table

        var boneEntries: [Data] = []
        let sortedBones = grouped.keys.sorted()
        for bone in sortedBones {
            guard let keys = grouped[bone], !keys.isEmpty, restEulers[bone] != nil else { continue }
            let restEuler = restEulers[bone] ?? .zero
            let restQuat = Quat(eulerDegrees: restEuler)
            var lastWrittenFrame = -step
            var lastQuat: Quat?
            var lastPos: Vec3?
            var frame = 0
            while frame <= durationFrames {
                let sampled = MotionEvaluator.sampleBone(keys: keys, restEuler: restEuler, frame: Double(frame))
                let delta = restQuat.inverted.multiplied(by: sampled.quat)
                let pos = sampled.position
                let unchanged: Bool = {
                    guard let lq = lastQuat, let lp = lastPos else { return false }
                    let dq = abs(lq.x * delta.x + lq.y * delta.y + lq.z * delta.z + lq.w * delta.w)
                    let dp = abs(lp.x - pos.x) + abs(lp.y - pos.y) + abs(lp.z - pos.z)
                    return dq > 0.99999 && dp < 0.0005
                }()
                let isEdge = (frame == durationFrames) || (frame == 0)
                if !unchanged || isEdge {
                    var entry = Data()
                    var nameData = bone.data(using: .shiftJIS) ?? Data(bone.utf8)
                    if nameData.count > 15 { nameData = nameData.prefix(15) }
                    entry.append(nameData)
                    if nameData.count < 15 { entry.append(Data(count: 15 - nameData.count)) }
                    func eU32(_ v: UInt32) {
                        var x = v.littleEndian
                        withUnsafeBytes(of: &x) { entry.append(contentsOf: $0) }
                    }
                    func eF(_ v: Float) { eU32(v.bitPattern) }
                    eU32(UInt32(frame))
                    eF(Float(pos.x / unitScale))
                    eF(Float(pos.y / unitScale))
                    eF(Float(-pos.z / unitScale))
                    // right-handed → MMD left-handed
                    eF(Float(-delta.x))
                    eF(Float(-delta.y))
                    eF(Float(delta.z))
                    eF(Float(delta.w))
                    entry.append(contentsOf: interp)
                    boneEntries.append(entry)
                    lastWrittenFrame = frame
                    lastQuat = delta
                    lastPos = pos
                }
                frame += step
            }
            _ = lastWrittenFrame
        }

        put(UInt32(boneEntries.count))
        for e in boneEntries { out.append(e) }

        // Morph frames (dedupe same frame)
        var morphEntries: [Data] = []
        let morphGroups = Dictionary(grouping: project.morphKeys, by: { $0.morph })
        for morph in morphGroups.keys.sorted() {
            guard let keys = morphGroups[morph], MorphName.all.contains(morph) else { continue }
            var dedup: [Int: Double] = [:]
            for k in keys { dedup[max(0, min(project.duration, k.frame))] = max(0, min(1, k.value)) }
            for frame in dedup.keys.sorted() {
                var entry = Data()
                var nameData = morph.data(using: .shiftJIS) ?? Data(morph.utf8)
                if nameData.count > 23 { nameData = nameData.prefix(23) }
                entry.append(nameData)
                if nameData.count < 23 { entry.append(Data(count: 23 - nameData.count)) }
                var fv = UInt32(frame).littleEndian
                withUnsafeBytes(of: &fv) { entry.append(contentsOf: $0) }
                var wv = Float(dedup[frame] ?? 0).bitPattern.littleEndian
                withUnsafeBytes(of: &wv) { entry.append(contentsOf: $0) }
                morphEntries.append(entry)
            }
        }

        put(UInt32(morphEntries.count))
        for e in morphEntries { out.append(e) }

        // Camera, light, self-shadow counts = 0
        put(UInt32(0)); put(UInt32(0)); put(UInt32(0))
        return out
    }

    // MARK: Helpers

    private static func decodeName(_ bytes: [UInt8]) -> String {
        let trimmed = bytes.prefix { $0 != 0 }
        if let s = String(bytes: Array(trimmed), encoding: .shiftJIS) {
            return s.trimmingCharacters(in: .whitespacesAndNewlines)
        }
        return String(decoding: trimmed, as: UTF8.self).trimmingCharacters(in: .whitespacesAndNewlines)
    }
}
