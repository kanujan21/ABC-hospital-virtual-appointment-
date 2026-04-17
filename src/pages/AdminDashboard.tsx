import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/molecules/StatCard';
import Card from '../components/atoms/Card';
import AppointmentTable from '../components/organisms/AppointmentTable';
import Button from '../components/atoms/Button';
import { Users, Calendar, Clock, Plus, Activity, TrendingUp } from 'lucide-react';
import styles from './AdminDashboard.module.css';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const stats = [
    { label: 'Today\'s Appointments', value: '42', icon: <Calendar />, color: 'var(--primary)' },
    { label: 'Active Doctors', value: '28', icon: <Users />, color: 'var(--secondary)' },
    { label: 'Patient Queue', value: '12', icon: <Clock />, color: 'var(--warning)' },
    { label: 'System Health', value: '99.9%', icon: <Activity />, color: 'var(--success)' },
  ];

  const recentAppointments = [
    { id: '1', patientName: 'Alexander Graham', doctorName: 'Dr. John Smith', dateTime: 'May 18, 10:30 AM', reason: 'Cardiac Follow-up', status: 'pending' as const },
    { id: '2', patientName: 'Sarah Jenkins', doctorName: 'Dr. Jane Adams', dateTime: 'May 18, 11:15 AM', reason: 'Pediatric Checkup', status: 'completed' as const },
    { id: '3', patientName: 'Robert Wilson', doctorName: 'Dr. Mike Wilson', dateTime: 'May 18, 01:00 PM', reason: 'General Consultation', status: 'cancelled' as const },
  ];

  return (
    <DashboardLayout role="admin" title="System Statistics">
      <div className={styles.dashboard}>
        <div className={styles.topBar}>
          <div className={styles.welcome}>
            <h2>Operational Overview</h2>
            <p>Real-time data from all hospital departments.</p>
          </div>
          <div className={styles.actions}>
            <Button variant="outline" size="sm">Export Report</Button>
            <Button size="sm" onClick={() => navigate('/admin/doctors')}>
              <Plus size={16} /> New Registration
            </Button>
          </div>
        </div>

        <div className={styles.statsGrid}>
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <div className={styles.mainGrid}>
          <div className={styles.leftCol}>
            <Card padding="none" className={styles.tableCard}>
              <div className={styles.cardHeader}>
                <h3>Recent Appointments</h3>
                <Button variant="ghost" size="sm" onClick={() => navigate('/admin/appointments')}>View All</Button>
              </div>
              <AppointmentTable data={recentAppointments} />
            </Card>
          </div>

          <div className={styles.rightCol}>
            <Card padding="md" className={styles.chartCard}>
              <div className={styles.cardHeader}>
                <h3>Department Performance</h3>
                <TrendingUp size={20} color="var(--primary)" />
              </div>
              <div className={styles.dummyChart}>
                <div className={styles.bar} style={{ height: '60%' }}><span>Cardio</span></div>
                <div className={styles.bar} style={{ height: '85%' }}><span>Pedia</span></div>
                <div className={styles.bar} style={{ height: '45%' }}><span>Neuro</span></div>
                <div className={styles.bar} style={{ height: '70%' }}><span>Gastro</span></div>
              </div>
            </Card>

            <Card padding="md" className={styles.doctorStatus}>
              <h3>Staff Status</h3>
              <div className={styles.staffList}>
                <div className={styles.staffItem}>
                  <div className={styles.dot} style={{ background: 'var(--success)' }}></div>
                  <span>Dr. John Smith (Available)</span>
                </div>
                <div className={styles.staffItem}>
                  <div className={styles.dot} style={{ background: 'var(--warning)' }}></div>
                  <span>Dr. Jane Adams (In surgery)</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;
