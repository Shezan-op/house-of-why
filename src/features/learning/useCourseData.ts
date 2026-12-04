import { useCallback, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';
import { useAuth } from '@/features/auth/AuthContext';
import { ALL_COURSES } from '@content/index';

export interface EnrollmentRecord {
  id: string;
  course_id: string;
  status: 'active' | 'completed';
  enrolled_at: string;
}

export interface SubmissionRecord {
  id: string;
  assignment_id: string;
  answer: string;
  status: 'draft' | 'submitted';
  edits_used: number;
  submitted_at: string | null;
  updated_at: string;
  evaluation_status: 'pending_review' | 'reviewed';
  score: number | null;
  feedback: string | null;
}

export function useLearningData() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState<Record<string, EnrollmentRecord>>({});
  const [submissions, setSubmissions] = useState<Record<string, SubmissionRecord>>({});
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user || !isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    setLoading(true);
    const [enrRes, subRes] = await Promise.all([
      supabase.from('enrollments').select('*').eq('user_id', user.id),
      supabase.from('assignment_submissions').select('*').eq('user_id', user.id),
    ]);

    const enrMap: Record<string, EnrollmentRecord> = {};
    (enrRes.data ?? []).forEach((e: EnrollmentRecord) => {
      enrMap[e.course_id] = e;
    });
    setEnrollments(enrMap);

    const subMap: Record<string, SubmissionRecord> = {};
    (subRes.data ?? []).forEach((s: SubmissionRecord) => {
      subMap[s.assignment_id] = s;
    });
    setSubmissions(subMap);
    setLoading(false);
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    courses: ALL_COURSES,
    enrollments,
    submissions,
    loading,
    refresh,
  };
}
