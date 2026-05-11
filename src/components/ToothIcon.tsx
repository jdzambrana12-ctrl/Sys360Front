
"use client"

import React from 'react';

export function ToothIcon({ size = 24, className = "", animate = true }: { size?: number, className?: string, animate?: boolean }) {
  return (
    <div className={`${className} ${animate ? 'animate-[spin_20s_linear_infinite]' : ''}`} style={{ width: size, height: size }}>
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Deep Blue Gradient for the Molar (The Tooth) */}
          <linearGradient id="molarGradient" x1="50" y1="20" x2="50" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004e92" />
            <stop offset="100%" stopColor="#000428" />
          </linearGradient>
          
          {/* Cyan/Teal Gradient for the Orbit (The Tech Swoosh) */}
          <linearGradient id="orbitGradient" x1="0" y1="50" x2="100" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00d2ff" />
            <stop offset="100%" stopColor="#3a7bd5" />
          </linearGradient>

          <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* The Molar (Core Logo Part) */}
        <path 
          d="M30 35C30 25 40 20 50 20C60 20 70 25 70 35V45C70 55 80 60 80 70C80 82 70 88 55 88C50 88 48 82 45 78C42 82 40 88 35 88C20 88 10 82 10 70C10 60 20 55 20 45V35" 
          fill="url(#molarGradient)"
          stroke="#00d2ff"
          strokeWidth="1"
          strokeOpacity="0.2"
        />

        {/* Tech Orbit (360 Swoosh) */}
        <path 
          d="M10 50C10 70 30 90 55 90C80 90 100 70 100 45C100 20 80 5 55 5C40 5 25 15 15 30" 
          stroke="url(#orbitGradient)" 
          strokeWidth="6" 
          strokeLinecap="round"
          filter="url(#glowFilter)"
        />

        {/* Depth Line on Molar */}
        <path 
          d="M40 30C40 28 42 27 45 27H55C58 27 60 28 60 30" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round"
          opacity="0.3"
        />
        
        {/* Shine dots for technology feel */}
        <circle cx="85" cy="25" r="2" fill="#00d2ff" />
        <circle cx="20" cy="80" r="1.5" fill="#3a7bd5" />
      </svg>
    </div>
  );
}
