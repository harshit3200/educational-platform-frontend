import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome to Dashboard, {user?.username}!</h1>
        <div className="header-actions">
          <span className="user-email">{user?.email}</span>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </header>
      
      <main className="dashboard-content">
        <div className="welcome-card">
          <h2>Lorem Ipsum Dashboard</h2>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
          
          <div className="dashboard-stats">
            <div className="stat-card">
              <h3>Courses</h3>
              <p>12</p>
            </div>
            <div className="stat-card">
              <h3>Progress</h3>
              <p>75%</p>
            </div>
            <div className="stat-card">
              <h3>Achievements</h3>
              <p>5</p>
            </div>
          </div>
        </div>
        
        <div className="dashboard-actions">
          <Link to="/" className="action-card">
            <h3>Browse Courses</h3>
            <p>Explore our catalog of courses</p>
          </Link>
          <Link to="/" className="action-card">
            <h3>My Learning</h3>
            <p>Continue your learning journey</p>
          </Link>
          <Link to="/" className="action-card">
            <h3>Profile</h3>
            <p>Update your personal information</p>
          </Link>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;