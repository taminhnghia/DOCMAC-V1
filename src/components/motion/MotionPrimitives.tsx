import React, { useEffect, useRef, useState } from 'react';
import { useIsFinePointer, usePrefersReducedMotion } from '../../hooks/useMotionPreferences';

/* 1. Text Reveal Animation (IntersectionObserver + mask slide) */
interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'section' | 'article' | 'header' | 'p' | 'h2' | 'h3';
}

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  as: Tag = 'div',
}: RevealProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  const Component = Tag as React.ElementType;

  return (
    <Component
      ref={ref}
      className={className}
      style={
        reduced
          ? undefined
          : {
              opacity: visible ? 1 : 0,
              transform: visible ? 'translate3d(0, 0, 0)' : `translate3d(0, ${y}px, 0)`,
              transition: `opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
              willChange: 'transform, opacity',
            }
      }
    >
      {children}
    </Component>
  );
}

/* 2. Image Mask Reveal (clip-path curtain + inner scale settle) */
interface ImageMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageMaskReveal({
  children,
  className = '',
  delay = 0,
}: ImageMaskRevealProps) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(reduced);

  useEffect(() => {
    if (reduced) {
      setRevealed(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${className}`}
      style={
        reduced
          ? undefined
          : {
              clipPath: revealed ? 'inset(0% 0% 0% 0%)' : 'inset(10% 0% 0% 0%)',
              opacity: revealed ? 1 : 0.72,
              transition: `clip-path 1.05s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
            }
      }
    >
      <div
        className="h-full w-full"
        style={
          reduced
            ? undefined
            : {
                transform: revealed ? 'scale(1)' : 'scale(1.06)',
                transition: `transform 1.25s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
              }
        }
      >
        {children}
      </div>
    </div>
  );
}

/* 3. Subtle Scroll Parallax */
interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // subtle px offset range (e.g. 24-48)
}

export function ParallaxFrame({
  children,
  className = '',
  speed = 28,
}: ParallaxFrameProps) {
  const reduced = usePrefersReducedMotion();
  const isFine = useIsFinePointer();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !isFine) return;
    let rafId = 0;

    const update = () => {
      const el = wrapperRef.current;
      const inner = innerRef.current;
      if (el && inner) {
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
        const clamped = Math.max(-1, Math.min(1, progress));
        const offset = clamped * -speed;
        inner.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0) scale(1.05)`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced, isFine, speed]);

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      <div
        ref={innerRef}
        className="h-full w-full will-change-transform"
        style={reduced || !isFine ? undefined : { transform: 'scale(1.05)' }}
      >
        {children}
      </div>
    </div>
  );
}

/* 4. Magnetic Button */
interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  strength?: number;
  ariaLabel?: string;
  dataCursor?: string;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  strength = 0.22,
  ariaLabel,
  dataCursor,
}: MagneticButtonProps) {
  const reduced = usePrefersReducedMotion();
  const isFine = useIsFinePointer();
  const ref = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || !isFine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setPos({
      x: Math.max(-10, Math.min(10, dx * strength)),
      y: Math.max(-8, Math.min(8, dy * strength)),
    });
  };

  const handleLeave = () => setPos({ x: 0, y: 0 });

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      aria-label={ariaLabel}
      data-cursor={dataCursor}
      className={className}
      style={
        reduced || !isFine
          ? undefined
          : {
              transform: `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`,
              transition:
                pos.x === 0 && pos.y === 0
                  ? 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.25s, color 0.25s, border-color 0.25s'
                  : 'transform 0.14s ease-out, background-color 0.25s, color 0.25s, border-color 0.25s',
            }
      }
    >
      {children}
    </button>
  );
}

/* 5. Subtle 3D Tilt Frame */
interface TiltFrameProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltFrame({
  children,
  className = '',
  maxTilt = 3.2,
}: TiltFrameProps) {
  const reduced = usePrefersReducedMotion();
  const isFine = useIsFinePointer();
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !isFine || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * maxTilt * 2,
      ry: px * maxTilt * 2,
      active: true,
    });
  };

  const handleLeave = () => setTilt({ rx: 0, ry: 0, active: false });

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={
        reduced || !isFine
          ? undefined
          : {
              transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition: tilt.active
                ? 'transform 0.16s ease-out'
                : 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }
      }
    >
      {children}
    </div>
  );
}

/* 6. Scroll Progress Hairline */
export function ScrollProgressLine() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[2px] bg-transparent"
    >
      <div
        className="h-full origin-left bg-[#8F3424] transition-transform duration-75 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/* 7. Editorial Page Transition Curtain */
interface PageCurtainProps {
  phase: 'idle' | 'covering' | 'revealing';
}

export function PageCurtain({ phase }: PageCurtainProps) {
  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-[#141413]"
      style={{
        transform: phase === 'covering' ? 'translate3d(0, 0%, 0)' : 'translate3d(0, -100%, 0)',
        animation:
          phase === 'covering'
            ? 'dm-curtain-in 0.42s cubic-bezier(0.76, 0, 0.24, 1) forwards'
            : 'dm-curtain-out 0.52s cubic-bezier(0.76, 0, 0.24, 1) forwards',
      }}
    >
      <div className="flex items-center gap-3 text-[#F7F6F3]">
        <span className="inline-block h-2.5 w-2.5 bg-[#8F3424]" />
        <span className="font-sans text-sm font-semibold tracking-[0.28em]">DOCMAC</span>
      </div>
    </div>
  );
}
