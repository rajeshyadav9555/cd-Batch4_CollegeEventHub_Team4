// register
import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Register(){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useUser();

  async function submit(e){
    e.preventDefault();
    setError('');
    setLoading(true);
    try{
      const res = await api.post('/auth/register', { name, email, phone, password, role });
      login(res.data.user, res.data.token);
      navigate('/verify-email', { state: { email, code: res.data.emailVerificationCode } });
    }catch(err){
      const message = err.response?.data?.message || err.message || 'Registration failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <form onSubmit={submit} style={{ maxWidth: 450, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✨ Join CampusEventHub</h1>
          <p style={{ color: '#6b7280' }}>Create your account and start exploring events</p>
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
        
        <div>
          <label>Full Name</label>
          <input 
            value={name} 
            onChange={e => setName(e.target.value)}
            placeholder="John Doe"
            required
          />
        </div>
        
        <div>
          <label>Email Address</label>
          <input 
            type="email"
            value={email} 
            onChange={e => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </div>

        <div>
          <label>Phone Number (Optional)</label>
          <input 
            type="tel"
            value={phone} 
            onChange={e => setPhone(e.target.value)}
            placeholder="+1 (555) 000-0000"
          />
        </div>
        
        <div>
          <label>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>
        
        <div>
          <label>Account Type</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="student">👨‍🎓 Student</option>
            <option value="organizer">🎤 Event Organizer</option>
          </select>
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? '⏳ Creating account...' : '🚀 Create Account'}
        </button>
        
        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#6b7280' }}>
          Already have an account? <Link to="/login" style={{ color: '#6366f1', fontWeight: '600' }}>Sign in</Link>
        </p>
      </form>
    </div>
  );
}
