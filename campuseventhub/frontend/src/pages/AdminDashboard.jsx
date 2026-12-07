// admin dash
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import api from '../services/api';

export default function AdminDashboard(){
  const { user, isAuthenticated } = useUser();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteError, setDeleteError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/login');
      return;
    }

    async function loadData() {
      try {
        setLoading(true);
        const res = await api.get('/events');
        setEvents(res.data);
      } catch (err) {
        const message = err.response?.data?.message || err.message || 'Failed to load events';
        setError(message);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [isAuthenticated, user, navigate]);

  async function deleteEvent(id) {
    if (!window.confirm('Are you sure you want to delete this event? This action cannot be undone.')) return;
    try {
      setDeleteError('');
      await api.delete(`/events/${id}`);
      setEvents(events.filter(e => e.id !== id));
    } catch(err) {
      const message = err.response?.data?.message || err.message || 'Failed to delete event';
      setDeleteError(message);
    }
  }

  if (loading) return <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>⏳ Loading admin dashboard...</div>;

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
        <h2>🔐 Access Denied</h2>
        <p>You don't have permission to access this page.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{
        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem'
      }}>
        <h1 style={{ margin: 0, fontSize: '2rem', marginBottom: '0.5rem' }}>🛡️ Admin Control Panel</h1>
        <p style={{ margin: 0, opacity: 0.9 }}>Manage all events and keep your campus organized</p>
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
          <span>Error: {error}</span>
        </div>
      )}

      {deleteError && (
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
          <span>{deleteError}</span>
        </div>
      )}

      <div>
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{
            fontSize: '1.75rem',
            marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            📅 All Events ({events.length})
          </h2>
          <p style={{ color: '#6b7280', margin: 0 }}>Total events in the system</p>
        </div>

        {events.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '2rem',
            background: '#f9fafb',
            borderRadius: '1rem',
            border: '2px dashed #d1d5db'
          }}>
            <p style={{ fontSize: '1.1rem', color: '#6b7280' }}>🎉 No events yet</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '1.5rem'
          }}>
            {events.map(e => (
              <div key={e.id} style={{
                background: 'white',
                border: '2px solid #e5e7eb',
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(el) => {
                el.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
                el.currentTarget.style.transform = 'translateY(-4px)';
                el.currentTarget.style.borderColor = '#ef4444';
              }}
              onMouseLeave={(el) => {
                el.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                el.currentTarget.style.transform = 'translateY(0)';
                el.currentTarget.style.borderColor = '#e5e7eb';
              }}>
                <h3 style={{ color: '#111827', marginTop: 0 }}>
                  📌 {e.title}
                </h3>

                <div style={{
                  background: '#f3f4f6',
                  padding: '1rem',
                  borderRadius: '0.75rem',
                  marginBottom: '1rem'
                }}>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong style={{ color: '#374151' }}>👤 Organizer:</strong>
                    <span style={{ color: '#6b7280', marginLeft: '0.5rem' }}>
                      {e.organizer?.name || 'Unknown'}
                    </span>
                  </div>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong style={{ color: '#374151' }}>📅 Date:</strong>
                    <span style={{ color: '#6b7280', marginLeft: '0.5rem' }}>
                      {new Date(e.date).toLocaleString()}
                    </span>
                  </div>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong style={{ color: '#374151' }}>📍 Location:</strong>
                    <span style={{ color: '#6b7280', marginLeft: '0.5rem' }}>
                      {e.location}
                    </span>
                  </div>
                  <div>
                    <strong style={{ color: '#374151' }}>👥 Capacity:</strong>
                    <span style={{
                      color: 'white',
                      marginLeft: '0.5rem',
                      background: '#6366f1',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '0.25rem',
                      display: 'inline-block'
                    }}>
                      {e.capacity} attendees
                    </span>
                  </div>
                </div>

                <p style={{ color: '#6b7280', marginTop: '1rem', marginBottom: '1.5rem', minHeight: '2rem' }}>
                  {e.description || 'No description provided'}
                </p>

                <button 
                  onClick={() => deleteEvent(e.id)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    background: '#ef4444',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = '#dc2626';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = '#ef4444';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  🗑️ Delete Event
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
