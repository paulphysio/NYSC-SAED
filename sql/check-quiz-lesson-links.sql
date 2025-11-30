-- Check actual lesson IDs and quiz lesson_id values
-- Run this to see the mismatch

-- Show all lessons with their IDs
SELECT 
  id as lesson_id,
  slug,
  title,
  order_index
FROM lessons 
ORDER BY order_index;

-- Show all quizzes with their lesson_id values
SELECT 
  id as quiz_id,
  title as quiz_title,
  lesson_id as quiz_lesson_id
FROM quizzes;

-- Show which lessons have quizzes
SELECT 
  l.id as lesson_id,
  l.slug,
  l.title,
  q.id as quiz_id,
  q.title as quiz_title,
  CASE 
    WHEN q.id IS NOT NULL THEN 'HAS QUIZ'
    ELSE 'NO QUIZ'
  END as status
FROM lessons l
LEFT JOIN quizzes q ON l.id = q.lesson_id
ORDER BY l.order_index;

-- If you see mismatches, run this to fix them:
-- This updates each quiz to point to the correct lesson ID

-- First, let's get the actual lesson IDs for each slug
-- Then update the quizzes accordingly

-- Example updates (you'll need to use the actual IDs from the first query):
-- UPDATE quizzes SET lesson_id = 'ACTUAL_LESSON_ID_HERE' WHERE title = 'Quiz Title Here';
