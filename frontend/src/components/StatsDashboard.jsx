// components/StatsDashboard.jsx — Displays student statistics cards
import React from 'react';

function StatsDashboard({ stats }) {
  if (!stats) return null;

  return (
    <div className="stats-dashboard">
      {/* Total Students */}
      <div className="stat-card total">
        <h3>Total Students</h3>
        <div className="stat-value">{stats.total_students}</div>
      </div>

      {/* Average GPA */}
      <div className="stat-card gpa">
        <h3>Average GPA</h3>
        <div className="stat-value">{stats.average_gpa.toFixed(2)}</div>
      </div>

      {/* Students by Major */}
      <div className="stat-card major">
        <h3>By Major</h3>
        <ul className="major-list">
          {Object.entries(stats.by_major).map(([major, count]) => (
            <li key={major}>
              <span>{major}</span>
              <span>{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default StatsDashboard;
