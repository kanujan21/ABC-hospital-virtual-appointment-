import React from 'react';
import styles from './AppointmentTable.module.css';

interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  dateTime: string;
  reason: string;
  status: 'pending' | 'completed' | 'cancelled';
}

interface AppointmentTableProps {
  data: Appointment[];
}

const AppointmentTable: React.FC<AppointmentTableProps> = ({ data }) => {
  return (
    <div className={styles.tableContainer}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Patient Name</th>
            <th>Doctor Name</th>
            <th>Date & Time</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.patientName}</td>
              <td>{item.doctorName}</td>
              <td>{item.dateTime}</td>
              <td>{item.reason}</td>
              <td>
                <span className={`${styles.badge} ${styles[item.status]}`}>
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentTable;
