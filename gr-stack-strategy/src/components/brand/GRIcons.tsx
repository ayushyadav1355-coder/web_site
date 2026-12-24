interface IconProps {
  size?: number;
  className?: string;
}

const baseProps = (size: number, className: string) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
  'aria-hidden': true as const,
});

export function IconWebsite({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <line x1="3" y1="9" x2="21" y2="9" />
    </svg>
  );
}

export function IconApp({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="6" y="3" width="12" height="18" rx="3" />
      <line x1="10.5" y1="17.5" x2="13.5" y2="17.5" />
    </svg>
  );
}

export function IconChatbot({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <circle cx="8.5" cy="11" r="0.8" fill="currentColor" />
      <circle cx="12" cy="11" r="0.8" fill="currentColor" />
      <circle cx="15.5" cy="11" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function IconVoiceBot({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <line x1="12" y1="18" x2="12" y2="21" />
      <line x1="8.5" y1="21" x2="15.5" y2="21" />
    </svg>
  );
}

export function IconCustomers({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="9.5" cy="8.5" r="3" />
      <path d="M3.5 19a6 6 0 0 1 12 0" />
      <path d="M16 7a2.5 2.5 0 0 1 0 5" />
      <path d="M17.5 14a5 5 0 0 1 3 5" />
    </svg>
  );
}

export function IconShop({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M4 9l1.5-5h13L20 9" />
      <path d="M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0" />
      <path d="M5.5 11.5V19a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-7.5" />
    </svg>
  );
}

export function IconOrders({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <circle cx="9.5" cy="19" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17" cy="19" r="1.4" fill="currentColor" stroke="none" />
      <path d="M3 4h2.5l2 10.5h10.5l2-7.5H6.8" />
    </svg>
  );
}

export function IconPrice({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M6.5 5h11" />
      <path d="M6.5 9.5h11" />
      <path d="M13.5 5a4.5 4.5 0 0 1-4.5 9H6.5l8 6" />
    </svg>
  );
}

export function IconCall({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M5.5 4h3.2l1.6 4.2-2.2 1.6a13 13 0 0 0 6.1 6.1l1.6-2.2L20 15.3v3.2A1.5 1.5 0 0 1 18.5 20C10.5 20 4 13.5 4 5.5A1.5 1.5 0 0 1 5.5 4Z" />
    </svg>
  );
}

export function IconLocation({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function IconDate({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <line x1="3.5" y1="10" x2="20.5" y2="10" />
      <line x1="8" y1="3" x2="8" y2="6.5" />
      <line x1="16" y1="3" x2="16" y2="6.5" />
    </svg>
  );
}

export function IconSecurity({ size = 24, className = '' }: IconProps) {
  return (
    <svg {...baseProps(size, className)}>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6L12 3Z" />
      <path d="M8.8 12l2.2 2.2 4.3-4.3" />
    </svg>
  );
}
