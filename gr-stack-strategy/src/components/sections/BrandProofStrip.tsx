import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { GRMark } from '../brand/GRMark';
import { KineticText } from '../ui/KineticText';

export function BrandProofStrip() {
  const { lang } = useStudio();
  const t = copy[lang].brandProof;
  const [tab, setTab] = useState<'colors' | 'logo' | 'stationery'>('colors');
  const [logoPx, setLogoPx] = useState(112);

  return (
    <section className="bg-butter py-20 text-deep-olive md:py-28">
      <div className="gr-container">
        <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[650px]">
            <p className="mb-3 text-[14px] font-semibold uppercase tracking-widest text-soft-olive">
              {t.eyebrow}
            </p>
            <KineticText
              as="h2"
              text={t.heading}
              className="font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[46px]"
            />
            <p className="mt-3 text-[17px] text-soft-olive">{t.sub}</p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-full bg-olive/14 p-1.5">
            {(
              [
                { id: 'colors', label: t.tabColors },
                { id: 'logo', label: t.tabLogo },
                { id: 'stationery', label: t.tabStationery },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                data-cursor="Inspect"
                className={`gr-focus-on-light rounded-full px-4 py-2 text-[14px] font-semibold transition ${
                  tab === item.id ? 'bg-olive text-butter' : 'text-deep-olive hover:bg-olive/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Verified vs Banned Color Contrast Pairs (PDF p.7–8) */}
        {tab === 'colors' && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {siteConfig.contrastPairs.map((pair) => (
              <div
                key={pair.label}
                className={`overflow-hidden rounded-[20px] border-2 ${
                  pair.pass ? 'border-deep-olive/15' : 'border-alert-red/60'
                }`}
              >
                <div
                  className="flex h-24 flex-col justify-between p-4"
                  style={{ backgroundColor: pair.bg, color: pair.fg }}
                >
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-deep-olive/85 px-2.5 py-0.5 text-[11px] font-bold text-butter">
                    {pair.pass ? <Check size={12} /> : <X size={12} />}
                    {pair.ratio}
                  </span>
                  <span className="font-display text-[17px] font-semibold leading-tight">
                    Aa · GR
                  </span>
                </div>
                <div className="bg-white px-3.5 py-2.5 text-[13px] font-semibold text-deep-olive">
                  {pair.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 2: Live Logo Size Slider (<80px auto dot removal per PDF p.3) */}
        {tab === 'logo' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center rounded-[24px] border-2 border-deep-olive bg-olive p-10 text-butter lg:col-span-7">
              <div className="flex min-h-[180px] items-center justify-center">
                <GRMark width={logoPx} color="#F8E9A6" />
              </div>
              <div className="mt-6 w-full max-w-[380px]">
                <div className="mb-2 flex items-center justify-between text-[14px] font-semibold">
                  <span>{t.dotSliderLabel}: {logoPx}px</span>
                  <span className={logoPx >= 80 ? 'text-sage' : 'text-apricot'}>
                    {logoPx >= 80 ? t.dotsVisible : t.dotsHidden}
                  </span>
                </div>
                <input
                  type="range"
                  min={42}
                  max={190}
                  value={logoPx}
                  onChange={(e) => setLogoPx(Number(e.target.value))}
                  aria-label={t.dotSliderLabel}
                  className="w-full accent-apricot"
                />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-[20px] border-2 border-olive/25 bg-sage p-6">
                <h3 className="mb-3 flex items-center gap-2 font-display text-[20px] font-semibold">
                  <Check size={18} strokeWidth={2.6} /> {t.dosTitle}
                </h3>
                <ul className="space-y-2 text-[15px]">
                  <li>• Keep the cursor arrow inside R transparent (negative space)</li>
                  <li>• Give clear space on every side ≥ top bar thickness</li>
                  <li>• Drop the 3 dots whenever width is below 80 px</li>
                </ul>
              </div>
              <div className="rounded-[20px] border-2 border-alert-red/35 bg-white p-6">
                <h3 className="mb-3 flex items-center gap-2 font-display text-[20px] font-semibold text-alert-red">
                  <X size={18} strokeWidth={2.6} /> {t.dontsTitle}
                </h3>
                <ul className="space-y-2 text-[15px] text-deep-olive">
                  <li>• Never stretch, tilt, outline, or add drop shadows</li>
                  <li>• Never fill the cursor arrow with a separate color</li>
                  <li>• Never place Butter text on Terracotta or Sage</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Stationery Previews — Business Card & Internship Certificate (PDF p.31–32 & p.35) */}
        {tab === 'stationery' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Business Card Front + Back */}
            <div className="space-y-4 rounded-[24px] border-2 border-deep-olive/15 bg-white p-6">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-soft-olive">Business Card · 90 × 54 mm</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex aspect-[90/54] items-center justify-center rounded-[14px] bg-olive p-5 text-butter shadow-lg">
                  <GRMark width={84} color="#F8E9A6" />
                </div>
                <div className="flex aspect-[90/54] flex-col justify-between rounded-[14px] border border-line bg-butter p-4 text-deep-olive shadow-sm">
                  <div>
                    <p className="font-display text-[16px] font-semibold leading-tight">{siteConfig.teamLead.name}</p>
                    <p className="text-[11px] font-semibold text-olive">{siteConfig.teamLead.role[lang]}</p>
                  </div>
                  <div className="text-[11px] leading-snug text-soft-olive">
                    <p>{siteConfig.brand.phoneDisplay}</p>
                    <p>{siteConfig.brand.email}</p>
                    <p>{siteConfig.brand.handle} · {siteConfig.brand.location.en}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Internship Certificate Preview */}
            <div className="rounded-[24px] border-2 border-deep-olive/15 bg-white p-6">
              <p className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-soft-olive">Certificate Preview · A4 Landscape</p>
              <div className="flex flex-col justify-between rounded-[14px] border-2 border-olive bg-butter p-5 text-deep-olive">
                <div className="flex items-center justify-between">
                  <GRMark width={72} color="#4A5320" />
                  <span className="h-3 w-12 rounded-full bg-terracotta" />
                </div>
                <div className="my-4">
                  <p className="font-display text-[22px] font-semibold text-olive">Certificate of Internship</p>
                  <p className="mt-1 text-[12px] text-soft-olive">THIS IS TO CERTIFY THAT</p>
                  <p className="mt-1 font-display text-[20px] font-semibold">Intern Name</p>
                  <p className="mt-1 text-[12px] text-deep-olive/80">
                    Web Development &amp; Strategy · GR Stack &amp; Strategy, Jhansi
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-3 text-[11px] font-semibold text-olive">
                  <span>{siteConfig.teamLead.name}</span>
                  <span>{siteConfig.brand.handle}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
