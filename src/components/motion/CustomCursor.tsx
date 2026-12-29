import { useEffect, useRef, useState } from 'react';
import { useIsFinePointer, usePrefersReducedMotion } from '../../hooks/useMotionPreferences';

export function CustomCursor() {
  const isFine = useIsFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = isFine && !reduced;

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [isPointer, setIsPointer] = useState<boolean>(false);
  const [visible, setVisible] = useState<boolean>(false);
  const [pressed, setPressed] = useState<boolean>(false);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const cursorEl = target.closest<HTMLElement>('[data-cursor]');
        const interactiveEl = target.closest<HTMLElement>('a, button, input, textarea, select, [role="button"]');
        if (cursorEl?.dataset.cursor) {
          setLabel(cursorEl.dataset.cursor);
          setIsPointer(true);
        } else {
          setLabel('');
          setIsPointer(Boolean(interactiveEl));
        }
      }
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {/* Outer ring / contextual label badge */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          hasLabel
            ? 'h-20 w-20 bg-[#141413] text-[#F7F6F3] border border-[#141413] shadow-lg'
            : isPointer
              ? 'h-12 w-12 border border-[#141413]/55 bg-[#141413]/5'
              : 'h-8 w-8 border border-[#141413]/30 bg-transparent'
        } ${pressed ? 'scale-90' : 'scale-100'}`}
      >
        {hasLabel && (
          <span className="text-[11px] font-medium tracking-[0.06em] whitespace-nowrap select-none">
            {label}
          </span>
        )}
      </div>

      {/* Crisp inner dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#141413] transition-opacity duration-200 ${
          visible && !hasLabel ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
