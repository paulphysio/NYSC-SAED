import Link from "next/link";
import { getQuizzes } from "@/lib/supabase";

export default async function QuizzesPage() {
  const { data: quizzes, error } = await getQuizzes();
  
  if (error || !quizzes) {
    console.error('Error fetching quizzes:', error);
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          Error loading quizzes. Please try again later.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="row mb-5">
        <div className="col-lg-8 mx-auto text-center">
          <h1 className="display-5 fw-bold mb-4">Quiz Center</h1>
          <p className="lead">
            Test your knowledge and earn your certificate. Complete each quiz with a score of 70% or higher to pass.
          </p>
        </div>
      </div>

      {/* Quiz Stats */}
      <div className="row mb-5">
        <div className="col-lg-10 mx-auto">
          <div className="row text-center">
            <div className="col-md-3 mb-4">
              <div className="bg-light rounded p-3">
                <h3 className="text-primary mb-0">{quizzes.length}</h3>
                <p className="mb-0">Total Quizzes</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="bg-light rounded p-3">
                <h3 className="text-success mb-0">1</h3>
                <p className="mb-0">Completed</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="bg-light rounded p-3">
                <h3 className="text-warning mb-0">85%</h3>
                <p className="mb-0">Best Score</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="bg-light rounded p-3">
                <h3 className="text-info mb-0">70%</h3>
                <p className="mb-0">Passing Score</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quizzes List */}
      <div className="row">
        <div className="col-lg-10 mx-auto">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="card mb-4 shadow-sm">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h5 className="card-title fw-bold">{quiz.title}</h5>
                    <p className="text-muted mb-2">{quiz.lessons?.title}</p>
                    <div className="d-flex gap-3 flex-wrap">
                      <span className="badge bg-light text-dark">
                        {quiz.total_questions} questions
                      </span>
                      <span className="badge bg-light text-dark">
                        {quiz.duration_minutes} minutes
                      </span>
                      <span className="badge bg-light text-dark">
                        {quiz.passing_score}% to pass
                      </span>
                    </div>
                  </div>
                  <div className="col-md-4 text-end">
                    {quiz.bestScore ? (
                      <div className="mb-2">
                        <span className={`badge ${quiz.best_score >= quiz.passing_score ? 'bg-success' : 'bg-warning'}`}>
                          Best: {quiz.best_score}%
                        </span>
                        <br />
                        <small className="text-muted">Attempts: {quiz.attempts}</small>
                      </div>
                    ) : (
                      <div className="mb-2">
                        <span className="badge bg-secondary">Not attempted</span>
                      </div>
                    )}
                    <Link href={`/quizzes/${quiz.id}`} className="btn btn-primary">
                      {quiz.best_score ? 'Retake Quiz' : 'Start Quiz'}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Section */}
      <div className="row mt-5">
        <div className="col-lg-8 mx-auto">
          <div className="bg-success text-white rounded p-4 text-center">
            <h3 className="mb-3">🎉 Earn Your Certificate!</h3>
            <p className="mb-4">
              Complete all quizzes with passing scores to receive your SAED Tech Education certificate.
            </p>
            <div className="progress mb-3" style={{height: "25px"}}>
              <div className="progress-bar bg-white" role="progressbar" style={{width: "12.5%"}}>
                1 of 8
              </div>
            </div>
            <p className="mb-0">Keep going! You're making great progress.</p>
          </div>
        </div>
      </div>

      {/* Study Tips */}
      <div className="row mt-5">
        <div className="col-lg-8 mx-auto">
          <h3 className="mb-4">📚 Study Tips</h3>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">Before the Quiz</h5>
                  <ul className="card-text">
                    <li>Review the lesson material</li>
                    <li>Take notes on key concepts</li>
                    <li>Try the interactive demos</li>
                    <li>Find a quiet study space</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">During the Quiz</h5>
                  <ul className="card-text">
                    <li>Read each question carefully</li>
                    <li>Don't rush - take your time</li>
                    <li>Use process of elimination</li>
                    <li>Review answers before submitting</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
