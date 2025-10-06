import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { showNotification } = useNotification();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await login(formData.email, formData.password);
      showNotification(`Welcome back, ${user.name}! Login successful.`, 'success');
      navigate(`/${user.role}`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Login failed';
      setError(errorMsg);
      showNotification(errorMsg, 'error');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Hospital Login</h2>
        
        {error && (
          <div className="alert alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              required
              className="form-input"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              required
              className="form-input"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{width: '100%', marginBottom: '1.5rem'}}>
            Sign In
          </button>
        </form>

        <div className="text-center">
          <p style={{color: '#64748b', marginBottom: '1rem'}}>
            Don't have an account?{' '}
            <Link to="/register" className="auth-link">
              Create Account
            </Link>
          </p>
        </div>

        {/* <div className="card" style={{background: '#f8fafc', padding: '1rem', marginTop: '1rem'}}>
          <p style={{fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem', fontWeight: '600'}}>Demo Credentials:</p>
          <p style={{fontSize: '0.875rem', color: '#374151'}}>Admin: admin@hospital.com / admin123</p>
        </div> */}
      </div>
    </div>
  );
};

export default Login;