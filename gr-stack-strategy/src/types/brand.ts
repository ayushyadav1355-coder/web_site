export type ThemeMode = 'olive' | 'butter' | 'terracotta';
export type LangMode = 'en' | 'hi';
export type MotionLevel = 'full' | 'subtle' | 'reduced';
export type ProjectCategory = 'all' | 'websites' | 'apps' | 'ai';
export type StatusTone = 'new' | 'live' | 'progress' | 'done';
export type ToastKind = 'success' | 'warning' | 'error';

export interface ToastItem {
  id: string;
  kind: ToastKind;
  title: string;
  message: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  status: StatusTone;
  city: { en: string; hi: string };
  title: { en: string; hi: string };
  businessType: { en: string; hi: string };
  summary: { en: string; hi: string };
  outcome: { en: string; hi: string };
  deliverables: { en: string[]; hi: string[] };
  daysToLaunch: number;
  previewPalette: {
    bg: string;
    card: string;
    accent: string;
    ink: string;
  };
  sampleLabel: string;
  urlSlug: string;
}

export interface PricingPlan {
  id: string;
  name: { en: string; hi: string };
  basePrice: number;
  yearlyUpkeep: number;
  pagesIncluded: number;
  freeChanges: number;
  deliveryDays: number;
  recommended?: boolean;
  tone: 'olive' | 'butter' | 'sage';
  features: { en: string[]; hi: string[] };
}

export interface QuoteAddon {
  id: string;
  label: { en: string; hi: string };
  price: number;
  extraDays: number;
  description: { en: string; hi: string };
}

export interface ProcessNode {
  id: string;
  step: string;
  title: { en: string; hi: string };
  subtitle: { en: string; hi: string };
  detail: { en: string; hi: string };
  dayRange: string;
  x: number;
  y: number;
}

export interface TestimonialItem {
  id: string;
  quote: { en: string; hi: string };
  name: string;
  shop: { en: string; hi: string };
  area: string;
  service: { en: string; hi: string };
}

export interface FaqItem {
  id: string;
  q: { en: string; hi: string };
  a: { en: string; hi: string };
}
