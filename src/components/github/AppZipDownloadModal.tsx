import React, { useState } from 'react';
import JSZip from 'jszip';
import {
  X,
  Download,
  FolderArchive,
  Check,
  FileCode,
  Cpu,
  Sparkles,
  Loader2,
  AlertCircle,
  Smartphone
} from 'lucide-react';
import { AndroidProject } from '../../types';

interface AppZipDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: AndroidProject;
}

const srcFilesGlob = import.meta.glob('/src/**/*.{ts,tsx,css}', {
  query: '?raw',
  import: 'default',
});

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 1500);
}

export const AppZipDownloadModal: React.FC<AppZipDownloadModalProps> = ({
  isOpen,
  onClose,
  project
}) => {
  const [downloadingIde, setDownloadingIde] = useState(false);
  const [downloadingApp, setDownloadingApp] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownloadFullIdeZip = async () => {
    setDownloadingIde(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      // 1. Try authenticated same-origin Express API endpoint
      let blob: Blob | null = null;
      try {
        const apiRes = await fetch('/api/download-zip', {
          method: 'GET',
          credentials: 'include',
        });
        if (apiRes.ok) {
          const contentType = apiRes.headers.get('content-type') || '';
          if (!contentType.includes('text/html')) {
            blob = await apiRes.blob();
          }
        }
      } catch {
        // Fall through to static asset fallback
      }

      // 2. Fallback to static public asset
      if (!blob) {
        try {
          const staticRes = await fetch('/android-studio-mobile-ide.zip', {
            method: 'GET',
            credentials: 'include',
          });
          if (staticRes.ok) {
            const contentType = staticRes.headers.get('content-type') || '';
            if (!contentType.includes('text/html')) {
              blob = await staticRes.blob();
            }
          }
        } catch {
          // Fall through to in-browser JSZip bundle
        }
      }

      // 3. Final 100% offline client-side JSZip fallback (cannot 403)
      if (!blob) {
        const zip = new JSZip();
        const entries = Object.entries(srcFilesGlob);
        for (const [filePath, loader] of entries) {
          const content = (await loader()) as string;
          const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
          zip.file(cleanPath, content);
        }
        blob = await zip.generateAsync({ type: 'blob' });
      }

      triggerBlobDownload(blob, 'android-studio-mobile-ide.zip');
      const kb = Math.max(1, Math.round(blob.size / 1024));
      setStatusMessage(`IDE ZIP downloaded (${kb} KB)`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to build ZIP archive.'
      );
    } finally {
      setDownloadingIde(false);
    }
  };

  const handleDownloadCurrentProjectZip = async () => {
    setDownloadingApp(true);
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      const zip = new JSZip();
      for (const file of project.files) {
        const cleanPath = file.path.startsWith('/') ? file.path.slice(1) : file.path;
        zip.file(cleanPath, file.content);
      }
      const blob = await zip.generateAsync({ type: 'blob' });
      const safeName = project.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'android-app';
      triggerBlobDownload(blob, `${safeName}.zip`);
      const kb = Math.max(1, Math.round(blob.size / 1024));
      setStatusMessage(`${project.name} project ZIP downloaded (${kb} KB)`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to export project ZIP.'
      );
    } finally {
      setDownloadingApp(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-3 select-none">
      <div className="bg-[#1E1F22] border border-[#3E4146] rounded-2xl shadow-2xl w-full max-w-lg max-h-[92vh] flex flex-col overflow-hidden text-[#DFE1E5]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#26282D] border-b border-[#2B2D30] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#1A3154] text-[#8BB9FE] rounded-xl border border-[#3574F0]/50">
              <FolderArchive className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">IDE &amp; Project ZIP Export</h3>
              <p className="text-[11px] text-[#8E919A]">
                Direct in-app browser download (no external tab needed)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#8E919A] hover:text-white rounded-lg border border-transparent hover:border-[#3E4146] active:scale-95 transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-5 space-y-4 text-xs overflow-y-auto">
          {/* Project Overview Card */}
          <div className="p-3.5 bg-[#26282D] rounded-xl border border-[#35383F] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#8E919A] uppercase tracking-wider">
                Workspace Summary
              </span>
              <span className="text-[10px] bg-[#22392A] text-[#3DDC84] border border-[#3DDC84]/35 px-2 py-0.5 rounded-full font-medium">
                Ready to Download
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-[#222428] rounded-lg border border-[#2B2D30]">
                <span className="text-[10px] text-[#8E919A] block">Active Project</span>
                <span className="font-semibold text-white truncate block">{project.name}</span>
              </div>
              <div className="p-2.5 bg-[#222428] rounded-lg border border-[#2B2D30]">
                <span className="text-[10px] text-[#8E919A] block">Package ID</span>
                <span className="font-semibold text-[#8BB9FE] truncate block">{project.packageName}</span>
              </div>
              <div className="p-2.5 bg-[#222428] rounded-lg border border-[#2B2D30]">
                <span className="text-[10px] text-[#8E919A] block">App Source Files</span>
                <span className="font-semibold text-white">{project.files.length} Files</span>
              </div>
              <div className="p-2.5 bg-[#222428] rounded-lg border border-[#2B2D30]">
                <span className="text-[10px] text-[#8E919A] block">Target SDK</span>
                <span className="font-semibold text-[#3DDC84]">Android 35 (API 35)</span>
              </div>
            </div>
          </div>

          {/* Included Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="flex items-center gap-2 p-2.5 bg-[#222428] rounded-lg border border-[#2B2D30]">
              <FileCode className="w-4 h-4 text-[#3574F0] shrink-0" />
              <span>Full IDE React + Express Source</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 bg-[#222428] rounded-lg border border-[#2B2D30]">
              <Cpu className="w-4 h-4 text-[#3DDC84] shrink-0" />
              <span>Kotlin, Compose &amp; Gradle DSL</span>
            </div>
          </div>

          {/* Status / Error Banner */}
          {statusMessage && (
            <div className="p-3 bg-[#22392A] border border-[#3DDC84]/45 rounded-xl text-[#3DDC84] flex items-center gap-2 text-xs font-medium">
              <Check className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div className="p-3 bg-[#3C2225] border border-[#FF5252]/45 rounded-xl text-[#FF8A8A] flex items-center gap-2 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Download Actions (Outlined & Animated) */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadFullIdeZip}
              disabled={downloadingIde}
              className="w-full py-3 px-4 bg-[#1A3154]/80 hover:bg-[#3574F0] text-white border-2 border-[#4A85F6] rounded-xl font-bold text-sm transition-all active:scale-95 shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {downloadingIde ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Download className="w-5 h-5" />
              )}
              <span>
                {downloadingIde
                  ? 'Preparing IDE ZIP...'
                  : 'Download Full IDE Source (.ZIP)'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadCurrentProjectZip}
              disabled={downloadingApp}
              className="w-full py-2.5 px-4 bg-[#22392A]/70 hover:bg-[#2B4C38] text-[#3DDC84] border-2 border-[#3DDC84]/60 rounded-xl font-semibold text-xs transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              {downloadingApp ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Smartphone className="w-4 h-4" />
              )}
              <span>
                {downloadingApp
                  ? 'Packing Android Project...'
                  : `Download "${project.name}" Android App (.ZIP)`}
              </span>
            </button>
          </div>

          <div className="p-3 bg-[#182C48] rounded-xl border border-[#3574F0]/40 text-[#8BB9FE] flex items-start gap-2 text-[11px] leading-relaxed">
            <Sparkles className="w-4 h-4 text-[#3DDC84] shrink-0 mt-0.5" />
            <span>
              Click the download button right here inside the IDE window. External browser links are blocked with 403 for workspace security, so in-app blob download saves the ZIP directly to your device.
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-4 py-3 bg-[#26282D] border-t border-[#2B2D30] shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#26282D] hover:bg-[#323438] text-white rounded-lg text-xs font-semibold border border-[#3E4146] active:scale-95 transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
