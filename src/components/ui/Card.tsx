import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  subtle?: boolean;
}

export function Card({ children, className = '', subtle = false }: CardProps) {
  return (
    <div
      style={{
        boxShadow:
          'rgba(0, 0, 0, 0.06) 0px 0px 0px 1px, rgba(0, 0, 0, 0.06) 0px 1px 2px 0px, rgba(0, 0, 0, 0.12) 0px 6px 14px -6px, rgba(255, 255, 255, 0.9) 0px 1px 0px 0px inset',
      }}
      className={`rounded-[12px] border border-[var(--how-border)] p-6 transition-shadow duration-200 ${
        subtle ? 'bg-[var(--how-bg-subtle)]' : 'bg-[var(--how-bg-elevated)]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
