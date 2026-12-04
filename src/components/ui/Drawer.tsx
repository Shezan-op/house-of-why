import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  side?: 'left' | 'right' | 'top' | 'bottom';
  size?: 'sm' | 'md' | 'lg';
  busy?: boolean;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

const SIZE_MAP = {
  sm: 'w-[90vw] max-w-sm',
  md: 'w-[90vw] max-w-md',
  lg: 'w-[95vw] max-w-lg',
};

export function Drawer({
  open,
  onOpenChange,
  title,
  side = 'right',
  size = 'md',
  busy = false,
  footer,
  children,
}: DrawerProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      const focusable = panelRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusable?.[0]?.focus();
    }, 10);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) {
        onOpenChange(false);
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open, busy, onOpenChange]);

  if (!open) return null;

  const isHorizontal = side === 'left' || side === 'right';
  const positionClass =
    side === 'left'
      ? 'left-0 top-0 bottom-0 h-full border-r'
      : side === 'right'
      ? 'right-0 top-0 bottom-0 h-full border-l'
      : side === 'top'
      ? 'top-0 left-0 right-0 max-h-[85vh] border-b'
      : 'bottom-0 left-0 right-0 max-h-[85vh] border-t rounded-t-[20px]';

  return createPortal(
    <div className="fixed inset-0 z-50 flex">
      <div
        className="fixed inset-0 bg-black/60 transition-opacity duration-200"
        onClick={() => {
          if (!busy) onOpenChange(false);
        }}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`fixed z-10 flex flex-col bg-[var(--how-bg-elevated)] text-[var(--how-text)] border-[var(--how-border)] shadow-xl transition-transform duration-200 ${positionClass} ${
          isHorizontal ? SIZE_MAP[size] : 'w-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--how-border)] px-5 py-4">
          <h2 id={titleId} className="text-[18px] font-bold text-[var(--how-text)]">
            {title}
          </h2>
          <button
            type="button"
            disabled={busy}
            onClick={() => onOpenChange(false)}
            aria-label="Close drawer"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[10px] border border-[var(--how-border)] text-[var(--how-text-muted)] hover:text-[var(--how-text)] disabled:opacity-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">{children}</div>

        {footer && (
          <div className="border-t border-[var(--how-border)] px-5 py-4">{footer}</div>
        )}
      </div>
    </div>,
    document.body
  );
}
