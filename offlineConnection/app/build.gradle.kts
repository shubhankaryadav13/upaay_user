plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
}

android {
    namespace = "com.example.offlineconnection"
    compileSdk = 36

    defaultConfig {
        applicationId = "com.example.offlineconnection"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }
    kotlinOptions {
        jvmTarget = "11"
    }
    buildFeatures {
        viewBinding = true
    }
}

dependencies {

    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.appcompat)
    implementation(libs.material)
    implementation(libs.androidx.activity)
    implementation(libs.androidx.constraintlayout)
    implementation("net.sourceforge.jtds:jtds:1.3.1")
    implementation(fileTree(mapOf(
        "dir" to "D:\\Projects\\Upaay\\offlineConnection\\app\\libs",
        "include" to listOf("*.aar", "*.jar")
    )))
    implementation("com.microsoft.sqlserver:mssql-jdbc:12.6.1.jre8")
    implementation("androidx.recyclerview:recyclerview:1.3.2")       // grid/table UI
// driver for Android
    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)
}