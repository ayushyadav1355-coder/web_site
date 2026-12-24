import { useRef, useState } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import type { ProjectCategory, ProjectItem } from '../../types/brand';
import { BrowserWindow } from '../brand/BrowserWindow';
import { StatusBadge } from '../ui/StatusBadge';
import { Button } from '../ui/Button';
import { KineticText } from '../ui/KineticText';

gsap.registerPlugin(Flip);

const PER_PAGE = 4;

export function WorkShowcase() {
  const { lang, motion, activeProject, setActiveProject, setQuotePreset, scrollToId } = useStudio();
  const t = copy[lang].work;
  const gridRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const [category, setCategory] = useState<ProjectCategory>('all');
  const [page, setPage] = useState(1);
  const [previewMode, setPreviewMode] = useState<'desktop' | 'phone'>('desktop');

  const filtered = category === 'all'
    ? siteConfig.projects
    : siteConfig.projects.filter((p) => p.category === category);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const runFilter = (nextCat: ProjectCategory) => {
    if (gridRef.current && motion !== 'reduced') {
      flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll('.work-card'));
    }
    setCategory(nextCat);
    setPage(1);

    requestAnimationFrame(() => {
      if (flipStateRef.current && motion !== 'reduced') {
        Flip.from(flipStateRef.current, {
          duration: 0.48,
          ease: 'power2.out',
          stagger: 0.04,
          absolute: true,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.35 }),
          onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.2 }),
        });
        flipStateRef.current = null;
      }
    });
  };

  const handleQuoteLikeThis = (proj: ProjectItem) => {
    setActiveProject(null);
    setQuotePreset({
      planId: proj.category === 'websites' ? 'growth' : 'suite',
      pages: proj.category === 'websites' ? 6 : 8,
      addonIds:
        proj.category === 'ai'
          ? ['whatsapp-btn', 'ai-chatbot', 'voice-bot']
          : proj.category === 'apps'
          ? ['online-orders', 'whatsapp-btn']
          : ['whatsapp-btn', 'photo-gallery', 'hindi-site'],
    });
    scrollToId('quote-builder');
  };

  const tabs: { id: ProjectCategory; label: string }[] = [
    { id: 'all', label: t.tabs.all },
    { id: 'websites', label: t.tabs.websites },
    { id: 'apps', label: t.tabs.apps },
    { id: 'ai', label: t.tabs.ai },
  ];

  return (
    <section id="work" className="bg-butter py-20 text-deep-olive md:py-28">
      <div className="gr-container">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[660px]">
            <p className="mb-3 text-[14px] font-semibold uppercase tracking-widest text-soft-olive">
              {t.eyebrow}
            </p>
            <KineticText
              as="h2"
              text={t.heading}
              className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[48px] md:text-[54px]"
            />
            <p className="mt-3 text-[15px] text-soft-olive">{t.sampleNote}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Brand Kit pill tab bar (p.18) */}
            <div role="tablist" aria-label="Filter projects" className="inline-flex rounded-full bg-olive/14 p-1.5">
              {tabs.map((tab) => {
                const active = category === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => runFilter(tab.id)}
                    data-cursor="Filter"
                    className={`gr-focus-on-light rounded-full px-4 py-2 text-[15px] font-semibold transition ${
                      active ? 'bg-olive text-butter shadow-sm' : 'text-deep-olive hover:bg-olive/10'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Desktop vs Phone frame preview switcher */}
            <div className="inline-flex rounded-full border-2 border-deep-olive/20 p-1">
              <button
                type="button"
                onClick={() => setPreviewMode('desktop')}
                aria-label={t.desktopBtn}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition ${
                  previewMode === 'desktop' ? 'bg-deep-olive text-butter' : 'text-deep-olive'
                }`}
              >
                <Monitor size={14} />
                <span className="hidden sm:inline">{t.desktopBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('phone')}
                aria-label={t.mobileBtn}
                className={`inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition ${
                  previewMode === 'phone' ? 'bg-deep-olive text-butter' : 'text-deep-olive'
                }`}
              >
                <Smartphone size={14} />
                <span className="hidden sm:inline">{t.mobileBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Project Grid */}
        <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visible.map((proj) => (
            <div
              key={proj.id}
              data-flip-id={proj.id}
              className="work-card group cursor-pointer"
              onClick={() => setActiveProject(proj)}
              data-cursor="Open"
            >
              <BrowserWindow
                address={proj.urlSlug}
                barColor="#2B3010"
                dotColor="#F8E9A6"
                surfaceColor="#FFF8D8"
                borderColor="#2B3010"
                className="h-full transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_50px_-18px_rgba(43,48,16,0.32)]"
              >
                {/* Interactive miniature mock preview inside window */}
                <div className="p-5 sm:p-6">
                  <div
                    className={`mx-auto mb-5 overflow-hidden rounded-[18px] border-2 border-deep-olive/15 p-5 transition-all duration-300 ${
                      previewMode === 'phone' ? 'max-w-[230px]' : 'w-full'
                    }`}
                    style={{ backgroundColor: proj.previewPalette.bg }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <StatusBadge tone={proj.status} lang={lang} />
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
                        style={{ backgroundColor: proj.previewPalette.card, color: proj.previewPalette.ink }}
                      >
                        {proj.daysToLaunch}d
                      </span>
                    </div>
                    <div className={`mt-4 grid gap-2.5 ${previewMode === 'phone' ? 'grid-cols-1' : 'grid-cols-3'}`}>
                      <div
                        className={`rounded-[12px] p-3 ${previewMode === 'phone' ? '' : 'col-span-2'}`}
                        style={{ backgroundColor: 'rgba(255,255,255,0.65)' }}
                      >
                        <p className="font-display text-[17px] font-semibold leading-tight text-deep-olive">
                          {proj.title[lang]}
                        </p>
                        <p className="mt-1 text-[12px] text-soft-olive">{proj.businessType[lang]}</p>
                      </div>
                      <div
                        className="flex flex-col justify-between rounded-[12px] p-3"
                        style={{ backgroundColor: proj.previewPalette.accent, color: proj.previewPalette.accent === '#F8E9A6' ? '#2B3010' : proj.previewPalette.accent === '#F6B95C' ? '#2B3010' : '#F8E9A6' }}
                      >
                        <span className="text-[11px] font-semibold uppercase">GR</span>
                        <ArrowUpRight size={16} className="self-end transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[24px] font-semibold tracking-tight text-deep-olive">
                        {proj.title[lang]}
                      </h3>
                      <p className="text-[14px] font-medium text-soft-olive">
                        {proj.businessType[lang]} · {proj.city[lang]}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-olive text-butter transition group-hover:bg-deep-olive">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <p className="mt-3 text-[16px] leading-relaxed text-deep-olive/85">
                    {proj.summary[lang]}
                  </p>
                </div>
              </BrowserWindow>
            </div>
          ))}
        </div>

        {/* Brand Kit Circular Pagination (p.18) */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const num = idx + 1;
              const active = safePage === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  aria-label={`Page ${num}`}
                  className={`gr-focus-on-light flex h-11 w-11 items-center justify-center rounded-full border-2 font-display text-[16px] font-semibold transition ${
                    active
                      ? 'border-olive bg-olive text-butter'
                      : 'border-deep-olive/35 text-deep-olive hover:border-olive'
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Case Study Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title[lang]}
          className="fixed inset-0 z-[145] flex items-center justify-center bg-deep-olive/65 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-[680px] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <BrowserWindow
              address={activeProject.sampleLabel}
              barColor="#2B3010"
              dotColor="#F8E9A6"
              surfaceColor="#F8E9A6"
              borderColor="#2B3010"
              rightSlot={
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label={t.closeBtn}
                  className="rounded-full p-1 text-butter transition hover:bg-butter/20"
                >
                  <X size={16} />
                </button>
              }
            >
              <div className="space-y-6 p-6 text-deep-olive sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <StatusBadge tone={activeProject.status} lang={lang} />
                  <span className="rounded-full border border-deep-olive/20 px-3 py-1 text-[13px] font-semibold text-soft-olive">
                    {t.daysLabel}: {activeProject.daysToLaunch}d
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-[32px] font-semibold leading-tight">
                    {activeProject.title[lang]}
                  </h3>
                  <p className="mt-1 text-[15px] font-medium text-soft-olive">
                    {activeProject.businessType[lang]} · {activeProject.city[lang]}
                  </p>
                  <p className="mt-4 text-[17px] leading-relaxed">{activeProject.summary[lang]}</p>
                </div>

                <div className="rounded-[18px] bg-sage p-5">
                  <p className="text-[13px] font-semibold uppercase tracking-wider text-deep-olive/75">
                    {t.outcomeLabel}
                  </p>
                  <p className="mt-1.5 text-[18px] font-semibold leading-snug text-deep-olive">
                    {activeProject.outcome[lang]}
                  </p>
                </div>

                <div>
                  <p className="mb-3 text-[13px] font-semibold uppercase tracking-wider text-soft-olive">
                    {t.deliverablesLabel}
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeProject.deliverables[lang].map((d) => (
                      <div key={d} className="rounded-[12px] border border-deep-olive/15 bg-white/60 px-3.5 py-2.5 text-[15px] font-medium">
                        ✓ {d}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button variant="olive" onClick={() => handleQuoteLikeThis(activeProject)}>
                    {t.wantSimilar}
                    <ArrowUpRight size={17} />
                  </Button>
                  <Button variant="ghost-light" onClick={() => setActiveProject(null)}>
                    {t.closeBtn}
                  </Button>
                </div>
              </div>
            </BrowserWindow>
          </div>
        </div>
      )}
    </section>
  );
}
