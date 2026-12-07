import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';

export default function Home() {
  const { isAuthenticated, user } = useUser();

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
        color: 'white',
        padding: '6rem 2rem',
        textAlign: 'center',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', fontWeight: '700' }}>
          🎉 CampusEventHub
        </h1>
        <p style={{ fontSize: '1.25rem', marginBottom: '2rem', opacity: 0.95 }}>
          Discover, Create & Join Amazing Campus Events
        </p>
        {!isAuthenticated && (
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/register" style={{
              background: 'white',
              color: '#6366f1',
              padding: '0.75rem 2rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600',
              transition: 'all 0.3s',
              border: 'none',
              cursor: 'pointer'
            }}>
              Get Started
            </Link>
            <Link to="/login" style={{
              background: 'transparent',
              color: 'white',
              padding: '0.75rem 2rem',
              borderRadius: '0.5rem',
              textDecoration: 'none',
              fontWeight: '600',
              border: '2px solid white',
              transition: 'all 0.3s'
            }}>
              Login
            </Link>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>
          Why CampusEventHub? ✨
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
          {[
            { icon: '📅', title: 'Discover Events', desc: 'Find exciting events happening on campus' },
            { icon: '🎓', title: 'Connect', desc: 'Meet friends and network with fellow students' },
            { icon: '⭐', title: 'Organize', desc: 'Create and manage your own events easily' },
            { icon: '💬', title: 'Feedback', desc: 'Share feedback and rate events you attend' },
            { icon: '🎯', title: 'Filter & Search', desc: 'Find events that match your interests' },
            { icon: '🚀', title: 'No Hassles', desc: 'Quick registration, instant confirmations' }
          ].map((feature, idx) => (
            <div key={idx} style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              border: '2px solid #e5e7eb',
              textAlign: 'center',
              transition: 'all 0.3s',
              cursor: 'pointer'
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
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
              <h3 style={{ marginBottom: '0.5rem', color: '#111827' }}>{feature.title}</h3>
              <p style={{ color: '#6b7280', marginBottom: '0' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section style={{
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white',
          padding: '4rem 2rem',
          textAlign: 'center',
          margin: '2rem 0 0 0'
        }}>
          <h2 style={{ marginBottom: '1.5rem', fontSize: '2rem' }}>Ready to Join?</h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
            Create your account and start exploring events today!
          </p>
          <Link to="/register" style={{
            background: 'white',
            color: '#6366f1',
            padding: '0.85rem 2.5rem',
            borderRadius: '0.5rem',
            textDecoration: 'none',
            fontWeight: '600',
            display: 'inline-block',
            transition: 'all 0.3s',
            border: 'none',
            cursor: 'pointer'
          }}>
            Sign Up Now
          </Link>
        </section>
      )}

      {/* Stats Section (if authenticated) */}
      {isAuthenticated && (
        <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2rem' }}>
            Welcome back, {user?.name}! 👋
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
            <div style={{
              background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
              color: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>📅</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Events</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>Browse upcoming events</p>
            </div>
            <div style={{
              background: 'linear-gradient(135deg, #10b981 0%, #6ee7b7 100%)',
              color: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎯</div>
              <h3 style={{ marginBottom: '0.5rem' }}>Dashboard</h3>
              <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>View your registrations</p>
            </div>
            {user?.role === 'organizer' && (
              <div style={{
                background: 'linear-gradient(135deg, #f59e0b 0%, #fcd34d 100%)',
                color: '#78350f',
                padding: '2rem',
                borderRadius: '1rem',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>✨</div>
                <h3 style={{ marginBottom: '0.5rem', color: '#78350f' }}>Create Event</h3>
                <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>Host your own events</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
