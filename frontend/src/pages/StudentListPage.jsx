// pages/StudentListPage.jsx — Phase 2: with search, stats, and CSV export
import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentTable from '../components/StudentTable';
import SearchBar from '../components/SearchBar';
import StatsDashboard from '../components/StatsDashboard';
import { getStudents, deleteStudent, getStudentStats, exportStudentsCSV } from '../services/api';

function StudentListPage() {
  const [students, setStudents] = useState([]);
  const [stats, setStats] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  /** Fetch students (with optional search) */
  const fetchStudents = useCallback(async (search = '') => {
    try {
      setLoading(true);
      const data = await getStudents(search);
      setStudents(data);
    } catch (error) {
      setMessage({ text: 'Failed to load students.', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, []);

  /** Fetch statistics */
  const fetchStats = useCallback(async () => {
    try {
      const data = await getStudentStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchStudents();
    fetchStats();
  }, [fetchStudents, fetchStats]);

  // Debounced search — waits 400ms after typing stops
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchStudents(searchQuery);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery, fetchStudents]);

  /** Handle student deletion */
  const handleDelete = async (studentId) => {
    if (!window.confirm(`Are you sure you want to delete student ${studentId}?`)) {
      return;
    }
    try {
      await deleteStudent(studentId);
      setMessage({ text: `Student ${studentId} deleted successfully!`, type: 'success' });
      fetchStudents(searchQuery);
      fetchStats(); // Refresh stats after deletion
    } catch (error) {
      setMessage({ text: 'Failed to delete student.', type: 'error' });
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>📋 Student List</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-export" onClick={exportStudentsCSV}>
            📥 Export CSV
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/students/new')}>
            + Add Student
          </button>
        </div>
      </div>

      {/* Statistics Dashboard */}
      <StatsDashboard stats={stats} />

      {/* Success/Error message */}
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
          <button className="message-close" onClick={() => setMessage({ text: '', type: '' })}>×</button>
        </div>
      )}

      {/* Search Bar */}
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      {/* Student Table */}
      {loading ? (
        <p>Loading students...</p>
      ) : (
        <StudentTable students={students} onDelete={handleDelete} />
      )}
    </div>
  );
}

export default StudentListPage;
