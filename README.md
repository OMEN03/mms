# 🏥 Hospital Management System

A comprehensive, enterprise-grade Hospital Management System built with modern web technologies. This system provides three specialized portals for Admins, Doctors, and Patients, featuring real-time data management, secure authentication, and professional healthcare workflows.

## 🌟 **Project Overview**

This Hospital Management System is designed to digitize and streamline healthcare operations in hospitals, clinics, and medical centers. It provides a complete solution for managing patients, doctors, appointments, medical records, prescriptions, and hospital resources through an intuitive web interface.

### **🎯 Key Objectives**
- **Digitize Healthcare Operations**: Replace paper-based systems with digital workflows
- **Improve Patient Care**: Streamline appointment booking and medical record management
- **Enhance Efficiency**: Reduce administrative overhead and improve resource utilization
- **Ensure Data Security**: Implement healthcare-grade security and privacy measures
- **Enable Real-time Collaboration**: Connect patients, doctors, and administrators seamlessly

## 🚀 **Features & Capabilities**

### **👨💼 Admin Portal**
- **🏥 Hospital Management**
  - Add, edit, and manage multiple hospitals
  - Track bed availability and capacity
  - Monitor emergency services status
  - Manage hospital specialties and accreditation

- **👨⚕️ Doctor Management**
  - Register and manage doctor profiles
  - Assign doctors to hospitals and specialties
  - Track doctor availability and schedules
  - Manage consultation fees and qualifications

- **📊 Advanced Analytics**
  - Real-time system statistics and KPIs
  - Hospital occupancy and bed management
  - Appointment trends and analytics
  - Revenue and operational reports

- **🫀 Organ Donor Registry**
  - Manage organ donation requests and donors
  - Track blood types and compatibility
  - Priority-based organ allocation
  - Comprehensive donor database

### **👨⚕️ Doctor Portal**
- **📅 Appointment Management**
  - View and manage patient appointments
  - Approve, reschedule, or cancel appointments
  - Access patient information and medical history
  - Emergency appointment prioritization

- **💊 Prescription Management**
  - Create digital prescriptions with multiple medications
  - Set dosage, frequency, and duration
  - Track prescription refills and expiry dates
  - Drug interaction and allergy warnings

- **📋 Medical Records**
  - Maintain comprehensive patient records
  - Document diagnoses, treatments, and notes
  - Schedule follow-up appointments
  - Access patient medical history

- **🏥 Hospital Information**
  - View assigned hospital details
  - Access hospital resources and facilities
  - Monitor bed availability and capacity

### **👤 Patient Portal**
- **🔍 Hospital & Doctor Search**
  - Browse hospitals by specialty and location
  - Search doctors by specialty and availability
  - View doctor profiles and consultation fees
  - Check hospital services and facilities

- **📅 Appointment Booking**
  - Book appointments with preferred doctors
  - Select convenient time slots
  - Provide symptoms and medical concerns
  - Receive appointment confirmations

- **💊 Prescription Access**
  - View current and past prescriptions
  - Track medication schedules and refills
  - Receive prescription expiry notifications
  - Download prescription details

- **📋 Medical History**
  - Access complete medical records
  - View past diagnoses and treatments
  - Track health progress over time
  - Download medical reports

- **🫀 Organ Donation**
  - Register as an organ donor
  - Request organ transplants
  - View donor availability and compatibility
  - Track donation status and priority

### **🚨 Emergency Features**
- **Emergency Hospital Locator**: Find nearest hospitals with available beds
- **Real-time Bed Tracking**: Live hospital capacity monitoring
- **Emergency Contact System**: Quick access to emergency services
- **Priority Appointment Booking**: Fast-track critical cases

### **🔔 Notification System**
- **Real-time Notifications**: Instant updates on appointments and prescriptions
- **Email & SMS Alerts**: Appointment reminders and important updates
- **System Announcements**: Hospital news and health advisories
- **Emergency Alerts**: Critical health and safety notifications

## 🛠️ **Technology Stack**

### **Frontend**
- **React.js 18+**: Modern component-based UI framework
- **React Router**: Client-side routing and navigation
- **Axios**: HTTP client for API communication
- **Custom CSS**: Professional medical-themed styling
- **Responsive Design**: Mobile-first approach for all devices

### **Backend**
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **JWT Authentication**: Secure token-based authentication
- **bcrypt**: Password hashing and security
- **CORS**: Cross-origin resource sharing

### **Database**
- **Supabase**: PostgreSQL database with real-time capabilities
- **Row Level Security (RLS)**: Data privacy and access control
- **UUID Primary Keys**: Secure, non-sequential identifiers
- **JSONB Fields**: Flexible data storage for complex objects
- **Automated Backups**: Data protection and recovery

### **Security & Compliance**
- **HIPAA Compliance Ready**: Healthcare data protection standards
- **End-to-end Encryption**: Secure data transmission
- **Role-based Access Control**: Granular permission system
- **Audit Trails**: Complete activity logging
- **Data Anonymization**: Privacy protection features

## 📋 **Prerequisites**

Before setting up the project, ensure you have:

- **Node.js** (v16.0.0 or higher)
- **npm** (v8.0.0 or higher)
- **Git** (for version control)
- **Supabase Account** (free tier available)
- **Modern Web Browser** (Chrome, Firefox, Safari, Edge)

## 🚀 **Installation & Setup**

### **Step 1: Clone the Repository**
```bash
git clone https://github.com/your-username/hospital-management-system.git
cd hospital-management-system
```

### **Step 2: Install Backend Dependencies**
```bash
npm install
```

### **Step 3: Install Frontend Dependencies**
```bash
cd client
npm install
cd ..
```

### **Step 4: Set Up Supabase Database**

#### **4.1 Create Supabase Project**
1. Visit [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project" and fill in the details:
   - **Name**: `hospital-management-system`
   - **Database Password**: Choose a strong password
   - **Region**: Select closest to your location
3. Wait for project initialization (2-3 minutes)

#### **4.2 Get Supabase Credentials**
1. Go to **Settings → API** in your Supabase dashboard
2. Copy the following values:
   - **Project URL**: `https://your-project-id.supabase.co`
   - **anon/public key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
   - **service_role/secret key**: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

#### **4.3 Configure Environment Variables**
1. Copy the environment template:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` file with your Supabase credentials:
   ```env
   # Supabase Configuration
   SUPABASE_URL=https://your-project-id.supabase.co
   SUPABASE_ANON_KEY=your_anon_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
   
   # JWT Secret (generate a strong random string)
   JWT_SECRET=your_super_secret_jwt_key_here
   
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   ```

#### **4.4 Create Database Schema**
1. Open **SQL Editor** in your Supabase dashboard
2. Copy the entire content from `supabase-setup.sql`
3. Paste it in the SQL Editor and click **Run**
4. Verify all tables are created successfully

### **Step 5: Start the Application**

#### **Development Mode (Recommended)**
```bash
npm run dev
```
This starts both backend and frontend simultaneously.

#### **Manual Start**
```bash
# Terminal 1: Start Backend
npm run server

# Terminal 2: Start Frontend
cd client
npm start
```

### **Step 6: Access the Application**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Supabase Dashboard**: https://supabase.com/dashboard

## 🔑 **Demo Credentials**

The system comes with pre-configured demo accounts for testing:

### **Admin Account**
- **Email**: `admin@hospital.com`
- **Password**: `admin123`
- **Access**: Full system administration

### **Doctor Accounts**
- **Dr. John Smith (Cardiology)**
  - **Email**: `dr.smith@hospital.com`
  - **Password**: `admin123`

- **Dr. Sarah Johnson (Neurology)**
  - **Email**: `dr.johnson@hospital.com`
  - **Password**: `admin123`

### **Patient Accounts**
- **John Doe**
  - **Email**: `john.doe@email.com`
  - **Password**: `admin123`

- **Jane Smith**
  - **Email**: `jane.smith@email.com`
  - **Password**: `admin123`

## 📁 **Project Structure**

```
hospital-management-system/
├── 📁 client/                          # React Frontend
│   ├── 📁 public/                      # Static assets
│   ├── 📁 src/
│   │   ├── 📁 components/
│   │   │   ├── 📁 Admin/               # Admin dashboard components
│   │   │   ├── 📁 Auth/                # Login/Register components
│   │   │   ├── 📁 Doctor/              # Doctor portal components
│   │   │   ├── 📁 Patient/             # Patient portal components
│   │   │   └── 📁 shared/              # Shared components
│   │   ├── 📁 context/                 # React context providers
│   │   ├── 📄 App.js                   # Main application component
│   │   ├── 📄 index.js                 # Application entry point
│   │   └── 📄 index.css                # Global styles
│   └── 📄 package.json                 # Frontend dependencies
├── 📁 data/                            # Legacy JSON files (deprecated)
├── 📄 server.js                        # Express.js backend server
├── 📄 supabase-setup.sql              # Database schema and sample data
├── 📄 package.json                     # Backend dependencies
├── 📄 .env.example                     # Environment variables template
├── 📄 .env                            # Environment variables (create this)
├── 📄 SUPABASE_SETUP.md               # Detailed Supabase setup guide
└── 📄 README.md                       # This file
```

## 🗄️ **Database Schema**

### **Core Tables**
- **`users`** - User accounts and profiles
- **`hospitals`** - Hospital information and capacity
- **`doctors`** - Doctor profiles and specializations
- **`appointments`** - Appointment scheduling and management
- **`medical_records`** - Patient medical history
- **`prescriptions`** - Digital prescriptions and medications
- **`organ_donors`** - Organ donation registry
- **`lab_results`** - Laboratory test results
- **`bills`** - Billing and payment tracking

### **Key Features**
- **UUID Primary Keys**: Secure, non-sequential identifiers
- **Foreign Key Constraints**: Data integrity and relationships
- **Row Level Security (RLS)**: Privacy and access control
- **Indexes**: Optimized query performance
- **JSONB Fields**: Flexible data storage for complex objects
- **Audit Trails**: Created/updated timestamps for all records

## 🔐 **Security Features**

### **Authentication & Authorization**
- **JWT Token Authentication**: Secure, stateless authentication
- **Role-based Access Control**: Admin, Doctor, Patient permissions
- **Password Hashing**: bcrypt encryption for user passwords
- **Session Management**: 24-hour token expiration
- **Account Security**: Active/inactive user status

### **Data Protection**
- **Row Level Security (RLS)**: Database-level access control
- **Data Encryption**: End-to-end encryption for sensitive data
- **Input Validation**: Comprehensive data sanitization
- **SQL Injection Prevention**: Parameterized queries
- **CORS Configuration**: Secure cross-origin requests

### **Privacy Compliance**
- **HIPAA Ready**: Healthcare data protection standards
- **Data Anonymization**: Privacy protection features
- **Audit Logging**: Complete activity tracking
- **Access Controls**: Granular permission system
- **Data Retention**: Configurable data lifecycle management

## 📊 **API Documentation**

### **Authentication Endpoints**
```
POST /api/auth/login          # User login
POST /api/auth/register       # User registration
```

### **User Management**
```
GET  /api/profile             # Get user profile
PUT  /api/profile             # Update user profile
PUT  /api/profile/password    # Change password
```

### **Hospital Management**
```
GET  /api/hospitals           # Get all hospitals
POST /api/hospitals           # Create hospital (Admin only)
PUT  /api/hospitals/:id       # Update hospital (Admin only)
```

### **Doctor Management**
```
GET  /api/doctors             # Get all doctors
POST /api/doctors             # Create doctor (Admin only)
```

### **Appointment Management**
```
GET  /api/appointments        # Get appointments (filtered by role)
POST /api/appointments        # Create appointment (Patient only)
PUT  /api/appointments/:id    # Update appointment status
```

### **Medical Records**
```
GET  /api/medical-records/:patientId  # Get patient records
POST /api/medical-records             # Create medical record (Doctor only)
```

### **Prescription Management**
```
GET  /api/prescriptions       # Get prescriptions (filtered by role)
POST /api/prescriptions       # Create prescription (Doctor only)
```

### **Emergency Services**
```
GET  /api/emergency/hospitals # Get emergency hospitals
```

### **Analytics & Reports**
```
GET  /api/analytics/dashboard # Get system analytics (Admin only)
GET  /api/notifications       # Get user notifications
```

## 🧪 **Testing the System**

### **Admin Workflow**
1. Login as admin (`admin@hospital.com` / `admin123`)
2. Navigate to **Hospitals** tab and add a new hospital
3. Go to **Doctors** tab and register a new doctor
4. Check **Analytics** for system statistics
5. Review **Appointments** across all hospitals

### **Doctor Workflow**
1. Login as doctor (`dr.smith@hospital.com` / `admin123`)
2. View **Appointments** and approve/reject pending requests
3. Create **Prescriptions** for approved appointments
4. Add **Medical Records** for patient visits
5. Check **Hospital** information and capacity

### **Patient Workflow**
1. Login as patient (`john.doe@email.com` / `admin123`)
2. **Search** for hospitals and doctors by specialty
3. **Book Appointment** with preferred doctor
4. View **Prescriptions** and medical history
5. Register for **Organ Donation** if needed

### **Emergency Features**
1. Click the **🚨 Emergency** button (bottom-right corner)
2. View nearest hospitals with available beds
3. Call hospitals directly from the interface
4. Access emergency contact numbers

## 🚀 **Deployment**

### **Frontend Deployment (Vercel/Netlify)**
```bash
cd client
npm run build
# Deploy the 'build' folder to your hosting service
```

### **Backend Deployment (Heroku/Railway)**
```bash
# Set environment variables on your hosting platform
# Deploy the root directory (contains server.js)
```

### **Environment Variables for Production**
```env
SUPABASE_URL=your_production_supabase_url
SUPABASE_ANON_KEY=your_production_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_production_service_key
JWT_SECRET=your_production_jwt_secret
NODE_ENV=production
PORT=5000
```

## 🔧 **Configuration Options**

### **JWT Configuration**
- **Token Expiration**: 24 hours (configurable in `server.js`)
- **Secret Key**: Strong random string (set in `.env`)
- **Algorithm**: HS256 (HMAC with SHA-256)

### **Database Configuration**
- **Connection Pooling**: Automatic (handled by Supabase)
- **Query Timeout**: 30 seconds default
- **Row Level Security**: Enabled for all tables
- **Real-time Subscriptions**: Available for live updates

### **Server Configuration**
- **Port**: 5000 (configurable via `PORT` environment variable)
- **CORS**: Enabled for frontend domain
- **Request Limit**: 10MB JSON payload
- **Compression**: Enabled for production

## 🐛 **Troubleshooting**

### **Common Issues**

#### **Database Connection Error**
```
Error: Invalid Supabase credentials
```
**Solution**: Verify `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in `.env`

#### **Authentication Failed**
```
Error: Invalid token or user deactivated
```
**Solution**: Check JWT_SECRET configuration and user account status

#### **Permission Denied**
```
Error: Row Level Security policy violation
```
**Solution**: Verify user role and RLS policies in Supabase

#### **Frontend Build Error**
```
Error: Module not found
```
**Solution**: Run `npm install` in the `client` directory

### **Debug Mode**
Set `NODE_ENV=development` in `.env` for detailed error logs.

### **Database Reset**
To reset the database with fresh sample data:
1. Go to Supabase SQL Editor
2. Run: `DROP SCHEMA public CASCADE; CREATE SCHEMA public;`
3. Re-run the `supabase-setup.sql` script

## 🤝 **Contributing**

We welcome contributions to improve the Hospital Management System!

### **Development Setup**
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes and test thoroughly
4. Commit with descriptive messages: `git commit -m "Add new feature"`
5. Push to your fork: `git push origin feature/new-feature`
6. Create a Pull Request

### **Code Standards**
- Use consistent indentation (2 spaces)
- Follow React best practices and hooks
- Write descriptive variable and function names
- Add comments for complex logic
- Test all new features thoroughly

### **Reporting Issues**
Please report bugs and feature requests through GitHub Issues with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, browser, Node.js version)

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- **Supabase** - For providing excellent PostgreSQL database and real-time features
- **React Team** - For the amazing frontend framework
- **Express.js** - For the robust backend framework
- **Healthcare Community** - For inspiration and requirements gathering

## 📞 **Support & Contact**

- **Documentation**: [Project Wiki](https://github.com/your-username/hospital-management-system/wiki)
- **Issues**: [GitHub Issues](https://github.com/your-username/hospital-management-system/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/hospital-management-system/discussions)
- **Email**: support@hospital-management-system.com

## 🔮 **Future Enhancements**

### **Planned Features**
- **📱 Mobile App**: React Native mobile application
- **🔔 Push Notifications**: Real-time mobile and web notifications
- **💳 Payment Integration**: Online payment processing for bills
- **📊 Advanced Analytics**: Machine learning insights and predictions
- **🌐 Multi-language Support**: Internationalization and localization
- **📋 Insurance Integration**: Insurance claim processing and verification
- **🩺 Telemedicine**: Video consultation capabilities
- **📱 Patient Mobile App**: Dedicated patient mobile experience

### **Technical Improvements**
- **🔄 Real-time Updates**: WebSocket integration for live data
- **📈 Performance Optimization**: Caching and query optimization
- **🛡️ Enhanced Security**: Two-factor authentication and advanced encryption
- **📊 Reporting Engine**: Advanced report generation and export
- **🔍 Search Enhancement**: Full-text search and filtering
- **📱 PWA Support**: Progressive Web App capabilities

---

**Built with ❤️ for the Healthcare Community**

*This Hospital Management System is designed to improve healthcare delivery and patient outcomes through technology. We hope it serves healthcare providers and patients effectively.*

🏥 **Making Healthcare Digital, Accessible, and Efficient** ✨