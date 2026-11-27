import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  HeartPulse,
  Brain,
  Baby,
  Bone,
  Sparkles,
  Stethoscope,
  ArrowRight,
} from 'lucide-react';
import SearchBar from '../components/SearchBar';
import DoctorList from '../components/DoctorList';
import AppointmentCard from '../components/AppointmentCard';
import { useDoctors } from '../hooks/useDoctors';
import { useAppointments } from '../hooks/useAppointments';
import { formatINR } from '../utils/currencyUtils';
import { theme, inlineStyles } from '../styles/theme';

const SPECIALIZATIONS = [
  { name: 'Cardiology', desc: 'Preventive heart care & diagnostics', icon: HeartPulse },
  { name: 'Neurology', desc: 'Headache, sleep & nerve specialists', icon: Brain },
  { name: 'Pediatrics', desc: 'Childhood wellness & immunizations', icon: Baby },
  { name: 'Orthopedics', desc: 'Joint preservation & sports medicine', icon: Bone },
  { name: 'Dermatology', desc: 'Clinical skin screenings & care', icon: Sparkles },
  { name: 'Internal Medicine', desc: 'Primary care & metabolic health', icon: Stethoscope },
];

/**
 * HomePage / Dashboard
 * Presents welcome hero + search, medical specializations, featured doctors,
 * and live upcoming appointments persisted in localStorage.
 */
export default function HomePage() {
  const navigate = useNavigate();
  const [heroQuery, setHeroQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [hasAngularHost, setHasAngularHost] = useState(false);

  const { doctors, loading: doctorsLoading, error: doctorsError, reload } = useDoctors();
  const {
    appointments,
    loading: appointmentsLoading,
    cancelBooking,
    rescheduleBooking,
  } = useAppointments();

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

  const featuredDoctors = doctors.filter((doc) => doc.featured).slice(0, 3);
  const confirmedAppointments = appointments.filter((apt) => apt.status === 'Confirmed');
  const upcomingAppointments = confirmedAppointments.slice(0, 2);
  const totalScheduledFees = confirmedAppointments.reduce(
    (sum, apt) => sum + (Number(apt.consultationFee) || 0),
    0
  );

  const handleHeroSearch = (query) => {
    const trimmed = query.trim();
    navigate(trimmed ? `/doctors?q=${encodeURIComponent(trimmed)}` : '/doctors');
  };

  return (
    <div>
      {/* Hero & Search Section */}
      <section className="cb-hero-band">
        <div className="cb-container">
          <div className="cb-hero-grid">
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <p style={inlineStyles.sectionEyebrow}>Outpatient Specialist Scheduling</p>
              <h1 className="cb-hero-title">
                Book trusted specialist care without waiting on hold
              </h1>
              <p
                style={{
                  color: theme.colors.inkSecondary,
                  fontSize: '1.0625rem',
                  marginTop: '16px',
                  maxWidth: '54ch',
                }}
              >
                Browse board-certified physicians across six clinical departments, inspect
                real-time slot availability, and manage your upcoming visits in one portal.
              </p>

              <div style={{ marginTop: '24px', maxWidth: '540px' }}>
                <SearchBar
                  value={heroQuery}
                  onChange={setHeroQuery}
                  onSubmit={handleHeroSearch}
                  placeholder="Search doctor name or specialty (e.g., Cardiology)..."
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '14px',
                  marginTop: '20px',
                }}
              >
                <Link to="/doctors" className="cb-btn cb-btn-secondary">
                  Browse All Physicians
                </Link>
                {hasAngularHost && (
                  <a
                    href="/angularjs-app/index.html"
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: theme.colors.primary,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    Open AngularJS 1.x Version <ArrowRight size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="cb-hero-frame">
              <div className="cb-hero-frame-inner">
                {!heroImgFailed ? (
                  <img
                    src="/assets/images/hero_medical_center_1795781649108.jpg"
                    alt="CareBridge Medical Center sunlit atrium and reception desk"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    style={{
                      width: '100%',
                      height: '100%',
                      maxHeight: '400px',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                ) : (
                  <div style={{ padding: '32px', textAlign: 'center', color: theme.colors.primaryDark }}>
                    <Stethoscope size={36} aria-hidden="true" />
                    <p style={{ marginTop: '10px', fontWeight: 600 }}>CareBridge Medical Center</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 4-column Clinic KPI Strip */}
          <div className="cb-kpi-strip">
            <div className="cb-kpi-cell">
              <p style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted }}>
                Active Specialists
              </p>
              <p
                className="cb-tabular"
                style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '4px' }}
              >
                {doctors.length || 6} Physicians
              </p>
            </div>
            <div className="cb-kpi-cell">
              <p style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted }}>
                Clinical Departments
              </p>
              <p
                className="cb-tabular"
                style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '4px' }}
              >
                6 Specialties
              </p>
            </div>
            <div className="cb-kpi-cell">
              <p style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted }}>
                Confirmed Visits
              </p>
              <p
                className="cb-tabular"
                style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '4px' }}
              >
                {confirmedAppointments.length} Upcoming
              </p>
            </div>
            <div className="cb-kpi-cell">
              <p style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted }}>
                Scheduled Visit Fees
              </p>
              <p
                className="cb-tabular"
                style={{ fontSize: '1.5rem', fontWeight: 700, marginTop: '4px' }}
              >
                {formatINR(totalScheduledFees)}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Medical Specializations */}
      <section className="cb-section cb-section-muted">
        <div className="cb-container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <div>
              <p style={inlineStyles.sectionEyebrow}>Departments</p>
              <h2 className="cb-section-title">Browse Medical Specializations</h2>
            </div>
            <Link
              to="/doctors"
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: theme.colors.primary,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              View full directory <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="cb-specialties-grid">
            {SPECIALIZATIONS.map((spec) => {
              const IconComponent = spec.icon;
              return (
                <button
                  key={spec.name}
                  type="button"
                  className="cb-specialty-btn"
                  onClick={() => navigate(`/doctors?department=${encodeURIComponent(spec.name)}`)}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      backgroundColor: theme.colors.surfaceBlue,
                      color: theme.colors.primary,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <IconComponent size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{spec.name}</h3>
                    <p
                      style={{
                        fontSize: '0.875rem',
                        color: theme.colors.inkSecondary,
                        marginTop: '3px',
                      }}
                    >
                      {spec.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="cb-section">
        <div className="cb-container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <div>
              <p style={inlineStyles.sectionEyebrow}>Physicians</p>
              <h2 className="cb-section-title">Featured Specialists</h2>
            </div>
            <Link
              to="/doctors"
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: theme.colors.primary,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              See all physicians <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <DoctorList
            doctors={featuredDoctors}
            loading={doctorsLoading}
            error={doctorsError}
            onRetry={reload}
          />
        </div>
      </section>

      {/* Upcoming Appointments Dashboard Preview */}
      <section className="cb-section cb-section-muted">
        <div className="cb-container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <div>
              <p style={inlineStyles.sectionEyebrow}>Patient Schedule</p>
              <h2 className="cb-section-title">Upcoming Appointments</h2>
            </div>
            <Link
              to="/appointments"
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: theme.colors.primary,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              Manage all appointments <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {appointmentsLoading ? (
            <div className="cb-appointments-grid">
              <div className="cb-skeleton" style={{ height: '180px' }} />
              <div className="cb-skeleton" style={{ height: '180px' }} />
            </div>
          ) : upcomingAppointments.length === 0 ? (
            <div style={{ ...inlineStyles.cardSurface, textAlign: 'center', padding: '36px 24px' }}>
              <h3 style={{ fontSize: '1.0625rem', fontWeight: 700 }}>No upcoming appointments</h3>
              <p style={{ color: theme.colors.inkSecondary, marginTop: '6px', marginBottom: '16px' }}>
                Schedule a consultation with any specialist to see your upcoming visit details here.
              </p>
              <Link to="/book" className="cb-btn cb-btn-primary">
                Book Your First Visit
              </Link>
            </div>
          ) : (
            <div className="cb-appointments-grid">
              {upcomingAppointments.map((apt) => (
                <AppointmentCard
                  key={apt.id}
                  appointment={apt}
                  onCancel={cancelBooking}
                  onReschedule={rescheduleBooking}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
