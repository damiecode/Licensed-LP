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
          <svg className={`w-5 h-5 ${isLight ? 'text-blue-600' : 'text-white'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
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