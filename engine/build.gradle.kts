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
                // ---- 尚未迁移（含 android.* / 文件 IO / 流式 IO，或依赖未迁移的包）----
                "com/lumi/mmd/engine/control/**",
                "com/lumi/mmd/engine/fx/**",
                "com/lumi/mmd/engine/image/**",
                "com/lumi/mmd/engine/mcp/**",
                "com/lumi/mmd/engine/render/**",
                "com/lumi/mmd/engine/scene/**",
                "com/lumi/mmd/engine/script/**",
                // format 里已迁移：PMX / PMD / VMD / VPD 与 MeshBuilder；其余格式仍依赖 java.io.File 等文件 IO
                "com/lumi/mmd/engine/format/BlendFile.kt",
                "com/lumi/mmd/engine/format/BlendReader.kt",
                "com/lumi/mmd/engine/format/FbxReader.kt",
                "com/lumi/mmd/engine/format/GltfReader.kt",
                "com/lumi/mmd/engine/format/ModelLoader.kt",
                "com/lumi/mmd/engine/format/ModelRefs.kt",
                "com/lumi/mmd/engine/format/ObjReader.kt",
                "com/lumi/mmd/engine/format/PmxFileSaver.kt",
                "com/lumi/mmd/engine/format/StlPlyReader.kt",
                "com/lumi/mmd/engine/format/XReader.kt",
                // util 里文本编解码 / 二进制读写已迁移；流式 IO 与内存探测仍依赖 java.*
                "com/lumi/mmd/engine/util/Log.kt",
                "com/lumi/mmd/engine/util/Memory.kt",
                "com/lumi/mmd/engine/util/Zstd.kt"
            )
        }
    }
}
