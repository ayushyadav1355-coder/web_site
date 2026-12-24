import type { ReactNode } from 'react';

interface BrowserWindowProps {
  address?: string;
  barColor?: string;
  dotColor?: string;
  surfaceColor?: string;
  borderColor?: string;
  rightSlot?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Brand Kit p.12: "Photos and screens go in a window."
 * Every visual showcase sits inside a clean 3-dot rounded browser chrome.
 */
export function BrowserWindow({
  address = 'grstack.in',
  barColor = '#2B3010',
  dotColor = '#F8E9A6',
  surfaceColor = '#F8E9A6',
  borderColor = '#2B3010',
  rightSlot,
  children,
  className = '',
}: BrowserWindowProps) {
  return (
    <div
      className={`overflow-hidden rounded-[24px] border-2 transition-shadow duration-300 ${className}`}
      style={{ borderColor, backgroundColor: surfaceColor }}
    >
      <div
        className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5"
        style={{ backgroundColor: barColor, color: dotColor }}
      >
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: dotColor }} />
          <span className="h-2.5 w-2.5 rounded-full opacity-80" style={{ backgroundColor: dotColor }} />
          <span className="h-2.5 w-2.5 rounded-full opacity-60" style={{ backgroundColor: dotColor }} />
        </div>
        <span
          className="truncate rounded-full px-3 py-0.5 text-[12px] font-medium tracking-wide opacity-90"
          style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
        >
          {address}
        </span>
        <div className="flex min-w-[44px] items-center justify-end">{rightSlot}</div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
