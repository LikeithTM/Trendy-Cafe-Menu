import React from 'react';

interface AryasLogoProps {
  variant?: 'compact' | 'full';
  className?: string;
}

export const AryasLogo: React.FC<AryasLogoProps> = ({ variant = 'compact', className = '' }) => {
  const sizeClass =
    variant === 'full' ? 'w-[220px] sm:w-[250px] h-auto' : 'w-[104px] sm:w-[116px] h-auto';

  return (
    <svg
      viewBox="0 0 280 184"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${sizeClass} select-none ${className}`}
      role="img"
      aria-label="Arya's Cafe and Kitchen emblem"
    >
      {/* Subtle drop shadow oval */}
      <ellipse cx="140" cy="95" rx="133" ry="84" fill="#1C1412" fillOpacity="0.18" />

      {/* Outer burgundy rim */}
      <ellipse cx="140" cy="91" rx="132" ry="83" fill="#FAF4EC" stroke="#5B2328" strokeWidth="7" />

      {/* Inner gold hairline border */}
      <ellipse
        cx="140"
        cy="91"
        rx="121"
        ry="72"
        fill="none"
        stroke="#E5A93B"
        strokeWidth="1.8"
        strokeDasharray="1 0"
      />

      {/* Rising Sun Motif at top */}
      <g transform="translate(140, 42)">
        <path d="M-16 0 A16 16 0 0 1 16 0 Z" fill="#E5A93B" />
        <line x1="-25" y1="0" x2="25" y2="0" stroke="#5B2328" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="0" y1="-21" x2="0" y2="-27" stroke="#E5A93B" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="-13" y1="-16" x2="-17" y2="-21" stroke="#E5A93B" strokeWidth="2" strokeLinecap="round" />
        <line x1="13" y1="-16" x2="17" y2="-21" stroke="#E5A93B" strokeWidth="2" strokeLinecap="round" />
        <line x1="-21" y1="-7" x2="-26" y2="-9" stroke="#E5A93B" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="21" y1="-7" x2="26" y2="-9" stroke="#E5A93B" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Left Illustration: Steaming Chai/Coffee Cup with Green Leaves */}
      <g transform="translate(48, 92)">
        {/* Steam wisps */}
        <path
          d="M-6 -14 C-9 -20, -3 -24, -6 -30"
          stroke="#B84A39"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M1 -15 C4 -21, -2 -25, 1 -32"
          stroke="#B84A39"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M8 -14 C5 -19, 10 -23, 8 -28"
          stroke="#B84A39"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        {/* Cup body */}
        <path
          d="M-12 -10 H12 L10 7 C9.6 10.5 6.8 13 3.2 13 H-3.2 C-6.8 13 -9.6 10.5 -10 7 Z"
          fill="#FAF4EC"
          stroke="#5B2328"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Coffee/Chai surface */}
        <line x1="-10" y1="-6" x2="10" y2="-6" stroke="#B84A39" strokeWidth="2.5" strokeLinecap="round" />
        {/* Cup handle */}
        <path
          d="M11.5 -6 C18 -6 18 5 10.5 5"
          stroke="#5B2328"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Saucer */}
        <path d="M-16 14 H16" stroke="#5B2328" strokeWidth="2.4" strokeLinecap="round" />
        {/* Green mint leaves */}
        <path
          d="M-13 13 C-24 10 -26 0 -19 -3 C-14 -1 -12 7 -13 13 Z"
          fill="#2E7D4F"
        />
        <path
          d="M-14 12 C-20 4 -18 -5 -12 -6 C-8 -2 -10 7 -14 12 Z"
          fill="#3E9B64"
          fillOpacity="0.85"
        />
      </g>

      {/* Right Illustration: Tomato with Fork & Spoon */}
      <g transform="translate(230, 92)">
        {/* Fork */}
        <g transform="translate(-8, -2) rotate(-14)">
          <line x1="0" y1="-16" x2="0" y2="16" stroke="#5B2328" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M-3.5 -22 V-14 C-3.5 -11.5 3.5 -11.5 3.5 -14 V-22" stroke="#5B2328" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <line x1="0" y1="-22" x2="0" y2="-13" stroke="#5B2328" strokeWidth="1.5" strokeLinecap="round" />
        </g>
        {/* Spoon */}
        <g transform="translate(10, -2) rotate(14)">
          <line x1="0" y1="-12" x2="0" y2="16" stroke="#5B2328" strokeWidth="2.1" strokeLinecap="round" />
          <ellipse cx="0" cy="-16" rx="4.2" ry="6.2" fill="#E5A93B" stroke="#5B2328" strokeWidth="1.8" />
        </g>
        {/* Tomato foreground */}
        <g transform="translate(1, 7)">
          <ellipse cx="0" cy="0" rx="10.5" ry="9" fill="#B84A39" stroke="#5B2328" strokeWidth="1.5" />
          {/* Highlight */}
          <path d="M-5 -3 C-4 -5 -1.5 -5.5 0 -5" stroke="#FAF4EC" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.7" />
          {/* Green stem star */}
          <path d="M0 -8 L-3 -12 M0 -8 L3 -12 M0 -8 L0 -13" stroke="#2E7D4F" strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>

      {/* Main Script Wordmark: Arya's */}
      <text
        x="140"
        y="99"
        textAnchor="middle"
        fill="#5B2328"
        style={{
          fontFamily: "'Fraunces', Georgia, serif",
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: '49px',
          letterSpacing: '-1.5px',
        }}
      >
        Arya&apos;s
      </text>

      {/* Tiny red heart accent above the 's' */}
      <path
        d="M196 63 C196 60.2 199.5 59.5 201 62 C202.5 59.5 206 60.2 206 63 C206 66.2 201 69.5 201 69.5 C201 69.5 196 66.2 196 63 Z"
        fill="#C93B2B"
      />

      {/* Decorative rule */}
      <line x1="88" y1="108" x2="192" y2="108" stroke="#E5A93B" strokeWidth="1.5" strokeLinecap="round" />

      {/* Subtitle: CAFE & KITCHEN */}
      <text
        x="140"
        y="124"
        textAnchor="middle"
        fill="#B84A39"
        style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 800,
          fontSize: '12.5px',
          letterSpacing: '2.8px',
        }}
      >
        CAFE &amp; KITCHEN
      </text>

      {/* Golden Wheat Stalks curving along the bottom */}
      <g stroke="#C98E23" strokeWidth="1.6" strokeLinecap="round" fill="none">
        {/* Left wheat stalk */}
        <path d="M135 148 Q106 149 82 135" />
        <ellipse cx="122" cy="145" rx="4.2" ry="1.9" transform="rotate(-12 122 145)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="111" cy="143" rx="4.2" ry="1.9" transform="rotate(-18 111 143)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="100" cy="140" rx="4" ry="1.8" transform="rotate(-24 100 140)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="90" cy="136" rx="3.7" ry="1.7" transform="rotate(-30 90 136)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="124" cy="151" rx="4" ry="1.8" transform="rotate(8 124 151)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="112" cy="150" rx="3.9" ry="1.7" transform="rotate(4 112 150)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />

        {/* Right wheat stalk */}
        <path d="M145 148 Q174 149 198 135" />
        <ellipse cx="158" cy="145" rx="4.2" ry="1.9" transform="rotate(12 158 145)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="169" cy="143" rx="4.2" ry="1.9" transform="rotate(18 169 143)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="180" cy="140" rx="4" ry="1.8" transform="rotate(24 180 140)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="190" cy="136" rx="3.7" ry="1.7" transform="rotate(30 190 136)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="156" cy="151" rx="4" ry="1.8" transform="rotate(-8 156 151)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />
        <ellipse cx="168" cy="150" rx="3.9" ry="1.7" transform="rotate(-4 168 150)" fill="#E5A93B" stroke="#8E6015" strokeWidth="0.9" />

        {/* Center binding dot */}
        <circle cx="140" cy="148" r="2.6" fill="#2E7D4F" stroke="#5B2328" strokeWidth="0.9" />
      </g>
    </svg>
  );
};
