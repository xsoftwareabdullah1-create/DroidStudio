import React from 'react';

export const AndroidStudioLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 512 512" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="droidstudio-gradient" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4DA3FF"/><stop offset="1" stopColor="#36D399"/></linearGradient></defs>
    <rect x="20" y="20" width="472" height="472" rx="112" fill="#171B24"/>
    <path d="M126 146h155c72 0 119 48 119 110s-47 110-119 110H126z" fill="url(#droidstudio-gradient)"/>
    <path d="M190 207h88c34 0 57 19 57 49s-23 49-57 49h-88z" fill="#171B24"/>
    <path d="M126 112v288" stroke="#F5F7FA" strokeWidth="18" strokeLinecap="round"/>
    <circle cx="369" cy="125" r="20" fill="#F5F7FA"/>
  </svg>
);

export const KotlinIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path d="M22 22H2L12 12L22 22Z" fill="#C757BC" />
    <path d="M2 2H12L2 12V2Z" fill="#7F52FF" />
    <path d="M12 2L2 12V22L12 12L22 2H12Z" fill="#E24462" />
  </svg>
);

export const XmlIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect width="24" height="24" rx="4" fill="#E65100" fillOpacity="0.15" />
    <path d="M8 8L4 12L8 16" stroke="#FB8C00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 8L20 12L16 16" stroke="#FB8C00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 6L10 18" stroke="#FB8C00" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const GradleIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    {/* Gradle Elephant Silhouette */}
    <circle cx="12" cy="12" r="10" fill="#02303A" />
    <path
      d="M7 14C7 11 9 9 12 9C15 9 17 11 17 14C17 16 16 17 15 17C14 17 13.5 16 13.5 15C13.5 14 14 13.5 14 13C14 11.9 13.1 11 12 11C10.9 11 10 11.9 10 13C10 13.5 10.5 14 10.5 15C10.5 16 10 17 9 17C8 17 7 16 7 14Z"
      fill="#019E86"
    />
    <circle cx="10" cy="12" r="1" fill="#FFF" />
  </svg>
);

export const ManifestIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <rect x="3" y="2" width="18" height="20" rx="3" fill="#1B3A28" stroke="#3DDC84" strokeWidth="1.5" />
    <path d="M8 12C8 9.8 9.8 8 12 8C14.2 8 16 9.8 16 12H8Z" fill="#3DDC84" />
    <circle cx="10.5" cy="10.5" r="0.75" fill="#1B3A28" />
    <circle cx="13.5" cy="10.5" r="0.75" fill="#1B3A28" />
    <line x1="7" y1="15" x2="17" y2="15" stroke="#3DDC84" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="7" y1="18" x2="13" y2="18" stroke="#3DDC84" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const AndroidHeadSmall: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M5 14C5 10.134 8.13401 7 12 7C15.866 7 19 10.134 19 14V16H5V14Z"
      fill="#3DDC84"
    />
    <line x1="8" y1="3.5" x2="9.5" y2="6.5" stroke="#3DDC84" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="16" y1="3.5" x2="14.5" y2="6.5" stroke="#3DDC84" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="9.5" cy="11.5" r="1" fill="#1E1F22" />
    <circle cx="14.5" cy="11.5" r="1" fill="#1E1F22" />
  </svg>
);
