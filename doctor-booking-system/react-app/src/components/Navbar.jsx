import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

/**
 * Navbar Component
 * Demonstrates CSS Modules styling and React Router NavLink active states.
 * Follows a strict three-zone layout: Brand wordmark, navigation links, primary CTA.
 */
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Doctors', to: '/doctors' },
    { label: 'Book Visit', to: '/book' },
    { label: 'Appointments', to: '/appointments' },
  ];

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className={styles.header}>
      <div className={`cb-container ${styles.inner}`}>
        <Link to="/" className={styles.brand} onClick={closeMobile}>
          CareBridge Medical
        </Link>

        <nav className={styles.nav} aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link to="/book" className={`cb-btn cb-btn-primary ${styles.desktopCta}`}>
            Book Appointment
          </Link>

          <button
            type="button"
            className={styles.menuToggle}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className={styles.mobileDrawer}>
          <nav className={styles.mobileList} aria-label="Mobile navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={closeMobile}
                className={({ isActive }) =>
                  `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/book"
              onClick={closeMobile}
              className="cb-btn cb-btn-primary"
              style={{ marginTop: '8px', width: '100%' }}
            >
              Book Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
