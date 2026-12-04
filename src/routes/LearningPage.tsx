import React, { useState } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Lock, PlayCircle } from 'lucide-react';
import { getCourseBySlug } from '@content/index';
import { LessonRenderer } from '@/components/lessons/LessonRenderer';
import { Drawer } from '@/components/ui/Drawer';
import { useLearningData } from '@/features/learning/useCourseData';

export function LearningPage() {
  const { courseSlug, lessonSlug } = useParams({ strict: false }) as {
    courseSlug: string;
    lessonSlug: string;
  };
  const course = getCourseBySlug(courseSlug);
  const { submissions, loading } = useLearningData();
  const [drawerOpen, setDrawerOpen] = useState(false);

  if (!course) {
    return <div className="py-12 text-center text-[var(--how-text-muted)]">Course not found.</div>;
  }

  const allLessons = course.modules.flatMap((m) => m.lessons);
  const lessonIndex = allLessons.findIndex((l) => l.slug === lessonSlug);
  const lesson = lessonIndex >= 0 ? allLessons[lessonIndex] : null;

  if (!lesson) {
    return <div className="py-12 text-center text-[var(--how-text-muted)]">Lesson not found.</div>;
  }

  const prevLesson = lessonIndex > 0 ? allLessons[lessonIndex - 1] : null;
  const isUnlocked =
    lessonIndex === 0 || (prevLesson ? submissions[prevLesson.slug]?.status === 'submitted' : false);

  if (!loading && !isUnlocked) {
    return (
      <div className="mx-auto max-w-xl rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-8 text-center">
        <Lock className="mx-auto h-10 w-10 text-[var(--how-accent)]" />
        <h1 className="mt-4 text-[24px] font-bold text-[var(--how-text)]">Lesson Locked</h1>
        <p className="mt-2 text-[15px] text-[var(--how-text-muted)]">
          Complete the required assignment in the previous lesson before accessing this lesson.
        </p>
        <Link
          to="/courses/$courseSlug"
          params={{ courseSlug: course.slug }}
          className="mt-6 inline-flex items-center gap-2 rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35]"
        >
          Back to Course Overview
        </Link>
      </div>
    );
  }

  const isCompleted = submissions[lesson.slug]?.status === 'submitted';
  const nextLesson = lessonIndex < allLessons.length - 1 ? allLessons[lessonIndex + 1] : null;
  const isNextUnlocked = nextLesson ? isCompleted : false;

  const sidebarContent = (
    <div className="space-y-5">
      <div>
        <Link
          to="/courses/$courseSlug"
          params={{ courseSlug: course.slug }}
          className="font-mono-num text-[12px] text-[var(--how-accent)] hover:underline"
        >
          ← Course Overview
        </Link>
        <h2 className="mt-2 text-[16px] font-bold text-[var(--how-text)]">{course.title}</h2>
      </div>
      <div className="space-y-4">
        {course.modules.map((mod, mIdx) => (
          <div key={mod.slug} className="space-y-1.5 min-w-0">
            <div className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--how-text-subtle)] break-words">
              Module {mIdx + 1}: {mod.title}
            </div>
            <ul className="space-y-1">
              {mod.lessons.map((l) => {
                const idx = allLessons.findIndex((x) => x.slug === l.slug);
                const prev = idx > 0 ? allLessons[idx - 1] : null;
                const unlocked = idx === 0 || (prev ? submissions[prev.slug]?.status === 'submitted' : false);
                const done = submissions[l.slug]?.status === 'submitted';
                const current = l.slug === lesson.slug;

                return (
                  <li key={l.slug} className="min-w-0">
                    {unlocked ? (
                      <Link
                        to="/courses/$courseSlug/lessons/$lessonSlug"
                        params={{ courseSlug: course.slug, lessonSlug: l.slug }}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex min-h-[44px] items-start gap-2.5 rounded-[10px] px-3 py-2.5 text-[13px] leading-snug transition-colors ${
                          current
                            ? 'bg-[#203B35] text-[var(--how-accent)] font-semibold'
                            : 'text-[var(--how-text-muted)] hover:text-[var(--how-text)]'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--how-accent)]" />
                        ) : (
                          <PlayCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        )}
                        <span className="min-w-0 break-words">{l.title}</span>
                      </Link>
                    ) : (
                      <div className="flex min-h-[40px] items-start gap-2.5 px-3 py-2 text-[13px] leading-snug text-[var(--how-text-subtle)] opacity-60">
                        <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span className="min-w-0 break-words">{l.title}</span>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      {/* Mobile Drawer navigation */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex min-h-[44px] w-full items-center justify-between rounded-[12px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] px-4 py-3 text-[14px] font-semibold text-[var(--how-text)]"
        >
          <span>Course Navigation</span>
          <ChevronDown className="h-4 w-4 text-[var(--how-accent)]" />
        </button>
        <Drawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          title="Course Navigation"
          side="left"
          size="md"
        >
          {sidebarContent}
        </Drawer>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block">
        <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-5">
          {sidebarContent}
        </div>
      </aside>

      {/* Main lesson reading area */}
      <div className="min-w-0 max-w-3xl space-y-8">
        <header className="space-y-2 border-b border-[var(--how-border)] pb-6">
          <div className="font-mono-num text-[12px] text-[var(--how-accent)]">
            LESSON {String(lessonIndex + 1).padStart(2, '0')} OF {String(allLessons.length).padStart(2, '0')}
          </div>
          <h1 className="text-[28px] sm:text-[36px] font-extrabold leading-[1.15] text-[var(--how-text)]">
            {lesson.title}
          </h1>
          {'subtitle' in lesson && typeof (lesson as { subtitle?: string }).subtitle === 'string' && (
            <p className="text-[16px] text-[var(--how-text-muted)]">{(lesson as { subtitle?: string }).subtitle}</p>
          )}
        </header>

        <LessonRenderer lesson={lesson} />

        <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
                Required Assignment
              </span>
              <h3 className="mt-1 text-[20px] font-bold text-[var(--how-text)]">
                {lesson.assignment?.title || 'Lesson Assignment'}
              </h3>
              <p className="mt-1 text-[14px] text-[var(--how-text-muted)]">
                {isCompleted
                  ? 'You have submitted this assignment. You can review your submission or use a remaining edit.'
                  : 'Complete this assignment to unlock the next lesson.'}
              </p>
            </div>
            <Link
              to="/courses/$courseSlug/lessons/$lessonSlug/assignment"
              params={{ courseSlug: course.slug, lessonSlug: lesson.slug }}
              className="inline-flex items-center gap-2 rounded-[16px] bg-[var(--how-accent)] px-6 py-3 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] transition-colors"
            >
              {isCompleted ? 'View Submission' : 'Complete Assignment'}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {prevLesson ? (
            <Link
              to="/courses/$courseSlug/lessons/$lessonSlug"
              params={{ courseSlug: course.slug, lessonSlug: prevLesson.slug }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[var(--how-border)] px-4 py-2 text-[13px] font-semibold text-[var(--how-text-muted)] hover:border-[var(--how-border-strong)] hover:text-[var(--how-text)]"
            >
              ← Previous: {prevLesson.title}
            </Link>
          ) : (
            <span />
          )}
          {nextLesson && isNextUnlocked && (
            <Link
              to="/courses/$courseSlug/lessons/$lessonSlug"
              params={{ courseSlug: course.slug, lessonSlug: nextLesson.slug }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border border-[var(--how-accent)]/50 px-4 py-2 text-[13px] font-semibold text-[var(--how-accent)] hover:bg-[var(--how-bg-elevated)]"
            >
              Next: {nextLesson.title} →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
