import React from 'react';
import { BookOpen, CheckCircle2, Search } from 'lucide-react';

interface EmptyStateProps {
  variant?: 'first-use' | 'no-results' | 'completed';
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
  secondaryAction?: React.ReactNode;
}

const DEFAULT_ICONS = {
  'first-use': <BookOpen className="h-8 w-8 text-[var(--how-accent)]" />,
  'no-results': <Search className="h-8 w-8 text-[var(--how-text-muted)]" />,
  completed: <CheckCircle2 className="h-8 w-8 text-[var(--how-accent)]" />,
};

export function EmptyState({
  variant = 'first-use',
  icon,
  title,
  description,
  action,
  secondaryAction,
}: EmptyStateProps) {
  return (
    <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] py-12 px-4 text-center">
      <div className="mx-auto flex max-w-md flex-col items-center space-y-3">
        <div aria-hidden="true" className="mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-[#203B35]">
          {icon ?? DEFAULT_ICONS[variant]}
        </div>
        <h3 className="text-[18px] font-bold text-[var(--how-text)]">{title}</h3>
        <p className="text-[14px] leading-[1.6] text-[var(--how-text-muted)]">{description}</p>
        {(action || secondaryAction) && (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {action}
            {secondaryAction}
          </div>
        )}
      </div>
    </div>
  );
}
