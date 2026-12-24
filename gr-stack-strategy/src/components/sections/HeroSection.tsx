import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { HeroScene3D } from '../three/HeroScene3D';
import { KineticText } from '../ui/KineticText';
import { Button } from '../ui/Button';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';

export function HeroSection() {
  const { theme, lang, scrollToId } = useStudio();
  const t = copy[lang].hero;

  const isDarkSurface = theme === 'olive';

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-10 pt-28 md:pb-12 md:pt-32"
      style={{ backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
    >
      {/* Real Extruded 3D GR Browser-Window Mark + GLSL Grain Shader */}
      <HeroScene3D />

      {/* Subtle Video-Reference Editorial Crosshair Lines (00:00 frame feel) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute bottom-0 left-[50%] top-0 hidden w-px lg:block"
          style={{ backgroundColor: 'var(--hairline)' }}
        />
        <div
          className="absolute left-0 right-0 top-[24%] h-px"
          style={{ backgroundColor: 'var(--hairline)' }}
        />
        <div
          className="absolute bottom-[18%] left-0 right-0 h-px"
          style={{ backgroundColor: 'var(--hairline)' }}
        />
      </div>

      {/* Main Content */}
      <div className="gr-container relative z-10 flex flex-1 flex-col justify-center py-8 md:py-12">
        <div className="max-w-[650px]">
          {/* Location eyebrow pill */}
          <div
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 text-[14px] font-medium backdrop-blur-sm"
            style={{
              borderColor: 'var(--hairline-strong)',
              backgroundColor: isDarkSurface ? 'rgba(43,48,16,0.45)' : 'rgba(255,255,255,0.28)',
              color: 'var(--ink)',
            }}
          >
            <span className="gr-dot-pulse inline-block h-2 w-2 rounded-full bg-terracotta" />
            <span>{t.eyebrow}</span>
          </div>

          {/* Display H1 (64px+ desktop, 40px+ mobile, Space Grotesk 600) */}
          <div className="space-y-1">
            <KineticText
              as="h1"
              text={t.titleLine1}
              immediate
              delay={0.35}
              className="font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.03em] sm:text-[64px] lg:text-[78px]"
            />
            <KineticText
              as="h1"
              text={t.titleLine2}
              immediate
              delay={0.5}
              className={`font-display text-[44px] font-semibold leading-[1.03] tracking-[-0.03em] sm:text-[64px] lg:text-[78px] ${
                isDarkSurface ? 'text-apricot' : theme === 'butter' ? 'text-olive' : 'text-deep-olive'
              }`}
            />
          </div>

          <p
            className="mt-6 max-w-[540px] text-[17px] leading-[1.6] md:text-[19px]"
            style={{ color: 'var(--ink-muted)' }}
          >
            {t.subtitle}
          </p>

          {/* Dual Pill CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              size="lg"
              variant={isDarkSurface ? 'primary' : 'dark'}
              cursorLabel="Let's go"
              onClick={() => scrollToId('contact')}
            >
              {t.primaryCta}
              <ArrowUpRight size={19} />
            </Button>
            <Button
              size="lg"
              variant={isDarkSurface ? 'secondary' : 'ghost-light'}
              cursorLabel="Browse"
              onClick={() => scrollToId('work')}
            >
              {t.secondaryCta}
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Metric Strip + Scroll Cue */}
      <div className="gr-container relative z-10 flex flex-col gap-6 pt-4 md:flex-row md:items-end md:justify-between">
        <div className="grid grid-cols-3 gap-4 sm:gap-8">
          {[
            { val: t.stat1Val, lbl: t.stat1Label },
            { val: t.stat2Val, lbl: t.stat2Label },
            { val: t.stat3Val, lbl: t.stat3Label },
          ].map((s) => (
            <div key={s.lbl} className="border-l-2 pl-3" style={{ borderColor: 'var(--hairline-strong)' }}>
              <p className="font-display text-[22px] font-semibold leading-none sm:text-[28px]">{s.val}</p>
              <p className="mt-1 text-[13px] leading-snug sm:text-[14px]" style={{ color: 'var(--ink-muted)' }}>
                {s.lbl}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => scrollToId('chapters')}
          data-cursor="Scroll"
          className="gr-focus inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-[14px] font-medium transition hover:translate-y-0.5"
          style={{ borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
        >
          <span>{t.scrollCue}</span>
          <ArrowDown size={15} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}
