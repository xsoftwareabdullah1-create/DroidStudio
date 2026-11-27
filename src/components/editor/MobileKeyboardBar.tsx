import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  ArrowUp, 
  ArrowDown, 
  RotateCcw, 
  RotateCw, 
  Copy, 
  Check, 
  Code2, 
  Sliders, 
  ChevronUp, 
  ChevronDown, 
  Braces, 
  Percent, 
  Sparkles,
  Scissors,
  Save,
  Command
} from 'lucide-react';
import { SUPPORTED_LANGUAGES, getLanguageByExtension } from '../../data/languageSupport';

interface MobileKeyboardBarProps {
  currentExtension: string;
  onInsertText: (text: string, cursorOffset?: number) => void;
  onMoveCursor: (direction: 'left' | 'right' | 'up' | 'down') => void;
  onUndo: () => void;
  onRedo: () => void;
  onTab: () => void;
  onCommentToggle: () => void;
  onSelectAll: () => void;
  onSave: () => void;
  onTriggerCompletion: () => void;
}

export const MobileKeyboardBar: React.FC<MobileKeyboardBarProps> = ({
  currentExtension,
  onInsertText,
  onMoveCursor,
  onUndo,
  onRedo,
  onTab,
  onCommentToggle,
  onSelectAll,
  onSave,
  onTriggerCompletion
}) => {
  const [activeCategory, setActiveCategory] = useState<'brackets' | 'operators' | 'keywords' | 'snippets'>('brackets');
  const [isExpanded, setIsExpanded] = useState<boolean>(true);

  // Modifier latch states (Ctrl, Alt, Shift)
  const [ctrlActive, setCtrlActive] = useState<boolean>(false);
  const [altActive, setAltActive] = useState<boolean>(false);
  const [shiftActive, setShiftActive] = useState<boolean>(false);

  const langInfo = getLanguageByExtension(currentExtension);

  const bracketPairs = [
    { label: '{ }', insert: '{\n    \n}', offset: -2 },
    { label: '( )', insert: '()', offset: -1 },
    { label: '[ ]', insert: '[]', offset: -1 },
    { label: '< >', insert: '<>', offset: -1 },
    { label: '" "', insert: '""', offset: -1 },
    { label: "' '", insert: "''", offset: -1 },
    { label: '` `', insert: '``', offset: -1 },
    { label: '${ }', insert: '${}', offset: -1 },
    { label: '{', insert: '{', offset: 0 },
    { label: '}', insert: '}', offset: 0 },
    { label: '(', insert: '(', offset: 0 },
    { label: ')', insert: ')', offset: 0 }
  ];

  const operators = [
    '=', '==', '!=', '===', '+', '-', '*', '/', '%',
    '&&', '||', '!', '?', '?:', '->', '::', '=>',
    ';', ':', ',', '.', '_', '@', '#', '$'
  ];

  const handleCtrlPress = () => {
    setCtrlActive(prev => !prev);
  };

  const handleAltPress = () => {
    setAltActive(prev => !prev);
  };

  const handleShiftPress = () => {
    setShiftActive(prev => !prev);
  };

  return (
    <div className="bg-[#18191B] border-t border-[#2B2D30] flex flex-col shrink-0 select-none shadow-2xl z-20">
      {/* Row 1: Colorful Modifier Keys (Ctrl, Alt, Shift, Esc, Ctrl+S) + Actions */}
      <div className="flex items-center gap-1.5 px-2 py-1.5 overflow-x-auto no-scrollbar border-b border-[#24262A]">
        {/* Colorful Key 1: Save (Ctrl+S) - Android Green */}
        <button
          onClick={onSave}
          className="px-2.5 py-1.5 min-w-[58px] min-h-[36px] bg-[#143220] hover:bg-[#1B4029] active:bg-[#3DDC84] text-[#3DDC84] active:text-black border border-[#3DDC84]/50 rounded-lg text-xs font-semibold shrink-0 shadow-sm flex items-center justify-center gap-1.5 transition-transform active:scale-95"
          title="Save File (Ctrl + S)"
        >
          <Save className="w-3.5 h-3.5" />
          <span className="font-mono text-[11px]">Save</span>
        </button>

        {/* Colorful Key 2: Ctrl - Vibrant Blue/Cyan */}
        <button
          onClick={handleCtrlPress}
          className={`px-2.5 py-1.5 min-w-[42px] min-h-[36px] rounded-lg text-xs font-mono font-bold shrink-0 border transition-all active:scale-95 ${
            ctrlActive
              ? 'bg-[#3574F0] text-white border-[#54A0FF] shadow-[0_0_10px_rgba(53,116,240,0.5)]'
              : 'bg-[#182C48] text-[#54A0FF] border-[#3574F0]/50 hover:bg-[#1E375B]'
          }`}
          title="Control Key (Ctrl)"
        >
          Ctrl
        </button>

        {/* Colorful Key 3: Alt - Warm Amber/Orange */}
        <button
          onClick={handleAltPress}
          className={`px-2.5 py-1.5 min-w-[38px] min-h-[36px] rounded-lg text-xs font-mono font-bold shrink-0 border transition-all active:scale-95 ${
            altActive
              ? 'bg-[#FB8C00] text-black border-[#FFA726] shadow-[0_0_10px_rgba(251,140,0,0.5)]'
              : 'bg-[#3A2916] text-[#FB8C00] border-[#FB8C00]/50 hover:bg-[#48331B]'
          }`}
          title="Alt Key"
        >
          Alt
        </button>

        {/* Colorful Key 4: Shift - Electric Purple/Magenta */}
        <button
          onClick={handleShiftPress}
          className={`px-2.5 py-1.5 min-w-[42px] min-h-[36px] rounded-lg text-xs font-mono font-bold shrink-0 border transition-all active:scale-95 ${
            shiftActive
              ? 'bg-[#C757BC] text-white border-[#E066D4] shadow-[0_0_10px_rgba(199,87,188,0.5)]'
              : 'bg-[#301B39] text-[#C757BC] border-[#C757BC]/50 hover:bg-[#3D2248]'
          }`}
          title="Shift Key"
        >
          Shift
        </button>

        {/* Colorful Key 5: Tab - Slate/Indigo */}
        <button
          onClick={onTab}
          className="px-2.5 py-1.5 min-w-[40px] min-h-[36px] bg-[#1E2638] text-[#8BB9FE] border border-[#3E4F75] hover:bg-[#253046] active:bg-[#3574F0] active:text-white rounded-lg text-xs font-mono font-semibold shrink-0 transition-transform active:scale-95"
          title="Indent Tab (4 spaces)"
        >
          Tab
        </button>

        {/* Colorful Key 6: AI Autocomplete Trigger */}
        <button
          onClick={onTriggerCompletion}
          className="px-2.5 py-1.5 min-h-[36px] bg-gradient-to-r from-[#2E1F47] to-[#1C2C47] text-[#DFE1E5] border border-purple-500/40 hover:border-purple-400 rounded-lg text-xs font-medium shrink-0 flex items-center gap-1.5 transition-transform active:scale-95"
          title="Trigger Studio Bot AI Autocomplete"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="text-[11px] font-sans">AI Auto</span>
        </button>

        {/* Undo / Redo */}
        <button
          onClick={onUndo}
          className="p-1.5 min-w-[34px] min-h-[36px] bg-[#222428] active:bg-[#3574F0] text-[#A8ABB2] active:text-white rounded-lg flex items-center justify-center shrink-0 border border-[#323438]"
          title="Undo"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onRedo}
          className="p-1.5 min-w-[34px] min-h-[36px] bg-[#222428] active:bg-[#3574F0] text-[#A8ABB2] active:text-white rounded-lg flex items-center justify-center shrink-0 border border-[#323438]"
          title="Redo"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>

        {/* Cursor Navigation (←, →, ↑, ↓) */}
        <div className="flex items-center bg-[#202226] rounded-lg border border-[#323438] p-0.5 shrink-0">
          <button
            onClick={() => onMoveCursor('left')}
            className="p-1 min-w-[30px] min-h-[30px] text-[#C4C7C5] active:bg-[#3574F0] active:text-white rounded flex items-center justify-center"
            title="Move Left"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onMoveCursor('right')}
            className="p-1 min-w-[30px] min-h-[30px] text-[#C4C7C5] active:bg-[#3574F0] active:text-white rounded flex items-center justify-center"
            title="Move Right"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onMoveCursor('up')}
            className="p-1 min-w-[30px] min-h-[30px] text-[#C4C7C5] active:bg-[#3574F0] active:text-white rounded flex items-center justify-center"
            title="Move Up"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onMoveCursor('down')}
            className="p-1 min-w-[30px] min-h-[30px] text-[#C4C7C5] active:bg-[#3574F0] active:text-white rounded flex items-center justify-center"
            title="Move Down"
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Comment toggle */}
        <button
          onClick={onCommentToggle}
          className="px-2 py-1.5 min-w-[34px] min-h-[36px] bg-[#1B3224] active:bg-[#3DDC84] text-[#3DDC84] active:text-black rounded-lg text-xs font-mono font-bold shrink-0 border border-[#3DDC84]/40"
          title="Toggle Line Comment //"
        >
          //
        </button>

        {/* Select All */}
        <button
          onClick={onSelectAll}
          className="px-2 py-1.5 min-w-[34px] min-h-[36px] bg-[#222428] active:bg-[#3574F0] text-[#8BB9FE] rounded-lg text-[11px] font-sans font-medium shrink-0 border border-[#323438]"
          title="Select All"
        >
          All
        </button>

        {/* Category Switchers */}
        <div className="flex items-center gap-0.5 ml-auto shrink-0 bg-[#222428] p-0.5 rounded-lg border border-[#323438] text-[10px]">
          <button
            onClick={() => setActiveCategory('brackets')}
            className={`px-2 py-1 rounded-md transition-colors ${activeCategory === 'brackets' ? 'bg-[#3574F0] text-white font-medium' : 'text-[#8E919A]'}`}
          >
            {`{ }`}
          </button>
          <button
            onClick={() => setActiveCategory('operators')}
            className={`px-2 py-1 rounded-md transition-colors ${activeCategory === 'operators' ? 'bg-[#3574F0] text-white font-medium' : 'text-[#8E919A]'}`}
          >
            +=
          </button>
          <button
            onClick={() => setActiveCategory('keywords')}
            className={`px-2 py-1 rounded-md transition-colors ${activeCategory === 'keywords' ? 'bg-[#3574F0] text-white font-medium' : 'text-[#8E919A]'}`}
          >
            {langInfo.name.split(' ')[0]}
          </button>
          <button
            onClick={() => setActiveCategory('snippets')}
            className={`px-2 py-1 rounded-md transition-colors ${activeCategory === 'snippets' ? 'bg-[#3574F0] text-white font-medium' : 'text-[#8E919A]'}`}
          >
            Snip
          </button>
        </div>

        {/* Toggle Collapse */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-1 text-[#8E919A] hover:text-white rounded ml-1 shrink-0"
        >
          {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Row 2: Selected Category Symbol & Keyword Strip */}
      {isExpanded && (
        <div className="flex items-center gap-1 px-2 py-1.5 overflow-x-auto no-scrollbar bg-[#141517]">
          {/* Category: Brackets */}
          {activeCategory === 'brackets' && bracketPairs.map((pair, idx) => (
            <button
              key={idx}
              onClick={() => onInsertText(pair.insert, pair.offset)}
              className="px-2.5 py-1.5 min-w-[34px] min-h-[32px] bg-[#222428] active:bg-[#3574F0] text-[#DFE1E5] active:text-white rounded-lg text-xs font-mono font-medium shrink-0 border border-[#323438] active:scale-95 transition-transform"
            >
              {pair.label}
            </button>
          ))}

          {/* Category: Operators */}
          {activeCategory === 'operators' && operators.map((op, idx) => (
            <button
              key={idx}
              onClick={() => onInsertText(` ${op} `)}
              className="px-2.5 py-1.5 min-w-[34px] min-h-[32px] bg-[#222428] active:bg-[#3574F0] text-[#54A0FF] active:text-white rounded-lg text-xs font-mono font-bold shrink-0 border border-[#323438] active:scale-95 transition-transform"
            >
              {op}
            </button>
          ))}

          {/* Category: Dynamic Language Keywords */}
          {activeCategory === 'keywords' && langInfo.keywords.map((kw, idx) => (
            <button
              key={idx}
              onClick={() => onInsertText(`${kw} `)}
              className="px-2.5 py-1.5 min-h-[32px] bg-[#291B32] active:bg-[#C757BC] text-[#E066D4] active:text-white rounded-lg text-xs font-mono font-medium shrink-0 border border-[#522964] active:scale-95 transition-transform"
            >
              {kw}
            </button>
          ))}

          {/* Category: Code Snippets */}
          {activeCategory === 'snippets' && langInfo.snippets.map((snip, idx) => (
            <button
              key={idx}
              onClick={() => onInsertText(`\n${snip.code}\n`)}
              className="px-3 py-1.5 min-h-[32px] bg-[#162E20] hover:bg-[#1E3B29] active:bg-[#3DDC84] text-[#3DDC84] active:text-black rounded-lg text-xs font-mono font-medium shrink-0 border border-[#2D6A42] active:scale-95 transition-transform flex items-center gap-1.5"
              title={snip.desc}
            >
              <Sparkles className="w-3 h-3 text-[#3DDC84]" />
              <span>{snip.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
