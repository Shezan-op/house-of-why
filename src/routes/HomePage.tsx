import React from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, CheckCircle2, Compass, Layers } from 'lucide-react';
import { ALL_COURSES } from '@content/index';
import { useAuth } from '@/features/auth/AuthContext';

export function HomePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-20 py-4 sm:py-10">
      {/* Hero Section */}
      <section className="mx-auto max-w-3xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--how-border)] bg-[var(--how-bg-elevated)] px-4 py-1.5 font-mono-num text-[12px] text-[var(--how-accent)]">
          <span>HOUSE OF WHY</span>
          <span className="text-[var(--how-text-subtle)]">·</span>
          <span>NEVER STOP ASKING WHY</span>
        </div>

        <h1 className="text-[40px] sm:text-[64px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--how-text)]">
          Master the craft of clear thinking and persuasive writing.
        </h1>

        <p className="mx-auto max-w-2xl text-[16px] sm:text-[18px] leading-[1.6] text-[var(--how-text-muted)]">
          Four structured, text-first mastery programmes designed to rebuild independent skill—through
          first principles, visual models, and real written assignments.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to={user ? '/dashboard' : '/signup'}
            className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-[16px] bg-[var(--how-accent)] px-7 py-3 text-[15px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] transition-colors duration-200"
          >
            {user ? 'Go to Dashboard' : 'Start Learning Free'}
            <ArrowRight className="h-4 w-4" />
          </Link>
          {!user && (
            <Link
              to="/login"
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center rounded-[16px] border border-[var(--how-border)] bg-transparent px-7 py-3 text-[15px] font-bold text-[var(--how-text)] hover:border-[var(--how-border-strong)] transition-colors duration-200"
            >
              Sign In
            </Link>
          )}
        </div>
      </section>

      {/* Core Pillars */}
      <section className="grid gap-5 md:grid-cols-3">
        <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-2.5">
          <Compass className="h-5 w-5 text-[var(--how-accent)]" />
          <h2 className="text-[18px] font-bold text-[var(--how-text)]">First-Principles Depth</h2>
          <p className="text-[14px] leading-[1.6] text-[var(--how-text-muted)]">
            Every lesson explains what a concept is, why it matters, how it works, and where it fails in practice.
          </p>
        </div>
        <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-2.5">
          <Layers className="h-5 w-5 text-[var(--how-accent)]" />
          <h2 className="text-[18px] font-bold text-[var(--how-text)]">Visual Clarity</h2>
          <p className="text-[14px] leading-[1.6] text-[var(--how-text-muted)]">
            Interactive diagrams, decision trees, and before-and-after breakdowns turn abstract frameworks into clear mental models.
          </p>
        </div>
        <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-2.5">
          <CheckCircle2 className="h-5 w-5 text-[var(--how-accent)]" />
          <h2 className="text-[18px] font-bold text-[var(--how-text)]">Gated Progression</h2>
          <p className="text-[14px] leading-[1.6] text-[var(--how-text-muted)]">
            Every lesson ends with a required assignment. Complete it to unlock the next stage—with up to two recorded revisions.
          </p>
        </div>
      </section>

      {/* Curriculum Preview */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
              The Curriculum
            </span>
            <h2 className="mt-1 text-[28px] sm:text-[32px] font-bold text-[var(--how-text)]">
              Four Mastery Programmes
            </h2>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[var(--how-accent)] hover:underline"
          >
            <BookOpen className="h-4 w-4" />
            Explore Full Catalog
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ALL_COURSES.map((course, idx) => {
            const lessonCount = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
            return (
              <div
                key={course.slug}
                className="flex flex-col justify-between rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 transition-colors duration-200 hover:border-[var(--how-border-strong)]"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-num text-[12px] text-[var(--how-text-muted)]">
                    <span className="text-[var(--how-accent)]">PROGRAMME {String(idx + 1).padStart(2, '0')}</span>
                    <span>{course.modules.length} modules · {lessonCount} lessons · {course.estimatedHours}h</span>
                  </div>
                  <h3 className="mt-3 text-[21px] font-bold leading-[1.25] text-[var(--how-text)]">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--how-text-muted)] line-clamp-3">
                    {course.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--how-border)] flex items-center justify-between gap-3">
                  <span className="font-mono-num text-[11px] text-[var(--how-text-subtle)]">
                    {course.intendedLevel}
                  </span>
                  <Link
                    to="/courses/$courseSlug"
                    params={{ courseSlug: course.slug }}
                    className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-[12px] border border-[var(--how-border)] px-4 py-2 text-[13px] font-bold text-[var(--how-text)] hover:border-[var(--how-accent)] hover:text-[var(--how-accent)] transition-colors"
                  >
                    Preview
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
