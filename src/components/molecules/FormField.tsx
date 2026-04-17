import React from 'react';
import styles from './FormField.module.css';

interface FormFieldProps {
  label: string;
  children: React.ReactNode;
  id?: string;
  required?: boolean;
}

const FormField: React.FC<FormFieldProps> = ({ label, children, id, required }) => {
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label} {required && <span className={styles.required}>*</span>}
      </label>
      {children}
    </div>
  );
};

export default FormField;
