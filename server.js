const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const { createClient } = require('@supabase/supabase-js');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'hospital_management_secret_key_2024';

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

app.use(cors());
app.use(express.json());

// Enhanced Auth middleware
const auth = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'Access denied. No token provided.' });
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Verify user exists and is active
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', decoded.id)
      .eq('is_active', true)
      .single();
    
    if (error || !user) {
      return res.status(401).json({ message: 'Invalid token or user deactivated.' });
    }
    
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token.' });
  }
};

// Role-based access control
const authorize = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }
    next();
  };
};

// Auth routes
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required.' });
  }

  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email.toLowerCase())
      .eq('is_active', true)
      .single();

    if (error || !user) {
      return res.status(400).json({ message: 'Invalid credentials or account deactivated.' });
    }

    // Check password
    if (user.password !== password) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    // Update last login
    await supabase
      .from('users')
      .update({ last_login: new Date().toISOString() })
      .eq('id', user.id);
    
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );
    
    res.json({ 
      token, 
      user: { 
        id: user.id, 
        email: user.email, 
        role: user.role, 
        name: user.name,
        lastLogin: new Date().toISOString()
      } 
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { email, password, name, role = 'patient', phone, dateOfBirth, gender, address } = req.body;
  
  if (!email || !password || !name) {
    return res.status(400).json({ message: 'Email, password, and name are required.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
  }

  try {
    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email.toLowerCase())
      .single();

    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    const userId = uuidv4();
    
    const { data: user, error } = await supabase
      .from('users')
      .insert({
        id: userId,
        email: email.toLowerCase(),
        password,
        role,
        name,
        phone: phone || null,
        date_of_birth: dateOfBirth || null,
        gender: gender || null,
        address: address || null,
        is_active: true,
        last_login: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Registration error:', error);
      return res.status(500).json({ message: 'Registration failed.' });
    }
    
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );
    
    res.json({ 
      token, 
      user: { 
        id: user.id, 
        email: user.email, 
        role: user.role, 
        name: user.name,
        lastLogin: user.last_login
      } 
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Profile Management
app.get('/api/profile', auth, async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, name, role, phone, date_of_birth, gender, address, created_at, last_login')
      .eq('id', req.user.id)
      .single();
    
    if (error) {
      return res.status(404).json({ message: 'User not found.' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.put('/api/profile', auth, async (req, res) => {
  try {
    const updateData = req.body;
    
    const { data: user, error } = await supabase
      .from('users')
      .update({
        ...updateData,
        updated_at: new Date().toISOString()
      })
      .eq('id', req.user.id)
      .select('id, email, name, role, phone, date_of_birth, gender, address, created_at, last_login')
      .single();
    
    if (error) {
      console.error('Profile update error:', error);
      return res.status(500).json({ message: 'Profile update failed.' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Hospital routes
app.get('/api/hospitals', async (req, res) => {
  try {
    const { data: hospitals, error } = await supabase
      .from('hospitals')
      .select('*')
      .order('name');

    if (error) {
      console.error('Hospitals fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch hospitals.' });
    }

    res.json(hospitals);
  } catch (error) {
    console.error('Hospitals fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/hospitals', auth, authorize(['admin']), async (req, res) => {
  const { name, address, phone, email, specialties, total_beds, emergency_services, accreditation } = req.body;
  
  if (!name || !address || !phone) {
    return res.status(400).json({ message: 'Name, address, and phone are required.' });
  }

  try {
    const { data: hospital, error } = await supabase
      .from('hospitals')
      .insert({
        name,
        address,
        phone,
        email: email || null,
        specialties: specialties || null,
        total_beds: parseInt(total_beds) || 0,
        available_beds: parseInt(total_beds) || 0,
        emergency_services: emergency_services || false,
        accreditation: accreditation || null
      })
      .select()
      .single();

    if (error) {
      console.error('Hospital creation error:', error);
      return res.status(500).json({ message: 'Hospital creation failed.' });
    }

    res.json(hospital);
  } catch (error) {
    console.error('Hospital creation error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Doctor routes
app.get('/api/doctors', async (req, res) => {
  try {
    const { data: doctors, error } = await supabase
      .from('doctors')
      .select(`
        *,
        user:users(name, email, phone),
        hospital:hospitals(name)
      `)
      .order('created_at');

    if (error) {
      console.error('Doctors fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch doctors.' });
    }

    // Format the response
    const formattedDoctors = doctors.map(doctor => ({
      id: doctor.id,
      name: doctor.user?.name || 'Unknown',
      email: doctor.user?.email || '',
      phone: doctor.user?.phone || '',
      specialty: doctor.specialty,
      hospitalId: doctor.hospital_id,
      hospitalName: doctor.hospital?.name || 'Unknown',
      licenseNumber: doctor.license_number,
      experience: doctor.experience,
      qualification: doctor.qualification,
      consultationFee: doctor.consultation_fee,
      isAvailable: doctor.is_available,
      createdAt: doctor.created_at
    }));

    res.json(formattedDoctors);
  } catch (error) {
    console.error('Doctors fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Appointments routes
app.get('/api/appointments', auth, async (req, res) => {
  try {
    let query = supabase
      .from('appointments')
      .select(`
        *,
        patient:users!appointments_patient_id_fkey(name, phone),
        doctor:doctors!appointments_doctor_id_fkey(user:users(name)),
        hospital:hospitals(name)
      `);

    if (req.user.role === 'patient') {
      query = query.eq('patient_id', req.user.id);
    } else if (req.user.role === 'doctor') {
      // Get doctor record first
      const { data: doctorRecord } = await supabase
        .from('doctors')
        .select('id')
        .eq('user_id', req.user.id)
        .single();
      
      if (doctorRecord) {
        query = query.eq('doctor_id', doctorRecord.id);
      }
    }

    const { data: appointments, error } = await query.order('date', { ascending: false });

    if (error) {
      console.error('Appointments fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch appointments.' });
    }

    // Format the response
    const formattedAppointments = appointments.map(apt => ({
      id: apt.id,
      patientId: apt.patient_id,
      patientName: apt.patient?.name || 'Unknown',
      patientPhone: apt.patient?.phone || '',
      doctorId: apt.doctor_id,
      doctorName: apt.doctor?.user?.name || 'Unknown',
      hospitalId: apt.hospital_id,
      hospitalName: apt.hospital?.name || 'Unknown',
      appointmentNumber: apt.appointment_number,
      date: apt.date,
      time: apt.time,
      reason: apt.reason,
      symptoms: apt.symptoms,
      emergencyLevel: apt.emergency_level,
      status: apt.status,
      createdAt: apt.created_at,
      updatedAt: apt.updated_at
    }));

    res.json(formattedAppointments);
  } catch (error) {
    console.error('Appointments fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/appointments', auth, authorize(['patient']), async (req, res) => {
  const { doctorId, hospitalId, date, time, reason, symptoms, emergencyLevel } = req.body;
  
  if (!doctorId || !date || !time || !reason) {
    return res.status(400).json({ message: 'Doctor, date, time, and reason are required.' });
  }

  try {
    const appointmentNumber = `APT${Date.now()}`;
    
    const { data: appointment, error } = await supabase
      .from('appointments')
      .insert({
        patient_id: req.user.id,
        doctor_id: doctorId,
        hospital_id: hospitalId,
        appointment_number: appointmentNumber,
        date,
        time,
        reason,
        symptoms: symptoms || null,
        emergency_level: emergencyLevel || 'normal'
      })
      .select()
      .single();

    if (error) {
      console.error('Appointment creation error:', error);
      return res.status(500).json({ message: 'Appointment creation failed.' });
    }

    res.json(appointment);
  } catch (error) {
    console.error('Appointment creation error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.put('/api/appointments/:id', auth, async (req, res) => {
  try {
    const { data: appointment, error } = await supabase
      .from('appointments')
      .update({
        ...req.body,
        updated_at: new Date().toISOString()
      })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) {
      console.error('Appointment update error:', error);
      return res.status(500).json({ message: 'Appointment update failed.' });
    }

    res.json(appointment);
  } catch (error) {
    console.error('Appointment update error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Analytics route
app.get('/api/analytics/dashboard', auth, authorize(['admin']), async (req, res) => {
  try {
    const [
      { count: totalHospitals },
      { count: totalDoctors },
      { count: totalPatients },
      { count: totalAppointments },
      { count: pendingAppointments },
      { count: approvedAppointments }
    ] = await Promise.all([
      supabase.from('hospitals').select('*', { count: 'exact', head: true }),
      supabase.from('doctors').select('*', { count: 'exact', head: true }),
      supabase.from('users').select('*', { count: 'exact', head: true }).eq('role', 'patient'),
      supabase.from('appointments').select('*', { count: 'exact', head: true }),
      supabase.from('appointments').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('appointments').select('*', { count: 'exact', head: true }).eq('status', 'approved')
    ]);

    const { data: hospitals } = await supabase.from('hospitals').select('total_beds, available_beds');
    const totalBeds = hospitals?.reduce((sum, h) => sum + (h.total_beds || 0), 0) || 0;
    const availableBeds = hospitals?.reduce((sum, h) => sum + (h.available_beds || 0), 0) || 0;

    const { count: totalPrescriptions } = await supabase.from('prescriptions').select('*', { count: 'exact', head: true });

    const analytics = {
      totalHospitals: totalHospitals || 0,
      totalDoctors: totalDoctors || 0,
      totalPatients: totalPatients || 0,
      totalAppointments: totalAppointments || 0,
      pendingAppointments: pendingAppointments || 0,
      approvedAppointments: approvedAppointments || 0,
      totalBeds,
      availableBeds,
      organDonors: (await supabase.from('organ_donors').select('*', { count: 'exact', head: true }).eq('type', 'donor')).count || 0,
      organRequests: (await supabase.from('organ_donors').select('*', { count: 'exact', head: true }).eq('type', 'request')).count || 0,
      totalPrescriptions: totalPrescriptions || 0,
      monthlyAppointments: totalAppointments || 0
    };

    res.json(analytics);
  } catch (error) {
    console.error('Analytics fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Emergency Services
app.get('/api/emergency/hospitals', async (req, res) => {
  try {
    const { data: hospitals, error } = await supabase
      .from('hospitals')
      .select('*')
      .eq('emergency_services', true)
      .gt('available_beds', 0)
      .order('available_beds', { ascending: false });

    if (error) {
      console.error('Emergency hospitals fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch emergency hospitals.' });
    }

    res.json(hospitals);
  } catch (error) {
    console.error('Emergency hospitals fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Notifications
app.get('/api/notifications', auth, async (req, res) => {
  try {
    const notifications = [];

    if (req.user.role === 'patient') {
      const { data: appointments } = await supabase
        .from('appointments')
        .select('*, doctor:doctors(user:users(name))')
        .eq('patient_id', req.user.id)
        .eq('status', 'approved')
        .order('updated_at', { ascending: false })
        .limit(5);

      appointments?.forEach(apt => {
        notifications.push({
          id: uuidv4(),
          type: 'appointment_approved',
          message: `Your appointment with Dr. ${apt.doctor?.user?.name} has been approved for ${apt.date} at ${apt.time}`,
          createdAt: apt.updated_at
        });
      });
    }

    res.json(notifications.slice(0, 10));
  } catch (error) {
    console.error('Notifications fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Prescriptions routes
app.get('/api/prescriptions', auth, async (req, res) => {
  try {
    let query = supabase
      .from('prescriptions')
      .select(`
        *,
        patient:users!prescriptions_patient_id_fkey(name, phone, email),
        doctor:doctors!prescriptions_doctor_id_fkey(user:users(name))
      `);

    if (req.user.role === 'patient') {
      query = query.eq('patient_id', req.user.id);
    } else if (req.user.role === 'doctor') {
      const { data: doctorRecord } = await supabase
        .from('doctors')
        .select('id')
        .eq('user_id', req.user.id)
        .single();
      
      if (doctorRecord) {
        query = query.eq('doctor_id', doctorRecord.id);
      }
    }

    const { data: prescriptions, error } = await query.order('issued_date', { ascending: false });

    if (error) {
      console.error('Prescriptions fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch prescriptions.' });
    }

    const formattedPrescriptions = prescriptions.map(prescription => ({
      id: prescription.id,
      prescriptionNumber: prescription.prescription_number,
      patientId: prescription.patient_id,
      patientName: prescription.patient?.name || 'Unknown',
      patientPhone: prescription.patient?.phone || '',
      patientEmail: prescription.patient?.email || '',
      doctorId: prescription.doctor_id,
      doctorName: prescription.doctor?.user?.name || 'Unknown',
      medications: prescription.medications,
      instructions: prescription.instructions,
      duration: prescription.duration,
      refills: prescription.refills,
      status: prescription.status,
      issuedDate: prescription.issued_date,
      expiryDate: prescription.expiry_date,
      createdAt: prescription.created_at
    }));

    res.json(formattedPrescriptions);
  } catch (error) {
    console.error('Prescriptions fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/prescriptions', auth, authorize(['doctor']), async (req, res) => {
  const { patientId, medications, instructions, duration, refills } = req.body;
  
  if (!patientId || !medications || medications.length === 0) {
    return res.status(400).json({ message: 'Patient and medications are required.' });
  }

  try {
    const { data: doctorRecord } = await supabase
      .from('doctors')
      .select('id')
      .eq('user_id', req.user.id)
      .single();

    if (!doctorRecord) {
      return res.status(400).json({ message: 'Doctor record not found.' });
    }

    const prescriptionNumber = `RX${Date.now()}`;
    const issuedDate = new Date();
    const expiryDate = new Date();
    expiryDate.setMonth(expiryDate.getMonth() + 6); // 6 months expiry

    const { data: prescription, error } = await supabase
      .from('prescriptions')
      .insert({
        prescription_number: prescriptionNumber,
        patient_id: patientId,
        doctor_id: doctorRecord.id,
        medications: medications,
        instructions: instructions || null,
        duration: duration || null,
        refills: parseInt(refills) || 0,
        status: 'active',
        issued_date: issuedDate.toISOString(),
        expiry_date: expiryDate.toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Prescription creation error:', error);
      return res.status(500).json({ message: 'Prescription creation failed.' });
    }

    res.json(prescription);
  } catch (error) {
    console.error('Prescription creation error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Donors routes
app.get('/api/donors', auth, async (req, res) => {
  try {
    let query = supabase
      .from('organ_donors')
      .select(`
        *,
        patient:users(name, phone, email)
      `);

    if (req.user.role === 'patient') {
      query = query.eq('patient_id', req.user.id);
    }

    const { data: donors, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Donors fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch donors.' });
    }

    const formattedDonors = donors.map(donor => ({
      id: donor.id,
      patientId: donor.patient_id,
      patientName: donor.patient?.name || 'Unknown',
      patientPhone: donor.patient?.phone || '',
      patientEmail: donor.patient?.email || '',
      organType: donor.organ_type,
      bloodType: donor.blood_type,
      type: donor.type,
      urgency: donor.urgency,
      status: donor.status,
      location: donor.location,
      contactInfo: donor.contact_info,
      medicalHistory: donor.medical_history,
      createdAt: donor.created_at,
      updatedAt: donor.updated_at
    }));

    res.json(formattedDonors);
  } catch (error) {
    console.error('Donors fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/donors', auth, async (req, res) => {
  const { organType, bloodType, type, urgency, location, contactInfo, medicalHistory } = req.body;
  
  if (!organType || !bloodType || !type) {
    return res.status(400).json({ message: 'Organ type, blood type, and type are required.' });
  }

  try {
    const { data: donor, error } = await supabase
      .from('organ_donors')
      .insert({
        patient_id: req.user.id,
        organ_type: organType,
        blood_type: bloodType,
        type,
        urgency: urgency || null,
        status: 'pending',
        location: location || null,
        contact_info: contactInfo || null,
        medical_history: medicalHistory || null
      })
      .select()
      .single();

    if (error) {
      console.error('Donor registration error:', error);
      return res.status(500).json({ message: 'Donor registration failed.' });
    }

    res.json(donor);
  } catch (error) {
    console.error('Donor registration error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Medical Records routes
app.get('/api/medical-records', auth, async (req, res) => {
  try {
    let query = supabase
      .from('medical_records')
      .select(`
        *,
        patient:users!medical_records_patient_id_fkey(name, phone),
        doctor:doctors!medical_records_doctor_id_fkey(user:users(name)),
        appointment:appointments(appointment_number)
      `);

    if (req.user.role === 'patient') {
      query = query.eq('patient_id', req.user.id);
    } else if (req.user.role === 'doctor') {
      const { data: doctorRecord } = await supabase
        .from('doctors')
        .select('id')
        .eq('user_id', req.user.id)
        .single();
      
      if (doctorRecord) {
        query = query.eq('doctor_id', doctorRecord.id);
      }
    }

    const { data: records, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Medical records fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch medical records.' });
    }

    res.json(records.map(record => ({
      id: record.id,
      patientId: record.patient_id,
      patientName: record.patient?.name || 'Unknown',
      doctorId: record.doctor_id,
      doctorName: record.doctor?.user?.name || 'Unknown',
      appointmentId: record.appointment_id,
      appointmentNumber: record.appointment?.appointment_number || 'N/A',
      diagnosis: record.diagnosis,
      prescription: record.prescription,
      notes: record.notes,
      followUpDate: record.follow_up_date,
      createdAt: record.created_at
    })));
  } catch (error) {
    console.error('Medical records fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/medical-records', auth, authorize(['doctor']), async (req, res) => {
  const { patientId, appointmentId, diagnosis, prescription, notes, followUpDate } = req.body;
  
  if (!patientId || !diagnosis) {
    return res.status(400).json({ message: 'Patient and diagnosis are required.' });
  }

  try {
    const { data: doctorRecord } = await supabase
      .from('doctors')
      .select('id')
      .eq('user_id', req.user.id)
      .single();

    if (!doctorRecord) {
      return res.status(400).json({ message: 'Doctor record not found.' });
    }

    const { data: record, error } = await supabase
      .from('medical_records')
      .insert({
        patient_id: patientId,
        doctor_id: doctorRecord.id,
        appointment_id: appointmentId || null,
        diagnosis,
        prescription: prescription || null,
        notes: notes || null,
        follow_up_date: followUpDate || null
      })
      .select()
      .single();

    if (error) {
      console.error('Medical record creation error:', error);
      return res.status(500).json({ message: 'Medical record creation failed.' });
    }

    res.json(record);
  } catch (error) {
    console.error('Medical record creation error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Lab Results routes
app.get('/api/lab-results', auth, async (req, res) => {
  try {
    let query = supabase
      .from('lab_results')
      .select(`
        *,
        patient:users!lab_results_patient_id_fkey(name, phone),
        doctor:doctors!lab_results_doctor_id_fkey(user:users(name))
      `);

    if (req.user.role === 'patient') {
      query = query.eq('patient_id', req.user.id);
    } else if (req.user.role === 'doctor') {
      const { data: doctorRecord } = await supabase
        .from('doctors')
        .select('id')
        .eq('user_id', req.user.id)
        .single();
      
      if (doctorRecord) {
        query = query.eq('doctor_id', doctorRecord.id);
      }
    }

    const { data: results, error } = await query.order('test_date', { ascending: false });

    if (error) {
      console.error('Lab results fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch lab results.' });
    }

    res.json(results.map(result => ({
      id: result.id,
      patientId: result.patient_id,
      patientName: result.patient?.name || 'Unknown',
      doctorId: result.doctor_id,
      doctorName: result.doctor?.user?.name || 'Unknown',
      testType: result.test_type,
      results: result.results,
      normalRange: result.normal_range,
      status: result.status,
      notes: result.notes,
      testDate: result.test_date,
      createdAt: result.created_at
    })));
  } catch (error) {
    console.error('Lab results fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/lab-results', auth, authorize(['doctor']), async (req, res) => {
  const { patientId, testType, results, normalRange, notes } = req.body;
  
  if (!patientId || !testType || !results) {
    return res.status(400).json({ message: 'Patient, test type, and results are required.' });
  }

  try {
    const { data: doctorRecord } = await supabase
      .from('doctors')
      .select('id')
      .eq('user_id', req.user.id)
      .single();

    if (!doctorRecord) {
      return res.status(400).json({ message: 'Doctor record not found.' });
    }

    const { data: labResult, error } = await supabase
      .from('lab_results')
      .insert({
        patient_id: patientId,
        doctor_id: doctorRecord.id,
        test_type: testType,
        results,
        normal_range: normalRange || null,
        status: 'completed',
        notes: notes || null,
        test_date: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Lab result creation error:', error);
      return res.status(500).json({ message: 'Lab result creation failed.' });
    }

    res.json(labResult);
  } catch (error) {
    console.error('Lab result creation error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

// Bills routes
app.get('/api/bills', auth, async (req, res) => {
  try {
    let query = supabase
      .from('bills')
      .select(`
        *,
        patient:users!bills_patient_id_fkey(name, phone, email)
      `);

    if (req.user.role === 'patient') {
      query = query.eq('patient_id', req.user.id);
    }

    const { data: bills, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Bills fetch error:', error);
      return res.status(500).json({ message: 'Failed to fetch bills.' });
    }

    res.json(bills.map(bill => ({
      id: bill.id,
      billNumber: bill.bill_number,
      patientId: bill.patient_id,
      patientName: bill.patient?.name || 'Unknown',
      patientPhone: bill.patient?.phone || '',
      patientEmail: bill.patient?.email || '',
      services: bill.services,
      totalAmount: bill.total_amount,
      paidAmount: bill.paid_amount,
      status: bill.status,
      dueDate: bill.due_date,
      createdAt: bill.created_at,
      updatedAt: bill.updated_at
    })));
  } catch (error) {
    console.error('Bills fetch error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.post('/api/bills', auth, authorize(['admin', 'doctor']), async (req, res) => {
  const { patientId, services, totalAmount, dueDate } = req.body;
  
  if (!patientId || !services || !totalAmount) {
    return res.status(400).json({ message: 'Patient, services, and total amount are required.' });
  }

  try {
    const billNumber = `BILL${Date.now()}`;
    
    const { data: bill, error } = await supabase
      .from('bills')
      .insert({
        bill_number: billNumber,
        patient_id: patientId,
        services,
        total_amount: parseFloat(totalAmount),
        paid_amount: 0,
        status: 'pending',
        due_date: dueDate ? new Date(dueDate).toISOString() : null
      })
      .select()
      .single();

    if (error) {
      console.error('Bill creation error:', error);
      return res.status(500).json({ message: 'Bill creation failed.' });
    }

    res.json(bill);
  } catch (error) {
    console.error('Bill creation error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.put('/api/bills/:id', auth, authorize(['admin']), async (req, res) => {
  try {
    const { data: bill, error } = await supabase
      .from('bills')
      .update({
        ...req.body,
        updated_at: new Date().toISOString()
      })
      .eq('id', req.params.id)
      .select()
      .single();

    if (error) {
      console.error('Bill update error:', error);
      return res.status(500).json({ message: 'Bill update failed.' });
    }

    res.json(bill);
  } catch (error) {
    console.error('Bill update error:', error);
    res.status(500).json({ message: 'Internal server error.' });
  }
});

app.listen(PORT, () => {
  console.log(`🏥 Hospital Management System Server running on port ${PORT}`);
  console.log(`📊 Admin Panel: http://localhost:3000/admin`);
  console.log(`👨⚕️ Doctor Portal: http://localhost:3000/doctor`);
  console.log(`👤 Patient Portal: http://localhost:3000/patient`);
  console.log(`🗄️ Database: Supabase PostgreSQL`);
});