interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Official DOCMAC Design mark — minimal square artisan seal (độc mác chop)
 * paired with architectural geometric wordmark. Single-line lockup per Top Bar Contract.
 */
export function BrandMark({ variant = 'light', compact = false }: BrandMarkProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Artisan Lacquer Chop Seal SVG (Độc Mác mark) */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="22"
          height="22"
          fill="#8F3424"
        />
        <path
          d="M7 6.5H11.8C14.8 6.5 17 8.8 17 12C17 15.2 14.8 17.5 11.8 17.5H7V6.5Z"
          stroke="#F7F6F3"
          strokeWidth="1.5"
        />
        <line
          x1="9.75"
          y1="6.5"
          x2="9.75"
          y2="17.5"
          stroke="#F7F6F3"
          strokeWidth="1.2"
        />
        <circle cx="13.2" cy="12" r="1.15" fill="#F7F6F3" />
      </svg>

      {!compact && (
        <span
          className={`font-sans text-[15px] font-bold tracking-[0.22em] leading-none ${
            isDark ? 'text-[#F7F6F3]' : 'text-[#141413]'
          }`}
        >
          DOCMAC
        </span>
      )}
    </span>
  );
}
