import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NotificationCenter from './NotificationCenter';
import EmergencyAlert from './EmergencyAlert';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <>
      <nav className="navbar">
        <div className="container flex justify-between items-center">
          <Link to="/" className="nav-brand">
            🏥 Hospital Management System
          </Link>
          
          <div className="nav-menu">
            {user ? (
              <div className="nav-user">
                <NotificationCenter />
                <Link to="/profile" className="profile-link">
                  👤 {user.name}
                </Link>
                <span className="badge badge-info">{user.role}</span>
                <button onClick={logout} className="btn btn-danger">
                  Logout
                </button>
              </div>
            ) : (
              <div className="nav-links">
                <Link to="/login" className="btn btn-primary">Login</Link>
                <Link to="/register" className="btn btn-success">Register</Link>
              </div>
            )}
          </div>
        </div>
      </nav>
      <EmergencyAlert />
    </>
  );
};

export default Navbar;