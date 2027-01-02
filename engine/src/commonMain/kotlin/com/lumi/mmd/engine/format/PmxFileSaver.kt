package com.lumi.mmd.engine.format

import com.lumi.mmd.engine.model.ModelData
import java.io.File

/**
 * 把 [ModelData] 写成 PMX 文件（需要 java.io.File，因此与跨平台的 [PmxWriter.write] 分开放，
 * iOS 端待接入文件层后再迁移）。
 */
object PmxFileSaver {
    /**
     * 写到文件。内嵌贴图（glTF 等）会另存到同目录的 `<文件名>_tex/` 里。
     * @param bakeScale 把这个倍率烘进顶点 / 骨骼坐标（非 MMD 格式换算单位用）
     */
    fun save(model: ModelData, file: File, bakeScale: Float = 1f) {
        val dir = file.parentFile ?: File(".")
        dir.mkdirs()
        val textures = ArrayList<String>(model.textures.size)
        var texDir: File? = null
        val baseDir = model.baseDir
        for ((i, t) in model.textures.withIndex()) {
            val bytes = t.embedded
            if (bytes != null) {
                val td = texDir ?: File(dir, file.nameWithoutExtension + "_tex").also { it.mkdirs(); texDir = it }
                val ext = sniffExt(bytes)
                val name = "tex$i.$ext"
                try { File(td, name).writeBytes(bytes) } catch (_: Exception) {}
                textures.add(td.name + "\\" + name)
            } else {
                var path = t.path
                // 模型换了目录：贴图引用改成相对新位置的路径（同一个存储卷内）
                if (baseDir != null && File(baseDir).absoluteFile != dir.absoluteFile) {
                    val src = File(baseDir, path.replace('\\', '/'))
                    val rel = try { src.absoluteFile.relativeToOrNull(dir.absoluteFile)?.path } catch (_: Exception) { null }
                    if (rel != null) path = rel
                }
                textures.add(path.replace('/', '\\'))
            }
        }
        file.writeBytes(PmxWriter.write(model, textures, bakeScale))
    }

    private fun sniffExt(b: ByteArray): String = when {
        b.size > 3 && b[0] == 0x89.toByte() && b[1] == 'P'.code.toByte() -> "png"
        b.size > 2 && b[0] == 0xFF.toByte() && b[1] == 0xD8.toByte() -> "jpg"
        b.size > 1 && b[0] == 'B'.code.toByte() && b[1] == 'M'.code.toByte() -> "bmp"
        b.size > 3 && b[0] == 'D'.code.toByte() && b[1] == 'D'.code.toByte() && b[2] == 'S'.code.toByte() -> "dds"
        b.size > 11 && b[8] == 'W'.code.toByte() && b[9] == 'E'.code.toByte() -> "webp"
        else -> "png"
    }
}
