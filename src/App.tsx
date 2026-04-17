import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import PatientAppointmentPage from './pages/PatientAppointmentPage';
import DoctorRegistrationPage from './pages/DoctorRegistrationPage';
import AdminDashboard from './pages/AdminDashboard';
import AppointmentDashboard from './pages/AppointmentDashboard';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/book-appointment" element={<PatientAppointmentPage />} />
        
        {/* Login Routes */}
        <Route path="/login/admin" element={<LoginPage type="Admin" redirectPath="/admin/dashboard" />} />
        <Route path="/login/doctor" element={<LoginPage type="Doctor" redirectPath="/doctor/dashboard" />} />
        <Route path="/login/receptionist" element={<LoginPage type="Receptionist" redirectPath="/receptionist/dashboard" />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/doctors" element={<DoctorRegistrationPage />} />
        <Route path="/admin/appointments" element={<AppointmentDashboard role="receptionist" />} />
        
        {/* Doctor Routes */}
        <Route path="/doctor/dashboard" element={<AppointmentDashboard role="doctor" />} />
        
        {/* Receptionist Routes */}
        <Route path="/receptionist/dashboard" element={<AppointmentDashboard role="receptionist" />} />
      </Routes>
    </Router>
  );
}

export default App;
