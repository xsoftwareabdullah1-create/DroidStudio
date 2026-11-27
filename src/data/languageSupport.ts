import { LanguageDefinition, FileExtension } from '../types';

export const SUPPORTED_LANGUAGES: LanguageDefinition[] = [
  {
    id: 'kotlin',
    name: 'Kotlin',
    extensions: ['kt', 'kts'],
    defaultExtension: 'kt',
    icon: '🟣',
    keywords: [
      'package', 'import', 'class', 'fun', 'val', 'var', 'interface', 'object',
      'override', 'private', 'public', 'protected', 'internal', 'companion',
      'if', 'else', 'when', 'for', 'while', 'return', 'try', 'catch', 'finally',
      'throw', 'sealed', 'data', 'enum', 'abstract', 'open', 'lateinit', 'by',
      'lazy', 'remember', 'mutableStateOf', 'Composable', 'Preview', 'suspend'
    ],
    snippets: [
      {
        label: 'fun Composable',
        code: '@Composable\nfun MyScreen() {\n    Column(modifier = Modifier.fillMaxSize()) {\n        Text("Hello Android!")\n    }\n}',
        desc: 'Jetpack Compose Composable Function'
      },
      {
        label: 'remember state',
        code: 'var state by remember { mutableStateOf("") }',
        desc: 'Compose mutable state variable'
      },
      {
        label: 'ViewModel Coroutine',
        code: 'viewModelScope.launch {\n    // background coroutine logic\n}',
        desc: 'Android ViewModel Coroutine Launcher'
      }
    ]
  },
  {
    id: 'java',
    name: 'Java',
    extensions: ['java'],
    defaultExtension: 'java',
    icon: '☕',
    keywords: [
      'package', 'import', 'public', 'private', 'protected', 'class', 'interface',
      'extends', 'implements', 'static', 'final', 'void', 'int', 'boolean',
      'double', 'float', 'long', 'String', 'new', 'this', 'super', 'return',
      'if', 'else', 'switch', 'case', 'default', 'for', 'while', 'try', 'catch',
      'throws', 'throw', 'synchronized', 'volatile', 'Override', 'Nullable', 'NonNull'
    ],
    snippets: [
      {
        label: 'onCreate Activity',
        code: '@Override\nprotected void onCreate(Bundle savedInstanceState) {\n    super.onCreate(savedInstanceState);\n    setContentView(R.layout.activity_main);\n}',
        desc: 'Standard Android Activity onCreate lifecycle'
      },
      {
        label: 'findViewById',
        code: 'TextView textView = findViewById(R.id.tvTitle);',
        desc: 'Android View binding lookup'
      }
    ]
  },
  {
    id: 'cpp',
    name: 'C / C++ (NDK)',
    extensions: ['cpp', 'c', 'h'],
    defaultExtension: 'cpp',
    icon: '🔷',
    keywords: [
      '#include', '#define', '#ifdef', '#endif', 'namespace', 'using', 'class',
      'struct', 'public', 'private', 'virtual', 'const', 'int', 'float', 'double',
      'char', 'void', 'bool', 'auto', 'nullptr', 'return', 'new', 'delete',
      'JNIEXPORT', 'JNICALL', 'jstring', 'jobject', 'JNIEnv', 'extern'
    ],
    snippets: [
      {
        label: 'JNI Native Method',
        code: 'extern "C" JNIEXPORT jstring JNICALL\nJava_com_example_app_MainActivity_stringFromJNI(\n        JNIEnv* env,\n        jobject /* this */) {\n    std::string hello = "Hello from Native C++ NDK!";\n    return env->NewStringUTF(hello.c_str());\n}',
        desc: 'Android NDK JNI Native C++ function'
      },
      {
        label: 'CMakeLists.txt',
        code: 'cmake_minimum_required(VERSION 3.22.1)\nproject("native-lib")\nadd_library(native-lib SHARED native-lib.cpp)\nfind_library(log-lib log)\ntarget_link_libraries(native-lib ${log-lib})',
        desc: 'Android NDK CMake configuration'
      }
    ]
  },
  {
    id: 'python',
    name: 'Python (Chaquopy)',
    extensions: ['py'],
    defaultExtension: 'py',
    icon: '🐍',
    keywords: [
      'import', 'from', 'as', 'def', 'class', 'return', 'if', 'elif', 'else',
      'for', 'while', 'in', 'is', 'not', 'and', 'or', 'try', 'except', 'finally',
      'raise', 'with', 'lambda', 'yield', 'global', 'nonlocal', 'pass', 'break',
      'continue', 'True', 'False', 'None', 'self', 'async', 'await'
    ],
    snippets: [
      {
        label: 'Chaquopy Java Interop',
        code: 'from java import jclass\n\nContext = jclass("android.content.Context")\nToast = jclass("android.widget.Toast")\n\ndef show_python_toast(context, message):\n    Toast.makeText(context, f"Python: {message}", Toast.LENGTH_SHORT).show()',
        desc: 'Python to Android Java Bridge with Chaquopy'
      },
      {
        label: 'Data Processing Script',
        code: 'def process_sensor_stream(data_points):\n    return [x * 1.5 for x in data_points if x > 0]',
        desc: 'Python list comprehension processor'
      }
    ]
  },
  {
    id: 'rust',
    name: 'Rust (cargo-ndk)',
    extensions: ['rs'],
    defaultExtension: 'rs',
    icon: '🦀',
    keywords: [
      'fn', 'let', 'mut', 'pub', 'struct', 'enum', 'impl', 'trait', 'use',
      'crate', 'mod', 'match', 'if', 'else', 'for', 'while', 'loop', 'return',
      'self', 'Self', 'where', 'async', 'await', 'unsafe', 'extern', 'dyn'
    ],
    snippets: [
      {
        label: 'Android JNI Rust',
        code: 'use jni::JNIEnv;\nuse jni::objects::{JClass, JString};\nuse jni::sys::jstring;\n\n#[no_mangle]\npub extern "system" fn Java_com_example_app_MainActivity_rustGreeting(\n    mut env: JNIEnv,\n    _class: JClass,\n) -> jstring {\n    let output = env.new_string("Hello from High-Performance Rust NDK!").unwrap();\n    output.into_raw()\n}',
        desc: 'Rust Android JNI function export'
      }
    ]
  },
  {
    id: 'typescript',
    name: 'TypeScript / JS',
    extensions: ['ts', 'tsx', 'js', 'jsx'],
    defaultExtension: 'ts',
    icon: '🟨',
    keywords: [
      'import', 'export', 'default', 'from', 'const', 'let', 'var', 'function',
      'class', 'interface', 'type', 'enum', 'return', 'if', 'else', 'switch',
      'case', 'for', 'while', 'try', 'catch', 'throw', 'async', 'await',
      'Promise', 'boolean', 'number', 'string', 'any', 'void', 'null', 'undefined'
    ],
    snippets: [
      {
        label: 'React Native Component',
        code: 'import React from "react";\nimport { View, Text, StyleSheet } from "react-native";\n\nexport const Header = () => (\n  <View style={styles.container}>\n    <Text style={styles.title}>Mobile View</Text>\n  </View>\n);',
        desc: 'Mobile React Native component'
      }
    ]
  },
  {
    id: 'xml',
    name: 'Android XML',
    extensions: ['xml'],
    defaultExtension: 'xml',
    icon: '📄',
    keywords: [
      'xmlns:android', 'xmlns:app', 'xmlns:tools', 'layout_width', 'layout_height',
      'match_parent', 'wrap_content', 'orientation', 'padding', 'margin', 'id',
      'text', 'textColor', 'textSize', 'background', 'src', 'gravity'
    ],
    snippets: [
      {
        label: 'ConstraintLayout Button',
        code: '<Button\n    android:id="@+id/btnSubmit"\n    android:layout_width="match_parent"\n    android:layout_height="wrap_content"\n    android:text="Submit"\n    android:backgroundTint="#3DDC84" />',
        desc: 'Android Material Button XML'
      }
    ]
  },
  {
    id: 'sql',
    name: 'SQL (Room Database)',
    extensions: ['sql'],
    defaultExtension: 'sql',
    icon: '🗄️',
    keywords: [
      'SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET',
      'DELETE', 'CREATE', 'TABLE', 'PRIMARY', 'KEY', 'AUTOINCREMENT', 'NOT',
      'NULL', 'DEFAULT', 'JOIN', 'INNER', 'LEFT', 'ORDER', 'BY', 'GROUP', 'LIMIT'
    ],
    snippets: [
      {
        label: 'CREATE TABLE',
        code: 'CREATE TABLE IF NOT EXISTS users (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    username TEXT NOT NULL UNIQUE,\n    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);',
        desc: 'SQLite table creation schema'
      }
    ]
  },
  {
    id: 'shell',
    name: 'Shell / Bash',
    extensions: ['sh'],
    defaultExtension: 'sh',
    icon: '🐚',
    keywords: [
      '#!/bin/bash', 'echo', 'if', 'then', 'else', 'fi', 'for', 'in', 'do',
      'done', 'case', 'esac', 'while', 'export', 'source', 'alias', 'exit', 'adb', 'gradlew'
    ],
    snippets: [
      {
        label: 'Build & Deploy Script',
        code: '#!/usr/bin/env bash\nset -e\n./gradlew assembleDebug\nadb install -r app/build/outputs/apk/debug/app-debug.apk\nadb shell am start -n com.example.app/.MainActivity',
        desc: 'One-click Android Build, Install & Launch script'
      }
    ]
  },
  {
    id: 'json_yaml',
    name: 'JSON / YAML',
    extensions: ['json', 'yaml', 'yml'],
    defaultExtension: 'json',
    icon: '📋',
    keywords: ['true', 'false', 'null'],
    snippets: [
      {
        label: 'google-services.json template',
        code: '{\n  "project_info": {\n    "project_number": "1234567890",\n    "project_id": "my-android-app"\n  },\n  "client": [{\n    "client_info": {\n      "mobilesdk_app_id": "1:1234567890:android:abcdef"\n    }\n  }]\n}',
        desc: 'Firebase Android configuration structure'
      }
    ]
  },
  {
    id: 'markdown',
    name: 'Markdown',
    extensions: ['md'],
    defaultExtension: 'md',
    icon: '📝',
    keywords: ['#', '##', '###', '```', '-', '*', '>', '['],
    snippets: [
      {
        label: 'README.md template',
        code: '# Android Project Documentation\n\n## Overview\nProduction Android application built with Jetpack Compose & Material 3.\n\n## Build Instructions\n```bash\n./gradlew assembleDebug\n```',
        desc: 'Standard Android project README'
      }
    ]
  },
  {
    id: 'html_css',
    name: 'HTML & CSS',
    extensions: ['html', 'css'],
    defaultExtension: 'html',
    icon: '🌐',
    keywords: ['div', 'span', 'class', 'id', 'style', 'color', 'background', 'display', 'flex'],
    snippets: [
      {
        label: 'Android WebView Page',
        code: '<!DOCTYPE html>\n<html>\n<head>\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <style>\n    body { font-family: sans-serif; background: #121316; color: white; padding: 16px; }\n  </style>\n</head>\n<body>\n  <h1>Embedded Android WebView</h1>\n</body>\n</html>',
        desc: 'HTML5 for Android WebView integration'
      }
    ]
  }
];

export const getLanguageByExtension = (ext: string): LanguageDefinition => {
  const cleanExt = ext.replace('.', '').toLowerCase() as FileExtension;
  return (
    SUPPORTED_LANGUAGES.find(lang => lang.extensions.includes(cleanExt)) ||
    SUPPORTED_LANGUAGES[0]
  );
};
