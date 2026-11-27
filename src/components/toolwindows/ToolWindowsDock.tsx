import React, { useState } from 'react';
import { ToolWindowTab } from '../../types';
import { 
  Terminal, 
  Layers, 
  HardDrive, 
  AlertCircle, 
  ChevronUp, 
  ChevronDown, 
  Maximize2,
  Bug,
  GitCommit,
  Activity,
  User,
  ShieldCheck,
  LogOut,
  FolderGit2,
  Check
} from 'lucide-react';
import { GradleIcon } from '../common/AndroidIcons';
import { DeveloperProfile } from '../auth/DeveloperAuthModal';

interface ToolWindowsDockProps {
  activeTab: ToolWindowTab;
  onSelectTab: (tab: ToolWindowTab) => void;
  isOpen: boolean;
  onToggleOpen: () => void;
  logCount?: number;
  developerProfile: DeveloperProfile | null;
  onOpenAuthModal: () => void;
  onLogin: (provider: 'google' | 'github') => void;
  onLogout: () => void;
}

export const ToolWindowsDock: React.FC<ToolWindowsDockProps> = ({
  activeTab,
  onSelectTab,
  isOpen,
  onToggleOpen,
  logCount = 0,
  developerProfile,
  onOpenAuthModal,
  onLogin,
  onLogout
}) => {
  const [showBottomProfileMenu, setShowBottomProfileMenu] = useState(false);

  return (
    <div className="bg-[#26282D] border-t border-[#2B2D30] flex items-center justify-between px-2 text-xs select-none shrink-0 h-8 relative">
      {/* Tab Buttons */}
      <div className="flex items-center gap-0.5 overflow-x-auto no-scrollbar">
        <button
          onClick={() => {
            onSelectTab('logcat');
            if (!isOpen) onToggleOpen();
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
            isOpen && activeTab === 'logcat'
              ? 'bg-[#1E1F22] text-[#DFE1E5] font-semibold border-t-2 border-[#3574F0]'
              : 'text-[#8E919A] hover:text-[#DFE1E5]'
          }`}
        >
          <Bug className="w-3.5 h-3.5 text-[#3DDC84]" />
          <span>Logcat</span>
          {logCount > 0 && (
            <span className="text-[9px] bg-[#1E1F22] px-1 rounded text-[#707277]">{logCount}</span>
          )}
        </button>

        <button
          onClick={() => {
            onSelectTab('build');
            if (!isOpen) onToggleOpen();
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
            isOpen && activeTab === 'build'
              ? 'bg-[#1E1F22] text-[#DFE1E5] font-semibold border-t-2 border-[#3574F0]'
              : 'text-[#8E919A] hover:text-[#DFE1E5]'
          }`}
        >
          <GradleIcon className="w-3.5 h-3.5" />
          <span>Build</span>
        </button>

        <button
          onClick={() => {
            onSelectTab('terminal');
            if (!isOpen) onToggleOpen();
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
            isOpen && activeTab === 'terminal'
              ? 'bg-[#1E1F22] text-[#DFE1E5] font-semibold border-t-2 border-[#3574F0]'
              : 'text-[#8E919A] hover:text-[#DFE1E5]'
          }`}
        >
          <Terminal className="w-3.5 h-3.5 text-[#54A0FF]" />
          <span>Terminal</span>
        </button>

        <button
          onClick={() => {
            onSelectTab('deviceExplorer');
            if (!isOpen) onToggleOpen();
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
            isOpen && activeTab === 'deviceExplorer'
              ? 'bg-[#1E1F22] text-[#DFE1E5] font-semibold border-t-2 border-[#3574F0]'
              : 'text-[#8E919A] hover:text-[#DFE1E5]'
          }`}
        >
          <HardDrive className="w-3.5 h-3.5 text-[#C757BC]" />
          <span className="hidden sm:inline">Device Explorer</span>
        </button>

        <button
          onClick={() => {
            onSelectTab('git');
            if (!isOpen) onToggleOpen();
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
            isOpen && activeTab === 'git'
              ? 'bg-[#1E1F22] text-[#DFE1E5] font-semibold border-t-2 border-[#3574F0]'
              : 'text-[#8E919A] hover:text-[#DFE1E5]'
          }`}
        >
          <GitCommit className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>Git Commits</span>
        </button>

        <button
          onClick={() => {
            onSelectTab('profiler');
            if (!isOpen) onToggleOpen();
          }}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
            isOpen && activeTab === 'profiler'
              ? 'bg-[#1E1F22] text-[#DFE1E5] font-semibold border-t-2 border-[#3574F0]'
              : 'text-[#8E919A] hover:text-[#DFE1E5]'
          }`}
        >
          <Activity className="w-3.5 h-3.5 text-[#3DDC84]" />
          <span>Profiler</span>
        </button>
      </div>

      {/* Right Controls: Bottom Profile Menu & Dock Toggle */}
      <div className="flex items-center gap-2">
        {/* Bottom Profile Menu Widget */}
        <div className="relative">
          <button
            onClick={() => setShowBottomProfileMenu(!showBottomProfileMenu)}
            className="flex items-center gap-1.5 px-2 py-0.5 bg-[#1E1F22] hover:bg-[#323438] border border-[#3E4146] rounded text-[11px] text-white transition-colors cursor-pointer"
            title="Official Google & GitHub Developer Profile"
          >
            {developerProfile ? (
              <>
                <img
                  src={developerProfile.avatar}
                  alt={developerProfile.name}
                  className="w-3.5 h-3.5 rounded-full border border-[#3DDC84]"
                />
                <span className="font-medium truncate max-w-[90px]">{developerProfile.name}</span>
                <span className="w-2 h-2 rounded-full bg-[#3DDC84]"></span>
              </>
            ) : (
              <>
                <User className="w-3.5 h-3.5 text-[#8E919A]" />
                <span className="text-[10px] text-[#A8ABB2]">Sign In</span>
              </>
            )}
          </button>

          {/* Bottom Profile Menu Popup */}
          {showBottomProfileMenu && (
            <div className="absolute right-0 bottom-full mb-2 w-72 bg-[#1E1F22] border border-[#3E4146] rounded-xl shadow-2xl p-3 z-50 text-xs text-[#DFE1E5] space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#2B2D30]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#3574F0]" />
                  <span className="font-bold text-white">Developer Accounts</span>
                </div>
                <button
                  onClick={() => setShowBottomProfileMenu(false)}
                  className="text-[#8E919A] hover:text-white text-xs"
                >
                  ✕
                </button>
              </div>

              {developerProfile ? (
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 p-2 bg-[#26282D] rounded-lg border border-[#35383F]">
                    <img
                      src={developerProfile.avatar}
                      alt={developerProfile.name}
                      className="w-9 h-9 rounded-full border border-[#3DDC84] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-white truncate">{developerProfile.name}</div>
                      <div className="text-[10px] text-[#8E919A] truncate">{developerProfile.email}</div>
                    </div>
                  </div>

                  {/* Connected Accounts status */}
                  <div className="space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between p-2 bg-[#222428] rounded-lg border border-[#2B2D30]">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                        </svg>
                        <span>Google Account</span>
                      </div>
                      <span className="text-[10px] text-[#3DDC84] font-medium flex items-center gap-0.5">
                        <Check className="w-3 h-3" /> Connected
                      </span>
                    </div>

                    <div className="flex items-center justify-between p-2 bg-[#222428] rounded-lg border border-[#2B2D30]">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
                          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                        </svg>
                        <span>GitHub ({developerProfile.githubHandle || 'connected'})</span>
                      </div>
                      <span className="text-[10px] text-[#3DDC84] font-medium flex items-center gap-0.5">
                        <Check className="w-3 h-3" /> Connected
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => {
                        setShowBottomProfileMenu(false);
                        onLogout();
                      }}
                      className="px-2.5 py-1 bg-[#3E2323] hover:bg-[#4E2B2B] text-[#FF8585] rounded text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                    >
                      <LogOut className="w-3 h-3" /> Sign Out
                    </button>
                    <button
                      onClick={() => {
                        setShowBottomProfileMenu(false);
                        onOpenAuthModal();
                      }}
                      className="px-3 py-1 bg-[#3574F0] hover:bg-[#3068D9] text-white rounded text-[11px] font-medium cursor-pointer"
                    >
                      Manage Account
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-[11px] text-[#8E919A]">
                    Connect your official Google and GitHub accounts to sync projects, push code commits, and verify Gradle builds.
                  </p>

                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        setShowBottomProfileMenu(false);
                        onLogin('google');
                      }}
                      className="w-full py-2 bg-[#26282D] hover:bg-[#323438] border border-[#3E4146] rounded-lg text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                      </svg>
                      <span>Sign in with Google</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowBottomProfileMenu(false);
                        onLogin('github');
                      }}
                      className="w-full py-2 bg-[#26282D] hover:bg-[#323438] border border-[#3E4146] rounded-lg text-white font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                      </svg>
                      <span>Sign in with GitHub</span>
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setShowBottomProfileMenu(false);
                      onOpenAuthModal();
                    }}
                    className="w-full text-center text-[11px] text-[#8BB9FE] hover:underline pt-1"
                  >
                    Advanced Sign In / Register Modal...
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <button
          onClick={onToggleOpen}
          className="p-1 text-[#8E919A] hover:text-white rounded hover:bg-[#323438]"
          title={isOpen ? 'Minimize Tool Window' : 'Expand Tool Window'}
        >
          {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};
