import React from 'react';

interface StarRingsProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const StarRings: React.FC<StarRingsProps> = ({ size = 'md', className = '' }) => {
  const dimension =
    size === 'sm'
      ? 'w-20 h-20'
      : size === 'lg'
        ? 'w-44 h-44 sm:w-52 sm:h-52'
        : 'w-24 h-24 sm:w-28 sm:h-28';

  return (
    <div className={`relative shrink-0 select-none ${dimension} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <circle
          cx="66"
          cy="66"
          r="46"
          stroke="rgba(255, 255, 255, 0.34)"
          strokeWidth="1.1"
        />
        <circle
          cx="76"
          cy="76"
          r="46"
          stroke="rgba(255, 255, 255, 0.24)"
          strokeWidth="1.1"
        />
        {/* 4-point golden star at upper-left */}
        <path
          d="M36 22L39.6 32.4L50 36L39.6 39.6L36 50L32.4 39.6L22 36L32.4 32.4L36 22Z"
          fill="#E4AA20"
        />
      </svg>
    </div>
  );
};
