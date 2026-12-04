import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
}

export function getPaginationRange(
  currentPage: number,
  totalPages: number,
  siblingCount = 1
): Array<number | 'ellipsis'> {
  if (totalPages <= 1) return [];
  const clamped = Math.max(1, Math.min(currentPage, totalPages));
  const totalNumbers = siblingCount * 2 + 5;

  if (totalPages <= totalNumbers) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const leftSibling = Math.max(clamped - siblingCount, 1);
  const rightSibling = Math.min(clamped + siblingCount, totalPages);
  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < totalPages - 1;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = Array.from({ length: 3 + 2 * siblingCount }, (_, i) => i + 1);
    return [...leftRange, 'ellipsis', totalPages];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightCount = 3 + 2 * siblingCount;
    const rightRange = Array.from(
      { length: rightCount },
      (_, i) => totalPages - rightCount + 1 + i
    );
    return [1, 'ellipsis', ...rightRange];
  }

  const middleRange = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, i) => leftSibling + i
  );
  return [1, 'ellipsis', ...middleRange, 'ellipsis', totalPages];
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const clamped = Math.max(1, Math.min(currentPage, totalPages));
  const range = getPaginationRange(clamped, totalPages, siblingCount);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-2">
      <button
        type="button"
        disabled={clamped <= 1}
        onClick={() => onPageChange(clamped - 1)}
        aria-label="Go to previous page"
        className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center gap-1 rounded-[12px] border border-[var(--how-border)] px-3 text-[13px] font-bold text-[var(--how-text)] hover:border-[var(--how-border-strong)] disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {/* Mobile compact view */}
      <span className="sm:hidden font-mono-num text-[13px] text-[var(--how-text-muted)]">
        Page {clamped} of {totalPages}
      </span>

      {/* Desktop range view */}
      <div className="hidden sm:flex items-center gap-1.5">
        {range.map((item, idx) =>
          item === 'ellipsis' ? (
            <span
              key={`ellipsis-${idx}`}
              className="px-2 font-mono-num text-[13px] text-[var(--how-text-subtle)]"
              aria-hidden="true"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-label={`Page ${item}`}
              aria-current={item === clamped ? 'page' : undefined}
              className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-[10px] px-2.5 font-mono-num text-[13px] font-medium transition-colors ${
                item === clamped
                  ? 'bg-[var(--how-accent)] text-[#203B35] font-bold'
                  : 'border border-[var(--how-border)] text-[var(--how-text-muted)] hover:border-[var(--how-border-strong)] hover:text-[var(--how-text)]'
              }`}
            >
              {item}
            </button>
          )
        )}
      </div>

      <button
        type="button"
        disabled={clamped >= totalPages}
        onClick={() => onPageChange(clamped + 1)}
        aria-label="Go to next page"
        className="inline-flex min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center gap-1 rounded-[12px] border border-[var(--how-border)] px-3 text-[13px] font-bold text-[var(--how-text)] hover:border-[var(--how-border-strong)] disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
