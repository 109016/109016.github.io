import SceneKit
import UIKit
import simd

/// Everything around the character: gradient sky, glowing stage, grid, particles, lights and camera.
final class StageSet {

    let root = SCNNode()
    let cameraNode = SCNNode()
    let camera = SCNCamera()

    private let background = SCNNode()
    private let floorNode = SCNNode()
    private let pedestal = SCNNode()
    private let pedestalMat = SCNMaterial()
    private let ringMat = SCNMaterial()
    private let ringInnerMat = SCNMaterial()
    private let floorMat = SCNMaterial()
    private let gridNode = SCNNode()
    private let gridMat = SCNMaterial()

    private let keyLight = SCNNode()
    private let fillLight = SCNNode()
    private let rimLight = SCNNode()
    private let ambientLight = SCNNode()

    private let particleRoot = SCNNode()
    private var particles: [SCNNode] = []
    private var particleSeeds: [(x: Float, z: Float, speed: Float, phase: Float, sway: Float)] = []

    private var bgCache: [StageStyle: UIImage] = [:]
    private var lastStageStyle: StageStyle?
    private var lastLightStyle: LightStyle?

    // MARK: Init

    init() {
        root.name = "stageSet"
        buildBackground()
        buildFloor()
        buildGrid()
        buildParticles()
        buildLights()
        buildCamera()
    }

    // MARK: Build

    private func buildBackground() {
        let geo = SCNSphere(radius: 45)
        geo.segmentCount = 24
        let mat = SCNMaterial()
        mat.lightingModel = .constant
        mat.diffuse.contents = GradientImage.vertical(top: UIColor(hex: 0x1D1847), bottom: UIColor(hex: 0x7461E8))
        mat.cullMode = .front
        mat.writesToDepthBuffer = false
        mat.readsFromDepthBuffer = false
        geo.materials = [mat]
        background.geometry = geo
        background.renderingOrder = -100
        background.castsShadow = false
        root.addChildNode(background)
    }

    private func buildFloor() {
        // Infinite reflective-ish floor that receives the character's shadow
        let floor = SCNFloor()
        floor.reflectivity = 0.05
        floor.reflectionFalloffStart = 0.5
        floor.reflectionFalloffEnd = 4.0
        floorMat.lightingModel = .lambert
        floorMat.diffuse.contents = UIColor(hex: 0x2B2460)
        floorMat.emission.contents = UIColor(hex: 0x0B0820)
        floor.materials = [floorMat]
        floorNode.geometry = floor
        floorNode.simdPosition = SIMD3<Float>(0, 0.0, 0)
        root.addChildNode(floorNode)

        // Pedestal
        let disk = SCNCylinder(radius: 1.26, height: 0.05)
        pedestalMat.lightingModel = .lambert
        pedestalMat.diffuse.contents = UIColor(hex: 0xF0EBFF)
        pedestalMat.emission.contents = UIColor(hex: 0x3B365C)
        disk.materials = [pedestalMat]
        let diskNode = SCNNode(geometry: disk)
        diskNode.simdPosition = SIMD3<Float>(0, -0.005, 0)
        diskNode.castsShadow = false
        pedestal.addChildNode(diskNode)

        // Accent rings
        let outer = SCNTorus(ringRadius: 1.26, pipeRadius: 0.016)
        ringMat.lightingModel = .constant
        ringMat.diffuse.contents = UIColor(hex: 0x8FF4FF)
        ringMat.emission.contents = UIColor(hex: 0x8FF4FF)
        outer.materials = [ringMat]
        let outerNode = SCNNode(geometry: outer)
        outerNode.simdPosition = SIMD3<Float>(0, 0.022, 0)
        outerNode.castsShadow = false
        pedestal.addChildNode(outerNode)

        let inner = SCNTorus(ringRadius: 0.86, pipeRadius: 0.008)
        ringInnerMat.lightingModel = .constant
        ringInnerMat.diffuse.contents = UIColor(white: 1, alpha: 0.5)
        inner.materials = [ringInnerMat]
        let innerNode = SCNNode(geometry: inner)
        innerNode.simdPosition = SIMD3<Float>(0, 0.023, 0)
        innerNode.castsShadow = false
        pedestal.addChildNode(innerNode)

        root.addChildNode(pedestal)
    }

    private func buildGrid() {
        var verts: [SCNVector3] = []
        var indices: [Int32] = []

        func addLine(_ ax: Float, _ az: Float, _ bx: Float, _ bz: Float) {
            let i = Int32(verts.count)
            verts.append(SCNVector3(ax, 0.009, az))
            verts.append(SCNVector3(bx, 0.009, bz))
            indices.append(contentsOf: [i, i + 1])
        }

        let radii: [Float] = [1.55, 1.85, 2.15, 2.45, 2.75, 3.1]
        for radius in radii {
            let segments = 64
            for s in 0..<segments {
                let a0 = Float(s) / Float(segments) * Float.pi * 2
                let a1 = Float(s + 1) / Float(segments) * Float.pi * 2
                addLine(radius * cos(a0), radius * sin(a0), radius * cos(a1), radius * sin(a1))
            }
        }
        for r in 0..<16 {
            let a = Float(r) / 16 * Float.pi * 2
            addLine(1.32 * cos(a), 1.32 * sin(a), 3.15 * cos(a), 3.15 * sin(a))
        }

        let source = SCNGeometrySource(vertices: verts)
        let element = SCNGeometryElement(indices: indices, primitiveType: .line)
        let geo = SCNGeometry(sources: [source], elements: [element])
        gridMat.lightingModel = .constant
        gridMat.diffuse.contents = UIColor(white: 1, alpha: 0.5)
        gridMat.blendMode = .alpha
        gridMat.writesToDepthBuffer = false
        geo.materials = [gridMat]
        gridNode.geometry = geo
        gridNode.castsShadow = false
        root.addChildNode(gridNode)
    }

    private func buildParticles() {
        particleRoot.name = "particles"
        root.addChildNode(particleRoot)
        let geo = SCNSphere(radius: 1)
        geo.segmentCount = 10

        var rng = SystemRandomNumberGenerator()
        for i in 0..<26 {
            let isAccent = i % 3 == 0
            let mat = SCNMaterial()
            mat.lightingModel = .constant
            let color = isAccent ? UIColor(hex: 0x8FF4FF) : UIColor(hex: 0xF3ECFF)
            mat.diffuse.contents = color
            mat.emission.contents = color
            mat.writesToDepthBuffer = false
            mat.readsFromDepthBuffer = true
            geo.materials = [mat] // NOTE: shared geometry is replaced per node below
            let g = geo.copy() as! SCNGeometry
            g.materials = [mat]
            let node = SCNNode(geometry: g)
            let size = Float.random(in: 0.014...0.040, using: &rng)
            node.simdScale = SIMD3<Float>(repeating: size)
            node.castsShadow = false
            node.renderingOrder = 5
            particleRoot.addChildNode(node)
            particles.append(node)
            particleSeeds.append((
                x: Float.random(in: -2.0...2.0, using: &rng),
                z: Float.random(in: -2.6...1.2, using: &rng),
                speed: Float.random(in: 0.10...0.26, using: &rng),
                phase: Float.random(in: 0...6.28, using: &rng),
                sway: Float.random(in: 0.12...0.42, using: &rng)
            ))
        }
    }

    private func buildLights() {
        ambientLight.light = SCNLight()
        ambientLight.light?.type = .ambient
        ambientLight.light?.color = UIColor(hex: 0xC3B4FF)
        ambientLight.light?.intensity = 380
        root.addChildNode(ambientLight)

        keyLight.light = SCNLight()
        keyLight.light?.type = .directional
        keyLight.light?.color = UIColor(hex: 0xFFF1E2)
        keyLight.light?.intensity = 900
        keyLight.light?.castsShadow = true
        keyLight.light?.shadowColor = UIColor(white: 0.05, alpha: 0.42)
        keyLight.light?.shadowRadius = 6
        keyLight.light?.shadowSampleCount = 8
        keyLight.light?.shadowMapSize = CGSize(width: 2048, height: 2048)
        keyLight.light?.automaticallyAdjustsShadowProjection = true
        keyLight.light?.maximumShadowDistance = 12
        keyLight.simdPosition = SIMD3<Float>(2.2, 3.4, 3.0)
        keyLight.look(at: SCNVector3(0, 0.8, 0))
        root.addChildNode(keyLight)

        fillLight.light = SCNLight()
        fillLight.light?.type = .directional
        fillLight.light?.color = UIColor(hex: 0xC9B6FF)
        fillLight.light?.intensity = 300
        fillLight.simdPosition = SIMD3<Float>(-3.0, 1.6, 2.4)
        fillLight.look(at: SCNVector3(0, 0.8, 0))
        root.addChildNode(fillLight)

        rimLight.light = SCNLight()
        rimLight.light?.type = .directional
        rimLight.light?.color = UIColor(hex: 0x86EBFF)
        rimLight.light?.intensity = 650
        rimLight.simdPosition = SIMD3<Float>(-1.4, 2.2, -3.0)
        rimLight.look(at: SCNVector3(0, 0.9, 0))
        root.addChildNode(rimLight)
    }

    private func buildCamera() {
        camera.fieldOfView = 36
        camera.zNear = 0.05
        camera.zFar = 120
        camera.wantsHDR = true
        camera.wantsExposureAdaptation = false
        camera.bloomThreshold = 0.86
        camera.bloomBlurRadius = 14
        camera.bloomIntensity = 0.42
        camera.saturation = 1.06
        camera.contrast = 0.04
        camera.exposureOffset = 0
        cameraNode.camera = camera
        cameraNode.name = "mainCamera"
        root.addChildNode(cameraNode)
    }

    // MARK: Style updates

    func applyStage(_ style: StageStyle) {
        guard lastStageStyle != style else { return }
        lastStageStyle = style
        let p = style.palette

        let image: UIImage
        if let cached = bgCache[style] {
            image = cached
        } else {
            image = GradientImage.vertical(top: p.bgTop, bottom: p.bgBottom)
            bgCache[style] = image
        }
        background.geometry?.firstMaterial?.diffuse.contents = image

        floorMat.diffuse.contents = p.floor
        floorMat.emission.contents = p.isBright ? UIColor(hex: 0x3B3545) : UIColor(hex: 0x0A0820)

        pedestalMat.diffuse.contents = p.pedestal
        pedestalMat.emission.contents = p.isBright ? UIColor(hex: 0x555066) : UIColor(hex: 0x3A355C)

        ringMat.diffuse.contents = p.accent
        ringMat.emission.contents = p.accent

        ringInnerMat.diffuse.contents = UIColor(white: p.isBright ? 0.35 : 1.0, alpha: 0.38)
        gridMat.diffuse.contents = p.grid
    }

    func applyLightStyle(_ style: LightStyle) {
        guard lastLightStyle != style else { return }
        lastLightStyle = style
        let p = style.palette
        keyLight.light?.color = p.key
        fillLight.light?.color = p.fill
        rimLight.light?.color = p.rim
        ambientLight.light?.color = p.ambient
    }

    /// Per-frame light levels and camera look (cheap).
    func applyLook(_ project: Project) {
        let bright = project.stageStyle.palette.isBright
        let level = Float(project.lightIntensity)
        let amb = Float(project.ambient)
        keyLight.light?.intensity = (bright ? 760 : 900) * level
        fillLight.light?.intensity = (bright ? 280 : 300) * level
        rimLight.light?.intensity = (bright ? 380 : 650) * level
        ambientLight.light?.intensity = (bright ? 460 : 360) * amb

        camera.bloomIntensity = CGFloat(max(0, project.bloom))
        camera.exposureOffset = CGFloat(project.exposure)
        camera.saturation = CGFloat(project.saturation)

        gridNode.isHidden = !project.showGrid
        particleRoot.isHidden = !project.showParticles
    }

    func applyCameraPose(_ pose: CameraPose) {
        let yaw = pose.yaw * .pi / 180
        let pitch = pose.pitch * .pi / 180
        let x = sin(yaw) * cos(pitch) * pose.distance
        let y = pose.targetY + sin(pitch) * pose.distance
        let z = cos(yaw) * cos(pitch) * pose.distance
        cameraNode.simdPosition = SIMD3<Float>(Float(x), Float(y), Float(z))
        cameraNode.look(at: SCNVector3(0, Float(pose.targetY), 0))
        camera.fieldOfView = CGFloat(pose.fov)
    }

    func updateParticles(at time: Double) {
        guard !particleRoot.isHidden else { return }
        let t = Float(time)
        for (i, node) in particles.enumerated() {
            let s = particleSeeds[i]
            let height: Float = 3.4
            let y = (s.speed * t + s.phase * 0.3).truncatingRemainder(dividingBy: height)
            let x = s.x + sin(t * 0.45 + s.phase) * s.sway
            let z = s.z + cos(t * 0.38 + s.phase * 1.3) * s.sway * 0.7
            node.simdPosition = SIMD3<Float>(x, y, z)
            let fade = sin(min(1, max(0, y / height)) * Float.pi)
            node.opacity = CGFloat(0.18 + 0.68 * fade)
        }
    }
}
