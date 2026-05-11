
import React from 'react';

export function ToothIcon({ size = 24, className = "", animate = true }: { size?: number, className?: string, animate?: boolean }) {
  return (
    <div className={`${className} ${animate ? 'animate-[spin_15s_linear_infinite]' : ''}`} style={{ width: size, height: size }}>
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="logoToothGradient" x1="50" y1="20" x2="50" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0077b6" />
            <stop offset="100%" stopColor="#023e8a" />
          </linearGradient>
          <linearGradient id="logoSwooshGradient" x1="20" y1="50" x2="80" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#90e0ef" />
            <stop offset="50%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#0077b6" />
          </linearGradient>
          <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Back part of the swoosh (behind the tooth) */}
        <path 
          d="M85 45C85 30 65 15 45 15C30 15 15 25 15 40" 
          stroke="url(#logoSwooshGradient)" 
          strokeWidth="6" 
          strokeLinecap="round"
          opacity="0.6"
        />
        
        {/* The Diente / Tooth (Molar) */}
        <path 
          d="M35 35C35 30 40 25 50 25C60 25 65 30 65 35V45C65 55 75 60 75 70C75 80 65 85 55 85C50 85 48 80 45 75C42 80 40 85 35 85C25 85 15 80 15 70C15 60 25 55 25 45V35" 
          fill="url(#logoToothGradient)"
          filter="url(#logoShadow)"
        />

        {/* Front part of the swoosh (in front of the tooth) */}
        <path 
          d="M15 55C15 70 35 85 55 85C75 85 95 70 95 50C95 30 75 15 55 15" 
          stroke="url(#logoSwooshGradient)" 
          strokeWidth="6" 
          strokeLinecap="round"
        />

        {/* Detail to give depth to the molar */}
        <path 
          d="M40 35C40 33 42 32 45 32H55C58 32 60 33 60 35" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round"
          opacity="0.2"
        />
      </svg>
    </div>
  );
}
