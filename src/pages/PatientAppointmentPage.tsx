import React from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/atoms/Card';
import Input from '../components/atoms/Input';
import Select from '../components/atoms/Select';
import Button from '../components/atoms/Button';
import FormField from '../components/molecules/FormField';
import styles from './PatientAppointmentPage.module.css';

const PatientAppointmentPage: React.FC = () => {
  const doctors = [
    { value: '', label: 'Select a Doctor' },
    { value: 'dr-smith', label: 'Dr. John Smith (Cardiology)' },
    { value: 'dr-adams', label: 'Dr. Jane Adams (Pediatrics)' },
    { value: 'dr-wilson', label: 'Dr. Mike Wilson (General)' },
  ];

  return (
    <MainLayout>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Book an Appointment</h1>
          <p>Please fill out the form below to schedule your visit.</p>
        </div>

        <Card className={styles.formCard} padding="lg">
          <form className={styles.form}>
            <div className={styles.row}>
              <FormField label="Patient Full Name" id="patientName" required>
                <Input type="text" placeholder="e.g. John Doe" required />
              </FormField>
              <FormField label="Contact Number" id="phone" required>
                <Input type="tel" placeholder="e.g. +1 234 567 890" required />
              </FormField>
            </div>

            <FormField label="Select Doctor" id="doctor" required>
              <Select options={doctors} required />
            </FormField>

            <FormField label="Reason for Appointment" id="reason" required>
              <Input type="text" placeholder="Briefly describe your concern" required />
            </FormField>

            <div className={styles.row}>
              <FormField label="Preferred Date" id="date" required>
                <Input type="date" required />
              </FormField>
              <FormField label="Preferred Time" id="time" required>
                <Input type="time" required />
              </FormField>
            </div>

            <div className={styles.footer}>
              <Button type="button" variant="outline">Cancel</Button>
              <Button type="submit" size="lg">Confirm Appointment</Button>
            </div>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
};

export default PatientAppointmentPage;
