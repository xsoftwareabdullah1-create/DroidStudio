import React, { useState } from 'react';
import { GitCommit, GitBranch, Search, RefreshCw, Send, CheckCircle2, User, Clock, Terminal } from 'lucide-react';
import { AndroidProject } from '../../types';
import { DeveloperProfile } from '../auth/DeveloperAuthModal';

interface CommitItem {
  hash: string;
  shortHash: string;
  message: string;
  author: string;
  authorEmail: string;
  avatar: string;
  timestamp: string;
  branch: string;
  isHead?: boolean;
}

interface GitCommitsWindowProps {
  project: AndroidProject;
  profile: DeveloperProfile | null;
  onOpenGitHubPush: () => void;
  onOpenAuthModal: () => void;
}

export const GitCommitsWindow: React.FC<GitCommitsWindowProps> = ({
  project,
  profile,
  onOpenGitHubPush,
  onOpenAuthModal,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBranch, setSelectedBranch] = useState('main');

  const commits: CommitItem[] = [
    {
      hash: '7f82b19a3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f',
      shortHash: '7f82b19',
      message: `feat(${project.id}): initialize ${project.name} with Jetpack Compose & Android Studio`,
      author: profile?.name || 'xsoftwareabdullah',
      authorEmail: profile?.email || 'xsoftwareabdullah1@gmail.com',
      avatar: profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80',
      timestamp: '10 minutes ago',
      branch: 'origin/main',
      isHead: true,
    },
    {
      hash: '3a4b5c6d7e8f1a2b3c4d5e6f7a8b9c0d1e2f3a4b',
      shortHash: '3a4b5c6',
      message: `chore: configure Gradle 8.7.2 build dependencies and Android manifest`,
      author: profile?.name || 'xsoftwareabdullah',
      authorEmail: profile?.email || 'xsoftwareabdullah1@gmail.com',
      avatar: profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80',
      timestamp: '2 hours ago',
      branch: 'origin/main',
    },
    {
      hash: '1e2f3a4b5c6d7e8f3a4b5c6d7e8f1a2b3c4d5e6f',
      shortHash: '1e2f3a4',
      message: `refactor: structure project files and optimize Kotlin state management`,
      author: 'Google AI Studio Bot',
      authorEmail: 'ai-studio@google.com',
      avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80&auto=format&fit=crop&q=80',
      timestamp: 'Yesterday',
      branch: 'origin/main',
    },
    {
      hash: '9c0d1e2f3a4b5c6d7e8f1a2b3c4d5e6f3a4b5c6d',
      shortHash: '9c0d1e2',
      message: `initial commit: Android Studio mobile web IDE baseline setup`,
      author: 'xsoftwareabdullah',
      authorEmail: 'xsoftwareabdullah1@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80',
      timestamp: '3 days ago',
      branch: 'origin/main',
    },
  ];

  const filteredCommits = commits.filter(c =>
    c.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.shortHash.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-[#18191B] text-[#DFE1E5] text-xs select-none">
      {/* Git Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#26282D] border-b border-[#2B2D30]">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2 py-1 bg-[#1E1F22] rounded border border-[#3E4146] text-[#8BB9FE]">
            <GitBranch className="w-3.5 h-3.5 text-[#3DDC84]" />
            <select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              className="bg-transparent text-white font-medium focus:outline-none cursor-pointer text-xs"
            >
              <option value="main" className="bg-[#1E1F22]">origin/main</option>
              <option value="develop" className="bg-[#1E1F22]">origin/develop</option>
              <option value="feature-compose" className="bg-[#1E1F22]">feature/compose-ui</option>
            </select>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#8E919A] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter commits by message, hash, or author..."
              className="w-72 pl-8 pr-3 py-1 bg-[#141517] border border-[#35383F] rounded text-white text-xs focus:outline-none focus:border-[#3574F0]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!profile ? (
            <button
              onClick={onOpenAuthModal}
              className="px-3 py-1 bg-[#2B2D30] hover:bg-[#35383F] text-[#8BB9FE] rounded font-medium flex items-center gap-1.5 transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span>Connect GitHub</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 bg-[#1E1F22] px-2.5 py-1 rounded border border-[#3DDC84]/30 text-[#3DDC84]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="font-medium text-[11px]">{profile.name}</span>
              </div>
              <button
                onClick={onOpenGitHubPush}
                className="px-3 py-1 bg-[#3DDC84] hover:bg-[#32B86E] text-[#141517] rounded font-bold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 fill-current" />
                <span>Push to GitHub</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Commits List Table */}
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#1E1F22] text-[#8E919A] text-[11px] border-b border-[#2B2D30] sticky top-0 z-10">
              <th className="py-2 px-3 font-medium">Commit Message</th>
              <th className="py-2 px-3 font-medium w-48">Author</th>
              <th className="py-2 px-3 font-medium w-36">Date / Time</th>
              <th className="py-2 px-3 font-medium w-28 font-mono">Commit Hash</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#26282D]">
            {filteredCommits.map((commit) => (
              <tr
                key={commit.hash}
                className="hover:bg-[#202225] transition-colors group cursor-pointer"
              >
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-2">
                    <GitCommit className={`w-4 h-4 shrink-0 ${commit.isHead ? 'text-[#3DDC84]' : 'text-[#8E919A]'}`} />
                    <span className="text-white font-medium group-hover:text-[#8BB9FE] transition-colors">
                      {commit.message}
                    </span>
                    {commit.isHead && (
                      <span className="bg-[#22392A] text-[#3DDC84] text-[9px] px-1.5 py-0.5 rounded font-semibold border border-[#3DDC84]/30">
                        HEAD
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-2.5 px-3">
                  <div className="flex items-center gap-2">
                    <img src={commit.avatar} alt={commit.author} className="w-5 h-5 rounded-full object-cover" />
                    <span className="text-[#DFE1E5] truncate">{commit.author}</span>
                  </div>
                </td>
                <td className="py-2.5 px-3 text-[#8E919A]">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{commit.timestamp}</span>
                  </div>
                </td>
                <td className="py-2.5 px-3 font-mono text-[#54A0FF]">
                  <span className="bg-[#1E1F22] px-1.5 py-0.5 rounded border border-[#2B2D30]">
                    {commit.shortHash}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer status */}
      <div className="px-3 py-1.5 bg-[#26282D] border-t border-[#2B2D30] text-[#8E919A] flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-[#3DDC84]" />
          <span>Local repository synced with origin/{selectedBranch} · 4 commits total</span>
        </div>
        <div className="text-white font-mono">
          HEAD at {commits[0].shortHash}
        </div>
      </div>
    </div>
  );
};
