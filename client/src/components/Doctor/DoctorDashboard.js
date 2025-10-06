import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../shared/Navbar';
import Footer from '../shared/Footer';
import PrescriptionManager from '../shared/PrescriptionManager';
import MedicalRecords from '../shared/MedicalRecords';
import LabResults from '../shared/LabResults';
import Bills from '../shared/Bills';
import axios from 'axios';

const DoctorDashboard = () => {
  const { user, logout } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [hospital, setHospital] = useState(null);
  const [activeTab, setActiveTab] = useState('appointments');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const appointmentsRes = await axios.get('http://localhost:5000/api/appointments');
      const hospitalsRes = await axios.get('http://localhost:5000/api/hospitals');
      const doctorsRes = await axios.get('http://localhost:5000/api/doctors');
      
      setAppointments(appointmentsRes.data);
      
      const doctor = doctorsRes.data.find(d => d.email === user.email);
      if (doctor) {
        const doctorHospital = hospitalsRes.data.find(h => h.id === doctor.hospitalId);
        setHospital(doctorHospital);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const updateAppointmentStatus = async (appointmentId, status) => {
    try {
      await axios.put(`http://localhost:5000/api/appointments/${appointmentId}`, { status });
      fetchData();
    } catch (error) {
      console.error('Error updating appointment:', error);
    }
  };

  return (
    <div className="dashboard-container">
      <Navbar />

      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Doctor Dashboard</h1>
          <p className="dashboard-subtitle">Manage your appointments and patient care</p>
        </div>

        <div className="tab-container">
          <div className="tab-list">
            {['appointments', 'prescriptions', 'medical-records', 'lab-results', 'bills', 'hospital', 'patients'].map(tab => (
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

        {activeTab === 'appointments' && (
          <div>
            <h2 className="text-xl font-bold mb-6">My Appointments</h2>
            <div className="grid">
              {appointments.map(appointment => (
                <div key={appointment.id} className="card">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-blue-600">{appointment.patientName}</h3>
                      <p className="text-gray-600"><strong>Date:</strong> {appointment.date}</p>
                      <p className="text-gray-600"><strong>Time:</strong> {appointment.time}</p>
                      <p className="text-gray-600"><strong>Reason:</strong> {appointment.reason}</p>
                      <span className={`badge ${
                        appointment.status === 'approved' ? 'badge-success' :
                        appointment.status === 'pending' ? 'badge-warning' :
                        'badge-danger'
                      }`} style={{marginTop: '0.5rem', display: 'inline-block'}}>
                        {appointment.status}
                      </span>
                    </div>
                    {appointment.status === 'pending' && (
                      <div className="flex" style={{gap: '0.5rem'}}>
                        <button
                          onClick={() => updateAppointmentStatus(appointment.id, 'approved')}
                          className="btn btn-success"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateAppointmentStatus(appointment.id, 'rejected')}
                          className="btn btn-danger"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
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

        {activeTab === 'hospital' && (
          <div>
            <h2 className="text-xl font-bold mb-6">My Hospital</h2>
            {hospital ? (
              <div className="card">
                <h3 className="font-bold text-2xl text-blue-600 mb-4">{hospital.name}</h3>
                <div className="grid grid-cols-2">
                  <div>
                    <p className="text-gray-600 mb-2"><strong>Address:</strong> {hospital.address}</p>
                    <p className="text-gray-600 mb-2"><strong>Phone:</strong> {hospital.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-2"><strong>Specialties:</strong></p>
                    <p className="text-blue-600 font-semibold">{hospital.specialties}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="card">
                <p className="text-gray-600">No hospital assigned</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'patients' && (
          <div>
            <h2 className="text-xl font-bold mb-6">Patient Records</h2>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Last Visit</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.filter(a => a.status === 'approved').map(appointment => (
                    <tr key={appointment.id}>
                      <td>{appointment.patientName}</td>
                      <td>{appointment.date}</td>
                      <td>
                        <span className="badge badge-success">Treated</span>
                      </td>
                      <td>
                        <button className="btn btn-primary">View Records</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default DoctorDashboard;