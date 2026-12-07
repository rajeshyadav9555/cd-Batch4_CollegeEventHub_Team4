import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import api from '../services/api';

export default function EventDetails() {
  const { id } = useParams();
  const { isAuthenticated, user } = useUser();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [registrationError, setRegistrationError] = useState('');

  useEffect(() => {
    async function loadEvent() {
      try {
        setLoading(true);
        const res = await api.get(`/events/${id}`);
        setEvent(res.data);
        
        // Check if user is registered
        if (isAuthenticated) {
          const regsRes = await api.get('/registrations/me');
          const isReg = regsRes.data.some(reg => reg.Event?.id === id && reg.status === 'registered');
          setIsRegistered(isReg);
        }
      } catch (err) {
        const message = err.response?.data?.message || err.message || 'Failed to load event details';
        setError(message);
      } finally {
        setLoading(false);
      }
    }
    loadEvent();
  }, [id, isAuthenticated]);

  async function handleRegister() {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setRegistrationError('');
    setRegistering(true);
    try {
      await api.post(`/events/${id}/register`, {});
      setIsRegistered(true);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to register';
      setRegistrationError(message);
    } finally {
      setRegistering(false);
    }
  }

  async function handleCancel() {
    if (!window.confirm('Cancel registration for this event?')) return;
    setRegistrationError('');
    try {
      await api.post(`/events/${id}/cancel`, {});
      setIsRegistered(false);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to cancel registration';
      setRegistrationError(message);
    }
  }

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem 2rem', color: '#6b7280' }}>⏳ Loading event details...</div>;
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2 style={{ color: '#6b7280' }}>❌ Error</h2>
        <p>{error}</p>
        <Link to="/events" style={{ color: '#6366f1', fontWeight: '600' }}>Back to Events</Link>
      </div>
    );
  }

  if (!event) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <h2 style={{ color: '#6b7280' }}>Event not found</h2>
        <Link to="/events" style={{ color: '#6366f1', fontWeight: '600' }}>Back to Events</Link>
      </div>
    );
  }

  const attendeeCount = event.Registrations?.filter(r => r.status === 'registered').length || 0;
  const spotsLeft = event.capacity - attendeeCount;

  return (
    <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
      {/* Back button */}
      <Link to="/events" style={{ color: '#6366f1', fontWeight: '600', textDecoration: 'none', marginBottom: '2rem', display: 'inline-block' }}>
        ← Back to Events
      </Link>

      {/* Event header */}
      <div style={{
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem'
      }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎉 {event.title}</h1>
        <p style={{ margin: 0, opacity: 0.9 }}>Organized by <strong>{event.organizer?.name}</strong></p>
      </div>

      {/* Error message */}
      {registrationError && (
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
          <span>{registrationError}</span>
        </div>
      )}

      {/* Main content */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
        {/* Event details */}
        <div style={{
          background: 'white',
          border: '2px solid #e5e7eb',
          borderRadius: '1rem',
          padding: '2rem'
        }}>
          <h2 style={{ marginTop: 0 }}>📋 Event Details</h2>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#6366f1', marginBottom: '0.5rem' }}>Description</h3>
            <p style={{ whiteSpace: 'pre-wrap' }}>{event.description || 'No description provided'}</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.5rem',
            paddingTop: '1.5rem',
            borderTop: '2px solid #e5e7eb'
          }}>
            <div>
              <h4 style={{ color: '#374151', marginBottom: '0.5rem' }}>📅 Date & Time</h4>
              <p style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                {new Date(event.date).toLocaleString()}
              </p>
            </div>

            <div>
              <h4 style={{ color: '#374151', marginBottom: '0.5rem' }}>📍 Location</h4>
              <p style={{ fontSize: '1.1rem', fontWeight: '600' }}>
                {event.location}
              </p>
            </div>
          </div>
        </div>

        {/* Registration card */}
        <div style={{
          background: 'white',
          border: '2px solid #e5e7eb',
          borderRadius: '1rem',
          padding: '1.5rem',
          height: 'fit-content',
          position: 'sticky',
          top: '100px'
        }}>
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem' }}>👥 Registration</h3>

          <div style={{
            background: spotsLeft > 0 ? '#d1fae5' : '#fef2f2',
            border: `2px solid ${spotsLeft > 0 ? '#6ee7b7' : '#fca5a5'}`,
            borderRadius: '0.75rem',
            padding: '1rem',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '2rem', fontWeight: '700', color: spotsLeft > 0 ? '#065f46' : '#7f1d1d' }}>
              {spotsLeft > 0 ? spotsLeft : 0}
            </div>
            <div style={{ color: spotsLeft > 0 ? '#065f46' : '#7f1d1d', fontSize: '0.9rem' }}>
              spots available
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem', fontSize: '0.9rem', color: '#6b7280' }}>
            <p style={{ margin: '0.5rem 0' }}>📊 <strong>{attendeeCount}</strong> registered out of <strong>{event.capacity}</strong></p>
          </div>

          {isAuthenticated && user?.id === event.organizerId ? (
            <button style={{
              width: '100%',
              padding: '0.75rem',
              background: '#6b7280',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              fontWeight: '600',
              cursor: 'not-allowed',
              opacity: 0.6
            }}>
              👨‍💼 You're the Organizer
            </button>
          ) : isRegistered ? (
            <button
              onClick={handleCancel}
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
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ef4444';
              }}
            >
              ✅ Registered - Click to Cancel
            </button>
          ) : (
            <button
              onClick={handleRegister}
              disabled={registering || spotsLeft <= 0}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: spotsLeft <= 0 ? '#d1d5db' : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                fontWeight: '600',
                cursor: spotsLeft <= 0 ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                if (spotsLeft > 0) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {registering ? '⏳ Registering...' : spotsLeft <= 0 ? '❌ Full Capacity' : '🎟️ Register Now'}
            </button>
          )}

          <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: '1rem 0 0 0', textAlign: 'center' }}>
            {!isAuthenticated && '✨ Sign in to register'}
          </p>
        </div>
      </div>

      {/* Event Statistics */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem'
      }}>
        <div style={{
          background: 'white',
          border: '2px solid #e5e7eb',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👥</div>
          <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Attendees</div>
          <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#6366f1' }}>
            {attendeeCount}/{event.capacity}
          </div>
        </div>

        <div style={{
          background: 'white',
          border: '2px solid #e5e7eb',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📅</div>
          <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Days Away</div>
          <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#6366f1' }}>
            {Math.ceil((new Date(event.date) - new Date()) / (1000 * 60 * 60 * 24))}
          </div>
        </div>

        <div style={{
          background: 'white',
          border: '2px solid #e5e7eb',
          borderRadius: '0.75rem',
          padding: '1.5rem',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎯</div>
          <div style={{ color: '#6b7280', fontSize: '0.9rem' }}>Organizer</div>
          <div style={{ fontSize: '1.1rem', fontWeight: '600', color: '#6366f1' }}>
            {event.organizer?.name}
          </div>
        </div>
      </div>
    </div>
  );
}
