import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getLessonBySlug, getQuizByLessonId } from "@/lib/supabase";

export default async function LessonPage({ params }) {
  const { slug } = await params;
  const { data: lesson, error: lessonError } = await getLessonBySlug(slug);
  
  // Get quiz for this lesson with better error handling
  let quiz = null;
  let quizError = null;
  
  if (lesson?.id) {
    const quizResult = await getQuizByLessonId(lesson.id);
    quiz = quizResult.data;
    quizError = quizResult.error;
  }

  // Debug logging
  console.log('Lesson slug:', slug);
  console.log('Lesson ID:', lesson?.id);
  console.log('Lesson title:', lesson?.title);
  console.log('Quiz data:', quiz);
  console.log('Quiz error:', quizError);

  if (lessonError || !lesson) {
    console.error('Error fetching lesson:', lessonError);
    notFound();
  }

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-lg-10 mx-auto">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/lessons">Lessons</Link>
              </li>
              <li className="breadcrumb-item active">{lesson.title}</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="row">
        {/* Main Content */}
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              {/* Lesson Header */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <h1 className="display-6 fw-bold mb-0">{lesson.title}</h1>
                  <span className="badge bg-primary">
                    {lesson.duration_minutes} minutes
                  </span>
                </div>
                
                {/* Learning Objectives */}
                <div className="alert alert-info">
                  <h6 className="alert-heading">Learning Objectives:</h6>
                  <ul className="mb-0">
                    {lesson.learning_objectives.map((objective, index) => (
                      <li key={index}>{objective}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Lesson Content */}
              <div className="lesson-content">
                {lesson.content.split('\n').map((paragraph, index) => {
                  if (paragraph.startsWith('# ')) {
                    return <h2 key={index} className="h3 mt-4 mb-3">{paragraph.substring(2)}</h2>;
                  } else if (paragraph.startsWith('## ')) {
                    return <h3 key={index} className="h4 mt-3 mb-2">{paragraph.substring(3)}</h3>;
                  } else if (paragraph.startsWith('### ')) {
                    return <h4 key={index} className="h5 mt-3 mb-2">{paragraph.substring(4)}</h4>;
                  } else if (paragraph.startsWith('- **')) {
                    return <li key={index} className="mb-2">{paragraph.substring(2).replace('**', '').replace('**', '')}</li>;
                  } else if (paragraph.startsWith('- ')) {
                    return <li key={index} className="mb-2">{paragraph.substring(2)}</li>;
                  } else if (paragraph.startsWith('1. ')) {
                    return <li key={index} className="mb-2">{paragraph.substring(3)}</li>;
                  } else if (paragraph.startsWith('2. ')) {
                    return <li key={index} className="mb-2">{paragraph.substring(3)}</li>;
                  } else if (paragraph.startsWith('3. ')) {
                    return <li key={index} className="mb-2">{paragraph.substring(3)}</li>;
                  } else if (paragraph.startsWith('4. ')) {
                    return <li key={index} className="mb-2">{paragraph.substring(3)}</li>;
                  } else if (paragraph.startsWith('5. ')) {
                    return <li key={index} className="mb-2">{paragraph.substring(3)}</li>;
                  } else if (paragraph.trim() === '') {
                    return <br key={index} />;
                  } else {
                    return <p key={index} className="mb-3">{paragraph}</p>;
                  }
                })}
              </div>

              {/* Interactive Demo Section */}
              {(slug === 'how-internet-works') && (
                <div className="mt-5 p-4 bg-light rounded">
                  <h4 className="mb-3">🔍 Interactive Demo</h4>
                  <p className="mb-3">Try this live demo right now:</p>
                  <div className="bg-white p-3 rounded border">
                    <ol>
                      <li>Press <kbd>F12</kbd> or right-click and select "Inspect"</li>
                      <li>Click on the "Network" tab</li>
                      <li>Type <code>example.com</code> in your browser and visit it</li>
                      <li>Watch the requests appear in the Network tab!</li>
                    </ol>
                  </div>
                </div>
              )}

              {/* Navigation */}
              <div className="d-flex justify-content-between mt-5">
                <button className="btn btn-outline-secondary" disabled>
                  ← Previous Lesson
                </button>
                <div className="d-flex gap-2">
                  {quiz && quiz.id ? (
                    <Link href={`/quizzes/${quiz.id}`} className="btn btn-primary">
                      Take Quiz
                    </Link>
                  ) : (
                    <button className="btn btn-primary" disabled>
                      Quiz Coming Soon
                    </button>
                  )}
                  <Link href="/lessons" className="btn btn-outline-primary">
                    All Lessons
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          {/* Progress Card */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">Your Progress</h5>
              <div className="progress mb-3">
                <div className="progress-bar" role="progressbar" style={{width: "25%"}}></div>
              </div>
              <p className="mb-0">Lesson {lesson.order_index} of 8 completed</p>
            </div>
          </div>

          {/* Speaker Notes */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">📝 Speaker Notes</h5>
              <p className="small text-muted">{lesson.speakerNotes}</p>
              <button className="btn btn-outline-primary btn-sm">
                Download Full Notes
              </button>
            </div>
          </div>

          {/* Resources */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">📚 Resources</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a href="#" className="text-decoration-none">
                    📄 Printable Handout
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-decoration-none">
                    🎥 Video Tutorial
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-decoration-none">
                    🔗 Additional Reading
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Timer */}
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h5 className="card-title">⏱️ Session Timer</h5>
              <div className="display-6 text-primary" id="timer">
                {lesson.duration_minutes}:00
              </div>
              <div className="mt-3">
                <button className="btn btn-success btn-sm me-2">Start</button>
                <button className="btn btn-warning btn-sm me-2">Pause</button>
                <button className="btn btn-secondary btn-sm">Reset</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
