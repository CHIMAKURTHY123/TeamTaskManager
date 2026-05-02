import React from 'react';
import { NavLink } from 'react-router-dom';
import { getUser, removeToken, removeUser } from '../services/authService';

const Layout = ({ children }) => {
  const user = getUser();

  const handleLogout = () => {
    removeToken();
    removeUser();
    window.location.href = '/login';
  };

  return (
    <div className="app-shell">
      <nav className="topbar">
        <div className="topbar-brand">
          <div className="brand">📋 Team Task Manager</div>
        </div>
        <div className="nav-links">
          <NavLink to="/" end className="nav-link">
            <span className="nav-icon">📊</span>
            Dashboard
          </NavLink>
          <NavLink to="/projects" className="nav-link">
            <span className="nav-icon">📁</span>
            Projects
          </NavLink>
          <NavLink to="/tasks" className="nav-link">
            <span className="nav-icon">✓</span>
            Tasks
          </NavLink>
          {user?.role === 'admin' && (
            <NavLink to="/contacts" className="nav-link">
              <span className="nav-icon">📞</span>
              Contacts
            </NavLink>
          )}
        </div>
        <div className="topbar-actions">
          {user ? (
            <>
              <div className="user-badge">
                <span className="user-icon">👤</span>
                <div className="user-info">
                  <span className="user-name">{user.name}</span>
                  <span className="user-role">{user.role}</span>
                </div>
              </div>
              <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <NavLink to="/login" className="nav-link">Login</NavLink>
          )}
        </div>
      </nav>
      {children}
    </div>
  );
};

export default Layout;
