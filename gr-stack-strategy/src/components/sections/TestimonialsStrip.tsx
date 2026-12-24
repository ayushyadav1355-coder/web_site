import { Quote } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { KineticText } from '../ui/KineticText';

export function TestimonialsStrip() {
  const { lang } = useStudio();
  const t = copy[lang].testimonials;

  return (
    <section className="bg-sage py-20 text-deep-olive md:py-24">
      <div className="gr-container">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-[14px] font-semibold uppercase tracking-widest text-deep-olive/75">
              {t.eyebrow}
            </p>
            <KineticText
              as="h2"
              text={t.heading}
              className="font-display text-[34px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[44px]"
            />
          </div>
          <p className="max-w-[360px] text-[14px] text-deep-olive/75">{t.note}</p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((item, idx) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-[24px] border-2 border-deep-olive/15 p-7 ${
                idx === 1 ? 'bg-butter' : 'bg-white/85'
              }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <Quote size={26} className="text-olive" />
                  <span className="rounded-full bg-olive/12 px-3 py-1 text-[12px] font-semibold text-olive">
                    {item.service[lang]}
                  </span>
                </div>
                <p className="text-[17px] leading-[1.6] text-deep-olive">
                  “{item.quote[lang]}”
                </p>
              </div>
              <div className="mt-6 border-t border-deep-olive/12 pt-4">
                <p className="font-display text-[17px] font-semibold text-deep-olive">{item.name}</p>
                <p className="text-[14px] text-soft-olive">
                  {item.shop[lang]} · {item.area}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
