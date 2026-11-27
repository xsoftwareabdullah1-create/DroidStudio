import React, { useState } from 'react';
import { X, FolderGit2, Check, Send, RefreshCw, GitBranch, ShieldCheck } from 'lucide-react';
import { AndroidProject } from '../../types';
import { DeveloperProfile } from '../auth/DeveloperAuthModal';

interface GitHubPushModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: AndroidProject;
  profile: DeveloperProfile | null;
  onOpenAuthModal: () => void;
  onSuccessfulPush: (commitHash: string, repoName: string) => void;
}

export const GitHubPushModal: React.FC<GitHubPushModalProps> = ({
  isOpen,
  onClose,
  project,
  profile,
  onOpenAuthModal,
  onSuccessfulPush
}) => {
  const [commitMessage, setCommitMessage] = useState(`feat(${project.id}): update Android app source and Gradle config`);
  const [branchName, setBranchName] = useState('main');
  const [isPushing, setIsPushing] = useState(false);
  const [pushSuccess, setPushSuccess] = useState(false);
  const [lastCommit, setLastCommit] = useState<string | null>(null);

  if (!isOpen) return null;

  const repoName = profile?.githubHandle
    ? `${profile.githubHandle}/${project.id}`
    : `xsoftwareabdullah/${project.id}`;

  const handlePush = () => {
    if (!profile) {
      onOpenAuthModal();
      return;
    }

    setIsPushing(true);
    setPushSuccess(false);

    setTimeout(() => {
      setIsPushing(false);
      setPushSuccess(true);
      const hash = Math.random().toString(16).substring(2, 9);
      setLastCommit(hash);
      onSuccessfulPush(hash, repoName);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 select-none">
      <div className="bg-[#1E1F22] border border-[#3E4146] rounded-2xl shadow-2xl w-full max-w-lg flex flex-col overflow-hidden text-[#DFE1E5]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#26282D] border-b border-[#2B2D30]">
          <div className="flex items-center gap-2">
            <FolderGit2 className="w-5 h-5 text-[#3DDC84]" />
            <div>
              <h3 className="font-semibold text-sm text-white">Push to GitHub Repository</h3>
              <p className="text-[10px] text-[#8E919A]">Sync local Android Studio project with remote git remote</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-[#8E919A] hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-xs">
          {!profile ? (
            <div className="p-4 bg-[#26282D] rounded-xl border border-[#3E4146] text-center space-y-3">
              <ShieldCheck className="w-8 h-8 text-[#F59E0B] mx-auto" />
              <div>
                <h4 className="font-semibold text-white text-sm">GitHub Account Not Connected</h4>
                <p className="text-xs text-[#8E919A] mt-1">
                  You need to connect your GitHub developer account before pushing commits to remote repositories.
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenAuthModal();
                }}
                className="px-4 py-2 bg-[#3574F0] hover:bg-[#3068D9] text-white rounded-lg font-medium shadow-xs transition-colors"
              >
                Connect GitHub Account
              </button>
            </div>
          ) : (
            <>
              {/* Connected Account & Repo Info */}
              <div className="p-3 bg-[#222428] rounded-xl border border-[#2B2D30] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img src={profile.avatar} alt={profile.name} className="w-8 h-8 rounded-full border border-[#3DDC84]" />
                  <div>
                    <div className="font-semibold text-white">{repoName}</div>
                    <div className="text-[10px] text-[#8E919A]">Connected as {profile.name} ({profile.email})</div>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-[#182C48] text-[#8BB9FE] px-2.5 py-1 rounded-lg text-[11px] font-medium border border-[#3574F0]/30">
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>{branchName}</span>
                </div>
              </div>

              {/* Commit Message */}
              <div className="space-y-1.5">
                <label className="block text-[#A8ABB2] font-semibold">Commit Message</label>
                <input
                  type="text"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  className="w-full px-3 py-2 bg-[#141517] border border-[#35383F] rounded-lg text-white focus:outline-none focus:border-[#3574F0]"
                  placeholder="Describe your changes..."
                />
              </div>

              {/* Files summary */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-[#8E919A]">
                  <span>Files staged for push ({project.files.length} files)</span>
                  <span className="text-[#3DDC84] font-medium">Ready</span>
                </div>
                <div className="max-h-36 overflow-y-auto bg-[#141517] border border-[#2B2D30] rounded-lg p-2 space-y-1">
                  {project.files.map(f => (
                    <div key={f.id} className="flex items-center justify-between text-[11px] px-2 py-1 hover:bg-[#1E1F22] rounded text-[#DFE1E5]">
                      <span className="font-mono truncate">{f.name}</span>
                      <span className="text-[10px] text-[#3DDC84] font-semibold">MODIFIED</span>
                    </div>
                  ))}
                </div>
              </div>

              {pushSuccess && lastCommit && (
                <div className="p-3 bg-[#22392A] rounded-xl border border-[#3DDC84]/30 text-[#3DDC84] flex items-center gap-2.5 animate-fade-in">
                  <Check className="w-5 h-5 shrink-0" />
                  <div>
                    <div className="font-bold">Successfully pushed to origin/{branchName}!</div>
                    <div className="text-[10px] text-[#A8ABB2] font-mono">commit {lastCommit} · git push origin {branchName}</div>
                  </div>
                </div>
              )}

              {/* Footer Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-[#2B2D30]">
                <button
                  onClick={onClose}
                  className="px-4 py-2 bg-[#2B2D30] hover:bg-[#35383F] text-[#DFE1E5] rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handlePush}
                  disabled={isPushing}
                  className="px-5 py-2 bg-[#3DDC84] hover:bg-[#32B86E] text-[#141517] rounded-lg font-bold flex items-center gap-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer"
                >
                  {isPushing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Pushing to GitHub...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 fill-current" />
                      <span>Push to GitHub</span>
                    </>
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
