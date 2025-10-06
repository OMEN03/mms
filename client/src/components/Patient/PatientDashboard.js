import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import PrescriptionManager from '../shared/PrescriptionManager';
import MedicalRecords from '../shared/MedicalRecords';
import LabResults from '../shared/LabResults';
import Bills from '../shared/Bills';
import axios from 'axios';

const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [donors, setDonors] = useState([]);
  const [activeTab, setActiveTab] = useState('search');
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [showOrganForm, setShowOrganForm] = useState(false);
  const [showDonorForm, setShowDonorForm] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [hospitalsRes, doctorsRes, appointmentsRes, donorsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/hospitals'),
        axios.get('http://localhost:5000/api/doctors'),
        axios.get('http://localhost:5000/api/appointments'),
        axios.get('http://localhost:5000/api/donors')
      ]);
      
      setHospitals(hospitalsRes.data);
      setDoctors(doctorsRes.data);
      setAppointments(appointmentsRes.data);
      setDonors(donorsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const AppointmentForm = ({ onSave, onCancel }) => {
    const [formData, setFormData] = useState({
      doctorId: '',
      hospitalId: '',
      date: '',
      time: '',
      reason: '',
      patientName: user.name
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        const doctor = doctors.find(d => d.id === formData.doctorId);
        await axios.post('http://localhost:5000/api/appointments', {
          ...formData,
          doctorName: doctor?.name
        });
        onSave();
        fetchData();
      } catch (error) {
        console.error('Error booking appointment:', error);
      }
    };

    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Book Appointment</h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label">Hospital</label>
              <select
                className="form-select"
                value={formData.hospitalId}
                onChange={(e) => setFormData({...formData, hospitalId: e.target.value})}
                required
              >
                <option value="">Select Hospital</option>
                {hospitals.map(hospital => (
                  <option key={hospital.id} value={hospital.id}>{hospital.name}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Doctor</label>
              <select
                className="form-select"
                value={formData.doctorId}
                onChange={(e) => setFormData({...formData, doctorId: e.target.value})}
                required
              >
                <option value="">Select Doctor</option>
                {doctors.filter(d => !formData.hospitalId || d.hospitalId === formData.hospitalId).map(doctor => (
                  <option key={doctor.id} value={doctor.id}>Dr. {doctor.name} - {doctor.specialty}</option>
                ))}
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Date</label>
              <input
                type="date"
                className="form-input"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Time</label>
              <input
                type="time"
                className="form-input"
                value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})}
                required
              />
            </div>
            
            <div className="form-group col-span-2">
              <label className="form-label">Reason for Visit</label>
              <textarea
                className="form-textarea"
                value={formData.reason}
                onChange={(e) => setFormData({...formData, reason: e.target.value})}
                required
              />
            </div>
          </div>
          <div className="flex" style={{gap: '0.5rem', marginTop: '1rem'}}>
            <button type="submit" className="btn btn-primary">Book Appointment</button>
            <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    );
  };

  const DonorForm = ({ onSave, onCancel }) => {
    const [formData, setFormData] = useState({
      organType: '',
      bloodType: '',
      location: '',
      contactInfo: ''
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post('http://localhost:5000/api/donors', {
          ...formData,
          patientId: user.id,
          patientName: user.name,
          type: 'donor',
          status: 'available'
        });
        onSave();
        fetchData();
      } catch (error) {
        console.error('Error registering as donor:', error);
      }
    };

    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Register as Organ Donor</h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label">Organ Type</label>
              <select
                className="form-select"
                value={formData.organType}
                onChange={(e) => setFormData({...formData, organType: e.target.value})}
                required
              >
                <option value="">Select Organ</option>
                <option value="kidney">Kidney</option>
                <option value="liver">Liver</option>
                <option value="heart">Heart</option>
                <option value="lung">Lung</option>
                <option value="cornea">Cornea</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Blood Type</label>
              <select
                className="form-select"
                value={formData.bloodType}
                onChange={(e) => setFormData({...formData, bloodType: e.target.value})}
                required
              >
                <option value="">Select Blood Type</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                className="form-input"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
                placeholder="City, State"
                required
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Contact Info</label>
              <input
                type="text"
                className="form-input"
                value={formData.contactInfo}
                onChange={(e) => setFormData({...formData, contactInfo: e.target.value})}
                placeholder="Phone number"
                required
              />
            </div>
          </div>
          <div className="flex" style={{gap: '0.5rem', marginTop: '1rem'}}>
            <button type="submit" className="btn btn-success">Register as Donor</button>
            <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    );
  };

  const OrganRequestForm = ({ onSave, onCancel }) => {
    const [formData, setFormData] = useState({
      organType: '',
      bloodType: '',
      urgency: 'medium',
      medicalHistory: ''
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post('http://localhost:5000/api/donors', {
          ...formData,
          patientId: user.id,
          patientName: user.name,
          type: 'request',
          status: 'pending'
        });
        onSave();
        fetchData();
      } catch (error) {
        console.error('Error requesting organ:', error);
      }
    };

    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Request Organ Transplant</h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label">Organ Type</label>
              <select
                className="form-select"
                value={formData.organType}
                onChange={(e) => setFormData({...formData, organType: e.target.value})}
                required
              >
                <option value="">Select Organ</option>
                <option value="kidney">Kidney</option>
                <option value="liver">Liver</option>
                <option value="heart">Heart</option>
                <option value="lung">Lung</option>
                <option value="cornea">Cornea</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Blood Type</label>
              <select
                className="form-select"
                value={formData.bloodType}
                onChange={(e) => setFormData({...formData, bloodType: e.target.value})}
                required
              >
                <option value="">Select Blood Type</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Priority Level</label>
              <select
                className="form-select"
                value={formData.urgency}
                onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                required
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
                <option value="critical">Critical</option>
              </select>
            </div>
            
            <div className="form-group col-span-2">
              <label className="form-label">Medical History</label>
              <textarea
                className="form-textarea"
                value={formData.medicalHistory}
                onChange={(e) => setFormData({...formData, medicalHistory: e.target.value})}
                required
              />
            </div>
          </div>
          <div className="flex" style={{gap: '0.5rem', marginTop: '1rem'}}>
            <button type="submit" className="btn btn-danger">Submit Request</button>
            <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    );
  };

  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Patient Dashboard</h1>
          <p className="dashboard-subtitle">Book appointments and manage your healthcare</p>
        </div>

        <div className="tab-container">
          <div className="tab-list">
            {['search', 'appointments', 'prescriptions', 'medical-records', 'lab-results', 'bills', 'organ-request'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'search' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Search Hospitals & Doctors</h2>
              <button
                onClick={() => setShowAppointmentForm(true)}
                className="btn btn-primary"
              >
                Book Appointment
              </button>
            </div>

            {showAppointmentForm && (
              <div className="mb-6">
                <AppointmentForm
                  onSave={() => setShowAppointmentForm(false)}
                  onCancel={() => setShowAppointmentForm(false)}
                />
              </div>
            )}

            <div className="grid grid-cols-2">
              <div>
                <h3 className="text-lg font-bold mb-4">Hospitals</h3>
                <div className="grid">
                  {hospitals.map(hospital => (
                    <div key={hospital.id} className="card">
                      <h4 className="font-bold text-blue-600">{hospital.name}</h4>
                      <p className="text-gray-600 text-sm">{hospital.address}</p>
                      <p className="text-gray-600 text-sm">{hospital.phone}</p>
                      <p className="text-green-600 text-sm font-semibold">{hospital.specialties}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4">Doctors</h3>
                <div className="grid">
                  {doctors.map(doctor => (
                    <div key={doctor.id} className="card">
                      <h4 className="font-bold text-blue-600">Dr. {doctor.name}</h4>
                      <p className="text-gray-600 text-sm">{doctor.specialty}</p>
                      <p className="text-gray-600 text-sm">{doctor.phone}</p>
                      <p className="text-green-600 text-sm font-semibold">
                        {hospitals.find(h => h.id === doctor.hospitalId)?.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div>
            <h2 className="text-xl font-bold mb-6">My Appointments</h2>
            <div className="grid">
              {appointments.map(appointment => (
                <div key={appointment.id} className="card">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-blue-600">Dr. {appointment.doctorName}</h3>
                      <p className="text-gray-600"><strong>Date:</strong> {appointment.date}</p>
                      <p className="text-gray-600"><strong>Time:</strong> {appointment.time}</p>
                      <p className="text-gray-600"><strong>Reason:</strong> {appointment.reason}</p>
                    </div>
                    <span className={`badge ${
                      appointment.status === 'approved' ? 'badge-success' :
                      appointment.status === 'pending' ? 'badge-warning' :
                      'badge-danger'
                    }`}>
                      {appointment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'organ-request' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Organ Transplant</h2>
              <div className="flex" style={{gap: '0.5rem'}}>
                <button
                  onClick={() => setShowOrganForm(true)}
                  className="btn btn-danger"
                >
                  Request Organ
                </button>
                <button
                  onClick={() => setShowDonorForm(true)}
                  className="btn btn-success"
                >
                  Become Donor
                </button>
              </div>
            </div>

            {showOrganForm && (
              <div className="mb-6">
                <OrganRequestForm
                  onSave={() => setShowOrganForm(false)}
                  onCancel={() => setShowOrganForm(false)}
                />
              </div>
            )}

            {showDonorForm && (
              <div className="mb-6">
                <DonorForm
                  onSave={() => setShowDonorForm(false)}
                  onCancel={() => setShowDonorForm(false)}
                />
              </div>
            )}

            <div>
              <h3 className="text-lg font-bold mb-4">Available Donors</h3>
              <div className="grid">
                {donors.filter(d => d.type === 'donor').map(donor => (
                  <div key={donor.id} className="card">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-green-600">{donor.organType} Donor</h4>
                        <p className="text-gray-600">Blood Type: {donor.bloodType}</p>
                        <p className="text-gray-600">Location: {donor.location}</p>
                      </div>
                      <span className="badge badge-success">Available</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'prescriptions' && (
          <PrescriptionManager />
        )}

        {activeTab === 'medical-records' && (
          <MedicalRecords />
        )}

        {activeTab === 'lab-results' && (
          <LabResults />
        )}

        {activeTab === 'bills' && (
          <Bills />
        )}
      </div>
      <Footer />
    </div>
  );
};

export default PatientDashboard;