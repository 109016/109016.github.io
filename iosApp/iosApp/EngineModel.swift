import Foundation
import Engine

/// 把引擎自检结果缓存起来，供各页面读取（SwiftUI 刷新只算一次）。
final class EngineModel: ObservableObject {
    let version: String
    let stage: String
    let upstream: String
    let mathTest: String
    let meshTest: String
    let physicsTest: String
    let formatTest: String

    init() {
        version = EngineFacade.shared.version()
        stage = EngineFacade.shared.stage()
        upstream = EngineFacade.shared.upstream()
        mathTest = EngineFacade.shared.selfTest()
        meshTest = EngineFacade.shared.selfTestMesh()
        physicsTest = EngineFacade.shared.selfTestPhysics()
        formatTest = EngineFacade.shared.selfTestFormat()
    }
}
