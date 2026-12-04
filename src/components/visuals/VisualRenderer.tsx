import React, { useState } from 'react';
import type { VisualBlock } from '@content/types';
import { ArrowRight, ArrowDown, CheckCircle2, Info } from 'lucide-react';

interface VisualRendererProps {
  block: VisualBlock;
}

export function VisualRenderer({ block }: VisualRendererProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const items =
    (block as { steps?: Array<{ label: string; title?: string; description?: string; example?: string }> }).steps ??
    (block as { nodes?: Array<{ label: string; title?: string; description?: string; example?: string }> }).nodes ??
    (block as { items?: Array<{ label: string; title?: string; description?: string; example?: string }> }).items ??
    [];

  return (
    <figure
      className="my-6 rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-5 sm:p-6"
      aria-label={block.title || 'Visual explanation'}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--how-border)] pb-3">
        <div>
          <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--how-accent)]">
            {((block as { type?: string; visualType?: string }).type || (block as { visualType?: string }).visualType || 'Visual Model').replace(/-/g, ' ')}
          </span>
          {block.title && (
            <h4 className="mt-0.5 text-[18px] font-semibold text-[var(--how-text)]">
              {block.title}
            </h4>
          )}
        </div>
      </div>

      {block.caption && (
        <p className="mb-4 text-[14px] leading-relaxed text-[var(--how-text-muted)]">
          {block.caption}
        </p>
      )}

      {/* Interactive / Step-by-step / Sequence / Funnel / Timeline / Process / Flowchart */}
      {items.length > 0 ? (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-stretch">
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              const title = item.title || item.label || `Step ${idx + 1}`;
              return (
                <React.Fragment key={idx}>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex-1 min-w-[160px] rounded-[12px] border p-4 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-[var(--how-accent)] bg-[#203B35]'
                        : 'border-[var(--how-border)] bg-[var(--how-bg-subtle)] hover:border-[var(--how-border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-num text-[12px] text-[var(--how-accent)]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {isActive && <CheckCircle2 className="h-4 w-4 text-[var(--how-accent)]" />}
                    </div>
                    <div className="mt-1.5 font-semibold text-[15px] text-[var(--how-text)]">
                      {title}
                    </div>
                    {item.description && (
                      <p className="mt-1 text-[13px] leading-relaxed text-[var(--how-text-muted)]">
                        {item.description}
                      </p>
                    )}
                  </button>
                  {idx < items.length - 1 && (
                    <div className="flex items-center justify-center text-[var(--how-text-subtle)]">
                      <ArrowDown className="h-4 w-4 md:hidden" />
                      <ArrowRight className="hidden h-4 w-4 md:block" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {items[activeIndex]?.example && (
            <div className="rounded-[12px] border border-[var(--how-border)] bg-[#203B35] p-4">
              <div className="flex items-center gap-2 font-mono-num text-[12px] text-[var(--how-accent)]">
                <Info className="h-4 w-4" />
                <span>PRACTICAL EXAMPLE — {items[activeIndex].title || items[activeIndex].label}</span>
              </div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--how-text)]">
                {items[activeIndex].example}
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-[12px] border border-[var(--how-border)] bg-[#203B35] p-4 text-[14px] text-[var(--how-text-muted)]">
          {(block as { summary?: string }).summary || block.caption || 'Structured visual diagram.'}
        </div>
      )}
    </figure>
  );
}
