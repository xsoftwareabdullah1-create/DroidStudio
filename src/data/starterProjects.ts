import { AndroidProject, DeviceSpec, ProjectFile } from '../types';

export const STARTER_PROJECTS: AndroidProject[] = [
  {
    id: 'blank_project',
    name: 'My Android App',
    packageName: 'com.example.myapp',
    versionName: '1.0.0',
    versionCode: 1,
    minSdk: 24,
    targetSdk: 35,
    templateType: 'compose_store',
    files: [
      {
        id: 'manifest',
        name: 'AndroidManifest.xml',
        path: 'app/manifests/AndroidManifest.xml',
        extension: 'xml',
        isFolder: false,
        module: 'manifest',
        content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="com.example.myapp">

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="My Android App"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.AppCompat.DayNight.DarkActionBar">
        <activity
            android:name=".MainActivity"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>`
      },
      {
        id: 'main_activity',
        name: 'MainActivity.kt',
        path: 'app/java/com/example/myapp/MainActivity.kt',
        extension: 'kt',
        isFolder: false,
        module: 'app',
        content: `package com.example.myapp

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    Box(
                        modifier = Modifier.fillMaxSize(),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(text = "Hello Android Studio!")
                    }
                }
            }
        }
    }
}`
      },
      {
        id: 'build_gradle_app',
        name: 'build.gradle.kts (Module :app)',
        path: 'app/build.gradle.kts',
        extension: 'kts',
        isFolder: false,
        module: 'gradle',
        content: `plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

android {
    namespace = "com.example.myapp"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.example.myapp"
        minSdk = 24
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
    buildFeatures {
        compose = true
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.material3)
}`
      },
      {
        id: 'settings_gradle',
        name: 'settings.gradle.kts',
        path: 'settings.gradle.kts',
        extension: 'kts',
        isFolder: false,
        module: 'gradle',
        content: `pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "My Application"
include(":app")`
      }
    ]
  }
];

export const DEVICE_SPECS: DeviceSpec[] = [
  {
    id: 'pixel_9_pro',
    name: 'Pixel 9 Pro',
    apiLevel: 35,
    screenDensity: '480 dpi (xxhdpi)',
    resolution: { width: 1280, height: 2856 },
    aspectRatio: '20:9',
    type: 'phone'
  },
  {
    id: 'pixel_fold',
    name: 'Pixel 9 Pro Fold',
    apiLevel: 35,
    screenDensity: '420 dpi',
    resolution: { width: 2076, height: 2152 },
    aspectRatio: '1:1.03',
    type: 'foldable'
  },
  {
    id: 'pixel_tablet',
    name: 'Pixel Tablet',
    apiLevel: 34,
    screenDensity: '320 dpi (xhdpi)',
    resolution: { width: 2560, height: 1600 },
    aspectRatio: '16:10',
    type: 'tablet'
  }
];

export const DEFAULT_LOGCAT_ENTRIES = [
  { id: '1', timestamp: '12:00:01.102', level: 'I' as const, pid: 14205, tid: 14205, tag: 'ActivityManager', message: 'Start proc 14205:com.example.myapp/u0a198 for activity' },
  { id: '2', timestamp: '12:00:01.144', level: 'D' as const, pid: 14205, tid: 14205, tag: 'CompatibilityChangeReporter', message: 'Compat change id reported: 171228096; UID 10198; state: ENABLED' },
  { id: '3', timestamp: '12:00:01.210', level: 'I' as const, pid: 14205, tid: 14205, tag: 'LoadedApk', message: 'LoadedApk(com.example.myapp) created with /data/app/~~base.apk' },
  { id: '4', timestamp: '12:00:01.305', level: 'V' as const, pid: 14205, tid: 14205, tag: 'ComposeState', message: 'Recomposition triggered for RootSnapshot: MainActivity()' },
  { id: '5', timestamp: '12:00:01.420', level: 'D' as const, pid: 14205, tid: 14205, tag: 'Choreographer', message: 'Skipped 0 frames! The application is doing smooth 120Hz work on main thread.' },
  { id: '6', timestamp: '12:00:01.490', level: 'I' as const, pid: 14205, tid: 14205, tag: 'MainActivity', message: 'MainActivity initialized successfully' },
  { id: '7', timestamp: '12:00:01.512', level: 'I' as const, pid: 14205, tid: 14205, tag: 'ViewRootImpl[MainActivity]', message: 'Surface created, hardware acceleration ENABLED' }
];
