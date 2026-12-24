import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { KineticText } from '../ui/KineticText';

export function FaqAccordion() {
  const { lang } = useStudio();
  const t = copy[lang].faq;
  const [openId, setOpenId] = useState<string>(siteConfig.faqs[0].id);

  return (
    <section id="faq" className="bg-butter py-20 text-deep-olive md:py-28">
      <div className="gr-container max-w-[920px]">
        <div className="mb-10">
          <p className="mb-3 text-[14px] font-semibold uppercase tracking-widest text-soft-olive">
            {t.eyebrow}
          </p>
          <KineticText
            as="h2"
            text={t.heading}
            className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[48px]"
          />
        </div>

        <div className="divide-y-2 divide-line border-y-2 border-line">
          {siteConfig.faqs.map((faq) => {
            const open = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(open ? '' : faq.id)}
                  aria-expanded={open}
                  data-cursor={open ? 'Close' : 'Read'}
                  className="gr-focus-on-light flex w-full items-center justify-between gap-4 py-6 text-left"
                >
                  <span className="font-display text-[20px] font-semibold leading-snug text-deep-olive sm:text-[24px]">
                    {faq.q[lang]}
                  </span>
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${
                      open ? 'bg-olive text-butter' : 'bg-olive/12 text-deep-olive'
                    }`}
                  >
                    {open ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>
                <div className="gr-accordion-body" data-open={open}>
                  <div className="gr-accordion-inner">
                    <p className="max-w-[740px] pb-6 text-[17px] leading-[1.65] text-soft-olive">
                      {faq.a[lang]}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
