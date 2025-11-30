import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getQuizById } from "@/lib/supabase";
import QuizClient from "@/components/Quiz/QuizClient";

export default async function QuizPage({ params }) {
  const { id } = await params;
  const { data: quiz, error } = await getQuizById(id);

  if (error || !quiz) {
    console.error('Error fetching quiz:', error);
    notFound();
  }

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-lg-8 mx-auto">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/quizzes">Quizzes</Link>
              </li>
              <li className="breadcrumb-item active">{quiz.title}</li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="row">
        {/* Main Quiz Area */}
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              {/* Quiz Header */}
              <div className="mb-4">
                <h1 className="display-6 fw-bold mb-3">{quiz.title}</h1>
                <p className="text-muted mb-3">{quiz.lessons?.title}</p>
                
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <span className="badge bg-primary me-2">
                      {quiz.questions?.length || 0} questions
                    </span>
                    <span className="badge bg-info me-2">
                      15 minutes
                    </span>
                    <span className="badge bg-success">
                      {quiz.passing_score}% to pass
                    </span>
                  </div>
                  <div className="timer">
                    <span className="badge bg-warning">
                      ⏱️ 15:00
                    </span>
                  </div>
                </div>
              </div>

              <QuizClient quiz={quiz} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
