-- Link existing quizzes to all lessons
-- Run this to ensure every lesson has a quiz

-- First, let's see what lessons and quizzes we have
SELECT 
  l.id as lesson_id, 
  l.slug, 
  l.title,
  q.id as quiz_id,
  q.title as quiz_title,
  q.lesson_id as quiz_lesson_id
FROM lessons l
LEFT JOIN quizzes q ON l.id = q.lesson_id
ORDER BY l.order_index;

-- Now update the quiz lesson_id to match the correct lesson
-- Update tech-stack-explained quiz (should be linked to lesson with slug 'tech-stack-explained')
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'tech-stack-explained')
WHERE title = 'Tech Stack Explained Quiz';

-- Update interactive-workshop quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'interactive-workshop')
WHERE title = 'Interactive Workshop Quiz';

-- Update frontend-vs-backend quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'frontend-vs-backend')
WHERE title = 'Frontend vs Backend Quiz';

-- Update backend-basics quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'backend-basics')
WHERE title = 'Backend Basics Quiz';

-- Update nodejs-nextjs quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'nodejs-nextjs')
WHERE title = 'Node.js & Next.js Quiz';

-- Update web2-basics quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'web2-basics')
WHERE title = 'Web2 Basics Quiz';

-- Update frontend-basics quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'frontend-basics')
WHERE title = 'Frontend Basics Quiz';

-- Update web3-basics quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'web3-basics')
WHERE title = 'Web3 Basics Quiz';

-- Update web2-vs-web3 quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'web2-vs-web3')
WHERE title = 'Web2 vs Web3 Quiz';

-- Update database-supabase quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'database-supabase')
WHERE title = 'Database & Supabase Quiz';

-- Update web3-intro quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'web3-intro')
WHERE title = 'Web3 Intro Quiz';

-- Update practical-mini-website quiz
UPDATE quizzes 
SET lesson_id = (SELECT id FROM lessons WHERE slug = 'practical-mini-website')
WHERE title = 'Practical Mini Website Quiz';

-- Verify the updates
SELECT 
  l.id as lesson_id, 
  l.slug, 
  l.title,
  q.id as quiz_id,
  q.title as quiz_title,
  q.lesson_id as quiz_lesson_id
FROM lessons l
LEFT JOIN quizzes q ON l.id = q.lesson_id
ORDER BY l.order_index;
