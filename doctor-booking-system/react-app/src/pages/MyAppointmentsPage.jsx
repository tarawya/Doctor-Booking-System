import { useState } from 'react';
import { Link } from 'react-router-dom';
import AppointmentCard from '../components/AppointmentCard';
import { useAppointments } from '../hooks/useAppointments';
import { formatINR } from '../utils/currencyUtils';
import { inlineStyles, theme } from '../styles/theme';

/**
 * MyAppointmentsPage
 * Displays all patient appointments from localStorage with status filtering,
 * dynamic rescheduling, and appointment cancellation.
 */
export default function MyAppointmentsPage() {
  const {
    appointments,
    loading,
    error,
    reload,
    cancelBooking,
    rescheduleBooking,
  } = useAppointments();

  const [statusFilter, setStatusFilter] = useState('All');
  const [feedback, setFeedback] = useState('');

  const confirmedAppointments = appointments.filter((apt) => apt.status === 'Confirmed');
  const totalScheduledFees = confirmedAppointments.reduce(
    (sum, apt) => sum + (Number(apt.consultationFee) || 0),
    0
  );

  const filteredAppointments = appointments.filter((apt) => {
    if (statusFilter === 'All') return true;
    return apt.status === statusFilter;
  });

  const handleCancel = async (id) => {
    await cancelBooking(id);
    setFeedback(`Appointment ${id} has been cancelled and its time slot is now open.`);
  };

  const handleReschedule = async (id, nextDate, nextTimeSlot) => {
    await rescheduleBooking(id, nextDate, nextTimeSlot);
    setFeedback(`Appointment ${id} was updated to ${nextDate} at ${nextTimeSlot}.`);
  };

  return (
    <div className="cb-section">
      <div className="cb-container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '16px',
            marginBottom: '28px',
          }}
        >
          <div>
            <p style={inlineStyles.sectionEyebrow}>Patient Portal</p>
            <h1 className="cb-page-title">My Appointments</h1>
            <p style={{ color: theme.colors.inkSecondary, marginTop: '6px' }}>
              Review upcoming visits, reschedule open times, or cancel reservations.
            </p>
          </div>

          <Link to="/book" className="cb-btn cb-btn-primary">
            Schedule New Visit
          </Link>
        </div>

        {/* Accurate Visit & Expense Summary */}
        <div className="cb-summary-strip">
          <div className="cb-summary-cell">
            <p style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted }}>
              Active Confirmed Visits
            </p>
            <p className="cb-tabular" style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '2px' }}>
              {confirmedAppointments.length}{' '}
              {confirmedAppointments.length === 1 ? 'Appointment' : 'Appointments'}
            </p>
          </div>
          <div className="cb-summary-cell">
            <p style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted }}>
              Total Scheduled Consultation Fees
            </p>
            <p
              style={{
                ...inlineStyles.monoMetric,
                fontSize: '1.25rem',
                fontWeight: 700,
                color: theme.colors.primaryDark,
                marginTop: '2px',
              }}
            >
              {formatINR(totalScheduledFees)}
            </p>
          </div>
          <div className="cb-summary-cell">
            <p style={{ fontSize: '0.8125rem', color: theme.colors.inkMuted }}>
              Cancelled Visits
            </p>
            <p className="cb-tabular" style={{ fontSize: '1.25rem', fontWeight: 700, marginTop: '2px' }}>
              {appointments.filter((a) => a.status === 'Cancelled').length} Cancelled
            </p>
          </div>
        </div>

        {feedback && (
          <div className="cb-banner cb-banner-success" role="status" style={{ marginBottom: '20px' }}>
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback('')}
              style={{
                border: 'none',
                background: 'none',
                color: 'inherit',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Filter Tabs */}
        <div
          role="group"
          aria-label="Filter appointments by status"
          style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}
        >
          {['All', 'Confirmed', 'Cancelled'].map((tab) => {
            const active = statusFilter === tab;
            const count =
              tab === 'All'
                ? appointments.length
                : appointments.filter((a) => a.status === tab).length;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={active}
                onClick={() => setStatusFilter(tab)}
                style={{
                  minHeight: '40px',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  border: `1px solid ${active ? theme.colors.primary : theme.colors.border}`,
                  backgroundColor: active ? theme.colors.primary : '#FFFFFF',
                  color: active ? '#FFFFFF' : theme.colors.inkSecondary,
                  fontSize: '0.875rem',
                  fontWeight: active ? 600 : 500,
                  cursor: 'pointer',
                }}
              >
                {tab} ({count})
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="cb-appointments-grid">
            <div className="cb-skeleton" style={{ height: '210px' }} />
            <div className="cb-skeleton" style={{ height: '210px' }} />
          </div>
        ) : error ? (
          <div className="cb-banner cb-banner-error" role="alert">
            <span>{error}</span>
            <button type="button" className="cb-btn cb-btn-secondary" onClick={reload}>
              Retry
            </button>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div style={{ ...inlineStyles.cardSurface, textAlign: 'center', padding: '48px 24px' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: 700 }}>
              No {statusFilter === 'All' ? '' : statusFilter.toLowerCase()} appointments
            </h2>
            <p style={{ color: theme.colors.inkSecondary, marginTop: '6px', marginBottom: '18px' }}>
              Book a specialist consultation to track your visit schedule here.
            </p>
            <Link to="/doctors" className="cb-btn cb-btn-primary">
              Browse Physicians
            </Link>
          </div>
        ) : (
          <div className="cb-appointments-grid">
            {filteredAppointments.map((apt) => (
              <AppointmentCard
                key={apt.id}
                appointment={apt}
                onCancel={handleCancel}
                onReschedule={handleReschedule}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
