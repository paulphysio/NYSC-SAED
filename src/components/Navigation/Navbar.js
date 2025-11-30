'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '../Auth/AuthProvider';
import LoginModal from '../Auth/LoginModal';

const Navbar = () => {
  const { user, profile, signOut } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <Link href="/" className="navbar-brand fw-bold">
            SAED Tech Education
          </Link>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link href="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/lessons" className="nav-link">
                  Lessons
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/quizzes" className="nav-link">
                  Quizzes
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a 
                  className="nav-link dropdown-toggle" 
                  href="#" 
                  role="button" 
                  data-bs-toggle="dropdown"
                >
                  Resources
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <Link href="/resources/slides" className="dropdown-item">
                      📊 Slide Deck
                    </Link>
                  </li>
                  <li>
                    <Link href="/resources/speaker-notes" className="dropdown-item">
                      📝 Speaker Notes
                    </Link>
                  </li>
                  <li>
                    <Link href="/resources/handouts" className="dropdown-item">
                      📄 Handouts
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <Link href="/sandbox" className="dropdown-item">
                      💻 Interactive Sandbox
                    </Link>
                  </li>
                  <li>
                    <Link href="/wallet-demo" className="dropdown-item">
                      🔗 Web3 Wallet Demo
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>
            
            <ul className="navbar-nav">
              {user ? (
                <>
                  <li className="nav-item dropdown">
                    <a 
                      className="nav-link dropdown-toggle d-flex align-items-center" 
                      href="#" 
                      role="button" 
                      data-bs-toggle="dropdown"
                    >
                      <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center me-2" 
                           style={{width: '30px', height: '30px', fontSize: '14px'}}>
                        {profile?.name?.charAt(0).toUpperCase() || user.email.charAt(0).toUpperCase()}
                      </div>
                      {profile?.name || user.email}
                    </a>
                    <ul className="dropdown-menu dropdown-menu-end">
                      <li>
                        <Link href="/profile" className="dropdown-item">
                          👤 My Profile
                        </Link>
                      </li>
                      <li>
                        <Link href="/progress" className="dropdown-item">
                          📈 My Progress
                        </Link>
                      </li>
                      <li>
                        <Link href="/certificates" className="dropdown-item">
                          🏆 Certificates
                        </Link>
                      </li>
                      <li><hr className="dropdown-divider" /></li>
                      {profile?.role === 'admin' && (
                        <>
                          <li>
                            <Link href="/admin" className="dropdown-item">
                              ⚙️ Admin Dashboard
                            </Link>
                          </li>
                          <li><hr className="dropdown-divider" /></li>
                        </>
                      )}
                      <li>
                        <button className="dropdown-item" onClick={handleSignOut}>
                          🚪 Sign Out
                        </button>
                      </li>
                    </ul>
                  </li>
                </>
              ) : (
                <li className="nav-item">
                  <button 
                    className="btn btn-light"
                    onClick={() => setShowLoginModal(true)}
                  >
                    Sign In
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>

      <LoginModal 
        show={showLoginModal} 
        onHide={() => setShowLoginModal(false)} 
      />
    </>
  );
};

export default Navbar;
