// dashboard
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import api from '../services/api';

export default function Dashboard(){
  const { user, isAuthenticated } = useUser();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    async function loadData() {
      try {
        setLoading(true);
        const res = await api.get('/registrations/me');
        setRegistrations(res.data);
      } catch (err) {
        const message = err.response?.data?.message || err.message || 'Failed to load registrations';
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [isAuthenticated, navigate]);

  if (loading) return <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>⏳ Loading dashboard...</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      {/* User Profile Card */}
      {user && (
        <div style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white',
          padding: '2rem',
          borderRadius: '1rem',
          marginBottom: '2rem',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{
              fontSize: '3rem',
              background: 'rgba(255, 255, 255, 0.2)',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              👤
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: '0 0 0.5rem 0', fontSize: '1.75rem' }}>Hey, {user.name}! 👋</h2>
              <p style={{ margin: '0.25rem 0', opacity: 0.9 }}>📧 {user.email}</p>
              <p style={{ margin: '0.25rem 0', opacity: 0.9 }}>
                🎯 Role: <strong>{user.role === 'student' ? '🎓 Student' : user.role === 'organizer' ? '🎤 Event Organizer' : '👨‍💼 Admin'}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <Link to="/events" style={{
          background: 'white',
          border: '2px solid #6366f1',
          color: '#6366f1',
          padding: '1.5rem',
          borderRadius: '1rem',
          textDecoration: 'none',
          textAlign: 'center',
          fontWeight: '600',
          transition: 'all 0.3s',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#eef2ff';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'white';
          e.currentTarget.style.transform = 'translateY(0)';
        }}>
          📅 Browse Events
        </Link>
        
        {user?.role === 'organizer' && (
          <Link to="/create-event" style={{
            background: 'linear-gradient(135deg, #f59e0b 0%, #fcd34d 100%)',
            color: '#78350f',
            padding: '1.5rem',
            borderRadius: '1rem',
            textDecoration: 'none',
            textAlign: 'center',
            fontWeight: '600',
            transition: 'all 0.3s',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(245, 158, 11, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            ✨ Create Event
          </Link>
        )}
        
        {user?.role === 'admin' && (
          <Link to="/admin" style={{
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            color: 'white',
            padding: '1.5rem',
            borderRadius: '1rem',
            textDecoration: 'none',
            textAlign: 'center',
            fontWeight: '600',
            transition: 'all 0.3s',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(239, 68, 68, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}>
            🛡️ Admin Panel
          </Link>
        )}
      </div>

      {/* Registrations Section */}
      <div>
        <h2 style={{
          fontSize: '1.75rem',
          marginBottom: '1.5rem',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          📋 Your Registrations ({registrations.length})
        </h2>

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
            <span>Error: {error}</span>
          </div>
        )}

        {registrations.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '2rem',
            background: '#f9fafb',
            borderRadius: '1rem',
            border: '2px dashed #d1d5db'
          }}>
            <p style={{ fontSize: '1.1rem', color: '#6b7280', marginBottom: '1rem' }}>
              🎟️ You haven't registered for any events yet.
            </p>
            <Link to="/events" style={{
              background: '#6366f1',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600',
              display: 'inline-block',
              transition: 'all 0.3s'
            }}>
              Browse Events
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {registrations.map(reg => (
              <div key={reg.id} style={{
                background: 'white',
                border: '2px solid #e5e7eb',
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = '#6366f1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}>
                <h3 style={{ color: '#6366f1', marginTop: 0 }}>
                  🎉 {reg.Event?.title || 'Event'}
                </h3>
                
                <div style={{ marginBottom: '1rem' }}>
                  <span style={{
                    display: 'inline-block',
                    background: reg.status === 'registered' ? '#d1fae5' : '#fee2e2',
                    color: reg.status === 'registered' ? '#065f46' : '#7f1d1d',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '0.5rem',
                    fontSize: '0.85rem',
                    fontWeight: '600'
                  }}>
                    {reg.status === 'registered' ? '✅ Registered' : '❌ Cancelled'}
                  </span>
                </div>
                
                <div style={{ color: '#6b7280', fontSize: '0.95rem' }}>
                  <p style={{ margin: '0.5rem 0' }}>
                    <strong>📅 Event Date:</strong><br/>
                    {reg.Event?.date ? new Date(reg.Event.date).toLocaleString() : 'N/A'}
                  </p>
                  <p style={{ margin: '0.5rem 0' }}>
                    <strong>📍 Location:</strong><br/>
                    {reg.Event?.location || 'TBD'}
                  </p>
                  <p style={{ margin: '0.5rem 0' }}>
                    <strong>🕐 Registered:</strong><br/>
                    {new Date(reg.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
