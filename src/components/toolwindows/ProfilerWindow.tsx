import React, { useState, useEffect } from 'react';
import { Activity, Cpu, Database, Wifi, Zap, Play, Pause, Trash2, Download, RefreshCw, ZoomIn, ZoomOut } from 'lucide-react';
import { AndroidProject } from '../../types';

interface ProfilerWindowProps {
  isRunning: boolean;
  project: AndroidProject;
  onEmitLog: (tag: string, message: string, level?: 'V' | 'D' | 'I' | 'W' | 'E') => void;
}

interface DataPoint {
  time: number;
  cpu: number;
  memory: number;
  network: number;
  energy: number;
}

export const ProfilerWindow: React.FC<ProfilerWindowProps> = ({
  isRunning,
  project,
  onEmitLog,
}) => {
  const [activeTab, setActiveTab] = useState<'cpu' | 'memory' | 'network' | 'energy'>('cpu');
  const [isRecording, setIsRecording] = useState<boolean>(true);
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([]);
  const [selectedTimeWindow, setSelectedTimeWindow] = useState<number>(30); // seconds

  // Initialize and update live time-series performance data
  useEffect(() => {
    // Generate initial history
    const initial: DataPoint[] = [];
    const now = Date.now();
    for (let i = 30; i >= 0; i--) {
      initial.push({
        time: now - i * 1000,
        cpu: Math.floor(15 + Math.random() * 35),
        memory: Math.floor(180 + Math.random() * 45),
        network: Math.floor(2 + Math.random() * 18),
        energy: Math.floor(10 + Math.random() * 15),
      });
    }
    setDataPoints(initial);
  }, []);

  useEffect(() => {
    if (!isRecording || !isRunning) return;

    const interval = setInterval(() => {
      setDataPoints(prev => {
        const nextTime = Date.now();
        const last = prev[prev.length - 1] || { cpu: 25, memory: 210, network: 5, energy: 12 };
        
        // Simulate organic fluctuations
        const nextCpu = Math.min(100, Math.max(5, Math.floor(last.cpu + (Math.random() - 0.5) * 16)));
        const nextMem = Math.min(512, Math.max(120, Math.floor(last.memory + (Math.random() - 0.5) * 6)));
        const nextNet = Math.max(0, Math.floor(last.network + (Math.random() - 0.5) * 10));
        const nextEnergy = Math.min(100, Math.max(5, Math.floor(last.energy + (Math.random() - 0.5) * 4)));

        const newPoint: DataPoint = {
          time: nextTime,
          cpu: nextCpu,
          memory: nextMem,
          network: nextNet,
          energy: nextEnergy,
        };

        const updated = [...prev, newPoint];
        if (updated.length > selectedTimeWindow) {
          return updated.slice(updated.length - selectedTimeWindow);
        }
        return updated;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRecording, isRunning, selectedTimeWindow]);

  const handleForceGC = () => {
    onEmitLog('Profiler', 'Executing Java Garbage Collection (ART)... Freed 42.6 MB', 'D');
  };

  const handleDumpHeap = () => {
    onEmitLog('Profiler', 'Captured HPROF heap snapshot for package ' + project.packageName, 'I');
  };

  const latest = dataPoints[dataPoints.length - 1] || { cpu: 0, memory: 0, network: 0, energy: 0 };

  return (
    <div className="h-full flex flex-col bg-[#18191B] text-[#DFE1E5] text-xs select-none overflow-hidden">
      {/* Profiler Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#26282D] border-b border-[#2B2D30]">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#3DDC84]" />
          <span className="font-semibold text-white">Android Profiler</span>
          <span className="text-[10px] bg-[#1E1F22] text-[#8BB9FE] px-2 py-0.5 rounded border border-[#3574F0]/30 font-mono">
            {project.packageName} (pid 14205)
          </span>
        </div>

        {/* Profiler Tabs */}
        <div className="flex items-center bg-[#1E1F22] p-0.5 rounded border border-[#3E4146]">
          <button
            onClick={() => setActiveTab('cpu')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-medium transition-colors ${
              activeTab === 'cpu' ? 'bg-[#3574F0] text-white' : 'text-[#8E919A] hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>CPU ({latest.cpu}%)</span>
          </button>

          <button
            onClick={() => setActiveTab('memory')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-medium transition-colors ${
              activeTab === 'memory' ? 'bg-[#3574F0] text-white' : 'text-[#8E919A] hover:text-white'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Memory ({latest.memory} MB)</span>
          </button>

          <button
            onClick={() => setActiveTab('network')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-medium transition-colors ${
              activeTab === 'network' ? 'bg-[#3574F0] text-white' : 'text-[#8E919A] hover:text-white'
            }`}
          >
            <Wifi className="w-3.5 h-3.5" />
            <span>Network ({latest.network} KB/s)</span>
          </button>

          <button
            onClick={() => setActiveTab('energy')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-[11px] font-medium transition-colors ${
              activeTab === 'energy' ? 'bg-[#3574F0] text-white' : 'text-[#8E919A] hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Energy ({latest.energy}%)</span>
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsRecording(!isRecording)}
            className={`p-1.5 rounded transition-colors ${isRecording ? 'bg-[#22392A] text-[#3DDC84]' : 'bg-[#2B2D30] text-[#8E919A]'}`}
            title={isRecording ? 'Pause Profiling' : 'Resume Profiling'}
          >
            {isRecording ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>

          {activeTab === 'memory' && (
            <>
              <button
                onClick={handleForceGC}
                className="px-2.5 py-1 bg-[#2B2D30] hover:bg-[#35383F] text-[#8BB9FE] rounded font-medium transition-colors"
                title="Run Java Garbage Collection"
              >
                Force GC
              </button>
              <button
                onClick={handleDumpHeap}
                className="px-2.5 py-1 bg-[#3574F0] hover:bg-[#3068D9] text-white rounded font-medium shadow-xs transition-colors"
                title="Capture HPROF Heap Dump"
              >
                Dump HPROF
              </button>
            </>
          )}

          <button
            onClick={() => setDataPoints([])}
            className="p-1.5 text-[#8E919A] hover:text-white bg-[#2B2D30] rounded"
            title="Clear Chart History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Graph Visualization Area (SVG Live Time-Series Chart) */}
      <div className="flex-1 p-4 bg-[#141517] relative flex flex-col justify-between overflow-hidden">
        {/* Graph Header info */}
        <div className="flex items-center justify-between z-15">
          <div>
            <div className="text-[13px] font-bold text-white capitalize flex items-center gap-2">
              {activeTab === 'cpu' && <Cpu className="w-4 h-4 text-[#3DDC84]" />}
              {activeTab === 'memory' && <Database className="w-4 h-4 text-[#54A0FF]" />}
              {activeTab === 'network' && <Wifi className="w-4 h-4 text-[#C757BC]" />}
              {activeTab === 'energy' && <Zap className="w-4 h-4 text-[#F59E0B]" />}
              <span>{activeTab.toUpperCase()} Usage Timeline</span>
            </div>
            <div className="text-[10px] text-[#8E919A] mt-0.5">
              Real-time ART runtime metrics sampled every 1,000ms
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="text-[#8E919A]">Current:</span>
            <span className="text-white font-bold">
              {activeTab === 'cpu' && `${latest.cpu}%`}
              {activeTab === 'memory' && `${latest.memory} MB`}
              {activeTab === 'network' && `${latest.network} KB/s`}
              {activeTab === 'energy' && `${latest.energy}%`}
            </span>
          </div>
        </div>

        {/* SVG Chart Container */}
        <div className="flex-1 relative w-full h-full flex items-center justify-center my-2">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 600 180" preserveAspectRatio="none">
            {/* Horizontal Grid lines */}
            <line x1="0" y1="0" x2="600" y2="0" stroke="#2B2D30" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="0" y1="45" x2="600" y2="45" stroke="#2B2D30" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="0" y1="90" x2="600" y2="90" stroke="#2B2D30" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="0" y1="135" x2="600" y2="135" stroke="#2B2D30" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="0" y1="180" x2="600" y2="180" stroke="#2B2D30" strokeWidth="1" />

            {/* Render Line Graph */}
            {dataPoints.length > 1 && (() => {
              const maxVal = activeTab === 'memory' ? 512 : 100;
              const points = dataPoints.map((pt, idx) => {
                const x = (idx / (Math.max(1, dataPoints.length - 1))) * 600;
                const val = activeTab === 'cpu' ? pt.cpu : activeTab === 'memory' ? pt.memory : activeTab === 'network' ? pt.network : pt.energy;
                const y = 180 - (val / maxVal) * 170;
                return `${x},${y}`;
              }).join(' ');

              const strokeColor = activeTab === 'cpu' ? '#3DDC84' : activeTab === 'memory' ? '#54A0FF' : activeTab === 'network' ? '#C757BC' : '#F59E0B';
              const fillColor = activeTab === 'cpu' ? 'rgba(61, 220, 132, 0.15)' : activeTab === 'memory' ? 'rgba(84, 160, 255, 0.15)' : activeTab === 'network' ? 'rgba(199, 87, 188, 0.15)' : 'rgba(245, 158, 11, 0.15)';

              const firstX = 0;
              const lastX = 600;
              const closedAreaPoints = `${points} ${lastX},180 ${firstX},180`;

              return (
                <g>
                  <polygon points={closedAreaPoints} fill={fillColor} />
                  <polyline
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth="2.5"
                    points={points}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              );
            })()}
          </svg>
        </div>

        {/* Footer Axis & Legend */}
        <div className="flex items-center justify-between text-[10px] text-[#8E919A] border-t border-[#2B2D30] pt-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${activeTab === 'cpu' ? 'bg-[#3DDC84]' : activeTab === 'memory' ? 'bg-[#54A0FF]' : activeTab === 'network' ? 'bg-[#C757BC]' : 'bg-[#F59E0B]'}`}></span>
              <span className="text-white font-medium">{activeTab.toUpperCase()} Thread Monitor</span>
            </span>
            <span>Sampling: 1,000 samples/sec</span>
          </div>
          <div className="flex items-center gap-3">
            <span>Window: {selectedTimeWindow}s</span>
            <span className="text-[#3DDC84] font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#3DDC84] animate-pulse"></span>
              Live Profiling Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
