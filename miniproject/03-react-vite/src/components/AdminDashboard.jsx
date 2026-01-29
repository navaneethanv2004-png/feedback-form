import React, { useState, useEffect } from 'react';
import { feedbackAPI, authAPI } from '../api';
import './AdminDashboard.css';

export default function AdminDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('feedback');
  const [feedbackList, setFeedbackList] = useState([]);
  const [users, setUsers] = useState([]);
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

  const loadUsers = async () => {
    setLoading(true);
    try {
      const response = await authAPI.getAllUsers();
      setUsers(response.data.users);
    } catch (err) {
      console.error('Error loading users');
    } finally {
      setLoading(false);
    }
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    if (tab === 'feedback') loadAllFeedback();
    if (tab === 'stats') loadStats();
    if (tab === 'users') loadUsers();
  };

  const updateStatus = async (id, newStatus) => {
    try {
      await feedbackAPI.updateStatus(id, { status: newStatus });
      loadAllFeedback();
    } catch (err) {
      console.error('Error updating feedback');
    }
  };

  const toggleUserStatus = async (id) => {
    try {
      await authAPI.toggleUserStatus(id);
      loadUsers();
    } catch (err) {
      console.error('Error toggling user status');
    }
  };

  const deleteFeedback = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await feedbackAPI.deleteFeedback(id);
        loadAllFeedback();
      } catch (err) {
        console.error('Error deleting feedback');
      }
    }
  };

  useEffect(() => {
    loadAllFeedback();
  }, []);

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h2>Admin Dashboard</h2>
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
            All Feedback
          </button>
          <button
            className={`nav-btn ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => switchTab('stats')}
          >
            Statistics
          </button>
          <button
            className={`nav-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => switchTab('users')}
          >
            Manage Users
          </button>
        </div>

        <div className="content">
          {activeTab === 'feedback' && (
            <div className="tab-content">
              <h3>All Feedback</h3>
              <div className="feedback-list">
                {feedbackList.map(fb => (
                  <div key={fb._id} className="feedback-card">
                    <div className="feedback-header">
                      <h4>{fb.subject}</h4>
                      <button className="btn-delete" onClick={() => deleteFeedback(fb._id)}>Delete</button>
                    </div>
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
              <h3>System Statistics</h3>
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

          {activeTab === 'users' && (
            <div className="tab-content">
              <h3>Manage Users</h3>
              <table className="users-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id}>
                      <td>{u.userId}</td>
                      <td>{u.name}</td>
                      <td>{u.role}</td>
                      <td>
                        <span className={`status-badge status-${u.status}`}>
                          {u.status}
                        </span>
                      </td>
                      <td>
                        <button
                          className="action-btn"
                          onClick={() => toggleUserStatus(u._id)}
                        >
                          {u.status === 'active' ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
