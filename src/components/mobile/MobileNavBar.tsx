import React from 'react';
import { 
  FolderTree, 
  Code2, 
  Eye, 
  Smartphone, 
  TerminalSquare, 
  Package, 
  HardDrive,
  Sparkles
} from 'lucide-react';

export type MobileTab = 'files' | 'code' | 'design' | 'emulator' | 'logs' | 'plugins' | 'bot';

interface MobileNavBarProps {
  activeTab: MobileTab;
  onSelectTab: (tab: MobileTab) => void;
  isRunning: boolean;
  onQuickRun: () => void;
  logCount?: number;
  onOpenDeviceFileManager?: () => void;
}

export const MobileNavBar: React.FC<MobileNavBarProps> = ({
  activeTab,
  onSelectTab,
  isRunning,
  onQuickRun,
  logCount = 0,
  onOpenDeviceFileManager
}) => {
  return (
    <nav className="md:hidden bg-[#18191B]/95 backdrop-blur-md border-t border-[#2B2D30] px-1 py-1 flex items-center justify-around z-40 shrink-0 select-none">
      {/* 1. Files Tab */}
      <button
        onClick={() => onSelectTab('files')}
        className={`flex flex-col items-center justify-center min-w-[48px] min-h-[48px] py-1 rounded-lg transition-colors ${
          activeTab === 'files' ? 'text-[#3574F0]' : 'text-[#8E919A] hover:text-[#DFE1E5]'
        }`}
      >
        <FolderTree className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-1">Files</span>
      </button>

      {/* 2. Code Tab */}
      <button
        onClick={() => onSelectTab('code')}
        className={`flex flex-col items-center justify-center min-w-[48px] min-h-[48px] py-1 rounded-lg transition-colors ${
          activeTab === 'code' ? 'text-[#3574F0]' : 'text-[#8E919A] hover:text-[#DFE1E5]'
        }`}
      >
        <Code2 className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-1">Editor</span>
      </button>

      {/* 3. Visual UI Tab */}
      <button
        onClick={() => onSelectTab('design')}
        className={`flex flex-col items-center justify-center min-w-[48px] min-h-[48px] py-1 rounded-lg transition-colors ${
          activeTab === 'design' ? 'text-[#3574F0]' : 'text-[#8E919A] hover:text-[#DFE1E5]'
        }`}
      >
        <Eye className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-1">Design</span>
      </button>

      {/* 4. Emulator Tab */}
      <button
        onClick={() => onSelectTab('emulator')}
        className={`flex flex-col items-center justify-center min-w-[48px] min-h-[48px] py-1 rounded-lg relative transition-colors ${
          activeTab === 'emulator' ? 'text-[#3DDC84]' : 'text-[#8E919A] hover:text-[#DFE1E5]'
        }`}
      >
        <Smartphone className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-1">Phone</span>
        {isRunning && (
          <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#3DDC84]" />
        )}
      </button>

      {/* 5. Logs & Build Tab */}
      <button
        onClick={() => onSelectTab('logs')}
        className={`flex flex-col items-center justify-center min-w-[48px] min-h-[48px] py-1 rounded-lg transition-colors ${
          activeTab === 'logs' ? 'text-[#3574F0]' : 'text-[#8E919A] hover:text-[#DFE1E5]'
        }`}
      >
        <TerminalSquare className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-1">Logcat</span>
      </button>

      {/* 6. Marketplace Tab */}
      <button
        onClick={() => onSelectTab('plugins')}
        className={`flex flex-col items-center justify-center min-w-[44px] min-h-[48px] py-1 rounded-lg transition-colors ${
          activeTab === 'plugins' ? 'text-[#54A0FF]' : 'text-[#8E919A] hover:text-[#DFE1E5]'
        }`}
      >
        <Package className="w-5 h-5" />
        <span className="text-[10px] font-medium mt-1">Plugins</span>
      </button>

      {/* 7. Studio Bot AI Tab */}
      <button
        onClick={() => onSelectTab('bot')}
        className={`flex flex-col items-center justify-center min-w-[44px] min-h-[48px] py-1 rounded-lg transition-colors ${
          activeTab === 'bot' ? 'text-[#F59E0B]' : 'text-[#8E919A] hover:text-[#DFE1E5]'
        }`}
      >
        <Sparkles className="w-5 h-5 text-[#F59E0B]" />
        <span className="text-[10px] font-medium mt-1">Studio Bot</span>
      </button>
    </nav>
  );
};
