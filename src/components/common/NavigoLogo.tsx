import React from 'react';

interface NavigoLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  variant?: 'light' | 'dark';
}

export const NavigoLogo: React.FC<NavigoLogoProps> = ({
  className = '',
  size = 'md',
  showWordmark = true,
  variant = 'light',
}) => {
  const iconSize = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  }[size];

  const textSize = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl',
  }[size];

  const textColor = variant === 'light' ? 'text-white' : 'text-slate-900';
  const tagColor = variant === 'light' ? 'text-cyan-300' : 'text-teal-600';

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Modern Pin + Compass Rose Mark */}
      <div className={`relative ${iconSize} shrink-0 flex items-center justify-center`}>
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full drop-shadow-md">
          <defs>
            <linearGradient id="navigoGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00F5D4" />
              <stop offset="50%" stopColor="#00B4D8" />
              <stop offset="100%" stopColor="#0B132B" />
            </linearGradient>
            <linearGradient id="needleGrad" x1="16" y1="16" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#00F5D4" />
            </linearGradient>
          </defs>

          {/* Outer Compass Navigation Ring */}
          <circle cx="32" cy="32" r="28" stroke="url(#navigoGrad)" strokeWidth="3" strokeDasharray="3 3" opacity="0.8" />
          
          {/* Solid Sleek Geo Pin Body */}
          <path
            d="M32 6C20.954 6 12 14.954 12 26C12 39 32 58 32 58C32 58 52 39 52 26C52 14.954 43.046 6 32 6Z"
            fill="#0F172A"
            stroke="#00F5D4"
            strokeWidth="2.5"
          />

          {/* Inner Compass Dial Circle */}
          <circle cx="32" cy="26" r="13" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />

          {/* North Compass Diamond Needle */}
          <polygon points="32,16 35.5,26 32,29 28.5,26" fill="url(#needleGrad)" />
          {/* South Compass Needle */}
          <polygon points="32,36 35.5,26 32,23 28.5,26" fill="#64748B" />

          {/* Center Pivot Point */}
          <circle cx="32" cy="26" r="2.5" fill="#00F5D4" />
        </svg>
      </div>

      {showWordmark && (
        <div className="flex flex-col">
          <span className={`font-bold tracking-tight leading-none ${textSize} ${textColor}`}>
            NAVIGO
          </span>
          <span className={`text-[9px] font-semibold tracking-wider uppercase mt-0.5 ${tagColor}`}>
            Smart Travel
          </span>
        </div>
      )}
    </div>
  );
};
