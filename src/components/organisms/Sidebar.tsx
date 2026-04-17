import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Settings, LogOut, ChevronRight } from 'lucide-react';
import styles from './Sidebar.module.css';

interface SidebarProps {
  type: 'admin' | 'doctor' | 'receptionist';
}

const Sidebar: React.FC<SidebarProps> = ({ type }) => {
  const menuItems = {
    admin: [
      { path: '/admin/dashboard', label: 'Overview', icon: <LayoutDashboard size={20} /> },
      { path: '/admin/doctors', label: 'Doctor Management', icon: <Users size={20} /> },
      { path: '/admin/appointments', label: 'All Appointments', icon: <Calendar size={20} /> },
      { path: '/admin/settings', label: 'System Settings', icon: <Settings size={20} /> },
    ],
    doctor: [
      { path: '/doctor/dashboard', label: 'My Schedule', icon: <Calendar size={20} /> },
      { path: '/doctor/patients', label: 'Patient Records', icon: <Users size={20} /> },
      { path: '/doctor/settings', label: 'Profile Settings', icon: <Settings size={20} /> },
    ],
    receptionist: [
      { path: '/receptionist/dashboard', label: 'Appointments', icon: <Calendar size={20} /> },
      { path: '/receptionist/registration', label: 'Registration', icon: <Users size={20} /> },
    ]
  };

  const currentMenu = menuItems[type];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.logoBox}>ABC</div>
          <div className={styles.brandText}>
            <h2>Hospital</h2>
            <span>Virtual System</span>
          </div>
        </div>
      </div>

      <div className={styles.navigation}>
        <span className={styles.sectionTitle}>Main Menu</span>
        <nav className={styles.nav}>
          {currentMenu.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
            >
              <div className={styles.navIcon}>{item.icon}</div>
              <span className={styles.navLabel}>{item.label}</span>
              <ChevronRight size={14} className={styles.chevron} />
            </NavLink>
          ))}
        </nav>
      </div>

      <div className={styles.footer}>
        <div className={styles.userCard}>
          <div className={styles.avatar}>JD</div>
          <div className={styles.userInfo}>
            <strong>John Doe</strong>
            <span>{type.charAt(0).toUpperCase() + type.slice(1)}</span>
          </div>
        </div>
        <NavLink to="/" className={styles.logout}>
          <LogOut size={18} />
          <span>Sign Out</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
