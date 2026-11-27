import React, { useState } from 'react';
import { AndroidProject, DeviceSpec, EditorMode } from '../../types';
import { AndroidStudioLogo, GradleIcon } from '../common/AndroidIcons';
import { 
  Play, 
  Bug, 
  Zap, 
  Square, 
  Smartphone, 
  Code2, 
  Columns2, 
  Eye, 
  Plus, 
  Settings, 
  FolderGit2, 
  Sparkles,
  HelpCircle,
  Menu,
  ChevronDown,
  Package,
  HardDrive,
  FolderArchive
} from 'lucide-react';

import { DeveloperProfile } from '../auth/DeveloperAuthModal';

interface StudioHeaderProps {
  currentProject: AndroidProject;
  projects: AndroidProject[];
  onSelectProject: (projectId: string) => void;
  devices: DeviceSpec[];
  selectedDeviceId: string;
  onSelectDevice: (deviceId: string) => void;
  editorMode: EditorMode;
  onSelectEditorMode: (mode: EditorMode) => void;
  isRunning: boolean;
  onRunApp: () => void;
  onDebugApp: () => void;
  onHotReload: () => void;
  onStopApp: () => void;
  onSyncGradle: () => void;
  isBuilding: boolean;
  onToggleMobileDrawer?: () => void;
  onOpenMarketplace: () => void;
  onOpenDeviceFileManager: () => void;
  developerProfile: DeveloperProfile | null;
  onOpenAuthModal: () => void;
  onToggleStudioBot: () => void;
  isStudioBotOpen: boolean;
  onOpenGitHubPush: () => void;
  onOpenZipModal: () => void;
}

export const StudioHeader: React.FC<StudioHeaderProps> = ({
  currentProject,
  projects,
  onSelectProject,
  devices,
  selectedDeviceId,
  onSelectDevice,
  editorMode,
  onSelectEditorMode,
  isRunning,
  onRunApp,
  onDebugApp,
  onHotReload,
  onStopApp,
  onSyncGradle,
  isBuilding,
  onToggleMobileDrawer,
  onOpenMarketplace,
  onOpenDeviceFileManager,
  developerProfile,
  onOpenAuthModal,
  onToggleStudioBot,
  isStudioBotOpen,
  onOpenGitHubPush,
  onOpenZipModal
}) => {
  const [showProjectMenu, setShowProjectMenu] = useState(false);
  const [showDeviceMenu, setShowDeviceMenu] = useState(false);
  const [showSdkModal, setShowSdkModal] = useState(false);

  const selectedDevice = devices.find(d => d.id === selectedDeviceId) || devices[0];

  return (
    <header className="bg-[#1E1F22] border-b border-[#2B2D30] text-[#DFE1E5] select-none text-xs flex flex-col shrink-0">
      {/* Top Menu Bar row (File, Edit, View, Navigate, Code, Build, Run, Tools, Help) */}
      <div className="hidden lg:flex items-center justify-between px-3 py-1 bg-[#18191B] border-b border-[#26282B] text-[11px] text-[#A8ABB2]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-semibold text-white">
            <AndroidStudioLogo className="w-4 h-4" />
            <span>DroidStudio</span>
          </div>
          <div className="flex items-center gap-3">
            <span onClick={onOpenDeviceFileManager} className="hover:text-white cursor-pointer">File</span>
            <span className="hover:text-white cursor-pointer">Edit</span>
            <span className="hover:text-white cursor-pointer">View</span>
            <span className="hover:text-white cursor-pointer">Navigate</span>
            <span className="hover:text-white cursor-pointer">Code</span>
            <span className="hover:text-white cursor-pointer">Build</span>
            <span onClick={onRunApp} className="hover:text-white cursor-pointer">Run</span>
            <span onClick={onOpenMarketplace} className="hover:text-white cursor-pointer flex items-center gap-1 text-[#54A0FF]">
              <span>Plugins</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[10px]">
          <button
            onClick={onOpenMarketplace}
            className="text-[#8BB9FE] hover:text-white flex items-center gap-1 transition-colors"
          >
            Marketplace
          </button>
          <button
            onClick={onOpenDeviceFileManager}
            className="text-[#3DDC84] hover:text-white flex items-center gap-1 transition-colors"
          >
            Storage &amp; Files
          </button>
          <button
            onClick={onOpenGitHubPush}
            className="text-[#3DDC84] font-medium flex items-center gap-1 bg-[#22392A] hover:bg-[#2B4C38] px-2 py-0.5 rounded border border-[#3DDC84]/35 transition-all cursor-pointer"
            title="Push current project to GitHub repository"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[#3DDC84]" />
            <span>Push to GitHub</span>
          </button>
          <button
            onClick={onOpenZipModal}
            className="text-[#8BB9FE] font-medium flex items-center gap-1 bg-[#1A3154] hover:bg-[#223F6E] px-2 py-0.5 rounded border border-[#8BB9FE]/35 transition-all cursor-pointer"
            title="Open App ZIP download section & export options"
          >
            <Package className="w-3.5 h-3.5 text-[#8BB9FE]" />
            <span>Download ZIP</span>
          </button>
          <button onClick={() => setShowSdkModal(true)} className="hover:text-white text-[#8E919A]">
            SDK Manager
          </button>

          {/* Developer Profile / Sign In */}
          <button
            onClick={onOpenAuthModal}
            className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#26282D] hover:bg-[#323438] text-white border border-[#3E4146] transition-colors"
            title="Google & GitHub Developer Accounts"
          >
            {developerProfile ? (
              <>
                <img
                  src={developerProfile.avatar}
                  alt={developerProfile.name}
                  className="w-4 h-4 rounded-full border border-[#3DDC84]"
                />
                <span className="font-medium text-[11px] truncate max-w-[110px]">{developerProfile.name}</span>
                <span className="text-[9px] px-1 py-0.2 bg-[#22392A] text-[#3DDC84] rounded uppercase font-semibold">
                  {developerProfile.provider}
                </span>
              </>
            ) : (
              <span className="text-[10px] text-[#A8ABB2] hover:text-white flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#8E919A]"></span>
                Sign In (Google/GitHub)
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Execution Toolbar */}
      <div className="flex items-center justify-between px-2 sm:px-3 py-1.5 bg-[#1E1F22] gap-2">
        {/* Left: Mobile Drawer Trigger + Project Selector */}
        <div className="flex items-center gap-2">
          {onToggleMobileDrawer && (
            <button
              onClick={onToggleMobileDrawer}
              className="p-1.5 md:hidden text-[#A8ABB2] hover:text-white hover:bg-[#2B2D30] rounded"
              aria-label="Open Project Drawer"
            >
              <Menu className="w-4 h-4" />
            </button>
          )}

          <div className="relative">
            <button
              onClick={() => setShowProjectMenu(!showProjectMenu)}
              className="flex items-center gap-1.5 px-2 py-1 bg-[#26282D] hover:bg-[#2F3136] border border-[#393B40] rounded text-xs text-white font-medium transition-colors"
            >
              <span className="truncate max-w-[110px] sm:max-w-[160px]">{currentProject.name}</span>
              <ChevronDown className="w-3 h-3 text-[#8E919A]" />
            </button>

            {showProjectMenu && (
              <div className="absolute left-0 top-full mt-1 w-56 bg-[#2B2D30] border border-[#3E4146] rounded-lg shadow-2xl py-1 z-50 text-xs">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-[#8E919A] tracking-wider">
                  Open Project
                </div>
                {projects.map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onSelectProject(p.id);
                      setShowProjectMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 hover:bg-[#3574F0] hover:text-white flex items-center justify-between transition-colors ${
                      p.id === currentProject.id ? 'bg-[#2E436E] text-white font-semibold' : 'text-[#DFE1E5]'
                    }`}
                  >
                    <span>{p.name}</span>
                    <span className="text-[10px] opacity-70">{p.packageName.split('.').pop()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center: Device Selector & Run Execution Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Target Device Dropdown */}
          <div className="relative hidden xs:block">
            <button
              onClick={() => setShowDeviceMenu(!showDeviceMenu)}
              className="flex items-center gap-1.5 px-2 py-1 bg-[#26282D] hover:bg-[#2F3136] border border-[#393B40] rounded text-xs text-[#DFE1E5] transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#3DDC84]" />
              <span className="truncate max-w-[100px] sm:max-w-[140px] text-[11px]">{selectedDevice.name}</span>
              <ChevronDown className="w-3 h-3 text-[#8E919A]" />
            </button>

            {showDeviceMenu && (
              <div className="absolute left-0 top-full mt-1 w-52 bg-[#2B2D30] border border-[#3E4146] rounded-lg shadow-2xl py-1 z-50 text-xs">
                <div className="px-3 py-1 text-[10px] uppercase font-bold text-[#8E919A] tracking-wider">
                  Virtual Devices (AVD)
                </div>
                {devices.map(d => (
                  <button
                    key={d.id}
                    onClick={() => {
                      onSelectDevice(d.id);
                      setShowDeviceMenu(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 hover:bg-[#3574F0] hover:text-white flex items-center gap-2 transition-colors ${
                      d.id === selectedDeviceId ? 'bg-[#2E436E] text-white font-semibold' : 'text-[#DFE1E5]'
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5 text-[#3DDC84]" />
                    <div className="truncate">
                      <div>{d.name}</div>
                      <div className="text-[10px] text-[#8E919A]">API {d.apiLevel} · {d.aspectRatio}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Action: Run 'app' (Green Triangle) */}
          <button
            onClick={onRunApp}
            className="p-1.5 sm:px-2.5 sm:py-1 bg-[#22392A] hover:bg-[#2A4734] active:scale-95 text-[#3DDC84] border border-[#3DDC84]/40 rounded flex items-center gap-1.5 font-semibold text-xs transition-all shadow-xs"
            title="Run 'app' (Shift+F10)"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline text-[11px]">Run</span>
          </button>

          {/* Action: Debug 'app' (Bug) */}
          <button
            onClick={onDebugApp}
            className="p-1.5 sm:px-2 sm:py-1 hover:bg-[#2B2D30] text-[#3DDC84] rounded flex items-center gap-1 transition-colors"
            title="Debug 'app' (Shift+F9)"
          >
            <Bug className="w-3.5 h-3.5" />
          </button>

          {/* Action: Apply Changes and Restart Activity / Hot Reload */}
          <button
            onClick={onHotReload}
            className="p-1.5 sm:px-2 sm:py-1 hover:bg-[#2B2D30] text-[#FBBC04] rounded flex items-center gap-1 transition-colors"
            title="Apply Code Changes and Restart Activity (Ctrl+F10)"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
          </button>

          {/* Action: Stop */}
          <button
            onClick={onStopApp}
            disabled={!isRunning}
            className="p-1.5 sm:px-2 sm:py-1 hover:bg-[#2B2D30] disabled:opacity-30 text-[#FF5252] rounded flex items-center gap-1 transition-colors"
            title="Stop 'app' (Ctrl+F2)"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
          </button>

          {/* Action: Sync Project with Gradle Files */}
          <button
            onClick={onSyncGradle}
            disabled={isBuilding}
            className="p-1.5 sm:px-2 sm:py-1 hover:bg-[#2B2D30] text-[#54A0FF] rounded flex items-center gap-1 transition-colors"
            title="Sync Project with Gradle Files"
          >
            <GradleIcon className="w-3.5 h-3.5" />
          </button>

          {/* Action: Plugin Marketplace */}
          <button
            onClick={onOpenMarketplace}
            className="p-1.5 sm:px-2 sm:py-1 hover:bg-[#2B2D30] text-[#8BB9FE] rounded flex items-center gap-1 transition-colors"
            title="Plugins & Marketplace"
          >
            <Package className="w-3.5 h-3.5" />
          </button>

          {/* Action: Device File Access */}
          <button
            onClick={onOpenDeviceFileManager}
            className="p-1.5 sm:px-2 sm:py-1 hover:bg-[#2B2D30] text-[#3DDC84] rounded flex items-center gap-1 transition-colors"
            title="Device Storage & File Access"
          >
            <HardDrive className="w-3.5 h-3.5" />
          </button>

          {/* Action: Download App ZIP */}
          <button
            onClick={onOpenZipModal}
            className="p-1.5 sm:px-2 sm:py-1 bg-[#1A3154] hover:bg-[#223F6E] active:scale-95 text-[#8BB9FE] border border-[#8BB9FE]/35 rounded flex items-center gap-1 transition-all"
            title="Download IDE & Project ZIP"
          >
            <FolderArchive className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px] font-medium">ZIP</span>
          </button>
        </div>

        {/* Right Toolbar: Studio Bot Assistant + Mobile Auth + View Modes */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Studio Bot Toggle Button */}
          <button
            onClick={onToggleStudioBot}
            className={`px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1.5 transition-all border ${
              isStudioBotOpen
                ? 'bg-[#3574F0] text-white border-[#4A85F6] shadow-sm'
                : 'bg-[#222428] text-[#DFE1E5] hover:text-white border-[#323438] hover:bg-[#2B2D30]'
            }`}
            title="Toggle Gemini Studio Bot (AI Android Companion)"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span className="font-semibold hidden sm:inline">Studio Bot</span>
          </button>

          {/* Developer Auth on Mobile/Tablet */}
          <button
            onClick={onOpenAuthModal}
            className="flex lg:hidden p-1 rounded bg-[#26282D] hover:bg-[#323438] border border-[#3E4146] text-[#A8ABB2]"
            title="Developer Accounts (Google & GitHub)"
          >
            {developerProfile ? (
              <img
                src={developerProfile.avatar}
                alt={developerProfile.name}
                className="w-4 h-4 rounded-full border border-[#3DDC84]"
              />
            ) : (
              <span className="text-[10px] px-1 font-semibold text-[#8BB9FE]">Auth</span>
            )}
          </button>

          {/* Right: Code / Split / Design View Modes */}
          <div className="flex items-center bg-[#18191B] p-0.5 rounded border border-[#323438]">
            <button
              onClick={() => onSelectEditorMode('code')}
              className={`px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1 transition-colors ${
                editorMode === 'code' ? 'bg-[#3574F0] text-white shadow-xs' : 'text-[#8E919A] hover:text-white'
              }`}
              title="Code View"
            >
              <Code2 className="w-3 h-3" />
              <span className="hidden md:inline">Code</span>
            </button>

            <button
              onClick={() => onSelectEditorMode('split')}
              className={`px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1 transition-colors ${
                editorMode === 'split' ? 'bg-[#3574F0] text-white shadow-xs' : 'text-[#8E919A] hover:text-white'
              }`}
              title="Split Code & Preview"
            >
              <Columns2 className="w-3 h-3" />
              <span className="hidden md:inline">Split</span>
            </button>

            <button
              onClick={() => onSelectEditorMode('design')}
              className={`px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1 transition-colors ${
                editorMode === 'design' ? 'bg-[#3574F0] text-white shadow-xs' : 'text-[#8E919A] hover:text-white'
              }`}
              title="Design Surface"
            >
              <Eye className="w-3 h-3" />
              <span className="hidden md:inline">Design</span>
            </button>
          </div>
        </div>
      </div>

      {/* SDK Manager Modal */}
      {showSdkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="bg-[#2B2D30] border border-[#3E4146] rounded-xl shadow-2xl p-5 w-full max-w-md text-[#DFE1E5]">
            <div className="flex items-center justify-between pb-3 border-b border-[#3E4146]">
              <span className="font-semibold text-sm">Android SDK Manager</span>
              <button onClick={() => setShowSdkModal(false)} className="text-[#8E919A] hover:text-white">✕</button>
            </div>
            <div className="mt-3 space-y-2 text-xs">
              <div className="p-2.5 bg-[#1E1F22] rounded border border-[#393B40] flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">Android 15.0 (Vanilla Ice Cream)</div>
                  <div className="text-[10px] text-[#8E919A]">API Level 35 · Revision 3</div>
                </div>
                <span className="text-[11px] bg-[#22392A] text-[#3DDC84] px-2 py-0.5 rounded font-medium">Installed</span>
              </div>
              <div className="p-2.5 bg-[#1E1F22] rounded border border-[#393B40] flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">Android 14.0 (Upside Down Cake)</div>
                  <div className="text-[10px] text-[#8E919A]">API Level 34 · Revision 2</div>
                </div>
                <span className="text-[11px] bg-[#22392A] text-[#3DDC84] px-2 py-0.5 rounded font-medium">Installed</span>
              </div>
              <div className="p-2.5 bg-[#1E1F22] rounded border border-[#393B40] flex items-center justify-between">
                <div>
                  <div className="font-semibold text-white">Android SDK Build-Tools 35.0.0</div>
                  <div className="text-[10px] text-[#8E919A]">Package: com.android.tools.build</div>
                </div>
                <span className="text-[11px] bg-[#22392A] text-[#3DDC84] px-2 py-0.5 rounded font-medium">Up-to-Date</span>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setShowSdkModal(false)}
                className="px-4 py-1.5 bg-[#3574F0] text-white rounded text-xs font-medium hover:bg-[#3068D9]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
