/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  AndroidProject, 
  DeviceSpec, 
  EditorMode, 
  FileExtension,
  LogcatEntry, 
  LogLevel, 
  MarketplacePlugin,
  ProjectFile, 
  ToolWindowTab 
} from './types';
import { STARTER_PROJECTS, DEVICE_SPECS, DEFAULT_LOGCAT_ENTRIES } from './data/starterProjects';
import { INITIAL_MARKETPLACE_PLUGINS } from './data/marketplaceData';
import { StudioHeader } from './components/header/StudioHeader';
import { ProjectTree } from './components/project/ProjectTree';
import { CodeEditor } from './components/editor/CodeEditor';
import { SplitCodeEditor } from './components/editor/SplitCodeEditor';
import { LayoutDesigner } from './components/designer/LayoutDesigner';
import { AndroidEmulator } from './components/emulator/AndroidEmulator';
import { LogcatWindow } from './components/toolwindows/LogcatWindow';
import { BuildWindow } from './components/toolwindows/BuildWindow';
import { TerminalWindow } from './components/toolwindows/TerminalWindow';
import { DeviceExplorerWindow } from './components/toolwindows/DeviceExplorerWindow';
import { GitCommitsWindow } from './components/toolwindows/GitCommitsWindow';
import { ProfilerWindow } from './components/toolwindows/ProfilerWindow';
import { ToolWindowsDock } from './components/toolwindows/ToolWindowsDock';
import { MobileNavBar, MobileTab } from './components/mobile/MobileNavBar';
import { PluginMarketplaceModal } from './components/marketplace/PluginMarketplaceModal';
import { DeviceFileManagerModal } from './components/files/DeviceFileManagerModal';
import { StudioBotPanel } from './components/chat/StudioBotPanel';
import { DeveloperAuthModal, DeveloperProfile } from './components/auth/DeveloperAuthModal';
import { GitHubPushModal } from './components/github/GitHubPushModal';
import { AppZipDownloadModal } from './components/github/AppZipDownloadModal';
import { X, Sparkles } from 'lucide-react';

export default function App() {
  const [projects, setProjects] = useState<AndroidProject[]>(STARTER_PROJECTS);
  const [currentProjectId, setCurrentProjectId] = useState<string>('compose_store');
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('pixel_9_pro');
  const [editorMode, setEditorMode] = useState<EditorMode>('split');
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [isBuilding, setIsBuilding] = useState<boolean>(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('code');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState<boolean>(false);

  // Marketplace & Device File Storage Modals & GitHub Push Modal
  const [plugins, setPlugins] = useState<MarketplacePlugin[]>(INITIAL_MARKETPLACE_PLUGINS);
  const [showMarketplaceModal, setShowMarketplaceModal] = useState<boolean>(false);
  const [showDeviceStorageModal, setShowDeviceStorageModal] = useState<boolean>(false);
  const [showGitHubPushModal, setShowGitHubPushModal] = useState<boolean>(false);
  const [showZipModal, setShowZipModal] = useState<boolean>(false);

  // Studio Bot & Developer Auth State
  const [isStudioBotOpen, setIsStudioBotOpen] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [developerProfile, setDeveloperProfile] = useState<DeveloperProfile | null>(() => {
    try {
      const saved = localStorage.getItem('as_developer_profile');
      return saved ? JSON.parse(saved) : {
        id: 'dev_default',
        name: 'xsoftwareabdullah',
        email: 'xsoftwareabdullah1@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80',
        provider: 'github',
        githubHandle: 'xsoftwareabdullah',
        role: 'Senior Android Architect',
        connectedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
    } catch {
      return null;
    }
  });

  // Active file tracking
  const currentProject = projects.find(p => p.id === currentProjectId) || projects[0];
  const [openFileIds, setOpenFileIds] = useState<string[]>([
    currentProject.files[1]?.id || currentProject.files[0]?.id
  ]);
  const [activeFileId, setActiveFileId] = useState<string>(
    currentProject.files[1]?.id || currentProject.files[0]?.id
  );

  // Bottom tool windows state
  const [toolWindowOpen, setToolWindowOpen] = useState<boolean>(false);
  const [activeToolTab, setActiveToolTab] = useState<ToolWindowTab>('logcat');

  // Logs state
  const [logs, setLogs] = useState<LogcatEntry[]>(DEFAULT_LOGCAT_ENTRIES);

  // Notification badge / toast
  const [systemBanner, setSystemBanner] = useState<string | null>(
    'Android Studio Mobile IDE initialized. Running Gradle daemon 8.7.2'
  );

  useEffect(() => {
    const timer = setTimeout(() => setSystemBanner(null), 4000);
    return () => clearTimeout(timer);
  }, [systemBanner]);

  // When switching projects, update open files
  const handleSelectProject = (projId: string) => {
    setCurrentProjectId(projId);
    const proj = projects.find(p => p.id === projId);
    if (proj && proj.files.length > 0) {
      setOpenFileIds([proj.files[0].id]);
      setActiveFileId(proj.files[0].id);
      addLogEntry('ActivityManager', `Switched active project to ${proj.name}`, 'I');
    }
  };

  const activeFile = currentProject.files.find(f => f.id === activeFileId);
  const openFiles = currentProject.files.filter(f => openFileIds.includes(f.id));

  const handleSelectFile = (fileId: string) => {
    if (!openFileIds.includes(fileId)) {
      setOpenFileIds(prev => [...prev, fileId]);
    }
    setActiveFileId(fileId);
    setMobileDrawerOpen(false);
  };

  const handleCloseFile = (fileId: string) => {
    const remaining = openFileIds.filter(id => id !== fileId);
    setOpenFileIds(remaining);
    if (activeFileId === fileId) {
      setActiveFileId(remaining[remaining.length - 1] || '');
    }
  };

  const handleContentChange = (newContent: string) => {
    if (!activeFileId) return;
    handleFileContentChange(activeFileId, newContent);
  };

  const handleFileContentChange = (fileId: string, newContent: string) => {
    setProjects(prev => prev.map(proj => {
      if (proj.id !== currentProjectId) return proj;
      return {
        ...proj,
        files: proj.files.map(f => f.id === fileId ? { ...f, content: newContent } : f)
      };
    }));
  };

  // Insert code generated by Studio Bot into the active file
  const handleInsertCodeToActiveFile = (codeSnippet: string) => {
    if (!activeFileId || !activeFile) return;
    const updatedContent = activeFile.content
      ? `${activeFile.content}\n\n// Added by Studio Bot\n${codeSnippet}`
      : codeSnippet;
    handleFileContentChange(activeFileId, updatedContent);
    addLogEntry('StudioBot', `Inserted generated snippet into ${activeFile.name}`, 'I');
    setSystemBanner(`Inserted code snippet into ${activeFile.name}`);
  };

  // Developer Profile Auth Handlers (Google / GitHub / Email)
  const handleLogin = (provider: 'google' | 'github' | 'email', customData?: { name: string; email: string; githubHandle?: string }) => {
    const isGoogle = provider === 'google';
    const profile: DeveloperProfile = {
      id: `dev_${Date.now()}`,
      name: customData?.name || (isGoogle ? 'Abdullah Dev' : 'xsoftwareabdullah'),
      email: customData?.email || (isGoogle ? 'xsoftwareabdullah1@gmail.com' : 'abdullah@github.dev'),
      avatar: isGoogle
        ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80'
        : 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&auto=format&fit=crop&q=80',
      provider: provider,
      githubHandle: customData?.githubHandle || (!isGoogle ? 'xsoftwareabdullah' : undefined),
      role: 'Senior Android Architect',
      connectedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setDeveloperProfile(profile);
    localStorage.setItem('as_developer_profile', JSON.stringify(profile));
    addLogEntry('AuthManager', `Authenticated developer profile via ${provider.toUpperCase()}`, 'I');
    setSystemBanner(`Authenticated as ${profile.name} (${provider})`);
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setDeveloperProfile(null);
    localStorage.removeItem('as_developer_profile');
    addLogEntry('AuthManager', 'Signed out from developer account', 'I');
    setSystemBanner('Signed out of developer account');
    setShowAuthModal(false);
  };

  const handleSuccessfulPush = (commitHash: string, repoName: string) => {
    addLogEntry('Git', `Successfully pushed commit ${commitHash} to origin/main (${repoName})`, 'I');
    setSystemBanner(`Successfully pushed to GitHub repository ${repoName}`);
  };

  // Support all programming languages & extensions
  const handleAddFile = (name: string, extension: FileExtension) => {
    const ext = extension.replace('.', '') as FileExtension;
    const newId = `file_${Date.now()}`;
    let initialContent = '';

    switch (ext) {
      case 'kt':
        initialContent = `package ${currentProject.packageName}\n\nimport androidx.compose.runtime.Composable\nimport androidx.compose.material3.Text\n\n@Composable\nfun ${name}() {\n    Text(text = "Hello from ${name}")\n}`;
        break;
      case 'java':
        initialContent = `package ${currentProject.packageName};\n\npublic class ${name} {\n    public static void main(String[] args) {\n        System.out.println("Hello from ${name}");\n    }\n}`;
        break;
      case 'cpp':
      case 'c':
        initialContent = `#include <jni.h>\n#include <string>\n\nextern "C" JNIEXPORT jstring JNICALL\nJava_${currentProject.packageName.replace(/\./g, '_')}_MainActivity_${name}(\n        JNIEnv* env,\n        jobject /* this */) {\n    std::string message = "Native C++ NDK executed in ${name}";\n    return env->NewStringUTF(message.c_str());\n}`;
        break;
      case 'py':
        initialContent = `# Python script for Android (Chaquopy / Kivy)\nfrom java import jclass\n\ndef run_${name.toLowerCase()}():\n    print("Executing Python ${name} on Android")\n    return True\n`;
        break;
      case 'rs':
        initialContent = `// Rust cargo-ndk module\nuse jni::JNIEnv;\nuse jni::objects::JClass;\nuse jni::sys::jstring;\n\n#[no_mangle]\npub extern "system" fn Java_${currentProject.packageName.replace(/\./g, '_')}_MainActivity_${name}(\n    mut env: JNIEnv,\n    _class: JClass,\n) -> jstring {\n    let output = env.new_string("Fast Rust NDK output from ${name}").unwrap();\n    output.into_raw()\n}`;
        break;
      case 'ts':
      case 'tsx':
      case 'js':
      case 'jsx':
        initialContent = `// Mobile JavaScript/TypeScript module\nexport interface ${name}Props {\n    id: string;\n    title: string;\n}\n\nexport const ${name} = (props: ${name}Props) => {\n    return { success: true, title: props.title };\n};`;
        break;
      case 'xml':
        initialContent = `<?xml version="1.0" encoding="utf-8"?>\n<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"\n    android:layout_width="match_parent"\n    android:layout_height="match_parent"\n    android:orientation="vertical"\n    android:padding="16dp">\n\n    <TextView\n        android:id="@+id/tv${name}"\n        android:layout_width="wrap_content"\n        android:layout_height="wrap_content"\n        android:text="${name} Layout" />\n\n</LinearLayout>`;
        break;
      case 'sql':
        initialContent = `-- SQLite Room Database Schema\nCREATE TABLE IF NOT EXISTS ${name.toLowerCase()}_table (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    title TEXT NOT NULL,\n    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP\n);`;
        break;
      case 'sh':
        initialContent = `#!/usr/bin/env bash\n# Android ADB build and launch script\nset -e\necho "Running ${name}.sh..."\n./gradlew assembleDebug\n`;
        break;
      case 'json':
        initialContent = `{\n  "module": "${name}",\n  "version": "1.0.0",\n  "enabled": true\n}`;
        break;
      case 'md':
        initialContent = `# ${name}\n\nDocumentation for the Android ${name} component.\n`;
        break;
      default:
        initialContent = `// ${name}.${ext}\n`;
    }

    const newFile: ProjectFile = {
      id: newId,
      name: `${name}.${ext}`,
      path: `app/src/main/${ext}/${name}.${ext}`,
      extension: ext,
      content: initialContent,
      isFolder: false,
      module: 'app'
    };

    setProjects(prev => prev.map(p => {
      if (p.id !== currentProjectId) return p;
      return { ...p, files: [...p.files, newFile] };
    }));

    setOpenFileIds(prev => [...prev, newId]);
    setActiveFileId(newId);
    addLogEntry('ProjectManager', `Created new Android file: ${newFile.name}`, 'I');
    setSystemBanner(`Created ${newFile.name}`);
  };

  // Import file from local phone storage / file manager
  const handleImportDeviceFile = (file: ProjectFile) => {
    setProjects(prev => prev.map(p => {
      if (p.id !== currentProjectId) return p;
      return { ...p, files: [...p.files, file] };
    }));

    setOpenFileIds(prev => [...prev, file.id]);
    setActiveFileId(file.id);
    addLogEntry('StorageManager', `Imported local file: ${file.name} (${file.extension.toUpperCase()})`, 'I');
    setSystemBanner(`Imported ${file.name} from device storage`);
  };

  // Marketplace plugin toggle install/uninstall
  const handleTogglePluginInstall = (pluginId: string) => {
    setPlugins(prev => prev.map(p => {
      if (p.id !== pluginId) return p;
      const nextInstalled = !p.installed;
      addLogEntry(
        'PluginManager',
        nextInstalled
          ? `Plugin '${p.name}' (v${p.version}) successfully installed and enabled.`
          : `Plugin '${p.name}' uninstalled.`,
        nextInstalled ? 'I' : 'W'
      );
      setSystemBanner(nextInstalled ? `Installed ${p.name}` : `Uninstalled ${p.name}`);
      return { ...p, installed: nextInstalled };
    }));
  };

  // Logcat helper
  const addLogEntry = (tag: string, message: string, level: LogLevel = 'I') => {
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}.${String(now.getMilliseconds()).padStart(3, '0')}`;
    const newEntry: LogcatEntry = {
      id: String(Date.now() + Math.random()),
      timestamp: timeStr,
      level,
      pid: 14205,
      tid: 14205,
      tag,
      message
    };
    setLogs(prev => [...prev.slice(-300), newEntry]);
  };

  // Execution actions
  const handleRunApp = () => {
    setIsBuilding(true);
    addLogEntry('Gradle', `Starting build task :app:assembleDebug`, 'I');
    setTimeout(() => {
      setIsBuilding(false);
      setIsRunning(true);
      addLogEntry('ActivityManager', `Launch activity ${currentProject.packageName}/.MainActivity: OK`, 'I');
      addLogEntry('ComposeState', `Recomposition complete for ${currentProject.name}`, 'V');
      setSystemBanner(`Running 'app' on ${selectedDeviceId}...`);
      if (window.innerWidth < 768) {
        setMobileTab('emulator');
      }
    }, 700);
  };

  const handleDebugApp = () => {
    setIsBuilding(true);
    addLogEntry('Debugger', `Connecting to JDWP agent on port 8700 (pid 14205)... Connected`, 'D');
    setTimeout(() => {
      setIsBuilding(false);
      setIsRunning(true);
      addLogEntry('Debugger', `Method breakpoint hit at MainActivity.onCreate()`, 'D');
      setSystemBanner('Debugger attached to pid 14205');
      if (window.innerWidth < 768) {
        setMobileTab('emulator');
      }
    }, 600);
  };

  const handleHotReload = () => {
    addLogEntry('HotReload', `Applying code delta to running VM...`, 'I');
    setTimeout(() => {
      addLogEntry('ComposeState', `Recomposition refreshed without restarting process!`, 'I');
      setSystemBanner('⚡ Changes applied with Hot Reload');
    }, 300);
  };

  const handleStopApp = () => {
    setIsRunning(false);
    addLogEntry('ActivityManager', `Force stopping process ${currentProject.packageName} (pid 14205)`, 'W');
    setSystemBanner('Process terminated.');
  };

  const handleSyncGradle = () => {
    setIsBuilding(true);
    addLogEntry('Gradle', `Starting Gradle sync for ${currentProject.name}...`, 'I');
    setTimeout(() => {
      setIsBuilding(false);
      addLogEntry('Gradle', `Gradle sync finished in 420ms. 0 errors, 0 warnings.`, 'I');
      setSystemBanner('Gradle sync completed successfully.');
    }, 800);
  };

  const selectedDevice = DEVICE_SPECS.find(d => d.id === selectedDeviceId) || DEVICE_SPECS[0];

  return (
    <div className="flex flex-col h-screen w-screen bg-[#1E1F22] text-[#DFE1E5] overflow-hidden font-sans select-none antialiased">
      {/* Android Studio Global Header & Action Bar */}
      <StudioHeader
        currentProject={currentProject}
        projects={projects}
        onSelectProject={handleSelectProject}
        devices={DEVICE_SPECS}
        selectedDeviceId={selectedDeviceId}
        onSelectDevice={setSelectedDeviceId}
        editorMode={editorMode}
        onSelectEditorMode={setEditorMode}
        isRunning={isRunning}
        onRunApp={handleRunApp}
        onDebugApp={handleDebugApp}
        onHotReload={handleHotReload}
        onStopApp={handleStopApp}
        onSyncGradle={handleSyncGradle}
        isBuilding={isBuilding}
        onToggleMobileDrawer={() => setMobileDrawerOpen(!mobileDrawerOpen)}
        onOpenMarketplace={() => setShowMarketplaceModal(true)}
        onOpenDeviceFileManager={() => setShowDeviceStorageModal(true)}
        developerProfile={developerProfile}
        onOpenAuthModal={() => setShowAuthModal(true)}
        onToggleStudioBot={() => setIsStudioBotOpen(!isStudioBotOpen)}
        isStudioBotOpen={isStudioBotOpen}
        onOpenGitHubPush={() => setShowGitHubPushModal(true)}
        onOpenZipModal={() => setShowZipModal(true)}
      />

      {/* Ephemeral Studio Notification Banner */}
      {systemBanner && (
        <div className="bg-[#2E436E] text-[#8BB9FE] text-[11px] px-3 py-1 flex items-center justify-between border-b border-[#3574F0]/30 shadow-xs z-50">
          <div className="flex items-center gap-2 truncate">
            <Sparkles className="w-3.5 h-3.5 text-[#3DDC84] shrink-0" />
            <span className="truncate">{systemBanner}</span>
          </div>
          <button onClick={() => setSystemBanner(null)} className="text-[#8BB9FE] hover:text-white p-0.5">
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Main Workspace Body */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Side: Project Tree Window (Desktop) */}
        <div className="hidden md:flex w-60 shrink-0 h-full border-r border-[#2B2D30]">
          <ProjectTree
            files={currentProject.files}
            activeFileId={activeFileId}
            onSelectFile={handleSelectFile}
            onAddFile={handleAddFile}
          />
        </div>

        {/* Mobile Sliding Drawer for Project Files */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex">
            <div className="w-72 h-full bg-[#1E1F22] shadow-2xl z-50 flex flex-col">
              <div className="flex items-center justify-between p-3 bg-[#26282D] border-b border-[#2B2D30]">
                <span className="font-semibold text-xs text-white">Project Navigator</span>
                <button onClick={() => setMobileDrawerOpen(false)} className="text-[#8E919A] hover:text-white p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-hidden">
                <ProjectTree
                  files={currentProject.files}
                  activeFileId={activeFileId}
                  onSelectFile={handleSelectFile}
                  onAddFile={handleAddFile}
                />
              </div>
            </div>
            <div
              className="flex-1 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileDrawerOpen(false)}
            />
          </div>
        )}

        {/* Center / Right Multi-Pane Layout (Responsive) */}
        <div className="flex-1 flex flex-col h-full overflow-hidden">
          {/* Main Content Area */}
          <div className="flex-1 flex overflow-hidden relative">
            {/* Desktop View Modes */}
            <div className="hidden md:flex flex-1 h-full overflow-hidden">
              {/* Code Only Mode: Dual-pane SplitCodeEditor (Single, Side-by-Side, Stacked) */}
              {editorMode === 'code' && (
                <SplitCodeEditor
                  files={currentProject.files}
                  primaryActiveFile={activeFile}
                  primaryOpenFiles={openFiles}
                  onSelectPrimaryFile={handleSelectFile}
                  onClosePrimaryFile={handleCloseFile}
                  onChangeContent={handleFileContentChange}
                  onOpenFilePicker={() => setShowDeviceStorageModal(true)}
                  onSaveFile={(name) => {
                    addLogEntry('FileSystem', `File saved: ${name} (Ctrl+S)`, 'I');
                    setSystemBanner(`Saved ${name}`);
                  }}
                />
              )}

              {/* Design Only Mode */}
              {editorMode === 'design' && (
                <LayoutDesigner
                  activeFile={activeFile}
                  onCodeChange={handleContentChange}
                />
              )}

              {/* Split Mode: Code on Left/Center + Running Emulator on Right */}
              {editorMode === 'split' && (
                <div className="flex-1 flex h-full overflow-hidden">
                  <div className="flex-1 h-full overflow-hidden border-r border-[#2B2D30]">
                    <SplitCodeEditor
                      files={currentProject.files}
                      primaryActiveFile={activeFile}
                      primaryOpenFiles={openFiles}
                      onSelectPrimaryFile={handleSelectFile}
                      onClosePrimaryFile={handleCloseFile}
                      onChangeContent={handleFileContentChange}
                      onOpenFilePicker={() => setShowDeviceStorageModal(true)}
                      onSaveFile={(name) => {
                        addLogEntry('FileSystem', `File saved: ${name} (Ctrl+S)`, 'I');
                        setSystemBanner(`Saved ${name}`);
                      }}
                    />
                  </div>

                  <div className="w-[360px] lg:w-[420px] shrink-0 h-full overflow-hidden bg-[#141517] flex flex-col">
                    <AndroidEmulator
                      project={currentProject}
                      deviceSpec={selectedDevice}
                      isRunning={isRunning}
                      onEmitLog={addLogEntry}
                      onRestartApp={handleRunApp}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Desktop Right Tool Window: Collapsible Studio Bot Assistant Dock */}
            {isStudioBotOpen && (
              <div className="hidden md:flex shrink-0 h-full">
                <StudioBotPanel
                  isOpen={isStudioBotOpen}
                  onClose={() => setIsStudioBotOpen(false)}
                  activeFile={activeFile}
                  onInsertCodeToEditor={handleInsertCodeToActiveFile}
                />
              </div>
            )}

            {/* Mobile Touch Viewport Layout (Single Active Screen via Bottom Navigation) */}
            <div className="flex md:hidden flex-1 h-full overflow-hidden">
              {mobileTab === 'files' && (
                <div className="flex-1 h-full">
                  <ProjectTree
                    files={currentProject.files}
                    activeFileId={activeFileId}
                    onSelectFile={(fId) => {
                      handleSelectFile(fId);
                      setMobileTab('code');
                    }}
                    onAddFile={handleAddFile}
                  />
                </div>
              )}

              {mobileTab === 'code' && (
                <CodeEditor
                  activeFile={activeFile}
                  openFiles={openFiles}
                  onSelectFile={handleSelectFile}
                  onCloseFile={handleCloseFile}
                  onChangeContent={handleContentChange}
                  onOpenFilePicker={() => setShowDeviceStorageModal(true)}
                  onSaveFile={(name) => {
                    addLogEntry('FileSystem', `File saved: ${name} (Ctrl+S)`, 'I');
                    setSystemBanner(`Saved ${name}`);
                  }}
                />
              )}

              {mobileTab === 'design' && (
                <LayoutDesigner
                  activeFile={activeFile}
                  onCodeChange={handleContentChange}
                />
              )}

              {mobileTab === 'emulator' && (
                <AndroidEmulator
                  project={currentProject}
                  deviceSpec={selectedDevice}
                  isRunning={isRunning}
                  onEmitLog={addLogEntry}
                  onRestartApp={handleRunApp}
                />
              )}

              {mobileTab === 'plugins' && (
                <div className="flex-1 flex flex-col h-full bg-[#1E1F22] p-2 overflow-y-auto">
                  <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#2B2D30]">
                    <span className="font-bold text-xs text-white">Plugin Marketplace</span>
                    <button
                      onClick={() => setShowMarketplaceModal(true)}
                      className="px-2.5 py-1 bg-[#3574F0] text-white rounded text-[11px] font-medium"
                    >
                      Open Full Catalog
                    </button>
                  </div>
                  <div className="space-y-2">
                    {plugins.map(p => (
                      <div key={p.id} className="p-2.5 bg-[#26282D] rounded-xl border border-[#323438] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{p.icon}</span>
                          <div>
                            <div className="text-xs font-semibold text-white">{p.name}</div>
                            <div className="text-[10px] text-[#8E919A]">{p.category} · v{p.version}</div>
                          </div>
                        </div>
                        <button
                          onClick={() => handleTogglePluginInstall(p.id)}
                          className={`px-2.5 py-1 rounded text-[10px] font-semibold ${
                            p.installed ? 'bg-[#22392A] text-[#3DDC84]' : 'bg-[#3574F0] text-white'
                          }`}
                        >
                          {p.installed ? 'Installed' : 'Install'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {mobileTab === 'logs' && (
                <div className="flex-1 flex flex-col h-full bg-[#18191B]">
                  <div className="flex items-center bg-[#26282D] border-b border-[#2B2D30] text-xs">
                    <button
                      onClick={() => setActiveToolTab('logcat')}
                      className={`flex-1 py-2 text-center font-medium ${activeToolTab === 'logcat' ? 'bg-[#1E1F22] text-[#3DDC84] border-b-2 border-[#3DDC84]' : 'text-[#8E919A]'}`}
                    >
                      Logcat
                    </button>
                    <button
                      onClick={() => setActiveToolTab('build')}
                      className={`flex-1 py-2 text-center font-medium ${activeToolTab === 'build' ? 'bg-[#1E1F22] text-[#3574F0] border-b-2 border-[#3574F0]' : 'text-[#8E919A]'}`}
                    >
                      Build Tasks
                    </button>
                    <button
                      onClick={() => setActiveToolTab('terminal')}
                      className={`flex-1 py-2 text-center font-medium ${activeToolTab === 'terminal' ? 'bg-[#1E1F22] text-[#54A0FF] border-b-2 border-[#54A0FF]' : 'text-[#8E919A]'}`}
                    >
                      ADB Shell
                    </button>
                  </div>
                  <div className="flex-1 overflow-hidden">
                    {activeToolTab === 'logcat' && (
                      <LogcatWindow
                        logs={logs}
                        onClearLogs={() => setLogs([])}
                        onAddTestLog={(lvl, tag, msg) => addLogEntry(tag, msg, lvl)}
                      />
                    )}
                    {activeToolTab === 'build' && (
                      <BuildWindow
                        isBuilding={isBuilding}
                        onTriggerBuild={handleRunApp}
                        projectName={currentProject.name}
                      />
                    )}
                    {activeToolTab === 'terminal' && (
                      <TerminalWindow packageName={currentProject.packageName} />
                    )}
                  </div>
                </div>
              )}

              {/* Mobile Studio Bot AI Tab */}
              {mobileTab === 'bot' && (
                <div className="flex-1 h-full flex flex-col overflow-hidden bg-[#1E1F22]">
                  <StudioBotPanel
                    isOpen={true}
                    onClose={() => setMobileTab('code')}
                    activeFile={activeFile}
                    onInsertCodeToEditor={(code) => {
                      handleInsertCodeToActiveFile(code);
                      setMobileTab('code');
                    }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Desktop Bottom Collapsible Tool Window (Logcat, Build, Terminal, Device Explorer, Git, Profiler) */}
          <div className="hidden md:flex flex-col shrink-0">
            {toolWindowOpen && (
              <div className="h-56 bg-[#18191B] border-t border-[#2B2D30] overflow-hidden flex flex-col">
                {activeToolTab === 'logcat' && (
                  <LogcatWindow
                    logs={logs}
                    onClearLogs={() => setLogs([])}
                    onAddTestLog={(lvl, tag, msg) => addLogEntry(tag, msg, lvl)}
                  />
                )}
                {activeToolTab === 'build' && (
                  <BuildWindow
                    isBuilding={isBuilding}
                    onTriggerBuild={handleRunApp}
                    projectName={currentProject.name}
                  />
                )}
                {activeToolTab === 'terminal' && (
                  <TerminalWindow packageName={currentProject.packageName} />
                )}
                {activeToolTab === 'deviceExplorer' && (
                  <DeviceExplorerWindow packageName={currentProject.packageName} />
                )}
                {activeToolTab === 'git' && (
                  <GitCommitsWindow
                    project={currentProject}
                    profile={developerProfile}
                    onOpenGitHubPush={() => setShowGitHubPushModal(true)}
                    onOpenAuthModal={() => setShowAuthModal(true)}
                  />
                )}
                {activeToolTab === 'profiler' && (
                  <ProfilerWindow
                    isRunning={isRunning}
                    project={currentProject}
                    onEmitLog={addLogEntry}
                  />
                )}
              </div>
            )}

            <ToolWindowsDock
              activeTab={activeToolTab}
              onSelectTab={setActiveToolTab}
              isOpen={toolWindowOpen}
              onToggleOpen={() => setToolWindowOpen(!toolWindowOpen)}
              logCount={logs.length}
              developerProfile={developerProfile}
              onOpenAuthModal={() => setShowAuthModal(true)}
              onLogin={(provider) => handleLogin(provider)}
              onLogout={handleLogout}
            />
          </div>
        </div>
      </div>

      {/* Mobile Bottom Thumb Navigation Bar */}
      <MobileNavBar
        activeTab={mobileTab}
        onSelectTab={setMobileTab}
        isRunning={isRunning}
        onQuickRun={handleRunApp}
        logCount={logs.length}
        onOpenDeviceFileManager={() => setShowDeviceStorageModal(true)}
      />

      {/* Plugin Marketplace Modal */}
      <PluginMarketplaceModal
        isOpen={showMarketplaceModal}
        onClose={() => setShowMarketplaceModal(false)}
        plugins={plugins}
        onToggleInstall={handleTogglePluginInstall}
      />

      {/* Device File Manager / Storage Modal */}
      <DeviceFileManagerModal
        isOpen={showDeviceStorageModal}
        onClose={() => setShowDeviceStorageModal(false)}
        onImportFile={handleImportDeviceFile}
        files={currentProject.files}
        projectName={currentProject.name}
      />

      {/* Developer Accounts (Google & GitHub & Email) Authentication Modal */}
      <DeveloperAuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        profile={developerProfile}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      {/* GitHub Push Modal */}
      <GitHubPushModal
        isOpen={showGitHubPushModal}
        onClose={() => setShowGitHubPushModal(false)}
        project={currentProject}
        profile={developerProfile}
        onOpenAuthModal={() => {
          setShowGitHubPushModal(false);
          setShowAuthModal(true);
        }}
        onSuccessfulPush={handleSuccessfulPush}
      />

      {/* App ZIP Download Modal / Section */}
      <AppZipDownloadModal
        isOpen={showZipModal}
        onClose={() => setShowZipModal(false)}
        project={currentProject}
      />
    </div>
  );
}
