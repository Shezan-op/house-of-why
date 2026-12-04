import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  subtle?: boolean;
}

export function Card({ children, className = '', subtle = false }: CardProps) {
  return (
    <div
      className={`rounded-[20px] border border-[var(--how-border)] p-6 ${
        subtle ? 'bg-[var(--how-bg-subtle)]' : 'bg-[var(--how-bg-elevated)]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
