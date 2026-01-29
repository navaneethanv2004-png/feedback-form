import React, { useState } from 'react';
import { feedbackAPI } from '../api';
import './StudentDashboard.css';

export default function StudentDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('submit');
  const [formData, setFormData] = useState({
    subject: '',
    category: '',
    rating: '3',
    message: ''
  });
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await feedbackAPI.submit(formData);
      setMessage('Feedback submitted successfully!');
      setFormData({ subject: '', category: '', rating: '3', message: '' });
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('Error submitting feedback');
    } finally {
      setLoading(false);
    }
  };

  const loadMyFeedback = async () => {
    setLoading(true);
    try {
      const response = await feedbackAPI.getMyFeedback();
      setFeedbackList(response.data.feedback);
    } catch (err) {
      setMessage('Error loading feedback');
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'view') {
      loadMyFeedback();
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>Student Dashboard</h2>
        <div className="nav-right">
          <span>Welcome, {user.name}</span>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="sidebar">
          <button
            className={`nav-btn ${activeTab === 'submit' ? 'active' : ''}`}
            onClick={() => switchTab('submit')}
          >
            Submit Feedback
          </button>
          <button
            className={`nav-btn ${activeTab === 'view' ? 'active' : ''}`}
            onClick={() => switchTab('view')}
          >
            View My Feedback
          </button>
        </div>

        <div className="content">
          {message && <div className="alert">{message}</div>}

          {activeTab === 'submit' && (
            <div className="tab-content">
              <h3>Submit Feedback</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Subject:</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Category:</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="academic">Academic</option>
                    <option value="infrastructure">Infrastructure</option>
                    <option value="faculty">Faculty</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Rating (1-5):</label>
                  <select
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                  >
                    <option value="1">1 - Poor</option>
                    <option value="2">2 - Fair</option>
                    <option value="3">3 - Good</option>
                    <option value="4">4 - Very Good</option>
                    <option value="5">5 - Excellent</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Message:</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? 'Submitting...' : 'Submit Feedback'}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'view' && (
            <div className="tab-content">
              <h3>My Feedback History</h3>
              <div className="feedback-list">
                {feedbackList.length === 0 ? (
                  <p>No feedback submitted yet</p>
                ) : (
                  feedbackList.map(fb => (
                    <div key={fb._id} className="feedback-card">
                      <h4>{fb.subject}</h4>
                      <p>{fb.message}</p>
                      <div className="feedback-meta">
                        <span>Category: <strong>{fb.category}</strong></span>
                        <span>Rating: <strong>{fb.rating}/5</strong></span>
                        <span>Status: <strong>{fb.status}</strong></span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
