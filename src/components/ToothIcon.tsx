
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
          <linearGradient id="toothGradient" x1="40" y1="25" x2="60" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#004c99" />
            <stop offset="100%" stopColor="#0072bc" />
          </linearGradient>
          <linearGradient id="orbitGradient" x1="15" y1="70" x2="85" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00b4d8" />
            <stop offset="100%" stopColor="#90e0ef" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Orbital Ring - Inspired by the logo's swoosh */}
        <path 
          d="M15 65C10 50 15 30 40 15C65 0 90 15 95 40C100 65 80 85 55 95C30 105 10 90 15 65Z" 
          stroke="url(#orbitGradient)" 
          strokeWidth="4" 
          strokeLinecap="round"
          opacity="0.8"
          filter="url(#glow)"
        />
        
        {/* The Molar Tooth Shape - Blue Gradient */}
        <path 
          d="M40 30C40 27 42 25 45 25H55C58 25 60 27 60 30V40C60 50 65 55 65 60C65 67 60 70 55 70C52 70 51 67 50 63C49 67 48 70 45 70C40 70 35 67 35 60C35 55 40 50 40 40V30Z" 
          fill="url(#toothGradient)"
        />

        {/* Detail inside the tooth - Light Blue */}
        <path 
          d="M45 35C45 33.8954 45.8954 33 47 33H53C54.1046 33 55 33.8954 55 35V38" 
          stroke="#90e0ef" 
          strokeWidth="1.5" 
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Orbiting element (small spark) */}
        <circle cx="15" cy="65" r="3" fill="#90e0ef" filter="url(#glow)" />
      </svg>
    </div>
  );
}
