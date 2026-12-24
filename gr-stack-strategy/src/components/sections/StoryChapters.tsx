import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, CheckCircle2, Mic, ShoppingBag } from 'lucide-react';
import { BrowserWindow } from '../brand/BrowserWindow';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function StoryChapters() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { lang, motion, scrollToId } = useStudio();
  const t = copy[lang].chapters;

  useGSAP(
    () => {
      if (!wrapRef.current || motion === 'reduced') return;

      const mm = gsap.matchMedia();

      // Desktop: video-inspired pinned browser-window scrollytelling with smooth panel reveals
      mm.add('(min-width: 1024px)', () => {
        const panels = gsap.utils.toArray<HTMLElement>('.story-panel');
        const dots = gsap.utils.toArray<HTMLElement>('.story-step-dot');
        const progressFill = wrapRef.current?.querySelector('.story-progress-fill');

        if (panels.length < 3) return;

        // Layer 1 starts open, layers 2 & 3 wipe up cleanly from center-ish clip-path
        gsap.set(panels[0], { clipPath: 'inset(0% 0% 0% 0%)', zIndex: 1 });
        gsap.set(panels[1], { clipPath: 'inset(0% 50% 0% 50%)', zIndex: 2 });
        gsap.set(panels[2], { clipPath: 'inset(0% 50% 0% 50%)', zIndex: 3 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top top',
            end: '+=240%',
            pin: true,
            scrub: 0.75,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = self.progress < 0.34 ? 0 : self.progress < 0.68 ? 1 : 2;
              dots.forEach((d, i) => {
                d.style.opacity = i === idx ? '1' : '0.35';
                d.style.transform = i === idx ? 'scale(1.18)' : 'scale(1)';
              });
            },
          },
        });

        tl.to(progressFill || {}, { scaleX: 1, ease: 'none', duration: 2 }, 0);

        // Transition 1 -> 2 (video 00:08 curtain split!)
        tl.to(
          panels[1],
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.72,
            ease: 'power2.inOut',
          },
          0.35
        );
        tl.from(
          panels[1].querySelector('.panel-inner'),
          { scale: 0.94, y: 26, duration: 0.68, ease: 'power2.out' },
          0.42
        );

        // Transition 2 -> 3 (curtain split!)
        tl.to(
          panels[2],
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.72,
            ease: 'power2.inOut',
          },
          1.25
        );
        tl.from(
          panels[2].querySelector('.panel-inner'),
          { scale: 0.94, y: 26, duration: 0.68, ease: 'power2.out' },
          1.32
        );
      });

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [motion, lang], revertOnUpdate: true }
  );

  const chapterIcons = [ShoppingBag, CheckCircle2, Mic];

  return (
    <section id="chapters" className="relative">
      {/* Desktop pinned curtain stage */}
      <div
        ref={wrapRef}
        className="relative hidden min-h-[100svh] w-full overflow-hidden lg:block"
      >
        {/* Top chapter stepper floating bar */}
        <div className="pointer-events-none absolute left-0 right-0 top-24 z-20 px-6">
          <div className="gr-container flex items-center justify-between">
            <span className="rounded-full bg-deep-olive px-4 py-1.5 text-[13px] font-semibold tracking-wide text-butter">
              {t.label}
            </span>
            <div className="flex items-center gap-3 rounded-full bg-deep-olive/90 px-4 py-2 text-butter">
              {t.items.map((item, i) => (
                <div key={item.tag} className="story-step-dot flex items-center gap-1.5 transition-all" style={{ opacity: i === 0 ? 1 : 0.35 }}>
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.bg }} />
                  <span className="text-[12px] font-semibold">{`0${i + 1}`}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="gr-container mt-3">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-deep-olive/18">
              <div className="story-progress-fill h-full origin-left scale-x-0 bg-deep-olive" />
            </div>
          </div>
        </div>

        {t.items.map((item, idx) => {
          const Icon = chapterIcons[idx];
          return (
            <div
              key={item.tag}
              className="story-panel absolute inset-0 flex items-center pt-20"
              style={{ backgroundColor: item.bg, color: '#2B3010' }}
            >
              {/* Subtle vertical guide line from video 00:08 */}
              <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 top-0 w-px bg-deep-olive/12" />

              <div className="panel-inner gr-container grid grid-cols-12 items-center gap-10">
                <div className="col-span-6 space-y-5">
                  <span className="inline-flex items-center gap-2 rounded-full bg-deep-olive px-4 py-1.5 text-[14px] font-semibold text-butter">
                    <Icon size={15} />
                    {item.tag}
                  </span>
                  <h2 className="font-display text-[54px] font-semibold leading-[1.06] tracking-[-0.03em] text-deep-olive">
                    {item.title}
                  </h2>
                  <p className="max-w-[500px] text-[19px] leading-[1.6] text-deep-olive/85">
                    {item.desc}
                  </p>
                  <p className="border-l-4 border-deep-olive pl-4 text-[16px] font-semibold text-deep-olive">
                    {item.point}
                  </p>
                  <div className="pt-2">
                    <Button variant="dark" onClick={() => scrollToId('pricing')} cursorLabel="Quote">
                      {item.mockAction}
                      <ArrowRight size={17} />
                    </Button>
                  </div>
                </div>

                {/* Right: signature GR 3-dot browser window showcase */}
                <div className="col-span-6">
                  <BrowserWindow
                    address={item.mockTitle}
                    barColor="#2B3010"
                    dotColor="#F8E9A6"
                    surfaceColor={idx === 2 ? '#F8E9A6' : idx === 1 ? '#F8E9A6' : '#FFFFFF'}
                    borderColor="#2B3010"
                    className="shadow-[0_32px_70px_-20px_rgba(43,48,16,0.35)]"
                  >
                    <div className="space-y-5 p-8">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-[26px] font-semibold text-deep-olive">
                          {item.tag.split('·')[1]?.trim()}
                        </span>
                        <span className="rounded-full bg-olive px-3.5 py-1 text-[13px] font-semibold text-butter">
                          ● Live
                        </span>
                      </div>

                      <div className="rounded-[18px] border border-deep-olive/15 p-5" style={{ backgroundColor: idx === 0 ? '#F8E9A6' : idx === 1 ? '#BBCB7C' : '#F6B95C' }}>
                        <p className="text-[17px] font-semibold text-deep-olive">{item.mockLine1}</p>
                        <p className="mt-1.5 text-[15px] text-deep-olive/80">{item.mockLine2}</p>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        {[
                          idx === 0 ? '48+' : idx === 1 ? '18' : '9:42',
                          idx === 0 ? '4G' : idx === 1 ? '4' : 'HI/EN',
                          idx === 0 ? '24/7' : idx === 1 ? '₹' : '1 tap',
                        ].map((val, k) => (
                          <div key={k} className="rounded-[14px] border border-deep-olive/15 bg-white/70 p-4 text-center">
                            <p className="font-display text-[24px] font-semibold text-deep-olive">{val}</p>
                            <p className="mt-0.5 text-[12px] font-medium text-soft-olive">
                              {idx === 0 ? ['Photos', 'Fast', 'Open'][k] : idx === 1 ? ['Orders', 'Ready', 'Ledger'][k] : ['Logged', 'Voice', 'Digest'][k]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </BrowserWindow>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet clean stacked chapters (fast & thumb-friendly) */}
      <div className="space-y-0 lg:hidden">
        {t.items.map((item, idx) => {
          const Icon = chapterIcons[idx];
          return (
            <div
              key={item.tag}
              className="px-4 py-16 sm:px-6"
              style={{ backgroundColor: item.bg, color: '#2B3010' }}
            >
              <div className="mx-auto max-w-[600px] space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-deep-olive px-3.5 py-1 text-[13px] font-semibold text-butter">
                  <Icon size={14} />
                  {item.tag}
                </span>
                <h2 className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.02em] text-deep-olive sm:text-[42px]">
                  {item.title}
                </h2>
                <p className="text-[17px] leading-[1.6] text-deep-olive/85">{item.desc}</p>
                <BrowserWindow address={item.mockTitle} surfaceColor="#FFF9DF" borderColor="#2B3010">
                  <div className="space-y-2 p-5">
                    <p className="text-[16px] font-semibold text-deep-olive">{item.mockLine1}</p>
                    <p className="text-[14px] text-soft-olive">{item.mockLine2}</p>
                  </div>
                </BrowserWindow>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
