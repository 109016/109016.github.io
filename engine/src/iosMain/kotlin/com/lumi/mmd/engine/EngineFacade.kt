package com.lumi.mmd.engine

import com.lumi.mmd.engine.math.Mat4
import com.lumi.mmd.engine.math.Quat
import kotlin.math.PI

/**
 * Swift 侧调用引擎的入口（P0 骨架阶段）。
 *
 * Kotlin/Native 会把 object 导出为 Swift 的 `EngineFacade.shared`，
 * `selfTest()` 用来确认 framework 确实被链接并执行了引擎里的 Kotlin 代码
 * （而不是一个空壳）。
 */
object EngineFacade {

    fun version(): String = EngineInfo.VERSION

    fun stage(): String = EngineInfo.STAGE

    fun upstream(): String = EngineInfo.UPSTREAM

    /**
     * 自检：用引擎的 Quat + Mat4 算一次「绕 Z 轴 90° + 平移 (1,2,3)」的矩阵。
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

    private fun f(v: Float): String = ((v * 1000f).toInt() / 1000f).toString()
}
