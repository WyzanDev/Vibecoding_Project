// components/StudentTable.jsx — Student table with class column (Phase 2)
import React from 'react';
import { useNavigate } from 'react-router-dom';

function StudentTable({ students, onDelete }) {
  const navigate = useNavigate();

  if (students.length === 0) {
    return <p className="empty-message">No students found.</p>;
  }

  return (
    <div className="table-container">
      <table className="student-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Major</th>
            <th>GPA</th>
            <th>Class</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.student_id}>
              <td>{student.student_id}</td>
              <td>{student.name}</td>
              <td>{student.major}</td>
              <td>{student.gpa.toFixed(1)}</td>
              <td>{student.class_id || '—'}</td>
              <td className="action-buttons">
                <button
                  className="btn btn-edit"
                  onClick={() => navigate(`/students/${student.student_id}/edit`)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-delete"
                  onClick={() => onDelete(student.student_id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
