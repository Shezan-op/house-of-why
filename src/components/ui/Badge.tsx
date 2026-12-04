import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'muted';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const styles = {
    default: 'border-[var(--how-border)] text-[var(--how-text-muted)]',
    accent: 'border-[var(--how-accent)]/40 bg-[#203B35] text-[var(--how-accent)]',
    muted: 'border-[var(--how-border)]/60 text-[var(--how-text-subtle)]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[8px] border px-2.5 py-1 font-mono-num text-[11px] font-medium ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
