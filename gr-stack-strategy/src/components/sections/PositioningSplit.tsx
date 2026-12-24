import { Check, Minus } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { KineticText } from '../ui/KineticText';

export function PositioningSplit() {
  const { lang, theme } = useStudio();
  const t = copy[lang].positioning;
  const comm = siteConfig.positioning.commoditized[lang];
  const notComm = siteConfig.positioning.notCommoditized[lang];

  return (
    <section
      className="border-y py-20 md:py-28"
      style={{
        backgroundColor: 'var(--surface)',
        color: 'var(--ink)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="gr-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Sticky Left Column (video 00:17 editorial architectural plate) */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <p className="mb-3 text-[14px] font-semibold uppercase tracking-widest opacity-75">
            {t.eyebrow}
          </p>
          <KineticText
            as="h2"
            text={t.headline1}
            className="font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-[46px]"
          />
          <p
            className="mt-1 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.025em] sm:text-[46px]"
            style={{ color: theme === 'olive' ? '#F6B95C' : '#2B3010' }}
          >
            {t.headline2}
          </p>
          <p className="mt-5 text-[17px] leading-[1.65]" style={{ color: 'var(--ink-muted)' }}>
            {t.note}
          </p>

          {/* Geometric modular artwork echoing PDF p.29–30 */}
          <div
            aria-hidden="true"
            className="mt-8 overflow-hidden rounded-[24px] border p-5"
            style={{ borderColor: 'var(--hairline-strong)', backgroundColor: '#F8E9A6' }}
          >
            <div className="grid grid-cols-4 gap-0 overflow-hidden rounded-[16px]">
              <div className="aspect-square bg-olive" />
              <div className="relative aspect-square bg-terracotta">
                <div className="absolute bottom-0 right-0 h-full w-full rounded-tl-full bg-butter" />
              </div>
              <div className="flex aspect-square items-center justify-center gap-1.5 bg-sage">
                <span className="h-2.5 w-2.5 rounded-full bg-deep-olive" />
                <span className="h-2.5 w-2.5 rounded-full bg-deep-olive" />
                <span className="h-2.5 w-2.5 rounded-full bg-deep-olive" />
              </div>
              <div className="flex aspect-square items-center justify-center bg-deep-olive">
                <span className="h-10 w-10 rounded-full border-[6px] border-butter" />
              </div>
            </div>
            <div className="mt-4 flex items-end justify-between text-deep-olive">
              <div>
                <p className="font-display text-[20px] font-semibold leading-tight">{t.oceanTitle}</p>
                <p className="mt-1 text-[14px] text-soft-olive">{t.oceanSub}</p>
              </div>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-olive">p.30</span>
            </div>
          </div>
        </div>

        {/* Right Scrolling Cards */}
        <div className="space-y-6 lg:col-span-7">
          {/* Commoditized */}
          <div className="rounded-[24px] border-2 border-deep-olive/15 bg-butter p-6 text-deep-olive sm:p-8">
            <h3 className="mb-5 flex items-center gap-3 font-display text-[26px] font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-soft-olive/20 text-soft-olive">
                <Minus size={18} strokeWidth={2.5} />
              </span>
              {t.leftTitle}
            </h3>
            <ul className="space-y-3.5">
              {comm.map((line) => (
                <li key={line} className="flex items-start gap-3 border-b border-line pb-3.5 text-[17px] text-soft-olive last:border-b-0 last:pb-0">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-soft-olive/60" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not Commoditized — What GR Brings */}
          <div className="rounded-[24px] border-2 border-deep-olive bg-sage p-6 text-deep-olive shadow-[0_24px_50px_-22px_rgba(24,28,8,0.45)] sm:p-8">
            <h3 className="mb-5 flex items-center gap-3 font-display text-[26px] font-semibold">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-deep-olive text-butter">
                <Check size={18} strokeWidth={2.6} />
              </span>
              {t.rightTitle}
            </h3>
            <ul className="space-y-3.5">
              {notComm.map((line) => (
                <li key={line} className="flex items-start gap-3 border-b border-deep-olive/15 pb-3.5 text-[18px] font-medium text-deep-olive last:border-b-0 last:pb-0">
                  <Check size={19} className="mt-1 shrink-0 text-olive" strokeWidth={2.6} />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
