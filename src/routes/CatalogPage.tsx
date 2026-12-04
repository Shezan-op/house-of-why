import React, { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/features/auth/AuthContext';
import { useLearningData } from '@/features/learning/useCourseData';

export function CatalogPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { courses, enrollments, submissions, refresh } = useLearningData();
  const [enrollingSlug, setEnrollingSlug] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleEnroll = async (courseSlug: string) => {
    if (!user) return;
    setError('');
    setEnrollingSlug(courseSlug);
    const { error: err } = await supabase.from('enrollments').insert({
      user_id: user.id,
      course_id: courseSlug,
      status: 'active',
    });
    setEnrollingSlug(null);
    if (err && !err.message.includes('duplicate')) {
      setError(err.message);
      return;
    }
    await refresh();
    navigate({ to: '/courses/$courseSlug', params: { courseSlug } });
  };

  return (
    <div className="space-y-8">
      <div>
        <span className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
          Curriculum
        </span>
        <h1 className="mt-1 text-[32px] sm:text-[40px] font-extrabold text-[var(--how-text)]">
          Course Catalog
        </h1>
        <p className="mt-2 max-w-2xl text-[16px] text-[var(--how-text-muted)]">
          All four House of Why mastery programmes are free and self-paced. Enroll in any course to begin.
        </p>
      </div>

      {error && (
        <div role="alert" className="rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">
          {error}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {courses.map((course) => {
          const isEnrolled = Boolean(enrollments[course.slug]);
          const lessons = course.modules.flatMap((m) => m.lessons);
          const completed = lessons.filter((l) => submissions[l.slug]?.status === 'submitted').length;
          const pct = lessons.length > 0 ? Math.round((completed / lessons.length) * 100) : 0;

          return (
            <div
              key={course.slug}
              className="flex flex-col justify-between rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-num text-[12px] text-[var(--how-text-muted)]">
                  <span>{course.modules.length} modules · {lessons.length} lessons</span>
                  <span>{course.estimatedHours} hours</span>
                </div>
                <h2 className="mt-3 text-[22px] font-bold leading-[1.2] text-[var(--how-text)]">
                  {course.title}
                </h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--how-text-muted)]">
                  {course.description}
                </p>
                <div className="mt-4">
                  <span className="inline-block rounded-[8px] border border-[var(--how-border)] px-2.5 py-1 font-mono-num text-[11px] text-[var(--how-text-muted)]">
                    {course.intendedLevel}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--how-border)]">
                {isEnrolled ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between font-mono-num text-[12px]">
                      <span className="inline-flex items-center gap-1.5 text-[var(--how-accent)]">
                        <CheckCircle2 className="h-4 w-4" />
                        Enrolled
                      </span>
                      <span>{pct}% complete</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate({ to: '/courses/$courseSlug', params: { courseSlug: course.slug } })}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-[16px] bg-[var(--how-accent)] px-5 py-2.5 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] transition-colors"
                    >
                      Open Course
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={enrollingSlug === course.slug}
                    onClick={() => handleEnroll(course.slug)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[16px] bg-[var(--how-accent)] px-5 py-2.5 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] disabled:opacity-60 transition-colors"
                  >
                    {enrollingSlug === course.slug ? 'Enrolling...' : 'Enroll for Free'}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
