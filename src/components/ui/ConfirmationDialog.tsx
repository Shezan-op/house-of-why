import React from 'react';
import { createPortal } from 'react-dom';

interface ConfirmationDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  busy?: boolean;
}

export function ConfirmationDialog({
  open,
  onCancel,
  onConfirm,
  title,
  description,
  confirmLabel = 'Confirm',
  busy = false,
}: ConfirmationDialogProps) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60" onClick={() => !busy && onCancel()} aria-hidden="true" />
      <div
        role="alertdialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4"
      >
        <h2 className="text-[20px] font-bold text-[var(--how-text)]">{title}</h2>
        <p className="text-[14px] leading-[1.6] text-[var(--how-text-muted)]">{description}</p>
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            disabled={busy}
            onClick={onCancel}
            className="min-h-[44px] rounded-[12px] border border-[var(--how-border)] px-4 py-2 text-[13px] font-bold text-[var(--how-text)]"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={onConfirm}
            className="min-h-[44px] rounded-[12px] bg-red-500/80 px-4 py-2 text-[13px] font-bold text-white hover:bg-red-500"
          >
            {busy ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
