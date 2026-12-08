import React from 'react';

export function NorthstarCrest({ className = 'w-9 h-9', light = false }: { className?: string; light?: boolean }) {
  const primary = light ? '#FAF7F1' : '#542438';
  const accent = '#C5A46D';
  const inner = light ? '#542438' : '#FAF7F1';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Shield Outline */}
      <path
        d="M24 4L40 10.5V23.5C40 33.4 33.1 41.4 24 44C14.9 41.4 8 33.4 8 23.5V10.5L24 4Z"
        fill={primary}
        stroke={accent}
        strokeWidth="1.75"
      />
      {/* Inner Hairline Shield */}
      <path
        d="M24 8.2L36.2 13.1V23.2C36.2 31 30.8 37.3 24 39.6C17.2 37.3 11.8 31 11.8 23.2V13.1L24 8.2Z"
        stroke={accent}
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Four-Point Northstar */}
      <path
        d="M24 13.5L26.35 20.65L33.5 23L26.35 25.35L24 32.5L21.65 25.35L14.5 23L21.65 20.65L24 13.5Z"
        fill={accent}
      />
      {/* Center Jewel */}
      <circle cx="24" cy="23" r="1.75" fill={inner} />
    </svg>
  );
}

export function QuollLogoPlaceholder({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="28" height="28" rx="6" stroke="#C5A46D" strokeWidth="1.5" />
      <circle cx="15" cy="15" r="6.5" stroke="#FAF7F1" strokeWidth="1.75" />
      <path d="M18.5 18.5L24 24" stroke="#C5A46D" strokeWidth="2" strokeLinecap="round" />
      <circle cx="22.5" cy="9.5" r="1.5" fill="#C5A46D" />
    </svg>
  );
}
