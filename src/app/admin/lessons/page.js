'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/components/Auth/AuthProvider';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLessons() {
  const { user, isAdmin } = useAuth();
  const router = useRouter();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    summary: '',
    content: '',
    duration_minutes: 30,
    order_index: 0,
    learning_objectives: [],
    speaker_notes: '',
    is_published: false
  });

  useEffect(() => {
    if (!user || !isAdmin) {
      router.push('/');
    } else {
      fetchLessons();
    }
  }, [user, isAdmin, router]);

  const fetchLessons = async () => {
    try {
      // Mock data - in production, this would call your API
      const mockLessons = [
        {
          id: 1,
          title: 'Introduction & Icebreaker: What is the Internet?',
          slug: 'intro-internet',
          summary: 'The Internet is like a giant postal system for computers.',
          duration_minutes: 15,
          order_index: 1,
          is_published: true,
          created_at: '2024-01-01T00:00:00Z'
        },
        {
          id: 2,
          title: 'How the Internet Works',
          slug: 'how-internet-works',
          summary: 'Learn about servers, clients, browsers, DNS, and HTTP.',
          duration_minutes: 30,
          order_index: 2,
          is_published: true,
          created_at: '2024-01-01T00:00:00Z'
        }
      ];
      setLessons(mockLessons);
    } catch (error) {
      console.error('Error fetching lessons:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingLesson) {
        // Update existing lesson
        console.log('Updating lesson:', formData);
      } else {
        // Create new lesson
        console.log('Creating lesson:', formData);
      }
      
      setShowCreateModal(false);
      setEditingLesson(null);
      resetForm();
      fetchLessons();
    } catch (error) {
      console.error('Error saving lesson:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      slug: '',
      summary: '',
      content: '',
      duration_minutes: 30,
      order_index: lessons.length,
      learning_objectives: [],
      speaker_notes: '',
      is_published: false
    });
  };

  const handleEdit = (lesson) => {
    setEditingLesson(lesson);
    setFormData({
      title: lesson.title,
      slug: lesson.slug,
      summary: lesson.summary,
      content: lesson.content || '',
      duration_minutes: lesson.duration_minutes,
      order_index: lesson.order_index,
      learning_objectives: lesson.learning_objectives || [],
      speaker_notes: lesson.speaker_notes || '',
      is_published: lesson.is_published
    });
    setShowCreateModal(true);
  };

  const handleDelete = async (lessonId) => {
    if (confirm('Are you sure you want to delete this lesson?')) {
      try {
        console.log('Deleting lesson:', lessonId);
        fetchLessons();
      } catch (error) {
        console.error('Error deleting lesson:', error);
      }
    }
  };

  if (!isAdmin) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          <h4>Access Denied</h4>
          <p>You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="display-5 fw-bold">Manage Lessons</h1>
        <button 
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setEditingLesson(null);
            setShowCreateModal(true);
          }}
        >
          ➕ Create New Lesson
        </button>
      </div>

      {loading ? (
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="card">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table">
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Title</th>
                    <th>Slug</th>
                    <th>Duration</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {lessons.map((lesson) => (
                    <tr key={lesson.id}>
                      <td>{lesson.order_index}</td>
                      <td>
                        <div>
                          <strong>{lesson.title}</strong>
                          <br />
                          <small className="text-muted">{lesson.summary}</small>
                        </div>
                      </td>
                      <td>
                        <code>{lesson.slug}</code>
                      </td>
                      <td>{lesson.duration_minutes} min</td>
                      <td>
                        <span className={`badge ${lesson.is_published ? 'bg-success' : 'bg-warning'}`}>
                          {lesson.is_published ? 'Published' : 'Draft'}
                        </span>
                      </td>
                      <td>
                        {new Date(lesson.created_at).toLocaleDateString()}
                      </td>
                      <td>
                        <div className="btn-group" role="group">
                          <button 
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEdit(lesson)}
                          >
                            ✏️ Edit
                          </button>
                          <Link 
                            href={`/lessons/${lesson.slug}`}
                            className="btn btn-sm btn-outline-info"
                          >
                            👁️ View
                          </Link>
                          <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(lesson.id)}
                          >
                            🗑️ Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingLesson ? 'Edit Lesson' : 'Create New Lesson'}
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="title" className="form-label">Title</label>
                      <input
                        type="text"
                        className="form-control"
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        required
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label htmlFor="slug" className="form-label">Slug</label>
                      <input
                        type="text"
                        className="form-control"
                        id="slug"
                        value={formData.slug}
                        onChange={(e) => setFormData({...formData, slug: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="summary" className="form-label">Summary</label>
                    <textarea
                      className="form-control"
                      id="summary"
                      rows="2"
                      value={formData.summary}
                      onChange={(e) => setFormData({...formData, summary: e.target.value})}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="content" className="form-label">Content (Markdown)</label>
                    <textarea
                      className="form-control"
                      id="content"
                      rows="8"
                      value={formData.content}
                      onChange={(e) => setFormData({...formData, content: e.target.value})}
                      placeholder="Enter lesson content in Markdown format..."
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-4 mb-3">
                      <label htmlFor="duration" className="form-label">Duration (minutes)</label>
                      <input
                        type="number"
                        className="form-control"
                        id="duration"
                        value={formData.duration_minutes}
                        onChange={(e) => setFormData({...formData, duration_minutes: parseInt(e.target.value)})}
                        min="5"
                        required
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label htmlFor="order" className="form-label">Order</label>
                      <input
                        type="number"
                        className="form-control"
                        id="order"
                        value={formData.order_index}
                        onChange={(e) => setFormData({...formData, order_index: parseInt(e.target.value)})}
                        min="0"
                        required
                      />
                    </div>
                    <div className="col-md-4 mb-3">
                      <div className="form-check mt-4">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="published"
                          checked={formData.is_published}
                          onChange={(e) => setFormData({...formData, is_published: e.target.checked})}
                        />
                        <label className="form-check-label" htmlFor="published">
                          Published
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="speaker_notes" className="form-label">Speaker Notes</label>
                    <textarea
                      className="form-control"
                      id="speaker_notes"
                      rows="3"
                      value={formData.speaker_notes}
                      onChange={(e) => setFormData({...formData, speaker_notes: e.target.value})}
                      placeholder="Notes for instructors..."
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowCreateModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingLesson ? 'Update Lesson' : 'Create Lesson'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
