import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';

export function VelocityMarquee() {
  const { lang } = useStudio();
  const items = siteConfig.marqueeItems[lang];
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <section
      aria-label="Services ticker"
      className="relative z-20 overflow-hidden border-y-2 border-deep-olive/20 py-4 md:py-5"
      style={{ backgroundColor: 'var(--marquee-bg)', color: 'var(--marquee-ink)' }}
    >
      <div className="gr-marquee-viewport">
        <div className="gr-marquee-track items-center gap-8 pr-8">
          {repeated.map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-flex shrink-0 items-center gap-8">
              <span className="font-display text-[22px] font-semibold tracking-[-0.02em] sm:text-[28px]">
                {word}
              </span>
              {/* Three mini GR dots separator */}
              <span className="inline-flex items-center gap-1.5 opacity-65" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-terracotta" />
                <span className="h-2 w-2 rounded-full bg-current" />
                <span className="h-2 w-2 rounded-full bg-olive" />
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
