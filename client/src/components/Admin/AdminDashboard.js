import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import Analytics from '../shared/Analytics';
import MedicalRecords from '../shared/MedicalRecords';
import LabResults from '../shared/LabResults';
import Bills from '../shared/Bills';
import axios from 'axios';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const [hospitals, setHospitals] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [donors, setDonors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('hospitals');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [hospitalsRes, doctorsRes, donorsRes, appointmentsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/hospitals'),
        axios.get('http://localhost:5000/api/doctors'),
        axios.get('http://localhost:5000/api/donors'),
        axios.get('http://localhost:5000/api/appointments')
      ]);
      
      setHospitals(hospitalsRes.data);
      setDoctors(doctorsRes.data);
      setDonors(donorsRes.data);
      setAppointments(appointmentsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const HospitalForm = ({ hospital, onSave, onCancel }) => {
    const [formData, setFormData] = useState(hospital || {
      name: '', address: '', phone: '', specialties: ''
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        if (hospital) {
          await axios.put(`http://localhost:5000/api/hospitals/${hospital.id}`, formData);
        } else {
          await axios.post('http://localhost:5000/api/hospitals', formData);
        }
        onSave();
        fetchData();
      } catch (error) {
        console.error('Error saving hospital:', error);
      }
    };

    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">{hospital ? 'Edit' : 'Add'} Hospital</h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label">Hospital Name</label>
              <input
                type="text"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <input
                type="text"
                className="form-input"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="text"
                className="form-input"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Specialties</label>
              <input
                type="text"
                className="form-input"
                value={formData.specialties}
                onChange={(e) => setFormData({...formData, specialties: e.target.value})}
                placeholder="Comma separated"
                required
              />
            </div>
          </div>
          <div className="flex" style={{gap: '0.5rem', marginTop: '1rem'}}>
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    );
  };

  const DoctorForm = ({ onSave, onCancel }) => {
    const [formData, setFormData] = useState({
      name: '', email: '', specialty: '', hospitalId: '', phone: ''
    });

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await axios.post('http://localhost:5000/api/doctors', formData);
        onSave();
        fetchData();
      } catch (error) {
        console.error('Error saving doctor:', error);
      }
    };

    return (
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Add Doctor</h3>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group">
              <label className="form-label">Doctor Name</label>
              <input
                type="text"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-input"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Specialty</label>
              <input
                type="text"
                className="form-input"
                value={formData.specialty}
                onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                required
              />
            </div>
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
            <div className="form-group col-span-2">
              <label className="form-label">Phone</label>
              <input
                type="text"
                className="form-input"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                required
              />
            </div>
          </div>
          <div className="flex" style={{gap: '0.5rem', marginTop: '1rem'}}>
            <button type="submit" className="btn btn-primary">Save</button>
            <button type="button" onClick={onCancel} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    );
  };

  const [showHospitalForm, setShowHospitalForm] = useState(false);
  const [showDoctorForm, setShowDoctorForm] = useState(false);
  const [editingHospital, setEditingHospital] = useState(null);

  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Hospital Management</h1>
          <p className="dashboard-subtitle">Manage hospitals, doctors, and system operations</p>
        </div>

        <div className="tab-container">
          <div className="tab-list">
            {['hospitals', 'doctors', 'medical-records', 'lab-results', 'bills', 'donors', 'appointments', 'reports'].map(tab => (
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

        {activeTab === 'hospitals' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Hospitals</h2>
              <button
                onClick={() => setShowHospitalForm(true)}
                className="btn btn-primary"
              >
                Add Hospital
              </button>
            </div>

            {showHospitalForm && (
              <div className="mb-6">
                <HospitalForm
                  hospital={editingHospital}
                  onSave={() => {
                    setShowHospitalForm(false);
                    setEditingHospital(null);
                  }}
                  onCancel={() => {
                    setShowHospitalForm(false);
                    setEditingHospital(null);
                  }}
                />
              </div>
            )}

            <div className="grid">
              {hospitals.map(hospital => (
                <div key={hospital.id} className="card">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-blue-600">{hospital.name}</h3>
                      <p className="text-gray-600">{hospital.address}</p>
                      <p className="text-gray-600">{hospital.phone}</p>
                      <p className="text-sm text-green-600">{hospital.specialties}</p>
                    </div>
                    <button
                      onClick={() => {
                        setEditingHospital(hospital);
                        setShowHospitalForm(true);
                      }}
                      className="btn btn-warning"
                    >
                      Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'doctors' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Doctors</h2>
              <button
                onClick={() => setShowDoctorForm(true)}
                className="btn btn-primary"
              >
                Add Doctor
              </button>
            </div>

            {showDoctorForm && (
              <div className="mb-6">
                <DoctorForm
                  onSave={() => setShowDoctorForm(false)}
                  onCancel={() => setShowDoctorForm(false)}
                />
              </div>
            )}

            <div className="grid">
              {doctors.map(doctor => (
                <div key={doctor.id} className="card">
                  <h3 className="font-bold text-lg text-blue-600">Dr. {doctor.name}</h3>
                  <p className="text-gray-600">{doctor.specialty}</p>
                  <p className="text-gray-600">{doctor.email}</p>
                  <p className="text-gray-600">{doctor.phone}</p>
                  <p className="text-sm text-green-600">
                    {hospitals.find(h => h.id === doctor.hospitalId)?.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'appointments' && (
          <div>
            <h2 className="text-xl font-bold mb-6">All Appointments</h2>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(appointment => (
                    <tr key={appointment.id}>
                      <td>{appointment.patientName}</td>
                      <td>Dr. {appointment.doctorName}</td>
                      <td>{appointment.date}</td>
                      <td>
                        <span className={`badge ${
                          appointment.status === 'approved' ? 'badge-success' :
                          appointment.status === 'pending' ? 'badge-warning' :
                          'badge-danger'
                        }`}>
                          {appointment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'donors' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Organ Donor Registry</h2>
            <div className="grid">
              {donors.map(donor => (
                <div key={donor.id} className="card">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-blue-600">
                        {donor.type === 'donor' ? 'Donor' : 'Request'}: {donor.organType}
                      </h3>
                      <p className="text-gray-600">Blood Type: {donor.bloodType}</p>
                      <p className="text-gray-600">Patient: {donor.patientName}</p>
                      {donor.urgency && <p className="text-gray-600">Priority: {donor.urgency}</p>}
                      {donor.location && <p className="text-gray-600">Location: {donor.location}</p>}
                    </div>
                    <span className={`badge ${
                      donor.type === 'donor' ? 'badge-success' :
                      donor.urgency === 'critical' ? 'badge-danger' :
                      donor.urgency === 'high' ? 'badge-warning' : 'badge-info'
                    }`}>
                      {donor.type === 'donor' ? 'Available' : donor.urgency}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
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

        {activeTab === 'reports' && (
          <Analytics />
        )}
      </div>
      <Footer />
    </div>
  );
};

export default AdminDashboard;