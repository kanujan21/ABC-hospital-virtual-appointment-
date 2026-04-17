import React from 'react';
import { Link } from 'react-router-dom';
import styles from './MainLayout.module.css';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          ABC<span>HOSPITAL</span>
        </Link>
        <nav className={styles.nav}>
          <Link to="/">Home</Link>
          <Link to="/book-appointment">Book Appointment</Link>
          <Link to="/login/doctor">Doctor Login</Link>
          <Link to="/login/admin">Admin</Link>
        </nav>
      </header>
      <main className={styles.container}>
        {children}
      </main>
      <footer className={styles.footer}>
        <p>&copy; 2024 ABC Hospital Virtual Appointment System. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default MainLayout;
