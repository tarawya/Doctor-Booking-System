import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { theme } from '../styles/theme';

/**
 * Footer Component
 * Demonstrates inline styling paired with global container structure.
 */
export default function Footer() {
  const year = new Date().getFullYear();
  const [hasAngularHost, setHasAngularHost] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/angularjs-app/app.js', { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.includes('javascript')) {
          setHasAngularHost(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <footer
      style={{
        backgroundColor: theme.colors.canvasMuted,
        borderTop: `1px solid ${theme.colors.border}`,
        padding: '32px 0',
        marginTop: '48px',
      }}
    >
      <div
        className="cb-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div>
          <p
            style={{
              fontFamily: theme.fonts.display,
              fontWeight: 700,
              color: theme.colors.ink,
              fontSize: '0.9375rem',
            }}
          >
            CareBridge Medical Center
          </p>
          <p
            style={{
              fontSize: '0.8125rem',
              color: theme.colors.inkMuted,
              marginTop: '4px',
            }}
          >
            Outpatient Specialist Directory & Scheduling · {year}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '20px',
            fontSize: '0.875rem',
            color: theme.colors.inkSecondary,
          }}
        >
          <Link to="/doctors">Find a Doctor</Link>
          <Link to="/book">Schedule Visit</Link>
          <Link to="/appointments">My Appointments</Link>
          {hasAngularHost && <a href="/angularjs-app/index.html">AngularJS 1.x Edition</a>}
        </div>
      </div>
    </footer>
  );
}
