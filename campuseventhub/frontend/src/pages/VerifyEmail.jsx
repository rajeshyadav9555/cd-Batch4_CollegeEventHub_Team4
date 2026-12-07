import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate, useLocation } from 'react-router-dom';

export default function VerifyEmail() {
  const location = useLocation();
  const email = location.state?.email || '';
  const [code, setCode] = useState(location.state?.code || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await api.post('/auth/verify-email', { email, code });
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/auth/resend-email-code', { email });
      if (response.data.emailVerificationCode) {
        setCode(response.data.emailVerificationCode);
      }
      setError('Code resent to your email!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <form onSubmit={handleVerify} style={{ maxWidth: 450, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📧 Verify Email</h1>
          <p style={{ color: '#6b7280' }}>Enter the 6-digit code sent to {email}</p>
        </div>

        {error && (
          <div style={{
            background: error.includes('resent') ? '#dbeafe' : '#fef2f2',
            border: `2px solid ${error.includes('resent') ? '#7dd3fc' : '#fca5a5'}`,
            color: error.includes('resent') ? '#0369a1' : '#c41e3a',
            padding: '1rem',
            borderRadius: '0.75rem',
            marginBottom: '1.5rem'
          }}>
            {error.includes('resent') ? '✅' : '⚠️'} {error}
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
            textAlign: 'center'
          }}>
            ✅ Email verified successfully! Redirecting...
          </div>
        )}

        <div>
          <label>Verification Code</label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="000000"
            maxLength="6"
            required
            style={{ fontSize: '1.5rem', textAlign: 'center', letterSpacing: '0.5rem' }}
          />
        </div>

        <button type="submit" disabled={loading || code.length !== 6}>
          {loading ? '⏳ Verifying...' : '✅ Verify Email'}
        </button>

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ marginBottom: '1rem', color: '#6b7280' }}>
            Didn't receive the code?
          </p>
          <button
            type="button"
            onClick={handleResend}
            disabled={loading}
            style={{
              background: 'none',
              border: '2px solid #6366f1',
              color: '#6366f1',
              padding: '0.6rem 1.2rem',
              borderRadius: '0.75rem',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#6366f1';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.color = '#6366f1';
            }}
          >
            🔄 Resend Code
          </button>
        </div>
      </form>
    </div>
  );
}
