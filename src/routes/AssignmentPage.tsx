import React, { useEffect, useState } from 'react';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft, CheckCircle2, History } from 'lucide-react';
import { getCourseBySlug } from '@content/index';
import { supabase } from '@/lib/supabase/client';
import { useLearningData } from '@/features/learning/useCourseData';

interface VersionRecord {
  id: string;
  revision_number: number;
  answer_snapshot: string;
  created_at: string;
}

export function AssignmentPage() {
  const { courseSlug, lessonSlug } = useParams({ strict: false }) as {
    courseSlug: string;
    lessonSlug: string;
  };
  const course = getCourseBySlug(courseSlug);
  const { submissions, refresh } = useLearningData();

  const allLessons = course?.modules.flatMap((m) => m.lessons) ?? [];
  const lesson = allLessons.find((l) => l.slug === lessonSlug);
  const existing = submissions[lessonSlug];

  const [answer, setAnswer] = useState('');
  const [versions, setVersions] = useState<VersionRecord[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (existing?.answer) {
      setAnswer(existing.answer);
    }
    if (existing?.id) {
      supabase
        .from('assignment_submission_versions')
        .select('*')
        .eq('submission_id', existing.id)
        .order('revision_number', { ascending: true })
        .then(({ data }) => {
          if (data) setVersions(data as VersionRecord[]);
        });
    }
  }, [existing?.id, existing?.answer]);

  if (!course || !lesson) {
    return <div className="py-12 text-center text-[var(--how-text-muted)]">Assignment not found.</div>;
  }

  const assignment = lesson.assignment;
  const isSubmitted = existing?.status === 'submitted';
  const editsUsed = existing?.edits_used ?? 0;
  const editsRemaining = Math.max(0, 2 - editsUsed);
  const canEdit = !isSubmitted || editsRemaining > 0;

  const handleSave = async (isDraft: boolean) => {
    setError('');
    setSuccessMsg('');
    setSaving(true);
    const { error: err } = await supabase.rpc('submit_assignment_answer', {
      p_assignment_id: lesson.slug,
      p_answer: answer,
      p_is_draft: isDraft,
    });
    setSaving(false);
    if (err) {
      setError(err.message);
      return;
    }
    await refresh();
    setSuccessMsg(
      isDraft
        ? 'Draft saved.'
        : isSubmitted
        ? 'Revision submitted and recorded.'
        : 'Assignment submitted! The next lesson is now unlocked.'
    );
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Link
        to="/courses/$courseSlug/lessons/$lessonSlug"
        params={{ courseSlug: course.slug, lessonSlug: lesson.slug }}
        className="inline-flex items-center gap-2 font-mono-num text-[13px] text-[var(--how-accent)] hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Lesson
      </Link>

      <div className="rounded-[20px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 sm:p-8 space-y-6">
        <div>
          <span className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
            Required Assignment
          </span>
          <h1 className="mt-1 text-[26px] sm:text-[32px] font-extrabold text-[var(--how-text)]">
            {assignment?.title || lesson.title}
          </h1>
          <p className="mt-3 text-[16px] leading-[1.6] text-[var(--how-text)] whitespace-pre-line">
            {assignment?.instructions}
          </p>
        </div>

        {assignment?.rubric && assignment.rubric.length > 0 && (
          <div className="rounded-[12px] border border-[var(--how-border)] bg-[#203B35] p-4 space-y-2">
            <h2 className="font-mono-num text-[12px] uppercase tracking-wider text-[var(--how-accent)]">
              Evaluation Rubric (Self-Review)
            </h2>
            <ul className="space-y-1.5 text-[14px] text-[var(--how-text-muted)]">
              {assignment.rubric.map((r, i) => (
                <li key={i}>
                  <strong className="text-[var(--how-text)]">{r.criterion}:</strong> {r.description}
                </li>
              ))}
            </ul>
          </div>
        )}

        {isSubmitted && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--how-accent)]/40 bg-[#203B35] p-4 text-[13px]">
            <span className="inline-flex items-center gap-2 font-semibold text-[var(--how-accent)]">
              <CheckCircle2 className="h-4 w-4" />
              Submitted
            </span>
            <span className="font-mono-num text-[var(--how-text-muted)]">
              Edits remaining: {editsRemaining} of 2
            </span>
          </div>
        )}

        {error && (
          <div role="alert" className="rounded-[12px] border border-red-400/40 bg-red-950/40 p-3 text-[13px] text-red-200">
            {error}
          </div>
        )}
        {successMsg && (
          <div role="status" aria-live="polite" className="rounded-[12px] border border-[var(--how-accent)]/40 bg-[#203B35] p-3 text-[13px] text-[var(--how-accent)]">
            {successMsg}
          </div>
        )}

        <div className="space-y-2">
          <label htmlFor="assignment-answer" className="block text-[14px] font-semibold text-[var(--how-text)]">
            Your Response
          </label>
          <textarea
            id="assignment-answer"
            rows={10}
            disabled={!canEdit || saving}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Write your independent analysis, draft, or solution here..."
            className="w-full rounded-[12px] border border-[var(--how-border)] bg-[#203B35] p-4 text-[15px] leading-[1.6] text-[var(--how-text)] disabled:opacity-60"
          />
          <div className="flex items-center justify-between font-mono-num text-[12px] text-[var(--how-text-subtle)]">
            <span>{answer.trim().length < 10 ? 'Minimum 10 characters required to submit' : 'Ready to submit'}</span>
            <span>{answer.trim() ? answer.trim().split(/\s+/).length : 0} words · {answer.length} chars</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!isSubmitted && (
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave(true)}
              className="rounded-[16px] border border-[var(--how-border)] px-5 py-2.5 text-[14px] font-bold text-[var(--how-text)] hover:border-[var(--how-border-strong)] disabled:opacity-60"
            >
              Save Draft
            </button>
          )}
          {canEdit ? (
            <button
              type="button"
              disabled={saving || answer.trim().length < 10}
              onClick={() => handleSave(false)}
              className="min-h-[44px] rounded-[16px] bg-[var(--how-accent)] px-6 py-2.5 text-[14px] font-bold text-[#203B35] hover:bg-[var(--how-accent-hover)] disabled:opacity-60"
            >
              {saving ? 'Submitting...' : isSubmitted ? 'Submit Revision' : 'Submit Assignment'}
            </button>
          ) : (
            <span className="font-mono-num text-[13px] text-[var(--how-text-muted)]">
              Maximum of 2 edits reached.
            </span>
          )}
        </div>
      </div>

      {versions.length > 0 && (
        <div className="rounded-[16px] border border-[var(--how-border)] bg-[var(--how-bg-elevated)] p-6 space-y-4">
          <div className="flex items-center gap-2 font-mono-num text-[13px] text-[var(--how-accent)]">
            <History className="h-4 w-4" />
            <span>Submission History ({versions.length} versions)</span>
          </div>
          <div className="space-y-3">
            {versions.map((v) => (
              <div key={v.id} className="rounded-[12px] border border-[var(--how-border)] bg-[#203B35] p-4">
                <div className="font-mono-num text-[11px] text-[var(--how-text-muted)]">
                  {v.revision_number === 0 ? 'Initial Submission' : `Revision ${v.revision_number}`} ·{' '}
                  {new Date(v.created_at).toLocaleString()}
                </div>
                <p className="mt-2 text-[14px] text-[var(--how-text)] whitespace-pre-line">
                  {v.answer_snapshot}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
