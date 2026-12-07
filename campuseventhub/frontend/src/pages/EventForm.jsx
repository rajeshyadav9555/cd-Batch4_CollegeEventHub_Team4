// event form
import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function EventForm(){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [capacity, setCapacity] = useState(100);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated } = useUser();

  if (!isAuthenticated) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', minHeight: '100vh' }}>
        <h2 style={{ color: '#6b7280' }}>🔐 Please log in to create an event</h2>
        <a href="/login" style={{ color: '#6366f1', fontWeight: '600' }}>Go to Login</a>
      </div>
    );
  }

  async function submit(e){
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      await api.post('/events', { 
        title, 
        description, 
        location, 
        date, 
        capacity: parseInt(capacity) 
      });
      setTitle('');
      setDescription('');
      setLocation('');
      setDate('');
      setCapacity(100);
      navigate('/events');
    } catch(err){
      const message = err.response?.data?.message || err.message || 'Failed to create event';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      <form onSubmit={submit} style={{ maxWidth: 500, width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✨ Create New Event</h1>
          <p style={{ color: '#6b7280' }}>Share your event with the campus community</p>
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
          <label>Event Title</label>
          <input 
            value={title} 
            onChange={e=>setTitle(e.target.value)} 
            placeholder="e.g., Annual Tech Hackathon 2024"
            required
          />
        </div>
        
        <div>
          <label>Description</label>
          <textarea 
            value={description} 
            onChange={e=>setDescription(e.target.value)}
            placeholder="Describe your event in detail..."
            rows={4}
          />
        </div>
        
        <div>
          <label>Location</label>
          <input 
            value={location} 
            onChange={e=>setLocation(e.target.value)}
            placeholder="e.g., Main Auditorium or Building A, Room 101"
            required
          />
        </div>
        
        <div>
          <label>Date & Time</label>
          <input 
            type="datetime-local" 
            value={date} 
            onChange={e=>setDate(e.target.value)} 
            required
          />
        </div>
        
        <div>
          <label>Capacity (Number of Attendees)</label>
          <input 
            type="number" 
            value={capacity} 
            onChange={e=>setCapacity(e.target.value)}
            placeholder="e.g., 100"
            min="1"
            required
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? '⏳ Creating...' : '🎉 Create Event'}
        </button>
      </form>
    </div>
  );
}
