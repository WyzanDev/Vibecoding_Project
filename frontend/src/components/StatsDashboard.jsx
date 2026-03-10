// components/StatsDashboard.jsx — Displays student statistics cards and visual charts
import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

// Register Chart.js models
ChartJS.register(
  ArcElement, Tooltip, Legend,
  CategoryScale, LinearScale, BarElement, Title
);

function StatsDashboard({ stats }) {
  if (!stats) return null;

  // Prepare data for Pie Chart (Students by Major)
  const majorLabels = Object.keys(stats.by_major);
  const majorData = Object.values(stats.by_major);
  
  const pieChartData = {
    labels: majorLabels,
    datasets: [
      {
        data: majorData,
        backgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'
        ],
        hoverBackgroundColor: [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'
        ]
      }
    ]
  };

  // Prepare data for Bar Chart (Students by Class)
  const classLabels = Object.keys(stats.by_class);
  const classData = Object.values(stats.by_class);

  const barChartData = {
    labels: classLabels,
    datasets: [
      {
        label: 'Số sinh viên',
        data: classData,
        backgroundColor: '#667eea',
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  return (
    <div className="stats-dashboard-container">
      {/* Cards Row */}
      <div className="stats-dashboard">
        <div className="stat-card total">
          <h3>Tổng Sinh Viên</h3>
          <div className="stat-value">{stats.total_students}</div>
        </div>

        <div className="stat-card major">
          <h3>Tổng Lớp Học</h3>
          <div className="stat-value">{stats.total_classes !== undefined ? stats.total_classes : '--'}</div>
        </div>

        <div className="stat-card gpa">
          <h3>Điểm TB Chung (GPA)</h3>
          <div className="stat-value">{stats.average_gpa.toFixed(2)}</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem', marginBottom: '2rem' }}>
        
        {/* Pie Chart */}
        <div className="chart-container" style={{ background: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)', height: '350px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: '#4a5568' }}>Theo Chuyên Ngành</h3>
          <div style={{ position: 'relative', height: '80%', width: '100%' }}>
            {majorLabels.length > 0 ? (
               <Pie data={pieChartData} options={{...chartOptions, maintainAspectRatio: false}} />
            ) : (
               <p style={{textAlign: 'center', color: '#a0aec0'}}>Chưa có dữ liệu</p>
            )}
          </div>
        </div>

        {/* Bar Chart */}
        <div className="chart-container" style={{ background: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 1px 6px rgba(0,0,0,0.08)', height: '350px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: '#4a5568' }}>SV Từng Lớp</h3>
          <div style={{ position: 'relative', height: '80%', width: '100%' }}>
             {classLabels.length > 0 ? (
                 <Bar 
                   data={barChartData} 
                   options={{
                     ...chartOptions, 
                     maintainAspectRatio: false,
                     plugins: { legend: { display: false } }
                   }} 
                 />
             ) : (
                 <p style={{textAlign: 'center', color: '#a0aec0'}}>Chưa có dữ liệu</p>
             )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default StatsDashboard;
