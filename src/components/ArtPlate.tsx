import { useState } from 'react';
import { ArtPlateVariant } from '../types';

interface ArtPlateProps {
  imageUrl?: string;
  alt: string;
  title: string;
  subtitle?: string;
  year?: string;
  variant?: ArtPlateVariant;
  palette?: {
    bg: string;
    fg: string;
    accent: string;
  };
  className?: string;
  priority?: boolean;
  zoomOnHover?: boolean;
}

/**
 * Resilient editorial artwork frame:
 * Renders high-resolution photography with zero-broken-image fallback,
 * OR bespoke gallery-grade monochrome SVG plates for curated monograph slots.
 */
export function ArtPlate({
  imageUrl,
  alt,
  title,
  subtitle,
  year,
  variant = 'wine-moon',
  palette = { bg: '#181817', fg: '#EAE6DD', accent: '#8F3424' },
  className = '',
  priority = false,
  zoomOnHover = true,
}: ArtPlateProps) {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-[#E9E6DF] ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setImgError(true)}
          className={`h-full w-full object-cover object-center ${
            zoomOnHover
              ? 'transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]'
              : ''
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-7 sm:p-10 select-none ${className}`}
      style={{ backgroundColor: palette.bg, color: palette.fg }}
    >
      {/* Bespoke inline fine-art monograph SVG artwork */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
          zoomOnHover
            ? 'transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]'
            : ''
        }`}
      >
        <MonographSvg variant={variant} fg={palette.fg} accent={palette.accent} />
      </div>

      {/* Subtle corner metadata */}
      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.14em] opacity-70">
        <span>{subtitle || 'DOCMAC ARCHIVE'}</span>
        <span className="font-mono tabular-nums">{year || '2025'}</span>
      </div>

      {/* Centered-bottom refined serif monograph title */}
      <div className="relative z-10 max-w-sm">
        <p className="font-display text-3xl sm:text-4xl font-medium leading-[1.05] tracking-tight text-balance">
          {title}
        </p>
      </div>
    </div>
  );
}

function MonographSvg({
  variant,
  fg,
  accent,
}: {
  variant: ArtPlateVariant;
  fg: string;
  accent: string;
}) {
  switch (variant) {
    case 'wine-moon':
      return (
        <svg viewBox="0 0 600 450" className="h-full w-full" fill="none" aria-hidden="true">
          <circle cx="300" cy="185" r="88" stroke={fg} strokeWidth="0.9" strokeOpacity="0.4" />
          <circle cx="300" cy="185" r="62" fill={accent} fillOpacity="0.88" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path
              key={i}
              d={`M -40 ${275 + i * 24} Q 150 ${252 + i * 20} 300 ${275 + i * 24} T 640 ${275 + i * 24}`}
              stroke={fg}
              strokeOpacity={0.28 - i * 0.028}
              strokeWidth="1"
            />
          ))}
          <line x1="300" y1="60" x2="300" y2="120" stroke={fg} strokeOpacity="0.2" strokeWidth="0.8" />
          <rect x="38" y="34" width="524" height="382" stroke={fg} strokeOpacity="0.12" strokeWidth="0.8" />
        </svg>
      );
    case 'fashion-loom':
      return (
        <svg viewBox="0 0 600 450" className="h-full w-full" fill="none" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={`v-${i}`}
              x1={80 + i * 34}
              y1="40"
              x2={80 + i * 34}
              y2="410"
              stroke={fg}
              strokeOpacity={i % 3 === 0 ? 0.24 : 0.08}
              strokeWidth="1"
            />
          ))}
          <path d="M120 340 Q300 90 480 340" stroke={fg} strokeOpacity="0.38" strokeWidth="1.2" />
          <rect x="278" y="138" width="44" height="44" fill={accent} fillOpacity="0.9" />
        </svg>
      );
    case 'farm-grain':
      return (
        <svg viewBox="0 0 600 450" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M300 390 C300 260, 290 160, 300 80" stroke={fg} strokeOpacity="0.36" strokeWidth="1.4" />
          {[-1, 1].map((side) =>
            [0, 1, 2, 3, 4].map((j) => (
              <ellipse
                key={`${side}-${j}`}
                cx={300 + side * (26 + j * 4)}
                cy={130 + j * 42}
                rx="22"
                ry="8"
                transform={`rotate(${side * -34} ${300 + side * (26 + j * 4)} ${130 + j * 42})`}
                stroke={fg}
                strokeOpacity="0.3"
                strokeWidth="1"
              />
            ))
          )}
          <circle cx="300" cy="72" r="10" fill={accent} fillOpacity="0.85" />
        </svg>
      );
    case 'maison-arch':
      return (
        <svg viewBox="0 0 600 450" className="h-full w-full" fill="none" aria-hidden="true">
          <path d="M180 410 V215 A120 120 0 0 1 420 215 V410" stroke={fg} strokeOpacity="0.32" strokeWidth="1.2" />
          <path d="M220 410 V215 A80 80 0 0 1 380 215 V410" stroke={fg} strokeOpacity="0.2" strokeWidth="1" />
          <circle cx="300" cy="215" r="28" stroke={accent} strokeOpacity="0.85" strokeWidth="1.4" />
          <line x1="120" y1="215" x2="480" y2="215" stroke={fg} strokeOpacity="0.14" strokeWidth="0.8" />
        </svg>
      );
    case 'industrial-grid':
      return (
        <svg viewBox="0 0 600 450" className="h-full w-full" fill="none" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((r) => (
            <line key={`h-${r}`} x1="60" y1={90 + r * 68} x2="540" y2={90 + r * 68} stroke={fg} strokeOpacity="0.14" strokeWidth="1" />
          ))}
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <line key={`c-${c}`} x1={90 + c * 84} y1="60" x2={90 + c * 84} y2="390" stroke={fg} strokeOpacity="0.14" strokeWidth="1" />
          ))}
          <rect x="258" y="158" width="168" height="136" stroke={fg} strokeOpacity="0.45" strokeWidth="1.2" />
          <rect x="174" y="158" width="84" height="68" fill={accent} fillOpacity="0.88" />
        </svg>
      );
    case 'minimal-horizon':
      return (
        <svg viewBox="0 0 600 450" className="h-full w-full" fill="none" aria-hidden="true">
          <line x1="48" y1="240" x2="552" y2="240" stroke={fg} strokeOpacity="0.34" strokeWidth="1.2" />
          <line x1="160" y1="90" x2="160" y2="360" stroke={fg} strokeOpacity="0.15" strokeWidth="0.9" />
          <circle cx="385" cy="182" r="54" stroke={fg} strokeOpacity="0.28" strokeWidth="1" />
          <circle cx="385" cy="240" r="6" fill={accent} />
        </svg>
      );
    case 'autumn-lantern':
    default:
      return (
        <svg viewBox="0 0 600 450" className="h-full w-full" fill="none" aria-hidden="true">
          <line x1="300" y1="0" x2="300" y2="112" stroke={fg} strokeOpacity="0.3" strokeWidth="1" />
          <ellipse cx="300" cy="200" rx="74" ry="88" stroke={fg} strokeOpacity="0.38" strokeWidth="1.1" />
          <ellipse cx="300" cy="200" rx="44" ry="88" stroke={fg} strokeOpacity="0.2" strokeWidth="0.9" />
          <circle cx="300" cy="200" r="28" fill={accent} fillOpacity="0.88" />
          <line x1="300" y1="288" x2="300" y2="352" stroke={fg} strokeOpacity="0.3" strokeWidth="1" />
        </svg>
      );
  }
}
