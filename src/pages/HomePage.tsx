import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Button from '../components/atoms/Button';
import Card from '../components/atoms/Card';
import { Calendar, UserCheck, ClipboardCheck, ShieldCheck, ArrowRight } from 'lucide-react';
import styles from './HomePage.module.css';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const actions = [
    { label: 'Book Appointment', desc: 'Secure your visit with our specialists in minutes.', icon: <Calendar />, path: '/book-appointment', color: 'var(--primary)' },
    { label: 'Doctor Login', desc: 'Access patient records and manage your daily schedule.', icon: <UserCheck />, path: '/login/doctor', color: 'var(--secondary)' },
    { label: 'Receptionist', desc: 'Manage clinic flow and patient registrations.', icon: <ClipboardCheck />, path: '/login/receptionist', color: 'var(--accent)' },
    { label: 'System Admin', desc: 'Configure hospital settings and manage staff data.', icon: <ShieldCheck />, path: '/login/admin', color: 'var(--text-muted)' },
  ];

  return (
    <MainLayout>
      <div className={styles.heroSection}>
        <div className={styles.heroContent}>
          <div className={`${styles.badge} animate-fade-in`}>Virtual Hospital System v2.0</div>
          <h1 className="animate-slide-up">Healthcare Excellence <span>Simplified.</span></h1>
          <p className="animate-slide-up">Experience the next generation of virtual hospital management. Seamless, secure, and patient-centric.</p>
          <div className={`${styles.heroActions} animate-slide-up`}>
            <Button size="lg" pill onClick={() => navigate('/book-appointment')}>
              Book Appointment <ArrowRight size={20} />
            </Button>
            <Button variant="ghost" size="lg" pill>
              Learn More
            </Button>
          </div>
        </div>
        <div className={styles.heroImageContainer}>
          <img src="/banner.png" alt="Hospital" className={styles.heroImage} />
          <div className={styles.imageOverlay}></div>
        </div>
      </div>

      <section className={styles.services}>
        <div className={styles.sectionHeader}>
          <h2>Portal Access</h2>
          <p>Please select your gateway to the ABC Hospital services.</p>
        </div>

        <div className={styles.grid}>
          {actions.map((action) => (
            <Card key={action.label} className={styles.actionCard} padding="lg">
              <div className={styles.cardHeader}>
                <div className={styles.iconCircle} style={{ background: action.color }}>
                  {action.icon}
                </div>
              </div>
              <h3>{action.label}</h3>
              <p>{action.desc}</p>
              <Button 
                variant="outline"
                fullWidth 
                pill
                onClick={() => navigate(action.path)}
              >
                Enter Portal
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.stats}>
        <div className={styles.statItem}>
          <h4>10k+</h4>
          <span>Patients Served</span>
        </div>
        <div className={styles.statDivider}></div>
        <div className={styles.statItem}>
          <h4>150+</h4>
          <span>Specialists</span>
        </div>
        <div className={styles.statDivider}></div>
        <div className={styles.statItem}>
          <h4>24/7</h4>
          <span>Digital Support</span>
        </div>
      </section>
    </MainLayout>
  );
};

export default HomePage;
