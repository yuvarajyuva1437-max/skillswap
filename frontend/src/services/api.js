import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const userService = {
  getAllUsers: () => api.get('/users'),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUser: (id, data) => api.put(`/users/${id}`, data),
  searchUsersBySkills: (skill) => api.get(`/users/search?skill=${skill}`),
};

export const matchService = {
  getRecommendations: (userId) => api.get(`/matches/recommendations/${userId}`),
  sendSkillRequest: (data) => api.post('/matches/request', data),
  respondToRequest: (id, data) => api.put(`/matches/${id}/respond`, data),
  getUserRequests: () => api.get('/matches/requests'),
};

export const sessionService = {
  createSession: (data) => api.post('/sessions', data),
  getUserSessions: () => api.get('/sessions'),
  updateSession: (id, data) => api.put(`/sessions/${id}`, data),
};

export const reviewService = {
  createReview: (data) => api.post('/reviews', data),
  getUserReviews: (userId) => api.get(`/reviews/user/${userId}`),
};

export default api;
