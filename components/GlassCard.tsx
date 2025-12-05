import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  style?: React.CSSProperties;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hoverEffect = false, style = {}, onClick }) => {
  return (
    <div
      style={style}
      onClick={onClick}
      className={`
        bg-glass-200 
        backdrop-blur-3xl
        border border-white
        rounded-[2rem]
        shadow-glass
        transition-all duration-500 cubic-bezier(0.16, 1, 0.3, 1)
        ${hoverEffect ? 'hover:bg-glass-300 hover:scale-[1.01] hover:shadow-glass-hover hover:border-white/80 cursor-default' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default GlassCard;