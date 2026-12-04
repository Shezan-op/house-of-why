import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

const SHORTCUTS = [
  { keys: '⌘K / Ctrl+K', label: 'Open Command Palette' },
  { keys: '↑ / ↓', label: 'Navigate Command Palette results' },
  { keys: '↵', label: 'Select highlighted item' },
  { keys: 'Esc', label: 'Close modal, drawer, or palette' },
  { keys: '?', label: 'Show keyboard shortcuts' },
];

export function ShortcutsHelpModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === '?' && !isTyping && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [open]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/60" onClick={() => setOpen(false)} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Keyboard Shortcuts"
        className="relative z-10 w-full max-w-md rounded-[20px] border border-[var(--how-border-strong)] bg-[var(--how-bg-elevated)] p-6 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--how-border)] pb-3">
          <h2 className="text-[18px] font-bold text-[var(--how-text)]">Keyboard Shortcuts</h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close shortcuts"
            className="rounded-[8px] p-1.5 text-[var(--how-text-muted)] hover:text-[var(--how-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="space-y-2.5">
          {SHORTCUTS.map((s) => (
            <li key={s.keys} className="flex items-center justify-between gap-4 text-[14px]">
              <span className="text-[var(--how-text-muted)]">{s.label}</span>
              <kbd className="rounded-[6px] border border-[var(--how-border)] bg-[#203B35] px-2.5 py-1 font-mono-num text-[12px] text-[var(--how-accent)]">
                {s.keys}
              </kbd>
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body
  );
}
