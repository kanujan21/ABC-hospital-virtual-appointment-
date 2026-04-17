import React from 'react';
import Sidebar from '../components/organisms/Sidebar';
import styles from './DashboardLayout.module.css';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: 'admin' | 'doctor' | 'receptionist';
  title: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, role, title }) => {
  return (
    <div className={styles.layout}>
      <Sidebar type={role} />
      <main className={styles.main}>
        <header className={styles.header}>
          <h1>{title}</h1>
          <div className={styles.userProfile}>
            <span>Welcome, {role.charAt(0).toUpperCase() + role.slice(1)}</span>
            <div className={styles.avatar}></div>
          </div>
        </header>
        <div className={styles.content}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
