-- ===========================================================
-- SAED EDUCATIONAL PLATFORM — FULL DATABASE SCHEMA (FIXED)
-- ===========================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- -----------------------------------------------------------
-- USERS TABLE (maps to Supabase Auth)
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  auth_uid text UNIQUE,        -- Supabase auth.users.id (UUID but stored as TEXT)
  name text,
  email text,
  role text DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- -----------------------------------------------------------
-- LESSONS TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  summary text,
  content text,        -- markdown content
  duration_minutes int DEFAULT 30,
  order_index int DEFAULT 0,
  speaker_notes text,
  learning_objectives text[], -- array of strings
  is_published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- -----------------------------------------------------------
-- MODULES TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.modules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  order_index int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- -----------------------------------------------------------
-- LESSON-MODULE RELATIONSHIP
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lesson_modules (
  lesson_id uuid REFERENCES public.lessons(id) ON DELETE CASCADE,
  module_id uuid REFERENCES public.modules(id) ON DELETE CASCADE,
  PRIMARY KEY (lesson_id, module_id)
);

-- -----------------------------------------------------------
-- QUIZZES TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.quizzes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id uuid REFERENCES public.lessons(id) ON DELETE CASCADE,
  title text,
  questions jsonb,    -- [{ question, choices[], correctAnswer, explanation }]
  passing_score int DEFAULT 70,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- -----------------------------------------------------------
-- USER PROGRESS TRACKING
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.users(id) ON DELETE CASCADE,
  lesson_id uuid REFERENCES public.lessons(id) ON DELETE CASCADE,
  completed boolean DEFAULT false,
  score int,
  started_at timestamptz DEFAULT now(),
  completed_at timestamptz,
  UNIQUE(user_id, lesson_id)
);

-- -----------------------------------------------------------
-- QUIZ ATTEMPTS
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.users(id) ON DELETE CASCADE,
  quiz_id uuid REFERENCES public.quizzes(id) ON DELETE CASCADE,
  answers jsonb,    -- user answers
  score int,
  passed boolean DEFAULT false,
  attempt_number int DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

-- -----------------------------------------------------------
-- CERTIFICATES TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.users(id) ON DELETE CASCADE,
  lesson_id uuid REFERENCES public.lessons(id) ON DELETE CASCADE,
  certificate_code text UNIQUE NOT NULL,
  issued_at timestamptz DEFAULT now(),
  pdf_url text
);

-- -----------------------------------------------------------
-- ANALYTICS TABLE
-- -----------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.users(id) ON DELETE SET NULL,
  event_type text NOT NULL,
  lesson_id uuid REFERENCES public.lessons(id) ON DELETE SET NULL,
  metadata jsonb,
  created_at timestamptz DEFAULT now()
);

-- -----------------------------------------------------------
-- INDEXES
-- -----------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_users_auth_uid ON public.users(auth_uid);
CREATE INDEX IF NOT EXISTS idx_lessons_slug ON public.lessons(slug);
CREATE INDEX IF NOT EXISTS idx_lessons_order ON public.lessons(order_index);
CREATE INDEX IF NOT EXISTS idx_progress_user ON public.progress(user_id);
CREATE INDEX IF NOT EXISTS idx_progress_lesson ON public.progress(lesson_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user ON public.quiz_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_quiz ON public.quiz_attempts(quiz_id);
CREATE INDEX IF NOT EXISTS idx_analytics_event ON public.analytics(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_created ON public.analytics(created_at);

-- -----------------------------------------------------------
-- ENABLE RLS
-- -----------------------------------------------------------
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics ENABLE ROW LEVEL SECURITY;

-- ===========================================================
-- RLS POLICIES (FULLY FIXED — USING auth.uid()::text)
-- ===========================================================

-- -----------------------------------------------------------
-- USERS
-- -----------------------------------------------------------
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth_uid = auth.uid()::text OR role = 'admin');

CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth_uid = auth.uid()::text);

CREATE POLICY "Admins can insert users" ON public.users
  FOR INSERT WITH CHECK (role = 'admin');

-- -----------------------------------------------------------
-- LESSONS
-- -----------------------------------------------------------
CREATE POLICY "Lessons are publicly readable" ON public.lessons
  FOR SELECT USING (is_published = true);

CREATE POLICY "Admins manage lessons" ON public.lessons
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE auth_uid = auth.uid()::text AND role = 'admin'
    )
  );

-- -----------------------------------------------------------
-- MODULES
-- -----------------------------------------------------------
CREATE POLICY "Modules are publicly readable" ON public.modules
  FOR SELECT USING (true);

CREATE POLICY "Admins manage modules" ON public.modules
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE auth_uid = auth.uid()::text AND role = 'admin'
    )
  );

-- -----------------------------------------------------------
-- QUIZZES
-- -----------------------------------------------------------
CREATE POLICY "Quizzes are publicly readable" ON public.quizzes
  FOR SELECT USING (true);

CREATE POLICY "Admins manage quizzes" ON public.quizzes
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE auth_uid = auth.uid()::text AND role = 'admin'
    )
  );

-- -----------------------------------------------------------
-- PROGRESS
-- -----------------------------------------------------------
CREATE POLICY "Users can view own progress" ON public.progress
  FOR SELECT USING (
    user_id = (SELECT id FROM public.users WHERE auth_uid = auth.uid()::text)
  );

CREATE POLICY "Users insert own progress" ON public.progress
  FOR INSERT WITH CHECK (
    user_id = (SELECT id FROM public.users WHERE auth_uid = auth.uid()::text)
  );

CREATE POLICY "Users update own progress" ON public.progress
  FOR UPDATE USING (
    user_id = (SELECT id FROM public.users WHERE auth_uid = auth.uid()::text)
  );

-- -----------------------------------------------------------
-- QUIZ ATTEMPTS
-- -----------------------------------------------------------
CREATE POLICY "Users view own attempts" ON public.quiz_attempts
  FOR SELECT USING (
    user_id = (SELECT id FROM public.users WHERE auth_uid = auth.uid()::text)
  );

CREATE POLICY "Users insert attempts" ON public.quiz_attempts
  FOR INSERT WITH CHECK (
    user_id = (SELECT id FROM public.users WHERE auth_uid = auth.uid()::text)
  );

-- -----------------------------------------------------------
-- CERTIFICATES
-- -----------------------------------------------------------
CREATE POLICY "Users view own certificates" ON public.certificates
  FOR SELECT USING (
    user_id = (SELECT id FROM public.users WHERE auth_uid = auth.uid()::text)
  );

-- -----------------------------------------------------------
-- ANALYTICS
-- -----------------------------------------------------------
CREATE POLICY "Users insert analytics" ON public.analytics
  FOR INSERT WITH CHECK (
    user_id = (SELECT id FROM public.users WHERE auth_uid = auth.uid()::text)
  );

CREATE POLICY "Admins can view analytics" ON public.analytics
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users
      WHERE auth_uid = auth.uid()::text AND role = 'admin'
    )
  );

-- ===========================================================
-- FUNCTIONS & TRIGGERS
-- ===========================================================

-- -----------------------------------------------------------
-- CREATE USER PROFILE ON SIGNUP
-- -----------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (auth_uid, email, name)
  VALUES (
    NEW.id::text,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- -----------------------------------------------------------
-- GENERATE UNIQUE CERTIFICATE CODE
-- -----------------------------------------------------------
CREATE OR REPLACE FUNCTION public.generate_certificate_code()
RETURNS TEXT AS $$
DECLARE
  code TEXT;
  exists BOOLEAN;
BEGIN
  LOOP
    code := 'SAED-' || upper(substring(encode(gen_random_bytes(16), 'hex'), 1, 8));
    SELECT EXISTS(SELECT 1 FROM public.certificates WHERE certificate_code = code)
    INTO exists;
    IF NOT exists THEN EXIT; END IF;
  END LOOP;

  RETURN code;
END;
$$ LANGUAGE plpgsql;

-- -----------------------------------------------------------
-- MANUALLY SET FIRST ADMIN
-- -----------------------------------------------------------
-- Run manually after first signup:
-- UPDATE public.users SET role = 'admin' WHERE email = 'myemail@example.com';
