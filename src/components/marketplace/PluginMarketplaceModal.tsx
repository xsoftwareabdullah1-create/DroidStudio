import React, { useState } from 'react';
import { MarketplacePlugin, PluginCategory } from '../../types';
import { 
  X, 
  Search, 
  Download, 
  Star, 
  Check, 
  Sparkles, 
  SlidersHorizontal, 
  Package, 
  ShieldCheck, 
  Trash2,
  ExternalLink
} from 'lucide-react';

interface PluginMarketplaceModalProps {
  isOpen: boolean;
  onClose: () => void;
  plugins: MarketplacePlugin[];
  onToggleInstall: (pluginId: string) => void;
}

export const PluginMarketplaceModal: React.FC<PluginMarketplaceModalProps> = ({
  isOpen,
  onClose,
  plugins,
  onToggleInstall
}) => {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'installed'>('marketplace');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPluginId, setSelectedPluginId] = useState<string>(plugins[0]?.id || '');

  if (!isOpen) return null;

  const categories: (string | PluginCategory)[] = [
    'All',
    'Languages',
    'UI & Compose',
    'NDK & C++',
    'Tools & VCS',
    'Themes',
    'AI & Testing'
  ];

  const filteredPlugins = plugins.filter(p => {
    if (activeTab === 'installed' && !p.installed) return false;
    if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const selectedPlugin = plugins.find(p => p.id === selectedPluginId) || filteredPlugins[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-2 sm:p-4 select-none">
      <div className="bg-[#1E1F22] border border-[#3E4146] rounded-2xl shadow-2xl w-full max-w-4xl h-[88vh] sm:h-[80vh] flex flex-col overflow-hidden text-[#DFE1E5]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#26282D] border-b border-[#2B2D30] shrink-0">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-[#3574F0]" />
            <div>
              <h2 className="font-semibold text-sm text-white">Android Studio Plugins &amp; Marketplace</h2>
              <p className="text-[10px] text-[#8E919A]">Extend your mobile IDE with SDKs, languages, NDK tools &amp; themes</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#8E919A] hover:text-white hover:bg-[#323438] rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between px-4 py-2.5 bg-[#222428] border-b border-[#2B2D30] gap-2 shrink-0">
          {/* Marketplace vs Installed */}
          <div className="flex items-center bg-[#18191B] p-0.5 rounded-lg border border-[#323438] text-xs">
            <button
              onClick={() => setActiveTab('marketplace')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                activeTab === 'marketplace' ? 'bg-[#3574F0] text-white shadow-xs' : 'text-[#8E919A] hover:text-white'
              }`}
            >
              Marketplace
            </button>
            <button
              onClick={() => setActiveTab('installed')}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                activeTab === 'installed' ? 'bg-[#3574F0] text-white shadow-xs' : 'text-[#8E919A] hover:text-white'
              }`}
            >
              Installed ({plugins.filter(p => p.installed).length})
            </button>
          </div>

          {/* Search Input */}
          <div className="flex items-center gap-2 bg-[#18191B] border border-[#323438] rounded-lg px-2.5 py-1 text-xs w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-[#707277]" />
            <input
              type="text"
              placeholder="Search plugins, NDK, Python, Dart..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none text-white focus:outline-none w-full text-xs placeholder:text-[#5E6065]"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-[#707277] hover:text-white">
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Category Horizontal Filter Chips */}
        <div className="flex items-center gap-1.5 px-4 py-2 bg-[#1E1F22] border-b border-[#26282B] overflow-x-auto no-scrollbar shrink-0 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap transition-colors shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#3574F0] text-white'
                  : 'bg-[#26282D] text-[#8E919A] hover:text-[#DFE1E5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Body: Plugin List + Details Pane */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left/Top: Plugin Cards List */}
          <div className="w-full md:w-1/2 border-b md:border-b-0 md:border-r border-[#2B2D30] overflow-y-auto p-2 space-y-2 custom-scrollbar">
            {filteredPlugins.length === 0 ? (
              <div className="text-center py-12 text-[#707277] text-xs">
                No plugins match your current filters.
              </div>
            ) : (
              filteredPlugins.map((plugin) => {
                const isSelected = selectedPlugin?.id === plugin.id;
                return (
                  <div
                    key={plugin.id}
                    onClick={() => setSelectedPluginId(plugin.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                      isSelected
                        ? 'bg-[#2E436E]/40 border-[#3574F0]'
                        : 'bg-[#222428] border-[#2E3137] hover:border-[#3E424B]'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#2B2D32] border border-[#3E4146] flex items-center justify-center text-xl shrink-0">
                      {plugin.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="font-semibold text-xs text-white truncate">{plugin.name}</h4>
                        <span className="text-[10px] text-[#8E919A] shrink-0">v{plugin.version}</span>
                      </div>
                      <p className="text-[10px] text-[#A8ABB2] line-clamp-1 mt-0.5">{plugin.description}</p>

                      <div className="flex items-center gap-3 mt-2 text-[10px] text-[#707277]">
                        <span className="text-[#3DDC84] font-medium flex items-center gap-0.5">
                          <Download className="w-2.5 h-2.5" />
                          {plugin.downloads}
                        </span>
                        <span className="text-amber-400 font-medium flex items-center gap-0.5">
                          ★ {plugin.rating}
                        </span>
                        <span>{plugin.category}</span>
                      </div>
                    </div>

                    {/* Quick Install Action */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleInstall(plugin.id);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold shrink-0 transition-transform active:scale-95 ${
                        plugin.installed
                          ? 'bg-[#26382B] text-[#3DDC84] border border-[#3DDC84]/40 hover:bg-[#322323] hover:text-[#FF8585] hover:border-[#FF5252]/40'
                          : 'bg-[#3574F0] hover:bg-[#3068D9] text-white shadow-xs'
                      }`}
                    >
                      {plugin.installed ? 'Installed' : 'Install'}
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Right/Bottom: Selected Plugin Detailed View */}
          {selectedPlugin && (
            <div className="flex-1 p-4 overflow-y-auto custom-scrollbar flex flex-col bg-[#1A1B1E]">
              <div className="flex items-start justify-between pb-3 border-b border-[#2B2D30] gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#2B2D32] border border-[#3E4146] flex items-center justify-center text-2xl shadow-md">
                    {selectedPlugin.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white flex items-center gap-1.5">
                      {selectedPlugin.name}
                      <span title="Verified Android Studio Plugin">
                        <ShieldCheck className="w-4 h-4 text-[#3574F0]" />
                      </span>
                    </h3>
                    <p className="text-[11px] text-[#8E919A]">
                      by {selectedPlugin.author} · Version {selectedPlugin.version} · {selectedPlugin.size}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => onToggleInstall(selectedPlugin.id)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold shadow-md active:scale-95 transition-all ${
                    selectedPlugin.installed
                      ? 'bg-[#3E2323] text-[#FF8585] hover:bg-[#4E2B2B] border border-[#FF5252]/40'
                      : 'bg-[#3574F0] hover:bg-[#3068D9] text-white'
                  }`}
                >
                  {selectedPlugin.installed ? 'Uninstall' : 'Install Plugin'}
                </button>
              </div>

              {/* Plugin Description */}
              <div className="py-3 text-xs text-[#BCBEC4] leading-relaxed border-b border-[#2B2D30]">
                {selectedPlugin.description}
              </div>

              {/* Tags & Metadata */}
              <div className="py-3 space-y-3 text-xs">
                <div>
                  <span className="text-[11px] text-[#8E919A] block mb-1">Keywords &amp; Tags:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPlugin.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-[#26282D] text-[#8BB9FE] text-[10px] font-mono border border-[#323438]">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px]">
                  <div className="p-2 bg-[#222428] rounded-lg border border-[#2B2D30]">
                    <span className="text-[#8E919A] block text-[10px]">Total Downloads</span>
                    <span className="font-semibold text-white">{selectedPlugin.downloads}</span>
                  </div>
                  <div className="p-2 bg-[#222428] rounded-lg border border-[#2B2D30]">
                    <span className="text-[#8E919A] block text-[10px]">Community Rating</span>
                    <span className="font-semibold text-amber-400">★ {selectedPlugin.rating} / 5.0</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
