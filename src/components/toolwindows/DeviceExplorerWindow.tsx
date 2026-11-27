import React, { useState } from 'react';
import { Folder, FolderOpen, FileText, ChevronRight, ChevronDown, HardDrive, RefreshCw } from 'lucide-react';

interface DeviceExplorerWindowProps {
  packageName: string;
}

export const DeviceExplorerWindow: React.FC<DeviceExplorerWindowProps> = ({ packageName }) => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    data: true,
    data_app: true,
    sdcard: false,
    system: false
  });
  const [selectedFile, setSelectedFile] = useState<string | null>('user_prefs.xml');

  const toggle = (key: string) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full bg-[#18191B] text-[#DFE1E5] font-mono text-xs select-none">
      {/* File Tree Sidebar */}
      <div className="w-full md:w-64 border-r border-[#2B2D30] flex flex-col overflow-hidden bg-[#1E1F22]">
        <div className="flex items-center justify-between px-3 py-1.5 bg-[#222428] border-b border-[#2B2D30] text-[11px]">
          <div className="flex items-center gap-1.5">
            <HardDrive className="w-3.5 h-3.5 text-[#54A0FF]" />
            <span className="font-semibold text-[#DFE1E5]">Device File Explorer</span>
          </div>
          <span className="text-[10px] text-[#3DDC84]">Pixel 9 Pro</span>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar text-[11px]">
          {/* /data */}
          <div>
            <div
              onClick={() => toggle('data')}
              className="flex items-center gap-1.5 py-0.5 px-1 hover:bg-[#2B2D30] rounded cursor-pointer"
            >
              {expanded.data ? <ChevronDown className="w-3 h-3 text-[#707277]" /> : <ChevronRight className="w-3 h-3 text-[#707277]" />}
              {expanded.data ? <FolderOpen className="w-3.5 h-3.5 text-[#54A0FF]" /> : <Folder className="w-3.5 h-3.5 text-[#54A0FF]" />}
              <span>/data</span>
            </div>

            {expanded.data && (
              <div className="pl-4 space-y-0.5 mt-0.5">
                <div>
                  <div
                    onClick={() => toggle('data_app')}
                    className="flex items-center gap-1.5 py-0.5 px-1 hover:bg-[#2B2D30] rounded cursor-pointer text-[#C4C7C5]"
                  >
                    {expanded.data_app ? <ChevronDown className="w-3 h-3 text-[#707277]" /> : <ChevronRight className="w-3 h-3 text-[#707277]" />}
                    {expanded.data_app ? <FolderOpen className="w-3.5 h-3.5 text-[#54A0FF]" /> : <Folder className="w-3.5 h-3.5 text-[#54A0FF]" />}
                    <span>data/{packageName}</span>
                  </div>

                  {expanded.data_app && (
                    <div className="pl-4 space-y-0.5 text-[10px]">
                      <div
                        onClick={() => setSelectedFile('user_prefs.xml')}
                        className={`flex items-center gap-1.5 py-0.5 px-1 rounded cursor-pointer ${
                          selectedFile === 'user_prefs.xml' ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2A2B2D] text-[#A8ABB2]'
                        }`}
                      >
                        <FileText className="w-3 h-3 text-[#FB8C00]" />
                        <span>shared_prefs/user_prefs.xml</span>
                      </div>
                      <div
                        onClick={() => setSelectedFile('app_database.db')}
                        className={`flex items-center gap-1.5 py-0.5 px-1 rounded cursor-pointer ${
                          selectedFile === 'app_database.db' ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2A2B2D] text-[#A8ABB2]'
                        }`}
                      >
                        <FileText className="w-3 h-3 text-[#3DDC84]" />
                        <span>databases/app_database.db</span>
                      </div>
                      <div
                        onClick={() => setSelectedFile('cache_tokens.json')}
                        className={`flex items-center gap-1.5 py-0.5 px-1 rounded cursor-pointer ${
                          selectedFile === 'cache_tokens.json' ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2A2B2D] text-[#A8ABB2]'
                        }`}
                      >
                        <FileText className="w-3 h-3 text-[#54A0FF]" />
                        <span>cache/cache_tokens.json</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* /sdcard */}
          <div>
            <div
              onClick={() => toggle('sdcard')}
              className="flex items-center gap-1.5 py-0.5 px-1 hover:bg-[#2B2D30] rounded cursor-pointer"
            >
              {expanded.sdcard ? <ChevronDown className="w-3 h-3 text-[#707277]" /> : <ChevronRight className="w-3 h-3 text-[#707277]" />}
              <Folder className="w-3.5 h-3.5 text-[#54A0FF]" />
              <span>/sdcard</span>
            </div>
            {expanded.sdcard && (
              <div className="pl-6 space-y-0.5 text-[10px] text-[#A8ABB2]">
                <div className="py-0.5">DCIM/Camera/ (3 files)</div>
                <div className="py-0.5">Download/ (0 files)</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* File Inspector Viewer */}
      <div className="flex-1 flex flex-col p-3 bg-[#141517] overflow-y-auto">
        <div className="flex items-center justify-between pb-2 border-b border-[#2B2D30] text-[11px]">
          <span className="font-semibold text-white">{selectedFile || 'Select a file'}</span>
          <span className="text-[10px] text-[#707277]">Read-Only View</span>
        </div>

        <div className="pt-3">
          {selectedFile === 'user_prefs.xml' ? (
            <pre className="text-[#BCBEC4] leading-relaxed text-[11px]">
{`<?xml version='1.0' encoding='utf-8' standalone='yes' ?>
<map>
    <string name="theme_mode">SYSTEM_DEFAULT</string>
    <boolean name="express_delivery" value="true" />
    <int name="cart_items_count" value="2" />
    <long name="last_login_timestamp" value="1730073600000" />
    <string name="user_id">usr_9882a1f0</string>
</map>`}
            </pre>
          ) : selectedFile === 'cache_tokens.json' ? (
            <pre className="text-[#BCBEC4] leading-relaxed text-[11px]">
{`{
  "api_endpoint": "https://api.example.com/v1",
  "client_cache_ttl": 3600,
  "offline_sync_enabled": true,
  "telemetry_opt_in": false
}`}
            </pre>
          ) : (
            <div className="text-center py-10 text-[#707277]">
              Binary SQLite database: SQLite 3 format 3 (16.0 KB)
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
