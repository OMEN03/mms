import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/analytics/dashboard');
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="analytics-loading">
        <div className="loading-spinner">⏳ Loading analytics...</div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="analytics-error">
        <p>Unable to load analytics data</p>
      </div>
    );
  }

  const bedOccupancy = analytics.totalBeds > 0 
    ? ((analytics.totalBeds - analytics.availableBeds) / analytics.totalBeds * 100).toFixed(1)
    : 0;

  return (
    <div className="analytics-dashboard">
      <h2 className="text-xl font-bold mb-6">System Analytics</h2>
      
      {/* Key Metrics */}
      <div className="analytics-grid">
        <div className="analytics-card primary">
          <div className="analytics-icon">🏥</div>
          <div className="analytics-content">
            <h3>{analytics.totalHospitals}</h3>
            <p>Total Hospitals</p>
          </div>
        </div>

        <div className="analytics-card success">
          <div className="analytics-icon">👨⚕️</div>
          <div className="analytics-content">
            <h3>{analytics.totalDoctors}</h3>
            <p>Active Doctors</p>
          </div>
        </div>

        <div className="analytics-card info">
          <div className="analytics-icon">👤</div>
          <div className="analytics-content">
            <h3>{analytics.totalPatients}</h3>
            <p>Registered Patients</p>
          </div>
        </div>

        <div className="analytics-card warning">
          <div className="analytics-icon">📅</div>
          <div className="analytics-content">
            <h3>{analytics.todayAppointments}</h3>
            <p>Today's Appointments</p>
          </div>
        </div>
      </div>

      {/* Detailed Stats */}
      <div className="analytics-details">
        <div className="analytics-section">
          <h3>Appointment Status</h3>
          <div className="stats-row">
            <div className="stat-item">
              <span className="stat-label">Pending:</span>
              <span className="stat-value pending">{analytics.pendingAppointments}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Approved:</span>
              <span className="stat-value approved">{analytics.approvedAppointments}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">This Month:</span>
              <span className="stat-value">{analytics.monthlyAppointments}</span>
            </div>
          </div>
        </div>

        <div className="analytics-section">
          <h3>Hospital Capacity</h3>
          <div className="capacity-info">
            <div className="capacity-bar">
              <div 
                className="capacity-fill" 
                style={{width: `${bedOccupancy}%`}}
              ></div>
            </div>
            <div className="capacity-stats">
              <span>Occupancy: {bedOccupancy}%</span>
              <span>Available Beds: {analytics.availableBeds}/{analytics.totalBeds}</span>
            </div>
          </div>
        </div>

        <div className="analytics-section">
          <h3>Organ Donation</h3>
          <div className="stats-row">
            <div className="stat-item">
              <span className="stat-label">Active Donors:</span>
              <span className="stat-value success">{analytics.organDonors}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Pending Requests:</span>
              <span className="stat-value warning">{analytics.organRequests}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;