'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/components/Auth/AuthProvider';
import { useRouter } from 'next/navigation';

// Admin dashboard component
export default function AdminDashboard() {
  const { user, profile, isAdmin } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalLessons: 0,
    completedLessons: 0,
    averageScore: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) {
      router.push('/');
    }
  }, [user, isAdmin, loading, router]);

  useEffect(() => {
    if (isAdmin) {
      fetchDashboardData();
    }
  }, [isAdmin]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // In a real app, these would be API calls to your backend
      // For now, using mock data
      setStats({
        totalUsers: 156,
        totalLessons: 8,
        completedLessons: 89,
        averageScore: 78.5
      });
      
      setRecentActivity([
        { id: 1, type: 'lesson_complete', user: 'John Doe', details: 'Completed "Internet Fundamentals"', time: '2 hours ago' },
        { id: 2, type: 'quiz_attempt', user: 'Jane Smith', details: 'Scored 85% on Web2 Quiz', time: '3 hours ago' },
        { id: 3, type: 'user_signup', user: 'Mike Johnson', details: 'Created new account', time: '5 hours ago' },
        { id: 4, type: 'certificate_issued', user: 'Sarah Williams', details: 'Received completion certificate', time: '1 day ago' }
      ]);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          <h4>Access Denied</h4>
          <p>You don't have permission to access the admin dashboard.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="display-5 fw-bold">Admin Dashboard</h1>
        <div className="text-muted">
          Welcome back, {profile?.name || 'Admin'}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <h5 className="card-title">Total Users</h5>
              <h3 className="display-6">{stats.totalUsers}</h3>
              <small>Active participants</small>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h5 className="card-title">Total Lessons</h5>
              <h3 className="display-6">{stats.totalLessons}</h3>
              <small>Published content</small>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <h5 className="card-title">Completions</h5>
              <h3 className="display-6">{stats.completedLessons}</h3>
              <small>Lessons completed</small>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <h5 className="card-title">Avg Score</h5>
              <h3 className="display-6">{stats.averageScore}%</h3>
              <small>Quiz performance</small>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-4">Quick Actions</h5>
              <div className="row g-3">
                <div className="col-md-3">
                  <button className="btn btn-primary w-100">
                    ➕ Create New Lesson
                  </button>
                </div>
                <div className="col-md-3">
                  <button className="btn btn-success w-100">
                    📝 Create Quiz
                  </button>
                </div>
                <div className="col-md-3">
                  <button className="btn btn-info w-100">
                    👥 View Users
                  </button>
                </div>
                <div className="col-md-3">
                  <button className="btn btn-warning w-100">
                    📊 Generate Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="row">
        <div className="col-lg-8">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-4">Recent Activity</h5>
              <div className="activity-list">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="d-flex justify-content-between align-items-center border-bottom py-3">
                    <div>
                      <div className="fw-semibold">{activity.user}</div>
                      <div className="text-muted small">{activity.details}</div>
                    </div>
                    <div className="text-muted small">{activity.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="col-lg-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-4">System Health</h5>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Database</span>
                  <span className="text-success">✓ Healthy</span>
                </div>
                <div className="progress" style={{height: '8px'}}>
                  <div className="progress-bar bg-success" style={{width: '100%'}}></div>
                </div>
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>API Response</span>
                  <span className="text-success">✓ Good</span>
                </div>
                <div className="progress" style={{height: '8px'}}>
                  <div className="progress-bar bg-success" style={{width: '95%'}}></div>
                </div>
              </div>
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Storage</span>
                  <span className="text-warning">⚠ 78%</span>
                </div>
                <div className="progress" style={{height: '8px'}}>
                  <div className="progress-bar bg-warning" style={{width: '78%'}}></div>
                </div>
              </div>
              <div>
                <div className="d-flex justify-content-between mb-1">
                  <span>Uptime</span>
                  <span className="text-success">✓ 99.9%</span>
                </div>
                <div className="progress" style={{height: '8px'}}>
                  <div className="progress-bar bg-success" style={{width: '99.9%'}}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="card mt-4">
            <div className="card-body">
              <h5 className="card-title mb-4">Popular Lessons</h5>
              <div className="lesson-stats">
                <div className="d-flex justify-content-between mb-2">
                  <span>Internet Fundamentals</span>
                  <span className="badge bg-primary">45 views</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>How the Internet Works</span>
                  <span className="badge bg-primary">38 views</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span>Web2 vs Web3</span>
                  <span className="badge bg-primary">32 views</span>
                </div>
                <div className="d-flex justify-content-between">
                  <span>Interactive Workshop</span>
                  <span className="badge bg-primary">28 views</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
