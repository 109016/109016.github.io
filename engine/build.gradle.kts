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
                "com/lumi/mmd/engine/anim/**",
                "com/lumi/mmd/engine/control/**",
                "com/lumi/mmd/engine/format/**",
                "com/lumi/mmd/engine/fx/**",
                "com/lumi/mmd/engine/image/**",
                "com/lumi/mmd/engine/mcp/**",
                "com/lumi/mmd/engine/mesh/**",
                "com/lumi/mmd/engine/model/**",
                "com/lumi/mmd/engine/physics/**",
                "com/lumi/mmd/engine/render/**",
                "com/lumi/mmd/engine/scene/**",
                "com/lumi/mmd/engine/script/**",
                "com/lumi/mmd/engine/util/**"
            )
        }
        val iosMain by getting
    }
}
