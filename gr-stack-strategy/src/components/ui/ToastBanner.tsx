import { AlertCircle, Check, X } from 'lucide-react';
import { useStudio } from '../../context/StudioContext';
import type { ToastKind } from '../../types/brand';

const styleMap: Record<ToastKind, string> = {
  success: 'bg-deep-olive text-butter border border-butter/30',
  warning: 'bg-apricot text-deep-olive border border-deep-olive/20',
  error: 'bg-alert-red text-white border border-white/20',
};

export function ToastBanner() {
  const { toasts, dismissToast } = useStudio();
  if (!toasts.length) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[140] flex w-[min(92vw,380px)] flex-col gap-2.5"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 rounded-[16px] p-4 shadow-2xl transition-all duration-300 ${styleMap[toast.kind]}`}
        >
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black/15">
            {toast.kind === 'success' ? (
              <Check size={15} strokeWidth={2.6} />
            ) : toast.kind === 'warning' ? (
              <AlertCircle size={15} strokeWidth={2.6} />
            ) : (
              <X size={15} strokeWidth={2.6} />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold leading-snug">{toast.title}</p>
            <p className="mt-0.5 text-[14px] leading-snug opacity-90">{toast.message}</p>
          </div>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Close alert"
            className="rounded-full p-1 opacity-75 transition hover:opacity-100"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
