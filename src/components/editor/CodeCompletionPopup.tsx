import React from 'react';
import { CodeSuggestion } from '../../data/completionSnippets';
import { Sparkles, Code2, BookOpen, X, Check } from 'lucide-react';

interface CodeCompletionPopupProps {
  suggestions: CodeSuggestion[];
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onApplySuggestion: (suggestion: CodeSuggestion) => void;
  onClose: () => void;
  position?: { top: number; left: number };
}

export const CodeCompletionPopup: React.FC<CodeCompletionPopupProps> = ({
  suggestions,
  selectedIndex,
  onSelectIndex,
  onApplySuggestion,
  onClose
}) => {
  if (suggestions.length === 0) return null;

  const currentSuggestion = suggestions[selectedIndex] || suggestions[0];

  const getTypeBadge = (type: CodeSuggestion['type']) => {
    switch (type) {
      case 'ai':
        return (
          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-gradient-to-r from-purple-500/30 to-blue-500/30 text-[#8BB9FE] border border-blue-400/40 flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5 text-amber-300" />
            <span>AI</span>
          </span>
        );
      case 'composable':
        return (
          <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-[#3E2342] text-[#C757BC] border border-[#C757BC]/40">
            @C
          </span>
        );
      case 'keyword':
        return (
          <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-[#3A2A1A] text-[#FB8C00] border border-[#FB8C00]/40">
            kw
          </span>
        );
      case 'method':
        return (
          <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-[#1B3A28] text-[#3DDC84] border border-[#3DDC84]/40">
            m()
          </span>
        );
      case 'class':
        return (
          <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-[#1C2C47] text-[#54A0FF] border border-[#54A0FF]/40">
            cls
          </span>
        );
      case 'snippet':
        return (
          <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-[#303020] text-[#FBBC04] border border-[#FBBC04]/40">
            {`{ }`}
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="absolute left-2 right-2 sm:left-12 sm:right-auto sm:w-[460px] bottom-14 z-40 bg-[#26282D] border border-[#3E4146] rounded-xl shadow-2xl overflow-hidden flex flex-col font-sans select-none text-xs animate-in fade-in duration-100">
      {/* Header Bar */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#1E1F22] border-b border-[#35383F] text-[11px]">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#3DDC84]" />
          <span className="font-semibold text-white">Studio Bot Code Completion</span>
          <span className="text-[10px] text-[#8E919A]">({suggestions.length} suggestions)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#707277] hidden sm:inline">Tap or Enter to apply</span>
          <button onClick={onClose} className="p-0.5 text-[#8E919A] hover:text-white rounded">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Split: Suggestions List + Documentation Pane */}
      <div className="flex flex-col sm:flex-row max-h-56 sm:max-h-64 overflow-hidden">
        {/* Left: Scrollable List of suggestions */}
        <div className="w-full sm:w-3/5 overflow-y-auto p-1 space-y-0.5 custom-scrollbar border-b sm:border-b-0 sm:border-r border-[#35383F]">
          {suggestions.map((item, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <div
                key={item.id}
                onClick={() => onApplySuggestion(item)}
                onMouseEnter={() => onSelectIndex(idx)}
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#2E436E] text-white font-medium shadow-xs'
                    : 'hover:bg-[#202226] text-[#DFE1E5]'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  {getTypeBadge(item.type)}
                  <span className="truncate text-xs font-mono">{item.label}</span>
                </div>
                <span className="text-[10px] text-[#8E919A] truncate ml-2 font-mono">{item.detail}</span>
              </div>
            );
          })}
        </div>

        {/* Right: Documentation & Quick Spec Pane */}
        {currentSuggestion && (
          <div className="w-full sm:w-2/5 p-2.5 bg-[#1E1F22] flex flex-col overflow-y-auto text-xs custom-scrollbar">
            <div className="flex items-center gap-1.5 text-[10px] text-[#8BB9FE] font-mono pb-1 border-b border-[#2E3137]">
              <BookOpen className="w-3 h-3" />
              <span>Doc &amp; Signature</span>
            </div>
            <div className="font-semibold text-white mt-1.5 truncate font-mono text-[11px]">
              {currentSuggestion.label}
            </div>
            <div className="text-[10px] text-[#3DDC84] font-mono mt-0.5">
              {currentSuggestion.detail}
            </div>
            <p className="text-[11px] text-[#BCBEC4] leading-relaxed mt-2 select-text">
              {currentSuggestion.documentation}
            </p>

            <button
              onClick={() => onApplySuggestion(currentSuggestion)}
              className="mt-auto pt-2 flex items-center justify-center gap-1.5 py-1 bg-[#3574F0] hover:bg-[#3068D9] text-white rounded text-[11px] font-medium shadow-sm transition-transform active:scale-95"
            >
              <Check className="w-3 h-3" />
              <span>Insert Snippet</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
