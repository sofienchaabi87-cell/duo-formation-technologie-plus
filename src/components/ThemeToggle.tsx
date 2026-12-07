import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  showLabel = true,
  className = '',
}) => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      aria-pressed={isDark}
      title={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer shrink-0 ${
        isDark
          ? 'bg-[#142a1d] border-[#8ED448]/40 text-[#8ED448] hover:bg-[#1b3827] hover:border-[#8ED448]'
          : 'bg-[#F7FAF7] border-emerald-950/15 text-[#073317] hover:bg-emerald-50 hover:border-[#65B32E]/40'
      } ${className}`}
    >
      <span
        className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 ${
          isDark ? 'bg-[#8ED448]/15 text-[#8ED448] rotate-0' : 'bg-[#073317] text-[#8ED448] rotate-0'
        }`}
      >
        {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
      </span>
      {showLabel && <span className="hidden md:inline">{isDark ? 'Clair' : 'Sombre'}</span>}
    </button>
  );
};
