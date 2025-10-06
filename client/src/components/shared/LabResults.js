import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

const LabResults = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [results, setResults] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patientId: '',
    testType: '',
    results: '',
    normalRange: '',
    notes: ''
  });

  useEffect(() => {
    fetchResults();
    if (user.role === 'doctor') {
      fetchPatients();
    }
  }, []);

  const fetchResults = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/lab-results');
      setResults(response.data);
    } catch (error) {
      console.error('Error fetching lab results:', error);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/lab-results', formData);
      const patientName = patients.find(p => p.id === formData.patientId)?.name || 'Patient';
      showNotification(`Lab result added for ${patientName}!`, 'success');
      setFormData({
        patientId: '',
        testType: '',
        results: '',
        normalRange: '',
        notes: ''
      });
      setShowForm(false);
      fetchResults();
    } catch (error) {
      console.error('Error creating lab result:', error);
      showNotification('Failed to add lab result.', 'error');
    }
  };

  const testTypes = [
    'Blood Test - Complete Blood Count (CBC)',
    'Blood Test - Basic Metabolic Panel',
    'Blood Test - Lipid Panel',
    'Blood Test - Liver Function Test',
    'Blood Test - Thyroid Function Test',
    'Urine Test - Urinalysis',
    'X-Ray - Chest',
    'X-Ray - Bone',
    'CT Scan',
    'MRI Scan',
    'Ultrasound',
    'ECG/EKG',
    'Other'
  ];

  return (
    <div className="lab-results">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">
          {user.role === 'doctor' ? 'Lab Results Management' : 'My Lab Results'}
        </h2>
        {user.role === 'doctor' && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'Add Result'}
          </button>
        )}
      </div>

      {showForm && user.role === 'doctor' && (
        <div className="card mb-6">
          <h3 className="text-lg font-semibold mb-4">Add Lab Result</h3>
          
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
                <label className="form-label">Test Type</label>
                <select
                  className="form-select"
                  value={formData.testType}
                  onChange={(e) => setFormData({...formData, testType: e.target.value})}
                  required
                >
                  <option value="">Select Test Type</option>
                  {testTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Results</label>
              <textarea
                className="form-textarea"
                value={formData.results}
                onChange={(e) => setFormData({...formData, results: e.target.value})}
                rows="4"
                placeholder="Enter test results..."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Normal Range</label>
              <input
                type="text"
                className="form-input"
                value={formData.normalRange}
                onChange={(e) => setFormData({...formData, normalRange: e.target.value})}
                placeholder="e.g., 4.5-11.0 x10³/μL"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea
                className="form-textarea"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                rows="2"
                placeholder="Additional notes..."
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Add Result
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

      <div className="results-list">
        {results.length > 0 ? (
          results.map(result => (
            <div key={result.id} className="card mb-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold">{result.testType}</h3>
                  <p className="text-sm text-gray-600">
                    {user.role === 'doctor' ? `Patient: ${result.patientName}` : `Dr. ${result.doctorName}`}
                  </p>
                  <p className="text-sm text-gray-600">
                    Test Date: {new Date(result.testDate).toLocaleDateString()}
                  </p>
                </div>
                <span className={`badge ${result.status === 'completed' ? 'badge-success' : 'badge-warning'}`}>
                  {result.status}
                </span>
              </div>

              <div className="result-content">
                <div className="mb-3">
                  <h4 className="font-semibold text-sm">Results:</h4>
                  <p className="whitespace-pre-wrap">{result.results}</p>
                </div>

                {result.normalRange && (
                  <div className="mb-3">
                    <h4 className="font-semibold text-sm">Normal Range:</h4>
                    <p>{result.normalRange}</p>
                  </div>
                )}

                {result.notes && (
                  <div>
                    <h4 className="font-semibold text-sm">Notes:</h4>
                    <p>{result.notes}</p>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-center text-gray-600 py-8">
            <p>No lab results found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LabResults;