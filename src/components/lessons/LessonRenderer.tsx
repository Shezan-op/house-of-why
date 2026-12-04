import React from 'react';
import type { Lesson, LessonSection } from '@content/types';
import { VisualRenderer } from '@/components/visuals/VisualRenderer';

interface LessonRendererProps {
  lesson: Lesson;
}

/** Safely renders inline **bold**, *italic*, __underline__, and `code` tokens. */
function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[var(--how-text)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('__') && part.endsWith('__')) {
      return (
        <u key={i} className="underline decoration-[var(--how-accent)] underline-offset-4">
          {part.slice(2, -2)}
        </u>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded-[5px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] px-1.5 py-0.5 font-mono-num text-[13px] text-[var(--how-text)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

export function LessonRenderer({ lesson }: LessonRendererProps) {
  const sections: LessonSection[] = (lesson as { sections?: LessonSection[] }).sections ?? [];

  return (
    <article className="space-y-8 text-[var(--how-text)]">
      {lesson.objectives && lesson.objectives.length > 0 && (
        <section className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-5 sm:p-6">
          <h2 className="text-[14px] font-bold uppercase tracking-wider text-[var(--how-accent)] font-mono-num">
            Lesson Objectives
          </h2>
          <ul className="mt-3 space-y-2 text-[15px] leading-[1.6] text-[var(--how-text)]">
            {lesson.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="font-mono-num mt-1 text-[12px] text-[var(--how-accent)]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{renderInline(obj)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sections.map((section, idx) => {
        const sec = section as unknown as {
          heading?: string;
          body?: string;
          paragraphs?: string[];
          bullets?: string[];
          callout?: string | { title?: string; body?: string };
          visual?: Parameters<typeof VisualRenderer>[0]['block'];
        };
        return (
          <section key={idx} className="space-y-4">
            {sec.heading && (
              <h2 className="text-[22px] sm:text-[26px] font-bold leading-[1.2] text-[var(--how-text)]">
                {sec.heading}
              </h2>
            )}
            {sec.body && (
              <div className="space-y-3 text-[16px] leading-[1.625] text-[var(--how-text)] whitespace-pre-line">
                {renderInline(sec.body)}
              </div>
            )}
            {sec.paragraphs && sec.paragraphs.length > 0 && (
              <div className="space-y-3 text-[16px] leading-[1.625] text-[var(--how-text)]">
                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{renderInline(p)}</p>
                ))}
              </div>
            )}
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="list-disc space-y-2 pl-6 text-[16px] leading-[1.625] text-[var(--how-text-muted)]">
                {sec.bullets.map((b, bIdx) => (
                  <li key={bIdx}>{renderInline(b)}</li>
                ))}
              </ul>
            )}
            {sec.callout && (
              <div className="rounded-[12px] border-l-4 border-[var(--how-accent)] bg-[var(--how-bg-elevated)] p-4 text-[15px] leading-[1.6]">
                {typeof sec.callout === 'string' ? (
                  renderInline(sec.callout)
                ) : (
                  <>
                    {sec.callout.title && (
                      <div className="font-bold text-[var(--how-accent)] mb-1">
                        {sec.callout.title}
                      </div>
                    )}
                    <div>{sec.callout.body ? renderInline(sec.callout.body) : null}</div>
                  </>
                )}
              </div>
            )}
            {sec.visual && <VisualRenderer block={sec.visual} />}
          </section>
        );
      })}
    </article>
  );
}
