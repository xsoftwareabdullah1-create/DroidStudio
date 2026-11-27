import React, { useState } from 'react';
import { X, Check, ShieldCheck, LogOut, RefreshCw, FolderGit2, User, Lock, Mail, Github, Globe } from 'lucide-react';

export interface DeveloperProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  provider: 'google' | 'github' | 'email' | 'both';
  githubHandle?: string;
  role: string;
  connectedAt: string;
}

interface DeveloperAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: DeveloperProfile | null;
  onLogin: (provider: 'google' | 'github' | 'email', customData?: { name: string; email: string; githubHandle?: string }) => void;
  onLogout: () => void;
}

export const DeveloperAuthModal: React.FC<DeveloperAuthModalProps> = ({
  isOpen,
  onClose,
  profile,
  onLogin,
  onLogout,
}) => {
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [username, setUsername] = useState('xsoftwareabdullah');
  const [email, setEmail] = useState('xsoftwareabdullah1@gmail.com');
  const [password, setPassword] = useState('••••••••');
  const [githubHandle, setGithubHandle] = useState('xsoftwareabdullah');
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSocialLogin = (provider: 'google' | 'github') => {
    setLoadingProvider(provider);
    setErrorMsg(null);
    setTimeout(() => {
      onLogin(provider);
      setLoadingProvider(null);
      onClose();
    }, 600);
  };

  const handleEmailAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) {
      setErrorMsg('Please fill in all required fields (Username, Email, Password).');
      return;
    }
    setLoadingProvider('email');
    setErrorMsg(null);
    setTimeout(() => {
      onLogin('email', {
        name: username,
        email: email,
        githubHandle: githubHandle || username,
      });
      setLoadingProvider(null);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-3 select-none">
      <div className="bg-[#1E1F22] border border-[#3E4146] rounded-2xl shadow-2xl w-full max-w-md flex flex-col overflow-hidden text-[#DFE1E5]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#26282D] border-b border-[#2B2D30]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#3574F0]" />
            <div>
              <h3 className="font-semibold text-sm text-white">Android Studio &amp; GitHub Account</h3>
              <p className="text-[10px] text-[#8E919A]">Manage developer profile, credentials, and VCS sync</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-[#8E919A] hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4">
          {profile ? (
            // Signed-in Profile Menu State
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-[#26282D] rounded-xl border border-[#35383F]">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-12 h-12 rounded-full border-2 border-[#3DDC84] object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-sm text-white truncate">{profile.name}</h4>
                    <span className="text-[10px] bg-[#22392A] text-[#3DDC84] px-1.5 py-0.2 rounded font-medium">
                      Active
                    </span>
                  </div>
                  <p className="text-xs text-[#8E919A] truncate">{profile.email}</p>
                  {profile.githubHandle && (
                    <p className="text-[11px] text-[#8BB9FE] flex items-center gap-1 mt-0.5">
                      <FolderGit2 className="w-3 h-3" />
                      <span>github.com/{profile.githubHandle}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Status details */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-[#222428] rounded-lg border border-[#2B2D30]">
                  <span className="text-[10px] text-[#8E919A] block">Authentication Provider</span>
                  <span className="font-semibold text-white capitalize">{profile.provider}</span>
                </div>
                <div className="p-2.5 bg-[#222428] rounded-lg border border-[#2B2D30]">
                  <span className="text-[10px] text-[#8E919A] block">Connected Since</span>
                  <span className="font-semibold text-[#3DDC84]">{profile.connectedAt}</span>
                </div>
              </div>

              <div className="p-2.5 bg-[#182C48] rounded-lg border border-[#3574F0]/40 text-xs text-[#8BB9FE] flex items-center gap-2">
                <Check className="w-4 h-4 text-[#3DDC84] shrink-0" />
                <span>All project changes, Gradle builds, and Git commits are synced with your developer account.</span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={onLogout}
                  className="px-3 py-1.5 bg-[#3E2323] hover:bg-[#4E2B2B] text-[#FF8585] rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-1.5 bg-[#3574F0] hover:bg-[#3068D9] text-white rounded-lg text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            // Sign-in / Sign-up Tabs and Form
            <div className="space-y-4">
              {/* Tabs */}
              <div className="flex bg-[#141517] p-1 rounded-xl border border-[#2B2D30] text-xs font-medium">
                <button
                  onClick={() => setAuthMode('signin')}
                  className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                    authMode === 'signin' ? 'bg-[#3574F0] text-white shadow-xs' : 'text-[#8E919A] hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setAuthMode('signup')}
                  className={`flex-1 py-1.5 rounded-lg text-center transition-all ${
                    authMode === 'signup' ? 'bg-[#3574F0] text-white shadow-xs' : 'text-[#8E919A] hover:text-white'
                  }`}
                >
                  Register Account
                </button>
              </div>

              {errorMsg && (
                <div className="p-2 bg-[#3E2323] text-[#FF8585] text-xs rounded-lg border border-[#FF8585]/30">
                  {errorMsg}
                </div>
              )}

              {/* Email / Username / Password Form */}
              <form onSubmit={handleEmailAuth} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-[#A8ABB2] font-medium">Username</label>
                  <div className="relative flex items-center">
                    <User className="w-4 h-4 text-[#8E919A] absolute left-3" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. xsoftwareabdullah"
                      className="w-full pl-9 pr-3 py-2 bg-[#141517] border border-[#35383F] rounded-lg text-white text-xs focus:outline-none focus:border-[#3574F0]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-[#A8ABB2] font-medium">Email Address</label>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 text-[#8E919A] absolute left-3" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. user@gmail.com"
                      className="w-full pl-9 pr-3 py-2 bg-[#141517] border border-[#35383F] rounded-lg text-white text-xs focus:outline-none focus:border-[#3574F0]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-[#A8ABB2] font-medium">Password</label>
                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-[#8E919A] absolute left-3" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2 bg-[#141517] border border-[#35383F] rounded-lg text-white text-xs focus:outline-none focus:border-[#3574F0]"
                      required
                    />
                  </div>
                </div>

                {authMode === 'signup' && (
                  <div className="space-y-1">
                    <label className="text-[11px] text-[#A8ABB2] font-medium">GitHub Handle (for Repo Push)</label>
                    <div className="relative flex items-center">
                      <FolderGit2 className="w-4 h-4 text-[#8E919A] absolute left-3" />
                      <input
                        type="text"
                        value={githubHandle}
                        onChange={(e) => setGithubHandle(e.target.value)}
                        placeholder="e.g. xsoftwareabdullah"
                        className="w-full pl-9 pr-3 py-2 bg-[#141517] border border-[#35383F] rounded-lg text-white text-xs focus:outline-none focus:border-[#3574F0]"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loadingProvider !== null}
                  className="w-full py-2.5 bg-[#3574F0] hover:bg-[#3068D9] text-white rounded-lg font-semibold text-xs transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
                >
                  {loadingProvider === 'email' ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Authenticating...</span>
                    </>
                  ) : (
                    <span>{authMode === 'signin' ? 'Sign In to Android Studio' : 'Create Developer Account'}</span>
                  )}
                </button>
              </form>

              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-[#2B2D30]"></div>
                <span className="flex-shrink mx-3 text-[10px] text-[#8E919A]">OR SOCIAL LOGIN</span>
                <div className="flex-grow border-t border-[#2B2D30]"></div>
              </div>

              {/* Social Login Buttons */}
              <div className="grid grid-cols-2 gap-2">
                {/* Google Button */}
                <button
                  onClick={() => handleSocialLogin('google')}
                  disabled={loadingProvider !== null}
                  className="p-2.5 bg-[#26282D] hover:bg-[#2E3137] border border-[#3E4146] hover:border-[#4285F4] rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-xs font-medium text-white"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <span>Google</span>
                </button>

                {/* GitHub Button */}
                <button
                  onClick={() => handleSocialLogin('github')}
                  disabled={loadingProvider !== null}
                  className="p-2.5 bg-[#26282D] hover:bg-[#2E3137] border border-[#3E4146] hover:border-white rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-xs font-medium text-white"
                >
                  <svg className="w-4 h-4 fill-white shrink-0" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  <span>GitHub</span>
                </button>
              </div>

              <div className="pt-1 text-center text-[10px] text-[#707277]">
                Secure credential store &amp; GitHub OAuth token sync enabled.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
