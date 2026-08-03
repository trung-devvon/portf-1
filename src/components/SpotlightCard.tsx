import React from 'react';

export default function SpotlightCard({ children, className = '' }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`spotlight-hover glass-panel rounded-2xl overflow-hidden ${className}`}>
      <div className="relative z-10 p-6 h-full flex flex-col">
        {children}
      </div>
    </div>
  );
}
