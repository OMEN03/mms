# Supabase Setup Guide for Hospital Management System

## 🚀 Quick Setup Steps

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login and create a new project
3. Choose a project name: `hospital-management-system`
4. Set a strong database password
5. Select your region (closest to your users)

### 2. Get Your Credentials
After project creation, go to **Settings > API**:
- Copy your `Project URL`
- Copy your `anon/public` key
- Copy your `service_role/secret` key

### 3. Set Up Environment Variables
1. Copy `.env.example` to `.env`
2. Fill in your Supabase credentials:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
NODE_ENV=development
```

### 4. Create Database Schema
1. Go to your Supabase dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the entire content from `supabase-setup.sql`
4. Click **Run** to execute the schema

### 5. Install Dependencies
```bash
npm install
```

### 6. Start the Application
```bash
npm run dev
```

## 🗄️ Database Schema Overview

### Core Tables Created:
- **users** - User accounts (admin, doctor, patient)
- **hospitals** - Hospital information and capacity
- **doctors** - Doctor profiles linked to users and hospitals
- **appointments** - Appointment scheduling and management
- **medical_records** - Patient medical history
- **prescriptions** - Digital prescriptions with medications
- **organ_donors** - Organ donation registry
- **lab_results** - Laboratory test results
- **bills** - Billing and payment tracking

### Key Features:
- ✅ **UUID Primary Keys** - Secure, non-sequential IDs
- ✅ **Row Level Security (RLS)** - Data privacy and access control
- ✅ **Indexes** - Optimized query performance
- ✅ **Foreign Key Constraints** - Data integrity
- ✅ **JSONB Fields** - Flexible data storage for medications/services
- ✅ **Timestamps** - Audit trails with created/updated dates

## 🔐 Security Features

### Row Level Security Policies:
- Users can only access their own data
- Doctors can only see their assigned patients
- Patients can only view their own records
- Admins have full system access

### Data Protection:
- Password hashing with bcrypt
- JWT token authentication
- Environment variable protection
- SQL injection prevention

## 📊 Sample Data Included

The setup includes realistic sample data:
- **1 Admin** - System Administrator
- **2 Doctors** - Cardiologist and Neurologist  
- **2 Patients** - With complete profiles
- **2 Hospitals** - With different specialties
- **Sample appointments, prescriptions, and medical records**

## 🔧 Configuration Options

### Authentication Settings:
- JWT token expiration: 24 hours
- Password minimum length: 6 characters
- Demo password: `admin123` (for all sample accounts)

### Database Settings:
- Connection pooling enabled
- Real-time subscriptions available
- Automatic backups (Supabase Pro)
- Point-in-time recovery (Supabase Pro)

## 🚨 Production Considerations

### Before Going Live:
1. **Change all default passwords**
2. **Set strong JWT_SECRET**
3. **Configure proper RLS policies**
4. **Enable database backups**
5. **Set up monitoring and alerts**
6. **Configure CORS properly**
7. **Enable SSL/HTTPS**
8. **Set up proper logging**

### HIPAA Compliance:
- Supabase can be HIPAA compliant on Pro plan
- Enable audit logging
- Configure data encryption
- Set up proper access controls
- Regular security assessments

## 🔄 Migration from JSON Files

Your existing JSON data structure has been preserved:
- All existing functionality works the same
- API endpoints remain unchanged
- Frontend requires no modifications
- Data relationships are properly maintained

## 📈 Scaling Benefits

### Supabase Advantages:
- **Real-time subscriptions** - Live data updates
- **Automatic API generation** - REST and GraphQL
- **Built-in authentication** - User management
- **File storage** - Document and image uploads
- **Edge functions** - Serverless computing
- **Global CDN** - Fast worldwide access

## 🛠️ Troubleshooting

### Common Issues:
1. **Connection Error**: Check SUPABASE_URL and keys
2. **RLS Blocking Queries**: Verify user permissions
3. **Schema Errors**: Ensure SQL script ran completely
4. **Auth Issues**: Check JWT_SECRET configuration

### Debug Mode:
Set `NODE_ENV=development` for detailed error logs.

## 📞 Support

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase Community](https://github.com/supabase/supabase/discussions)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

Your Hospital Management System is now powered by a professional, scalable PostgreSQL database! 🏥✨