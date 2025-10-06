import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './shared/Navbar';
import Footer from './shared/Footer';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <Navbar />
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Advanced Hospital
                <span className="hero-highlight"> Management System</span>
              </h1>
              <p className="hero-subtitle">
                Streamline healthcare operations with our comprehensive digital platform. 
                Manage appointments, patient records, and hospital resources efficiently.
              </p>
              <div className="hero-buttons">
                <Link to="/login" className="btn btn-primary btn-large">
                  Get Started
                </Link>
                <Link to="/register" className="btn btn-secondary btn-large">
                  Create Account
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <div className="hero-card">
                <div className="card-icon">🏥</div>
                <h3>Digital Healthcare</h3>
                <p>Modern solutions for modern healthcare</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Comprehensive Healthcare Solutions</h2>
            <p className="section-subtitle">Everything you need to manage healthcare operations</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👨‍⚕️</div>
              <h3>Doctor Portal</h3>
              <p>Manage appointments, patient records, and medical consultations with ease.</p>
              <ul className="feature-list">
                <li>Appointment Management</li>
                <li>Patient Records</li>
                <li>Hospital Information</li>
              </ul>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👤</div>
              <h3>Patient Portal</h3>
              <p>Book appointments, access medical history, and request organ transplants.</p>
              <ul className="feature-list">
                <li>Online Booking</li>
                <li>Medical History</li>
                <li>Organ Requests</li>
              </ul>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚙️</div>
              <h3>Admin Dashboard</h3>
              <p>Complete system control with hospital and doctor management capabilities.</p>
              <ul className="feature-list">
                <li>Hospital Management</li>
                <li>Doctor Registration</li>
                <li>System Reports</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">System Availability</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Secure & Private</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">∞</div>
              <div className="stat-label">Scalable Solution</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">⚡</div>
              <div className="stat-label">Fast & Reliable</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Ready to Transform Your Healthcare Management?</h2>
            <p className="cta-subtitle">Join thousands of healthcare professionals using our platform</p>
            <div className="cta-buttons">
              <Link to="/register" className="btn btn-primary btn-large">
                Start Free Trial
              </Link>
              <Link to="/login" className="btn btn-outline btn-large">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;