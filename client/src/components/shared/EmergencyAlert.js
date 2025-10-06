import React, { useState } from 'react';
import axios from 'axios';

const EmergencyAlert = () => {
  const [showEmergency, setShowEmergency] = useState(false);
  const [emergencyHospitals, setEmergencyHospitals] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleEmergency = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/emergency/hospitals');
      setEmergencyHospitals(response.data);
      setShowEmergency(true);
    } catch (error) {
      console.error('Error fetching emergency hospitals:', error);
    }
    setLoading(false);
  };

  if (showEmergency) {
    return (
      <div className="emergency-overlay">
        <div className="emergency-modal">
          <div className="emergency-header">
            <h2>🚨 Emergency Hospitals</h2>
            <button 
              onClick={() => setShowEmergency(false)}
              className="btn btn-secondary"
            >
              Close
            </button>
          </div>
          
          <div className="emergency-content">
            <p className="emergency-info">
              Nearest hospitals with emergency services and available beds:
            </p>
            
            <div className="emergency-hospitals">
              {emergencyHospitals.map(hospital => (
                <div key={hospital.id} className="emergency-hospital-card">
                  <h3>{hospital.name}</h3>
                  <p>📍 {hospital.address}</p>
                  <p>📞 {hospital.phone}</p>
                  <p>🛏️ Available Beds: <strong>{hospital.availableBeds}</strong></p>
                  <a 
                    href={`tel:${hospital.phone}`} 
                    className="btn btn-danger"
                    style={{marginTop: '0.5rem'}}
                  >
                    Call Now
                  </a>
                </div>
              ))}
            </div>
            
            <div className="emergency-actions">
              <a href="tel:911" className="btn btn-danger btn-large">
                📞 Call 911
              </a>
              <a href="tel:108" className="btn btn-danger btn-large">
                🚑 Ambulance (108)
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button 
      onClick={handleEmergency}
      className="emergency-btn"
      disabled={loading}
      title="Emergency Services"
    >
      {loading ? '⏳' : '🚨'} Emergency
    </button>
  );
};

export default EmergencyAlert;