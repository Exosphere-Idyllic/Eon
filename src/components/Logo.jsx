import React from 'react';

export default function Logo({ size = 48, className = '' }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ display: 'inline-block', verticalAlign: 'middle' }}
    >
      {/* BACKGROUND PILLARS / BOOKS (Grey, slightly dark) */}
      {/* Pillar 1 (Leftmost, short-medium) */}
      <path 
        d="M20 30 C20 27, 26 27, 26 30 L26 80 C26 83, 20 83, 20 80 Z" 
        fill="#475569" 
        opacity="0.85"
      />
      <polygon points="23,34 25,37 23,40 21,37" fill="#1e293b" />
      <path d="M20 78 C20 80, 26 80, 26 78" stroke="#1e293b" strokeWidth="1" fill="none" />

      {/* Pillar 2 (Inner Left, tall) */}
      <path 
        d="M29 20 C29 17, 35 17, 35 20 L35 74 C35 77, 29 77, 29 74 Z" 
        fill="#64748b" 
        opacity="0.85"
      />
      <polygon points="32,24 34,27 32,30 30,27" fill="#1e293b" />
      <path d="M29 72 C29 74, 35 74, 35 72" stroke="#1e293b" strokeWidth="1" fill="none" />

      {/* Pillar 3 (Inner Right, tall) */}
      <path 
        d="M65 30 C65 27, 71 27, 71 30 L71 80 C71 83, 65 83, 65 80 Z" 
        fill="#64748b" 
        opacity="0.85"
      />
      <polygon points="68,72 70,75 68,78 66,75" fill="#1e293b" />
      <path d="M65 33 C65 31, 71 31, 71 33" stroke="#1e293b" strokeWidth="1" fill="none" />

      {/* Pillar 4 (Rightmost, short-medium) */}
      <path 
        d="M74 22 C74 19, 80 19, 80 22 L80 76 C80 79, 74 79, 74 76 Z" 
        fill="#475569" 
        opacity="0.85"
      />
      <polygon points="77,66 79,69 77,72 75,69" fill="#1e293b" />
      <path d="M74 25 C74 23, 80 23, 80 25" stroke="#1e293b" strokeWidth="1" fill="none" />


      {/* FRONT EYE STAR COMPASS EMBLEM (White, glows) */}
      {/* Left/Right Horizontal Spikes */}
      <path 
        d="M10 50 L45 47 L48 50 L45 53 Z" 
        fill="#ffffff" 
      />
      <path 
        d="M90 50 L55 47 L52 50 L55 53 Z" 
        fill="#ffffff" 
      />

      {/* Top/Bottom Spikes */}
      <path 
        d="M50 10 L47 45 L50 48 L53 45 Z" 
        fill="#ffffff" 
      />
      <path 
        d="M50 90 L47 55 L50 52 L53 55 Z" 
        fill="#ffffff" 
      />

      {/* Central Eye Lens (Vertical shape) */}
      <path 
        d="M50 35 C42 43, 42 57, 50 65 C58 57, 58 43, 50 35 Z" 
        fill="#ffffff" 
      />
      {/* Inner Lens Cutout */}
      <path 
        d="M50 39 C46 45, 46 55, 50 61 C54 55, 54 45, 50 39 Z" 
        fill="#0a0c16" 
      />
      {/* Diamond in the center of the eye */}
      <polygon points="50,47 52,50 50,53 48,50" fill="#ffffff" />

      {/* Hatch Marks - Left Side of central lens */}
      <line x1="39" y1="44" x2="43" y2="46" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="38" y1="48" x2="42" y2="50" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="39" y1="52" x2="43" y2="53" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="41" y1="56" x2="45" y2="57" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

      {/* Hatch Marks - Right Side of central lens */}
      <line x1="61" y1="44" x2="57" y2="46" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="62" y1="48" x2="58" y2="50" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="61" y1="52" x2="57" y2="53" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="59" y1="56" x2="55" y2="57" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />

      {/* Crescent/Arches on Top & Bottom */}
      <path 
        d="M38 34 C44 26, 56 26, 62 34 C56 30, 44 30, 38 34 Z" 
        fill="#ffffff" 
      />
      <path 
        d="M38 66 C44 74, 56 74, 62 66 C56 70, 44 70, 38 66 Z" 
        fill="#ffffff" 
      />
    </svg>
  );
}
