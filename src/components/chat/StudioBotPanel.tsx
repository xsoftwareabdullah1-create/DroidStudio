import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Trash2, 
  Copy, 
  Check, 
  ArrowRight, 
  X, 
  Code2, 
  RefreshCw,
  FileCode,
  CornerDownLeft
} from 'lucide-react';
import { ProjectFile } from '../../types';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface StudioBotPanelProps {
  isOpen: boolean;
  onClose: () => void;
  activeFile: ProjectFile | undefined;
  onInsertCodeToEditor: (codeSnippet: string) => void;
}

export const StudioBotPanel: React.FC<StudioBotPanelProps> = ({
  isOpen,
  onClose,
  activeFile,
  onInsertCodeToEditor
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Hello! I am **Studio Bot**, your AI developer companion with a Gemini-enabled backend.\n\nI can help you build Android apps, write Jetpack Compose UI, debug Kotlin code, refactor XML layouts, or explain Android Architecture Components. How can I help you today?`,
      timestamp: '12:00'
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const quickPrompts = [
    'Generate Compose TopAppBar with search',
    'Explain Android ViewModel StateFlow',
    'How do I add Room database in Kotlin?',
    'Fix recomposition performance'
  ];

  const handleSendMessage = async (userPrompt?: string) => {
    const text = (userPrompt || inputValue).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const apiBase = (import.meta as any).env?.VITE_API_BASE_URL?.replace(/\/$/, '') || '';
      const response = await fetch(`${apiBase}/api/gemini/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.filter(m => m.id !== 'welcome').slice(-8).map(m => ({ role: m.role, content: m.content })),
          activeFileName: activeFile?.name,
          activeFileContent: activeFile?.content
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || `Studio Bot server returned HTTP ${response.status}`);
      const botReply = data.reply || 'No response received from Studio Bot.';

      const botMsg: ChatMessage = {
        id: `bot_${Date.now()}`,
        role: 'assistant',
        content: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      console.error('Error in Studio Bot:', err);
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        role: 'assistant',
        content: `Studio Bot connection failed: ${err.message || 'Network error'}. Check your internet connection and the configured AI backend URL.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Simple parser to extract and render markdown code blocks with "Insert" and "Copy" actions
  const renderMessageContent = (content: string, msgId: string) => {
    const parts = content.split(/(```[\s\S]*?```)/g);

    return parts.map((part, index) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const lines = part.slice(3, -3).trim().split('\n');
        const lang = lines[0].trim();
        const code = lines.slice(lang ? 1 : 0).join('\n');
        const blockId = `${msgId}_code_${index}`;

        return (
          <div key={index} className="my-2 bg-[#141517] rounded-xl border border-[#323438] overflow-hidden text-xs font-mono">
            <div className="flex items-center justify-between px-3 py-1.5 bg-[#1E1F22] border-b border-[#2B2D30] text-[10px] text-[#8E919A]">
              <span className="font-semibold uppercase text-[#54A0FF]">{lang || 'Code'}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onInsertCodeToEditor(code)}
                  className="hover:text-[#3DDC84] text-[#8BB9FE] flex items-center gap-1 transition-colors"
                  title="Insert code into active editor file"
                >
                  <Code2 className="w-3 h-3" />
                  <span>Insert to Editor</span>
                </button>
                <button
                  onClick={() => handleCopyCode(code, blockId)}
                  className="hover:text-white flex items-center gap-1 transition-colors"
                >
                  {copiedId === blockId ? <Check className="w-3 h-3 text-[#3DDC84]" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedId === blockId ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
            <pre className="p-3 text-[#DFE1E5] overflow-x-auto custom-scrollbar leading-relaxed whitespace-pre">
              {code}
            </pre>
          </div>
        );
      }

      return (
        <span key={index} className="whitespace-pre-wrap leading-relaxed">
          {part}
        </span>
      );
    });
  };

  return (
    <div className="w-full sm:w-[380px] lg:w-[420px] h-full bg-[#1E1F22] border-l border-[#2B2D30] flex flex-col overflow-hidden text-[#DFE1E5] select-none text-xs shrink-0 z-30 shadow-2xl">
      {/* Top Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#26282D] border-b border-[#2B2D30]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#3574F0] to-[#3DDC84] flex items-center justify-center text-white shadow-xs">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-xs text-white">Studio Bot</h3>
              <span className="text-[9px] bg-[#143220] text-[#3DDC84] px-1.5 py-0.2 rounded font-mono font-medium">
                Gemini 3.8
              </span>
            </div>
            <p className="text-[10px] text-[#8E919A]">AI Android Developer Assistant</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setMessages(messages.slice(0, 1))}
            className="p-1.5 text-[#8E919A] hover:text-white hover:bg-[#323438] rounded transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8E919A] hover:text-white hover:bg-[#323438] rounded transition-colors"
            title="Close Studio Bot"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Active File Context Chip */}
      {activeFile && (
        <div className="px-3 py-1.5 bg-[#18191B] border-b border-[#26282B] flex items-center gap-1.5 text-[10px] text-[#8E919A] truncate">
          <FileCode className="w-3 h-3 text-[#54A0FF] shrink-0" />
          <span className="truncate">Active Context: <span className="text-white font-mono">{activeFile.name}</span></span>
        </div>
      )}

      {/* Chat Messages Feed */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar bg-[#18191B]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[92%] rounded-2xl p-3 text-xs shadow-xs ${
                msg.role === 'user'
                  ? 'bg-[#2E436E] text-white rounded-br-xs'
                  : 'bg-[#26282D] text-[#BCBEC4] border border-[#35383F] rounded-bl-xs'
              }`}
            >
              {renderMessageContent(msg.content, msg.id)}
            </div>
            <span className="text-[9px] text-[#555861] mt-1 px-1">{msg.timestamp}</span>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 p-3 bg-[#26282D] rounded-2xl border border-[#35383F] w-fit text-xs text-[#8BB9FE]">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#3DDC84]" />
            <span>Studio Bot is thinking...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Chips */}
      <div className="px-3 py-2 bg-[#202226] border-t border-[#2B2D30] overflow-x-auto no-scrollbar flex items-center gap-1.5">
        {quickPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="px-2.5 py-1 bg-[#2B2D32] hover:bg-[#3574F0] hover:text-white text-[#8E919A] rounded-full text-[10px] whitespace-nowrap transition-colors border border-[#393B40] shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Composer */}
      <div className="p-2.5 bg-[#26282D] border-t border-[#2B2D30]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center gap-2 bg-[#1E1F22] border border-[#3E4146] focus-within:border-[#3574F0] rounded-xl px-2.5 py-1.5 transition-colors"
        >
          <input
            type="text"
            autoComplete="off"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask Studio Bot about Compose, Kotlin, errors..."
            className="flex-1 bg-transparent border-none text-white focus:outline-none text-xs placeholder:text-[#5E6065]"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isLoading}
            className="p-1.5 bg-[#3574F0] hover:bg-[#3068D9] disabled:opacity-40 text-white rounded-lg transition-transform active:scale-95 shrink-0"
            title="Send prompt (Enter)"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
