import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1: email input, 2: token input, 3: new password
  const [email, setEmail] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleRequestReset = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/forgot-password', { email });
      setSuccess(res.data.message || 'Code sent! Check your email (including spam folder)');
      if (res.data.resetToken) {
        setResetToken(res.data.resetToken);
      }
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send reset code');
    } finally {
      setLoading(false);
    }
  };


  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await api.post('/auth/reset-password', {
        email,
        resetToken,
        newPassword
      });
      setSuccess('Password reset successfully! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <form onSubmit={step === 1 ? handleRequestReset : handleResetPassword} style={{ maxWidth: 450, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔐 Reset Password</h1>
          <p style={{ color: '#6b7280' }}>
            {step === 1 && 'Enter your email to receive a reset code'}
            {step === 2 && 'Enter your reset code'}
          </p>
        </div>

        {error && (
          <div style={{
            background: '#fef2f2',
            border: '2px solid #fca5a5',
            color: '#c41e3a',
            padding: '1rem',
            borderRadius: '0.75rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div style={{
            background: '#dcfce7',
            border: '2px solid #86efac',
            color: '#166534',
            padding: '1rem',
            borderRadius: '0.75rem',
            marginBottom: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>✅</span>
              <span>{success}</span>
            </div>
            <div style={{
                background: '#ecfdf5',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                border: '1px solid #bbf7d0',
                marginTop: '0.5rem'
              }}>
                <strong>📧 Next:</strong> Check your email inbox and spam folder for the reset code.
                <br/>
                <small style={{ color: '#6b7280' }}>Didn't receive? <button type="button" onClick={handleRequestReset} disabled={loading} style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: 'inherit' }}>Resend</button></small>
              </div>

          </div>
        )}

        {step === 1 && (
          <>
            <div>
              <label>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? '⏳ Sending...' : '📧 Send Reset Code'}
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <label>Reset Code</label>
              <input
                type="text"
                value={resetToken}
                onChange={(e) => setResetToken(e.target.value)}
                placeholder="Enter the reset token from your email"
                required
              />
            </div>

            <div>
              <label>New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? '⏳ Resetting...' : '🔑 Reset Password'}
            </button>
          </>
        )}

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ color: '#6b7280' }}>
            Remember your password?{' '}
            <Link to="/login" style={{ color: '#6366f1', fontWeight: '600', textDecoration: 'none' }}>
              Back to Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
