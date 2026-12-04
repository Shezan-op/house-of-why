import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  loading = false,
  disabled,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[16px] px-6 py-2.5 text-[14px] font-bold transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-[var(--how-accent)] text-[#203B35] hover:bg-[var(--how-accent-hover)]',
    secondary:
      'border border-[var(--how-border)] bg-transparent text-[var(--how-text)] hover:border-[var(--how-border-strong)]',
    danger: 'bg-red-500/80 text-white hover:bg-red-500',
  };

  return (
    <button
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
