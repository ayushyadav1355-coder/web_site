import { ArrowUp } from 'lucide-react';
import { GRMark } from '../brand/GRMark';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';

export function Footer() {
  const { lang, scrollToId } = useStudio();
  const t = copy[lang].footer;
  const nav = copy[lang].nav;

  return (
    <footer className="bg-deep-olive text-butter">
      {/* Modular Geometric Tile Strip from Brand Kit p.28 / p.36 */}
      <div aria-hidden="true" className="grid grid-cols-6 sm:grid-cols-12">
        <div className="aspect-square bg-olive" />
        <div className="relative aspect-square bg-terracotta">
          <div className="absolute bottom-0 right-0 h-full w-full rounded-tl-full bg-butter" />
        </div>
        <div className="flex aspect-square items-center justify-center bg-butter">
          <span className="h-3.5 w-3.5 rounded-full bg-terracotta" />
        </div>
        <div className="aspect-square bg-sage" />
        <div className="relative aspect-square bg-olive">
          <div className="h-1/2 w-full bg-apricot" />
        </div>
        <div className="flex aspect-square items-center justify-center bg-terracotta">
          <span className="h-6 w-6 rounded-full border-4 border-deep-olive" />
        </div>
        <div className="hidden aspect-square bg-apricot sm:block" />
        <div className="hidden aspect-square items-center justify-center bg-butter sm:flex">
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-olive" />
            <span className="h-2 w-2 rounded-full bg-olive" />
            <span className="h-2 w-2 rounded-full bg-olive" />
          </div>
        </div>
        <div className="relative hidden aspect-square bg-sage sm:block">
          <div className="absolute inset-0 rounded-br-full bg-olive" />
        </div>
        <div className="hidden aspect-square bg-deep-olive sm:block" />
        <div className="hidden aspect-square bg-terracotta sm:block" />
        <div className="hidden aspect-square bg-butter sm:block" />
      </div>

      <div className="gr-container py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-[380px] space-y-4">
            <GRMark width={118} color="#F8E9A6" />
            <p className="font-display text-[24px] font-semibold text-apricot">
              {siteConfig.brand.tagline[lang]}
            </p>
            <p className="text-[16px] text-butter/75">{t.desc}</p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div className="space-y-3">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-butter/60">Explore</p>
              <ul className="space-y-2.5 text-[16px]">
                {[
                  { id: 'services', label: nav.services },
                  { id: 'work', label: nav.work },
                  { id: 'pricing', label: nav.pricing },
                  { id: 'faq', label: nav.faq },
                  { id: 'contact', label: nav.contact },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => scrollToId(link.id)}
                      className="gr-focus-on-dark transition hover:text-apricot"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-[16px]">
              <p className="text-[13px] font-semibold uppercase tracking-wider text-butter/60">Reach us</p>
              <p className="text-butter/85">{siteConfig.brand.location[lang]}</p>
              <p className="text-butter/85">{siteConfig.brand.phoneDisplay}</p>
              <p className="text-butter/85">{siteConfig.brand.email}</p>
              <p className="font-semibold text-sage">{siteConfig.brand.handle}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-butter/15 pt-6 text-[14px] text-butter/65">
          <p>© {siteConfig.brand.foundedYear} {t.rights}</p>
          <button
            type="button"
            onClick={() => scrollToId('hero')}
            data-cursor="Top"
            className="gr-focus-on-dark inline-flex items-center gap-2 rounded-full border border-butter/25 px-4 py-2 text-[14px] font-semibold text-butter transition hover:bg-butter hover:text-deep-olive"
          >
            {t.backToTop}
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}
