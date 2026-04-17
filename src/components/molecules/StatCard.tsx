import React from 'react';
import Card from '../atoms/Card';
import styles from './StatCard.module.css';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color }) => {
  return (
    <Card className={styles.statCard}>
      <div className={styles.icon} style={{ backgroundColor: color + '15', color: color }}>
        {icon}
      </div>
      <div className={styles.info}>
        <span className={styles.label}>{label}</span>
        <h3 className={styles.value}>{value}</h3>
      </div>
    </Card>
  );
};

export default StatCard;
