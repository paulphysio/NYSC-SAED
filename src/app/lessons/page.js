import Link from "next/link";
import { getLessons } from "@/lib/supabase";

export default async function LessonsPage() {
  const { data: lessons, error } = await getLessons();
  
  if (error || !lessons) {
    console.error('Error fetching lessons:', error);
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          Error loading lessons. Please try again later.
        </div>
      </div>
    );
  }
  
  const totalDuration = lessons.reduce((sum, lesson) => sum + lesson.duration_minutes, 0);

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="row mb-5">
        <div className="col-lg-8 mx-auto text-center">
          <h1 className="display-5 fw-bold mb-4">Course Lessons</h1>
          <p className="lead">
            Complete all 8 lessons to earn your SAED Tech Education certificate. 
            Each lesson includes interactive content, practical demos, and quizzes.
          </p>
          <div className="d-flex justify-content-center gap-4 mb-4">
            <div className="text-center">
              <h3 className="text-primary">{lessons.length}</h3>
              <p className="mb-0">Lessons</p>
            </div>
            <div className="text-center">
              <h3 className="text-primary">{Math.floor(totalDuration / 60)}h {totalDuration % 60}m</h3>
              <p className="mb-0">Total Duration</p>
            </div>
            <div className="text-center">
              <h3 className="text-primary">100%</h3>
              <p className="mb-0">Beginner Friendly</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <div className="row">
        <div className="col-lg-10 mx-auto">
          {lessons.map((lesson, index) => (
            <div key={lesson.id} className="card mb-4 shadow-sm">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-md-1 text-center">
                    <div className="lesson-number bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto" 
                         style={{width: "50px", height: "50px"}}>
                      {lesson.order_index}
                    </div>
                  </div>
                  <div className="col-md-8">
                    <h5 className="card-title fw-bold">{lesson.title}</h5>
                    <p className="card-text text-muted">{lesson.summary}</p>
                    <div className="d-flex flex-wrap gap-2">
                      {lesson.learning_objectives.slice(0, 2).map((objective, idx) => (
                        <span key={idx} className="badge bg-light text-dark">
                          {objective}
                        </span>
                      ))}
                      {lesson.learning_objectives.length > 2 && (
                        <span className="badge bg-light text-dark">
                          +{lesson.learning_objectives.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="col-md-3 text-end">
                    <div className="mb-2">
                      <span className="badge bg-primary">
                        {lesson.duration_minutes} minutes
                      </span>
                    </div>
                    <Link href={`/lessons/${lesson.slug}`} className="btn btn-primary">
                      Start Lesson
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Section */}
      <div className="row mt-5">
        <div className="col-lg-8 mx-auto">
          <div className="bg-light rounded p-4 text-center">
            <h3 className="mb-3">Track Your Progress</h3>
            <p className="mb-4">
              Sign in to track your lesson progress, quiz scores, and earn your certificate.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <button className="btn btn-primary">Sign In</button>
              <button className="btn btn-outline-primary">Create Account</button>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Resources */}
      <div className="row mt-5">
        <div className="col-lg-8 mx-auto">
          <h3 className="mb-4">Additional Resources</h3>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="me-2">
                      <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
                    </svg>
                    Speaker Notes
                  </h5>
                  <p className="card-text">Download detailed speaker notes and timing for each lesson.</p>
                  <Link href="/resources/speaker-notes" className="btn btn-outline-primary btn-sm">
                    Download Notes
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="me-2">
                      <path d="M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z"/>
                    </svg>
                    Slide Deck
                  </h5>
                  <p className="card-text">Get the complete 45-minute presentation slide deck for camp use.</p>
                  <Link href="/resources/slides" className="btn btn-outline-primary btn-sm">
                    Download Slides
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
