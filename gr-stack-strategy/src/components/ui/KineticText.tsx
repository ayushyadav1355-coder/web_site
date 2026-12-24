import { useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useStudio } from '../../context/StudioContext';

gsap.registerPlugin(ScrollTrigger);

interface KineticTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function KineticText({
  text,
  as = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: KineticTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { motion, lang } = useStudio();
  const words = text.split(' ');
  const Tag = as;

  useGSAP(
    () => {
      if (!ref.current || motion === 'reduced') return;
      const targets = ref.current.querySelectorAll('.kt-word');
      const offsetY = motion === 'subtle' ? 24 : 112;
      const dur = motion === 'subtle' ? 0.5 : 0.82;

      if (immediate) {
        gsap.fromTo(
          targets,
          { yPercent: offsetY, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: dur,
            delay,
            stagger: 0.05,
            ease: 'power3.out',
          }
        );
      } else {
        gsap.fromTo(
          targets,
          { yPercent: offsetY, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: dur,
            stagger: 0.04,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    },
    { scope: ref, dependencies: [motion, text, lang, immediate, delay], revertOnUpdate: true }
  );

  return (
    <Tag
      ref={ref as RefObject<HTMLHeadingElement & HTMLParagraphElement>}
      className={className}
      aria-label={text}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className={`inline-block overflow-hidden align-top ${lang === 'hi' ? 'pb-[0.14em] pt-[0.06em]' : 'pb-[0.08em]'}`}
        >
          <span className="kt-word inline-block will-change-transform">
            {word}
            {idx < words.length - 1 ? '\u00a0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
