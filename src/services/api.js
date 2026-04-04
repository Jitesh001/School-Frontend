import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost/api';

// Converts a relative path like /api/upload/files/... to an absolute URL
// using the same origin as the API, so images are fetched directly by the browser.
export const getFileUrl = (path) => {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  const origin = new URL(API_BASE).origin;
  return `${origin}${path}`;
};

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user_type');
      localStorage.removeItem('user_id');
    }
    return Promise.reject(error);
  }
);

// Auth
export const studentSignup = (data) => api.post('/students/signup', data);
export const studentLogin = (data) => api.post('/students/login', data);
export const teacherSignup = (data) => api.post('/teachers/signup', data);
export const teacherLogin = (data) => api.post('/teachers/login', data);

// Students
export const getStudent = (id) => api.get(`/students/${id}`);
export const updateStudent = (id, data) => api.put(`/students/${id}`, data);
export const listStudents = (standard) =>
  api.get('/students/', { params: standard ? { standard } : {} });
export const addStudentDocument = (id, fileName, s3Key) =>
  api.post(`/students/${id}/documents?file_name=${encodeURIComponent(fileName)}&s3_key=${encodeURIComponent(s3Key)}`);
export const deleteStudentDocument = (studentId, docId) =>
  api.delete(`/students/${studentId}/documents/${docId}`);

// Teachers
export const getTeacher = (id) => api.get(`/teachers/${id}`);
export const updateTeacher = (id, data) => api.put(`/teachers/${id}`, data);
export const listTeachers = () => api.get('/teachers/');
export const addTeacherSubject = (id, data) => api.post(`/teachers/${id}/subjects`, data);
export const deleteTeacherSubject = (teacherId, subjectId) =>
  api.delete(`/teachers/${teacherId}/subjects/${subjectId}`);
export const addTeacherDocument = (id, fileName, s3Key) =>
  api.post(`/teachers/${id}/documents?file_name=${encodeURIComponent(fileName)}&s3_key=${encodeURIComponent(s3Key)}`);
export const deleteTeacherDocument = (teacherId, docId) =>
  api.delete(`/teachers/${teacherId}/documents/${docId}`);

// Dashboard
export const getDashboardStats = () => api.get('/dashboard/stats');

// Upload
export const uploadFileLocal = (file, folder = 'uploads') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('folder', folder);
  return api.post('/upload/local', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const getDownloadUrl = (s3Key) =>
  api.get('/upload/download-url', { params: { s3_key: s3Key } });

// Health
export const healthCheck = () => api.get('/health');

export default api;
