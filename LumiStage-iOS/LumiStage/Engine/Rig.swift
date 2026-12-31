import SceneKit
import UIKit
import simd

extension simd_quatf {
    init(_ q: Quat) {
        self.init(ix: Float(q.x), iy: Float(q.y), iz: Float(q.z), r: Float(q.w))
    }
}

/// The built-in character: "露米 / Lumi", a chibi whale girl built entirely from SceneKit primitives.
/// Her skeleton uses standard MMD bone names so VMD motions can drive her directly.
final class CharacterRig {

    // MARK: Public

    let root = SCNNode()
    let center = SCNNode()
    private(set) var joints: [String: SCNNode] = [:]
    private(set) var restEulers: [String: Vec3] = [:]
    private(set) var restOffsets: [String: SIMD3<Float>] = [:]

    // MARK: Palette

    private let skin = UIColor(hex: 0xFFE6DA)
    private let skinWarm = UIColor(hex: 0x3A211B)
    private let hair = UIColor(hex: 0x8FE7F5)
    private let hairDeep = UIColor(hex: 0x6F8DF2)
    private let hairDark = UIColor(hex: 0x4A5CC9)
    private let hairShine = UIColor(hex: 0xDFFAFF)
    private let navy = UIColor(hex: 0x2C327A)
    private let navyDeep = UIColor(hex: 0x1B2155)
    private let white = UIColor(hex: 0xFBFAFF)
    private let ribbon = UIColor(hex: 0xFFB84D)
    private let rose = UIColor(hex: 0xFF7CA8)
    private let mouthDark = UIColor(hex: 0x8E3159)
    private let tongue = UIColor(hex: 0xFF8FA8)
    private let eyeDark = UIColor(hex: 0x222C74)
    private let eyeLight = UIColor(hex: 0x6FE6FF)
    private let tailRoot = UIColor(hex: 0x86E4F4)
    private let tailMid = UIColor(hex: 0x59BFEA)
    private let tailTip = UIColor(hex: 0x3C8BE0)
    private let outlineColor = UIColor(hex: 0x241C3D)

    // MARK: Morph handles

    private var faceAnchor = SCNNode()
    private var eyeContainers: [SCNNode] = []
    private var brows: [SCNNode] = []
    private var blushMaterials: [SCNMaterial] = []
    private var mouthNeutral = SCNNode()
    private var mouthSmile = SCNNode()
    private var mouthOpen = SCNNode()
    private var mouthO = SCNNode()

    // MARK: Handles

    private var outlineNodes: [SCNNode] = []
    private var markers: [String: SCNNode] = [:]
    private var markerNormal: SCNMaterial = SCNMaterial()
    private var markerSelected: SCNMaterial = SCNMaterial()
    private var skirtNode = SCNNode()

    // MARK: Init

    init() {
        root.name = "LumiRig"
        center.name = "joint:" + BoneName.center
        root.addChildNode(center)
        joints[BoneName.center] = center
        restEulers[BoneName.center] = .zero
        restOffsets[BoneName.center] = .zero

        markerNormal.lightingModel = .constant
        markerNormal.diffuse.contents = UIColor(hex: 0xFFC24D)
        markerNormal.writesToDepthBuffer = false
        markerNormal.readsFromDepthBuffer = false

        markerSelected.lightingModel = .constant
        markerSelected.diffuse.contents = UIColor(hex: 0xFFFFFF)
        markerSelected.writesToDepthBuffer = false
        markerSelected.readsFromDepthBuffer = false

        buildBody()
        buildLegs()
        buildArms()
        buildHead()
        buildHair()
        buildTail()
        buildMarkers()
    }

    // MARK: Material helpers

    private func lit(_ color: UIColor, emission: UIColor? = nil, blinn: Bool = false, specular: UIColor? = nil) -> SCNMaterial {
        let m = SCNMaterial()
        m.lightingModel = blinn ? .blinn : .lambert
        m.diffuse.contents = color
        if let emission { m.emission.contents = emission }
        if blinn {
            m.specular.contents = specular ?? UIColor(white: 0.55, alpha: 1)
            m.shininess = 0.35
        }
        return m
    }

    private func glow(_ color: UIColor) -> SCNMaterial {
        let m = SCNMaterial()
        m.lightingModel = .constant
        m.diffuse.contents = color
        m.emission.contents = color
        return m
    }

    private func outlineMaterial() -> SCNMaterial {
        let m = SCNMaterial()
        m.lightingModel = .constant
        m.diffuse.contents = outlineColor
        m.cullMode = .front
        return m
    }

    // MARK: Part helpers

    @discardableResult
    private func addPart(_ parent: SCNNode,
                         _ geometry: SCNGeometry,
                         _ material: SCNMaterial,
                         at pos: SIMD3<Float> = .zero,
                         euler: Vec3 = .zero,
                         scale: SIMD3<Float> = SIMD3<Float>(repeating: 1),
                         outline: Bool = true,
                         castsShadow: Bool = true,
                         outlineScale: Float = 1.055) -> SCNNode {
        let node = SCNNode(geometry: geometry)
        node.geometry?.materials = [material]
        node.simdPosition = pos
        if euler != .zero {
            node.simdOrientation = simd_quatf(Quat(eulerDegrees: euler))
        }
        node.simdScale = scale
        node.castsShadow = castsShadow
        parent.addChildNode(node)
        if outline {
            let outlineNode = SCNNode(geometry: geometry.copy() as? SCNGeometry)
            outlineNode.geometry?.materials = [outlineMaterial()]
            outlineNode.simdScale = SIMD3<Float>(repeating: outlineScale)
            outlineNode.castsShadow = false
            outlineNode.renderingOrder = -1
            outlineNode.name = "outline"
            node.addChildNode(outlineNode)
            outlineNodes.append(outlineNode)
        }
        return node
    }

    @discardableResult
    private func addBall(_ parent: SCNNode,
                         half: SIMD3<Float>,
                         color: UIColor,
                         at pos: SIMD3<Float> = .zero,
                         euler: Vec3 = .zero,
                         outline: Bool = false,
                         emission: UIColor? = nil) -> SCNNode {
        let geo = SCNSphere(radius: 1)
        geo.segmentCount = 28
        return addPart(parent, geo, glow(emission ?? color), at: pos, euler: euler, scale: half, outline: outline)
    }

    @discardableResult
    private func joint(_ name: String, parent: SCNNode, at pos: SIMD3<Float>, euler: Vec3 = .zero) -> SCNNode {
        let n = SCNNode()
        n.name = "joint:" + name
        n.simdPosition = pos
        n.simdOrientation = simd_quatf(Quat(eulerDegrees: euler))
        parent.addChildNode(n)
        joints[name] = n
        restEulers[name] = euler
        restOffsets[name] = pos
        return n
    }

    // MARK: Body

    private func buildBody() {
        // Pelvis
        let pelvis = SCNSphere(radius: 1)
        addPart(center, pelvis, lit(skin, emission: skinWarm),
                at: [0, 0.585, 0], scale: [0.118, 0.10, 0.10], outline: true)

        // Waistband
        let band = SCNTorus(ringRadius: 0.118, pipeRadius: 0.018)
        addPart(center, band, lit(navyDeep, blinn: true, specular: UIColor(white: 0.35, alpha: 1)),
                at: [0, 0.705, 0], scale: [1, 1, 0.9], outline: false)

        // Skirt (pleated, hangs from the hips)
        skirtNode.simdPosition = SIMD3<Float>(0, 0.705, 0)
        center.addChildNode(skirtNode)

        let skirtGeo = Self.pleatedSkirtGeometry(topRadius: 0.112, bottomRadius: 0.27,
                                                 height: 0.215, pleats: 18, depth: 0.022)
        let skirtMat = lit(navy, emission: UIColor(hex: 0x0E1130), blinn: true, specular: UIColor(white: 0.3, alpha: 1))
        skirtMat.isDoubleSided = true
        addPart(skirtNode, skirtGeo, skirtMat, at: [0, 0, 0], scale: [1, 1, 0.92], outline: true)

        // White petticoat peeking out under the hem
        let petticoat = SCNCone(topRadius: 0.085, bottomRadius: 0.232, height: 0.238)
        let pMat = lit(white, emission: UIColor(hex: 0x2C2A3D))
        pMat.isDoubleSided = true
        addPart(skirtNode, petticoat, pMat, at: [0, -0.119, 0], scale: [1, 1, 0.92], outline: false)

        // Teal hem ribbon
        let hem = SCNTorus(ringRadius: 0.266, pipeRadius: 0.010)
        addPart(skirtNode, hem, lit(UIColor(hex: 0x5FE0E8), emission: UIColor(hex: 0x1B4E58), blinn: true),
                at: [0, -0.208, 0], scale: [1, 1, 0.92], outline: false)

        // Torso
        let upper = joint(BoneName.upperBody, parent: center, at: [0, 0.70, 0])
        let torso = SCNCapsule(capRadius: 0.105, height: 0.30)
        addPart(upper, torso, lit(white, emission: UIColor(hex: 0x2B2A3A)),
                at: [0, 0.10, 0], scale: [1, 1, 0.84], outline: true, outlineScale: 1.045)

        // Chest / collar / bow
        let chest = joint(BoneName.upperBody2, parent: upper, at: [0, 0.13, 0])

        let collar = SCNCone(topRadius: 0.052, bottomRadius: 0.178, height: 0.085)
        let collarMat = lit(navyDeep, blinn: true, specular: UIColor(white: 0.3, alpha: 1))
        collarMat.isDoubleSided = true
        addPart(chest, collar, collarMat, at: [0, 0.094, 0], scale: [1, 1, 0.86], outline: true, outlineScale: 1.04)

        // White trim on the collar edge
        let trim = SCNTorus(ringRadius: 0.170, pipeRadius: 0.009)
        addPart(chest, trim, lit(UIColor(hex: 0xE8F6FF), blinn: false),
                at: [0, 0.054, 0], scale: [1, 1, 0.86], outline: false)

        // Amber bow
        addBall(chest, half: [0.028, 0.026, 0.020], color: ribbon, at: [0, 0.018, 0.100], outline: true)
        addBall(chest, half: [0.050, 0.032, 0.018], color: ribbon, at: [-0.052, 0.022, 0.090], euler: Vec3(0, 20, -16), outline: true)
        addBall(chest, half: [0.050, 0.032, 0.018], color: ribbon, at: [0.052, 0.022, 0.090], euler: Vec3(0, -20, 16), outline: true)
        let ribbonMat = lit(ribbon, emission: UIColor(hex: 0x3A2200))
        let ribbonGeo = SCNCapsule(capRadius: 0.013, height: 0.10)
        addPart(chest, ribbonGeo, ribbonMat, at: [-0.03, -0.035, 0.098], euler: Vec3(12, 0, 18), outline: true, outlineScale: 1.1)
        addPart(chest, ribbonGeo, ribbonMat, at: [0.03, -0.035, 0.098], euler: Vec3(12, 0, -18), outline: true, outlineScale: 1.1)

        // Neck
        let neck = joint(BoneName.neck, parent: chest, at: [0, 0.115, 0])
        let neckGeo = SCNCylinder(radius: 0.036, height: 0.09)
        addPart(neck, neckGeo, lit(skin, emission: skinWarm), at: [0, 0.03, 0], outline: true, outlineScale: 1.08)

        // Head joint + face anchor
        let head = joint(BoneName.head, parent: neck, at: [0, 0.06, 0])
        faceAnchor.simdPosition = SIMD3<Float>(0, 0.225, 0)
        head.addChildNode(faceAnchor)
    }

    // MARK: Legs

    private func buildLegs() {
        for sign in [-1.0, 1.0] {
            let isLeft = sign > 0
            let legName = isLeft ? BoneName.leftLeg : BoneName.rightLeg
            let kneeName = isLeft ? BoneName.leftKnee : BoneName.rightKnee
            let ankleName = isLeft ? BoneName.leftAnkle : BoneName.rightAnkle
            let x = Float(sign) * 0.078

            // Thigh
            let thigh = joint(legName, parent: center, at: [x, 0.585, 0])
            let thighGeo = SCNCapsule(capRadius: 0.060, height: 0.29)
            addPart(thigh, thighGeo, lit(skin, emission: skinWarm), at: [0, -0.125, 0], outline: true, outlineScale: 1.07)

            // Sock (calf)
            let calf = joint(kneeName, parent: thigh, at: [0, -0.25, 0])
            let calfGeo = SCNCapsule(capRadius: 0.057, height: 0.28)
            addPart(calf, calfGeo, lit(white, emission: UIColor(hex: 0x2B2A3A)), at: [0, -0.10, 0], outline: true, outlineScale: 1.07)

            // Sock top stripe
            let stripe = SCNTorus(ringRadius: 0.060, pipeRadius: 0.012)
            addPart(calf, stripe, lit(UIColor(hex: 0x5FE0E8), emission: UIColor(hex: 0x1B4E58), blinn: true), at: [0, -0.012, 0], outline: false)

            // Shoe
            let ankle = joint(ankleName, parent: calf, at: [0, -0.235, 0])
            let shoe = SCNCapsule(capRadius: 0.050, height: 0.165)
            addPart(ankle, shoe, lit(navyDeep, blinn: true, specular: UIColor(white: 0.4, alpha: 1)),
                    at: [0, -0.035, 0.035], euler: Vec3(90, 0, 0), outline: true, outlineScale: 1.07)
            // Shoe accent
            let button = SCNSphere(radius: 0.018)
            addPart(ankle, button, lit(UIColor(hex: 0xFFD36E), emission: UIColor(hex: 0x4A3200), blinn: true),
                    at: [0, 0.0, 0.075], outline: false)
        }
    }

    // MARK: Arms

    private func buildArms() {
        guard let chest = joints[BoneName.upperBody2] else { return }
        for sign in [-1.0, 1.0] {
            let isLeft = sign > 0
            let armName = isLeft ? BoneName.leftArm : BoneName.rightArm
            let elbowName = isLeft ? BoneName.leftElbow : BoneName.rightElbow
            let wristName = isLeft ? BoneName.leftWrist : BoneName.rightWrist
            let restZ = isLeft ? 14.0 : -14.0

            // Upper arm
            let arm = joint(armName, parent: chest, at: [Float(sign) * 0.155, 0.055, 0], euler: Vec3(0, 0, restZ))
            let armGeo = SCNCapsule(capRadius: 0.046, height: 0.21)
            addPart(arm, armGeo, lit(skin, emission: skinWarm), at: [0, -0.105, 0], outline: true, outlineScale: 1.08)

            // Puff sleeve
            let sleeve = SCNSphere(radius: 0.092)
            addPart(arm, sleeve, lit(white, emission: UIColor(hex: 0x2B2A3A)),
                    at: [0, 0.0, 0], scale: [1.02, 0.92, 1.02], outline: true, outlineScale: 1.05)
            let cuff = SCNTorus(ringRadius: 0.066, pipeRadius: 0.014)
            addPart(arm, cuff, lit(navy, blinn: true), at: [0, -0.075, 0], outline: false)

            // Forearm (teal arm warmer)
            let elbow = joint(elbowName, parent: arm, at: [0, -0.18, 0])
            let forearmGeo = SCNCapsule(capRadius: 0.043, height: 0.19)
            addPart(elbow, forearmGeo, lit(UIColor(hex: 0x4E5CC4), emission: UIColor(hex: 0x14183F), blinn: true),
                    at: [0, -0.085, 0], outline: true, outlineScale: 1.08)
            let elbowTrim = SCNTorus(ringRadius: 0.050, pipeRadius: 0.012)
            addPart(elbow, elbowTrim, lit(UIColor(hex: 0x7CF0F4), emission: UIColor(hex: 0x1C4D55), blinn: true),
                    at: [0, -0.015, 0], outline: false)
            let wristTrim = SCNTorus(ringRadius: 0.042, pipeRadius: 0.011)
            addPart(elbow, wristTrim, lit(UIColor(hex: 0xE8F6FF)), at: [0, -0.165, 0], outline: false)

            // Hand
            let wrist = joint(wristName, parent: elbow, at: [0, -0.175, 0])
            let hand = SCNSphere(radius: 0.052)
            addPart(wrist, hand, lit(skin, emission: skinWarm), at: [0, -0.025, 0.005],
                    scale: [0.92, 1.05, 0.82], outline: true, outlineScale: 1.09)
            let thumb = SCNSphere(radius: 0.020)
            addPart(wrist, thumb, lit(skin, emission: skinWarm), at: [Float(-sign) * 0.038, -0.020, 0.030], outline: true, outlineScale: 1.1)
        }
    }

    // MARK: Head & face

    private func buildHead() {
        // Face
        let headGeo = SCNSphere(radius: 0.235)
        headGeo.segmentCount = 48
        addPart(faceAnchor, headGeo, lit(skin, emission: skinWarm), at: [0, 0, 0], scale: [1.0, 0.96, 0.94], outline: true, outlineScale: 1.035)

        // Ears
        let earGeo = SCNSphere(radius: 0.048)
        for sign in [-1.0, 1.0] {
            addPart(faceAnchor, earGeo, lit(skin, emission: skinWarm), at: [Float(sign) * 0.226, -0.012, 0.0],
                    scale: [0.55, 1.0, 0.75], outline: true, outlineScale: 1.06)
        }

        // Eyes
        for sign in [-1.0, 1.0] {
            let container = SCNNode()
            container.simdPosition = SIMD3<Float>(Float(sign) * 0.082, 0.008, 0.200)
            faceAnchor.addChildNode(container)

            addBall(container, half: [0.058, 0.080, 0.012], color: eyeDark, at: [0, 0, 0])
            addBall(container, half: [0.042, 0.062, 0.010], color: eyeLight, at: [0, -0.008, 0.009], emission: eyeLight)
            addBall(container, half: [0.020, 0.034, 0.009], color: eyeDark, at: [0, -0.004, 0.017])
            addBall(container, half: [0.017, 0.019, 0.008], color: .white, at: [-0.018, 0.032, 0.022])
            addBall(container, half: [0.008, 0.009, 0.007], color: .white, at: [0.021, -0.026, 0.022])
            eyeContainers.append(container)

            // Upper lash
            let lashGeo = SCNCapsule(capRadius: 0.0095, height: 0.128)
            let lash = addPart(faceAnchor, lashGeo, glow(navyDeep),
                               at: [Float(sign) * 0.086, 0.094, 0.202],
                               euler: Vec3(0, 0, sign > 0 ? -78 : 78), outline: false)
            lash.simdScale = SIMD3<Float>(1, 1, 0.45)

            // Eyebrow (animated by morphs)
            let browGeo = SCNCapsule(capRadius: 0.007, height: 0.066)
            let brow = addPart(faceAnchor, browGeo, glow(hairDark),
                               at: [Float(sign) * 0.086, 0.130, 0.200],
                               euler: Vec3(0, 0, sign > 0 ? 76 : -76), outline: false)
            brow.simdScale = SIMD3<Float>(1, 1, 0.45)
            brows.append(brow)
        }

        // Blush
        for sign in [-1.0, 1.0] {
            let m = glow(rose)
            m.transparency = 0.2
            let geo = SCNSphere(radius: 1)
            geo.segmentCount = 16
            let node = SCNNode(geometry: geo)
            node.geometry?.materials = [m]
            node.simdPosition = SIMD3<Float>(Float(sign) * 0.132, -0.042, 0.185)
            node.simdScale = SIMD3<Float>(0.048, 0.026, 0.008)
            faceAnchor.addChildNode(node)
            blushMaterials.append(m)
        }

        // Mouth containers
        let mouthPos = SIMD3<Float>(0, -0.088, 0.212)
        mouthNeutral = SCNNode()
        mouthNeutral.simdPosition = mouthPos
        faceAnchor.addChildNode(mouthNeutral)
        addBall(mouthNeutral, half: [0.027, 0.008, 0.010], color: mouthDark)

        mouthSmile = SCNNode()
        mouthSmile.simdPosition = mouthPos
        faceAnchor.addChildNode(mouthSmile)
        addBall(mouthSmile, half: [0.042, 0.028, 0.010], color: mouthDark, at: [0, -0.002, 0])
        addBall(mouthSmile, half: [0.024, 0.012, 0.008], color: tongue, at: [0, -0.014, 0.006])

        mouthOpen = SCNNode()
        mouthOpen.simdPosition = mouthPos
        faceAnchor.addChildNode(mouthOpen)
        addBall(mouthOpen, half: [0.034, 0.048, 0.010], color: mouthDark, at: [0, -0.006, 0])
        addBall(mouthOpen, half: [0.023, 0.022, 0.008], color: tongue, at: [0, -0.030, 0.006])

        mouthO = SCNNode()
        mouthO.simdPosition = mouthPos
        faceAnchor.addChildNode(mouthO)
        addBall(mouthO, half: [0.022, 0.030, 0.010], color: mouthDark)
    }

    // MARK: Hair

    private func buildHair() {
        let hairMat = lit(hair, emission: UIColor(hex: 0x16323D), blinn: true, specular: hairShine)
        let hairDeepMat = lit(hairDeep, emission: UIColor(hex: 0x161B45), blinn: true, specular: hairShine)
        let hairDarkMat = lit(hairDark, emission: UIColor(hex: 0x11142F), blinn: true, specular: hairShine)

        // Hair cap
        let capGeo = SCNSphere(radius: 0.252)
        capGeo.segmentCount = 48
        addPart(faceAnchor, capGeo, hairMat, at: [0, 0.035, -0.048], scale: [1.02, 1.0, 1.0], outline: true, outlineScale: 1.035)

        // Bangs
        for (i, x) in [-0.15, -0.075, 0.0, 0.075, 0.15].enumerated() {
            let fx = Float(x)
            let isCenter = i == 2
            let geo = SCNCapsule(capRadius: 0.040, height: isCenter ? 0.185 : 0.155)
            let y = isCenter ? 0.148 : 0.158 - abs(fx) * 0.18
            let z = 0.186 - abs(fx) * 0.26
            let tilt = Double(-fx * 120.0)
            addPart(faceAnchor, geo, i % 2 == 0 ? hairMat : hairDeepMat,
                    at: [fx, Float(y), Float(z)], euler: Vec3(6, 0, tilt),
                    scale: [1.0, 1.0, 0.62], outline: true, outlineScale: 1.08)
        }

        // Side locks
        for sign in [-1.0, 1.0] {
            let geo = SCNCapsule(capRadius: 0.042, height: 0.30)
            addPart(faceAnchor, geo, hairDeepMat,
                    at: [Float(sign) * 0.214, -0.055, 0.045],
                    euler: Vec3(0, 0, sign * 7), scale: [1, 1, 0.72], outline: true, outlineScale: 1.08)
        }

        // Ahoge
        let ahoge1 = SCNCapsule(capRadius: 0.018, height: 0.15)
        addPart(faceAnchor, ahoge1, hairMat, at: [0.025, 0.30, 0.01], euler: Vec3(10, 0, -34), outline: true, outlineScale: 1.1)
        let ahoge2 = SCNCapsule(capRadius: 0.013, height: 0.10)
        addPart(faceAnchor, ahoge2, hairDeepMat, at: [-0.02, 0.30, 0.005], euler: Vec3(8, 0, 24), outline: true, outlineScale: 1.1)

        // Twin tails (hair joints)
        for sign in [-1.0, 1.0] {
            let isLeft = sign > 0
            let name = isLeft ? BoneName.hairLeft : BoneName.hairRight
            let j = joint(name, parent: faceAnchor, at: [Float(sign) * 0.196, 0.165, -0.040])

            // Hair tie
            let tie = SCNSphere(radius: 0.055)
            addPart(j, tie, lit(ribbon, emission: UIColor(hex: 0x3A2200), blinn: true),
                    at: [0, 0, 0], scale: [1.0, 0.82, 1.0], outline: true, outlineScale: 1.08)
            let tieDot = SCNSphere(radius: 0.026)
            addPart(j, tieDot, lit(UIColor(hex: 0x7CF0F4), emission: UIColor(hex: 0x1C4D55), blinn: true),
                    at: [Float(sign) * 0.040, 0.010, 0.035], outline: false)

            // Tail segments
            let s1 = SCNCapsule(capRadius: 0.068, height: 0.31)
            addPart(j, s1, hairMat, at: [Float(sign) * 0.050, -0.13, 0], euler: Vec3(0, 0, sign * 22), outline: true, outlineScale: 1.06)
            let s2 = SCNCapsule(capRadius: 0.060, height: 0.31)
            addPart(j, s2, hairDeepMat, at: [Float(sign) * 0.140, -0.345, 0], euler: Vec3(0, 0, sign * 6), outline: true, outlineScale: 1.06)
            let s3 = SCNCapsule(capRadius: 0.050, height: 0.29)
            addPart(j, s3, hairDarkMat, at: [Float(sign) * 0.188, -0.565, 0], euler: Vec3(0, 0, sign * -6), outline: true, outlineScale: 1.06)
            let tip = SCNSphere(radius: 0.052)
            addPart(j, tip, hairDarkMat, at: [Float(sign) * 0.198, -0.712, 0], scale: [0.72, 1.25, 0.72], outline: true, outlineScale: 1.07)
        }

        // Whale-fluke hair clip on the left bang
        let clip1 = SCNSphere(radius: 0.052)
        addPart(faceAnchor, clip1, lit(UIColor(hex: 0x5FE0E8), emission: UIColor(hex: 0x15454F), blinn: true),
                at: [0.176, 0.178, 0.128], scale: [0.9, 0.52, 0.28], euler: Vec3(0, -20, 22), outline: true, outlineScale: 1.08)
        let clip2 = SCNSphere(radius: 0.036)
        addPart(faceAnchor, clip2, lit(UIColor(hex: 0xB8F6FF), emission: UIColor(hex: 0x1E5560), blinn: true),
                at: [0.208, 0.198, 0.118], scale: [0.9, 0.55, 0.28], euler: Vec3(0, -20, -30), outline: true, outlineScale: 1.08)
    }

    // MARK: Whale tail

    private func buildTail() {
        let m1 = lit(tailRoot, emission: UIColor(hex: 0x123744), blinn: true, specular: UIColor(white: 0.7, alpha: 1))
        let m2 = lit(tailMid, emission: UIColor(hex: 0x0F2E42), blinn: true, specular: UIColor(white: 0.7, alpha: 1))
        let m3 = lit(tailTip, emission: UIColor(hex: 0x0C2240), blinn: true, specular: UIColor(white: 0.7, alpha: 1))

        let t1 = joint(BoneName.tail1, parent: center, at: [0, 0.645, -0.115], euler: Vec3(26, 0, 0))
        let g1 = SCNCapsule(capRadius: 0.056, height: 0.27)
        addPart(t1, g1, m1, at: [0, 0, -0.105], euler: Vec3(-90, 0, 0), outline: true, outlineScale: 1.07)

        let t2 = joint(BoneName.tail2, parent: t1, at: [0, 0, -0.205], euler: Vec3(-28, 0, 0))
        let g2 = SCNCapsule(capRadius: 0.046, height: 0.23)
        addPart(t2, g2, m2, at: [0, 0, -0.085], euler: Vec3(-90, 0, 0), outline: true, outlineScale: 1.08)

        let t3 = joint(BoneName.tail3, parent: t2, at: [0, 0, -0.165], euler: Vec3(-22, 0, 0))
        let ridge = SCNCapsule(capRadius: 0.034, height: 0.14)
        addPart(t3, ridge, m3, at: [0, 0, -0.045], euler: Vec3(-90, 0, 0), outline: true, outlineScale: 1.09)
        let flukeGeo = SCNSphere(radius: 0.060)
        for sign in [-1.0, 1.0] {
            addPart(t3, flukeGeo, m3,
                    at: [Float(sign) * 0.058, 0, -0.095],
                    euler: Vec3(0, sign * -22, 0),
                    scale: [1.45, 0.24, 0.85], outline: true, outlineScale: 1.12)
        }
    }

    // MARK: Markers

    private func buildMarkers() {
        for (name, node) in joints {
            let geo = SCNSphere(radius: 0.024)
            geo.segmentCount = 12
            let marker = SCNNode(geometry: geo)
            marker.geometry?.materials = [markerNormal]
            marker.renderingOrder = 60
            marker.castsShadow = false
            marker.isHidden = true
            node.addChildNode(marker)
            markers[name] = marker
        }
    }

    // MARK: Public controls

    func setOutlineVisible(_ visible: Bool) {
        outlineNodes.forEach { $0.isHidden = !visible }
    }

    func setBoneMarkers(visible: Bool, selected: String?) {
        for (name, marker) in markers {
            marker.isHidden = !visible
            marker.geometry?.materials = [name == selected ? markerSelected : markerNormal]
            marker.simdScale = name == selected ? SIMD3<Float>(repeating: 1.7) : SIMD3<Float>(repeating: 1)
        }
    }

    func applyMorphs(_ values: [String: Double]) {
        let blink = values[MorphName.blink] ?? 0
        let smile = values[MorphName.smile] ?? 0
        let open = values[MorphName.open] ?? 0
        let angry = values[MorphName.angry] ?? 0
        let surprise = values[MorphName.surprise] ?? 0
        let shy = values[MorphName.shy] ?? 0

        // Eyes: blink squashes them, a smile squints them, surprise widens them.
        let eyeOpen = max(0.05, (1.0 - 0.93 * blink) * (1.0 - 0.28 * smile) * (1.0 + 0.10 * surprise))
        for eye in eyeContainers {
            eye.simdScale = SIMD3<Float>(1, Float(eyeOpen), 1)
        }

        // Eyebrows
        for (i, brow) in brows.enumerated() {
            let sign: Double = i == 0 ? -1.0 : 1.0
            let base: Double = sign > 0 ? 76.0 : -76.0
            let angle = base + sign * 18.0 * angry - sign * 6.0 * surprise
            let y = 0.130 + 0.022 * surprise - 0.012 * angry
            brow.simdPosition = SIMD3<Float>(Float(sign * 0.086), Float(y), 0.200)
            brow.simdOrientation = simd_quatf(Quat(eulerDegrees: Vec3(0, 0, angle)))
        }

        // Blush
        let blush = min(1.0, 0.10 + 0.62 * shy + 0.20 * smile)
        for m in blushMaterials {
            m.transparency = CGFloat(blush)
        }

        // Mouth: pick one of four shapes
        mouthNeutral.isHidden = true
        mouthSmile.isHidden = true
        mouthOpen.isHidden = true
        mouthO.isHidden = true

        if surprise > 0.45 {
            mouthO.isHidden = false
            let s = Float(0.8 + 0.5 * surprise)
            mouthO.simdScale = SIMD3<Float>(s, s, 1)
        } else if open > 0.22 {
            mouthOpen.isHidden = false
            mouthOpen.simdScale = SIMD3<Float>(Float(0.8 + 0.45 * open), Float(0.55 + 0.9 * open), 1)
        } else if smile > 0.30 {
            mouthSmile.isHidden = false
            mouthSmile.simdScale = SIMD3<Float>(Float(0.75 + 0.45 * smile), Float(0.55 + 0.9 * smile), 1)
        } else {
            mouthNeutral.isHidden = false
            mouthNeutral.simdScale = SIMD3<Float>(Float(0.9 + 0.2 * smile), 1, 1)
        }
    }

    // MARK: Pleated skirt geometry

    static func pleatedSkirtGeometry(topRadius: Float, bottomRadius: Float, height: Float, pleats: Int, depth: Float) -> SCNGeometry {
        let segments = pleats * 2
        var vertices: [SCNVector3] = []
        var uvs: [CGPoint] = []
        for i in 0...segments {
            let angle = Float(i) / Float(segments) * Float.pi * 2
            let isRidge = i % 2 == 1
            let topR = topRadius * (isRidge ? 1.012 : 1.0)
            let bottomR = bottomRadius + (isRidge ? depth : 0)
            let cy = isRidge ? Float(0.008) : 0
            vertices.append(SCNVector3(topR * cos(angle), 0, topR * sin(angle)))
            vertices.append(SCNVector3(bottomR * cos(angle), -height + cy, bottomR * sin(angle)))
            uvs.append(CGPoint(x: CGFloat(i) / CGFloat(segments), y: 1))
            uvs.append(CGPoint(x: CGFloat(i) / CGFloat(segments), y: 0))
        }
        var indices: [Int32] = []
        for i in 0..<segments {
            let t0 = Int32(i * 2)
            let b0 = Int32(i * 2 + 1)
            let t1 = Int32((i + 1) * 2)
            let b1 = Int32((i + 1) * 2 + 1)
            indices.append(contentsOf: [t0, b0, t1, t1, b0, b1])
        }
        // Normals: accumulate face normals and keep them pointing outward.
        var normals = [SIMD3<Float>](repeating: .zero, count: vertices.count)
        func pos(_ idx: Int32) -> SIMD3<Float> {
            let v = vertices[Int(idx)]
            return SIMD3<Float>(Float(v.x), Float(v.y), Float(v.z))
        }
        var k = 0
        while k + 2 < indices.count {
            let ia = indices[k], ib = indices[k + 1], ic = indices[k + 2]
            k += 3
            let a = pos(ia), b = pos(ib), c = pos(ic)
            var n = simd_cross(b - a, c - a)
            let center = (a + b + c) / 3
            let radial = SIMD3<Float>(center.x, 0, center.z)
            if simd_dot(n, radial) < 0 { n = -n }
            normals[Int(ia)] += n
            normals[Int(ib)] += n
            normals[Int(ic)] += n
        }
        let normalVectors: [SCNVector3] = normals.map { n in
            let len = max(0.0001, simd_length(n))
            return SCNVector3(n.x / len, n.y / len, n.z / len)
        }
        let sources = [
            SCNGeometrySource(vertices: vertices),
            SCNGeometrySource(normals: normalVectors),
            SCNGeometrySource(textureCoordinates: uvs)
        ]
        let element = SCNGeometryElement(indices: indices, primitiveType: .triangles)
        return SCNGeometry(sources: sources, elements: [element])
    }
}
