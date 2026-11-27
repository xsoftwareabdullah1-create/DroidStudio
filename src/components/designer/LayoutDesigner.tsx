import React, { useState } from 'react';
import { ProjectFile } from '../../types';
import { 
  Layers, 
  Smartphone, 
  Settings2, 
  Plus, 
  Trash2, 
  Sliders, 
  Type, 
  Image as ImageIcon, 
  ToggleLeft, 
  Square, 
  Columns, 
  Rows, 
  MousePointer, 
  Sparkles,
  Maximize2
} from 'lucide-react';

interface LayoutDesignerProps {
  activeFile: ProjectFile | undefined;
  onCodeChange?: (content: string) => void;
}

interface ComponentNode {
  id: string;
  type: 'Text' | 'Button' | 'Card' | 'Image' | 'Switch' | 'TextField' | 'FloatingActionButton' | 'Row' | 'Column';
  label: string;
  text?: string;
  color?: string;
  bgColor?: string;
  fontSize?: number;
  elevation?: number;
  active?: boolean;
}

export const LayoutDesigner: React.FC<LayoutDesignerProps> = ({
  activeFile,
  onCodeChange
}) => {
  const [surfaceMode, setSurfaceMode] = useState<'design' | 'blueprint' | 'both'>('design');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('node-1');
  const [activeTab, setActiveTab] = useState<'palette' | 'tree' | 'attributes'>('palette');

  // Interactive component elements that can be visually modified
  const [components, setComponents] = useState<ComponentNode[]>([
    { id: 'node-1', type: 'Text', label: 'App Title', text: 'Cupcake & Brew', fontSize: 22, color: '#2D1E18' },
    { id: 'node-2', type: 'Text', label: 'Subtitle', text: 'Artisanal Roastery & Fresh Bakery', fontSize: 13, color: '#8D6E63' },
    { id: 'node-3', type: 'Card', label: 'Featured Product Card', text: 'Caramel Macchiato · $4.95', bgColor: '#FFFFFF', elevation: 3 },
    { id: 'node-4', type: 'Button', label: 'Primary CTA Button', text: 'Order Now', bgColor: '#4A2810', color: '#FFFFFF' },
    { id: 'node-5', type: 'Switch', label: 'Delivery Toggle', text: 'Express Delivery', active: true },
    { id: 'node-6', type: 'FloatingActionButton', label: 'Quick Order FAB', text: '+', bgColor: '#E65100', color: '#FFFFFF' }
  ]);

  const selectedComponent = components.find(c => c.id === selectedNodeId);

  const handleUpdateSelected = (updatedFields: Partial<ComponentNode>) => {
    setComponents(prev => prev.map(item => item.id === selectedNodeId ? { ...item, ...updatedFields } : item));
  };

  const handleAddComponent = (type: ComponentNode['type']) => {
    const newId = `node-${Date.now()}`;
    const newItem: ComponentNode = {
      id: newId,
      type,
      label: `New ${type}`,
      text: type === 'Button' ? 'Click Me' : type === 'Text' ? 'New Text View' : `${type} Component`,
      color: '#FFFFFF',
      bgColor: type === 'Button' ? '#3574F0' : type === 'Card' ? '#26282D' : '#4A2810',
      fontSize: 14
    };
    setComponents(prev => [...prev, newItem]);
    setSelectedNodeId(newId);
  };

  const handleDeleteSelected = () => {
    if (components.length <= 1) return;
    setComponents(prev => prev.filter(c => c.id !== selectedNodeId));
    setSelectedNodeId(components[0].id);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full bg-[#18191B] overflow-hidden text-[#DFE1E5]">
      {/* Visual Surface Area (Center Canvas) */}
      <div className="flex-1 flex flex-col h-full overflow-hidden border-r border-[#2B2D30]">
        {/* Surface Controls Bar */}
        <div className="flex items-center justify-between px-3 py-2 bg-[#222428] border-b border-[#2B2D30] text-xs">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[11px] text-[#A8ABB2]">Surface:</span>
            <div className="flex items-center bg-[#1E1F22] p-0.5 rounded border border-[#393B40]">
              <button
                onClick={() => setSurfaceMode('design')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${surfaceMode === 'design' ? 'bg-[#3574F0] text-white' : 'text-[#8E919A] hover:text-white'}`}
              >
                Design
              </button>
              <button
                onClick={() => setSurfaceMode('blueprint')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${surfaceMode === 'blueprint' ? 'bg-[#2E436E] text-[#54A0FF]' : 'text-[#8E919A] hover:text-white'}`}
              >
                Blueprint
              </button>
              <button
                onClick={() => setSurfaceMode('both')}
                className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${surfaceMode === 'both' ? 'bg-[#3574F0] text-white' : 'text-[#8E919A] hover:text-white'} hidden sm:block`}
              >
                Design + Blueprint
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-[#8E919A] font-mono hidden sm:inline">Pixel 9 Pro (1080×2424)</span>
            <span className="text-[10px] bg-[#1E1F22] border border-[#3E4146] text-[#707277] px-1.5 py-0.5 rounded">
              Theme.Material3
            </span>
          </div>
        </div>

        {/* Visual Preview Device Canvas */}
        <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-[#141517] custom-scrollbar">
          <div className="flex items-center gap-6">
            {/* Design Surface */}
            {(surfaceMode === 'design' || surfaceMode === 'both') && (
              <div className="w-[280px] sm:w-[320px] h-[520px] sm:h-[560px] bg-[#FFF8F0] rounded-[28px] border-4 border-[#2B2D30] shadow-2xl overflow-hidden flex flex-col relative select-none">
                {/* Simulated Android Status Bar */}
                <div className="h-6 bg-transparent px-4 flex items-center justify-between text-[10px] font-semibold text-[#2D1E18]">
                  <span>12:00</span>
                  <div className="flex items-center gap-1">
                    <span>5G</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Android App Top App Bar */}
                <div className="px-4 py-2 bg-white/70 backdrop-blur-xs border-b border-amber-900/10 flex items-center justify-between">
                  <span className="font-bold text-sm text-[#2D1E18]">Preview Activity</span>
                  <span className="text-[10px] bg-[#4A2810] text-white px-2 py-0.5 rounded-full font-medium">LIVE</span>
                </div>

                {/* Interactive Dynamic Component Canvas */}
                <div className="flex-1 p-3 overflow-y-auto space-y-3 custom-scrollbar">
                  {components.map((item) => {
                    const isSelected = item.id === selectedNodeId;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedNodeId(item.id)}
                        className={`transition-all cursor-pointer relative group rounded-lg ${
                          isSelected ? 'ring-2 ring-[#3574F0] ring-offset-1 ring-offset-[#FFF8F0]' : 'hover:ring-1 hover:ring-blue-300'
                        }`}
                      >
                        {/* Render by type */}
                        {item.type === 'Text' && (
                          <div style={{ fontSize: `${item.fontSize || 14}px`, color: item.color || '#2D1E18' }} className="font-medium">
                            {item.text}
                          </div>
                        )}

                        {item.type === 'Button' && (
                          <div
                            style={{ backgroundColor: item.bgColor || '#4A2810', color: item.color || '#FFFFFF' }}
                            className="w-full py-2.5 px-4 rounded-xl font-semibold text-center text-xs shadow-md active:scale-98 transition-transform"
                          >
                            {item.text}
                          </div>
                        )}

                        {item.type === 'Card' && (
                          <div
                            style={{ backgroundColor: item.bgColor || '#FFFFFF' }}
                            className="p-3 rounded-xl border border-amber-900/10 shadow-sm flex items-center gap-3"
                          >
                            <div className="w-10 h-10 rounded-lg bg-[#FFE082] flex items-center justify-center text-xl shrink-0">
                              ☕
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-semibold text-[#2D1E18] truncate">{item.text}</div>
                              <div className="text-[10px] text-amber-900/60">Material 3 Elevated Card</div>
                            </div>
                          </div>
                        )}

                        {item.type === 'Switch' && (
                          <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-amber-900/10 shadow-xs">
                            <span className="text-xs font-medium text-[#2D1E18]">{item.text}</span>
                            <div className={`w-9 h-5 rounded-full flex items-center p-0.5 transition-colors ${item.active ? 'bg-[#4A2810] justify-end' : 'bg-gray-300 justify-start'}`}>
                              <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
                            </div>
                          </div>
                        )}

                        {item.type === 'FloatingActionButton' && (
                          <div className="flex justify-end pt-1">
                            <div
                              style={{ backgroundColor: item.bgColor || '#E65100', color: item.color || '#FFFFFF' }}
                              className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold shadow-lg"
                            >
                              {item.text}
                            </div>
                          </div>
                        )}

                        {/* Selection tag overlay */}
                        {isSelected && (
                          <div className="absolute -top-2.5 -right-1 bg-[#3574F0] text-white text-[9px] font-mono px-1 py-0.2 rounded shadow-xs pointer-events-none">
                            {item.type}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Simulated Android Gesture Pill */}
                <div className="h-5 flex items-center justify-center">
                  <div className="w-24 h-1 bg-[#2D1E18]/40 rounded-full" />
                </div>
              </div>
            )}

            {/* Blueprint Surface (Iconic Android Studio Blueprint Wireframe) */}
            {(surfaceMode === 'blueprint' || surfaceMode === 'both') && (
              <div className="w-[280px] sm:w-[320px] h-[520px] sm:h-[560px] bg-[#1A3865] rounded-[28px] border-4 border-[#244E8A] shadow-2xl overflow-hidden flex flex-col relative select-none">
                {/* Blueprint Grid Lines Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#224c88_1px,transparent_1px),linear-gradient(to_bottom,#224c88_1px,transparent_1px)] bg-[size:16px_16px] opacity-40 pointer-events-none" />

                <div className="h-6 px-4 flex items-center justify-between text-[10px] font-mono text-[#8BB9FE] z-10">
                  <span>BLUEPRINT</span>
                  <span>dp bounds</span>
                </div>

                <div className="flex-1 p-3 space-y-3 z-10 overflow-y-auto custom-scrollbar">
                  {components.map(item => {
                    const isSelected = item.id === selectedNodeId;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedNodeId(item.id)}
                        className={`p-2.5 rounded border border-dashed text-xs font-mono cursor-pointer transition-colors ${
                          isSelected ? 'border-[#54A0FF] bg-[#225096]/60 text-white' : 'border-[#4375BF] text-[#8BB9FE] hover:bg-[#1F4478]/40'
                        }`}
                      >
                        <div className="flex justify-between items-center text-[10px]">
                          <span>{`<${item.type}>`}</span>
                          <span>{item.id}</span>
                        </div>
                        <div className="truncate mt-1 text-[11px] opacity-80">{item.text || item.label}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="h-5 flex items-center justify-center z-10">
                  <div className="w-24 h-1 bg-[#8BB9FE]/30 rounded-full" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Side Tool Window: Palette / Component Tree / Attributes Inspector */}
      <div className="w-full md:w-72 bg-[#1E1F22] flex flex-col border-t md:border-t-0 md:border-l border-[#2B2D30] shrink-0 text-xs">
        {/* Tab Headers */}
        <div className="flex items-center bg-[#26282D] border-b border-[#2B2D30] text-[11px]">
          <button
            onClick={() => setActiveTab('palette')}
            className={`flex-1 py-2 font-medium border-b-2 text-center transition-colors ${
              activeTab === 'palette' ? 'border-[#3574F0] text-white bg-[#1E1F22]' : 'border-transparent text-[#8E919A] hover:text-[#DFE1E5]'
            }`}
          >
            Palette
          </button>
          <button
            onClick={() => setActiveTab('tree')}
            className={`flex-1 py-2 font-medium border-b-2 text-center transition-colors ${
              activeTab === 'tree' ? 'border-[#3574F0] text-white bg-[#1E1F22]' : 'border-transparent text-[#8E919A] hover:text-[#DFE1E5]'
            }`}
          >
            Component Tree
          </button>
          <button
            onClick={() => setActiveTab('attributes')}
            className={`flex-1 py-2 font-medium border-b-2 text-center transition-colors ${
              activeTab === 'attributes' ? 'border-[#3574F0] text-white bg-[#1E1F22]' : 'border-transparent text-[#8E919A] hover:text-[#DFE1E5]'
            }`}
          >
            Attributes
          </button>
        </div>

        {/* Tab 1: Palette (Click or Tap to Add Views) */}
        {activeTab === 'palette' && (
          <div className="flex-1 p-3 overflow-y-auto space-y-3 custom-scrollbar">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#707277] tracking-wider block mb-2">Common Views</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleAddComponent('Text')}
                  className="p-2 bg-[#26282D] hover:bg-[#323438] active:bg-[#3574F0] border border-[#393B40] rounded-lg text-left flex items-center gap-2 transition-colors"
                >
                  <Type className="w-4 h-4 text-[#54A0FF]" />
                  <span>TextView</span>
                </button>
                <button
                  onClick={() => handleAddComponent('Button')}
                  className="p-2 bg-[#26282D] hover:bg-[#323438] active:bg-[#3574F0] border border-[#393B40] rounded-lg text-left flex items-center gap-2 transition-colors"
                >
                  <Square className="w-4 h-4 text-[#3DDC84]" />
                  <span>Button</span>
                </button>
                <button
                  onClick={() => handleAddComponent('Card')}
                  className="p-2 bg-[#26282D] hover:bg-[#323438] active:bg-[#3574F0] border border-[#393B40] rounded-lg text-left flex items-center gap-2 transition-colors"
                >
                  <Layers className="w-4 h-4 text-[#FBBC04]" />
                  <span>CardView</span>
                </button>
                <button
                  onClick={() => handleAddComponent('Switch')}
                  className="p-2 bg-[#26282D] hover:bg-[#323438] active:bg-[#3574F0] border border-[#393B40] rounded-lg text-left flex items-center gap-2 transition-colors"
                >
                  <ToggleLeft className="w-4 h-4 text-[#C757BC]" />
                  <span>Switch</span>
                </button>
                <button
                  onClick={() => handleAddComponent('FloatingActionButton')}
                  className="p-2 bg-[#26282D] hover:bg-[#323438] active:bg-[#3574F0] border border-[#393B40] rounded-lg text-left flex items-center gap-2 transition-colors col-span-2"
                >
                  <Plus className="w-4 h-4 text-[#E65100]" />
                  <span>FloatingActionButton (FAB)</span>
                </button>
              </div>
            </div>

            <div>
              <span className="text-[10px] uppercase font-bold text-[#707277] tracking-wider block mb-2">Compose Layouts</span>
              <div className="space-y-1.5">
                <div className="p-2 bg-[#26282D] border border-[#393B40] rounded flex items-center gap-2 text-[#A8ABB2]">
                  <Rows className="w-3.5 h-3.5 text-[#54A0FF]" />
                  <span>Column (Vertical)</span>
                </div>
                <div className="p-2 bg-[#26282D] border border-[#393B40] rounded flex items-center gap-2 text-[#A8ABB2]">
                  <Columns className="w-3.5 h-3.5 text-[#54A0FF]" />
                  <span>Row (Horizontal)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Component Tree */}
        {activeTab === 'tree' && (
          <div className="flex-1 p-2 overflow-y-auto space-y-1 custom-scrollbar">
            <div className="text-[10px] text-[#707277] px-2 py-1 font-mono uppercase">Hierarchy</div>
            <div className="pl-2 border-l border-[#393B40] ml-2 space-y-1">
              <div className="text-[11px] font-semibold text-[#DFE1E5]">Scaffold</div>
              <div className="pl-3 border-l border-[#393B40] space-y-1">
                {components.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => setSelectedNodeId(c.id)}
                    className={`flex items-center justify-between px-2 py-1.5 rounded cursor-pointer text-xs ${
                      selectedNodeId === c.id ? 'bg-[#2E436E] text-white font-medium' : 'hover:bg-[#2B2D30] text-[#A8ABB2]'
                    }`}
                  >
                    <span>{c.type}: {c.label}</span>
                    <span className="text-[10px] text-[#707277] font-mono">{c.id}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Attributes Inspector */}
        {activeTab === 'attributes' && selectedComponent && (
          <div className="flex-1 p-3 overflow-y-auto space-y-3 custom-scrollbar">
            <div className="flex items-center justify-between pb-2 border-b border-[#2B2D30]">
              <span className="font-semibold text-xs text-[#DFE1E5]">{selectedComponent.type} Attributes</span>
              <button
                onClick={handleDeleteSelected}
                className="text-[#FF5252] hover:bg-[#3E2323] p-1 rounded"
                title="Delete component"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <label className="block text-[11px] text-[#8E919A] mb-1">ID</label>
              <input
                type="text"
                disabled
                value={selectedComponent.id}
                className="w-full bg-[#18191B] border border-[#393B40] rounded px-2 py-1 text-xs text-[#707277] font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] text-[#8E919A] mb-1">Text / Label</label>
              <input
                type="text"
                value={selectedComponent.text || ''}
                onChange={(e) => handleUpdateSelected({ text: e.target.value })}
                className="w-full bg-[#18191B] border border-[#393B40] rounded px-2 py-1.5 text-xs text-white focus:outline-none focus:border-[#3574F0]"
              />
            </div>

            {selectedComponent.type === 'Text' && (
              <div>
                <label className="block text-[11px] text-[#8E919A] mb-1">Font Size (sp): {selectedComponent.fontSize || 14}</label>
                <input
                  type="range"
                  min="10"
                  max="36"
                  value={selectedComponent.fontSize || 14}
                  onChange={(e) => handleUpdateSelected({ fontSize: Number(e.target.value) })}
                  className="w-full accent-[#3574F0]"
                />
              </div>
            )}

            {(selectedComponent.type === 'Button' || selectedComponent.type === 'Card' || selectedComponent.type === 'FloatingActionButton') && (
              <div>
                <label className="block text-[11px] text-[#8E919A] mb-1">Background Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={selectedComponent.bgColor || '#4A2810'}
                    onChange={(e) => handleUpdateSelected({ bgColor: e.target.value })}
                    className="w-8 h-8 rounded border-none cursor-pointer bg-transparent"
                  />
                  <span className="font-mono text-xs text-[#DFE1E5]">{selectedComponent.bgColor}</span>
                </div>
              </div>
            )}

            {selectedComponent.type === 'Switch' && (
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-[#8E919A]">Checked State</span>
                <input
                  type="checkbox"
                  checked={selectedComponent.active || false}
                  onChange={(e) => handleUpdateSelected({ active: e.target.checked })}
                  className="w-4 h-4 accent-[#3574F0]"
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
