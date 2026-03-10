// pages/ClassListPage.jsx — List all classes, allow creation and deletion
import React, { useState, useEffect } from 'react';
import { getClasses, deleteClass, createClass } from '../services/api';
import ClassForm from '../components/ClassForm';

function ClassListPage() {
  const [classes, setClasses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(true);

  const fetchClasses = async () => {
    try {
      setLoading(true);
      const data = await getClasses();
      setClasses(data);
    } catch (error) {
      setMessage({ text: 'Lỗi tải danh sách lớp học.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleDelete = async (classId) => {
    const confirmMessage = `Bạn có chắc chắn muốn xóa lớp ${classId} không?\n\nCẢNH BÁO: TẤT CẢ SINH VIÊN THUỘC LỚP NÀY SẼ BỊ XÓA THEO!`;
    if (!window.confirm(confirmMessage)) {
      return;
    }
    try {
      await deleteClass(classId);
      setMessage({ text: `Đã xóa lớp ${classId} và các sinh viên liên quan.`, type: 'success' });
      fetchClasses();
    } catch (error) {
      setMessage({ text: 'Lỗi khi xóa lớp học.', type: 'error' });
    }
  };

  const handleCreate = async (formData) => {
    try {
      await createClass(formData);
      setMessage({ text: 'Thêm lớp học thành công!', type: 'success' });
      setShowForm(false);
      fetchClasses();
    } catch (error) {
      const detail = error.response?.data?.detail || 'Lỗi khi thêm lớp học.';
      setMessage({ text: detail, type: 'error' });
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>🏫 Quản Lý Lớp Học</h1>
        {!showForm && (
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Thêm Lớp Mới
          </button>
        )}
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
          <button className="message-close" onClick={() => setMessage({ text: '', type: '' })}>×</button>
        </div>
      )}

      {showForm && (
        <div style={{ marginBottom: '2rem' }}>
          <h3>Tạo Lớp Học Mới</h3>
          <ClassForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
        </div>
      )}

      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : classes.length === 0 ? (
        <p className="empty-message">Chưa có lớp học nào.</p>
      ) : (
        <div className="table-container">
          <table className="student-table">
            <thead>
              <tr>
                <th>Mã Lớp</th>
                <th>Tên Lớp</th>
                <th>Cố Vấn</th>
                <th>Hành Nộng</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((cls) => (
                <tr key={cls.class_id}>
                  <td>{cls.class_id}</td>
                  <td>{cls.class_name}</td>
                  <td>{cls.advisor}</td>
                  <td>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleDelete(cls.class_id)}
                    >
                      Xóa Lớp
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ClassListPage;
