import React from 'react';

interface LogoProps {
  className?: string;
  /** Kept for backwards compatibility; the logo now adapts to the theme automatically. */
  isLight?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
        <svg className="w-5 h-5 text-primary-fg" fill="none" viewBox="0 0 32 32" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8L10 11V15C10 18.701 12.564 22.149 16 23C19.436 22.149 22 18.701 22 15V11L16 8Z" />
          <path d="M16 13V18" />
          <circle cx="16" cy="18" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <span className="text-xl font-semibold tracking-tight text-fg">
        Licensed<span className="text-primary">.</span>
      </span>
    </div>
  );
};

export default Logo;
