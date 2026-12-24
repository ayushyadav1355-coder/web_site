import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { GRMark } from '../brand/GRMark';
import { Button } from '../ui/Button';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { siteConfig } from '../../config/siteConfig';

export function Navbar() {
  const { theme, lang, setLang, scrollToId } = useStudio();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = copy[lang].nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const markColor = theme === 'olive' ? '#F8E9A6' : theme === 'butter' ? '#4A5320' : '#2B3010';
  const navItems = [
    { id: 'services', label: t.services },
    { id: 'work', label: t.work },
    { id: 'pricing', label: t.pricing },
    { id: 'faq', label: t.faq },
    { id: 'contact', label: t.contact },
  ];

  const handleNav = (id: string) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <header className="fixed left-0 right-0 top-3 z-[105] px-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`gr-container flex items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled ? 'gr-glass shadow-[0_14px_38px_-14px_rgba(20,24,6,0.45)]' : 'bg-transparent'
        }`}
      >
        {/* Logo: >=80px on desktop (dots ON), 64px on mobile (auto-dots OFF per kit p.3) */}
        <button
          type="button"
          onClick={() => handleNav('hero')}
          data-cursor="Top"
          className="gr-focus inline-flex items-center gap-2.5 rounded-full py-1 pr-2 text-left"
          aria-label={siteConfig.brand.name}
        >
          <span className="hidden sm:inline-flex">
            <GRMark width={84} color={markColor} />
          </span>
          <span className="inline-flex sm:hidden">
            <GRMark width={62} color={markColor} />
          </span>
          <span className="hidden font-display text-[15px] font-semibold tracking-tight lg:inline" style={{ color: 'var(--ink)' }}>
            Stack &amp; Strategy
          </span>
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              data-cursor="Go"
              className="gr-focus rounded-full px-3.5 py-2 text-[15px] font-medium transition-colors hover:bg-butter/15"
              style={{ color: 'var(--ink)' }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Quick EN / हिं toggle */}
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            data-cursor="Lang"
            aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
            className="gr-focus inline-flex h-10 items-center rounded-full border px-3 text-[13px] font-semibold transition hover:scale-[1.03]"
            style={{
              borderColor: 'var(--hairline-strong)',
              color: 'var(--ink)',
              backgroundColor: 'rgba(255,255,255,0.06)',
            }}
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>

          <div className="hidden sm:block">
            <Button
              size="sm"
              variant={theme === 'olive' ? 'primary' : 'dark'}
              cursorLabel="Start"
              onClick={() => handleNav('contact')}
            >
              {t.cta}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="gr-focus inline-flex h-10 w-10 items-center justify-center rounded-full border md:hidden"
            style={{ borderColor: 'var(--hairline-strong)', color: 'var(--ink)' }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="gr-container mt-2 md:hidden">
          <div className="gr-glass flex flex-col gap-1 rounded-[24px] p-4 shadow-2xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="gr-focus rounded-[14px] px-4 py-3 text-left text-[17px] font-medium transition hover:bg-butter/15"
                style={{ color: 'var(--ink)' }}
              >
                {item.label}
              </button>
            ))}
            <div className="mt-2 pt-2" style={{ borderTop: '1px solid var(--hairline)' }}>
              <Button
                className="w-full"
                variant={theme === 'olive' ? 'primary' : 'dark'}
                onClick={() => handleNav('contact')}
              >
                {t.cta}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
