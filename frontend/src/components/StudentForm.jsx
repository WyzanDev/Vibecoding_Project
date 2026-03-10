// components/StudentForm.jsx — Form with class dropdown (Phase 2)
import React, { useState, useEffect } from 'react';
import { getClasses } from '../services/api';

function StudentForm({ initialData, onSubmit, isEdit }) {
  const [formData, setFormData] = useState({
    student_id: '',
    name: '',
    birth_year: '',
    major: '',
    gpa: '',
    class_id: '',
  });
  const [errors, setErrors] = useState({});
  const [classes, setClasses] = useState([]);

  // Fetch available classes for the dropdown
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const data = await getClasses();
        setClasses(data);
      } catch (error) {
        console.error('Failed to load classes:', error);
      }
    };
    fetchClasses();
  }, []);

  // Pre-fill form when editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        student_id: initialData.student_id || '',
        name: initialData.name || '',
        birth_year: initialData.birth_year || '',
        major: initialData.major || '',
        gpa: initialData.gpa !== undefined ? initialData.gpa : '',
        class_id: initialData.class_id || '',
      });
    }
  }, [initialData]);

  /** Validate form fields */
  const validate = () => {
    const newErrors = {};

    if (!formData.student_id.trim()) newErrors.student_id = 'Student ID is required';
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.birth_year) {
      newErrors.birth_year = 'Birth year is required';
    } else if (formData.birth_year < 1900 || formData.birth_year > 2010) {
      newErrors.birth_year = 'Birth year must be between 1900 and 2010';
    }
    if (!formData.major.trim()) newErrors.major = 'Major is required';
    if (formData.gpa === '' || formData.gpa === null) {
      newErrors.gpa = 'GPA is required';
    } else if (formData.gpa < 0 || formData.gpa > 4) {
      newErrors.gpa = 'GPA must be between 0 and 4';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'birth_year' || name === 'gpa' ? (value === '' ? '' : Number(value)) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Send class_id as null if empty string
      const submitData = {
        ...formData,
        class_id: formData.class_id || null,
      };
      onSubmit(submitData);
    }
  };

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="student_id">Student ID</label>
        <input
          id="student_id"
          type="text"
          name="student_id"
          value={formData.student_id}
          onChange={handleChange}
          disabled={isEdit}
          placeholder="e.g. SV001"
        />
        {errors.student_id && <span className="error">{errors.student_id}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Full name"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="birth_year">Birth Year</label>
        <input
          id="birth_year"
          type="number"
          name="birth_year"
          value={formData.birth_year}
          onChange={handleChange}
          placeholder="e.g. 2002"
        />
        {errors.birth_year && <span className="error">{errors.birth_year}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="major">Major</label>
        <input
          id="major"
          type="text"
          name="major"
          value={formData.major}
          onChange={handleChange}
          placeholder="e.g. Computer Science"
        />
        {errors.major && <span className="error">{errors.major}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="gpa">GPA</label>
        <input
          id="gpa"
          type="number"
          name="gpa"
          step="0.1"
          min="0"
          max="4"
          value={formData.gpa}
          onChange={handleChange}
          placeholder="0.0 - 4.0"
        />
        {errors.gpa && <span className="error">{errors.gpa}</span>}
      </div>

      {/* Phase 2: Class dropdown */}
      <div className="form-group">
        <label htmlFor="class_id">Class</label>
        <select
          id="class_id"
          name="class_id"
          value={formData.class_id}
          onChange={handleChange}
        >
          <option value="">-- No Class --</option>
          {classes.map((cls) => (
            <option key={cls.class_id} value={cls.class_id}>
              {cls.class_id} — {cls.class_name}
            </option>
          ))}
        </select>
      </div>

      <button type="submit" className="btn btn-primary">
        {isEdit ? 'Update Student' : 'Add Student'}
      </button>
    </form>
  );
}

export default StudentForm;
