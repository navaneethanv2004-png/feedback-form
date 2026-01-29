import React, { useState, useEffect } from 'react';
import { feedbackAPI } from '../api';
import './StaffDashboard.css';

export default function StaffDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('feedback');
  const [feedbackList, setFeedbackList] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadAllFeedback = async () => {
    setLoading(true);
    try {
      const response = await feedbackAPI.getAllFeedback();
      setFeedbackList(response.data.feedback);
    } catch (err) {
      console.error('Error loading feedback');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    setLoading(true);
    try {
      const response = await feedbackAPI.getStats();
      setStats(response.data);
    } catch (err) {
      console.error('Error loading stats');
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'feedback') loadAllFeedback();
    if (tab === 'stats') loadStats();
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await feedbackAPI.updateStatus(id, { status: newStatus });
      loadAllFeedback();
    } catch (err) {
      console.error('Error updating feedback');
    }
  };

  useEffect(() => {
    loadAllFeedback();
  }, []);

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>Staff Dashboard</h2>
        <div className="nav-right">
          <span>Welcome, {user.name}</span>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="sidebar">
          <button
            className={`nav-btn ${activeTab === 'feedback' ? 'active' : ''}`}
            onClick={() => switchTab('feedback')}
          >
            View Feedback
          </button>
          <button
            className={`nav-btn ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => switchTab('stats')}
          >
            Statistics
          </button>
        </div>

        <div className="content">
          {activeTab === 'feedback' && (
            <div className="tab-content">
              <h3>All Student Feedback</h3>
              <div className="feedback-list">
                {feedbackList.map(fb => (
                  <div key={fb._id} className="feedback-card">
                    <h4>{fb.subject}</h4>
                    <p>{fb.message}</p>
                    <div className="feedback-meta">
                      <span>Student: <strong>{fb.studentName}</strong></span>
                      <span>Category: <strong>{fb.category}</strong></span>
                      <span>Rating: <strong>{fb.rating}/5</strong></span>
                    </div>
                    <div className="feedback-actions">
                      <select
                        value={fb.status}
                        onChange={(e) => updateStatus(fb._id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="tab-content">
              <h3>Feedback Statistics</h3>
              {stats && (
                <div className="stats-grid">
                  <div className="stat-card">
                    <h4>Total Feedback</h4>
                    <div className="stat-value">{stats.totalFeedback}</div>
                  </div>
                  <div className="stat-card">
                    <h4>Average Rating</h4>
                    <div className="stat-value">{stats.averageRating.toFixed(1)}</div>
                  </div>
                  {stats.categoryStats.map(cat => (
                    <div key={cat._id} className="stat-card">
                      <h4>{cat._id}</h4>
                      <div className="stat-value">{cat.count}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
