import org.jetbrains.kotlin.gradle.plugin.mpp.KotlinNativeTarget

plugins {
    kotlin("multiplatform")
}

kotlin {
    iosArm64()
    iosSimulatorArm64()

    targets.withType<KotlinNativeTarget>().all {
        binaries.framework {
            baseName = "Engine"
            isStatic = true
        }
    }

    sourceSets {
        val commonMain by getting {
            // 上游引擎源码整包拷入 commonMain。尚未完成平台替换的包暂时排除在编译之外，
            // 迁移顺序与逐包清单见 docs/PORTING.md。
            kotlin.srcDir("src/commonMain/kotlin")
            kotlin.exclude(
                // ---- 尚未迁移（含 java.* / android.*，或依赖未迁移的包）----
                "com/lumi/mmd/engine/control/**",
                "com/lumi/mmd/engine/format/**",
                "com/lumi/mmd/engine/fx/**",
                "com/lumi/mmd/engine/image/**",
                "com/lumi/mmd/engine/mcp/**",
                "com/lumi/mmd/engine/render/**",
                "com/lumi/mmd/engine/scene/**",
                "com/lumi/mmd/engine/script/**",
                // anim 里依赖 format.VmdReader（Shift-JIS / GBK 名称归一化）的两个文件，等 format 迁移后再加入
                "com/lumi/mmd/engine/anim/MotionBinding.kt",
                "com/lumi/mmd/engine/anim/MotionClip.kt",
                // util 里只有 PrimitiveLists（IntList / FloatList / LongIntMap）是平台无关的，
                // 其余文件依赖 java.nio.Charset / 流式 IO，等平台文本编解码方案落地后再加入
                "com/lumi/mmd/engine/util/Base64Lite.kt",
                "com/lumi/mmd/engine/util/BinaryReader.kt",
                "com/lumi/mmd/engine/util/BinaryWriter.kt",
                "com/lumi/mmd/engine/util/Json.kt",
                "com/lumi/mmd/engine/util/Log.kt",
                "com/lumi/mmd/engine/util/Memory.kt",
                "com/lumi/mmd/engine/util/TextCodec.kt",
                "com/lumi/mmd/engine/util/Zstd.kt"
            )
        }
    }
}
