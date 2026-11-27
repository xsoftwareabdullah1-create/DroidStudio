import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, CornerDownLeft, Trash2 } from 'lucide-react';

interface TerminalWindowProps {
  packageName: string;
}

interface CommandHistoryItem {
  cmd: string;
  output: string;
}

export const TerminalWindow: React.FC<TerminalWindowProps> = ({ packageName }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandHistoryItem[]>([
    {
      cmd: 'adb devices',
      output: 'List of devices attached\nemulator-5554\tdevice product:husky model:Pixel_9_Pro device:husky transport_id:1'
    },
    {
      cmd: 'adb shell getprop ro.build.version.release',
      output: '15'
    }
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const command = inputVal.trim();
    if (!command) return;

    let response = '';
    const cmdLower = command.toLowerCase();

    if (cmdLower === 'help') {
      response = `Available ADB & Gradle commands:
  adb devices                          List connected devices
  adb logcat -d                        Dump current system logs
  adb shell pm list packages           List installed application packages
  adb shell getprop ro.build.version   Print Android release version
  adb shell dumpsys battery            Display battery level & health
  ./gradlew build                      Trigger full gradle build
  ./gradlew assembleDebug              Assemble debug APK
  clear                                Clear terminal screen`;
    } else if (cmdLower === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    } else if (cmdLower.includes('adb devices')) {
      response = 'List of devices attached\nemulator-5554\tdevice product:husky model:Pixel_9_Pro transport_id:1';
    } else if (cmdLower.includes('dumpsys battery')) {
      response = `Current Battery Service state:
  AC powered: true
  USB powered: true
  Wireless powered: false
  status: 2 (Charging)
  health: 2 (Good)
  present: true
  level: 100
  scale: 100
  voltage: 4325
  temperature: 284
  technology: Li-ion`;
    } else if (cmdLower.includes('pm list packages')) {
      response = `package:android\npackage:com.android.systemui\npackage:com.google.android.apps.nexuslauncher\npackage:${packageName}`;
    } else if (cmdLower.includes('getprop')) {
      response = '15 (Android Vanilla Ice Cream - API 35)';
    } else if (cmdLower.includes('gradlew') || cmdLower.includes('gradle')) {
      response = `> Task :app:compileDebugKotlin UP-TO-DATE\n> Task :app:packageDebug UP-TO-DATE\n> Task :app:assembleDebug\n\nBUILD SUCCESSFUL in 890ms\n10 actionable tasks: 1 executed, 9 up-to-date`;
    } else if (cmdLower.includes('adb logcat')) {
      response = `--------- beginning of main\n12:00:01.102 14205-14205 ActivityManager I: Start proc for ${packageName}\n12:00:01.305 14205-14205 ComposeState V: Recomposition successful`;
    } else {
      response = `bash: ${command}: command simulated. Type 'help' for available commands.`;
    }

    setHistory(prev => [...prev, { cmd: command, output: response }]);
    setInputVal('');
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#141517] text-[#DFE1E5] font-mono text-xs select-none">
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#1E1F22] border-b border-[#2B2D30]">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-3.5 h-3.5 text-[#54A0FF]" />
          <span className="text-[11px] font-semibold text-[#DFE1E5]">Local Terminal (ADB Shell)</span>
          <span className="text-[10px] text-[#707277]">bash 5.2</span>
        </div>
        <button
          onClick={() => setHistory([])}
          className="text-[#8E919A] hover:text-white p-1 rounded"
          title="Clear Terminal"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar select-text">
        <div className="text-[11px] text-[#707277]">
          Android Studio Terminal 2026.1 · Type <span className="text-[#3DDC84]">help</span> for command list.
        </div>

        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-1.5 text-[#3DDC84]">
              <span className="text-[#54A0FF]">android-studio:~/MyApplication$</span>
              <span className="text-white font-medium">{item.cmd}</span>
            </div>
            <pre className="text-[#BCBEC4] text-[11px] whitespace-pre-wrap leading-relaxed pl-2 border-l border-[#2B2D30]">
              {item.output}
            </pre>
          </div>
        ))}

        <form onSubmit={handleCommand} className="flex items-center gap-2 pt-1">
          <span className="text-[#54A0FF] shrink-0">android-studio:~/MyApplication$</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help', 'adb devices', './gradlew build'..."
            className="flex-1 bg-transparent border-none text-white focus:outline-none text-xs placeholder:text-[#5E6065]"
          />
        </form>
        <div ref={terminalEndRef} />
      </div>
    </div>
  );
};
