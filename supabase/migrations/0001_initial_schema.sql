-- House of Why: Initial Relational Schema, RLS, and Server-Side Functions

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Courses
CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  short_title TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL,
  learning_outcomes JSONB NOT NULL DEFAULT '[]'::jsonb,
  difficulty_level TEXT NOT NULL,
  estimated_duration TEXT NOT NULL,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Modules
CREATE TABLE IF NOT EXISTS public.modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(course_id, slug)
);

-- 4. Lessons
CREATE TABLE IF NOT EXISTS public.lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  display_order INTEGER NOT NULL DEFAULT 0,
  estimated_reading_minutes INTEGER NOT NULL DEFAULT 15,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(module_id, slug)
);

-- 5. Assignments (1 required assignment per lesson)
CREATE TABLE IF NOT EXISTS public.assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL UNIQUE REFERENCES public.lessons(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL,
  is_required BOOLEAN NOT NULL DEFAULT TRUE,
  response_config JSONB NOT NULL DEFAULT '{}'::jsonb,
  rubric JSONB NOT NULL DEFAULT '[]'::jsonb,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Enrollments
CREATE TABLE IF NOT EXISTS public.enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'completed')),
  completed_at TIMESTAMPTZ,
  UNIQUE(user_id, course_id)
);

-- 7. Assignment Submissions
CREATE TABLE IF NOT EXISTS public.assignment_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  assignment_id UUID NOT NULL REFERENCES public.assignments(id) ON DELETE CASCADE,
  answer TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'submitted')),
  edits_used INTEGER NOT NULL DEFAULT 0 CHECK (edits_used >= 0 AND edits_used <= 2),
  submitted_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  evaluation_status TEXT NOT NULL DEFAULT 'pending_review' CHECK (evaluation_status IN ('pending_review', 'reviewed')),
  score NUMERIC,
  feedback TEXT,
  UNIQUE(user_id, assignment_id)
);

-- 8. Assignment Submission Versions
CREATE TABLE IF NOT EXISTS public.assignment_submission_versions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id UUID NOT NULL REFERENCES public.assignment_submissions(id) ON DELETE CASCADE,
  revision_number INTEGER NOT NULL DEFAULT 0,
  answer_snapshot TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(submission_id, revision_number)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_modules_course_id ON public.modules(course_id, display_order);
CREATE INDEX IF NOT EXISTS idx_lessons_module_id ON public.lessons(module_id, display_order);
CREATE INDEX IF NOT EXISTS idx_enrollments_user_id ON public.enrollments(user_id);
CREATE INDEX IF NOT EXISTS idx_submissions_user_id ON public.assignment_submissions(user_id);
CREATE INDEX IF NOT EXISTS idx_submission_versions_sub_id ON public.assignment_submission_versions(submission_id, revision_number);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignment_submission_versions ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Profiles
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- RLS Policies: Course catalog (read-only for authenticated/anon published)
CREATE POLICY "Anyone can view published courses" ON public.courses
  FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Anyone can view modules of published courses" ON public.modules
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.courses c WHERE c.id = course_id AND c.is_published = TRUE)
  );
CREATE POLICY "Anyone can view published lessons" ON public.lessons
  FOR SELECT USING (is_published = TRUE);
CREATE POLICY "Anyone can view assignments of published lessons" ON public.assignments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.lessons l WHERE l.id = lesson_id AND l.is_published = TRUE)
  );

-- RLS Policies: Enrollments
CREATE POLICY "Users can view own enrollments" ON public.enrollments
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can enroll themselves" ON public.enrollments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies: Assignment Submissions
CREATE POLICY "Users can view own submissions" ON public.assignment_submissions
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own draft submissions" ON public.assignment_submissions
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own draft submissions" ON public.assignment_submissions
  FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- RLS Policies: Submission Versions
CREATE POLICY "Users can view own submission versions" ON public.assignment_submission_versions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.assignment_submissions s
      WHERE s.id = submission_id AND s.user_id = auth.uid()
    )
  );

-- Trigger: Auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function: Submit or edit assignment (enforces 2-edit limit on backend)
CREATE OR REPLACE FUNCTION public.submit_assignment_answer(
  p_assignment_id UUID,
  p_answer TEXT,
  p_is_draft BOOLEAN DEFAULT FALSE
)
RETURNS public.assignment_submissions
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
  v_existing public.assignment_submissions;
  v_result public.assignment_submissions;
  v_trimmed TEXT := TRIM(COALESCE(p_answer, ''));
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF NOT p_is_draft AND LENGTH(v_trimmed) < 10 THEN
    RAISE EXCEPTION 'Please write a complete answer before submitting.';
  END IF;

  SELECT * INTO v_existing
  FROM public.assignment_submissions
  WHERE user_id = v_user_id AND assignment_id = p_assignment_id
  FOR UPDATE;

  IF NOT FOUND THEN
    INSERT INTO public.assignment_submissions (
      user_id, assignment_id, answer, status, edits_used, submitted_at, updated_at
    )
    VALUES (
      v_user_id,
      p_assignment_id,
      p_answer,
      CASE WHEN p_is_draft THEN 'draft' ELSE 'submitted' END,
      0,
      CASE WHEN p_is_draft THEN NULL ELSE NOW() END,
      NOW()
    )
    RETURNING * INTO v_result;

    IF NOT p_is_draft THEN
      INSERT INTO public.assignment_submission_versions (submission_id, revision_number, answer_snapshot)
      VALUES (v_result.id, 0, p_answer);
    END IF;

    RETURN v_result;
  END IF;

  -- If saving a draft on an already-submitted assignment, block overwriting submitted state
  IF p_is_draft THEN
    IF v_existing.status = 'submitted' THEN
      RAISE EXCEPTION 'Cannot save as draft after submission. Use an available edit instead.';
    END IF;
    UPDATE public.assignment_submissions
    SET answer = p_answer, updated_at = NOW()
    WHERE id = v_existing.id
    RETURNING * INTO v_result;
    RETURN v_result;
  END IF;

  -- Submitting for the first time from draft
  IF v_existing.status = 'draft' THEN
    UPDATE public.assignment_submissions
    SET answer = p_answer,
        status = 'submitted',
        edits_used = 0,
        submitted_at = COALESCE(v_existing.submitted_at, NOW()),
        updated_at = NOW()
    WHERE id = v_existing.id
    RETURNING * INTO v_result;

    INSERT INTO public.assignment_submission_versions (submission_id, revision_number, answer_snapshot)
    VALUES (v_result.id, 0, p_answer);

    RETURN v_result;
  END IF;

  -- Editing an already-submitted assignment: enforce max 2 edits
  IF v_existing.edits_used >= 2 THEN
    RAISE EXCEPTION 'Maximum of 2 edits reached for this assignment.';
  END IF;

  UPDATE public.assignment_submissions
  SET answer = p_answer,
      edits_used = v_existing.edits_used + 1,
      updated_at = NOW()
  WHERE id = v_existing.id
  RETURNING * INTO v_result;

  INSERT INTO public.assignment_submission_versions (submission_id, revision_number, answer_snapshot)
  VALUES (v_result.id, v_result.edits_used, p_answer);

  RETURN v_result;
END;
$$;

-- Function: Reset progress for one course
CREATE OR REPLACE FUNCTION public.reset_course_progress(p_course_id UUID)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  DELETE FROM public.assignment_submissions s
  USING public.assignments a, public.lessons l, public.modules m
  WHERE s.assignment_id = a.id
    AND a.lesson_id = l.id
    AND l.module_id = m.id
    AND m.course_id = p_course_id
    AND s.user_id = v_user_id;

  UPDATE public.enrollments
  SET status = 'active', completed_at = NULL
  WHERE user_id = v_user_id AND course_id = p_course_id;
END;
$$;

-- Function: Reset progress for all courses
CREATE OR REPLACE FUNCTION public.reset_all_progress()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id UUID := auth.uid();
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  DELETE FROM public.assignment_submissions
  WHERE user_id = v_user_id;

  UPDATE public.enrollments
  SET status = 'active', completed_at = NULL
  WHERE user_id = v_user_id;
END;
$$;
