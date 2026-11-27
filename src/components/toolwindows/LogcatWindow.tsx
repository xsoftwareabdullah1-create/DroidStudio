import React, { useState, useRef, useEffect } from 'react';
import { LogcatEntry, LogLevel } from '../../types';
import { 
  Trash2, 
  Search, 
  ArrowDownCircle, 
  Play, 
  Pause, 
  SlidersHorizontal, 
  Bug, 
  AlertTriangle, 
  CheckCircle2, 
  FileDown 
} from 'lucide-react';

interface LogcatWindowProps {
  logs: LogcatEntry[];
  onClearLogs: () => void;
  onAddTestLog: (level: LogLevel, tag: string, message: string) => void;
}

export const LogcatWindow: React.FC<LogcatWindowProps> = ({
  logs,
  onClearLogs,
  onAddTestLog
}) => {
  const [selectedLevel, setSelectedLevel] = useState<LogLevel>('V');
  const [filterQuery, setFilterQuery] = useState('');
  const [autoScroll, setAutoScroll] = useState(true);
  const logContainerRef = useRef<HTMLDivElement>(null);

  const levelPriority: Record<LogLevel, number> = {
    V: 0,
    D: 1,
    I: 2,
    W: 3,
    E: 4
  };

  const filteredLogs = logs.filter(entry => {
    if (levelPriority[entry.level] < levelPriority[selectedLevel]) return false;
    if (filterQuery) {
      const q = filterQuery.toLowerCase();
      return (
        entry.tag.toLowerCase().includes(q) ||
        entry.message.toLowerCase().includes(q) ||
        String(entry.pid).includes(q)
      );
    }
    return true;
  });

  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  const getLevelColor = (level: LogLevel) => {
    switch (level) {
      case 'V': return 'text-[#A8ABB2]';
      case 'D': return 'text-[#54A0FF]';
      case 'I': return 'text-[#3DDC84]';
      case 'W': return 'text-[#FFB300]';
      case 'E': return 'text-[#FF5252] font-semibold';
      default: return 'text-white';
    }
  };

  const handleExportLogs = () => {
    const text = filteredLogs.map(l => `${l.timestamp} ${l.pid}-${l.tid} ${l.tag} ${l.level}: ${l.message}`).join('\n');
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `logcat_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#18191B] text-[#DFE1E5] font-mono text-[11px] select-none">
      {/* Logcat Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between px-2.5 py-1.5 bg-[#222428] border-b border-[#2B2D30] gap-2">
        <div className="flex items-center gap-2">
          {/* Device & Process Selector */}
          <div className="flex items-center gap-1 bg-[#1E1F22] border border-[#393B40] rounded px-2 py-0.5 text-[10px]">
            <span className="text-[#3DDC84]">●</span>
            <span className="text-[#DFE1E5]">Pixel 9 Pro</span>
            <span className="text-[#707277]">com.example.app (14205)</span>
          </div>

          {/* Level Dropdown */}
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value as LogLevel)}
            className="bg-[#1E1F22] border border-[#393B40] rounded px-2 py-0.5 text-[#DFE1E5] text-[10px] focus:outline-none focus:border-[#3574F0]"
          >
            <option value="V">Verbose (V)</option>
            <option value="D">Debug (D)</option>
            <option value="I">Info (I)</option>
            <option value="W">Warn (W)</option>
            <option value="E">Error (E)</option>
          </select>
        </div>

        {/* Search Query Filter */}
        <div className="flex items-center gap-1.5 bg-[#1E1F22] border border-[#393B40] rounded px-2 py-0.5 text-[10px] flex-1 max-w-xs">
          <Search className="w-3 h-3 text-[#707277]" />
          <input
            type="text"
            placeholder="Filter tag, package, regex..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            className="bg-transparent border-none text-white focus:outline-none w-full text-[10px] placeholder:text-[#5E6065]"
          />
        </div>

        {/* Quick Logcat Control Icons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => onAddTestLog('E', 'AndroidRuntime', 'FATAL EXCEPTION: main java.lang.NullPointerException')}
            className="px-2 py-0.5 bg-[#422222] hover:bg-[#522929] text-[#FF8585] rounded text-[10px] flex items-center gap-1 transition-colors"
            title="Simulate Exception"
          >
            <AlertTriangle className="w-3 h-3" />
            <span>Simulate Crash</span>
          </button>

          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`p-1 rounded transition-colors ${autoScroll ? 'bg-[#2E436E] text-[#54A0FF]' : 'text-[#8E919A] hover:bg-[#2B2D30]'}`}
            title="Auto-scroll with Output"
          >
            <ArrowDownCircle className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleExportLogs}
            className="p-1 text-[#8E919A] hover:text-[#DFE1E5] hover:bg-[#2B2D30] rounded"
            title="Export Logcat to File"
          >
            <FileDown className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={onClearLogs}
            className="p-1 text-[#8E919A] hover:text-[#FF5252] hover:bg-[#2B2D30] rounded"
            title="Clear Logcat"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Log Output Rows */}
      <div
        ref={logContainerRef}
        className="flex-1 overflow-y-auto p-2 space-y-0.5 font-mono select-text custom-scrollbar bg-[#141517]"
      >
        {filteredLogs.length === 0 ? (
          <div className="text-center py-8 text-[#5E6065]">
            No logcat entries matching current filter.
          </div>
        ) : (
          filteredLogs.map(entry => (
            <div
              key={entry.id}
              className={`flex items-start gap-2 py-0.5 px-1.5 rounded hover:bg-[#1E1F24] transition-colors ${
                entry.level === 'E' ? 'bg-[#291717]/40' : entry.level === 'W' ? 'bg-[#2B2412]/30' : ''
              }`}
            >
              <span className="text-[#6C707E] shrink-0">{entry.timestamp}</span>
              <span className="text-[#555861] shrink-0">{entry.pid}-{entry.tid}</span>
              <span className="text-[#54A0FF] shrink-0 font-medium">{entry.tag}</span>
              <span className={`shrink-0 font-bold ${getLevelColor(entry.level)}`}>{entry.level}</span>
              <span className={`flex-1 break-all ${getLevelColor(entry.level)}`}>{entry.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
