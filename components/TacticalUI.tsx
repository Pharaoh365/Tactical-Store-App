import React from 'react';
import { playSound, triggerHaptic } from '../services/feedbackService';

interface TacticalProps {
  children?: React.ReactNode;
  className?: string;
  noBorder?: boolean;
}

export const GlassPanel: React.FC<TacticalProps> = ({ children, className = '', noBorder = false }) => (
  <div 
    className={`relative backdrop-blur-md ${!noBorder ? 'border border-[var(--color-primary)]/20' : ''} ${className}`}
    style={{ backgroundColor: 'var(--color-bg-panel)' }}
  >
    {children}
    {!noBorder && (
      <>
        {/* HUD Corner Accents */}
        <div className="absolute -top-[1px] -left-[1px] w-3 h-3 border-t-2 border-l-2 border-[var(--color-primary)]/50"></div>
        <div className="absolute -top-[1px] -right-[1px] w-3 h-3 border-t-2 border-r-2 border-[var(--color-primary)]/50"></div>
        <div className="absolute -bottom-[1px] -left-[1px] w-3 h-3 border-b-2 border-l-2 border-[var(--color-primary)]/50"></div>
        <div className="absolute -bottom-[1px] -right-[1px] w-3 h-3 border-b-2 border-r-2 border-[var(--color-primary)]/50"></div>
      </>
    )}
  </div>
);

export const TacticalButton: React.FC<{ 
  children: React.ReactNode; 
  onClick?: () => void; 
  active?: boolean;
  className?: string;
  variant?: 'primary' | 'danger' | 'ghost' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}> = ({ children, onClick, active, className = '', variant = 'primary', size = 'md', fullWidth = false }) => {
  
  // Using arbitrary values for color tokens to match CSS variables or tailwind defaults
  let baseColors = "text-[var(--color-primary)] border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/10";
  let activeColors = "bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-bold shadow-[0_0_15px_rgba(26,115,232,0.5)]";
  
  if (variant === 'danger') {
    baseColors = "text-red-500 border-red-500/30 hover:bg-red-500/10";
    activeColors = "bg-red-500 text-black border-red-500 font-bold shadow-[0_0_15px_rgba(239,68,68,0.5)]";
  }
  if (variant === 'amber') {
    baseColors = "text-amber-500 border-amber-500/30 hover:bg-amber-500/10";
    activeColors = "bg-amber-500 text-black border-amber-500 font-bold shadow-[0_0_15px_rgba(245,158,11,0.5)]";
  }
  if (variant === 'ghost') {
    baseColors = "text-slate-400 border-transparent hover:text-white hover:bg-white/5";
    activeColors = "bg-white/10 text-white";
  }

  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-6 py-2 text-sm',
    lg: 'px-8 py-3 text-base'
  }[size];

  const handleInteraction = () => {
    triggerHaptic('medium');
    playSound('click');
    if (onClick) onClick();
  };

  return (
    <button
      onClick={handleInteraction}
      onMouseEnter={() => playSound('hover')}
      className={`
        relative uppercase font-mono-tech tracking-wider border transition-all duration-200 group overflow-hidden clip-angled
        ${active ? activeColors : baseColors}
        ${sizeClasses}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
      {/* Scan overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite] pointer-events-none"></div>
    </button>
  );
};

export const SectionHeader: React.FC<{ title: string; subtitle?: string; rightElement?: React.ReactNode }> = ({ title, subtitle, rightElement }) => (
  <div className="mb-6 flex items-end justify-between border-b border-white/10 pb-2 relative">
    <div>
      <h2 className="text-3xl font-black uppercase tracking-tighter text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">{title}</h2>
      {subtitle && <p className="text-[var(--color-primary)] text-xs font-mono-tech tracking-widest uppercase flex items-center gap-2">
        <span className="w-2 h-2 bg-[var(--color-primary)] inline-block"></span>
        {subtitle}
      </p>}
    </div>
    <div className="flex items-center gap-4">
      {rightElement}
      <div className="flex gap-1">
        <div className="w-12 h-2 bg-[var(--color-primary)]/50 skew-x-[-20deg]"></div>
        <div className="w-4 h-2 bg-amber-500/50 skew-x-[-20deg]"></div>
      </div>
    </div>
    {/* Decorative line ticker */}
    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-[var(--color-primary)]/0 via-[var(--color-primary)]/50 to-[var(--color-primary)]/0"></div>
  </div>
);

export const Badge: React.FC<{ text: string; color?: string; outline?: boolean }> = ({ text, color = "bg-[var(--color-primary)]", outline }) => {
  // Fix for dynamic tailwind classes with custom vars requires style overrides or careful class usage
  // Simplifying color mapping for custom primary token
  const isPrimary = color.includes('primary') || color === "bg-[var(--color-primary)]";
  
  return (
    <span 
      className={`
        text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide font-mono-tech clip-angled
        ${outline ? 'border bg-transparent' : 'text-white'}
      `}
      style={{
        backgroundColor: outline ? 'transparent' : (isPrimary ? 'var(--color-primary)' : undefined),
        borderColor: isPrimary ? 'var(--color-primary)' : undefined,
        color: outline && isPrimary ? 'var(--color-primary)' : (isPrimary ? '#fff' : undefined)
      }}
    >
      {text}
    </span>
  );
};

export const LoadingSpinner: React.FC = () => (
    <div className="flex items-center gap-2 text-[var(--color-primary)] font-mono-tech text-xs">
        <div className="w-4 h-4 border-2 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin"></div>
        LOADING ASSETS...
    </div>
);