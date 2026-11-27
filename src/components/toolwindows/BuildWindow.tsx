import React, { useState } from 'react';
import { GradleTask } from '../../types';
import { GradleIcon } from '../common/AndroidIcons';
import { 
  Play, 
  CheckCircle2, 
  Clock, 
  Package, 
  Download, 
  PieChart, 
  RefreshCw,
  Terminal,
  ShieldCheck,
  FileCode
} from 'lucide-react';

interface BuildWindowProps {
  isBuilding: boolean;
  onTriggerBuild: () => void;
  lastBuildTime?: string;
  projectName: string;
}

export const BuildWindow: React.FC<BuildWindowProps> = ({
  isBuilding,
  onTriggerBuild,
  lastBuildTime,
  projectName
}) => {
  const [activeTab, setActiveTab] = useState<'tasks' | 'analyzer'>('tasks');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const gradleTasks: GradleTask[] = [
    { name: ':app:preBuild', status: 'success', durationMs: 24 },
    { name: ':app:compileDebugAidl', status: 'success', durationMs: 12 },
    { name: ':app:processDebugManifest', status: 'success', durationMs: 65 },
    { name: ':app:compileDebugKotlin', status: 'success', durationMs: 380 },
    { name: ':app:compileDebugJavaWithJavac', status: 'success', durationMs: 94 },
    { name: ':app:mergeDebugResources', status: 'success', durationMs: 120 },
    { name: ':app:dexBuilderDebug (D8)', status: 'success', durationMs: 210 },
    { name: ':app:mergeProjectDexDebug', status: 'success', durationMs: 140 },
    { name: ':app:packageDebug', status: 'success', durationMs: 85 },
    { name: ':app:assembleDebug', status: 'success', durationMs: 15 }
  ];

  const handleDownloadApk = () => {
    // Generate mock signed APK download file
    const manifestInfo = `Package: ${projectName.toLowerCase().replace(/[^a-z0-9]/g, '')}\nVersion: 1.0.0\nTargetSdk: 35\nMinSdk: 26\nSigned with debug keystore SHA-256: 4A:28:10:E6:51...`;
    const blob = new Blob([manifestInfo], { type: 'application/vnd.android.package-archive' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `app-debug.apk`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#18191B] text-[#DFE1E5] font-mono text-xs select-none">
      {/* Top Gradle Status Toolbar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#222428] border-b border-[#2B2D30]">
        <div className="flex items-center gap-2">
          <GradleIcon className="w-4 h-4" />
          <span className="font-semibold text-[11px] text-[#DFE1E5]">Gradle Build</span>
          <span className="text-[10px] text-[#3DDC84] font-medium flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            BUILD SUCCESSFUL (1.15s)
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-[#1E1F22] rounded p-0.5 border border-[#393B40] text-[10px]">
            <button
              onClick={() => setActiveTab('tasks')}
              className={`px-2 py-0.5 rounded transition-colors ${activeTab === 'tasks' ? 'bg-[#3574F0] text-white' : 'text-[#8E919A]'}`}
            >
              Task Tree
            </button>
            <button
              onClick={() => setActiveTab('analyzer')}
              className={`px-2 py-0.5 rounded transition-colors ${activeTab === 'analyzer' ? 'bg-[#3574F0] text-white' : 'text-[#8E919A]'}`}
            >
              APK Analyzer
            </button>
          </div>

          <button
            onClick={onTriggerBuild}
            disabled={isBuilding}
            className="px-2.5 py-1 bg-[#2E436E] hover:bg-[#35538A] active:scale-95 disabled:opacity-50 text-[#8BB9FE] rounded flex items-center gap-1.5 transition-all text-[11px]"
          >
            <RefreshCw className={`w-3 h-3 ${isBuilding ? 'animate-spin' : ''}`} />
            <span>Rebuild Project</span>
          </button>
        </div>
      </div>

      {/* Main Build Content Area */}
      {activeTab === 'tasks' ? (
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5 custom-scrollbar font-mono text-[11px]">
          <div className="text-[10px] text-[#707277] mb-2">
            &gt; Task execution summary · Daemon: 8.7.2 · Kotlin: 2.0.20 · AGP: 8.6.0
          </div>

          {gradleTasks.map((task, idx) => (
            <div key={idx} className="flex items-center justify-between py-1 px-2 rounded hover:bg-[#202226] text-[#A8ABB2]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#3DDC84] shrink-0" />
                <span className="text-[#DFE1E5]">{task.name}</span>
                <span className="text-[10px] text-[#707277] bg-[#1E1F22] px-1 rounded">SUCCESS</span>
              </div>
              <span className="text-[10px] text-[#6C707E] font-mono">{task.durationMs}ms</span>
            </div>
          ))}

          <div className="pt-3 border-t border-[#26282B] text-[#3DDC84] text-[11px] font-semibold flex items-center justify-between">
            <span>10 actionable tasks: 10 executed</span>
            <span className="text-[10px] text-[#707277]">Build finished at 12:00:02</span>
          </div>
        </div>
      ) : (
        // APK Analyzer Mode
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar font-sans text-xs">
          <div className="bg-[#1E1F22] border border-[#2B2D30] rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#3DDC84]/20 border border-[#3DDC84]/40 flex items-center justify-center text-[#3DDC84]">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm">app-debug.apk</h4>
                <p className="text-[11px] text-[#8E919A]">Total Download Size: 4.82 MB · Target API: 35</p>
              </div>
            </div>

            <button
              onClick={handleDownloadApk}
              className="w-full sm:w-auto px-4 py-2 bg-[#3DDC84] hover:bg-[#32c974] text-black font-semibold rounded-lg flex items-center justify-center gap-2 shadow-md active:scale-95 transition-all text-xs"
            >
              <Download className="w-4 h-4" />
              <span>{downloadSuccess ? 'Downloaded!' : 'Download APK'}</span>
            </button>
          </div>

          {/* Breakdown bars */}
          <div className="space-y-2">
            <span className="text-[11px] text-[#8E919A] uppercase tracking-wider font-semibold block">APK Size Breakdown</span>
            <div className="h-4 bg-[#26282D] rounded-full overflow-hidden flex">
              <div style={{ width: '45%' }} className="bg-[#3574F0]" title="classes.dex (45%)" />
              <div style={{ width: '30%' }} className="bg-[#3DDC84]" title="res/ (30%)" />
              <div style={{ width: '15%' }} className="bg-[#FBBC04]" title="assets/ (15%)" />
              <div style={{ width: '10%' }} className="bg-[#C757BC]" title="resources.arsc & Manifest (10%)" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-[11px]">
              <div className="bg-[#1E1F22] p-2 rounded border border-[#2B2D30]">
                <span className="text-[#3574F0] font-bold block">classes.dex</span>
                <span className="text-white">2.17 MB (45%)</span>
              </div>
              <div className="bg-[#1E1F22] p-2 rounded border border-[#2B2D30]">
                <span className="text-[#3DDC84] font-bold block">res/ resources</span>
                <span className="text-white">1.44 MB (30%)</span>
              </div>
              <div className="bg-[#1E1F22] p-2 rounded border border-[#2B2D30]">
                <span className="text-[#FBBC04] font-bold block">assets/</span>
                <span className="text-white">0.72 MB (15%)</span>
              </div>
              <div className="bg-[#1E1F22] p-2 rounded border border-[#2B2D30]">
                <span className="text-[#C757BC] font-bold block">Manifest & Arsc</span>
                <span className="text-white">0.48 MB (10%)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
