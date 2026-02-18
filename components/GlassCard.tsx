
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", title }) => {
  return (
    <div className={`glass-card rounded-3xl p-6 transition-all duration-300 hover:shadow-2xl ${className}`}>
      {title && <h3 className="text-xl font-bold mb-4 opacity-90">{title}</h3>}
      {children}
    </div>
  );
};
