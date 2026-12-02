import React from 'react';

interface BrandMarkProps {
  variant?: 'dark' | 'light' | 'monochrome';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Custom geometric M·E architectural engineering monogram.
 * Built with clean rectilinear busbar geometry and negative space:
 * no lightning bolts, plugs, bulbs, shields, or circular badges.
 */
export const MonogramSvg: React.FC<{
  variant?: 'dark' | 'light' | 'monochrome';
  className?: string;
}> = ({ variant = 'dark', className = 'w-9 h-9' }) => {
  const bgFill =
    variant === 'light' ? '#FFFFFF' : variant === 'monochrome' ? '#101827' : '#0B1626';
  const primaryStroke = variant === 'light' ? '#0B1626' : '#FFFFFF';
  const accentFill = variant === 'monochrome' ? '#FFFFFF' : '#F5C542';

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="8" fill={bgFill} />
      {/* Geometric M */}
      <path
        d="M8.5 29V11H12.2L17.5 19.6L22.8 11H26.5V29H23V16.8L18.4 24.2H16.6L12 16.8V29H8.5Z"
        fill={primaryStroke}
      />
      {/* Architectural E negative-space terminal bars on right */}
      <rect x="28.5" y="11" width="4" height="3" fill={accentFill} />
      <rect x="28.5" y="18.5" width="4" height="3" fill={primaryStroke} />
      <rect x="28.5" y="26" width="4" height="3" fill={accentFill} />
    </svg>
  );
};

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'dark',
  showWordmark = true,
  size = 'md',
}) => {
  const iconSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-11 h-11' : 'w-9 h-9';
  const textColor = variant === 'light' ? 'text-white' : 'text-[#0B1626]';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <MonogramSvg
        variant={variant === 'light' ? 'dark' : variant}
        className={`${iconSize} shrink-0 border border-white/10 rounded-lg`}
      />
      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight text-[17px] leading-none whitespace-nowrap ${textColor}`}
        >
          Manchester Electrical
        </span>
      )}
    </span>
  );
};
