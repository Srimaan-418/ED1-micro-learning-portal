import React, { useState } from 'react';
import api from '../services/api';
import './Login.css';

const Login = () => {
    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Regex checks for standard emails and student IDs
    const isStudentEmail = (email) => /^[0-9]{10}@klh\.edu\.in$/.test(email);
    const isInstructorEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (!isStudentEmail(email) && !isInstructorEmail(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        setIsLoading(true);

        try {
            const response = await api.post('/api/auth/domain-login', { 
                username: email, 
                password: "temp-init-password" 
            });
            
            if (response.status === 200 || response.status === 201) {
                 setMessage("Account found/created. Please check your email for a password if you are new.");
                 setStep(2);
            }
        } catch (err) {
            if(err.response?.status === 401) {
                setMessage("Welcome back! Please enter your password.");
                setStep(2);
            } else {
                setError(err.response?.data || 'Failed to connect to the server.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await api.post('/api/auth/domain-login', { 
                username: email, 
                password: password 
            });
            
            // Save the user data to localStorage
            localStorage.setItem('ml_user', JSON.stringify(response.data));
            
            // Hard redirect to break the login loop and force Context to reload
            window.location.href = '/dashboard';

        } catch (err) {
            setError(err.response?.data || "Incorrect password. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="page-root" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
            <div className="card animate-fade-up" style={{ width: '100%', maxWidth: '420px', padding: '40px', boxSizing: 'border-box' }}>
                
                <div className="login-logo" style={{ textAlign: 'center', marginBottom: '30px' }}>
                    <span className="brand-icon" style={{ fontSize: 32, color: "var(--accent-bright)" }}>◈</span>
                    <h1 className="login-title" style={{ fontSize: '28px', margin: '10px 0 5px', color: 'var(--text-main)' }}>KLH Micro-Learning</h1>
                </div>
                
                {error && <div className="alert error" style={{ backgroundColor: '#fef2f2', color: '#991b1b', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', border: '1px solid #f87171' }}>{error}</div>}
                {message && <div className="alert success" style={{ backgroundColor: '#f0fdf4', color: '#166534', padding: '12px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px', border: '1px solid #4ade80' }}>{message}</div>}
                
                {step === 1 ? (
                    <form onSubmit={handleEmailSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div className="form-field">
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Email Address</label>
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '15px', boxSizing: 'border-box' }} 
                                required 
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={isLoading} style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--accent)', color: '#fff', fontWeight: 'bold', border: 'none', cursor: 'pointer', marginTop: '10px', fontSize: '15px' }}>
                            {isLoading ? 'Checking...' : 'Continue'}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        <div className="form-field">
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Email</label>
                            <input 
                                type="email" 
                                value={email} 
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '15px', backgroundColor: 'var(--bg-secondary)', boxSizing: 'border-box' }} 
                                disabled 
                            />
                        </div>
                        <div className="form-field">
                            <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Password</label>
                            <input 
                                type="password" 
                                placeholder="Enter your password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border)', fontSize: '15px', boxSizing: 'border-box' }} 
                                required 
                                autoFocus 
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={isLoading} style={{ padding: '12px', borderRadius: '8px', backgroundColor: 'var(--accent)', color: '#fff', fontWeight: 'bold', border: 'none', cursor: 'pointer', marginTop: '10px', fontSize: '15px' }}>
                            {isLoading ? 'Signing in...' : 'Sign In'}
                        </button>
                        <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px', color: 'var(--accent)', cursor: 'pointer', fontWeight: '500' }} onClick={() => setStep(1)}>
                            Use a different email
                        </p>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Login;