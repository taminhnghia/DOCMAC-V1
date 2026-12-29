interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

const OFFICIAL_LOGO = '/src/assets/docmac/docmac-logo.png';

/**
 * Official DOCMAC® wordmark sourced directly from https://docmac.design/.
 * Source PNG is pure white on transparent background; invert to sumi-ink on light canvas.
 */
export function BrandMark({ variant = 'light', compact = false }: BrandMarkProps) {
  const isDark = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none">
      <img
        src={OFFICIAL_LOGO}
        alt="DOCMAC® Design"
        referrerPolicy="no-referrer"
        className={`${compact ? 'h-4' : 'h-[19px] md:h-[22px]'} w-auto object-contain ${
          isDark ? '' : 'brightness-0'
        }`}
      />
    </span>
  );
}
