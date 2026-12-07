// login
import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Login(){
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useUser();

  async function submit(e){
    e.preventDefault();
    setError('');
    setLoading(true);
    try{
      const res = await api.post('/auth/login', { email, password });
      login(res.data.user, res.data.token);
      navigate('/dashboard');
    }catch(err){
      const message = err.response?.data?.message || err.message || 'Login failed';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <form onSubmit={submit} style={{ maxWidth: 450, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎓 Welcome Back</h1>
          <p style={{ color: '#6b7280' }}>Sign in to your CampusEventHub account</p>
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
          <label>Email Address</label>
          <input 
            type="email"
            value={email} 
            onChange={e=>setEmail(e.target.value)} 
            placeholder="you@example.com"
            required
          />
        </div>
        
        <div>
          <label>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={e=>setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? '⏳ Logging in...' : '🔓 Sign In'}
        </button>
        
        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: '#6b7280', margin: 0 }}>
            Don't have an account? <Link to="/register" style={{ color: '#6366f1', fontWeight: '600', textDecoration: 'none' }}>Create one</Link>
          </p>
          <Link to="/forgot-password" style={{ color: '#ef4444', fontWeight: '600', textDecoration: 'none' }}>
            Forgot password?
          </Link>
        </div>
      </form>
    </div>
  );
}
