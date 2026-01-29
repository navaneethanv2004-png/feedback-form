import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile'),
  getAllUsers: () => API.get('/auth/users'),
  toggleUserStatus: (id) => API.put(`/auth/users/${id}/toggle-status`)
};

export const feedbackAPI = {
  submit: (data) => API.post('/feedback/submit', data),
  getMyFeedback: () => API.get('/feedback/my-feedback'),
  getAllFeedback: () => API.get('/feedback/all'),
  updateStatus: (id, data) => API.put(`/feedback/${id}/status`, data),
  getStats: () => API.get('/feedback/stats'),
  deleteFeedback: (id) => API.delete(`/feedback/${id}`)
};

export default API;
