import React from 'react';

interface OrnamentLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const OrnamentLogo: React.FC<OrnamentLogoProps> = ({ size = 'sm', className = '' }) => {
  const sizes = {
    sm: {
      icon: 'w-[18px] h-[20px]',
      text: 'text-[15px] tracking-[0.02em]',
      gap: 'gap-[1px]',
    },
    md: {
      icon: 'w-[28px] h-[30px]',
      text: 'text-[26px] tracking-[0.02em]',
      gap: 'gap-[1px]',
    },
    lg: {
      icon: 'w-[44px] h-[48px] sm:w-[54px] sm:h-[58px]',
      text: 'text-[38px] sm:text-[50px] tracking-[0.02em]',
      gap: 'gap-[2px]',
    },
  };

  const current = sizes[size];

  return (
    <span className={`inline-flex items-baseline select-none leading-none text-white ${current.gap} ${className}`}>
      <svg
        viewBox="0 0 40 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${current.icon} shrink-0 self-end mb-[0.03em]`}
        aria-hidden="true"
      >
        {/* Minimalist house roof gable above the O */}
        <path
          d="M5 14.5L20 4.5L27 9.2V6.5H30.5V11.5L35 14.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Serif-style O ring */}
        <ellipse
          cx="20"
          cy="26"
          rx="12.5"
          ry="12"
          stroke="currentColor"
          strokeWidth="3.6"
        />
        {/* Delicate heart outline inside the O */}
        <path
          d="M20 31.3C20 31.3 14.3 27.6 14.3 23.8C14.3 22 15.7 20.7 17.3 20.7C18.5 20.7 19.5 21.4 20 22.3C20.5 21.4 21.5 20.7 22.7 20.7C24.3 20.7 25.7 22 25.7 23.8C25.7 27.6 20 31.3 20 31.3Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={`font-ornament-serif font-bold uppercase ${current.text}`}>
        РНАМЕНТ
      </span>
    </span>
  );
};
