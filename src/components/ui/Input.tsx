import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export function Input({ label, error, hint, id, className = '', ...props }: InputProps) {
  const inputId = id || React.useId();
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-[13px] font-medium text-[var(--how-text)]">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        className={`w-full min-h-[44px] rounded-[12px] border bg-[#203B35] px-3.5 py-2.5 text-[15px] text-[var(--how-text)] transition-colors ${
          error ? 'border-red-400/70' : 'border-[var(--how-border)] focus:border-[var(--how-accent)]'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-[12px] text-red-300">{error}</p>}
      {!error && hint && <p className="text-[12px] text-[var(--how-text-subtle)]">{hint}</p>}
    </div>
  );
}
