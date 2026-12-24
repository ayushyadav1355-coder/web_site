import { useEffect, useRef, useState } from 'react';
import { useStudio } from '../../context/StudioContext';

export function CustomCursor() {
  const { enableCursor } = useStudio();
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [isFine, setIsFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setIsFine(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsFine(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!enableCursor || !isFine) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;
    let rafId = 0;

    const tick = () => {
      curX += (mouseX - curX) * 0.24;
      curY += (mouseY - curY) * 0.24;
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(target?.dataset.cursor || '');
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [enableCursor, isFine]);

  if (!enableCursor || !isFine || !visible) return null;

  const isPill = Boolean(label);

  return (
    <div
      ref={pointerRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[150] will-change-transform"
    >
      {isPill ? (
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-deep-olive bg-apricot px-3.5 py-1 text-[12px] font-semibold tracking-wide text-deep-olive shadow-lg transition-transform duration-150 ${
            pressed ? 'scale-90' : 'scale-100'
          }`}
        >
          {label}
        </div>
      ) : (
        /* Signature crisp arrow echoing the negative-space R cursor */
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className={`-translate-x-[3px] -translate-y-[3px] drop-shadow-[0_2px_6px_rgba(20,24,6,0.45)] transition-transform duration-150 ${
            pressed ? 'scale-85' : 'scale-100'
          }`}
        >
          <path
            d="M4 3.5L19.5 11.2L12.6 13.4L10.3 20.2L4 3.5Z"
            fill="#F8E9A6"
            stroke="#2B3010"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}
