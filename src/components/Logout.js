import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Logout.css';

function Logout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    logout();
    
    const timer = setTimeout(() => {
      navigate('/');
    }, 2000);
    
    return () => clearTimeout(timer);
  }, [logout, navigate]);

  return (
    <div className="logout-container">
      <div className="logout-content">
        <h1>You have been successfully logged out.</h1>
        <p>Thank you for using our platform. Redirecting to login page...</p>
        <div className="loading-spinner"></div>
      </div>
    </div>
  );
}

export default Logout;