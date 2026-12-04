import React from 'react';

interface SkeletonProps {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string;
  height?: string;
  rounded?: string;
  animate?: boolean;
  className?: string;
}

export function Skeleton({
  variant = 'text',
  width,
  height,
  rounded,
  animate = true,
  className = '',
}: SkeletonProps) {
  const shapeClass =
    variant === 'circular'
      ? 'rounded-full'
      : variant === 'rectangular'
      ? rounded || 'rounded-[12px]'
      : rounded || 'rounded';

  const defaultSize =
    variant === 'circular'
      ? 'h-10 w-10'
      : variant === 'rectangular'
      ? 'h-24 w-full'
      : 'h-4 w-full';

  return (
    <div
      aria-hidden="true"
      style={{ width, height }}
      className={`pointer-events-none bg-[var(--how-bg-subtle)] ${shapeClass} ${defaultSize} ${
        animate ? 'animate-pulse' : ''
      } ${className}`}
    />
  );
}

export function SkeletonCard() {
  return (
    <div
      aria-hidden="true"
      className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4"
    >
      <Skeleton variant="text" className="h-3 w-24" />
      <Skeleton variant="text" className="h-6 w-3/4" />
      <Skeleton variant="text" className="h-4 w-full" />
      <Skeleton variant="rectangular" className="h-2 w-full rounded-full mt-4" />
      <Skeleton variant="rectangular" className="h-10 w-full rounded-[16px]" />
    </div>
  );
}

export function SkeletonTableRow({ columns = 4 }: { columns?: number }) {
  return (
    <tr aria-hidden="true" className="border-b border-[var(--how-border)]">
      {Array.from({ length: columns }).map((_, i) => (
        <td key={i} className="py-3 px-4">
          <Skeleton variant="text" className="h-4 w-full" />
        </td>
      ))}
    </tr>
  );
}

export function SkeletonAvatarText() {
  return (
    <div aria-hidden="true" className="flex items-center gap-3">
      <Skeleton variant="circular" className="h-10 w-10 shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton variant="text" className="h-4 w-1/3" />
        <Skeleton variant="text" className="h-3 w-1/2" />
      </div>
    </div>
  );
}
