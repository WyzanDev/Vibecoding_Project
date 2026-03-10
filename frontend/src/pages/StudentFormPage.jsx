// pages/StudentFormPage.jsx — Page for adding/editing a student
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StudentForm from '../components/StudentForm';
import { getStudent, createStudent, updateStudent } from '../services/api';

function StudentFormPage() {
  const { studentId } = useParams(); // If present, we're editing
  const navigate = useNavigate();
  const isEdit = Boolean(studentId);

  const [initialData, setInitialData] = useState(null);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(isEdit);

  // Fetch student data when editing
  useEffect(() => {
    if (isEdit) {
      const fetchStudent = async () => {
        try {
          const data = await getStudent(studentId);
          setInitialData(data);
        } catch (error) {
          setMessage({ text: 'Failed to load student data.', type: 'error' });
        } finally {
          setLoading(false);
        }
      };
      fetchStudent();
    }
  }, [studentId, isEdit]);

  /** Handle form submission (create or update) */
  const handleSubmit = async (formData) => {
    try {
      if (isEdit) {
        // When editing, don't send student_id in the body
        const { student_id, ...updateData } = formData;
        await updateStudent(studentId, updateData);
        setMessage({ text: 'Student updated successfully!', type: 'success' });
      } else {
        await createStudent(formData);
        setMessage({ text: 'Student added successfully!', type: 'success' });
      }
      // Redirect to list after a brief delay
      setTimeout(() => navigate('/'), 1000);
    } catch (error) {
      const detail = error.response?.data?.detail || 'An error occurred.';
      setMessage({ text: detail, type: 'error' });
    }
  };

  return (
    <div className="page" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <div className="page-header">
        <h1>{isEdit ? '✏️ Sửa Thông Tin' : '➕ Thêm Sinh Viên'}</h1>
        <button className="btn btn-secondary" onClick={() => navigate('/')}>
          ← Quay lại
        </button>
      </div>

      {/* Success/Error message */}
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
          <button className="message-close" onClick={() => setMessage({ text: '', type: '' })}>×</button>
        </div>
      )}

      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <StudentForm initialData={initialData} onSubmit={handleSubmit} isEdit={isEdit} />
      )}
    </div>
  );
}

export default StudentFormPage;
