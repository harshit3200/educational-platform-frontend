import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import registerBg from '../assets/register-bg.png';
import './Auth.css';

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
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
      const response = await axios.post('http://localhost:3002/api/users/register', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const { data } = response;
      navigate('/');
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message || 'Registration failed. Please try again.');
      } else if (error.request) {
        setError('Network error. Please check your connection.');
      } else {
        setError('An unexpected error occurred.');
      }
      console.error('Registration error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="left-panel" style={{ backgroundImage: `url(${registerBg})` }}>
        <div className="overlay-text">
          <h1>Lorem Ipsum is simply</h1>
          <p>Lorem Ipsum is simply dummy text</p>
        </div>
      </div>
      <div className="right-panel">
        <div className="header">Welcome to lorem.l</div>
        <div className="tabs">
          <Link to="/" className="tab">Login</Link>
          <Link to="/register" className="tab active">Register</Link>
        </div>
        <p className="description">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              placeholder="Enter your Name" 
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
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
                minLength="6"
              />
              <span className="eye-icon" onClick={togglePasswordVisibility}>
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>
          </div>
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>
        
        <p className="register-link">
          Already have an account? <Link to="/">Login here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;