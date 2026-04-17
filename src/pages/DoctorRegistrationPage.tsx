import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import Card from '../components/atoms/Card';
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';
import FormField from '../components/molecules/FormField';
import styles from './DoctorRegistrationPage.module.css';

const DoctorRegistrationPage: React.FC = () => {
  return (
    <DashboardLayout role="admin" title="Register New Doctor">
      <div className={styles.container}>
        <Card padding="lg">
          <form className={styles.form}>
            <div className={styles.section}>
              <h3>Personal Information</h3>
              <div className={styles.grid}>
                <FormField label="Full Name" id="name" required>
                  <Input type="text" placeholder="Dr. Jane Smith" required />
                </FormField>
                <FormField label="Specialisation" id="spec" required>
                  <Input type="text" placeholder="e.g. Cardiology" required />
                </FormField>
                <FormField label="Registration Number" id="reg" required>
                  <Input type="text" placeholder="REG-123456" required />
                </FormField>
                <FormField label="Contact Info" id="contact" required>
                  <Input type="tel" placeholder="+1234567890" required />
                </FormField>
              </div>
            </div>

            <div className={styles.section}>
              <h3>Professional Details</h3>
              <div className={styles.grid}>
                <FormField label="Consultation Hours" id="hours" required>
                  <Input type="text" placeholder="e.g. 9 AM - 5 PM" required />
                </FormField>
                <FormField label="Experience (Years)" id="exp">
                  <Input type="number" placeholder="5" />
                </FormField>
              </div>
            </div>

            <div className={styles.section}>
              <h3>Access Credentials</h3>
              <div className={styles.grid}>
                <FormField label="Username" id="user" required>
                  <Input type="text" placeholder="doctor_username" required />
                </FormField>
                <FormField label="Password" id="pass" required>
                  <Input type="password" placeholder="********" required />
                </FormField>
              </div>
            </div>

            <div className={styles.actions}>
              <Button type="submit" size="lg">Submit Registration</Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default DoctorRegistrationPage;
