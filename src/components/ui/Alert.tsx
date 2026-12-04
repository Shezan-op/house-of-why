import React from 'react';

interface AlertProps {
  variant: 'error' | 'success';
  children: React.ReactNode;
  className?: string;
}

export function Alert({ variant, children, className = '' }: AlertProps) {
  if (variant === 'error') {
    return (
      <div
        role="alert"
        className={`rounded-[12px] border border-red-400/40 bg-red-950/40 p-3.5 text-[13px] text-red-200 ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`rounded-[12px] border border-[var(--how-accent)]/40 bg-[#203B35] p-3.5 text-[13px] text-[var(--how-accent)] ${className}`}
    >
      {children}
    </div>
  );
}
