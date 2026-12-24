import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { KineticText } from '../ui/KineticText';

gsap.registerPlugin(ScrollTrigger);

const CONSTELLATION_PATH =
  'M 110 255 Q 210 140 340 120 Q 485 100 615 235 Q 745 205 880 105';

const AMBIENT_STARS = [
  { cx: 65, cy: 70, r: 2, d: 0 },
  { cx: 168, cy: 84, r: 1.8, d: 0.4 },
  { cx: 245, cy: 265, r: 2.2, d: 1.1 },
  { cx: 315, cy: 48, r: 1.6, d: 0.8 },
  { cx: 430, cy: 290, r: 2.4, d: 1.5 },
  { cx: 492, cy: 62, r: 1.8, d: 0.3 },
  { cx: 560, cy: 138, r: 2, d: 1.9 },
  { cx: 690, cy: 66, r: 2.2, d: 0.7 },
  { cx: 760, cy: 298, r: 1.7, d: 1.2 },
  { cx: 830, cy: 240, r: 2.1, d: 0.5 },
  { cx: 940, cy: 205, r: 2, d: 1.6 },
  { cx: 952, cy: 60, r: 1.5, d: 0.9 },
];

export function ProcessConstellation() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const { lang, motion } = useStudio();
  const t = copy[lang].process;
  const nodes = siteConfig.processNodes;
  const [activeId, setActiveId] = useState<string>(nodes[0].id);

  const activeNode = nodes.find((n) => n.id === activeId) ?? nodes[0];

  useGSAP(
    () => {
      if (!pathRef.current || !sectionRef.current || motion === 'reduced') return;
      const len = pathRef.current.getTotalLength();
      gsap.set(pathRef.current, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(pathRef.current, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          end: 'center 42%',
          scrub: 0.65,
        },
      });
    },
    { scope: sectionRef, dependencies: [motion], revertOnUpdate: true }
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden bg-deep-olive py-20 text-butter md:py-28"
    >
      {/* Subtle geometric crosshair backdrop (video 00:25 aesthetic) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute bottom-0 left-1/4 top-0 w-px bg-butter/30" />
        <div className="absolute bottom-0 left-1/2 top-0 w-px bg-butter/30" />
        <div className="absolute bottom-0 left-3/4 top-0 w-px bg-butter/30" />
        <div className="absolute left-0 right-0 top-1/2 h-px bg-butter/30" />
      </div>

      <div className="gr-container relative z-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[660px]">
            <p className="mb-3 text-[14px] font-semibold uppercase tracking-widest text-apricot">
              {t.eyebrow}
            </p>
            <KineticText
              as="h2"
              text={t.heading}
              className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[48px] md:text-[54px]"
            />
          </div>
          <p className="max-w-[360px] text-[16px] text-butter/80">{t.sub}</p>
        </div>

        {/* Constellation Interactive Map */}
        <div className="overflow-hidden rounded-[24px] border border-butter/20 bg-olive/45 p-4 sm:p-6">
          <svg
            viewBox="0 0 1000 340"
            className="h-auto w-full select-none"
            role="img"
            aria-label="Four-step project constellation diagram"
          >
            {/* Dashed orbital guide arcs */}
            <ellipse
              cx="500"
              cy="175"
              rx="430"
              ry="135"
              fill="none"
              stroke="#F8E9A6"
              strokeOpacity="0.14"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
            <ellipse
              cx="500"
              cy="175"
              rx="250"
              ry="110"
              fill="none"
              stroke="#F8E9A6"
              strokeOpacity="0.1"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Twinkling ambient stars */}
            {AMBIENT_STARS.map((s, i) => (
              <circle
                key={i}
                cx={s.cx}
                cy={s.cy}
                r={s.r}
                fill="#F8E9A6"
                className="gr-star"
                style={{ animationDelay: `${s.d}s` }}
              />
            ))}

            {/* Faint base path */}
            <path
              d={CONSTELLATION_PATH}
              fill="none"
              stroke="#F8E9A6"
              strokeOpacity="0.22"
              strokeWidth="2.5"
              strokeDasharray="5 8"
            />

            {/* ScrollTrigger-drawn bright path */}
            <path
              ref={pathRef}
              d={CONSTELLATION_PATH}
              fill="none"
              stroke="#F6B95C"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Interactive Star Nodes */}
            {nodes.map((node) => {
              const active = node.id === activeId;
              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  className="cursor-pointer"
                  onClick={() => setActiveId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${node.step} ${node.title[lang]}`}
                >
                  {/* Crosshair axes */}
                  <line x1="-28" y1="0" x2="28" y2="0" stroke="#F8E9A6" strokeOpacity={active ? 0.6 : 0.22} strokeWidth="1" />
                  <line x1="0" y1="-28" x2="0" y2="28" stroke="#F8E9A6" strokeOpacity={active ? 0.6 : 0.22} strokeWidth="1" />
                  {/* Outer halo */}
                  <circle
                    r={active ? 32 : 22}
                    fill={active ? '#E88350' : '#4A5320'}
                    fillOpacity={active ? 0.28 : 0.6}
                    stroke={active ? '#F6B95C' : '#F8E9A6'}
                    strokeWidth={active ? 2.5 : 1.5}
                    className="transition-all duration-300"
                  />
                  {/* Solid star core */}
                  <circle r="13" fill={active ? '#F8E9A6' : '#BBCB7C'} />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#2B3010"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="Space Grotesk, sans-serif"
                  >
                    {node.step}
                  </text>
                  {/* Label below node */}
                  <text
                    y={node.y > 200 ? 48 : -44}
                    textAnchor="middle"
                    fill="#F8E9A6"
                    fontSize="14"
                    fontWeight={active ? '700' : '500'}
                    fontFamily="Space Grotesk, Noto Sans Devanagari, sans-serif"
                    opacity={active ? 1 : 0.78}
                  >
                    {node.title[lang]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Step Detail Card */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-5">
            {nodes.map((node) => {
              const active = node.id === activeId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setActiveId(node.id)}
                  data-cursor="Step"
                  className={`gr-focus-on-dark rounded-[16px] border p-3.5 text-left transition ${
                    active
                      ? 'border-apricot bg-butter text-deep-olive'
                      : 'border-butter/20 bg-olive/35 text-butter hover:border-butter/50'
                  }`}
                >
                  <span className="font-display text-[13px] font-semibold opacity-75">{node.step}</span>
                  <p className="mt-1 font-display text-[15px] font-semibold leading-snug">{node.title[lang]}</p>
                  <p className="mt-1 text-[12px] opacity-70">{node.dayRange}</p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-center rounded-[20px] border border-butter/25 bg-olive/60 p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-apricot px-3 py-1 text-[13px] font-semibold text-deep-olive">
                {activeNode.step} · {activeNode.dayRange}
              </span>
              <span className="text-[13px] text-butter/65">{t.hint}</span>
            </div>
            <h3 className="mt-3 font-display text-[26px] font-semibold leading-tight text-butter sm:text-[30px]">
              {activeNode.title[lang]} — <span className="text-sage">{activeNode.subtitle[lang]}</span>
            </h3>
            <p className="mt-2.5 text-[17px] leading-relaxed text-butter/85">
              {activeNode.detail[lang]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
