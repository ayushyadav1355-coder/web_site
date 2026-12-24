import { Check, Copy, SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import type { MotionLevel, ThemeMode } from '../../types/brand';

const themes: { id: ThemeMode; label: string; bg: string; dot: string }[] = [
  { id: 'olive', label: 'Olive', bg: '#4A5320', dot: '#F8E9A6' },
  { id: 'butter', label: 'Butter', bg: '#F8E9A6', dot: '#4A5320' },
  { id: 'terracotta', label: 'Terracotta', bg: '#E88350', dot: '#2B3010' },
];

export function StudioCustomizer() {
  const {
    theme,
    setTheme,
    lang,
    setLang,
    motion,
    setMotion,
    enable3D,
    setEnable3D,
    enableCursor,
    setEnableCursor,
    enableGrain,
    setEnableGrain,
    customizerOpen,
    setCustomizerOpen,
    pushToast,
  } = useStudio();
  const [copied, setCopied] = useState(false);
  const t = copy[lang].customizer;

  const copyPreset = async () => {
    const snippet = `defaults: {
  theme: '${theme}' as ThemeMode,
  language: '${lang}' as LangMode,
  motion: '${motion}' as MotionLevel,
  enable3D: ${enable3D},
  enableCursor: ${enableCursor},
  enableGrain: ${enableGrain},
}`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      pushToast('success', t.copied, 'Paste into src/config/siteConfig.ts');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      pushToast('warning', t.copyConfig, snippet);
    }
  };

  return (
    <>
      {/* Floating launcher pill */}
      <button
        type="button"
        onClick={() => setCustomizerOpen(true)}
        data-cursor="Tune"
        aria-label={t.title}
        className="gr-focus fixed bottom-5 left-5 z-[110] inline-flex items-center gap-2 rounded-full border-2 border-butter/60 bg-deep-olive px-4 py-2.5 text-[14px] font-semibold text-butter shadow-2xl transition hover:scale-[1.03] hover:bg-olive"
      >
        <SlidersHorizontal size={16} />
        <span className="hidden sm:inline">{copy[lang].nav.studio}</span>
      </button>

      {/* Backdrop */}
      {customizerOpen && (
        <div
          className="fixed inset-0 z-[130] bg-deep-olive/55 backdrop-blur-xs transition-opacity"
          onClick={() => setCustomizerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Slide-out drawer */}
      <aside
        aria-label={t.title}
        className={`fixed bottom-4 left-4 top-4 z-[135] flex w-[min(92vw,356px)] flex-col overflow-hidden rounded-[24px] border-2 border-butter/30 bg-deep-olive text-butter shadow-[0_28px_80px_rgba(0,0,0,0.55)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          customizerOpen ? 'translate-x-0' : '-translate-x-[120%]'
        }`}
      >
        <div className="flex items-start justify-between border-b border-butter/15 px-5 py-4">
          <div>
            <p className="font-display text-[20px] font-semibold leading-tight text-butter">{t.title}</p>
            <p className="mt-1 text-[13px] text-butter/70">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => setCustomizerOpen(false)}
            aria-label="Close customizer"
            className="gr-focus-on-dark rounded-full border border-butter/25 p-2 text-butter transition hover:bg-butter hover:text-deep-olive"
          >
            <X size={16} />
          </button>
        </div>

        <div className="no-scrollbar flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* Theme */}
          <div>
            <p className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-butter/70">{t.themeLabel}</p>
            <div className="grid grid-cols-3 gap-2">
              {themes.map((item) => {
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTheme(item.id)}
                    className={`gr-focus-on-dark flex flex-col items-center gap-2 rounded-[14px] border-2 px-2 py-3 text-[13px] font-semibold transition ${
                      active ? 'border-apricot bg-butter/12 text-butter' : 'border-butter/15 text-butter/75 hover:border-butter/40'
                    }`}
                  >
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-black/20"
                      style={{ backgroundColor: item.bg }}
                    >
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.dot }} />
                    </span>
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Language */}
          <div>
            <p className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-butter/70">{t.langLabel}</p>
            <div className="grid grid-cols-2 gap-2 rounded-full border border-butter/20 bg-olive/50 p-1">
              {(['en', 'hi'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`gr-focus-on-dark rounded-full py-2 text-[14px] font-semibold transition ${
                    lang === code ? 'bg-butter text-deep-olive' : 'text-butter/80 hover:text-butter'
                  }`}
                >
                  {code === 'en' ? 'English' : 'हिंदी'}
                </button>
              ))}
            </div>
          </div>

          {/* Motion */}
          <div>
            <p className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-butter/70">{t.motionLabel}</p>
            <div className="grid grid-cols-3 gap-2">
              {(['full', 'subtle', 'reduced'] as MotionLevel[]).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setMotion(level)}
                  className={`gr-focus-on-dark rounded-[12px] border py-2 text-[13px] font-semibold capitalize transition ${
                    motion === level
                      ? 'border-apricot bg-apricot text-deep-olive'
                      : 'border-butter/20 text-butter/80 hover:border-butter/50'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Visual layer toggles */}
          <div>
            <p className="mb-2.5 text-[13px] font-semibold uppercase tracking-wider text-butter/70">{t.effectsLabel}</p>
            <div className="space-y-2.5">
              {[
                { label: t.effect3d, checked: enable3D, set: setEnable3D },
                { label: t.effectCursor, checked: enableCursor, set: setEnableCursor },
                { label: t.effectGrain, checked: enableGrain, set: setEnableGrain },
              ].map((item) => (
                <label
                  key={item.label}
                  className="flex cursor-pointer items-center justify-between rounded-[14px] border border-butter/15 bg-olive/35 px-3.5 py-2.5 text-[14px] font-medium"
                >
                  <span>{item.label}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.checked}
                    onClick={() => item.set(!item.checked)}
                    className={`relative h-6 w-11 rounded-full transition-colors ${
                      item.checked ? 'bg-sage' : 'bg-butter/20'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-deep-olive transition-transform ${
                        item.checked ? 'left-[22px]' : 'left-0.5'
                      }`}
                    />
                  </button>
                </label>
              ))}
            </div>
          </div>

          <p className="rounded-[12px] border border-butter/15 bg-olive/25 p-3 text-[13px] leading-snug text-butter/75">
            {t.note}
          </p>
        </div>

        <div className="border-t border-butter/15 p-4">
          <button
            type="button"
            onClick={copyPreset}
            className="gr-focus-on-dark flex w-full items-center justify-center gap-2 rounded-full bg-butter px-4 py-3 text-[15px] font-semibold text-deep-olive transition hover:bg-apricot"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? t.copied : t.copyConfig}
          </button>
        </div>
      </aside>
    </>
  );
}
