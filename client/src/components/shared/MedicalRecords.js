import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

const MedicalRecords = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [records, setRecords] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    patientId: '',
    appointmentId: '',
    diagnosis: '',
    prescription: '',
    notes: '',
    followUpDate: ''
  });

  useEffect(() => {
    fetchRecords();
    if (user.role === 'doctor') {
      fetchPatients();
      fetchAppointments();
    }
  }, []);

  const fetchRecords = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/medical-records');
      setRecords(response.data);
    } catch (error) {
      console.error('Error fetching medical records:', error);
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

  const fetchAppointments = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/appointments');
      setAppointments(response.data.filter(apt => apt.status === 'approved'));
    } catch (error) {
      console.error('Error fetching appointments:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/medical-records', formData);
      const patientName = patients.find(p => p.id === formData.patientId)?.name || 'Patient';
      showNotification(`Medical record created for ${patientName}!`, 'success');
      setFormData({
        patientId: '',
        appointmentId: '',
        diagnosis: '',
        prescription: '',
        notes: '',
        followUpDate: ''
      });
      setShowForm(false);
      fetchRecords();
    } catch (error) {
      console.error('Error creating medical record:', error);
      showNotification('Failed to create medical record.', 'error');
    }
  };

  return (
    <div className="medical-records">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">
          {user.role === 'doctor' ? 'Medical Records Management' : 'My Medical Records'}
        </h2>
        {user.role === 'doctor' && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'New Record'}
          </button>
        )}
      </div>

      {showForm && user.role === 'doctor' && (
        <div className="card mb-6">
          <h3 className="text-lg font-semibold mb-4">Create Medical Record</h3>
          
          <form onSubmit={handleSubmit}>
            <div className="form-row">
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
              <div className="form-group">
                <label className="form-label">Appointment (Optional)</label>
                <select
                  className="form-select"
                  value={formData.appointmentId}
                  onChange={(e) => setFormData({...formData, appointmentId: e.target.value})}
                >
                  <option value="">Select Appointment</option>
                  {appointments
                    .filter(apt => apt.patientId === formData.patientId)
                    .map(apt => (
                      <option key={apt.id} value={apt.id}>
                        {apt.appointmentNumber} - {apt.date}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Diagnosis</label>
              <textarea
                className="form-textarea"
                value={formData.diagnosis}
                onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Prescription</label>
              <textarea
                className="form-textarea"
                value={formData.prescription}
                onChange={(e) => setFormData({...formData, prescription: e.target.value})}
                rows="3"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea
                className="form-textarea"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                rows="2"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Follow-up Date</label>
              <input
                type="date"
                className="form-input"
                value={formData.followUpDate}
                onChange={(e) => setFormData({...formData, followUpDate: e.target.value})}
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Create Record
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

      <div className="records-list">
        {records.length > 0 ? (
          records.map(record => (
            <div key={record.id} className="card mb-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold">
                    {user.role === 'doctor' ? `Patient: ${record.patientName}` : `Dr. ${record.doctorName}`}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {new Date(record.createdAt).toLocaleDateString()}
                  </p>
                </div>
                {record.appointmentNumber && (
                  <span className="badge badge-info">
                    {record.appointmentNumber}
                  </span>
                )}
              </div>

              <div className="record-content">
                <div className="mb-3">
                  <h4 className="font-semibold text-sm">Diagnosis:</h4>
                  <p>{record.diagnosis}</p>
                </div>

                {record.prescription && (
                  <div className="mb-3">
                    <h4 className="font-semibold text-sm">Prescription:</h4>
                    <p>{record.prescription}</p>
                  </div>
                )}

                {record.notes && (
                  <div className="mb-3">
                    <h4 className="font-semibold text-sm">Notes:</h4>
                    <p>{record.notes}</p>
                  </div>
                )}

                {record.followUpDate && (
                  <div>
                    <h4 className="font-semibold text-sm">Follow-up Date:</h4>
                    <p>{new Date(record.followUpDate).toLocaleDateString()}</p>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-600 py-8">
            <p>No medical records found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalRecords;