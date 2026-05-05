
import React from 'react';

export function ToothIcon({ size = 24, className = "", animate = true }: { size?: number, className?: string, animate?: boolean }) {
  return (
    <div className={`${className} ${animate ? 'animate-[spin_10s_linear_infinite]' : ''}`} style={{ width: size, height: size }}>
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Orbi/Ring effect similar to Sys360 logo */}
        <circle 
          cx="50" 
          cy="50" 
          r="45" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeDasharray="5 5" 
          opacity="0.3"
        />
        <path 
          d="M10 50C10 27.9086 27.9086 10 50 10C72.0914 10 90 27.9086 90 50C90 72.0914 72.0914 90 50 90" 
          stroke="currentColor" 
          strokeWidth="4" 
          strokeLinecap="round"
          className="opacity-80"
        />
        
        {/* Orbital Swoosh */}
        <path 
          d="M15 70C25 85 50 95 85 70" 
          stroke="currentColor" 
          strokeWidth="6" 
          strokeLinecap="round"
        />

        {/* The Molar Tooth Shape (Central) */}
        <path 
          d="M40 30C40 27 42 25 45 25H55C58 25 60 27 60 30V40C60 50 65 55 65 60C65 67 60 70 55 70C52 70 51 67 50 63C49 67 48 70 45 70C40 70 35 67 35 60C35 55 40 50 40 40V30Z" 
          fill="currentColor"
        />
        
        {/* Logo highlight */}
        <path 
          d="M45 30C45 28.8954 45.8954 28 47 28H53C54.1046 28 55 28.8954 55 30V35" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>
    </div>
  );
}
