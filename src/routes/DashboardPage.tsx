import React from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';
import { useLearningData } from '@/features/learning/useCourseData';

export function DashboardPage() {
  const { profile, user } = useAuth();
  const { courses, enrollments, submissions, loading } = useLearningData();

  const enrolledCourses = courses.filter((c) => Boolean(enrollments[c.slug]));
  const availableCourses = courses.filter((c) => !enrollments[c.slug]);

  const getCourseProgress = (courseSlug: string) => {
    const course = courses.find((c) => c.slug === courseSlug);
    if (!course) return { completed: 0, total: 0, pct: 0 };
    const lessons = course.modules.flatMap((m) => m.lessons);
    const total = lessons.length;
    const completed = lessons.filter((l) => submissions[l.slug]?.status === 'submitted').length;
    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, pct };
  };

  return (
    <div className="space-y-10">
      <section className="space-y-2">
        <span className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
          Learning Workspace
        </span>
        <h1 className="text-[32px] sm:text-[40px] font-extrabold leading-[1.1] text-[var(--how-text)]">
          Welcome back{profile?.full_name ? `, ${profile.full_name}` : user?.email ? `, ${user.email.split('@')[0]}` : ''}
        </h1>
        <p className="max-w-2xl text-[16px] text-[var(--how-text-muted)]">
          Never stop asking why. Pick up where you left off or explore a new discipline.
        </p>
      </section>

      {loading ? (
        <div className="grid gap-5 md:grid-cols-2" aria-busy="true" aria-label="Loading your courses">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4 animate-pulse"
            >
              <div className="h-3 w-24 rounded bg-[var(--how-bg-subtle)]" />
              <div className="h-6 w-3/4 rounded bg-[var(--how-bg-subtle)]" />
              <div className="h-4 w-full rounded bg-[var(--how-bg-subtle)]" />
              <div className="h-2 w-full rounded-full bg-[var(--how-bg-subtle)] mt-6" />
              <div className="h-10 w-full rounded-[16px] bg-[var(--how-bg-subtle)]" />
            </div>
          ))}
        </div>
      ) : (
        <>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[22px] font-bold text-[var(--how-text)]">Enrolled Courses</h2>
              <Link to="/catalog" className="text-[14px] font-medium text-[var(--how-accent)] hover:underline">
                Browse all courses
              </Link>
            </div>

            {enrolledCourses.length === 0 ? (
              <div className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6">
                <p className="text-[15px] text-[var(--how-text-muted)]">
                  You are not enrolled in any courses yet.
                </p>
                <Link
                  to="/catalog"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[var(--how-accent)] transition-colors"
                >
                  Explore Course Catalog
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2">
                {enrolledCourses.map((course) => {
                  const prog = getCourseProgress(course.slug);
                  return (
                    <div
                      key={course.slug}
                      className="flex flex-col justify-between rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 font-mono-num text-[12px] text-[var(--how-text-muted)]">
                          <span>{course.modules.length} modules</span>
                          <span>{course.estimatedHours}h</span>
                        </div>
                        <h3 className="mt-2 text-[20px] font-bold text-[var(--how-text)]">
                          {course.title}
                        </h3>
                        <p className="mt-2 text-[14px] leading-relaxed text-[var(--how-text-muted)] line-clamp-2">
                          {course.description}
                        </p>
                      </div>

                      <div className="mt-6 space-y-3">
                        <div className="flex items-center justify-between font-mono-num text-[12px]">
                          <span className="text-[var(--how-text-muted)]">
                            {prog.completed} / {prog.total} assignments
                          </span>
                          <span className="text-[var(--how-accent)]">{prog.pct}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--how-bg-subtle)]">
                          <div
                            className="h-full rounded-full bg-[var(--how-accent)] transition-all duration-300"
                            style={{ width: `${prog.pct}%` }}
                          />
                        </div>
                        <Link
                          to="/courses/$courseSlug"
                          params={{ courseSlug: course.slug }}
                          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-bold text-white hover:bg-[var(--how-accent)] transition-colors"
                        >
                          Continue Learning
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {availableCourses.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-[22px] font-bold text-[var(--how-text)]">Available Courses</h2>
              <div className="grid gap-5 md:grid-cols-2">
                {availableCourses.map((course) => (
                  <div
                    key={course.slug}
                    className="flex flex-col justify-between rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-subtle)] p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono-num text-[12px] text-[var(--how-text-muted)]">
                        <span>{course.modules.length} modules</span>
                        <span>{course.estimatedHours}h</span>
                      </div>
                      <h3 className="mt-2 text-[20px] font-bold text-[var(--how-text)]">
                        {course.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[var(--how-text-muted)] line-clamp-2">
                        {course.description}
                      </p>
                    </div>
                    <Link
                      to="/catalog"
                      className="mt-5 inline-flex items-center gap-2 text-[14px] font-bold text-[var(--how-accent)] hover:underline"
                    >
                      <BookOpen className="h-4 w-4" />
                      View in Catalog
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
