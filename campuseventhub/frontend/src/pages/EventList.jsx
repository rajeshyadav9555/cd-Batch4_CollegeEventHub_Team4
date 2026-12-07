// event list
import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function EventList(){
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(()=> {
    async function load(){
      try {
        setLoading(true);
        setError('');
        const res = await api.get('/events');
        setEvents(res.data);
      } catch (err) {
        const message = err.response?.data?.message || err.message || 'Failed to load events';
        setError(message);
        console.error('Error loading events:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>⏳ Loading events...</div>;
  if (error) return <div style={{ color: 'red', padding: '2rem', textAlign: 'center' }}>❌ Error: {error}</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{
          fontSize: '2rem',
          marginBottom: '0.5rem',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          📅 Upcoming Events
        </h2>
        <p style={{ color: '#6b7280', fontSize: '1rem' }}>
          {events.length} {events.length === 1 ? 'event' : 'events'} available
        </p>
      </div>

      {events.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: '#f9fafb',
          borderRadius: '1rem',
          border: '2px dashed #d1d5db'
        }}>
          <p style={{ fontSize: '1.1rem', color: '#6b7280' }}>🎉 No events available yet. Check back soon!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
          {events.map(e => (
            <div key={e.id} style={{
              background: 'white',
              border: '2px solid #e5e7eb',
              borderRadius: '1rem',
              padding: '1.5rem',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
              transition: 'all 0.3s',
              cursor: 'pointer'
            }}
            onMouseEnter={(el) => {
              el.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
              el.currentTarget.style.transform = 'translateY(-4px)';
              el.currentTarget.style.borderColor = '#6366f1';
            }}
            onMouseLeave={(el) => {
              el.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
              el.currentTarget.style.transform = 'translateY(0)';
              el.currentTarget.style.borderColor = '#e5e7eb';
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                <h3 style={{ color: '#6366f1', margin: 0, flex: 1 }}>{e.title}</h3>
                <span style={{
                  background: '#eef2ff',
                  color: '#6366f1',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '0.5rem',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  whiteSpace: 'nowrap'
                }}>
                  {e.capacity} seats
                </span>
              </div>

              <p style={{ color: '#6b7280', marginBottom: '1rem', minHeight: '3rem' }}>
                {e.description || 'No description provided'}
              </p>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
                paddingTop: '1rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>
                  <span>📍</span>
                  <span><strong>Location:</strong> {e.location || 'TBD'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>
                  <span>🕐</span>
                  <span><strong>Date:</strong> {e.date ? new Date(e.date).toLocaleString() : 'N/A'}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#374151' }}>
                  <span>👤</span>
                  <span><strong>Organizer:</strong> {e.organizer?.name || 'Unknown'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
