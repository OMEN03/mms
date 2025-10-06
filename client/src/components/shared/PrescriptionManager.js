import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

const PrescriptionManager = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [prescriptions, setPrescriptions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patientId: '',
    medications: [{ name: '', dosage: '', frequency: '', duration: '' }],
    instructions: '',
    duration: '',
    refills: 0
  });

  useEffect(() => {
    fetchPrescriptions();
    if (user.role === 'doctor') {
      fetchPatients();
    }
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/prescriptions');
      setPrescriptions(response.data);
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
    }
  };

  const fetchPatients = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/appointments');
      const uniquePatients = response.data
        .filter(apt => apt.status === 'approved')
        .reduce((acc, apt) => {
          if (!acc.find(p => p.id === apt.patientId)) {
            acc.push({ id: apt.patientId, name: apt.patientName });
          }
          return acc;
        }, []);
      setPatients(uniquePatients);
    } catch (error) {
      console.error('Error fetching patients:', error);
    }
  };

  const addMedication = () => {
    setFormData({
      ...formData,
      medications: [...formData.medications, { name: '', dosage: '', frequency: '', duration: '' }]
    });
  };

  const removeMedication = (index) => {
    const newMedications = formData.medications.filter((_, i) => i !== index);
    setFormData({ ...formData, medications: newMedications });
  };

  const updateMedication = (index, field, value) => {
    const newMedications = [...formData.medications];
    newMedications[index][field] = value;
    setFormData({ ...formData, medications: newMedications });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/prescriptions', formData);
      const patientName = patients.find(p => p.id === formData.patientId)?.name || 'Patient';
      showNotification(`Prescription created successfully for ${patientName}!`, 'success');
      setFormData({
        patientId: '',
        medications: [{ name: '', dosage: '', frequency: '', duration: '' }],
        instructions: '',
        duration: '',
        refills: 0
      });
      setShowForm(false);
      fetchPrescriptions();
    } catch (error) {
      console.error('Error creating prescription:', error);
      showNotification('Failed to create prescription. Please try again.', 'error');
    }
  };

  return (
    <div className="prescription-manager">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">
          {user.role === 'doctor' ? 'Prescription Management' : 'My Prescriptions'}
        </h2>
        {user.role === 'doctor' && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'New Prescription'}
          </button>
        )}
      </div>

      {showForm && user.role === 'doctor' && (
        <div className="card mb-6">
          <h3 className="text-lg font-semibold mb-4">Create New Prescription</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Patient</label>
              <select
                className="form-select"
                value={formData.patientId}
                onChange={(e) => setFormData({...formData, patientId: e.target.value})}
                required
              >
                <option value="">Select Patient</option>
                {patients.map(patient => (
                  <option key={patient.id} value={patient.id}>{patient.name}</option>
                ))}
              </select>
            </div>

            <div className="medications-section">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold">Medications</h4>
                <button
                  type="button"
                  onClick={addMedication}
                  className="btn btn-success"
                  style={{padding: '0.5rem 1rem'}}
                >
                  Add Medication
                </button>
              </div>

              {formData.medications.map((medication, index) => (
                <div key={index} className="medication-item">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Medication Name</label>
                      <input
                        type="text"
                        className="form-input"
                        value={medication.name}
                        onChange={(e) => updateMedication(index, 'name', e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Dosage</label>
                      <input
                        type="text"
                        className="form-input"
                        value={medication.dosage}
                        onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                        placeholder="e.g., 500mg"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Frequency</label>
                      <select
                        className="form-select"
                        value={medication.frequency}
                        onChange={(e) => updateMedication(index, 'frequency', e.target.value)}
                        required
                      >
                        <option value="">Select Frequency</option>
                        <option value="Once daily">Once daily</option>
                        <option value="Twice daily">Twice daily</option>
                        <option value="Three times daily">Three times daily</option>
                        <option value="Four times daily">Four times daily</option>
                        <option value="As needed">As needed</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Duration</label>
                      <input
                        type="text"
                        className="form-input"
                        value={medication.duration}
                        onChange={(e) => updateMedication(index, 'duration', e.target.value)}
                        placeholder="e.g., 7 days"
                        required
                      />
                    </div>
                  </div>

                  {formData.medications.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMedication(index)}
                      className="btn btn-danger"
                      style={{padding: '0.25rem 0.5rem', fontSize: '0.875rem'}}
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Overall Duration</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.duration}
                  onChange={(e) => setFormData({...formData, duration: e.target.value})}
                  placeholder="e.g., 30 days"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Refills Allowed</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.refills}
                  onChange={(e) => setFormData({...formData, refills: parseInt(e.target.value)})}
                  min="0"
                  max="5"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Special Instructions</label>
              <textarea
                className="form-textarea"
                value={formData.instructions}
                onChange={(e) => setFormData({...formData, instructions: e.target.value})}
                rows="3"
                placeholder="Additional instructions for the patient..."
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Create Prescription
              </button>
              <button 
                type="button" 
                onClick={() => setShowForm(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Prescriptions List */}
      <div className="prescriptions-list">
        {prescriptions.length > 0 ? (
          prescriptions.map(prescription => (
            <div key={prescription.id} className="prescription-card">
              <div className="prescription-header">
                <div>
                  <h3 className="prescription-number">#{prescription.prescriptionNumber}</h3>
                  <p className="prescription-patient">
                    {user.role === 'doctor' ? `Patient: ${prescription.patientName}` : `Dr. ${prescription.doctorName}`}
                  </p>
                </div>
                <div className="prescription-status">
                  <span className={`badge ${prescription.status === 'active' ? 'badge-success' : 'badge-warning'}`}>
                    {prescription.status}
                  </span>
                  <small className="prescription-date">
                    {new Date(prescription.issuedDate).toLocaleDateString()}
                  </small>
                </div>
              </div>

              <div className="prescription-content">
                <div className="medications-list">
                  <h4 className="font-semibold mb-2">Medications:</h4>
                  {prescription.medications.map((med, index) => (
                    <div key={index} className="medication-detail">
                      <strong>{med.name}</strong> - {med.dosage}
                      <br />
                      <small>{med.frequency} for {med.duration}</small>
                    </div>
                  ))}
                </div>

                {prescription.instructions && (
                  <div className="prescription-instructions">
                    <h4 className="font-semibold mb-2">Instructions:</h4>
                    <p>{prescription.instructions}</p>
                  </div>
                )}

                <div className="prescription-details">
                  <div className="detail-item">
                    <span>Duration:</span> {prescription.duration}
                  </div>
                  <div className="detail-item">
                    <span>Refills:</span> {prescription.refills}
                  </div>
                  <div className="detail-item">
                    <span>Expires:</span> {new Date(prescription.expiryDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-600 py-8">
            <p>No prescriptions found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PrescriptionManager;