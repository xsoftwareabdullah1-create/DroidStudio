import React, { useRef, useState, useMemo, useEffect } from 'react';
import { ProjectFile, FileExtension } from '../../types';
import { KotlinIcon, XmlIcon, GradleIcon, ManifestIcon } from '../common/AndroidIcons';
import { MobileKeyboardBar } from './MobileKeyboardBar';
import { CodeCompletionPopup } from './CodeCompletionPopup';
import { SUPPORTED_LANGUAGES, getLanguageByExtension } from '../../data/languageSupport';
import { getContextualSuggestions, CodeSuggestion } from '../../data/completionSnippets';
import { 
  X, 
  Search, 
  AlignLeft, 
  Copy, 
  Check, 
  ZoomIn, 
  ZoomOut,
  FolderOpen,
  Code2,
  Save,
  Sparkles
} from 'lucide-react';

interface CodeEditorProps {
  activeFile: ProjectFile | undefined;
  openFiles: ProjectFile[];
  onSelectFile: (fileId: string) => void;
  onCloseFile: (fileId: string) => void;
  onChangeContent: (content: string) => void;
  onOpenFilePicker?: () => void;
  onSaveFile?: (fileName: string) => void;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({
  activeFile,
  openFiles,
  onSelectFile,
  onCloseFile,
  onChangeContent,
  onOpenFilePicker,
  onSaveFile
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [fontSize, setFontSize] = useState<number>(13);
  const [copied, setCopied] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [replaceTerm, setReplaceTerm] = useState('');
  const [isSaved, setIsSaved] = useState(true);
  const [saveToast, setSaveToast] = useState(false);

  // Undo/Redo history stack
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);

  // Autocomplete popup state
  const [showCompletion, setShowCompletion] = useState(false);
  const [completionSuggestions, setCompletionSuggestions] = useState<CodeSuggestion[]>([]);
  const [selectedCompletionIdx, setSelectedCompletionIdx] = useState(0);

  const currentLang = activeFile ? getLanguageByExtension(activeFile.extension) : SUPPORTED_LANGUAGES[0];

  // Save File handler (Ctrl + S)
  const triggerSave = () => {
    if (!activeFile) return;
    setIsSaved(true);
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2000);
    if (onSaveFile) {
      onSaveFile(activeFile.name);
    }
  };

  // Keyboard shortcut for Ctrl + S (and Cmd + S on Mac)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        triggerSave();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [activeFile?.name, onSaveFile]);

  const handleTextChangeWithHistory = (newVal: string) => {
    onChangeContent(newVal);
    setIsSaved(false);
    setHistory(prev => [...prev.slice(0, historyIdx + 1), newVal]);
    setHistoryIdx(prev => prev + 1);

    // Compute contextual completion
    if (textareaRef.current) {
      const cursor = textareaRef.current.selectionStart;
      const textBeforeCursor = newVal.substring(0, cursor);
      const lines = textBeforeCursor.split('\n');
      const currentLine = lines[lines.length - 1] || '';
      const lastWord = currentLine.trim().split(/\s+/).pop() || '';

      if (lastWord.length >= 2 || lastWord.endsWith('.')) {
        const suggestions = getContextualSuggestions(currentLine, activeFile?.extension || 'kt');
        setCompletionSuggestions(suggestions);
        setSelectedCompletionIdx(0);
        setShowCompletion(true);
      } else if (lastWord.length === 0) {
        setShowCompletion(false);
      }
    }
  };

  // Programmatic insertion for Mobile Keyboard Bar & Code Completion
  const handleInsertText = (text: string, cursorOffset = 0) => {
    if (!textareaRef.current || !activeFile) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const content = activeFile.content;

    const newContent = content.substring(0, start) + text + content.substring(end);
    handleTextChangeWithHistory(newContent);

    const targetPos = start + text.length + cursorOffset;
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(targetPos, targetPos);
    }, 15);
  };

  // Apply code completion item
  const handleApplyCompletion = (suggestion: CodeSuggestion) => {
    if (!textareaRef.current || !activeFile) return;
    const textarea = textareaRef.current;
    const cursor = textarea.selectionStart;
    const content = activeFile.content;

    // Find the current typed token prefix to replace
    const textBefore = content.substring(0, cursor);
    const match = textBefore.match(/([a-zA-Z0-9_@.]+)$/);
    const prefixLen = match ? match[1].length : 0;
    const replaceStart = cursor - prefixLen;

    const newContent = content.substring(0, replaceStart) + suggestion.insertText + content.substring(cursor);
    handleTextChangeWithHistory(newContent);
    setShowCompletion(false);

    const offset = suggestion.cursorOffset || 0;
    const newPos = replaceStart + suggestion.insertText.length + offset;
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(newPos, newPos);
    }, 20);
  };

  // Move cursor via arrows on mobile
  const handleMoveCursor = (direction: 'left' | 'right' | 'up' | 'down') => {
    if (!textareaRef.current || !activeFile) return;
    const textarea = textareaRef.current;
    const pos = textarea.selectionStart;

    let newPos = pos;
    if (direction === 'left') newPos = Math.max(0, pos - 1);
    if (direction === 'right') newPos = Math.min(activeFile.content.length, pos + 1);
    if (direction === 'up') newPos = Math.max(0, pos - 35);
    if (direction === 'down') newPos = Math.min(activeFile.content.length, pos + 35);

    textarea.focus();
    textarea.setSelectionRange(newPos, newPos);
  };

  const handleTab = () => {
    handleInsertText('    ');
  };

  const handleCommentToggle = () => {
    if (!textareaRef.current || !activeFile) return;
    const textarea = textareaRef.current;
    const start = textarea.selectionStart;
    const content = activeFile.content;

    const lastNewline = content.lastIndexOf('\n', start - 1);
    const lineStart = lastNewline === -1 ? 0 : lastNewline + 1;
    const line = content.substring(lineStart);

    if (line.trim().startsWith('//')) {
      const updated = content.substring(0, lineStart) + line.replace(/^\s*\/\/\s?/, '');
      handleTextChangeWithHistory(updated);
    } else {
      const updated = content.substring(0, lineStart) + '// ' + content.substring(lineStart);
      handleTextChangeWithHistory(updated);
    }
  };

  const handleSelectAll = () => {
    if (!textareaRef.current) return;
    textareaRef.current.focus();
    textareaRef.current.select();
  };

  const handleUndo = () => {
    if (historyIdx > 0) {
      setHistoryIdx(prev => prev - 1);
      onChangeContent(history[historyIdx - 1]);
    }
  };

  const handleRedo = () => {
    if (historyIdx < history.length - 1) {
      setHistoryIdx(prev => prev + 1);
      onChangeContent(history[historyIdx + 1]);
    }
  };

  const handleCopyCode = () => {
    if (!activeFile) return;
    navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormatCode = () => {
    if (!activeFile) return;
    const lines = activeFile.content.split('\n');
    let indent = 0;
    const formatted = lines.map(line => {
      const trimmed = line.trim();
      if (trimmed.startsWith('}') || trimmed.startsWith('</') || trimmed.startsWith(']')) {
        indent = Math.max(0, indent - 1);
      }
      const formattedLine = '    '.repeat(indent) + trimmed;
      if (trimmed.endsWith('{') || trimmed.endsWith('[') || (trimmed.startsWith('<') && !trimmed.endsWith('/>') && !trimmed.startsWith('</') && !trimmed.startsWith('<?'))) {
        indent++;
      }
      return formattedLine;
    }).join('\n');
    handleTextChangeWithHistory(formatted);
  };

  const handleSearchReplace = () => {
    if (!activeFile || !searchTerm) return;
    const updated = activeFile.content.replaceAll(searchTerm, replaceTerm);
    handleTextChangeWithHistory(updated);
  };

  const linesCount = useMemo(() => {
    if (!activeFile) return 1;
    return activeFile.content.split('\n').length;
  }, [activeFile?.content]);

  const charCount = activeFile?.content.length || 0;

  const getTabIcon = (file: ProjectFile) => {
    if (file.extension === 'kt') return <KotlinIcon className="w-3.5 h-3.5" />;
    if (file.extension === 'xml' && file.module === 'manifest') return <ManifestIcon className="w-3.5 h-3.5" />;
    if (file.extension === 'xml') return <XmlIcon className="w-3.5 h-3.5" />;
    if (file.extension === 'kts' || file.extension === 'gradle') return <GradleIcon className="w-3.5 h-3.5" />;
    const lang = getLanguageByExtension(file.extension);
    return <span className="text-[11px]">{lang.icon}</span>;
  };

  if (!activeFile) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-[#1E1F22] text-[#707277] p-6 text-center select-none">
        <span className="text-4xl mb-3">📱</span>
        <h3 className="text-sm font-semibold text-[#C4C7C5]">No file open</h3>
        <p className="text-xs text-[#707277] mt-1 max-w-xs mb-4">
          Select a file from the Project panel on the left or open one from your device.
        </p>
        {onOpenFilePicker && (
          <button
            onClick={onOpenFilePicker}
            className="px-3 py-1.5 bg-[#3574F0] text-white text-xs rounded-lg flex items-center gap-1.5 shadow-md active:scale-95 transition-all"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Open from Phone</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#1E1F22] overflow-hidden select-none relative">
      {/* File Tabs Bar */}
      <div className="flex items-center bg-[#18191B] border-b border-[#2B2D30] overflow-x-auto no-scrollbar shrink-0">
        <div className="flex items-center">
          {openFiles.map((file) => {
            const isActive = file.id === activeFile.id;
            return (
              <div
                key={file.id}
                onClick={() => onSelectFile(file.id)}
                className={`flex items-center gap-2 px-3 py-2 border-r border-[#2B2D30] cursor-pointer text-xs whitespace-nowrap transition-colors border-t-2 ${
                  isActive
                    ? 'bg-[#1E1F22] text-[#DFE1E5] border-t-[#3574F0] font-medium'
                    : 'text-[#8E919A] hover:bg-[#222428] border-t-transparent hover:text-[#C4C7C5]'
                }`}
              >
                {getTabIcon(file)}
                <span className="text-[12px]">{file.name}</span>
                {!isSaved && isActive && (
                  <span className="text-[#3574F0] font-bold" title="Unsaved changes">•</span>
                )}
                {openFiles.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onCloseFile(file.id);
                    }}
                    className="p-0.5 hover:bg-[#323438] hover:text-white rounded text-[#707277] ml-1"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Editor Utility Actions */}
        <div className="ml-auto flex items-center gap-1 px-2 shrink-0">
          {/* Quick Save Ctrl + S button */}
          <button
            onClick={triggerSave}
            className="p-1.5 text-[#3DDC84] hover:bg-[#22392A] rounded transition-colors flex items-center gap-1"
            title="Save File (Ctrl + S)"
          >
            <Save className="w-3.5 h-3.5" />
            <span className="text-[10px] font-mono hidden sm:inline">Ctrl+S</span>
          </button>

          {onOpenFilePicker && (
            <button
              onClick={onOpenFilePicker}
              className="p-1.5 text-[#8E919A] hover:text-[#DFE1E5] hover:bg-[#2B2D30] rounded transition-colors"
              title="Open File From Device"
            >
              <FolderOpen className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={() => setShowSearch(!showSearch)}
            className={`p-1.5 rounded transition-colors ${showSearch ? 'bg-[#2E436E] text-white' : 'text-[#8E919A] hover:text-[#DFE1E5] hover:bg-[#2B2D30]'}`}
            title="Find and Replace"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleFormatCode}
            className="p-1.5 text-[#8E919A] hover:text-[#DFE1E5] hover:bg-[#2B2D30] rounded transition-colors"
            title="Reformat Code (Ctrl+Alt+L)"
          >
            <AlignLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setFontSize(prev => Math.min(prev + 1, 20))}
            className="p-1.5 text-[#8E919A] hover:text-[#DFE1E5] hover:bg-[#2B2D30] rounded transition-colors hidden sm:block"
            title="Increase Font Size"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setFontSize(prev => Math.max(prev - 1, 10))}
            className="p-1.5 text-[#8E919A] hover:text-[#DFE1E5] hover:bg-[#2B2D30] rounded transition-colors hidden sm:block"
            title="Decrease Font Size"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleCopyCode}
            className="p-1.5 text-[#8E919A] hover:text-[#DFE1E5] hover:bg-[#2B2D30] rounded transition-colors"
            title="Copy Code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#3DDC84]" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Save Notification Toast */}
      {saveToast && (
        <div className="absolute top-10 right-4 z-50 bg-[#143220] border border-[#3DDC84] text-[#3DDC84] text-xs px-3 py-1.5 rounded-lg shadow-xl flex items-center gap-2 animate-in fade-in duration-150">
          <Check className="w-3.5 h-3.5" />
          <span>Saved {activeFile.name} (Ctrl+S)</span>
        </div>
      )}

      {/* Find & Replace Bar */}
      {showSearch && (
        <div className="bg-[#26282D] border-b border-[#35383F] px-3 py-2 flex flex-wrap items-center gap-2 text-xs">
          <div className="flex items-center gap-1.5 bg-[#1E1F22] border border-[#3E4146] rounded px-2 py-1">
            <span className="text-[10px] text-[#8E919A]">Find:</span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="bg-transparent border-none text-[#DFE1E5] text-xs focus:outline-none w-28 sm:w-40"
            />
          </div>
          <div className="flex items-center gap-1.5 bg-[#1E1F22] border border-[#3E4146] rounded px-2 py-1">
            <span className="text-[10px] text-[#8E919A]">Replace:</span>
            <input
              type="text"
              value={replaceTerm}
              onChange={(e) => setReplaceTerm(e.target.value)}
              placeholder="With..."
              className="bg-transparent border-none text-[#DFE1E5] text-xs focus:outline-none w-28 sm:w-40"
            />
          </div>
          <button
            onClick={handleSearchReplace}
            disabled={!searchTerm}
            className="px-2.5 py-1 bg-[#3574F0] hover:bg-[#3068D9] disabled:opacity-40 text-white rounded text-[11px] font-medium"
          >
            Replace All
          </button>
          <button
            onClick={() => setShowSearch(false)}
            className="p-1 text-[#8E919A] hover:text-white rounded ml-auto"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Breadcrumb Path & Active Language Bar */}
      <div className="flex items-center gap-1 px-3 py-1 bg-[#1E1F22] border-b border-[#26282B] text-[11px] text-[#707277] overflow-x-auto no-scrollbar">
        {activeFile.path.split('/').map((part, idx, arr) => (
          <React.Fragment key={idx}>
            <span className={idx === arr.length - 1 ? 'text-[#DFE1E5] font-medium' : 'hover:text-[#A8ABB2]'}>
              {part}
            </span>
            {idx < arr.length - 1 && <span className="text-[#4E5157]">/</span>}
          </React.Fragment>
        ))}

        <div className="ml-auto flex items-center gap-2 shrink-0">
          <span className="text-[10px] bg-[#26282D] text-[#8BB9FE] px-2 py-0.5 rounded border border-[#323438] flex items-center gap-1">
            <span>{currentLang.icon}</span>
            <span>{currentLang.name}</span>
          </span>
          <span className="text-[10px] text-[#555861] font-mono hidden sm:inline">
            UTF-8 · {linesCount}L {charCount}C
          </span>
        </div>
      </div>

      {/* Editor Main Canvas with Line Numbers & Colorful Code */}
      <div className="flex-1 flex overflow-hidden relative font-mono">
        {/* Line Numbers Gutter */}
        <div
          className="bg-[#18191B] text-[#4E5157] select-none py-3 px-2 text-right border-r border-[#26282B] font-mono text-xs overflow-hidden shrink-0"
          style={{ width: `${Math.max(38, String(linesCount).length * 9 + 18)}px`, fontSize: `${fontSize}px`, lineHeight: '1.5' }}
        >
          {Array.from({ length: linesCount }, (_, i) => (
            <div key={i + 1} className="leading-[1.5] text-[#555861]">
              {i + 1}
            </div>
          ))}
        </div>

        {/* Single editable layer: avoids duplicated/ghost syntax-highlighted text on mobile */}
        <div className="flex-1 min-w-0 relative overflow-auto custom-scrollbar">
          <textarea
            ref={textareaRef}
            value={activeFile.content}
            onChange={(e) => handleTextChangeWithHistory(e.target.value)}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            aria-label={`Code editor: ${activeFile.name}`}
            className="block w-full h-full min-w-0 p-3 bg-transparent text-[#DFE1E5] caret-[#54A0FF] font-mono text-left focus:outline-none resize-none leading-[1.5] whitespace-pre overflow-auto"
            style={{ fontSize: `${fontSize}px`, tabSize: 4 }}
          />
        </div>
      </div>

      {/* Studio Bot Contextual Code Completion Popup */}
      {showCompletion && (
        <CodeCompletionPopup
          suggestions={completionSuggestions}
          selectedIndex={selectedCompletionIdx}
          onSelectIndex={setSelectedCompletionIdx}
          onApplySuggestion={handleApplyCompletion}
          onClose={() => setShowCompletion(false)}
        />
      )}

      {/* Advanced Mobile Developer Keyboard Bar with Colorful Keys (Ctrl, Alt, Shift, Ctrl+S) */}
      <MobileKeyboardBar
        currentExtension={activeFile.extension}
        onInsertText={handleInsertText}
        onMoveCursor={handleMoveCursor}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onTab={handleTab}
        onCommentToggle={handleCommentToggle}
        onSelectAll={handleSelectAll}
        onSave={triggerSave}
        onTriggerCompletion={() => {
          const suggestions = getContextualSuggestions('', activeFile.extension);
          setCompletionSuggestions(suggestions);
          setShowCompletion(true);
        }}
      />
    </div>
  );
};
