import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { StudioProvider, useStudio } from './context/StudioContext';
import { Preloader } from './components/ui/Preloader';
import { CustomCursor } from './components/ui/CustomCursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { ToastBanner } from './components/ui/ToastBanner';
import { StudioCustomizer } from './components/ui/StudioCustomizer';
import { GrainOverlay } from './components/brand/GrainOverlay';
import { Navbar } from './components/sections/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { VelocityMarquee } from './components/sections/VelocityMarquee';
import { StoryChapters } from './components/sections/StoryChapters';
import { ServicesBento } from './components/sections/ServicesBento';
import { PositioningSplit } from './components/sections/PositioningSplit';
import { WorkShowcase } from './components/sections/WorkShowcase';
import { ProcessConstellation } from './components/sections/ProcessConstellation';
import { PricingAndQuote } from './components/sections/PricingAndQuote';
import { TestimonialsStrip } from './components/sections/TestimonialsStrip';
import { BrandProofStrip } from './components/sections/BrandProofStrip';
import { ContactBrief } from './components/sections/ContactBrief';
import { FaqAccordion } from './components/sections/FaqAccordion';
import { Footer } from './components/sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function AppInner() {
  const { motion, registerScroller } = useStudio();

  useEffect(() => {
    if (motion === 'reduced') {
      registerScroller((id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
      return;
    }

    const lenis = new Lenis({
      duration: 1.12,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', (e: { velocity: number }) => {
      ScrollTrigger.update();
      // Dynamic Marquee skew & speed reacting gently to scroll velocity
      const vel = Math.max(-18, Math.min(18, e.velocity * 0.45));
      document.documentElement.style.setProperty('--marquee-skew', `${(-vel * 0.35).toFixed(2)}deg`);
      const speedDur = Math.max(10, 28 - Math.abs(e.velocity) * 0.45);
      document.documentElement.style.setProperty('--marquee-duration', `${speedDur.toFixed(1)}s`);
    });

    const rafFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafFn);
    gsap.ticker.lagSmoothing(0);

    registerScroller((id) => {
      const target = document.getElementById(id);
      if (target) {
        lenis.scrollTo(target, { offset: -20, duration: 1.05 });
      }
    });

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(rafFn);
      lenis.destroy();
      document.documentElement.style.setProperty('--marquee-skew', '0deg');
      document.documentElement.style.setProperty('--marquee-duration', '28s');
    };
  }, [motion, registerScroller]);

  return (
    <>
      <div id="gr-app-shell">
        <Preloader />
        <ScrollProgress />
        <CustomCursor />
        <GrainOverlay />
        <Navbar />
        <main>
          <HeroSection />
          <VelocityMarquee />
          <StoryChapters />
          <ServicesBento />
          <PositioningSplit />
          <WorkShowcase />
          <ProcessConstellation />
          <PricingAndQuote />
          <TestimonialsStrip />
          <BrandProofStrip />
          <ContactBrief />
          <FaqAccordion />
        </main>
        <Footer />
        <StudioCustomizer />
        <ToastBanner />
      </div>
    </>
  );
}

export default function App() {
  return (
    <StudioProvider>
      <AppInner />
    </StudioProvider>
  );
}
