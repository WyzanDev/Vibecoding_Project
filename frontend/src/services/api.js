// services/api.js — Axios API service (Phase 2: added class, search, stats, CSV endpoints)
import axios from 'axios';

// Base URL for the FastAPI backend
const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== Student API ====================

/** Get all students, optionally filtered by search query */
export const getStudents = async (search = '') => {
  const params = search ? { search } : {};
  const response = await api.get('/students/', { params });
  return response.data;
};

/** Get a single student by student_id */
export const getStudent = async (studentId) => {
  const response = await api.get(`/students/${studentId}`);
  return response.data;
};

/** Create a new student */
export const createStudent = async (studentData) => {
  const response = await api.post('/students/', studentData);
  return response.data;
};

/** Update an existing student */
export const updateStudent = async (studentId, studentData) => {
  const response = await api.put(`/students/${studentId}`, studentData);
  return response.data;
};

/** Delete a student */
export const deleteStudent = async (studentId) => {
  await api.delete(`/students/${studentId}`);
};

/** Get student statistics */
export const getStudentStats = async () => {
  const response = await api.get('/students/stats');
  return response.data;
};

/** Export students to CSV (triggers file download) */
export const exportStudentsCSV = () => {
  // Open CSV URL directly — browser will download the file
  window.open(`${API_BASE_URL}/students/export/csv`, '_blank');
};

// ==================== Class API ====================

/** Get all classes */
export const getClasses = async () => {
  const response = await api.get('/classes/');
  return response.data;
};

/** Get a single class */
export const getClass = async (classId) => {
  const response = await api.get(`/classes/${classId}`);
  return response.data;
};

/** Create a new class */
export const createClass = async (classData) => {
  const response = await api.post('/classes/', classData);
  return response.data;
};

/** Delete a class */
export const deleteClass = async (classId) => {
  await api.delete(`/classes/${classId}`);
};

export default api;
