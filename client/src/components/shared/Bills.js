import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

const Bills = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [bills, setBills] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [patients, setPatients] = useState([]);
  const [formData, setFormData] = useState({
    patientId: '',
    services: [{ description: '', amount: '' }],
    totalAmount: 0,
    dueDate: ''
  });

  useEffect(() => {
    fetchBills();
    if (user.role === 'admin' || user.role === 'doctor') {
      fetchPatients();
    }
  }, []);

  const fetchBills = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/bills');
      setBills(response.data);
    } catch (error) {
      console.error('Error fetching bills:', error);
    }
  };

  const fetchPatients = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/appointments');
      const uniquePatients = response.data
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

  const addService = () => {
    setFormData({
      ...formData,
      services: [...formData.services, { description: '', amount: '' }]
    });
  };

  const removeService = (index) => {
    const newServices = formData.services.filter((_, i) => i !== index);
    setFormData({ ...formData, services: newServices });
    calculateTotal(newServices);
  };

  const updateService = (index, field, value) => {
    const newServices = [...formData.services];
    newServices[index][field] = value;
    setFormData({ ...formData, services: newServices });
    if (field === 'amount') {
      calculateTotal(newServices);
    }
  };

  const calculateTotal = (services) => {
    const total = services.reduce((sum, service) => {
      return sum + (parseFloat(service.amount) || 0);
    }, 0);
    setFormData(prev => ({ ...prev, totalAmount: total }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/bills', formData);
      const patientName = patients.find(p => p.id === formData.patientId)?.name || 'Patient';
      showNotification(`Bill created for ${patientName}!`, 'success');
      setFormData({
        patientId: '',
        services: [{ description: '', amount: '' }],
        totalAmount: 0,
        dueDate: ''
      });
      setShowForm(false);
      fetchBills();
    } catch (error) {
      console.error('Error creating bill:', error);
      showNotification('Failed to create bill.', 'error');
    }
  };

  const updateBillStatus = async (billId, status, paidAmount = null) => {
    try {
      const updateData = { status };
      if (paidAmount !== null) {
        updateData.paid_amount = paidAmount;
      }
      await axios.put(`http://localhost:5000/api/bills/${billId}`, updateData);
      showNotification('Bill updated successfully!', 'success');
      fetchBills();
    } catch (error) {
      console.error('Error updating bill:', error);
      showNotification('Failed to update bill.', 'error');
    }
  };

  return (
    <div className="bills">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">
          {user.role === 'patient' ? 'My Bills' : 'Bills Management'}
        </h2>
        {(user.role === 'admin' || user.role === 'doctor') && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'Create Bill'}
          </button>
        )}
      </div>

      {showForm && (user.role === 'admin' || user.role === 'doctor') && (
        <div className="card mb-6">
          <h3 className="text-lg font-semibold mb-4">Create New Bill</h3>
          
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
                <label className="form-label">Due Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
                />
              </div>
            </div>

            <div className="services-section">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold">Services</h4>
                <button
                  type="button"
                  onClick={addService}
                  className="btn btn-success"
                  style={{padding: '0.5rem 1rem'}}
                >
                  Add Service
                </button>
              </div>

              {formData.services.map((service, index) => (
                <div key={index} className="service-item mb-3">
                  <div className="form-row">
                    <div className="form-group" style={{flex: 2}}>
                      <label className="form-label">Service Description</label>
                      <input
                        type="text"
                        className="form-input"
                        value={service.description}
                        onChange={(e) => updateService(index, 'description', e.target.value)}
                        placeholder="e.g., Consultation, X-Ray, Lab Test"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Amount (₹)</label>
                      <input
                        type="number"
                        step="0.01"
                        className="form-input"
                        value={service.amount}
                        onChange={(e) => updateService(index, 'amount', e.target.value)}
                        placeholder="0.00"
                        required
                      />
                    </div>
                    {formData.services.length > 1 && (
                      <div className="form-group" style={{display: 'flex', alignItems: 'end'}}>
                        <button
                          type="button"
                          onClick={() => removeService(index)}
                          className="btn btn-danger"
                          style={{padding: '0.5rem'}}
                        >
                          ×
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="total-section mb-4">
              <div className="flex justify-end">
                <div className="text-lg font-semibold">
                  Total Amount: ${formData.totalAmount.toFixed(2)}
                </div>
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Create Bill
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

      <div className="bills-list">
        {bills.length > 0 ? (
          bills.map(bill => (
            <div key={bill.id} className="card mb-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold">Bill #{bill.billNumber}</h3>
                  <p className="text-sm text-gray-600">
                    {user.role === 'patient' ? '' : `Patient: ${bill.patientName}`}
                  </p>
                  <p className="text-sm text-gray-600">
                    Created: {new Date(bill.createdAt).toLocaleDateString()}
                  </p>
                  {bill.dueDate && (
                    <p className="text-sm text-gray-600">
                      Due: {new Date(bill.dueDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
                <div className="text-right">
                  <span className={`badge ${
                    bill.status === 'paid' ? 'badge-success' : 
                    bill.status === 'pending' ? 'badge-warning' : 'badge-danger'
                  }`}>
                    {bill.status}
                  </span>
                  <div className="text-lg font-semibold mt-1">
                    ₹{bill.totalAmount.toFixed(2)}
                  </div>
                  {bill.paidAmount > 0 && (
                    <div className="text-sm text-green-600">
                      Paid: ₹{bill.paidAmount.toFixed(2)}
                    </div>
                  )}
                </div>
              </div>

              <div className="services-list mb-3">
                <h4 className="font-semibold text-sm mb-2">Services:</h4>
                {bill.services.map((service, index) => (
                  <div key={index} className="flex justify-between py-1">
                    <span>{service.description}</span>
                    <span>₹{parseFloat(service.amount).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {user.role === 'admin' && bill.status !== 'paid' && (
                <div className="bill-actions">
                  <button
                    onClick={() => updateBillStatus(bill.id, 'paid', bill.totalAmount)}
                    className="btn btn-success"
                    style={{padding: '0.5rem 1rem', marginRight: '0.5rem'}}
                  >
                    Mark as Paid
                  </button>
                  <button
                    onClick={() => updateBillStatus(bill.id, 'overdue')}
                    className="btn btn-warning"
                    style={{padding: '0.5rem 1rem'}}
                  >
                    Mark Overdue
                  </button>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="text-center text-gray-600 py-8">
            <p>No bills found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bills;