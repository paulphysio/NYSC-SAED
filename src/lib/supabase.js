import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper functions for authentication
export const signUp = async (email, password, metadata = {}) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: metadata
    }
  });
  return { data, error };
};

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  return { data, error };
};

export const signInWithMagicLink = async (email) => {
  const { data, error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback`
    }
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  return { user, error };
};

export const getSession = async () => {
  const { data: { session }, error } = await supabase.auth.getSession();
  return { session, error };
};

export const onAuthStateChange = (callback) => {
  return supabase.auth.onAuthStateChange(callback);
};

// Database helper functions
export const getUserProfile = async (userId) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('auth_uid', userId)
    .single();
  return { data, error };
};

export const updateUserProfile = async (userId, updates) => {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('auth_uid', userId);
  return { data, error };
};

export const getLessons = async () => {
  const { data, error } = await supabase
    .from('lessons')
    .select('*')
    .eq('is_published', true)
    .order('order_index');
  return { data, error };
};

export const getLessonBySlug = async (slug) => {
  const { data, error } = await supabase
    .from('lessons')
    .select('*')
    .eq('slug', slug)
    .single();
  return { data, error };
};

export const getQuizByLessonId = async (lessonId) => {
  const { data, error } = await supabase
    .from('quizzes')
    .select('*')
    .eq('lesson_id', lessonId)
    .limit(1) // Get just one quiz if there are multiple
    .single(); // Use single since we're limiting to 1
  return { data, error };
};

export const getQuizById = async (id) => {
  const { data, error } = await supabase
    .from('quizzes')
    .select(`
      *,
      lessons (
        title
      )
    `)
    .eq('id', id)
    .single();
  return { data, error };
};

export const getQuizzes = async () => {
  const { data, error } = await supabase
    .from('quizzes')
    .select(`
      *,
      lessons (
        title
      )
    `)
    .order('id');
  return { data, error };
};

export const getUserProgress = async (userId) => {
  const { data, error } = await supabase
    .from('progress')
    .select(`
      *,
      lessons (
        id,
        slug,
        title,
        duration_minutes
      )
    `)
    .eq('user_id', userId);
  return { data, error };
};

export const updateProgress = async (userId, lessonId, progressData) => {
  const { data, error } = await supabase
    .from('progress')
    .upsert({
      user_id: userId,
      lesson_id: lessonId,
      ...progressData
    })
    .select();
  return { data, error };
};

export const submitQuizAttempt = async (userId, quizId, answers, score, passed) => {
  const { data, error } = await supabase
    .from('quiz_attempts')
    .insert({
      user_id: userId,
      quiz_id: quizId,
      answers,
      score,
      passed
    })
    .select();
  return { data, error };
};

export const getCertificate = async (userId, lessonId) => {
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .eq('user_id', userId)
    .eq('lesson_id', lessonId)
    .single();
  return { data, error };
};

export const createCertificate = async (userId, lessonId) => {
  // Generate unique certificate code
  const certificateCode = `SAED-${Math.random().toString(36).substr(2, 8).toUpperCase()}`;
  
  const { data, error } = await supabase
    .from('certificates')
    .insert({
      user_id: userId,
      lesson_id: lessonId,
      certificate_code: certificateCode
    })
    .select();
  return { data, error };
};

// Admin functions
export const getAllUsers = async () => {
  const { data, error } = await supabase
    .from('users')
    .select('*');
  return { data, error };
};

export const getAllLessons = async () => {
  const { data, error } = await supabase
    .from('lessons')
    .select('*')
    .order('order_index');
  return { data, error };
};

export const createLesson = async (lessonData) => {
  const { data, error } = await supabase
    .from('lessons')
    .insert(lessonData)
    .select();
  return { data, error };
};

export const updateLesson = async (lessonId, lessonData) => {
  const { data, error } = await supabase
    .from('lessons')
    .update(lessonData)
    .eq('id', lessonId)
    .select();
  return { data, error };
};

export const deleteLesson = async (lessonId) => {
  const { error } = await supabase
    .from('lessons')
    .delete()
    .eq('id', lessonId);
  return { error };
};

export const getAnalytics = async () => {
  const { data, error } = await supabase
    .from('analytics')
    .select(`
      event_type,
      count,
      metadata
    `);
  return { data, error };
};
