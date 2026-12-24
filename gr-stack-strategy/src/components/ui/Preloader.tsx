import { useEffect, useState } from 'react';
import { GRMark } from '../brand/GRMark';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';

export function Preloader() {
  const { motion, lang } = useStudio();
  const [phase, setPhase] = useState<'in' | 'exit' | 'done'>(motion === 'reduced' ? 'done' : 'in');

  useEffect(() => {
    if (motion === 'reduced') {
      setPhase('done');
      return;
    }
    const t1 = window.setTimeout(() => setPhase('exit'), 640);
    const t2 = window.setTimeout(() => setPhase('done'), 1180);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [motion]);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[160] flex flex-col items-center justify-center bg-deep-olive text-butter transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'exit' ? 'pointer-events-none -translate-y-full opacity-95' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="rounded-[24px] border border-butter/25 bg-olive px-8 py-6 shadow-2xl">
          <div className="mb-4 flex items-center gap-2">
            <span className="gr-dot-pulse h-3 w-3 rounded-full bg-terracotta" style={{ animationDelay: '0ms' }} />
            <span className="gr-dot-pulse h-3 w-3 rounded-full bg-apricot" style={{ animationDelay: '140ms' }} />
            <span className="gr-dot-pulse h-3 w-3 rounded-full bg-sage" style={{ animationDelay: '280ms' }} />
          </div>
          <GRMark width={120} color="#F8E9A6" />
        </div>
        <p className="text-[15px] font-medium tracking-wide text-butter/80">{copy[lang].preloader}</p>
      </div>
    </div>
  );
}
