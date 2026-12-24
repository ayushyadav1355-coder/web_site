import type { LangMode, StatusTone } from '../../types/brand';

const toneMap: Record<StatusTone, { className: string; en: string; hi: string }> = {
  new: { className: 'bg-terracotta text-deep-olive', en: 'New', hi: 'नया' },
  live: { className: 'bg-olive text-butter border border-butter/25', en: 'Live', hi: 'लाइव' },
  progress: { className: 'bg-apricot text-deep-olive', en: 'In progress', hi: 'चालू' },
  done: { className: 'bg-sage text-deep-olive', en: 'Done', hi: 'पूरा' },
};

export function StatusBadge({ tone, lang }: { tone: StatusTone; lang: LangMode }) {
  const cfg = toneMap[tone];
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-[13px] font-semibold leading-none ${cfg.className}`}>
      {cfg[lang]}
    </span>
  );
}
