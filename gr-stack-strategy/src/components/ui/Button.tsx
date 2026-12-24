import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'olive' | 'dark' | 'ghost-light' | 'ghost-dark';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  cursorLabel?: string;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  // On Olive background: Butter -> Apricot hover (PDF p.15)
  primary:
    'bg-butter text-deep-olive hover:bg-apricot disabled:bg-butter/35 disabled:text-deep-olive/50 gr-focus-on-dark gr-btn-sheen',
  // Secondary outline on Olive background
  secondary:
    'bg-transparent border-2 border-butter/85 text-butter hover:bg-butter hover:text-deep-olive disabled:opacity-40 gr-focus-on-dark',
  // On Butter background: Olive -> Deep Olive hover (PDF p.15)
  olive:
    'bg-olive text-butter hover:bg-deep-olive disabled:bg-olive/35 disabled:text-deep-olive/45 gr-focus-on-light gr-btn-sheen',
  // High-contrast Deep Olive fill (works on Butter, Sage, Terracotta, Apricot)
  dark:
    'bg-deep-olive text-butter hover:bg-olive disabled:bg-deep-olive/35 gr-focus-on-light gr-btn-sheen',
  'ghost-light':
    'bg-transparent border-2 border-deep-olive text-deep-olive hover:bg-deep-olive hover:text-butter disabled:opacity-40 gr-focus-on-light',
  'ghost-dark':
    'bg-transparent border-2 border-butter/50 text-butter hover:border-butter hover:bg-butter/12 disabled:opacity-40 gr-focus-on-dark',
};

const sizeClasses = {
  sm: 'px-4 py-2 text-[15px] min-h-[40px]',
  md: 'px-6 py-3 text-[16px] md:text-[17px] min-h-[48px]',
  lg: 'px-7 py-3.5 text-[17px] md:text-[18px] min-h-[54px]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  cursorLabel,
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      data-cursor={cursorLabel ?? 'Click'}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] transition-all duration-200 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      <span className="relative z-[2] inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
