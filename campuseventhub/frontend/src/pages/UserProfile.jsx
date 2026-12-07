import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import api from '../services/api';

export default function UserProfile() {
  const { user, logout } = useUser();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSave() {
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await api.put('/auth/profile', { name });
      setSuccess('Profile updated successfully!');
      setEditing(false);
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Failed to update profile';
      setError(message);
    } finally {
      setLoading(false);
    }
  }

  if (!user) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>;
  }

  const roleEmoji = {
    student: '🎓',
    organizer: '🎤',
    admin: '👨‍💼'
  };

  const roleColor = {
    student: '#3b82f6',
    organizer: '#f59e0b',
    admin: '#ef4444'
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👤</div>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>My Profile</h1>
      </div>

      {/* Messages */}
      {error && (
        <div style={{
          background: '#fef2f2',
          border: '2px solid #fca5a5',
          color: '#c41e3a',
          padding: '1rem',
          borderRadius: '0.75rem',
          marginBottom: '1rem',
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
          background: '#d1fae5',
          border: '2px solid #6ee7b7',
          color: '#065f46',
          padding: '1rem',
          borderRadius: '0.75rem',
          marginBottom: '1rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span>✅</span>
          <span>{success}</span>
        </div>
      )}

      {/* Profile Card */}
      <div style={{
        background: 'white',
        border: '2px solid #e5e7eb',
        borderRadius: '1rem',
        padding: '2rem',
        marginBottom: '2rem'
      }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: '#374151', marginBottom: '0.5rem' }}>Full Name</h3>
          {editing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #6366f1',
                borderRadius: '0.5rem',
                fontSize: '1rem'
              }}
            />
          ) : (
            <p style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0 }}>{user.name}</p>
          )}
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ color: '#374151', marginBottom: '0.5rem' }}>Email Address</h3>
          <p style={{ fontSize: '1.1rem', fontWeight: '600', margin: 0, color: '#6366f1' }}>
            {user.email}
          </p>
          <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: '0.5rem 0 0 0' }}>
            ℹ️ Email cannot be changed
          </p>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#374151', marginBottom: '0.5rem' }}>Account Type</h3>
          <div style={{
            display: 'inline-block',
            background: roleColor[user.role],
            color: 'white',
            padding: '0.5rem 1rem',
            borderRadius: '0.5rem',
            fontWeight: '600'
          }}>
            {roleEmoji[user.role]} {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
          </div>
          <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: '0.5rem 0 0 0' }}>
            ℹ️ Role cannot be changed after registration
          </p>
        </div>

        {/* Member since */}
        <div style={{
          background: '#f3f4f6',
          padding: '1rem',
          borderRadius: '0.75rem',
          marginBottom: '1.5rem'
        }}>
          <p style={{ fontSize: '0.9rem', color: '#6b7280', margin: 0 }}>
            📅 Member since {new Date(user.createdAt).toLocaleDateString()}
          </p>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          {editing ? (
            <>
              <button
                onClick={handleSave}
                disabled={loading}
                style={{
                  flex: 1,
                  padding: '0.75rem',
                  background: '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  if (!loading) e.currentTarget.style.background = '#059669';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#10b981';
                }}
              >
                {loading ? '⏳ Saving...' : '✅ Save Changes'}
              </button>
              <button
                onClick={() => {
                  setEditing(false);
                  setName(user.name);
                  setError('');
                }}
                style={{
                  flex: 1,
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
                ❌ Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditing(true)}
              style={{
                flex: 1,
                padding: '0.75rem',
                background: '#6366f1',
                color: 'white',
                border: 'none',
                borderRadius: '0.5rem',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#4f46e5';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#6366f1';
              }}
            >
              ✏️ Edit Profile
            </button>
          )}
        </div>
      </div>

      {/* Logout section */}
      <div style={{
        background: '#fef2f2',
        border: '2px solid #fca5a5',
        borderRadius: '1rem',
        padding: '1.5rem',
        textAlign: 'center'
      }}>
        <h3 style={{ color: '#7f1d1d', marginTop: 0 }}>🚪 Sign Out</h3>
        <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
          Sign out from your account
        </p>
        <button
          onClick={logout}
          style={{
            padding: '0.75rem 2rem',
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
          Sign Out
        </button>
      </div>
    </div>
  );
}
