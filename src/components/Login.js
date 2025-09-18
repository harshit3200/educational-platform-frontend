import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import loginBg from '../assets/login-bg.png';
import './Auth.css';

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    gmail: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:3002/api/users/login', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const { data } = response;
      login(data.user, data.token);
      navigate('/dashboard');
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message || 'Login failed. Please check your credentials.');
      } else if (error.request) {
        setError('Network error. Please check your connection.');
      } else {
        setError('An unexpected error occurred.');
      }
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="left-panel" style={{ backgroundImage: `url(${loginBg})` }}>
        <div className="overlay-text">
          <h1>Lorem Ipsum is simply</h1>
          <p>Lorem Ipsum is simply dummy text</p>
        </div>
      </div>
      <div className="right-panel">
        <div className="header">Welcome to lorem.l</div>
        <div className="tabs">
          <Link to="/" className="tab active">Login</Link>
          <Link to="/register" className="tab">Register</Link>
        </div>
        <p className="description">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="gmail">Gmail</label>
            <input 
              type="email" 
              id="gmail" 
              name="gmail"
              placeholder="Enter your Gmail address" 
              value={formData.gmail}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                placeholder="Enter your Password"
                className="password-input"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <span className="eye-icon" onClick={togglePasswordVisibility}>
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>
          </div>
          <div className="options">
            <div className="remember-me">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <button type="button" className="forgot-password-btn">Forget Password?</button>
          </div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <p className="register-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;