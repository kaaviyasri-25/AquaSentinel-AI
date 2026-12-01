import React from 'react';

export default function GlassCard({ children, className = '', glow = false, danger = false, ...props }) {
  let baseClass = 'glass-panel rounded-xl p-4 transition-all duration-300';
  if (glow) baseClass = 'glass-panel-glow rounded-xl p-4 transition-all duration-300';
  if (danger) baseClass = 'glass-panel-danger rounded-xl p-4 transition-all duration-300';

  return (
    <div className={`${baseClass} ${className}`} {...props}>
      {children}
    </div>
  );
}
