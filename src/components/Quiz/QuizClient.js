'use client';

import { useState, useEffect } from 'react';

export default function QuizClient({ quiz }) {
  const [answeredQuestions, setAnsweredQuestions] = useState(new Set());
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [passed, setPassed] = useState(false);
  const [loading, setLoading] = useState(false);

  // Debug: Log the quiz data
  console.log('Quiz data:', quiz);
  console.log('Questions:', quiz.questions);

  // Check if questions exist and are valid
  if (!quiz.questions || !Array.isArray(quiz.questions) || quiz.questions.length === 0) {
    // Add sample questions for testing
    const sampleQuestions = [
      {
        question: "What is the Internet?",
        choices: [
          "A giant postal system for computers",
          "A television network",
          "A telephone company",
          "A library"
        ],
        explanation: "The Internet is like a postal system where computers send data packages to each other."
      },
      {
        question: "What does DNS stand for?",
        choices: [
          "Domain Name System",
          "Digital Network Service",
          "Data Navigation System",
          "Domain Network Security"
        ],
        explanation: "DNS stands for Domain Name System, which translates domain names to IP addresses."
      }
    ];

    return (
      <div className="alert alert-info">
        <h5>Using Sample Questions</h5>
        <p>This quiz doesn't have questions in the database. Showing sample questions for testing:</p>
        
        {/* Render sample questions */}
        {sampleQuestions.map((question, qIndex) => (
          <div key={qIndex} className="question-item mb-5 p-4 bg-light rounded">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <h5 className="question-text">
                {qIndex + 1}. {question.q || question.question}
              </h5>
              <span className="badge bg-secondary">
                Not answered
              </span>
            </div>
            
            <div className="choices">
              {(question.options || question.choices || []).map((choice, cIndex) => (
                <div key={cIndex} className="form-check mb-2">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name={`sample-question-${qIndex}`}
                    id={`sample-q${qIndex}-c${cIndex}`}
                    value={cIndex}
                  />
                  <label 
                    className="form-check-label" 
                    htmlFor={`sample-q${qIndex}-c${cIndex}`}
                  >
                    {choice}
                  </label>
                </div>
              ))}
            </div>
            
            <div className="explanation mt-3 p-3 bg-white rounded border d-none">
              <strong>Explanation:</strong> {question.explanation || `Correct answer: ${question.answer}`}
            </div>
          </div>
        ))}
        
        <pre className="small mt-3">
          Original quiz data: {JSON.stringify(quiz, null, 2)}
        </pre>
      </div>
    );
  }

  const updateQuestionStatus = (questionIndex, answered) => {
    const newAnswered = new Set(answeredQuestions);
    if (answered) {
      newAnswered.add(questionIndex);
    } else {
      newAnswered.delete(questionIndex);
    }
    setAnsweredQuestions(newAnswered);
  };

  const handleAnswerChange = (questionIndex, choiceIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: choiceIndex
    }));
    updateQuestionStatus(questionIndex, true);
  };

  const scrollToQuestion = (questionIndex) => {
    const element = document.getElementById(`question-${questionIndex}-status`);
    element.scrollIntoView({ behavior: 'smooth' });
  };

  const calculateScore = () => {
    let correctCount = 0;
    quiz.questions.forEach((question, qIndex) => {
      const userAnswer = answers[qIndex];
      const correctAnswer = question.answer;
      if (userAnswer === correctAnswer) {
        correctCount++;
      }
    });
    
    const percentage = Math.round((correctCount / quiz.questions.length) * 100);
    return {
      correct: correctCount,
      total: quiz.questions.length,
      percentage,
      passed: percentage >= quiz.passing_score
    };
  };

  const submitQuiz = async () => {
    if (answeredQuestions.size < quiz.questions.length) {
      alert('Please answer all questions before submitting.');
      return;
    }

    setLoading(true);
    
    try {
      const result = calculateScore();
      setScore(result);
      setPassed(result.passed);
      setSubmitted(true);

      // Show explanations for all questions
      quiz.questions.forEach((question, qIndex) => {
        const explanationElement = document.getElementById(`explanation-${qIndex}`);
        if (explanationElement) {
          explanationElement.classList.remove('d-none');
        }
        
        // Highlight correct/incorrect answers
        const correctAnswer = question.answer;
        const userAnswer = answers[qIndex];
        
        for (let i = 0; i < question.options.length; i++) {
          const radioElement = document.getElementById(`q${qIndex}-c${i}`);
          const labelElement = document.querySelector(`label[for="q${qIndex}-c${i}"]`);
          
          if (radioElement && labelElement) {
            radioElement.disabled = true;
            if (i === correctAnswer) {
              labelElement.style.color = 'green';
              labelElement.style.fontWeight = 'bold';
            } else if (i === userAnswer && userAnswer !== correctAnswer) {
              labelElement.style.color = 'red';
              labelElement.style.textDecoration = 'line-through';
            }
          }
        }
      });

      // TODO: Save to database
      // await saveQuizAttempt(result, answers);
      
    } catch (error) {
      console.error('Error submitting quiz:', error);
      alert('Error submitting quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetQuiz = () => {
    setSubmitted(false);
    setScore(null);
    setPassed(false);
    setAnswers({});
    setAnsweredQuestions(new Set());
    
    // Reset radio buttons and styles
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
      radio.disabled = false;
      radio.checked = false;
    });
    
    document.querySelectorAll('label').forEach(label => {
      label.style.color = '';
      label.style.fontWeight = '';
      label.style.textDecoration = '';
    });
    
    // Hide explanations
    document.querySelectorAll('.explanation').forEach(exp => {
      exp.classList.add('d-none');
    });
  };

  const progress = (answeredQuestions.size / (quiz.questions?.length || 1)) * 100;

  return (
    <>
      {/* Quiz Questions */}
      <div className="quiz-questions">
        {quiz.questions?.map((question, qIndex) => (
          <div key={qIndex} className="question-item mb-5 p-4 bg-light rounded">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <h5 className="question-text">
                {qIndex + 1}. {question.q || question.question}
              </h5>
              <span className={`badge ${answeredQuestions.has(qIndex) ? 'bg-success' : 'bg-secondary'}`} id={`question-${qIndex}-status`}>
                {answeredQuestions.has(qIndex) ? 'Answered' : 'Not answered'}
              </span>
            </div>
            
            <div className="choices">
              {(question.options || question.choices || []).map((choice, cIndex) => (
                <div key={cIndex} className="form-check mb-2">
                  <input 
                    className="form-check-input" 
                    type="radio" 
                    name={`question-${qIndex}`}
                    id={`q${qIndex}-c${cIndex}`}
                    value={cIndex}
                    checked={answers[qIndex] === cIndex}
                    onChange={() => handleAnswerChange(qIndex, cIndex)}
                  />
                  <label 
                    className="form-check-label" 
                    htmlFor={`q${qIndex}-c${cIndex}`}
                  >
                    {choice}
                  </label>
                </div>
              ))}
            </div>
            
            {/* Explanation (hidden until quiz is submitted) */}
            <div className="explanation mt-3 p-3 bg-white rounded border d-none" id={`explanation-${qIndex}`}>
              <strong>Explanation:</strong> {question.explanation || `Correct answer: ${question.answer}`}
            </div>
          </div>
        ))}
      </div>

      {/* Quiz Results */}
      {submitted && score && (
        <div className={`alert ${passed ? 'alert-success' : 'alert-danger'} mt-4`}>
          <h4 className="alert-heading">
            {passed ? '🎉 Congratulations!' : '😔 Try Again'}
          </h4>
          <p className="mb-2">
            Your Score: <strong>{score.correct}/{score.total}</strong> ({score.percentage}%)
          </p>
          <p className="mb-0">
            {passed ? 'You passed the quiz!' : `You need ${quiz.passing_score}% to pass. Please review the explanations and try again.`}
          </p>
          {!passed && (
            <button className="btn btn-outline-primary mt-3" onClick={resetQuiz}>
              Retake Quiz
            </button>
          )}
        </div>
      )}

      {/* Quiz Actions */}
      <div className="d-flex justify-content-between mt-4">
        <a href="/quizzes" className="btn btn-outline-secondary">
          ← Back to Quizzes
        </a>
        {!submitted ? (
          <button 
            className="btn btn-primary" 
            onClick={submitQuiz}
            disabled={loading || answeredQuestions.size < quiz.questions?.length}
          >
            {loading ? 'Submitting...' : `Submit Quiz (${answeredQuestions.size}/${quiz.questions?.length} answered)`}
          </button>
        ) : (
          <button className="btn btn-outline-primary" onClick={resetQuiz}>
            Retake Quiz
          </button>
        )}
      </div>

      {/* Sidebar */}
      <div className="col-lg-4">
        {/* Progress Card */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">Quiz Progress</h5>
            <div className="progress mb-3">
              <div className="progress-bar" role="progressbar" style={{width: `${progress}%`}} id="quiz-progress"></div>
            </div>
            <p className="mb-0">
              <span id="answered-count">{answeredQuestions.size}</span> of {quiz.questions?.length || 0} questions answered
            </p>
          </div>
        </div>

        {/* Tips Card */}
        <div className="card shadow-sm mb-4">
          <div className="card-body">
            <h5 className="card-title">💡 Quiz Tips</h5>
            <ul className="small">
              <li>Read each question carefully</li>
              <li>Choose the best answer</li>
              <li>You can change answers before submitting</li>
              <li>Need 70% or higher to pass</li>
              <li>You have 15 minutes</li>
            </ul>
          </div>
        </div>

        {/* Quick Navigation */}
        <div className="card shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Quick Jump</h5>
            <div className="d-flex flex-wrap gap-2">
              {quiz.questions?.map((question, index) => (
                <button 
                  key={index}
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => scrollToQuestion(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
