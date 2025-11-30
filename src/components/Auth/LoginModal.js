'use client';

import React, { useState } from 'react';
import { useAuth } from './AuthProvider';

const LoginModal = ({ show, onHide }) => {
  const { signIn, signInWithMagicLink, signUp } = useAuth();
  const [mode, setMode] = useState('login'); // 'login', 'register', 'magic'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      let result;
      
      if (mode === 'login') {
        result = await signIn(email, password);
      } else if (mode === 'register') {
        result = await signUp(email, password, { name });
      } else if (mode === 'magic') {
        result = await signInWithMagicLink(email);
      }

      if (result.error) {
        setError(result.error.message);
      } else {
        if (mode === 'magic') {
          setSuccess('Magic link sent! Check your email.');
        } else if (mode === 'register') {
          setSuccess('Account created! You can now sign in.');
          setMode('login');
        } else {
          onHide(); // Successful login
        }
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setError('');
    setSuccess('');
    setLoading(false);
  };

  const switchMode = (newMode) => {
    setMode(newMode);
    resetForm();
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              {mode === 'login' && 'Sign In'}
              {mode === 'register' && 'Create Account'}
              {mode === 'magic' && 'Magic Link Login'}
            </h5>
            <button type="button" className="btn-close" onClick={onHide}></button>
          </div>
          <div className="modal-body">
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}
            
            {success && (
              <div className="alert alert-success" role="alert">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {mode === 'register' && (
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              )}
              
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email address</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              
              {mode !== 'magic' && (
                <div className="mb-3">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-control"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required={mode !== 'magic'}
                  />
                </div>
              )}
              
              <div className="d-grid gap-2">
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading && (
                    <span className="spinner-border spinner-border-sm me-2"></span>
                  )}
                  {mode === 'login' && 'Sign In'}
                  {mode === 'register' && 'Create Account'}
                  {mode === 'magic' && 'Send Magic Link'}
                </button>
              </div>
            </form>

            <div className="mt-3 text-center">
              <div className="d-flex justify-content-between align-items-center">
                {mode !== 'login' && (
                  <button 
                    className="btn btn-link p-0"
                    onClick={() => switchMode('login')}
                  >
                    Back to Sign In
                  </button>
                )}
                
                {mode === 'login' && (
                  <button 
                    className="btn btn-link p-0"
                    onClick={() => switchMode('register')}
                  >
                    No account? Sign up
                  </button>
                )}
                
                {mode === 'login' && (
                  <button 
                    className="btn btn-link p-0"
                    onClick={() => switchMode('magic')}
                  >
                    Use magic link
                  </button>
                )}
                
                {mode === 'register' && (
                  <button 
                    className="btn btn-link p-0"
                    onClick={() => switchMode('magic')}
                  >
                    Use magic link
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
