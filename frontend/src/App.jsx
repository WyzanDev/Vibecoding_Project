// App.jsx — Main application with React Router
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentListPage from './pages/StudentListPage';
import StudentFormPage from './pages/StudentFormPage';

function App() {
  return (
    <Router>
      <div className="app">
        {/* Navigation bar */}
        <nav className="navbar">
          <div className="navbar-brand">
            <Link to="/">🎓 Student Management</Link>
          </div>
          <div className="navbar-links">
            <Link to="/">Students</Link>
            <Link to="/students/new">Add Student</Link>
          </div>
        </nav>

        {/* Main content area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<StudentListPage />} />
            <Route path="/students/new" element={<StudentFormPage />} />
            <Route path="/students/:studentId/edit" element={<StudentFormPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <p>Student Management System © 2024</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
