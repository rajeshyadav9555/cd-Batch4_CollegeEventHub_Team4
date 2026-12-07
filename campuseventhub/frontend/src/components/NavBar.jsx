import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function NavBar({ isDarkMode, toggleDarkMode }){
  const { user, isAuthenticated, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      display: 'flex',
      gap: 12,
      padding: '1rem 2rem',
      borderBottom: '1px solid #e5e7eb',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: isDarkMode
        ? 'linear-gradient(135deg, #1f2937 0%, #111827 100%)'
        : 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
      transition: 'all 0.3s'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <Link to="/" style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          textDecoration: 'none',
          background: isDarkMode 
            ? 'linear-gradient(135deg, #818cf8 0%, #a78bfa 100%)'
            : 'linear-gradient(135deg, #ffffff 0%, #ffffff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          marginRight: '1rem'
        }}>
          🎉 CampusEventHub
        </Link>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <Link to="/events" style={{
            textDecoration: 'none',
            color: 'white',
            fontWeight: '500',
            transition: 'all 0.3s'
          }}>📅 Events</Link>
          <Link to="/search" style={{
            textDecoration: 'none',
            color: 'white',
            fontWeight: '500',
            transition: 'all 0.3s'
          }}>🔍 Search</Link>
          {isAuthenticated && (
            <>
              <Link to="/dashboard" style={{
                textDecoration: 'none',
                color: 'white',
                fontWeight: '500',
                transition: 'all 0.3s'
              }}>📊 Dashboard</Link>
              <Link to="/create-event" style={{
                textDecoration: 'none',
                color: 'white',
                fontWeight: '500',
                transition: 'all 0.3s'
              }}>✨ Create</Link>
              {user?.role === 'admin' && <Link to="/admin" style={{
                textDecoration: 'none',
                color: '#fca5a5',
                fontWeight: '500',
                transition: 'all 0.3s'
              }}>🛡️ Admin</Link>}
            </>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
            border: '2px solid rgba(255, 255, 255, 0.4)',
            color: 'white',
            padding: '0.6rem',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontSize: '1.2rem',
            transition: 'all 0.3s',
            fontWeight: '600'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
          }}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>

        {isAuthenticated ? (
          <>
            <Link to="/profile" style={{
              color: 'white',
              fontWeight: '600',
              textDecoration: 'none',
              background: 'rgba(255, 255, 255, 0.2)',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.3s'
            }}>
              👤 {user?.name}
            </Link>
            <button 
              onClick={handleLogout} 
              style={{
                padding: '0.6rem 1.2rem',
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
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{
              textDecoration: 'none',
              color: 'white',
              fontWeight: '600',
              padding: '0.6rem 1rem',
              borderRadius: '0.5rem',
              transition: 'all 0.3s'
            }}>Login</Link>
            <Link to="/register" style={{
              textDecoration: 'none',
              color: isDarkMode ? '#111827' : 'white',
              fontWeight: '600',
              padding: '0.6rem 1.2rem',
              borderRadius: '0.5rem',
              background: 'white',
              transition: 'all 0.3s'
            }}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
