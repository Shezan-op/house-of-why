import React from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowRight, CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { getCourseBySlug } from '@content/index';
import { useLearningData } from '@/features/learning/useCourseData';

export function CourseOverviewPage() {
  const { courseSlug } = useParams({ strict: false }) as { courseSlug: string };
  const course = getCourseBySlug(courseSlug);
  const { submissions } = useLearningData();

  if (!course) {
    return <div className="py-12 text-center text-[var(--how-text-muted)]">Course not found.</div>;
  }

  const allLessons = course.modules.flatMap((m) => m.lessons);
  const completedCount = allLessons.filter((l) => submissions[l.slug]?.status === 'submitted').length;
  const coursePct = allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;

  // Determine first unlocked incomplete lesson
  let firstIncompleteSlug = allLessons[0]?.slug;
  for (const lesson of allLessons) {
    if (submissions[lesson.slug]?.status !== 'submitted') {
      firstIncompleteSlug = lesson.slug;
      break;
    }
  }

  let runningIndex = 0;

  return (
    <div className="space-y-8">
      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8">
        <span className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
          Course Overview
        </span>
        <h1 className="mt-2 text-[28px] sm:text-[36px] font-extrabold leading-[1.15] text-[var(--how-text)]">
          {course.title}
        </h1>
        <p className="mt-3 max-w-3xl text-[16px] leading-[1.6] text-[var(--how-text-muted)]">
          {course.description}
        </p>

        <div className="mt-6 space-y-2">
          <div className="flex items-center justify-between font-mono-num text-[13px]">
            <span className="text-[var(--how-text-muted)]">
              Course Progress: {completedCount} / {allLessons.length} required assignments
            </span>
            <span className="text-[var(--how-accent)] font-bold">{coursePct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--how-bg-subtle)]">
            <div
              className="h-full rounded-full bg-[var(--how-accent)] transition-all duration-300"
              style={{ width: `${coursePct}%` }}
            />
          </div>
        </div>

        {firstIncompleteSlug && (
          <Link
            to="/courses/$courseSlug/lessons/$lessonSlug"
            params={{ courseSlug: course.slug, lessonSlug: firstIncompleteSlug }}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-[14px] font-bold text-white hover:bg-[var(--how-accent)] transition-colors"
          >
            Continue Learning
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      <section className="space-y-4">
        <h2 className="text-[22px] font-bold text-[var(--how-text)]">Modules & Lessons</h2>
        <div className="space-y-4">
          {course.modules.map((mod, mIdx) => {
            const modCompleted = mod.lessons.filter(
              (l) => submissions[l.slug]?.status === 'submitted'
            ).length;
            const modPct =
              mod.lessons.length > 0 ? Math.round((modCompleted / mod.lessons.length) * 100) : 0;

            return (
              <div
                key={mod.slug}
                className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono-num text-[12px] text-[var(--how-accent)]">
                      MODULE {String(mIdx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="text-[19px] font-bold text-[var(--how-text)]">{mod.title}</h3>
                  </div>
                  <div className="font-mono-num text-[12px] text-[var(--how-text-muted)]">
                    {modCompleted}/{mod.lessons.length} ({modPct}%)
                  </div>
                </div>

                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--how-bg-subtle)]">
                  <div
                    className="h-full rounded-full bg-[var(--how-accent)] transition-all duration-300"
                    style={{ width: `${modPct}%` }}
                  />
                </div>

                <ul className="mt-4 divide-y divide-[var(--how-border)]">
                  {mod.lessons.map((lesson) => {
                    const idx = runningIndex++;
                    const isCompleted = submissions[lesson.slug]?.status === 'submitted';
                    const prevLesson = idx > 0 ? allLessons[idx - 1] : null;
                    const isUnlocked =
                      idx === 0 || (prevLesson ? submissions[prevLesson.slug]?.status === 'submitted' : false);

                    return (
                      <li key={lesson.slug} className="py-3 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          {isCompleted ? (
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--how-accent)]" />
                          ) : isUnlocked ? (
                            <PlayCircle className="h-5 w-5 shrink-0 text-[var(--how-text)]" />
                          ) : (
                            <Lock className="h-5 w-5 shrink-0 text-[var(--how-text-subtle)]" />
                          )}
                          <div>
                            <div className="text-[15px] font-medium text-[var(--how-text)]">
                              {lesson.title}
                            </div>
                            <div className="font-mono-num text-[11px] text-[var(--how-text-subtle)]">
                              {isCompleted ? 'Completed' : isUnlocked ? 'Available' : 'Locked — complete previous assignment'}
                            </div>
                          </div>
                        </div>

                        {isUnlocked && (
                          <Link
                            to="/courses/$courseSlug/lessons/$lessonSlug"
                            params={{ courseSlug: course.slug, lessonSlug: lesson.slug }}
                            className="shrink-0 rounded-[12px] border border-[var(--how-border)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--how-text)] hover:border-[var(--how-accent)] hover:text-[var(--how-accent)] transition-colors"
                          >
                            {isCompleted ? 'Review' : 'Start'}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
