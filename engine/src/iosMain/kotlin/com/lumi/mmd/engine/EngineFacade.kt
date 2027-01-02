package com.lumi.mmd.engine

import com.lumi.mmd.engine.anim.BoneTrack
import com.lumi.mmd.engine.anim.Motion
import com.lumi.mmd.engine.format.PmxReader
import com.lumi.mmd.engine.format.PmxWriter
import com.lumi.mmd.engine.format.VmdReader
import com.lumi.mmd.engine.format.VmdWriter
import com.lumi.mmd.engine.math.Mat4
import com.lumi.mmd.engine.math.Quat
import com.lumi.mmd.engine.model.BoneData
import com.lumi.mmd.engine.model.MaterialData
import com.lumi.mmd.engine.model.ModelData
import com.lumi.mmd.engine.util.TextCodec
import com.lumi.mmd.engine.mesh.EditMesh
import com.lumi.mmd.engine.mesh.MeshOps
import com.lumi.mmd.engine.mesh.MeshPrimitives
import com.lumi.mmd.engine.physics.PhysicsWorld
import kotlin.math.PI

/**
 * Swift 侧调用引擎的入口。
 *
 * Kotlin/Native 会把 object 导出为 Swift 的 `EngineFacade.shared`。
 * P2 阶段引擎已编入 math / model / anim / mesh / physics / format（PMX / PMD / VMD / VPD）：
 *  - [selfTest]        数学（Quat + Mat4）
 *  - [selfTestMesh]    网格（程序化球体 + 细分）
 *  - [selfTestPhysics] 刚体物理（球体自由落体落到地面）
 *  - [selfTestFormat]  格式解析（PMX / VMD 写出→读回 + Shift-JIS 文本往返）
 * 用来确认 framework 确实链接并执行了引擎里的 Kotlin 代码，而不是一个空壳。
 */
object EngineFacade {

    fun version(): String = EngineInfo.VERSION

    fun stage(): String = EngineInfo.STAGE

    fun upstream(): String = EngineInfo.UPSTREAM

    /**
     * 数学自检：用引擎的 Quat + Mat4 算一次「绕 Z 轴 90° + 平移 (1,2,3)」的矩阵。
     * 预期：m[12..14] = 1,2,3；m00≈0，m01(列主序 m[4])≈-1。
     */
    fun selfTest(): String {
        val q = FloatArray(4)
        Quat.fromAxisAngle(q, 0, 0f, 0f, 1f, (PI / 2.0).toFloat())
        val m = FloatArray(16)
        Mat4.setTR(m, 0, 1f, 2f, 3f, q[0], q[1], q[2], q[3])
        return "translate=(" + f(m[12]) + ", " + f(m[13]) + ", " + f(m[14]) + ")  " +
            "m00=" + f(m[0]) + "  m01=" + f(m[4])
    }

    /**
     * 网格自检：程序化生成一个 16×8 的球体，再整体细分一次。
     * 预期：114 点 / 128 面 → 细分后 450 点 / 640 面。
     */
    fun selfTestMesh(): String {
        val m = EditMesh()
        val faces = MeshPrimitives.sphere(m, 1f, 16, 8)
        val p0 = m.pointCount
        val f0 = m.faceCount
        MeshOps.subdivide(m, faces)
        return "球体 ${p0}点/${f0}面 → 细分 ${m.pointCount}点/${m.faceCount}面"
    }

    /**
     * 物理自检：半径 0.5 的球从 y=5 自由落体，重力 -9.8，模拟 2 秒（120 步）。
     * 预期：落到地面停住，高度收敛到半径 0.5 附近（约 0.496），并产生 1 个接触点。
     */
    fun selfTestPhysics(): String {
        val w = PhysicsWorld()
        w.gravityY = -9.8f
        val b = PhysicsWorld.Body()
        b.shape = PhysicsWorld.SHAPE_SPHERE
        b.radius = 0.5f
        b.invMass = 1f
        b.invIx = 10f
        b.invIy = 10f
        b.invIz = 10f
        b.restitution = 0f
        b.friction = 0.5f
        b.kinematic = false
        b.groupBit = 1
        b.mask = 0xFFFF
        b.setPose(0f, 5f, 0f, 0f, 0f, 0f, 1f)
        w.bodies.add(b)
        w.groundEnabled = true
        w.finalizeSetup()
        var steps = 0
        for (i in 0 until 120) steps += w.step(1f / 60f)
        return "球体从 y=5 落至 y=" + f2(b.py) + "（${steps} 子步，接触 ${w.lastContactCount}）"
    }

    /**
     * 格式自检：用 PmxWriter 写一个最小模型再读回、VmdWriter 写两帧动作再读回，
     * 外加 Shift-JIS 文本往返。验证 PMX / VMD 解析与平台文本编解码在真机上可用。
     * 预期：PMX 读回「テストモデル / 3 点 / 1 面 / 1 骨」，VMD 读回 2 帧、第 2 帧 ty=1.5，SJIS OK。
     */
    fun selfTestFormat(): String {
        val md = ModelData()
        md.name = "テストモデル"
        md.vertexCount = 3
        md.positions = floatArrayOf(0f, 0f, 0f, 1f, 0f, 0f, 0f, 1f, 0f)
        md.normals = floatArrayOf(0f, 0f, -1f, 0f, 0f, -1f, 0f, 0f, -1f)
        md.uvs = floatArrayOf(0f, 0f, 1f, 0f, 0f, 1f)
        md.indices = intArrayOf(0, 1, 2)
        val mat = MaterialData()
        mat.name = "材質A"
        mat.indexOffset = 0
        mat.indexCount = 3
        md.materials.add(mat)
        val bone = BoneData()
        bone.name = "センター"
        bone.position[1] = 1.5f
        md.bones.add(bone)

        val pmx = PmxWriter.write(md)
        val model = PmxReader.read(pmx)

        val motion = Motion()
        val track = BoneTrack("センター", 0)
        track.set(0, 0f, 0f, 0f, 0f, 0f, 0f, 1f)
        track.set(30, 0f, 1.5f, 0f, 0f, 0f, 0f, 1f)
        motion.boneTracks[track.name] = track
        val vmd = VmdWriter.write(motion)
        val back = VmdReader.read(vmd)
        val t = back.boneTracks["センター"]
        val ty = t?.values?.get(8) ?: 0f
        val sjOk = TextCodec.decode(TextCodec.encode("センター", TextCodec.SJIS), cs = TextCodec.SJIS) == "センター"

        return "PMX ${pmx.size}B → ${model.name} ${model.vertexCount}点/${model.indices.size / 3}面/${model.bones.size}骨 · " +
            "VMD ${vmd.size}B → ${t?.count ?: 0}帧/ty=${f2(ty)} · SJIS ${if (sjOk) "OK" else "NG"}"
    }

    private fun f(v: Float): String = ((v * 1000f).toInt() / 1000f).toString()

    private fun f2(v: Float): String = ((v * 100f).toInt() / 100f).toString()
}
