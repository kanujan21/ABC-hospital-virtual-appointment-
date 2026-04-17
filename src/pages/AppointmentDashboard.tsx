import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/atoms/Card';
import AppointmentTable from '../components/organisms/AppointmentTable';
import Input from '../components/atoms/Input';
import { Search } from 'lucide-react';
import styles from './AppointmentDashboard.module.css';

interface AppointmentDashboardProps {
  role: 'doctor' | 'receptionist';
}

const AppointmentDashboard: React.FC<AppointmentDashboardProps> = ({ role }) => {
  const appointments = [
    { id: '1', patientName: 'Alice Brown', doctorName: 'Dr. Smith', dateTime: '2024-05-18 09:00 AM', reason: 'General checkup', status: 'completed' as const },
    { id: '2', patientName: 'Bob Martin', doctorName: 'Dr. Smith', dateTime: '2024-05-18 10:15 AM', reason: 'Headache', status: 'pending' as const },
    { id: '3', patientName: 'Charlie Davis', doctorName: 'Dr. Adams', dateTime: '2024-05-18 11:30 AM', reason: 'Vaccination', status: 'pending' as const },
  ];

  // Filter for doctor: only show theirs
  const displayData = role === 'doctor' 
    ? appointments.filter(a => a.doctorName === 'Dr. Smith') 
    : appointments;

  return (
    <DashboardLayout role={role} title={role === 'doctor' ? 'My Schedule' : 'All Appointments'}>
      <div className={styles.container}>
        <div className={styles.controls}>
          <div className={styles.searchWrapper}>
            <Search size={18} className={styles.searchIcon} />
            <Input placeholder="Search patient name..." className={styles.searchInput} />
          </div>
          <div className={styles.filters}>
            <button className={styles.filterBtn}>Today</button>
            <button className={styles.filterBtn}>This Week</button>
          </div>
        </div>

        <Card padding="none">
          <AppointmentTable data={displayData} />
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default AppointmentDashboard;
