import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className="container-fluid p-0">
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Teach. Build. Own the Web.
              </h1>
              <p className="lead mb-4">
                A beginner-friendly SAED course on Web2 & Web3. Short lessons, 
                interactive demos, speaker-ready slides and printable handouts — 
                everything you need to teach NYSC camp participants how the internet 
                works and how they can start building with modern web stacks.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Link href="/lessons" className="btn btn-light btn-lg">
                  Start Lesson
                </Link>
                <Link href="/resources/slides" className="btn btn-outline-light btn-lg">
                  Download Slides
                </Link>
                <Link href="/admin" className="btn btn-outline-light btn-lg">
                  Admin
                </Link>
              </div>
            </div>
            <div className="col-lg-6 text-center">
              <div className="bg-white rounded p-4 shadow-lg">
                <div className="text-primary">
                  <svg width="200" height="200" viewBox="0 0 200 200" fill="currentColor">
                    <circle cx="100" cy="100" r="80" opacity="0.2"/>
                    <circle cx="100" cy="100" r="60" opacity="0.3"/>
                    <circle cx="100" cy="100" r="40" opacity="0.4"/>
                    <circle cx="100" cy="100" r="20" opacity="0.5"/>
                  </svg>
                </div>
                <h3 className="mt-3">SAED Tech Education</h3>
                <p>Empowering NYSC participants with modern web skills</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">What You'll Learn</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <div className="text-primary mb-3">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <h5 className="card-title">Internet Fundamentals</h5>
                  <p className="card-text">
                    Understand how the internet works with simple analogies and 
                    practical demonstrations you can see in your browser.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <div className="text-primary mb-3">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <h5 className="card-title">Web2 vs Web3</h5>
                  <p className="card-text">
                    Compare centralized and decentralized web technologies with 
                    real-world examples and hands-on exercises.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <div className="text-primary mb-3">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
                    </svg>
                  </div>
                  <h5 className="card-title">Tech Stack Explained</h5>
                  <p className="card-text">
                    Learn about Next.js, React, Node.js, Supabase, and Solana 
                    through beginner-friendly explanations and demos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="bg-light py-5">
        <div className="container">
          <h2 className="text-center mb-5">Learning Path</h2>
          <div className="row">
            <div className="col-lg-8 mx-auto">
              <div className="timeline">
                <div className="timeline-item mb-4">
                  <div className="timeline-marker bg-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                    1
                  </div>
                  <div className="timeline-content">
                    <h5>Intro & Icebreaker (15 min)</h5>
                    <p>What is the internet? Real-world analogies and daily impact.</p>
                  </div>
                </div>
                <div className="timeline-item mb-4">
                  <div className="timeline-marker bg-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                    2
                  </div>
                  <div className="timeline-content">
                    <h5>How the Internet Works (30 min)</h5>
                    <p>Servers, clients, browsers, DNS, HTTP with live demos.</p>
                  </div>
                </div>
                <div className="timeline-item mb-4">
                  <div className="timeline-marker bg-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                    3
                  </div>
                  <div className="timeline-content">
                    <h5>Web2 Fundamentals (30 min)</h5>
                    <p>Centralized apps, social media, data storage, privacy basics.</p>
                  </div>
                </div>
                <div className="timeline-item mb-4">
                  <div className="timeline-marker bg-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                    4
                  </div>
                  <div className="timeline-content">
                    <h5>Web3 Introduction (40 min)</h5>
                    <p>Decentralization, wallets, tokens, NFTs with practical use-cases.</p>
                  </div>
                </div>
                <div className="timeline-item mb-4">
                  <div className="timeline-marker bg-primary text-white rounded-circle d-flex align-items-center justify-content-center">
                    5
                  </div>
                  <div className="timeline-content">
                    <h5>Interactive Workshop (60 min)</h5>
                    <p>Build a tiny webpage and try Web3 wallet demos.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker bg-success text-white rounded-circle d-flex align-items-center justify-content-center">
                    ✓
                  </div>
                  <div className="timeline-content">
                    <h5>Quiz & Certificate (30 min)</h5>
                    <p>Review concepts and receive your completion certificate.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-3 mb-4">
              <div className="stat-item">
                <h3 className="text-primary">8</h3>
                <p>Interactive Lessons</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="stat-item">
                <h3 className="text-primary">3.5</h3>
                <p>Hours of Content</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="stat-item">
                <h3 className="text-primary">100%</h3>
                <p>Beginner Friendly</p>
              </div>
            </div>
            <div className="col-md-3 mb-4">
              <div className="stat-item">
                <h3 className="text-primary">∞</h3>
                <p>Future Potential</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-5">
        <div className="container text-center">
          <h2 className="mb-4">Ready to Start Learning?</h2>
          <p className="lead mb-4">
            Join hundreds of NYSC participants who are building the future of the web.
          </p>
          <Link href="/lessons" className="btn btn-light btn-lg">
            Begin Your Journey
          </Link>
        </div>
      </section>
    </div>
  );
}
