import React from 'react';

interface ProgressBarProps {
  value: number;
  label?: string;
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="space-y-1.5">
      {label && (
        <div className="flex items-center justify-between font-mono-num text-[12px]">
          <span className="text-[var(--how-text-muted)]">{label}</span>
          <span className="text-[var(--how-accent)] font-bold">{clamped}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full overflow-hidden rounded-full bg-[var(--how-bg-subtle)]"
      >
        <div
          className="h-full rounded-full bg-[var(--how-accent)] transition-all duration-300"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
