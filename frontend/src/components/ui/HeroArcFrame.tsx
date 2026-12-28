import React from 'react';

interface HeroArcFrameProps {
  src: string;
  alt: string;
  objectPosition?: string;
  className?: string;
}

export default function HeroArcFrame({
  src,
  alt,
  objectPosition = 'object-[50%_20%]',
  className = '',
}: HeroArcFrameProps) {
  return (
    <div
      className={`relative mx-auto lg:ml-auto lg:mr-0 w-64 h-64 sm:w-80 sm:h-80 lg:w-[440px] lg:h-[440px] flex items-center justify-center select-none ${className}`}
    >
      {/* Subtle ambient glow behind circular photo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full bg-emerald-400/15 blur-2xl"
      />

      {/* Concentric Dual Segmented SVG Arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 480 480"
        className="pointer-events-none absolute -inset-4 sm:-inset-5 w-[calc(100%+2rem)] sm:w-[calc(100%+2.5rem)] h-[calc(100%+2rem)] sm:h-[calc(100%+2.5rem)] overflow-visible"
      >
        {/* Outer bright white segmented arc — 48s slow clockwise spin */}
        <circle
          cx="240"
          cy="240"
          r="230"
          fill="none"
          stroke="rgba(255, 255, 255, 0.85)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="240 85 130 95 190 90"
          className="animate-arc-spin-slow origin-center"
        />

        {/* Inner mint emerald fine segmented arc — 60s slow counter-clockwise spin */}
        <circle
          cx="240"
          cy="240"
          r="217"
          fill="none"
          stroke="rgba(167, 243, 208, 0.45)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="175 110 95 120 155 110"
          className="animate-arc-spin-reverse origin-center"
        />
      </svg>

      {/* Main Circular Image Frame — Zero Text Overlay */}
      <div className="relative z-10 w-full h-full rounded-full overflow-hidden ring-2 ring-white/25 shadow-2xl shadow-emerald-950/40 bg-[#0B2D1D]">
        <img
          src={src}
          alt={alt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className={`w-full h-full object-cover ${objectPosition}`}
        />
      </div>
    </div>
  );
}
