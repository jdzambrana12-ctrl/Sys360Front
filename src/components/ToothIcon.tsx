
import React from 'react';

export function ToothIcon({ size = 24, className = "" }: { size?: number, className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M5.5 10c0-4 2-6 6-6s6 2 6 6c0 3-2 4-2 7s-1 3-4 3-4 0-4-3-2-4-2-7Z" />
      <path d="M12 4v5" />
    </svg>
  );
}
