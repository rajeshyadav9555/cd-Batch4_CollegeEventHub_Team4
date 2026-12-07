import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function SearchEvents() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [capacityFilter, setCapacityFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');

  useEffect(() => {
    async function loadEvents() {
      try {
        setLoading(true);
        const res = await api.get('/events');
        setEvents(res.data);
        setFilteredEvents(res.data);
      } catch (err) {
        const message = err.response?.data?.message || err.message || 'Failed to load events';
        setError(message);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  useEffect(() => {
    // Apply filters
    let filtered = events;

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(e =>
        e.title.toLowerCase().includes(query) ||
        e.description.toLowerCase().includes(query) ||
        e.location.toLowerCase().includes(query)
      );
    }

    // Capacity filter
    if (capacityFilter !== 'all') {
      filtered = filtered.filter(e => {
        if (capacityFilter === 'small') return e.capacity <= 50;
        if (capacityFilter === 'medium') return e.capacity > 50 && e.capacity <= 150;
        if (capacityFilter === 'large') return e.capacity > 150;
        return true;
      });
    }

    // Availability filter
    if (availabilityFilter !== 'all') {
      filtered = filtered.filter(e => {
        const registered = e.Registrations?.filter(r => r.status === 'registered').length || 0;
        const spotsLeft = e.capacity - registered;
        if (availabilityFilter === 'available') return spotsLeft > 0;
        if (availabilityFilter === 'full') return spotsLeft === 0;
        return true;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'name') {
        return a.title.localeCompare(b.title);
      } else if (sortBy === 'capacity') {
        return b.capacity - a.capacity;
      }
      return 0;
    });

    setFilteredEvents(filtered);
  }, [searchQuery, sortBy, capacityFilter, availabilityFilter, events]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>⏳ Loading events...</div>;
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{
          fontSize: '2.5rem',
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginBottom: '0.5rem'
        }}>
          🔍 Search & Filter Events
        </h1>
        <p style={{ color: '#6b7280', marginBottom: 0 }}>
          Found {filteredEvents.length} {filteredEvents.length === 1 ? 'event' : 'events'}
        </p>
      </div>

      {error && (
        <div style={{
          background: '#fef2f2',
          border: '2px solid #fca5a5',
          color: '#c41e3a',
          padding: '1rem',
          borderRadius: '0.75rem',
          marginBottom: '1.5rem'
        }}>
          ⚠️ Error: {error}
        </div>
      )}

      {/* Filter Panel */}
      <div style={{
        background: 'white',
        border: '2px solid #e5e7eb',
        borderRadius: '1rem',
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <h2 style={{ marginTop: 0, marginBottom: '1.5rem' }}>⚙️ Filter Options</h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {/* Search */}
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
              🔎 Search Events
            </label>
            <input
              type="text"
              placeholder="Search by title, location, description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                fontSize: '0.95rem',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#6366f1';
                e.target.style.outline = 'none';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#e5e7eb';
              }}
            />
          </div>

          {/* Sort */}
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
              📊 Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                fontSize: '0.95rem',
                background: 'white'
              }}
            >
              <option value="date">📅 Date (Earliest First)</option>
              <option value="name">A-Z  Name</option>
              <option value="capacity">👥 Capacity (Largest First)</option>
            </select>
          </div>

          {/* Capacity */}
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
              📏 Event Size
            </label>
            <select
              value={capacityFilter}
              onChange={(e) => setCapacityFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                fontSize: '0.95rem',
                background: 'white'
              }}
            >
              <option value="all">All Sizes</option>
              <option value="small">🎯 Small (≤ 50 people)</option>
              <option value="medium">📢 Medium (51-150 people)</option>
              <option value="large">🏟️ Large (150+ people)</option>
            </select>
          </div>

          {/* Availability */}
          <div>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
              🎟️ Availability
            </label>
            <select
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                fontSize: '0.95rem',
                background: 'white'
              }}
            >
              <option value="all">All Events</option>
              <option value="available">✅ Has Spots Available</option>
              <option value="full">❌ Full Capacity</option>
            </select>
          </div>

          {/* Clear Filters */}
          {(searchQuery || sortBy !== 'date' || capacityFilter !== 'all' || availabilityFilter !== 'all') && (
            <div style={{ display: 'flex', alignItems: 'flex-end' }}>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSortBy('date');
                  setCapacityFilter('all');
                  setAvailabilityFilter('all');
                }}
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  background: '#6b7280',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#4b5563';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#6b7280';
                }}
              >
                🔄 Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Events Grid */}
      {filteredEvents.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: '#f9fafb',
          borderRadius: '1rem',
          border: '2px dashed #d1d5db'
        }}>
          <p style={{ fontSize: '1.1rem', color: '#6b7280', margin: 0 }}>
            🎉 No events found matching your criteria
          </p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.5rem'
        }}>
          {filteredEvents.map(event => {
            const registered = event.Registrations?.filter(r => r.status === 'registered').length || 0;
            const spotsLeft = event.capacity - registered;

            return (
              <Link to={`/events/${event.id}`} key={event.id} style={{ textDecoration: 'none' }}>
                <div
                  style={{
                    background: 'white',
                    border: '2px solid #e5e7eb',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s',
                    cursor: 'pointer',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column'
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
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <h3 style={{ color: '#6366f1', margin: 0, flex: 1 }}>📌 {event.title}</h3>
                    <span
                      style={{
                        background: spotsLeft > 0 ? '#d1fae5' : '#fef2f2',
                        color: spotsLeft > 0 ? '#065f46' : '#7f1d1d',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '0.5rem',
                        fontSize: '0.8rem',
                        fontWeight: '600',
                        whiteSpace: 'nowrap',
                        marginLeft: '0.5rem'
                      }}
                    >
                      {spotsLeft > 0 ? `✅ ${spotsLeft}` : '❌ Full'}
                    </span>
                  </div>

                  <p style={{ color: '#6b7280', marginBottom: '1rem', minHeight: '2rem', flex: 1 }}>
                    {event.description ? event.description.substring(0, 80) + '...' : 'No description'}
                  </p>

                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    fontSize: '0.9rem',
                    color: '#374151',
                    paddingTop: '1rem',
                    borderTop: '1px solid #e5e7eb'
                  }}>
                    <div>📅 {new Date(event.date).toLocaleDateString()}</div>
                    <div>📍 {event.location}</div>
                    <div>👥 {registered}/{event.capacity} attendees</div>
                  </div>

                  <button
                    style={{
                      marginTop: '1rem',
                      padding: '0.75rem',
                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.5rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    View Details →
                  </button>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
