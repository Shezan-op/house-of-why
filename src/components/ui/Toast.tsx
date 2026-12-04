import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export type ToastVariant = 'default' | 'success' | 'warning' | 'error';

export interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastItem extends ToastOptions {
  id: string;
  variant: ToastVariant;
  duration: number;
}

interface ToastContextValue {
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

let globalToastFn: ((options: ToastOptions) => string) | null = null;

export function toast(options: ToastOptions): string {
  if (globalToastFn) return globalToastFn(options);
  return '';
}

const MAX_TOASTS = 4;

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Record<string, number>>({});

  const dismiss = useCallback((id: string) => {
    if (timersRef.current[id]) {
      window.clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const startTimer = useCallback(
    (id: string, duration: number) => {
      if (duration <= 0) return;
      if (timersRef.current[id]) window.clearTimeout(timersRef.current[id]);
      timersRef.current[id] = window.setTimeout(() => {
        dismiss(id);
      }, duration);
    },
    [dismiss]
  );

  const addToast = useCallback(
    (options: ToastOptions) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const variant = options.variant ?? 'default';
      const duration = options.duration ?? (variant === 'error' ? 7000 : 4500);
      const item: ToastItem = { ...options, id, variant, duration };

      setToasts((prev) => [...prev.slice(-(MAX_TOASTS - 1)), item]);
      startTimer(id, duration);
      return id;
    },
    [startTimer]
  );

  useEffect(() => {
    globalToastFn = addToast;
    return () => {
      globalToastFn = null;
      Object.values(timersRef.current).forEach((t) => window.clearTimeout(t));
    };
  }, [addToast]);

  const pauseTimer = (id: string) => {
    if (timersRef.current[id]) {
      window.clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
  };

  return (
    <ToastContext.Provider value={{ toast: addToast, dismiss }}>
      {children}
      {typeof document !== 'undefined' &&
        createPortal(
          <div
            aria-live="polite"
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 z-50 flex flex-col gap-2.5 sm:w-full sm:max-w-[400px] pointer-events-none"
          >
            {toasts.map((t) => {
              const isError = t.variant === 'error';
              const icon =
                t.variant === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--how-accent)]" />
                ) : t.variant === 'error' || t.variant === 'warning' ? (
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-300" />
                ) : (
                  <Info className="h-4 w-4 shrink-0 text-[var(--how-accent)]" />
                );

              return (
                <div
                  key={t.id}
                  role={isError ? 'alert' : 'status'}
                  onMouseEnter={() => pauseTimer(t.id)}
                  onMouseLeave={() => startTimer(t.id, t.duration)}
                  onFocus={() => pauseTimer(t.id)}
                  onBlur={() => startTimer(t.id, t.duration)}
                  className={`pointer-events-auto flex items-start gap-3 rounded-[16px] border p-4 shadow-lg transition-all duration-200 ${
                    isError
                      ? 'border-red-400/50 bg-red-950/90 text-red-100'
                      : 'border-[var(--how-border-strong)] bg-[var(--how-bg-elevated)] text-[var(--how-text)]'
                  }`}
                >
                  <div className="mt-0.5">{icon}</div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="text-[14px] font-bold leading-snug">{t.title}</div>
                    {t.description && (
                      <p className="text-[13px] text-[var(--how-text-muted)] leading-snug">
                        {t.description}
                      </p>
                    )}
                    {t.action && (
                      <button
                        type="button"
                        onClick={() => {
                          t.action?.onClick();
                          dismiss(t.id);
                        }}
                        className="mt-1 text-[12px] font-bold text-[var(--how-accent)] hover:underline"
                      >
                        {t.action.label}
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => dismiss(t.id)}
                    aria-label="Dismiss notification"
                    className="rounded-[8px] p-1 text-[var(--how-text-muted)] hover:text-[var(--how-text)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>,
          document.body
        )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}
