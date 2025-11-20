import React from 'react';

export const NeonButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'danger' | 'success';
  className?: string;
  disabled?: boolean;
}> = ({ children, onClick, variant = 'primary', className = '', disabled = false }) => {
  const colors = {
    primary: 'border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 shadow-[0_0_10px_rgba(6,182,212,0.3)]',
    danger: 'border-red-500 text-red-400 hover:bg-red-500/10 shadow-[0_0_10px_rgba(239,68,68,0.3)]',
    success: 'border-green-500 text-green-400 hover:bg-green-500/10 shadow-[0_0_10px_rgba(34,197,94,0.3)]',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        relative px-6 py-3 font-mono font-bold uppercase tracking-widest border-2 transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${colors[variant]}
        ${className}
      `}
    >
      <span className="relative z-10">{children}</span>
      {!disabled && <div className="absolute inset-0 opacity-0 hover:opacity-100 bg-current blur-xl transition-opacity duration-300 -z-10" />}
    </button>
  );
};

export const HologramCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  title?: string;
}> = ({ children, className = '', title }) => {
  return (
    <div className={`relative bg-slate-900/80 border border-cyan-500/30 p-6 backdrop-blur-sm neon-box ${className}`}>
      {/* Decorative Corners */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-400" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-cyan-400" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-cyan-400" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-400" />
      
      {title && (
        <h3 className="text-xl font-bold mb-4 text-cyan-300 uppercase tracking-wider border-b border-cyan-500/20 pb-2">
          {title}
        </h3>
      )}
      {children}
    </div>
  );
};

export const CyberInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input
    {...props}
    className={`
      w-full bg-slate-950 border border-cyan-800 text-cyan-100 p-3 font-mono focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_10px_rgba(34,211,238,0.2)] transition-all placeholder-slate-600
      ${props.className}
    `}
  />
);
