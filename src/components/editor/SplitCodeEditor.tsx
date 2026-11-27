import React, { useState } from 'react';
import { ProjectFile } from '../../types';
import { CodeEditor } from './CodeEditor';
import { 
  Columns2, 
  Rows2, 
  Square, 
  X, 
  Maximize2,
  SplitSquareVertical,
  SplitSquareHorizontal
} from 'lucide-react';

export type SplitOrientation = 'none' | 'vertical' | 'horizontal';

interface SplitCodeEditorProps {
  files: ProjectFile[];
  primaryActiveFile: ProjectFile | undefined;
  primaryOpenFiles: ProjectFile[];
  onSelectPrimaryFile: (fileId: string) => void;
  onClosePrimaryFile: (fileId: string) => void;
  onChangeContent: (fileId: string, content: string) => void;
  onOpenFilePicker?: () => void;
  onSaveFile?: (fileName: string) => void;
}

export const SplitCodeEditor: React.FC<SplitCodeEditorProps> = ({
  files,
  primaryActiveFile,
  primaryOpenFiles,
  onSelectPrimaryFile,
  onClosePrimaryFile,
  onChangeContent,
  onOpenFilePicker,
  onSaveFile
}) => {
  const [orientation, setOrientation] = useState<SplitOrientation>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches) {
      return 'none';
    }
    return 'vertical';
  });

  // Secondary Pane (Pane 2) state
  const defaultSecondaryFile = files.find(f => f.id !== primaryActiveFile?.id) || files[0];
  const [secondaryActiveFileId, setSecondaryActiveFileId] = useState<string>(
    defaultSecondaryFile?.id || ''
  );
  const [secondaryOpenFileIds, setSecondaryOpenFileIds] = useState<string[]>([
    defaultSecondaryFile?.id || ''
  ]);

  const secondaryActiveFile = files.find(f => f.id === secondaryActiveFileId);
  const secondaryOpenFiles = files.filter(f => secondaryOpenFileIds.includes(f.id));

  const handleSelectSecondaryFile = (fileId: string) => {
    if (!secondaryOpenFileIds.includes(fileId)) {
      setSecondaryOpenFileIds(prev => [...prev, fileId]);
    }
    setSecondaryActiveFileId(fileId);
  };

  const handleCloseSecondaryFile = (fileId: string) => {
    const remaining = secondaryOpenFileIds.filter(id => id !== fileId);
    setSecondaryOpenFileIds(remaining);
    if (secondaryActiveFileId === fileId) {
      setSecondaryActiveFileId(remaining[remaining.length - 1] || '');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#1E1F22]">
      {/* Split Control Header Strip */}
      <div className="flex items-center justify-between px-3 py-1 bg-[#18191B] border-b border-[#2B2D30] text-[11px] select-none shrink-0">
        <div className="flex items-center gap-1.5 text-[#8E919A]">
          <span>Editor Split Layout:</span>
          <div className="flex items-center bg-[#222428] rounded border border-[#323438] p-0.5">
            <button
              onClick={() => setOrientation('none')}
              className={`px-2 py-0.5 rounded flex items-center gap-1 transition-colors ${
                orientation === 'none' ? 'bg-[#3574F0] text-white font-medium' : 'text-[#8E919A] hover:text-white'
              }`}
              title="Single Editor Pane"
            >
              <Square className="w-3 h-3" />
              <span>Single</span>
            </button>
            <button
              onClick={() => setOrientation('vertical')}
              className={`px-2 py-0.5 rounded flex items-center gap-1 transition-colors ${
                orientation === 'vertical' ? 'bg-[#3574F0] text-white font-medium' : 'text-[#8E919A] hover:text-white'
              }`}
              title="Side-by-Side Vertical Split (2 Columns)"
            >
              <Columns2 className="w-3 h-3" />
              <span>Side-by-Side</span>
            </button>
            <button
              onClick={() => setOrientation('horizontal')}
              className={`px-2 py-0.5 rounded flex items-center gap-1 transition-colors ${
                orientation === 'horizontal' ? 'bg-[#3574F0] text-white font-medium' : 'text-[#8E919A] hover:text-white'
              }`}
              title="Stacked Horizontal Split (2 Rows)"
            >
              <Rows2 className="w-3 h-3" />
              <span>Stacked</span>
            </button>
          </div>
        </div>

        {orientation !== 'none' && (
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-[#3DDC84] font-medium hidden sm:inline">
              Dual File Reference Active
            </span>
            <button
              onClick={() => setOrientation('none')}
              className="px-2 py-0.5 bg-[#2E3137] hover:bg-[#3E424B] text-[#DFE1E5] rounded text-[10px] flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              <span>Close Split</span>
            </button>
          </div>
        )}
      </div>

      {/* Editor Panes Canvas */}
      <div className={`flex-1 flex overflow-hidden ${orientation === 'horizontal' ? 'flex-col' : 'flex-row'}`}>
        {/* Pane 1 (Primary File) */}
        <div className="flex-1 h-full overflow-hidden">
          <CodeEditor
            activeFile={primaryActiveFile}
            openFiles={primaryOpenFiles}
            onSelectFile={onSelectPrimaryFile}
            onCloseFile={onClosePrimaryFile}
            onChangeContent={(newContent) => {
              if (primaryActiveFile) {
                onChangeContent(primaryActiveFile.id, newContent);
              }
            }}
            onOpenFilePicker={onOpenFilePicker}
            onSaveFile={onSaveFile}
          />
        </div>

        {/* Pane 2 (Secondary File if split is enabled) */}
        {orientation !== 'none' && (
          <div
            className={`flex-1 h-full overflow-hidden ${
              orientation === 'vertical'
                ? 'border-l border-[#2B2D30]'
                : 'border-t border-[#2B2D30]'
            }`}
          >
            <CodeEditor
              activeFile={secondaryActiveFile}
              openFiles={secondaryOpenFiles.length > 0 ? secondaryOpenFiles : files.slice(0, 3)}
              onSelectFile={handleSelectSecondaryFile}
              onCloseFile={handleCloseSecondaryFile}
              onChangeContent={(newContent) => {
                if (secondaryActiveFile) {
                  onChangeContent(secondaryActiveFile.id, newContent);
                }
              }}
              onOpenFilePicker={onOpenFilePicker}
              onSaveFile={onSaveFile}
            />
          </div>
        )}
      </div>
    </div>
  );
};
