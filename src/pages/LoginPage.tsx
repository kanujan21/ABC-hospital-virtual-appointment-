import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/atoms/Card';
import Input from '../components/atoms/Input';
import Button from '../components/atoms/Button';
import FormField from '../components/molecules/FormField';
import styles from './LoginPage.module.css';

interface LoginPageProps {
  type: 'Admin' | 'Doctor' | 'Receptionist';
  redirectPath: string;
}

const LoginPage: React.FC<LoginPageProps> = ({ type, redirectPath }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Allow any login for demo purposes, or specific ones
    if (username.length > 0 && password.length > 0) {
      navigate(redirectPath);
    } else {
      setError('Please enter both username and password.');
    }
  };

  return (
    <MainLayout>
      <div className={styles.container}>
        <Card className={styles.loginCard} padding="lg">
          <div className={styles.header}>
            <h2>{type} Login</h2>
            <p>Enter your credentials to access the portal</p>
          </div>
          
          <form onSubmit={handleLogin} className={styles.form}>
            <FormField label="Username" id="username">
              <Input 
                type="text" 
                placeholder="Enter username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </FormField>
            
            <FormField label="Password" id="password">
              <Input 
                type="password" 
                placeholder="Enter password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </FormField>

            {error && <div className={styles.error}>{error}</div>}

            <Button type="submit" fullWidth size="lg">Login</Button>
            <p className={styles.hint}>Demo Mode: You can enter any credentials to proceed.</p>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
};

export default LoginPage;
