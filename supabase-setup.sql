-- Hospital Management System Database Schema for Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (for additional user info, auth handled by Supabase Auth)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'doctor', 'patient')),
  phone VARCHAR(20),
  date_of_birth DATE,
  gender VARCHAR(10),
  address TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE
);

-- Hospitals table
CREATE TABLE IF NOT EXISTS public.hospitals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  address TEXT NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255),
  specialties TEXT,
  total_beds INTEGER DEFAULT 0,
  available_beds INTEGER DEFAULT 0,
  emergency_services BOOLEAN DEFAULT false,
  accreditation VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Doctors table
CREATE TABLE IF NOT EXISTS public.doctors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  hospital_id UUID REFERENCES public.hospitals(id) ON DELETE SET NULL,
  specialty VARCHAR(255) NOT NULL,
  license_number VARCHAR(100),
  experience VARCHAR(50),
  qualification TEXT,
  consultation_fee DECIMAL(10,2) DEFAULT 0,
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Appointments table
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE,
  hospital_id UUID REFERENCES public.hospitals(id) ON DELETE SET NULL,
  appointment_number VARCHAR(50) UNIQUE NOT NULL,
  date DATE NOT NULL,
  time TIME NOT NULL,
  reason TEXT NOT NULL,
  symptoms TEXT,
  emergency_level VARCHAR(20) DEFAULT 'normal',
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Medical Records table
CREATE TABLE IF NOT EXISTS public.medical_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE SET NULL,
  diagnosis TEXT,
  prescription TEXT,
  notes TEXT,
  follow_up_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Prescriptions table
CREATE TABLE IF NOT EXISTS public.prescriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  prescription_number VARCHAR(50) UNIQUE NOT NULL,
  patient_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE,
  medications JSONB NOT NULL,
  instructions TEXT,
  duration VARCHAR(100),
  refills INTEGER DEFAULT 0,
  status VARCHAR(20) DEFAULT 'active',
  issued_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  expiry_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Organ Donors table
CREATE TABLE IF NOT EXISTS public.organ_donors (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  organ_type VARCHAR(100) NOT NULL,
  blood_type VARCHAR(10) NOT NULL,
  type VARCHAR(20) NOT NULL CHECK (type IN ('donor', 'request')),
  urgency VARCHAR(20),
  status VARCHAR(20) DEFAULT 'pending',
  location VARCHAR(255),
  contact_info VARCHAR(100),
  medical_history TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Lab Results table
CREATE TABLE IF NOT EXISTS public.lab_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  doctor_id UUID REFERENCES public.doctors(id) ON DELETE CASCADE,
  test_type VARCHAR(255) NOT NULL,
  results TEXT,
  normal_range VARCHAR(255),
  status VARCHAR(50) DEFAULT 'completed',
  notes TEXT,
  test_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Bills table
CREATE TABLE IF NOT EXISTS public.bills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  bill_number VARCHAR(50) UNIQUE NOT NULL,
  patient_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  services JSONB NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL,
  paid_amount DECIMAL(10,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'pending',
  due_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON public.users(role);

CREATE INDEX IF NOT EXISTS idx_doctors_hospital_id ON public.doctors(hospital_id);
CREATE INDEX IF NOT EXISTS idx_appointments_patient_id ON public.appointments(patient_id);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor_id ON public.appointments(doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON public.appointments(date);
CREATE INDEX IF NOT EXISTS idx_medical_records_patient_id ON public.medical_records(patient_id);
CREATE INDEX IF NOT EXISTS idx_prescriptions_patient_id ON public.prescriptions(patient_id);

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hospitals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medical_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.prescriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organ_donors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lab_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bills ENABLE ROW LEVEL SECURITY;

-- Basic RLS policies (simplified for demo)
CREATE POLICY "Allow all access for demo" ON public.users FOR ALL USING (true);

-- Allow service role to bypass RLS
CREATE POLICY "Service role can manage all users" ON public.users FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role can manage all hospitals" ON public.hospitals FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role can manage all doctors" ON public.doctors FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Service role can manage all appointments" ON public.appointments FOR ALL USING (auth.role() = 'service_role');

-- Insert sample data (skip if already exists)
INSERT INTO public.users (id, email, name, password, role, phone, is_active, created_at) VALUES
('91f950bf-377d-49af-bfa3-cf7abee27406', 'admin@hospital.com', 'System Administrator', 'admin123', 'admin', '+1-555-0100', true, '2024-01-01T00:00:00.000Z'),
('550e8400-e29b-41d4-a716-446655440001', 'dr.smith@hospital.com', 'Dr. John Smith', 'admin123', 'doctor', '+1-555-0201', true, '2024-01-02T00:00:00.000Z'),
('550e8400-e29b-41d4-a716-446655440002', 'dr.johnson@hospital.com', 'Dr. Sarah Johnson', 'admin123', 'doctor', '+1-555-0202', true, '2024-01-02T00:00:00.000Z'),
('550e8400-e29b-41d4-a716-446655440003', 'john.doe@email.com', 'John Doe', 'admin123', 'patient', '+1-555-0301', true, '2024-01-03T00:00:00.000Z'),
('550e8400-e29b-41d4-a716-446655440004', 'jane.smith@email.com', 'Jane Smith', 'admin123', 'patient', '+1-555-0302', true, '2024-01-03T00:00:00.000Z')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.hospitals (id, name, address, phone, email, specialties, total_beds, available_beds, emergency_services, accreditation) VALUES
('660e8400-e29b-41d4-a716-446655440001', 'City General Hospital', '123 Main Street, Downtown, City 12345', '+1-555-0101', 'info@citygeneral.com', 'Cardiology, Neurology, Orthopedics, Emergency Medicine, ICU', 250, 45, true, 'JCI Accredited'),
('660e8400-e29b-41d4-a716-446655440002', 'Metropolitan Medical Center', '456 Health Avenue, Midtown, City 12345', '+1-555-0102', 'contact@metromedical.com', 'Oncology, Pediatrics, Gynecology, Radiology, Surgery', 180, 32, true, 'NABH Certified')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.doctors (id, user_id, hospital_id, specialty, license_number, experience, qualification, consultation_fee) VALUES
('770e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'Cardiology', 'MD-12345', '15 years', 'MD, FACC', 200.00),
('770e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', 'Neurology', 'MD-12346', '12 years', 'MD, PhD in Neuroscience', 250.00)
ON CONFLICT (id) DO NOTHING;