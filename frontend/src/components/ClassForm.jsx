// components/ClassForm.jsx — Form for creating a class
import React, { useState } from 'react';

function ClassForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    class_id: '',
    class_name: '',
    advisor: '',
  });
  const [errors, setErrors] = useState({});

  /** Validate form fields */
  const validate = () => {
    const newErrors = {};
    if (!formData.class_id.trim()) newErrors.class_id = 'Class ID is required';
    if (!formData.class_name.trim()) newErrors.class_name = 'Class name is required';
    if (!formData.advisor.trim()) newErrors.advisor = 'Advisor is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form className="student-form" onSubmit={handleSubmit} style={{ margin: '1rem 0' }}>
      <div className="form-group">
        <label htmlFor="class_id">Mã Lớp (Class ID)</label>
        <input
          id="class_id"
          type="text"
          name="class_id"
          value={formData.class_id}
          onChange={handleChange}
          placeholder="VD: CLS005"
        />
        {errors.class_id && <span className="error">{errors.class_id}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="class_name">Tên Lớp (Class Name)</label>
        <input
          id="class_name"
          type="text"
          name="class_name"
          value={formData.class_name}
          onChange={handleChange}
          placeholder="VD: Computer Science 2024"
        />
        {errors.class_name && <span className="error">{errors.class_name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="advisor">Giáo viên Cố Vấn (Advisor)</label>
        <input
          id="advisor"
          type="text"
          name="advisor"
          value={formData.advisor}
          onChange={handleChange}
          placeholder="Trần Văn A"
        />
        {errors.advisor && <span className="error">{errors.advisor}</span>}
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button type="submit" className="btn btn-primary">
          Lưu Lớp Học
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Hủy
        </button>
      </div>
    </form>
  );
}

export default ClassForm;
