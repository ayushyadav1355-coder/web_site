import {
  createContext,
  type Dispatch,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { siteConfig } from '../config/siteConfig';
import type {
  LangMode,
  MotionLevel,
  ProjectItem,
  ThemeMode,
  ToastItem,
  ToastKind,
} from '../types/brand';

interface QuotePreset {
  planId: string;
  pages: number;
  addonIds: string[];
}

interface StudioContextValue {
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  lang: LangMode;
  setLang: (l: LangMode) => void;
  motion: MotionLevel;
  setMotion: (m: MotionLevel) => void;
  enable3D: boolean;
  setEnable3D: (v: boolean) => void;
  enableCursor: boolean;
  setEnableCursor: (v: boolean) => void;
  enableGrain: boolean;
  setEnableGrain: (v: boolean) => void;
  customizerOpen: boolean;
  setCustomizerOpen: (v: boolean) => void;
  activeProject: ProjectItem | null;
  setActiveProject: (p: ProjectItem | null) => void;
  quotePreset: QuotePreset;
  setQuotePreset: Dispatch<SetStateAction<QuotePreset>>;
  toasts: ToastItem[];
  pushToast: (kind: ToastKind, title: string, message: string) => void;
  dismissToast: (id: string) => void;
  scrollToId: (id: string) => void;
  registerScroller: (fn: (id: string) => void) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(siteConfig.defaults.theme);
  const [lang, setLang] = useState<LangMode>(siteConfig.defaults.language);
  const [motion, setMotion] = useState<MotionLevel>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'reduced';
    }
    return siteConfig.defaults.motion;
  });
  const [enable3D, setEnable3D] = useState<boolean>(siteConfig.defaults.enable3D);
  const [enableCursor, setEnableCursor] = useState<boolean>(siteConfig.defaults.enableCursor);
  const [enableGrain, setEnableGrain] = useState<boolean>(siteConfig.defaults.enableGrain);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [scrollerFn, setScrollerFn] = useState<((id: string) => void) | null>(null);

  const [quotePreset, setQuotePreset] = useState<QuotePreset>({
    planId: 'growth',
    pages: 6,
    addonIds: ['whatsapp-btn'],
  });

  // Sync live design attributes directly on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.lang = lang;
    root.dataset.motion = motion;
    root.dataset.customCursor = enableCursor ? 'true' : 'false';
    root.lang = lang;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const hex = theme === 'olive' ? '#4A5320' : theme === 'butter' ? '#F8E9A6' : '#E88350';
      meta.setAttribute('content', hex);
    }
  }, [theme, lang, motion, enableCursor]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback((kind: ToastKind, title: string, message: string) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, kind, title, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4600);
  }, []);

  const registerScroller = useCallback((fn: (id: string) => void) => {
    setScrollerFn(() => fn);
  }, []);

  const scrollToId = useCallback(
    (id: string) => {
      if (scrollerFn) {
        scrollerFn(id);
        return;
      }
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [scrollerFn]
  );

  const value = useMemo<StudioContextValue>(
    () => ({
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
      activeProject,
      setActiveProject,
      quotePreset,
      setQuotePreset,
      toasts,
      pushToast,
      dismissToast,
      scrollToId,
      registerScroller,
    }),
    [
      theme,
      lang,
      motion,
      enable3D,
      enableCursor,
      enableGrain,
      customizerOpen,
      activeProject,
      quotePreset,
      toasts,
      pushToast,
      dismissToast,
      scrollToId,
      registerScroller,
    ]
  );

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) throw new Error('useStudio must be used within StudioProvider');
  return ctx;
}
