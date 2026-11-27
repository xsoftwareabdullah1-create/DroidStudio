import React, { useRef, useState } from 'react';
import { ProjectFile, FileExtension } from '../../types';
import JSZip from 'jszip';
import { 
  X, 
  Upload, 
  Download, 
  FolderDown, 
  FileCode, 
  HardDrive, 
  Check, 
  Plus, 
  FileText,
  AlertCircle
} from 'lucide-react';

interface DeviceFileManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImportFile: (file: ProjectFile) => void;
  files: ProjectFile[];
  projectName: string;
}

export const DeviceFileManagerModal: React.FC<DeviceFileManagerModalProps> = ({
  isOpen,
  onClose,
  onImportFile,
  files,
  projectName
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importedStatus, setImportedStatus] = useState<string | null>(null);
  const [isZipping, setIsZipping] = useState<boolean>(false);

  if (!isOpen) return null;

  // Handle local file upload from Android / Phone File Manager
  const handleNativeFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    if (!selectedFiles || selectedFiles.length === 0) return;

    Array.from(selectedFiles).forEach(file => {
      const reader = new FileReader();
      const ext = (file.name.split('.').pop() || 'txt').toLowerCase() as FileExtension;

      reader.onload = (event) => {
        const content = event.target?.result as string || '';
        const newProjectFile: ProjectFile = {
          id: `imported_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          name: file.name,
          path: `app/imported/${file.name}`,
          extension: ext,
          content,
          isFolder: false,
          module: 'app'
        };

        onImportFile(newProjectFile);
        setImportedStatus(`Imported ${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
        setTimeout(() => setImportedStatus(null), 3000);
      };

      reader.readAsText(file);
    });

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Export individual file to phone storage
  const handleExportSingleFile = (file: ProjectFile) => {
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
    setImportedStatus(`Downloaded ${file.name}`);
    setTimeout(() => setImportedStatus(null), 2500);
  };

  // Export full project as ZIP archive to phone
  const handleExportFullZip = async () => {
    try {
      setIsZipping(true);
      const zip = new JSZip();

      files.forEach(f => {
        zip.file(f.path, f.content);
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${projectName.toLowerCase().replace(/\s+/g, '_')}_project.zip`;
      a.click();
      URL.revokeObjectURL(url);
      setImportedStatus(`Exported ${projectName} ZIP archive`);
      setTimeout(() => setImportedStatus(null), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 select-none">
      <div className="bg-[#1E1F22] border border-[#3E4146] rounded-2xl shadow-2xl w-full max-w-lg flex flex-col overflow-hidden text-[#DFE1E5]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#26282D] border-b border-[#2B2D30]">
          <div className="flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-[#3DDC84]" />
            <div>
              <h3 className="font-semibold text-sm text-white">Device File Manager &amp; Storage</h3>
              <p className="text-[10px] text-[#8E919A]">Access, import, and export files to your device storage</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-[#8E919A] hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status notification */}
        {importedStatus && (
          <div className="bg-[#22392A] text-[#3DDC84] px-4 py-2 text-xs flex items-center gap-2 border-b border-[#3DDC84]/30 animate-in fade-in">
            <Check className="w-4 h-4" />
            <span>{importedStatus}</span>
          </div>
        )}

        {/* Action Buttons: Import File & Export ZIP */}
        <div className="p-4 space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            onChange={handleNativeFileSelect}
            className="hidden"
            accept=".kt,.java,.xml,.kts,.gradle,.cpp,.c,.h,.py,.rs,.ts,.tsx,.js,.jsx,.json,.yaml,.yml,.sql,.sh,.md,.html,.css,.txt"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Import from Phone */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="p-3 bg-[#26282D] hover:bg-[#323438] active:scale-98 border border-[#393B40] hover:border-[#3574F0] rounded-xl flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-full bg-[#3574F0]/20 text-[#3574F0] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <span className="font-semibold text-xs text-white block">Open From Storage</span>
                <span className="text-[10px] text-[#8E919A]">Import .kt, .py, .cpp, .rs, .xml, .ts</span>
              </div>
            </button>

            {/* Export Full Project ZIP */}
            <button
              onClick={handleExportFullZip}
              disabled={isZipping}
              className="p-3 bg-[#26282D] hover:bg-[#323438] active:scale-98 border border-[#393B40] hover:border-[#3DDC84] rounded-xl flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group disabled:opacity-50"
            >
              <div className="w-10 h-10 rounded-full bg-[#3DDC84]/20 text-[#3DDC84] flex items-center justify-center group-hover:scale-110 transition-transform">
                <FolderDown className="w-5 h-5" />
              </div>
              <div>
                <span className="font-semibold text-xs text-white block">
                  {isZipping ? 'Compressing...' : 'Export Project ZIP'}
                </span>
                <span className="text-[10px] text-[#8E919A]">Download full Android bundle</span>
              </div>
            </button>
          </div>

          {/* Project Files List for Individual Download */}
          <div>
            <span className="text-[11px] text-[#8E919A] uppercase tracking-wider font-semibold block mb-2">
              Project Files ({files.length})
            </span>
            <div className="max-h-48 overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
              {files.map(file => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-2 bg-[#222428] rounded-lg border border-[#2B2D30] text-xs hover:border-[#3E424B] transition-colors"
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-3.5 h-3.5 text-[#54A0FF] shrink-0" />
                    <span className="font-medium text-white truncate">{file.name}</span>
                    <span className="text-[10px] text-[#707277] font-mono shrink-0">.{file.extension}</span>
                  </div>

                  <button
                    onClick={() => handleExportSingleFile(file)}
                    className="p-1.5 text-[#8E919A] hover:text-[#3DDC84] hover:bg-[#2B2D32] rounded-md transition-colors shrink-0"
                    title={`Download ${file.name}`}
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
