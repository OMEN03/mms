import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>🏥 Hospital Management System</h3>
            <p>Comprehensive healthcare management platform designed for modern hospitals. Streamline operations, manage appointments, and enhance patient care with our integrated solution.</p>
          </div>
          <div className="footer-links">
            <div className="footer-section">
              <h4>Quick Access</h4>
              <Link to="/login">Login Portal</Link>
              <Link to="/register">Create Account</Link>
              <Link to="/">Home</Link>
            </div>
            <div className="footer-section">
              <h4>System Features</h4>
              <span>Admin Dashboard</span>
              <span>Doctor Portal</span>
              <span>Patient Portal</span>
              <span>Organ Donor Registry</span>
            </div>
            <div className="footer-section">
              <h4>About System</h4>
              <span>Appointment Management</span>
              <span>Patient Records</span>
              <span>Hospital Management</span>
              <span>Medical Reports</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Hospital Management System. Built with React & Node.js. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;