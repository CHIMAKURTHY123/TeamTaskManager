import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboard } from '../services/dashboardService';

const DashboardPage = () => {
  const [metrics, setMetrics] = useState({ totalProjects: 0, totalTasks: 0, overdueTasks: 0 });
  const [error, setError] = useState('');

  useEffect(() => {
    const loadMetrics = async () => {
      try {
        const response = await fetchDashboard();
        setMetrics(response.data);
      } catch (err) {
        setError('Unable to load dashboard data');
      }
    };
    loadMetrics();
  }, []);

  return (
    <div>
      <div className="card">
        <div className="section-title">
          <div>
            <h2>Dashboard</h2>
            <p className="small-text">Overview of your projects, tasks, and progress.</p>
          </div>
          <Link to="/projects" className="btn btn-secondary">Open Projects</Link>
        </div>

        {error && <p style={{ color: '#dc2626' }}>{error}</p>}

        <div className="stats-grid">
          <div className="stat-card">
            <p className="small-text">Total Projects</p>
            <h3>{metrics.totalProjects}</h3>
          </div>
          <div className="stat-card">
            <p className="small-text">Total Tasks</p>
            <h3>{metrics.totalTasks}</h3>
          </div>
          <div className="stat-card">
            <p className="small-text">Overdue Tasks</p>
            <h3>{metrics.overdueTasks}</h3>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-title">
          <div>
            <h3>Quick actions</h3>
            <p className="small-text">Create new work and keep your team aligned.</p>
          </div>
        </div>
        <div style={{ display: 'grid', gap: '16px' }}>
          <Link to="/projects" className="btn btn-secondary">Manage Projects</Link>
          <Link to="/tasks" className="btn btn-secondary">Manage Tasks</Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
