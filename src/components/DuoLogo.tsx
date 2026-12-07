import React, { useId } from 'react';
import { useTheme } from '../context/ThemeContext';

interface DuoLogoProps {
  compact?: boolean;
  lightText?: boolean;
  animated?: boolean;
}

export const DuoLogo: React.FC<DuoLogoProps> = ({
  compact = false,
  lightText = false,
  animated = false,
}) => {
  const { isDark } = useTheme();
  const useLightPalette = lightText || isDark;
  const uid = useId().replace(/:/g, '');
  const greenGradId = `duoGreenGrad-${uid}`;
  const limeGradId = `duoLimeGrad-${uid}`;
  const shineGradId = `duoShineGrad-${uid}`;
  const shineClipId = `duoShineClip-${uid}`;

  return (
    <div
      className={`flex items-center gap-3 select-none group ${
        animated ? 'duo-logo-animated' : ''
      }`}
    >
      <svg
        viewBox="0 0 120 96"
        className={`${compact ? 'w-11 h-9' : 'w-14 h-11'} shrink-0 transition-transform duration-500 group-hover:scale-105`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Logo Duo Formation Technologie Plus"
      >
        <defs>
          <linearGradient id={greenGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#76C043" />
            <stop offset="55%" stopColor="#4A9B22" />
            <stop offset="100%" stopColor="#0B4619" />
          </linearGradient>
          <linearGradient id={limeGradId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0D5221" />
            <stop offset="50%" stopColor="#65B32E" />
            <stop offset="100%" stopColor="#8ED448" />
          </linearGradient>
          <linearGradient id={shineGradId} x1="0%" y1="0%" x2="100%" y2="25%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.68" />
            <stop offset="55%" stopColor="#D9F99D" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <clipPath id={shineClipId}>
            <circle cx="43" cy="36" r="6.8" />
            <path d="M 18 42 C 29 48, 37 52, 41 64 C 42 70, 32 82, 20 88 C 36 82, 47 76, 56 85 C 54 70, 50 56, 57 38 C 58 34, 59 30, 60 22 C 52 38, 46 47, 36 47 C 28 47, 23 44, 18 42 Z" />
            <circle cx="77" cy="36" r="6.8" />
            <path d="M 102 42 C 91 48, 83 52, 79 64 C 78 70, 88 82, 100 88 C 84 82, 73 76, 64 85 C 66 70, 70 56, 63 38 C 62 34, 61 30, 60 22 C 68 38, 74 47, 84 47 C 92 47, 97 44, 102 42 Z" />
          </clipPath>
        </defs>

        <path
          d="M 16 74 A 48 48 0 1 1 104 74"
          pathLength={100}
          stroke={useLightPalette ? '#8ED448' : '#0B4619'}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
          className={animated ? 'duo-logo-arc' : undefined}
        />

        <g className={animated ? 'duo-logo-core' : undefined}>
          <circle cx="43" cy="36" r="6.8" fill={`url(#${greenGradId})`} />
          <path
            d="M 18 42 C 29 48, 37 52, 41 64 C 42 70, 32 82, 20 88 C 36 82, 47 76, 56 85 C 54 70, 50 56, 57 38 C 58 34, 59 30, 60 22 C 52 38, 46 47, 36 47 C 28 47, 23 44, 18 42 Z"
            fill={`url(#${greenGradId})`}
          />

          <g transform="translate(27, 17) rotate(-14)">
            <polygon points="14,0 28,6 14,12 0,6" fill={useLightPalette ? '#FFFFFF' : '#1F2937'} />
            <path d="M 7 9 L 7 14 C 7 15.5, 21 15.5, 21 14 L 21 9" fill={useLightPalette ? '#E5E7EB' : '#111827'} />
            <line x1="25" y1="7" x2="25" y2="16" stroke="#76C043" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="25" cy="17" r="1.6" fill="#76C043" />
          </g>

          <circle cx="77" cy="36" r="6.8" fill={`url(#${limeGradId})`} />
          <path
            d="M 102 42 C 91 48, 83 52, 79 64 C 78 70, 88 82, 100 88 C 84 82, 73 76, 64 85 C 66 70, 70 56, 63 38 C 62 34, 61 30, 60 22 C 68 38, 74 47, 84 47 C 92 47, 97 44, 102 42 Z"
            fill={`url(#${limeGradId})`}
          />
        </g>

        {animated && (
          <g clipPath={`url(#${shineClipId})`} pointerEvents="none">
            <rect
              x="-20"
              y="-10"
              width="48"
              height="120"
              transform="skewX(-22)"
              fill={`url(#${shineGradId})`}
              className="duo-logo-shine-intro"
            />
            <rect
              x="-20"
              y="-10"
              width="48"
              height="120"
              transform="skewX(-22)"
              fill={`url(#${shineGradId})`}
              className="duo-logo-shine-hover"
            />
          </g>
        )}
      </svg>

      <div className={`flex flex-col leading-none pr-1.5 ${animated ? 'duo-logo-wordmark-wrap' : ''}`}>
        <div
          className={`flex items-baseline gap-1 font-extrabold tracking-tight text-lg sm:text-xl italic pr-1 ${
            animated ? 'duo-logo-wordmark-main' : ''
          }`}
        >
          <span className={useLightPalette ? 'text-white' : 'text-[#1F2937]'}>DUO</span>
          <span className="text-[#65B32E]">FORMATION</span>
        </div>
        <div
          className={`flex items-center gap-1.5 mt-1 ${
            animated ? 'duo-logo-wordmark-sub' : ''
          }`}
        >
          <span className="h-[1.5px] w-3 bg-[#65B32E] rounded-full"></span>
          <span
            className={`text-[9px] sm:text-[10px] font-bold tracking-[0.16em] uppercase ${
              useLightPalette ? 'text-emerald-100' : 'text-[#1F2937]'
            }`}
          >
            TECHNOLOGIE PLUS
          </span>
          <span className="h-[1.5px] w-3 bg-[#65B32E] rounded-full"></span>
        </div>
      </div>
    </div>
  );
};

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.02c-.24.68-1.41 1.3-1.95 1.38-.51.07-1.15.1-1.85-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.78-.37.2 0 .39 0 .56.01.18.01.42-.07.66.51.24.59.83 2.04.9 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.13.08.73-.16 1.41z" />
  </svg>
);
