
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
        {/* Orbi/Ring effect - Light Blue (Azul Claro) */}
        <circle 
          cx="50" 
          cy="50" 
          r="45" 
          stroke="#38bdf8" 
          strokeWidth="2" 
          strokeDasharray="5 5" 
          opacity="0.8"
          className="drop-shadow-[0_0_5px_rgba(56,189,248,0.5)]"
        />
        
        {/* Main Outer Arc - Strong Pink (Rosado Fuerte) */}
        <path 
          d="M10 50C10 27.9086 27.9086 10 50 10C72.0914 10 90 27.9086 90 50C90 72.0914 72.0914 90 50 90" 
          stroke="#ec4899" 
          strokeWidth="6" 
          strokeLinecap="round"
          className="drop-shadow-[0_0_12px_rgba(236,72,153,0.7)]"
        />
        
        {/* Orbital Swoosh - Light Blue (Azul Claro) */}
        <path 
          d="M15 70C25 85 50 95 85 70" 
          stroke="#38bdf8" 
          strokeWidth="8" 
          strokeLinecap="round"
          className="drop-shadow-[0_0_15px_rgba(56,189,248,0.8)]"
        />

        {/* The Molar Tooth Shape (Central) - Strong Pink */}
        <path 
          d="M40 30C40 27 42 25 45 25H55C58 25 60 27 60 30V40C60 50 65 55 65 60C65 67 60 70 55 70C52 70 51 67 50 63C49 67 48 70 45 70C40 70 35 67 35 60C35 55 40 50 40 40V30Z" 
          fill="#ec4899"
          className="drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]"
        />
        
        {/* Internal Detail - Light Blue */}
        <path 
          d="M45 35C45 33.8954 45.8954 33 47 33H53C54.1046 33 55 33.8954 55 35V38" 
          stroke="#38bdf8" 
          strokeWidth="2" 
          strokeLinecap="round"
        />

        {/* Logo highlight - White */}
        <path 
          d="M45 30C45 28.8954 45.8954 28 47 28H53C54.1046 28 55 28.8954 55 30V32" 
          stroke="white" 
          strokeWidth="1.5" 
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    </div>
  );
}
