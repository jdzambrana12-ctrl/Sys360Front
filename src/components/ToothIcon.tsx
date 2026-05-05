
import React from 'react';

export function ToothIcon({ size = 24, className = "" }: { size?: number, className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer Orbit/Swoosh */}
      <path 
        d="M20 50C20 33.4315 33.4315 20 50 20C66.5685 20 80 33.4315 80 50" 
        stroke="currentColor" 
        strokeWidth="4" 
        strokeLinecap="round" 
        opacity="0.8"
      />
      <path 
        d="M85 45C88 65 75 85 50 85C25 85 12 65 15 45" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round"
      />
      
      {/* The Molar Tooth Shape */}
      <path 
        d="M40 35C40 32 42 30 45 30H55C58 30 60 32 60 35V45C60 55 65 60 65 65C65 72 60 75 55 75C52 75 51 72 50 68C49 72 48 75 45 75C40 75 35 72 35 65C35 60 40 55 40 45V35Z" 
        fill="currentColor"
      />
      <path 
        d="M45 35C45 33.8954 45.8954 33 47 33H53C54.1046 33 55 33.8954 55 35V40" 
        stroke="white" 
        strokeWidth="1.5" 
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}
