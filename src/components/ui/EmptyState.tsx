import React from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-8 text-center space-y-3">
      <h3 className="text-[18px] font-bold text-[var(--how-text)]">{title}</h3>
      <p className="mx-auto max-w-md text-[14px] text-[var(--how-text-muted)]">{description}</p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
