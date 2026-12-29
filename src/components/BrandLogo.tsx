interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'navy' | 'mark-light' | 'mark-navy' | 'mark-dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Crisp vector BrandCast by PCV logo lockup referencing the uploaded brand guide PDF:
 * Forward-tilted rounded "B" logomark with triangular play cutout + "BrandCast" / "by pcv".
 */
export function BrandLogo({ variant = 'light', size = 'md', className = '' }: BrandLogoProps) {
  const isMarkOnly = variant.startsWith('mark-');

  const markFill =
    variant === 'light' || variant === 'mark-light'
      ? '#FFFFFF'
      : variant === 'dark' || variant === 'mark-dark'
      ? '#090B10'
      : '#073B78';

  const textFill =
    variant === 'light'
      ? '#FFFFFF'
      : '#090B10';

  const subFill =
    variant === 'light'
      ? '#FFFFFF'
      : '#073B78';

  const heights = {
    sm: isMarkOnly ? 'h-7' : 'h-7',
    md: isMarkOnly ? 'h-9' : 'h-8 sm:h-9',
    lg: isMarkOnly ? 'h-14' : 'h-11 sm:h-12',
  };

  if (isMarkOnly) {
    return (
      <svg
        viewBox="0 0 110 92"
        className={`${heights[size]} w-auto shrink-0 ${className}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="BrandCast by PCV mark"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M27.5 6.5C28.8 3.2 31.8 1 35.4 1H74.5C90.2 1 101 11.4 101 25.4C101 34.4 95.8 41.2 87.2 44.4C96.6 47.4 102.5 55.2 102.5 65.2C102.5 79.8 90.8 91 74.2 91H11.5C6.8 91 3.7 86.2 5.4 81.8L27.5 6.5ZM43.5 28.5C41.8 27.6 39.8 28.5 39.2 30.3L31.4 55.4C30.8 57.5 32.8 59.4 34.8 58.6L66.8 46.2C68.9 45.4 68.9 42.4 66.9 41.4L43.5 28.5Z"
          fill={markFill}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 388 94"
      className={`${heights[size]} w-auto shrink-0 ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="BrandCast by PCV"
    >
      {/* Forward-tilted rounded B-play logomark */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M27.5 7.5C28.8 4.2 31.8 2 35.4 2H74.5C90.2 2 101 12.4 101 26.4C101 35.4 95.8 42.2 87.2 45.4C96.6 48.4 102.5 56.2 102.5 66.2C102.5 80.8 90.8 92 74.2 92H11.5C6.8 92 3.7 87.2 5.4 82.8L27.5 7.5ZM43.5 29.5C41.8 28.6 39.8 29.5 39.2 31.3L31.4 56.4C30.8 58.5 32.8 60.4 34.8 59.6L66.8 47.2C68.9 46.4 68.9 43.4 66.9 42.4L43.5 29.5Z"
        fill={markFill}
      />
      {/* BrandCast wordmark */}
      <text
        x="122"
        y="62"
        fill={textFill}
        fontFamily="Manrope, system-ui, sans-serif"
        fontWeight="800"
        fontSize="53"
        letterSpacing="-0.03em"
      >
        BrandCast
      </text>
      {/* by pcv sub-mark */}
      <text
        x="379"
        y="83"
        textAnchor="end"
        fill={subFill}
        fontFamily="Manrope, system-ui, sans-serif"
        fontWeight="800"
        fontSize="19"
        letterSpacing="-0.01em"
      >
        by pcv
      </text>
    </svg>
  );
}
