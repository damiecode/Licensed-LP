import React from 'react';

interface LogoProps {
  className?: string;
  isLight?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "", isLight = false }) => {
  return (
    <div className={`flex items-center space-x-2.5 ${className}`}>
      <div className="relative flex-shrink-0">
        <div className={`relative w-9 h-9 ${isLight ? 'bg-white' : 'bg-blue-600'} rounded-xl flex items-center justify-center shadow-md transform transition-transform group-hover:scale-105`}>
          <svg className={`w-5 h-5 ${isLight ? 'text-blue-600' : 'text-white'}`} fill="none" viewBox="0 0 32 32" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8L10 11V15C10 18.701 12.564 22.149 16 23C19.436 22.149 22 18.701 22 15V11L16 8Z" />
            <path d="M16 13V18" />
            <circle cx="16" cy="18" r="1.5" fill="currentColor" stroke="none" />
          </svg>
        </div>
      </div>
      <span className={`text-2xl font-extrabold tracking-tight font-display ${isLight ? 'text-white' : 'text-slate-900'}`}>
        Licensed<span className="text-blue-600">.</span>
      </span>
    </div>
  );
};

export default Logo;