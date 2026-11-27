import React, { useState } from 'react';
import { ProjectFile, FileExtension } from '../../types';
import { KotlinIcon, XmlIcon, GradleIcon, ManifestIcon } from '../common/AndroidIcons';
import { Folder, FolderOpen, ChevronRight, ChevronDown, FilePlus, Search, X } from 'lucide-react';

interface ProjectTreeProps {
  files: ProjectFile[];
  activeFileId: string;
  onSelectFile: (fileId: string) => void;
  onAddFile: (name: string, extension: FileExtension, type: FileExtension) => void;
}

export const ProjectTree: React.FC<ProjectTreeProps> = ({
  files,
  activeFileId,
  onSelectFile,
  onAddFile
}) => {
  const [viewMode, setViewMode] = useState<'Android' | 'Project'>('Android');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState<FileExtension>('kt');

  // Expanded folders state
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    app: true,
    manifests: true,
    java: true,
    res: true,
    layout: true,
    values: true,
    gradle: true
  });

  const toggleFolder = (key: string) => {
    setExpanded(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getFileIcon = (file: ProjectFile) => {
    if (file.extension === 'kt') return <KotlinIcon className="w-3.5 h-3.5 shrink-0" />;
    if (file.extension === 'xml' && file.module === 'manifest') return <ManifestIcon className="w-3.5 h-3.5 shrink-0" />;
    if (file.extension === 'xml') return <XmlIcon className="w-3.5 h-3.5 shrink-0" />;
    if (file.extension === 'kts' || file.name.includes('gradle')) return <GradleIcon className="w-3.5 h-3.5 shrink-0" />;
    return <span className="w-3.5 h-3.5 text-[10px] font-mono text-zinc-400">📄</span>;
  };

  const handleCreateFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;
    onAddFile(newFileName.trim(), newFileType, newFileType);
    setNewFileName('');
    setShowAddDialog(false);
  };

  const filteredFiles = searchQuery
    ? files.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : files;

  return (
    <div className="flex flex-col h-full bg-[#1E1F22] text-[#BCBEC4] select-none text-xs font-sans border-r border-[#2B2D30]">
      {/* Top Header of Project Tool Window */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-[#2B2D30] bg-[#26282D]">
        <div className="flex items-center gap-1.5">
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as 'Android' | 'Project')}
            className="bg-[#1E1F22] text-[#DFE1E5] text-[11px] font-semibold border border-[#393B40] rounded px-1.5 py-0.5 focus:outline-none focus:border-[#3574F0]"
          >
            <option value="Android">Android</option>
            <option value="Project">Project Files</option>
          </select>
          <span className="text-[10px] text-[#707277] font-medium hidden sm:inline">Project View</span>
        </div>

        <button
          onClick={() => setShowAddDialog(true)}
          className="p-1 text-[#9DA0A8] hover:text-[#DFE1E5] hover:bg-[#323438] rounded transition-colors"
          title="New Kotlin or XML File"
          aria-label="New File"
        >
          <FilePlus className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Search in Files */}
      <div className="px-2 py-1.5 border-b border-[#2B2D30]">
        <div className="flex items-center gap-1.5 px-2 py-1 bg-[#18191B] border border-[#323438] rounded text-[11px]">
          <Search className="w-3 h-3 text-[#707277]" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none text-[#DFE1E5] w-full focus:outline-none placeholder:text-[#5E6065] text-xs"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="text-[#707277] hover:text-[#DFE1E5]">
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* Project Structure Tree */}
      <div className="flex-1 overflow-y-auto py-1 px-1 custom-scrollbar">
        {searchQuery ? (
          // Search results
          <div className="space-y-0.5">
            {filteredFiles.map((file) => (
              <div
                key={file.id}
                onClick={() => onSelectFile(file.id)}
                className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer transition-colors ${
                  activeFileId === file.id
                    ? 'bg-[#2E436E] text-white font-medium'
                    : 'hover:bg-[#2A2B2D] text-[#C4C7C5]'
                }`}
              >
                {getFileIcon(file)}
                <span className="truncate">{file.name}</span>
                <span className="text-[10px] text-[#6C707E] ml-auto truncate">{file.path}</span>
              </div>
            ))}
          </div>
        ) : viewMode === 'Android' ? (
          // Android Studio "Android" Hierarchical Structure
          <div className="space-y-0.5">
            {/* app Module */}
            <div>
              <div
                onClick={() => toggleFolder('app')}
                className="flex items-center gap-1.5 px-1 py-1 hover:bg-[#2B2D30] rounded cursor-pointer text-[#DFE1E5] font-semibold text-[11px]"
              >
                {expanded.app ? <ChevronDown className="w-3 h-3 text-[#707277]" /> : <ChevronRight className="w-3 h-3 text-[#707277]" />}
                {expanded.app ? <FolderOpen className="w-3.5 h-3.5 text-[#54A0FF]" /> : <Folder className="w-3.5 h-3.5 text-[#54A0FF]" />}
                <span>app</span>
              </div>

              {expanded.app && (
                <div className="pl-4 space-y-0.5 mt-0.5">
                  {/* manifests */}
                  <div>
                    <div
                      onClick={() => toggleFolder('manifests')}
                      className="flex items-center gap-1.5 px-1 py-0.5 hover:bg-[#2B2D30] rounded cursor-pointer text-[#C4C7C5]"
                    >
                      {expanded.manifests ? <ChevronDown className="w-3 h-3 text-[#707277]" /> : <ChevronRight className="w-3 h-3 text-[#707277]" />}
                      <span className="text-[11px]">manifests</span>
                    </div>
                    {expanded.manifests && (
                      <div className="pl-4">
                        {files.filter(f => f.module === 'manifest').map(file => (
                          <div
                            key={file.id}
                            onClick={() => onSelectFile(file.id)}
                            className={`flex items-center gap-2 px-1.5 py-1 rounded cursor-pointer ${
                              activeFileId === file.id ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2A2B2D] text-[#C4C7C5]'
                            }`}
                          >
                            {getFileIcon(file)}
                            <span className="truncate text-[11px]">{file.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* java / kotlin */}
                  <div>
                    <div
                      onClick={() => toggleFolder('java')}
                      className="flex items-center gap-1.5 px-1 py-0.5 hover:bg-[#2B2D30] rounded cursor-pointer text-[#C4C7C5]"
                    >
                      {expanded.java ? <ChevronDown className="w-3 h-3 text-[#707277]" /> : <ChevronRight className="w-3 h-3 text-[#707277]" />}
                      <span className="text-[11px]">java / kotlin</span>
                    </div>
                    {expanded.java && (
                      <div className="pl-4">
                        {files.filter(f => f.extension === 'kt' || f.extension === 'java').map(file => (
                          <div
                            key={file.id}
                            onClick={() => onSelectFile(file.id)}
                            className={`flex items-center gap-2 px-1.5 py-1 rounded cursor-pointer ${
                              activeFileId === file.id ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2A2B2D] text-[#C4C7C5]'
                            }`}
                          >
                            {getFileIcon(file)}
                            <span className="truncate text-[11px]">{file.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* res (resources) */}
                  <div>
                    <div
                      onClick={() => toggleFolder('res')}
                      className="flex items-center gap-1.5 px-1 py-0.5 hover:bg-[#2B2D30] rounded cursor-pointer text-[#C4C7C5]"
                    >
                      {expanded.res ? <ChevronDown className="w-3 h-3 text-[#707277]" /> : <ChevronRight className="w-3 h-3 text-[#707277]" />}
                      <span className="text-[11px]">res</span>
                    </div>
                    {expanded.res && (
                      <div className="pl-4 space-y-0.5">
                        {/* res/layout & res/values */}
                        {files.filter(f => f.path.includes('res/')).map(file => (
                          <div
                            key={file.id}
                            onClick={() => onSelectFile(file.id)}
                            className={`flex items-center gap-2 px-1.5 py-1 rounded cursor-pointer ${
                              activeFileId === file.id ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2A2B2D] text-[#C4C7C5]'
                            }`}
                          >
                            {getFileIcon(file)}
                            <span className="truncate text-[11px]">{file.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Gradle Scripts */}
            <div className="pt-2">
              <div
                onClick={() => toggleFolder('gradle')}
                className="flex items-center gap-1.5 px-1 py-1 hover:bg-[#2B2D30] rounded cursor-pointer text-[#DFE1E5] font-semibold text-[11px]"
              >
                {expanded.gradle ? <ChevronDown className="w-3 h-3 text-[#707277]" /> : <ChevronRight className="w-3 h-3 text-[#707277]" />}
                <GradleIcon className="w-3.5 h-3.5" />
                <span>Gradle Scripts</span>
              </div>
              {expanded.gradle && (
                <div className="pl-4 space-y-0.5 mt-0.5">
                  {files.filter(f => f.module === 'gradle' || f.name.includes('gradle')).map(file => (
                    <div
                      key={file.id}
                      onClick={() => onSelectFile(file.id)}
                      className={`flex items-center gap-2 px-1.5 py-1 rounded cursor-pointer ${
                        activeFileId === file.id ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2A2B2D] text-[#C4C7C5]'
                      }`}
                    >
                      {getFileIcon(file)}
                      <span className="truncate text-[11px]">{file.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          // Direct Project Files View
          <div className="space-y-0.5">
            {files.map(file => (
              <div
                key={file.id}
                onClick={() => onSelectFile(file.id)}
                className={`flex items-center gap-2 px-2 py-1 rounded cursor-pointer ${
                  activeFileId === file.id ? 'bg-[#2E436E] text-white' : 'hover:bg-[#2A2B2D] text-[#C4C7C5]'
                }`}
              >
                {getFileIcon(file)}
                <span className="truncate text-[11px]">{file.name}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add New File Modal */}
      {showAddDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-[#2B2D30] border border-[#3E4146] rounded-lg shadow-2xl p-4 w-full max-w-sm text-[#DFE1E5]">
            <div className="flex items-center justify-between pb-3 border-b border-[#3E4146]">
              <span className="font-semibold text-sm">New Android File</span>
              <button onClick={() => setShowAddDialog(false)} className="text-[#8E919A] hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateFile} className="mt-3 space-y-3">
              <div>
                <label className="block text-[11px] text-[#A8ABB2] mb-1">File Name</label>
                <input
                  type="text"
                  placeholder="e.g. ProfileScreen, item_card"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  className="w-full bg-[#1E1F22] border border-[#4E5157] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#3574F0]"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-[11px] text-[#A8ABB2] mb-1">Language / Extension</label>
                <div className="grid grid-cols-3 gap-1.5 max-h-36 overflow-y-auto p-1 custom-scrollbar bg-[#18191B] rounded border border-[#393B40]">
                  {[
                    { ext: 'kt', label: 'Kotlin', icon: '🟣' },
                    { ext: 'java', label: 'Java', icon: '☕' },
                    { ext: 'xml', label: 'Layout XML', icon: '📄' },
                    { ext: 'cpp', label: 'C++ NDK', icon: '🔷' },
                    { ext: 'py', label: 'Python', icon: '🐍' },
                    { ext: 'rs', label: 'Rust', icon: '🦀' },
                    { ext: 'ts', label: 'TypeScript', icon: '🟨' },
                    { ext: 'kts', label: 'Gradle', icon: '🐘' },
                    { ext: 'sql', label: 'SQLite', icon: '🗄️' },
                    { ext: 'sh', label: 'Bash', icon: '🐚' },
                    { ext: 'json', label: 'JSON', icon: '📋' },
                    { ext: 'md', label: 'Markdown', icon: '📝' }
                  ].map(item => (
                    <button
                      key={item.ext}
                      type="button"
                      onClick={() => setNewFileType(item.ext as any)}
                      className={`flex items-center gap-1.5 py-1.5 px-2 rounded border text-[11px] text-left truncate transition-colors ${
                        newFileType === item.ext
                          ? 'bg-[#2E436E] border-[#3574F0] text-white font-medium'
                          : 'bg-[#222428] border-[#2E3137] text-[#A8ABB2] hover:text-white'
                      }`}
                    >
                      <span className="text-xs">{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddDialog(false)}
                  className="px-3 py-1.5 text-xs text-[#A8ABB2] hover:text-white rounded hover:bg-[#383A3F]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newFileName.trim()}
                  className="px-4 py-1.5 text-xs bg-[#3574F0] hover:bg-[#3068D9] disabled:opacity-50 text-white rounded font-medium"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
